export const ALLOWED_BG = ['#00040C', '#00010A'] as const;
export const DEFAULT_OPENING_BG = '#00040C';

const BG_CACHE_PREFIX = 'kurotube_opening_bg_';
const BG_CACHE_LAST_KEY = 'kurotube_opening_bg_last';

export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

export interface BgDetectionResult {
  fileName: string;
  openingBg: string;
  sampledRgb: RgbTuple | null;
  dist00040C: number | null;
  dist00010A: number | null;
  uniform: boolean;
  source: 'detected' | 'cached' | 'default';
  warning?: string;
}

const ALLOWED_RGB: Record<(typeof ALLOWED_BG)[number], RgbTuple> = {
  '#00040C': { r: 0, g: 4, b: 12 },
  '#00010A': { r: 0, g: 1, b: 10 },
};

export function isValidNonBlackHex(hex: string | null | undefined): hex is string {
  if (!hex) return false;
  const norm = hex.trim().toUpperCase();
  if (!/^#[0-9A-F]{6}$/.test(norm)) return false;
  if (norm === '#000000') return false;
  return true;
}

export function rgbToHex(rgb: RgbTuple): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(rgb.r);
  const g = clamp(rgb.g);
  const b = clamp(rgb.b);
  // Never emit pure black #000000 in startup sequence
  const safeB = r === 0 && g === 0 && b === 0 ? 1 : b;
  return (
    '#' +
    [r, g, safeB]
      .map((v) => v.toString(16).toUpperCase().padStart(2, '0'))
      .join('')
  );
}

export function rgbDistance(a: RgbTuple, b: RgbTuple): number {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

export function medianOfNumbers(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

export function getCachedOpeningBg(fileName?: string): string {
  try {
    if (fileName) {
      const localPerFile = localStorage.getItem(`${BG_CACHE_PREFIX}${fileName}`);
      if (isValidNonBlackHex(localPerFile)) return localPerFile.toUpperCase();
    }
  } catch {}

  try {
    const nativeCached = window.AndroidSplash?.getCachedOpeningBackground?.(fileName || '');
    if (isValidNonBlackHex(nativeCached)) return nativeCached.toUpperCase();
  } catch {}

  try {
    const last = localStorage.getItem(BG_CACHE_LAST_KEY);
    if (isValidNonBlackHex(last)) return last.toUpperCase();
  } catch {}

  return DEFAULT_OPENING_BG;
}

export function cacheOpeningBg(fileName: string, colorHex: string): void {
  if (!isValidNonBlackHex(colorHex)) return;
  const normalized = colorHex.toUpperCase();
  try {
    if (fileName) {
      localStorage.setItem(`${BG_CACHE_PREFIX}${fileName}`, normalized);
    }
    localStorage.setItem(BG_CACHE_LAST_KEY, normalized);
  } catch {}
}

export function applyOpeningBgToLayers(
  colorHex: string,
  fileName: string,
  openingContainer?: HTMLElement | null,
  videoEl?: HTMLVideoElement | null
): void {
  const bg = isValidNonBlackHex(colorHex) ? colorHex.toUpperCase() : DEFAULT_OPENING_BG;
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.style.backgroundColor = bg;
      if (document.body) {
        document.body.style.backgroundColor = bg;
      }
      const rootEl = document.getElementById('root');
      if (rootEl) {
        rootEl.style.backgroundColor = bg;
      }
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', bg);
      }
    }
    if (openingContainer) {
      openingContainer.style.backgroundColor = bg;
    }
    if (videoEl) {
      videoEl.style.backgroundColor = bg;
    }
  } catch {}

  try {
    window.AndroidSplash?.setOpeningBackground?.(bg, fileName);
  } catch {}
}

export function classifySampledSpots(
  spotMedians: RgbTuple[],
  allR: number[],
  allG: number[],
  allB: number[],
  fileName: string
): BgDetectionResult {
  const sampledRgb: RgbTuple = {
    r: medianOfNumbers(allR),
    g: medianOfNumbers(allG),
    b: medianOfNumbers(allB),
  };

  let uniform = true;
  for (let i = 0; i < spotMedians.length && uniform; i++) {
    for (let j = i + 1; j < spotMedians.length; j++) {
      if (rgbDistance(spotMedians[i], spotMedians[j]) > 12) {
        uniform = false;
        break;
      }
    }
  }

  const dist00040C = rgbDistance(sampledRgb, ALLOWED_RGB['#00040C']);
  const dist00010A = rgbDistance(sampledRgb, ALLOWED_RGB['#00010A']);
  const nearestColor = dist00040C <= dist00010A ? '#00040C' : '#00010A';
  const minDist = Math.min(dist00040C, dist00010A);

  let openingBg: string;
  let warning: string | undefined;
  if (minDist <= 12) {
    openingBg = nearestColor;
  } else {
    openingBg = rgbToHex(sampledRgb);
    warning = `Video background RGB(${sampledRgb.r},${sampledRgb.g},${sampledRgb.b}) differs from ALLOWED_BG by distance ${minDist.toFixed(2)} > 12`;
  }

  return {
    fileName,
    openingBg,
    sampledRgb,
    dist00040C,
    dist00010A,
    uniform,
    source: 'detected',
    warning,
  };
}

