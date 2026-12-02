export interface OpeningVideoSpec {
  id: string;
  fileName: string;
  src: string;
  width: number;
  height: number;
  family: 'tablet' | 'standard';
  orientation: 'landscape' | 'portrait';
}

export interface DeviceScreenMetrics {
  rawWidth: number;
  rawHeight: number;
  dpr: number;
  W: number;
  H: number;
  S: number;
  aspect: number;
  isLandscape: boolean;
}

export interface OpeningVideoSelection {
  primary: OpeningVideoSpec;
  fallbacks: OpeningVideoSpec[];
  family: 'A-tablet' | 'B-standard';
  metrics: DeviceScreenMetrics;
}

export const TABLET_OPENING_VIDEOS: readonly OpeningVideoSpec[] = [
  {
    id: 'tablet_1920x1200',
    fileName: 'Kuroopening1920x1200_32cbcd02.mp4',
    src: './assets/aistudio/Kuroopening1920x1200_32cbcd02.mp4',
    width: 1920,
    height: 1200,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2000x1200',
    fileName: 'Kuroopening2000x1200_06100cd5.mp4',
    src: './assets/aistudio/Kuroopening2000x1200_06100cd5.mp4',
    width: 2000,
    height: 1200,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2560x1600',
    fileName: 'Kuroopening2560x1600_0a5a9f96.mp4',
    src: './assets/aistudio/Kuroopening2560x1600_0a5a9f96.mp4',
    width: 2560,
    height: 1600,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2360x1640',
    fileName: 'Kuroopening2360x1640_30d91090.mp4',
    src: './assets/aistudio/Kuroopening2360x1640_30d91090.mp4',
    width: 2360,
    height: 1640,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2160x1620',
    fileName: 'Kuroopening2160x1620_28168cfd.mp4',
    src: './assets/aistudio/Kuroopening2160x1620_28168cfd.mp4',
    width: 2160,
    height: 1620,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2266x1488',
    fileName: 'Kuroopening2266x1488_d67e0c5f.mp4',
    src: './assets/aistudio/Kuroopening2266x1488_d67e0c5f.mp4',
    width: 2266,
    height: 1488,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2420x1668',
    fileName: 'Kuroopening2420x1668_91012482.mp4',
    src: './assets/aistudio/Kuroopening2420x1668_91012482.mp4',
    width: 2420,
    height: 1668,
    family: 'tablet',
    orientation: 'landscape',
  },
  {
    id: 'tablet_2316x1512',
    fileName: 'Kuroopening2316x1512_e2324993.mp4',
    src: './assets/aistudio/Kuroopening2316x1512_e2324993.mp4',
    width: 2316,
    height: 1512,
    family: 'tablet',
    orientation: 'landscape',
  },
];

export const FAMILY_B_VIDEOS: Record<
  'V720' | 'V' | 'V1440' | 'H720' | 'H' | 'H1440',
  OpeningVideoSpec
> = {
  V720: {
    id: 'V720',
    fileName: 'KuroopeningV720_a1932b90.mp4',
    src: './assets/aistudio/KuroopeningV720_a1932b90.mp4',
    width: 720,
    height: 1280,
    family: 'standard',
    orientation: 'portrait',
  },
  V: {
    id: 'V',
    fileName: 'KuropeningV.mp4',
    src: './KuropeningV.mp4',
    width: 1080,
    height: 1920,
    family: 'standard',
    orientation: 'portrait',
  },
  V1440: {
    id: 'V1440',
    fileName: 'KuroopeningV1440_1306c1f8.mp4',
    src: './assets/aistudio/KuroopeningV1440_1306c1f8.mp4',
    width: 1440,
    height: 2560,
    family: 'standard',
    orientation: 'portrait',
  },
  H720: {
    id: 'H720',
    fileName: 'KuroopeningH720_48ca5bd7.mp4',
    src: './assets/aistudio/KuroopeningH720_48ca5bd7.mp4',
    width: 1280,
    height: 720,
    family: 'standard',
    orientation: 'landscape',
  },
  H: {
    id: 'H',
    fileName: 'KuropeningH.mp4',
    src: './KuropeningH.mp4',
    width: 1920,
    height: 1080,
    family: 'standard',
    orientation: 'landscape',
  },
  H1440: {
    id: 'H1440',
    fileName: 'KuroopeningH1440_46ffb293.mp4',
    src: './assets/aistudio/KuroopeningH1440_46ffb293.mp4',
    width: 2560,
    height: 1440,
    family: 'standard',
    orientation: 'landscape',
  },
};

export const ALL_OPENING_VIDEOS: readonly OpeningVideoSpec[] = [
  ...TABLET_OPENING_VIDEOS,
  ...Object.values(FAMILY_B_VIDEOS),
];

