import { logger } from '../utils/logger';

export type SoundKey =
  | 'regular'
  | 'navigation'
  | 'confirm'
  | 'cancel'
  | 'toggleOn'
  | 'toggleOff'
  | 'send'
  | 'receive'
  | 'notification'
  | 'friendAccepted';

export type Difficulty =
  | 'easy'
  | 'medium'
  | 'hard'
  | 'veryHard'
  | 'legendary';

export type SfxAttrValue = SoundKey | 'none';

export const ACHIEVEMENT_SOUND_PATHS: Readonly<Record<Difficulty, string>> = Object.freeze({
  easy: './assets/aistudio/Easy_92e048a3.wav',
  medium: './assets/aistudio/Medium_db71c752.wav',
  hard: './assets/aistudio/Hard_0533a963.wav',
  veryHard: './assets/aistudio/VeryHard_65ba523f.wav',
  legendary: './assets/aistudio/Legendary_93915183.wav',
});

export const UI_SOUND_PATHS: Readonly<Record<SoundKey, string>> = Object.freeze({
  regular: './assets/aistudio/RegularButtonSFX_7a0e672c.wav',
  navigation: './assets/aistudio/NavigationButtonSFX_4afe9936.wav',
  confirm: './assets/aistudio/ConfirmTapButtonSFX_2b7700d1.wav',
  cancel: './assets/aistudio/CancelButtonSFX_a85ecab1.wav',
  toggleOn: './assets/aistudio/ToggleOnSFX_2411cdff.wav',
  toggleOff: './assets/aistudio/ToggleOffSFX_6e2cc781.wav',
  send: './assets/aistudio/SendMessageSFX_46d39803.wav',
  receive: './assets/aistudio/RecieveMessageSFX_0070b07e.wav',
  notification: './assets/aistudio/NotificationSFX_a31a88a0.wav',
  friendAccepted: './assets/aistudio/FriendAcceptedSFX_70eefb0d.wav',
});

export const APPROVED_SFX_PATHS: readonly string[] = Object.freeze([
  ...Object.values(UI_SOUND_PATHS),
  ...Object.values(ACHIEVEMENT_SOUND_PATHS),
]);

export const MAX_LEGENDARY_VOLUME = 1.0;
export const DEFAULT_SFX_ENABLED = true;
export const DEFAULT_MASTER_VOLUME = 1.0;
export const BASE_LOUDNESS_MULTIPLIER = 2.08;
export const MAX_DEVICE_BOOST_MULTIPLIER = 2.0;
export const DEVICE_VOLUME_CHANGE_EVENT = 'kurotube:device-volume-change';

/**
 * Computes software gain multiplier from device volume ratio (0.0 .. 2.0):
 * - 0% (<= 0): 0 (mute)
 * - 1%..100% (0 < ratio <= 1): 1.0 (hardware STREAM_MUSIC handles attenuation so 100% plays normal SFX gains)
 * - >100%..200% (1 < ratio <= 2): scales proportionally up to 2.0x (e.g. 0.55 -> 1.1 at 200% boost)
 */
export function computeDeviceBoostMultiplier(deviceVolumeRatio: number): number {
  if (typeof deviceVolumeRatio !== 'number' || !Number.isFinite(deviceVolumeRatio)) {
    return 1.0;
  }
  if (deviceVolumeRatio <= 0) {
    return 0;
  }
  if (deviceVolumeRatio <= 1) {
    return 1.0;
  }
  return Math.min(
    MAX_DEVICE_BOOST_MULTIPLIER,
    Math.round(deviceVolumeRatio * 1000) / 1000
  );
}

export const SFX_VOLUME: Readonly<Record<SoundKey | Difficulty, number>> = Object.freeze({
  // UI
  regular: 0.68,
  navigation: 0.72,
  confirm: 0.85,
  cancel: 0.72,
  toggleOn: 0.78,
  toggleOff: 0.78,
  // Messages / Notifications
  send: 0.85,
  receive: 0.88,
  notification: 0.95,
  friendAccepted: 0.95,
  // Achievements
  easy: 0.88,
  medium: 0.92,
  hard: 0.95,
  veryHard: 0.98,
  legendary: 1.0,
});

export const DIFFICULTY_ORDER: Readonly<Record<Difficulty, number>> = Object.freeze({
  easy: 0,
  medium: 1,
  hard: 2,
  veryHard: 3,
  legendary: 4,
});

export const SFX_STORAGE_KEYS = Object.freeze({
  enabled: 'kurotube_sfx_enabled',
  masterVolume: 'kurotube_sfx_master_volume',
} as const);

export const SFX_TIMINGS = Object.freeze({
  fadeInSec: 0.005,
  manualFadeOutSec: 0.010,
  achievementReplaceFadeSec: 0.030,
  throttleMs: 40,
  friendAcceptedThrottleMs: 500,
  pitchVariationKeys: ['regular', 'navigation'] as readonly SoundKey[],
  pitchMin: 0.97,
  pitchMax: 1.03,
} as const);

export const LIMITER_SETTINGS = Object.freeze({
  thresholdDb: -2,
  kneeDb: 6,
  ratio: 6,
  attackSec: 0.002,
  releaseSec: 0.12,
} as const);

const SOUND_KEY_SET: ReadonlySet<string> = new Set<SoundKey>([
  'regular',
  'navigation',
  'confirm',
  'cancel',
  'toggleOn',
  'toggleOff',
  'send',
  'receive',
  'notification',
  'friendAccepted',
]);

const DIFFICULTY_SET: ReadonlySet<string> = new Set<Difficulty>([
  'easy',
  'medium',
  'hard',
  'veryHard',
  'legendary',
]);

export function isValidSoundKey(value: unknown): value is SoundKey {
  return typeof value === 'string' && SOUND_KEY_SET.has(value);
}

export function isValidDifficulty(value: unknown): value is Difficulty {
  return typeof value === 'string' && DIFFICULTY_SET.has(value);
}

export function resolveAchievementDifficulty(
  difficulty: unknown,
  context?: { id?: string; title?: string; titleId?: string } | string
): Difficulty {
  if (isValidDifficulty(difficulty)) {
    return difficulty;
  }
  const label =
    typeof context === 'string'
      ? context
      : context
        ? context.id || context.title || context.titleId || 'unknown'
        : 'unknown';
  logger.warn(
    'sfxConfig',
    `Invalid or missing achievement difficulty (${String(difficulty)}) for "${label}". Falling back to "easy".`
  );
  return 'easy';
}
