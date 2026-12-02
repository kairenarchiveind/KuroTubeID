/**
 * KuroTube Centralized SFX System Unit & Integration Tests
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/sfx.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// ---------------------------------------------------------------------------
// Mock Web Audio API + Browser Globals
// ---------------------------------------------------------------------------
interface RecordedAudioGraph {
  contexts: MockAudioContext[];
  fetchCalls: string[];
  decodeCalls: number;
}

const graphState: RecordedAudioGraph = {
  contexts: [],
  fetchCalls: [],
  decodeCalls: 0,
};

function createFakeAudioParam(initial = 1) {
  const ops: Array<{ type: string; value: number; time: number }> = [];
  let val = initial;
  return {
    get value() {
      return val;
    },
    set value(v: number) {
      val = v;
      ops.push({ type: 'set', value: v, time: 0 });
    },
    setValueAtTime(v: number, time: number) {
      val = v;
      ops.push({ type: 'setValueAtTime', value: v, time });
    },
    linearRampToValueAtTime(v: number, time: number) {
      val = v;
      ops.push({ type: 'linearRampToValueAtTime', value: v, time });
    },
    cancelScheduledValues(time: number) {
      ops.push({ type: 'cancelScheduledValues', value: val, time });
    },
    ops,
  };
}

class MockGainNode {
  public readonly gain = createFakeAudioParam(1);
  public readonly connectedTo: any[] = [];
  public disconnected = false;
  connect(dest: any) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {
    this.disconnected = true;
  }
}

class MockDynamicsCompressorNode {
  public readonly threshold = createFakeAudioParam(-24);
  public readonly knee = createFakeAudioParam(30);
  public readonly ratio = createFakeAudioParam(12);
  public readonly attack = createFakeAudioParam(0.003);
  public readonly release = createFakeAudioParam(0.25);
  public readonly connectedTo: any[] = [];
  public disconnected = false;
  connect(dest: any) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {
    this.disconnected = true;
  }
}

class MockAudioBufferSourceNode {
  public buffer: any = null;
  public readonly playbackRate = createFakeAudioParam(1);
  public onended: (() => void) | null = null;
  public readonly connectedTo: any[] = [];
  public startedAt: number | null = null;
  public stopped = false;
  public disconnected = false;

  connect(dest: any) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {
    this.disconnected = true;
  }
  start(when = 0) {
    this.startedAt = when;
  }
  stop() {
    this.stopped = true;
  }
  triggerEnded() {
    this.onended?.();
  }
}

class MockAudioContext {
  public state: 'suspended' | 'running' | 'interrupted' | 'closed' = 'suspended';
  public currentTime = 10;
  public sampleRate = 44100;
  public destination = { kind: 'destination' };
  public readonly gainNodes: MockGainNode[] = [];
  public readonly compressors: MockDynamicsCompressorNode[] = [];
  public readonly sources: MockAudioBufferSourceNode[] = [];
  public resumeCalls = 0;

  constructor(_opts?: any) {
    graphState.contexts.push(this);
  }

  createGain() {
    const g = new MockGainNode();
    this.gainNodes.push(g);
    return g;
  }

  createDynamicsCompressor() {
    const c = new MockDynamicsCompressorNode();
    this.compressors.push(c);
    return c;
  }

  createBuffer(channels: number, length: number, sampleRate: number) {
    const data = new Float32Array(length);
    return {
      numberOfChannels: channels,
      length,
      sampleRate,
      duration: length / sampleRate,
      getChannelData: () => data,
    };
  }

  createBufferSource() {
    const src = new MockAudioBufferSourceNode();
    this.sources.push(src);
    return src;
  }

  async decodeAudioData(_data: ArrayBuffer) {
    graphState.decodeCalls += 1;
    return { duration: 0.4, length: 17640, numberOfChannels: 1, sampleRate: 44100, decodeIndex: graphState.decodeCalls };
  }

  async resume() {
    this.resumeCalls += 1;
    this.state = 'running';
  }

  async close() {
    this.state = 'closed';
  }
}

const memStorage = new Map<string, string>();
const mockLocalStorage = {
  getItem: (k: string) => (memStorage.has(k) ? memStorage.get(k)! : null),
  setItem: (k: string, v: string) => {
    memStorage.set(k, String(v));
  },
  removeItem: (k: string) => {
    memStorage.delete(k);
  },
  clear: () => {
    memStorage.clear();
  },
};

const docListeners = new Map<string, Set<Function>>();
let mockVisibilityState: 'visible' | 'hidden' = 'visible';

const mockDocument: any = {
  get visibilityState() {
    return mockVisibilityState;
  },
  addEventListener: (type: string, fn: Function) => {
    if (!docListeners.has(type)) docListeners.set(type, new Set());
    docListeners.get(type)!.add(fn);
  },
  removeEventListener: (type: string, fn: Function) => {
    docListeners.get(type)?.delete(fn);
  },
  dispatch: (type: string) => {
    for (const fn of Array.from(docListeners.get(type) || [])) {
      fn();
    }
  },
};

(globalThis as any).AudioContext = MockAudioContext;
(globalThis as any).localStorage = mockLocalStorage;
(globalThis as any).document = mockDocument;
(globalThis as any).fetch = async (url: string) => {
  graphState.fetchCalls.push(url);
  const rel = url.replace(/^\.\//, '');
  const fullPath = path.resolve(process.cwd(), 'public', rel);
  const bytes = fs.readFileSync(fullPath);
  return {
    ok: true,
    status: 200,
    arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  };
};

// Dynamic imports after shims are in place
const sfxConfig = await import('../../config/sfxConfig');
const soundMod = await import('../soundManager');
const delegationMod = await import('../sfxDelegation');
const catalogMod = await import('../gamificationCatalog');

const { soundManager } = soundMod;

function resetAllMocks() {
  soundManager.__resetForTesting();
  memStorage.clear();
  docListeners.clear();
  graphState.contexts.length = 0;
  graphState.fetchCalls.length = 0;
  graphState.decodeCalls = 0;
  mockVisibilityState = 'visible';
  soundManager.__resetForTesting();
}

// ---------------------------------------------------------------------------
// 1. Asset Verification & Config Invariants
// ---------------------------------------------------------------------------
test('All 15 approved .wav files exist under public/assets/aistudio with exact filenames', () => {
  assert.equal(sfxConfig.APPROVED_SFX_PATHS.length, 15);
  assert.equal(sfxConfig.UI_SOUND_PATHS.receive, './assets/aistudio/RecieveMessageSFX_0070b07e.wav');
  assert.equal(sfxConfig.UI_SOUND_PATHS.friendAccepted, './assets/aistudio/FriendAcceptedSFX_70eefb0d.wav');

  for (const relUrl of sfxConfig.APPROVED_SFX_PATHS) {
    const rel = relUrl.replace(/^\.\//, '');
    const fullPath = path.resolve(process.cwd(), 'public', rel);
    assert.equal(fs.existsSync(fullPath), true, `Missing asset: ${fullPath}`);
    const buf = fs.readFileSync(fullPath);
    assert.ok(buf.byteLength > 44, `Asset is too small to be valid WAV: ${fullPath}`);
    assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF', `Expected RIFF header in ${relUrl}`);
    assert.equal(buf.subarray(8, 12).toString('ascii'), 'WAVE', `Expected WAVE header in ${relUrl}`);
  }

  // Every sound key and achievement tier must map to a unique audio file
  assert.equal(new Set(sfxConfig.APPROVED_SFX_PATHS).size, 15);
});

test('Volume caps & defaults obey loudness specification (1.0 master default, 2.08x base gain, <= 1.0 per-sound gain)', () => {
  assert.equal(sfxConfig.DEFAULT_SFX_ENABLED, true);
  assert.equal(sfxConfig.DEFAULT_MASTER_VOLUME, 1.0);
  assert.equal(sfxConfig.MAX_LEGENDARY_VOLUME, 1.0);
  assert.equal(sfxConfig.BASE_LOUDNESS_MULTIPLIER, 2.08);
  for (const [key, vol] of Object.entries(sfxConfig.SFX_VOLUME)) {
    assert.ok(vol > 0 && vol <= 1.0, `Volume out of safe cap for ${key}: ${vol}`);
  }
});

// ---------------------------------------------------------------------------
// 2. Achievement Difficulty Coverage (All 36 Catalog Achievements)
// ---------------------------------------------------------------------------
test('All 36 catalog achievements have valid difficulty covering all 5 tiers and invalid fallback warns', () => {
  assert.equal(catalogMod.DEFAULT_ACHIEVEMENTS.length, 36);
  const seenTiers = new Set<string>();
  for (const ach of catalogMod.DEFAULT_ACHIEVEMENTS) {
    assert.equal(
      sfxConfig.isValidDifficulty(ach.difficulty),
      true,
      `Invalid difficulty on ${ach.id}: ${ach.difficulty}`
    );
    seenTiers.add(ach.difficulty);
  }
  assert.deepEqual(
    Array.from(seenTiers).sort(),
    ['easy', 'hard', 'legendary', 'medium', 'veryHard']
  );

  // Test invalid difficulty fallback
  const warnings: string[] = [];
  const origWarn = console.warn;
  console.warn = (msg?: any) => warnings.push(String(msg));
  try {
    const resolvedUndefined = sfxConfig.resolveAchievementDifficulty(undefined, 'test_missing');
    const resolvedBogus = sfxConfig.resolveAchievementDifficulty('impossible', 'test_bogus');
    assert.equal(resolvedUndefined, 'easy');
    assert.equal(resolvedBogus, 'easy');
    assert.equal(warnings.length, 2);
  } finally {
    console.warn = origWarn;
  }
});

// ---------------------------------------------------------------------------
// 3. Startup Preload, Audio Graph, First-Gesture Unlock & Visibility Resume
// ---------------------------------------------------------------------------
test('init() creates single AudioContext, routes masterGain -> DynamicsCompressor -> destination, and preloads all 15 WAVs', async () => {
  resetAllMocks();
  const snapshots: string[] = [];
  const unsub = soundManager.subscribeLoadingState((s) => snapshots.push(s.status));

  await soundManager.init();
  await soundManager.init(); // idempotent

  unsub();
  assert.equal(graphState.contexts.length, 1);
  assert.equal(graphState.fetchCalls.length, 15);
  assert.equal(graphState.decodeCalls, 15);

  const diag = soundManager.getDiagnostics();
  assert.equal(diag.cachedBufferCount, 15);
  assert.equal(soundManager.getLoadingState().status, 'ready');
  assert.equal(soundManager.getLoadingState().loadedCount, 15);
  assert.ok(snapshots.includes('loading'));
  assert.equal(snapshots[snapshots.length - 1], 'ready');

  const ctx = graphState.contexts[0];
  assert.equal(ctx.compressors.length, 1);
  const comp = ctx.compressors[0];
  assert.equal(comp.threshold.value, -2);
  assert.equal(comp.knee.value, 6);
  assert.equal(comp.ratio.value, 6);

  const masterGain = ctx.gainNodes[0];
  assert.equal(masterGain.gain.value, 2.08);
  assert.equal(masterGain.connectedTo[0], comp);
  assert.equal(comp.connectedTo[0], ctx.destination);

  // First user interaction unlocks suspended context with silent 1-frame buffer
  mockDocument.dispatch('pointerdown');
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(ctx.resumeCalls >= 1, true);
  assert.equal(ctx.state, 'running');
  assert.equal(soundManager.getDiagnostics().unlocked, true);

  // Visibility resume recovers suspended/interrupted context
  ctx.state = 'suspended';
  mockVisibilityState = 'visible';
  mockDocument.dispatch('visibilitychange');
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(ctx.state, 'running');
});

// ---------------------------------------------------------------------------
// 4. Playback Rules: Zero Runtime Fetching, Fades, Pitch Variation, Throttle & Cleanup
// ---------------------------------------------------------------------------
test('playSound uses cached buffers, applies 5ms fade-in, ±3% pitch only on regular/navigation, 40ms throttle, and cleans nodes', async () => {
  resetAllMocks();
  await soundManager.init();

  const ctx = graphState.contexts[0];
  const fetchesBefore = graphState.fetchCalls.length;
  const decodesBefore = graphState.decodeCalls;

  // Pitch variation keys: regular & navigation
  const regularRates: number[] = [];
  for (let i = 0; i < 6; i++) {
    soundManager.playSound('regular');
    await new Promise((r) => setTimeout(r, 45));
    const src = ctx.sources[ctx.sources.length - 1];
    regularRates.push(src.playbackRate.value);
    assert.ok(src.playbackRate.value >= 0.97 && src.playbackRate.value <= 1.03);
  }
  assert.ok(new Set(regularRates).size > 1, 'Expected random pitch variation across regular clicks');

  soundManager.playSound('navigation');
  const navSrc = ctx.sources[ctx.sources.length - 1];
  assert.ok(navSrc.playbackRate.value >= 0.97 && navSrc.playbackRate.value <= 1.03);

  // Fixed pitch 1.0 on non-pitch-varied keys
  for (const key of ['confirm', 'cancel', 'toggleOn', 'toggleOff', 'send', 'receive', 'notification'] as const) {
    soundManager.playSound(key);
    const src = ctx.sources[ctx.sources.length - 1];
    assert.equal(src.playbackRate.value, 1.0, `Expected fixed playbackRate 1.0 on ${key}`);
  }

  // Verify 5ms fade-in ramp on per-sound GainNode
  const latestGain = ctx.gainNodes[ctx.gainNodes.length - 1];
  const setOp = latestGain.gain.ops.find((o) => o.type === 'setValueAtTime');
  const rampOp = latestGain.gain.ops.find((o) => o.type === 'linearRampToValueAtTime');
  assert.equal(setOp?.value, 0.0001);
  assert.ok(rampOp && Math.abs(rampOp.time - setOp!.time - 0.005) < 1e-6);

  // Wait past 40ms throttle window so initial 'confirm'/'cancel' calls test a fresh burst
  await new Promise((r) => setTimeout(r, 45));

  // Verify 40ms per-key throttle suppresses rapid bursts of same key, without blocking another key
  const countBeforeBurst = ctx.sources.length;
  soundManager.playSound('confirm');
  soundManager.playSound('confirm'); // throttled (<40ms)
  soundManager.playSound('confirm'); // throttled (<40ms)
  soundManager.playSound('cancel');  // different key -> allowed immediately
  assert.equal(ctx.sources.length, countBeforeBurst + 2);

  // Verify zero fetch/decode during playback
  assert.equal(graphState.fetchCalls.length, fetchesBefore);
  assert.equal(graphState.decodeCalls, decodesBefore);

  // Node cleanup on natural end
  const firstActiveGain = ctx.gainNodes[1];
  const firstActiveSource = ctx.sources[0];
  firstActiveSource.triggerEnded();
  assert.equal(firstActiveSource.disconnected, true);
  assert.equal(firstActiveGain.disconnected, true);

  // stopAll(false) fades remaining active nodes out and cleans up
  soundManager.stopAll(false);
  await new Promise((r) => setTimeout(r, 25));
  assert.equal(soundManager.getDiagnostics().activeUiCount, 0);
});

// ---------------------------------------------------------------------------
// 5. Achievement Sorting, Sequential Queue & 30ms Fade Replacement
// ---------------------------------------------------------------------------
test('playAchievementBatch sorts easy -> legendary sequentially and replaces active achievement with 30ms fade', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];
  const initialSourceCount = ctx.sources.length;

  // Dispatch unsorted batch of 5 tiers
  soundManager.playAchievementBatch([
    { difficulty: 'legendary' },
    { difficulty: 'easy' },
    { difficulty: 'veryHard' },
    { difficulty: 'medium' },
    { difficulty: 'hard' },
  ]);

  // Only the first ('easy') should be playing synchronously
  assert.equal(ctx.sources.length, initialSourceCount + 1);
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, true);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 4);
  assert.equal(ctx.sources[ctx.sources.length - 1].playbackRate.value, 1.0);

  // Simulate natural completion through remaining sorted items
  for (let i = 0; i < 4; i++) {
    ctx.sources[ctx.sources.length - 1].triggerEnded();
  }
  assert.equal(ctx.sources.length, initialSourceCount + 5);
  ctx.sources[ctx.sources.length - 1].triggerEnded();
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, false);

  // Test interrupting active achievement with a new batch (30ms fade replacement)
  soundManager.playAchievementSound('easy');
  const interruptedSource = ctx.sources[ctx.sources.length - 1];
  soundManager.playAchievementBatch([{ difficulty: 'hard' }, { difficulty: 'medium' }]);

  // Interrupted sound fades & cleans up after ~32ms before 'medium' starts
  assert.equal(interruptedSource.stopped, false);
  await new Promise((r) => setTimeout(r, 45));
  assert.equal(interruptedSource.stopped, true);
  assert.equal(interruptedSource.disconnected, true);
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, true);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 1);
});

// ---------------------------------------------------------------------------
// 6. Settings Persistence, Validation & Live Mute / Volume Control
// ---------------------------------------------------------------------------
test('Settings validate corrupted localStorage values and mute/masterVolume affect playback immediately', async () => {
  resetAllMocks();
  mockLocalStorage.setItem(sfxConfig.SFX_STORAGE_KEYS.enabled, 'garbage');
  mockLocalStorage.setItem(sfxConfig.SFX_STORAGE_KEYS.masterVolume, '-99');
  soundManager.__resetForTesting();

  assert.equal(soundManager.isEnabled(), true);
  assert.equal(soundManager.getMasterVolume(), 1.0);

  mockLocalStorage.setItem(sfxConfig.SFX_STORAGE_KEYS.masterVolume, '99');
  soundManager.__resetForTesting();
  assert.equal(soundManager.getMasterVolume(), 1.0);

  await soundManager.init();
  const ctx = graphState.contexts[0];
  const masterGain = ctx.gainNodes[0];

  // Live volume update updates masterGainNode & persists
  const expectedScaledGain = Math.round(0.45 * 2.08 * 10000) / 10000;
  soundManager.setMasterVolume(0.45);
  assert.equal(masterGain.gain.value, expectedScaledGain);
  assert.equal(mockLocalStorage.getItem(sfxConfig.SFX_STORAGE_KEYS.masterVolume), '0.45');

  // Mute stops playback & blocks subsequent triggers
  soundManager.setEnabled(false);
  assert.equal(masterGain.gain.value, 0);
  const sourcesBeforeMute = ctx.sources.length;
  soundManager.playSound('confirm');
  soundManager.playAchievementSound('legendary');
  assert.equal(ctx.sources.length, sourcesBeforeMute);

  // Re-enabling restores masterVolume and allows playback
  soundManager.setEnabled(true);
  assert.equal(masterGain.gain.value, expectedScaledGain);
  soundManager.playSound('toggleOn');
  assert.equal(ctx.sources.length, sourcesBeforeMute + 1);
});

// ---------------------------------------------------------------------------
// 7. Capture-Phase Delegation Routing & Opt-Out
// ---------------------------------------------------------------------------
test('handleDelegatedClick routes explicit data-sfx, navigation anchors/tabs, regular buttons, and skips opt-out/disabled', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  const makeEl = (opts: {
    tagName: string;
    role?: string;
    sfx?: string;
    disabled?: boolean;
    ariaDisabled?: string;
  }) => {
    const el: any = {
      tagName: opts.tagName,
      disabled: Boolean(opts.disabled),
      getAttribute: (name: string) => {
        if (name === 'role') return opts.role ?? null;
        if (name === 'data-sfx') return opts.sfx ?? null;
        if (name === 'aria-disabled') return opts.ariaDisabled ?? null;
        return null;
      },
      contains: (other: any) => other === el,
      closest: (selector: string) => {
        if (selector === '[aria-disabled="true"], button:disabled') {
          return opts.disabled || opts.ariaDisabled === 'true' ? el : null;
        }
        if (selector === '[data-sfx]') {
          return opts.sfx !== undefined ? el : null;
        }
        if (selector.includes('button') || selector.includes('a[href]') || selector.includes('[data-sfx]')) {
          return el;
        }
        return null;
      },
    };
    return el;
  };

  // Disabled button -> no sound
  let before = ctx.sources.length;
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'BUTTON', disabled: true }),
  } as any);
  assert.equal(ctx.sources.length, before);

  // Explicit data-sfx="none" -> no sound
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'BUTTON', sfx: 'none' }),
  } as any);
  assert.equal(ctx.sources.length, before);

  // Explicit data-sfx="confirm" -> fixed pitch 1.0 & targetGain 0.25
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'BUTTON', sfx: 'confirm' }),
  } as any);
  assert.equal(ctx.sources.length, before + 1);
  assert.equal(ctx.sources[ctx.sources.length - 1].playbackRate.value, 1.0);

  // Regular button without data-sfx -> 'regular'
  before = ctx.sources.length;
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'BUTTON' }),
  } as any);
  assert.equal(ctx.sources.length, before + 1);

  // Anchor <a href> -> 'navigation'
  before = ctx.sources.length;
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'A' }),
  } as any);
  assert.equal(ctx.sources.length, before + 1);

  // Drawer trigger with explicit data-sfx="navigation" -> 'navigation'
  before = ctx.sources.length;
  await new Promise((r) => setTimeout(r, 45));
  delegationMod.handleDelegatedClick({
    button: 0,
    target: makeEl({ tagName: 'BUTTON', sfx: 'navigation' }),
  } as any);
  assert.equal(ctx.sources.length, before + 1);
  const drawerSrc = ctx.sources[ctx.sources.length - 1];
  assert.ok(drawerSrc.playbackRate.value >= 0.97 && drawerSrc.playbackRate.value <= 1.03);
});

// ---------------------------------------------------------------------------
// 8. Device Volume Detection & 200% Boost Scaling
// ---------------------------------------------------------------------------
test('computeDeviceBoostMultiplier and SoundManager scale all SFX up to 2x at 200% device boost while keeping 100% normal', async () => {
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(0), 0);
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(0.5), 1.0);
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(1.0), 1.0);
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(1.5), 1.5);
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(2.0), 2.0);
  assert.equal(sfxConfig.computeDeviceBoostMultiplier(3.5), 2.0);

  resetAllMocks();
  const mockListeners = new Map<string, Set<Function>>();
  const prevWindow = (globalThis as any).window;
  (globalThis as any).window = {
    AndroidVolume: {
      getVolume: () => 2.0,
    },
    addEventListener: (type: string, fn: Function) => {
      if (!mockListeners.has(type)) mockListeners.set(type, new Set());
      mockListeners.get(type)!.add(fn);
    },
    removeEventListener: (type: string, fn: Function) => {
      mockListeners.get(type)?.delete(fn);
    },
    dispatchEvent: (evt: any) => {
      for (const fn of Array.from(mockListeners.get(evt?.type) || [])) {
        fn(evt);
      }
      return true;
    },
  };

  try {
    soundManager.setMasterVolume(1.0);
    await soundManager.init();
    const ctx = graphState.contexts[0];
    const masterGain = ctx.gainNodes[0];
    const comp = ctx.compressors[0];

    // Initial 200% boost synced from AndroidVolume.getVolume() -> 2.0x multiplier * 2.08 base = 4.16
    assert.equal(soundManager.getDeviceVolumeRatio(), 2.0);
    assert.equal(soundManager.getDeviceBoostMultiplier(), 2.0);
    assert.equal(masterGain.gain.value, 4.16);
    assert.ok(Math.abs(sfxConfig.SFX_VOLUME.legendary * soundManager.getEffectiveMasterGain() - 4.16) < 1e-6);
    assert.ok(comp.threshold.value <= 0 && comp.threshold.value > -2); // opens toward -0.5 dB while clamped <= 0 dB

    // Device lowered to 100% -> 1.0x device * 2.08 base loudness multiplier (-2 dB limiter threshold)
    (globalThis as any).window.onDeviceVolumeChange(1.0);
    assert.equal(soundManager.getDeviceBoostMultiplier(), 1.0);
    assert.equal(masterGain.gain.value, 2.08);
    assert.equal(comp.threshold.value, -2);
    assert.ok(Math.abs(sfxConfig.SFX_VOLUME.legendary * soundManager.getEffectiveMasterGain() - 2.08) < 1e-6);

    // Device at 50% -> software multiplier stays 1.0x (hardware handles 50%, no double-attenuation)
    (globalThis as any).window.onDeviceVolumeChange(0.5);
    assert.equal(soundManager.getDeviceBoostMultiplier(), 1.0);
    assert.equal(masterGain.gain.value, 2.08);

    // Device muted (0%) -> master gain 0 & playback suppressed
    (globalThis as any).window.onDeviceVolumeChange(0);
    assert.equal(soundManager.getDeviceBoostMultiplier(), 0);
    assert.equal(masterGain.gain.value, 0);
    const beforeMutedPlay = ctx.sources.length;
    soundManager.playSound('confirm');
    assert.equal(ctx.sources.length, beforeMutedPlay);
  } finally {
    soundManager.__resetForTesting();
    (globalThis as any).window = prevWindow;
  }
});

// ---------------------------------------------------------------------------
// 9. playFriendAcceptedSFX(): Volume 0.95, 500ms Cooldown, Non-Interrupting & Try/Catch Safety
// ---------------------------------------------------------------------------
test('playFriendAcceptedSFX() plays predecoded AudioBuffer at volume 0.95, enforces 500ms guard, respects mute, and never throws', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  assert.equal(sfxConfig.SFX_VOLUME.friendAccepted, 0.95);
  assert.equal(sfxConfig.SFX_TIMINGS.friendAcceptedThrottleMs, 500);

  // Active achievement should NOT be stopped or interrupted by playFriendAcceptedSFX()
  soundManager.playAchievementSound('medium');
  const activeAchSrc = ctx.sources[ctx.sources.length - 1];
  const beforeCount = ctx.sources.length;

  soundMod.playFriendAcceptedSFX();
  assert.equal(ctx.sources.length, beforeCount + 1);
  assert.equal(activeAchSrc.stopped, false);
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, true);

  // Per-sound GainNode should ramp to 0.95 with fixed playbackRate 1.0
  const friendSrc = ctx.sources[ctx.sources.length - 1];
  const friendGain = ctx.gainNodes[ctx.gainNodes.length - 1];
  assert.equal(friendSrc.playbackRate.value, 1.0);
  const rampOp = friendGain.gain.ops.find((o) => o.type === 'linearRampToValueAtTime');
  assert.equal(rampOp?.value, 0.95);

  // Repeated calls within 500ms must be ignored
  soundMod.playFriendAcceptedSFX();
  await new Promise((r) => setTimeout(r, 150));
  soundMod.playFriendAcceptedSFX();
  assert.equal(ctx.sources.length, beforeCount + 1);

  // Allowed again after > 500ms
  await new Promise((r) => setTimeout(r, 400));
  soundMod.playFriendAcceptedSFX();
  assert.equal(ctx.sources.length, beforeCount + 2);

  // Respects mute setting
  soundManager.setEnabled(false);
  await new Promise((r) => setTimeout(r, 520));
  soundMod.playFriendAcceptedSFX();
  assert.equal(ctx.sources.length, beforeCount + 2);
  soundManager.setEnabled(true);

  // Audio errors are caught cleanly without throwing
  const origCreateBufferSource = ctx.createBufferSource.bind(ctx);
  ctx.createBufferSource = () => {
    throw new Error('Simulated AudioContext failure');
  };
  await new Promise((r) => setTimeout(r, 520));
  assert.doesNotThrow(() => {
    soundMod.playFriendAcceptedSFX();
  });
  ctx.createBufferSource = origCreateBufferSource;
});

// ---------------------------------------------------------------------------
// 10. Peak Normalization, Package Bundling Coverage & Switch Role Routing
// ---------------------------------------------------------------------------
test('normalizeAudioBufferPeak boosts quiet WAV buffers toward 0.96 peak without clipping and ignores metadata-only mocks', () => {
  const ctx = new MockAudioContext();
  const quietBuf = ctx.createBuffer(1, 4, 44100);
  const samples = quietBuf.getChannelData();
  samples[0] = 0.0625;
  samples[1] = -0.125;
  samples[2] = 0.05;
  samples[3] = 0;

  soundMod.normalizeAudioBufferPeak(quietBuf as any, 0.96, 10);
  const newPeak = Math.max(...Array.from(samples).map((v) => Math.abs(v)));
  assert.ok(Math.abs(newPeak - 0.96) < 1e-4, `Expected normalized peak ~0.96, got ${newPeak}`);

  const metaOnly: any = { duration: 0.4, length: 17640, numberOfChannels: 1, sampleRate: 44100 };
  assert.equal(soundMod.normalizeAudioBufferPeak(metaOnly), metaOnly);
});

test('package.json build script approvedWav includes every filename from APPROVED_SFX_PATHS', () => {
  const pkgPath = path.resolve(process.cwd(), 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const buildScript = String(pkg?.scripts?.build || '');
  for (const relPath of sfxConfig.APPROVED_SFX_PATHS) {
    const filename = path.basename(relPath);
    assert.ok(
      buildScript.includes(filename),
      `package.json build script missing approved WAV asset: ${filename}`
    );
  }
});

test('handleDelegatedClick routes role="switch" dynamically via aria-checked to toggleOn / toggleOff', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  const makeSwitch = (ariaChecked: 'true' | 'false') => {
    const el: any = {
      tagName: 'BUTTON',
      disabled: false,
      getAttribute: (name: string) => {
        if (name === 'role') return 'switch';
        if (name === 'aria-checked') return ariaChecked;
        return null;
      },
      contains: (other: any) => other === el,
      closest: (selector: string) => {
        if (selector === '[aria-disabled="true"], button:disabled') return null;
        if (selector === '[data-sfx]') return null;
        if (selector.includes('[role="switch"]')) return el;
        return null;
      },
    };
    return el;
  };

  // Unchecked switch clicked -> transitioning ON -> toggleOn (pitch 1.0, gain 0.78)
  const beforeOn = ctx.sources.length;
  delegationMod.handleDelegatedClick({ button: 0, target: makeSwitch('false') } as any);
  assert.equal(ctx.sources.length, beforeOn + 1);
  assert.equal(ctx.sources[ctx.sources.length - 1].playbackRate.value, 1.0);
  const gainOn = ctx.gainNodes[ctx.gainNodes.length - 1].gain.ops.find(
    (o) => o.type === 'linearRampToValueAtTime'
  );
  assert.equal(gainOn?.value, sfxConfig.SFX_VOLUME.toggleOn);

  // Checked switch clicked -> transitioning OFF -> toggleOff
  const beforeOff = ctx.sources.length;
  delegationMod.handleDelegatedClick({ button: 0, target: makeSwitch('true') } as any);
  assert.equal(ctx.sources.length, beforeOff + 1);
  assert.equal(ctx.sources[ctx.sources.length - 1].playbackRate.value, 1.0);
  const gainOff = ctx.gainNodes[ctx.gainNodes.length - 1].gain.ops.find(
    (o) => o.type === 'linearRampToValueAtTime'
  );
  assert.equal(gainOff?.value, sfxConfig.SFX_VOLUME.toggleOff);
});

test('Every UI action and achievement tier plays its own distinct decoded AudioBuffer and markdown timestamps carry data-sfx="navigation"', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  const uiBuffers = new Set<number>();
  const uiActions: Array<() => void> = [
    () => soundManager.playRegular(),
    () => soundManager.playNavigation(),
    () => soundManager.playConfirm(),
    () => soundManager.playCancel(),
    () => soundManager.playToggleOn(),
    () => soundManager.playToggleOff(),
    () => soundManager.playSend(),
    () => soundManager.playReceive(),
    () => soundManager.playNotification(),
    () => soundManager.playFriendAccepted(),
  ];

  for (const trigger of uiActions) {
    const before = ctx.sources.length;
    trigger();
    assert.equal(ctx.sources.length, before + 1);
    const src = ctx.sources[ctx.sources.length - 1];
    assert.ok(src.buffer && typeof src.buffer.decodeIndex === 'number');
    uiBuffers.add(src.buffer.decodeIndex);
    src.triggerEnded();
  }
  assert.equal(uiBuffers.size, 10, 'All 10 UI actions must play 10 distinct WAV buffers');

  const achBuffers = new Set<number>();
  for (const tier of ['easy', 'medium', 'hard', 'veryHard', 'legendary'] as const) {
    soundManager.playAchievementSound(tier);
    const src = ctx.sources[ctx.sources.length - 1];
    assert.ok(src.buffer && typeof src.buffer.decodeIndex === 'number');
    assert.equal(uiBuffers.has(src.buffer.decodeIndex), false);
    achBuffers.add(src.buffer.decodeIndex);
    src.triggerEnded();
  }
  assert.equal(achBuffers.size, 5, 'All 5 achievement tiers must play 5 distinct WAV buffers');

  // Verify markdown timestamp buttons carry explicit navigation SFX
  const mdMod = await import('../../utils/markdownAndTimestamps');
  const html = mdMod.renderSafeMarkdownToHtml('Intro at 01:23 and outro 10:05');
  assert.ok(html.includes('data-sfx="navigation"'), 'Markdown timestamp button must have data-sfx="navigation"');
});

test('handleDelegatedClick routes role="tab" without explicit data-sfx to regular (not navigation)', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  soundManager.playRegular();
  const regularBufIndex = ctx.sources[ctx.sources.length - 1].buffer.decodeIndex;
  await new Promise((r) => setTimeout(r, 45));

  const tabEl: any = {
    tagName: 'BUTTON',
    disabled: false,
    getAttribute: (name: string) => (name === 'role' ? 'tab' : null),
    contains: (other: any) => other === tabEl,
    closest: (selector: string) => {
      if (selector === '[aria-disabled="true"], button:disabled') return null;
      if (selector === '[data-sfx]') return null;
      if (selector.includes('[role="tab"]')) return tabEl;
      return null;
    },
  };

  const before = ctx.sources.length;
  delegationMod.handleDelegatedClick({ button: 0, target: tabEl } as any);
  assert.equal(ctx.sources.length, before + 1);
  assert.equal(ctx.sources[ctx.sources.length - 1].buffer.decodeIndex, regularBufIndex);
});

test('playAchievementBatch waits for active confirm SFX to finish before playing and deduplicates unlocked badgeIds across all 5 tiers', async () => {
  resetAllMocks();
  await soundManager.init();
  const ctx = graphState.contexts[0];

  // Record expected buffer indices
  soundManager.playConfirm();
  const confirmBufIndex = ctx.sources[ctx.sources.length - 1].buffer.decodeIndex;
  ctx.sources[ctx.sources.length - 1].triggerEnded();
  await new Promise((r) => setTimeout(r, 45));

  // Start ConfirmTapButtonSFX (e.g. buying an item in Toko Kuro)
  soundManager.playConfirm();
  const activeConfirmSrc = ctx.sources[ctx.sources.length - 1];
  assert.equal(activeConfirmSrc.buffer.decodeIndex, confirmBufIndex);
  const countAfterConfirm = ctx.sources.length;

  // Dispatch achievement batch while confirm is still playing (including duplicate IDs)
  soundManager.playAchievementBatch([
    { difficulty: 'legendary', context: { id: 'ach_leg' } },
    { difficulty: 'easy', context: { id: 'ach_easy' } },
    { difficulty: 'easy', context: { id: 'ach_easy' } }, // duplicate ID should play only once
    { difficulty: 'medium', context: { id: 'ach_med' } },
    { difficulty: 'hard', context: { id: 'ach_hard' } },
    { difficulty: 'veryHard', context: { id: 'ach_vh' } },
  ]);

  // Achievement MUST NOT overlap synchronously with active confirm SFX
  assert.equal(ctx.sources.length, countAfterConfirm);
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, false);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 5);

  // Confirm finishes -> after 35ms gap, first achievement ('easy') starts automatically
  activeConfirmSrc.triggerEnded();
  assert.equal(ctx.sources.length, countAfterConfirm);
  await new Promise((r) => setTimeout(r, 55));

  assert.equal(ctx.sources.length, countAfterConfirm + 1);
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, true);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 4);

  // Drain remaining 4 tiers (medium, hard, veryHard, legendary)
  for (let i = 0; i < 4; i++) {
    ctx.sources[ctx.sources.length - 1].triggerEnded();
  }
  assert.equal(ctx.sources.length, countAfterConfirm + 5);
  ctx.sources[ctx.sources.length - 1].triggerEnded();
  assert.equal(soundManager.getDiagnostics().hasActiveAchievement, false);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 0);

  // Verify stopAll cancels a deferred confirm->achievement handoff cleanly
  await new Promise((r) => setTimeout(r, 45));
  soundManager.playConfirm();
  const secondConfirmSrc = ctx.sources[ctx.sources.length - 1];
  soundManager.playAchievementBatch([{ difficulty: 'hard', context: { id: 'ach_cancel_test' } }]);
  const countBeforeStop = ctx.sources.length;
  soundManager.stopAll(true);
  secondConfirmSrc.triggerEnded();
  await new Promise((r) => setTimeout(r, 55));
  assert.equal(ctx.sources.length, countBeforeStop);
  assert.equal(soundManager.getDiagnostics().queuedAchievementCount, 0);
});
