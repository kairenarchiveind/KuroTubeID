import {
  Language,
  SubtitleContrastPreset,
  SubtitleReadabilityPrefs,
  TrackAccessibilityRole,
  TrackDoc,
} from '../types';
import { lt, ltf } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';

const A11Y_PREFS_STORAGE_KEY = 'kurotube_a11y_prefs_v1';

export const DEFAULT_SUBTITLE_READABILITY_PREFS: SubtitleReadabilityPrefs = {
  letterSpacingEm: 0.02,
  lineHeight: 1.4,
  readingSpeedHints: true,
  maxCpsThreshold: 20,
  contrastPreset: 'default',
  duckOriginalAudioOnAd: true,
  adDuckLevel: 0.25,
  signLanguagePipEnabled: false,
  signLanguagePipCorner: 'bottom_right',
  signLanguagePipSize: 'md',
};

export function getSubtitleReadabilityPrefs(): SubtitleReadabilityPrefs {
  if (typeof localStorage === 'undefined') {
    return { ...DEFAULT_SUBTITLE_READABILITY_PREFS };
  }
  try {
    const raw = localStorage.getItem(A11Y_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SUBTITLE_READABILITY_PREFS };
    const parsed = JSON.parse(raw) as Partial<SubtitleReadabilityPrefs>;
    return normalizeSubtitleReadabilityPrefs({
      ...DEFAULT_SUBTITLE_READABILITY_PREFS,
      ...parsed,
    });
  } catch {
    return { ...DEFAULT_SUBTITLE_READABILITY_PREFS };
  }
}

export function normalizeSubtitleReadabilityPrefs(
  input: Partial<SubtitleReadabilityPrefs>
): SubtitleReadabilityPrefs {
  const presets: SubtitleContrastPreset[] = [
    'default',
    'high_contrast_dark',
    'high_contrast_yellow',
    'light_box',
  ];
  const corners: SubtitleReadabilityPrefs['signLanguagePipCorner'][] = [
    'top_left',
    'top_right',
    'bottom_left',
    'bottom_right',
  ];
  const sizes: SubtitleReadabilityPrefs['signLanguagePipSize'][] = ['sm', 'md', 'lg'];

  return {
    letterSpacingEm: Math.max(
      0,
      Math.min(0.16, Number(Number(input.letterSpacingEm ?? 0.02).toFixed(3)))
    ),
    lineHeight: Math.max(
      1.1,
      Math.min(2.0, Number(Number(input.lineHeight ?? 1.4).toFixed(2)))
    ),
    readingSpeedHints:
      input.readingSpeedHints === undefined ? true : Boolean(input.readingSpeedHints),
    maxCpsThreshold: Math.max(
      10,
      Math.min(35, Math.round(Number(input.maxCpsThreshold ?? 20)))
    ),
    contrastPreset: presets.includes(input.contrastPreset as any)
      ? (input.contrastPreset as SubtitleContrastPreset)
      : 'default',
    duckOriginalAudioOnAd:
      input.duckOriginalAudioOnAd === undefined ? true : Boolean(input.duckOriginalAudioOnAd),
    adDuckLevel: Math.max(0.1, Math.min(0.8, Number(Number(input.adDuckLevel ?? 0.25).toFixed(2)))),
    signLanguagePipEnabled: Boolean(input.signLanguagePipEnabled),
    signLanguagePipCorner: corners.includes(input.signLanguagePipCorner as any)
      ? (input.signLanguagePipCorner as SubtitleReadabilityPrefs['signLanguagePipCorner'])
      : 'bottom_right',
    signLanguagePipSize: sizes.includes(input.signLanguagePipSize as any)
      ? (input.signLanguagePipSize as SubtitleReadabilityPrefs['signLanguagePipSize'])
      : 'md',
  };
}

