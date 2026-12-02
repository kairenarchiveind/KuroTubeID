import { useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

// Centralized KuroTube animation timing & easing tokens (transform + opacity only, 60fps target)
export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;
export const EASE_EXIT = [0.4, 0, 1, 1] as const;

export const DURATION_BOTTOM_NAV = 0.18;
export const DURATION_PAGE = 0.22;
export const DURATION_TAB = 0.19;
export const DURATION_MODAL = 0.2;
export const DURATION_SHEET = 0.23;
export const DURATION_DRAWER = 0.24;
export const DURATION_POPOVER = 0.16;
export const DURATION_REDUCED = 0.1;

export const TAP_SCALE = 0.97;
export const STAGGER_LIMIT = 9;
export const STAGGER_STEP = 0.032;

// Stage 13 Advanced Motion Tokens
export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

export const SPRING_SHEET = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 34,
  mass: 0.9,
};

export const SPRING_FLIP = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 30,
  mass: 0.9,
};

export const SPRING_GESTURE = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
  mass: 0.88,
};

export const GESTURE_THRESHOLDS = {
  sheetDismissOffsetY: 76,
  sheetDismissVelocityY: 460,
  playerMinimizeOffsetY: 92,
  playerMinimizeVelocityY: 500,
  pullRefreshTriggerPx: 65,
  pullRefreshMaxPx: 92,
  shortsSwipeMinPx: 48,
  shortsSwipeVelocityY: 420,
} as const;

export interface FlipGeometryRect {
  videoId: string;
  source: 'card' | 'miniplayer';
  left: number;
  top: number;
  width: number;
  height: number;
  capturedAt: number;
}

let pendingFlipRect: FlipGeometryRect | null = null;
const FLIP_EXPIRY_MS = 2200;

export const captureFlipRect = (
  videoId: string,
  el: HTMLElement | null,
  source: 'card' | 'miniplayer' = 'card'
): void => {
  if (!videoId || !el || typeof el.getBoundingClientRect !== 'function') return;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return;
  pendingFlipRect = {
    videoId,
    source,
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    capturedAt: Date.now(),
  };
};

export const consumeFlipRect = (videoId: string): FlipGeometryRect | null => {
  if (!pendingFlipRect || pendingFlipRect.videoId !== videoId) return null;
  const age = Date.now() - pendingFlipRect.capturedAt;
  const rect = pendingFlipRect;
  pendingFlipRect = null;
  if (age > FLIP_EXPIRY_MS) return null;
  return rect;
};

export const BOTTOM_NAV_PATHS = ['/', '/shorts', '/subscriptions', '/profile'] as const;

export const getRouteDepth = (pathname: string): number => {
  if (pathname === '/') return 0;
  if (pathname === '/shorts' || pathname === '/subscriptions' || pathname === '/profile') return 1;
  if (pathname.startsWith('/watch/') || pathname.startsWith('/series/') || pathname.startsWith('/messages/')) return 3;
  return 2;
};

export const getRouteDirection = (fromPath: string, toPath: string, isPopNavigation: boolean): number => {
  if (isPopNavigation) return -1;
  const fromIdx = BOTTOM_NAV_PATHS.indexOf(fromPath as (typeof BOTTOM_NAV_PATHS)[number]);
  const toIdx = BOTTOM_NAV_PATHS.indexOf(toPath as (typeof BOTTOM_NAV_PATHS)[number]);
  if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
    return toIdx > fromIdx ? 1 : -1;
  }
  const fromDepth = getRouteDepth(fromPath);
  const toDepth = getRouteDepth(toPath);
  if (fromDepth !== toDepth) return toDepth > fromDepth ? 1 : -1;
  return 1;
};

export const isBottomNavPath = (pathname: string): boolean =>
  BOTTOM_NAV_PATHS.includes(pathname as (typeof BOTTOM_NAV_PATHS)[number]);

export const useAppReducedMotion = (): boolean => {
  const storeReduced = useAppStore((s) => s.reducedMotion);
  const osReduced = useReducedMotion();
  return Boolean(storeReduced || osReduced);
};

// Ephemeral GPU layer hint: applied only during active transition, then cleared immediately
export const applyEphemeralCompositorHint = (el: HTMLElement | null): void => {
  if (!el) return;
  el.style.willChange = 'transform, opacity';
};

