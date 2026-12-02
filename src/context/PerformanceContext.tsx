import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimationBudgetLevel,
  PerformanceMode,
  PerformanceSettings,
  PerformanceTier,
  PreviewQualityLevel,
} from '../types';
import { useAppReducedMotion } from '../config/transitions';
import {
  EffectsResolutionInput,
  ResolvedEffects,
  TierInputSignals,
  evaluatePerformanceTier,
  resolvePerformanceEffects,
} from '../utils/performancePolicy';

export { evaluatePerformanceTier, resolvePerformanceEffects };
export type { EffectsResolutionInput, ResolvedEffects, TierInputSignals };

const PERF_SETTINGS_KEY = 'kurotube_performance_settings_v1';

export type WatchdogStatus = 'idle' | 'sampling' | 'monitoring' | 'paused' | 'degraded';

export interface PerformanceCapabilities {
  hardwareConcurrency: number | null;
  deviceMemoryGb: number | null;
  saveData: boolean;
  effectiveType: string | null;
  downlinkMbps: number | null;
  networkApiSupported: boolean;
  batteryApiSupported: boolean;
  batteryLevel: number | null;
  batteryCharging: boolean | null;
  reducedMotion: boolean;
  visibilitySupported: boolean;
}

export interface PrefetchTask {
  key: string;
  kind: 'image' | 'route' | 'video-head';
  url?: string;
  loader?: () => Promise<unknown>;
  priority?: 'high' | 'normal' | 'low';
}

export interface PrefetchStats {
  queued: number;
  inFlight: number;
  completed: number;
  skippedSensitive: number;
  skippedDataSaver: number;
}

export interface PerformanceContextValue {
  tier: PerformanceTier;
  mode: PerformanceMode;
  setMode: (mode: PerformanceMode) => void;
  autoDegradeEnabled: boolean;
  setAutoDegradeEnabled: (enabled: boolean) => void;
  prefetchEnabled: boolean;
  setPrefetchEnabled: (enabled: boolean) => void;
  degradationLevel: number;
  fps: number | null;
  fpsStatus: 'idle' | 'sampling' | 'stable' | 'low';
  watchdogStatus: WatchdogStatus;
  enableAmbient: boolean;
  enableParticles: boolean;
  previewQuality: PreviewQualityLevel;
  maxDanmakuDensity: number;
  animationBudget: AnimationBudgetLevel;
  prefetchAllowed: boolean;
  activeReductions: string[];
  capabilities: PerformanceCapabilities;
  canUndoDegradation: boolean;
  undoDegradation: () => void;
  schedulePrefetch: (task: PrefetchTask) => void;
  cancelPrefetch: (key: string) => void;
  prefetchRouteChunk: (routePath: string) => void;
  prefetchNextVideoHead: (videoId: string, url?: string) => void;
  prefetchStats: PrefetchStats;
}

const DEFAULT_SETTINGS: PerformanceSettings = {
  mode: 'auto',
  autoDegradeEnabled: true,
  prefetchEnabled: true,
};