export function saveSubtitleReadabilityPrefs(
  patch: Partial<SubtitleReadabilityPrefs>
): SubtitleReadabilityPrefs {
  const next = normalizeSubtitleReadabilityPrefs({
    ...getSubtitleReadabilityPrefs(),
    ...patch,
  });
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(A11Y_PREFS_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
  return next;
}

export function getContrastPresetStyles(preset: SubtitleContrastPreset): {
  textColor: string;
  bgColor: string;
  borderColor: string;
  labelId: string;
  labelEn: string;
} {
  switch (preset) {
    case 'high_contrast_dark':
      return {
        textColor: '#FFFFFF',
        bgColor: 'rgba(0, 0, 0, 0.94)',
        borderColor: 'rgba(255, 255, 255, 0.35)',
        labelId: 'Kontras Tinggi (Hitam Pekat)',
        labelEn: enSeed.services.contrastPresets.high_contrast_dark,
      };
    case 'high_contrast_yellow':
      return {
        textColor: '#FFE81F',
        bgColor: 'rgba(9, 9, 11, 0.96)',
        borderColor: 'rgba(255, 232, 31, 0.45)',
        labelId: 'Kuning Kontras Tinggi',
        labelEn: enSeed.services.contrastPresets.high_contrast_yellow,
      };
    case 'light_box':
      return {
        textColor: '#09090B',
        bgColor: 'rgba(255, 255, 255, 0.94)',
        borderColor: 'rgba(9, 9, 11, 0.25)',
        labelId: 'Kotak Terang',
        labelEn: enSeed.services.contrastPresets.light_box,
      };
    default:
      return {
        textColor: '#F4F4F5',
        bgColor: 'rgba(9, 9, 11, 0.72)',
        borderColor: 'rgba(255, 255, 255, 0.12)',
        labelId: 'Bawaan',
        labelEn: enSeed.services.contrastPresets.default,
      };
  }
}

/**
 * Non-cumulative ducking calculator for Audio Description alongside Voice/AI dubbing.
 * Always derives from userBaselineVolume so repeated toggling never shrinks baseline permanently.
 */
export function computeAccessibilityPlaybackVolume(params: {
  userBaselineVolume: number;
  audioDescriptionActive: boolean;
  duckOriginalAudioOnAd: boolean;
  adDuckLevel?: number;
  aiDubActive?: boolean;
  voiceDuckActive?: boolean;
}): number {
  const clamp = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 1);
  const base = clamp(params.userBaselineVolume);
  const adFactor =
    params.audioDescriptionActive && params.duckOriginalAudioOnAd
      ? clamp(params.adDuckLevel ?? 0.25)
      : 1;
  const aiFactor = params.aiDubActive ? 0.2 : 1;
  const voiceFactor = params.voiceDuckActive ? 0.28 : 1;
  return clamp(Number((base * Math.min(adFactor, aiFactor, voiceFactor)).toFixed(3)));
}

export interface ParsedSdhCue {
  startSec: number;
  endSec: number;
  text: string;
  cps: number;
  hasSfx: boolean;
  hasSpeakerLabel: boolean;
}

export interface SdhValidationResult {
  valid: boolean;
  status: 'valid' | 'warning' | 'malformed';
  cues: ParsedSdhCue[];
  cuesCount: number;
  maxCps: number;
  hasSfxTags: boolean;
  hasSpeakerLabels: boolean;
  errors: string[];
  warnings: string[];
}

function parseTimestampToSec(raw: string): number | null {
  const clean = raw.trim().replace(',', '.');
  const m = /^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\.(\d{1,3})$/.exec(clean);
  if (!m) return null;
  const h = m[1] ? Number(m[1]) : 0;
  const min = Number(m[2]);
  const sec = Number(m[3]);
  const ms = Number(m[4].padEnd(3, '0'));
  if (min > 59 || sec > 59) return null;
  return h * 3600 + min * 60 + sec + ms / 1000;
}

