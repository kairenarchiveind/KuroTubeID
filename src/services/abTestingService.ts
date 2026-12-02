import { authService, dataService } from './index';
import { idbGetAll, idbPut } from './local/indexedDb';
import { isIncognitoActive } from './privacyVaultService';
import { lt } from '../i18n/langHelper';
import {
  AbDecisionResult,
  AbExperimentDoc,
  AbExperimentEventDoc,
  AbExperimentStatus,
  AbVariantConfig,
  AbVariantMetric,
  VideoDoc,
} from '../types';

const AB_VIEWER_KEY_STORAGE = 'kurotube_ab_viewer_id_v1';
const AB_SESSION_KEY = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

let incognitoEphemeralViewerKey: string | null = null;
const dedupMemorySet = new Set<string>();
const lastClickTsByExpViewer = new Map<string, number>();

export function fnv1aHash32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function getAbViewerKey(): string {
  const user = authService.getCurrentUser();
  if (isIncognitoActive()) {
    if (!incognitoEphemeralViewerKey) {
      incognitoEphemeralViewerKey = `incog_${Math.random().toString(36).slice(2, 10)}`;
    }
    return incognitoEphemeralViewerKey;
  }
  if (user?.id) return `u_${user.id}`;
  if (typeof localStorage !== 'undefined') {
    try {
      let existing = localStorage.getItem(AB_VIEWER_KEY_STORAGE);
      if (!existing) {
        existing = `anon_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(AB_VIEWER_KEY_STORAGE, existing);
      }
      return existing;
    } catch {}
  }
  return `mem_${AB_SESSION_KEY}`;
}

export function assignExperimentVariant(
  experiment: AbExperimentDoc,
  viewerKey: string = getAbViewerKey()
): AbVariantConfig {
  const variants = experiment.variants || [];
  if (variants.length === 0) {
    return {
      id: 'control',
      label: 'Control',
      title: experiment.baselineTitle,
      thumbnailUrl: experiment.baselineThumbnailUrl,
      isControl: true,
    };
  }
  const hash = fnv1aHash32(`${experiment.id}:${viewerKey}`);
  return variants[hash % variants.length];
}

export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-ax * ax);
  return sign * y;
}

export function standardNormalCdf(z: number): number {
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

export function computeTwoProportionZTest(
  successA: number,
  totalA: number,
  successB: number,
  totalB: number
): { zScore: number; pValue: number; isSignificant95: boolean } {
  if (totalA <= 0 || totalB <= 0) {
    return { zScore: 0, pValue: 1, isSignificant95: false };
  }
  const pA = successA / totalA;
  const pB = successB / totalB;
  const pooled = (successA + successB) / (totalA + totalB);
  const se = Math.sqrt(Math.max(0, pooled * (1 - pooled) * (1 / totalA + 1 / totalB)));
  if (se <= 1e-12) {
    return { zScore: 0, pValue: 1, isSignificant95: false };
  }
  const z = (pB - pA) / se;
  const pValue = Math.max(0, Math.min(1, 2 * (1 - standardNormalCdf(Math.abs(z)))));
  return {
    zScore: Number(z.toFixed(4)),
    pValue: Number(pValue.toFixed(6)),
    isSignificant95: pValue < 0.05,
  };
}

export function computeVariantMetrics(
  variants: AbVariantConfig[],
  events: AbExperimentEventDoc[]
): AbVariantMetric[] {
  const map = new Map<string, { impKeys: Set<string>; clickKeys: Set<string>; watchSec: number }>();
  for (const v of variants) {
    map.set(v.id, { impKeys: new Set(), clickKeys: new Set(), watchSec: 0 });
  }

  for (const ev of events) {
    const bucket = map.get(ev.variantId);
    if (!bucket) continue;
    const dedupId = `${ev.viewerKey}:${ev.sessionKey}`;
    if (ev.eventType === 'impression') {
      bucket.impKeys.add(dedupId);
    } else if (ev.eventType === 'click') {
      bucket.clickKeys.add(dedupId);
    } else if (ev.eventType === 'watch_time') {
      const delta = Number(ev.watchSecDelta || 0);
      if (Number.isFinite(delta) && delta > 0) {
        bucket.watchSec += Math.min(600, delta);
      }
    }
  }

  return variants.map((v) => {
    const bucket = map.get(v.id)!;
    const impressions = bucket.impKeys.size;
    const clicks = bucket.clickKeys.size;
    const ctr = impressions > 0 ? Number((clicks / impressions).toFixed(4)) : 0;
    const avgWatchSec = clicks > 0
      ? Number((bucket.watchSec / clicks).toFixed(1))
      : impressions > 0
        ? Number((bucket.watchSec / impressions).toFixed(1))
        : 0;
    return {
      variantId: v.id,
      impressions,
      clicks,
      ctr,
      totalWatchSec: Number(bucket.watchSec.toFixed(1)),
      avgWatchSec,
    };
  });
}

export function evaluateAbExperiment(
  experiment: AbExperimentDoc,
  events: AbExperimentEventDoc[]
): AbDecisionResult {
  const metrics = computeVariantMetrics(experiment.variants, events);
  const controlConfig = experiment.variants.find((v) => v.isControl) || experiment.variants[0];
  const controlMetric = metrics.find((m) => m.variantId === controlConfig.id) || metrics[0];
  const minSamples = Math.max(1, experiment.minImpressionsPerVariant || 100);
  const minWatchRatio = Math.max(0.1, experiment.minWatchRatioVsControl || 0.7);

  if (experiment.winningVariantId && experiment.status === 'completed' && experiment.auditLog?.some((a) => a.action === 'manual_override')) {
    return {
      status: 'manual_override',
      leaderVariantId: experiment.winningVariantId,
      controlVariantId: controlConfig.id,
      zScore: 0,
      pValue: 1,
      isSignificant95: false,
      guardrailPassed: true,
      reason: lt(
        `Creator manually selected variant "${experiment.winningVariantId}".`,
        `Kreator memilih varian "${experiment.winningVariantId}" secara manual.`
      ),
      metrics,
    };
  }

  const belowThreshold = metrics.filter((m) => m.impressions < minSamples);
  if (belowThreshold.length > 0) {
    return {
      status: 'insufficient_sample',
      leaderVariantId: null,
      controlVariantId: controlConfig.id,
      zScore: 0,
      pValue: 1,
      isSignificant95: false,
      guardrailPassed: true,
      reason: lt(
        `Waiting for at least ${minSamples} impressions per variant (lowest: ${Math.min(...metrics.map((m) => m.impressions))}).`,
        `Menunggu minimal ${minSamples} impresi per varian (terendah: ${Math.min(...metrics.map((m) => m.impressions))}).`
      ),
      metrics,
    };
  }

  // Rank candidates by CTR
  const sortedByCtr = [...metrics].sort((a, b) => b.ctr - a.ctr);
  const top = sortedByCtr[0];
  const challenger = sortedByCtr.find((m) => m.variantId !== controlMetric.variantId) || top;

  const compareTarget = top.variantId === controlMetric.variantId ? challenger : top;
  const stat = computeTwoProportionZTest(
    controlMetric.clicks,
    controlMetric.impressions,
    compareTarget.clicks,
    compareTarget.impressions
  );

  if (!stat.isSignificant95) {
    return {
      status: 'inconclusive',
      leaderVariantId: top.variantId,
      controlVariantId: controlConfig.id,
      zScore: stat.zScore,
      pValue: stat.pValue,
      isSignificant95: false,
      guardrailPassed: true,
      reason: lt(
        `CTR difference is not yet statistically significant (p=${stat.pValue.toFixed(4)} >= 0.05).`,
        `Perbedaan CTR belum signifikan secara statistik (p=${stat.pValue.toFixed(4)} >= 0.05).`
      ),
      metrics,
    };
  }

  const winnerMetric = stat.zScore >= 0 ? compareTarget : controlMetric;
  const guardrailPassed =
    controlMetric.avgWatchSec <= 0 ||
    winnerMetric.avgWatchSec >= controlMetric.avgWatchSec * minWatchRatio;

  if (!guardrailPassed) {
    return {
      status: 'guardrail_blocked',
      leaderVariantId: winnerMetric.variantId,
      controlVariantId: controlConfig.id,
      zScore: stat.zScore,
      pValue: stat.pValue,
      isSignificant95: true,
      guardrailPassed: false,
      reason: lt(
        `Retention guardrail triggered: variant "${winnerMetric.variantId}" avg watch (${winnerMetric.avgWatchSec}s) dropped below ${(minWatchRatio * 100).toFixed(0)}% of baseline (${controlMetric.avgWatchSec}s).`,
        `Guardrail retensi aktif: rata-rata tonton varian "${winnerMetric.variantId}" (${winnerMetric.avgWatchSec}s) turun di bawah ${(minWatchRatio * 100).toFixed(0)}% baseline (${controlMetric.avgWatchSec}s).`
      ),
      metrics,
    };
  }

  return {
    status: 'winner_found',
    leaderVariantId: winnerMetric.variantId,
    controlVariantId: controlConfig.id,
    zScore: stat.zScore,
    pValue: stat.pValue,
    isSignificant95: true,
    guardrailPassed: true,
    reason: lt(
      `Variant "${winnerMetric.variantId}" is a statistically significant winner (CTR ${(winnerMetric.ctr * 100).toFixed(2)}%, z=${stat.zScore}, p=${stat.pValue}).`,
      `Varian "${winnerMetric.variantId}" unggul signifikan (CTR ${(winnerMetric.ctr * 100).toFixed(2)}%, z=${stat.zScore}, p=${stat.pValue}).`
    ),
    metrics,
  };
}

export async function getAbExperimentForVideo(videoId: string): Promise<AbExperimentDoc | null> {
  const all = await idbGetAll<AbExperimentDoc>('ab_experiments').catch(() => []);
  const matching = all
    .filter((e) => e.videoId === videoId)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  return matching[0] || null;
}

export async function getRunningAbExperimentsMap(): Promise<Map<string, AbExperimentDoc>> {
  const all = await idbGetAll<AbExperimentDoc>('ab_experiments').catch(() => []);
  const map = new Map<string, AbExperimentDoc>();
  for (const exp of all) {
    if (exp.status === 'running') {
      map.set(exp.videoId, exp);
    }
  }
  return map;
}

export async function getAbExperimentEvents(experimentId: string): Promise<AbExperimentEventDoc[]> {
  const all = await idbGetAll<AbExperimentEventDoc>('ab_experiment_events').catch(() => []);
  return all.filter((ev) => ev.experimentId === experimentId);
}

export async function recordAbTelemetryEvent(params: {
  experiment: AbExperimentDoc;
  variantId: string;
  eventType: 'impression' | 'click' | 'watch_time';
  watchSecDelta?: number;
  viewerKey?: string;
  sessionKey?: string;
}): Promise<boolean> {
  if (params.experiment.status !== 'running') return false;
  if (isIncognitoActive()) return false;

  // Skip likely headless automation unless explicitly invoked with viewerKey override in unit tests
  if (typeof navigator !== 'undefined' && (navigator as any).webdriver && !params.viewerKey) {
    return false;
  }

  const viewerKey = params.viewerKey || getAbViewerKey();
  const sessionKey = params.sessionKey || AB_SESSION_KEY;

  if (params.eventType === 'impression' || params.eventType === 'click') {
    const dedup = `${params.experiment.id}:${params.variantId}:${viewerKey}:${sessionKey}:${params.eventType}`;
    if (dedupMemorySet.has(dedup)) return false;

    if (params.eventType === 'click') {
      const clickKey = `${params.experiment.id}:${viewerKey}`;
      const lastClick = lastClickTsByExpViewer.get(clickKey) || 0;
      if (Date.now() - lastClick < 800) return false;
      lastClickTsByExpViewer.set(clickKey, Date.now());
    }

    const existing = await idbGetAll<AbExperimentEventDoc>('ab_experiment_events').catch(() => []);
    if (
      existing.some(
        (ev) =>
          ev.experimentId === params.experiment.id &&
          ev.variantId === params.variantId &&
          ev.viewerKey === viewerKey &&
          ev.sessionKey === sessionKey &&
          ev.eventType === params.eventType
      )
    ) {
      dedupMemorySet.add(dedup);
      return false;
    }
    dedupMemorySet.add(dedup);
  }

  const delta = params.eventType === 'watch_time' ? Math.max(0, Math.min(600, Number(params.watchSecDelta || 0))) : undefined;
  if (params.eventType === 'watch_time' && (!delta || delta <= 0)) return false;

  const doc: AbExperimentEventDoc = {
    id: `abe_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    experimentId: params.experiment.id,
    videoId: params.experiment.videoId,
    ownerUid: params.experiment.ownerUid,
    variantId: params.variantId,
    viewerKey,
    eventType: params.eventType,
    watchSecDelta: delta,
    sessionKey,
    createdAt: new Date().toISOString(),
  };
  await idbPut('ab_experiment_events', doc);
  return true;
}

export async function saveAbExperiment(params: {
  video: VideoDoc;
  variants: AbVariantConfig[];
  minImpressionsPerVariant?: number;
  minWatchRatioVsControl?: number;
  startImmediately?: boolean;
}): Promise<AbExperimentDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to manage A/B Experiments.', 'Masuk akun untuk mengelola Eksperimen A/B.'));
  if (params.video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner can create A/B experiments.', 'Hanya pemilik video yang dapat membuat eksperimen A/B.'));
  }

  const cleanedVariants: AbVariantConfig[] = params.variants.map((v, idx) => ({
    id: idx === 0 ? 'control' : v.id || `v${idx + 1}`,
    label: v.label?.trim() || (idx === 0 ? lt('Control (Original)', 'Kontrol (Asli)') : lt(`Variant ${idx + 1}`, `Varian ${idx + 1}`)),
    title: String(v.title || params.video.title).trim(),
    thumbnailUrl: String(v.thumbnailUrl || params.video.thumbnailUrl).trim(),
    isControl: idx === 0,
  }));

  if (cleanedVariants.length < 2 || cleanedVariants.length > 3) {
    throw new Error(lt('A/B experiments require 2 to 3 variants.', 'Eksperimen A/B wajib memiliki 2 hingga 3 varian.'));
  }
  const uniqueThumbs = new Set(cleanedVariants.map((v) => v.thumbnailUrl)).size;
  const uniqueTitles = new Set(cleanedVariants.map((v) => v.title)).size;
  if (uniqueThumbs > 3) throw new Error(lt('Maximum 3 thumbnail variants.', 'Maksimal 3 varian thumbnail.'));
  if (uniqueTitles > 2) throw new Error(lt('Maximum 2 title variants.', 'Maksimal 2 varian judul.'));

  const existing = await getAbExperimentForVideo(params.video.id);
  const nowIso = new Date().toISOString();
  const nextStatus: AbExperimentStatus = params.startImmediately
    ? 'running'
    : existing?.status || 'draft';

  const doc: AbExperimentDoc = {
    id: existing?.id || `ab_${params.video.id}`,
    videoId: params.video.id,
    ownerUid: params.video.ownerUid,
    status: nextStatus,
    baselineTitle: existing?.baselineTitle || params.video.title,
    baselineThumbnailUrl: existing?.baselineThumbnailUrl || params.video.thumbnailUrl,
    variants: cleanedVariants,
    minImpressionsPerVariant: Math.max(10, Math.min(5000, params.minImpressionsPerVariant ?? 100)),
    minWatchRatioVsControl: Math.max(0.3, Math.min(1.0, params.minWatchRatioVsControl ?? 0.7)),
    auditLog: [
      ...(existing?.auditLog || []),
      {
        at: nowIso,
        actorUid: user.id,
        action: existing ? 'updated' : 'created',
        note: params.startImmediately
          ? lt('Experiment configuration saved and started.', 'Konfigurasi eksperimen disimpan dan dijalankan.')
          : lt('Experiment configuration saved.', 'Konfigurasi eksperimen disimpan.'),
      },
    ],
    startedAt: params.startImmediately ? existing?.startedAt || nowIso : existing?.startedAt,
    createdAt: existing?.createdAt || nowIso,
    updatedAt: nowIso,
  };

  await dataService.setDocument('ab_experiments', doc.id, doc);
  return doc;
}

export async function updateAbExperimentLifecycle(
  experimentId: string,
  action: 'start' | 'pause' | 'stop'
): Promise<AbExperimentDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to update experiment status.', 'Masuk akun untuk mengubah status eksperimen.'));

  const existing = await dataService.getDocument<AbExperimentDoc>('ab_experiments', experimentId);
  if (!existing) throw new Error(lt('A/B experiment not found.', 'Eksperimen A/B tidak ditemukan.'));
  if (existing.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Not authorized to modify this experiment.', 'Tidak memiliki izin mengubah eksperimen ini.'));
  }

  const nowIso = new Date().toISOString();
  const statusMap: Record<'start' | 'pause' | 'stop', AbExperimentStatus> = {
    start: 'running',
    pause: 'paused',
    stop: 'completed',
  };
  const nextStatus = statusMap[action];
  const updated: AbExperimentDoc = {
    ...existing,
    status: nextStatus,
    startedAt: action === 'start' ? existing.startedAt || nowIso : existing.startedAt,
    endedAt: action === 'stop' ? nowIso : existing.endedAt,
    auditLog: [
      ...(existing.auditLog || []),
      {
        at: nowIso,
        actorUid: user.id,
        action,
        note: lt(
          `Status changed to ${nextStatus} (canonical metadata unchanged).`,
          `Status diubah menjadi ${nextStatus} (metadata kanonik tidak diubah otomatis).`
        ),
      },
    ],
    updatedAt: nowIso,
  };
  await dataService.setDocument('ab_experiments', existing.id, updated);
  return updated;
}