function sampleFrameZeroFromVideoElement(
  video: HTMLVideoElement,
  fileName: string
): BgDetectionResult {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) {
    throw new Error('Video dimensions not available for BG sampling');
  }

  const box = Math.min(8, vw, vh);
  const insetX = vw > box + 4 ? 2 : 0;
  const insetY = vh > box + 4 ? 2 : 0;
  const maxX = Math.max(0, vw - insetX - box);
  const maxY = Math.max(0, vh - insetY - box);
  const midX = Math.max(0, Math.floor((vw - box) / 2));
  const midY = Math.max(0, Math.floor((vh - box) / 2));

  // 8 spots: 4 corners + 4 edge midpoints (8x8 inset ~2px)
  const spots = [
    { x: insetX, y: insetY },
    { x: maxX, y: insetY },
    { x: insetX, y: maxY },
    { x: maxX, y: maxY },
    { x: midX, y: insetY },
    { x: midX, y: maxY },
    { x: insetX, y: midY },
    { x: maxX, y: midY },
  ];

  const canvas = document.createElement('canvas');
  canvas.width = box;
  canvas.height = box;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }

  const spotMedians: RgbTuple[] = [];
  const allR: number[] = [];
  const allG: number[] = [];
  const allB: number[] = [];

  try {
    for (const spot of spots) {
      ctx.clearRect(0, 0, box, box);
      ctx.drawImage(video, spot.x, spot.y, box, box, 0, 0, box, box);
      const data = ctx.getImageData(0, 0, box, box).data;
      const sr: number[] = [];
      const sg: number[] = [];
      const sb: number[] = [];
      for (let i = 0; i < data.length; i += 4) {
        sr.push(data[i]);
        sg.push(data[i + 1]);
        sb.push(data[i + 2]);
        allR.push(data[i]);
        allG.push(data[i + 1]);
        allB.push(data[i + 2]);
      }
      spotMedians.push({
        r: medianOfNumbers(sr),
        g: medianOfNumbers(sg),
        b: medianOfNumbers(sb),
      });
    }
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }

  return classifySampledSpots(spotMedians, allR, allG, allB, fileName);
}

export async function detectOpeningBgFromVideo(
  video: HTMLVideoElement,
  fileName: string,
  timeoutMs = 500
): Promise<BgDetectionResult> {
  const cachedOrDefault = (): BgDetectionResult => {
    const cached = getCachedOpeningBg(fileName);
    const isCachedHit = (() => {
      try {
        return Boolean(
          localStorage.getItem(`${BG_CACHE_PREFIX}${fileName}`) ||
            window.AndroidSplash?.getCachedOpeningBackground?.(fileName) ||
            localStorage.getItem(BG_CACHE_LAST_KEY)
        );
      } catch {
        return false;
      }
    })();
    return {
      fileName,
      openingBg: cached,
      sampledRgb: null,
      dist00040C: null,
      dist00010A: null,
      uniform: true,
      source: isCachedHit ? 'cached' : 'default',
    };
  };

  return new Promise<BgDetectionResult>((resolve) => {
    let settled = false;
    let sampleTimerId: number | null = null;
    const overallTimeoutId = window.setTimeout(() => {
      finish(cachedOrDefault());
    }, timeoutMs);

    const cleanup = () => {
      window.clearTimeout(overallTimeoutId);
      if (sampleTimerId !== null) window.clearTimeout(sampleTimerId);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('error', onError);
    };

    const finish = (res: BgDetectionResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(res);
    };

    const sampleNow = () => {
      if (settled) return;
      try {
        const result = sampleFrameZeroFromVideoElement(video, fileName);
        cacheOpeningBg(fileName, result.openingBg);
        finish(result);
      } catch {
        finish(cachedOrDefault());
      }
    };

    const triggerSampleWithoutFlush = () => {
      if (settled) return;
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        sampleNow();
      } else {
        sampleTimerId = window.setTimeout(() => {
          if (!settled) {
            if (video.readyState >= 2 && video.videoWidth > 0) {
              sampleNow();
            } else {
              finish(cachedOrDefault());
            }
          }
        }, 120);
      }
    };

    const onLoadedData = () => {
      triggerSampleWithoutFlush();
    };

    const onError = () => {
      finish(cachedOrDefault());
    };

    video.addEventListener('error', onError, { once: true });
    if (video.readyState >= 2 && video.videoWidth > 0) {
      triggerSampleWithoutFlush();
    } else {
      video.addEventListener('loadeddata', onLoadedData, { once: true });
    }
  });
}

export function computeVideoFitMode(
  videoWidth: number,
  videoHeight: number,
  containerWidth: number,
  containerHeight: number,
  uniform: boolean
): 'contain' | 'cover' {
  if (uniform || videoWidth <= 0 || videoHeight <= 0 || containerWidth <= 0 || containerHeight <= 0) {
    return 'contain';
  }
  const videoAspect = videoWidth / videoHeight;
  const containerAspect = containerWidth / containerHeight;

  let cropPerSide = 0;
  if (videoAspect > containerAspect) {
    const scaledWidth = containerHeight * videoAspect;
    cropPerSide = (scaledWidth - containerWidth) / (2 * scaledWidth);
  } else if (videoAspect < containerAspect) {
    const scaledHeight = containerWidth / videoAspect;
    cropPerSide = (scaledHeight - containerHeight) / (2 * scaledHeight);
  }

  return cropPerSide < 0.05 ? 'cover' : 'contain';
}
