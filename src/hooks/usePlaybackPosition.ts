import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { isIncognitoActive } from '../services/privacyVaultService';

export const PLAYBACK_STORAGE_KEY = 'kurotube_playback_positions';
export const PLAYBACK_UPDATED_EVENT = 'kurotube:playback-updated';
const MAX_STORED_ENTRIES = 120;

export interface PlaybackPositionEntry {
  videoId: string;
  currentTime: number;
  duration: number;
  progress: number; // 0..1
  updatedAt: number;
  completed: boolean;
}

export interface SavePlaybackOptions {
  minSaveSeconds?: number;
  completionThreshold?: number;
}

export interface UsePlaybackPositionOptions {
  videoId: string | undefined;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  saveIntervalMs?: number;
  minSaveSeconds?: number;
  completionThreshold?: number;
  autoRestore?: boolean;
  onResume?: (resumedTime: number, entry: PlaybackPositionEntry) => void;
}

export interface UsePlaybackPositionReturn {
  savedEntry: PlaybackPositionEntry | null;
  savedPosition: number;
  currentTime: number;
  duration: number;
  progress: number;
  resumedFrom: number | null;
  isRestored: boolean;
  savePosition: (time?: number, totalDuration?: number, force?: boolean) => void;
  restorePosition: (videoEl?: HTMLVideoElement | null) => number;
  restartFromBeginning: () => void;
  clearPosition: () => void;
  markCompleted: () => void;
  videoHandlers: {
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
    onTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
    onPause: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
    onSeeked: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
    onEnded: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
  };
}

function isStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

function sanitizeEntry(videoId: string, raw: unknown): PlaybackPositionEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const currentTime = typeof obj.currentTime === 'number' && Number.isFinite(obj.currentTime)
    ? Math.max(0, obj.currentTime)
    : 0;
  const duration = typeof obj.duration === 'number' && Number.isFinite(obj.duration)
    ? Math.max(0, obj.duration)
    : 0;
  const progress = typeof obj.progress === 'number' && Number.isFinite(obj.progress)
    ? Math.min(1, Math.max(0, obj.progress))
    : duration > 0
      ? Math.min(1, Math.max(0, currentTime / duration))
      : 0;
  const updatedAt = typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt)
    ? obj.updatedAt
    : Date.now();
  const completed = Boolean(obj.completed);

  return {
    videoId,
    currentTime,
    duration,
    progress,
    updatedAt,
    completed,
  };
}

function emitPlaybackUpdated(videoId?: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent(PLAYBACK_UPDATED_EVENT, {
        detail: { videoId },
      })
    );
  } catch {
    // ignore dispatch failure in restricted environments
  }
}

function writeStorageMap(map: Record<string, PlaybackPositionEntry>): void {
  if (!isStorageAvailable()) return;
  try {
    const entries = Object.entries(map);
    let normalizedMap = map;
    if (entries.length > MAX_STORED_ENTRIES) {
      entries.sort((a, b) => b[1].updatedAt - a[1].updatedAt);
      normalizedMap = Object.fromEntries(entries.slice(0, MAX_STORED_ENTRIES));
    }
    window.localStorage.setItem(PLAYBACK_STORAGE_KEY, JSON.stringify(normalizedMap));
  } catch {
    // ignore quota or security errors
  }
}

