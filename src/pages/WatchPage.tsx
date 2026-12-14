import React, { useState, useRef, useMemo, useCallback, useEffect, useLayoutEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../utils/sharedAudioContext';
import {
  releaseCanvasBackingStore,
  releaseExclusivePreviewVideo,
  releaseMediaElement,
  startVideoFrameCanvasLoop,
} from '../utils/videoCleanup';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Cast,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  EyeOff,
  Flag,
  Headphones,
  Heart,
  Home,
  ListVideo,
  Loader2,
  Maximize2,
  MessageSquareText,
  MoreVertical,
  Pause,
  Play,
  RefreshCw,
  Send,
  Share2,
  ThumbsUp,
  Tv,
  X,
  Scissors,
  Camera,
  Columns2,
  SkipForward,
  ListOrdered,
  Moon,
  GitBranch,
  Minimize2,
  ShieldAlert,
  Eye,
  BookOpen,
  Music,
  Repeat,
  Video as VideoIcon,
  HandMetal,
} from 'lucide-react';
import { getPlayableVideoById, getRelatedPlayableVideos } from '../data/videos';
import {
  usePlaybackPosition,
  useSavedPlaybackPosition,
  formatPlaybackTime,
} from '../hooks/usePlaybackPosition';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { useGamificationStore } from '../store/useGamificationStore';
import { useMiniplayerStore } from '../store/useMiniplayerStore';
import { getLevelConfig, getLocalizedShopItemMeta } from '../services/gamificationCatalog';
import { recordGamificationAction } from '../services/gamificationService';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { Avatar } from '../components/common/Displays';
import { FollowButton, LikeButton, DislikeButton } from '../components/common/InteractiveActionButtons';
import { AnimatePresence } from 'framer-motion';
import { consumeFlipRect, GESTURE_THRESHOLDS, useAppReducedMotion } from '../config/transitions';
import { AnimatedExpandablePanel, AnimatedTabContent } from '../components/common/MotionPrimitives';
import { usePerformance } from '../context/PerformanceContext';
import {
  evaluateSpoilerProtection,
  getMonotonicProgressSec,
  getSpoilerSettings,
  recordMonotonicProgress,
  subscribeSpoilerSettings,
} from '../services/spoilerGuardService';
import { invalidateResolvedUrlCache, isStorageRef } from '../services/local/LocalStorageService';
import { OfflineVideoItem } from './DownloadsPage';
import { ReportModal } from '../components/video/ReportModal';
import { PlaylistPickerModal } from '../components/video/PlaylistPickerModal';
import { CommentsSection } from '../components/video/CommentsSection';
import { LandscapePlayerOverlay } from '../components/video/LandscapePlayerOverlay';
import { PlayerSettingsSheets, PlayerSheetId } from '../components/video/PlayerSettingsSheets';
import {
  AspectRatioMode,
  AudioFxPreset,
  ColorFilterMode,
  DanmuConfig,
  DynamicRangeMode,
  EditPlayerConfig,
  FpsOption,
  LoopMode,
  ResolutionTier,
  VideoNote,
  clampPlaybackSpeed,
  evaluateSourceCapabilities,
  measureDisplayRefreshHz,
  mergeEditPlayerConfig,
  snapToNearestFpsOption,
} from '../components/video/playerCapabilities';
import { authService, dataService, storageService } from '../services';
import {
  addComment,
  addDanmaku,
  deleteComment,
  getPublicVideoDocs,
  getSeriesVideosForWatch,
  getUserCommentReactions,
  getUserReaction,
  getVideoDetails,
  isVideoInWatchLater,
  markNotInterested,
  recordVideoView,
  resolveLocalizedThumbnail,
  submitReport,
  toggleCommentReaction,
  toggleSubscribeChannel,
  toggleVideoReaction,
  toggleWatchLater,
  toVideoItem,
  uploadCommentPhoto,
} from '../services/videoService';
import {
  SubtitleCue,
  buildFallbackCuesFromVideo,
  findActiveCue,
  parseWebVtt,
  speakAiDubbingCue,
  stopAiDubbingSpeech,
  translateTextReal,
} from '../components/video/subtitleAndTranslate';
import {
  CircleEventDoc,
  ChannelDoc,
  ChapterDoc,
  ClipDoc,
  CommentDoc,
  CommunitySuggestionDoc,
  DanmakuDoc,
  DanmakuStyleId,
  EndScreenElement,
  InteractiveChoice,
  InteractiveEventDoc,
  InteractivePathDoc,
  Language,
  PremiereChatDoc,
  SpoilerGuardSettings,
  TimelineReactionDoc,
  TrackDoc,
  VideoCardOverlay,
  VideoItem,
  XRayCardDoc,
} from '../types';
import { EXPANDED_DANMAKU_ITEMS } from '../services/shopDanmakuStickersCatalog';
import { getDanmakuVisualStyle } from '../services/shopCosmeticStyles';
import { SeekBarMarkerLayer } from '../components/video/SeekBarMarkerLayer';
import { ClipCreatorModal } from '../components/video/ClipCreatorModal';
import { CaptureModal } from '../components/video/CaptureModal';
import { CommunityMarkersSheet } from '../components/video/CommunityMarkersSheet';
import { XRayPanel } from '../components/video/XRayPanel';
import { LyricsKaraokeModal } from '../components/video/LyricsKaraokeModal';
import { ReactionDuetModal } from '../components/video/ReactionDuetModal';
import { getVideoXRayCards } from '../services/xrayService';
import { canDuetVideo } from '../services/duetService';
import { extractTimestamps } from '../utils/markdownAndTimestamps';
import {
  buildMergedVideoChapters,
  deleteVideoNote,
  getChannelPlaybackPref,
  getClipById,
  getCommunitySuggestions,
  getVideoNotes,
  incrementClipViews,
  saveChannelPlaybackPref,
  saveVideoNote,
} from '../services/powerToolsService';
import {
  getWellbeingDashboardSummary,
  getWellbeingSettings,
  isBedtimeActiveNow,
  recordRealWatchProgress,
} from '../services/wellbeingService';
import {
  getPremiereChats,
  recordWatchRetentionSample,
  sendPremiereChat,
} from '../services/studioService';
import {
  recordLivePlaybackSeconds,
  setLivePlaybackActive,
} from '../services/realtimeTelemetryService';
import { blockOrMuteUser, subscribeSafetySets } from '../services/socialService';
import { ShareVideoToChatModal } from '../components/social/ShareVideoToChatModal';
import { MessageCircle } from 'lucide-react';
import { soundManager } from '../services/soundManager';
import {
  getWatchPageSeriesContext,
  resolveNextSeriesEpisode,
  syncEpisodePlaybackProgress,
} from '../services/seriesService';
import {
  getUserInteractivePath,
  getUserInteractiveResponsesForVideo,
  getVideoInteractiveEvents,
  markInteractivePathCompleted,
  restartInteractivePathFromStep,
  submitInteractiveResponse,
} from '../services/interactiveService';
import {
  getVideoTimelineReactions,
} from '../services/timelineReactionService';
import { InteractiveOverlay } from '../components/video/InteractiveOverlay';
import {
  TimelineReactionsFloatingOverlay,
} from '../components/video/TimelineReactionsLayer';
import {
  CardOverlayIcon,
  CloseIcon,
  LinkIcon,
  LivePremiereIcon,
  PlayIcon,
  ScheduleIcon,
} from '../components/icons/KuroIcons';
import {
  cancelTimeCapsule,
  createTimeCapsule,
  getTimeCapsulesForVideo,
  updateTimeCapsule,
} from '../services/timeCapsuleService';
import {
  AbExperimentDoc,
  HighlightConfigDoc,
  HighlightLeaderboardEntry,
  TimeCapsulePublicDto,
} from '../types';
import { WatchRoomVoicePanel } from '../components/video/WatchRoomVoicePanel';
import { computeEffectivePlaybackVolume } from '../services/watchRoomVoiceService';
import {
  assignExperimentVariant,
  getAbExperimentForVideo,
  recordAbTelemetryEvent,
} from '../services/abTestingService';
import { getHighlightLeaderboard } from '../services/highlightsService';
import { ShareEmbedModal } from '../components/video/ShareEmbedModal';
import { parseTimestampParam } from '../services/embedShareService';
import {
  clampSignLanguagePipPosition,
  computeAccessibilityPlaybackVolume,
  createPlayerAnnouncementIfNeeded,
  getContrastPresetStyles,
  getSignLanguagePipPresetPosition,
  getSubtitleReadabilityPrefs,
  LiveAnnouncementEvent,
  parseAndValidateSdhText,
  saveSubtitleReadabilityPrefs,
} from '../services/accessibilityTracksService';
import type { SubtitleReadabilityPrefs } from '../types';
import { HighlightsTabPanel } from '../components/video/HighlightsTabPanel';
import {
  getNetworkEnvironmentInfo,
  resolveEffectiveDownloadQuality,
  resolveEffectivePlaybackQuality,
  submitUserFeedback,
  updateSettingsGroup,
  useSettingsState,
} from '../services/settingsService';
import { getIntlLocale, getLocaleCatalogs, normalizeLanguage, tx, txf } from '../i18n';

const PLAYER_PREFS_KEY = 'kurotube_player_prefs';

interface PersistedPlayerPrefs {
  playbackRate?: number;
  autoPlayNext?: boolean;
  loopMode?: LoopMode;
  backgroundPlay?: boolean;
  mirrorFlip?: boolean;
  aspectRatio?: AspectRatioMode;
  colorFilter?: ColorFilterMode;
  audioFxPreset?: AudioFxPreset;
  danmuConfig?: DanmuConfig;
  editPlayerConfig?: Partial<EditPlayerConfig>;
  subtitleMode?: 'off' | 'demo' | 'ai';
  subtitlesEnabled?: boolean;
  bilingualSubtitles?: boolean;
  largeSubtitles?: boolean;
  selectedSubtitleLangCode?: string;
}

function loadPlayerPrefs(): PersistedPlayerPrefs {
  try {
    const raw = localStorage.getItem(PLAYER_PREFS_KEY);
    return raw ? (JSON.parse(raw) as PersistedPlayerPrefs) : {};
  } catch {
    return {};
  }
}

const DANMU_STYLE_OPTIONS: { id: DanmakuStyleId; label: string; labelId: string }[] = [
  { id: 'classic', label: 'Classic', labelId: 'Klasik' },
  { id: 'neon_glow', label: 'Neon Glow', labelId: 'Neon Glow' },
  { id: 'pixel_retro', label: 'Arcade', labelId: 'Arkade' },
  { id: 'sakura_gradient', label: 'Sakura', labelId: 'Sakura' },
  { id: 'gold_aurora', label: 'Gold Aurora', labelId: 'Aurora Emas' },
];

const EXPANDED_DANMU_BY_TOKEN = new Map(
  EXPANDED_DANMAKU_ITEMS.map((item) => [item.previewToken, item])
);

const getDanmuStyleClasses = (style?: DanmakuStyleId): string => {
  switch (style) {
    case 'neon_glow':
      return 'bg-black/75 border border-[#38bdf8]/70 shadow-[0_0_12px_rgba(56,189,248,0.55)]';
    case 'pixel_retro':
      return 'bg-[#0b1324]/90 border-2 border-amber-400/80 rounded-md font-mono tracking-tight';
    case 'sakura_gradient':
      return 'bg-gradient-to-r from-pink-950/85 via-[#0f172a]/85 to-sky-950/85 border border-pink-400/60';
    case 'gold_aurora':
      return 'bg-gradient-to-r from-amber-950/85 via-[#111827]/85 to-cyan-950/85 border border-amber-300/75 shadow-[0_0_14px_rgba(251,191,36,0.45)]';
    default:
      return 'bg-black/60';
  }
};

const getDanmuInlineStyle = (
  style: DanmakuStyleId | undefined,
  fallbackColor?: string
): React.CSSProperties => {
  if (!style || style === 'classic' || style === 'neon_glow' || style === 'pixel_retro' || style === 'sakura_gradient' || style === 'gold_aurora') {
    return { color: fallbackColor || '#ffffff' };
  }
  const visual = getDanmakuVisualStyle(style);
  if (!visual) {
    return { color: fallbackColor || '#ffffff' };
  }
  return {
    color: visual.textColor || fallbackColor || '#ffffff',
    backgroundImage: visual.bgGradient,
    borderColor: visual.borderColor,
    borderWidth: '1px',
    borderStyle: 'solid',
    boxShadow: visual.shadowCss,
  };
};

function formatCompactCount(num: number): string {
  if (!Number.isFinite(num) || num <= 0) return '0';
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(num);
}

interface UpNextItemProps {
  video: VideoItem;
  language: Language;
  onSelect: (id: string) => void;
  onSaveWatchLater: (id: string) => void;
  onNotInterested: (id: string) => void;
}

const UpNextVideoRow: React.FC<UpNextItemProps> = React.memo(
  ({ video, language, onSelect, onSaveWatchLater, onNotInterested }) => {
    const saved = useSavedPlaybackPosition(video.id);
    const localizedRawThumb = resolveLocalizedThumbnail(
      video.thumbnailUrl,
      video.localizedThumbnails,
      language
    );
    const resolvedThumb = useMediaUrl(localizedRawThumb);
    const thumbSrc = safeMediaUrl(resolvedThumb, localizedRawThumb);
    const [menuOpen, setMenuOpen] = useState(false);

    const progressPercent = saved
      ? saved.completed
        ? 100
        : Math.round(Math.min(100, Math.max(0, saved.progress * 100)))
      : 0;
    const commentCount =
      typeof video.commentsCount === 'number' && video.commentsCount > 0
        ? video.commentsCount
        : Math.max(1, Math.round((video.views || 0) * 0.00001));

    return (
      <div className="relative flex items-stretch gap-3 py-2.5 px-0.5 hover:bg-white/[0.03] rounded-xl transition-colors group">
        <button
          type="button"
          data-sfx="navigation"
          onClick={() => onSelect(video.id)}
          className="relative w-36 sm:w-40 aspect-video rounded-xl overflow-hidden bg-slate-900 shrink-0 cursor-pointer"
        >
          {thumbSrc ? (
            <img
              src={thumbSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-slate-800/70 animate-pulse" />
          )}
          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white leading-none tabular-nums">
            {video.duration}
          </div>
          {progressPercent > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800/90 overflow-hidden">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-[#2596be] to-[#38bdf8]"
                style={{ transform: `scaleX(${Math.max(0, Math.min(1, progressPercent / 100))})` }}
              />
            </div>
          )}
        </button>

        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => onSelect(video.id)}
            className="text-left cursor-pointer min-w-0 space-y-1"
          >
            <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
              {video.title}
            </h4>
            <p className="text-[11px] text-slate-400 truncate">
              {video.timestamp || (tx(language, "1 day ago", "1 hari lalu"))}
            </p>
          </button>

          <div className="flex items-center justify-between gap-2 mt-1.5">
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => onSelect(video.id)}
              className="flex items-center flex-wrap gap-3 text-[11px] text-slate-400 font-medium cursor-pointer"
            >
              <span className="inline-flex items-center gap-1" title={tx(language, "Views", "Tayangan")}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-400 group-hover:text-[#38bdf8] transition-colors"
                >
                  <rect x="2" y="5" width="20" height="14" rx="3" />
                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
                </svg>
                <span className="tabular-nums">{formatCompactCount(video.views)}</span>
              </span>

              <span className="inline-flex items-center gap-1" title={tx(language, "Comments", "Komentar")}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-400 group-hover:text-[#38bdf8] transition-colors"
                >
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M7 17v4l4-4h7" />
                  <line x1="7" y1="8" x2="17" y2="8" />
                  <line x1="7" y1="11" x2="13" y2="11" />
                </svg>
                <span className="tabular-nums">{formatCompactCount(commentCount)}</span>
              </span>

              {saved && !saved.completed && saved.currentTime > 0 && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/35 text-[#38bdf8] text-[10px] font-bold">
                  <Clock className="w-2.5 h-2.5" />
                  <span>{formatPlaybackTime(saved.currentTime)}</span>
                </span>
              )}
              {saved?.completed && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
                  <Check className="w-2.5 h-2.5" />
                  <span>{tx(language, "Watched", "Selesai")}</span>
                </span>
              )}
            </button>

            <button
              type="button"
              data-sfx={menuOpen ? 'cancel' : 'regular'}
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((p) => !p);
              }}
              aria-label="More options"
              className="p-1.5 -mr-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="absolute right-2 bottom-9 z-30 w-40 rounded-xl bg-[#0e172b] border border-[#233457] shadow-2xl py-1 text-xs">
            <button
              type="button"
              data-sfx="none"
              onClick={() => {
                setMenuOpen(false);
                onSaveWatchLater(video.id);
              }}
              className="w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>{tx(language, "Watch later", "Tonton Nanti")}</span>
            </button>
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => {
                setMenuOpen(false);
                onNotInterested(video.id);
              }}
              className="w-full px-3 py-2 flex items-center gap-2 text-slate-300 hover:bg-white/10 text-left cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              <span>{tx(language, "Not interested", "Tidak tertarik")}</span>
            </button>
          </div>
        )}
      </div>
    );
  }
);