export async function applyAbVariantToCanonicalVideo(
  experimentId: string,
  variantId: string,
  isManualOverride = false
): Promise<{ experiment: AbExperimentDoc; video: VideoDoc }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to apply the experiment winner.', 'Masuk akun untuk menerapkan pemenang eksperimen.'));

  const exp = await dataService.getDocument<AbExperimentDoc>('ab_experiments', experimentId);
  if (!exp) throw new Error(lt('A/B experiment not found.', 'Eksperimen A/B tidak ditemukan.'));
  if (exp.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Not authorized to apply winner.', 'Tidak memiliki izin menerapkan pemenang.'));
  }

  const variant = exp.variants.find((v) => v.id === variantId);
  if (!variant) throw new Error(lt('A/B variant not found.', 'Varian A/B tidak ditemukan.'));

  const video = await dataService.getDocument<VideoDoc>('videos', exp.videoId);
  if (!video) throw new Error(lt('Target video not found.', 'Video target tidak ditemukan.'));

  const nowIso = new Date().toISOString();
  const updatedVideo: VideoDoc = {
    ...video,
    title: variant.title,
    thumbnailUrl: variant.thumbnailUrl,
    updatedAt: nowIso,
  };
  await idbPut('videos', updatedVideo);

  const updatedExp: AbExperimentDoc = {
    ...exp,
    status: 'completed',
    winningVariantId: variant.id,
    appliedVariantId: variant.id,
    endedAt: exp.endedAt || nowIso,
    auditLog: [
      ...(exp.auditLog || []),
      {
        at: nowIso,
        actorUid: user.id,
        action: isManualOverride ? 'manual_override' : 'apply_winner',
        note: lt(
          `Variant "${variant.label}" (${variant.id}) applied to video metadata.`,
          `Varian "${variant.label}" (${variant.id}) diterapkan ke metadata video.`
        ),
      },
    ],
    updatedAt: nowIso,
  };
  await dataService.setDocument('ab_experiments', exp.id, updatedExp);

  return { experiment: updatedExp, video: updatedVideo };
}

