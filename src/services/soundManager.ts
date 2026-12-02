import {
  ACHIEVEMENT_SOUND_PATHS,
  APPROVED_SFX_PATHS,
  BASE_LOUDNESS_MULTIPLIER,
  DEFAULT_MASTER_VOLUME,
  DEFAULT_SFX_ENABLED,
  DEVICE_VOLUME_CHANGE_EVENT,
  DIFFICULTY_ORDER,
  Difficulty,
  LIMITER_SETTINGS,
  MAX_DEVICE_BOOST_MULTIPLIER,
  MAX_LEGENDARY_VOLUME,
  SFX_STORAGE_KEYS,
  SFX_TIMINGS,
  SFX_VOLUME,
  SoundKey,
  UI_SOUND_PATHS,
  computeDeviceBoostMultiplier,
  isValidSoundKey,
  resolveAchievementDifficulty,
} from '../config/sfxConfig';
import {
  acquireSharedAudioContext,
  releaseSharedAudioContext,
} from '../utils/sharedAudioContext';
import { logger } from '../utils/logger';

export type SfxLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface SfxLoadingState {
  status: SfxLoadStatus;
  loadedCount: number;
  totalCount: number;
  failedPaths: string[];
}

export interface SfxSettingsSnapshot {
  enabled: boolean;
  masterVolume: number;
  deviceVolumeRatio: number;
  deviceBoostMultiplier: number;
}

interface ActivePlayback {
  id: number;
  kind: 'ui' | 'achievement';
  key: SoundKey | Difficulty;
  source: AudioBufferSourceNode;
  gainNode: GainNode;
  durationSec: number;
  cleanupTimer: ReturnType<typeof setTimeout> | null;
  cleaned: boolean;
  onSettledCallbacks: Array<() => void>;
}

function getSafeLocalStorage(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return null;
}

function getNowMs(): number {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

export function normalizeAudioBufferPeak(
  buffer: AudioBuffer,
  targetPeak = 0.96,
  maxBoost = 10
): AudioBuffer {
  if (
    !buffer ||
    typeof buffer.getChannelData !== 'function' ||
    typeof buffer.numberOfChannels !== 'number' ||
    buffer.numberOfChannels <= 0
  ) {
    return buffer;
  }

  let peak = 0;
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const channelData = buffer.getChannelData(ch);
    if (!channelData) continue;
    for (let i = 0; i < channelData.length; i++) {
      const abs = Math.abs(channelData[i]);
      if (abs > peak) peak = abs;
    }
  }

  if (peak <= 1e-5 || peak >= targetPeak) {
    return buffer;
  }

  const gain = Math.min(targetPeak / peak, maxBoost);
  if (gain <= 1.01) {
    return buffer;
  }

  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const channelData = buffer.getChannelData(ch);
    if (!channelData) continue;
    for (let i = 0; i < channelData.length; i++) {
      const scaled = channelData[i] * gain;
      channelData[i] = scaled > 1 ? 1 : scaled < -1 ? -1 : scaled;
    }
  }

  return buffer;
}

export interface AchievementBatchItem {
  difficulty: Difficulty | string | undefined;
  context?: { id?: string; title?: string; titleId?: string } | string;
}

class SoundManager {
  private audioContext: AudioContext | null = null;
  private masterGainNode: GainNode | null = null;
  private compressorNode: DynamicsCompressorNode | null = null;

  private readonly bufferCache = new Map<string, AudioBuffer>();
  private readonly lastPlayedAt = new Map<string, number>();
  private readonly activeUiPlaybacks = new Set<ActivePlayback>();
  private activeAchievementPlayback: ActivePlayback | null = null;
  private achievementQueue: Difficulty[] = [];
  private achievementReplaceTimer: ReturnType<typeof setTimeout> | null = null;
  private confirmWaitTimer: ReturnType<typeof setTimeout> | null = null;
  private confirmWaitCleanup: (() => void) | null = null;
  private achievementGeneration = 0;
  private playbackIdSeq = 0;

  private enabled: boolean = DEFAULT_SFX_ENABLED;
  private masterVolume: number = DEFAULT_MASTER_VOLUME;
  private deviceVolumeRatio = 1.0;
  private initialized = false;
  private settingsHydrated = false;
  private unlocked = false;
  private unlockInProgress = false;
  private preloadPromise: Promise<void> | null = null;

  private loadingState: SfxLoadingState = {
    status: 'idle',
    loadedCount: 0,
    totalCount: APPROVED_SFX_PATHS.length,
    failedPaths: [],
  };

  private readonly loadingListeners = new Set<(state: SfxLoadingState) => void>();
  private readonly settingsListeners = new Set<(settings: SfxSettingsSnapshot) => void>();

  private unlockHandlerRef: (() => void) | null = null;
  private visibilityHandlerRef: (() => void) | null = null;
  private deviceVolumeEventHandlerRef: ((evt: Event) => void) | null = null;
  private installedDeviceVolumeBridgeFn: ((ratio: number) => void) | null = null;
  private previousDeviceVolumeBridgeFn: ((ratio: number) => void) | undefined = undefined;

