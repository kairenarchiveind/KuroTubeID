/**
 * Deterministic HTMLMediaElement lifecycle & Android Chromium ImageReaderGLOwner
 * buffer relief helpers.
 *
 * In React 19, `ref.current` is detached (`null`) BEFORE `useEffect` cleanup
 * runs, so unmount cleanups that read `videoRef.current` inside `return () => {}`
 * fail to release underlying MediaCodec / ImageReaderGLOwner surfaces.
 * Using a callback ref paired with `releaseMediaElement` guarantees synchronous
 * release at unmount/switch time.
 */

let activeExclusivePreviewVideo: HTMLVideoElement | null = null;

export function releaseMediaElement(el: HTMLMediaElement | null | undefined): void {
  if (!el) return;
  if (activeExclusivePreviewVideo === el) {
    activeExclusivePreviewVideo = null;
  }
  try {
    el.pause();
  } catch {}
  try {
    if ('srcObject' in el && el.srcObject) {
      el.srcObject = null;
    }
  } catch {}
  try {
    el.removeAttribute('src');
    el.load();
  } catch {}
}

/**
 * Ensures at most one feed preview `<video>` is active globally across cards,
 * preventing concurrent hardware video decoder / ImageReader buffer exhaustion.
 */
export function claimExclusivePreviewVideo(el: HTMLVideoElement | null): void {
  if (!el) return;
  if (activeExclusivePreviewVideo && activeExclusivePreviewVideo !== el) {
    releaseMediaElement(activeExclusivePreviewVideo);
  }
  activeExclusivePreviewVideo = el;
}

export function releaseExclusivePreviewVideo(el?: HTMLVideoElement | null): void {
  if (el) {
    if (activeExclusivePreviewVideo === el) {
      activeExclusivePreviewVideo = null;
    }
    releaseMediaElement(el);
    return;
  }
  if (activeExclusivePreviewVideo) {
    const prev = activeExclusivePreviewVideo;
    activeExclusivePreviewVideo = null;
    releaseMediaElement(prev);
  }
}

export function releaseCanvasBackingStore(canvas: HTMLCanvasElement | null | undefined): void {
  if (!canvas) return;
  try {
    canvas.width = 0;
    canvas.height = 0;
  } catch {}
}

type VideoWithVfc = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: (now: number, meta: unknown) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

/**
 * Schedules canvas redraws strictly when a new decoded video frame arrives (via
 * `requestVideoFrameCallback` when available, or `currentTime`-deduped rAF
 * fallback) instead of spinning `ctx.drawImage(video)` at 60fps when the video
 * is paused or between decoded frames — preventing Chromium Android
 * `ImageReaderGLOwner` acquired-image exhaustion.
 */
export function startVideoFrameCanvasLoop(params: {
  video: HTMLVideoElement;
  fpsCap?: number;
  onFrame: () => void;
}): () => void {
  const { video, fpsCap = 60, onFrame } = params;
  const v = video as VideoWithVfc;
  const minIntervalMs = fpsCap > 0 && fpsCap < 60 ? 1000 / fpsCap : 0;

  let stopped = false;
  let rafId = 0;
  let vfcId = 0;
  let lastDrawMs = 0;
  let lastVideoTime = -1;

  const tryDraw = (nowMs: number, force = false) => {
    if (stopped) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    if (v.readyState < 2) return;
    if (minIntervalMs > 0 && !force && nowMs - lastDrawMs < minIntervalMs) return;
    const curTime = Number.isFinite(v.currentTime) ? v.currentTime : 0;
    if (!force && curTime === lastVideoTime && v.paused) return;
    lastDrawMs = nowMs;
    lastVideoTime = curTime;
    onFrame();
  };

  if (typeof v.requestVideoFrameCallback === 'function') {
    const stepVfc = (now: number) => {
      if (stopped) return;
      tryDraw(now, false);
      if (!stopped && !v.paused && !v.ended) {
        vfcId = v.requestVideoFrameCallback!(stepVfc);
      }
    };
    tryDraw(typeof performance !== 'undefined' ? performance.now() : Date.now(), true);
    if (!v.paused && !v.ended) {
      vfcId = v.requestVideoFrameCallback(stepVfc);
    }
  } else {
    const stepRaf = (now: number) => {
      if (stopped) return;
      const curTime = Number.isFinite(v.currentTime) ? v.currentTime : 0;
      if (curTime !== lastVideoTime) {
        tryDraw(now, false);
      }
      if (!stopped && !v.paused && !v.ended) {
        rafId = window.requestAnimationFrame(stepRaf);
      }
    };
    tryDraw(typeof performance !== 'undefined' ? performance.now() : Date.now(), true);
    if (!v.paused && !v.ended) {
      rafId = window.requestAnimationFrame(stepRaf);
    }
  }

  const onImmediateFrame = () => {
    if (!stopped) {
      tryDraw(typeof performance !== 'undefined' ? performance.now() : Date.now(), true);
    }
  };
  v.addEventListener('seeked', onImmediateFrame);
  v.addEventListener('loadeddata', onImmediateFrame);

  return () => {
    stopped = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    if (vfcId && typeof v.cancelVideoFrameCallback === 'function') {
      try {
        v.cancelVideoFrameCallback(vfcId);
      } catch {}
    }
    v.removeEventListener('seeked', onImmediateFrame);
    v.removeEventListener('loadeddata', onImmediateFrame);
  };
}
