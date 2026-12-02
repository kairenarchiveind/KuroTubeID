import { useState, useEffect } from 'react';
import { storageService } from '../services';
import { getCachedMediaUrl, isStorageRef } from '../services/local/LocalStorageService';
import { getCachedUserSettings } from '../services/settingsService';

const LOCAL_HTTP_HOST_RE =
  /^http:\/\/(localhost|127\.0\.0\.1|10\.0\.2\.2|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(?::\d+)?(?:\/|$)/i;

export function applyHttpsPlaybackPolicy(url: string): string {
  if (!url || !url.startsWith('http://')) return url;
  if (LOCAL_HTTP_HOST_RE.test(url)) return url;
  try {
    if (getCachedUserSettings().playback.httpsPlaybackEnabled) {
      return `https://${url.slice('http://'.length)}`;
    }
  } catch {}
  return url;
}

/**
 * Returns a browser-loadable URL (never an unresolved `idb://` or `storage://` ref).
 */
export function safeMediaUrl(resolved: string, raw?: string | null): string | undefined {
  if (resolved) return applyHttpsPlaybackPolicy(resolved);
  if (raw && !isStorageRef(raw)) return applyHttpsPlaybackPolicy(raw);
  return undefined;
}

/**
 * Resolves `idb://...` / `storage://...` references backed by LocalStorageService
 * into cached `blob:` URLs, while passing through regular URLs (`http`, `data:`, `./`) as-is
 * (respecting `playback.httpsPlaybackEnabled` for remote http links).
 */
export function useMediaUrl(src?: string | null): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src) return '';
    const cached = getCachedMediaUrl(src);
    if (cached) return cached;
    return !isStorageRef(src) ? applyHttpsPlaybackPolicy(src) : '';
  });

  useEffect(() => {
    let active = true;
    if (!src) {
      setResolved((prev) => (prev === '' ? prev : ''));
      return;
    }

    if (!isStorageRef(src)) {
      const normalized = applyHttpsPlaybackPolicy(src);
      setResolved((prev) => (prev === normalized ? prev : normalized));
      return;
    }

    const syncCached = getCachedMediaUrl(src);
    if (syncCached) {
      setResolved((prev) => (prev === syncCached ? prev : syncCached));
      return;
    }

    storageService.resolveDownloadUrl(src).then((url) => {
      if (active) {
        setResolved((prev) => (prev === url ? prev : url));
      }
    });

    return () => {
      active = false;
    };
  }, [src]);

  return resolved;
}
