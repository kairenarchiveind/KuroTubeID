import { authService, dataService } from './index';
import { idbGet, idbGetAll } from './local/indexedDb';
import {
  SpoilerGuardSettings,
  SpoilerProgressDoc,
  SpoilerStrictness,
} from '../types';

const SPOILER_SETTINGS_PREFIX = 'kurotube_spoiler_guard_v1_';

export const DEFAULT_SPOILER_SETTINGS: SpoilerGuardSettings = {
  enabled: true,
  strictness: 'balanced',
  revealAllTemporary: false,
  perSeriesOverrides: {},
};

const listeners = new Set<() => void>();

export function subscribeSpoilerSettings(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function notifySpoilerSettingsChanged() {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {}
  });
}

function getSettingsStorageKey(uid?: string): string {
  const activeUid = uid || authService.getCurrentUser()?.id || 'guest';
  return `${SPOILER_SETTINGS_PREFIX}${activeUid}`;
}

export function getSpoilerSettings(uid?: string): SpoilerGuardSettings {
  if (typeof localStorage === 'undefined') {
    return { ...DEFAULT_SPOILER_SETTINGS, perSeriesOverrides: {} };
  }
  try {
    const raw = localStorage.getItem(getSettingsStorageKey(uid));
    if (!raw) return { ...DEFAULT_SPOILER_SETTINGS, perSeriesOverrides: {} };
    const parsed = JSON.parse(raw) as Partial<SpoilerGuardSettings>;
    const strictness: SpoilerStrictness =
      parsed.strictness === 'strict' ||
      parsed.strictness === 'balanced' ||
      parsed.strictness === 'spoiler_only'
        ? parsed.strictness
        : 'balanced';
    return {
      enabled: parsed.enabled !== false,
      strictness,
      revealAllTemporary: Boolean(parsed.revealAllTemporary),
      perSeriesOverrides:
        parsed.perSeriesOverrides && typeof parsed.perSeriesOverrides === 'object'
          ? { ...parsed.perSeriesOverrides }
          : {},
    };
  } catch {
    return { ...DEFAULT_SPOILER_SETTINGS, perSeriesOverrides: {} };
  }
}

export function saveSpoilerSettings(
  patch: Partial<SpoilerGuardSettings>,
  uid?: string
): SpoilerGuardSettings {
  const current = getSpoilerSettings(uid);
  const next: SpoilerGuardSettings = {
    ...current,
    ...patch,
    perSeriesOverrides: patch.perSeriesOverrides ?? current.perSeriesOverrides,
  };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(getSettingsStorageKey(uid), JSON.stringify(next));
    }
  } catch {}
  notifySpoilerSettingsChanged();
  return next;
}

export function setSeriesSpoilerOverride(
  seriesId: string,
  protect: boolean | null,
  uid?: string
): SpoilerGuardSettings {
  const current = getSpoilerSettings(uid);
  const nextOverrides = { ...current.perSeriesOverrides };
  if (protect === null) {
    delete nextOverrides[seriesId];
  } else {
    nextOverrides[seriesId] = protect;
  }
  return saveSpoilerSettings({ perSeriesOverrides: nextOverrides }, uid);
}

/**
 * Records monotonic highest watched timestamp (never decreases on rewind) in `spoiler_progress`.
 */
