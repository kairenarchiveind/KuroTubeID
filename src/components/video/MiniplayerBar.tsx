import React, { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Maximize2, Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMiniplayerStore } from '../../store/useMiniplayerStore';
import { useMediaUrl, safeMediaUrl } from '../../hooks/useMediaUrl';
import { EASE_ENTER, captureFlipRect, useAppReducedMotion } from '../../config/transitions';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { isVideoHiddenByVaultSync, subscribeVault } from '../../services/privacyVaultService';
import { updateSettingsGroup, useSettingsState } from '../../services/settingsService';
import type { PipSizeOption } from '../../config/settingsSchema';
import { releaseMediaElement } from '../../utils/videoCleanup';
import { useT } from '../../i18n';

const PIP_SIZE_ORDER: PipSizeOption[] = ['compact', 'default', 'large'];

export const MiniplayerBar: React.FC = () => {
  const { t } = useT();
  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useAppReducedMotion();
  const { settings } = useSettingsState();
  const pipSize: PipSizeOption = settings.playback.defaultPipSize || 'default';

  const session = useMiniplayerStore((s) => s.session);
  const updateMiniplayerState = useMiniplayerStore((s) => s.updateMiniplayerState);
  const clearMiniplayer = useMiniplayerStore((s) => s.clearMiniplayer);

  const isWatchRoute = location.pathname.startsWith('/watch/');
  const isShortsRoute =
    location.pathname === '/shorts' || location.pathname.startsWith('/shorts/');
  const isStudioRoute =
    location.pathname.startsWith('/studio') || location.pathname.startsWith('/upload');
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/register';

  // Enforce single active <video>: unmount immediately on /watch, /shorts, /studio, /login
  const shouldRender = Boolean(session && !isWatchRoute && !isShortsRoute && !isStudioRoute && !isAuthRoute);

  const rawMedia = shouldRender ? (session?.mediaSrc || session?.video.videoUrl) : undefined;
  const resolvedMedia = useMediaUrl(rawMedia);
  const videoSrc = safeMediaUrl(resolvedMedia, rawMedia);

  const rawThumb = shouldRender ? (session?.thumbSrc || session?.video.thumbnailUrl) : undefined;
  const resolvedThumb = useMediaUrl(rawThumb);
  const thumbSrc = safeMediaUrl(resolvedThumb, rawThumb);

  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const thumbBoxRef = useRef<HTMLDivElement | null>(null);
  const restoredForIdRef = useRef<string | null>(null);
  const clickExpandTimerRef = useRef<number | null>(null);

  const attachVideoElRef = useCallback((el: HTMLVideoElement | null) => {
    if (videoElRef.current && videoElRef.current !== el) {
      releaseMediaElement(videoElRef.current);
    }
    videoElRef.current = el;
  }, []);

  useEffect(() => {
    return () => {
      if (clickExpandTimerRef.current !== null) {
        window.clearTimeout(clickExpandTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldRender && session && isShortsRoute) {
      // Entering Shorts replaces active playback cleanly
      clearMiniplayer();
    }
  }, [shouldRender, session, isShortsRoute, clearMiniplayer]);

  useEffect(() => {
    if (!session?.video.id) return;
    if (isVideoHiddenByVaultSync(session.video.id)) {
      clearMiniplayer();
      return;
    }
    return subscribeVault(() => {
      if (isVideoHiddenByVaultSync(session.video.id)) {
        clearMiniplayer();
      }
    });
  }, [session?.video.id, clearMiniplayer]);

  useEffect(() => {
    const el = videoElRef.current;
    if (!el || !session || !shouldRender) return;
    if (session.isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [session?.isPlaying, shouldRender, session?.video.id]);

  const handleExpandToWatch = () => {
    if (!session) return;
    captureFlipRect(session.video.id, thumbBoxRef.current, 'miniplayer');
    const latestTime = videoElRef.current?.currentTime ?? session.currentTime;
    const latestRate = videoElRef.current?.playbackRate ?? session.playbackRate;
    const latestPlaying = videoElRef.current ? !videoElRef.current.paused : session.isPlaying;
    updateMiniplayerState({
      currentTime: latestTime,
      playbackRate: latestRate,
      isPlaying: latestPlaying,
    });
    navigate(`/watch/${session.video.id}`);
  };

  const handleBarClick = () => {
    if (clickExpandTimerRef.current !== null) {
      window.clearTimeout(clickExpandTimerRef.current);
      clickExpandTimerRef.current = null;
      return;
    }
    clickExpandTimerRef.current = window.setTimeout(() => {
      clickExpandTimerRef.current = null;
      handleExpandToWatch();
    }, 180);
  };

  const handleBarDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (clickExpandTimerRef.current !== null) {
      window.clearTimeout(clickExpandTimerRef.current);
      clickExpandTimerRef.current = null;
    }
    const idx = PIP_SIZE_ORDER.indexOf(pipSize);
    const nextSize = PIP_SIZE_ORDER[(idx + 1) % PIP_SIZE_ORDER.length];
    void updateSettingsGroup('playback', { defaultPipSize: nextSize });
  };

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!session) return;
    const el = videoElRef.current;
    if (el) {
      if (el.paused) {
        el.play().catch(() => {});
        updateMiniplayerState({ isPlaying: true });
      } else {
        el.pause();
        updateMiniplayerState({ isPlaying: false, currentTime: el.currentTime });
      }
    } else {
      updateMiniplayerState({ isPlaying: !session.isPlaying });
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    releaseMediaElement(videoElRef.current);
    clearMiniplayer();
  };

  const hasNativeAndroidInsets =
    typeof window !== 'undefined' && Boolean(window.AndroidSplash?.isAvailable?.());

  const barContainerSizeClass =
    pipSize === 'compact'
      ? 'max-w-sm p-1 pr-1.5 gap-2'
      : pipSize === 'large'
        ? 'max-w-xl p-2 pr-2.5 gap-3'
        : 'max-w-lg p-1.5 pr-2 gap-2.5';

  const thumbSizeClass =
    pipSize === 'compact'
      ? 'w-16'
      : pipSize === 'large'
        ? 'w-32'
        : 'w-24';

  return (
    <AnimatePresence>
      {shouldRender && session && (
        <motion.div
          key={`miniplayer-${session.video.id}`}
          data-testid="persistent_miniplayer_bar"
          data-pip-size={pipSize}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: reduced ? 0.1 : 0.2, ease: EASE_ENTER },
          }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20, transition: { duration: 0.15 } }}
          style={{
            bottom: hasNativeAndroidInsets
              ? '3.9rem'
              : 'calc(3.9rem + env(safe-area-inset-bottom, 0px))',
          }}
          className="fixed inset-x-0 z-40 px-2.5 pointer-events-none font-['KuroFont']"
        >
          <div
            role="region"
            aria-label={t('Video miniplayer', 'Miniplayer video')}
            onClick={handleBarClick}
            onDoubleClick={handleBarDoubleClick}
            className={`pointer-events-auto mx-auto rounded-2xl bg-[#0d1526]/96 border border-[#38bdf8]/45 shadow-2xl overflow-hidden flex items-center cursor-pointer backdrop-blur-md transition-all duration-150 ${barContainerSizeClass}`}
          >
            <div
              ref={thumbBoxRef}
              className={`relative aspect-video rounded-xl overflow-hidden bg-black shrink-0 border border-white/10 transition-all duration-150 ${thumbSizeClass}`}
            >
              {videoSrc ? (
                <video
                  ref={attachVideoElRef}
                  src={videoSrc}
                  poster={thumbSrc}
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    v.playbackRate = session.playbackRate || 1;
                    if (restoredForIdRef.current !== session.video.id) {
                      restoredForIdRef.current = session.video.id;
                      const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : session.currentTime;
                      try {
                        v.currentTime = Math.min(dur, Math.max(0, session.currentTime || 0));
                      } catch {}
                    }
                    if (session.isPlaying) {
                      v.play().catch(() => {});
                    }
                  }}
                  onTimeUpdate={(e) => {
                    updateMiniplayerState({ currentTime: e.currentTarget.currentTime });
                  }}
                  onPlay={() => updateMiniplayerState({ isPlaying: true })}
                  onPause={() => updateMiniplayerState({ isPlaying: false })}
                  className="w-full h-full object-cover"
                />
              ) : thumbSrc ? (
                <img src={thumbSrc} alt={session.video.title} className="w-full h-full object-cover" />
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold text-white truncate">{session.video.title}</div>
              <div className="text-[10px] text-slate-400 truncate flex items-center gap-1.5 mt-0.5">
                <span className="truncate">{session.video.channelName}</span>
                <span>•</span>
                <span className="tabular-nums text-[#38bdf8] shrink-0">
                  {formatPlaybackTime(session.currentTime)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                data-sfx="confirm"
                data-testid="miniplayer_play_pause_btn"
                onClick={handleTogglePlay}
                aria-label={session.isPlaying ? t('Pause video', 'Jeda video') : t('Play video', 'Putar video')}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#2596be]/20 hover:bg-[#2596be]/35 text-[#38bdf8] flex items-center justify-center cursor-pointer transition-colors"
              >
                {session.isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button
                type="button"
                data-sfx="navigation"
                data-testid="miniplayer_expand_btn"
                onClick={handleExpandToWatch}
                aria-label={t('Expand player', 'Perbesar pemutar')}
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/10 text-slate-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                data-sfx="cancel"
                data-testid="miniplayer_close_btn"
                onClick={handleClose}
                aria-label={t('Close miniplayer', 'Tutup miniplayer')}
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
