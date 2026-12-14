import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import {
  OpeningVideoSpec,
  detectOrientationLandscape,
  measureDeviceScreen,
  selectOpeningVideo,
} from '../../utils/openingVideoSelector';
import {
  applyOpeningBgToLayers,
  computeVideoFitMode,
  detectOpeningBgFromVideo,
  getCachedOpeningBg,
} from '../../utils/openingBgDetector';
import { DEVICE_VOLUME_CHANGE_EVENT } from '../../config/sfxConfig';
import { logger } from '../../utils/logger';
import { releaseMediaElement } from '../../utils/videoCleanup';

const TARGET_PRE_LOGO_MS = 120;
const MIN_MOUNT_WAIT_MS = 0;
const DETECTION_TIMEOUT_MS = 500;
const WAITING_KICKSTART_MS = 450;
const WAITING_LOAD_SAFETY_MS = 1500;
const PLAY_PROMISE_TIMEOUT_MS = 400;
const PLAYING_STALL_RETRY_MS = 1000;
const PLAYING_STALL_GIVEUP_MS = 2000;
const MAX_PLAYING_DURATION_MS = 6500;
const POST_END_HOLD_MS = 120;
const GLOBAL_SPLASH_SOFT_CAP_MS = 8500;
const GLOBAL_SPLASH_HARD_CAP_MS = 10000;
const CROSSFADE_DURATION_MS = 320;
const REDUCED_CROSSFADE_DURATION_MS = 160;
const ERROR_FADE_DURATION_MS = 220;

