import { authService } from './index';
import { lt } from '../i18n/langHelper';
import type { Language } from '../types';

export const REALTIME_TELEMETRY_EVENT = 'kurotube:realtime-telemetry';
export const ANALYTICS_UPDATED_EVENT = 'kurotube:analytics-updated';

const SCREEN_TIME_STORAGE_PREFIX = 'kurotube_realtime_screen_v1_';

export interface RealtimeSensorSnapshot {
  sessionSeconds: number;
  todayScreenSeconds: number;
  todayWatchSeconds: number;
  fps: number;
  isPageVisible: boolean;
  isUserActive: boolean;
  isVideoPlaying: boolean;
  activeVideoTitle?: string;
  networkType: string;
  downlinkMbps: number | null;
  batteryPercent: number | null;
  batteryCharging: boolean | null;
  nativeSensorActive: boolean;
  isDeviceMoving: boolean;
  motionMagnitude: number;
  nativeSensorCount: number;
  dailyScreenSeconds: Record<string, number>;
  dailyWatchSeconds: Record<string, number>;
  todayHourlyScreenSeconds: number[];
  todayHourlyWatchSeconds: number[];
  recentPulseSamples: number[];
  updatedAt: string;
}

interface StoredTelemetryData {
  dailyScreenSeconds: Record<string, number>;
  dailyWatchSeconds: Record<string, number>;
  hourlyDateKey: string;
  todayHourlyScreenSeconds: number[];
  todayHourlyWatchSeconds: number[];
}

function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getStorageKey(uid?: string): string {
  return `${SCREEN_TIME_STORAGE_PREFIX}${uid || 'guest'}`;
}

function empty24Hours(): number[] {
  return new Array(24).fill(0);
}

function readStoredTelemetry(uid?: string): StoredTelemetryData {
  const today = getLocalDateKey();
  try {
    const raw = localStorage.getItem(getStorageKey(uid));
    if (!raw) {
      return {
        dailyScreenSeconds: {},
        dailyWatchSeconds: {},
        hourlyDateKey: today,
        todayHourlyScreenSeconds: empty24Hours(),
        todayHourlyWatchSeconds: empty24Hours(),
      };
    }
    const parsed = JSON.parse(raw);
    const sameDay = parsed.hourlyDateKey === today;
    return {
      dailyScreenSeconds:
        parsed.dailyScreenSeconds && typeof parsed.dailyScreenSeconds === 'object'
          ? parsed.dailyScreenSeconds
          : {},
      dailyWatchSeconds:
        parsed.dailyWatchSeconds && typeof parsed.dailyWatchSeconds === 'object'
          ? parsed.dailyWatchSeconds
          : {},
      hourlyDateKey: today,
      todayHourlyScreenSeconds:
        sameDay && Array.isArray(parsed.todayHourlyScreenSeconds) && parsed.todayHourlyScreenSeconds.length === 24
          ? parsed.todayHourlyScreenSeconds.map((v: any) => Math.max(0, Number(v) || 0))
          : empty24Hours(),
      todayHourlyWatchSeconds:
        sameDay && Array.isArray(parsed.todayHourlyWatchSeconds) && parsed.todayHourlyWatchSeconds.length === 24
          ? parsed.todayHourlyWatchSeconds.map((v: any) => Math.max(0, Number(v) || 0))
          : empty24Hours(),
    };
  } catch {
    return {
      dailyScreenSeconds: {},
      dailyWatchSeconds: {},
      hourlyDateKey: today,
      todayHourlyScreenSeconds: empty24Hours(),
      todayHourlyWatchSeconds: empty24Hours(),
    };
  }
}

function pruneAndWriteTelemetry(data: StoredTelemetryData, uid?: string): void {
  try {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 45);
    const cutoffKey = getLocalDateKey(cutoff);
    const nextScreen: Record<string, number> = {};
    for (const [k, v] of Object.entries(data.dailyScreenSeconds)) {
      if (k >= cutoffKey && Number(v) > 0) nextScreen[k] = Math.round(Number(v));
    }
    const nextWatch: Record<string, number> = {};
    for (const [k, v] of Object.entries(data.dailyWatchSeconds)) {
      if (k >= cutoffKey && Number(v) > 0) nextWatch[k] = Math.round(Number(v));
    }
    localStorage.setItem(
      getStorageKey(uid),
      JSON.stringify({
        dailyScreenSeconds: nextScreen,
        dailyWatchSeconds: nextWatch,
        hourlyDateKey: data.hourlyDateKey,
        todayHourlyScreenSeconds: data.todayHourlyScreenSeconds,
        todayHourlyWatchSeconds: data.todayHourlyWatchSeconds,
      })
    );
  } catch {}
}

