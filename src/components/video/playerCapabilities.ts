import { TrackDoc, VideoItem } from '../../types';

export const ALL_RESOLUTION_TIERS = [
  '144p',
  '240p',
  '360p',
  '480p',
  '540p',
  '720p',
  '768p',
  '1080p',
  '1440p',
  '2160p',
  '4230p',
] as const;

export type ResolutionTier = (typeof ALL_RESOLUTION_TIERS)[number];
export type DynamicRangeMode = 'SDR' | 'HDR';

export const ALL_FPS_OPTIONS = [24, 25, 30, 50, 60, 120, 240] as const;
export type FpsOption = (typeof ALL_FPS_OPTIONS)[number];

export const SPEED_PRESETS = [0.1, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 3.0, 4.0, 6.0, 8.0] as const;
export const QUICK_SPEED_PRESETS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0] as const;

export type LoopMode = 'single' | 'list' | 'none';
export type AspectRatioMode = 'fit' | 'stretch' | 'fill' | '16:9' | '4:3';
export type ColorFilterMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type AudioFxPreset = 'standard' | 'spatial' | 'vocal' | 'bass';

export interface DanmuConfig {
  enabled: boolean;
  opacity: number; // 20..100
  fontSize: 'small' | 'medium' | 'large';
  speed: 'slow' | 'normal' | 'fast';
  area: 'top' | 'half' | 'full';
}

export interface EditPlayerConfig {
  showSubtitles: boolean;
  showEpisodes: boolean;
  showSpeed: boolean;
  showQuality: boolean;
  showDanmu: boolean;
  showLock: boolean;
  showScreenshot: boolean;
  showSideGestureBar: boolean;
  showAudioFx: boolean;
  showShare: boolean;
  showDownload: boolean;
  showBackgroundToggle: boolean;
  showPinchZoom: boolean;
  showTwoFingerDanmu: boolean;
  showDanmuTapAction: boolean;
  showLongPressSpeed: boolean;
}

export const DEFAULT_EDIT_PLAYER_CONFIG: EditPlayerConfig = {
  showSubtitles: true,
  showEpisodes: true,
  showSpeed: true,
  showQuality: true,
  showDanmu: true,
  showLock: true,
  showScreenshot: true,
  showSideGestureBar: true,
  showAudioFx: true,
  showShare: true,
  showDownload: true,
  showBackgroundToggle: true,
  showPinchZoom: true,
  showTwoFingerDanmu: true,
  showDanmuTapAction: true,
  showLongPressSpeed: true,
};

export function mergeEditPlayerConfig(raw?: Partial<EditPlayerConfig> | null): EditPlayerConfig {
  return {
    ...DEFAULT_EDIT_PLAYER_CONFIG,
    ...(raw || {}),
  };
}