  constructor() {
    this.loadSettingsFromStorage();
  }

  public init(): Promise<void> {
    this.loadSettingsFromStorage();
    this.syncDeviceVolumeFromNative();
    if (!this.initialized) {
      this.initialized = true;
      this.ensureAudioGraph();
      this.attachUnlockListeners();
      this.attachVisibilityListener();
      this.attachDeviceVolumeListeners();
    }
    return this.preloadApprovedBuffers();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getMasterVolume(): number {
    return this.masterVolume;
  }

  public getDeviceVolumeRatio(): number {
    return this.deviceVolumeRatio;
  }

  public getDeviceBoostMultiplier(): number {
    return computeDeviceBoostMultiplier(this.deviceVolumeRatio);
  }

  public getEffectiveMasterGain(): number {
    if (!this.enabled) return 0;
    const boost = this.getDeviceBoostMultiplier();
    return Math.round(this.masterVolume * boost * BASE_LOUDNESS_MULTIPLIER * 10000) / 10000;
  }

  public getSettings(): SfxSettingsSnapshot {
    return {
      enabled: this.enabled,
      masterVolume: this.masterVolume,
      deviceVolumeRatio: this.deviceVolumeRatio,
      deviceBoostMultiplier: this.getDeviceBoostMultiplier(),
    };
  }

  public getLoadingState(): SfxLoadingState {
    return {
      ...this.loadingState,
      failedPaths: [...this.loadingState.failedPaths],
    };
  }

  public subscribeLoadingState(listener: (state: SfxLoadingState) => void): () => void {
    this.loadingListeners.add(listener);
    listener(this.getLoadingState());
    return () => {
      this.loadingListeners.delete(listener);
    };
  }

  public subscribeSettings(listener: (settings: SfxSettingsSnapshot) => void): () => void {
    this.settingsListeners.add(listener);
    listener(this.getSettings());
    return () => {
      this.settingsListeners.delete(listener);
    };
  }

  public setEnabled(nextEnabled: boolean): void {
    const normalized = Boolean(nextEnabled);
    if (this.enabled === normalized) return;
    this.enabled = normalized;
    this.persistSettingsToStorage();
    this.applyMasterGainImmediate();

    if (!normalized) {
      this.achievementGeneration += 1;
      this.achievementQueue = [];
      this.clearPendingAchievementTimers();
      this.stopAll();
    }

    this.notifySettingsListeners();
  }

  public setMasterVolume(nextVolume: number): void {
    if (typeof nextVolume !== 'number' || !Number.isFinite(nextVolume)) {
      return;
    }
    const clamped = Math.max(0, Math.min(1, Math.round(nextVolume * 1000) / 1000));
    if (this.masterVolume === clamped) return;
    this.masterVolume = clamped;
    this.persistSettingsToStorage();
    this.applyMasterGainImmediate();
    this.notifySettingsListeners();
  }

  public setDeviceVolumeRatio(nextRatio: number): void {
    if (typeof nextRatio !== 'number' || !Number.isFinite(nextRatio)) {
      return;
    }
    const clamped = Math.max(
      0,
      Math.min(MAX_DEVICE_BOOST_MULTIPLIER, Math.round(nextRatio * 1000) / 1000)
    );
    if (this.deviceVolumeRatio === clamped) return;
    this.deviceVolumeRatio = clamped;
    this.applyMasterGainImmediate();
    this.notifySettingsListeners();
  }

  public playSound(sound: SoundKey): void {
    try {
      if (!isValidSoundKey(sound)) {
        logger.warn('sfx', `Unknown UI sound key: "${String(sound)}"`);
        return;
      }
      if (!this.enabled || this.masterVolume <= 0 || this.getDeviceBoostMultiplier() <= 0) return;

      const nowMs = getNowMs();
      const throttleMs =
        sound === 'friendAccepted' ? SFX_TIMINGS.friendAcceptedThrottleMs : SFX_TIMINGS.throttleMs;
      const lastMs = this.lastPlayedAt.get(sound);
      if (lastMs !== undefined && nowMs - lastMs < throttleMs) {
        return;
      }

      const path = UI_SOUND_PATHS[sound];
      const buffer = this.bufferCache.get(path);
      if (!buffer) {
        // Safely ignore requests before predecoded buffer is ready; never fetch/decode during playback
        return;
      }

      const ctx = this.ensureAudioGraph();
      if (!ctx || !this.masterGainNode) return;
      this.tryResumeContextIfSuspended(ctx);

      this.lastPlayedAt.set(sound, nowMs);

      const targetGain = Math.min(SFX_VOLUME[sound], MAX_LEGENDARY_VOLUME);
      const shouldVaryPitch = SFX_TIMINGS.pitchVariationKeys.includes(sound);
      const pitchRange = SFX_TIMINGS.pitchMax - SFX_TIMINGS.pitchMin;
      const playbackRate = shouldVaryPitch
        ? SFX_TIMINGS.pitchMin + Math.random() * pitchRange
        : 1.0;

      this.startPlayback({
        kind: 'ui',
        key: sound,
        buffer,
        targetGain,
        playbackRate,
      });
    } catch {
      // Never allow audio failures to break the app
    }
  }

  public playRegular(): void {
    this.playSound('regular');
  }

  public playNavigation(): void {
    this.playSound('navigation');
  }

  public playConfirm(): void {
    this.playSound('confirm');
  }

  public playCancel(): void {
    this.playSound('cancel');
  }

  public playToggleOn(): void {
    this.playSound('toggleOn');
  }

  public playToggleOff(): void {
    this.playSound('toggleOff');
  }

  public playSend(): void {
    this.playSound('send');
  }

  public playReceive(): void {
    this.playSound('receive');
  }

  public playNotification(): void {
    this.playSound('notification');
  }

  public playFriendAccepted(): void {
    this.playFriendAcceptedSFX();
  }

  public playFriendAcceptedSFX(): void {
    try {
      this.playSound('friendAccepted');
    } catch {
      // Never allow audio failures to break the app
    }
  }

  public playAchievement(level: Difficulty): void {
    this.playAchievementSound(level);
  }

  public playAchievementSound(difficulty: Difficulty): void {
    const resolved = resolveAchievementDifficulty(difficulty, 'playAchievementSound');
    this.playAchievementBatch([{ difficulty: resolved }]);
  }

  public playAchievementBatch(entries: AchievementBatchItem[]): void {
    if (!this.enabled || this.masterVolume <= 0 || this.getDeviceBoostMultiplier() <= 0) return;
    if (!Array.isArray(entries) || entries.length === 0) return;

    // Deduplicate identical badge IDs inside a single batch so each unlocked badge plays once
    const seenBatchBadgeIds = new Set<string>();
    const dedupedEntries: AchievementBatchItem[] = [];
    for (const entry of entries) {
      const badgeId =
        entry?.context && typeof entry.context === 'object' ? entry.context.id : undefined;
      if (badgeId) {
        if (seenBatchBadgeIds.has(badgeId)) continue;
        seenBatchBadgeIds.add(badgeId);
      }
      dedupedEntries.push(entry);
    }

    const resolvedList = dedupedEntries.map((entry) =>
      resolveAchievementDifficulty(entry.difficulty, entry.context)
    );
    const sortedBatch = [...resolvedList].sort(
      (a, b) => DIFFICULTY_ORDER[a] - DIFFICULTY_ORDER[b]
    );

    const generation = ++this.achievementGeneration;
    this.clearPendingAchievementTimers();

    const startAfterAnyActiveConfirm = () => {
      if (this.achievementGeneration !== generation) return;
      const activeConfirm = this.findActiveConfirmPlayback();
      if (activeConfirm) {
        this.waitForConfirmThenStartAchievements(activeConfirm, generation);
        return;
      }
      this.playNextAchievementInQueue(generation);
    };

    // If an achievement sound is already playing, fade it out over 30 ms, stop/clean it,
    // and then play the new sorted batch sequentially with zero overlap (also respecting any active confirm).
    if (this.activeAchievementPlayback) {
      this.achievementQueue = sortedBatch;
      const oldPlayback = this.activeAchievementPlayback;
      this.fadeAndStopPlayback(oldPlayback, SFX_TIMINGS.achievementReplaceFadeSec, startAfterAnyActiveConfirm);
      return;
    }

    this.achievementQueue = sortedBatch;
    startAfterAnyActiveConfirm();
  }

  public stopAll(immediate = false): void {
    const fadeSec = immediate ? 0 : SFX_TIMINGS.manualFadeOutSec;

    this.achievementGeneration += 1;
    this.achievementQueue = [];
    this.clearPendingAchievementTimers();

    for (const playback of Array.from(this.activeUiPlaybacks)) {
      this.fadeAndStopPlayback(playback, fadeSec);
    }

    if (this.activeAchievementPlayback) {
      this.fadeAndStopPlayback(this.activeAchievementPlayback, fadeSec);
    }
  }

  public destroy(): void {
    this.stopAll(true);
    this.detachListeners();

    if (this.masterGainNode) {
      try {
        this.masterGainNode.disconnect();
      } catch {
        // Ignore
      }
      this.masterGainNode = null;
    }
    if (this.compressorNode) {
      try {
        this.compressorNode.disconnect();
      } catch {
        // Ignore
      }
      this.compressorNode = null;
    }
    if (this.audioContext) {
      this.audioContext = null;
      releaseSharedAudioContext('sound-manager', { disposeOnLastRelease: true });
    }

    this.bufferCache.clear();
    this.lastPlayedAt.clear();
    this.initialized = false;
    this.unlocked = false;
    this.preloadPromise = null;
  }

  // Test & diagnostic helpers (no AudioNodes exposed)
  public getDiagnostics(): {
    initialized: boolean;
    unlocked: boolean;
    contextState: string;
    cachedBufferCount: number;
    cachedPaths: string[];
    activeUiCount: number;
    hasActiveAchievement: boolean;
    queuedAchievementCount: number;
    deviceVolumeRatio: number;
    deviceBoostMultiplier: number;
    effectiveMasterGain: number;
  } {
    return {
      initialized: this.initialized,
      unlocked: this.unlocked,
      contextState: this.audioContext?.state || 'none',
      cachedBufferCount: this.bufferCache.size,
      cachedPaths: Array.from(this.bufferCache.keys()),
      activeUiCount: this.activeUiPlaybacks.size,
      hasActiveAchievement: this.activeAchievementPlayback !== null,
      queuedAchievementCount: this.achievementQueue.length,
      deviceVolumeRatio: this.deviceVolumeRatio,
      deviceBoostMultiplier: this.getDeviceBoostMultiplier(),
      effectiveMasterGain: this.getEffectiveMasterGain(),
    };
  }

  public __resetForTesting(): void {
    this.destroy();
    this.enabled = DEFAULT_SFX_ENABLED;
    this.masterVolume = DEFAULT_MASTER_VOLUME;
    this.deviceVolumeRatio = 1.0;
    this.settingsHydrated = false;
    this.achievementGeneration = 0;
    this.achievementQueue = [];
    this.clearPendingAchievementTimers();
    this.loadingState = {
      status: 'idle',
      loadedCount: 0,
      totalCount: APPROVED_SFX_PATHS.length,
      failedPaths: [],
    };
    this.loadSettingsFromStorage();
  }

  private clearPendingAchievementTimers(): void {
    if (this.achievementReplaceTimer !== null) {
      clearTimeout(this.achievementReplaceTimer);
      this.achievementReplaceTimer = null;
    }
    if (this.confirmWaitTimer !== null) {
      clearTimeout(this.confirmWaitTimer);
      this.confirmWaitTimer = null;
    }
    if (this.confirmWaitCleanup) {
      this.confirmWaitCleanup();
      this.confirmWaitCleanup = null;
    }
  }

  private findActiveConfirmPlayback(): ActivePlayback | null {
    let latest: ActivePlayback | null = null;
    for (const p of this.activeUiPlaybacks) {
      if (p.kind === 'ui' && p.key === 'confirm' && !p.cleaned) {
        latest = p;
      }
    }
    return latest;
  }

  private waitForConfirmThenStartAchievements(
    confirmPlayback: ActivePlayback,
    generation: number
  ): void {
    let settled = false;
    const triggerNext = (delayMs: number) => {
      if (settled || this.achievementGeneration !== generation) return;
      settled = true;
      if (this.confirmWaitTimer !== null) {
        clearTimeout(this.confirmWaitTimer);
        this.confirmWaitTimer = null;
      }
      this.confirmWaitCleanup = null;
      const runIfCurrent = () => {
        this.confirmWaitTimer = null;
        if (this.achievementGeneration !== generation) return;
        const stillPlayingConfirm = this.findActiveConfirmPlayback();
        if (stillPlayingConfirm && stillPlayingConfirm.id !== confirmPlayback.id) {
          this.waitForConfirmThenStartAchievements(stillPlayingConfirm, generation);
          return;
        }
        this.playNextAchievementInQueue(generation);
      };
      if (delayMs <= 0) {
        runIfCurrent();
      } else {
        this.confirmWaitTimer = setTimeout(runIfCurrent, delayMs);
      }
    };

    const onConfirmSettled = () => {
      triggerNext(35);
    };

    confirmPlayback.onSettledCallbacks.push(onConfirmSettled);
    this.confirmWaitCleanup = () => {
      const idx = confirmPlayback.onSettledCallbacks.indexOf(onConfirmSettled);
      if (idx >= 0) confirmPlayback.onSettledCallbacks.splice(idx, 1);
    };

    const fallbackMs = Math.max(
      120,
      Math.min(
        4000,
        (Number.isFinite(confirmPlayback.durationSec) && confirmPlayback.durationSec > 0
          ? Math.ceil(confirmPlayback.durationSec * 1000)
          : 500) + 80
      )
    );
    this.confirmWaitTimer = setTimeout(() => {
      triggerNext(0);
    }, fallbackMs);
  }

  private playNextAchievementInQueue(generation: number): void {
    if (this.achievementGeneration !== generation) return;
    if (!this.enabled || this.masterVolume <= 0 || this.getDeviceBoostMultiplier() <= 0) {
      this.achievementQueue = [];
      return;
    }

    while (this.achievementQueue.length > 0) {
      const nextDiff = this.achievementQueue.shift()!;
      const path = ACHIEVEMENT_SOUND_PATHS[nextDiff];
      const buffer = this.bufferCache.get(path);
      if (!buffer) {
        // Buffer not ready/failed; safely skip without blocking subsequent queued items
        continue;
      }

      const targetGain = Math.min(SFX_VOLUME[nextDiff], MAX_LEGENDARY_VOLUME);
      const started = this.startPlayback(
        {
          kind: 'achievement',
          key: nextDiff,
          buffer,
          targetGain,
          playbackRate: 1.0,
        },
        () => {
          if (this.achievementGeneration === generation) {
            this.playNextAchievementInQueue(generation);
          }
        }
      );

      if (started) {
        return;
      }
    }
  }

  private ensureAudioGraph(): AudioContext | null {
    if (this.audioContext && this.audioContext.state !== 'closed') {
      return this.audioContext;
    }

    const ctx = acquireSharedAudioContext('sound-manager', { latencyHint: 'interactive' });
    if (!ctx) {
      return null;
    }

    try {
      const boost = this.getDeviceBoostMultiplier();
      const masterGain = ctx.createGain();
      masterGain.gain.value = this.getEffectiveMasterGain();

      const compressor = ctx.createDynamicsCompressor();
      if (compressor.threshold) {
        compressor.threshold.value = this.computeThresholdDbForBoost(boost);
      }
      if (compressor.knee) compressor.knee.value = LIMITER_SETTINGS.kneeDb;
      if (compressor.ratio) compressor.ratio.value = LIMITER_SETTINGS.ratio;
      if (compressor.attack) compressor.attack.value = LIMITER_SETTINGS.attackSec;
      if (compressor.release) compressor.release.value = LIMITER_SETTINGS.releaseSec;

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      this.audioContext = ctx;
      this.masterGainNode = masterGain;
      this.compressorNode = compressor;
      return ctx;
    } catch (err) {
      logger.warn('sfx', 'Unable to initialize Web Audio routing graph', { err });
      return null;
    }
  }

  private preloadApprovedBuffers(): Promise<void> {
    if (this.preloadPromise) {
      return this.preloadPromise;
    }

    const ctx = this.ensureAudioGraph();
    if (!ctx || typeof fetch !== 'function') {
      this.loadingState = {
        status: ctx ? 'ready' : 'error',
        loadedCount: 0,
        totalCount: APPROVED_SFX_PATHS.length,
        failedPaths: [],
      };
      this.notifyLoadingListeners();
      return Promise.resolve();
    }

    this.loadingState = {
      status: 'loading',
      loadedCount: this.bufferCache.size,
      totalCount: APPROVED_SFX_PATHS.length,
      failedPaths: [],
    };
    this.notifyLoadingListeners();

    const run = (async () => {
      let loadedCount = 0;
      const failedPaths: string[] = [];

      await Promise.all(
        APPROVED_SFX_PATHS.map(async (path) => {
          if (this.bufferCache.has(path)) {
            loadedCount += 1;
            this.updateLoadingProgress(loadedCount, failedPaths);
            return;
          }
          try {
            const response = await fetch(path);
            if (!response.ok) {
              throw new Error(`HTTP ${response.status}`);
            }
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = normalizeAudioBufferPeak(
              await this.decodeBuffer(ctx, arrayBuffer)
            );
            this.bufferCache.set(path, audioBuffer);
            loadedCount += 1;
          } catch (err) {
            failedPaths.push(path);
            logger.warn('sfx', `Failed to preload audio asset "${path}"`, { err });
          }
          this.updateLoadingProgress(loadedCount, failedPaths);
        })
      );

      this.loadingState = {
        status: failedPaths.length === APPROVED_SFX_PATHS.length ? 'error' : 'ready',
        loadedCount,
        totalCount: APPROVED_SFX_PATHS.length,
        failedPaths: [...failedPaths],
      };
      this.notifyLoadingListeners();
    })();

    this.preloadPromise = run;
    return run;
  }

  private async decodeBuffer(ctx: AudioContext, data: ArrayBuffer): Promise<AudioBuffer> {
    return await new Promise<AudioBuffer>((resolve, reject) => {
      let settled = false;
      const done = (buf: AudioBuffer) => {
        if (!settled) {
          settled = true;
          resolve(buf);
        }
      };
      const fail = (err: unknown) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      };

      try {
        const result = ctx.decodeAudioData(data, done, fail);
        if (result && typeof (result as Promise<AudioBuffer>).then === 'function') {
          (result as Promise<AudioBuffer>).then(done, fail);
        }
      } catch (err) {
        fail(err);
      }
    });
  }

