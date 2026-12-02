import { getActiveAudioContextCount, getActiveAudioConsumerCount } from './sharedAudioContext';

export interface PerfSnapshot {
  fps: number;
  longTaskCount: number;
  lastLongTaskMs: number;
  maxLongTaskMs: number;
  domNodes: number;
  heapUsedMb: number | null;
  activeAudioContexts: number;
  activeAudioConsumers: number;
  uptimeSec: number;
  hudVisible: boolean;
}

interface DevPerfGlobalApi {
  snapshot: () => PerfSnapshot;
  start: () => void;
  stop: () => void;
  toggleHud: () => boolean;
  isHudVisible: () => boolean;
}

declare global {
  interface Window {
    __kuroPerf?: DevPerfGlobalApi;
  }
}

export function initDevPerfMonitor(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let running = true;
  let rafId: number | null = null;
  let frames = 0;
  let lastSecondMark = performance.now();
  let currentFps = 60;
  let longTaskCount = 0;
  let lastLongTaskMs = 0;
  let maxLongTaskMs = 0;
  const startedAt = performance.now();
  let hudVisible = false;
  let hudEl: HTMLDivElement | null = null;
  let observer: PerformanceObserver | null = null;

  const getHeapMb = (): number | null => {
    const mem = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory;
    if (!mem || typeof mem.usedJSHeapSize !== 'number') return null;
    return Math.round((mem.usedJSHeapSize / (1024 * 1024)) * 10) / 10;
  };

  const buildSnapshot = (): PerfSnapshot => ({
    fps: currentFps,
    longTaskCount,
    lastLongTaskMs: Math.round(lastLongTaskMs * 10) / 10,
    maxLongTaskMs: Math.round(maxLongTaskMs * 10) / 10,
    domNodes: document.getElementsByTagName('*').length,
    heapUsedMb: getHeapMb(),
    activeAudioContexts: getActiveAudioContextCount(),
    activeAudioConsumers: getActiveAudioConsumerCount(),
    uptimeSec: Math.round((performance.now() - startedAt) / 1000),
    hudVisible,
  });

  const renderHud = () => {
    if (!hudVisible || !hudEl) return;
    const snap = buildSnapshot();
    hudEl.textContent =
      `FPS ${snap.fps} | DOM ${snap.domNodes} | LT ${snap.longTaskCount}` +
      (snap.heapUsedMb !== null ? ` | Heap ${snap.heapUsedMb}MB` : '') +
      ` | AudioCtx ${snap.activeAudioContexts}`;
  };

  const ensureHudElement = () => {
    if (hudEl || !document.body) return;
    const el = document.createElement('div');
    el.setAttribute('data-testid', 'dev_perf_hud');
    el.style.cssText =
      'position:fixed;bottom:76px;right:10px;z-index:9999;padding:6px 10px;border-radius:10px;' +
      'background:rgba(5,10,20,0.92);border:1px solid rgba(56,189,248,0.5);color:#7dd3fc;' +
      'font-family:monospace;font-size:11px;font-weight:700;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.5);';
    document.body.appendChild(el);
    hudEl = el;
  };

  const setHudVisible = (visible: boolean) => {
    hudVisible = visible;
    if (hudVisible) {
      ensureHudElement();
      if (hudEl) hudEl.style.display = 'block';
      renderHud();
    } else if (hudEl) {
      hudEl.style.display = 'none';
    }
  };

  const tick = (now: number) => {
    if (!running) return;
    frames += 1;
    const elapsed = now - lastSecondMark;
    if (elapsed >= 1000) {
      currentFps = Math.min(120, Math.round((frames * 1000) / elapsed));
      frames = 0;
      lastSecondMark = now;
      renderHud();
    }
    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running && rafId !== null) return;
    running = true;
    lastSecondMark = performance.now();
    frames = 0;
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  if (typeof PerformanceObserver !== 'undefined') {
    try {
      observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          longTaskCount += 1;
          lastLongTaskMs = entry.duration;
          if (entry.duration > maxLongTaskMs) {
            maxLongTaskMs = entry.duration;
          }
        }
        renderHud();
      });
      observer.observe({ entryTypes: ['longtask'] });
    } catch {
      // Browser/WebView does not support longtask observer
    }
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      setHudVisible(!hudVisible);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (running && rafId === null) {
      lastSecondMark = performance.now();
      frames = 0;
      rafId = requestAnimationFrame(tick);
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  window.__kuroPerf = {
    snapshot: buildSnapshot,
    start,
    stop,
    toggleHud: () => {
      setHudVisible(!hudVisible);
      return hudVisible;
    },
    isHudVisible: () => hudVisible,
  };

  rafId = requestAnimationFrame(tick);

  return () => {
    stop();
    window.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    observer?.disconnect();
    if (hudEl && hudEl.parentNode) {
      hudEl.parentNode.removeChild(hudEl);
    }
    hudEl = null;
    delete window.__kuroPerf;
  };
}