let sensorsStarted = false;
let sessionSeconds = 0;
let lastInteractionMs = typeof Date !== 'undefined' ? Date.now() : 0;
let isVideoPlaying = false;
let activeVideoTitle: string | undefined;
let currentFps = 60;
let batteryPercent: number | null = null;
let batteryCharging: boolean | null = null;
let nativeSensorActive = false;
let isDeviceMoving = false;
let motionMagnitude = 0;
let nativeSensorCount = 0;
const recentPulseSamples: number[] = [];

function pollNativeSensorTelemetry(): void {
  try {
    const bridge = typeof window !== 'undefined' ? window.AndroidTelemetry : undefined;
    if (!bridge || typeof bridge.getSensorTelemetryJson !== 'function') {
      nativeSensorActive = false;
      isDeviceMoving = false;
      motionMagnitude = 0;
      nativeSensorCount = 0;
      return;
    }
    const raw = bridge.getSensorTelemetryJson();
    if (!raw) return;
    const parsed = JSON.parse(raw) as {
      active?: boolean;
      moving?: boolean;
      motionDelta?: number;
      sensorCount?: number;
      sensorsPermGranted?: boolean;
    };
    nativeSensorActive = Boolean(parsed.active);
    isDeviceMoving = Boolean(parsed.moving);
    motionMagnitude = Number(parsed.motionDelta) || 0;
    nativeSensorCount = Number(parsed.sensorCount) || 0;
    if (isDeviceMoving) {
      lastInteractionMs = Date.now();
    }
  } catch {
    nativeSensorActive = false;
  }
}

function emitTelemetryEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(REALTIME_TELEMETRY_EVENT));
}

export function emitAnalyticsUpdatedEvent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(ANALYTICS_UPDATED_EVENT));
}

export function setLivePlaybackActive(playing: boolean, videoTitle?: string): void {
  isVideoPlaying = playing;
  activeVideoTitle = playing ? videoTitle : undefined;
  if (playing) {
    lastInteractionMs = Date.now();
  }
  emitTelemetryEvent();
}

export function recordLivePlaybackSeconds(deltaSec: number): void {
  const delta = Math.max(1, Math.min(120, Math.round(deltaSec)));
  const uid = authService.getCurrentUser()?.id;
  const now = new Date();
  const todayKey = getLocalDateKey(now);
  const hour = now.getHours();
  const stored = readStoredTelemetry(uid);
  stored.dailyWatchSeconds[todayKey] = (stored.dailyWatchSeconds[todayKey] || 0) + delta;
  stored.todayHourlyWatchSeconds[hour] = (stored.todayHourlyWatchSeconds[hour] || 0) + delta;
  pruneAndWriteTelemetry(stored, uid);
  lastInteractionMs = Date.now();
  emitTelemetryEvent();
  emitAnalyticsUpdatedEvent();
}