export const IntroSplash: React.FC = React.memo(() => {
  const introPhase = useAppStore((s) => s.introPhase);
  const introReplayCount = useAppStore((s) => s.introReplayCount);
  const openingBg = useAppStore((s) => s.openingBg);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const setIntroPhase = useAppStore((s) => s.setIntroPhase);
  const setOpeningBg = useAppStore((s) => s.setOpeningBg);

  const initialSelectionRef = useRef(selectOpeningVideo());
  const [candidates, setCandidates] = useState<OpeningVideoSpec[]>(() => [
    initialSelectionRef.current.primary,
    ...initialSelectionRef.current.fallbacks,
  ]);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('contain');
  const [fadeDurationMs, setFadeDurationMs] = useState(CROSSFADE_DURATION_MS);
  const [fadeStarted, setFadeStarted] = useState(false);

  const activeSpec = candidates[candidateIndex] || initialSelectionRef.current.primary;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    const prev = videoRef.current;
    if (prev && prev !== el) {
      releaseMediaElement(prev);
    }
    videoRef.current = el;
  }, []);
  const mountedRef = useRef(true);
  const phaseRef = useRef(introPhase);
  const detectionRanRef = useRef(false);
  const uniformRef = useRef(true);
  const playbackStartedRef = useRef(false);
  const lastHandledReplayRef = useRef(0);
  const lastPreStartLandscapeRef = useRef(initialSelectionRef.current.metrics.isLandscape);
  const playAttemptTokenRef = useRef(0);
  const playHangTimerRef = useRef<number | null>(null);
  const touchUnmuteCleanupRef = useRef<(() => void) | null>(null);
  const mountTimestampRef = useRef(
    typeof performance !== 'undefined' ? performance.now() : Date.now()
  );
  const canPlayReadyRef = useRef(false);
  const errorFadeStartedRef = useRef(false);
  const lastProgressTimeRef = useRef(0);
  const lastAdvanceTsRef = useRef(Date.now());

  phaseRef.current = introPhase;

  const clearPlaybackAuxRefs = () => {
    if (playHangTimerRef.current !== null) {
      window.clearTimeout(playHangTimerRef.current);
      playHangTimerRef.current = null;
    }
    if (touchUnmuteCleanupRef.current) {
      touchUnmuteCleanupRef.current();
      touchUnmuteCleanupRef.current = null;
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      playAttemptTokenRef.current += 1;
      clearPlaybackAuxRefs();
      const v = videoRef.current;
      if (v) {
        try {
          v.pause();
          v.removeAttribute('src');
          v.load();
        } catch {}
      }
    };
  }, []);

  useEffect(() => {
    if (introPhase !== 'done' && introPhase !== 'fading') return;
    playAttemptTokenRef.current += 1;
    clearPlaybackAuxRefs();
    if (introPhase !== 'done') return;
    const v = videoRef.current;
    if (v) {
      try {
        v.pause();
        v.removeAttribute('src');
        v.load();
      } catch {}
    }
  }, [introPhase]);

  // Global hard safety cap across ALL splash phases so opening NEVER permanently freezes on any device
  useEffect(() => {
    if (introPhase === 'done') return;
    const softCapTimer = window.setTimeout(() => {
      if (!mountedRef.current || phaseRef.current === 'done') return;
      if (
        phaseRef.current === 'waiting' ||
        phaseRef.current === 'playing' ||
        phaseRef.current === 'holding'
      ) {
        errorFadeStartedRef.current = true;
        setFadeDurationMs(ERROR_FADE_DURATION_MS);
        setIntroPhase('fading');
      }
    }, GLOBAL_SPLASH_SOFT_CAP_MS);

    const hardCapTimer = window.setTimeout(() => {
      if (!mountedRef.current || phaseRef.current === 'done') return;
      try {
        window.AndroidSplash?.abandonIntroAudioFocus?.();
        window.AndroidSplash?.setFullScreen?.(false);
        window.AndroidSplash?.onIntroDone?.();
      } catch {}
      setIntroPhase('done');
    }, GLOBAL_SPLASH_HARD_CAP_MS);

    return () => {
      window.clearTimeout(softCapTimer);
      window.clearTimeout(hardCapTimer);
    };
  }, [introPhase === 'done', introReplayCount, setIntroPhase]);

  // No extra emblem overlay or skip button on the opening splash screen

  // Apply cached/default OPENING_BG immediately on mount before detection completes
  useEffect(() => {
    if (introPhase === 'done') return;
    const cachedBg = getCachedOpeningBg(activeSpec.fileName);
    setOpeningBg(cachedBg);
    applyOpeningBgToLayers(cachedBg, activeSpec.fileName, containerRef.current, videoRef.current);

    const sel = initialSelectionRef.current;
    console.info(
      `[KuroOpeningVideo] family=${sel.family} screen=${sel.metrics.W}x${sel.metrics.H} aspect=${sel.metrics.aspect.toFixed(3)} dpr=${sel.metrics.dpr} S=${sel.metrics.S} orientation=${sel.metrics.isLandscape ? 'landscape' : 'portrait'} selected=${sel.primary.fileName}`
    );
  }, []);

  // Keep Android system bars matching orientation before & during opening
  useEffect(() => {
    if (introPhase === 'done') return;
    const updateFullscreen = () => {
      try {
        window.AndroidSplash?.setFullScreen?.(detectOrientationLandscape());
      } catch {}
    };
    updateFullscreen();
    window.addEventListener('resize', updateFullscreen, { passive: true });
    window.addEventListener('orientationchange', updateFullscreen);
    return () => {
      window.removeEventListener('resize', updateFullscreen);
      window.removeEventListener('orientationchange', updateFullscreen);
    };
  }, [introPhase]);

  // Allow re-selecting video ONLY on actual portrait<->landscape orientation flip before playback starts
  useEffect(() => {
    if (introPhase !== 'waiting') return;
    const handlePreStartOrientation = () => {
      if (playbackStartedRef.current || phaseRef.current !== 'waiting') return;
      const metrics = measureDeviceScreen();
      if (metrics.isLandscape === lastPreStartLandscapeRef.current) return;
      lastPreStartLandscapeRef.current = metrics.isLandscape;
      const nextSelection = selectOpeningVideo(metrics);
      if (nextSelection.primary.src !== activeSpec.src) {
        canPlayReadyRef.current = false;
        setCandidates([nextSelection.primary, ...nextSelection.fallbacks]);
        setCandidateIndex(0);
      }
    };
    window.addEventListener('orientationchange', handlePreStartOrientation);
    window.addEventListener('resize', handlePreStartOrientation, { passive: true });
    return () => {
      window.removeEventListener('orientationchange', handlePreStartOrientation);
      window.removeEventListener('resize', handlePreStartOrientation);
    };
  }, [introPhase, activeSpec.src]);

  // Recompute contain/cover on resize without ever restarting playback
  useEffect(() => {
    const recomputeFit = () => {
      const video = videoRef.current;
      const container = containerRef.current;
      if (!video || !container) return;
      const nextFit = computeVideoFitMode(
        video.videoWidth || activeSpec.width,
        video.videoHeight || activeSpec.height,
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight,
        uniformRef.current
      );
      setFitMode(nextFit);
    };
    recomputeFit();
    window.addEventListener('resize', recomputeFit, { passive: true });
    window.addEventListener('orientationchange', recomputeFit);
    return () => {
      window.removeEventListener('resize', recomputeFit);
      window.removeEventListener('orientationchange', recomputeFit);
    };
  }, [activeSpec.width, activeSpec.height]);

  // Sync hardware volume changes while opening plays without clobbering SoundManager's window hook
  useEffect(() => {
    if (introPhase === 'done' || typeof window === 'undefined') return;
    const onVolumeUpdate = () => {
      if (videoRef.current && !videoRef.current.muted) {
        videoRef.current.volume = 1.0;
      }
    };
    window.addEventListener(DEVICE_VOLUME_CHANGE_EVENT, onVolumeUpdate);
    return () => {
      window.removeEventListener(DEVICE_VOLUME_CHANGE_EVENT, onVolumeUpdate);
    };
  }, [introPhase]);

  // Waiting -> Playing transition: keep total pre-logo background pause around ~1.0s (no ~2s cold-boot stall)
  useEffect(() => {
    if (introPhase !== 'waiting') return;
    const video = videoRef.current;
    if (!video) return;

    if (introReplayCount > lastHandledReplayRef.current) {
      lastHandledReplayRef.current = introReplayCount;
      playbackStartedRef.current = false;
      errorFadeStartedRef.current = false;
      canPlayReadyRef.current = video.readyState >= 2;
      mountTimestampRef.current = typeof performance !== 'undefined' ? performance.now() : Date.now();
      clearPlaybackAuxRefs();
      try {
        video.pause();
        video.currentTime = 0;
      } catch {}
    }

    const computeRemainingPreLogoWaitMs = () => {
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const sinceMount = now - mountTimestampRef.current;
      if (introReplayCount > 0) {
        return Math.max(0, TARGET_PRE_LOGO_MS - sinceMount);
      }
      // On cold launch, count from app navigation start (performance.now = 0) so users only wait ~1s total
      const remainingFromColdStart =
        typeof performance !== 'undefined'
          ? TARGET_PRE_LOGO_MS - now
          : TARGET_PRE_LOGO_MS - sinceMount;
      return Math.max(0, MIN_MOUNT_WAIT_MS - sinceMount, remainingFromColdStart);
    };

    let cancelled = false;
    let startTimerId: number | null = null;
    let kickstartTimerId: number | null = null;
    let secondaryKickstartTimerId: number | null = null;
    let safetyErrorTimerId: number | null = null;

    if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      try {
        video.load();
      } catch {}
    }

    const triggerErrorFade = () => {
      if (!mountedRef.current || errorFadeStartedRef.current || phaseRef.current === 'done' || phaseRef.current === 'fading') {
        return;
      }
      errorFadeStartedRef.current = true;
      setFadeDurationMs(ERROR_FADE_DURATION_MS);
      setIntroPhase('fading');
    };

    const advanceFallbackOrFail = () => {
      if (cancelled || playbackStartedRef.current) return;
      if (candidateIndex + 1 < candidates.length) {
        canPlayReadyRef.current = false;
        setCandidateIndex((prev) => prev + 1);
      } else {
        triggerErrorFade();
      }
    };

    const attachTouchUnmute = () => {
      if (touchUnmuteCleanupRef.current) return;
      const unmuteOnGesture = () => {
        if (!videoRef.current) return;
        videoRef.current.muted = false;
        videoRef.current.volume = 1.0;
      };
      window.addEventListener('pointerdown', unmuteOnGesture, { once: true, capture: true });
      window.addEventListener('touchstart', unmuteOnGesture, { once: true, capture: true });
      window.addEventListener('keydown', unmuteOnGesture, { once: true, capture: true });
      touchUnmuteCleanupRef.current = () => {
        window.removeEventListener('pointerdown', unmuteOnGesture, { capture: true });
        window.removeEventListener('touchstart', unmuteOnGesture, { capture: true });
        window.removeEventListener('keydown', unmuteOnGesture, { capture: true });
      };
    };

    const startMutedFallback = (attemptToken: number) => {
      if (
        !mountedRef.current ||
        !videoRef.current ||
        attemptToken !== playAttemptTokenRef.current ||
        phaseRef.current === 'fading' ||
        phaseRef.current === 'done'
      ) {
        return;
      }
      const v = videoRef.current;
      v.muted = true;
      attachTouchUnmute();
      const p = v.play();
      if (p !== undefined) {
        p.catch(() => {
          if (
            mountedRef.current &&
            attemptToken === playAttemptTokenRef.current &&
            phaseRef.current !== 'fading' &&
            phaseRef.current !== 'done'
          ) {
            triggerErrorFade();
          }
        });
      }
    };

    const beginVideoPlayback = (forceKickstart = false) => {
      if (cancelled || playbackStartedRef.current || phaseRef.current !== 'waiting') return;
      const remainingWaitMs = computeRemainingPreLogoWaitMs();

      if (!forceKickstart && remainingWaitMs > 16) {
        if (startTimerId !== null) window.clearTimeout(startTimerId);
        startTimerId = window.setTimeout(
          () => beginVideoPlayback(false),
          Math.ceil(remainingWaitMs)
        );
        return;
      }

      if (!forceKickstart && !canPlayReadyRef.current && video.readyState < 2) {
        return;
      }

      playbackStartedRef.current = true;
      if (safetyErrorTimerId !== null) {
        window.clearTimeout(safetyErrorTimerId);
        safetyErrorTimerId = null;
      }
      if (kickstartTimerId !== null) {
        window.clearTimeout(kickstartTimerId);
        kickstartTimerId = null;
      }

      lastProgressTimeRef.current = video.currentTime || 0;
      lastAdvanceTsRef.current = Date.now();

      try {
        window.AndroidSplash?.requestIntroAudioFocus?.();
      } catch {}

      try {
        if (video.currentTime > 0.25) {
          video.currentTime = 0;
        }
      } catch {}

      video.muted = false;
      video.defaultMuted = false;
      video.volume = 1.0;

      const recomputedFit = computeVideoFitMode(
        video.videoWidth || activeSpec.width,
        video.videoHeight || activeSpec.height,
        containerRef.current?.clientWidth || window.innerWidth,
        containerRef.current?.clientHeight || window.innerHeight,
        uniformRef.current
      );
      setFitMode(recomputedFit);

      const attemptToken = ++playAttemptTokenRef.current;
      if (playHangTimerRef.current !== null) {
        window.clearTimeout(playHangTimerRef.current);
      }
      let playSettled = false;
      playHangTimerRef.current = window.setTimeout(() => {
        playHangTimerRef.current = null;
        if (
          !playSettled &&
          mountedRef.current &&
          attemptToken === playAttemptTokenRef.current &&
          videoRef.current &&
          phaseRef.current !== 'fading' &&
          phaseRef.current !== 'done'
        ) {
          if (videoRef.current.paused || videoRef.current.currentTime <= 0.02) {
            logger.warn('IntroSplash', 'unmuted play() took too long, retrying muted');
            startMutedFallback(attemptToken);
          }
        }
      }, PLAY_PROMISE_TIMEOUT_MS);

      setIntroPhase('playing');

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            playSettled = true;
            if (playHangTimerRef.current !== null) {
              window.clearTimeout(playHangTimerRef.current);
              playHangTimerRef.current = null;
            }
          })
          .catch((err) => {
            playSettled = true;
            if (playHangTimerRef.current !== null) {
              window.clearTimeout(playHangTimerRef.current);
              playHangTimerRef.current = null;
            }
            if (
              !mountedRef.current ||
              attemptToken !== playAttemptTokenRef.current ||
              !videoRef.current
            ) {
              return;
            }
            logger.warn('IntroSplash', `unmuted play() blocked (${err?.name || 'Error'}), falling back to muted`);
            startMutedFallback(attemptToken);
          });
      } else {
        playSettled = true;
        if (playHangTimerRef.current !== null) {
          window.clearTimeout(playHangTimerRef.current);
          playHangTimerRef.current = null;
        }
      }
    };

    const onReadyToPlay = () => {
      if (cancelled) return;
      canPlayReadyRef.current = true;
      beginVideoPlayback(false);
    };

    const onMetadataReady = () => {
      if (cancelled || playbackStartedRef.current) return;
      const remaining = computeRemainingPreLogoWaitMs();
      if (remaining <= 16) {
        canPlayReadyRef.current = true;
        beginVideoPlayback(true);
      }
    };

    const onMediaError = () => {
      advanceFallbackOrFail();
    };

    if (video.readyState >= 2) {
      canPlayReadyRef.current = true;
    } else {
      video.addEventListener('loadedmetadata', onMetadataReady, { once: true });
      video.addEventListener('loadeddata', onReadyToPlay, { once: true });
      video.addEventListener('canplay', onReadyToPlay, { once: true });
      video.addEventListener('canplaythrough', onReadyToPlay, { once: true });
    }
    video.addEventListener('error', onMediaError, { once: true });

    const initialRemainingWaitMs = computeRemainingPreLogoWaitMs();
    const kickstartDelayMs = Math.max(
      180,
      Math.min(WAITING_KICKSTART_MS, Math.ceil(initialRemainingWaitMs))
    );
    kickstartTimerId = window.setTimeout(() => {
      if (!cancelled && !playbackStartedRef.current && phaseRef.current === 'waiting') {
        if (video.readyState >= 1) {
          canPlayReadyRef.current = true;
          beginVideoPlayback(true);
        } else {
          try {
            video.load();
          } catch {}
        }
      }
    }, kickstartDelayMs);

    secondaryKickstartTimerId = window.setTimeout(() => {
      if (!cancelled && !playbackStartedRef.current && phaseRef.current === 'waiting') {
        if (video.readyState >= 1) {
          canPlayReadyRef.current = true;
          beginVideoPlayback(true);
        }
      }
    }, kickstartDelayMs + 420);

    safetyErrorTimerId = window.setTimeout(() => {
      if (!cancelled && !playbackStartedRef.current && phaseRef.current === 'waiting') {
        advanceFallbackOrFail();
      }
    }, WAITING_LOAD_SAFETY_MS);

    if (!detectionRanRef.current) {
      detectionRanRef.current = true;
      detectOpeningBgFromVideo(video, activeSpec.fileName, DETECTION_TIMEOUT_MS).then((res) => {
        if (!mountedRef.current || phaseRef.current === 'done') return;
        uniformRef.current = res.uniform;
        setOpeningBg(res.openingBg);
        applyOpeningBgToLayers(
          res.openingBg,
          activeSpec.fileName,
          containerRef.current,
          videoRef.current
        );
      });
    }

    const waitTimer = window.setTimeout(
      () => beginVideoPlayback(false),
      Math.max(16, Math.ceil(initialRemainingWaitMs))
    );

    return () => {
      cancelled = true;
      window.clearTimeout(waitTimer);
      if (startTimerId !== null) window.clearTimeout(startTimerId);
      if (kickstartTimerId !== null) window.clearTimeout(kickstartTimerId);
      if (secondaryKickstartTimerId !== null) window.clearTimeout(secondaryKickstartTimerId);
      if (safetyErrorTimerId !== null) window.clearTimeout(safetyErrorTimerId);
      video.removeEventListener('loadedmetadata', onMetadataReady);
      video.removeEventListener('loadeddata', onReadyToPlay);
      video.removeEventListener('canplay', onReadyToPlay);
      video.removeEventListener('canplaythrough', onReadyToPlay);
      video.removeEventListener('error', onMediaError);
    };
  }, [introPhase, introReplayCount, activeSpec.src, activeSpec.fileName, activeSpec.width, activeSpec.height, candidateIndex, candidates.length, setIntroPhase, setOpeningBg]);

  // Active Playing Watchdog: detects MediaCodec stalls, premature pauses, or missed `ended` events
  useEffect(() => {
    if (introPhase !== 'playing') return;
    const video = videoRef.current;
    if (!video) {
      setFadeDurationMs(ERROR_FADE_DURATION_MS);
      setIntroPhase('fading');
      return;
    }

    let cancelled = false;
    let attemptedStallResume = false;
    lastProgressTimeRef.current = video.currentTime || 0;
    lastAdvanceTsRef.current = Date.now();

    const finishToHoldOrFade = (useHold: boolean, durationMs: number) => {
      if (cancelled || !mountedRef.current) return;
      if (phaseRef.current !== 'playing') return;
      setFadeDurationMs(durationMs);
      setIntroPhase(useHold ? 'holding' : 'fading');
    };

    const resumeIfPaused = () => {
      if (cancelled || !videoRef.current || phaseRef.current !== 'playing') return;
      const v = videoRef.current;
      if (v.ended) {
        finishToHoldOrFade(true, reducedMotion ? REDUCED_CROSSFADE_DURATION_MS : CROSSFADE_DURATION_MS);
        return;
      }
      if (v.paused && document.visibilityState !== 'hidden') {
        v.play().catch(() => {
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    };

    const checkInterval = window.setInterval(() => {
      if (cancelled || !mountedRef.current || phaseRef.current !== 'playing') return;
      const v = videoRef.current;
      if (!v) {
        finishToHoldOrFade(false, ERROR_FADE_DURATION_MS);
        return;
      }

      const dur = v.duration;
      const cur = v.currentTime || 0;

      if (v.ended || (Number.isFinite(dur) && dur > 0.25 && cur >= dur - 0.04)) {
        finishToHoldOrFade(true, reducedMotion ? REDUCED_CROSSFADE_DURATION_MS : CROSSFADE_DURATION_MS);
        return;
      }

      if (cur > lastProgressTimeRef.current + 0.01) {
        lastProgressTimeRef.current = cur;
        lastAdvanceTsRef.current = Date.now();
        attemptedStallResume = false;
        return;
      }

      const stalledForMs = Date.now() - lastAdvanceTsRef.current;

      if (v.paused && stalledForMs >= 350 && document.visibilityState !== 'hidden') {
        v.muted = true;
        v.play().catch(() => {});
      }

      if (stalledForMs >= PLAYING_STALL_RETRY_MS && !attemptedStallResume) {
        attemptedStallResume = true;
        v.muted = true;
        v.play().catch(() => {});
      }

      if (stalledForMs >= PLAYING_STALL_GIVEUP_MS) {
        logger.warn('IntroSplash', 'Video stalled during playback, exiting splash cleanly');
        finishToHoldOrFade(false, ERROR_FADE_DURATION_MS);
      }
    }, 200);

    const maxDurationMs =
      Number.isFinite(video.duration) && video.duration > 0.3
        ? Math.min(MAX_PLAYING_DURATION_MS, Math.ceil(video.duration * 1000) + 900)
        : MAX_PLAYING_DURATION_MS;

    const maxPlayTimer = window.setTimeout(() => {
      finishToHoldOrFade(true, reducedMotion ? REDUCED_CROSSFADE_DURATION_MS : CROSSFADE_DURATION_MS);
    }, maxDurationMs);

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        resumeIfPaused();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    return () => {
      cancelled = true;
      window.clearInterval(checkInterval);
      window.clearTimeout(maxPlayTimer);
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
    };
  }, [introPhase, reducedMotion, setIntroPhase]);

  // Holding phase: wait 0.5s after 100% animation completion while Home pre-rasterizes underneath
  useEffect(() => {
    if (introPhase !== 'holding') return;
    const holdTimer = window.setTimeout(() => {
      if (!mountedRef.current || phaseRef.current !== 'holding') return;
      setFadeDurationMs(reducedMotion ? REDUCED_CROSSFADE_DURATION_MS : CROSSFADE_DURATION_MS);
      setIntroPhase('fading');
    }, POST_END_HOLD_MS);

    return () => {
      window.clearTimeout(holdTimer);
    };
  }, [introPhase, reducedMotion, setIntroPhase]);

  // Complete crossfade cleanly after pre-committing opacity transition via animation frame
  useEffect(() => {
    if (introPhase !== 'fading') {
      setFadeStarted(false);
      return;
    }

    const finishIntro = () => {
      if (!mountedRef.current || phaseRef.current === 'done') return;
      clearPlaybackAuxRefs();
      releaseMediaElement(videoRef.current);
      try {
        window.AndroidSplash?.abandonIntroAudioFocus?.();
        window.AndroidSplash?.setFullScreen?.(false);
        window.AndroidSplash?.onIntroDone?.();
      } catch {}
      setIntroPhase('done');
    };

    const el = containerRef.current;
    let finished = false;
    const safeFinish = () => {
      if (finished) return;
      finished = true;
      finishIntro();
    };

    const onTransitionEnd = (ev: TransitionEvent) => {
      if (ev.target === el && ev.propertyName === 'opacity') {
        safeFinish();
      }
    };
    el?.addEventListener('transitionend', onTransitionEnd);

    const hardFadeTimer = window.setTimeout(safeFinish, fadeDurationMs + 250);

    let raf1 = 0;
    let raf2 = 0;
    let safetyTimer = 0;
    let fadeTriggered = false;

    const triggerFadeStart = () => {
      if (fadeTriggered || !mountedRef.current || phaseRef.current !== 'fading') return;
      fadeTriggered = true;
      setFadeStarted(true);
      safetyTimer = window.setTimeout(safeFinish, fadeDurationMs + 90);
    };

    const fadeBackupTimer = window.setTimeout(triggerFadeStart, 32);

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(triggerFadeStart);
    });

    return () => {
      window.clearTimeout(hardFadeTimer);
      window.clearTimeout(fadeBackupTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      el?.removeEventListener('transitionend', onTransitionEnd);
    };
  }, [introPhase, fadeDurationMs, activeSpec.fileName, setIntroPhase]);

  const handleVideoEnded = () => {
    if (phaseRef.current !== 'playing') return;
    setFadeDurationMs(reducedMotion ? REDUCED_CROSSFADE_DURATION_MS : CROSSFADE_DURATION_MS);
    setIntroPhase('holding');
  };

  const handleVideoPlaying = () => {
    lastAdvanceTsRef.current = Date.now();
  };

  const handlePlayingError = () => {
    if (phaseRef.current === 'holding' || phaseRef.current === 'fading' || phaseRef.current === 'done') return;
    if (!playbackStartedRef.current) return;
    setFadeDurationMs(ERROR_FADE_DURATION_MS);
    setIntroPhase('fading');
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.currentTime > lastProgressTimeRef.current) {
      lastProgressTimeRef.current = v.currentTime;
      lastAdvanceTsRef.current = Date.now();
    }
  };

  if (introPhase === 'done') {
    return null;
  }

  const isWaiting = introPhase === 'waiting';
  const isPlaying = introPhase === 'playing';
  const isHolding = introPhase === 'holding';
  const isFading = introPhase === 'fading';

  return (
    <div
      ref={containerRef}
      data-testid="opening_splash_container"
      data-opening-phase={introPhase}
      data-opening-bg={openingBg}
      data-opening-file={activeSpec.fileName}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        width: '100vw',
        height: '100dvh',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: openingBg,
        opacity: fadeStarted ? 0 : 1,
        transform: 'translate3d(0, 0, 0)',
        backfaceVisibility: 'hidden',
        transition: `opacity ${fadeDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        willChange: isPlaying || isHolding || isFading ? 'opacity' : 'auto',
        pointerEvents: isFading ? 'none' : 'auto',
        userSelect: 'none',
      }}
    >
      <video
        key={activeSpec.src}
        ref={attachVideoRef}
        data-testid="opening_splash_video"
        src={activeSpec.src}
        preload="auto"
        playsInline
        disablePictureInPicture
        controls={false}
        onPlaying={handleVideoPlaying}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnded}
        onError={handlePlayingError}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fitMode,
          backgroundColor: openingBg,
          opacity: isWaiting ? 0 : 1,
          transform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          pointerEvents: 'none',
          display: 'block',
        }}
      />
    </div>
  );
});
IntroSplash.displayName = 'IntroSplash';
