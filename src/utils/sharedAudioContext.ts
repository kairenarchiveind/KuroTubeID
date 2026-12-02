import { logger } from './logger';

type AudioContextCtor = typeof AudioContext;

let sharedCtx: AudioContext | null = null;
let sharedCtor: AudioContextCtor | null = null;
const activeOwners = new Set<string>();
let visibilityHookAttached = false;

function resolveAudioContextCtor(): AudioContextCtor | null {
  if (typeof globalThis === 'undefined') return null;
  const g = globalThis as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return g.AudioContext || g.webkitAudioContext || null;
}

function attachVisibilityAutoSuspend(): void {
  if (visibilityHookAttached || typeof document === 'undefined') return;
  visibilityHookAttached = true;
  document.addEventListener('visibilitychange', () => {
    if (!sharedCtx || sharedCtx.state === 'closed') return;
    if (document.visibilityState === 'hidden' && activeOwners.size === 0) {
      if (typeof sharedCtx.suspend === 'function' && sharedCtx.state === 'running') {
        void sharedCtx.suspend().catch(() => {});
      }
    }
  });
}

function getOrCreateSharedContext(options?: AudioContextOptions): AudioContext | null {
  const Ctor = resolveAudioContextCtor();
  if (!Ctor) return null;

  // Recreate if constructor changed (e.g., unit test mocks swapped global AudioContext)
  if (sharedCtx && (sharedCtx.state === 'closed' || (sharedCtor && sharedCtor !== Ctor))) {
    sharedCtx = null;
    sharedCtor = null;
    activeOwners.clear();
  }

  if (!sharedCtx) {
    try {
      sharedCtx = options ? new Ctor(options) : new Ctor({ latencyHint: 'interactive' });
    } catch {
      try {
        sharedCtx = new Ctor();
      } catch (err) {
        logger.warn('sharedAudioContext', 'Unable to create AudioContext', { err });
        return null;
      }
    }
    sharedCtor = Ctor;
    attachVisibilityAutoSuspend();
  }

  return sharedCtx;
}

/**
 * Acquires the singleton shared AudioContext on behalf of a named consumer.
 * Prevents hitting Android WebView / Chromium hardware AudioContext limits (~6).
 */
export function acquireSharedAudioContext(
  ownerId: string,
  options?: AudioContextOptions
): AudioContext | null {
  const ctx = getOrCreateSharedContext(options);
  if (!ctx) return null;
  activeOwners.add(ownerId);
  if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

/**
 * Fire-and-forget getter for transient UI/mascot synthesized sounds without registering a long-lived owner.
 */
export function getSharedAudioContext(): AudioContext | null {
  const ctx = getOrCreateSharedContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

/**
 * Releases a consumer's claim on the shared AudioContext without closing it for other consumers.
 */
export function releaseSharedAudioContext(
  ownerId: string,
  opts?: { disposeOnLastRelease?: boolean }
): void {
  activeOwners.delete(ownerId);
  if (activeOwners.size === 0 && sharedCtx && sharedCtx.state !== 'closed') {
    if (opts?.disposeOnLastRelease) {
      disposeSharedAudioContext();
    } else if (typeof sharedCtx.suspend === 'function' && sharedCtx.state === 'running') {
      void sharedCtx.suspend().catch(() => {});
    }
  }
}

export function disposeSharedAudioContext(): void {
  activeOwners.clear();
  if (sharedCtx) {
    try {
      if (sharedCtx.state !== 'closed' && typeof sharedCtx.close === 'function') {
        void sharedCtx.close().catch(() => {});
      }
    } catch {
      // Ignore close failure in mocked/restricted WebViews
    }
    sharedCtx = null;
    sharedCtor = null;
  }
}

export function getActiveAudioContextCount(): number {
  return sharedCtx && sharedCtx.state !== 'closed' ? 1 : 0;
}

export function getActiveAudioConsumerCount(): number {
  return activeOwners.size;
}

export function getSharedAudioContextOwnerIds(): string[] {
  return Array.from(activeOwners);
}
