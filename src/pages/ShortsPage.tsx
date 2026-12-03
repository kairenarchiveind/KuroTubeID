import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Pause,
  Play,
  Volume2,
  VolumeX,
  MessageCircle,
  Bookmark,
  Share2,
  Send,
  X,
  Search,
  MoreVertical,
  Repeat2,
  Radio,
  Flame,
  Users,
  AlignLeft,
  Maximize2,
  Captions,
  AudioLines,
  Settings,
  Ban,
  MinusCircle,
  Flag,
  MessageSquareWarning,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Check,
  ThumbsUp,
  Eye,
  Clock,
  BadgeCheck,
  Loader2,
  ShieldAlert,
  Video as VideoIcon,
} from 'lucide-react';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
} from '../components/common/MotionPrimitives';
import { GESTURE_THRESHOLDS } from '../config/transitions';
import { usePerformance } from '../context/PerformanceContext';
import {
  evaluateSpoilerProtection,
  getSpoilerSettings,
  subscribeSpoilerSettings,
} from '../services/spoilerGuardService';
import { DuetSourceMeta, SpoilerGuardSettings, TrackDoc, VideoItem } from '../types';
import {
  addComment,
  getAppConfig,
  getFollowedChannels,
  getShortsFeed,
  getUserReaction,
  getVideoDetails,
  isVideoInWatchLater,
  markNotInterested,
  recordVideoView,
  resolveLocalizedThumbnail,
  submitReport,
  toggleSubscribeChannel,
  toggleVideoReaction,
  toggleWatchLater,
} from '../services/videoService';
import { FollowButton, LikeButton } from '../components/common/InteractiveActionButtons';
import { dataService } from '../services';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useAppStore } from '../store/useAppStore';
import { enSeed, useT, txf, tx } from '../i18n';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { KuroLogo } from '../components/mascot/KuroLogo';
import { Avatar } from '../components/common/Displays';
import { getCatalogShortsFallback, getPlayableVideoById } from '../data/videos';
import { savePlaybackPositionRecord, formatPlaybackTime } from '../hooks/usePlaybackPosition';
import { DEMO_DELETED_STORAGE_KEY } from '../services/demoSeed';
import { ensureInitialDemoSeedReady } from '../services/seedData';
import { recordGamificationAction } from '../services/gamificationService';
import { ReportModal } from '../components/video/ReportModal';
import { ReactionDuetModal } from '../components/video/ReactionDuetModal';
import { canDuetVideo } from '../services/duetService';
import {
  findActiveCue,
  parseWebVtt,
  speakAiDubbingCue,
  stopAiDubbingSpeech,
  SubtitleCue,
  translateTextReal,
} from '../components/video/subtitleAndTranslate';
import {
  evaluateSourceCapabilities,
  measureDisplayRefreshHz,
  ResolutionTier,
  SourceCapabilities,
} from '../components/video/playerCapabilities';
import { getWorldLanguageLabel } from '../data/worldLanguages';
import { soundManager } from '../services/soundManager';
import {
  getNetworkEnvironmentInfo,
  resolveEffectivePlaybackQuality,
  useSettingsState,
} from '../services/settingsService';
import { getDateKey, recordRealWatchProgress } from '../services/wellbeingService';
import {
  recordLivePlaybackSeconds,
  setLivePlaybackActive,
} from '../services/realtimeTelemetryService';
import { verifyAppLockPin } from '../services/securityService';

type ShortsFeedFilter = 'all' | 'following' | 'live' | 'trending';
type MenuSubView = 'root' | 'subtitles' | 'audio' | 'quality';
type QualitySelection = 'auto' | ResolutionTier;

const HIDDEN_CHANNELS_KEY = 'kurotube_hidden_short_channels';

const AI_DUB_LANGUAGES: { code: string; label: string; badge: string }[] = [
  { code: 'id', label: 'Indonesia (AI Dubbing)', badge: 'ID • AI' },
  { code: 'en', label: 'English (AI Dubbing)', badge: 'EN • AI' },
  { code: 'ja', label: '日本語 (AI Dubbing)', badge: 'JA • AI' },
];

const FEEDBACK_ISSUE_PRESETS: { value: string; en: string; id: string }[] = [
  { value: 'Video tersendat / buffering', en: enSeed.ui.shortsFeedbackIssues.stutter, id: 'Video tersendat / buffering' },
  { value: 'Audio tidak sinkron', en: enSeed.ui.shortsFeedbackIssues.audioSync, id: 'Audio tidak sinkron' },
  { value: 'Kualitas gambar buram', en: enSeed.ui.shortsFeedbackIssues.blurry, id: 'Kualitas gambar buram' },
  { value: 'Subtitle tidak cocok', en: enSeed.ui.shortsFeedbackIssues.subtitles, id: 'Subtitle tidak cocok' },
  { value: 'Tombol tidak merespons', en: enSeed.ui.shortsFeedbackIssues.buttons, id: 'Tombol tidak merespons' },
  { value: 'Masalah tata letak layar', en: enSeed.ui.shortsFeedbackIssues.layout, id: 'Masalah tata letak layar' },
];

// Multi-layered frosted glassmorphism tokens (distinct specular sheen + cool backdrop-saturate, never flat dark or near-invisible)
const GLASS_CIRCLE_BTN =
  'bg-white/[0.18] hover:bg-white/[0.28] active:bg-white/[0.34] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)] text-white transition-colors duration-150';

const GLASS_CIRCLE_ACTIVE_BTN =
  'bg-[#2596be]/45 hover:bg-[#2596be]/60 border border-[#7dd3fc]/80 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.52),0_6px_20px_rgba(37,150,190,0.38)] text-[#bae6fd] transition-colors duration-150';

const GLASS_PILL_INACTIVE =
  'bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_14px_rgba(0,0,0,0.26)] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]';

const GLASS_PILL_LIGHT_ACTIVE =
  'bg-white/85 hover:bg-white border border-white backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_20px_rgba(0,0,0,0.3)] text-[#050811]';

const GLASS_PILL_OCEAN_ACTIVE =
  'bg-[#2596be]/50 hover:bg-[#2596be]/65 border border-[#7dd3fc]/85 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.52),0_6px_20px_rgba(37,150,190,0.38)] text-white';

const SHORTS_GLASS_BTN_CLASS = `w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center ${GLASS_CIRCLE_BTN}`;
const SHORTS_TOP_GLASS_BTN_CLASS = `kuro-press w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${GLASS_CIRCLE_BTN}`;

function formatCompactShortCount(n: number, language: 'id' | 'en' = 'id'): string {
  const num = Math.max(0, Math.round(n));
  if (language === 'en') {
    if (num >= 1_000_000) {
      return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    }
    if (num >= 1_000) {
      return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
    }
    return String(num);
  }
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} jt`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} rb`;
  }
  return String(num);
}

function getShortHandle(short: VideoItem): string {
  if (short.channelHandle) {
    return short.channelHandle.startsWith('@') ? short.channelHandle : `@${short.channelHandle}`;
  }
  const slug = (short.channelName || 'kurocreator')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  return `@${slug || 'kurocreator'}`;
}

