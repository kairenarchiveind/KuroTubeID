import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ListPlus, Share2, EyeOff, Flag, Play, ShieldAlert, Eye, BookOpen, Video as VideoIcon } from 'lucide-react';
import { VideoItem } from '../../types';
import { Skeleton, Avatar, LazyImage } from '../common/Displays';
import { Dropdown } from '../common/Overlays';
import { formatViews } from '../../utils';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { tx } from '../../i18n';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { PlaybackProgressBar } from './PlaybackProgressBar';
import { toggleWatchLater, markNotInterested, resolveLocalizedThumbnail } from '../../services/videoService';
import { ReportModal } from './ReportModal';
import { PlaylistPickerModal } from './PlaylistPickerModal';
import { soundManager } from '../../services/soundManager';
import { captureFlipRect } from '../../config/transitions';
import { usePerformance } from '../../context/PerformanceContext';
import { MoodIcon } from './MoodIcon';
import { getLocalizedMoodLabel, getMoodDefinition } from '../../services/moodService';
import {
  evaluateSpoilerProtection,
  getSpoilerSettings,
  subscribeSpoilerSettings,
} from '../../services/spoilerGuardService';
import {
  assignExperimentVariant,
  getAbExperimentForVideo,
  recordAbTelemetryEvent,
} from '../../services/abTestingService';
import { AbExperimentDoc, AbVariantConfig } from '../../types';
import {
  getNetworkEnvironmentInfo,
  resolveEffectivePlaybackQuality,
  useSettingsState,
} from '../../services/settingsService';
import {
  claimExclusivePreviewVideo,
  releaseExclusivePreviewVideo,
} from '../../utils/videoCleanup';

export interface VideoCardProps {
  video?: VideoItem;
  isLoading?: boolean;
  onClick?: () => void;
  onNotInterested?: (videoId: string) => void;
  showDemoBadge?: boolean;
  mobileRounded?: boolean;
  feedContext?: 'homepage' | 'single_column' | 'other';
  className?: string;
}

const PREVIEW_CLAIM_EVENT = 'kurotube:thumb-preview-claim';