export interface VideoNote {
  id: string;
  videoId: string;
  timeSec: number;
  kind?: 'note' | 'bookmark';
  title?: string;
  color?: string;
  text: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ResolutionSupportItem {
  tier: ResolutionTier;
  heightPx: number;
  label: string;
  supported: boolean;
  trackId?: string;
  reason?: string;
}

export interface FpsSupportItem {
  fps: FpsOption;
  supported: boolean;
  reason?: string;
}

export interface DynamicRangeSupport {
  sdrSupported: boolean;
  hdrSupported: boolean;
  hdrReason?: string;
}

export interface SourceCapabilities {
  sourceHeight: number;
  sourceWidth: number;
  maxSourceTierHeight: number;
  measuredVideoFps: number;
  displayMaxRefreshHz: number;
  resolutions: ResolutionSupportItem[];
  fpsOptions: FpsSupportItem[];
  dynamicRange: DynamicRangeSupport;
}

const TIER_TO_PX: Record<ResolutionTier, number> = {
  '144p': 144,
  '240p': 240,
  '360p': 360,
  '480p': 480,
  '540p': 540,
  '720p': 720,
  '768p': 768,
  '1080p': 1080,
  '1440p': 1440,
  '2160p': 2160,
  '4230p': 4230,
};

function tierLabelToHeight(label?: string): number {
  const clean = (label || '').toLowerCase();
  if (clean.includes('4230') || clean.includes('4320') || clean.includes('8k')) return 4230;
  if (clean.includes('2160') || clean.includes('4k')) return 2160;
  if (clean.includes('1440') || clean.includes('2k')) return 1440;
  if (clean.includes('1080')) return 1080;
  if (clean.includes('768')) return 768;
  if (clean.includes('720')) return 720;
  if (clean.includes('540')) return 540;
  if (clean.includes('480')) return 480;
  if (clean.includes('360')) return 360;
  if (clean.includes('240')) return 240;
  if (clean.includes('144')) return 144;
  return 0;
}

export function snapToNearestFpsOption(fps?: number): FpsOption {
  const value = Number.isFinite(fps) && (fps || 0) > 0 ? Number(fps) : 30;
  let closest: FpsOption = ALL_FPS_OPTIONS[0];
  let bestDiff = Math.abs(value - closest);
  for (const option of ALL_FPS_OPTIONS) {
    const diff = Math.abs(value - option);
    if (diff < bestDiff) {
      bestDiff = diff;
      closest = option;
    }
  }
  return closest;
}

export function clampPlaybackSpeed(val: number): number {
  if (!Number.isFinite(val)) return 1;
  return Math.min(8.0, Math.max(0.1, Math.round(val * 10) / 10));
}

function snapHeightToTier(px: number): number {
  if (px >= 4180) return 4230;
  if (px >= 2120) return 2160;
  if (px >= 1410) return 1440;
  if (px >= 1060) return 1080;
  if (px >= 756) return 768;
  if (px >= 705) return 720;
  if (px >= 528) return 540;
  if (px >= 468) return 480;
  if (px >= 348) return 360;
  if (px >= 230) return 240;
  if (px >= 136) return 144;
  return px;
}

export function evaluateSourceCapabilities(params: {
  videoEl: HTMLVideoElement | null;
  video: VideoItem;
  videoTracks: TrackDoc[];
  selectedVideoTrack?: TrackDoc;
  detectedVideoFps: number;
  displayRefreshHz: number;
}): SourceCapabilities {
  const { videoEl, video, videoTracks, selectedVideoTrack, detectedVideoFps, displayRefreshHz } = params;

  const intrinsicWidth = videoEl?.videoWidth || 0;
  const intrinsicHeight = videoEl?.videoHeight || 0;
  // Normalize decoded resolution height per specific video file (handles 16:9, portrait Shorts, and wide 21:9 cinema masters)
  const rawMinDim =
    intrinsicWidth > 0 && intrinsicHeight > 0 ? Math.min(intrinsicWidth, intrinsicHeight) : 0;
  const baseMinDim = rawMinDim > 0 ? snapHeightToTier(rawMinDim) : 0;
  const isLandscapeOrSquare = intrinsicWidth >= intrinsicHeight;
  const widthImpliedTier =
    !isLandscapeOrSquare || intrinsicWidth <= 0
      ? 0
      : intrinsicWidth >= 7520
        ? 4230
        : intrinsicWidth >= 3840
          ? 2160
          : intrinsicWidth >= 2560
            ? 1440
            : intrinsicWidth >= 1920
              ? 1080
              : intrinsicWidth >= 1360
                ? 768
                : intrinsicWidth >= 1280
                  ? 720
                  : intrinsicWidth >= 960
                    ? 540
                    : intrinsicWidth >= 850
                      ? 480
                      : intrinsicWidth >= 640
                        ? 360
                        : intrinsicWidth >= 426
                          ? 240
                          : intrinsicWidth >= 256
                            ? 144
                            : 0;
  const effectiveSourceHeight = Math.max(baseMinDim, widthImpliedTier);

  const trackHeights = videoTracks
    .map((t) => Math.max(tierLabelToHeight(t.quality), tierLabelToHeight(t.label)))
    .filter((h) => h > 0);
  const metadataQualityHeight = Math.max(
    tierLabelToHeight(video.maxQuality),
    ...(video.qualities || []).map((q) => tierLabelToHeight(q)),
    ...trackHeights
  );

  // Per-video-file resolution ceiling:
  // If multiple resolution tracks exist for this video, ceiling is the highest track or decoded stream;
  // if single stream/uploaded file, trust actual decoded video dimensions once loaded, falling back to metadata pre-load.
  const hasMultiResTracks = new Set(trackHeights).size > 1;
  const maxSourceTierHeight =
    effectiveSourceHeight > 0
      ? hasMultiResTracks
        ? Math.max(effectiveSourceHeight, ...trackHeights)
        : effectiveSourceHeight
      : metadataQualityHeight > 0
        ? metadataQualityHeight
        : 720;

  const resolutions: ResolutionSupportItem[] = ALL_RESOLUTION_TIERS.map((tier) => {
    const px = TIER_TO_PX[tier];
    const matchingTrack = videoTracks.find(
      (t) => tierLabelToHeight(t.quality) === px || tierLabelToHeight(t.label) === px
    );
    const supportedByTrack = Boolean(matchingTrack);
    const supportedBySourceCeiling = px <= maxSourceTierHeight;
    const supported = supportedByTrack || supportedBySourceCeiling;

    let label: string = tier.toUpperCase();
    if (tier === '2160p') label = '2160P (4K)';
    else if (tier === '4230p') label = '4230P (8K)';

    return {
      tier,
      heightPx: px,
      label,
      supported,
      trackId: matchingTrack?.id,
      reason: supported
        ? undefined
        : maxSourceTierHeight < px
          ? `Max file ${maxSourceTierHeight}p`
          : 'No matching stream',
    };
  });

  // Evaluate HDR support (requires both source HDR metadata/HEVC HDR stream and HDR-capable display)
  const displayHdr =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia && window.matchMedia('(dynamic-range: high)').matches);
  const sourceHdr = Boolean(video.hasHdr);
  const hdrSupported = sourceHdr && displayHdr;
  const hdrReason = !sourceHdr
    ? 'Source video is SDR only'
    : !displayHdr
      ? 'Display does not report HDR dynamic range'
      : undefined;