function loadPerfSettings(): PerformanceSettings {
  try {
    const raw = localStorage.getItem(PERF_SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<PerformanceSettings>;
    const validModes: PerformanceMode[] = ['auto', 'smooth', 'battery_saver', 'max_quality'];
    return {
      mode: validModes.includes(parsed.mode as PerformanceMode) ? (parsed.mode as PerformanceMode) : 'auto',
      autoDegradeEnabled: parsed.autoDegradeEnabled !== false,
      prefetchEnabled: parsed.prefetchEnabled !== false,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function savePerfSettings(next: PerformanceSettings): void {
  try {
    localStorage.setItem(PERF_SETTINGS_KEY, JSON.stringify(next));
  } catch {}
}

const SENSITIVE_PREFETCH_PREFIXES = ['/admin', '/settings', '/dev', '/messages', '/login', '/register'];

function isSensitiveUrl(url?: string): boolean {
  if (!url) return false;
  const normalized = url.toLowerCase();
  return SENSITIVE_PREFETCH_PREFIXES.some((prefix) => normalized.includes(prefix));
}

const PREFETCHABLE_ROUTES = new Set<string>([
  '/search',
  '/shorts',
  '/subscriptions',
  '/profile',
  '/series',
  '/calendar',
  '/zones',
]);

const defaultCtx: PerformanceContextValue = {
  tier: 'mid',
  mode: 'auto',
  setMode: () => {},
  autoDegradeEnabled: true,
  setAutoDegradeEnabled: () => {},
  prefetchEnabled: true,
  setPrefetchEnabled: () => {},
  degradationLevel: 0,
  fps: null,
  fpsStatus: 'idle',
  watchdogStatus: 'idle',
  enableAmbient: true,
  enableParticles: true,
  previewQuality: 'sprite',
  maxDanmakuDensity: 48,
  animationBudget: 'full',
  prefetchAllowed: true,
  activeReductions: [],
  capabilities: {
    hardwareConcurrency: null,
    deviceMemoryGb: null,
    saveData: false,
    effectiveType: null,
    downlinkMbps: null,
    networkApiSupported: false,
    batteryApiSupported: false,
    batteryLevel: null,
    batteryCharging: null,
    reducedMotion: false,
    visibilitySupported: typeof document !== 'undefined',
  },
  canUndoDegradation: false,
  undoDegradation: () => {},
  schedulePrefetch: () => {},
  cancelPrefetch: () => {},
  prefetchRouteChunk: () => {},
  prefetchNextVideoHead: () => {},
  prefetchStats: { queued: 0, inFlight: 0, completed: 0, skippedSensitive: 0, skippedDataSaver: 0 },
};

const PerformanceContext = createContext<PerformanceContextValue>(defaultCtx);

export const usePerformance = (): PerformanceContextValue => useContext(PerformanceContext);

export const PerformanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reducedMotion = useAppReducedMotion();
  const [settings, setSettings] = useState<PerformanceSettings>(() => loadPerfSettings());
  const [degradationLevel, setDegradationLevel] = useState<number>(0);
  const [previousDegradationLevel, setPreviousDegradationLevel] = useState<number | null>(null);
  const [, setUndoToastMessage] = useState<string | null>(null);
  const [fps, setFps] = useState<number | null>(null);
  const [fpsStatus, setFpsStatus] = useState<'idle' | 'sampling' | 'stable' | 'low'>('sampling');
  const [measuredBaselineFps, setMeasuredBaselineFps] = useState<number | null>(null);

  const [capabilities, setCapabilities] = useState<PerformanceCapabilities>(() => {
    const nav: any = typeof navigator !== 'undefined' ? navigator : {};
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    return {
      hardwareConcurrency: typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : null,
      deviceMemoryGb: typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null,
      saveData: Boolean(conn?.saveData),
      effectiveType: typeof conn?.effectiveType === 'string' ? conn.effectiveType : null,
      downlinkMbps: typeof conn?.downlink === 'number' ? conn.downlink : null,
      networkApiSupported: Boolean(conn),
      batteryApiSupported: typeof nav.getBattery === 'function',
      batteryLevel: null,
      batteryCharging: null,
      reducedMotion,
      visibilitySupported: typeof document !== 'undefined' && typeof document.visibilityState === 'string',
    };
  });

  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  const [prefetchStats, setPrefetchStats] = useState<PrefetchStats>({
    queued: 0,
    inFlight: 0,
    completed: 0,
    skippedSensitive: 0,
    skippedDataSaver: 0,
  });

  const undoCooldownUntilRef = useRef<number>(0);
  const undoToastTimerRef = useRef<number | null>(null);
  const completedKeysRef = useRef<Set<string>>(new Set());
  const inFlightMapRef = useRef<Map<string, AbortController>>(new Map());
  const queueRef = useRef<PrefetchTask[]>([]);
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (undoToastTimerRef.current !== null) window.clearTimeout(undoToastTimerRef.current);
      inFlightMapRef.current.forEach((ctrl) => {
        try {
          ctrl.abort();
        } catch {}
      });
      inFlightMapRef.current.clear();
      queueRef.current = [];
    };
  }, []);

  // Keep reducedMotion synced inside capabilities
  useEffect(() => {
    setCapabilities((prev) => (prev.reducedMotion === reducedMotion ? prev : { ...prev, reducedMotion }));
  }, [reducedMotion]);

  // Network Information API listener (honest capability tracking)
  useEffect(() => {
    const nav: any = typeof navigator !== 'undefined' ? navigator : {};
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    if (!conn) return;

    const updateConn = () => {
      if (!mountedRef.current) return;
      setCapabilities((prev) => ({
        ...prev,
        networkApiSupported: true,
        saveData: Boolean(conn.saveData),
        effectiveType: typeof conn.effectiveType === 'string' ? conn.effectiveType : null,
        downlinkMbps: typeof conn.downlink === 'number' ? conn.downlink : null,
      }));
    };
    updateConn();
    conn.addEventListener?.('change', updateConn);
    return () => conn.removeEventListener?.('change', updateConn);
  }, []);

  // Battery Status API listener (strictly optional, honest availability)
  useEffect(() => {
    const nav: any = typeof navigator !== 'undefined' ? navigator : {};
    if (typeof nav.getBattery !== 'function') {
      setCapabilities((prev) => ({ ...prev, batteryApiSupported: false }));
      return;
    }

    let batteryObj: any = null;
    const syncBattery = () => {
      if (!mountedRef.current || !batteryObj) return;
      setCapabilities((prev) => ({
        ...prev,
        batteryApiSupported: true,
        batteryLevel: typeof batteryObj.level === 'number' ? Math.round(batteryObj.level * 100) / 100 : null,
        batteryCharging: typeof batteryObj.charging === 'boolean' ? batteryObj.charging : null,
      }));
    };

    nav
      .getBattery()
      .then((bat: any) => {
        if (!mountedRef.current || !bat) return;
        batteryObj = bat;
        syncBattery();
        bat.addEventListener?.('levelchange', syncBattery);
        bat.addEventListener?.('chargingchange', syncBattery);
      })
      .catch(() => {
        if (mountedRef.current) {
          setCapabilities((prev) => ({ ...prev, batteryApiSupported: false }));
        }
      });

    return () => {
      batteryObj?.removeEventListener?.('levelchange', syncBattery);
      batteryObj?.removeEventListener?.('chargingchange', syncBattery);
    };
  }, []);

  // Page visibility tracking
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => {
      const visible = document.visibilityState === 'visible';
      setIsTabVisible(visible);
      if (!visible) {
        inFlightMapRef.current.forEach((ctrl) => {
          try {
            ctrl.abort();
          } catch {}
        });
        inFlightMapRef.current.clear();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Controlled ~380ms idle FPS probe on startup (paused if tab hidden or reducedMotion)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
      setFpsStatus('idle');
      return;
    }
    if (!isTabVisible || reducedMotion) {
      setFpsStatus('idle');
      return;
    }

    let rafId = 0;
    let startTs = 0;
    let frames = 0;
    let cancelled = false;

    const timer = window.setTimeout(() => {
      const tick = (ts: number) => {
        if (cancelled || !mountedRef.current) return;
        if (!startTs) startTs = ts;
        frames += 1;
        const elapsed = ts - startTs;
        if (elapsed >= 380) {
          const avg = Math.min(120, Math.max(10, Math.round((frames * 1000) / Math.max(1, elapsed))));
          setMeasuredBaselineFps(avg);
          setFps(avg);
          setFpsStatus(avg < 50 ? 'low' : 'stable');
          return;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isTabVisible, reducedMotion]);

  const lowBattery = Boolean(
    capabilities.batteryApiSupported &&
      capabilities.batteryLevel !== null &&
      capabilities.batteryLevel < 0.2 &&
      capabilities.batteryCharging === false
  );

  const tier = useMemo<PerformanceTier>(
    () =>
      evaluatePerformanceTier({
        hardwareConcurrency: capabilities.hardwareConcurrency,
        deviceMemoryGb: capabilities.deviceMemoryGb,
        measuredFps: measuredBaselineFps,
        saveData: capabilities.saveData,
        effectiveType: capabilities.effectiveType,
        lowBattery,
      }),
    [
      capabilities.hardwareConcurrency,
      capabilities.deviceMemoryGb,
      measuredBaselineFps,
      capabilities.saveData,
      capabilities.effectiveType,
      lowBattery,
    ]
  );

  // Lightweight visibility-aware FPS watchdog
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof requestAnimationFrame !== 'function' ||
      !isTabVisible ||
      !settings.autoDegradeEnabled ||
      settings.mode === 'battery_saver' ||
      settings.mode === 'max_quality' ||
      reducedMotion
    ) {
      return;
    }

    let rafId = 0;
    let windowStart = performance.now();
    let frameCount = 0;
    let consecutiveLowSeconds = 0;
    let consecutiveHighSeconds = 0;
    let cancelled = false;

    const loop = (now: number) => {
      if (cancelled || !mountedRef.current) return;
      frameCount += 1;
      const dt = now - windowStart;
      if (dt >= 1000) {
        const currentFps = Math.min(120, Math.max(5, Math.round((frameCount * 1000) / dt)));
        frameCount = 0;
        windowStart = now;
        setFps(currentFps);
        setFpsStatus(currentFps < 50 ? 'low' : 'stable');

        const canAct = Date.now() > undoCooldownUntilRef.current;
        if (currentFps < 50) {
          consecutiveLowSeconds += 1;
          consecutiveHighSeconds = 0;
          if (consecutiveLowSeconds >= 4 && canAct) {
            consecutiveLowSeconds = 0;
            setDegradationLevel((prev) => {
              if (prev >= 2) return prev;
              const next = prev + 1;
              setPreviousDegradationLevel(prev);
              return next;
            });
          }
        } else {
          consecutiveLowSeconds = 0;
          if (currentFps >= 57) {
            consecutiveHighSeconds += 1;
            if (consecutiveHighSeconds >= 25 && canAct) {
              consecutiveHighSeconds = 0;
              setDegradationLevel((prev) => (prev > 0 ? prev - 1 : 0));
            }
          } else {
            consecutiveHighSeconds = 0;
          }
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isTabVisible, settings.autoDegradeEnabled, settings.mode, reducedMotion]);

  const setMode = useCallback((mode: PerformanceMode) => {
    setSettings((prev) => {
      const next = { ...prev, mode };
      savePerfSettings(next);
      return next;
    });
    if (mode === 'max_quality') {
      setDegradationLevel(0);
      setUndoToastMessage(null);
    }
  }, []);

  const setAutoDegradeEnabled = useCallback((autoDegradeEnabled: boolean) => {
    setSettings((prev) => {
      const next = { ...prev, autoDegradeEnabled };
      savePerfSettings(next);
      return next;
    });
    if (!autoDegradeEnabled) {
      setDegradationLevel(0);
      setUndoToastMessage(null);
    }
  }, []);

  const setPrefetchEnabled = useCallback((prefetchEnabled: boolean) => {
    setSettings((prev) => {
      const next = { ...prev, prefetchEnabled };
      savePerfSettings(next);
      return next;
    });
  }, []);

  const undoDegradation = useCallback(() => {
    undoCooldownUntilRef.current = Date.now() + 90_000; // avoid oscillation for 90s
    setDegradationLevel((prev) => (previousDegradationLevel !== null ? previousDegradationLevel : Math.max(0, prev - 1)));
    setPreviousDegradationLevel(null);
    setUndoToastMessage(null);
    if (undoToastTimerRef.current !== null) {
      window.clearTimeout(undoToastTimerRef.current);
      undoToastTimerRef.current = null;
    }
  }, [previousDegradationLevel]);

  const resolved = useMemo(
    () =>
      resolvePerformanceEffects({
        tier,
        mode: settings.mode,
        degradationLevel,
        saveData: capabilities.saveData,
        effectiveType: capabilities.effectiveType,
        lowBattery,
        reducedMotion,
        prefetchEnabled: settings.prefetchEnabled,
      }),
    [
      tier,
      settings.mode,
      degradationLevel,
      capabilities.saveData,
      capabilities.effectiveType,
      lowBattery,
      reducedMotion,
      settings.prefetchEnabled,
    ]
  );

  // Bounded Predictive Prefetching Engine (max 2 concurrent, capped queue <= 12, AbortController, no sensitive/Save-Data leaks)
  const pumpPrefetchQueue = useCallback(() => {
    if (!mountedRef.current || !resolved.prefetchAllowed || !isTabVisible) return;

    while (inFlightMapRef.current.size < 2 && queueRef.current.length > 0) {
      const next = queueRef.current.shift()!;
      if (completedKeysRef.current.has(next.key) || inFlightMapRef.current.has(next.key)) continue;
      if (next.url && isSensitiveUrl(next.url)) {
        setPrefetchStats((s) => ({ ...s, skippedSensitive: s.skippedSensitive + 1 }));
        continue;
      }

      const controller = new AbortController();
      inFlightMapRef.current.set(next.key, controller);
      setPrefetchStats((s) => ({ ...s, queued: queueRef.current.length, inFlight: inFlightMapRef.current.size }));

      const runTask = async () => {
        try {
          if (next.loader) {
            await next.loader();
          } else if (next.url && next.kind === 'image' && typeof Image !== 'undefined') {
            await new Promise<void>((resolve) => {
              const img = new Image();
              img.decoding = 'async';
              const onDone = () => resolve();
              controller.signal.addEventListener('abort', onDone, { once: true });
              img.onload = onDone;
              img.onerror = onDone;
              img.src = next.url!;
            });
          } else if (next.url && next.kind === 'video-head' && typeof fetch === 'function') {
            await fetch(next.url, {
              method: 'GET',
              headers: { Range: 'bytes=0-131071' },
              signal: controller.signal,
            }).catch(() => {});
          }
          if (!controller.signal.aborted) {
            completedKeysRef.current.add(next.key);
            if (completedKeysRef.current.size > 160) {
              const first = completedKeysRef.current.values().next().value;
              if (first) completedKeysRef.current.delete(first);
            }
          }
        } catch {
        } finally {
          inFlightMapRef.current.delete(next.key);
          if (mountedRef.current) {
            setPrefetchStats((s) => ({
              ...s,
              queued: queueRef.current.length,
              inFlight: inFlightMapRef.current.size,
              completed: completedKeysRef.current.size,
            }));
            pumpPrefetchQueue();
          }
        }
      };

      void runTask();
    }
  }, [resolved.prefetchAllowed, isTabVisible]);

  const schedulePrefetch = useCallback(
    (task: PrefetchTask) => {
      if (isSensitiveUrl(task.url)) {
        setPrefetchStats((s) => ({ ...s, skippedSensitive: s.skippedSensitive + 1 }));
        return;
      }
      if (!resolved.prefetchAllowed || !isTabVisible) {
        setPrefetchStats((s) => ({ ...s, skippedDataSaver: s.skippedDataSaver + 1 }));
        return;
      }
      if (completedKeysRef.current.has(task.key) || inFlightMapRef.current.has(task.key)) return;
      if (queueRef.current.some((q) => q.key === task.key)) return;

      if (queueRef.current.length >= 12) {
        // Evict lowest priority item
        queueRef.current.pop();
      }
      if (task.priority === 'high') {
        queueRef.current.unshift(task);
      } else {
        queueRef.current.push(task);
      }
      setPrefetchStats((s) => ({ ...s, queued: queueRef.current.length }));
      pumpPrefetchQueue();
    },
    [resolved.prefetchAllowed, isTabVisible, pumpPrefetchQueue]
  );

  const cancelPrefetch = useCallback((key: string) => {
    queueRef.current = queueRef.current.filter((t) => t.key !== key);
    const active = inFlightMapRef.current.get(key);
    if (active) {
      try {
        active.abort();
      } catch {}
      inFlightMapRef.current.delete(key);
    }
    setPrefetchStats((s) => ({
      ...s,
      queued: queueRef.current.length,
      inFlight: inFlightMapRef.current.size,
    }));
  }, []);

  const prefetchRouteChunk = useCallback(
    (routePath: string) => {
      if (isSensitiveUrl(routePath)) {
        setPrefetchStats((s) => ({ ...s, skippedSensitive: s.skippedSensitive + 1 }));
        return;
      }
      if (!PREFETCHABLE_ROUTES.has(routePath)) return;
      schedulePrefetch({
        key: `route:${routePath}`,
        kind: 'route',
        url: routePath,
        loader: async () => Promise.resolve(routePath),
        priority: 'normal',
      });
    },
    [schedulePrefetch]
  );

  const prefetchNextVideoHead = useCallback(
    (videoId: string, url?: string) => {
      if (!videoId || !url) return;
      if (url.startsWith('blob:') || url.startsWith('data:') || url.startsWith('idb://')) return;
      schedulePrefetch({
        key: `next-video:${videoId}`,
        kind: 'video-head',
        url,
        priority: 'low',
      });
    },
    [schedulePrefetch]
  );

  const watchdogStatus: WatchdogStatus = !isTabVisible || !settings.autoDegradeEnabled
    ? 'paused'
    : degradationLevel > 0
      ? 'degraded'
      : fps === null
        ? 'sampling'
        : 'monitoring';

  const value = useMemo<PerformanceContextValue>(
    () => ({
      tier,
      mode: settings.mode,
      setMode,
      autoDegradeEnabled: settings.autoDegradeEnabled,
      setAutoDegradeEnabled,
      prefetchEnabled: settings.prefetchEnabled,
      setPrefetchEnabled,
      degradationLevel,
      fps,
      fpsStatus,
      watchdogStatus,
      enableAmbient: resolved.enableAmbient,
      enableParticles: resolved.enableParticles,
      previewQuality: resolved.previewQuality,
      maxDanmakuDensity: resolved.maxDanmakuDensity,
      animationBudget: resolved.animationBudget,
      prefetchAllowed: resolved.prefetchAllowed,
      activeReductions: resolved.activeReductions,
      capabilities,
      canUndoDegradation: degradationLevel > 0,
      undoDegradation,
      schedulePrefetch,
      cancelPrefetch,
      prefetchRouteChunk,
      prefetchNextVideoHead,
      prefetchStats,
    }),
    [
      tier,
      settings.mode,
      settings.autoDegradeEnabled,
      settings.prefetchEnabled,
      setMode,
      setAutoDegradeEnabled,
      setPrefetchEnabled,
      degradationLevel,
      fps,
      fpsStatus,
      watchdogStatus,
      resolved,
      capabilities,
      undoDegradation,
      schedulePrefetch,
      cancelPrefetch,
      prefetchRouteChunk,
      prefetchNextVideoHead,
      prefetchStats,
    ]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
};