  private updateLoadingProgress(loadedCount: number, failedPaths: string[]): void {
    this.loadingState = {
      status: 'loading',
      loadedCount,
      totalCount: APPROVED_SFX_PATHS.length,
      failedPaths: [...failedPaths],
    };
    this.notifyLoadingListeners();
  }

  private startPlayback(
    options: {
      kind: 'ui' | 'achievement';
      key: SoundKey | Difficulty;
      buffer: AudioBuffer;
      targetGain: number;
      playbackRate: number;
    },
    onNaturalEnd?: () => void
  ): boolean {
    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.masterGainNode) return false;

    try {
      const source = ctx.createBufferSource();
      source.buffer = options.buffer;
      if (source.playbackRate) {
        source.playbackRate.value = options.playbackRate;
      }

      const gainNode = ctx.createGain();
      const now = ctx.currentTime;
      const safeGain = Math.max(0.0001, Math.min(options.targetGain, MAX_LEGENDARY_VOLUME));

      if (typeof gainNode.gain.cancelScheduledValues === 'function') {
        gainNode.gain.cancelScheduledValues(now);
      }
      if (typeof gainNode.gain.setValueAtTime === 'function') {
        gainNode.gain.setValueAtTime(0.0001, now);
      } else {
        gainNode.gain.value = 0.0001;
      }
      if (typeof gainNode.gain.linearRampToValueAtTime === 'function') {
        gainNode.gain.linearRampToValueAtTime(safeGain, now + SFX_TIMINGS.fadeInSec);
      } else {
        gainNode.gain.value = safeGain;
      }

      source.connect(gainNode);
      gainNode.connect(this.masterGainNode);

      const playback: ActivePlayback = {
        id: ++this.playbackIdSeq,
        kind: options.kind,
        key: options.key,
        source,
        gainNode,
        durationSec: typeof options.buffer?.duration === 'number' ? options.buffer.duration : 0,
        cleanupTimer: null,
        cleaned: false,
        onSettledCallbacks: [],
      };

      if (options.kind === 'achievement') {
        this.activeAchievementPlayback = playback;
      } else {
        this.activeUiPlaybacks.add(playback);
      }

      source.onended = () => {
        const wasCleaned = playback.cleaned;
        this.cleanupPlaybackNodes(playback);
        if (!wasCleaned && onNaturalEnd) {
          onNaturalEnd();
        }
      };

      source.start(now);
      return true;
    } catch (err) {
      logger.warn('sfx', 'Playback failed', { err });
      return false;
    }
  }

  private fadeAndStopPlayback(
    playback: ActivePlayback,
    fadeOutSec: number,
    afterStopped?: () => void
  ): void {
    if (playback.cleaned) {
      afterStopped?.();
      return;
    }

    if (playback.cleanupTimer !== null) {
      clearTimeout(playback.cleanupTimer);
      playback.cleanupTimer = null;
    }

    const ctx = this.audioContext;
    if (!ctx || fadeOutSec <= 0 || ctx.state === 'closed') {
      this.cleanupPlaybackNodes(playback, true);
      afterStopped?.();
      return;
    }

    try {
      const now = ctx.currentTime;
      const gainParam = playback.gainNode.gain;
      const currentVal = Math.max(0.0001, gainParam.value || 0.0001);
      if (typeof gainParam.cancelScheduledValues === 'function') {
        gainParam.cancelScheduledValues(now);
      }
      if (typeof gainParam.setValueAtTime === 'function') {
        gainParam.setValueAtTime(currentVal, now);
      }
      if (typeof gainParam.linearRampToValueAtTime === 'function') {
        gainParam.linearRampToValueAtTime(0.0001, now + fadeOutSec);
      } else {
        gainParam.value = 0.0001;
      }
    } catch {
      // Fall back to direct cleanup below
    }

    const waitMs = Math.ceil(fadeOutSec * 1000) + 2;
    playback.cleanupTimer = setTimeout(() => {
      playback.cleanupTimer = null;
      this.cleanupPlaybackNodes(playback, true);
      afterStopped?.();
    }, waitMs);

    if (playback.kind === 'achievement' && this.achievementReplaceTimer === null && afterStopped) {
      this.achievementReplaceTimer = playback.cleanupTimer;
    }
  }

  private cleanupPlaybackNodes(playback: ActivePlayback, stopSource = false): void {
    if (playback.cleaned) return;
    playback.cleaned = true;

    if (playback.cleanupTimer !== null) {
      clearTimeout(playback.cleanupTimer);
      if (this.achievementReplaceTimer === playback.cleanupTimer) {
        this.achievementReplaceTimer = null;
      }
      playback.cleanupTimer = null;
    }

    playback.source.onended = null;

    if (stopSource) {
      try {
        playback.source.stop();
      } catch {
        // Source may already be stopped
      }
    }

    try {
      playback.source.disconnect();
    } catch {
      // Ignore already-disconnected errors
    }
    try {
      playback.gainNode.disconnect();
    } catch {
      // Ignore already-disconnected errors
    }

    if (playback.kind === 'achievement') {
      if (this.activeAchievementPlayback?.id === playback.id) {
        this.activeAchievementPlayback = null;
      }
    } else {
      this.activeUiPlaybacks.delete(playback);
    }

    if (playback.onSettledCallbacks.length > 0) {
      const cbs = playback.onSettledCallbacks.splice(0);
      for (const cb of cbs) {
        try {
          cb();
        } catch {
          // Ignore callback error
        }
      }
    }
  }

  private computeThresholdDbForBoost(boost: number): number {
    if (boost <= 1) {
      return LIMITER_SETTINGS.thresholdDb;
    }
    const boostHeadroomDb = Math.min(1.5, 20 * Math.log10(boost) * 0.25);
    return Math.min(0, Math.round((LIMITER_SETTINGS.thresholdDb + boostHeadroomDb) * 100) / 100);
  }

  private applyMasterGainImmediate(): void {
    if (!this.masterGainNode || !this.audioContext) return;
    const effective = this.getEffectiveMasterGain();
    const boost = this.getDeviceBoostMultiplier();
    const targetThreshold = this.computeThresholdDbForBoost(boost);
    try {
      const now = this.audioContext.currentTime;
      if (typeof this.masterGainNode.gain.setValueAtTime === 'function') {
        this.masterGainNode.gain.setValueAtTime(effective, now);
      } else {
        this.masterGainNode.gain.value = effective;
      }
      if (this.compressorNode?.threshold) {
        if (typeof this.compressorNode.threshold.setValueAtTime === 'function') {
          this.compressorNode.threshold.setValueAtTime(targetThreshold, now);
        } else {
          this.compressorNode.threshold.value = targetThreshold;
        }
      }
    } catch {
      this.masterGainNode.gain.value = effective;
      if (this.compressorNode?.threshold) {
        this.compressorNode.threshold.value = targetThreshold;
      }
    }
  }

  private tryResumeContextIfSuspended(ctx: AudioContext): void {
    const state = ctx.state as string;
    if (state === 'suspended' || state === 'interrupted') {
      try {
        void ctx.resume?.().catch(() => {});
      } catch {
        // Safe ignore
      }
    }
  }

  private attachUnlockListeners(): void {
    if (typeof document === 'undefined' || this.unlockHandlerRef || this.unlocked) return;

    const unlock = async () => {
      if (this.unlocked || this.unlockInProgress) return;
      const ctx = this.ensureAudioGraph();
      if (!ctx) return;

      this.unlockInProgress = true;
      try {
        if ((ctx.state as string) !== 'running' && typeof ctx.resume === 'function') {
          await ctx.resume();
        }
        // Play a 1-frame silent buffer if supported to cleanly unlock WebView/mobile audio
        if (typeof ctx.createBuffer === 'function' && typeof ctx.createBufferSource === 'function') {
          const silentBuffer = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
          const channelData = silentBuffer.getChannelData?.(0);
          if (channelData && channelData.length > 0) {
            channelData[0] = 0;
          }
          const silentSource = ctx.createBufferSource();
          silentSource.buffer = silentBuffer;
          silentSource.connect(ctx.destination);
          silentSource.onended = () => {
            try {
              silentSource.disconnect();
            } catch {
              // Ignore
            }
          };
          silentSource.start(0);
        }

        if ((ctx.state as string) === 'running' || (ctx.state as string) !== 'suspended') {
          this.unlocked = true;
          this.removeUnlockListeners();
        }
      } catch {
        // Keep listeners attached so the next user gesture can retry unlock
      } finally {
        this.unlockInProgress = false;
      }
    };

    this.unlockHandlerRef = () => {
      void unlock();
    };

    document.addEventListener('pointerdown', this.unlockHandlerRef, { capture: true, passive: true });
    document.addEventListener('touchstart', this.unlockHandlerRef, { capture: true, passive: true });
    document.addEventListener('keydown', this.unlockHandlerRef, { capture: true, passive: true });
  }

  private removeUnlockListeners(): void {
    if (typeof document === 'undefined' || !this.unlockHandlerRef) return;
    document.removeEventListener('pointerdown', this.unlockHandlerRef, { capture: true });
    document.removeEventListener('touchstart', this.unlockHandlerRef, { capture: true });
    document.removeEventListener('keydown', this.unlockHandlerRef, { capture: true });
    this.unlockHandlerRef = null;
  }

  private attachVisibilityListener(): void {
    if (typeof document === 'undefined' || this.visibilityHandlerRef) return;
    this.visibilityHandlerRef = () => {
      if (document.visibilityState === 'visible') {
        this.syncDeviceVolumeFromNative();
        if (this.audioContext) {
          const state = this.audioContext.state as string;
          if (state === 'suspended' || state === 'interrupted') {
            try {
              void this.audioContext.resume?.().catch((err) => {
                logger.warn('sfx', 'AudioContext visibility resume failed', { err });
              });
            } catch (err) {
              logger.warn('sfx', 'AudioContext visibility resume threw', { err });
            }
          }
        }
      }
    };
    document.addEventListener('visibilitychange', this.visibilityHandlerRef);
  }

  private syncDeviceVolumeFromNative(): void {
    try {
      const w = typeof window !== 'undefined' ? window : undefined;
      const ratio = w?.AndroidVolume?.getVolume?.();
      if (typeof ratio === 'number' && Number.isFinite(ratio)) {
        this.setDeviceVolumeRatio(ratio);
      }
    } catch {
      // Safe ignore when running outside Android WebView
    }
  }

  private attachDeviceVolumeListeners(): void {
    if (typeof window === 'undefined' || this.deviceVolumeEventHandlerRef) return;

    if (typeof window.addEventListener === 'function') {
      this.deviceVolumeEventHandlerRef = (evt: Event) => {
        const ratio = (evt as CustomEvent<{ ratio?: number }>)?.detail?.ratio;
        if (typeof ratio === 'number' && Number.isFinite(ratio)) {
          this.setDeviceVolumeRatio(ratio);
        }
      };
      window.addEventListener(DEVICE_VOLUME_CHANGE_EVENT, this.deviceVolumeEventHandlerRef);
    }

    const existingFn = window.onDeviceVolumeChange;
    if (existingFn !== this.installedDeviceVolumeBridgeFn) {
      this.previousDeviceVolumeBridgeFn = existingFn;
      const bridgeFn = (ratio: number) => {
        if (typeof ratio === 'number' && Number.isFinite(ratio)) {
          this.setDeviceVolumeRatio(ratio);
          try {
            if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
              window.dispatchEvent(
                new CustomEvent(DEVICE_VOLUME_CHANGE_EVENT, {
                  detail: { ratio, multiplier: computeDeviceBoostMultiplier(ratio) },
                })
              );
            }
          } catch {
            // Safe ignore if CustomEvent unsupported
          }
        }
        if (typeof this.previousDeviceVolumeBridgeFn === 'function') {
          try {
            this.previousDeviceVolumeBridgeFn(ratio);
          } catch {
            // Safe ignore
          }
        }
      };
      this.installedDeviceVolumeBridgeFn = bridgeFn;
      window.onDeviceVolumeChange = bridgeFn;
    }
  }

  private detachListeners(): void {
    this.removeUnlockListeners();
    if (typeof document !== 'undefined' && this.visibilityHandlerRef) {
      document.removeEventListener('visibilitychange', this.visibilityHandlerRef);
      this.visibilityHandlerRef = null;
    }
    if (typeof window !== 'undefined') {
      if (this.deviceVolumeEventHandlerRef) {
        if (typeof window.removeEventListener === 'function') {
          window.removeEventListener(DEVICE_VOLUME_CHANGE_EVENT, this.deviceVolumeEventHandlerRef);
        }
        this.deviceVolumeEventHandlerRef = null;
      }
      if (
        this.installedDeviceVolumeBridgeFn &&
        window.onDeviceVolumeChange === this.installedDeviceVolumeBridgeFn
      ) {
        if (this.previousDeviceVolumeBridgeFn !== undefined) {
          window.onDeviceVolumeChange = this.previousDeviceVolumeBridgeFn;
        } else {
          delete window.onDeviceVolumeChange;
        }
      }
      this.installedDeviceVolumeBridgeFn = null;
      this.previousDeviceVolumeBridgeFn = undefined;
    }
  }

  private loadSettingsFromStorage(): void {
    if (this.settingsHydrated) return;
    this.settingsHydrated = true;

    const storage = getSafeLocalStorage();
    if (!storage) {
      this.enabled = DEFAULT_SFX_ENABLED;
      this.masterVolume = DEFAULT_MASTER_VOLUME;
      return;
    }

    try {
      const rawEnabled = storage.getItem(SFX_STORAGE_KEYS.enabled);
      if (rawEnabled === 'true') {
        this.enabled = true;
      } else if (rawEnabled === 'false') {
        this.enabled = false;
      } else {
        this.enabled = DEFAULT_SFX_ENABLED;
      }
    } catch {
      this.enabled = DEFAULT_SFX_ENABLED;
    }

    try {
      const rawVolume = storage.getItem(SFX_STORAGE_KEYS.masterVolume);
      if (rawVolume !== null && rawVolume.trim() !== '') {
        const parsed = Number(rawVolume);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          this.masterVolume = Math.round(parsed * 1000) / 1000;
        } else {
          this.masterVolume = DEFAULT_MASTER_VOLUME;
        }
      } else {
        this.masterVolume = DEFAULT_MASTER_VOLUME;
      }
    } catch {
      this.masterVolume = DEFAULT_MASTER_VOLUME;
    }
  }

  private persistSettingsToStorage(): void {
    const storage = getSafeLocalStorage();
    if (!storage) return;
    try {
      storage.setItem(SFX_STORAGE_KEYS.enabled, String(this.enabled));
      storage.setItem(SFX_STORAGE_KEYS.masterVolume, String(this.masterVolume));
    } catch {
      // Ignore quota/storage errors safely
    }
  }

  private notifyLoadingListeners(): void {
    const snapshot = this.getLoadingState();
    this.loadingListeners.forEach((cb) => {
      try {
        cb(snapshot);
      } catch {
        // Ignore listener error
      }
    });
  }

  private notifySettingsListeners(): void {
    const snapshot = this.getSettings();
    this.settingsListeners.forEach((cb) => {
      try {
        cb(snapshot);
      } catch {
        // Ignore listener error
      }
    });
  }
}

export const soundManager = new SoundManager();

export function playRegular(): void {
  soundManager.playRegular();
}

export function playNavigation(): void {
  soundManager.playNavigation();
}

export function playConfirm(): void {
  soundManager.playConfirm();
}

export function playCancel(): void {
  soundManager.playCancel();
}

export function playToggleOn(): void {
  soundManager.playToggleOn();
}

export function playToggleOff(): void {
  soundManager.playToggleOff();
}

export function playSend(): void {
  soundManager.playSend();
}

export function playReceive(): void {
  soundManager.playReceive();
}

export function playNotification(): void {
  soundManager.playNotification();
}

export function playFriendAccepted(): void {
  soundManager.playFriendAccepted();
}

export function playAchievement(level: Difficulty): void {
  soundManager.playAchievement(level);
}

export function playFriendAcceptedSFX(): void {
  try {
    soundManager.playFriendAcceptedSFX();
  } catch {
    // Never allow audio failures to break the app
  }
}