  // Evaluate FPS support strictly from the active video file & its tracks (plus RVFC measurement)
  const declaredFileFps = Math.max(
    0,
    selectedVideoTrack?.fps || 0,
    video.fps || 0,
    ...videoTracks.map((t) => t.fps || 0)
  );
  const effectiveSourceFps =
    declaredFileFps > 0
      ? Math.max(declaredFileFps, detectedVideoFps || 0)
      : detectedVideoFps > 0
        ? detectedVideoFps
        : 30;
  const effectiveDisplayHz = displayRefreshHz > 0 ? displayRefreshHz : 60;

  const fpsOptions: FpsSupportItem[] = ALL_FPS_OPTIONS.map((fps) => {
    const sourceSupportsFps = fps <= effectiveSourceFps + 2;
    const supported = sourceSupportsFps;

    let reason: string | undefined;
    if (!sourceSupportsFps) {
      reason = `Max file ${Math.round(effectiveSourceFps)} FPS`;
    } else if (fps > effectiveDisplayHz + 5) {
      reason = `Display ~${Math.round(effectiveDisplayHz)}Hz`;
    }

    return {
      fps,
      supported,
      reason,
    };
  });

  return {
    sourceHeight: intrinsicHeight || maxSourceTierHeight,
    sourceWidth: intrinsicWidth || Math.round((maxSourceTierHeight * 16) / 9),
    maxSourceTierHeight,
    measuredVideoFps: Math.round(effectiveSourceFps),
    displayMaxRefreshHz: Math.round(effectiveDisplayHz),
    resolutions,
    fpsOptions,
    dynamicRange: {
      sdrSupported: true,
      hdrSupported,
      hdrReason,
    },
  };
}

export function measureDisplayRefreshHz(): Promise<number> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.requestAnimationFrame) {
      resolve(60);
      return;
    }
    const timestamps: number[] = [];
    let rafId = 0;
    const step = (ts: number) => {
      timestamps.push(ts);
      if (timestamps.length < 14) {
        rafId = window.requestAnimationFrame(step);
      } else {
        const deltas: number[] = [];
        for (let i = 1; i < timestamps.length; i++) {
          const d = timestamps[i] - timestamps[i - 1];
          if (d > 2 && d < 100) deltas.push(d);
        }
        if (deltas.length === 0) {
          resolve(60);
          return;
        }
        deltas.sort((a, b) => a - b);
        const medianDelta = deltas[Math.floor(deltas.length / 2)];
        const hz = Math.round(1000 / medianDelta);
        // Snap near standard refresh rates
        if (hz >= 220) resolve(240);
        else if (hz >= 135) resolve(144);
        else if (hz >= 110) resolve(120);
        else if (hz >= 82) resolve(90);
        else if (hz >= 54) resolve(60);
        else if (hz >= 45) resolve(50);
        else resolve(hz);
      }
    };
    rafId = window.requestAnimationFrame(step);
    window.setTimeout(() => {
      try {
        window.cancelAnimationFrame(rafId);
      } catch {}
      if (timestamps.length < 4) resolve(60);
    }, 600);
  });
}