export const clearEphemeralCompositorHint = (el: HTMLElement | null): void => {
  if (!el) return;
  el.style.willChange = '';
};

/**
 * Tracks whether a feed/list has already completed its initial mount render
 * so scroll updates, filter changes, or pagination appends never replay list stagger.
 */
export const useInitialListStaggerAllowed = (hasItems: boolean): boolean => {
  const consumedRef = useRef(false);
  const allowThisRender = hasItems && !consumedRef.current;

  useEffect(() => {
    if (hasItems && !consumedRef.current) {
      consumedRef.current = true;
    }
  }, [hasItems]);

  return allowThisRender;
};

export const getBottomNavTransition = (reduced: boolean) => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_BOTTOM_NAV,
      ease: EASE_ENTER,
    },
  },
  exit: {
    opacity: 0,
    y: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : 0.14,
      ease: EASE_EXIT,
    },
  },
});

export const getPageVariants = (reduced: boolean) => ({
  initial: (dir: number) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: dir >= 0 ? 16 : -16 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_PAGE,
      ease: EASE_ENTER,
    },
  },
  exit: (dir: number) =>
    reduced
      ? {
          opacity: 0,
          transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
        }
      : {
          opacity: 0,
          x: dir >= 0 ? -12 : 12,
          transition: { duration: 0.16, ease: EASE_EXIT },
        },
});

export const getTabVariants = (reduced: boolean) => ({
  initial: (dir: number) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: dir >= 0 ? 14 : -14 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_TAB,
      ease: EASE_ENTER,
    },
  },
  exit: (dir: number) =>
    reduced
      ? {
          opacity: 0,
          transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
        }
      : {
          opacity: 0,
          x: dir >= 0 ? -12 : 12,
          transition: { duration: 0.14, ease: EASE_EXIT },
        },
});

export const getBackdropTransition = (reduced: boolean) => ({
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_MODAL,
      ease: EASE_ENTER,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : 0.16,
      ease: EASE_EXIT,
    },
  },
});

export const getModalDialogTransition = (reduced: boolean) => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_MODAL,
      ease: EASE_ENTER,
    },
  },
  exit: reduced
    ? {
        opacity: 0,
        transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
      }
    : {
        opacity: 0,
        scale: 0.96,
        transition: { duration: 0.16, ease: EASE_EXIT },
      },
});

export const getBottomSheetTransition = (reduced: boolean) => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, y: 28 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_SHEET,
      ease: EASE_ENTER,
    },
  },
  exit: reduced
    ? {
        opacity: 0,
        transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
      }
    : {
        opacity: 0,
        y: 24,
        transition: { duration: 0.18, ease: EASE_EXIT },
      },
});

export const getDrawerTransition = (
  position: 'left' | 'right',
  reduced: boolean
) => ({
  initial: reduced ? { opacity: 0 } : { x: position === 'left' ? '-100%' : '100%' },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_DRAWER,
      ease: EASE_ENTER,
    },
  },
  exit: reduced
    ? {
        opacity: 0,
        transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
      }
    : {
        x: position === 'left' ? '-100%' : '100%',
        transition: { duration: 0.19, ease: EASE_EXIT },
      },
});

export const getPopoverTransition = (reduced: boolean, yOffset = -4) => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: yOffset },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_POPOVER,
      ease: EASE_ENTER,
    },
  },
  exit: reduced
    ? {
        opacity: 0,
        transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
      }
    : {
        opacity: 0,
        scale: 0.96,
        y: yOffset,
        transition: { duration: 0.13, ease: EASE_EXIT },
      },
});

export const getFadeTransition = (reduced: boolean, enterDuration = 0.18, exitDuration = 0.14) => ({
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: reduced ? DURATION_REDUCED : enterDuration,
      ease: EASE_ENTER,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: reduced ? DURATION_REDUCED : exitDuration,
      ease: EASE_EXIT,
    },
  },
});

export const getFullscreenOverlayTransition = (reduced: boolean) => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: reduced ? DURATION_REDUCED : DURATION_MODAL,
      ease: EASE_ENTER,
    },
  },
  exit: reduced
    ? {
        opacity: 0,
        transition: { duration: DURATION_REDUCED, ease: EASE_EXIT },
      }
    : {
        opacity: 0,
        scale: 0.985,
        transition: { duration: 0.16, ease: EASE_EXIT },
      },
});