const MUSIC_REGEX = /\b(music|musik|song|lagu|sing|sung|vocal|cover|instrumental|orchestra|orchestral|ost|bgm|soundtrack|opening|ending|theme|remix|acoustic|piano|guitar|gitar|drum|bass|violin|koto|karaoke|lo-fi|lofi|album|single|track)\b|(?:\b[a-z0-9_.-]+\s*[-–—]\s*["'].+["'])|\b(mv|op|ed)\b/i;

export const isMusicVideo = (video?: VideoItem): boolean => {
  if (!video) return false;
  if (typeof video.isMusic === 'boolean') return video.isMusic;
  const cat = (video.category || video.zone || '').toLowerCase();
  if (cat === 'musik' || cat === 'music') return true;
  return MUSIC_REGEX.test((video.title || '').toLowerCase());
};

function parseDurationSeconds(formatted?: string, explicitSec?: number): number {
  if (typeof explicitSec === 'number' && Number.isFinite(explicitSec) && explicitSec > 0) {
    return explicitSec;
  }
  if (!formatted) return 0;
  const parts = formatted.split(':').map((n) => Number(n));
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

function formatMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const VideoCard: React.FC<VideoCardProps> = React.memo(({
  video,
  isLoading = false,
  onClick,
  onNotInterested,
  showDemoBadge: _showDemoBadge = true,
  mobileRounded = false,
  feedContext = 'other',
  className = '',
}) => {
  const navigate = useNavigate();
  const language = useAppStore((state) => state.language);
  const isIntroPlaying = useAppStore((state) => state.isIntroPlaying);
  const addToast = useToastStore((state) => state.addToast);
  const { previewQuality } = usePerformance();
  const { settings: userSettings } = useSettingsState();
  const netEnv = useMemo(() => getNetworkEnvironmentInfo(), [userSettings]);
  const playbackPolicy = useMemo(
    () => resolveEffectivePlaybackQuality(userSettings, netEnv),
    [userSettings, netEnv]
  );
  const feedAutoplayAllowed = useMemo(() => {
    if (previewQuality === 'off') return false;
    const allowMobile = Boolean(userSettings.playback.autoplayUnderMobileData);
    if (feedContext === 'homepage') {
      const mode = userSettings.playback.homepageAutoplayMode;
      if (mode === 'off') return false;
      if (mode === 'always') return true;
      return netEnv.isWifiOrUnmetered || allowMobile;
    }
    if (feedContext === 'single_column') {
      const mode = userSettings.playback.singleColumnFeedAutoplay;
      if (mode === 'off') return false;
      if (mode === 'enable') return true;
      return netEnv.isWifiOrUnmetered || allowMobile;
    }
    return true;
  }, [
    previewQuality,
    feedContext,
    userSettings.playback.homepageAutoplayMode,
    userSettings.playback.singleColumnFeedAutoplay,
    userSettings.playback.autoplayUnderMobileData,
    netEnv.isWifiOrUnmetered,
  ]);
  const [spoilerSettings, setSpoilerSettings] = useState(() => getSpoilerSettings());
  const [revealedSpoiler, setRevealedSpoiler] = useState(false);

  useEffect(() => {
    setSpoilerSettings(getSpoilerSettings());
    return subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings()));
  }, []);

  const [abExperiment, setAbExperiment] = useState<AbExperimentDoc | null>(null);
  const [abVariant, setAbVariant] = useState<AbVariantConfig | null>(null);

  useEffect(() => {
    let alive = true;
    if (!video?.id) {
      setAbExperiment(null);
      setAbVariant(null);
      return;
    }
    getAbExperimentForVideo(video.id)
      .then((exp) => {
        if (!alive) return;
        if (exp && exp.status === 'running') {
          setAbExperiment(exp);
          setAbVariant(assignExperimentVariant(exp));
        } else {
          setAbExperiment(null);
          setAbVariant(null);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [video?.id]);

  const rawLocalizedThumb =
    abVariant?.thumbnailUrl ||
    resolveLocalizedThumbnail(
      video?.thumbnailUrl || '',
      video?.localizedThumbnails,
      language
    );
  const resolvedThumb = useMediaUrl(rawLocalizedThumb);
  const resolvedAvatar = useMediaUrl(video?.channelAvatar);
  const resolvedSprite = useMediaUrl(video?.spriteUrl);

  const [isLivePeek, setIsLivePeek] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const [scrubRatio, setScrubRatio] = useState<number | null>(null);
  const [liveSeconds, setLiveSeconds] = useState(0);
  const [previewVideoDuration, setPreviewVideoDuration] = useState(0);

  const rawPreviewRef = isLivePeek ? (video?.previewVideoUrl || video?.videoUrl) : undefined;
  const resolvedPreviewVideo = useMediaUrl(rawPreviewRef);

  const safeThumbSrc = safeMediaUrl(resolvedThumb, rawLocalizedThumb) || '';
  const safeAvatarSrc = safeMediaUrl(resolvedAvatar, video?.channelAvatar);
  const safeSpriteSrc = safeMediaUrl(resolvedSprite, video?.spriteUrl) || '';
  const safePreviewSrc = safeMediaUrl(resolvedPreviewVideo, rawPreviewRef);

  const spriteCols = video?.spriteMeta?.cols || 5;
  const spriteRows = video?.spriteMeta?.rows || 2;
  const spriteFrames = video?.spriteMeta?.totalFrames || spriteCols * spriteRows;
  const totalSeconds = useMemo(
    () => parseDurationSeconds(video?.duration, video?.durationSeconds),
    [video?.duration, video?.durationSeconds]
  );
  const displayTotalSeconds = totalSeconds > 0 ? totalSeconds : previewVideoDuration;

  // Coordinate single active live preview across cards
  useEffect(() => {
    if (!video?.id) return;
    const onClaim = (ev: Event) => {
      const detail = (ev as CustomEvent<{ id: string }>).detail;
      if (detail?.id && detail.id !== video.id) {
        setIsLivePeek(false);
        setScrubRatio(null);
        setLiveSeconds(0);
      }
    };
    window.addEventListener(PREVIEW_CLAIM_EVENT, onClaim);
    return () => window.removeEventListener(PREVIEW_CLAIM_EVENT, onClaim);
  }, [video?.id]);

  // Reset preview timing whenever video changes or preview stops
  useEffect(() => {
    setLiveSeconds(0);
    setIsVideoReady(false);
    setPreviewError(false);
    setPreviewVideoDuration(0);
  }, [video?.id]);

  // Fallback real-time 1x timer ONLY when <video> playback is not actively driving time
  // (e.g. sprite-only mode or while video frame is still loading), never skipping seconds.
  useEffect(() => {
    if (!isLivePeek || scrubRatio !== null) return;
    const videoDriving =
      previewQuality === 'full' &&
      !playbackPolicy.mutedFeedPreviewOnly &&
      !userSettings['data-saving'].dataSavingMode &&
      Boolean(safePreviewSrc) &&
      !previewError &&
      isVideoReady &&
      previewVideoDuration > 0 &&
      (totalSeconds <= 0 || previewVideoDuration >= totalSeconds * 0.9);
    if (videoDriving) return;

    let lastTickMs = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const dtSec = Math.max(0, (now - lastTickMs) / 1000);
      lastTickMs = now;
      setLiveSeconds((prev) => {
        const next = prev + dtSec;
        if (displayTotalSeconds > 0 && next >= displayTotalSeconds) {
          return next % displayTotalSeconds;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [
    isLivePeek,
    scrubRatio,
    previewQuality,
    playbackPolicy.mutedFeedPreviewOnly,
    userSettings,
    safePreviewSrc,
    previewError,
    isVideoReady,
    previewVideoDuration,
    totalSeconds,
    displayTotalSeconds,
  ]);

  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);

  const thumbBoxRef = useRef<HTMLDivElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const attachPreviewVideoRef = useCallback((el: HTMLVideoElement | null) => {
    const prev = previewVideoRef.current;
    if (prev && prev !== el) {
      releaseExclusivePreviewVideo(prev);
    }
    previewVideoRef.current = el;
    if (el) {
      claimExclusivePreviewVideo(el);
    }
  }, []);
  const hoverTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isTouchScrubbingRef = useRef(false);
  const suppressNextClickRef = useRef(false);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!abExperiment || !abVariant || abExperiment.status !== 'running') return;
    const el = thumbBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      void recordAbTelemetryEvent({
        experiment: abExperiment,
        variantId: abVariant.id,
        eventType: 'impression',
      });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          void recordAbTelemetryEvent({
            experiment: abExperiment,
            variantId: abVariant.id,
            eventType: 'impression',
          });
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [abExperiment, abVariant]);

  useEffect(() => {
    return () => {
      clearHoverTimer();
      releaseExclusivePreviewVideo(previewVideoRef.current);
    };
  }, [clearHoverTimer]);

  useEffect(() => {
    if (isIntroPlaying && isLivePeek) {
      setIsLivePeek(false);
      setLiveSeconds(0);
    }
  }, [isIntroPlaying, isLivePeek]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsLivePeek(false);
        setLiveSeconds(0);
        releaseExclusivePreviewVideo(previewVideoRef.current);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (isLivePeek) return;
    setLiveSeconds(0);
    setIsVideoReady(false);
    setPreviewVideoDuration(0);
    releaseExclusivePreviewVideo(previewVideoRef.current);
  }, [isLivePeek]);

  const claimPreview = useCallback(() => {
    if (!video?.id) return;
    window.dispatchEvent(new CustomEvent(PREVIEW_CLAIM_EVENT, { detail: { id: video.id } }));
  }, [video?.id]);

  const seekPreviewToRatio = useCallback(
    (rx: number, commitPosition: boolean = false) => {
      const clamped = Math.max(0, Math.min(1, rx));
      if (commitPosition) {
        setScrubRatio(null);
      } else {
        setScrubRatio(clamped);
      }
      if (displayTotalSeconds > 0) {
        setLiveSeconds(clamped * displayTotalSeconds);
      }
      const pv = previewVideoRef.current;
      if (pv && Number.isFinite(pv.duration) && pv.duration > 0) {
        const isFullVideo = totalSeconds <= 0 || pv.duration >= totalSeconds * 0.9;
        const targetVideoTime = isFullVideo
          ? clamped * pv.duration
          : clamped * pv.duration;
        try {
          pv.currentTime = Math.max(0, Math.min(pv.duration - 0.05, targetVideoTime));
        } catch {}
      }
    },
    [displayTotalSeconds, totalSeconds]
  );

  const updatePointerRatio = useCallback(
    (clientX: number, commitPosition: boolean = false) => {
      const el = thumbBoxRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      seekPreviewToRatio(rx, commitPosition);
    },
    [seekPreviewToRatio]
  );

  useEffect(() => {
    if (isIntroPlaying || feedContext === 'other' || !feedAutoplayAllowed || isLoading || !video?.id) return;
    if (!video?.previewVideoUrl && !video?.videoUrl && !safeSpriteSrc) return;
    const el = thumbBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let focusTimer: number | null = null;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.7);
        if (visible && (typeof document === 'undefined' || document.visibilityState === 'visible')) {
          if (focusTimer === null) {
            focusTimer = window.setTimeout(() => {
              focusTimer = null;
              claimPreview();
              setLiveSeconds(0);
              setIsLivePeek(true);
            }, 600);
          }
        } else {
          if (focusTimer !== null) {
            window.clearTimeout(focusTimer);
            focusTimer = null;
          }
          setIsLivePeek(false);
          setLiveSeconds(0);
        }
      },
      { threshold: [0.2, 0.7] }
    );
    obs.observe(el);
    return () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      obs.disconnect();
    };
  }, [isIntroPlaying, feedContext, feedAutoplayAllowed, isLoading, video?.id, video?.previewVideoUrl, video?.videoUrl, safeSpriteSrc, claimPreview]);

  const handleMouseEnter = useCallback(() => {
    clearHoverTimer();
    if (isIntroPlaying || previewQuality === 'off' || !feedAutoplayAllowed) return;
    if (!video?.previewVideoUrl && !video?.videoUrl && !safeSpriteSrc) return;
    hoverTimerRef.current = window.setTimeout(() => {
      claimPreview();
      setLiveSeconds(0);
      setIsLivePeek(true);
    }, 340);
  }, [clearHoverTimer, claimPreview, isIntroPlaying, previewQuality, feedAutoplayAllowed, video?.previewVideoUrl, video?.videoUrl, safeSpriteSrc]);

  const handleMouseLeave = useCallback(() => {
    clearHoverTimer();
    setIsLivePeek(false);
    setScrubRatio(null);
    setLiveSeconds(0);
  }, [clearHoverTimer]);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
    isTouchScrubbingRef.current = false;
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (previewQuality === 'off') return;
      const start = touchStartRef.current;
      const t = e.touches[0];
      if (!start || !t) return;
      if (!safeSpriteSrc && !video?.previewVideoUrl && !video?.videoUrl) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (!isTouchScrubbingRef.current) {
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          isTouchScrubbingRef.current = true;
          suppressNextClickRef.current = true;
          claimPreview();
          setIsLivePeek(true);
        } else if (Math.abs(dy) > 10) {
          touchStartRef.current = null;
          return;
        }
      }
      if (isTouchScrubbingRef.current) {
        updatePointerRatio(t.clientX);
      }
    },
    [previewQuality, safeSpriteSrc, video?.previewVideoUrl, video?.videoUrl, claimPreview, updatePointerRatio]
  );

  const handleTouchEnd = useCallback(() => {
    touchStartRef.current = null;
    if (isTouchScrubbingRef.current) {
      isTouchScrubbingRef.current = false;
      setScrubRatio(null);
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 80);
    }
  }, []);

  const handleScrubBarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();
      claimPreview();
      setIsLivePeek(true);
      updatePointerRatio(e.clientX, true);
    },
    [claimPreview, updatePointerRatio]
  );

  const handleScrubBarMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (previewQuality === 'off') return;
      if (e.buttons === 1) {
        claimPreview();
        setIsLivePeek(true);
        updatePointerRatio(e.clientX);
      }
    },
    [previewQuality, claimPreview, updatePointerRatio]
  );

  const handleThumbClick = useCallback(() => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (abExperiment && abVariant && abExperiment.status === 'running') {
      void recordAbTelemetryEvent({
        experiment: abExperiment,
        variantId: abVariant.id,
        eventType: 'click',
      });
    }
    if (video?.id) {
      captureFlipRect(video.id, thumbBoxRef.current, 'card');
    }
    onClick?.();
  }, [onClick, video?.id, abExperiment, abVariant]);

  const handleChannelClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const targetHandle = (video?.channelHandle || video?.channelId || '').replace(/^@/, '');
      if (targetHandle) {
        navigate(`/channel/${targetHandle}`);
      } else {
        onClick?.();
      }
    },
    [navigate, video?.channelHandle, video?.channelId, onClick]
  );

  const actionItems = useMemo(() => {
    if (!video) return [];
    return [
      {
        id: 'watchLater',
        label: tx(language, 'Watch Later', 'Tonton Nanti'),
        icon: <Clock className="w-4 h-4 text-[#38bdf8]" />,
        sfx: 'none' as const,
        onClick: async () => {
          try {
            const added = await toggleWatchLater(video.id);
            if (added) {
              soundManager.playToggleOn();
            } else {
              soundManager.playToggleOff();
            }
            addToast(
              added
                ? tx(language, 'Saved to Watch Later', 'Disimpan ke Tonton Nanti')
                : tx(language, 'Removed from Watch Later', 'Dihapus dari Tonton Nanti'),
              added ? 'success' : 'info'
            );
          } catch (err: any) {
            addToast(
              err?.message || tx(language, 'Sign in to use Watch Later', 'Masuk akun untuk memakai Tonton Nanti'),
              'warning'
            );
          }
        },
      },
      {
        id: 'playlist',
        label: tx(language, 'Save to Playlist', 'Simpan ke Playlist'),
        icon: <ListPlus className="w-4 h-4 text-emerald-400" />,
        sfx: 'confirm' as const,
        onClick: () => setIsPlaylistOpen(true),
      },
      {
        id: 'share',
        label: tx(language, 'Share Video', 'Bagikan Video'),
        icon: <Share2 className="w-4 h-4 text-slate-300" />,
        sfx: 'none' as const,
        onClick: async () => {
          const shareUrl = `${window.location.origin}/#/watch/${video.id}`;
          try {
            if (navigator.share) {
              await navigator.share({ title: video.title, url: shareUrl });
              soundManager.playConfirm();
              return;
            }
          } catch {}
          try {
            await navigator.clipboard?.writeText(shareUrl);
            soundManager.playConfirm();
            addToast(tx(language, 'Video link copied to clipboard!', 'Tautan video disalin ke clipboard!'), 'success');
          } catch {
            addToast(tx(language, 'Unable to copy link', 'Tidak dapat menyalin tautan'), 'warning');
          }
        },
      },
      {
        id: 'hide',
        label: tx(language, 'Not Interested', 'Tidak Tertarik'),
        icon: <EyeOff className="w-4 h-4 text-amber-400" />,
        sfx: 'cancel' as const,
        onClick: async () => {
          await markNotInterested(video.id);
          onNotInterested?.(video.id);
          addToast(tx(language, 'Video hidden from your recommendations', 'Video disembunyikan dari rekomendasi Anda'), 'info');
        },
      },
      {
        id: 'report',
        label: tx(language, 'Report Video', 'Laporkan Video'),
        icon: <Flag className="w-4 h-4 text-rose-400" />,
        danger: true,
        sfx: 'confirm' as const,
        onClick: () => setIsReportOpen(true),
      },
    ];
  }, [video, language, addToast, onNotInterested]);

  const showMusicNote = useMemo(() => isMusicVideo(video), [video]);
  const moodDef = useMemo(() => getMoodDefinition(video?.mood), [video?.mood]);
  const spoilerEval = useMemo(
    () =>
      evaluateSpoilerProtection({
        settings: spoilerSettings,
        videoSpoilerHeavy: Boolean(video?.spoilerHeavy),
        seriesId: video?.seriesId,
        isManuallyRevealed: revealedSpoiler,
      }),
    [spoilerSettings, video?.spoilerHeavy, video?.seriesId, revealedSpoiler]
  );
  const concealCard = spoilerEval.shouldConceal;

  // Compute active sprite cell & synchronized progress ratio (0s -> full duration at 1x)
  const isInteracting = !concealCard && previewQuality !== 'off' && (scrubRatio !== null || isLivePeek);
  const effectiveRatio =
    scrubRatio !== null
      ? scrubRatio
      : isLivePeek && displayTotalSeconds > 0
        ? Math.max(0, Math.min(1, liveSeconds / displayTotalSeconds))
        : 0;
  const activeFrameIdx = Math.min(
    spriteFrames - 1,
    Math.max(0, Math.floor(effectiveRatio * spriteFrames))
  );
  const spriteCol = activeFrameIdx % spriteCols;
  const spriteRow = Math.floor(activeFrameIdx / spriteCols);
  const bgPosX = spriteCols > 1 ? (spriteCol / (spriteCols - 1)) * 100 : 0;
  const bgPosY = spriteRows > 1 ? (spriteRow / (spriteRows - 1)) * 100 : 0;
  const allowVideoPeek =
    !isIntroPlaying &&
    previewQuality === 'full' &&
    !playbackPolicy.mutedFeedPreviewOnly &&
    !userSettings['data-saving'].dataSavingMode &&
    isLivePeek &&
    Boolean(safePreviewSrc) &&
    !previewError;
  const showSpriteLayer =
    Boolean(safeSpriteSrc) &&
    isInteracting &&
    !(allowVideoPeek && isVideoReady);

  if (isLoading || !video) {
    return (
      <div className={`flex flex-col gap-2.5 w-full ${className}`}>
        <Skeleton height="auto" rounded="rounded-xl sm:rounded-2xl" className="aspect-video w-full" />
        <div className="flex gap-3 px-1 mt-1">
          <Skeleton width="36px" height="36px" rounded="rounded-full" />
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton width="90%" height="16px" rounded="rounded-md" />
            <Skeleton width="60%" height="12px" rounded="rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`group flex flex-col gap-2.5 w-full select-none ${className}`}>
        {/* 16:9 Thumbnail + Sprite Scrubber + Live Peek */}
        <div
          ref={thumbBoxRef}
          data-sfx="navigation"
          onClick={handleThumbClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          data-testid="video_thumbnail_card"
          className={`relative aspect-video w-full ${mobileRounded ? 'rounded-xl' : 'rounded-none sm:rounded-xl'} overflow-hidden bg-[#141824] border cursor-pointer transition-colors duration-150 ${
            isInteracting
              ? 'border-[#38bdf8]/60'
              : 'border-[#242e44]/50'
          }`}
        >
          <LazyImage
            src={safeThumbSrc}
            fallbackSrc={video.thumbnailFallbackUrl}
            alt={concealCard ? 'Spoiler Guard Protected Video' : video.title}
            aspectRatio="16/9"
            className={
              concealCard
                ? 'blur-md scale-105 opacity-40 transition-all duration-200'
                : 'group-hover:scale-[1.02] transition-transform duration-200'
            }
          />

          {/* Spoiler Guard Overlay */}
          {concealCard && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                setRevealedSpoiler(true);
              }}
              data-testid="spoiler_card_overlay"
              className="absolute inset-0 z-25 bg-slate-950/65 backdrop-blur-sm flex flex-col items-center justify-center gap-2 p-3 text-center"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/45 text-amber-200 text-[11px] font-bold">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{spoilerEval.badgeLabel}</span>
              </span>
              <button
                type="button"
                data-sfx="toggleOn"
                onClick={(e) => {
                  e.stopPropagation();
                  setRevealedSpoiler(true);
                }}
                className="kuro-press inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold border border-white/20"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{tx(language, 'Reveal Video', 'Tampilkan')}</span>
              </button>
            </div>
          )}

          {/* Mood Discovery Badge */}
          {moodDef && !concealCard && (
            <div
              className={`absolute top-2 left-2 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-sm pointer-events-none ${moodDef.badgeBgClass} ${moodDef.badgeBorderClass} ${moodDef.badgeTextClass}`}
            >
              <MoodIcon mood={moodDef.id} className="w-3 h-3" />
              <span>{getLocalizedMoodLabel(moodDef.id, language)}</span>
            </div>
          )}

          {/* Stage 14: Study-Friendly or Duet Micro-Badge */}
          {!concealCard && (video.isStudyFriendly || video.duetSource) && (
            <div className="absolute top-2 right-2 z-20 flex items-center gap-1 pointer-events-none">
              {video.isStudyFriendly && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 backdrop-blur-sm">
                  <BookOpen className="w-2.5 h-2.5" />
                  <span>{tx(language, 'Study', 'Belajar')}</span>
                </span>
              )}
              {video.duetSource && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#f472b6]/20 border border-[#f472b6]/45 text-[#fbcfe8] backdrop-blur-sm">
                  <VideoIcon className="w-2.5 h-2.5" />
                  <span>Duet</span>
                </span>
              )}
            </div>
          )}

          {/* Interactive Sprite-Sheet Preview Layer (works offline, on hover scrub, touch swipe, or Live Peek) */}
          {showSpriteLayer && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 pointer-events-none transition-[background-position] duration-75"
              style={{
                backgroundImage: `url("${safeSpriteSrc}")`,
                backgroundSize: `${spriteCols * 100}% ${spriteRows * 100}%`,
                backgroundPosition: `${bgPosX}% ${bgPosY}%`,
                backgroundRepeat: 'no-repeat',
              }}
            />
          )}

          {/* Live <video> Preview Layer during Live Peek (High/Max Quality tier only, synced 1:1 from 0s) */}
          {allowVideoPeek && (
            <video
              ref={attachPreviewVideoRef}
              src={safePreviewSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                const pv = e.currentTarget;
                pv.playbackRate = 1.0;
                if (Number.isFinite(pv.duration) && pv.duration > 0) {
                  setPreviewVideoDuration(pv.duration);
                }
                if (liveSeconds > 0 && Number.isFinite(pv.duration) && pv.duration > 0) {
                  const targetSec =
                    totalSeconds <= 0 || pv.duration >= totalSeconds * 0.9
                      ? liveSeconds
                      : (liveSeconds / Math.max(1, displayTotalSeconds)) * pv.duration;
                  try {
                    pv.currentTime = Math.max(0, Math.min(pv.duration - 0.05, targetSec));
                  } catch {}
                }
              }}
              onPlaying={(e) => {
                const pv = e.currentTarget;
                pv.playbackRate = 1.0;
                if (pv.readyState >= 2 && pv.videoWidth > 0 && pv.videoHeight > 0) {
                  setIsVideoReady(true);
                }
              }}
              onSeeked={(e) => {
                const pv = e.currentTarget;
                if (pv.readyState >= 2 && pv.videoWidth > 0 && pv.videoHeight > 0) {
                  setIsVideoReady(true);
                }
              }}
              onTimeUpdate={(e) => {
                const pv = e.currentTarget;
                if (pv.readyState >= 2 && pv.videoWidth > 0 && pv.videoHeight > 0 && !isVideoReady) {
                  setIsVideoReady(true);
                }
                if (pv.playbackRate !== 1.0) {
                  pv.playbackRate = 1.0;
                }
                if (scrubRatio === null && Number.isFinite(pv.currentTime) && Number.isFinite(pv.duration) && pv.duration > 0) {
                  const isFullVideo = totalSeconds <= 0 || pv.duration >= totalSeconds * 0.9;
                  if (isFullVideo) {
                    setLiveSeconds(pv.currentTime);
                  } else if (displayTotalSeconds > 0) {
                    setLiveSeconds((pv.currentTime / pv.duration) * displayTotalSeconds);
                  }
                }
              }}
              onError={() => setPreviewError(true)}
              className={`absolute inset-0 w-full h-full object-cover bg-transparent z-10 pointer-events-none transition-opacity duration-200 ${
                isVideoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle Bottom Contrast Scrim */}
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 pointer-events-none" />

          {/* Hover Play Center Emblem */}
          {!isInteracting && (
            <div className="hidden sm:flex absolute inset-0 z-10 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
              <div className="w-11 h-11 rounded-full bg-black/75 text-white flex items-center justify-center border border-white/25">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
            </div>
          )}

          {/* Live Interactive Scrub Timestamp Pill (only visible while actively scrubbing/peeking) */}
          {isInteracting && displayTotalSeconds > 0 && (
            <div className="absolute bottom-4 left-2 z-20 px-2 py-0.5 rounded bg-black/80 border border-[#38bdf8]/40 text-[#7dd3fc] text-[10px] font-bold tabular-nums pointer-events-none">
              {formatMMSS(effectiveRatio * displayTotalSeconds)} / {video.duration}
            </div>
          )}

          {/* Video Duration & Live Music Equalizer Badge */}
          <div
            className={`absolute ${
              isInteracting ? 'bottom-4' : 'bottom-2.5'
            } right-2 z-20 bg-black/85 text-white text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5 leading-none select-none tracking-tight shadow-sm pointer-events-none`}
          >
            {showMusicNote && (
              <span className="inline-flex items-end gap-[2px] h-2.5" aria-label="Music content">
                <span className="w-[2px] h-full bg-[#38bdf8] rounded-full animate-kuro-eq-1" />
                <span className="w-[2px] h-full bg-[#2596be] rounded-full animate-kuro-eq-2" />
                <span className="w-[2px] h-full bg-[#38bdf8] rounded-full animate-kuro-eq-3" />
              </span>
            )}
            <span>{video.duration}</span>
          </div>

          {/* Interactive Timeline Scrub Strip with Chapter Markers */}
          {isInteracting && (
            <div
              data-sfx="navigation"
              onClick={handleScrubBarClick}
              onMouseMove={handleScrubBarMove}
              onTouchStart={(e) => e.stopPropagation()}
              data-testid="thumb_interactive_scrubber"
              className="absolute inset-x-0 bottom-0 z-30 h-4 flex items-end cursor-ew-resize px-0"
            >
              <div className="relative w-full h-1.5 bg-white/20 overflow-visible">
                {/* Chapter markers at 40% & 78% matching seeded chapters */}
                <span className="absolute left-[40%] top-0 bottom-0 w-[2px] bg-black/70 z-10" />
                <span className="absolute left-[78%] top-0 bottom-0 w-[2px] bg-black/70 z-10" />
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="w-full h-full origin-left bg-[#2596be] transition-transform duration-75"
                    style={{ transform: `scaleX(${Math.max(0, Math.min(1, effectiveRatio))})` }}
                  />
                </div>
                <span
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#38bdf8] ring-2 ring-white shadow pointer-events-none"
                  style={{ left: `${Math.round(effectiveRatio * 100)}%` }}
                />
              </div>
            </div>
          )}

          {!isInteracting && (
            <PlaybackProgressBar
              videoId={video.id}
              showResumeBadge={true}
              language={language}
            />
          )}
        </div>

        {/* Video Details Row */}
        <div className="flex gap-3 px-2 sm:px-0">
          <div data-sfx="navigation" className="shrink-0 pt-0.5 cursor-pointer" onClick={handleChannelClick}>
            <Avatar src={safeAvatarSrc} alt={video.channelName} size="md" />
          </div>

          <div data-sfx="navigation" className="flex flex-col flex-1 min-w-0 cursor-pointer" onClick={handleThumbClick}>
            <h3 className="text-sm font-semibold text-slate-100 group-hover:text-[#38bdf8] transition-colors line-clamp-2 leading-snug font-['KuroFont']">
              {concealCard
                ? tx(language, 'Spoiler Guard active — tap video to reveal', 'Dilindungi Spoiler Guard — ketuk untuk membuka')
                : abVariant?.title || video.title}
            </h3>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-1 text-xs text-slate-400">
              <span
                data-sfx="navigation"
                onClick={handleChannelClick}
                className="inline-flex items-center gap-1 font-medium hover:text-slate-200 max-w-[170px] sm:max-w-none truncate leading-none"
              >
                <span className="truncate leading-none">{video.channelName}</span>
                {video.isVerified && (
                  <span className="inline-flex items-center justify-center shrink-0 self-center -translate-y-[1.5px]" title={tx(language, 'Verified', 'Terverifikasi')}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#38bdf8"
                      className="shrink-0 block"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </span>
                )}
              </span>
              <span className="text-slate-500">•</span>
              <span className="leading-none">{formatViews(video.views, language)}</span>
              <span className="text-slate-500">•</span>
              <span className="leading-none">{video.timestamp}</span>
            </div>
          </div>

          <div className="shrink-0 self-start">
            <Dropdown
              align="right"
              trigger={
                <button
                  type="button"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
                  aria-label={tx(language, 'Video options', 'Opsi video')}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="12" cy="19" r="2" />
                  </svg>
                </button>
              }
              items={actionItems}
            />
          </div>
        </div>
      </div>

      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="video"
        targetId={video.id}
        targetTitle={video.title}
      />

      <PlaylistPickerModal
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        videoId={video.id}
        videoTitle={video.title}
      />
    </>
  );
});