function getChannelInitials(name?: string): string {
  const clean = (name || 'KuroTube').replace(/^@/, '').trim();
  const parts = clean.split(/[\s._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase() || 'KT';
}

function formatSubtitleDisplayName(track: TrackDoc): string {
  const baseLabel = track.label?.trim();
  if (baseLabel) return baseLabel;
  return getWorldLanguageLabel(track.language);
}

interface ShortBottomInfoBarProps {
  channelName: string;
  handleText: string;
  avatarUrl?: string;
  isVerified?: boolean;
  isFollowed: boolean;
  title: string;
  tags?: string[];
  duetSource?: DuetSourceMeta;
  onOpenChannel: () => void;
  onFollowToggle: (e: React.MouseEvent) => void;
  onOpenDescription: () => void;
  onSelectTagFilter: (tag: string) => void;
}

/**
 * Isolated bottom information bar rendered in its own GPU layer (z-20).
 * Never depends on video buffering, playback progress, or error state.
 */
const ShortBottomInfoBar: React.FC<ShortBottomInfoBarProps> = React.memo(
  ({
    channelName,
    handleText,
    avatarUrl,
    isVerified,
    isFollowed,
    title,
    tags,
    duetSource,
    onOpenChannel,
    onFollowToggle,
    onOpenDescription,
    onSelectTagFilter,
  }) => {
    const { t, tf } = useT();
    const initials = useMemo(() => getChannelInitials(channelName || handleText), [channelName, handleText]);

    return (
      <div
        data-testid="short_bottom_info_bar"
        className="absolute bottom-3.5 left-3 right-16 space-y-1.5 z-20 pointer-events-auto isolate [transform:translate3d(0,0,0)]"
      >
        {duetSource && (
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f472b6]/25 border border-[#f472b6]/50 backdrop-blur-md text-[10px] font-bold text-[#fbcfe8]">
            <VideoIcon className="w-3 h-3 shrink-0" />
            <span className="truncate max-w-[200px]">
              {tf("duetFrom", "Duet dari {originalChannelName}", { originalChannelName: duetSource.originalChannelName })}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            data-sfx="navigation"
            onClick={(e) => {
              e.stopPropagation();
              onOpenChannel();
            }}
            className="inline-flex items-center gap-2 cursor-pointer min-w-0 text-left"
          >
            <Avatar
              src={avatarUrl}
              alt={channelName || handleText}
              fallbackText={initials}
              size="sm"
            />
            <span className="inline-flex items-center gap-1 min-w-0">
              <span className="text-xs font-extrabold text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.92),0_0_2px_rgba(0,0,0,0.9)] truncate max-w-[140px]">
                {handleText}
              </span>
              {isVerified && (
                <BadgeCheck
                  aria-label={t('Verified Creator', 'Kreator Terverifikasi')}
                  className="w-3.5 h-3.5 text-[#38bdf8] shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
                />
              )}
            </span>
          </button>

          <FollowButton
            isFollowing={isFollowed}
            sfx="none"
            size="xs"
            glass
            followLabel={t('Follow', 'Ikuti')}
            followingLabel={t('Following', 'Mengikuti')}
            testId="short_follow_button"
            onClick={onFollowToggle}
          />
        </div>

        <button
          type="button"
          data-sfx="regular"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDescription();
          }}
          data-testid="short_title_desc_trigger"
          className="block w-full text-left cursor-pointer group"
        >
          <h2 className="text-[13px] font-bold text-white leading-snug line-clamp-2 [text-shadow:0_1px_5px_rgba(0,0,0,0.94),0_0_2px_rgba(0,0,0,0.85)] group-hover:underline">
            {title}
          </h2>
        </button>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 4).map((tag) => (
              <button
                key={tag}
                type="button"
                data-sfx="regular"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTagFilter(tag);
                }}
                className="text-[11px] font-semibold text-[#7dd3fc] hover:underline [text-shadow:0_1px_4px_rgba(0,0,0,0.95)] cursor-pointer"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);
ShortBottomInfoBar.displayName = 'ShortBottomInfoBar';

interface ShortRightActionRailProps {
  liked: boolean;
  likesCountText: string;
  commentsCountText: string;
  savedLater: boolean;
  canDuet: boolean;
  onLike: () => void;
  onOpenComments: (e: React.MouseEvent) => void;
  onSaveWatchLater: (e: React.MouseEvent) => void;
  onShare: (e: React.MouseEvent) => void;
  onRemix: (e: React.MouseEvent) => void;
  onDuet: (e: React.MouseEvent) => void;
}

const ShortRightActionRail: React.FC<ShortRightActionRailProps> = React.memo(
  ({
    liked,
    likesCountText,
    commentsCountText,
    savedLater,
    canDuet,
    onLike,
    onOpenComments,
    onSaveWatchLater,
    onShare,
    onRemix,
    onDuet,
  }) => {
    const { t, tf } = useT();
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-2.5 bottom-3.5 flex flex-col items-center gap-2.5 z-20 [transform:translate3d(0,0,0)]"
      >
        <LikeButton
          variant="vertical"
          sfx="none"
          isLiked={liked}
          countText={likesCountText}
          onClick={onLike}
          testId="short_like_button"
          ariaLabel={t('Like Short', 'Sukai Short')}
        />

        <button
          type="button"
          data-sfx="regular"
          onClick={onOpenComments}
          data-testid="short_comment_button"
          className="kuro-press flex flex-col items-center gap-0.5 text-white cursor-pointer"
        >
          <div className={SHORTS_GLASS_BTN_CLASS}>
            <MessageCircle className="w-[18px] h-[18px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
          </div>
          <span className="text-[11px] font-bold [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">
            {commentsCountText}
          </span>
        </button>

        <button
          type="button"
          data-sfx="none"
          onClick={onSaveWatchLater}
          data-testid="short_save_button"
          className="kuro-press flex flex-col items-center gap-0.5 text-white cursor-pointer"
        >
          <div
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center ${
              savedLater ? GLASS_CIRCLE_ACTIVE_BTN : GLASS_CIRCLE_BTN
            }`}
          >
            <Bookmark
              className={`w-[18px] h-[18px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] ${
                savedLater ? 'fill-current' : ''
              }`}
            />
          </div>
          <span className="text-[11px] font-bold [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">
            {t('Save', 'Simpan')}
          </span>
        </button>

        <button
          type="button"
          data-sfx="none"
          onClick={onShare}
          data-testid="short_share_button"
          className="kuro-press flex flex-col items-center gap-0.5 text-white cursor-pointer"
        >
          <div className={SHORTS_GLASS_BTN_CLASS}>
            <Share2 className="w-[18px] h-[18px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
          </div>
          <span className="text-[11px] font-bold [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">
            {t('Share', 'Bagikan')}
          </span>
        </button>

      <button
        type="button"
        data-sfx="navigation"
        onClick={onRemix}
        data-testid="short_remix_button"
        className="kuro-press flex flex-col items-center gap-0.5 text-white cursor-pointer"
      >
        <div className={SHORTS_GLASS_BTN_CLASS}>
          <Repeat2 className="w-[18px] h-[18px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
        </div>
        <span className="text-[11px] font-bold [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">Remix</span>
      </button>

      {canDuet && (
        <button
          type="button"
          data-sfx="regular"
          onClick={onDuet}
          data-testid="short_duet_button"
          className="kuro-press flex flex-col items-center gap-0.5 text-[#f9a8d4] cursor-pointer"
        >
          <div className={SHORTS_GLASS_BTN_CLASS}>
            <VideoIcon className="w-[18px] h-[18px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
          </div>
          <span className="text-[11px] font-bold [text-shadow:0_1px_5px_rgba(0,0,0,0.9)]">Duet</span>
        </button>
      )}
    </div>
    );
  }
);
ShortRightActionRail.displayName = 'ShortRightActionRail';

interface ShortPlaybackLayerProps {
  short: VideoItem;
  isActive: boolean;
  shouldPreload: boolean;
  isMuted: boolean;
  cleanScreen: boolean;
  statsForNerds: boolean;
  displayRefreshHz: number;
  videoTracks: TrackDoc[];
  audioTracks: TrackDoc[];
  subtitleTracks: TrackDoc[];
  subtitleSelection: string; // 'off' | subtitleTrack.id
  audioSelection: string; // 'original' | 'track:<id>' | 'ai:<lang>'
  qualitySelection: QualitySelection; // 'auto' | ResolutionTier
  effectiveQualityMaxPx: number;
  subtitleFontScalePercent: number;
  accessibilityPlayer: boolean;
  defaultSrcUrl?: string;
  rawDefaultSrc?: string;
  thumbUrl?: string;
  pausedByTap: boolean;
  onTogglePlayPause: () => void;
  onToggleSubtitleQuick?: () => void;
  onClearPausedByTap: () => void;
  onCapabilitiesMeasured: (videoId: string, caps: SourceCapabilities) => void;
}

/**
 * Isolated playback surface + real track switcher + WebVTT caption parser + dubbing + HUD.
 * Video buffering/timeupdate never triggers re-renders on creator icon or bottom metadata bar.
 */
const ShortPlaybackLayer: React.FC<ShortPlaybackLayerProps> = React.memo(
  ({
    short,
    isActive,
    shouldPreload,
    isMuted,
    cleanScreen,
    statsForNerds,
    displayRefreshHz,
    videoTracks,
    audioTracks,
    subtitleTracks,
    subtitleSelection,
    audioSelection,
    qualitySelection,
    effectiveQualityMaxPx,
    subtitleFontScalePercent,
    accessibilityPlayer,
    defaultSrcUrl,
    rawDefaultSrc,
    thumbUrl,
    pausedByTap,
    onTogglePlayPause,
    onToggleSubtitleQuick,
    onClearPausedByTap,
    onCapabilitiesMeasured,
  }) => {
    const { t, tf } = useT();
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const renderCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const dubAudioRef = useRef<HTMLAudioElement | null>(null);
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const bufferingTimerRef = useRef<number | null>(null);
    const pendingTrackRestoreRef = useRef<{ time: number; wasPlaying: boolean } | null>(null);
    const lastSpokenCueKeyRef = useRef<string>('');

    const [showBuffering, setShowBuffering] = useState(false);
    const [mediaError, setMediaError] = useState(false);
    const [fallbackBundledSrc, setFallbackBundledSrc] = useState<string | null>(null);
    const [currentTimeSec, setCurrentTimeSec] = useState(0);
    const [durationSec, setDurationSec] = useState(short.durationSeconds || 15);
    const [videoDims, setVideoDims] = useState({ w: 0, h: 0 });
    const [detectedFps, setDetectedFps] = useState(short.fps || 30);
    const [bufferedSec, setBufferedSec] = useState(0);
    const [playbackDrops, setPlaybackDrops] = useState({ dropped: 0, total: 0 });
    const [canvasTainted, setCanvasTainted] = useState(false);
    const [subtitleCues, setSubtitleCues] = useState<SubtitleCue[]>([]);
    const [aiDubBaseCues, setAiDubBaseCues] = useState<SubtitleCue[]>([]);

    // Compute true per-video capabilities
    const sourceCapabilities = useMemo(
      () =>
        evaluateSourceCapabilities({
          videoEl: videoRef.current,
          video: short,
          videoTracks,
          detectedVideoFps: detectedFps,
          displayRefreshHz,
        }),
      [short, videoTracks, detectedFps, displayRefreshHz, videoDims.w, videoDims.h]
    );

    useEffect(() => {
      onCapabilitiesMeasured(short.id, sourceCapabilities);
    }, [short.id, sourceCapabilities, onCapabilitiesMeasured]);

    // Resolve Video Stream Track if user picked a resolution or auto mode requires policy capping
    const effectiveAutoTier = useMemo(() => {
      if (qualitySelection !== 'auto') return undefined;
      const supported = sourceCapabilities.resolutions.filter(
        (r) => r.supported && r.heightPx <= effectiveQualityMaxPx
      );
      return supported.length > 0 ? supported[supported.length - 1] : undefined;
    }, [qualitySelection, sourceCapabilities.resolutions, effectiveQualityMaxPx]);

    const matchingResOption = useMemo(
      () =>
        qualitySelection !== 'auto'
          ? sourceCapabilities.resolutions.find((r) => r.tier === qualitySelection)
          : effectiveAutoTier,
      [qualitySelection, sourceCapabilities.resolutions, effectiveAutoTier]
    );

    const selectedVideoTrack = useMemo(
      () => (matchingResOption?.trackId ? videoTracks.find((t) => t.id === matchingResOption.trackId) : undefined),
      [matchingResOption?.trackId, videoTracks]
    );

    const resolvedTrackVideoSrc = useMediaUrl(selectedVideoTrack?.srcUrl);
    const trackVideoSrc = safeMediaUrl(resolvedTrackVideoSrc, selectedVideoTrack?.srcUrl);
    const srcUrl = trackVideoSrc || defaultSrcUrl;
    const rawSrc = selectedVideoTrack?.srcUrl || rawDefaultSrc;
    const effectiveSrcUrl = fallbackBundledSrc || srcUrl;

    // Resolve Audio Dubbing Track if audioSelection = 'track:<id>'
    const selectedAudioTrack = useMemo(() => {
      if (!audioSelection.startsWith('track:')) return undefined;
      const trackId = audioSelection.slice('track:'.length);
      return audioTracks.find((t) => t.id === trackId);
    }, [audioSelection, audioTracks]);

    const resolvedDubAudioSrc = useMediaUrl(selectedAudioTrack?.srcUrl);
    const dubAudioSrc = safeMediaUrl(resolvedDubAudioSrc, selectedAudioTrack?.srcUrl);

    const aiDubLangCode = audioSelection.startsWith('ai:') ? audioSelection.slice('ai:'.length) : null;

    // Resolve Active Subtitle Track (strictly from real TrackDocs added to this video)
    const activeSubtitleTrack = useMemo(
      () =>
        subtitleSelection !== 'off'
          ? subtitleTracks.find((t) => t.id === subtitleSelection) || null
          : null,
      [subtitleSelection, subtitleTracks]
    );
    const resolvedSubSrc = useMediaUrl(activeSubtitleTrack?.srcUrl);
    const subSrc = safeMediaUrl(resolvedSubSrc, activeSubtitleTrack?.srcUrl);

    // Base subtitle track for real AI Voice Dubbing (strictly from real subtitle tracks if provided)
    const defaultSubTrack = useMemo(
      () => subtitleTracks.find((t) => t.isDefault) || subtitleTracks[0] || null,
      [subtitleTracks]
    );
    const resolvedAiSubSrc = useMediaUrl(aiDubLangCode ? defaultSubTrack?.srcUrl : undefined);
    const aiSubSrc = safeMediaUrl(resolvedAiSubSrc, defaultSubTrack?.srcUrl);

    // Real canvas resolution downscaler when user or network quality policy caps lower than source stream
    const targetHeightPx =
      qualitySelection === 'auto'
        ? Math.min(effectiveQualityMaxPx, matchingResOption?.heightPx || sourceCapabilities.maxSourceTierHeight)
        : matchingResOption?.heightPx || sourceCapabilities.maxSourceTierHeight;
    const needsCanvasDownscale =
      !selectedVideoTrack &&
      targetHeightPx < sourceCapabilities.maxSourceTierHeight &&
      !canvasTainted &&
      videoDims.w > 0 &&
      videoDims.h > 0;

    // Load & parse real WebVTT file for selected Subtitle language
    useEffect(() => {
      let active = true;
      if (!activeSubtitleTrack || !subSrc) {
        setSubtitleCues([]);
        return;
      }
      fetch(subSrc)
        .then((r) => (r.ok ? r.text() : ''))
        .then((txt) => {
          if (!active) return;
          setSubtitleCues(txt ? parseWebVtt(txt) : []);
        })
        .catch(() => {
          if (active) setSubtitleCues([]);
        });
      return () => {
        active = false;
      };
    }, [activeSubtitleTrack, subSrc]);

    // Load & parse real WebVTT cues for AI Voice Dubbing (when real subtitle tracks exist)
    useEffect(() => {
      let active = true;
      if (!aiDubLangCode || !aiSubSrc) {
        setAiDubBaseCues([]);
        return;
      }
      fetch(aiSubSrc)
        .then((r) => (r.ok ? r.text() : ''))
        .then((txt) => {
          if (!active) return;
          setAiDubBaseCues(txt ? parseWebVtt(txt) : []);
        })
        .catch(() => {
          if (active) setAiDubBaseCues([]);
        });
      return () => {
        active = false;
      };
    }, [aiDubLangCode, aiSubSrc]);

    const lastSavedAtRef = useRef<number>(0);
    const latestTimeRef = useRef<number>(0);
    const latestDurRef = useRef<number>(short.durationSeconds || 0);
    const needsHudUpdates = Boolean(activeSubtitleTrack) || Boolean(aiDubLangCode) || statsForNerds;

    const activeCueText = useMemo(() => {
      if (!activeSubtitleTrack || subtitleCues.length === 0) return null;
      return findActiveCue(subtitleCues, currentTimeSec)?.text || null;
    }, [activeSubtitleTrack, subtitleCues, currentTimeSec]);

    const activeAiDubCue = useMemo(() => {
      if (!aiDubLangCode || aiDubBaseCues.length === 0) return null;
      return findActiveCue(aiDubBaseCues, currentTimeSec);
    }, [aiDubLangCode, aiDubBaseCues, currentTimeSec]);

    // Canvas pixel-scaling renderer for non-track lower resolutions
    useEffect(() => {
      if (!needsCanvasDownscale) return;
      const vEl = videoRef.current;
      const canvas = renderCanvasRef.current;
      if (!vEl || !canvas) return;

      const isPortrait = videoDims.h > videoDims.w;
      const aspect = videoDims.w / Math.max(1, videoDims.h);
      const outW = isPortrait ? targetHeightPx : Math.max(16, Math.round(targetHeightPx * aspect));
      const outH = isPortrait ? Math.max(16, Math.round(targetHeightPx / Math.max(0.1, aspect))) : targetHeightPx;
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let rafId = 0;
      const drawSingle = () => {
        if (vEl.readyState < 2) return;
        try {
          ctx.drawImage(vEl, 0, 0, outW, outH);
        } catch {
          setCanvasTainted(true);
        }
      };

      const loop = () => {
        drawSingle();
        if (isActive && !pausedByTap) {
          rafId = window.requestAnimationFrame(loop);
        }
      };
      loop();
      vEl.addEventListener('seeked', drawSingle);
      vEl.addEventListener('loadeddata', drawSingle);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        vEl.removeEventListener('seeked', drawSingle);
        vEl.removeEventListener('loadeddata', drawSingle);
      };
    }, [needsCanvasDownscale, targetHeightPx, videoDims.w, videoDims.h, isActive, pausedByTap]);

    // Real AI Voice Dubbing playback engine (translates & speaks active WebVTT cue)
    useEffect(() => {
      const vEl = videoRef.current;
      if (!isActive || !aiDubLangCode || pausedByTap || isMuted) {
        if (!isActive || !aiDubLangCode) {
          stopAiDubbingSpeech();
          lastSpokenCueKeyRef.current = '';
        }
        if (vEl && !dubAudioSrc) {
          vEl.volume = 1;
        }
        return;
      }

      if (vEl) vEl.volume = 0.25;
      if (!activeAiDubCue?.text) return;

      let active = true;
      const baseLang = (defaultSubTrack?.language || 'auto').toLowerCase();
      const sourceText = activeAiDubCue.text;
      const cueStart = activeAiDubCue.startSec;

      const speakLine = (textToSpeak: string) => {
        if (!active) return;
        const cleanLine = textToSpeak.trim();
        if (!cleanLine) return;
        const cueKey = `${short.id}:${cueStart}:${aiDubLangCode}:${cleanLine}`;
        if (lastSpokenCueKeyRef.current !== cueKey) {
          lastSpokenCueKeyRef.current = cueKey;
          speakAiDubbingCue(cleanLine, aiDubLangCode, 1.0);
        }
      };

      if (baseLang !== 'auto' && baseLang === aiDubLangCode.toLowerCase()) {
        speakLine(sourceText);
      } else {
        translateTextReal(sourceText, aiDubLangCode, baseLang)
          .then((out) => speakLine(out || sourceText))
          .catch(() => speakLine(sourceText));
      }

      return () => {
        active = false;
      };
    }, [
      isActive,
      aiDubLangCode,
      pausedByTap,
      isMuted,
      dubAudioSrc,
      activeAiDubCue?.startSec,
      activeAiDubCue?.text,
      defaultSubTrack?.language,
      short.id,
    ]);

    const scheduleBuffering = useCallback((active: boolean) => {
      if (bufferingTimerRef.current !== null) {
        window.clearTimeout(bufferingTimerRef.current);
        bufferingTimerRef.current = null;
      }
      if (!active) {
        setShowBuffering(false);
        return;
      }
      bufferingTimerRef.current = window.setTimeout(() => {
        setShowBuffering(true);
        bufferingTimerRef.current = null;
      }, 220);
    }, []);

    useEffect(() => {
      return () => {
        if (bufferingTimerRef.current !== null) {
          window.clearTimeout(bufferingTimerRef.current);
        }
        const vEl = videoRef.current;
        if (vEl) {
          try {
            vEl.pause();
            vEl.removeAttribute('src');
            vEl.load();
          } catch {}
        }
        const aEl = dubAudioRef.current;
        if (aEl) {
          try {
            aEl.pause();
            aEl.removeAttribute('src');
            aEl.load();
          } catch {}
        }
      };
    }, []);

    const flushShortProgress = useCallback(
      (force: boolean = false) => {
        const el = videoRef.current;
        const cur = el && Number.isFinite(el.currentTime) ? el.currentTime : latestTimeRef.current;
        const dur =
          el && Number.isFinite(el.duration) && el.duration > 0
            ? el.duration
            : latestDurRef.current || short.durationSeconds || 0;
        if (cur <= 0 || dur <= 0) return;
        const now = Date.now();
        if (!force && now - lastSavedAtRef.current < 1000) return;
        lastSavedAtRef.current = now;
        savePlaybackPositionRecord(short.id, cur, dur, {
          minSaveSeconds: 0.5,
          completionThreshold: 0.9,
        });
      },
      [short.id, short.durationSeconds]
    );

    // Track switch timestamp preservation when switching real video stream TrackDoc
    const prevEffectiveVideoSrcRef = useRef<string | undefined>(effectiveSrcUrl);
    useEffect(() => {
      if (prevEffectiveVideoSrcRef.current && prevEffectiveVideoSrcRef.current !== effectiveSrcUrl) {
        const el = videoRef.current;
        if (el) {
          pendingTrackRestoreRef.current = {
            time: Number.isFinite(el.currentTime) ? el.currentTime : latestTimeRef.current,
            wasPlaying: isActive && !pausedByTap,
          };
        }
      }
      prevEffectiveVideoSrcRef.current = effectiveSrcUrl;
    }, [effectiveSrcUrl, isActive, pausedByTap]);

    useEffect(() => {
      setMediaError(false);
      setCurrentTimeSec(0);
      setCanvasTainted(false);
      scheduleBuffering(false);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(0)';
      }
      return () => {
        if (isActive) {
          flushShortProgress(true);
          stopAiDubbingSpeech();
        }
      };
    }, [isActive, short.id, flushShortProgress, scheduleBuffering]);

    useEffect(() => {
      setMediaError(false);
      setFallbackBundledSrc(null);
    }, [srcUrl]);

    // Measure actual video FPS when playing
    useEffect(() => {
      const el = videoRef.current as (HTMLVideoElement & {
        requestVideoFrameCallback?: (cb: (now: number, meta: { presentedFrames: number; mediaTime: number }) => void) => number;
      }) | null;
      if (!el || typeof el.requestVideoFrameCallback !== 'function' || !isActive || pausedByTap) return;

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
              setDetectedFps(estimated);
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
    }, [isActive, pausedByTap, effectiveSrcUrl]);

    // Sync play/pause & real audio track switching (original audio vs external dub TrackDoc)
    useEffect(() => {
      const el = videoRef.current;
      const aEl = dubAudioRef.current;
      if (!el || !effectiveSrcUrl) return;

      const usingDubAudioTrack = Boolean(dubAudioSrc && aEl);
      el.muted = isMuted || usingDubAudioTrack;
      if (aEl) {
        aEl.muted = isMuted;
        aEl.loop = true;
      }

      if (isActive && !pausedByTap) {
        el.play().catch(() => {});
        if (usingDubAudioTrack && aEl) {
          aEl.play().catch(() => {});
        }
      } else {
        el.pause();
        aEl?.pause();
        if (pausedByTap) {
          scheduleBuffering(false);
        }
        if (isActive && pausedByTap) {
          flushShortProgress(true);
        }
      }
    }, [
      isActive,
      pausedByTap,
      isMuted,
      effectiveSrcUrl,
      dubAudioSrc,
      flushShortProgress,
      scheduleBuffering,
    ]);

    // Real-time screen/watch telemetry & wellbeing logging while Short plays
    useEffect(() => {
      if (!isActive || pausedByTap) {
        if (isActive) {
          setLivePlaybackActive(false);
        }
        return;
      }

      setLivePlaybackActive(true, short.title);
      let lastTickMs = Date.now();
      let wellbeingAccumSec = 0;

      const intervalId = window.setInterval(() => {
        const now = Date.now();
        const deltaSec = Math.max(1, Math.round((now - lastTickMs) / 1000));
        lastTickMs = now;
        recordLivePlaybackSeconds(deltaSec);
        wellbeingAccumSec += deltaSec;
        if (wellbeingAccumSec >= 15) {
          const flushSec = wellbeingAccumSec;
          wellbeingAccumSec = 0;
          if (!short.isDemo) {
            recordRealWatchProgress({
              video: {
                id: short.id,
                channelId: short.channelId,
                channelName: short.channelName,
                zone: short.zone || 'anime',
                isDemo: short.isDemo,
              },
              deltaSec: flushSec,
            }).catch(() => {});
          }
        }
      }, 5000);

      return () => {
        window.clearInterval(intervalId);
        const remSec = Math.max(0, Math.round((Date.now() - lastTickMs) / 1000));
        if (remSec >= 1) {
          recordLivePlaybackSeconds(remSec);
          wellbeingAccumSec += remSec;
        }
        if (wellbeingAccumSec >= 2 && !short.isDemo) {
          recordRealWatchProgress({
            video: {
              id: short.id,
              channelId: short.channelId,
              channelName: short.channelName,
              zone: short.zone || 'anime',
              isDemo: short.isDemo,
            },
            deltaSec: wellbeingAccumSec,
          }).catch(() => {});
        }
        setLivePlaybackActive(false);
      };
    }, [
      isActive,
      pausedByTap,
      short.id,
      short.title,
      short.channelId,
      short.channelName,
      short.zone,
      short.isDemo,
    ]);

    const handleRetry = (e: React.MouseEvent) => {
      e.stopPropagation();
      setMediaError(false);
      onClearPausedByTap();
      scheduleBuffering(true);
      const el = videoRef.current;
      if (el) {
        try {
          el.load();
          el.play().catch(() => {});
        } catch {}
      }
    };

    const renderResText = needsCanvasDownscale && renderCanvasRef.current
      ? `${renderCanvasRef.current.width}x${renderCanvasRef.current.height} (Canvas ${qualitySelection})`
      : selectedVideoTrack?.quality
        ? `${videoDims.w || sourceCapabilities.sourceWidth}x${videoDims.h || sourceCapabilities.sourceHeight} (${selectedVideoTrack.quality})`
        : `${videoDims.w || sourceCapabilities.sourceWidth}x${videoDims.h || sourceCapabilities.sourceHeight} (${t('Original', 'Asli')})`;

    const activeAudioStatsLabel = selectedAudioTrack
      ? selectedAudioTrack.label
      : aiDubLangCode
        ? `AI Voice Dubbing (${aiDubLangCode.toUpperCase()})`
        : t('Original Audio', 'Audio Asli (Original)');

    const activeSubStatsLabel = activeSubtitleTrack
      ? `${formatSubtitleDisplayName(activeSubtitleTrack)} (${subtitleCues.length} cues)`
      : t('Off', 'Nonaktif');

    return (
      <>
        {/* Hardware Video & Real Resolution-Scaling Canvas Layer (isolated z-0 plane) */}
        <div className="absolute inset-0 z-0 [transform:translateZ(0)]">
          {(isActive || shouldPreload) && effectiveSrcUrl && !mediaError ? (
            <>
              <video
                ref={videoRef}
                src={effectiveSrcUrl}
                poster={thumbUrl}
                crossOrigin="anonymous"
                loop
                playsInline
                muted={isMuted || Boolean(dubAudioSrc)}
                preload={isActive ? 'auto' : 'metadata'}
                onLoadStart={() => {
                  if (isActive && !pausedByTap) scheduleBuffering(true);
                }}
                onLoadedMetadata={(e) => {
                  const el = e.currentTarget;
                  if (el.videoWidth && el.videoHeight) {
                    setVideoDims({ w: el.videoWidth, h: el.videoHeight });
                  }
                  if (Number.isFinite(el.duration) && el.duration > 0) {
                    setDurationSec(el.duration);
                  }
                  const pending = pendingTrackRestoreRef.current;
                  if (pending) {
                    pendingTrackRestoreRef.current = null;
                    try {
                      el.currentTime = pending.time;
                    } catch {}
                    if (pending.wasPlaying) {
                      el.play().catch(() => {});
                    }
                  }
                }}
                onCanPlay={() => {
                  scheduleBuffering(false);
                  if (isActive && !pausedByTap) {
                    videoRef.current?.play().catch(() => {});
                  }
                }}
                onWaiting={() => {
                  if (isActive && !pausedByTap) scheduleBuffering(true);
                }}
                onStalled={() => {
                  if (isActive && !pausedByTap) scheduleBuffering(true);
                }}
                onPlaying={() => scheduleBuffering(false)}
                onTimeUpdate={(e) => {
                  const el = e.currentTarget;
                  if (Number.isFinite(el.duration) && el.duration > 0) {
                    latestTimeRef.current = el.currentTime;
                    latestDurRef.current = el.duration;
                    const ratio = Math.min(1, Math.max(0, el.currentTime / el.duration));
                    if (progressBarRef.current) {
                      progressBarRef.current.style.transform = `scaleX(${ratio})`;
                    }

                    // Sync external dubbing audio position
                    const aEl = dubAudioRef.current;
                    if (dubAudioSrc && aEl && Number.isFinite(aEl.duration) && aEl.duration > 0) {
                      const target = el.currentTime % aEl.duration;
                      if (Math.abs(aEl.currentTime - target) > 0.4) {
                        try {
                          aEl.currentTime = target;
                        } catch {}
                      }
                    }

                    if (needsHudUpdates) {
                      setCurrentTimeSec(el.currentTime);
                      setDurationSec(el.duration);
                      if (el.buffered.length > 0) {
                        setBufferedSec(el.buffered.end(el.buffered.length - 1));
                      }
                      if (statsForNerds && typeof el.getVideoPlaybackQuality === 'function') {
                        const q = el.getVideoPlaybackQuality();
                        setPlaybackDrops({
                          dropped: q.droppedVideoFrames || 0,
                          total: q.totalVideoFrames || 0,
                        });
                      }
                    }
                    if (isActive) {
                      flushShortProgress(false);
                    }
                  }
                }}
                onEnded={() => flushShortProgress(true)}
                onError={() => {
                  if (!fallbackBundledSrc && effectiveSrcUrl !== './KuropeningV.mp4') {
                    setFallbackBundledSrc('./KuropeningV.mp4');
                    setMediaError(false);
                    return;
                  }
                  scheduleBuffering(false);
                  setMediaError(true);
                }}
                className={`w-full h-full object-cover bg-black ${needsCanvasDownscale ? 'opacity-0' : 'opacity-100'}`}
              />
              {needsCanvasDownscale && (
                <canvas
                  ref={renderCanvasRef}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              )}
            </>
          ) : thumbUrl ? (
            <img
              src={thumbUrl}
              alt={short.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#0c1220]" />
          )}

          {/* Synchronized Dubbing Audio Track Player */}
          {isActive && dubAudioSrc && (
            <audio
              ref={dubAudioRef}
              src={dubAudioSrc}
              loop
              muted={isMuted}
              preload="auto"
              className="hidden"
              onLoadedMetadata={(e) => {
                const aEl = e.currentTarget;
                const vEl = videoRef.current;
                if (vEl && Number.isFinite(aEl.duration) && aEl.duration > 0) {
                  try {
                    aEl.currentTime = vEl.currentTime % aEl.duration;
                  } catch {}
                }
                if (isActive && !pausedByTap) {
                  aEl.play().catch(() => {});
                }
              }}
            />
          )}
        </div>

        {/* Stats for Nerds Real Telemetry HUD */}
        {statsForNerds && isActive && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-24 left-3 z-25 max-w-[275px] rounded-2xl bg-slate-900/60 border border-white/30 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_10px_28px_rgba(0,0,0,0.45)] p-3 text-[10px] font-mono text-slate-100 space-y-0.5 pointer-events-auto"
          >
            <div className="font-bold text-[#38bdf8]">Stats for nerds</div>
            <div className="truncate">Video ID: {short.id}</div>
            <div>Render: {renderResText}</div>
            <div>
              FPS: ~{Math.round(sourceCapabilities.measuredVideoFps)} / Drop {playbackDrops.dropped} of{' '}
              {playbackDrops.total}
            </div>
            <div>
              {t('Position', 'Posisi')}: {formatPlaybackTime(currentTimeSec)} / {formatPlaybackTime(durationSec)}
            </div>
            <div>Buffer: {bufferedSec.toFixed(1)}s</div>
            <div className="truncate">Audio: {activeAudioStatsLabel}</div>
            <div className="truncate">Subtitle: {activeSubStatsLabel}</div>
          </div>
        )}

        {/* Live Synced Subtitle Overlay (strictly from real WebVTT cue) */}
        {activeSubtitleTrack && activeCueText && !cleanScreen && (
          <div className="absolute bottom-28 left-4 right-16 z-20 pointer-events-none flex justify-start">
            <div
              style={{
                fontSize: `${Math.round(12 * (Math.max(75, Math.min(200, subtitleFontScalePercent)) / 100))}px`,
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-white/25 backdrop-blur-lg font-semibold text-white leading-snug shadow-lg"
            >
              {activeCueText}
            </div>
          </div>
        )}

        {/* S11-01 Accessibility Player Persistent Controls */}
        {accessibilityPlayer && isActive && !cleanScreen && (
          <div
            data-testid="shorts_accessibility_controls"
            onClick={(e) => e.stopPropagation()}
            className="absolute top-24 right-3 z-25 flex flex-col gap-2 pointer-events-auto"
          >
            <button
              type="button"
              data-sfx="regular"
              onClick={onTogglePlayPause}
              aria-label={pausedByTap ? t('Play Short', 'Putar Short') : t('Pause Short', 'Jeda Short')}
              className="min-w-[48px] min-h-[48px] rounded-2xl bg-slate-950/85 border-2 border-[#38bdf8] text-white flex items-center justify-center shadow-xl cursor-pointer"
            >
              {pausedByTap ? <Play className="w-5 h-5 fill-white" /> : <Pause className="w-5 h-5" />}
            </button>
            {subtitleTracks.length > 0 && onToggleSubtitleQuick && (
              <button
                type="button"
                data-sfx="regular"
                onClick={onToggleSubtitleQuick}
                aria-label={t('Toggle subtitles', 'Alihkan subtitle')}
                className={`min-w-[48px] min-h-[48px] rounded-2xl border-2 flex items-center justify-center shadow-xl cursor-pointer ${
                  subtitleSelection !== 'off'
                    ? 'bg-[#2596be] border-white text-white'
                    : 'bg-slate-950/85 border-white/60 text-slate-200'
                }`}
              >
                <Captions className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Bottom Playback Progress Bar (DOM-updated, no re-renders) */}
        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/20 z-20 pointer-events-none overflow-hidden">
          <div
            ref={progressBarRef}
            className="w-full h-full origin-left bg-[#38bdf8] transition-transform duration-150"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Centered Compact Buffering / Error / Pause Indicators (never cover bottom bar) */}
        {mediaError ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-slate-900/55 border border-white/30 backdrop-blur-xl backdrop-saturate-150 px-5 py-4 text-center shadow-2xl"
          >
            <p className="text-xs text-white font-bold">{t('Failed to load Short video', 'Gagal memuat video Short')}</p>
            <button
              type="button"
              data-sfx="confirm"
              onClick={handleRetry}
              className={`kuro-press px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${GLASS_PILL_OCEAN_ACTIVE}`}
            >
              {t('Try Again', 'Coba Lagi')}
            </button>
          </div>
        ) : isActive && ((rawSrc && !srcUrl) || showBuffering) && !pausedByTap ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <div className="w-10 h-10 rounded-full border-2 border-[#38bdf8] border-t-transparent animate-spin drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]" />
          </div>
        ) : pausedByTap ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/[0.2] border border-white/40 backdrop-blur-xl backdrop-saturate-150 text-white flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_10px_28px_rgba(0,0,0,0.35)]">
              <Play className="w-8 h-8 fill-white ml-1" />
            </div>
          </div>
        ) : null}
      </>
    );
  }
);
ShortPlaybackLayer.displayName = 'ShortPlaybackLayer';

interface ShortSlideProps {
  short: VideoItem;
  tracks: TrackDoc[];
  isActive: boolean;
  shouldPreload: boolean;
  isMuted: boolean;
  isFollowed: boolean;
  cleanScreen: boolean;
  statsForNerds: boolean;
  displayRefreshHz: number;
  subtitleSelection: string;
  audioSelection: string;
  qualitySelection: QualitySelection;
  effectiveQualityMaxPx: number;
  subtitleFontScalePercent: number;
  accessibilityPlayer: boolean;
  onToggleSubtitleQuick: (videoId: string) => void;
  onCapabilitiesMeasured: (videoId: string, caps: SourceCapabilities) => void;
  onExitCleanScreen: () => void;
  onFollowChange: (channelId: string, followed: boolean) => void;
  onSelectTagFilter: (tag: string) => void;
  onOpenDescription: () => void;
  onRemix: (short: VideoItem) => void;
  onDuet: (short: VideoItem) => void;
}

const ShortSlide: React.FC<ShortSlideProps> = ({
  short,
  tracks,
  isActive,
  shouldPreload,
  isMuted,
  isFollowed,
  cleanScreen,
  statsForNerds,
  displayRefreshHz,
  subtitleSelection,
  audioSelection,
  qualitySelection,
  effectiveQualityMaxPx,
  subtitleFontScalePercent,
  accessibilityPlayer,
  onToggleSubtitleQuick,
  onCapabilitiesMeasured,
  onExitCleanScreen,
  onFollowChange,
  onSelectTagFilter,
  onOpenDescription,
  onRemix,
  onDuet,
}) => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();

  const rawDefaultSrc = isActive || shouldPreload ? short.videoUrl || short.previewVideoUrl : undefined;
  const localizedRawThumb = resolveLocalizedThumbnail(short.thumbnailUrl, short.localizedThumbnails, language);
  const resolvedSrc = useMediaUrl(rawDefaultSrc);
  const resolvedThumb = useMediaUrl(localizedRawThumb);
  const resolvedAvatar = useMediaUrl(short.channelAvatar);

  const defaultSrcUrl = safeMediaUrl(resolvedSrc, rawDefaultSrc);
  const thumbUrl = safeMediaUrl(resolvedThumb, localizedRawThumb);
  const avatarUrl = safeMediaUrl(resolvedAvatar, short.channelAvatar);

  const videoTracks = useMemo(() => tracks.filter((t) => t.type === 'video'), [tracks]);
  const audioTracks = useMemo(() => tracks.filter((t) => t.type === 'audio'), [tracks]);
  const subtitleTracks = useMemo(() => tracks.filter((t) => t.type === 'subtitle'), [tracks]);

  const [pausedByTap, setPausedByTap] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(short.likesCount || 0);
  const [savedLater, setSavedLater] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState('');

  const handleText = useMemo(() => getShortHandle(short), [short]);

  useEffect(() => {
    setPausedByTap(false);
    setLikesCount(short.likesCount || 0);

    if (isActive) {
      recordVideoView(short.id).catch(() => {});

      getUserReaction('video', short.id)
        .then((r) => {
          if (r === 'like') {
            setLiked(true);
            return;
          }
          try {
            const raw = localStorage.getItem('kurotube_guest_reactions');
            const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
            const isGuestLiked = map[short.id] === 'like';
            setLiked(isGuestLiked);
            if (isGuestLiked) {
              setLikesCount((c) => c + 1);
            }
          } catch {
            setLiked(false);
          }
        })
        .catch(() => {});

      isVideoInWatchLater(short.id)
        .then((saved) => {
          if (saved) {
            setSavedLater(true);
            return;
          }
          try {
            const raw = localStorage.getItem('kurotube_guest_watchlater');
            const list = raw ? (JSON.parse(raw) as string[]) : [];
            setSavedLater(Array.isArray(list) && list.includes(short.id));
          } catch {
            setSavedLater(false);
          }
        })
        .catch(() => {});
    }
  }, [isActive, short.id, short.likesCount]);

  useEffect(() => {
    if (!isActive || pausedByTap) return;
    const timer = window.setTimeout(() => {
      void recordGamificationAction('watch_video', { targetId: short.id });
    }, 3_000);
    return () => window.clearTimeout(timer);
  }, [isActive, pausedByTap, short.id]);

  const handleTogglePlay = useCallback(() => {
    if (cleanScreen) {
      onExitCleanScreen();
      return;
    }
    setPausedByTap((prev) => !prev);
  }, [cleanScreen, onExitCleanScreen]);

  const handleClearPausedByTap = useCallback(() => setPausedByTap(false), []);

  const handleLike = useCallback(async () => {
    try {
      const res = await toggleVideoReaction(short.id, 'like');
      const isLikedNow = res.reaction === 'like';
      if (isLikedNow) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      setLiked(isLikedNow);
      setLikesCount(res.likesCount);
    } catch {
      setLiked((prev) => {
        const next = !prev;
        if (next) {
          soundManager.playToggleOn();
        } else {
          soundManager.playToggleOff();
        }
        try {
          const raw = localStorage.getItem('kurotube_guest_reactions');
          const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
          if (next) map[short.id] = 'like';
          else delete map[short.id];
          localStorage.setItem('kurotube_guest_reactions', JSON.stringify(map));
        } catch {}
        setLikesCount((cnt) => (next ? cnt + 1 : Math.max(0, cnt - 1)));
        return next;
      });
    }
  }, [short.id]);

  const handleSaveWatchLater = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      try {
        const added = await toggleWatchLater(short.id);
        if (added) {
          soundManager.playToggleOn();
        } else {
          soundManager.playToggleOff();
        }
        setSavedLater(added);
      } catch {
        setSavedLater((prev) => {
          const next = !prev;
          if (next) {
            soundManager.playToggleOn();
          } else {
            soundManager.playToggleOff();
          }
          try {
            const raw = localStorage.getItem('kurotube_guest_watchlater');
            const list = raw ? (JSON.parse(raw) as string[]) : [];
            const filtered = Array.isArray(list) ? list.filter((id) => id !== short.id) : [];
            const updated = next ? [short.id, ...filtered] : filtered;
            localStorage.setItem('kurotube_guest_watchlater', JSON.stringify(updated));
          } catch {}
          return next;
        });
      }
    },
    [short.id]
  );

  const handleOpenComments = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      setCommentsOpen(true);
      const details = await getVideoDetails(short.id);
      setComments(details.comments);
    },
    [short.id]
  );

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const created = await addComment(short.id, commentText.trim());
      soundManager.playSend();
      setComments((prev) => [created, ...prev]);
      setCommentText('');
    } catch {
      const localComment = {
        id: `local_c_${Date.now()}`,
        authorName: t('You (Guest)', 'Anda (Tamu)'),
        text: commentText.trim(),
      };
      soundManager.playSend();
      setComments((prev) => [localComment, ...prev]);
      setCommentText('');
    }
  };

  const handleShare = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      const url = `${window.location.origin}/#/shorts?start=${short.id}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: short.title, url });
          soundManager.playConfirm();
          void recordGamificationAction('share_video', { targetId: short.id });
          return;
        } catch {}
      }
      await navigator.clipboard?.writeText(url).catch(() => {});
      soundManager.playConfirm();
      void recordGamificationAction('share_video', { targetId: short.id });
    },
    [short.id, short.title]
  );

  const handleFollowToggle = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!short.channelId) return;
      try {
        const ch = await dataService.getDocument<any>('channels', short.channelId);
        if (ch) {
          const subbed = await toggleSubscribeChannel(ch);
          if (subbed) {
            soundManager.playToggleOn();
          } else {
            soundManager.playToggleOff();
          }
          onFollowChange(short.channelId, subbed);
          return;
        }
      } catch {}
      const nextFollow = !isFollowed;
      if (nextFollow) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      onFollowChange(short.channelId, nextFollow);
    },
    [short.channelId, isFollowed, onFollowChange]
  );

  const handleOpenChannel = useCallback(() => {
    const handle = (short.channelHandle || short.channelId || '').replace(/^@/, '');
    if (handle) navigate(`/channel/${handle}`);
  }, [navigate, short.channelHandle, short.channelId]);

  const handleRemixClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onRemix(short);
    },
    [onRemix, short]
  );

  const [revealedSpoiler, setRevealedSpoiler] = useState(false);
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() => getSpoilerSettings());

  useEffect(() => {
    setRevealedSpoiler(false);
  }, [short.id]);

  useEffect(() => subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings())), []);

  const spoilerEval = useMemo(
    () =>
      evaluateSpoilerProtection({
        settings: spoilerSettings,
        videoSpoilerHeavy: Boolean(short.spoilerHeavy),
        isManuallyRevealed: revealedSpoiler,
      }),
    [spoilerSettings, short.spoilerHeavy, revealedSpoiler]
  );

  const likesCountText = useMemo(() => formatCompactShortCount(likesCount, language), [likesCount, language]);
  const commentsCountText = useMemo(
    () => formatCompactShortCount(short.commentsCount || comments.length || 0, language),
    [short.commentsCount, comments.length, language]
  );

  return (
    <div className="relative h-full w-full snap-start flex items-center justify-center bg-[#00040C]">
      <div
        onClick={handleTogglePlay}
        className="relative h-full w-full md:rounded-2xl overflow-hidden bg-black cursor-pointer select-none"
      >
        <ShortPlaybackLayer
          short={short}
          isActive={isActive && !spoilerEval.shouldConceal}
          shouldPreload={shouldPreload}
          isMuted={isMuted}
          cleanScreen={cleanScreen}
          statsForNerds={statsForNerds}
          displayRefreshHz={displayRefreshHz}
          videoTracks={videoTracks}
          audioTracks={audioTracks}
          subtitleTracks={subtitleTracks}
          subtitleSelection={subtitleSelection}
          audioSelection={audioSelection}
          qualitySelection={qualitySelection}
          effectiveQualityMaxPx={effectiveQualityMaxPx}
          subtitleFontScalePercent={subtitleFontScalePercent}
          accessibilityPlayer={accessibilityPlayer}
          rawDefaultSrc={rawDefaultSrc}
          defaultSrcUrl={defaultSrcUrl}
          thumbUrl={thumbUrl}
          pausedByTap={pausedByTap}
          onTogglePlayPause={() => setPausedByTap((prev) => !prev)}
          onToggleSubtitleQuick={() => onToggleSubtitleQuick(short.id)}
          onClearPausedByTap={handleClearPausedByTap}
          onCapabilitiesMeasured={onCapabilitiesMeasured}
        />

        {spoilerEval.shouldConceal && (
          <div
            data-testid={`short_spoiler_guard_${short.id}`}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#040915]/88 backdrop-blur-2xl px-6 text-center space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-black uppercase tracking-wider">
              {spoilerEval.badgeLabel || t('Contains Spoiler', 'Mengandung Spoiler')}
            </span>
            <p className="text-xs font-bold text-slate-200 max-w-xs line-clamp-2">
              {short.title}
            </p>
            <p className="text-[11px] text-slate-400 max-w-xs">
              {t(
                'Spoiler Guard is hiding this Short to protect your viewing experience.',
                'Spoiler Guard menyembunyikan Short ini untuk melindungi pengalaman menonton Anda.'
              )}
            </p>
            <button
              type="button"
              data-sfx="confirm"
              data-testid={`short_reveal_spoiler_btn_${short.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setRevealedSpoiler(true);
              }}
              className="kuro-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#050811] text-xs font-black cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t('Show Short', 'Tampilkan Short')}</span>
            </button>
          </div>
        )}

        {/* Clean Screen restore pill (Frosted Glassmorphism) */}
        {cleanScreen && isActive && (
          <button
            type="button"
            data-sfx="toggleOff"
            onClick={(e) => {
              e.stopPropagation();
              onExitCleanScreen();
            }}
            className={`kuro-press absolute bottom-4 right-3 z-30 px-3.5 py-1.5 rounded-full text-[11px] font-bold cursor-pointer ${GLASS_PILL_INACTIVE}`}
          >
            {t('Show UI', 'Tampilkan UI')}
          </button>
        )}

        {/* Independent Bottom Metadata Overlay (permanently visible regardless of buffering/network) */}
        {!cleanScreen && (
          <ShortBottomInfoBar
            channelName={short.channelName}
            handleText={handleText}
            avatarUrl={avatarUrl}
            isVerified={short.isVerified}
            isFollowed={isFollowed}
            title={short.title}
            tags={short.tags}
            duetSource={short.duetSource}
            onOpenChannel={handleOpenChannel}
            onFollowToggle={handleFollowToggle}
            onOpenDescription={onOpenDescription}
            onSelectTagFilter={onSelectTagFilter}
          />
        )}

        {/* Right Side Vertical Action Rail with True Frosted Glassmorphism */}
        {!cleanScreen && (
          <ShortRightActionRail
            liked={liked}
            likesCountText={likesCountText}
            commentsCountText={commentsCountText}
            savedLater={savedLater}
            canDuet={canDuetVideo(short)}
            onLike={handleLike}
            onOpenComments={handleOpenComments}
            onSaveWatchLater={handleSaveWatchLater}
            onShare={handleShare}
            onRemix={handleRemixClick}
            onDuet={(e) => {
              e.stopPropagation();
              onDuet(short);
            }}
          />
        )}

        {/* Comments Bottom Drawer Inside Short */}
        <AnimatePresence>
          {commentsOpen && (
            <AnimatedBottomSheet
              ariaLabel={tf("comments", "Komentar ({commentsCount})", { commentsCount: comments.length })}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 h-[64%] bg-[#0e121a] border-t border-[#242e44] rounded-t-3xl p-4 flex flex-col z-40"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#242e44]">
                <h3 className="text-xs font-extrabold text-white">
                  {tf("comments", "Komentar ({commentsCount})", { commentsCount: comments.length })}
                </h3>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setCommentsOpen(false)}
                  aria-label={t('Close comments', 'Tutup komentar')}
                  className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${GLASS_CIRCLE_BTN}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar py-2 space-y-2.5">
                {comments.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6">
                    {t('Be the first to comment!', 'Jadilah yang pertama berkomentar!')}
                  </p>
                ) : (
                  comments.map((c) => (
                    <div key={c.id} className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44]">
                      <div className="text-[11px] font-bold text-[#38bdf8]">{c.authorName}</div>
                      <p className="text-xs text-slate-200 mt-0.5">{c.text}</p>
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handlePostComment} className="flex items-center gap-2 pt-2 border-t border-[#242e44]">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={t('Write a comment...', 'Tulis komentar...')}
                  className="flex-1 rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
                />
                <button
                  type="submit"
                  data-sfx="none"
                  className={`kuro-press p-2 rounded-xl cursor-pointer ${GLASS_PILL_OCEAN_ACTIVE}`}
                  aria-label={t('Send comment', 'Kirim komentar')}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </AnimatedBottomSheet>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const ShortsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const startId = searchParams.get('start');
  const { language, t, tf } = useT();
  const { settings: userSettings } = useSettingsState();
  const tmSettings = userSettings['time-management'];
  const [shortsLimitUnlocked, setShortsLimitUnlocked] = useState(false);
  const [shortsPinPromptOpen, setShortsPinPromptOpen] = useState(false);
  const [shortsPinInput, setShortsPinInput] = useState('');
  const [shortsPinError, setShortsPinError] = useState('');
  const [shortsUsedSec, setShortsUsedSec] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(`kurotube_shorts_usage_${getDateKey()}`);
      return Math.max(0, Number(raw || 0));
    } catch {
      return 0;
    }
  });
  const [allShorts, setAllShorts] = useState<VideoItem[]>([]);
  const [followedChannelIds, setFollowedChannelIds] = useState<Set<string>>(() => new Set());
  const [hiddenChannelIds, setHiddenChannelIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(HIDDEN_CHANNELS_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });
  const [activeFilter, setActiveFilter] = useState<ShortsFeedFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [netEnv, setNetEnv] = useState(() => getNetworkEnvironmentInfo());
  const effectiveQualityPolicy = useMemo(
    () => resolveEffectivePlaybackQuality(userSettings, netEnv),
    [userSettings, netEnv]
  );
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const net = getNetworkEnvironmentInfo();
    return Boolean(userSettings['data-saving'].mutedPlaybackIfFeedsOverWifiOnly && (net.isMeteredCellular || net.saveData));
  });
  const [cellularReminderDismissed, setCellularReminderDismissed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [displayRefreshHz, setDisplayRefreshHz] = useState(60);

  useEffect(() => {
    const refreshNet = () => setNetEnv(getNetworkEnvironmentInfo());
    window.addEventListener('online', refreshNet);
    window.addEventListener('offline', refreshNet);
    const navConn = (navigator as any)?.connection;
    navConn?.addEventListener?.('change', refreshNet);
    return () => {
      window.removeEventListener('online', refreshNet);
      window.removeEventListener('offline', refreshNet);
      navConn?.removeEventListener?.('change', refreshNet);
    };
  }, []);

  // S08-06: Mute feeds when playing on cellular while setting is active
  useEffect(() => {
    if (userSettings['data-saving'].mutedPlaybackIfFeedsOverWifiOnly && (netEnv.isMeteredCellular || netEnv.saveData)) {
      setIsMuted(true);
    }
  }, [userSettings['data-saving'].mutedPlaybackIfFeedsOverWifiOnly, netEnv.isMeteredCellular, netEnv.saveData]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const didApplyInitialScrollRef = useRef<string | null>(null);

  // Per-video real TrackDoc cache & source capabilities
  const [tracksByVideoId, setTracksByVideoId] = useState<Record<string, TrackDoc[]>>({});
  const [loadingTracksForId, setLoadingTracksForId] = useState<string | null>(null);
  const [capsByVideoId, setCapsByVideoId] = useState<Record<string, SourceCapabilities>>({});

  // Settings Menu & Real Feature States
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuSubView, setMenuSubView] = useState<MenuSubView>('root');
  const [descOpen, setDescOpen] = useState(false);
  const [cleanScreen, setCleanScreen] = useState(false);
  const [statsForNerds, setStatsForNerds] = useState(false);
  const [subtitleByVideoId, setSubtitleByVideoId] = useState<Record<string, string>>({});
  const [audioByVideoId, setAudioByVideoId] = useState<Record<string, string>>({});
  const [qualityByVideoId, setQualityByVideoId] = useState<Record<string, QualitySelection>>({});
  const [reportOpen, setReportOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackIssues, setFeedbackIssues] = useState<string[]>([]);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [duetTargetShort, setDuetTargetShort] = useState<VideoItem | null>(null);

  useEffect(() => {
    measureDisplayRefreshHz().then(setDisplayRefreshHz).catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    didApplyInitialScrollRef.current = null;
    Promise.all([
      ensureInitialDemoSeedReady()
        .catch(() => {})
        .then(() => getShortsFeed(language)),
      getAppConfig(),
      getFollowedChannels().catch(() => []),
    ])
      .then(([list, _cfg, followedChannels]) => {
        if (cancelled) return;
        setFollowedChannelIds(new Set(followedChannels.map((c) => c.id)));

        const isDeleted =
          typeof localStorage !== 'undefined' &&
          localStorage.getItem(DEMO_DELETED_STORAGE_KEY) === '1';

        let resolvedList = list.length > 0 ? [...list] : [];
        if (resolvedList.length === 0 && !isDeleted) {
          resolvedList = getCatalogShortsFallback(language).map((s) => ({ ...s, isDemo: true }));
        }

        if (startId && !resolvedList.some((s) => s.id === startId)) {
          const picked = getPlayableVideoById(startId, language);
          resolvedList.unshift({
            ...picked,
            isShort: true,
            isDemo: true,
            videoUrl: picked.isShort ? picked.videoUrl : './KuropeningV.mp4',
            previewVideoUrl: './KuropeningV.mp4',
          });
        }

        setAllShorts(resolvedList);
        setActiveIndex(0);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [startId, language]);

  const shorts = useMemo(() => {
    let list = allShorts.filter((s) => !s.channelId || !hiddenChannelIds.has(s.channelId));

    if (activeFilter === 'following') {
      list = list.filter((s) => s.channelId && followedChannelIds.has(s.channelId));
    } else if (activeFilter === 'live') {
      const liveItems = list.filter(
        (s) =>
          Boolean(s.isPremiere) ||
          s.visibility === 'scheduled' ||
          /live|streaming|premiere/i.test(`${s.title} ${(s.tags || []).join(' ')}`)
      );
      list = liveItems;
    } else if (activeFilter === 'trending') {
      list = [...list].sort((a, b) => {
        const scoreA = (a.views || 0) + (a.likesCount || 0) * 5 + (a.commentsCount || 0) * 8;
        const scoreB = (b.views || 0) + (b.likesCount || 0) * 5 + (b.commentsCount || 0) * 8;
        return scoreB - scoreA;
      });
    }

    if (tagFilter) {
      const lowerTag = tagFilter.toLowerCase();
      list = list.filter((s) => (s.tags || []).some((t) => t.toLowerCase() === lowerTag));
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.channelName.toLowerCase().includes(q) ||
          (s.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [allShorts, hiddenChannelIds, activeFilter, followedChannelIds, tagFilter, searchQuery]);

  const activeShort = shorts[activeIndex] || shorts[0] || null;

  // Fetch genuine TrackDocs (video/audio/subtitle) for active Short whenever activeShort changes
  useEffect(() => {
    if (!activeShort?.id) return;
    const vid = activeShort.id;
    let cancelled = false;
    setLoadingTracksForId(vid);
    getVideoDetails(vid)
      .then((details) => {
        if (cancelled) return;
        const tracks = details.tracks || [];
        setTracksByVideoId((prev) => ({ ...prev, [vid]: tracks }));

        const subs = tracks.filter((t) => t.type === 'subtitle');
        if (userSettings.advanced.subtitlesAutoEnable && subs.length > 0) {
          setSubtitleByVideoId((prev) => {
            if (prev[vid] !== undefined) return prev;
            const preferredSub =
              (userSettings.advanced.sdhCaptionsPreferred
                ? subs.find((s) => /sdh|cc|closed/i.test(s.label))
                : undefined) ||
              subs.find((s) => s.isDefault) ||
              subs[0];
            return preferredSub ? { ...prev, [vid]: preferredSub.id } : prev;
          });
        }

        const auds = tracks.filter((t) => t.type === 'audio');
        if (userSettings.advanced.audioDescriptionPreferred && auds.length > 0) {
          setAudioByVideoId((prev) => {
            if (prev[vid] !== undefined) return prev;
            const adTrack = auds.find((a) => /description|deskripsi|\bad\b/i.test(a.label));
            return adTrack ? { ...prev, [vid]: `track:${adTrack.id}` } : prev;
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setLoadingTracksForId((cur) => (cur === vid ? null : cur));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [
    activeShort?.id,
    userSettings.advanced.subtitlesAutoEnable,
    userSettings.advanced.sdhCaptionsPreferred,
    userSettings.advanced.audioDescriptionPreferred,
  ]);

  useEffect(() => {
    if (activeIndex >= shorts.length && shorts.length > 0) {
      setActiveIndex(shorts.length - 1);
    }
  }, [activeIndex, shorts.length]);

  useEffect(() => {
    if (loading || shorts.length === 0) return;
    const key = startId || '__default__';
    if (didApplyInitialScrollRef.current === key) return;
    didApplyInitialScrollRef.current = key;

    const targetIdx = startId ? Math.max(0, shorts.findIndex((s) => s.id === startId)) : 0;
    setActiveIndex(targetIdx);
    window.requestAnimationFrame(() => {
      const c = containerRef.current;
      if (c && c.clientHeight > 0) {
        c.scrollTo({ top: targetIdx * c.clientHeight, behavior: 'auto' });
      }
    });
  }, [loading, shorts, startId]);

  const handleCapabilitiesMeasured = useCallback((videoId: string, caps: SourceCapabilities) => {
    setCapsByVideoId((prev) => {
      const existing = prev[videoId];
      if (
        existing &&
        existing.maxSourceTierHeight === caps.maxSourceTierHeight &&
        existing.sourceHeight === caps.sourceHeight &&
        existing.sourceWidth === caps.sourceWidth &&
        existing.measuredVideoFps === caps.measuredVideoFps &&
        existing.resolutions.length === caps.resolutions.length
      ) {
        return prev;
      }
      return { ...prev, [videoId]: caps };
    });
  }, []);

  const { prefetchAllowed, prefetchNextVideoHead, schedulePrefetch } = usePerformance();
  const swipeGestureRef = useRef<{ startY: number; startTime: number } | null>(null);

  useEffect(() => {
    if (!prefetchAllowed || shorts.length === 0) return;
    const nextShort = shorts[activeIndex + 1];
    if (!nextShort) return;
    prefetchNextVideoHead(nextShort.id, nextShort.videoUrl);
    if (nextShort.thumbnailUrl && /^https?:|^\/|^\.\//.test(nextShort.thumbnailUrl)) {
      schedulePrefetch({
        key: `short_thumb_${nextShort.id}`,
        kind: 'image',
        url: nextShort.thumbnailUrl,
        priority: 'high',
      });
    }
  }, [prefetchAllowed, shorts, activeIndex, prefetchNextVideoHead, schedulePrefetch]);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const container = containerRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(shorts.length - 1, idx));
      setActiveIndex(clamped);
      container.scrollTo({
        top: clamped * container.clientHeight,
        behavior: 'smooth',
      });
    },
    [shorts.length]
  );

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container || container.clientHeight <= 0) return;
    const nextIdx = Math.round(container.scrollTop / container.clientHeight);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < shorts.length) {
      setActiveIndex(nextIdx);
    }
  }, [activeIndex, shorts.length]);

  const handleContainerTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    swipeGestureRef.current = { startY: e.touches[0].clientY, startTime: performance.now() };
  }, []);

  const handleContainerTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const st = swipeGestureRef.current;
      swipeGestureRef.current = null;
      if (!st || e.changedTouches.length === 0) return;
      const dy = st.startY - e.changedTouches[0].clientY;
      const dtSec = Math.max(0.016, (performance.now() - st.startTime) / 1000);
      const velocityY = Math.abs(dy) / dtSec;
      if (
        Math.abs(dy) >= GESTURE_THRESHOLDS.shortsSwipeMinPx &&
        velocityY >= GESTURE_THRESHOLDS.shortsSwipeVelocityY
      ) {
        const nextIdx = dy > 0 ? activeIndex + 1 : activeIndex - 1;
        if (nextIdx >= 0 && nextIdx < shorts.length) {
          scrollToIndex(nextIdx);
        }
      }
    },
    [activeIndex, shorts.length, scrollToIndex]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      } else if (e.key === 'Escape') {
        if (menuOpen || descOpen || searchOpen || feedbackOpen) {
          soundManager.playCancel();
        }
        setMenuOpen(false);
        setDescOpen(false);
        setSearchOpen(false);
        setFeedbackOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, scrollToIndex, menuOpen, descOpen, searchOpen, feedbackOpen]);

  const handleHideCurrentShort = () => {
    if (!activeShort) return;
    markNotInterested(activeShort.id);
    setAllShorts((prev) => prev.filter((s) => s.id !== activeShort.id));
    setMenuOpen(false);
  };

  const handleBlockChannel = () => {
    if (!activeShort?.channelId) {
      setMenuOpen(false);
      return;
    }
    const chId = activeShort.channelId;
    setHiddenChannelIds((prev) => {
      const next = new Set(prev);
      next.add(chId);
      try {
        localStorage.setItem(HIDDEN_CHANNELS_KEY, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
    setMenuOpen(false);
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeShort || (feedbackIssues.length === 0 && !feedbackText.trim())) return;
    const entry = {
      id: `short_fb_${Date.now()}`,
      videoId: activeShort.id,
      issues: feedbackIssues,
      description: feedbackText.trim(),
      createdAt: new Date().toISOString(),
    };
    try {
      const raw = localStorage.getItem('kurotube_shorts_feedback');
      const prev = raw ? JSON.parse(raw) : [];
      localStorage.setItem(
        'kurotube_shorts_feedback',
        JSON.stringify([entry, ...(Array.isArray(prev) ? prev : [])].slice(0, 50))
      );
    } catch {}
    try {
      await submitReport('video', activeShort.id, `shorts_feedback:${feedbackIssues.join(',')}`, feedbackText.trim());
    } catch {}
    soundManager.playConfirm();
    setFeedbackSent(true);
    window.setTimeout(() => {
      setFeedbackSent(false);
      setFeedbackIssues([]);
      setFeedbackText('');
      setFeedbackOpen(false);
    }, 900);
  };

  const hasNativeAndroidInsets =
    typeof window !== 'undefined' && Boolean(window.AndroidSplash?.isAvailable?.());
  const shortsViewportHeight = hasNativeAndroidInsets
    ? 'calc(100dvh - 3.5rem)'
    : 'calc(100dvh - 3.5rem - env(safe-area-inset-bottom, 0px))';

  const shortsLimitSec = Math.max(5, Number(tmSettings.shortsFeedLimitMinutes) || 30) * 60;
  const isShortsLimitReached =
    Boolean(tmSettings.shortsFeedLimitEnabled) &&
    shortsUsedSec >= shortsLimitSec &&
    !shortsLimitUnlocked;

  useEffect(() => {
    if (loading || isShortsLimitReached) return;
    const interval = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setShortsUsedSec((prev) => {
        const next = prev + 5;
        try {
          localStorage.setItem(`kurotube_shorts_usage_${getDateKey()}`, String(next));
        } catch {}
        return next;
      });
    }, 5000);
    return () => window.clearInterval(interval);
  }, [loading, isShortsLimitReached]);

  const handleUnlockShortsWithPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setShortsPinError('');
    const valid = await verifyAppLockPin(shortsPinInput.trim());
    if (!valid) {
      setShortsPinError(tx(language, "Incorrect PIN.", "PIN tidak sesuai."));
      return;
    }
    setShortsLimitUnlocked(true);
    setShortsPinPromptOpen(false);
    setShortsPinInput('');
  };

  if (isShortsLimitReached) {
    const canUnlockWithPin = Boolean(userSettings.advanced.parentalPinEnabled);
    return (
      <div
        style={{ height: shortsViewportHeight }}
        data-testid="shorts_limit_reached_gate"
        className="w-full max-w-lg mx-auto bg-[#00040C] flex flex-col items-center justify-center p-6 text-center font-['KuroFont'] space-y-4"
      >
        <TakoMascot size={92} expression="sleeping" />
        <div className="space-y-1.5">
          <h1 className="text-lg font-black text-white">
            {tx(language, "Daily Shorts Limit Reached", "Batas Harian Shorts Tercapai")}
          </h1>
          <p className="text-xs text-slate-400 max-w-sm">
            {txf(language, "youVeWatchedMinutesOfShorts", "Anda telah menonton Shorts selama {value1} menit hari ini (batas: {tmSettings} menit).", { value1: Math.floor(shortsUsedSec / 60), tmSettings: tmSettings.shortsFeedLimitMinutes })}
          </p>
        </div>

        {shortsPinPromptOpen && (
          <form onSubmit={(e) => void handleUnlockShortsWithPin(e)} className="w-full max-w-xs space-y-2">
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={shortsPinInput}
              onChange={(e) => setShortsPinInput(e.target.value)}
              placeholder={tx(language, "Enter Parental / App Lock PIN", "Masukkan PIN Kontrol / Kunci")}
              aria-label={tx(language, "Enter Parental PIN", "Masukkan PIN")}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white text-center tracking-widest"
            />
            {shortsPinError && (
              <p role="alert" className="text-xs text-red-300">
                {shortsPinError}
              </p>
            )}
            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-extrabold cursor-pointer"
            >
              {tx(language, "Verify PIN & Extend", "Verifikasi PIN & Lanjutkan")}
            </button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {canUnlockWithPin && !shortsPinPromptOpen && (
            <button
              type="button"
              onClick={() => setShortsPinPromptOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-extrabold cursor-pointer"
            >
              {tx(language, "Unlock with PIN", "Buka dengan PIN")}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/settings/time-management')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-extrabold cursor-pointer"
          >
            {tx(language, "Manage Time Settings", "Atur Batas Waktu")}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#141824] border border-[#242e44] text-slate-200 text-xs font-bold cursor-pointer"
          >
            {tx(language, "Back to Home", "Kembali ke Beranda")}
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        style={{ height: shortsViewportHeight }}
        className="flex items-center justify-center text-xs text-slate-400 font-['KuroFont']"
      >
        {t('Loading KuroTube Shorts 9:16...', 'Memuat KuroTube Shorts 9:16...')}
      </div>
    );
  }

  // Derive active track & quality lists strictly for the activeShort
  const activeTracks = activeShort ? tracksByVideoId[activeShort.id] || [] : [];
  const activeVideoTracks = activeTracks.filter((trk) => trk.type === 'video');
  const activeAudioTracks = activeTracks.filter((trk) => trk.type === 'audio');
  const activeSubtitleTracks = activeTracks.filter((trk) => trk.type === 'subtitle');

  const activeSubSelection = activeShort ? subtitleByVideoId[activeShort.id] || 'off' : 'off';
  const activeSubTrack =
    activeSubSelection !== 'off'
      ? activeSubtitleTracks.find((trk) => trk.id === activeSubSelection) || null
      : null;
  const activeSubRowText =
    activeSubtitleTracks.length === 0
      ? t('Unavailable', 'Tidak tersedia')
      : activeSubTrack
        ? formatSubtitleDisplayName(activeSubTrack)
        : t('Off', 'Nonaktif');

  const activeAudioSelection = activeShort ? audioByVideoId[activeShort.id] || 'original' : 'original';
  const activeAudioTrackObj = activeAudioSelection.startsWith('track:')
    ? activeAudioTracks.find((trk) => trk.id === activeAudioSelection.slice('track:'.length))
    : undefined;
  const activeAiDubObj = activeAudioSelection.startsWith('ai:')
    ? AI_DUB_LANGUAGES.find((a) => a.code === activeAudioSelection.slice('ai:'.length))
    : undefined;
  const activeAudioRowText = activeAudioTrackObj
    ? activeAudioTrackObj.label
    : activeAiDubObj
      ? activeAiDubObj.label
      : t('Original Audio', 'Audio Asli (Original)');

  const activeQualitySelection: QualitySelection = activeShort
    ? qualityByVideoId[activeShort.id] || 'auto'
    : 'auto';
  const activeCaps: SourceCapabilities | null = activeShort
    ? capsByVideoId[activeShort.id] ||
      evaluateSourceCapabilities({
        videoEl: null,
        video: activeShort,
        videoTracks: activeVideoTracks,
        detectedVideoFps: activeShort.fps || 30,
        displayRefreshHz,
      })
    : null;
  const supportedResolutions = activeCaps
    ? [...activeCaps.resolutions.filter((r) => r.supported)].reverse()
    : [];
  const effectiveCapPx = Math.min(
    activeCaps?.maxSourceTierHeight || 720,
    effectiveQualityPolicy.maxResolutionPx
  );
  const activeQualityRowText =
    activeQualitySelection === 'auto'
      ? `${t('Auto', 'Otomatis')} (${effectiveCapPx}p)`
      : activeQualitySelection;

  return (
    <div
      style={{ height: shortsViewportHeight }}
      className="relative w-full min-w-0 md:max-w-[460px] mx-auto bg-[#00040C] font-['KuroFont'] overflow-hidden"
    >
      {/* Top Immersive Overlay with Official KuroTube Logo, Glass Controls, and Ordered Filter Pills */}
      {!cleanScreen && (
        <div className="absolute top-0 left-0 right-0 z-30 pointer-events-none px-3 pt-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2 pointer-events-auto">
            {/* Top-Left: Official KuroTube Mascot + Wordmark */}
            <button
              type="button"
              data-sfx="regular"
              onClick={() => {
                setActiveFilter('all');
                setTagFilter(null);
                setSearchQuery('');
              }}
              aria-label="KuroTube Shorts"
              data-testid="shorts_brand_logo_button"
              className="inline-flex items-center cursor-pointer text-left drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
            >
              <KuroLogo mascotSize={30} expression="winking" />
            </button>

            {/* Top-Right: Sound | Search | Three Dots Menu (True Frosted Glassmorphism) */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-sfx={isMuted ? 'toggleOn' : 'toggleOff'}
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? t('Unmute', 'Nyalakan suara') : t('Mute', 'Bisukan')}
                data-testid="shorts_volume_button"
                className={SHORTS_TOP_GLASS_BTN_CLASS}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-rose-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
                ) : (
                  <Volume2 className="w-4 h-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
                )}
              </button>
              <button
                type="button"
                data-sfx={searchOpen ? 'cancel' : 'regular'}
                onClick={() => setSearchOpen((o) => !o)}
                aria-label={t('Search Shorts', 'Cari Shorts')}
                data-testid="shorts_search_button"
                className={`kuro-press w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                  searchOpen || searchQuery ? GLASS_PILL_OCEAN_ACTIVE : GLASS_CIRCLE_BTN
                }`}
              >
                <Search className="w-4 h-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
              </button>
              <button
                type="button"
                data-sfx={menuOpen ? 'cancel' : 'regular'}
                onClick={() => {
                  setMenuSubView('root');
                  setMenuOpen((o) => !o);
                }}
                aria-label={t('Shorts options', 'Opsi Shorts')}
                data-testid="shorts_more_menu_button"
                className={`kuro-press w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                  menuOpen ? GLASS_PILL_OCEAN_ACTIVE : GLASS_CIRCLE_BTN
                }`}
              >
                <MoreVertical className="w-4 h-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" />
              </button>
            </div>
          </div>

          {/* Expandable Inline Search Bar */}
          {searchOpen && (
            <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-slate-900/55 border border-white/35 backdrop-blur-xl backdrop-saturate-150 px-3 py-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_24px_rgba(0,0,0,0.35)]">
              <Search className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search title, creator, or #tag...', 'Cari judul, kreator, atau #tagar...')}
                className="flex-1 bg-transparent text-xs text-white placeholder-slate-300 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('Clear search', 'Hapus pencarian')}
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setSearchOpen(false)}
                className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-bold text-[#7dd3fc] cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
          )}

          {/* Filter Pills Row in Exact Order: Mengikuti -> Tren -> Live */}
          <div className="pointer-events-auto flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setActiveFilter((f) => (f === 'following' ? 'all' : 'following'))}
              data-testid="shorts_filter_following"
              className={`kuro-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeFilter === 'following' ? GLASS_PILL_LIGHT_ACTIVE : GLASS_PILL_INACTIVE
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{t('Following', 'Mengikuti')}</span>
            </button>

            <button
              type="button"
              data-sfx="regular"
              onClick={() => setActiveFilter((f) => (f === 'trending' ? 'all' : 'trending'))}
              data-testid="shorts_filter_trending"
              className={`kuro-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeFilter === 'trending' ? GLASS_PILL_LIGHT_ACTIVE : GLASS_PILL_INACTIVE
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{t('Trending', 'Tren')}</span>
            </button>

            <button
              type="button"
              data-sfx="regular"
              onClick={() => setActiveFilter((f) => (f === 'live' ? 'all' : 'live'))}
              data-testid="shorts_filter_live"
              className={`kuro-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeFilter === 'live' ? GLASS_PILL_LIGHT_ACTIVE : GLASS_PILL_INACTIVE
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Live</span>
            </button>

            {tagFilter && (
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setTagFilter(null)}
                className={`kuro-press shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${GLASS_PILL_OCEAN_ACTIVE}`}
              >
                <span>#{tagFilter}</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {userSettings['data-saving'].mobileDataUsageReminder &&
            netEnv.isMeteredCellular &&
            !cellularReminderDismissed && (
              <div
                data-testid="shorts_cellular_reminder"
                role="status"
                className="pointer-events-auto flex items-center justify-between gap-2 rounded-xl border border-amber-400/50 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 text-[11px] text-amber-200"
              >
                <span>
                  {txf(language, "mobileDataActiveCappedAtP", "Kuota seluler aktif · Kualitas dibatasi {maxResolutionPx}p", { maxResolutionPx: effectiveQualityPolicy.maxResolutionPx })}
                </span>
                <button
                  type="button"
                  onClick={() => setCellularReminderDismissed(true)}
                  aria-label={t('Dismiss reminder', 'Tutup pengingat')}
                  className="text-amber-300 hover:text-white font-bold px-1.5 cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}
        </div>
      )}

      {/* Main Snap Feed or Filtered Empty State */}
      {shorts.length === 0 ? (
        <div className="h-full w-full flex flex-col items-center justify-center px-6 text-center space-y-3">
          <TakoMascot expression="thinking" size={96} interactive />
          <h2 className="text-base font-extrabold text-white">
            {activeFilter === 'following'
              ? t('No Shorts from Followed Channels Yet', 'Belum Ada Shorts dari Kanal yang Diikuti')
              : activeFilter === 'live'
              ? t('No Live Shorts Right Now', 'Tidak Ada Shorts Live Saat Ini')
              : searchQuery || tagFilter
              ? t('Short Not Found', 'Short Tidak Ditemukan')
              : t('No Shorts Videos (9:16) Yet', 'Belum Ada Video Shorts (9:16)')}
          </h2>
          <p className="text-xs text-slate-400 max-w-xs">
            {activeFilter === 'following'
              ? t(
                  'Follow your favorite creators so their short videos appear in this tab.',
                  'Ikuti beberapa kreator favorit Anda agar video pendek mereka muncul di tab ini.'
                )
              : t(
                  'Reset filters to get back to enjoying all KuroTube Shorts.',
                  'Reset filter untuk kembali menikmati semua video KuroTube Shorts.'
                )}
          </p>
          <div className="flex items-center gap-2">
            {(activeFilter !== 'all' || searchQuery || tagFilter) && (
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                  setTagFilter(null);
                }}
                className={`kuro-press px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${GLASS_PILL_OCEAN_ACTIVE}`}
              >
                {t('Show All Shorts', 'Tampilkan Semua Shorts')}
              </button>
            )}
            {allShorts.length === 0 && (
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => navigate('/studio?mode=shorts')}
                className={`kuro-press px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${GLASS_PILL_LIGHT_ACTIVE}`}
              >
                {t('Create Short Now', 'Buat Short Sekarang')}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          ref={containerRef}
          onScroll={handleScroll}
          onTouchStart={handleContainerTouchStart}
          onTouchEnd={handleContainerTouchEnd}
          className="h-full w-full overflow-y-auto snap-y snap-mandatory no-scrollbar"
        >
          {shorts.map((short, idx) => (
            <ShortSlide
              key={short.id}
              short={short}
              tracks={tracksByVideoId[short.id] || []}
              isActive={idx === activeIndex}
              shouldPreload={idx === activeIndex + 1}
              isMuted={isMuted}
              isFollowed={Boolean(short.channelId && followedChannelIds.has(short.channelId))}
              cleanScreen={cleanScreen}
              statsForNerds={statsForNerds}
              displayRefreshHz={displayRefreshHz}
              subtitleSelection={subtitleByVideoId[short.id] || 'off'}
              audioSelection={audioByVideoId[short.id] || 'original'}
              qualitySelection={qualityByVideoId[short.id] || 'auto'}
              effectiveQualityMaxPx={effectiveQualityPolicy.maxResolutionPx}
              subtitleFontScalePercent={userSettings.advanced.subtitleFontSizePercent}
              accessibilityPlayer={userSettings.accessibility.accessibilityPlayer}
              onToggleSubtitleQuick={(videoId) => {
                const subList = (tracksByVideoId[videoId] || []).filter((t) => t.type === 'subtitle');
                if (subList.length === 0) return;
                setSubtitleByVideoId((prev) => ({
                  ...prev,
                  [videoId]: prev[videoId] && prev[videoId] !== 'off' ? 'off' : subList[0].id,
                }));
              }}
              onCapabilitiesMeasured={handleCapabilitiesMeasured}
              onExitCleanScreen={() => setCleanScreen(false)}
              onFollowChange={(chId, followed) => {
                setFollowedChannelIds((prev) => {
                  const next = new Set(prev);
                  if (followed) next.add(chId);
                  else next.delete(chId);
                  return next;
                });
              }}
              onSelectTagFilter={(tag) => setTagFilter((prev) => (prev === tag ? null : tag))}
              onOpenDescription={() => setDescOpen(true)}
              onRemix={(item) => navigate(`/studio?mode=shorts&remix=${encodeURIComponent(item.id)}`)}
              onDuet={(item) => setDuetTargetShort(item)}
            />
          ))}
        </div>
      )}

      {/* KuroTube-Styled Shorts Settings Sheet */}
      <AnimatePresence>
        {menuOpen && activeShort && (
          <>
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 z-40 bg-black/75"
              onClick={() => setMenuOpen(false)}
            />
            <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pointer-events-none">
              <AnimatedBottomSheet
                ariaLabel={t('Shorts Video Options', 'Opsi Video Shorts')}
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto w-full max-w-lg rounded-t-3xl bg-[#0b1324] border-t border-[#1e2d48] text-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[82dvh]"
              >
                {/* Minimal Drag Handle & Close Bar in Root View; Back + Title on Sub-Views */}
                {menuSubView === 'root' ? (
                  <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0">
                    <span className="w-8" aria-hidden="true" />
                    <div className="w-10 h-1 rounded-full bg-white/25" />
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setMenuOpen(false)}
                      aria-label={t('Close menu', 'Tutup menu')}
                      className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${GLASS_CIRCLE_BTN}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="px-4 py-3 border-b border-[#172238] flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setMenuSubView('root')}
                        aria-label={t('Back to menu', 'Kembali ke menu')}
                        className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${GLASS_CIRCLE_BTN}`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-black text-white truncate">
                        {menuSubView === 'subtitles' && t('Subtitles', 'Subtitle')}
                        {menuSubView === 'audio' && t('Audio Dubbing Track', 'Track Audio Dubbing')}
                        {menuSubView === 'quality' && t('Video quality', 'Kualitas video')}
                      </h3>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setMenuOpen(false)}
                      aria-label={t('Close menu', 'Tutup menu')}
                      className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${GLASS_CIRCLE_BTN}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Sheet Body */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-3 pb-6">
                  {menuSubView === 'root' && (
                    <>
                      {/* Playback & Display Grouped Card */}
                      <div className="rounded-2xl bg-[#101a2e] border border-[#1c2b47] divide-y divide-[#182540]">
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            setMenuOpen(false);
                            setDescOpen(true);
                          }}
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <AlignLeft className="w-4 h-4 text-[#38bdf8]" />
                            <span>{t('Description', 'Deskripsi')}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </button>

                        <div className="px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-200">
                          <span className="flex items-center gap-2.5">
                            <Maximize2 className="w-4 h-4 text-[#38bdf8]" />
                            <span>
                              {cleanScreen ? t('Show Screen UI', 'Tampilkan UI Layar') : t('Clear Screen', 'Hapus Layar')}
                            </span>
                          </span>
                          <ShortsToggleSwitch
                            checked={cleanScreen}
                            onChange={() => {
                              setCleanScreen((v) => !v);
                              setMenuOpen(false);
                            }}
                            ariaLabel={t('Clear Screen', 'Hapus Layar')}
                          />
                        </div>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setMenuSubView('subtitles')}
                          data-testid="shorts_menu_subtitle_row"
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Captions className="w-4 h-4 text-[#38bdf8]" />
                            <span>{t('Subtitles', 'Subtitle')}</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#38bdf8]">
                            <span
                              className={`truncate max-w-[140px] text-[11px] ${
                                activeSubtitleTracks.length === 0 && activeSubSelection === 'off'
                                  ? 'text-slate-400 font-semibold'
                                  : ''
                              }`}
                            >
                              {activeSubRowText}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </span>
                        </button>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setMenuSubView('audio')}
                          data-testid="shorts_menu_audio_row"
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <AudioLines className="w-4 h-4 text-[#38bdf8]" />
                            <span>{t('Audio Dubbing Track', 'Track Audio Dubbing')}</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#38bdf8]">
                            <span className="truncate max-w-[140px] text-[11px]">{activeAudioRowText}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </span>
                        </button>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setMenuSubView('quality')}
                          data-testid="shorts_menu_quality_row"
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Settings className="w-4 h-4 text-[#38bdf8]" />
                            <span>{t('Video quality', 'Kualitas video')}</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#38bdf8]">
                            <span className="truncate max-w-[140px] text-[11px]">{activeQualityRowText}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </span>
                        </button>

                        <div className="px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-200">
                          <span className="flex items-center gap-2.5">
                            <BarChart3 className="w-4 h-4 text-[#38bdf8]" />
                            <span>Stats for nerds</span>
                          </span>
                          <ShortsToggleSwitch
                            checked={statsForNerds}
                            onChange={() => setStatsForNerds((s) => !s)}
                            ariaLabel="Stats for nerds"
                          />
                        </div>
                      </div>

                      {/* Feed Preferences, Feedback & Report Grouped Card */}
                      <div className="rounded-2xl bg-[#101a2e] border border-[#1c2b47] divide-y divide-[#182540]">
                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={handleHideCurrentShort}
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Ban className="w-4 h-4 text-slate-300" />
                            <span>{t('Not interested', 'Tidak tertarik')}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-500" />
                        </button>

                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={handleBlockChannel}
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <MinusCircle className="w-4 h-4 text-slate-300" />
                            <span>{t("Don't recommend this channel", 'Jangan rekomendasikan channel ini')}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-500" />
                        </button>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            setMenuOpen(false);
                            setFeedbackOpen(true);
                          }}
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <MessageSquareWarning className="w-4 h-4 text-[#38bdf8]" />
                            <span>{t('Send feedback', 'Kirim masukan')}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </button>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            setMenuOpen(false);
                            setReportOpen(true);
                          }}
                          className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-rose-300 hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Flag className="w-4 h-4 text-rose-400" />
                            <span>{t('Report', 'Laporkan')}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-500" />
                        </button>
                      </div>
                    </>
                  )}

                  {menuSubView === 'subtitles' && (
                    <div className="space-y-2">
                      {loadingTracksForId === activeShort.id && (
                        <div className="flex items-center gap-2 px-3 py-2 text-xs text-slate-400">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#38bdf8]" />
                          <span>{t('Loading subtitle languages...', 'Memuat daftar bahasa subtitle...')}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        data-sfx="toggleOff"
                        onClick={() => {
                          setSubtitleByVideoId((prev) => ({ ...prev, [activeShort.id]: 'off' }));
                          setMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                          activeSubSelection === 'off'
                            ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#151e33] border-[#212f4c] text-slate-200 hover:bg-[#1a2642]'
                        }`}
                      >
                        <span>{t('Off', 'Nonaktif')}</span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            activeSubSelection === 'off'
                              ? 'bg-[#2596be] text-white'
                              : 'border border-[#2b3f63] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </button>

                      {activeSubtitleTracks.length > 0 ? (
                        activeSubtitleTracks.map((trk) => {
                          const selected = activeSubSelection === trk.id;
                          return (
                            <button
                              key={trk.id}
                              type="button"
                              data-sfx="confirm"
                              onClick={() => {
                                setSubtitleByVideoId((prev) => ({ ...prev, [activeShort.id]: trk.id }));
                                setMenuOpen(false);
                              }}
                              className={`w-full px-3.5 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                                  : 'bg-[#151e33] border-[#212f4c] text-slate-200 hover:bg-[#1a2642]'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="truncate">{formatSubtitleDisplayName(trk)}</span>
                                <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/35 text-[10px] font-black text-[#38bdf8] shrink-0 uppercase">
                                  {trk.language || 'SUB'}
                                </span>
                              </div>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                  selected
                                    ? 'bg-[#2596be] text-white'
                                    : 'border border-[#2b3f63] text-transparent'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            </button>
                          );
                        })
                      ) : loadingTracksForId !== activeShort.id ? (
                        <div className="p-3.5 rounded-xl bg-[#101a2e] border border-[#1c2b47] text-xs text-slate-400 leading-relaxed">
                          {t(
                            'This video does not have any subtitle language tracks yet.',
                            'Video ini belum menyediakan atau menambahkan daftar bahasa subtitle.'
                          )}
                        </div>
                      ) : null}
                    </div>
                  )}

                  {menuSubView === 'audio' && (
                    <div className="space-y-2">
                      {loadingTracksForId === activeShort.id && (
                        <div className="flex items-center gap-2 px-3 py-2 text-xs text-slate-400">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#38bdf8]" />
                          <span>{t('Checking audio dubbing tracks...', 'Memeriksa track audio dubbing...')}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        data-sfx="toggleOff"
                        onClick={() => {
                          setAudioByVideoId((prev) => ({ ...prev, [activeShort.id]: 'original' }));
                          setMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                          activeAudioSelection === 'original'
                            ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#151e33] border-[#212f4c] text-slate-200 hover:bg-[#1a2642]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="truncate">{t('Original Audio', 'Audio Asli (Original)')}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/35 text-[10px] font-black text-[#38bdf8] shrink-0">
                            {t('Original', 'Asli')}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            activeAudioSelection === 'original'
                              ? 'bg-[#2596be] text-white'
                              : 'border border-[#2b3f63] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </button>

                      {activeAudioTracks.map((trk) => {
                        const val = `track:${trk.id}`;
                        const selected = activeAudioSelection === val;
                        return (
                          <button
                            key={trk.id}
                            type="button"
                            data-sfx="confirm"
                            onClick={() => {
                              setAudioByVideoId((prev) => ({ ...prev, [activeShort.id]: val }));
                              setMenuOpen(false);
                            }}
                            className={`w-full px-3.5 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                                : 'bg-[#151e33] border-[#212f4c] text-slate-200 hover:bg-[#1a2642]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate">{trk.label}</span>
                              <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/35 text-[10px] font-black text-[#38bdf8] shrink-0 uppercase">
                                {trk.language || 'DUB'}
                              </span>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                selected
                                  ? 'bg-[#2596be] text-white'
                                  : 'border border-[#2b3f63] text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}

                      {activeSubtitleTracks.length > 0 &&
                        AI_DUB_LANGUAGES.map((aiOpt) => {
                          const val = `ai:${aiOpt.code}`;
                          const selected = activeAudioSelection === val;
                          return (
                            <button
                              key={aiOpt.code}
                              type="button"
                              data-sfx="confirm"
                              onClick={() => {
                                setAudioByVideoId((prev) => ({ ...prev, [activeShort.id]: val }));
                                setMenuOpen(false);
                              }}
                              className={`w-full px-3.5 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                                  : 'bg-[#151e33] border-[#212f4c] text-slate-200 hover:bg-[#1a2642]'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="truncate">{aiOpt.label}</span>
                                <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/35 text-[10px] font-black text-[#38bdf8] shrink-0">
                                  {aiOpt.badge}
                                </span>
                              </div>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                  selected
                                    ? 'bg-[#2596be] text-white'
                                    : 'border border-[#2b3f63] text-transparent'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            </button>
                          );
                        })}

                      {activeAudioTracks.length === 0 &&
                        activeSubtitleTracks.length === 0 &&
                        loadingTracksForId !== activeShort.id && (
                          <div className="p-3.5 rounded-xl bg-[#101a2e] border border-[#1c2b47] text-xs text-slate-400 leading-relaxed">
                            {t(
                              'This video only provides original audio with no extra dubbing audio tracks.',
                              'Video ini hanya menyediakan audio asli tanpa track audio dubbing tambahan.'
                            )}
                          </div>
                        )}
                    </div>
                  )}

                  {menuSubView === 'quality' && (
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => {
                          setQualityByVideoId((prev) => ({ ...prev, [activeShort.id]: 'auto' }));
                          setMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                          activeQualitySelection === 'auto'
                            ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                        }`}
                      >
                        <div className="text-left min-w-0">
                          <div className="text-xs font-extrabold">
                            {t('Auto', 'Otomatis')} ({activeCaps?.maxSourceTierHeight || 720}p)
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {t(
                              'Adapts to video source resolution & screen',
                              'Menyesuaikan resolusi sumber video & layar'
                            )}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            activeQualitySelection === 'auto'
                              ? 'bg-[#2596be] text-white'
                              : 'border border-[#2b3f63] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </button>

                      {supportedResolutions.map((res) => {
                        const selected = activeQualitySelection === res.tier;
                        const hasDedicatedStream = Boolean(res.trackId);
                        const detailText = hasDedicatedStream
                          ? t('Original video resolution stream', 'Stream resolusi video asli')
                          : res.heightPx === activeCaps?.maxSourceTierHeight
                            ? tf("maximumSourceResolution", "Resolusi maksimum sumber ({sourceWidth}×{sourceHeight})", { sourceWidth: activeCaps.sourceWidth, sourceHeight: activeCaps.sourceHeight })
                            : t(
                                `Active resolution scale (${activeCaps?.maxSourceTierHeight}p → ${res.tier})`,
                                `Skala resolusi aktif (${activeCaps?.maxSourceTierHeight}p → ${res.tier})`
                              );

                        return (
                          <button
                            key={res.tier}
                            type="button"
                            data-sfx="confirm"
                            onClick={() => {
                              setQualityByVideoId((prev) => ({ ...prev, [activeShort.id]: res.tier }));
                              setMenuOpen(false);
                            }}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                                : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                            }`}
                          >
                            <div className="text-left min-w-0">
                              <div className="text-xs font-extrabold">{res.label}</div>
                              <div className="text-[10px] text-slate-400">{detailText}</div>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                selected
                                  ? 'bg-[#2596be] text-white'
                                  : 'border border-[#2b3f63] text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </AnimatedBottomSheet>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Expandable Description Dropdown Sheet */}
      <AnimatePresence>
        {descOpen && activeShort && (
          <>
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 z-40 bg-black/65"
              onClick={() => setDescOpen(false)}
            />
            <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pointer-events-none">
              <AnimatedBottomSheet
                ariaLabel={t('Short Description', 'Deskripsi Short')}
                className="pointer-events-auto w-full max-w-lg rounded-t-3xl bg-[#101726] border-t border-[#263450] p-4 pb-8 space-y-3.5 max-h-[70vh] overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#1d2840] pb-2.5">
                  <h3 className="text-sm font-extrabold text-white">{t('Description', 'Deskripsi')}</h3>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setDescOpen(false)}
                    aria-label={t('Close description', 'Tutup deskripsi')}
                    className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${GLASS_CIRCLE_BTN}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h4 className="text-sm font-bold text-white leading-snug">{activeShort.title}</h4>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#090f1c] border border-[#1d2840] text-center">
                    <div className="text-xs font-extrabold text-white flex items-center justify-center gap-1">
                      <ThumbsUp className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span>{formatCompactShortCount(activeShort.likesCount || 0, language)}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{t('Likes', 'Suka')}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#090f1c] border border-[#1d2840] text-center">
                    <div className="text-xs font-extrabold text-white flex items-center justify-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{formatCompactShortCount(activeShort.views || 0, language)}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{t('Views', 'Penayangan')}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#090f1c] border border-[#1d2840] text-center">
                    <div className="text-xs font-extrabold text-white flex items-center justify-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      <span>{activeShort.timestamp || t('New', 'Baru')}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{t('Uploaded', 'Diunggah')}</div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#090f1c] border border-[#1d2840] text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {activeShort.description ||
                    `${activeShort.title}\n\n${t('Creator', 'Kreator')}: ${activeShort.channelName} (${getShortHandle(activeShort)})`}
                </div>

                {activeShort.tags && activeShort.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {activeShort.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        data-sfx="regular"
                        onClick={() => {
                          setTagFilter(tag);
                          setDescOpen(false);
                        }}
                        className="px-2.5 py-1 rounded-full bg-white/[0.14] border border-white/25 backdrop-blur-lg text-[#7dd3fc] text-[11px] font-bold cursor-pointer"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                )}
              </AnimatedBottomSheet>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Real Feedback Sheet ("Send feedback") */}
      <AnimatePresence>
        {feedbackOpen && activeShort && (
          <>
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 z-40 bg-black/70"
              onClick={() => setFeedbackOpen(false)}
            />
            <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pointer-events-none">
              <AnimatedBottomSheet
                ariaLabel={t('Send Shorts Feedback', 'Kirim Masukan Shorts')}
                className="pointer-events-auto w-full max-w-lg rounded-t-3xl bg-[#101726] border-t border-[#263450] p-4 pb-8 space-y-3 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-white">
                    {t('Send Shorts Feedback', 'Kirim Masukan Shorts')}
                  </h3>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setFeedbackOpen(false)}
                    aria-label={t('Close feedback', 'Tutup masukan')}
                    className={`kuro-press w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${GLASS_CIRCLE_BTN}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSubmitFeedback} className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {FEEDBACK_ISSUE_PRESETS.map((issue) => {
                      const active = feedbackIssues.includes(issue.value);
                      return (
                        <button
                          key={issue.value}
                          type="button"
                          data-sfx={active ? 'toggleOff' : 'toggleOn'}
                          onClick={() =>
                            setFeedbackIssues((prev) =>
                              prev.includes(issue.value) ? prev.filter((x) => x !== issue.value) : [...prev, issue.value]
                            )
                          }
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold border cursor-pointer ${
                            active
                              ? GLASS_PILL_OCEAN_ACTIVE
                              : 'bg-white/[0.1] hover:bg-white/[0.16] border-white/25 text-slate-200 backdrop-blur-md'
                          }`}
                        >
                          {language === 'en' ? issue.en : issue.id}
                        </button>
                      );
                    })}
                  </div>

                  <textarea
                    rows={3}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder={t('Describe your feedback or issue...', 'Jelaskan masukan atau kendala Anda...')}
                    className="w-full rounded-xl bg-[#090e1a] border border-[#242e44] p-3 text-xs text-white outline-none resize-none"
                  />

                  <button
                    type="submit"
                    data-sfx="none"
                    disabled={feedbackIssues.length === 0 && !feedbackText.trim()}
                    className={`kuro-press w-full min-h-[42px] rounded-full disabled:opacity-40 text-xs font-extrabold cursor-pointer ${GLASS_PILL_LIGHT_ACTIVE}`}
                  >
                    {feedbackSent ? t('Sent!', 'Terkirim!') : t('Send Feedback', 'Kirim Masukan')}
                  </button>
                </form>
              </AnimatedBottomSheet>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Report Modal */}
      {activeShort && (
        <ReportModal
          isOpen={reportOpen}
          onClose={() => setReportOpen(false)}
          targetType="video"
          targetId={activeShort.id}
          targetTitle={activeShort.title}
        />
      )}

      {/* Stage 14: Reaction Duet Recorder Modal for Shorts */}
      <AnimatePresence>
        {duetTargetShort && canDuetVideo(duetTargetShort) && (
          <ReactionDuetModal
            key={`shorts-duet-${duetTargetShort.id}`}
            video={duetTargetShort}
            language={language}
            onClose={() => setDuetTargetShort(null)}
            onPublished={(newId) => {
              setDuetTargetShort(null);
              navigate(`/watch/${newId}`);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const ShortsToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; ariaLabel: string }> = ({
  checked,
  onChange,
  ariaLabel,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    data-sfx={checked ? 'toggleOff' : 'toggleOn'}
    onClick={onChange}
    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 flex items-center border ${
      checked
        ? 'bg-[#2596be]/65 border-[#7dd3fc]/80 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]'
        : 'bg-white/[0.14] border-white/25 backdrop-blur-md'
    }`}
  >
    <span
      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);