export function getAllPlaybackPositions(): Record<string, PlaybackPositionEntry> {
  if (!isStorageAvailable()) return {};
  try {
    const raw = window.localStorage.getItem(PLAYBACK_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const result: Record<string, PlaybackPositionEntry> = {};
    for (const [id, entry] of Object.entries(parsed as Record<string, unknown>)) {
      const sanitized = sanitizeEntry(id, entry);
      if (sanitized) {
        result[id] = sanitized;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function getSavedPlaybackPosition(videoId?: string): PlaybackPositionEntry | null {
  if (!videoId) return null;
  const all = getAllPlaybackPositions();
  return all[videoId] ?? null;
}

export function savePlaybackPositionRecord(
  videoId: string,
  currentTime: number,
  duration: number,
  options: SavePlaybackOptions = {}
): PlaybackPositionEntry | null {
  if (isIncognitoActive()) return null;
  if (!videoId || !Number.isFinite(currentTime) || currentTime < 0) return null;

  const { minSaveSeconds = 0.5, completionThreshold = 0.95 } = options;
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const clampedTime = safeDuration > 0 ? Math.min(currentTime, safeDuration) : currentTime;

  const all = getAllPlaybackPositions();
  const existing = all[videoId];

  const effectiveMinSeconds = safeDuration > 0
    ? Math.min(minSaveSeconds, Math.max(0.2, safeDuration * 0.05))
    : minSaveSeconds;

  const progress = safeDuration > 0 ? Math.min(1, Math.max(0, clampedTime / safeDuration)) : 0;
  const nearEndBySeconds = safeDuration >= 10 && safeDuration - clampedTime <= 1.0;
  const isCompleted = safeDuration > 0 && (progress >= completionThreshold || nearEndBySeconds);

  if (isCompleted) {
    const completedEntry: PlaybackPositionEntry = {
      videoId,
      currentTime: 0,
      duration: safeDuration,
      progress: 1,
      updatedAt: Date.now(),
      completed: true,
    };
    all[videoId] = completedEntry;
    writeStorageMap(all);
    emitPlaybackUpdated(videoId);
    return completedEntry;
  }

  if (clampedTime < effectiveMinSeconds) {
    // Do not persist tiny accidental 0.1s opens unless clearing an unfinished entry
    if (existing && !existing.completed) {
      delete all[videoId];
      writeStorageMap(all);
      emitPlaybackUpdated(videoId);
    }
    return null;
  }

  const nextEntry: PlaybackPositionEntry = {
    videoId,
    currentTime: Math.round(clampedTime * 100) / 100,
    duration: Math.round(safeDuration * 100) / 100,
    progress,
    updatedAt: Date.now(),
    completed: false,
  };

  all[videoId] = nextEntry;
  writeStorageMap(all);
  emitPlaybackUpdated(videoId);
  return nextEntry;
}

export function clearPlaybackPosition(videoId: string): void {
  if (!videoId) return;
  const all = getAllPlaybackPositions();
  if (all[videoId]) {
    delete all[videoId];
    writeStorageMap(all);
    emitPlaybackUpdated(videoId);
  }
}

export function clearAllPlaybackPositions(): void {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(PLAYBACK_STORAGE_KEY);
    emitPlaybackUpdated(undefined);
  } catch {
    // ignore storage errors
  }
}

export function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const totalSeconds = Math.floor(seconds);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Lightweight reactive hook to observe saved progress for a single video card/row.
 */
export function useSavedPlaybackPosition(videoId?: string): PlaybackPositionEntry | null {
  const [entry, setEntry] = useState<PlaybackPositionEntry | null>(() =>
    getSavedPlaybackPosition(videoId)
  );

  useEffect(() => {
    setEntry(getSavedPlaybackPosition(videoId));
    if (!videoId || typeof window === 'undefined') return;

    const handleCustomUpdate = (event: Event) => {
      const detail = (event as CustomEvent<{ videoId?: string }>).detail;
      if (!detail?.videoId || detail.videoId === videoId) {
        setEntry(getSavedPlaybackPosition(videoId));
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (!event.key || event.key === PLAYBACK_STORAGE_KEY) {
        setEntry(getSavedPlaybackPosition(videoId));
      }
    };

    window.addEventListener(PLAYBACK_UPDATED_EVENT, handleCustomUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, handleCustomUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, [videoId]);

  return entry;
}

/**
 * Reactive hook returning all saved playback positions keyed by videoId.
 */
export function useAllPlaybackPositions(): Record<string, PlaybackPositionEntry> {
  const [positions, setPositions] = useState<Record<string, PlaybackPositionEntry>>(() =>
    getAllPlaybackPositions()
  );

  useEffect(() => {
    setPositions(getAllPlaybackPositions());
    if (typeof window === 'undefined') return;

    const refresh = () => setPositions(getAllPlaybackPositions());
    const handleStorage = (event: StorageEvent) => {
      if (!event.key || event.key === PLAYBACK_STORAGE_KEY) {
        refresh();
      }
    };

    window.addEventListener(PLAYBACK_UPDATED_EVENT, refresh);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return positions;
}

/**
 * Tracks and persists the playback position of an HTML5 <video> element per videoId,
 * automatically restoring the saved position when metadata loads so users can resume
 * watching from where they left off.
 */
export function usePlaybackPosition({
  videoId,
  videoRef,
  saveIntervalMs = 1500,
  minSaveSeconds = 0.5,
  completionThreshold = 0.95,
  autoRestore = true,
  onResume,
}: UsePlaybackPositionOptions): UsePlaybackPositionReturn {
  const initialSaved = useMemo(() => getSavedPlaybackPosition(videoId), [videoId]);

  const [savedEntry, setSavedEntry] = useState<PlaybackPositionEntry | null>(initialSaved);
  const [currentTime, setCurrentTime] = useState<number>(
    initialSaved && !initialSaved.completed ? initialSaved.currentTime : 0
  );
  const [duration, setDuration] = useState<number>(initialSaved?.duration ?? 0);
  const [resumedFrom, setResumedFrom] = useState<number | null>(null);
  const [isRestored, setIsRestored] = useState<boolean>(false);

  const latestTimeRef = useRef<number>(
    initialSaved && !initialSaved.completed ? initialSaved.currentTime : 0
  );
  const latestDurationRef = useRef<number>(initialSaved?.duration ?? 0);
  const lastSavedAtRef = useRef<number>(0);
  const restoredVideoIdRef = useRef<string | null>(null);
  const hasActiveSessionRef = useRef<boolean>(false);
  const onResumeRef = useRef(onResume);
  onResumeRef.current = onResume;

  const persistNow = useCallback(
    (targetVideoId: string | undefined, time: number, totalDuration: number, force: boolean) => {
      if (!targetVideoId) return;
      const now = Date.now();
      if (!force && now - lastSavedAtRef.current < saveIntervalMs) {
        return;
      }
      lastSavedAtRef.current = now;
      const saved = savePlaybackPositionRecord(targetVideoId, time, totalDuration, {
        minSaveSeconds,
        completionThreshold,
      });
      if (saved && targetVideoId === videoId) {
        setSavedEntry(saved);
      } else if (!saved && targetVideoId === videoId && time < minSaveSeconds) {
        setSavedEntry(getSavedPlaybackPosition(targetVideoId));
      }
    },
    [saveIntervalMs, minSaveSeconds, completionThreshold, videoId]
  );

  const savePosition = useCallback(
    (time?: number, totalDuration?: number, force: boolean = true) => {
      if (!videoId) return;
      const el = videoRef?.current;
      const nextTime = typeof time === 'number' ? time : el?.currentTime ?? latestTimeRef.current;
      const nextDur =
        typeof totalDuration === 'number'
          ? totalDuration
          : el?.duration && Number.isFinite(el.duration)
            ? el.duration
            : latestDurationRef.current;

      latestTimeRef.current = nextTime;
      if (typeof time === 'number' && Number.isFinite(time)) {
        setCurrentTime(Math.max(0, time));
      }
      if (Number.isFinite(nextDur) && nextDur > 0) {
        latestDurationRef.current = nextDur;
      }
      hasActiveSessionRef.current = true;
      persistNow(videoId, nextTime, nextDur, force);
    },
    [videoId, videoRef, persistNow]
  );

  const restorePosition = useCallback(
    (overrideEl?: HTMLVideoElement | null): number => {
      if (!videoId) return 0;
      const el = overrideEl ?? videoRef?.current;
      const entry = getSavedPlaybackPosition(videoId);
      setSavedEntry(entry);

      const elDuration = el?.duration && Number.isFinite(el.duration) ? el.duration : 0;
      const effectiveDuration = elDuration > 0 ? elDuration : entry?.duration ?? 0;
      if (effectiveDuration > 0) {
        latestDurationRef.current = effectiveDuration;
        setDuration(effectiveDuration);
      }

      if (!entry || entry.completed || entry.currentTime <= 0) {
        restoredVideoIdRef.current = videoId;
        setResumedFrom(null);
        setIsRestored(true);
        return 0;
      }

      const maxSafeSeek = effectiveDuration > 0
        ? Math.max(0, effectiveDuration - Math.min(0.8, effectiveDuration * 0.05))
        : entry.currentTime;
      const targetTime = Math.min(entry.currentTime, maxSafeSeek);

      if (targetTime <= 0) {
        restoredVideoIdRef.current = videoId;
        setResumedFrom(null);
        setIsRestored(true);
        return 0;
      }

      if (el && Number.isFinite(targetTime)) {
        try {
          el.currentTime = targetTime;
        } catch {
          // ignore if media element is not seekable yet
        }
      }

      latestTimeRef.current = targetTime;
      setCurrentTime(targetTime);
      setResumedFrom(targetTime);
      setIsRestored(true);
      restoredVideoIdRef.current = videoId;
      hasActiveSessionRef.current = true;
      onResumeRef.current?.(targetTime, entry);
      return targetTime;
    },
    [videoId, videoRef]
  );

  const restartFromBeginning = useCallback(() => {
    const el = videoRef?.current;
    if (el) {
      try {
        el.currentTime = 0;
      } catch {
        // ignore
      }
    }
    latestTimeRef.current = 0;
    setCurrentTime(0);
    setResumedFrom(null);
    lastSavedAtRef.current = 0;
    if (videoId) {
      clearPlaybackPosition(videoId);
      setSavedEntry(null);
    }
  }, [videoId, videoRef]);

  const clearPosition = useCallback(() => {
    if (!videoId) return;
    clearPlaybackPosition(videoId);
    setSavedEntry(null);
    setResumedFrom(null);
  }, [videoId]);

  const markCompleted = useCallback(() => {
    if (!videoId) return;
    const totalDuration =
      videoRef?.current?.duration && Number.isFinite(videoRef.current.duration)
        ? videoRef.current.duration
        : latestDurationRef.current;
    const saved = savePlaybackPositionRecord(videoId, totalDuration || 1, totalDuration || 1, {
      minSaveSeconds: 0,
      completionThreshold: 0.9,
    });
    if (saved) {
      setSavedEntry(saved);
    }
    latestTimeRef.current = 0;
    setResumedFrom(null);
  }, [videoId, videoRef]);

  const processLoadedMetadata = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!el || !videoId) return;
      const totalDur = Number.isFinite(el.duration) ? el.duration : 0;
      if (totalDur > 0) {
        latestDurationRef.current = totalDur;
        setDuration(totalDur);
      }
      if (autoRestore && restoredVideoIdRef.current !== videoId) {
        restorePosition(el);
      }
    },
    [videoId, autoRestore, restorePosition]
  );

  const processTimeUpdate = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!el || !videoId) return;
      // Avoid overwriting saved resume point before restorePosition runs
      if (autoRestore && restoredVideoIdRef.current !== videoId && el.readyState >= 1) {
        restorePosition(el);
        return;
      }
      const nextTime = Number.isFinite(el.currentTime) ? el.currentTime : 0;
      const nextDur = Number.isFinite(el.duration) ? el.duration : latestDurationRef.current;
      latestTimeRef.current = nextTime;
      if (nextDur > 0) {
        latestDurationRef.current = nextDur;
        setDuration(nextDur);
      }
      setCurrentTime(nextTime);
      hasActiveSessionRef.current = true;
      persistNow(videoId, nextTime, nextDur, false);
    },
    [videoId, autoRestore, restorePosition, persistNow]
  );

  const processPauseOrSeek = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!el || !videoId) return;
      const nextTime = Number.isFinite(el.currentTime) ? el.currentTime : 0;
      const nextDur = Number.isFinite(el.duration) ? el.duration : latestDurationRef.current;
      latestTimeRef.current = nextTime;
      if (nextDur > 0) {
        latestDurationRef.current = nextDur;
        setDuration(nextDur);
      }
      setCurrentTime(nextTime);
      hasActiveSessionRef.current = true;
      persistNow(videoId, nextTime, nextDur, true);
    },
    [videoId, persistNow]
  );

  const processEnded = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!videoId) return;
      const nextDur =
        el && Number.isFinite(el.duration) && el.duration > 0
          ? el.duration
          : latestDurationRef.current;
      latestTimeRef.current = 0;
      setCurrentTime(nextDur);
      setResumedFrom(null);
      hasActiveSessionRef.current = false;
      const saved = savePlaybackPositionRecord(videoId, nextDur || 1, nextDur || 1, {
        minSaveSeconds: 0,
        completionThreshold,
      });
      if (saved) setSavedEntry(saved);
    },
    [videoId, completionThreshold]
  );

  // Sync state when videoId changes and flush previous video position on switch/unmount
  useEffect(() => {
    const entry = getSavedPlaybackPosition(videoId);
    setSavedEntry(entry);
    const resumeTime = entry && !entry.completed ? entry.currentTime : 0;
    setCurrentTime(resumeTime);
    setDuration(entry?.duration ?? 0);
    setResumedFrom(null);
    setIsRestored(false);

    latestTimeRef.current = resumeTime;
    latestDurationRef.current = entry?.duration ?? 0;
    lastSavedAtRef.current = 0;
    restoredVideoIdRef.current = null;
    hasActiveSessionRef.current = false;

    const activeVideoId = videoId;
    const el = videoRef?.current ?? null;

    const handleLoadedMetadata = () => processLoadedMetadata(el);
    const handleTimeUpdate = () => processTimeUpdate(el);
    const handlePause = () => processPauseOrSeek(el);
    const handleSeeked = () => processPauseOrSeek(el);
    const handleEnded = () => processEnded(el);

    if (el) {
      el.addEventListener('loadedmetadata', handleLoadedMetadata);
      el.addEventListener('timeupdate', handleTimeUpdate);
      el.addEventListener('pause', handlePause);
      el.addEventListener('seeked', handleSeeked);
      el.addEventListener('ended', handleEnded);

      // Handle cached media whose metadata loaded synchronously before listener attachment
      if (el.readyState >= 1) {
        processLoadedMetadata(el);
      }
    }

    const flushPageExit = () => {
      if (!activeVideoId || !hasActiveSessionRef.current) return;
      const currentEl = videoRef?.current;
      const t = currentEl && Number.isFinite(currentEl.currentTime)
        ? currentEl.currentTime
        : latestTimeRef.current;
      const d = currentEl && Number.isFinite(currentEl.duration) && currentEl.duration > 0
        ? currentEl.duration
        : latestDurationRef.current;
      savePlaybackPositionRecord(activeVideoId, t, d, {
        minSaveSeconds,
        completionThreshold,
      });
    };

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        flushPageExit();
      }
    };

    window.addEventListener('beforeunload', flushPageExit);
    window.addEventListener('pagehide', flushPageExit);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (el) {
        el.removeEventListener('loadedmetadata', handleLoadedMetadata);
        el.removeEventListener('timeupdate', handleTimeUpdate);
        el.removeEventListener('pause', handlePause);
        el.removeEventListener('seeked', handleSeeked);
        el.removeEventListener('ended', handleEnded);
      }
      window.removeEventListener('beforeunload', flushPageExit);
      window.removeEventListener('pagehide', flushPageExit);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (activeVideoId && hasActiveSessionRef.current) {
        savePlaybackPositionRecord(
          activeVideoId,
          latestTimeRef.current,
          latestDurationRef.current,
          { minSaveSeconds, completionThreshold }
        );
      }
    };
  }, [
    videoId,
    videoRef,
    minSaveSeconds,
    completionThreshold,
    processLoadedMetadata,
    processTimeUpdate,
    processPauseOrSeek,
    processEnded,
  ]);

  const videoHandlers = useMemo(
    () => ({
      onLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (!videoRef) processLoadedMetadata(e.currentTarget);
      },
      onTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (!videoRef) processTimeUpdate(e.currentTarget);
      },
      onPause: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (!videoRef) processPauseOrSeek(e.currentTarget);
      },
      onSeeked: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (!videoRef) processPauseOrSeek(e.currentTarget);
      },
      onEnded: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (!videoRef) processEnded(e.currentTarget);
      },
    }),
    [videoRef, processLoadedMetadata, processTimeUpdate, processPauseOrSeek, processEnded]
  );

  const savedPosition = savedEntry && !savedEntry.completed ? savedEntry.currentTime : 0;
  const progress = duration > 0
    ? Math.min(1, Math.max(0, currentTime / duration))
    : savedEntry?.progress ?? 0;

  return {
    savedEntry,
    savedPosition,
    currentTime,
    duration,
    progress,
    resumedFrom,
    isRestored,
    savePosition,
    restorePosition,
    restartFromBeginning,
    clearPosition,
    markCompleted,
    videoHandlers,
  };
}