export async function rollbackAbExperimentToBaseline(
  experimentId: string
): Promise<{ experiment: AbExperimentDoc; video: VideoDoc }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to roll back.', 'Masuk akun untuk melakukan rollback.'));

  const exp = await dataService.getDocument<AbExperimentDoc>('ab_experiments', experimentId);
  if (!exp) throw new Error(lt('A/B experiment not found.', 'Eksperimen A/B tidak ditemukan.'));
  if (exp.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Not authorized to roll back experiment.', 'Tidak memiliki izin rollback eksperimen.'));
  }

  const video = await dataService.getDocument<VideoDoc>('videos', exp.videoId);
  if (!video) throw new Error(lt('Target video not found.', 'Video target tidak ditemukan.'));

  const nowIso = new Date().toISOString();
  const restoredVideo: VideoDoc = {
    ...video,
    title: exp.baselineTitle,
    thumbnailUrl: exp.baselineThumbnailUrl,
    updatedAt: nowIso,
  };
  await idbPut('videos', restoredVideo);

  const updatedExp: AbExperimentDoc = {
    ...exp,
    status: 'rolled_back',
    appliedVariantId: undefined,
    endedAt: nowIso,
    auditLog: [
      ...(exp.auditLog || []),
      {
        at: nowIso,
        actorUid: user.id,
        action: 'rollback_baseline',
        note: lt(
          'Video title and thumbnail restored to pre-experiment baseline.',
          'Judul dan thumbnail video dikembalikan ke baseline sebelum eksperimen.'
        ),
      },
    ],
    updatedAt: nowIso,
  };
  await dataService.setDocument('ab_experiments', exp.id, updatedExp);

  return { experiment: updatedExp, video: restoredVideo };
}