export function startRealtimeTelemetrySensors(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  if (sensorsStarted) {
    return () => {};
  }
  sensorsStarted = true;
  lastInteractionMs = Date.now();

  const markActive = () => {
    lastInteractionMs = Date.now();
  };

  const activityEvents: Array<keyof WindowEventMap> = [
    'pointerdown',
    'keydown',
    'scroll',
    'touchstart',
    'focus',
  ];
  activityEvents.forEach((ev) => window.addEventListener(ev, markActive, { passive: true }));
  document.addEventListener('visibilitychange', markActive);

  // Battery Status Sensor (when supported by WebView/Chromium)
  let batteryRef: any = null;
  const updateBattery = () => {
    if (!batteryRef) return;
    batteryPercent = Math.round((Number(batteryRef.level) || 0) * 100);
    batteryCharging = Boolean(batteryRef.charging);
  };
  if (typeof (navigator as any)?.getBattery === 'function') {
    (navigator as any)
      .getBattery()
      .then((bat: any) => {
        batteryRef = bat;
        updateBattery();
        bat.addEventListener?.('levelchange', updateBattery);
        bat.addEventListener?.('chargingchange', updateBattery);
      })
      .catch(() => {});
  }

  // Real FPS sensor via requestAnimationFrame sampling
  let rafId = 0;
  let frameCount = 0;
  let fpsWindowStart = performance.now();
  const sampleFrame = (nowMs: number) => {
    frameCount += 1;
    const elapsed = nowMs - fpsWindowStart;
    if (elapsed >= 1000) {
      if (document.visibilityState === 'visible') {
        currentFps = Math.max(1, Math.min(120, Math.round((frameCount * 1000) / elapsed)));
      }
      frameCount = 0;
      fpsWindowStart = nowMs;
    }
    rafId = window.requestAnimationFrame(sampleFrame);
  };
  rafId = window.requestAnimationFrame(sampleFrame);

  // 1-second real screen-time & hardware sensor tick
  const tickInterval = window.setInterval(() => {
    pollNativeSensorTelemetry();
    const visible = document.visibilityState === 'visible';
    const recentlyInteracted = Date.now() - lastInteractionMs < 60_000;
    const activeNow = visible && (recentlyInteracted || isVideoPlaying || isDeviceMoving);
    if (!activeNow) {
      recentPulseSamples.unshift(0);
      if (recentPulseSamples.length > 24) recentPulseSamples.pop();
      emitTelemetryEvent();
      return;
    }

    const deltaSec = 1;
    sessionSeconds += deltaSec;
    const uid = authService.getCurrentUser()?.id;
    const now = new Date();
    const todayKey = getLocalDateKey(now);
    const hour = now.getHours();
    const stored = readStoredTelemetry(uid);
    stored.dailyScreenSeconds[todayKey] = (stored.dailyScreenSeconds[todayKey] || 0) + deltaSec;
    stored.todayHourlyScreenSeconds[hour] = (stored.todayHourlyScreenSeconds[hour] || 0) + deltaSec;
    pruneAndWriteTelemetry(stored, uid);

    // Live activity intensity sample (screen active, playing video, or hardware motion sensor)
    const sensorBoost = isDeviceMoving ? Math.min(18, Math.round(motionMagnitude * 8)) : 0;
    const intensity = isVideoPlaying
      ? Math.min(100, 65 + Math.round((currentFps / 60) * 35))
      : recentlyInteracted
        ? Math.min(75, 28 + Math.round((currentFps / 60) * 24) + sensorBoost)
        : Math.min(55, 18 + sensorBoost);
    recentPulseSamples.unshift(intensity);
    if (recentPulseSamples.length > 24) recentPulseSamples.pop();

    emitTelemetryEvent();
  }, 1000);

  return () => {
    sensorsStarted = false;
    window.clearInterval(tickInterval);
    window.cancelAnimationFrame(rafId);
    activityEvents.forEach((ev) => window.removeEventListener(ev, markActive));
    document.removeEventListener('visibilitychange', markActive);
    if (batteryRef) {
      batteryRef.removeEventListener?.('levelchange', updateBattery);
      batteryRef.removeEventListener?.('chargingchange', updateBattery);
    }
  };
}

export function getRealtimeTelemetrySnapshot(uid?: string): RealtimeSensorSnapshot {
  const resolvedUid = uid ?? authService.getCurrentUser()?.id;
  const stored = readStoredTelemetry(resolvedUid);
  const todayKey = getLocalDateKey();
  const conn = typeof navigator !== 'undefined' ? (navigator as any).connection : undefined;
  const isVisible = typeof document !== 'undefined' ? document.visibilityState === 'visible' : true;
  const isUserActive = isVisible && (Date.now() - lastInteractionMs < 60_000 || isVideoPlaying || isDeviceMoving);

  return {
    sessionSeconds,
    todayScreenSeconds: stored.dailyScreenSeconds[todayKey] || 0,
    todayWatchSeconds: stored.dailyWatchSeconds[todayKey] || 0,
    fps: currentFps,
    isPageVisible: isVisible,
    isUserActive,
    isVideoPlaying,
    activeVideoTitle,
    networkType: conn?.effectiveType ? String(conn.effectiveType).toUpperCase() : 'ONLINE',
    downlinkMbps: typeof conn?.downlink === 'number' ? Number(conn.downlink) : null,
    batteryPercent,
    batteryCharging,
    nativeSensorActive,
    isDeviceMoving,
    motionMagnitude,
    nativeSensorCount,
    dailyScreenSeconds: stored.dailyScreenSeconds,
    dailyWatchSeconds: stored.dailyWatchSeconds,
    todayHourlyScreenSeconds: stored.todayHourlyScreenSeconds,
    todayHourlyWatchSeconds: stored.todayHourlyWatchSeconds,
    recentPulseSamples: [...recentPulseSamples],
    updatedAt: new Date().toISOString(),
  };
}

export function formatSecondsCompact(totalSec: number, lang: Language = 'en'): string {
  const sec = Math.max(0, Math.round(totalSec));
  if (sec < 60) return `${sec}${lt("s", "d", lang)}`;
  const mins = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (mins < 60) {
    return remSec > 0 && mins < 10
      ? `${mins}${lt("m", "m", lang)} ${remSec}${lt("s", "d", lang)}`
      : `${mins}${lt("m", "m", lang)}`;
  }
  const hrs = Math.floor(mins / 60);
  const remMin = mins % 60;
  const hUnit = lt("h", "j", lang);
  return remMin > 0 ? `${hrs}${hUnit} ${remMin}m` : `${hrs}${hUnit}`;
}