export function parseAndValidateSdhText(
  rawText: string,
  maxCpsThreshold = 20,
  lang?: Language
): SdhValidationResult {
  const input = String(rawText || '').trim();
  if (!input) {
    return {
      valid: false,
      status: 'malformed',
      cues: [],
      cuesCount: 0,
      maxCps: 0,
      hasSfxTags: false,
      hasSpeakerLabels: false,
      errors: [lt('Caption file content is empty.', 'Konten berkas caption kosong.', lang)],
      warnings: [],
    };
  }

  const normalized = input.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  const cues: ParsedSdhCue[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];

  let i = 0;
  if (lines[0]?.trim().startsWith('WEBVTT')) {
    i = 1;
  }

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line || /^\d+$/.test(line) || line.startsWith('NOTE')) {
      i += 1;
      continue;
    }

    if (line.includes('-->')) {
      const [startRaw, endRawPart] = line.split('-->');
      const endRaw = (endRawPart || '').trim().split(/\s+/)[0] || '';
      const startSec = parseTimestampToSec(startRaw || '');
      const endSec = parseTimestampToSec(endRaw);
      if (startSec === null || endSec === null || endSec <= startSec) {
        errors.push(
          ltf("invalidTimestampOnLine", "Timestamp tidak valid pada baris \"{line}\".", { line }, lang)
        );
        i += 1;
        continue;
      }

      i += 1;
      const textLines: string[] = [];
      while (i < lines.length && lines[i].trim() !== '') {
        textLines.push(lines[i].trim());
        i += 1;
      }
      const text = textLines.join('\n').trim();
      if (text) {
        const plainLen = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().length;
        const duration = Math.max(0.25, endSec - startSec);
        const cps = Number((plainLen / duration).toFixed(1));
        const hasSfx = /\[[^\]]{2,}\]|\([^)]{2,}\)/.test(text);
        const hasSpeakerLabel = /(?:^|\n)[A-Z][A-Z0-9 _.-]{1,24}:/.test(text);
        cues.push({ startSec, endSec, text, cps, hasSfx, hasSpeakerLabel });
      }
    } else {
      i += 1;
    }
  }

  if (cues.length === 0) {
    errors.push(
      lt(
        'No valid WebVTT/SRT timestamp cues found (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).',
        'Tidak ditemukan cue timestamp WebVTT/SRT yang valid (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).',
        lang
      )
    );
  }

  const maxCps = cues.reduce((m, c) => Math.max(m, c.cps), 0);
  const fastCuesCount = cues.filter((c) => c.cps > maxCpsThreshold).length;
  const hasSfxTags = cues.some((c) => c.hasSfx);
  const hasSpeakerLabels = cues.some((c) => c.hasSpeakerLabel);

  if (cues.length > 0 && fastCuesCount > 0) {
    warnings.push(
      ltf("linesExceedTheReadingSpeedThreshold", "{fastCuesCount} baris melebihi ambang kecepatan baca {maxCpsThreshold} kar/dtk (maks {maxCps} kar/dtk).", { fastCuesCount, maxCpsThreshold, maxCps }, lang)
    );
  }
  if (cues.length > 0 && !hasSfxTags && !hasSpeakerLabels) {
    warnings.push(
      lt(
        'SDH tracks should include sound effect tags [like this] or speaker names (NAME:).',
        'Track SDH disarankan menyertakan penanda efek suara [seperti ini] atau nama pembicara (NAMA:).',
        lang
      )
    );
  }

  const valid = errors.length === 0 && cues.length > 0;
  const status: SdhValidationResult['status'] = !valid
    ? 'malformed'
    : warnings.length > 0
      ? 'warning'
      : 'valid';

  return {
    valid,
    status,
    cues,
    cuesCount: cues.length,
    maxCps,
    hasSfxTags,
    hasSpeakerLabels,
    errors,
    warnings,
  };
}

export function formatTrackRoleLabel(
  track: Pick<TrackDoc, 'label' | 'language' | 'type' | 'accessibilityRole'>,
  lang: Language = 'en'
): string {
  const role: TrackAccessibilityRole = track.accessibilityRole || 'standard';
  if (role === 'audio_description') {
    return `${track.label} (${lt("Audio Description", "Deskripsi Audio / AD", lang)})`;
  }
  if (role === 'sign_language') {
    return `${track.label} (${lt("Sign Language", "Bahasa Isyarat", lang)})`;
  }
  if (role === 'sdh') {
    return `${track.label} (SDH)`;
  }
  return track.label;
}

export function clampSignLanguagePipPosition(
  xPct: number,
  yPct: number
): { xPct: number; yPct: number } {
  return {
    xPct: Math.max(2, Math.min(72, Math.round(xPct))),
    yPct: Math.max(4, Math.min(72, Math.round(yPct))),
  };
}

export function getSignLanguagePipPresetPosition(
  corner: SubtitleReadabilityPrefs['signLanguagePipCorner']
): { xPct: number; yPct: number } {
  switch (corner) {
    case 'top_left':
      return { xPct: 3, yPct: 6 };
    case 'top_right':
      return { xPct: 68, yPct: 6 };
    case 'bottom_left':
      return { xPct: 3, yPct: 64 };
    case 'bottom_right':
    default:
      return { xPct: 68, yPct: 64 };
  }
}

export interface LiveAnnouncementEvent {
  text: string;
  politeness: 'polite' | 'assertive';
  dedupeKey: string;
  timestampMs: number;
}

export function createPlayerAnnouncementIfNeeded(input: {
  key: string;
  text: string;
  politeness?: 'polite' | 'assertive';
  previous?: LiveAnnouncementEvent | null;
  nowMs?: number;
  minIntervalMs?: number;
}): LiveAnnouncementEvent | null {
  const nowMs = input.nowMs ?? Date.now();
  const politeness = input.politeness || 'polite';
  const minInterval = input.minIntervalMs ?? 1200;

  if (
    politeness !== 'assertive' &&
    input.previous &&
    input.previous.dedupeKey === input.key &&
    nowMs - input.previous.timestampMs < minInterval
  ) {
    return null;
  }

  return {
    text: input.text,
    politeness,
    dedupeKey: input.key,
    timestampMs: nowMs,
  };
}