const WatchPageInner: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const reducedMotion = useAppReducedMotion();
  const {
    enableAmbient,
    enableParticles,
    maxDanmakuDensity,
    prefetchAllowed,
    prefetchNextVideoHead,
  } = usePerformance();
  const currentUser = authService.getCurrentUser();
  const { settings: userSettings } = useSettingsState();
  const netEnv = useMemo(() => getNetworkEnvironmentInfo(), [userSettings]);
  const effectiveQualityPolicy = useMemo(
    () => resolveEffectivePlaybackQuality(userSettings, netEnv),
    [userSettings, netEnv]
  );

  const initialPrefs = useMemo(() => loadPlayerPrefs(), []);

  // Tabs & Sheet state
  const [activeTab, setActiveTab] = useState<'about' | 'comments' | 'highlights'>('about');
  const [activeSheet, setActiveSheet] = useState<PlayerSheetId>(null);
  const [showDanmuComposer, setShowDanmuComposer] = useState(false);

  // Stage 15 States: Time Capsules, Voice Ducking, A/B Experiment, Highlights Reel
  const [timeCapsules, setTimeCapsules] = useState<TimeCapsulePublicDto[]>([]);
  const [voiceRemoteSpeaking, setVoiceRemoteSpeaking] = useState(false);
  const userBaseVolumeRef = useRef<number>(1);
  const [abExperiment, setAbExperiment] = useState<AbExperimentDoc | null>(null);
  const lastAbWatchFlushSecRef = useRef<number>(0);
  const [highlightConfig, setHighlightConfig] = useState<HighlightConfigDoc | null>(null);
  const [highlightEntries, setHighlightEntries] = useState<HighlightLeaderboardEntry[]>([]);
  const [highlightVotingOpen, setHighlightVotingOpen] = useState<boolean>(true);
  const [highlightReelQueue, setHighlightReelQueue] = useState<ClipDoc[]>([]);
  const [highlightReelIdx, setHighlightReelIdx] = useState<number>(-1);

  // Loaded DB video or Stage 1/2 fallback
  const [dbVideo, setDbVideo] = useState<VideoItem | null>(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState<boolean>(true);
  const [channelDoc, setChannelDoc] = useState<ChannelDoc | null>(null);
  const [tracks, setTracks] = useState<TrackDoc[]>([]);
  const [chapters, setChapters] = useState<ChapterDoc[]>([]);
  const [danmakuList, setDanmakuList] = useState<DanmakuDoc[]>([]);
  const [comments, setComments] = useState<CommentDoc[]>([]);
  const [commentReactions, setCommentReactions] = useState<Record<string, 'like' | 'dislike'>>({});
  const [relatedVideos, setRelatedVideos] = useState<VideoItem[]>([]);
  const [seriesName, setSeriesName] = useState<string>('');
  const [seriesVideos, setSeriesVideos] = useState<VideoItem[]>([]);

  // Active Track selectors & Player Configuration
  const [selectedVideoTrackId, setSelectedVideoTrackId] = useState<string>('default');

  // Strictly independent Subtitle state: 'off' | 'demo' | 'ai'
  const [subtitleMode, setSubtitleMode] = useState<'off' | 'demo' | 'ai'>(() => {
    if (initialPrefs.subtitleMode === 'off' || initialPrefs.subtitleMode === 'demo' || initialPrefs.subtitleMode === 'ai') {
      return initialPrefs.subtitleMode;
    }
    if (initialPrefs.subtitlesEnabled) return 'ai';
    return userSettings.advanced.subtitlesAutoEnable ? 'demo' : 'off';
  });
  const [selectedDemoSubtitleId, setSelectedDemoSubtitleId] = useState<string>('');
  const [selectedAiSubtitleLangCode, setSelectedAiSubtitleLangCode] = useState<string>(
    initialPrefs.selectedSubtitleLangCode || language
  );
  const [bilingualSubtitles, setBilingualSubtitles] = useState<boolean>(
    initialPrefs.bilingualSubtitles !== undefined
      ? Boolean(initialPrefs.bilingualSubtitles)
      : Boolean(userSettings.advanced.subtitleBilingualDefault)
  );
  const [largeSubtitles, setLargeSubtitles] = useState<boolean>(
    initialPrefs.largeSubtitles !== undefined
      ? Boolean(initialPrefs.largeSubtitles)
      : Number(userSettings.advanced.subtitleFontSizePercent || 100) >= 125
  );

  // Strictly independent Dubbing state: 'off' | 'demo' | 'ai'
  const [dubbingMode, setDubbingMode] = useState<'off' | 'demo' | 'ai'>('off');
  const [selectedDemoAudioTrackId, setSelectedDemoAudioTrackId] = useState<string>('');
  const [selectedAiDubLangCode, setSelectedAiDubLangCode] = useState<string>(language);

  const [playbackRate, setPlaybackRate] = useState<number>(
    typeof initialPrefs.playbackRate === 'number'
      ? clampPlaybackSpeed(initialPrefs.playbackRate)
      : clampPlaybackSpeed(userSettings.advanced.defaultPlaybackSpeed || 1.0)
  );
  const [autoPlayNext, setAutoPlayNext] = useState<boolean>(
    userSettings.playback.autoplayNextVideo ?? (initialPrefs.autoPlayNext !== undefined ? initialPrefs.autoPlayNext : true)
  );
  const [loopMode, setLoopMode] = useState<LoopMode>(
    initialPrefs.loopMode ||
      (userSettings.advanced.loopDefault === 'single'
        ? 'single'
        : userSettings.advanced.loopDefault === 'playlist'
          ? 'list'
          : 'none')
  );
  const [timerRemainingSec, setTimerRemainingSec] = useState<number | null>(null);
  const [pauseAtEndOfEpisode, setPauseAtEndOfEpisode] = useState<boolean>(false);
  const [activeTimerPreset, setActiveTimerPreset] = useState<'off' | '15' | '30' | '60' | 'end' | 'custom'>('off');
  const [backgroundPlay, setBackgroundPlay] = useState<boolean>(
    initialPrefs.backgroundPlay !== undefined
      ? Boolean(initialPrefs.backgroundPlay)
      : Boolean(userSettings.advanced.backgroundPlayback)
  );
  const [audioMode, setAudioMode] = useState<boolean>(() => Boolean(userSettings.advanced.audioOnlyMode));
  const [mirrorFlip, setMirrorFlip] = useState<boolean>(Boolean(initialPrefs.mirrorFlip));
  const [aspectRatio, setAspectRatio] = useState<AspectRatioMode>(
    userSettings.playback.zoomToFitScreen ? 'fill' : (initialPrefs.aspectRatio || 'fit')
  );
  const [colorFilter, setColorFilter] = useState<ColorFilterMode>(initialPrefs.colorFilter || 'none');
  const [audioFxPreset, setAudioFxPreset] = useState<AudioFxPreset>(
    initialPrefs.audioFxPreset || 'standard'
  );

  const [danmuConfig, setDanmuConfig] = useState<DanmuConfig>(
    initialPrefs.danmuConfig || {
      enabled: userSettings.advanced.danmakuDefaultEnabled ?? true,
      opacity: Math.round((userSettings.advanced.danmakuOpacity ?? 0.85) * 100),
      fontSize: 'medium',
      speed: userSettings.advanced.danmakuSpeed || 'normal',
      area: 'half',
    }
  );
  const [editPlayerConfig, setEditPlayerConfig] = useState<EditPlayerConfig>(() =>
    mergeEditPlayerConfig(initialPrefs.editPlayerConfig)
  );

  // Resolution / HDR / FPS capability detection state
  const [selectedResolution, setSelectedResolution] = useState<'auto' | ResolutionTier>('auto');
  const [selectedDynamicRange, setSelectedDynamicRange] = useState<DynamicRangeMode>('SDR');
  const [selectedFps, setSelectedFps] = useState<FpsOption>(30);
  const [detectedVideoFps, setDetectedVideoFps] = useState<number>(0);
  const [displayRefreshHz, setDisplayRefreshHz] = useState<number>(60);
  const [videoDimensions, setVideoDimensions] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  // Stage 9 Gamification Perks & Creator Summary
  const gProfile = useGamificationStore((s) => s.profile);
  const gInventory = useGamificationStore((s) => s.inventory);
  const incrementContinuousWatchMinute = useGamificationStore((s) => s.incrementContinuousWatchMinute);
  const userLevelCfg = useMemo(() => getLevelConfig(gProfile?.level ?? 0), [gProfile?.level]);

  const unlockedDanmuColors = useMemo(() => {
    return userLevelCfg.unlockedDanmuColors.length > 0
      ? userLevelCfg.unlockedDanmuColors
      : ['#ffffff', '#38bdf8'];
  }, [userLevelCfg]);

  const unlockedDanmuStyles = useMemo<DanmakuStyleId[]>(() => {
    const ownedStyles: DanmakuStyleId[] = gInventory
      .filter((inv) => inv.quantity > 0 && inv.itemId.startsWith('danmu_'))
      .map((inv): DanmakuStyleId => inv.itemId.replace(/^danmu_/, ''));
    return Array.from(new Set<DanmakuStyleId>([...userLevelCfg.unlockedDanmuStyles, ...ownedStyles]));
  }, [userLevelCfg, gInventory]);

  const displayedDanmuStyleOptions = useMemo(() => {
    const normLang = normalizeLanguage(language);
    const danmuCatalog = getLocaleCatalogs(normLang).danmuTreatments as Record<
      string,
      { name?: string }
    >;
    const localizedBase = DANMU_STYLE_OPTIONS.map((o) => {
      if (o.id === 'classic') {
        return {
          ...o,
          label: tx(language, 'Original', 'Klasik'),
          labelId: 'Klasik',
        };
      }
      return {
        ...o,
        label: danmuCatalog?.[o.id]?.name || o.label,
      };
    });
    const baseIds = new Set(DANMU_STYLE_OPTIONS.map((o) => o.id));
    const extraOptions = unlockedDanmuStyles
      .filter((styleId) => !baseIds.has(styleId))
      .map((styleId) => {
        const expanded = EXPANDED_DANMU_BY_TOKEN.get(styleId);
        const localized = expanded ? getLocalizedShopItemMeta(expanded, language) : null;
        return {
          id: styleId,
          label: (localized?.name || styleId).replace(/^Danmaku /, ''),
          labelId: expanded?.nameId?.replace(/^Danmaku /, '') || styleId,
        };
      });
    return [...localizedBase, ...extraOptions];
  }, [unlockedDanmuStyles, language]);

  // Danmaku, Subtitles & Offline
  const [danmakuInput, setDanmakuInput] = useState<string>('');
  const [danmakuColor, setDanmakuColor] = useState<string>('#38bdf8');
  const [danmakuStyle, setDanmakuStyle] = useState<DanmakuStyleId>('classic');
  const [danmakuIsSpoiler, setDanmakuIsSpoiler] = useState<boolean>(false);
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() => getSpoilerSettings());
  const [maxReachedSec, setMaxReachedSec] = useState<number>(0);
  const [revealAllDanmuSpoilers, setRevealAllDanmuSpoilers] = useState<boolean>(false);
  const [videoSpoilerRevealed, setVideoSpoilerRevealed] = useState<boolean>(false);
  const [dragMinimizeY, setDragMinimizeY] = useState<number>(0);
  const lastSpoilerSyncMsRef = useRef<number>(0);
  const [demoSubtitleCues, setDemoSubtitleCues] = useState<SubtitleCue[]>([]);
  const [aiBaseCues, setAiBaseCues] = useState<SubtitleCue[]>([]);
  const [translatedCueText, setTranslatedCueText] = useState<string>('');
  const [remoteCastStatus, setRemoteCastStatus] = useState<string>(
    tx(language, "Ready to scan for Remote Playback / external display.", "Siap memindai perangkat Remote Playback / layar eksternal.")
  );
  const [gestureHud, setGestureHud] = useState<{ label: string } | null>(null);
  const [offlineFallbackUrl, setOfflineFallbackUrl] = useState<string | undefined>(undefined);
  const [remoteFallbackUrl, setRemoteFallbackUrl] = useState<string | undefined>(undefined);
  const [isOfflineSaved, setIsOfflineSaved] = useState<boolean>(false);
  const [isDownloadingOffline, setIsDownloadingOffline] = useState<boolean>(false);

  // Sprite hover preview
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState<number>(0);

  // Notes per video
  const [notes, setNotes] = useState<VideoNote[]>([]);

  // Stage 7: Premiere waiting room, live chat, overlays & retention telemetry
  const [premiereNowMs, setPremiereNowMs] = useState<number>(() => Date.now());
  const [premiereChats, setPremiereChats] = useState<PremiereChatDoc[]>([]);
  const [heldPremiereChats, setHeldPremiereChats] = useState<PremiereChatDoc[]>([]);
  const [premiereChatInput, setPremiereChatInput] = useState('');
  const [sendingPremiereChat, setSendingPremiereChat] = useState(false);
  const [premiereCelebrationText, setPremiereCelebrationText] = useState<string | null>(null);
  const [dismissedCardIds, setDismissedCardIds] = useState<Record<string, boolean>>({});
  const [endScreenDismissed, setEndScreenDismissed] = useState(false);
  const [isVideoEndedState, setIsVideoEndedState] = useState(false);
  const [shareChatModalOpen, setShareChatModalOpen] = useState(false);
  const [hiddenUids, setHiddenUids] = useState<Set<string>>(() => new Set());
  const [partyEvent, setPartyEvent] = useState<CircleEventDoc | null>(null);
  const [cellularReminderDismissed, setCellularReminderDismissed] = useState(false);

  // Stage 10 Power Tools state
  const [activeClip, setActiveClip] = useState<ClipDoc | null>(null);
  const [clipModalOpen, setClipModalOpen] = useState(false);
  const [captureModalOpen, setCaptureModalOpen] = useState(false);
  const [communityMarkersOpen, setCommunityMarkersOpen] = useState(false);
  const [communitySuggestions, setCommunitySuggestions] = useState<CommunitySuggestionDoc[]>([]);
  const [channelPrefSaved, setChannelPrefSaved] = useState(false);
  const [dailyLimitBannerShown, setDailyLimitBannerShown] = useState(false);
  const bedtimeActive = useAppStore((s) => s.bedtimeActive);
  const setBedtimeActive = useAppStore((s) => s.setBedtimeActive);

  // Stage 11 Animation Platform Expansion state
  const [watchedEpisodeIds, setWatchedEpisodeIds] = useState<Set<string>>(() => new Set());
  const [stage11SeriesId, setStage11SeriesId] = useState<string | undefined>(undefined);
  const lastSeriesSyncMsRef = useRef<number>(0);
  const seriesWatchedNotifiedRef = useRef<Set<string>>(new Set());

  const [interactiveEvents, setInteractiveEvents] = useState<InteractiveEventDoc[]>([]);
  const [interactivePath, setInteractivePath] = useState<InteractivePathDoc | null>(null);
  const [answeredInteractiveIds, setAnsweredInteractiveIds] = useState<Set<string>>(() => new Set());
  const [activeInteractiveEvent, setActiveInteractiveEvent] = useState<InteractiveEventDoc | null>(null);
  const [showInteractivePathSummary, setShowInteractivePathSummary] = useState(false);
  const triggeredInteractiveIdsRef = useRef<Set<string>>(new Set());

  const [timelineReactions, setTimelineReactions] = useState<TimelineReactionDoc[]>([]);

  // Stage 14 Features: X-Ray, Lyrics & Karaoke, Reaction Duet, Study Mode & Line Loop
  const [xrayCards, setXrayCards] = useState<XRayCardDoc[]>([]);
  const [xrayDrawerOpen, setXrayDrawerOpen] = useState(false);
  const [lyricsModalOpen, setLyricsModalOpen] = useState(false);
  const [duetModalOpen, setDuetModalOpen] = useState(false);
  const [lineLoopRange, setLineLoopRange] = useState<{
    startSec: number;
    endSec: number;
    text?: string;
  } | null>(null);

  const [reportTarget, setReportTarget] = useState<{
    type: 'video' | 'track' | 'contribution';
    id: string;
    title: string;
  } | null>(null);

  // Stage 16: Share/Embed Modal & Feature 20 Accessibility Runtime
  const [shareEmbedModalOpen, setShareEmbedModalOpen] = useState(false);
  const [a11yPrefs, setA11yPrefs] = useState<SubtitleReadabilityPrefs>(() =>
    getSubtitleReadabilityPrefs()
  );
  const [signLangPipPos, setSignLangPipPos] = useState<{ xPct: number; yPct: number }>(() =>
    getSignLanguagePipPresetPosition(getSubtitleReadabilityPrefs().signLanguagePipCorner)
  );
  const [signLangPipActive, setSignLangPipActive] = useState<boolean>(
    () => getSubtitleReadabilityPrefs().signLanguagePipEnabled
  );
  const signPipVideoRef = useRef<HTMLVideoElement | null>(null);
  const attachSignPipVideoRef = useCallback((el: HTMLVideoElement | null) => {
    const prev = signPipVideoRef.current;
    if (prev && prev !== el) {
      releaseMediaElement(prev);
    }
    signPipVideoRef.current = el;
  }, []);
  const signDragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const [subtitleValidationNotice, setSubtitleValidationNotice] = useState<string | null>(null);
  const [playerAnnouncement, setPlayerAnnouncement] = useState<LiveAnnouncementEvent | null>(null);

  const announcePlayerState = useCallback(
    (key: string, text: string, politeness: 'polite' | 'assertive' = 'polite') => {
      setPlayerAnnouncement(
        (prev) => createPlayerAnnouncementIfNeeded({ key, text, politeness, previous: prev }) || prev
      );
    },
    []
  );

  useEffect(() => {
    const syncPrefs = () => {
      const latest = getSubtitleReadabilityPrefs();
      setA11yPrefs(latest);
      setSignLangPipPos(getSignLanguagePipPresetPosition(latest.signLanguagePipCorner));
    };
    window.addEventListener('kurotube_a11y_prefs_updated', syncPrefs);
    window.addEventListener('storage', syncPrefs);
    return () => {
      window.removeEventListener('kurotube_a11y_prefs_updated', syncPrefs);
      window.removeEventListener('storage', syncPrefs);
    };
  }, []);

  const retentionStatsRef = useRef<{
    watchedSec: number;
    maxReachedSec: number;
    lastTickMs: number;
    lastFlushMs: number;
  }>({ watchedSec: 0, maxReachedSec: 0, lastTickMs: 0, lastFlushMs: 0 });

  const fallbackVideo = useMemo(() => getPlayableVideoById(id, language), [id, language]);
  const activeVideo: VideoItem = useMemo(() => {
    if (dbVideo) return dbVideo;
    return {
      ...fallbackVideo,
      isShort: fallbackVideo.isShort,
    };
  }, [dbVideo, fallbackVideo]);

  useEffect(() => {
    if (gProfile?.equippedDanmakuColor && unlockedDanmuColors.includes(gProfile.equippedDanmakuColor)) {
      setDanmakuColor(gProfile.equippedDanmakuColor);
    } else if (!unlockedDanmuColors.includes(danmakuColor)) {
      setDanmakuColor(unlockedDanmuColors[0] || '#38bdf8');
    }
    if (gProfile?.equippedDanmakuStyleId && unlockedDanmuStyles.includes(gProfile.equippedDanmakuStyleId)) {
      setDanmakuStyle(gProfile.equippedDanmakuStyleId);
    }
  }, [gProfile?.equippedDanmakuColor, gProfile?.equippedDanmakuStyleId, unlockedDanmuColors, unlockedDanmuStyles]);

  const [searchParams, setSearchParams] = useSearchParams();
  const isPartyMode = searchParams.get('party') === '1';
  const partyEventId = searchParams.get('event') || '';
  const clipParamId = searchParams.get('clip') || '';

  const scheduledTimestampMs = activeVideo.scheduledAt ? new Date(activeVideo.scheduledAt).getTime() : 0;
  const isWaitingForPremiere =
    activeVideo.visibility === 'scheduled' &&
    scheduledTimestampMs > 0 &&
    premiereNowMs < scheduledTimestampMs &&
    currentUser?.id !== activeVideo.ownerUid;

  const isPremiereLiveWindow = Boolean(
    activeVideo.isPremiere ||
      (activeVideo.visibility === 'scheduled' && scheduledTimestampMs > 0) ||
      isPartyMode
  );

  // Persist player preferences whenever settings change
  useEffect(() => {
    try {
      const payload: PersistedPlayerPrefs = {
        playbackRate,
        autoPlayNext,
        loopMode,
        backgroundPlay,
        mirrorFlip,
        aspectRatio,
        colorFilter,
        audioFxPreset,
        danmuConfig,
        editPlayerConfig,
        subtitleMode,
        subtitlesEnabled: subtitleMode !== 'off',
        bilingualSubtitles,
        largeSubtitles,
        selectedSubtitleLangCode: selectedAiSubtitleLangCode,
      };
      localStorage.setItem(PLAYER_PREFS_KEY, JSON.stringify(payload));
    } catch {}
  }, [
    playbackRate,
    autoPlayNext,
    loopMode,
    backgroundPlay,
    mirrorFlip,
    aspectRatio,
    colorFilter,
    audioFxPreset,
    danmuConfig,
    editPlayerConfig,
    subtitleMode,
    bilingualSubtitles,
    largeSubtitles,
    selectedAiSubtitleLangCode,
  ]);

  useEffect(() => {
    measureDisplayRefreshHz().then(setDisplayRefreshHz).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    const vidId = id || fallbackVideo.id;
    setIsDetailsLoading(true);
    setDbVideo(null);
    setTracks([]);
    setChapters([]);
    setDanmakuList([]);
    setComments([]);
    setCommentReactions({});
    setSeriesVideos([]);
    setSeriesName('');
    setOfflineFallbackUrl(undefined);
    setRemoteFallbackUrl(undefined);
    setSelectedVideoTrackId('default');
    setSelectedDemoAudioTrackId('');
    setSelectedDemoSubtitleId('');
    setDubbingMode((prev) => (prev === 'demo' ? 'off' : prev));
    setActiveTab('about');
    setActiveSheet(null);
    setChannelPrefSaved(false);
    setWatchedEpisodeIds(new Set());
    setStage11SeriesId(undefined);
    setInteractiveEvents([]);
    setInteractivePath(null);
    setAnsweredInteractiveIds(new Set());
    setActiveInteractiveEvent(null);
    setShowInteractivePathSummary(false);
    triggeredInteractiveIdsRef.current = new Set();
    setTimelineReactions([]);
    setXrayCards([]);
    setLyricsModalOpen(false);
    setDuetModalOpen(false);
    setLineLoopRange(null);
    setReportTarget(null);
    setTimeCapsules([]);
    setHighlightReelQueue([]);
    setHighlightReelIdx(-1);
    setAbExperiment(null);
    lastAbWatchFlushSecRef.current = 0;

    getVideoNotes(vidId)
      .then((loaded) => {
        if (active) setNotes(loaded);
      })
      .catch(() => {
        if (active) setNotes([]);
      });

    getCommunitySuggestions(vidId)
      .then((sugs) => {
        if (active) setCommunitySuggestions(sugs);
      })
      .catch(() => {
        if (active) setCommunitySuggestions([]);
      });

    Promise.all([
      getVideoInteractiveEvents(vidId).catch(() => []),
      getUserInteractivePath(vidId).catch(() => null),
      getUserInteractiveResponsesForVideo(vidId).catch(() => ({})),
      getVideoTimelineReactions(vidId, 180).catch(() => ({ reactions: [], buckets: [], maxBucketCount: 1 })),
      getVideoXRayCards(vidId).catch(() => []),
      getTimeCapsulesForVideo(vidId).catch(() => []),
      getAbExperimentForVideo(vidId).catch(() => null),
    ]).then(([iEvents, iPath, iResponses, trx, xCards, capsules, abExp]) => {
      if (!active) return;
      setInteractiveEvents(iEvents);
      setInteractivePath(iPath);
      setAnsweredInteractiveIds(new Set(Object.keys(iResponses)));
      setTimelineReactions(trx.reactions);
      setXrayCards(xCards);
      setTimeCapsules(capsules);
      setAbExperiment(abExp && abExp.status === 'running' ? abExp : null);
    });

    try {
      const rawOffline = localStorage.getItem('kurotube_offline_downloads');
      const offlineList: OfflineVideoItem[] = rawOffline ? JSON.parse(rawOffline) : [];
      const savedOffline = Array.isArray(offlineList) ? offlineList.find((o) => o.id === vidId) : undefined;
      setIsOfflineSaved(Boolean(savedOffline));
      if (savedOffline?.videoUrl) {
        setOfflineFallbackUrl(savedOffline.videoUrl);
      }
    } catch {
      setIsOfflineSaved(false);
    }

    (async () => {
      try {
        const offlineBlob = await storageService.getBlob(`/offline/${vidId}`).catch(() => null);
        if (active && offlineBlob) {
          setIsOfflineSaved(true);
          setOfflineFallbackUrl(`idb:///offline/${vidId}`);
        }

        const details = await getVideoDetails(vidId);
        if (!active) return;
        let resolvedItem: VideoItem = fallbackVideo;
        if (details.video) {
          resolvedItem = toVideoItem(details.video, language);
          setDbVideo(resolvedItem);
          setChannelDoc(details.channel);
          setTracks(details.tracks);
          setChapters(details.chapters);
          let mergedDanmaku = details.danmaku;
          try {
            const guestRaw = localStorage.getItem(`kurotube_guest_danmaku_${vidId}`);
            if (guestRaw) {
              const guestItems: DanmakuDoc[] = JSON.parse(guestRaw);
              if (Array.isArray(guestItems) && guestItems.length > 0) {
                mergedDanmaku = [...details.danmaku, ...guestItems];
              }
            }
          } catch {}
          setDanmakuList(mergedDanmaku);
          setComments(details.comments);

          if (details.comments.length > 0) {
            getUserCommentReactions(details.comments.map((c) => c.id))
              .then((rx) => {
                if (active) setCommentReactions(rx);
              })
              .catch(() => {});
          }

          const defVid = details.tracks.find((t) => t.type === 'video' && t.isDefault);
          if (defVid) setSelectedVideoTrackId(defVid.id);
          const subTracksLoaded = details.tracks.filter((t) => t.type === 'subtitle');
          const defSub =
            (userSettings.advanced.sdhCaptionsPreferred
              ? subTracksLoaded.find((t) => t.accessibilityRole === 'sdh' && t.language === language) ||
                subTracksLoaded.find((t) => t.accessibilityRole === 'sdh')
              : undefined) ||
            subTracksLoaded.find((t) => t.language === language) ||
            subTracksLoaded.find((t) => t.isDefault) ||
            subTracksLoaded[0];
          if (defSub) {
            setSelectedDemoSubtitleId(defSub.id);
            if (userSettings.advanced.subtitlesAutoEnable) {
              setSubtitleMode('demo');
            }
          } else if (userSettings.advanced.subtitlesAutoEnable) {
            setSubtitleMode('ai');
          }

          if (userSettings.advanced.audioDescriptionPreferred) {
            const adTrack = details.tracks.find(
              (t) => t.type === 'audio' && t.accessibilityRole === 'audio_description'
            );
            if (adTrack) {
              setSelectedDemoAudioTrackId(adTrack.id);
              setDubbingMode('demo');
            }
          }

          if (
            userSettings.advanced.signLanguageOverlayPreferred &&
            details.tracks.some((t) => t.type === 'video' && t.accessibilityRole === 'sign_language')
          ) {
            setSignLangPipActive(true);
          }

          // F: Apply remembered per-channel preferences (speed, subtitle language, audio language)
          getChannelPlaybackPref(resolvedItem.channelId)
            .then((pref) => {
              if (!active || !pref) return;
              if (pref.speed) {
                const clamped = clampPlaybackSpeed(pref.speed);
                setPlaybackRate(clamped);
                if (videoRef.current) videoRef.current.playbackRate = clamped;
              }
              if (pref.subtitleLanguage) {
                const matchSub = details.tracks.find(
                  (t) => t.type === 'subtitle' && t.language?.toLowerCase() === pref.subtitleLanguage?.toLowerCase()
                );
                if (matchSub) {
                  setSelectedDemoSubtitleId(matchSub.id);
                  setSubtitleMode('demo');
                }
              }
              if (pref.audioLanguage) {
                const matchAud = details.tracks.find(
                  (t) => t.type === 'audio' && t.language?.toLowerCase() === pref.audioLanguage?.toLowerCase()
                );
                if (matchAud) {
                  setSelectedDemoAudioTrackId(matchAud.id);
                  setDubbingMode('demo');
                }
              }
            })
            .catch(() => {});
        } else {
          setChannelDoc(null);
        }
        recordVideoView(vidId).catch(() => {});

        const [allDb, seriesInfo, stage11Ctx] = await Promise.all([
          getPublicVideoDocs({ type: 'video' }),
          getSeriesVideosForWatch(resolvedItem, language).catch(() => ({
            seriesName: resolvedItem.category || 'Series',
            videos: [resolvedItem],
          })),
          getWatchPageSeriesContext(resolvedItem, language).catch(() => ({
            seriesName: '',
            seriesId: undefined,
            videos: [],
            watchedVideoIds: [],
          })),
        ]);
        if (!active) return;
        setSeriesName(stage11Ctx.seriesName || seriesInfo.seriesName);
        setSeriesVideos(stage11Ctx.videos.length > 0 ? stage11Ctx.videos : seriesInfo.videos);
        setStage11SeriesId(stage11Ctx.seriesId);
        if (stage11Ctx.watchedVideoIds.length > 0) {
          setWatchedEpisodeIds(new Set(stage11Ctx.watchedVideoIds));
        }

        const dbRelated = allDb.filter((d) => d.id !== vidId).slice(0, 12);
        if (dbRelated.length > 0) {
          setRelatedVideos(dbRelated.map((d) => toVideoItem(d, language)));
        } else {
          setRelatedVideos(getRelatedPlayableVideos(fallbackVideo.id, language));
        }
      } catch {
        if (active) setRelatedVideos(getRelatedPlayableVideos(fallbackVideo.id, language));
      } finally {
        if (active) setIsDetailsLoading(false);
      }
    })();

    return () => {
      active = false;
      stopAiDubbingSpeech();
    };
  }, [id, fallbackVideo.id, language]);

  const videoTracks = useMemo(() => tracks.filter((t) => t.type === 'video'), [tracks]);
  const signLanguageTrack = useMemo(
    () => videoTracks.find((t) => t.accessibilityRole === 'sign_language') || null,
    [videoTracks]
  );
  const audioTracks = useMemo(() => tracks.filter((t) => t.type === 'audio'), [tracks]);
  const subtitleTracks = useMemo(() => tracks.filter((t) => t.type === 'subtitle'), [tracks]);
  const lyricsTracks = useMemo(() => tracks.filter((t) => t.type === 'lyrics'), [tracks]);
  const canDuetActiveVideo = useMemo(() => canDuetVideo(activeVideo), [activeVideo]);

  const activeDemoAudioTrack = useMemo(
    () => audioTracks.find((t) => t.id === selectedDemoAudioTrackId) || null,
    [audioTracks, selectedDemoAudioTrackId]
  );
  const isAdAudioTrackActive =
    dubbingMode === 'demo' && activeDemoAudioTrack?.accessibilityRole === 'audio_description';
  const activeAudioSyncOffsetMs = dubbingMode === 'demo' ? activeDemoAudioTrack?.syncOffsetMs || 0 : 0;

  const rawVideoSrc = useMemo(() => {
    if (isDetailsLoading && !dbVideo) return undefined;
    const picked = videoTracks.find((t) => t.id === selectedVideoTrackId);
    return remoteFallbackUrl || picked?.srcUrl || activeVideo.videoUrl || offlineFallbackUrl || fallbackVideo.videoUrl;
  }, [isDetailsLoading, dbVideo, videoTracks, selectedVideoTrackId, remoteFallbackUrl, activeVideo.videoUrl, offlineFallbackUrl, fallbackVideo.videoUrl]);

  const rawAudioSrc = useMemo(() => {
    if (dubbingMode !== 'demo' || !selectedDemoAudioTrackId) return undefined;
    return audioTracks.find((t) => t.id === selectedDemoAudioTrackId)?.srcUrl;
  }, [dubbingMode, audioTracks, selectedDemoAudioTrackId]);

  const rawDemoSubSrc = useMemo(() => {
    if (!selectedDemoSubtitleId) return undefined;
    return subtitleTracks.find((t) => t.id === selectedDemoSubtitleId)?.srcUrl;
  }, [subtitleTracks, selectedDemoSubtitleId]);

  const rawAiBaseSubSrc = useMemo(() => {
    const base = subtitleTracks.find((t) => t.isDefault) || subtitleTracks[0];
    return base?.srcUrl;
  }, [subtitleTracks]);

  const subtitleDisplayLangCode = useMemo(() => {
    if (subtitleMode === 'demo') {
      return subtitleTracks.find((t) => t.id === selectedDemoSubtitleId)?.language || language;
    }
    if (subtitleMode === 'ai') {
      return selectedAiSubtitleLangCode;
    }
    return language;
  }, [subtitleMode, subtitleTracks, selectedDemoSubtitleId, selectedAiSubtitleLangCode, language]);

  const rawLocalizedActiveThumb = resolveLocalizedThumbnail(
    activeVideo.thumbnailUrl,
    activeVideo.localizedThumbnails,
    language
  );
  const resolvedVideoSrc = useMediaUrl(rawVideoSrc);
  const resolvedSignVideoSrc = useMediaUrl(signLanguageTrack?.srcUrl);
  const resolvedThumbSrc = useMediaUrl(rawLocalizedActiveThumb);
  const resolvedAvatarSrc = useMediaUrl(activeVideo.channelAvatar);
  const resolvedSpriteSrc = useMediaUrl(activeVideo.spriteUrl);
  const resolvedAudioSrc = useMediaUrl(rawAudioSrc);
  const resolvedDemoSubSrc = useMediaUrl(rawDemoSubSrc);
  const resolvedAiBaseSubSrc = useMediaUrl(rawAiBaseSubSrc);

  const videoSrc = remoteFallbackUrl || safeMediaUrl(resolvedVideoSrc, rawVideoSrc);
  const signVideoSrc = safeMediaUrl(resolvedSignVideoSrc, signLanguageTrack?.srcUrl);
  const thumbSrc = safeMediaUrl(resolvedThumbSrc, rawLocalizedActiveThumb);
  const spriteSrc = safeMediaUrl(resolvedSpriteSrc, activeVideo.spriteUrl);
  const audioSrc = safeMediaUrl(resolvedAudioSrc, rawAudioSrc);
  const demoSubSrc = safeMediaUrl(resolvedDemoSubSrc, rawDemoSubSrc);
  const aiBaseSubSrc = safeMediaUrl(resolvedAiBaseSubSrc, rawAiBaseSubSrc);

  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    const prev = videoRef.current;
    if (prev && prev !== el) {
      releaseMediaElement(prev);
    }
    videoRef.current = el;
  }, []);
  const renderCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dubAudioRef = useRef<HTMLAudioElement | null>(null);
  const attachDubAudioRef = useCallback((el: HTMLAudioElement | null) => {
    const prev = dubAudioRef.current;
    if (prev && prev !== el) {
      releaseMediaElement(prev);
    }
    dubAudioRef.current = el;
  }, []);
  const pendingTrackRestoreRef = useRef<{ time: number; wasPlaying: boolean; rate: number } | null>(null);
  const hasManualFpsRef = useRef<boolean>(false);
  const lastSpokenCueKeyRef = useRef<string>('');
  const gestureStartRef = useRef<{
    x: number;
    y: number;
    timeMs: number;
    videoTime: number;
    swiped: boolean;
    axis: 'none' | 'seek' | 'brightness' | 'volume' | 'minimize';
    startVal: number;
    longPressed: boolean;
    preBoostRate: number;
  } | null>(null);
  const touchPinchRef = useRef<{
    active: boolean;
    startDist: number;
    startAngle: number;
    startScale: number;
    startRotate: number;
    startTime: number;
    moved: boolean;
  }>({
    active: false,
    startDist: 0,
    startAngle: 0,
    startScale: 1,
    startRotate: 0,
    startTime: 0,
    moved: false,
  });
  const lastTwoFingerTapRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const mediaSourceVideoElRef = useRef<HTMLVideoElement | null>(null);
  const audioFiltersRef = useRef<{
    comp?: DynamicsCompressorNode;
    bands?: BiquadFilterNode[];
    low?: BiquadFilterNode;
    mid?: BiquadFilterNode;
    high?: BiquadFilterNode;
    gain?: GainNode;
  }>({});
  const longPressTimerRef = useRef<number | null>(null);
  const singleTapTimerRef = useRef<number | null>(null);
  const lastTapRef = useRef<{ time: number; xPct: number } | null>(null);
  const hudTimeoutRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 390,
    h: typeof window !== 'undefined' ? window.innerHeight : 844,
  }));
  const isCompactLandscapeViewport = viewportSize.w > viewportSize.h && viewportSize.h <= 560;
  const [isFullscreen, setIsFullscreen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > window.innerHeight && window.innerHeight <= 560 : false
  );
  const [isTheater, setIsTheater] = useState(false);
  const manualExitLandscapeRef = useRef<boolean>(false);
  const lockedViaButtonRef = useRef<boolean>(false);
  const autoStartPlaybackRef = useRef<boolean>(false);
  const [isPipMode, setIsPipMode] = useState(false);
  const [isScreenLocked, setIsScreenLocked] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [landscapeDanmuFocused, setLandscapeDanmuFocused] = useState(false);
  const [hudActivityCounter, setHudActivityCounter] = useState(0);
  const bumpHudInteraction = useCallback(() => {
    setHudActivityCounter((c) => c + 1);
  }, []);
  const [pinchScale, setPinchScale] = useState(1);
  const [pinchRotateDeg, setPinchRotateDeg] = useState(0);
  const [brightnessLevel, setBrightnessLevel] = useState<number>(() => {
    try {
      const b = window.AndroidPlayer?.getScreenBrightness?.();
      if (typeof b === 'number' && b > 0) return Math.min(1, Math.max(0.2, b));
    } catch {}
    return 1.0;
  });
  const [playerBoxSize, setPlayerBoxSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [canvasTainted, setCanvasTainted] = useState(false);
  const [selectedDanmuItem, setSelectedDanmuItem] = useState<DanmakuDoc | null>(null);
  const [likedDanmuIds, setLikedDanmuIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('kurotube_liked_danmu');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [showResumeBanner, setShowResumeBanner] = useState(false);
  const [reaction, setReaction] = useState<'like' | 'dislike' | null>(null);
  const [likesCount, setLikesCount] = useState<number>(activeVideo.likesCount || 0);
  const [dislikesCount, setDislikesCount] = useState<number>(activeVideo.dislikesCount || 0);
  const [isSavedLater, setIsSavedLater] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);

  const sourceCapabilities = useMemo(
    () =>
      evaluateSourceCapabilities({
        videoEl: videoRef.current,
        video: activeVideo,
        videoTracks,
        selectedVideoTrack: videoTracks.find((t) => t.id === selectedVideoTrackId),
        detectedVideoFps,
        displayRefreshHz,
      }),
    [activeVideo, videoTracks, selectedVideoTrackId, detectedVideoFps, displayRefreshHz, videoDimensions]
  );

  // Episodes list (real Series/Playlist episodes when available, else active + related)
  const episodesList = useMemo(
    () => (seriesVideos.length > 0 ? seriesVideos : [activeVideo, ...relatedVideos]),
    [seriesVideos, activeVideo, relatedVideos]
  );
  const currentEpisodeIndex = useMemo(
    () => episodesList.findIndex((e) => e.id === activeVideo.id),
    [episodesList, activeVideo.id]
  );
  const currentEpisodeNumber = currentEpisodeIndex >= 0 ? currentEpisodeIndex + 1 : 1;
  const nextEpisode = useMemo(() => {
    if (episodesList.length <= 1) return relatedVideos[0];
    if (currentEpisodeIndex >= 0 && currentEpisodeIndex + 1 < episodesList.length) {
      return episodesList[currentEpisodeIndex + 1];
    }
    if (loopMode === 'list') return episodesList[0];
    return relatedVideos[0];
  }, [episodesList, currentEpisodeIndex, loopMode, relatedVideos]);

  // Stage 13: Subscribe Spoiler settings, load monotonic progress & community mood stats, restore Miniplayer handoff
  useEffect(() => subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings())), []);

  const [subtitleOffsetPx, setSubtitleOffsetPx] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('kurotube_sub_offset_px'));
      return Number.isFinite(saved) ? Math.max(-140, Math.min(40, saved)) : 0;
    } catch {
      return 0;
    }
  });
  const subDragStartRef = useRef<{ startY: number; startOffset: number; moved: boolean } | null>(null);
  const [subtitleFeedbackCue, setSubtitleFeedbackCue] = useState<string | null>(null);
  const [subtitleFeedbackNote, setSubtitleFeedbackNote] = useState('');
  const [subtitleFeedbackSending, setSubtitleFeedbackSending] = useState(false);
  const explicitlyMinimizedRef = useRef<boolean>(false);
  const latestPlaybackSnapshotRef = useRef<{
    video: VideoItem;
    currentTime: number;
    playbackRate: number;
    isPlaying: boolean;
    mediaSrc?: string;
    thumbSrc?: string;
  } | null>(null);

  useEffect(() => {
    setRevealAllDanmuSpoilers(false);
    setVideoSpoilerRevealed(false);
    setDanmakuIsSpoiler(false);
    setDragMinimizeY(0);
    explicitlyMinimizedRef.current = false;
    let active = true;
    getMonotonicProgressSec(activeVideo.id)
      .then((sec) => {
        if (active) setMaxReachedSec(sec);
      })
      .catch(() => {});

    const miniSession = useMiniplayerStore.getState().consumeMiniplayerForVideo(activeVideo.id);
    if (miniSession) {
      pendingTrackRestoreRef.current = {
        time: miniSession.currentTime,
        wasPlaying: miniSession.isPlaying,
        rate: miniSession.playbackRate,
      };
      setPlaybackRate(clampPlaybackSpeed(miniSession.playbackRate));
      if (miniSession.isPlaying) {
        autoStartPlaybackRef.current = true;
      }
    } else {
      const canAutoPlayNet =
        !netEnv.isMeteredCellular || Boolean(userSettings.playback.autoplayUnderMobileData);
      if (
        userSettings.playback.autoplayOnVideoPage &&
        canAutoPlayNet &&
        !effectiveQualityPolicy.shouldPromptBeforePlay
      ) {
        autoStartPlaybackRef.current = true;
      }
    }

    if (userSettings.playback.autoFullscreenOnVideoPage && !isFullscreen) {
      void enterFullscreen();
    }

    if (!userSettings.playback.rememberDanmuStatus) {
      setDanmuConfig((prev) => ({
        ...prev,
        enabled: userSettings.advanced.danmakuDefaultEnabled,
      }));
    }

    return () => {
      active = false;
    };
  }, [activeVideo.id]);

  // Stage 13: Bounded prefetch for next episode / related video
  useEffect(() => {
    if (!prefetchAllowed || !nextEpisode) return;
    prefetchNextVideoHead(nextEpisode.id, nextEpisode.videoUrl);
  }, [prefetchAllowed, nextEpisode, prefetchNextVideoHead]);

  // Stage 13: Shared-element FLIP animation on video mount
  useLayoutEffect(() => {
    const el = playerContainerRef.current;
    if (!el || reducedMotion || isFullscreen) return;
    const fromRect = consumeFlipRect(activeVideo.id);
    if (!fromRect) return;
    const toRect = el.getBoundingClientRect();
    if (toRect.width <= 0 || toRect.height <= 0) return;
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;
    const sx = Math.max(0.2, Math.min(1.5, fromRect.width / toRect.width));
    const sy = Math.max(0.2, Math.min(1.5, fromRect.height / toRect.height));

    el.style.transformOrigin = 'top left';
    el.style.willChange = 'transform';
    el.style.transition = 'none';
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;

    const raf = window.requestAnimationFrame(() => {
      el.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
    });

    const cleanup = () => {
      el.style.transition = '';
      el.style.transform = '';
      el.style.transformOrigin = '';
      el.style.willChange = '';
    };
    const timer = window.setTimeout(cleanup, 360);
    el.addEventListener('transitionend', cleanup, { once: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      el.removeEventListener('transitionend', cleanup);
    };
  }, [activeVideo.id, reducedMotion, isFullscreen]);

  const minimizeToMiniplayer = useCallback(() => {
    explicitlyMinimizedRef.current = true;
    const vEl = videoRef.current;
    const cur = vEl ? vEl.currentTime : 0;
    const wasPlaying = vEl ? !vEl.paused && !vEl.ended : isPlaying;
    try {
      vEl?.pause();
    } catch {}
    try {
      dubAudioRef.current?.pause();
    } catch {}
    stopAiDubbingSpeech();
    useMiniplayerStore.getState().openMiniplayer({
      video: activeVideo,
      currentTime: cur,
      playbackRate,
      isPlaying: wasPlaying,
      mediaSrc: videoSrc,
      thumbSrc,
    });
    soundManager.playCancel();
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [activeVideo, isPlaying, playbackRate, videoSrc, thumbSrc, navigate]);

  // Sync active playback state to AndroidPlayer for External Auto-PiP & auto-engage Internal Auto-PiP on leave
  useEffect(() => {
    latestPlaybackSnapshotRef.current = {
      video: activeVideo,
      currentTime: videoRef.current?.currentTime || 0,
      playbackRate,
      isPlaying,
      mediaSrc: videoSrc,
      thumbSrc,
    };
    try {
      window.AndroidPlayer?.setActivePlaybackState?.(isPlaying);
    } catch {}
  }, [activeVideo, playbackRate, isPlaying, videoSrc, thumbSrc]);

  useEffect(() => {
    return () => {
      try {
        window.AndroidPlayer?.setActivePlaybackState?.(false);
      } catch {}
      const snap = latestPlaybackSnapshotRef.current;
      if (
        !explicitlyMinimizedRef.current &&
        snap?.isPlaying &&
        userSettings.playback.pictureInPictureEnabled &&
        userSettings.playback.internalAutoPip
      ) {
        useMiniplayerStore.getState().openMiniplayer({
          video: snap.video,
          currentTime: snap.currentTime,
          playbackRate: snap.playbackRate,
          isPlaying: true,
          mediaSrc: snap.mediaSrc,
          thumbSrc: snap.thumbSrc,
        });
      }
    };
  }, [userSettings.playback.pictureInPictureEnabled, userSettings.playback.internalAutoPip]);

  useEffect(() => {
    setLikesCount(activeVideo.likesCount || 0);
    setDislikesCount(activeVideo.dislikesCount || 0);
    getUserReaction('video', activeVideo.id)
      .then((rx) => {
        if (rx) {
          setReaction(rx);
          return;
        }
        try {
          const raw = localStorage.getItem('kurotube_guest_reactions');
          const map = raw ? (JSON.parse(raw) as Record<string, 'like' | 'dislike'>) : {};
          const guestRx = map[activeVideo.id] || null;
          setReaction(guestRx);
          if (guestRx === 'like') {
            setLikesCount((cnt) => cnt + 1);
          } else if (guestRx === 'dislike') {
            setDislikesCount((cnt) => cnt + 1);
          }
        } catch {
          setReaction(null);
        }
      })
      .catch(() => {});
    isVideoInWatchLater(activeVideo.id)
      .then((saved) => {
        if (saved) {
          setIsSavedLater(true);
          return;
        }
        try {
          const raw = localStorage.getItem('kurotube_guest_watchlater');
          const list = raw ? (JSON.parse(raw) as string[]) : [];
          setIsSavedLater(Array.isArray(list) && list.includes(activeVideo.id));
        } catch {
          setIsSavedLater(false);
        }
      })
      .catch(() => {});
    const user = authService.getCurrentUser();
    if (user && activeVideo.channelId) {
      dataService
        .getDocument('subscriptions', `${user.id}_${activeVideo.channelId}`)
        .then((s) => setIsSubscribed(Boolean(s)))
        .catch(() => {});
    } else {
      setIsSubscribed(false);
    }
  }, [activeVideo.id, activeVideo.likesCount, activeVideo.dislikesCount, activeVideo.channelId]);

  const handleResumeCallback = useCallback((resumedTime: number) => {
    if (resumedTime > 0) setShowResumeBanner(true);
  }, []);

  const initialSeekTargetRef = useRef<{ videoId: string; sec: number } | null>(null);
  const rawTimeParam = searchParams.get('t') ?? searchParams.get('start');
  const parsedTimeParam = parseTimestampParam(rawTimeParam);
  const requestedInitialSeekSec = parsedTimeParam > 0 ? parsedTimeParam : null;

  useEffect(() => {
    if (!currentUser?.id) {
      setHiddenUids(new Set());
      return;
    }
    return subscribeSafetySets(currentUser.id, (sets) => {
      setHiddenUids(sets.hiddenUids);
    });
  }, [currentUser?.id]);

  useEffect(() => {
    if (!partyEventId) {
      setPartyEvent(null);
      return;
    }
    let active = true;
    dataService
      .getDocument<CircleEventDoc>('circle_events', partyEventId)
      .then((ev) => {
        if (active) setPartyEvent(ev || null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [partyEventId]);

  const {
    currentTime,
    duration,
    resumedFrom,
    savePosition,
    restartFromBeginning,
  } = usePlaybackPosition({
    videoId: activeVideo.id,
    videoRef,
    saveIntervalMs: 1000,
    minSaveSeconds: 0.5,
    completionThreshold: 0.90,
    autoRestore: true,
    onResume: handleResumeCallback,
  });

  const isHudBusy =
    activeSheet !== null ||
    isScrubbing ||
    landscapeDanmuFocused ||
    showDanmuComposer ||
    selectedDanmuItem !== null ||
    mediaError !== null ||
    isScreenLocked;

  // Sync canonical Playback & Accessibility settings (S07-01, S07-03, S08-07, S11-01)
  useEffect(() => {
    setAutoPlayNext(userSettings.playback.autoplayNextVideo);
  }, [userSettings.playback.autoplayNextVideo]);

  useEffect(() => {
    setAspectRatio(userSettings.playback.zoomToFitScreen ? 'fill' : 'fit');
  }, [userSettings.playback.zoomToFitScreen]);

  useEffect(() => {
    if (userSettings.accessibility.accessibilityPlayer) {
      setControlsVisible(true);
    }
  }, [userSettings.accessibility.accessibilityPlayer]);

  useEffect(() => {
    if (effectiveQualityPolicy.shouldPromptBeforePlay) {
      setActiveSheet('quality');
      addToast(
        tx(language, "Cellular network detected — choose playback quality.", "Jaringan seluler terdeteksi — pilih kualitas video sebelum memutar."),
        'info'
      );
    }
  }, [activeVideo.id, effectiveQualityPolicy.shouldPromptBeforePlay, addToast, language]);

  useEffect(() => {
    setCellularReminderDismissed(false);
  }, [activeVideo.id]);

  // Sync runtime Advanced Settings preferences dynamically
  useEffect(() => {
    setDanmuConfig((prev) => ({
      ...prev,
      enabled: userSettings.advanced.danmakuDefaultEnabled,
      opacity: Math.round((userSettings.advanced.danmakuOpacity ?? 0.85) * 100),
      speed: userSettings.advanced.danmakuSpeed || 'normal',
    }));
  }, [
    userSettings.advanced.danmakuDefaultEnabled,
    userSettings.advanced.danmakuOpacity,
    userSettings.advanced.danmakuSpeed,
  ]);

  useEffect(() => {
    setBackgroundPlay(Boolean(userSettings.advanced.backgroundPlayback));
  }, [userSettings.advanced.backgroundPlayback]);

  useEffect(() => {
    setAudioMode(Boolean(userSettings.advanced.audioOnlyMode));
  }, [userSettings.advanced.audioOnlyMode]);

  useEffect(() => {
    setBilingualSubtitles(Boolean(userSettings.advanced.subtitleBilingualDefault));
  }, [userSettings.advanced.subtitleBilingualDefault]);

  useEffect(() => {
    setLargeSubtitles(Number(userSettings.advanced.subtitleFontSizePercent || 100) >= 125);
  }, [userSettings.advanced.subtitleFontSizePercent]);

  // YouTube-style auto-hide HUD after inactivity while playing (honors Accessibility Player S11-01 + hidePlayerControlsDelay)
  useEffect(() => {
    const acc = userSettings.accessibility;
    if (acc.accessibilityPlayer && acc.hidePlayerControlsDelay === 'never') {
      setControlsVisible(true);
      return;
    }
    if (!controlsVisible || !isPlaying || isHudBusy) return;
    const delayMs = acc.accessibilityPlayer
      ? acc.hidePlayerControlsDelay === '5s'
        ? 5000
        : acc.hidePlayerControlsDelay === '10s'
          ? 10000
          : acc.hidePlayerControlsDelay === '30s'
            ? 30000
            : 3500
      : 3500;
    const t = window.setTimeout(() => setControlsVisible(false), delayMs);
    return () => window.clearTimeout(t);
  }, [
    controlsVisible,
    isPlaying,
    isHudBusy,
    hudActivityCounter,
    userSettings.accessibility.accessibilityPlayer,
    userSettings.accessibility.hidePlayerControlsDelay,
  ]);

  // Sync Bedtime Mode flag & load clip segment if ?clip=... is present
  useEffect(() => {
    setBedtimeActive(isBedtimeActiveNow(getWellbeingSettings()));
  }, [setBedtimeActive]);

  useEffect(() => {
    if (!clipParamId) {
      setActiveClip(null);
      return;
    }
    let active = true;
    getClipById(clipParamId)
      .then((c) => {
        if (!active) return;
        setActiveClip(c);
        if (c) {
          void incrementClipViews(c.id);
          if (videoRef.current) {
            try {
              videoRef.current.currentTime = c.startSec;
            } catch {}
          }
        }
      })
      .catch(() => {
        if (active) setActiveClip(null);
      });
    return () => {
      active = false;
    };
  }, [clipParamId]);

  // Stage 9: Record unique video view after 5s of active playback so watch_videos missions & badges advance on short videos too
  useEffect(() => {
    if (!isPlaying || !activeVideo?.id) return;
    const vid = activeVideo.id;
    const timer = window.setTimeout(() => {
      void recordGamificationAction('watch_video', { targetId: vid });
    }, 5_000);
    return () => window.clearTimeout(timer);
  }, [isPlaying, activeVideo?.id]);

  // Real-time 5s playback & screen-time sensor heartbeat + 15s retention/wellbeing flush
  useEffect(() => {
    setLivePlaybackActive(Boolean(isPlaying && activeVideo?.id), activeVideo?.title);
    if (!isPlaying || !activeVideo?.id) return;

    let elapsedSinceWellbeingSync = 0;
    let totalSessionWatchSec = 0;
    const vid = activeVideo;

    const flushRealWatchDelta = (deltaSec: number) => {
      if (deltaSec <= 0) return;
      const wbSettings = getWellbeingSettings();
      setBedtimeActive(isBedtimeActiveNow(wbSettings));
      void recordWatchRetentionSample(
        vid.id,
        totalSessionWatchSec,
        Math.max(totalSessionWatchSec, Math.round(currentTime || 0)),
        Math.max(1, Math.round(duration || vid.durationSeconds || 60)),
        'direct'
      );
      if (!vid.isDemo) {
        void recordRealWatchProgress({
          video: {
            id: vid.id,
            channelId: vid.channelId,
            channelName: vid.channelName,
            zone: vid.zone || vid.category || 'anime',
            isDemo: vid.isDemo,
          },
          deltaSec,
        }).then(() => {
          if (wbSettings.dailyLimitEnabled && !dailyLimitBannerShown) {
            void getWellbeingDashboardSummary(language).then((summary) => {
              if (summary.dailyLimitReached) {
                setDailyLimitBannerShown(true);
                addToast(
                  txf(language, "dailyLimitOfMinReachedMin", "Batas harian {dailyLimitMinutes} menit tercapai ({todayMinutes} menit hari ini). Pertimbangkan untuk beristirahat sejenak.", { dailyLimitMinutes: summary.dailyLimitMinutes, todayMinutes: summary.todayMinutes }),
                  'warning'
                );
              }
            });
          }
        });
      }
    };

    const fastTick = window.setInterval(() => {
      recordLivePlaybackSeconds(5);
      elapsedSinceWellbeingSync += 5;
      totalSessionWatchSec += 5;
      if (elapsedSinceWellbeingSync >= 15) {
        const delta = elapsedSinceWellbeingSync;
        elapsedSinceWellbeingSync = 0;
        flushRealWatchDelta(delta);
      }
    }, 5_000);

    const minuteInterval = window.setInterval(() => {
      const wbSettings = getWellbeingSettings();
      if (!isPremiereLiveWindow || userSettings.livestream.watchTimeXp) {
        void recordGamificationAction('watch_minute', { targetId: vid.id });
      }
      incrementContinuousWatchMinute(wbSettings.breakIntervalMinutes, wbSettings.breakReminderEnabled);
    }, 60_000);

    return () => {
      setLivePlaybackActive(false);
      window.clearInterval(fastTick);
      window.clearInterval(minuteInterval);
      if (elapsedSinceWellbeingSync > 0) {
        flushRealWatchDelta(elapsedSinceWellbeingSync);
      }
    };
  }, [
    isPlaying,
    activeVideo?.id,
    activeVideo?.title,
    activeVideo?.isDemo,
    activeVideo?.channelId,
    activeVideo?.channelName,
    activeVideo?.zone,
    activeVideo?.category,
    activeVideo?.durationSeconds,
    incrementContinuousWatchMinute,
    setBedtimeActive,
    dailyLimitBannerShown,
    addToast,
  ]);

  // Measure actual video FPS via requestVideoFrameCallback when available
  useEffect(() => {
    const el = videoRef.current as (HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: (now: number, meta: { presentedFrames: number; mediaTime: number }) => void) => number;
    }) | null;
    if (!el || typeof el.requestVideoFrameCallback !== 'function' || !isPlaying) return;

    let firstMediaTime = -1;
    let firstFrames = -1;
    let active = true;
    const sample = (_now: number, meta: { presentedFrames: number; mediaTime: number }) => {
      if (!active) return;
      if (firstMediaTime < 0) {
        firstMediaTime = meta.mediaTime;
        firstFrames = meta.presentedFrames;
      } else {
        const dt = meta.mediaTime - firstMediaTime;
        const df = meta.presentedFrames - firstFrames;
        if (dt >= 0.4 && df >= 5) {
          const estimated = Math.round(df / dt);
          if (estimated > 10 && estimated <= 240) {
            setDetectedVideoFps(estimated);
            if (!hasManualFpsRef.current) {
              setSelectedFps(snapToNearestFpsOption(estimated));
            }
          }
          return;
        }
      }
      el.requestVideoFrameCallback?.(sample);
    };
    el.requestVideoFrameCallback(sample);
    return () => {
      active = false;
    };
  }, [isPlaying, videoSrc]);

  // Sleep Timer countdown
  useEffect(() => {
    if (timerRemainingSec === null) return;
    if (timerRemainingSec <= 0) {
      videoRef.current?.pause();
      dubAudioRef.current?.pause();
      setTimerRemainingSec(null);
      setActiveTimerPreset('off');
      addToast(
        tx(language, "Sleep timer finished, playback paused.", "Timer tidur selesai, pemutaran dijeda."),
        'info'
      );
      return;
    }
    const timer = window.setInterval(() => {
      setTimerRemainingSec((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRemainingSec, addToast, language]);

  // Background Play & Media Session API + AndroidPlayer bridge (S03-19 Now Playing)
  const nowPlayingNotif = userSettings.notification.nowPlaying;
  useEffect(() => {
    try {
      window.AndroidPlayer?.setBackgroundPlayEnabled?.(backgroundPlay);
    } catch {}
    if (!backgroundPlay || !nowPlayingNotif || typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        try {
          navigator.mediaSession.metadata = null;
        } catch {}
      }
      return;
    }
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: activeVideo.title,
        artist: activeVideo.channelName,
        album: 'KuroTube',
      });
    } catch {}
  }, [backgroundPlay, nowPlayingNotif, activeVideo.title, activeVideo.channelName]);

  // Listen to native Android Picture-in-Picture state
  useEffect(() => {
    window.onAndroidPipChanged = (pip) => {
      setIsPipMode(Boolean(pip));
    };
    return () => {
      window.onAndroidPipChanged = undefined;
    };
  }, []);

  // Measure video stage box dynamically for crisp 16:9 / 4:3 aspect framing
  useEffect(() => {
    const node = playerContainerRef.current;
    if (!node) return;
    const syncBounds = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setPlayerBoxSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    syncBounds();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        setPlayerBoxSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, [isFullscreen]);

  // Real Kuro Audio FX + Loudness Normalization + 5-Band EQ via Web Audio API (for local / same-origin streams)
  useEffect(() => {
    const vEl = videoRef.current;
    if (!vEl || !videoSrc) return;
    const isSameOriginOrLocal =
      !videoSrc.startsWith('http') ||
      (typeof window !== 'undefined' && videoSrc.startsWith(window.location.origin));
    if (!isSameOriginOrLocal) return;
    const eqPreset = userSettings.advanced.audioEqualizerPreset || 'flat';
    const customBands = userSettings.advanced.audioEqualizerCustomBands || [0, 0, 0, 0, 0];
    const hasCustomEq = eqPreset !== 'flat' || customBands.some((v) => Number(v) !== 0);
    const hasNorm = Boolean(userSettings.advanced.audioNormalization);
    const hasHqAudio = userSettings.quality.audioQuality === 'higher';
    const isHighDynamic = userSettings.playback.audioDynamicMode === 'high_dynamic';
    if (
      audioFxPreset === 'standard' &&
      !hasCustomEq &&
      !hasNorm &&
      !hasHqAudio &&
      !isHighDynamic &&
      !mediaSourceRef.current
    ) {
      return;
    }

    const EQ_PRESETS: Record<string, number[]> = {
      flat: [0, 0, 0, 0, 0],
      anime_vocals: [-2, 1, 4, 3, 2],
      bass_boost: [6, 4, 0, -1, 1],
      concert: [3, 1, -1, 2, 4],
      night: [-3, 2, 3, 1, -2],
    };
    const EQ_FREQS = [60, 230, 910, 3600, 14000];

    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = acquireSharedAudioContext('watch-player');
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (mediaSourceVideoElRef.current !== vEl) {
        try {
          const srcNode = ctx.createMediaElementSource(vEl);
          const comp = ctx.createDynamicsCompressor();
          const bands = EQ_FREQS.map((freq) => {
            const b = ctx.createBiquadFilter();
            b.type = 'peaking';
            b.frequency.value = freq;
            b.Q.value = 1.0;
            return b;
          });

          const low = ctx.createBiquadFilter();
          low.type = 'lowshelf';
          low.frequency.value = 115;

          const mid = ctx.createBiquadFilter();
          mid.type = 'peaking';
          mid.frequency.value = 1900;
          mid.Q.value = 1.05;

          const high = ctx.createBiquadFilter();
          high.type = 'highshelf';
          high.frequency.value = 5500;

          const gain = ctx.createGain();
          gain.gain.value = 1.0;

          srcNode.connect(comp);
          let head: AudioNode = comp;
          for (const b of bands) {
            head.connect(b);
            head = b;
          }
          head.connect(low);
          low.connect(mid);
          mid.connect(high);
          high.connect(gain);
          gain.connect(ctx.destination);

          mediaSourceRef.current = srcNode;
          mediaSourceVideoElRef.current = vEl;
          audioFiltersRef.current = { comp, bands, low, mid, high, gain };
        } catch {
          return;
        }
      }

      const { comp, bands, low, mid, high, gain } = audioFiltersRef.current;
      if (!low || !mid || !high || !gain) return;
      const now = ctx.currentTime;

      if (comp) {
        if (isHighDynamic) {
          comp.threshold.setTargetAtTime(hasNorm ? -6 : 0, now, 0.05);
          comp.knee.setTargetAtTime(24, now, 0.05);
          comp.ratio.setTargetAtTime(hasNorm ? 2.2 : 1, now, 0.05);
          comp.attack.setTargetAtTime(0.008, now, 0.05);
          comp.release.setTargetAtTime(0.32, now, 0.05);
        } else {
          comp.threshold.setTargetAtTime(hasNorm ? -18 : -10, now, 0.05);
          comp.knee.setTargetAtTime(hasNorm ? 18 : 12, now, 0.05);
          comp.ratio.setTargetAtTime(hasNorm ? 4 : 2, now, 0.05);
          comp.attack.setTargetAtTime(0.004, now, 0.05);
          comp.release.setTargetAtTime(0.22, now, 0.05);
        }
      }

      const presetCurve = EQ_PRESETS[eqPreset] || EQ_PRESETS.flat;
      if (bands) {
        bands.forEach((b, idx) => {
          const sumDb = Math.max(-12, Math.min(12, (presetCurve[idx] || 0) + (Number(customBands[idx]) || 0)));
          b.gain.setTargetAtTime(sumDb, now, 0.05);
        });
      }

      const hqHighBoost = hasHqAudio ? 1.2 : 0;
      const dynGainOffset = isHighDynamic ? 0.04 : 0;
      switch (audioFxPreset) {
        case 'spatial':
          low.gain.setTargetAtTime(2.5, now, 0.05);
          mid.gain.setTargetAtTime(-1.5, now, 0.05);
          high.gain.setTargetAtTime(4.8 + hqHighBoost, now, 0.05);
          gain.gain.setTargetAtTime(1.06 + dynGainOffset, now, 0.05);
          break;
        case 'vocal':
          low.gain.setTargetAtTime(-2.5, now, 0.05);
          mid.gain.setTargetAtTime(5.5, now, 0.05);
          high.gain.setTargetAtTime(2.2 + hqHighBoost, now, 0.05);
          gain.gain.setTargetAtTime(1.04 + dynGainOffset, now, 0.05);
          break;
        case 'bass':
          low.gain.setTargetAtTime(8.0, now, 0.05);
          mid.gain.setTargetAtTime(1.2, now, 0.05);
          high.gain.setTargetAtTime(1.5 + hqHighBoost, now, 0.05);
          gain.gain.setTargetAtTime(1.0 + dynGainOffset, now, 0.05);
          break;
        default:
          low.gain.setTargetAtTime(0, now, 0.05);
          mid.gain.setTargetAtTime(0, now, 0.05);
          high.gain.setTargetAtTime(hqHighBoost, now, 0.05);
          gain.gain.setTargetAtTime(1.0 + dynGainOffset, now, 0.05);
          break;
      }
    } catch {}
  }, [
    audioFxPreset,
    userSettings.advanced.audioNormalization,
    userSettings.advanced.audioEqualizerPreset,
    userSettings.advanced.audioEqualizerCustomBands,
    userSettings.playback.audioDynamicMode,
    userSettings.quality.audioQuality,
    videoSrc,
    activeVideo.id,
    isPlaying,
  ]);

  useEffect(() => {
    return () => {
      try {
        mediaSourceRef.current?.disconnect();
        audioFiltersRef.current.gain?.disconnect();
      } catch {}
      if (audioCtxRef.current) {
        audioCtxRef.current = null;
        releaseSharedAudioContext('watch-player');
      }
      mediaSourceRef.current = null;
      mediaSourceVideoElRef.current = null;
    };
  }, []);

  // Sync playbackRate cleanly
  const applyPlaybackRate = useCallback((rate: number) => {
    const safeRate = clampPlaybackSpeed(rate);
    setPlaybackRate(safeRate);
    if (videoRef.current) videoRef.current.playbackRate = safeRate;
    if (dubAudioRef.current) dubAudioRef.current.playbackRate = safeRate;
    if (signPipVideoRef.current) signPipVideoRef.current.playbackRate = safeRate;
  }, []);

  // Sync external dubbing / Audio Description track play/pause/rate
  useEffect(() => {
    const vEl = videoRef.current;
    const aEl = dubAudioRef.current;
    if (!vEl) return;

    if (!audioSrc || !aEl) {
      vEl.muted = false;
      return;
    }

    // Audio Description plays alongside ducked original audio; full dub mutes original track
    vEl.muted = !isAdAudioTrackActive;
    aEl.muted = false;
    aEl.loop = !isAdAudioTrackActive;
    aEl.playbackRate = playbackRate;
    if (isPlaying) {
      aEl.play().catch(() => {});
    } else {
      aEl.pause();
    }
  }, [audioSrc, isPlaying, playbackRate, isAdAudioTrackActive]);

  // Sync Sign Language PiP <video> playback with main video
  useEffect(() => {
    const sEl = signPipVideoRef.current;
    const vEl = videoRef.current;
    if (!sEl || !signLangPipActive || !signVideoSrc) return;
    sEl.muted = true;
    sEl.playbackRate = playbackRate;
    const offsetSec = (signLanguageTrack?.syncOffsetMs || 0) / 1000;
    if (vEl && Number.isFinite(vEl.currentTime)) {
      const target = Math.max(0, vEl.currentTime + offsetSec);
      if (Math.abs(sEl.currentTime - target) > 0.35) {
        try {
          sEl.currentTime = target;
        } catch {}
      }
    }
    if (isPlaying) {
      sEl.play().catch(() => {});
    } else {
      sEl.pause();
    }
  }, [signLangPipActive, signVideoSrc, isPlaying, playbackRate, signLanguageTrack?.syncOffsetMs]);

  // Keep native HTML5 <track> disabled because React subtitle overlay handles synchronized Demo & AI cues
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !el.textTracks) return;
    for (let i = 0; i < el.textTracks.length; i++) {
      el.textTracks[i].mode = 'disabled';
    }
  }, [subtitleMode, selectedDemoSubtitleId, demoSubSrc, videoSrc]);

  useEffect(() => {
    setIsPlaying(false);
    setIsBuffering(false);
    setMediaError(null);
    setRemoteFallbackUrl(undefined);
    pendingTrackRestoreRef.current = null;
    hasManualFpsRef.current = false;
    lastSpokenCueKeyRef.current = '';
    stopAiDubbingSpeech();
    setShowResumeBanner(false);
    setIsDescriptionExpanded(false);
    setPinchScale(1);
    setPinchRotateDeg(0);
    setCanvasTainted(false);
    setSelectedDanmuItem(null);
    setVideoDimensions({ w: 0, h: 0 });
    const initialFps = activeVideo.fps && activeVideo.fps > 0 ? activeVideo.fps : 0;
    setDetectedVideoFps(initialFps);
    setSelectedResolution('auto');
    setSelectedFps(snapToNearestFpsOption(initialFps || 30));
    mediaSourceRef.current = null;
    mediaSourceVideoElRef.current = null;
    setDismissedCardIds({});
    setEndScreenDismissed(false);
    setIsVideoEndedState(false);
    retentionStatsRef.current = { watchedSec: 0, maxReachedSec: 0, lastTickMs: 0, lastFlushMs: 0 };
  }, [activeVideo.id]);

  const premiereChatHydratedVideoRef = useRef<string | null>(null);
  const seenPremiereChatIdsRef = useRef<Set<string>>(new Set());

  // Premiere countdown + real premiere chat polling
  useEffect(() => {
    premiereChatHydratedVideoRef.current = null;
    seenPremiereChatIdsRef.current.clear();
    if (!isPremiereLiveWindow) {
      setPremiereChats([]);
      return;
    }
    let active = true;
    const myUid = authService.getCurrentUser()?.id;
    const loadChats = () => {
      getPremiereChats(activeVideo.id)
        .then((list) => {
          if (!active) return;
          if (premiereChatHydratedVideoRef.current !== activeVideo.id) {
            premiereChatHydratedVideoRef.current = activeVideo.id;
            seenPremiereChatIdsRef.current = new Set(list.map((m) => m.id));
          } else {
            const newlyIncoming = list.filter(
              (m) => !seenPremiereChatIdsRef.current.has(m.id) && m.authorUid !== myUid
            );
            list.forEach((m) => seenPremiereChatIdsRef.current.add(m.id));
            if (newlyIncoming.length > 0) {
              soundManager.playReceive();
            }
          }
          setPremiereChats(list);
        })
        .catch(() => {});
    };
    loadChats();
    const tick = window.setInterval(() => setPremiereNowMs(Date.now()), 1000);
    const poll = window.setInterval(loadChats, 3000);
    return () => {
      active = false;
      window.clearInterval(tick);
      window.clearInterval(poll);
    };
  }, [isPremiereLiveWindow, activeVideo.id]);

  useEffect(() => {
    if (activeVideo.fps && activeVideo.fps > 0) {
      setDetectedVideoFps(activeVideo.fps);
      if (!hasManualFpsRef.current) {
        setSelectedFps(snapToNearestFpsOption(activeVideo.fps));
      }
    }
  }, [activeVideo.id, activeVideo.fps]);

  useEffect(() => {
    if (!showResumeBanner) return;
    const timer = window.setTimeout(() => setShowResumeBanner(false), 5500);
    return () => window.clearTimeout(timer);
  }, [showResumeBanner]);

  useEffect(() => {
    const updateSize = () => {
      const vv = typeof window !== 'undefined' ? window.visualViewport : null;
      const w = Math.round(vv?.width || (typeof window !== 'undefined' ? window.innerWidth : 390));
      const h = Math.round(vv?.height || (typeof window !== 'undefined' ? window.innerHeight : 844));
      setViewportSize({ w, h });
      if (isFullscreen) {
        window.scrollTo(0, 0);
        if (typeof document !== 'undefined') {
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }
        window.requestAnimationFrame(() => {
          window.scrollTo(0, 0);
          if (typeof document !== 'undefined') {
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
          }
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    window.addEventListener('orientationchange', updateSize);
    window.visualViewport?.addEventListener('resize', updateSize);
    window.visualViewport?.addEventListener('scroll', updateSize);
    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', updateSize);
      window.visualViewport?.removeEventListener('resize', updateSize);
      window.visualViewport?.removeEventListener('scroll', updateSize);
    };
  }, [isFullscreen]);

  // Auto-enter horizontal player on physical landscape rotation; exit on rotate back unless user locked via Maximize button
  useEffect(() => {
    if (isCompactLandscapeViewport) {
      if (!isFullscreen && !manualExitLandscapeRef.current && !isWaitingForPremiere && !isPipMode) {
        setIsFullscreen(true);
        setControlsVisible(true);
        try {
          window.AndroidSplash?.setFullScreen?.(true);
        } catch {}
      }
    } else {
      manualExitLandscapeRef.current = false;
      if (isFullscreen && !lockedViaButtonRef.current && !document.fullscreenElement) {
        setIsFullscreen(false);
        setIsScreenLocked(false);
        setActiveSheet(null);
        setIsReportOpen(false);
        setIsPlaylistOpen(false);
        try {
          window.AndroidSplash?.setFullScreen?.(false);
          window.AndroidSplash?.setScreenOrientation?.(false);
        } catch {}
      }
    }
  }, [isCompactLandscapeViewport, isFullscreen, isWaitingForPremiere, isPipMode]);

  useLayoutEffect(() => {
    useAppStore.getState().setIsFullscreen(isFullscreen);
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    const body = document.body;
    if (isFullscreen) {
      const prevHtmlOverflow = html.style.overflow;
      const prevBodyOverflow = body.style.overflow;
      const prevHtmlOverscroll = html.style.overscrollBehavior;
      const prevBodyOverscroll = body.style.overscrollBehavior;
      html.classList.add('kuro-fullscreen');
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      html.style.overscrollBehavior = 'none';
      body.style.overscrollBehavior = 'none';
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
      html.scrollTop = 0;
      body.scrollTop = 0;
      return () => {
        html.classList.remove('kuro-fullscreen');
        html.style.overflow = prevHtmlOverflow;
        body.style.overflow = prevBodyOverflow;
        html.style.overscrollBehavior = prevHtmlOverscroll;
        body.style.overscrollBehavior = prevBodyOverscroll;
      };
    }
    html.classList.remove('kuro-fullscreen');
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      const isAndroidShell = Boolean(
        window.AndroidSplash?.isAvailable?.() || window.AndroidSplash?.hasNativeIntro?.()
      );
      if (isAndroidShell) return;
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs) {
        lockedViaButtonRef.current = false;
        setIsScreenLocked(false);
        setActiveSheet(null);
        try {
          window.AndroidSplash?.setFullScreen?.(false);
          window.AndroidSplash?.setScreenOrientation?.(false);
        } catch {}
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      try {
        window.AndroidSplash?.setFullScreen?.(false);
        window.AndroidSplash?.setScreenOrientation?.(false);
      } catch {}
    };
  }, []);

  const handleVideoTrackSwitch = useCallback(
    (nextTrackId: string) => {
      const el = videoRef.current;
      if (el) {
        pendingTrackRestoreRef.current = {
          time: Number.isFinite(el.currentTime) ? el.currentTime : 0,
          wasPlaying: !el.paused && !el.ended,
          rate: playbackRate,
        };
      }
      setRemoteFallbackUrl(undefined);
      setMediaError(null);
      setIsBuffering(true);
      setSelectedVideoTrackId(nextTrackId);
      const nextTrack = videoTracks.find((t) => t.id === nextTrackId);
      if (nextTrack?.fps && nextTrack.fps > 0) {
        setDetectedVideoFps(nextTrack.fps);
        if (!hasManualFpsRef.current) {
          setSelectedFps(snapToNearestFpsOption(nextTrack.fps));
        }
      }
    },
    [playbackRate, videoTracks]
  );

  const handleRetryVideoLoad = useCallback(() => {
    setMediaError(null);
    setRemoteFallbackUrl(undefined);
    setIsBuffering(true);
    if (rawVideoSrc && (rawVideoSrc.startsWith('idb://') || rawVideoSrc.startsWith('storage://'))) {
      invalidateResolvedUrlCache(rawVideoSrc.replace(/^idb:\/\//, '').replace(/^storage:\/\//, ''));
    }
    const el = videoRef.current;
    if (el) {
      try {
        el.load();
        el.play().catch(() => {});
      } catch {}
    }
  }, [rawVideoSrc]);

  const togglePlayPause = useCallback(async () => {
    const el = videoRef.current;
    if (!el || !videoSrc) return;
    try {
      setMediaError(null);
      if (el.paused || el.ended) {
        await el.play();
      } else {
        el.pause();
      }
    } catch {
      addToast(
        tx(language, "Tap Play to start playback", "Ketuk tombol Putar untuk memulai video"),
        'warning'
      );
    }
  }, [addToast, language, videoSrc]);

  const seekTo = useCallback(
    (targetTime: number) => {
      const el = videoRef.current;
      if (!el) return;
      const total = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : duration;
      const clamped = Math.max(0, total > 0 ? Math.min(total, targetTime) : targetTime);
      try {
        el.currentTime = clamped;
      } catch {}
      if (dubAudioRef.current && audioSrc) {
        try {
          const aDur =
            Number.isFinite(dubAudioRef.current.duration) && dubAudioRef.current.duration > 0
              ? dubAudioRef.current.duration
              : 0;
          dubAudioRef.current.currentTime = aDur > 0 ? clamped % aDur : 0;
        } catch {}
      }
      if (lineLoopRange && (clamped < lineLoopRange.startSec - 1 || clamped > lineLoopRange.endSec + 1)) {
        setLineLoopRange(null);
      }
      savePosition(clamped, total, true);
    },
    [duration, savePosition, audioSrc, lineLoopRange]
  );

  const handleScrubChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextTime = Number(e.target.value);
      if (Number.isFinite(nextTime)) seekTo(nextTime);
    },
    [seekTo]
  );

  const enterFullscreen = useCallback(async () => {
    const container = playerContainerRef.current;
    manualExitLandscapeRef.current = false;
    lockedViaButtonRef.current = true;
    setIsFullscreen(true);
    setControlsVisible(true);
    try {
      window.AndroidSplash?.setFullScreen?.(true);
      window.AndroidSplash?.setScreenOrientation?.(true);
    } catch {}
    const isAndroidShell = Boolean(
      window.AndroidSplash?.isAvailable?.() || window.AndroidSplash?.hasNativeIntro?.()
    );
    if (!isAndroidShell) {
      try {
        if (container && !document.fullscreenElement && container.requestFullscreen) {
          await container.requestFullscreen();
        }
      } catch {}
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    if (isCompactLandscapeViewport) {
      manualExitLandscapeRef.current = true;
    }
    lockedViaButtonRef.current = false;
    setIsFullscreen(false);
    setIsScreenLocked(false);
    setActiveSheet(null);
    setIsReportOpen(false);
    setIsPlaylistOpen(false);
    try {
      window.AndroidSplash?.setFullScreen?.(false);
      window.AndroidSplash?.setScreenOrientation?.(false);
    } catch {}
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {}
  }, [isCompactLandscapeViewport]);

  // S07-17 Gyroscope Rotation Listener with hysteresis
  useEffect(() => {
    if (!userSettings.playback.gyroscopeRotation || isScreenLocked || typeof window === 'undefined') {
      return;
    }
    let lastSwitchMs = 0;
    const onOrientation = (ev: DeviceOrientationEvent) => {
      const gamma = typeof ev.gamma === 'number' ? ev.gamma : null;
      const beta = typeof ev.beta === 'number' ? ev.beta : null;
      if (gamma === null || beta === null) return;
      const now = Date.now();
      if (now - lastSwitchMs < 900) return;
      const absG = Math.abs(gamma);
      const absB = Math.abs(beta);
      if (absG >= 55 && absB <= 42 && !isFullscreen && !lockedViaButtonRef.current) {
        lastSwitchMs = now;
        void enterFullscreen();
      } else if (absG <= 18 && absB >= 55 && isFullscreen && !lockedViaButtonRef.current) {
        lastSwitchMs = now;
        void exitFullscreen();
      }
    };
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, [userSettings.playback.gyroscopeRotation, isScreenLocked, isFullscreen, enterFullscreen, exitFullscreen]);

  // Handle Android hardware/gesture Back cleanly while in CSS horizontal fullscreen mode
  useEffect(() => {
    window.onAndroidFullscreenBack = () => {
      if (!isFullscreen) return false;
      if (isReportOpen) {
        setIsReportOpen(false);
        return true;
      }
      if (isPlaylistOpen) {
        setIsPlaylistOpen(false);
        return true;
      }
      if (activeSheet !== null) {
        setActiveSheet(null);
        return true;
      }
      if (isScreenLocked) {
        setControlsVisible(true);
        bumpHudInteraction();
        addToast(
          tx(language, "Screen locked. Tap lock to unlock.", "Layar terkunci. Ketuk gembok untuk membuka."),
          'info'
        );
        return true;
      }
      exitFullscreen();
      return true;
    };
    return () => {
      window.onAndroidFullscreenBack = undefined;
    };
  }, [isFullscreen, isReportOpen, isPlaylistOpen, activeSheet, isScreenLocked, exitFullscreen, bumpHudInteraction, addToast, language]);

  const handleTakeScreenshot = useCallback(() => {
    if (activeVideo.allowCapture === false) {
      addToast(
        tx(language, "Owner disabled captures for this video.", "Pemilik video menonaktifkan tangkapan layar untuk video ini."),
        'warning'
      );
      return;
    }
    setCaptureModalOpen(true);
  }, [activeVideo.allowCapture, addToast, language]);

  const mergedChapters = useMemo(
    () =>
      buildMergedVideoChapters({
        videoId: activeVideo.id,
        description: activeVideo.description || fallbackVideo.description,
        studioChapters: chapters,
        approvedCommunitySuggestions: communitySuggestions,
      }),
    [activeVideo.id, activeVideo.description, fallbackVideo.description, chapters, communitySuggestions]
  );

  const activeSkipMarker = useMemo(
    () =>
      communitySuggestions.find(
        (m) =>
          m.status === 'approved' &&
          (m.type === 'skip_intro' || m.type === 'skip_outro') &&
          currentTime >= m.startSec &&
          currentTime < (m.endSec || m.startSec + 10)
      ) || null,
    [communitySuggestions, currentTime]
  );

  const handleSaveChannelPref = useCallback(async () => {
    const activeAudioLang =
      dubbingMode === 'demo'
        ? audioTracks.find((t) => t.id === selectedDemoAudioTrackId)?.language
        : dubbingMode === 'ai'
          ? selectedAiDubLangCode
          : undefined;
    await saveChannelPlaybackPref({
      channelId: activeVideo.channelId,
      channelName: activeVideo.channelName,
      speed: playbackRate,
      subtitleLanguage: subtitleMode !== 'off' ? subtitleDisplayLangCode : undefined,
      audioLanguage: activeAudioLang,
    });
    setChannelPrefSaved(true);
    soundManager.playConfirm();
    addToast(
      txf(language, "playbackPreferencesRememberedFor", "Preferensi pemutaran diingat untuk {channelName}", { channelName: activeVideo.channelName }),
      'success'
    );
  }, [
    dubbingMode,
    audioTracks,
    selectedDemoAudioTrackId,
    selectedAiDubLangCode,
    activeVideo.channelId,
    activeVideo.channelName,
    playbackRate,
    subtitleMode,
    subtitleDisplayLangCode,
    addToast,
  ]);

  const handleTriggerPiP = useCallback(async () => {
    if (!userSettings.playback.pictureInPictureEnabled) {
      addToast(
        tx(language, "Picture-in-Picture is disabled in Playback Settings.", "Picture-in-Picture dinonaktifkan di Pengaturan Pemutaran."),
        'info'
      );
      return;
    }
    try {
      const enteredNative = window.AndroidPlayer?.enterPictureInPicture?.(
        videoDimensions.w || 16,
        videoDimensions.h || 9
      );
      if (enteredNative) {
        setActiveSheet(null);
        return;
      }
    } catch {}

    const el = videoRef.current as (HTMLVideoElement & { requestPictureInPicture?: () => Promise<any> }) | null;
    if (!el) return;
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture().catch(() => {});
      return;
    }
    if (typeof el.requestPictureInPicture === 'function') {
      try {
        await el.requestPictureInPicture();
        setActiveSheet(null);
        return;
      } catch {}
    }
    addToast(
      tx(language, "Picture-in-Picture unavailable", "Mode Picture-in-Picture tidak tersedia di perangkat ini"),
      'info'
    );
  }, [addToast, language, userSettings.playback.pictureInPictureEnabled, videoDimensions.w, videoDimensions.h]);

  // Desktop & Accessibility remappable keyboard shortcuts (B-02, S07-02, S11-01)
  useEffect(() => {
    const seekSeconds = Math.max(5, Math.min(60, Number(userSettings.playback.doubleTapSeekSeconds) || 10));
    const matchesKey = (binding: string | undefined, fallback: string, evKey: string) => {
      const target = (binding || fallback).toLowerCase();
      if (target === 'space' || target === ' ') return evKey === ' ' || evKey.toLowerCase() === 'spacebar';
      return evKey.toLowerCase() === target;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || el?.isContentEditable) return;

      const shortcutMap = new Map(
        (userSettings.advanced.keyboardShortcuts || []).map((b) => [b.action, b.key])
      );
      if (matchesKey(shortcutMap.get('play_pause'), 'k', e.key) || e.key === ' ') {
        e.preventDefault();
        void togglePlayPause();
        bumpHudInteraction();
      } else if (matchesKey(shortcutMap.get('seek_back'), 'ArrowLeft', e.key)) {
        e.preventDefault();
        seekTo((videoRef.current?.currentTime || 0) - seekSeconds);
        showTemporaryHud(`-${seekSeconds}s`);
      } else if (matchesKey(shortcutMap.get('seek_forward'), 'ArrowRight', e.key)) {
        e.preventDefault();
        seekTo((videoRef.current?.currentTime || 0) + seekSeconds);
        showTemporaryHud(`+${seekSeconds}s`);
      } else if (matchesKey(shortcutMap.get('mute'), 'm', e.key)) {
        e.preventDefault();
        const vEl = videoRef.current;
        if (vEl) {
          vEl.muted = !vEl.muted;
          showTemporaryHud(vEl.muted ? 'Muted' : 'Unmuted');
        }
      } else if (matchesKey(shortcutMap.get('fullscreen'), 'f', e.key)) {
        e.preventDefault();
        if (isFullscreen) void exitFullscreen();
        else void enterFullscreen();
      } else if (matchesKey(shortcutMap.get('theater'), 't', e.key)) {
        e.preventDefault();
        setIsTheater((prev) => {
          const next = !prev;
          showTemporaryHud(next ? (tx(language, "Theater Mode", "Mode Teater")) : (tx(language, "Default View", "Mode Standar")));
          return next;
        });
      } else if (matchesKey(shortcutMap.get('captions'), 'c', e.key)) {
        e.preventDefault();
        setSubtitleMode((prev) => (prev === 'off' ? (subtitleTracks.length > 0 ? 'demo' : 'ai') : 'off'));
      } else if (matchesKey(shortcutMap.get('danmaku'), 'd', e.key)) {
        e.preventDefault();
        setDanmuConfig((prev) => {
          const next = !prev.enabled;
          showTemporaryHud(next ? 'Danmaku ON' : 'Danmaku OFF');
          return { ...prev, enabled: next };
        });
      } else if (matchesKey(shortcutMap.get('pip'), 'i', e.key)) {
        e.preventDefault();
        void handleTriggerPiP();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    userSettings.advanced.keyboardShortcuts,
    userSettings.playback.doubleTapSeekSeconds,
    togglePlayPause,
    seekTo,
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
    subtitleTracks.length,
    bumpHudInteraction,
    handleTriggerPiP,
    language,
  ]);

  const handleTriggerCast = useCallback(() => {
    const vEl = videoRef.current as (HTMLVideoElement & {
      remote?: { state?: string; prompt?: () => Promise<void> };
      webkitShowPlaybackTargetPicker?: () => void;
    }) | null;
    if (vEl?.remote) {
      setRemoteCastStatus(
        txf(language, "remotePlaybackReadyTapBelowTo", "Remote Playback siap ({value1}). Tekan tombol di bawah untuk memilih perangkat.", { value1: vEl.remote.state || 'disconnected' })
      );
    } else if (typeof vEl?.webkitShowPlaybackTargetPicker === 'function') {
      setRemoteCastStatus(
        tx(language, "Browser wireless display picker available.", "Picker pemutaran nirkabel browser tersedia.")
      );
    } else {
      setRemoteCastStatus(
        tx(language, "This WebView does not expose native Remote Playback API. Copy the link below to open on a TV or external player.", "Browser WebView tidak mendukung Remote Playback API langsung. Salin tautan untuk memutar di perangkat TV / pemutar eksternal.")
      );
    }
    setActiveSheet('cast');
  }, [language]);

  const handleAttemptRemoteCast = useCallback(async () => {
    const vEl = videoRef.current as (HTMLVideoElement & {
      remote?: { prompt?: () => Promise<void> };
      webkitShowPlaybackTargetPicker?: () => void;
    }) | null;
    if (vEl?.remote?.prompt) {
      try {
        await vEl.remote.prompt();
        if (userSettings.notification.watchOnTv) {
          setRemoteCastStatus(
            tx(language, "Cast target prompt completed.", "Perangkat casting dipilih.")
          );
        }
        return;
      } catch (err: any) {
        setRemoteCastStatus(
          err?.message ||
            (tx(language, "No Cast devices found on current network.", "Tidak ada perangkat Cast terdeteksi pada jaringan saat ini."))
        );
        return;
      }
    }
    if (typeof vEl?.webkitShowPlaybackTargetPicker === 'function') {
      try {
        vEl.webkitShowPlaybackTargetPicker();
        return;
      } catch {}
    }
    addToast(
      tx(language, "No native Cast receiver available in this WebView.", "Perangkat WebView saat ini belum terhubung ke layar nirkabel."),
      'info'
    );
  }, [addToast, language]);

  const handleCopyLink = useCallback(async () => {
    const url = `${window.location.origin}/#/watch/${activeVideo.id}`;
    try {
      await navigator.clipboard?.writeText(url);
      soundManager.playConfirm();
      addToast(tx(language, "Link copied to clipboard", "Tautan disalin ke papan klip"), 'success');
      void recordGamificationAction('share_video', { targetId: activeVideo.id });
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = url;
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand('copy');
        soundManager.playConfirm();
        addToast(tx(language, "Link copied to clipboard", "Tautan disalin ke papan klip"), 'success');
        void recordGamificationAction('share_video', { targetId: activeVideo.id });
      } catch {
        addToast(url, 'info');
      }
      document.body.removeChild(tmp);
    }
  }, [activeVideo.id, addToast, language]);

  const handleShareSystem = useCallback(async () => {
    const url = `${window.location.origin}/#/watch/${activeVideo.id}`;
    try {
      const handled = window.AndroidPlayer?.shareVideoLink?.(activeVideo.title, url);
      if (handled) {
        soundManager.playConfirm();
        void recordGamificationAction('share_video', { targetId: activeVideo.id });
        return;
      }
    } catch {}
    if (navigator.share) {
      try {
        await navigator.share({ title: activeVideo.title, url });
        soundManager.playConfirm();
        void recordGamificationAction('share_video', { targetId: activeVideo.id });
        return;
      } catch {}
    }
    await handleCopyLink();
  }, [activeVideo.id, activeVideo.title, handleCopyLink]);

  const handleReaction = async (type: 'like' | 'dislike') => {
    try {
      const res = await toggleVideoReaction(activeVideo.id, type);
      if (res.reaction) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      setReaction(res.reaction);
      setLikesCount(res.likesCount);
      setDislikesCount(res.dislikesCount);
    } catch {
      const nextGuess = reaction === type ? null : type;
      if (nextGuess) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      setReaction((prev) => {
        const next = prev === type ? null : type;
        try {
          const raw = localStorage.getItem('kurotube_guest_reactions');
          const map = raw ? (JSON.parse(raw) as Record<string, 'like' | 'dislike'>) : {};
          if (next) map[activeVideo.id] = next;
          else delete map[activeVideo.id];
          localStorage.setItem('kurotube_guest_reactions', JSON.stringify(map));
        } catch {}
        setLikesCount((cnt) => {
          if (type === 'like') {
            return next === 'like' ? cnt + 1 : Math.max(0, cnt - 1);
          }
          if (prev === 'like') return Math.max(0, cnt - 1);
          return cnt;
        });
        setDislikesCount((cnt) => {
          if (type === 'dislike') {
            return next === 'dislike' ? cnt + 1 : Math.max(0, cnt - 1);
          }
          if (prev === 'dislike') return Math.max(0, cnt - 1);
          return cnt;
        });
        return next;
      });
    }
  };

  const refreshTimeCapsulesAndComments = useCallback(async () => {
    const [capsules, details] = await Promise.all([
      getTimeCapsulesForVideo(activeVideo.id).catch(() => []),
      getVideoDetails(activeVideo.id).catch(() => null),
    ]);
    setTimeCapsules(capsules);
    if (details) {
      setComments(details.comments);
    }
  }, [activeVideo.id]);

  const refreshHighlights = useCallback(async () => {
    const res = await getHighlightLeaderboard(activeVideo, {
      maxReachedSec,
      seriesId: stage11SeriesId,
      currentEpisodeIndex: currentEpisodeIndex >= 0 ? currentEpisodeIndex : undefined,
    }).catch(() => null);
    if (res) {
      setHighlightConfig(res.config);
      setHighlightVotingOpen(res.votingOpen);
      setHighlightEntries(res.entries);
    }
  }, [activeVideo, maxReachedSec, stage11SeriesId, currentEpisodeIndex]);

  useEffect(() => {
    void refreshHighlights();
  }, [refreshHighlights]);

  const handleScheduleTimeCapsule = async (
    text: string,
    localDateTimeStr: string,
    timezone: string,
    parentId: string | null,
    photoFile: File | null,
    isSpoiler?: boolean
  ) => {
    try {
      const attachment = photoFile ? await uploadCommentPhoto(photoFile) : null;
      await createTimeCapsule({
        videoId: activeVideo.id,
        text,
        localDateTimeStr,
        timezone,
        parentId,
        imageUrl: attachment?.imageUrl,
        imageName: attachment?.imageName,
        isSpoiler,
      });
      await refreshTimeCapsulesAndComments();
      addToast(
        tx(language, "Time capsule scheduled!", "Kapsul waktu dijadwalkan!"),
        'success'
      );
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to schedule time capsule.", "Gagal menjadwalkan kapsul waktu.")),
        'warning'
      );
      throw err;
    }
  };

  const handleUpdateTimeCapsule = async (
    capsuleId: string,
    updates: { text: string; localDateTimeStr?: string; timezone: string }
  ) => {
    try {
      await updateTimeCapsule(capsuleId, updates);
      await refreshTimeCapsulesAndComments();
      addToast(tx(language, "Time capsule updated.", "Kapsul waktu diperbarui."), 'success');
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to update time capsule.", "Gagal memperbarui kapsul waktu.")),
        'warning'
      );
    }
  };

  const handleCancelTimeCapsule = async (capsuleId: string) => {
    try {
      await cancelTimeCapsule(capsuleId);
      await refreshTimeCapsulesAndComments();
      addToast(tx(language, "Time capsule cancelled.", "Kapsul waktu dibatalkan."), 'info');
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to cancel time capsule.", "Gagal membatalkan kapsul waktu.")),
        'warning'
      );
    }
  };

  const handlePostComment = async (
    text: string,
    parentId: string | null,
    photoFile: File | null,
    isSpoiler?: boolean
  ) => {
    try {
      const attachment = photoFile ? await uploadCommentPhoto(photoFile) : null;
      const created = await addComment(
        activeVideo.id,
        text,
        parentId,
        attachment,
        Boolean(isSpoiler)
      );
      setComments((prev) => {
        const next = [created, ...prev];
        if (parentId) {
          return next.map((c) => (c.id === parentId ? { ...c, replyCount: (c.replyCount || 0) + 1 } : c));
        }
        return next;
      });
      addToast(tx(language, "Comment posted!", "Komentar terkirim!"), 'success');
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Failed to post comment", "Gagal mengirim komentar")), 'warning');
    }
  };

  const handleReactComment = async (commentId: string, type: 'like' | 'dislike') => {
    try {
      const res = await toggleCommentReaction(commentId, type);
      if (res.reaction) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId ? { ...c, likesCount: res.likesCount, dislikesCount: res.dislikesCount } : c
        )
      );
      setCommentReactions((prev) => {
        const copy = { ...prev };
        if (res.reaction) copy[commentId] = res.reaction;
        else delete copy[commentId];
        return copy;
      });
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Sign in to react", "Masuk akun untuk memberi reaksi")), 'warning');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteComment(commentId);
      soundManager.playCancel();
      setComments((prev) => prev.filter((c) => c.id !== commentId && c.parentId !== commentId));
      addToast(tx(language, "Comment deleted", "Komentar dihapus"), 'info');
    } catch (err: any) {
      addToast(err?.message || 'Error', 'warning');
    }
  };

  const handleSendDanmaku = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeVideo.allowDanmaku === false) {
      addToast(
        tx(language, "Danmaku is disabled by the creator.", "Danmaku dinonaktifkan oleh kreator untuk video ini."),
        'warning'
      );
      return;
    }
    const clean = danmakuInput.trim();
    if (!clean) return;
    try {
      const created = await addDanmaku(
        activeVideo.id,
        currentTime,
        clean,
        danmakuColor,
        danmakuStyle,
        danmakuIsSpoiler
      );
      soundManager.playSend();
      setDanmakuList((prev) => [...prev, created]);
      setDanmakuInput('');
      setDanmakuIsSpoiler(false);
      setShowDanmuComposer(false);
      addToast(tx(language, "Danmu sent!", "Danmu terkirim!"), 'success');
    } catch {
      const guestItem: DanmakuDoc = {
        id: `local_dm_${Date.now()}`,
        videoId: activeVideo.id,
        authorUid: 'guest',
        timeSec: Number(currentTime.toFixed(2)),
        text: clean.slice(0, 80),
        color: danmakuColor,
        style: danmakuStyle,
        isSpoiler: danmakuIsSpoiler,
        isDemo: false,
        createdAt: new Date().toISOString(),
      };
      soundManager.playSend();
      setDanmakuList((prev) => [...prev, guestItem]);
      try {
        const raw = localStorage.getItem(`kurotube_guest_danmaku_${activeVideo.id}`);
        const prevGuest: DanmakuDoc[] = raw ? JSON.parse(raw) : [];
        localStorage.setItem(
          `kurotube_guest_danmaku_${activeVideo.id}`,
          JSON.stringify([...(Array.isArray(prevGuest) ? prevGuest : []), guestItem].slice(-60))
        );
      } catch {}
      setDanmakuInput('');
      setDanmakuIsSpoiler(false);
      setShowDanmuComposer(false);
      addToast(tx(language, "Danmu posted!", "Danmu ditambahkan!"), 'success');
    }
  };

  const handleSaveOffline = useCallback(async () => {
    if (isDownloadingOffline || !videoSrc) return;
    const net = getNetworkEnvironmentInfo();
    if (
      (userSettings.downloads.downloadOverWifiOnly ||
        userSettings['data-saving'].onlyDownloadOverWifiOrUnrestricted) &&
      net.isMeteredCellular
    ) {
      addToast(
        tx(language, "Download blocked: Wi-Fi-only download policy is active on cellular.", "Unduhan dijeda: pengaturan membatasi unduhan hanya melalui Wi-Fi."),
        'warning'
      );
      return;
    }
    setIsDownloadingOffline(true);
    try {
      let blob: Blob;
      try {
        const response = await fetch(videoSrc);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        blob = await response.blob();
      } catch {
        const fallbackLocal = activeVideo.isShort ? './KuropeningV.mp4' : './KuropeningH.mp4';
        const fallbackRes = await fetch(fallbackLocal);
        if (!fallbackRes.ok) throw new Error('Media unavailable');
        blob = await fallbackRes.blob();
      }
      if (!blob || blob.size === 0) throw new Error('Empty blob');

      let storedUrl = rawVideoSrc || videoSrc;
      if (isStorageRef(rawVideoSrc) || videoSrc.startsWith('blob:') || videoSrc.startsWith('http')) {
        const res = await storageService.uploadBlob(`/offline/${activeVideo.id}`, blob);
        storedUrl = res.downloadUrl;
      }

      const mb = blob.size / (1024 * 1024);
      const fileSizeFormatted =
        mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(blob.size / 1024))} KB`;
      const catLower = (activeVideo.category || '').toLowerCase();
      const offlineCategory: OfflineVideoItem['category'] = activeVideo.isMusic
        ? 'mv'
        : catLower.includes('anime')
          ? 'anime'
          : 'original';
      const targetDownloadRes = resolveEffectiveDownloadQuality(userSettings);

      const newEntry: OfflineVideoItem = {
        id: activeVideo.id,
        title: activeVideo.title,
        channelName: activeVideo.channelName,
        duration: activeVideo.duration || formatPlaybackTime(duration || 6),
        fileSizeBytes: blob.size,
        fileSizeFormatted,
        quality: `${targetDownloadRes}p`,
        downloadDate: tx(language, "Today", "Hari ini"),
        thumbnailUrl: activeVideo.thumbnailUrl,
        videoUrl: storedUrl,
        category: offlineCategory,
      };

      const rawList = localStorage.getItem('kurotube_offline_downloads');
      const existingList: OfflineVideoItem[] = rawList ? JSON.parse(rawList) : [];
      const filtered = Array.isArray(existingList)
        ? existingList.filter((item) => item.id !== activeVideo.id)
        : [];
      localStorage.setItem('kurotube_offline_downloads', JSON.stringify([newEntry, ...filtered]));
      window.dispatchEvent(new Event('kurotube:downloads-updated'));
      setOfflineFallbackUrl(storedUrl);
      setIsOfflineSaved(true);
      addToast(
        txf(language, "savedOffline", "Tersimpan offline ({fileSizeFormatted})", { fileSizeFormatted }),
        'success'
      );
    } catch {
      addToast(tx(language, "Failed to save offline", "Gagal menyimpan offline"), 'error');
    } finally {
      setIsDownloadingOffline(false);
    }
  }, [isDownloadingOffline, videoSrc, rawVideoSrc, activeVideo, duration, language, addToast, userSettings]);

  const effectiveDuration = duration > 0 ? duration : activeVideo.durationSeconds || 0;

  // Refresh Timeline Reactions whenever video duration resolves
  useEffect(() => {
    if (!activeVideo.id || effectiveDuration <= 0) return;
    let active = true;
    getVideoTimelineReactions(activeVideo.id, effectiveDuration)
      .then((trx) => {
        if (!active) return;
        setTimelineReactions(trx.reactions);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeVideo.id, effectiveDuration]);

  // Ensure MediaCodec video/audio decoders are released promptly on video switch or page unmount
  useEffect(() => {
    releaseExclusivePreviewVideo();
    return () => {
      releaseMediaElement(videoRef.current);
      releaseMediaElement(signPipVideoRef.current);
      releaseMediaElement(dubAudioRef.current);
    };
  }, [activeVideo.id]);

  const handleSelectInteractiveChoice = useCallback(
    async (event: InteractiveEventDoc, choice: InteractiveChoice) => {
      try {
        const res = await submitInteractiveResponse({
          videoId: activeVideo.id,
          eventId: event.id,
          choiceId: choice.id,
        });
        soundManager.playConfirm();
        setInteractivePath(res.path);
        setAnsweredInteractiveIds((prev) => new Set([...prev, event.id]));
      } catch (err: any) {
        addToast(
          err?.message || (tx(language, "Sign in to save story choices.", "Masuk akun untuk menyimpan pilihan cerita.")),
          'warning'
        );
      }

      if (event.type === 'decision') {
        setActiveInteractiveEvent(null);
        if (choice.targetVideoId && choice.targetVideoId !== activeVideo.id) {
          autoStartPlaybackRef.current = true;
          navigate(`/watch/${choice.targetVideoId}`);
          return;
        }
        if (typeof choice.targetTimestampSec === 'number' && Number.isFinite(choice.targetTimestampSec)) {
          seekTo(choice.targetTimestampSec);
        }
        videoRef.current?.play().catch(() => {});
      }
    },
    [activeVideo.id, addToast, language, navigate, seekTo]
  );

  const handleDismissInteractiveEvent = useCallback(() => {
    setActiveInteractiveEvent(null);
    videoRef.current?.play().catch(() => {});
  }, []);

  const handleRestartInteractiveFromStep = useCallback(
    async (stepIndex: number) => {
      const targetStep = interactivePath?.steps[stepIndex];
      if (!targetStep) return;
      try {
        const res = await restartInteractivePathFromStep(activeVideo.id, targetStep.eventId);
        setInteractivePath(res.path);
        const targetEv = interactiveEvents.find((e) => e.id === targetStep.eventId);
        setAnsweredInteractiveIds((prev) => {
          const next = new Set(prev);
          interactiveEvents
            .filter((ev) => !targetEv || ev.timestampSec >= targetEv.timestampSec)
            .forEach((ev) => {
              next.delete(ev.id);
              triggeredInteractiveIdsRef.current.delete(ev.id);
            });
          return next;
        });
        setShowInteractivePathSummary(false);
        setActiveInteractiveEvent(null);
        seekTo(res.rewindSec);
        videoRef.current?.play().catch(() => {});
      } catch (err: any) {
        addToast(
          err?.message || (tx(language, "Failed to restart interactive story path.", "Gagal mengulang jalur cerita interaktif.")),
          'error'
        );
      }
    },
    [interactivePath, interactiveEvents, activeVideo.id, seekTo, addToast, language]
  );

  // Load Demo WebVTT cues strictly for Demo Subtitle Mode + validate SDH/WebVTT
  useEffect(() => {
    let active = true;
    const fallback = () => buildFallbackCuesFromVideo(activeVideo, chapters, effectiveDuration);
    const activeDemoTrack = subtitleTracks.find((t) => t.id === selectedDemoSubtitleId);

    if (subtitleMode === 'demo' && activeDemoTrack?.validationStatus === 'malformed') {
      setSubtitleValidationNotice(
        activeDemoTrack.validationError ||
          (tx(language, "This SDH subtitle track has a corrupted or invalid timestamp format.", "Track subtitle SDH ini memiliki format timestamp yang rusak atau tidak valid."))
      );
    } else {
      setSubtitleValidationNotice(null);
    }

    if (subtitleMode === 'demo' && activeDemoTrack?.rawText) {
      const sdhCheck = parseAndValidateSdhText(activeDemoTrack.rawText, a11yPrefs.maxCpsThreshold);
      if (!sdhCheck.valid) {
        setSubtitleValidationNotice(
          sdhCheck.errors[0] ||
            (tx(language, "Caption file is invalid and could not be fully parsed.", "Berkas caption tidak valid dan tidak dapat diurai penuh."))
        );
      }
      if (sdhCheck.cues.length > 0) {
        setDemoSubtitleCues(
          sdhCheck.cues.map((c) => ({ startSec: c.startSec, endSec: c.endSec, text: c.text }))
        );
        return;
      }
    }

    if (!demoSubSrc) {
      setDemoSubtitleCues([]);
      return;
    }
    fetch(demoSubSrc)
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        if (!active) return;
        const parsed = txt ? parseWebVtt(txt) : [];
        if (txt && parsed.length === 0) {
          const sdhCheck = parseAndValidateSdhText(txt, a11yPrefs.maxCpsThreshold);
          if (!sdhCheck.valid) {
            setSubtitleValidationNotice(
              sdhCheck.errors[0] || 'Format track subtitle tidak dapat dibaca (malformed).'
            );
          }
        }
        setDemoSubtitleCues(parsed.length > 0 ? parsed : fallback());
      })
      .catch(() => {
        if (active) setDemoSubtitleCues(fallback());
      });
    return () => {
      active = false;
    };
  }, [
    demoSubSrc,
    activeVideo,
    chapters,
    effectiveDuration,
    subtitleMode,
    subtitleTracks,
    selectedDemoSubtitleId,
    a11yPrefs.maxCpsThreshold,
  ]);

  // Load AI Base source cues independently (prefers default WebVTT, falls back to chapter/metadata cues)
  useEffect(() => {
    let active = true;
    const fallback = () => buildFallbackCuesFromVideo(activeVideo, chapters, effectiveDuration);
    if (!aiBaseSubSrc) {
      setAiBaseCues(fallback());
      return;
    }
    fetch(aiBaseSubSrc)
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        if (!active) return;
        const parsed = txt ? parseWebVtt(txt) : [];
        setAiBaseCues(parsed.length > 0 ? parsed : fallback());
      })
      .catch(() => {
        if (active) setAiBaseCues(fallback());
      });
    return () => {
      active = false;
    };
  }, [aiBaseSubSrc, activeVideo, chapters, effectiveDuration]);

  const activeDemoCue = useMemo(
    () => (subtitleMode === 'demo' ? findActiveCue(demoSubtitleCues, currentTime) : null),
    [subtitleMode, demoSubtitleCues, currentTime]
  );

  const activeAiBaseCue = useMemo(
    () => findActiveCue(aiBaseCues, currentTime),
    [aiBaseCues, currentTime]
  );

  const activeSubtitleCue = useMemo(() => {
    if (subtitleMode === 'demo') return activeDemoCue;
    if (subtitleMode === 'ai') return activeAiBaseCue;
    return null;
  }, [subtitleMode, activeDemoCue, activeAiBaseCue]);

  // Subtitle translation: Demo mode NEVER calls AI translation for its primary line (verbatim Demo VTT only);
  // AI mode translates into selectedAiSubtitleLangCode exclusively.
  useEffect(() => {
    let active = true;
    if (subtitleMode === 'off' || !activeSubtitleCue?.text) {
      setTranslatedCueText('');
      return;
    }

    if (subtitleMode === 'demo') {
      if (!bilingualSubtitles) {
        setTranslatedCueText('');
        return;
      }
      const demoLang = (
        subtitleTracks.find((t) => t.id === selectedDemoSubtitleId)?.language || 'id'
      ).toLowerCase();
      const secondaryTarget = demoLang === 'en' ? 'id' : 'en';
      translateTextReal(activeSubtitleCue.text, secondaryTarget, demoLang)
        .then((out) => {
          if (active) setTranslatedCueText(out || '');
        })
        .catch(() => {
          if (active) setTranslatedCueText('');
        });
      return () => {
        active = false;
      };
    }

    // AI Subtitle Mode
    const baseLang = (
      subtitleTracks.find((t) => t.isDefault)?.language ||
      subtitleTracks[0]?.language ||
      'auto'
    ).toLowerCase();
    if (baseLang !== 'auto' && baseLang === selectedAiSubtitleLangCode.toLowerCase()) {
      setTranslatedCueText(activeSubtitleCue.text);
      return;
    }
    translateTextReal(activeSubtitleCue.text, selectedAiSubtitleLangCode, baseLang)
      .then((out) => {
        if (active) setTranslatedCueText(out || activeSubtitleCue.text);
      })
      .catch(() => {
        if (active) setTranslatedCueText(activeSubtitleCue.text);
      });
    return () => {
      active = false;
    };
  }, [
    subtitleMode,
    bilingualSubtitles,
    activeSubtitleCue?.text,
    selectedDemoSubtitleId,
    selectedAiSubtitleLangCode,
    subtitleTracks,
  ]);

  // Coordinated non-cumulative volume & ducking across baseline, Audio Description, AI dubbing, and Watch Room voice chat
  useEffect(() => {
    const targetVol = computeAccessibilityPlaybackVolume({
      userBaselineVolume: userBaseVolumeRef.current,
      audioDescriptionActive: isAdAudioTrackActive && isPlaying,
      duckOriginalAudioOnAd: a11yPrefs.duckOriginalAudioOnAd,
      adDuckLevel: a11yPrefs.adDuckLevel,
      aiDubActive: dubbingMode === 'ai' && isPlaying,
      voiceDuckActive: voiceRemoteSpeaking,
    });
    if (videoRef.current && (!audioSrc || isAdAudioTrackActive)) {
      videoRef.current.volume = targetVol;
    }
    if (dubAudioRef.current) {
      dubAudioRef.current.volume = computeAccessibilityPlaybackVolume({
        userBaselineVolume: userBaseVolumeRef.current,
        audioDescriptionActive: false,
        duckOriginalAudioOnAd: false,
        aiDubActive: false,
        voiceDuckActive: voiceRemoteSpeaking,
      });
    }
  }, [
    dubbingMode,
    isPlaying,
    voiceRemoteSpeaking,
    audioSrc,
    isAdAudioTrackActive,
    a11yPrefs.duckOriginalAudioOnAd,
    a11yPrefs.adDuckLevel,
  ]);

  // Independent Dubbing engine: Demo plays selected Demo audio track WAV; AI translates base cues into selectedAiDubLangCode & speaks
  useEffect(() => {
    if (dubbingMode !== 'ai') {
      stopAiDubbingSpeech();
      lastSpokenCueKeyRef.current = '';
      return;
    }

    if (!isPlaying) {
      stopAiDubbingSpeech();
      return;
    }

    if (!activeAiBaseCue?.text) return;

    let active = true;
    const baseLang = (
      subtitleTracks.find((t) => t.isDefault)?.language ||
      subtitleTracks[0]?.language ||
      'auto'
    ).toLowerCase();
    const cueStart = activeAiBaseCue.startSec;
    const sourceText = activeAiBaseCue.text;

    const speakLine = (textToSpeak: string) => {
      if (!active) return;
      const cleanLine = textToSpeak.trim();
      if (!cleanLine) return;
      const cueKey = `${activeVideo.id}:${cueStart}:${selectedAiDubLangCode}:${cleanLine}`;
      if (lastSpokenCueKeyRef.current !== cueKey) {
        lastSpokenCueKeyRef.current = cueKey;
        speakAiDubbingCue(cleanLine, selectedAiDubLangCode, playbackRate);
      }
    };

    if (baseLang !== 'auto' && baseLang === selectedAiDubLangCode.toLowerCase()) {
      speakLine(sourceText);
    } else {
      translateTextReal(sourceText, selectedAiDubLangCode, baseLang)
        .then((out) => speakLine(out || sourceText))
        .catch(() => speakLine(sourceText));
    }

    return () => {
      active = false;
    };
  }, [
    dubbingMode,
    audioSrc,
    selectedAiDubLangCode,
    isPlaying,
    activeAiBaseCue?.startSec,
    activeAiBaseCue?.text,
    activeVideo.id,
    playbackRate,
    subtitleTracks,
  ]);

  // Real resolution downscaler, FPS pacer & guaranteed color-filter canvas renderer (capped by S06/S08 policies when Auto)
  const matchingResOption = useMemo(
    () =>
      selectedResolution !== 'auto'
        ? sourceCapabilities.resolutions.find((r) => r.tier === selectedResolution)
        : undefined,
    [selectedResolution, sourceCapabilities.resolutions]
  );
  const rawTargetHeightPx = matchingResOption?.heightPx || sourceCapabilities.maxSourceTierHeight;
  const targetHeightPx =
    selectedResolution === 'auto'
      ? Math.min(rawTargetHeightPx, effectiveQualityPolicy.maxResolutionPx)
      : rawTargetHeightPx;
  const needsCanvasResolutionScale =
    !matchingResOption?.trackId &&
    targetHeightPx < sourceCapabilities.maxSourceTierHeight;
  const needsCanvasFpsPace = selectedFps < sourceCapabilities.measuredVideoFps;
  const needsCanvasColorFilter = colorFilter !== 'none' && !canvasTainted;
  const useCanvasRenderer =
    (needsCanvasResolutionScale || needsCanvasFpsPace || needsCanvasColorFilter) &&
    !audioMode &&
    videoDimensions.w > 0 &&
    videoDimensions.h > 0;

  useEffect(() => {
    if (!useCanvasRenderer) return;
    const vEl = videoRef.current;
    const canvas = renderCanvasRef.current;
    if (!vEl || !canvas) return;
    const aspect = videoDimensions.w / Math.max(1, videoDimensions.h);
    const outH = needsCanvasResolutionScale ? targetHeightPx : videoDimensions.h;
    const outW = Math.max(16, Math.round(outH * aspect));
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stopLoop = startVideoFrameCanvasLoop({
      video: vEl,
      fpsCap: selectedFps,
      onFrame: () => {
        try {
          ctx.filter =
            colorFilter !== 'none' && 'filter' in ctx ? `url(#kuro-filter-${colorFilter})` : 'none';
          ctx.drawImage(vEl, 0, 0, outW, outH);
        } catch {
          setCanvasTainted(true);
        }
      },
    });
    return () => {
      stopLoop();
      releaseCanvasBackingStore(canvas);
    };
  }, [
    useCanvasRenderer,
    needsCanvasResolutionScale,
    targetHeightPx,
    selectedFps,
    videoDimensions.w,
    videoDimensions.h,
    isPlaying,
    colorFilter,
  ]);

  const showTemporaryHud = useCallback((label: string, ms = 800) => {
    if (hudTimeoutRef.current) window.clearTimeout(hudTimeoutRef.current);
    setGestureHud({ label });
    hudTimeoutRef.current = window.setTimeout(() => setGestureHud(null), ms);
  }, []);

  const applyBrightness = useCallback((nextVal: number) => {
    const clamped = Math.min(1, Math.max(0.15, nextVal));
    setBrightnessLevel(clamped);
    try {
      window.AndroidPlayer?.setScreenBrightness?.(clamped);
    } catch {}
    return clamped;
  }, []);

  // Video visual transforms (True Aspect Ratio Box, Mirror Flip, Pinch Zoom/Rotate, Color Filter SVG)
  const videoTransformList: string[] = [];
  if (pinchScale !== 1) videoTransformList.push(`scale(${pinchScale.toFixed(3)})`);
  if (pinchRotateDeg !== 0) videoTransformList.push(`rotate(${pinchRotateDeg.toFixed(1)}deg)`);
  if (mirrorFlip) videoTransformList.push('scaleX(-1)');

  const videoTransformStyle: React.CSSProperties = {
    transform: videoTransformList.length > 0 ? videoTransformList.join(' ') : undefined,
    filter: colorFilter !== 'none' ? `url(#kuro-filter-${colorFilter})` : undefined,
  };

  const videoFrameBoxStyle: React.CSSProperties = useMemo(() => {
    if (
      (aspectRatio === '16:9' || aspectRatio === '4:3') &&
      playerBoxSize.w > 0 &&
      playerBoxSize.h > 0
    ) {
      const targetRatio = aspectRatio === '16:9' ? 16 / 9 : 4 / 3;
      const boxRatio = playerBoxSize.w / playerBoxSize.h;
      if (boxRatio > targetRatio) {
        const h = playerBoxSize.h;
        return { width: `${Math.round(h * targetRatio)}px`, height: `${h}px` };
      }
      const w = playerBoxSize.w;
      return { width: `${w}px`, height: `${Math.round(w / targetRatio)}px` };
    }
    return { width: '100%', height: '100%' };
  }, [aspectRatio, playerBoxSize.w, playerBoxSize.h]);

  const videoObjectClass =
    aspectRatio === 'fill'
      ? 'object-cover'
      : aspectRatio === 'stretch' || aspectRatio === '16:9' || aspectRatio === '4:3'
        ? 'object-fill'
        : 'object-contain';

  // Pre-sort danmaku once by timeSec for O(log N) binary-search windowing (C-01, T-C-02)
  const sortedDanmakuList = useMemo(
    () => [...danmakuList].sort((a, b) => a.timeSec - b.timeSec),
    [danmakuList]
  );

  const { activeDanmaku, hiddenDanmuCount } = useMemo(() => {
    if (!danmuConfig.enabled || sortedDanmakuList.length === 0) {
      return { activeDanmaku: [] as DanmakuDoc[], hiddenDanmuCount: 0 };
    }
    const windowSec = danmuConfig.speed === 'slow' ? 10 : danmuConfig.speed === 'fast' ? 4.2 : 6.6;
    const minT = currentTime - windowSec;
    const maxT = currentTime;

    // Lower bound binary search for timeSec >= minT
    let lo = 0;
    let hi = sortedDanmakuList.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (sortedDanmakuList[mid].timeSec < minT) lo = mid + 1;
      else hi = mid;
    }

    let hidden = 0;
    const safeVisible: DanmakuDoc[] = [];
    const maxCount = Math.max(1, maxDanmakuDensity);
    for (let i = lo; i < sortedDanmakuList.length; i++) {
      const d = sortedDanmakuList[i];
      if (d.timeSec > maxT) break;
      if (hiddenUids.has(d.authorUid)) continue;
      const ev = evaluateSpoilerProtection({
        settings: spoilerSettings,
        contentIsSpoiler: Boolean(d.isSpoiler),
        contentTimestampSec: d.timeSec,
        videoSpoilerHeavy: Boolean(activeVideo.spoilerHeavy),
        maxReachedSec,
        seriesId: stage11SeriesId,
        isManuallyRevealed: revealAllDanmuSpoilers,
      });
      if (ev.shouldConceal) {
        hidden += 1;
      } else {
        safeVisible.push(d);
        if (safeVisible.length >= maxCount && !spoilerSettings.enabled) {
          break;
        }
      }
    }
    return {
      activeDanmaku: safeVisible.slice(0, maxCount),
      hiddenDanmuCount: hidden,
    };
  }, [
    danmuConfig.enabled,
    danmuConfig.speed,
    sortedDanmakuList,
    currentTime,
    hiddenUids,
    spoilerSettings,
    activeVideo.spoilerHeavy,
    maxReachedSec,
    stage11SeriesId,
    revealAllDanmuSpoilers,
    maxDanmakuDensity,
  ]);

  const spoilerVideoEval = useMemo(
    () =>
      evaluateSpoilerProtection({
        settings: spoilerSettings,
        videoSpoilerHeavy: Boolean(activeVideo.spoilerHeavy),
        seriesId: stage11SeriesId,
        isManuallyRevealed: videoSpoilerRevealed,
      }),
    [spoilerSettings, activeVideo.spoilerHeavy, stage11SeriesId, videoSpoilerRevealed]
  );

  const spriteFrameStyle = useMemo(() => {
    if (hoverTime === null || !spriteSrc || !activeVideo.spriteMeta) return null;
    const meta = activeVideo.spriteMeta;
    const idx = Math.min(
      meta.totalFrames - 1,
      Math.max(0, Math.floor(hoverTime / Math.max(1, meta.intervalSec)))
    );
    const col = idx % meta.cols;
    const row = Math.floor(idx / meta.cols);
    return {
      backgroundImage: `url(${spriteSrc})`,
      backgroundSize: `${meta.cols * 100}% ${meta.rows * 100}%`,
      backgroundPosition: `${(col / Math.max(1, meta.cols - 1)) * 100}% ${(row / Math.max(1, meta.rows - 1)) * 100}%`,
    };
  }, [hoverTime, spriteSrc, activeVideo.spriteMeta]);

  const activeVideoCard: VideoCardOverlay | null = useMemo(() => {
    const cards = activeVideo.videoCards || [];
    if (cards.length === 0) return null;
    return (
      cards.find(
        (c) =>
          !dismissedCardIds[c.id] &&
          currentTime >= c.timeSec &&
          currentTime <= c.timeSec + Math.max(3, c.durationSec || 6)
      ) || null
    );
  }, [activeVideo.videoCards, dismissedCardIds, currentTime]);

  const activeEndScreens: EndScreenElement[] = useMemo(() => {
    const list = activeVideo.endScreens || [];
    if (list.length === 0 || endScreenDismissed) return [];
    const maxLead = Math.max(...list.map((e) => Math.max(5, e.startBeforeEndSec || 15)));
    const inTailWindow =
      effectiveDuration > 10 &&
      currentTime >= Math.max(1, effectiveDuration - maxLead);
    if (isVideoEndedState || inTailWindow) return list.slice(0, 4);
    return [];
  }, [activeVideo.endScreens, endScreenDismissed, effectiveDuration, currentTime, isVideoEndedState]);

  const handleOverlayTargetNavigate = useCallback(
    (type: 'video' | 'playlist' | 'channel', targetId: string, titleFallback?: string) => {
      if (type === 'channel') {
        navigate(`/channel/${encodeURIComponent(targetId.replace(/^@/, ''))}`);
      } else if (type === 'playlist') {
        navigate(`/search?q=${encodeURIComponent(titleFallback || targetId)}`);
      } else {
        navigate(`/watch/${encodeURIComponent(targetId)}?src=playlist`);
      }
    },
    [navigate]
  );

  const flushRetentionTelemetry = useCallback(() => {
    const st = retentionStatsRef.current;
    if (st.watchedSec < 1) return;
    const rawSrc = searchParams.get('src');
    const source: 'home' | 'search' | 'shorts' | 'channel' | 'direct' | 'playlist' | 'external' =
      rawSrc === 'home' ||
      rawSrc === 'search' ||
      rawSrc === 'shorts' ||
      rawSrc === 'channel' ||
      rawSrc === 'playlist' ||
      rawSrc === 'external'
        ? rawSrc
        : 'direct';
    recordWatchRetentionSample(
      activeVideo.id,
      Math.round(st.watchedSec),
      Math.round(st.maxReachedSec),
      effectiveDuration || 1,
      source
    ).catch(() => {});

    if (abExperiment && abExperiment.status === 'running') {
      const delta = st.watchedSec - lastAbWatchFlushSecRef.current;
      if (delta >= 2) {
        lastAbWatchFlushSecRef.current = st.watchedSec;
        const assigned = assignExperimentVariant(abExperiment);
        void recordAbTelemetryEvent({
          experiment: abExperiment,
          variantId: assigned.id,
          eventType: 'watch_time',
          watchSecDelta: Math.round(delta),
        });
      }
    }
  }, [activeVideo.id, effectiveDuration, searchParams, abExperiment]);

  useEffect(() => {
    return () => {
      flushRetentionTelemetry();
    };
  }, [flushRetentionTelemetry]);

  const formatPremiereCountdownText = (targetMs: number, nowMs: number) => {
    const diff = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
    const d = Math.floor(diff / 86400);
    const h = Math.floor((diff % 86400) / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return d > 0
      ? `${d}h ${String(h).padStart(2, '0')}j ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}d`
      : `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSendPremiereChatMsg = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawText = premiereChatInput.trim();
    if (!rawText || sendingPremiereChat) return;
    const isFlaggedForReview =
      userSettings.livestream.holdForReview &&
      (/(https?:\/\/|www\.)/i.test(rawText) || /(spam|scam|judol|slot|phishing)/i.test(rawText));
    if (isFlaggedForReview && currentUser?.id !== activeVideo.ownerUid) {
      setHeldPremiereChats((prev) => [
        ...prev,
        {
          id: `held_${Date.now()}`,
          videoId: activeVideo.id,
          authorUid: currentUser?.id || 'guest',
          authorName: currentUser?.displayName || 'Anda',
          text: rawText,
          createdAt: new Date().toISOString(),
        } as PremiereChatDoc,
      ]);
      setPremiereChatInput('');
      return;
    }
    setSendingPremiereChat(true);
    try {
      const created = await sendPremiereChat(activeVideo.id, rawText);
      soundManager.playSend();
      seenPremiereChatIdsRef.current.add(created.id);
      setPremiereChats((prev) => [...prev, created]);
      setPremiereChatInput('');
      if (userSettings.livestream.superchatAndStickerCelebrations && /[\u{1F389}\u{2728}\u{1F525}]/u.test(rawText)) {
        setPremiereCelebrationText(`${created.authorName}: ${rawText}`);
        window.setTimeout(() => setPremiereCelebrationText(null), 3500);
      }
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Sign in to send Premiere chat.", "Masuk akun untuk mengirim obrolan Premiere.")),
        'warning'
      );
    } finally {
      setSendingPremiereChat(false);
    }
  };

  return (
    <div
      className={
        isFullscreen
          ? "w-full h-[100dvh] bg-black text-slate-100 font-['KuroFont'] overflow-hidden"
          : "min-h-screen w-full bg-[#00040C] text-slate-100 font-['KuroFont'] overflow-x-clip"
      }
    >
      {/* SVG Color Matrix Definitions for Protanopia / Deuteranopia / Tritanopia */}
      <svg
        className="absolute top-0 left-0 w-0 h-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <filter id="kuro-filter-protanopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="kuro-filter-deuteranopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.700 0.300 0 0 0  0 0.300 0.700 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="kuro-filter-tritanopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.950 0.050 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      <div
        className={
          isFullscreen
            ? 'w-full h-full min-w-0 bg-black flex flex-col overflow-hidden'
            : isTheater
              ? 'w-full min-w-0 max-w-5xl mx-auto flex flex-col transition-all duration-200'
              : 'w-full min-w-0 max-w-lg mx-auto flex flex-col transition-all duration-200'
        }
      >
        {/* PLAYER COLUMN: Edge-to-Edge Video Player + Tabs + Details / Comments */}
        <div className={isFullscreen ? 'flex flex-col min-w-0 w-full h-full overflow-hidden' : 'flex flex-col min-w-0 w-full'}>
          {/* VIDEO PLAYER CONTAINER */}
          <div
            ref={playerContainerRef}
            style={
              !isFullscreen && dragMinimizeY > 0
                ? {
                    transform: `translate3d(0, ${dragMinimizeY}px, 0) scale(${Math.max(0.86, 1 - dragMinimizeY / 720)})`,
                    transition: 'none',
                  }
                : undefined
            }
            className={`${
              isFullscreen
                ? 'fixed inset-0 z-[80] w-screen h-[100dvh] bg-black flex items-center justify-center overflow-hidden isolate'
                : `sticky top-0 ${
                    activeSheet !== null || isReportOpen || isPlaylistOpen ? 'z-[80]' : 'z-30'
                  } w-full bg-black shadow-2xl transition-transform duration-200`
            }`}
          >
            {enableAmbient && !isFullscreen && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-x-6 -bottom-10 h-20 blur-2xl -z-10 ${
                  enableParticles
                    ? 'bg-gradient-to-r from-[#2596be]/20 via-[#38bdf8]/25 to-purple-500/20'
                    : 'bg-[#2596be]/15'
                }`}
              />
            )}
            <div
              className={`relative w-full ${
                isFullscreen
                  ? 'h-full touch-none isolate'
                  : activeVideo.isShort
                    ? 'max-h-[70vh] aspect-[9/16] mx-auto touch-pan-y'
                    : 'aspect-video max-h-[calc(100dvh-12px)] touch-pan-y'
              } bg-black flex items-center justify-center overflow-hidden`}
              onTouchStart={(e) => {
                if (isScreenLocked) return;
                if (e.touches.length === 2) {
                  if (longPressTimerRef.current) {
                    window.clearTimeout(longPressTimerRef.current);
                    longPressTimerRef.current = null;
                  }
                  gestureStartRef.current = null;
                  const t0 = e.touches[0];
                  const t1 = e.touches[1];
                  const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
                  const angle = (Math.atan2(t1.clientY - t0.clientY, t1.clientX - t0.clientX) * 180) / Math.PI;
                  touchPinchRef.current = {
                    active: true,
                    startDist: Math.max(10, dist),
                    startAngle: angle,
                    startScale: pinchScale,
                    startRotate: pinchRotateDeg,
                    startTime: Date.now(),
                    moved: false,
                  };
                }
              }}
              onTouchMove={(e) => {
                if (isScreenLocked) return;
                if (e.touches.length === 2 && touchPinchRef.current.active && editPlayerConfig.showPinchZoom) {
                  const t0 = e.touches[0];
                  const t1 = e.touches[1];
                  const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
                  const angle = (Math.atan2(t1.clientY - t0.clientY, t1.clientX - t0.clientX) * 180) / Math.PI;
                  if (
                    Math.abs(dist - touchPinchRef.current.startDist) > 6 ||
                    Math.abs(angle - touchPinchRef.current.startAngle) > 4
                  ) {
                    touchPinchRef.current.moved = true;
                  }
                  if (touchPinchRef.current.moved) {
                    const nextScale = Math.min(
                      3.0,
                      Math.max(0.75, touchPinchRef.current.startScale * (dist / touchPinchRef.current.startDist))
                    );
                    let deltaAngle = angle - touchPinchRef.current.startAngle;
                    if (deltaAngle > 180) deltaAngle -= 360;
                    if (deltaAngle < -180) deltaAngle += 360;
                    let rawRot = touchPinchRef.current.startRotate + deltaAngle;
                    if (rawRot > 180) rawRot -= 360;
                    if (rawRot < -180) rawRot += 360;
                    const cardinal = [0, 90, -90, 180, -180].find((c) => Math.abs(rawRot - c) < 6);
                    const finalRot = cardinal !== undefined ? cardinal : rawRot;
                    setPinchScale(nextScale);
                    setPinchRotateDeg(finalRot);
                    setGestureHud({
                      label: `${Math.round(nextScale * 100)}% • ${Math.round(finalRot)}°`,
                    });
                  }
                }
              }}
              onTouchEnd={(e) => {
                if (touchPinchRef.current.active && e.touches.length < 2) {
                  const wasMoved = touchPinchRef.current.moved;
                  const elapsed = Date.now() - touchPinchRef.current.startTime;
                  touchPinchRef.current.active = false;
                  if (wasMoved) {
                    setGestureHud(null);
                  } else if (elapsed < 320 && editPlayerConfig.showTwoFingerDanmu && !isScreenLocked) {
                    const now = Date.now();
                    if (now - lastTwoFingerTapRef.current < 420) {
                      lastTwoFingerTapRef.current = 0;
                      setDanmuConfig((prev) => {
                        const nextEnabled = !prev.enabled;
                        showTemporaryHud(nextEnabled ? 'Danmu ON' : 'Danmu OFF', 900);
                        return { ...prev, enabled: nextEnabled };
                      });
                    } else {
                      lastTwoFingerTapRef.current = now;
                    }
                  }
                }
              }}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button, input, form, a')) return;
                if (isScreenLocked || touchPinchRef.current.active) return;
                if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current);
                gestureStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  timeMs: Date.now(),
                  videoTime: videoRef.current?.currentTime || currentTime,
                  swiped: false,
                  axis: 'none',
                  startVal: 1,
                  longPressed: false,
                  preBoostRate: playbackRate,
                };
                if (editPlayerConfig.showLongPressSpeed) {
                  longPressTimerRef.current = window.setTimeout(() => {
                    const st = gestureStartRef.current;
                    if (!st || st.swiped || touchPinchRef.current.active) return;
                    st.longPressed = true;
                    if (videoRef.current) videoRef.current.playbackRate = 2.0;
                    if (dubAudioRef.current) dubAudioRef.current.playbackRate = 2.0;
                    setGestureHud({ label: '2.0x Speed' });
                  }, 420);
                }
              }}
              onPointerMove={(e) => {
                const st = gestureStartRef.current;
                if (!st || isScreenLocked || st.longPressed || touchPinchRef.current.active) return;
                const dx = e.clientX - st.x;
                const dy = e.clientY - st.y;
                const rect = e.currentTarget.getBoundingClientRect();

                if (st.axis === 'none') {
                  if (Math.abs(dx) > 22 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                    st.axis = 'seek';
                    st.swiped = true;
                  } else if (
                    !isFullscreen &&
                    dy > 18 &&
                    Math.abs(dy) > Math.abs(dx) * 1.25
                  ) {
                    st.axis = 'minimize';
                    st.swiped = true;
                    if (longPressTimerRef.current) {
                      window.clearTimeout(longPressTimerRef.current);
                      longPressTimerRef.current = null;
                    }
                  } else if (
                    isFullscreen &&
                    editPlayerConfig.showSideGestureBar &&
                    Math.abs(dy) > 20 &&
                    Math.abs(dy) > Math.abs(dx) * 1.15
                  ) {
                    const xPct = (st.x - rect.left) / Math.max(1, rect.width);
                    if (xPct < 0.28) {
                      st.axis = 'brightness';
                      st.swiped = true;
                      st.startVal = brightnessLevel;
                    } else if (xPct > 0.72) {
                      st.axis = 'volume';
                      st.swiped = true;
                      let curVol = videoRef.current?.volume ?? 0.8;
                      try {
                        const nativeVol = window.AndroidVolume?.getVolume?.();
                        if (typeof nativeVol === 'number' && nativeVol >= 0) curVol = nativeVol;
                      } catch {}
                      st.startVal = curVol;
                    }
                  }
                  if (st.swiped && longPressTimerRef.current) {
                    window.clearTimeout(longPressTimerRef.current);
                    longPressTimerRef.current = null;
                  }
                }

                if (st.axis === 'minimize') {
                  const pullY = Math.max(0, Math.min(140, dy));
                  setDragMinimizeY(pullY);
                  setGestureHud(
                    pullY >= GESTURE_THRESHOLDS.playerMinimizeOffsetY
                      ? { label: tx(language, "Release to Minimize", "Lepas untuk Miniplayer") }
                      : null
                  );
                } else if (st.axis === 'seek') {
                  const deltaSec = Math.round(dx * 0.25);
                  const target = Math.max(0, Math.min(effectiveDuration || 0, st.videoTime + deltaSec));
                  setGestureHud({
                    label: `${deltaSec >= 0 ? '+' : ''}${deltaSec}s (${formatPlaybackTime(target)})`,
                  });
                } else if (st.axis === 'brightness') {
                  const delta = -dy / Math.max(140, rect.height * 0.65);
                  const nextB = applyBrightness(st.startVal + delta);
                  setGestureHud({
                    label: `${tx(language, "Brightness", "Kecerahan")} ${Math.round(nextB * 100)}%`,
                  });
                } else if (st.axis === 'volume') {
                  const delta = -dy / Math.max(140, rect.height * 0.65);
                  const nextVol = Math.min(1, Math.max(0, st.startVal + delta));
                  userBaseVolumeRef.current = nextVol;
                  try {
                    window.AndroidVolume?.setVolume?.(nextVol);
                  } catch {}
                  if (videoRef.current) {
                    videoRef.current.volume = computeEffectivePlaybackVolume({
                      userBaselineVolume: nextVol,
                      aiDubActive: dubbingMode === 'ai' && isPlaying,
                      voiceDuckActive: voiceRemoteSpeaking,
                      voiceDuckFactor: 0.28,
                    });
                  }
                  setGestureHud({
                    label: `${tx(language, "Volume", "Volume")} ${Math.round(nextVol * 100)}%`,
                  });
                }
              }}
              onPointerUp={(e) => {
                if (longPressTimerRef.current) {
                  window.clearTimeout(longPressTimerRef.current);
                  longPressTimerRef.current = null;
                }
                const st = gestureStartRef.current;
                gestureStartRef.current = null;
                if (!st || isScreenLocked || touchPinchRef.current.active) {
                  setDragMinimizeY(0);
                  return;
                }

                if (st.longPressed) {
                  if (videoRef.current) videoRef.current.playbackRate = st.preBoostRate;
                  if (dubAudioRef.current) dubAudioRef.current.playbackRate = st.preBoostRate;
                  setGestureHud(null);
                  setDragMinimizeY(0);
                  return;
                }

                if (st.swiped) {
                  if (st.axis === 'minimize') {
                    const dy = e.clientY - st.y;
                    const dtSec = Math.max(0.016, (Date.now() - st.timeMs) / 1000);
                    const velY = dy / dtSec;
                    setDragMinimizeY(0);
                    setGestureHud(null);
                    if (
                      dy >= GESTURE_THRESHOLDS.playerMinimizeOffsetY ||
                      velY >= GESTURE_THRESHOLDS.playerMinimizeVelocityY
                    ) {
                      minimizeToMiniplayer();
                    }
                    return;
                  }
                  if (st.axis === 'seek') {
                    const dx = e.clientX - st.x;
                    const deltaSec = Math.round(dx * 0.25);
                    seekTo(st.videoTime + deltaSec);
                  }
                  setGestureHud(null);
                  return;
                }

                if ((e.target as HTMLElement).closest('button, input, form, a')) return;

                const rect = e.currentTarget.getBoundingClientRect();
                const xPct = (e.clientX - rect.left) / Math.max(1, rect.width);
                const now = Date.now();
                const prevTap = lastTapRef.current;

                if (prevTap && now - prevTap.time < 260) {
                  if (singleTapTimerRef.current) {
                    window.clearTimeout(singleTapTimerRef.current);
                    singleTapTimerRef.current = null;
                  }
                  lastTapRef.current = null;
                  bumpHudInteraction();
                  const doubleTapStep = Math.max(
                    5,
                    Math.min(60, Number(userSettings.playback.doubleTapSeekSeconds) || 10)
                  );
                  if (xPct < 0.33) {
                    seekTo((videoRef.current?.currentTime || currentTime) - doubleTapStep);
                    showTemporaryHud(`-${doubleTapStep}s`);
                  } else if (xPct > 0.67) {
                    seekTo((videoRef.current?.currentTime || currentTime) + doubleTapStep);
                    showTemporaryHud(`+${doubleTapStep}s`);
                  } else {
                    togglePlayPause();
                  }
                } else {
                  lastTapRef.current = { time: now, xPct };
                  singleTapTimerRef.current = window.setTimeout(() => {
                    lastTapRef.current = null;
                    setControlsVisible((v) => !v);
                    bumpHudInteraction();
                  }, 250);
                }
              }}
              onPointerCancel={() => {
                setDragMinimizeY(0);
                if (longPressTimerRef.current) {
                  window.clearTimeout(longPressTimerRef.current);
                  longPressTimerRef.current = null;
                }
                const st = gestureStartRef.current;
                gestureStartRef.current = null;
                if (st?.longPressed) {
                  if (videoRef.current) videoRef.current.playbackRate = st.preBoostRate;
                  if (dubAudioRef.current) dubAudioRef.current.playbackRate = st.preBoostRate;
                  setGestureHud(null);
                }
              }}
            >
              <div
                style={videoFrameBoxStyle}
                className="relative flex items-center justify-center overflow-hidden"
              >
                <video
                  key={activeVideo.id}
                  ref={attachVideoRef}
                  src={videoSrc}
                  poster={thumbSrc}
                  playsInline
                  preload="metadata"
                  loop={loopMode === 'single'}
                  style={videoTransformStyle}
                  onLoadStart={() => {
                    if (videoSrc) setIsBuffering(true);
                  }}
                  onLoadedMetadata={(e) => {
                    const el = e.currentTarget;
                    setIsBuffering(false);
                    setMediaError(null);
                    el.playbackRate = playbackRate;
                    setVideoDimensions({ w: el.videoWidth || 0, h: el.videoHeight || 0 });
                    const pending = pendingTrackRestoreRef.current;
                    if (pending) {
                      pendingTrackRestoreRef.current = null;
                      el.playbackRate = pending.rate;
                      const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : pending.time;
                      try {
                        el.currentTime = Math.min(dur, Math.max(0, pending.time));
                      } catch {}
                      if (pending.wasPlaying) el.play().catch(() => {});
                    } else if (activeClip && activeClip.videoId === activeVideo.id) {
                      try {
                        el.currentTime = activeClip.startSec;
                      } catch {}
                    } else if (
                      requestedInitialSeekSec !== null &&
                      initialSeekTargetRef.current?.videoId !== activeVideo.id
                    ) {
                      initialSeekTargetRef.current = { videoId: activeVideo.id, sec: requestedInitialSeekSec };
                      const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : requestedInitialSeekSec;
                      try {
                        el.currentTime = Math.min(dur, Math.max(0, requestedInitialSeekSec));
                      } catch {}
                    }
                    if (autoStartPlaybackRef.current) {
                      autoStartPlaybackRef.current = false;
                      el.play().catch(() => {});
                    }
                  }}
                  onCanPlay={(e) => {
                    setIsBuffering(false);
                    setMediaError(null);
                    if (autoStartPlaybackRef.current) {
                      autoStartPlaybackRef.current = false;
                      e.currentTarget.play().catch(() => {});
                    }
                  }}
                  onWaiting={() => {
                    setIsBuffering(true);
                    announcePlayerState('buffering', tx(language, "Buffering video", "Memuat video..."));
                  }}
                  onPlaying={() => {
                    setIsPlaying(true);
                    setIsBuffering(false);
                    setMediaError(null);
                    setIsVideoEndedState(false);
                    retentionStatsRef.current.lastTickMs = Date.now();
                  }}
                  onTimeUpdate={(e) => {
                    const vEl = e.currentTarget;
                    const activeReelClip =
                      highlightReelIdx >= 0 && highlightReelIdx < highlightReelQueue.length
                        ? highlightReelQueue[highlightReelIdx]
                        : null;
                    if (activeReelClip && vEl.currentTime >= activeReelClip.endSec) {
                      const nextIdx = highlightReelIdx + 1;
                      if (nextIdx < highlightReelQueue.length) {
                        setHighlightReelIdx(nextIdx);
                        vEl.currentTime = highlightReelQueue[nextIdx].startSec;
                      } else {
                        setHighlightReelIdx(-1);
                        vEl.pause();
                        setIsPlaying(false);
                        addToast('Highlights Reel selesai diputar.', 'success');
                      }
                    } else if (activeClip && activeClip.videoId === activeVideo.id) {
                      if (vEl.currentTime >= activeClip.endSec) {
                        if (loopMode === 'single') {
                          vEl.currentTime = activeClip.startSec;
                        } else {
                          vEl.pause();
                          setIsPlaying(false);
                        }
                      }
                    } else if (lineLoopRange && vEl.currentTime >= lineLoopRange.endSec) {
                      vEl.currentTime = lineLoopRange.startSec;
                    }
                    const aEl = dubAudioRef.current;
                    if (audioSrc && aEl && Number.isFinite(aEl.duration) && aEl.duration > 0) {
                      const shifted = Math.max(0, vEl.currentTime + activeAudioSyncOffsetMs / 1000);
                      const target = shifted % aEl.duration;
                      if (Math.abs(aEl.currentTime - target) > 0.45) {
                        try {
                          aEl.currentTime = target;
                        } catch {}
                      }
                    }
                    const sEl = signPipVideoRef.current;
                    if (signLangPipActive && signVideoSrc && sEl && Number.isFinite(sEl.duration) && sEl.duration > 0) {
                      const sTarget = Math.max(
                        0,
                        Math.min(sEl.duration, vEl.currentTime + (signLanguageTrack?.syncOffsetMs || 0) / 1000)
                      );
                      if (Math.abs(sEl.currentTime - sTarget) > 0.45) {
                        try {
                          sEl.currentTime = sTarget;
                        } catch {}
                      }
                    }
                    if (!vEl.paused && !vEl.ended) {
                      const now = Date.now();
                      const st = retentionStatsRef.current;
                      if (st.lastTickMs > 0) {
                        const dtSec = Math.min(2, (now - st.lastTickMs) / 1000);
                        st.watchedSec += dtSec;
                      }
                      st.lastTickMs = now;
                      st.maxReachedSec = Math.max(st.maxReachedSec, vEl.currentTime || 0);
                      if (now - st.lastFlushMs >= 5000) {
                        st.lastFlushMs = now;
                        flushRetentionTelemetry();
                      }

                      // Stage 13: Monotonic Spoiler Guard watch progress tracking
                      if (now - lastSpoilerSyncMsRef.current >= 2500) {
                        lastSpoilerSyncMsRef.current = now;
                        const curT = Math.floor(vEl.currentTime || 0);
                        setMaxReachedSec((prev) => Math.max(prev, curT));
                        recordMonotonicProgress(activeVideo.id, curT).catch(() => {});
                      }

                      // Stage 11: Series episode playback progress sync & >=90% auto-watched
                      const effDur =
                        Number.isFinite(vEl.duration) && vEl.duration > 0
                          ? vEl.duration
                          : activeVideo.durationSeconds || 0;
                      const crossed90 = effDur > 0 && vEl.currentTime / effDur >= 0.9;
                      if (
                        effDur > 0 &&
                        (now - lastSeriesSyncMsRef.current >= 2500 ||
                          (crossed90 && !seriesWatchedNotifiedRef.current.has(activeVideo.id)))
                      ) {
                        lastSeriesSyncMsRef.current = now;
                        syncEpisodePlaybackProgress({
                          videoId: activeVideo.id,
                          currentTimeSec: vEl.currentTime,
                          durationSec: effDur,
                        })
                          .then((prog) => {
                            if (prog?.watched) {
                              setWatchedEpisodeIds((prev) =>
                                prev.has(activeVideo.id) ? prev : new Set([...prev, activeVideo.id])
                              );
                              if (!seriesWatchedNotifiedRef.current.has(activeVideo.id)) {
                                seriesWatchedNotifiedRef.current.add(activeVideo.id);
                              }
                            }
                          })
                          .catch(() => {});
                      }

                      // Stage 11: Interactive video events trigger (Decision Point / Quiz / Poll)
                      if (
                        interactiveEvents.length > 0 &&
                        !activeInteractiveEvent &&
                        !showInteractivePathSummary
                      ) {
                        const due = interactiveEvents.find(
                          (ev) =>
                            !answeredInteractiveIds.has(ev.id) &&
                            !triggeredInteractiveIdsRef.current.has(ev.id) &&
                            vEl.currentTime >= ev.timestampSec
                        );
                        if (due) {
                          triggeredInteractiveIdsRef.current.add(due.id);
                          vEl.pause();
                          setIsPlaying(false);
                          setActiveInteractiveEvent(due);
                        }
                      }
                    }
                  }}
                  onPlay={() => {
                    setIsPlaying(true);
                    setIsVideoEndedState(false);
                    retentionStatsRef.current.lastTickMs = Date.now();
                    announcePlayerState('playback_play', tx(language, "Video playing", "Memutar video"));
                  }}
                  onPause={(e) => {
                    setIsPlaying(false);
                    retentionStatsRef.current.lastTickMs = 0;
                    flushRetentionTelemetry();
                    announcePlayerState('playback_pause', tx(language, "Video paused", "Video dijeda"));
                    const curT = Math.floor(e.currentTarget.currentTime || 0);
                    setMaxReachedSec((prev) => Math.max(prev, curT));
                    recordMonotonicProgress(activeVideo.id, curT).catch(() => {});
                  }}
                  onEnded={(e) => {
                    setIsPlaying(false);
                    setIsVideoEndedState(true);
                    announcePlayerState('playback_ended', tx(language, "Video ended", "Video selesai"));
                    retentionStatsRef.current.maxReachedSec = Math.max(
                      retentionStatsRef.current.maxReachedSec,
                      effectiveDuration || currentTime
                    );
                    flushRetentionTelemetry();
                    const finalT = Math.floor(effectiveDuration || e.currentTarget.currentTime || currentTime || 0);
                    setMaxReachedSec((prev) => Math.max(prev, finalT));
                    recordMonotonicProgress(activeVideo.id, finalT).catch(() => {});

                    // Stage 11: Mark series episode watched & mark interactive path completed
                    const endDur = effectiveDuration || currentTime || 100;
                    syncEpisodePlaybackProgress({
                      videoId: activeVideo.id,
                      currentTimeSec: endDur,
                      durationSec: endDur,
                    })
                      .then((prog) => {
                        if (prog?.watched) {
                          setWatchedEpisodeIds((prev) => new Set([...prev, activeVideo.id]));
                        }
                      })
                      .catch(() => {});

                    if (interactivePath && interactivePath.steps.length > 0) {
                      markInteractivePathCompleted(activeVideo.id)
                        .then((updatedPath) => {
                          if (updatedPath) setInteractivePath(updatedPath);
                          setShowInteractivePathSummary(true);
                        })
                        .catch(() => {});
                    }

                    if (pauseAtEndOfEpisode || bedtimeActive) {
                      if (bedtimeActive) {
                        addToast(tx(language, 'Sleep mode active — autoplay paused.', 'Mode Tidur aktif — putar otomatis dijeda.'), 'info');
                      }
                      setPauseAtEndOfEpisode(false);
                      setTimerRemainingSec(null);
                      setActiveTimerPreset('off');
                      return;
                    }
                    if (loopMode === 'list' || autoPlayNext) {
                      if ((activeVideo.endScreens || []).length > 0 && !endScreenDismissed) {
                        return;
                      }
                      resolveNextSeriesEpisode(activeVideo.id)
                        .then((res) => {
                          if (res.nextEpisode) {
                            autoStartPlaybackRef.current = true;
                            navigate(`/watch/${res.nextEpisode.id}`);
                          } else if (nextEpisode) {
                            autoStartPlaybackRef.current = true;
                            navigate(`/watch/${nextEpisode.id}`);
                          } else if (loopMode === 'list' && videoRef.current) {
                            videoRef.current.currentTime = 0;
                            videoRef.current.play().catch(() => {});
                          }
                        })
                        .catch(() => {
                          if (nextEpisode) {
                            autoStartPlaybackRef.current = true;
                            navigate(`/watch/${nextEpisode.id}`);
                          } else if (loopMode === 'list' && videoRef.current) {
                            videoRef.current.currentTime = 0;
                            videoRef.current.play().catch(() => {});
                          }
                        });
                    }
                  }}
                  onError={(e) => {
                    const el = e.currentTarget;
                    if (!el.currentSrc && !videoSrc) return;
                    if (videoSrc && /^https?:\/\//i.test(videoSrc) && !remoteFallbackUrl) {
                      const localBackup = activeVideo.isShort ? './KuropeningV.mp4' : './KuropeningH.mp4';
                      setRemoteFallbackUrl(localBackup);
                      setIsBuffering(true);
                      setMediaError(null);
                      return;
                    }
                    setIsBuffering(false);
                    setIsPlaying(false);
                    const errMsg =
                      tx(language, "Video failed to load. Check connection or reload.", "Video gagal dimuat. Periksa koneksi internet atau muat ulang.");
                    setMediaError(errMsg);
                    announcePlayerState('media_error', errMsg, 'assertive');
                  }}
                  className={`w-full h-full ${videoObjectClass} bg-black cursor-pointer ${
                    useCanvasRenderer ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                {useCanvasRenderer && (
                  <canvas
                    ref={renderCanvasRef}
                    style={videoTransformStyle}
                    className={`absolute inset-0 w-full h-full ${videoObjectClass} pointer-events-none z-[2]`}
                  />
                )}
              </div>

              {/* Screen Reader Deduplicated Live Region */}
              <div
                className="sr-only"
                role="status"
                aria-live={playerAnnouncement?.politeness || 'polite'}
                aria-atomic="true"
                data-testid="watch_aria_live_region"
              >
                {playerAnnouncement?.text || ''}
              </div>

              {/* Sign Language PiP Toggle Button when SL track exists */}
              {signLanguageTrack && signVideoSrc && (
                <button
                  type="button"
                  data-sfx={signLangPipActive ? 'toggleOff' : 'toggleOn'}
                  data-testid="watch_sign_language_toggle"
                  aria-pressed={signLangPipActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    const next = !signLangPipActive;
                    setSignLangPipActive(next);
                    saveSubtitleReadabilityPrefs({ signLanguagePipEnabled: next });
                    announcePlayerState(
                      'track_sign_language',
                      next ? 'Bahasa isyarat diaktifkan' : 'Bahasa isyarat dimatikan'
                    );
                  }}
                  className={`absolute top-2.5 left-2.5 z-[18] min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 backdrop-blur-sm cursor-pointer ${
                    signLangPipActive
                      ? 'bg-[#2596be]/85 border-[#38bdf8] text-white'
                      : 'bg-black/65 border-white/20 text-slate-200 hover:bg-black/85'
                  }`}
                >
                  <HandMetal className="w-3.5 h-3.5" />
                  <span>{tx(language, "Sign", "Isyarat")}</span>
                </button>
              )}

              {/* Sign Language Synchronized Resizable & Repositionable PiP Overlay */}
              {signLanguageTrack && signVideoSrc && signLangPipActive && (
                <div
                  role="region"
                  tabIndex={0}
                  aria-label={
                    tx(language, "Sign Language window (use arrow keys to move)", "Jendela Bahasa Isyarat (gunakan tombol panah untuk menggeser)")
                  }
                  data-testid="watch_sign_language_pip"
                  style={{
                    left: `${signLangPipPos.xPct}%`,
                    top: `${signLangPipPos.yPct}%`,
                    width:
                      a11yPrefs.signLanguagePipSize === 'lg'
                        ? '34%'
                        : a11yPrefs.signLanguagePipSize === 'sm'
                          ? '20%'
                          : '26%',
                    minWidth: '96px',
                  }}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    signDragRef.current = {
                      startX: e.clientX,
                      startY: e.clientY,
                      origX: signLangPipPos.xPct,
                      origY: signLangPipPos.yPct,
                    };
                  }}
                  onPointerMove={(e) => {
                    const drag = signDragRef.current;
                    const box = playerContainerRef.current?.getBoundingClientRect();
                    if (!drag || !box || box.width <= 0 || box.height <= 0) return;
                    const dxPct = ((e.clientX - drag.startX) / box.width) * 100;
                    const dyPct = ((e.clientY - drag.startY) / box.height) * 100;
                    setSignLangPipPos(clampSignLanguagePipPosition(drag.origX + dxPct, drag.origY + dyPct));
                  }}
                  onPointerUp={() => {
                    signDragRef.current = null;
                  }}
                  onKeyDown={(e) => {
                    const step = 4;
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSignLangPipPos((p) => clampSignLanguagePipPosition(p.xPct - step, p.yPct));
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSignLangPipPos((p) => clampSignLanguagePipPosition(p.xPct + step, p.yPct));
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setSignLangPipPos((p) => clampSignLanguagePipPosition(p.xPct, p.yPct - step));
                    } else if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setSignLangPipPos((p) => clampSignLanguagePipPosition(p.xPct, p.yPct + step));
                    }
                  }}
                  className="absolute z-[19] aspect-video rounded-xl overflow-hidden border-2 border-[#38bdf8]/80 bg-black shadow-2xl touch-none cursor-grab focus:outline-none focus:ring-2 focus:ring-[#f472b6]"
                >
                  <video
                    ref={attachSignPipVideoRef}
                    src={signVideoSrc}
                    muted
                    playsInline
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-1 p-1 bg-gradient-to-b from-black/80 to-transparent">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const order: SubtitleReadabilityPrefs['signLanguagePipSize'][] = ['sm', 'md', 'lg'];
                        const nextSize = order[(order.indexOf(a11yPrefs.signLanguagePipSize) + 1) % order.length];
                        const updated = saveSubtitleReadabilityPrefs({ signLanguagePipSize: nextSize });
                        setA11yPrefs(updated);
                      }}
                      className="px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-bold text-white cursor-pointer"
                      aria-label={
                        tx(language, "Resize sign language window", "Ubah ukuran jendela bahasa isyarat")
                      }
                    >
                      {a11yPrefs.signLanguagePipSize.toUpperCase()}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSignLangPipActive(false);
                        saveSubtitleReadabilityPrefs({ signLanguagePipEnabled: false });
                      }}
                      className="p-0.5 rounded bg-black/70 text-white cursor-pointer"
                      aria-label={tx(language, "Close sign language window", "Tutup jendela bahasa isyarat")}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}

              {/* Brightness Dimming Overlay */}
              {brightnessLevel < 0.99 && (
                <div
                  style={{ opacity: Math.min(0.75, Math.max(0, (1 - brightnessLevel) * 0.78)) }}
                  className="absolute inset-0 bg-black pointer-events-none z-[4]"
                />
              )}

              {audioSrc && (
                <audio
                  ref={attachDubAudioRef}
                  src={audioSrc}
                  loop={!isAdAudioTrackActive}
                  preload="auto"
                  className="hidden"
                  onLoadedMetadata={(e) => {
                    const aEl = e.currentTarget;
                    const vEl = videoRef.current;
                    aEl.playbackRate = playbackRate;
                    if (vEl && Number.isFinite(aEl.duration) && aEl.duration > 0) {
                      const shifted = Math.max(0, vEl.currentTime + activeAudioSyncOffsetMs / 1000);
                      try {
                        aEl.currentTime = shifted % aEl.duration;
                      } catch {}
                    }
                    if (isPlaying) aEl.play().catch(() => {});
                  }}
                />
              )}

              {/* Audio Mode Overlay */}
              {audioMode && (
                <div className="absolute inset-0 z-10 bg-[#050a16]/95 flex flex-col items-center justify-center gap-2 text-center px-4">
                  <div className="w-14 h-14 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/50 flex items-center justify-center">
                    <Headphones className="w-7 h-7 text-[#38bdf8]" />
                  </div>
                  <p className="text-xs font-extrabold text-white">
                    {tx(language, "Audio Mode Active", "Mode Audio Aktif")}
                  </p>
                  <button
                    type="button"
                    data-sfx="toggleOff"
                    onPointerDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onClick={() => setAudioMode(false)}
                    className="px-3 py-1 rounded-full bg-[#2596be] text-white text-[11px] font-bold cursor-pointer"
                  >
                    {tx(language, "Switch to Video", "Kembali ke Video")}
                  </button>
                </div>
              )}

              {danmuConfig.enabled && hiddenDanmuCount > 0 && (
                <button
                  type="button"
                  data-sfx="confirm"
                  data-testid="danmu_reveal_spoilers_pill"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setRevealAllDanmuSpoilers(true);
                  }}
                  className="absolute top-12 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/90 border border-amber-400/50 text-amber-200 text-[10px] font-bold shadow-lg cursor-pointer"
                >
                  <ShieldAlert className="w-3 h-3 text-amber-300" />
                  <span>
                    {txf(language, "spoilerDanmakuHiddenShow", "{hiddenDanmuCount} Danmaku Spoiler disembunyikan • Tampilkan", { hiddenDanmuCount })}
                  </span>
                </button>
              )}

              {spoilerVideoEval.shouldConceal && (
                <div
                  data-testid="watch_video_spoiler_shield"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-30 bg-[#040915]/90 backdrop-blur-2xl flex flex-col items-center justify-center p-5 text-center space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-black uppercase">
                    {spoilerVideoEval.badgeLabel || (tx(language, "Spoiler-Heavy Video", "Video Penuh Spoiler"))}
                  </span>
                  <p className="text-xs text-slate-300 max-w-xs">
                    {tx(language, "This video is marked as spoiler-heavy by its creator.", "Video ini ditandai mengandung spoiler berat oleh kreator.")}
                  </p>
                  <button
                    type="button"
                    data-sfx="confirm"
                    data-testid="watch_reveal_video_spoiler_btn"
                    onClick={() => setVideoSpoilerRevealed(true)}
                    className="kuro-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#050811] text-xs font-black cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{tx(language, "Reveal Video", "Tetap Putar Video")}</span>
                  </button>
                </div>
              )}

              {/* Floating Horizontal-Scrolling Danmaku Layer (Tap Danmu to Like / Report) */}
              {danmuConfig.enabled && activeDanmaku.length > 0 && (
                <div
                  style={{ opacity: danmuConfig.opacity / 100 }}
                  className={`absolute inset-x-0 top-10 ${
                    danmuConfig.area === 'top'
                      ? 'bottom-1/2'
                      : danmuConfig.area === 'half'
                        ? 'bottom-24'
                        : 'bottom-12'
                  } overflow-hidden pointer-events-none z-10`}
                >
                  {activeDanmaku.map((d, idx) => {
                    const isSelected = selectedDanmuItem?.id === d.id;
                    const isLiked = Boolean(likedDanmuIds[d.id]);
                    const styleClasses = getDanmuStyleClasses(d.style);
                    const baseClass = `px-2.5 py-0.5 rounded-full font-extrabold drop-shadow whitespace-nowrap ${styleClasses} ${
                      isSelected ? 'ring-2 ring-[#38bdf8]' : ''
                    } ${
                      danmuConfig.fontSize === 'small'
                        ? 'text-[10px]'
                        : danmuConfig.fontSize === 'large'
                          ? 'text-sm'
                          : 'text-xs'
                    }`;
                    const inlineDanmuStyle = getDanmuInlineStyle(d.style, d.color);
                    return (
                      <div
                        key={d.id}
                        style={{
                          top: `${6 + (idx % 5) * 18}%`,
                          transform: 'translate3d(0, 0, 0)',
                          animationDuration:
                            danmuConfig.speed === 'slow'
                              ? '10s'
                              : danmuConfig.speed === 'fast'
                                ? '4s'
                                : '6.5s',
                          animationPlayState:
                            isPlaying && !isSelected && (typeof document === 'undefined' || !document.hidden)
                              ? 'running'
                              : 'paused',
                        }}
                        className="absolute inset-x-0 flex justify-start animate-kuro-danmu pointer-events-none"
                      >
                        {userSettings.playback.danmuQuickSelect && editPlayerConfig.showDanmuTapAction && !isScreenLocked ? (
                          <button
                            type="button"
                            data-sfx="regular"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedDanmuItem((prev) => (prev?.id === d.id ? null : d));
                            }}
                            style={inlineDanmuStyle}
                            className={`${baseClass} pointer-events-auto cursor-pointer hover:bg-black/80 transition-colors`}
                          >
                            {d.text}
                            {isLiked && <Heart className="w-3 h-3 fill-[#38bdf8] text-[#38bdf8] inline ml-1" />}
                          </button>
                        ) : (
                          <span style={inlineDanmuStyle} className={baseClass}>
                            {d.text}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Single-tap Danmu Action Popover (Like / Report) */}
              {selectedDanmuItem && !isScreenLocked && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className={`absolute left-1/2 -translate-x-1/2 ${
                    isFullscreen ? 'bottom-24' : 'bottom-14'
                  } z-40 flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#0d172a]/95 border border-[#2a3f66] shadow-2xl`}
                >
                  <span className="text-[11px] font-bold text-white max-w-[140px] truncate">
                    "{selectedDanmuItem.text}"
                  </span>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => {
                      const targetId = selectedDanmuItem.id;
                      const nextLiked = !likedDanmuIds[targetId];
                      if (nextLiked) {
                        soundManager.playToggleOn();
                      } else {
                        soundManager.playToggleOff();
                      }
                      setLikedDanmuIds((prev) => {
                        const next = { ...prev, [targetId]: !prev[targetId] };
                        try {
                          localStorage.setItem('kurotube_liked_danmu', JSON.stringify(next));
                        } catch {}
                        addToast(
                          next[targetId]
                            ? tx(language, "Danmu liked", "Danmu disukai")
                            : tx(language, "Danmu unliked", "Batal menyukai danmu"),
                          'info'
                        );
                        return next;
                      });
                      setSelectedDanmuItem(null);
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                      likedDanmuIds[selectedDanmuItem.id]
                        ? 'bg-[#2596be] text-white'
                        : 'bg-[#172542] text-slate-200 hover:bg-[#1f3359]'
                    }`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>{tx(language, "Like", "Suka")}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={async () => {
                      const txt = selectedDanmuItem.text;
                      setSelectedDanmuItem(null);
                      try {
                        await navigator.clipboard?.writeText(txt);
                        addToast(tx(language, "Danmu copied", "Danmu disalin"), 'success');
                      } catch {
                        addToast(tx(language, "Copy failed", "Gagal menyalin danmu"), 'warning');
                      }
                    }}
                    className="px-2.5 py-1 rounded-full bg-[#172542] hover:bg-[#1f3359] text-sky-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{tx(language, "Copy", "Salin")}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      const dm = selectedDanmuItem;
                      setSelectedDanmuItem(null);
                      submitReport('video', activeVideo.id, 'danmaku_report', dm.text).catch(() => {});
                      addToast(
                        tx(language, "Danmu reported", "Danmu dilaporkan"),
                        'info'
                      );
                    }}
                    className="px-2.5 py-1 rounded-full bg-[#172542] hover:bg-rose-950/60 text-rose-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Flag className="w-3 h-3" />
                    <span>{tx(language, "Report", "Laporkan")}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setSelectedDanmuItem(null)}
                    aria-label="Close"
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Malformed Subtitle / SDH Surface Notice */}
              {subtitleMode === 'demo' && subtitleValidationNotice && (
                <div
                  data-testid="subtitle_malformed_notice"
                  className="pointer-events-none absolute top-3 right-3 z-20 max-w-[70%] px-2.5 py-1 rounded-lg bg-amber-950/90 border border-amber-400/50 text-amber-200 text-[10px] font-semibold shadow-lg"
                >
                  {subtitleValidationNotice}
                </div>
              )}

              {/* Real Synced & Translated Subtitles + Accessibility Readability Styling & CPS Hint */}
              {subtitleMode !== 'off' && activeSubtitleCue && (() => {
                const primaryLine =
                  subtitleMode === 'demo'
                    ? activeSubtitleCue.text
                    : translatedCueText || activeSubtitleCue.text;
                const secondaryLine =
                  subtitleMode === 'demo'
                    ? bilingualSubtitles &&
                      translatedCueText &&
                      translatedCueText.trim() !== activeSubtitleCue.text.trim()
                      ? translatedCueText
                      : ''
                    : bilingualSubtitles &&
                        translatedCueText &&
                        translatedCueText.trim() !== activeSubtitleCue.text.trim()
                      ? activeSubtitleCue.text
                      : '';
                const subPositionClass = isFullscreen
                  ? controlsVisible || landscapeDanmuFocused
                    ? 'bottom-6 -translate-y-[72px]'
                    : 'bottom-6 translate-y-0'
                  : controlsVisible || !isPlaying
                    ? 'bottom-3 -translate-y-9'
                    : 'bottom-3 translate-y-0';
                const contrastStyle = getContrastPresetStyles(a11yPrefs.contrastPreset);
                const cueDur = Math.max(0.25, activeSubtitleCue.endSec - activeSubtitleCue.startSec);
                const cueCps = Number(
                  (primaryLine.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().length / cueDur).toFixed(1)
                );
                const isFastReadingCue =
                  a11yPrefs.readingSpeedHints && cueCps > a11yPrefs.maxCpsThreshold;

                const canRepositionSub = Boolean(userSettings.playback.subtitleRepositioning && !isScreenLocked);
                const canFeedbackSub = Boolean(userSettings.playback.subtitleFeedbackMode && !isScreenLocked);
                const interactiveSub = canRepositionSub || canFeedbackSub;
                const appliedOffsetPx = userSettings.playback.subtitleRepositioning ? subtitleOffsetPx : 0;

                return (
                  <div
                    style={appliedOffsetPx !== 0 ? { marginBottom: `${-appliedOffsetPx}px` } : undefined}
                    className={`${interactiveSub ? 'pointer-events-auto' : 'pointer-events-none'} absolute inset-x-4 ${subPositionClass} flex flex-col items-center gap-1 text-center z-10 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  >
                    {isFastReadingCue && (
                      <span
                        data-testid="subtitle_cps_hint"
                        className="px-2 py-0.5 rounded-full bg-amber-500/90 text-[#050811] text-[9px] font-black tracking-wide"
                      >
                        {txf(language, "fastReadCps", "Baca cepat • {cueCps} kar/dtk", { cueCps })}
                      </span>
                    )}
                    {secondaryLine && (
                      <span
                        style={{
                          letterSpacing: `${a11yPrefs.letterSpacingEm}em`,
                          lineHeight: a11yPrefs.lineHeight,
                          fontSize: `${Math.round(Math.max(75, Math.min(200, userSettings.advanced.subtitleFontSizePercent || 100)) * 0.88)}%`,
                          backgroundColor: `rgba(0, 0, 0, ${Math.max(0, Math.min(1, userSettings.advanced.subtitleBgOpacity ?? 0.72))})`,
                        }}
                        className={`px-2.5 py-0.5 rounded text-slate-300 font-semibold max-w-[90%] ${
                          largeSubtitles ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'
                        }`}
                      >
                        {secondaryLine}
                      </span>
                    )}
                    <span
                      data-testid="active_subtitle_cue"
                      onPointerDown={
                        canRepositionSub
                          ? (e) => {
                              e.stopPropagation();
                              subDragStartRef.current = {
                                startY: e.clientY,
                                startOffset: subtitleOffsetPx,
                                moved: false,
                              };
                            }
                          : canFeedbackSub
                            ? (e) => e.stopPropagation()
                            : undefined
                      }
                      onPointerMove={
                        canRepositionSub
                          ? (e) => {
                              const drag = subDragStartRef.current;
                              if (!drag) return;
                              const dy = e.clientY - drag.startY;
                              if (Math.abs(dy) > 4) drag.moved = true;
                              if (drag.moved) {
                                const nextOff = Math.max(-140, Math.min(40, Math.round(drag.startOffset + dy)));
                                setSubtitleOffsetPx(nextOff);
                              }
                            }
                          : undefined
                      }
                      onPointerUp={
                        canRepositionSub
                          ? () => {
                              const drag = subDragStartRef.current;
                              subDragStartRef.current = null;
                              if (drag?.moved) {
                                try {
                                  localStorage.setItem('kurotube_sub_offset_px', String(subtitleOffsetPx));
                                } catch {}
                              } else if (canFeedbackSub) {
                                setSubtitleFeedbackCue(primaryLine);
                                setSubtitleFeedbackNote('');
                              }
                            }
                          : undefined
                      }
                      onClick={
                        canFeedbackSub && !canRepositionSub
                          ? (e) => {
                              e.stopPropagation();
                              setSubtitleFeedbackCue(primaryLine);
                              setSubtitleFeedbackNote('');
                            }
                          : undefined
                      }
                      style={{
                        color: contrastStyle.textColor,
                        backgroundColor:
                          a11yPrefs.contrastPreset === 'default'
                            ? `rgba(0, 0, 0, ${Math.max(0, Math.min(1, userSettings.advanced.subtitleBgOpacity ?? 0.72))})`
                            : contrastStyle.bgColor,
                        border: `1px solid ${contrastStyle.borderColor}`,
                        letterSpacing: `${a11yPrefs.letterSpacingEm}em`,
                        lineHeight: a11yPrefs.lineHeight,
                        fontSize: `${Math.max(75, Math.min(200, userSettings.advanced.subtitleFontSizePercent || 100))}%`,
                        touchAction: canRepositionSub ? 'none' : undefined,
                      }}
                      className={`px-3 py-1 rounded-lg font-extrabold shadow-lg max-w-[92%] ${
                        canRepositionSub ? 'cursor-ns-resize' : canFeedbackSub ? 'cursor-pointer hover:ring-1 hover:ring-[#38bdf8]' : ''
                      } ${
                        largeSubtitles ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
                      }`}
                    >
                      {primaryLine}
                    </span>
                  </div>
                );
              })()}

              {/* D: One-tap Skip Intro / Outro button */}
              {activeSkipMarker && (
                <button
                  type="button"
                  data-sfx="confirm"
                  data-testid="skip_segment_button"
                  onClick={(e) => {
                    e.stopPropagation();
                    seekTo(activeSkipMarker.endSec || activeSkipMarker.startSec + 10);
                    addToast(
                      txf(language, "skipped", "Melewati {label}", { label: activeSkipMarker.label }),
                      'info'
                    );
                  }}
                  className="absolute right-3 bottom-16 z-20 px-3.5 py-2 rounded-xl bg-black/85 hover:bg-black border border-emerald-400/70 text-emerald-300 text-xs font-black flex items-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>{activeSkipMarker.label || (tx(language, "Skip", "Lewati"))}</span>
                </button>
              )}

              {/* Gesture HUD Badge (Double-Tap +/-10s, Swipe Seek, 2.0x Hold) */}
              {gestureHud && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-25">
                  <div className="px-4 py-1.5 rounded-full bg-black/80 border border-[#38bdf8]/60 text-xs font-black text-[#38bdf8] shadow-xl">
                    {gestureHud.label}
                  </div>
                </div>
              )}

              {/* Loading / Buffering Overlay */}
              {((!videoSrc && (isDetailsLoading || Boolean(rawVideoSrc))) || isBuffering) && !mediaError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 pointer-events-none z-10 gap-2">
                  <Loader2 className="w-8 h-8 text-[#38bdf8] animate-spin" />
                  <span className="text-[11px] font-bold text-slate-200">
                    {!videoSrc
                      ? tx(language, "Preparing media...", "Menyiapkan media...")
                      : tx(language, "Loading video...", "Memuat video...")}
                  </span>
                </div>
              )}

              {/* Media Error Overlay */}
              {mediaError && !isWaitingForPremiere && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4 text-center z-20 gap-3">
                  <AlertTriangle className="w-8 h-8 text-amber-400" />
                  <p className="text-xs font-semibold text-slate-200 max-w-xs">{mediaError}</p>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={handleRetryVideoLoad}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{tx(language, "Reload", "Muat Ulang")}</span>
                  </button>
                </div>
              )}

              {/* Stage 11: Object-pooled Floating Timeline Emoji Reactions */}
              <TimelineReactionsFloatingOverlay
                reactions={timelineReactions}
                currentTime={currentTime}
                isPlaying={isPlaying}
                disabled={Boolean(activeVideo.timelineReactionsDisabled)}
                burstSignal={null}
              />

              {/* Stage 11: Interactive Branching Decision / Quiz / Poll / Path Summary Overlay */}
              <InteractiveOverlay
                activeEvent={activeInteractiveEvent}
                path={interactivePath}
                showPathSummary={showInteractivePathSummary}
                onSelectChoice={handleSelectInteractiveChoice}
                onDismissEvent={handleDismissInteractiveEvent}
                onRestartFromStep={handleRestartInteractiveFromStep}
                onClosePathSummary={() => setShowInteractivePathSummary(false)}
              />

              {/* Stage 7: Premiere Waiting Room Countdown Overlay */}
              {isWaitingForPremiere && (
                <div className="absolute inset-0 z-30 bg-[#050914]/98 flex flex-col items-center justify-center p-4 text-center">
                  {thumbSrc && (
                    <img
                      src={thumbSrc}
                      alt={activeVideo.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                    />
                  )}
                  <div className="relative z-10 max-w-sm space-y-2.5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f472b6]/20 border border-[#f472b6]/50 text-[#f472b6] text-[11px] font-bold">
                      <ScheduleIcon size={14} />
                      <span>{tx(language, "PREMIERE WAITING ROOM", "RUANG TUNGGU PREMIERE")}</span>
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-white line-clamp-2">
                      {activeVideo.title}
                    </h2>
                    <div className="text-xl sm:text-2xl font-black text-[#38bdf8] font-mono tracking-wider">
                      {formatPremiereCountdownText(scheduledTimestampMs, premiereNowMs)}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {tx(language, "Scheduled premiere:", "Dijadwalkan tayang:")}{' '}
                      {new Date(scheduledTimestampMs).toLocaleString(getIntlLocale(language))}
                    </p>
                  </div>
                </div>
              )}

              {/* Stage 7: Floating In-Video Card Overlay */}
              {!isWaitingForPremiere && activeVideoCard && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute top-12 right-3 z-25 max-w-[230px] rounded-xl bg-[#0e172a]/92 border border-[#38bdf8]/50 shadow-2xl p-2.5 flex items-center gap-2"
                >
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() =>
                      handleOverlayTargetNavigate(
                        activeVideoCard.type,
                        activeVideoCard.targetId,
                        activeVideoCard.title
                      )
                    }
                    className="flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#2596be]/25 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
                      <CardOverlayIcon size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold text-[#38bdf8] uppercase">
                        {activeVideoCard.teaserText || activeVideoCard.type}
                      </div>
                      <div className="text-xs font-bold text-white truncate">
                        {activeVideoCard.title}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-sfx="cancel"
                    aria-label={tx(language, "Close card", "Tutup kartu")}
                    onClick={() =>
                      setDismissedCardIds((prev) => ({ ...prev, [activeVideoCard.id]: true }))
                    }
                    className="w-7 h-7 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <CloseIcon size={14} />
                  </button>
                </div>
              )}

              {/* Stage 7: Interactive End Screens Overlay */}
              {!isWaitingForPremiere && activeEndScreens.length > 0 && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-25 bg-black/80 flex flex-col justify-center p-3 sm:p-5 gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                      {tx(language, "End Screen Recommendations", "Rekomendasi Akhir Video")}
                    </span>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setEndScreenDismissed(true)}
                      aria-label={tx(language, "Close End Screen", "Tutup Layar Akhir")}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer"
                    >
                      {tx(language, "Close", "Tutup")}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[70%] overflow-y-auto no-scrollbar">
                    {activeEndScreens.map((es) => (
                      <button
                        key={es.id}
                        type="button"
                        data-sfx="navigation"
                        onClick={() =>
                          handleOverlayTargetNavigate(es.type, es.targetId, es.title)
                        }
                        className="p-2.5 rounded-xl bg-[#10182b]/95 hover:bg-[#16223d] border border-[#38bdf8]/40 flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#2596be]/25 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
                          {es.type === 'video' ? (
                            <PlayIcon size={16} />
                          ) : (
                            <LinkIcon size={16} />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold uppercase text-[#38bdf8]">
                            {es.type === 'channel'
                              ? tx(language, "Channel", "Kanal")
                              : es.type === 'playlist'
                              ? 'Playlist'
                              : tx(language, "Up Next", "Tonton Berikutnya")}
                          </div>
                          <div className="text-xs font-bold text-white truncate">{es.title}</div>
                          {es.subtitle && (
                            <div className="text-[10px] text-slate-400 truncate">{es.subtitle}</div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Hover Scrub Tooltip */}
              {hoverTime !== null && (
                <div
                  style={{ left: `calc(${Math.min(86, Math.max(14, hoverPercent))}% - 56px)` }}
                  className="absolute bottom-14 w-28 flex flex-col items-center pointer-events-none z-40"
                >
                  {spriteFrameStyle && (
                    <div
                      style={spriteFrameStyle}
                      className="w-28 aspect-video rounded-lg border-2 border-[#38bdf8] shadow-xl bg-slate-900"
                    />
                  )}
                  <span className="mt-1 px-2 py-0.5 rounded bg-black/90 text-[10px] font-bold text-white tabular-nums">
                    {formatPlaybackTime(hoverTime)}
                  </span>
                </div>
              )}

              {/* Resume Position Banner */}
              {!isFullscreen && showResumeBanner && resumedFrom !== null && resumedFrom > 0 && (
                <div className="absolute top-12 left-3 right-3 z-20 flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#091224]/90 border border-[#38bdf8]/45 shadow-lg">
                  <div className="flex items-center gap-2 min-w-0">
                    <Clock className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                    <span className="text-[11px] font-semibold text-white truncate">
                      {txf(language, "resumedFrom", "Dilanjutkan dari {value1}", { value1: formatPlaybackTime(resumedFrom) })}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onPointerDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onClick={() => {
                      restartFromBeginning();
                      setShowResumeBanner(false);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-[#2596be]/25 text-[10px] font-bold text-[#38bdf8] shrink-0 cursor-pointer"
                  >
                    {tx(language, "Restart", "Dari awal")}
                  </button>
                </div>
              )}

              {/* PORTRAIT OVERLAY CONTROLS (YouTube-style tap toggle + auto-hide) */}
              {!isFullscreen && (() => {
                const portraitHudVisible =
                  controlsVisible || !isPlaying || isHudBusy;
                return (
                  <div
                    className={`absolute inset-0 z-20 transition-opacity duration-200 ${
                      portraitHudVisible ? 'opacity-100 pointer-events-none' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    {/* Top Bar: Back + Home | Audio Mode + TV Cast + Three-Dots */}
                    <div
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        bumpHudInteraction();
                      }}
                      onTouchStart={(e) => e.stopPropagation()}
                      className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-2.5 pt-2 pb-5 bg-gradient-to-b from-black/80 via-black/35 to-transparent ${
                        portraitHudVisible ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={() => navigate(-1)}
                          aria-label={tx(language, "Back", "Kembali")}
                          data-testid="player_back_button"
                          className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <ArrowLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={minimizeToMiniplayer}
                          aria-label={tx(language, "Minimize to Miniplayer", "Perkecil ke Miniplayer")}
                          data-testid="player_minimize_button"
                          className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Minimize2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate('/')}
                          aria-label={tx(language, "Home", "Beranda")}
                          data-testid="player_home_button"
                          className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Home className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          data-sfx={audioMode ? 'toggleOff' : 'toggleOn'}
                          onClick={() => {
                            bumpHudInteraction();
                            setAudioMode((p) => !p);
                          }}
                          aria-label={tx(language, "Audio Mode", "Mode Audio")}
                          className={`w-10 h-10 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer ${
                            audioMode ? 'text-[#38bdf8]' : 'text-white'
                          }`}
                        >
                          <Headphones className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="confirm"
                          onClick={() => {
                            bumpHudInteraction();
                            handleTriggerCast();
                          }}
                          aria-label="Cast"
                          className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Cast className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            bumpHudInteraction();
                            setActiveSheet('main');
                          }}
                          aria-label={tx(language, "Settings menu", "Menu Pengaturan")}
                          data-testid="player_three_dots_button"
                          className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Center Play/Pause Button (visible when Portrait HUD is visible or paused) */}
                    {videoSrc && !isBuffering && !mediaError && portraitHudVisible && (
                      <button
                        type="button"
                        data-sfx="confirm"
                        data-testid="portrait_center_play_pause"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          bumpHudInteraction();
                        }}
                        onClick={() => {
                          bumpHudInteraction();
                          togglePlayPause();
                        }}
                        aria-label={
                          isPlaying
                            ? tx(language, "Pause video", "Jeda video")
                            : tx(language, "Play video", "Putar video")
                        }
                        className="kuro-press absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#2596be]/90 hover:bg-[#38bdf8] text-white flex items-center justify-center shadow-[0_0_24px_rgba(37,150,190,0.55)] transition-colors duration-150 cursor-pointer z-10 pointer-events-auto"
                      >
                        {isPlaying ? (
                          <Pause className="w-6 h-6 fill-white" />
                        ) : (
                          <Play className="w-6 h-6 fill-white ml-0.5" />
                        )}
                      </button>
                    )}

                    {/* Bottom Inline Controls Bar */}
                    <div
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        bumpHudInteraction();
                      }}
                      onTouchStart={(e) => e.stopPropagation()}
                      className={`absolute inset-x-0 bottom-0 z-20 min-w-0 w-full overflow-hidden bg-gradient-to-t from-black/90 via-black/55 to-transparent px-2 pt-3 pb-1.5 flex items-center gap-1.5 sm:gap-2 ${
                        portraitHudVisible ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => {
                          bumpHudInteraction();
                          togglePlayPause();
                        }}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg hover:bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                      </button>

                      <button
                        type="button"
                        data-sfx={danmuConfig.enabled ? 'toggleOff' : 'toggleOn'}
                        onClick={() => {
                          bumpHudInteraction();
                          const nextEnabled = !danmuConfig.enabled;
                          setDanmuConfig((p) => ({ ...p, enabled: nextEnabled }));
                          if (userSettings.playback.rememberDanmuStatus) {
                            void updateSettingsGroup('advanced', { danmakuDefaultEnabled: nextEnabled });
                          }
                        }}
                        aria-label="Toggle Danmaku"
                        className={`p-1 rounded-md shrink-0 cursor-pointer ${
                          danmuConfig.enabled ? 'text-[#38bdf8]' : 'text-slate-400'
                        }`}
                      >
                        <Tv className="w-4 h-4" />
                      </button>

                      <div
                        className="relative flex-1 min-w-0 overflow-hidden flex flex-col justify-center"
                        onMouseMove={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
                          setHoverPercent(pct * 100);
                          setHoverTime(pct * (effectiveDuration || 0));
                        }}
                        onMouseLeave={() => setHoverTime(null)}
                      >
                        <div className="relative flex items-center h-5 min-w-0 w-full overflow-hidden">
                          <div className="w-full h-1 bg-white/25 rounded-full relative pointer-events-none">
                            <div
                              className="h-full bg-gradient-to-r from-[#2596be] to-[#38bdf8] rounded-full"
                              style={{
                                width: `${effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0}%`,
                              }}
                            />
                            <SeekBarMarkerLayer
                              durationSec={effectiveDuration}
                              chapters={mergedChapters}
                              notes={notes}
                              skipMarkers={communitySuggestions}
                            />
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={effectiveDuration > 0 ? effectiveDuration : 100}
                            step={0.1}
                            value={Math.min(currentTime, effectiveDuration || 100)}
                            onPointerDown={() => {
                              setIsScrubbing(true);
                              bumpHudInteraction();
                            }}
                            onPointerUp={() => setIsScrubbing(false)}
                            onTouchStart={() => {
                              setIsScrubbing(true);
                              bumpHudInteraction();
                            }}
                            onTouchEnd={() => setIsScrubbing(false)}
                            onChange={(e) => {
                              bumpHudInteraction();
                              handleScrubChange(e);
                            }}
                            aria-label={tx(language, "Playback position", "Posisi pemutaran")}
                            className="absolute inset-0 w-full min-w-0 h-full opacity-0 cursor-pointer m-0"
                          />
                        </div>
                      </div>

                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-200 tabular-nums shrink-0 whitespace-nowrap">
                        {formatPlaybackTime(currentTime)}/{formatPlaybackTime(effectiveDuration)}
                      </span>

                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => {
                          bumpHudInteraction();
                          enterFullscreen();
                        }}
                        aria-label={tx(language, "Fullscreen", "Layar penuh")}
                        data-testid="player_fullscreen_button"
                        className="w-8 h-8 rounded-lg hover:bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* HORIZONTAL / FULLSCREEN OVERLAY CONTROLS */}
              {isFullscreen && (
                <LandscapePlayerOverlay
                  title={activeVideo.title}
                  language={language}
                  isPlaying={isPlaying}
                  isLocked={isScreenLocked}
                  isPipMode={isPipMode}
                  onToggleLock={() => {
                    setIsScreenLocked((p) => !p);
                    setControlsVisible(true);
                    bumpHudInteraction();
                  }}
                  onExitFullscreen={exitFullscreen}
                  onTogglePlayPause={() => {
                    bumpHudInteraction();
                    togglePlayPause();
                  }}
                  onNextEpisode={() => {
                    if (nextEpisode) {
                      autoStartPlaybackRef.current = true;
                      navigate(`/watch/${nextEpisode.id}`);
                    }
                  }}
                  hasNextEpisode={Boolean(nextEpisode)}
                  currentTime={currentTime}
                  effectiveDuration={effectiveDuration}
                  chapters={mergedChapters}
                  notes={notes}
                  skipMarkers={communitySuggestions}
                  onScrubChange={(e) => {
                    bumpHudInteraction();
                    handleScrubChange(e);
                  }}
                  onHoverScrub={(t, p) => {
                    setHoverTime(t);
                    setHoverPercent(p);
                  }}
                  onScrubStart={() => {
                    setIsScrubbing(true);
                    bumpHudInteraction();
                  }}
                  onScrubEnd={() => setIsScrubbing(false)}
                  danmakuEnabled={danmuConfig.enabled}
                  onToggleDanmaku={() => {
                    bumpHudInteraction();
                    const nextEnabled = !danmuConfig.enabled;
                    setDanmuConfig((p) => ({ ...p, enabled: nextEnabled }));
                    if (userSettings.playback.rememberDanmuStatus) {
                      void updateSettingsGroup('advanced', { danmakuDefaultEnabled: nextEnabled });
                    }
                  }}
                  danmakuInput={danmakuInput}
                  onChangeDanmakuInput={(val) => {
                    bumpHudInteraction();
                    setDanmakuInput(val);
                  }}
                  onSendDanmaku={handleSendDanmaku}
                  onDanmuFocusChange={(focused) => {
                    setLandscapeDanmuFocused(focused);
                    bumpHudInteraction();
                  }}
                  reaction={reaction}
                  likesCount={likesCount}
                  onToggleLike={() => {
                    bumpHudInteraction();
                    handleReaction('like');
                  }}
                  onShareSystem={() => {
                    bumpHudInteraction();
                    handleShareSystem();
                  }}
                  onTakeScreenshot={() => {
                    bumpHudInteraction();
                    handleTakeScreenshot();
                  }}
                  onOpenSheet={(sheet) => {
                    bumpHudInteraction();
                    setActiveSheet(sheet);
                  }}
                  playbackRate={playbackRate}
                  selectedResolution={selectedResolution}
                  selectedDynamicRange={selectedDynamicRange}
                  selectedSubtitleLangCode={subtitleDisplayLangCode}
                  subtitlesEnabled={subtitleMode !== 'off'}
                  dubbingActive={dubbingMode !== 'off'}
                  audioFxPreset={audioFxPreset}
                  editConfig={editPlayerConfig}
                  controlsVisible={controlsVisible}
                  onSurfaceTap={() => {
                    setControlsVisible((v) => !v);
                    bumpHudInteraction();
                  }}
                  onHudInteract={bumpHudInteraction}
                  zoomScale={pinchScale}
                  zoomRotateDeg={pinchRotateDeg}
                  onResetZoomRotate={() => {
                    bumpHudInteraction();
                    setPinchScale(1);
                    setPinchRotateDeg(0);
                    showTemporaryHud(tx(language, "View Reset", "Tampilan Direset"), 700);
                  }}
                  backgroundPlay={backgroundPlay}
                  onToggleBackgroundPlay={() => {
                    bumpHudInteraction();
                    setBackgroundPlay((prev) => {
                      const next = !prev;
                      addToast(
                        next
                          ? tx(language, "Background play enabled", "Putar di latar belakang aktif")
                          : tx(language, "Background play disabled", "Putar di latar belakang nonaktif"),
                        'info'
                      );
                      return next;
                    });
                  }}
                  showCenterPlayButton={Boolean(videoSrc && !isBuffering && !mediaError)}
                />
              )}
            </div>

            {/* ALL THREE-DOTS & HORIZONTAL SHEETS + MODALS (kept inside playerContainerRef for DOM & CSS Fullscreen) */}
            <PlayerSettingsSheets
              activeSheet={activeSheet}
              onClose={() => setActiveSheet(null)}
              onOpenSheet={setActiveSheet}
              isLandscapeMode={isFullscreen}
              language={language}
              playbackRate={playbackRate}
              onChangePlaybackRate={applyPlaybackRate}
              autoPlayNext={autoPlayNext}
              onToggleAutoPlayNext={() => setAutoPlayNext((p) => !p)}
              loopMode={loopMode}
              onChangeLoopMode={setLoopMode}
              timerRemainingSec={timerRemainingSec}
              pauseAtEndOfEpisode={pauseAtEndOfEpisode}
              activeTimerPreset={activeTimerPreset}
              onHudInteract={bumpHudInteraction}
              onSetTimerMinutes={(val) => {
                bumpHudInteraction();
                if (val === null) {
                  setTimerRemainingSec(null);
                  setPauseAtEndOfEpisode(false);
                  setActiveTimerPreset('off');
                } else if (val === 'end') {
                  setPauseAtEndOfEpisode(true);
                  setTimerRemainingSec(null);
                  setActiveTimerPreset('end');
                  addToast(tx(language, "Will pause at end of episode", "Akan berhenti di akhir episode"), 'info');
                } else {
                  setPauseAtEndOfEpisode(false);
                  setTimerRemainingSec(val * 60);
                  setActiveTimerPreset(val === 15 ? '15' : val === 30 ? '30' : val === 60 ? '60' : 'custom');
                  addToast(
                    txf(language, "sleepTimerSetForMin", "Timer diatur: {val} menit", { val }),
                    'info'
                  );
                }
              }}
              backgroundPlay={backgroundPlay}
              onToggleBackgroundPlay={() => setBackgroundPlay((p) => !p)}
              audioMode={audioMode}
              onToggleAudioMode={() => setAudioMode((p) => !p)}
              audioFxPreset={audioFxPreset}
              onChangeAudioFxPreset={(preset) => {
                setAudioFxPreset(preset);
                const isSameOriginOrLocal =
                  !videoSrc ||
                  !videoSrc.startsWith('http') ||
                  (typeof window !== 'undefined' && videoSrc.startsWith(window.location.origin));
                if (!isSameOriginOrLocal && preset !== 'standard') {
                  addToast(
                    txf(language, "kuroAudioFxProfileSavedWeb", "Efek Audio Kuro: {preset} (profil aktif; EQ Web Audio untuk stream lokal)", { preset: preset.toUpperCase() }),
                    'info'
                  );
                } else {
                  addToast(
                    txf(language, "kuroAudioFx", "Efek Audio Kuro: {preset}", { preset: preset.toUpperCase() }),
                    'info'
                  );
                }
              }}
              subtitlesEnabled={subtitleMode !== 'off'}
              subtitleMode={subtitleMode}
              selectedDemoSubtitleId={selectedDemoSubtitleId}
              selectedAiSubtitleLangCode={selectedAiSubtitleLangCode}
              subtitleDisplayLangCode={subtitleDisplayLangCode}
              onSelectSubtitleOff={() => {
                setSubtitleMode('off');
                announcePlayerState('track_sub_off', tx(language, "Subtitles off", "Subtitle dimatikan"));
              }}
              onSelectDemoSubtitle={(trackId) => {
                setSelectedDemoSubtitleId(trackId);
                setSubtitleMode('demo');
                const tr = subtitleTracks.find((t) => t.id === trackId);
                announcePlayerState(
                  `track_sub_${trackId}`,
                  txf(language, "subtitles_2", "Subtitle: {value1}", { value1: tx(language, tr?.label || 'On', tr?.label || 'Aktif') })
                );
              }}
              onSelectAiSubtitle={(code) => {
                setSelectedAiSubtitleLangCode(code);
                setSubtitleMode('ai');
                announcePlayerState(
                  `track_sub_ai_${code}`,
                  txf(language, "aiSubtitles", "Subtitle AI: {code}", { code })
                );
              }}
              bilingualSubtitles={bilingualSubtitles}
              onToggleBilingualSubtitles={() => setBilingualSubtitles((p) => !p)}
              largeSubtitles={largeSubtitles}
              onToggleLargeSubtitles={() => setLargeSubtitles((p) => !p)}
              dubbingMode={dubbingMode}
              selectedDemoAudioTrackId={selectedDemoAudioTrackId}
              selectedAiDubLangCode={selectedAiDubLangCode}
              onSelectDubbingOff={() => {
                setDubbingMode('off');
                setSelectedDemoAudioTrackId('');
                stopAiDubbingSpeech();
                announcePlayerState('track_aud_off', tx(language, "Original audio", "Audio asli aktif"));
              }}
              onSelectDemoAudio={(trackId) => {
                setSelectedDemoAudioTrackId(trackId);
                setDubbingMode('demo');
                stopAiDubbingSpeech();
                const tr = audioTracks.find((t) => t.id === trackId);
                announcePlayerState(
                  `track_aud_${trackId}`,
                  tr?.accessibilityRole === 'audio_description'
                    ? `Deskripsi Audio aktif: ${tr.label}`
                    : `Audio aktif: ${tr?.label || trackId}`
                );
              }}
              onSelectAiDub={(code) => {
                setSelectedAiDubLangCode(code);
                setDubbingMode('ai');
                announcePlayerState(`track_aud_ai_${code}`, `Dubbing AI: ${code}`);
              }}
              audioTracks={audioTracks}
              subtitleTracks={subtitleTracks}
              danmuConfig={danmuConfig}
              onChangeDanmuConfig={(patch) => {
                setDanmuConfig((prev) => {
                  const next = { ...prev, ...patch };
                  if (
                    patch.enabled !== undefined &&
                    userSettings.playback.rememberDanmuStatus
                  ) {
                    void updateSettingsGroup('advanced', { danmakuDefaultEnabled: next.enabled });
                  }
                  return next;
                });
              }}
              mirrorFlip={mirrorFlip}
              onToggleMirrorFlip={() => setMirrorFlip((p) => !p)}
              aspectRatio={aspectRatio}
              onChangeAspectRatio={setAspectRatio}
              colorFilter={colorFilter}
              onChangeColorFilter={setColorFilter}
              capabilities={sourceCapabilities}
              selectedResolution={selectedResolution}
              onSelectResolution={(res, trackId) => {
                setSelectedResolution(res);
                if (trackId) {
                  handleVideoTrackSwitch(trackId);
                } else if (res === 'auto') {
                  hasManualFpsRef.current = false;
                  setSelectedFps(snapToNearestFpsOption(sourceCapabilities.measuredVideoFps));
                  const def = videoTracks.find((t) => t.isDefault);
                  if (def && selectedVideoTrackId !== def.id) {
                    handleVideoTrackSwitch(def.id);
                  } else if (!def && selectedVideoTrackId !== 'default') {
                    handleVideoTrackSwitch('default');
                  }
                }
              }}
              selectedDynamicRange={selectedDynamicRange}
              onSelectDynamicRange={setSelectedDynamicRange}
              selectedFps={selectedFps}
              onSelectFps={(fps) => {
                hasManualFpsRef.current = true;
                setSelectedFps(fps);
              }}
              isSavedLater={isSavedLater}
              isOfflineSaved={isOfflineSaved}
              seeOriginalActive={dubbingMode === 'off' && subtitleMode === 'off'}
              onShareSystem={handleShareSystem}
              onCopyLink={handleCopyLink}
              onOpenShareEmbed={() => setShareEmbedModalOpen(true)}
              onOpenPlaylistPicker={() => setIsPlaylistOpen(true)}
              onSeeOriginal={() => {
                setDubbingMode('off');
                setSelectedDemoAudioTrackId('');
                setSubtitleMode('off');
                stopAiDubbingSpeech();
                addToast(
                  tx(language, "Switched to original audio & text", "Menampilkan audio & teks asli"),
                  'info'
                );
              }}
              onNotInterested={() => {
                markNotInterested(activeVideo.id);
                addToast(tx(language, "Marked as Not Interested", "Preferensi disimpan"), 'info');
                exitFullscreen();
                navigate(-1);
              }}
              onToggleWatchLater={async () => {
                try {
                  const added = await toggleWatchLater(activeVideo.id);
                  if (added) {
                    soundManager.playToggleOn();
                  } else {
                    soundManager.playToggleOff();
                  }
                  setIsSavedLater(added);
                  addToast(added ? 'Saved to Watch Later' : 'Removed from Watch Later', 'info');
                } catch {
                  const nextGuess = !isSavedLater;
                  if (nextGuess) {
                    soundManager.playToggleOn();
                  } else {
                    soundManager.playToggleOff();
                  }
                  setIsSavedLater((prev) => {
                    const next = !prev;
                    try {
                      const raw = localStorage.getItem('kurotube_guest_watchlater');
                      const list = raw ? (JSON.parse(raw) as string[]) : [];
                      const safeList = Array.isArray(list) ? list.filter((id) => id !== activeVideo.id) : [];
                      const updated = next ? [activeVideo.id, ...safeList] : safeList;
                      localStorage.setItem('kurotube_guest_watchlater', JSON.stringify(updated));
                    } catch {}
                    addToast(next ? 'Saved to Watch Later' : 'Removed from Watch Later', 'info');
                    return next;
                  });
                }
              }}
              onDownloadOffline={handleSaveOffline}
              onTriggerPiP={handleTriggerPiP}
              onTriggerCast={handleTriggerCast}
              onAttemptRemoteCast={handleAttemptRemoteCast}
              remoteCastStatus={remoteCastStatus}
              onOpenReport={() => setIsReportOpen(true)}
              onReportTrack={(track) =>
                setReportTarget({
                  type: 'track',
                  id: track.id,
                  title: `${track.label} (${track.contributorName || 'Komunitas'})`,
                })
              }
              watchedEpisodeIds={watchedEpisodeIds}
              seriesName={seriesName || activeVideo.category}
              activeVideo={activeVideo}
              episodes={episodesList}
              onSelectEpisode={(nextId) => {
                autoStartPlaybackRef.current = true;
                setActiveSheet(null);
                navigate(`/watch/${nextId}`);
              }}
              currentTime={currentTime}
              notes={notes}
              onAddNote={async (text, opts) => {
                try {
                  const saved = await saveVideoNote({
                    videoId: activeVideo.id,
                    videoTitle: activeVideo.title,
                    videoThumbnailUrl: activeVideo.thumbnailUrl,
                    timeSec: currentTime,
                    kind: opts?.kind || 'note',
                    title: opts?.title,
                    color: opts?.color,
                    text,
                  });
                  soundManager.playConfirm();
                  setNotes((prev) => [...prev.filter((x) => x.id !== saved.id), saved].sort((a, b) => a.timeSec - b.timeSec));
                  addToast(
                    opts?.kind === 'bookmark'
                      ? tx(language, "Bookmark saved!", "Bookmark disimpan!")
                      : tx(language, "Markdown note saved!", "Catatan Markdown disimpan!"),
                    'success'
                  );
                } catch (err: any) {
                  addToast(
                    err?.message || (tx(language, "Failed to save note.", "Gagal menyimpan catatan.")),
                    'error'
                  );
                }
              }}
              onDeleteNote={async (noteId) => {
                await deleteVideoNote(noteId, activeVideo.id);
                soundManager.playCancel();
                setNotes((prev) => prev.filter((n) => n.id !== noteId));
              }}
              onSeekTo={seekTo}
              onOpenMyNotes={() => navigate('/notes')}
              onOpenClipCreator={() => setClipModalOpen(true)}
              onOpenCaptureModal={() => setCaptureModalOpen(true)}
              onOpenCommunityMarkers={() => setCommunityMarkersOpen(true)}
              onOpenSplitView={() => navigate(`/split?left=${activeVideo.id}`)}
              onSaveChannelPref={handleSaveChannelPref}
              channelPrefSaved={channelPrefSaved}
              editConfig={editPlayerConfig}
              onChangeEditConfig={setEditPlayerConfig}
              onSubmitFeedback={async (issues, desc) => {
                const entry = {
                  id: `fb_${Date.now()}`,
                  videoId: activeVideo.id,
                  issues,
                  description: desc,
                  createdAt: new Date().toISOString(),
                };
                try {
                  const raw = localStorage.getItem('kurotube_playback_feedback_log');
                  const prevList = raw ? JSON.parse(raw) : [];
                  localStorage.setItem(
                    'kurotube_playback_feedback_log',
                    JSON.stringify([entry, ...(Array.isArray(prevList) ? prevList : [])].slice(0, 50))
                  );
                } catch {}
                try {
                  await submitReport('video', activeVideo.id, `playback_feedback:${issues.join(',')}`, desc);
                } catch {}
                soundManager.playConfirm();
                addToast(
                  tx(language, "Playback feedback submitted!", "Umpan balik terkirim, terima kasih!"),
                  'success'
                );
              }}
            />

            <ReportModal
              isOpen={isReportOpen || Boolean(reportTarget)}
              onClose={() => {
                setIsReportOpen(false);
                setReportTarget(null);
              }}
              targetType={reportTarget?.type || 'video'}
              targetId={reportTarget?.id || activeVideo.id}
              targetTitle={reportTarget?.title || activeVideo.title}
            />

            <PlaylistPickerModal
              isOpen={isPlaylistOpen}
              onClose={() => setIsPlaylistOpen(false)}
              videoId={activeVideo.id}
              videoTitle={activeVideo.title}
            />
          </div>

          {!isFullscreen && (
            <>
          {interactivePath && interactivePath.steps.length > 0 && (
            <div className="bg-[#040a17] border-b border-[#141f35] px-3 sm:px-4 py-2 flex items-center justify-end gap-2">
              <button
                type="button"
                data-sfx="navigation"
                data-testid="interactive_open_path_map_btn"
                onClick={() => setShowInteractivePathSummary(true)}
                className="min-h-[38px] px-3 rounded-xl bg-[#2596be]/20 hover:bg-[#2596be]/35 border border-[#38bdf8]/40 text-xs font-bold text-[#38bdf8] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>
                  {txf(language, "pathMap", "Peta Cerita ({stepsCount})", { stepsCount: interactivePath.steps.length })}
                </span>
              </button>
            </div>
          )}
          {/* TABS BAR: About | Comments <count> + Send danmu pill + Danmu settings */}
          <div className="bg-[#040a17] border-b border-[#141f35] px-3 sm:px-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-5">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setActiveTab('about')}
                data-testid="tab_about"
                className={`kuro-press relative py-3 text-xs font-extrabold transition-colors duration-150 cursor-pointer ${
                  activeTab === 'about' ? 'text-[#38bdf8]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tx(language, "About", "Tentang")}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#38bdf8] origin-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeTab === 'about' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => setActiveTab('comments')}
                data-testid="tab_comments"
                className={`kuro-press relative py-3 text-xs font-extrabold transition-colors duration-150 flex items-center gap-1 cursor-pointer ${
                  activeTab === 'comments' ? 'text-[#38bdf8]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tx(language, "Comments", "Komentar")}</span>
                <span className="text-[11px] font-bold opacity-85 tabular-nums">
                  {comments.length || activeVideo.commentsCount || 0}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#38bdf8] origin-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeTab === 'comments' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => setActiveTab('highlights')}
                data-testid="tab_highlights"
                className={`kuro-press relative py-3 text-xs font-extrabold transition-colors duration-150 flex items-center gap-1 cursor-pointer ${
                  activeTab === 'highlights' ? 'text-[#38bdf8]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tx(language, "Highlights", "Highlights")}</span>
                {highlightEntries.length > 0 && (
                  <span className="text-[11px] font-bold opacity-85 tabular-nums">
                    {highlightEntries.length}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#38bdf8] origin-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeTab === 'highlights' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-1.5 py-1.5">
              {activeVideo.allowDanmaku !== false ? (
                <button
                  type="button"
                  data-sfx={showDanmuComposer ? 'toggleOff' : 'toggleOn'}
                  onClick={() => setShowDanmuComposer((p) => !p)}
                  className="kuro-press px-3 py-1.5 rounded-full bg-[#101a30] border border-[#1f3050] text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {tx(language, "Send danmu", "Kirim danmu")}
                </button>
              ) : (
                <span className="px-2.5 py-1 rounded-full bg-[#101a30]/60 border border-[#1f3050] text-[10px] font-semibold text-slate-500">
                  {tx(language, "Danmu Disabled", "Danmu Nonaktif")}
                </span>
              )}
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setActiveSheet('danmu')}
                aria-label="Danmu Settings"
                className="kuro-press w-8 h-8 rounded-full bg-[#101a30] border border-[#1f3050] text-[#38bdf8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Tv className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Inline Danmu Composer Drawer when toggled */}
          <AnimatedExpandablePanel isOpen={showDanmuComposer}>
            <form
              onSubmit={handleSendDanmaku}
              className="px-3 sm:px-4 py-2 bg-[#081122] border-b border-[#182642] space-y-2"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  autoFocus
                  value={danmakuInput}
                  onChange={(e) => setDanmakuInput(e.target.value)}
                  placeholder={
                    txf(language, "sendDanmuAt", "Kirim danmu di {value1}...", { value1: formatPlaybackTime(currentTime) })
                  }
                  className="flex-1 rounded-full bg-[#101c34] border border-[#24385c] focus:border-[#38bdf8] px-3.5 py-1.5 text-xs text-white outline-none"
                />
                <button
                  type="button"
                  data-sfx={danmakuIsSpoiler ? 'toggleOff' : 'toggleOn'}
                  data-testid="danmu_spoiler_toggle"
                  onClick={() => setDanmakuIsSpoiler((p) => !p)}
                  aria-label={tx(language, "Mark Danmu as Spoiler", "Tandai Danmu Spoiler")}
                  className={`px-2.5 py-1.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 border cursor-pointer shrink-0 ${
                    danmakuIsSpoiler
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-[#101c34] border-[#24385c] text-slate-400 hover:text-white'
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  <span>Spoiler</span>
                </button>
                <button
                  type="submit"
                  data-sfx="none"
                  disabled={!danmakuInput.trim()}
                  className="px-3 py-1.5 rounded-full bg-[#2596be] disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{tx(language, "Send", "Kirim")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setShowDanmuComposer(false)}
                  className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 px-1">
                <span className="text-[10px] font-bold text-slate-400">
                  {tx(language, "Danmu Color:", "Warna Danmu:")}
                </span>
                {unlockedDanmuColors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    data-sfx="confirm"
                    aria-label={`Danmu color ${c}`}
                    onClick={() => setDanmakuColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                      danmakuColor === c ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
                <span className="text-[10px] font-bold text-slate-400 ml-2">
                  {tx(language, "Style:", "Gaya:")}
                </span>
                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                  {displayedDanmuStyleOptions.map((opt) => {
                    const isUnlocked = unlockedDanmuStyles.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-sfx="confirm"
                        disabled={!isUnlocked}
                        onClick={() => isUnlocked && setDanmakuStyle(opt.id)}
                        title={
                          isUnlocked
                            ? undefined
                            : tx(language, "Unlock via Level or Coin Shop", "Buka lewat Level atau Toko Koin")
                        }
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                          danmakuStyle === opt.id
                            ? 'bg-[#2596be]/30 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                            : isUnlocked
                              ? 'bg-[#101c34] border-[#24385c] text-slate-300 hover:text-white cursor-pointer'
                              : 'bg-[#091120] border-[#18243d] text-slate-500 opacity-55 cursor-not-allowed'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>
          </AnimatedExpandablePanel>

          {/* TAB BODY: ABOUT vs COMMENTS vs HIGHLIGHTS */}
          <AnimatedTabContent
            tabKey={activeTab}
            direction={activeTab === 'about' ? -1 : 1}
          >
          {activeTab === 'highlights' ? (
            <HighlightsTabPanel
              video={activeVideo}
              config={
                highlightConfig || {
                  id: activeVideo.id,
                  videoId: activeVideo.id,
                  ownerUid: activeVideo.ownerUid || '',
                  enabled: true,
                  mode: 'auto',
                  votingWindow: 'open',
                  pinnedClipIds: [],
                  curatedClipIds: [],
                  updatedAt: '',
                }
              }
              entries={highlightEntries}
              votingOpen={highlightVotingOpen}
              isOwnerOrAdmin={Boolean(
                currentUser && (currentUser.id === activeVideo.ownerUid || currentUser.role === 'admin')
              )}
              language={language}
              activeReelClipId={
                highlightReelIdx >= 0 && highlightReelIdx < highlightReelQueue.length
                  ? highlightReelQueue[highlightReelIdx].id
                  : null
              }
              isReelPlaying={highlightReelIdx >= 0}
              onPlayReel={(clips, startIndex = 0) => {
                if (!clips.length) return;
                const safeIdx = Math.max(0, Math.min(clips.length - 1, startIndex));
                setHighlightReelQueue(clips);
                setHighlightReelIdx(safeIdx);
                const targetClip = clips[safeIdx];
                if (videoRef.current) {
                  videoRef.current.currentTime = targetClip.startSec;
                  videoRef.current.play().catch(() => {});
                }
                setIsPlaying(true);
              }}
              onStopReel={() => {
                setHighlightReelIdx(-1);
                setHighlightReelQueue([]);
              }}
              onCreateClipRequest={() => setClipModalOpen(true)}
              onRefresh={refreshHighlights}
            />
          ) : activeTab === 'comments' ? (
            <CommentsSection
              comments={comments.filter((c) => !hiddenUids.has(c.authorUid))}
              initialReactions={commentReactions}
              language={language}
              currentUserId={currentUser?.id}
              currentUserRole={currentUser?.role}
              creatorChannelId={activeVideo.ownerUid || activeVideo.channelId}
              maxCommentLength={userLevelCfg.commentMaxChars}
              equippedStickerPackIds={gProfile?.equippedStickerPackIds || []}
              allowComments={activeVideo.allowComments !== false}
              maxReachedSec={maxReachedSec}
              currentEpisodeIndex={currentEpisodeIndex >= 0 ? currentEpisodeIndex : undefined}
              videoSpoilerHeavy={Boolean(activeVideo.spoilerHeavy)}
              seriesId={stage11SeriesId}
              timeCapsules={timeCapsules}
              onScheduleTimeCapsule={handleScheduleTimeCapsule}
              onUpdateTimeCapsule={handleUpdateTimeCapsule}
              onCancelTimeCapsule={handleCancelTimeCapsule}
              onRefreshTimeCapsules={refreshTimeCapsulesAndComments}
              onSeekTimestamp={seekTo}
              onPostComment={handlePostComment}
              onReactComment={handleReactComment}
              onDeleteComment={handleDeleteComment}
              onReportComment={(c) => {
                submitReport('comment', c.id, 'inappropriate', c.text || 'Attachment')
                  .then(() => {
                    soundManager.playConfirm();
                    addToast(tx(language, "Comment reported", "Komentar dilaporkan"), 'success');
                  })
                  .catch((err) =>
                    addToast(err?.message || (tx(language, "Sign in to report", "Masuk akun untuk melaporkan")), 'warning')
                  );
              }}
              onBlockOrMuteUser={(c, mode) => {
                blockOrMuteUser({
                  targetUid: c.authorUid,
                  targetName: c.authorName,
                  targetAvatar: c.authorAvatar,
                  mode,
                })
                  .then(() => {
                    soundManager.playCancel();
                    addToast(
                      mode === 'block'
                        ? txf(language, "blocked_3", "{authorName} diblokir", { authorName: c.authorName })
                        : txf(language, "muted_2", "{authorName} dibisukan", { authorName: c.authorName }),
                      'info'
                    );
                  })
                  .catch((err) =>
                    addToast(err?.message || (tx(language, "Sign in to block", "Masuk akun untuk memblokir")), 'warning')
                  );
              }}
            />
          ) : (
            <div className="px-3 sm:px-4 pt-3 pb-24 space-y-3.5">
              {/* Active Clip Attribution Banner */}
              {activeClip && (
                <div className="p-3 rounded-2xl bg-[#0e1b33] border border-[#38bdf8]/40 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-black text-[#38bdf8]">
                      <Scissors className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {tx(language, "Clip:", "Klip:")} {activeClip.title}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-300 mt-0.5 truncate">
                      {formatPlaybackTime(activeClip.startSec)} – {formatPlaybackTime(activeClip.endSec)} •{' '}
                      {txf(language, "clippedByFromOriginalVideo", "dibuat oleh {creatorName} dari video asli", { creatorName: activeClip.creatorName })}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      next.delete('clip');
                      setSearchParams(next);
                      setActiveClip(null);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#2596be] text-white text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    {tx(language, "Watch Full", "Tonton Penuh")}
                  </button>
                </div>
              )}

              {/* Stage 14: Reaction Duet Source Attribution Banner */}
              {activeVideo.duetSource && (
                <div
                  data-testid="watch_duet_source_banner"
                  className="p-3 rounded-2xl bg-[#0e1b33] border border-[#f472b6]/40 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-black text-[#f472b6]">
                      <VideoIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        Reaction Duet • {activeVideo.duetSource.originalTitle}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-300 mt-0.5 truncate">
                      {tx(language, "Original by ", "Video asli oleh ")}
                      {activeVideo.duetSource.originalChannelName}
                      {activeVideo.duetSource.layout ? ` • Layout: ${activeVideo.duetSource.layout}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(`/watch/${activeVideo.duetSource!.originalVideoId}`)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#f472b6]/20 border border-[#f472b6]/40 text-[#f9a8d4] text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    {tx(language, "View Original", "Lihat Asli")}
                  </button>
                </div>
              )}

              {/* Bedtime Reminder Banner if active */}
              {bedtimeActive && (
                <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-2 text-[11px] text-amber-200">
                  <span className="flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>
                      {tx(language, "Bedtime mode active — autoplay paused.", "Mode Tidur aktif — putar otomatis dijeda.")}
                    </span>
                  </span>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate('/wellbeing')}
                    className="font-bold text-amber-300 hover:underline shrink-0 cursor-pointer"
                  >
                    {tx(language, "Manage", "Atur")}
                  </button>
                </div>
              )}
              {/* Creator Row + Follow Button (KuroTube blue accent) */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => {
                    const target = (activeVideo.channelHandle || activeVideo.channelId || '').replace(/^@/, '');
                    navigate(target ? `/channel/${target}` : '/channel');
                  }}
                  className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                >
                  <Avatar src={resolvedAvatarSrc || activeVideo.channelAvatar} alt={activeVideo.channelName} size="md" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-extrabold text-white truncate">
                        {activeVideo.channelName}
                      </span>
                      {activeVideo.isVerified && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="#38bdf8" className="shrink-0">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {formatCompactCount(channelDoc?.subscribersCount ?? 1010)}{' '}
                      {tx(language, "Followers", "Pengikut")} • {channelDoc?.videosCount ?? 24}{' '}
                      {tx(language, "Videos", "Video")}
                    </p>
                  </div>
                </button>

                <FollowButton
                  isFollowing={isSubscribed}
                  sfx="none"
                  size="sm"
                  followLabel={tx(language, "+ Follow", "+ Ikuti")}
                  followingLabel={tx(language, "Following", "Mengikuti")}
                  testId="watch_follow_button"
                  onClick={async () => {
                    if (!channelDoc) {
                      const next = !isSubscribed;
                      if (next) {
                        soundManager.playToggleOn();
                      } else {
                        soundManager.playToggleOff();
                      }
                      setIsSubscribed(next);
                      return;
                    }
                    try {
                      const next = await toggleSubscribeChannel(channelDoc);
                      if (next) {
                        soundManager.playToggleOn();
                      } else {
                        soundManager.playToggleOff();
                      }
                      setIsSubscribed(next);
                      addToast(
                        next
                          ? txf(language, "following_3", "Mengikuti {title}", { title: channelDoc.title })
                          : txf(language, "unfollowed_2", "Berhenti mengikuti {title}", { title: channelDoc.title }),
                        next ? 'success' : 'info'
                      );
                    } catch (err: any) {
                      addToast(
                        err?.message || (tx(language, "Sign in to follow", "Masuk akun untuk mengikuti")),
                        'warning'
                      );
                    }
                  }}
                />
              </div>

              {/* Expandable Title & Stats */}
              <div>
                <button
                  type="button"
                  data-sfx={isDescriptionExpanded ? 'cancel' : 'regular'}
                  onClick={() => setIsDescriptionExpanded((p) => !p)}
                  className="w-full flex items-start justify-between gap-2 text-left cursor-pointer"
                >
                  <h1 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                    {activeVideo.title}
                  </h1>
                  <span className="p-1 text-slate-400 shrink-0">
                    {isDescriptionExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                <div className="flex items-center flex-wrap gap-3 text-[11px] text-slate-400 mt-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Play className="w-3 h-3" />
                    <span>{formatCompactCount(activeVideo.views)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquareText className="w-3 h-3" />
                    <span>{danmakuList.length}</span>
                  </span>
                  <span>{activeVideo.timestamp}</span>
                  <span className="text-[#38bdf8] font-semibold">
                    {formatCompactCount(Math.max(1, Math.round((activeVideo.views || 100) * 0.04)))}{' '}
                    {tx(language, "watching", "menonton")}
                  </span>
                  {activeVideo.partNumber ? (
                    <span className="px-2 py-0.5 rounded bg-[#2596be]/20 border border-[#38bdf8]/40 text-[10px] font-bold text-[#38bdf8]">
                      Part P{activeVideo.partNumber}
                    </span>
                  ) : null}
                  {activeVideo.isStudyFriendly && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/35 text-[10px] font-bold text-emerald-300">
                      <BookOpen className="w-3 h-3" />
                      <span>{tx(language, "Study-Friendly", "Ramah Belajar")}</span>
                    </span>
                  )}
                </div>

                {/* S08-08 Cellular Data Usage Reminder Banner */}
                {userSettings['data-saving'].mobileDataUsageReminder &&
                  getNetworkEnvironmentInfo().isMeteredCellular &&
                  !userSettings['data-saving'].dataSavingMode &&
                  !cellularReminderDismissed && (
                    <div
                      role="status"
                      data-testid="cellular_data_reminder_banner"
                      className="mt-2.5 p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/40 flex items-center justify-between gap-2 text-xs text-amber-200"
                    >
                      <span>
                        {txf(language, "streamingOverCellularPEnableData", "Memutar lewat jaringan seluler ({maxResolutionPx}p). Aktifkan Hemat Kuota di Pengaturan jika ingin menghemat data.", { maxResolutionPx: effectiveQualityPolicy.maxResolutionPx })}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCellularReminderDismissed(true)}
                        className="px-2 py-1 rounded-lg bg-amber-400/20 text-[11px] font-bold shrink-0 cursor-pointer"
                      >
                        {tx(language, "Dismiss", "Mengerti")}
                      </button>
                    </div>
                  )}

                {/* Stage 7 + S10-01..04: Premiere Live Chat Box when scheduled / premiere */}
                {isPremiereLiveWindow && (
                  <div className="mt-3 p-3 rounded-2xl bg-[#091224] border border-[#f472b6]/35 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-white">
                        <LivePremiereIcon size={16} className="text-[#f472b6]" />
                        <span>
                          {isPartyMode
                            ? `Watch Party${partyEvent ? `: ${partyEvent.title}` : ''}`
                            : 'Live Chat Premiere'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold">
                        {userSettings.livestream.watchTimeXp && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                            Watch XP
                          </span>
                        )}
                        <span className="text-[#f472b6]">
                          {isPartyMode
                            ? tx(language, "Watch Party Room", "Ruang Nonton Bareng")
                            : isWaitingForPremiere
                              ? tx(language, "Waiting Room Active", "Ruang Tunggu Aktif")
                              : tx(language, "Premiere Live", "Tayang Perdana")}
                        </span>
                      </div>
                    </div>

                    {/* S10-02 Top Fans Live Strip */}
                    {userSettings.livestream.topFansLeaderboard && premiereChats.length > 0 && (
                      <div
                        data-testid="premiere_top_fans_strip"
                        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"
                      >
                        <span className="text-[10px] font-bold text-amber-300 shrink-0">Top Fans:</span>
                        {Array.from(
                          premiereChats.reduce((acc, m) => {
                            acc.set(m.authorName, (acc.get(m.authorName) || 0) + 1);
                            return acc;
                          }, new Map<string, number>())
                        )
                          .sort((a, b) => b[1] - a[1])
                          .slice(0, 3)
                          .map(([name, count], idx) => (
                            <span
                              key={name}
                              className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-[10px] text-amber-200 shrink-0"
                            >
                              #{idx + 1} {name} ({count})
                            </span>
                          ))}
                      </div>
                    )}

                    {/* S10-04 Sticker / Celebration Alert */}
                    {userSettings.livestream.superchatAndStickerCelebrations && premiereCelebrationText && (
                      <div
                        data-testid="premiere_celebration_banner"
                        className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#f472b6]/25 to-[#38bdf8]/25 border border-[#f472b6]/50 text-xs font-bold text-white"
                      >
                        {premiereCelebrationText}
                      </div>
                    )}

                    <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                      {premiereChats.filter((msg) => !hiddenUids.has(msg.authorUid)).length === 0 ? (
                        <p className="text-[11px] text-slate-400">
                          {tx(language, "No messages in the waiting room yet. Say hello to the creator and other viewers!", "Belum ada pesan di ruang tunggu. Sapa kreator dan penonton lain!")}
                        </p>
                      ) : (
                        premiereChats
                          .filter((msg) => !hiddenUids.has(msg.authorUid))
                          .map((msg) => (
                            <div key={msg.id} className="text-xs leading-snug">
                              <span className="font-bold text-[#38bdf8]">{msg.authorName}: </span>
                              <span className="text-slate-200">{msg.text}</span>
                            </div>
                          ))
                      )}
                      {heldPremiereChats.length > 0 && (
                        <div className="pt-1 border-t border-[#1e2d48] text-[11px] text-amber-300">
                          {txf(language, "messagesHeldForModeratorReviewS10", "{heldPremiereChatsCount} pesan ditahan untuk peninjauan moderator (S10-01).", { heldPremiereChatsCount: heldPremiereChats.length })}
                        </div>
                      )}
                    </div>

                    <form onSubmit={handleSendPremiereChatMsg} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={premiereChatInput}
                        onChange={(e) => setPremiereChatInput(e.target.value)}
                        placeholder={tx(language, "Write a live chat message...", "Tulis pesan live chat...")}
                        maxLength={200}
                        className="flex-1 min-h-[40px] rounded-xl bg-[#050811] border border-[#242e44] focus:border-[#f472b6] px-3 text-xs text-white outline-none"
                      />
                      <button
                        type="submit"
                        data-sfx="none"
                        disabled={sendingPremiereChat || !premiereChatInput.trim()}
                        className="min-h-[40px] px-3.5 rounded-xl bg-[#f472b6] hover:bg-[#f472b6]/90 disabled:opacity-50 text-[#050811] text-xs font-bold cursor-pointer"
                      >
                        {tx(language, "Send", "Kirim")}
                      </button>
                    </form>

                    {/* Stage 15 Feature 12: Watch Room Voice Chat */}
                    <WatchRoomVoicePanel
                      roomId={partyEventId ? `event_${partyEventId}` : `video_${activeVideo.id}`}
                      videoId={activeVideo.id}
                      partyEvent={partyEvent}
                      onRemoteSpeakingChange={setVoiceRemoteSpeaking}
                    />
                  </div>
                )}

                <AnimatedExpandablePanel isOpen={isDescriptionExpanded}>
                  <div className="mt-2.5 p-3 rounded-xl bg-[#091224] border border-[#192642] space-y-2 text-xs text-slate-300 leading-relaxed">
                    <p className="whitespace-pre-line break-words">
                      {(() => {
                        const rawDesc = activeVideo.description || fallbackVideo.description || '';
                        const tsMatches = extractTimestamps(rawDesc);
                        if (tsMatches.length === 0) return rawDesc;
                        const nodes: React.ReactNode[] = [];
                        let cursor = 0;
                        tsMatches.forEach((m, idx) => {
                          if (m.index > cursor) nodes.push(rawDesc.slice(cursor, m.index));
                          nodes.push(
                            <button
                              key={`desc_ts_${idx}`}
                              type="button"
                              data-sfx="navigation"
                              onClick={() => seekTo(m.seconds)}
                              className="inline-block px-1 py-0.2 rounded bg-[#2596be]/20 text-[#38bdf8] hover:underline font-mono font-bold cursor-pointer mx-0.5"
                            >
                              {m.raw}
                            </button>
                          );
                          cursor = m.index + m.raw.length;
                        });
                        if (cursor < rawDesc.length) nodes.push(rawDesc.slice(cursor));
                        return nodes;
                      })()}
                    </p>
                    {mergedChapters.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {mergedChapters.map((ch) => (
                          <button
                            key={ch.id}
                            type="button"
                            data-sfx="navigation"
                            onClick={() => seekTo(ch.startSec)}
                            className="px-2.5 py-1 rounded-lg bg-[#111e38] border border-[#22365d] text-[11px] font-bold text-slate-200 cursor-pointer"
                          >
                            <span className="text-[#38bdf8] mr-1">{formatPlaybackTime(ch.startSec)}</span>
                            <span>{ch.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </AnimatedExpandablePanel>
              </div>

              {/* Stage 14: Live X-Ray Info Cards Strip & Drawer */}
              <XRayPanel
                videoId={activeVideo.id}
                videoTitle={activeVideo.title}
                durationSec={effectiveDuration}
                currentTimeSec={currentTime}
                maxReachedSec={maxReachedSec}
                cards={xrayCards}
                spoilerSettings={spoilerSettings}
                language={language}
                isDrawerOpen={xrayDrawerOpen}
                onOpenDrawer={() => setXrayDrawerOpen(true)}
                onCloseDrawer={() => setXrayDrawerOpen(false)}
                onSeekTo={seekTo}
              />

              {/* Stage 10 + Stage 14 Power Tools Strip */}
              <div className="w-full flex flex-wrap items-center gap-1.5 sm:gap-2 pb-0.5">
                {activeVideo.allowClipping !== false && (
                  <button
                    type="button"
                    data-sfx="regular"
                    data-testid="watch_open_clip_btn"
                    onClick={() => setClipModalOpen(true)}
                    className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#223456] text-[11px] font-bold text-slate-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Scissors className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                    <span>{tx(language, "Clip", "Klip")}</span>
                  </button>
                )}
                {activeVideo.allowCapture !== false && (
                  <button
                    type="button"
                    data-sfx="regular"
                    data-testid="watch_open_capture_btn"
                    onClick={() => setCaptureModalOpen(true)}
                    className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#223456] text-[11px] font-bold text-slate-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#f472b6] shrink-0" />
                    <span>Screenshot</span>
                  </button>
                )}
                <button
                  type="button"
                  data-sfx="regular"
                  data-testid="watch_open_markers_btn"
                  onClick={() => setCommunityMarkersOpen(true)}
                  className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#223456] text-[11px] font-bold text-slate-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <ListOrdered className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{tx(language, "Segments", "Segmen")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="navigation"
                  data-testid="watch_open_split_btn"
                  onClick={() => navigate(`/split?left=${activeVideo.id}`)}
                  className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#223456] text-[11px] font-bold text-slate-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Columns2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>Split</span>
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  data-testid="watch_open_lyrics_btn"
                  onClick={() => setLyricsModalOpen(true)}
                  className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#223456] text-[11px] font-bold text-slate-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Music className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  <span>{tx(language, "Lyrics", "Lirik")}</span>
                  {lyricsTracks.length > 0 && (
                    <span className="px-1 py-0.5 rounded bg-[#38bdf8]/20 text-[#38bdf8] text-[9px] font-black leading-none">
                      {lyricsTracks.length}
                    </span>
                  )}
                </button>
                {canDuetActiveVideo && (
                  <button
                    type="button"
                    data-sfx="regular"
                    data-testid="watch_open_duet_btn"
                    onClick={() => setDuetModalOpen(true)}
                    className="flex-auto min-w-0 min-h-[44px] px-2 sm:px-3 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#f472b6]/40 text-[11px] font-bold text-[#f9a8d4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <VideoIcon className="w-3.5 h-3.5 text-[#f472b6] shrink-0" />
                    <span>Duet</span>
                  </button>
                )}
              </div>

              {lineLoopRange && (
                <div
                  data-testid="watch_active_line_loop_chip"
                  className="px-3 py-2 rounded-xl bg-emerald-950/35 border border-emerald-500/40 flex items-center justify-between gap-2 text-[11px] text-emerald-200"
                >
                  <span className="inline-flex items-center gap-1.5 min-w-0 truncate font-bold">
                    <Repeat className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">
                      {tx(language, "Loop This Line:", "Loop Baris Ini:")} {formatPlaybackTime(lineLoopRange.startSec)} – {formatPlaybackTime(lineLoopRange.endSec)}
                    </span>
                  </span>
                  <button
                    type="button"
                    data-sfx="toggleOff"
                    onClick={() => setLineLoopRange(null)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 text-[10px] font-bold shrink-0 cursor-pointer"
                  >
                    {tx(language, "Stop Loop", "Hentikan Loop")}
                  </button>
                </div>
              )}

              {/* Community Contributed Track Attributions */}
              {tracks.some((t) => t.isCommunityContributed) && (
                <div className="p-3 rounded-2xl bg-[#091224] border border-[#192845] space-y-2">
                  <div className="text-[11px] font-bold text-[#38bdf8] flex items-center justify-between">
                    <span>{tx(language, "Community Track Contributors", "Kontributor Subtitle & Dubbing Komunitas")}</span>
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => navigate('/contributions')}
                      className="text-[10px] hover:underline text-slate-300 cursor-pointer"
                    >
                      {tx(language, "Contributions Hub →", "Pusat Kontribusi →")}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tracks
                      .filter((t) => t.isCommunityContributed)
                      .map((ct) => (
                        <div
                          key={ct.id}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0e192e] border border-[#223456] text-[10px] text-slate-200"
                        >
                          <span className="font-bold text-[#38bdf8] uppercase">{ct.type === 'audio' ? 'DUB' : 'SUB'}</span>
                          <span>{ct.label}</span>
                          {ct.contributorName && (
                            <span className="text-slate-400">
                              {txf(language, "by_2", "oleh {contributorName}", { contributorName: ct.contributorName })}
                            </span>
                          )}
                          {ct.version && <span className="text-emerald-400 font-mono">v{ct.version}</span>}
                          <button
                            type="button"
                            data-sfx="regular"
                            aria-label={txf(language, "reportTrack", "Laporkan track {label}", { label: ct.label })}
                            onClick={() =>
                              setReportTarget({
                                type: 'track',
                                id: ct.id,
                                title: `${ct.label} (${ct.contributorName || (tx(language, "Community", "Komunitas"))})`,
                              })
                            }
                            className="p-0.5 text-slate-400 hover:text-rose-400 cursor-pointer"
                          >
                            <Flag className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Action Bar (Dislike respects creator allowDislikes setting) */}
              <div
                className={`grid ${
                  activeVideo.allowDislikes === false ? 'grid-cols-3' : 'grid-cols-4'
                } gap-1 py-2 border-y border-[#121b30]`}
              >
                <LikeButton
                  variant="tile"
                  sfx="none"
                  isLiked={reaction === 'like'}
                  countText={formatCompactCount(likesCount)}
                  onClick={() => handleReaction('like')}
                  testId="watch_like_button"
                  ariaLabel={tx(language, "Like", "Suka")}
                />

                {activeVideo.allowDislikes !== false && (
                  <DislikeButton
                    variant="tile"
                    sfx="none"
                    isDisliked={reaction === 'dislike'}
                    countText={formatCompactCount(dislikesCount)}
                    onClick={() => handleReaction('dislike')}
                    testId="watch_dislike_button"
                    ariaLabel={tx(language, "Dislike", "Tidak suka")}
                  />
                )}

                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setShareChatModalOpen(true)}
                  data-testid="watch_share_to_chat_btn"
                  className="kuro-press flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[#38bdf8] hover:bg-white/5 cursor-pointer transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-[11px] font-bold">{tx(language, "To Chat", "Ke Chat")}</span>
                </button>

                <button
                  type="button"
                  data-sfx="regular"
                  data-testid="watch_share_embed_btn"
                  onClick={() => setShareEmbedModalOpen(true)}
                  className="kuro-press flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-slate-300 hover:bg-white/5 cursor-pointer transition-colors min-h-[48px]"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="text-[11px] font-bold">{tx(language, "Share", "Bagikan")}</span>
                </button>
              </div>

              {/* Series • Playlist Bar */}
              <div className="w-full min-w-0">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setActiveSheet('series')}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#091224] hover:bg-[#0f1c36] border border-[#192845] flex items-center justify-between gap-2 text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ListVideo className="w-4 h-4 text-[#38bdf8] shrink-0" />
                    <span className="font-bold text-white truncate">
                      Series • {seriesName || activeVideo.category}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#38bdf8] shrink-0">
                    <span>{currentEpisodeNumber}/{episodesList.length}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </span>
                </button>
              </div>

              {/* Mobile Up Next Feed */}
              <div className="divide-y divide-[#182030] pt-1">
                {relatedVideos.map((nextVid) => (
                  <UpNextVideoRow
                    key={nextVid.id}
                    video={nextVid}
                    language={language}
                    onSelect={(nextId) => navigate(`/watch/${nextId}`)}
                    onSaveWatchLater={(vid) =>
                      toggleWatchLater(vid)
                        .then((added) => {
                          if (added) {
                            soundManager.playToggleOn();
                          } else {
                            soundManager.playToggleOff();
                          }
                          addToast(added ? 'Saved to Watch Later' : 'Removed from Watch Later', 'info');
                        })
                        .catch((e) => addToast(e?.message || 'Sign in required', 'warning'))
                    }
                    onNotInterested={(vid) => {
                      markNotInterested(vid);
                      setRelatedVideos((prev) => prev.filter((x) => x.id !== vid));
                      addToast(tx(language, "Hidden from recommendations", "Disembunyikan dari saran"), 'info');
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          </AnimatedTabContent>
            </>
          )}
        </div>
      </div>

      <ShareVideoToChatModal
        isOpen={shareChatModalOpen}
        onClose={() => setShareChatModalOpen(false)}
        video={activeVideo}
        currentTimeSec={currentTime}
      />

      <AnimatePresence>
        {clipModalOpen && (
          <ClipCreatorModal
            key="clip-creator-modal"
            video={activeVideo}
            durationSec={effectiveDuration}
            currentTimeSec={currentTime}
            language={language}
            onSeekTo={seekTo}
            onClose={() => setClipModalOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {captureModalOpen && (
          <CaptureModal
            key="capture-modal"
            video={activeVideo}
            videoEl={videoRef.current}
            mirrorFlip={mirrorFlip}
            subtitleTextProvider={() =>
              subtitleMode === 'off'
                ? null
                : subtitleMode === 'demo'
                  ? activeSubtitleCue?.text || null
                  : translatedCueText || activeSubtitleCue?.text || null
            }
            currentTimeSec={currentTime}
            language={language}
            onClose={() => setCaptureModalOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {communityMarkersOpen && (
          <CommunityMarkersSheet
            key="community-markers-sheet"
            videoId={activeVideo.id}
            isOwnerOrAdmin={
              Boolean(currentUser) &&
              (currentUser?.id === activeVideo.ownerUid || currentUser?.role === 'admin')
            }
            currentTimeSec={currentTime}
            durationSec={effectiveDuration}
            mergedChapters={mergedChapters}
            suggestions={communitySuggestions}
            onRefresh={async () => {
              const sugs = await getCommunitySuggestions(activeVideo.id);
              setCommunitySuggestions(sugs);
            }}
            onSeekTo={seekTo}
            onClose={() => setCommunityMarkersOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Stage 14: Synced Lyrics & Karaoke Mode */}
      <AnimatePresence>
        {lyricsModalOpen && (
          <LyricsKaraokeModal
            key="lyrics-karaoke-modal"
            videoId={activeVideo.id}
            videoTitle={activeVideo.title}
            currentTimeSec={currentTime}
            lyricsTracks={lyricsTracks}
            audioTracks={audioTracks}
            selectedAudioTrackId={selectedDemoAudioTrackId}
            isDubbingDemoActive={dubbingMode === 'demo'}
            onSelectInstrumentalTrack={(trackId) => {
              if (trackId) {
                setSelectedDemoAudioTrackId(trackId);
                setDubbingMode('demo');
              } else {
                setDubbingMode('off');
              }
            }}
            onSeekTo={seekTo}
            language={language}
            onClose={() => setLyricsModalOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Stage 14: Reaction Duet Recorder (strictly gated on allowDuets) */}
      <AnimatePresence>
        {duetModalOpen && canDuetActiveVideo && (
          <ReactionDuetModal
            key="reaction-duet-modal"
            video={activeVideo}
            language={language}
            onClose={() => setDuetModalOpen(false)}
            onPublished={(newVideoId) => {
              setDuetModalOpen(false);
              navigate(`/watch/${newVideoId}`);
            }}
          />
        )}
      </AnimatePresence>

      {/* Stage 16 Feature 17: Share Link, Timestamp ?t=, Reed-Solomon QR SVG, Embed & Social Cards */}
      <ShareEmbedModal
        open={shareEmbedModalOpen}
        onClose={() => setShareEmbedModalOpen(false)}
        video={activeVideo}
        channel={channelDoc}
        tracks={tracks}
        currentPlaybackSec={currentTime}
      />

      {/* S07-15 Subtitle Feedback Modal */}
      {subtitleFeedbackCue !== null && (
        <div
          onClick={() => setSubtitleFeedbackCue(null)}
          className="fixed inset-0 z-[105] bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#0e1526] border border-[#24324d] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">
                {tx(language, "Subtitle Feedback", "Masukan Subtitle")}
              </h3>
              <button
                type="button"
                onClick={() => setSubtitleFeedbackCue(null)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-xl bg-[#090f1d] border border-[#1d2a44] px-3 py-2 text-xs text-sky-200">
              "{subtitleFeedbackCue}"
            </div>
            <textarea
              rows={3}
              value={subtitleFeedbackNote}
              onChange={(e) => setSubtitleFeedbackNote(e.target.value)}
              placeholder={
                tx(language, "Describe typo, translation fix, or timing offset...", "Jelaskan koreksi teks, terjemahan, atau sinkronisasi waktu...")
              }
              className="w-full rounded-xl bg-[#090f1d] border border-[#24324d] p-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#38bdf8]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSubtitleFeedbackCue(null)}
                className="min-h-[40px] px-4 rounded-xl bg-[#182238] text-xs font-bold text-slate-200 cursor-pointer"
              >
                {tx(language, "Cancel", "Batal")}
              </button>
              <button
                type="button"
                disabled={subtitleFeedbackSending || !subtitleFeedbackNote.trim()}
                onClick={async () => {
                  setSubtitleFeedbackSending(true);
                  try {
                    await submitUserFeedback({
                      category: 'accessibility',
                      subject: `Subtitle feedback (${activeVideo.id})`,
                      message: `Cue: ${subtitleFeedbackCue}\nNote: ${subtitleFeedbackNote.trim()}`,
                      diagnosticsSummary: `video=${activeVideo.id}; time=${Math.round(currentTime)}s; lang=${subtitleDisplayLangCode}`,
                    });
                    addToast(
                      tx(language, "Subtitle feedback sent!", "Masukan subtitle terkirim!"),
                      'success'
                    );
                    setSubtitleFeedbackCue(null);
                  } catch {
                    addToast(
                      tx(language, "Failed sending feedback", "Gagal mengirim masukan"),
                      'warning'
                    );
                  } finally {
                    setSubtitleFeedbackSending(false);
                  }
                }}
                className="min-h-[40px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
              >
                {subtitleFeedbackSending
                  ? tx(language, "Sending...", "Mengirim...")
                  : tx(language, "Submit", "Kirim Masukan")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const WatchPage = React.memo(WatchPageInner);
