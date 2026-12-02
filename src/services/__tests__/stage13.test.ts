/**
 * KuroTube Stage 13: Adaptive Performance, Spoiler Guard, Mood Discovery,
 * Security Center Crypto, QR Matrix & Burst Rate Limiter Tests.
 *
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage13.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';

function installBrowserTestShims(): void {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();

  const makeReq = (executor: () => any) => {
    const req: any = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      try {
        req.result = executor();
        req.onsuccess?.({ target: req });
      } catch (err) {
        req.error = err;
        req.onerror?.({ target: req });
      }
    });
    return req;
  };

  const makeObjectStore = (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const map = stores.get(name)!;
    return {
      get: (key: string) => makeReq(() => (map.has(key) ? structuredClone(map.get(key)) : undefined)),
      put: (val: any) =>
        makeReq(() => {
          const k = val?.id ?? val?.path;
          map.set(k, structuredClone(val));
          return k;
        }),
      delete: (key: string) =>
        makeReq(() => {
          map.delete(key);
          return undefined;
        }),
      getAll: () => makeReq(() => Array.from(map.values()).map((v) => structuredClone(v))),
      clear: () =>
        makeReq(() => {
          map.clear();
          return undefined;
        }),
      createIndex: () => ({}),
    };
  };

  const fakeDb: any = {
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return makeObjectStore(name);
    },
    transaction: (name: string) => {
      const tx: any = {
        objectStore: () => makeObjectStore(name),
        oncomplete: null,
        onerror: null,
      };
      queueMicrotask(() => tx.oncomplete?.({}));
      return tx;
    },
  };

  const fakeIndexedDb = {
    open: () => {
      const req: any = { result: fakeDb, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        req.onupgradeneeded?.({ target: req });
        req.onsuccess?.({ target: req });
      });
      return req;
    },
  };

  const fakeLocalStorage = {
    get length() {
      return lsMap.size;
    },
    key: (idx: number) => Array.from(lsMap.keys())[idx] ?? null,
    getItem: (k: string) => (lsMap.has(k) ? lsMap.get(k)! : null),
    setItem: (k: string, v: string) => {
      lsMap.set(k, String(v));
    },
    removeItem: (k: string) => {
      lsMap.delete(k);
    },
    clear: () => {
      lsMap.clear();
    },
  };

  (globalThis as any).localStorage = fakeLocalStorage;
  if (typeof (globalThis as any).window === 'undefined') {
    (globalThis as any).window = {
      indexedDB: fakeIndexedDb,
      localStorage: fakeLocalStorage,
      dispatchEvent: () => true,
      matchMedia: () => ({
        matches: false,
        addEventListener: () => {},
        removeEventListener: () => {},
      }),
    };
  }
}

installBrowserTestShims();

const { evaluatePerformanceTier, resolvePerformanceEffects } = await import('../../utils/performancePolicy');
const { evaluateSpoilerProtection, sanitizeSpoilerPreview, DEFAULT_SPOILER_SETTINGS } = await import(
  '../spoilerGuardService'
);
const {
  MOOD_DEFINITIONS,
  getTimeOfDayMoodSuggestion,
  videoMatchesMood,
  selectSurpriseVideoForMood,
} = await import('../moodService');
const { enforceRateLimit, clearRateLimitBucketsForTest } = await import('../../utils/rateLimiter');
const { generateQrMatrix, buildOtpAuthUri } = await import('../../utils/qrSvg');
const {
  generateBase32Secret,
  generateTotp,
  verifyTotpCode,
  encryptTotpSecret,
  decryptTotpSecret,
  generateRecoveryCodesPlaintext,
  hashRecoveryCode,
  hashAppLockPin,
  generateRandomHex,
  parseUserAgentInfo,
} = await import('../../utils/securityCrypto');

test('Adaptive Performance Engine: tier classification and visual/prefetch budget resolution', () => {
  const lowTier = evaluatePerformanceTier({
    hardwareConcurrency: 2,
    deviceMemoryGb: 2,
    measuredFps: 38,
    saveData: true,
    effectiveType: '2g',
    lowBattery: true,
  });
  assert.equal(lowTier, 'low');

  const highTier = evaluatePerformanceTier({
    hardwareConcurrency: 8,
    deviceMemoryGb: 8,
    measuredFps: 60,
    saveData: false,
    effectiveType: '4g',
    lowBattery: false,
  });
  assert.equal(highTier, 'high');

  const midTier = evaluatePerformanceTier({
    hardwareConcurrency: 4,
    deviceMemoryGb: 4,
    measuredFps: 52,
    saveData: false,
    effectiveType: '4g',
    lowBattery: false,
  });
  assert.equal(midTier, 'mid');

  const batterySaver = resolvePerformanceEffects({
    tier: 'high',
    mode: 'battery_saver',
    degradationLevel: 0,
    saveData: false,
    effectiveType: '4g',
    lowBattery: false,
    reducedMotion: false,
    prefetchEnabled: true,
  });
  assert.equal(batterySaver.enableAmbient, false);
  assert.equal(batterySaver.enableParticles, false);
  assert.equal(batterySaver.prefetchAllowed, false);
  assert.equal(batterySaver.animationBudget, 'minimal');

  const degraded = resolvePerformanceEffects({
    tier: 'high',
    mode: 'auto',
    degradationLevel: 2,
    saveData: false,
    effectiveType: '4g',
    lowBattery: false,
    reducedMotion: false,
    prefetchEnabled: true,
  });
  assert.equal(degraded.previewQuality, 'off');
  assert.equal(degraded.prefetchAllowed, false);
  assert.ok(degraded.maxDanmakuDensity <= 18);
});

test('Spoiler Guard: strictness modes, monotonic thresholds, series override, and notification sanitization', () => {
  const tagged = evaluateSpoilerProtection({
    settings: { ...DEFAULT_SPOILER_SETTINGS, enabled: true, strictness: 'spoiler_only' },
    contentIsSpoiler: true,
    maxReachedSec: 120,
  });
  assert.equal(tagged.shouldConceal, true);
  assert.equal(tagged.reason, 'tagged_spoiler');

  // Strict conceals content at t=50 when maxReached=45, while balanced (+8s buffer) allows t=50
  const strictAhead = evaluateSpoilerProtection({
    settings: { ...DEFAULT_SPOILER_SETTINGS, enabled: true, strictness: 'strict' },
    contentTimestampSec: 50,
    maxReachedSec: 45,
  });
  assert.equal(strictAhead.shouldConceal, true);

  const balancedBuffered = evaluateSpoilerProtection({
    settings: { ...DEFAULT_SPOILER_SETTINGS, enabled: true, strictness: 'balanced' },
    contentTimestampSec: 50,
    maxReachedSec: 45,
  });
  assert.equal(balancedBuffered.shouldConceal, false);

  // Per-series override (false -> disables protection on that series)
  const overridden = evaluateSpoilerProtection({
    settings: {
      ...DEFAULT_SPOILER_SETTINGS,
      enabled: true,
      perSeriesOverrides: { ser_1: false },
    },
    contentIsSpoiler: true,
    seriesId: 'ser_1',
  });
  assert.equal(overridden.shouldConceal, false);

  // Zero-leak notification/snippet sanitization
  const safePreview = sanitizeSpoilerPreview('Tokoh utama gugur di episode 12!', {
    isSpoiler: true,
    settings: { ...DEFAULT_SPOILER_SETTINGS, enabled: true },
  });
  assert.equal(safePreview.includes('gugur'), false);
  assert.equal(safePreview.includes('Spoiler Guard'), true);
});

test('Mood Discovery: exact 8 moods, time-of-day suggestion, matching, and non-repeating Surprise Me', () => {
  assert.equal(MOOD_DEFINITIONS.length, 8);
  const ids = MOOD_DEFINITIONS.map((m) => m.id);
  assert.deepEqual(ids, [
    'chill',
    'hype',
    'focus',
    'cozy',
    'emotional',
    'funny',
    'dark',
    'educational',
  ]);

  assert.equal(getTimeOfDayMoodSuggestion(new Date('2026-06-01T08:30:00')).primaryMood, 'focus');
  assert.equal(getTimeOfDayMoodSuggestion(new Date('2026-06-01T13:30:00')).primaryMood, 'educational');
  assert.equal(getTimeOfDayMoodSuggestion(new Date('2026-06-01T19:30:00')).primaryMood, 'chill');
  assert.equal(getTimeOfDayMoodSuggestion(new Date('2026-06-01T23:30:00')).primaryMood, 'cozy');

  const sampleVideos = [
    { id: 'v1', title: 'Action Battle', mood: 'hype' as const, zone: 'anime', tags: [] },
    { id: 'v2', title: 'Cozy Rain Cafe', mood: undefined, moodCounts: { cozy: 5, hype: 1 }, zone: 'musik', tags: [] },
    { id: 'v3', title: 'Hype Trailer', mood: 'hype' as const, zone: 'anime', tags: [] },
  ];

  assert.equal(videoMatchesMood(sampleVideos[1], 'cozy'), true);
  assert.equal(videoMatchesMood(sampleVideos[1], 'hype'), false);

  const surprise = selectSurpriseVideoForMood({
    videos: sampleVideos,
    mood: 'hype',
    watchedIds: new Set(['v1']),
    recentSurpriseIds: ['v1'],
    randomFn: () => 0,
  });
  assert.equal(surprise?.id, 'v3');
});

test('Rate Limiter: burst guard and temporary cooldown window enforcement', () => {
  clearRateLimitBucketsForTest();
  const baseRule = {
    key: 'test_burst_user',
    maxActions: 10,
    windowMs: 60_000,
    burstMaxActions: 3,
    burstWindowMs: 2_000,
    cooldownMs: 10_000,
    falsePositiveGraceCount: 0,
    label: 'komentar uji',
  };

  let t = 1_000_000;
  enforceRateLimit(baseRule, t);
  enforceRateLimit(baseRule, t + 100);
  enforceRateLimit(baseRule, t + 200);

  // 4th rapid hit inside 2s burst window throws & activates 10s cooldown
  assert.throws(() => enforceRateLimit(baseRule, t + 300), /terlalu cepat|Cooldown/i);

  // Still inside cooldown at t + 5000
  assert.throws(() => enforceRateLimit(baseRule, t + 5_000), /Batas sementara/i);

  // After cooldown expires (t + 11_000) succeeds cleanly
  enforceRateLimit(baseRule, t + 11_000);
});

test('Security Crypto & QR Matrix: TOTP generation/replay guard, PBKDF2/AES-GCM vault, recovery codes, PIN, UA & QR', async () => {
  const secret = generateBase32Secret(20);
  assert.ok(secret.length >= 32);

  const nowMs = 1_750_000_000_000;
  const code = generateTotp(secret, nowMs);
  assert.match(code, /^\d{6}$/);

  const validCheck = verifyTotpCode({ secretBase32: secret, code, nowMs });
  assert.equal(validCheck.valid, true);
  assert.ok(typeof validCheck.matchedStep === 'number');

  // Replay protection on same time step
  const replayCheck = verifyTotpCode({
    secretBase32: secret,
    code,
    nowMs,
    lastUsedStep: validCheck.matchedStep,
  });
  assert.equal(replayCheck.valid, false);
  assert.equal(replayCheck.replayed, true);

  // Encrypt + decrypt TOTP secret bound to UID
  const encrypted = await encryptTotpSecret(secret, 'usr_test_13');
  assert.notEqual(encrypted.verifierKey.includes(secret), true);
  const decrypted = await decryptTotpSecret({ ...encrypted, uid: 'usr_test_13' });
  assert.equal(decrypted, secret);

  // Recovery codes (10 unique) & salted hash equality (normalized hyphens/case)
  const recoveryCodes = generateRecoveryCodesPlaintext(10);
  assert.equal(recoveryCodes.length, 10);
  const h1 = await hashRecoveryCode(recoveryCodes[0], 'usr_test_13');
  const h2 = await hashRecoveryCode(recoveryCodes[0].toLowerCase().replace('-', ''), 'usr_test_13');
  assert.equal(h1, h2);

  // Salted App Lock PIN
  const pinSalt = generateRandomHex(16);
  const pinHashA = await hashAppLockPin('2580', pinSalt);
  const pinHashB = await hashAppLockPin('2580', pinSalt);
  const pinHashWrong = await hashAppLockPin('9999', pinSalt);
  assert.equal(pinHashA, pinHashB);
  assert.notEqual(pinHashA, pinHashWrong);

  // UA parser
  const ua = parseUserAgentInfo('Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP1A) AppleWebKit/537.36 Chrome/125.0 Mobile Safari/537.36');
  assert.equal(ua.os, 'Android 14');
  assert.equal(ua.deviceName, 'Pixel 8');
  assert.equal(ua.browser, 'Chrome');

  // Offline QR matrix & otpauth URI
  const uri = buildOtpAuthUri({ issuer: 'KuroTube', accountName: 'nana@kuro.id', secretBase32: secret });
  assert.ok(uri.startsWith('otpauth://totp/'));
  const matrix = generateQrMatrix(uri);
  assert.ok(matrix.length === 37 || matrix.length === 41);
  assert.equal(matrix[0].length, matrix.length);
  // Top-left finder corners are dark
  assert.equal(matrix[0][0], true);
  assert.equal(matrix[6][6], true);
});