export function detectOrientationLandscape(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth > 0 && window.innerHeight > 0 && window.innerWidth !== window.innerHeight) {
    return window.innerWidth > window.innerHeight;
  }
  if (window.matchMedia) {
    const mql = window.matchMedia('(orientation: landscape)');
    if (typeof mql.matches === 'boolean') return mql.matches;
  }
  if (window.screen?.orientation?.type) {
    return window.screen.orientation.type.startsWith('landscape');
  }
  return (window.screen?.width || 0) > (window.screen?.height || 0);
}

export function measureDeviceScreen(): DeviceScreenMetrics {
  if (typeof window === 'undefined') {
    return {
      rawWidth: 1080,
      rawHeight: 1920,
      dpr: 1,
      W: 1920,
      H: 1080,
      S: 1080,
      aspect: 1920 / 1080,
      isLandscape: false,
    };
  }
  const dpr = window.devicePixelRatio || 1;
  const scrW = window.screen?.width || window.innerWidth || 1080;
  const scrH = window.screen?.height || window.innerHeight || 1920;
  const physW = Math.round(scrW * dpr);
  const physH = Math.round(scrH * dpr);
  const W = Math.max(physW, physH);
  const H = Math.min(physW, physH);
  const S = H;
  const aspect = H > 0 ? W / H : 16 / 9;
  const isLandscape = detectOrientationLandscape();
  return {
    rawWidth: physW,
    rawHeight: physH,
    dpr,
    W,
    H,
    S,
    aspect,
    isLandscape,
  };
}

export function buildMetricsFromDimensions(
  widthPx: number,
  heightPx: number,
  dpr = 1,
  isLandscape = widthPx > heightPx
): DeviceScreenMetrics {
  const W = Math.max(widthPx, heightPx);
  const H = Math.min(widthPx, heightPx);
  const S = H;
  const aspect = H > 0 ? W / H : 16 / 9;
  return {
    rawWidth: widthPx,
    rawHeight: heightPx,
    dpr,
    W,
    H,
    S,
    aspect,
    isLandscape,
  };
}

export function selectTabletVideo(W: number, H: number, aspect: number): OpeningVideoSpec {
  // (a) Exact W x H match (allow 1px rounding difference)
  const exact = TABLET_OPENING_VIDEOS.find(
    (v) => Math.abs(v.width - W) <= 1 && Math.abs(v.height - H) <= 1
  );
  if (exact) return exact;

  // (b) Closest aspect ratio
  let minAspectDiff = Infinity;
  for (const v of TABLET_OPENING_VIDEOS) {
    const diff = Math.abs(v.width / v.height - aspect);
    if (diff < minAspectDiff) minAspectDiff = diff;
  }

  const aspectTied = TABLET_OPENING_VIDEOS.filter(
    (v) => Math.abs(Math.abs(v.width / v.height - aspect) - minAspectDiff) <= 1e-4
  );

  // (c) Smallest >= screen (else largest)
  const geScreen = aspectTied.filter((v) => v.width >= W && v.height >= H);
  if (geScreen.length > 0) {
    geScreen.sort((a, b) => a.width * a.height - b.width * b.height);
    return geScreen[0];
  }

  const sortedDesc = [...aspectTied].sort((a, b) => b.width * b.height - a.width * a.height);
  return sortedDesc[0];
}

export function selectOpeningVideo(
  inputMetrics?: DeviceScreenMetrics
): OpeningVideoSelection {
  const metrics = inputMetrics ?? measureDeviceScreen();
  const { W, H, S, aspect, isLandscape } = metrics;

  // Family A: landscape tablet with aspect 1.30–1.72 and S >= 1100
  const isFamilyA = isLandscape && aspect >= 1.30 && aspect <= 1.72 && S >= 1100;

  if (isFamilyA) {
    const primary = selectTabletVideo(W, H, aspect);
    const fallbacks = [FAMILY_B_VIDEOS.H, FAMILY_B_VIDEOS.V].filter(
      (f) => f.src !== primary.src
    );
    return { primary, fallbacks, family: 'A-tablet', metrics };
  }

  // Family B: everything else with 1% tolerance tiers
  // 720 * 1.01 = 727.2 -> S <= 727 -> 720
  // 1080 * 1.01 = 1090.8 -> 728..1091 -> base 1080
  // S > 1091 -> 1440
  let primary: OpeningVideoSpec;
  if (isLandscape) {
    if (S <= 727) primary = FAMILY_B_VIDEOS.H720;
    else if (S <= 1091) primary = FAMILY_B_VIDEOS.H;
    else primary = FAMILY_B_VIDEOS.H1440;
  } else {
    if (S <= 727) primary = FAMILY_B_VIDEOS.V720;
    else if (S <= 1091) primary = FAMILY_B_VIDEOS.V;
    else primary = FAMILY_B_VIDEOS.V1440;
  }

  const baseFallback = isLandscape ? FAMILY_B_VIDEOS.H : FAMILY_B_VIDEOS.V;
  const altFallback = isLandscape ? FAMILY_B_VIDEOS.V : FAMILY_B_VIDEOS.H;
  const fallbacks = [baseFallback, altFallback].filter((f) => f.src !== primary.src);

  return { primary, fallbacks, family: 'B-standard', metrics };
}