export async function recordMonotonicProgress(
  videoId: string,
  currentSec: number
): Promise<number> {
  const cleanSec = Math.max(0, Math.floor(Number(currentSec) || 0));
  const user = authService.getCurrentUser();
  if (!user) {
    // Guest fallback in localStorage (monotonic only)
    const key = `kurotube_guest_spoiler_prog_${videoId}`;
    try {
      const prev = Number(localStorage.getItem(key) || 0);
      const next = Math.max(prev, cleanSec);
      localStorage.setItem(key, String(next));
      return next;
    } catch {
      return cleanSec;
    }
  }

  const docId = `${user.id}_${videoId}`;
  const existing = await idbGet<SpoilerProgressDoc>('spoiler_progress', docId).catch(() => null);
  const prevMax = Number(existing?.maxReachedSec || 0);
  if (cleanSec <= prevMax) {
    return prevMax;
  }

  const nextDoc: SpoilerProgressDoc = {
    id: docId,
    uid: user.id,
    videoId,
    maxReachedSec: cleanSec,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('spoiler_progress', docId, nextDoc);
  return cleanSec;
}

export async function getMonotonicProgressSec(videoId: string): Promise<number> {
  const user = authService.getCurrentUser();
  if (!user) {
    try {
      return Number(localStorage.getItem(`kurotube_guest_spoiler_prog_${videoId}`) || 0);
    } catch {
      return 0;
    }
  }
  const doc = await idbGet<SpoilerProgressDoc>('spoiler_progress', `${user.id}_${videoId}`).catch(
    () => null
  );
  return Number(doc?.maxReachedSec || 0);
}

export async function getSpoilerProgressMap(): Promise<Record<string, number>> {
  const user = authService.getCurrentUser();
  if (!user) return {};
  const all = await idbGetAll<SpoilerProgressDoc>('spoiler_progress').catch(() => []);
  const map: Record<string, number> = {};
  for (const row of all) {
    if (row.uid === user.id) {
      map[row.videoId] = Math.max(map[row.videoId] || 0, Number(row.maxReachedSec || 0));
    }
  }
  return map;
}

export interface EvaluateSpoilerInput {
  settings: SpoilerGuardSettings;
  contentIsSpoiler?: boolean;
  contentTimestampSec?: number | null;
  videoSpoilerHeavy?: boolean;
  maxReachedSec?: number;
  seriesId?: string;
  currentEpisodeIndex?: number;
  targetEpisodeIndex?: number;
  isManuallyRevealed?: boolean;
}

export interface SpoilerEvaluationResult {
  shouldConceal: boolean;
  reason: 'none' | 'tagged_spoiler' | 'ahead_of_progress' | 'series_ahead' | 'spoiler_heavy_video';
  badgeLabel: string;
}

/**
 * Pure policy evaluator distinguishing all 3 strictness modes cleanly & safely even when episode order is missing.
 */
export function evaluateSpoilerProtection(input: EvaluateSpoilerInput): SpoilerEvaluationResult {
  const {
    settings,
    contentIsSpoiler = false,
    contentTimestampSec = null,
    videoSpoilerHeavy = false,
    maxReachedSec = 0,
    seriesId,
    currentEpisodeIndex,
    targetEpisodeIndex,
    isManuallyRevealed = false,
  } = input;

  if (!settings.enabled || settings.revealAllTemporary || isManuallyRevealed) {
    return { shouldConceal: false, reason: 'none', badgeLabel: '' };
  }

  // Per-series explicit override: false disables protection for that series, true enforces protection
  if (seriesId && Object.prototype.hasOwnProperty.call(settings.perSeriesOverrides, seriesId)) {
    const override = settings.perSeriesOverrides[seriesId];
    if (override === false) {
      return { shouldConceal: false, reason: 'none', badgeLabel: '' };
    }
  }

  if (contentIsSpoiler) {
    return {
      shouldConceal: true,
      reason: 'tagged_spoiler',
      badgeLabel: 'Mengandung Spoiler',
    };
  }

  // Episode order protection only applies when valid non-negative indices are actually present
  if (
    typeof currentEpisodeIndex === 'number' &&
    typeof targetEpisodeIndex === 'number' &&
    currentEpisodeIndex >= 0 &&
    targetEpisodeIndex > currentEpisodeIndex &&
    settings.strictness !== 'spoiler_only'
  ) {
    return {
      shouldConceal: true,
      reason: 'series_ahead',
      badgeLabel: `Episode Lanjutan (Ep ${targetEpisodeIndex + 1})`,
    };
  }

  if (videoSpoilerHeavy) {
    return {
      shouldConceal: true,
      reason: 'spoiler_heavy_video',
      badgeLabel: 'Video Penuh Spoiler',
    };
  }

  if (typeof contentTimestampSec === 'number' && Number.isFinite(contentTimestampSec) && contentTimestampSec > 0) {
    const bufferSec = settings.strictness === 'strict' ? 0 : settings.strictness === 'balanced' ? 8 : -1;
    if (bufferSec >= 0 && contentTimestampSec > maxReachedSec + bufferSec) {
      return {
        shouldConceal: true,
        reason: 'ahead_of_progress',
        badgeLabel: 'Di Depan Progres Tonton',
      };
    }
  }

  return { shouldConceal: false, reason: 'none', badgeLabel: '' };
}

/**
 * Ensures preview snippets or notifications never leak hidden spoiler text.
 */
export function sanitizeSpoilerPreview(
  rawText: string,
  options: { isSpoiler?: boolean; videoSpoilerHeavy?: boolean; settings?: SpoilerGuardSettings }
): string {
  const settings = options.settings || getSpoilerSettings();
  if (!settings.enabled || settings.revealAllTemporary) return rawText;
  if (options.isSpoiler) {
    return '[Spoiler disembunyikan oleh Spoiler Guard — ketuk untuk melihat]';
  }
  if (options.videoSpoilerHeavy) {
    return '[Konten ditandai mengandung spoiler utama]';
  }
  return rawText;
}
