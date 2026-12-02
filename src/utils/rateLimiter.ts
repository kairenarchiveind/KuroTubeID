export interface RateLimitRule {
  key: string;
  maxActions: number;
  windowMs: number;
  label: string;
  /** Optional short-window burst guard (e.g. 5 actions within 2 seconds triggers temporary cooldown) */
  burstMaxActions?: number;
  burstWindowMs?: number;
  /** Cooldown duration applied once burst or sustained limit repeatedly trips */
  cooldownMs?: number;
  /** Grace threshold of repeated violations before cooldown kicks in (reduces false positives) */
  falsePositiveGraceCount?: number;
  onViolation?: (info: {
    key: string;
    label: string;
    reason: 'window_limit' | 'burst_limit' | 'cooldown_active';
    waitSec: number;
  }) => void;
}

interface BucketState {
  timestamps: number[];
  cooldownUntilMs: number;
  recentViolations: number;
  lastViolationMs: number;
}

const buckets = new Map<string, BucketState>();
const globalViolationListeners = new Set<
  (info: { key: string; label: string; reason: 'window_limit' | 'burst_limit' | 'cooldown_active'; waitSec: number }) => void
>();

function getOrCreateBucket(key: string): BucketState {
  let state = buckets.get(key);
  if (!state) {
    state = {
      timestamps: [],
      cooldownUntilMs: 0,
      recentViolations: 0,
      lastViolationMs: 0,
    };
    buckets.set(key, state);
  }
  return state;
}

function notifyViolation(
  rule: RateLimitRule,
  reason: 'window_limit' | 'burst_limit' | 'cooldown_active',
  waitSec: number
): void {
  const payload = { key: rule.key, label: rule.label, reason, waitSec };
  try {
    rule.onViolation?.(payload);
  } catch {}
  globalViolationListeners.forEach((listener) => {
    try {
      listener(payload);
    } catch {}
  });
}

export function onRateLimitViolation(
  listener: (info: {
    key: string;
    label: string;
    reason: 'window_limit' | 'burst_limit' | 'cooldown_active';
    waitSec: number;
  }) => void
): () => void {
  globalViolationListeners.add(listener);
  return () => globalViolationListeners.delete(listener);
}

export function getCooldownRemainingMs(key: string, nowMs = Date.now()): number {
  const state = buckets.get(key);
  if (!state) return 0;
  return Math.max(0, state.cooldownUntilMs - nowMs);
}

export function enforceRateLimit(rule: RateLimitRule, nowMs = Date.now()): void {
  const state = getOrCreateBucket(rule.key);

  // Decay violation strike counter after quiet period (90s) to avoid false positives on normal users
  if (state.lastViolationMs > 0 && nowMs - state.lastViolationMs > 90_000) {
    state.recentViolations = 0;
  }

  // 1. Check active temporary cooldown first
  if (state.cooldownUntilMs > nowMs) {
    const waitSec = Math.max(1, Math.ceil((state.cooldownUntilMs - nowMs) / 1000));
    notifyViolation(rule, 'cooldown_active', waitSec);
    throw new Error(
      `Batas sementara aktif untuk ${rule.label}. Tunggu ${waitSec} detik sebelum mencoba lagi.`
    );
  }

  // Prune sliding window
  const cutoff = nowMs - rule.windowMs;
  const recent = state.timestamps.filter((ts) => ts > cutoff);

  // 2. Check burst limit if configured
  if (
    typeof rule.burstMaxActions === 'number' &&
    typeof rule.burstWindowMs === 'number' &&
    rule.burstMaxActions > 0 &&
    rule.burstWindowMs > 0
  ) {
    const burstCutoff = nowMs - rule.burstWindowMs;
    const burstHits = recent.filter((ts) => ts > burstCutoff);
    if (burstHits.length >= rule.burstMaxActions) {
      state.timestamps = recent;
      state.recentViolations += 1;
      state.lastViolationMs = nowMs;
      const grace = rule.falsePositiveGraceCount ?? 1;
      const appliedCooldown =
        state.recentViolations > grace
          ? rule.cooldownMs ?? Math.max(15_000, rule.burstWindowMs * 3)
          : Math.max(2_000, Math.min(8_000, rule.burstWindowMs));
      state.cooldownUntilMs = nowMs + appliedCooldown;
      const waitSec = Math.max(1, Math.ceil(appliedCooldown / 1000));
      notifyViolation(rule, 'burst_limit', waitSec);
      throw new Error(
        `Aktivitas ${rule.label} terlalu cepat. Cooldown ${waitSec} detik diterapkan.`
      );
    }
  }

  // 3. Check primary sliding window
  if (recent.length >= rule.maxActions) {
    const oldest = recent[0];
    const windowWaitMs = Math.max(1000, oldest + rule.windowMs - nowMs);
    state.timestamps = recent;
    state.recentViolations += 1;
    state.lastViolationMs = nowMs;
    const grace = rule.falsePositiveGraceCount ?? 1;
    if (rule.cooldownMs && state.recentViolations > grace) {
      state.cooldownUntilMs = nowMs + rule.cooldownMs;
    }
    const waitSec = Math.max(1, Math.ceil(Math.max(windowWaitMs, state.cooldownUntilMs - nowMs) / 1000));
    notifyViolation(rule, 'window_limit', waitSec);
    throw new Error(
      `Terlalu cepat mengirim ${rule.label}. Tunggu ${waitSec} detik sebelum mencoba lagi.`
    );
  }

  recent.push(nowMs);
  state.timestamps = recent;
  buckets.set(rule.key, state);
}

export function checkSlowModeRemainingSec(params: {
  lastSentAtIso?: string;
  slowModeSec: number;
  isPrivileged?: boolean;
  nowMs?: number;
}): number {
  if (params.isPrivileged || !params.slowModeSec || params.slowModeSec <= 0 || !params.lastSentAtIso) {
    return 0;
  }
  const now = params.nowMs ?? Date.now();
  const lastMs = new Date(params.lastSentAtIso).getTime();
  if (!Number.isFinite(lastMs)) return 0;
  const elapsedSec = (now - lastMs) / 1000;
  if (elapsedSec >= params.slowModeSec) return 0;
  return Math.max(1, Math.ceil(params.slowModeSec - elapsedSec));
}

export function resetRateLimitKey(key: string): void {
  buckets.delete(key);
}

export function clearRateLimitBucketsForTest(): void {
  buckets.clear();
}
