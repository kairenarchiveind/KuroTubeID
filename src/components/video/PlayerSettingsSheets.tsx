import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownUp,
  ArrowLeft,
  AudioLines,
  Bookmark,
  Captions,
  Cast,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  EyeOff,
  Flag,
  FlipHorizontal2,
  Gauge,
  Hand,
  Headphones,
  HelpCircle,
  Info,
  Languages,
  Layers,
  ListVideo,
  Lock,
  Maximize,
  MessageSquare,
  MessageSquarePlus,
  MoreVertical,
  NotebookPen,
  Palette,
  PictureInPicture2,
  Play,
  QrCode,
  Repeat,
  RotateCcw,
  Send,
  Share2,
  SkipForward,
  SlidersHorizontal,
  Star,
  ThumbsUp,
  Trash2,
  TriangleAlert,
  Tv,
  X,
  ZoomIn,
  Camera,
  Scissors,
  Columns2,
  ListOrdered,
  Save,
} from 'lucide-react';
import { soundManager } from '../../services/soundManager';
import { renderSafeMarkdownToHtml } from '../../utils/markdownAndTimestamps';
import {
  AspectRatioMode,
  AudioFxPreset,
  ColorFilterMode,
  DEFAULT_EDIT_PLAYER_CONFIG,
  DanmuConfig,
  DynamicRangeMode,
  EditPlayerConfig,
  FpsOption,
  LoopMode,
  QUICK_SPEED_PRESETS,
  ResolutionTier,
  SourceCapabilities,
  SPEED_PRESETS,
  VideoNote,
  clampPlaybackSpeed,
} from './playerCapabilities';
import { CountryFlagIcon, SUBTITLE_LANGUAGE_CATALOG } from './CountryFlagIcon';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { Language, TrackDoc, VideoItem } from '../../types';
import {
  DURATION_REDUCED,
  DURATION_SHEET,
  EASE_ENTER,
  EASE_EXIT,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getBackdropTransition,
  getBottomSheetTransition,
  getFullscreenOverlayTransition,
  useAppReducedMotion,
} from '../../config/transitions';
import { AnimatedExpandablePanel, AnimatedTabContent } from '../common/MotionPrimitives';
import { renderQrSvgString } from '../../utils/qrSvg';
import { buildCanonicalWatchUrl } from '../../services/embedShareService';
import { enSeed, tx, txf } from '../../i18n';

export type PlayerSheetId =
  | null
  | 'main'
  | 'speed'
  | 'quality'
  | 'subtitles'
  | 'episodes'
  | 'aspect'
  | 'colorFilter'
  | 'timer'
  | 'danmu'
  | 'notes'
  | 'editPlayer'
  | 'feedback'
  | 'series'
  | 'qr'
  | 'cast'
  | 'audioFx';

interface PlayerSettingsSheetsProps {
  activeSheet: PlayerSheetId;
  onClose: () => void;
  onOpenSheet: (sheet: PlayerSheetId) => void;
  isLandscapeMode: boolean;
  language: Language;

  // Player controls & state
  playbackRate: number;
  onChangePlaybackRate: (rate: number) => void;
  autoPlayNext: boolean;
  onToggleAutoPlayNext: () => void;
  loopMode: LoopMode;
  onChangeLoopMode: (mode: LoopMode) => void;
  timerRemainingSec: number | null;
  pauseAtEndOfEpisode?: boolean;
  onSetTimerMinutes: (minutes: number | null | 'end') => void;
  backgroundPlay: boolean;
  onToggleBackgroundPlay: () => void;
  audioMode: boolean;
  onToggleAudioMode: () => void;
  audioFxPreset: AudioFxPreset;
  onChangeAudioFxPreset: (preset: AudioFxPreset) => void;
  subtitlesEnabled: boolean;
  subtitleMode: 'off' | 'demo' | 'ai';
  selectedDemoSubtitleId: string;
  selectedAiSubtitleLangCode: string;
  subtitleDisplayLangCode: string;
  onSelectSubtitleOff: () => void;
  onSelectDemoSubtitle: (id: string) => void;
  onSelectAiSubtitle: (code: string) => void;
  bilingualSubtitles: boolean;
  onToggleBilingualSubtitles: () => void;
  largeSubtitles: boolean;
  onToggleLargeSubtitles: () => void;

  dubbingMode: 'off' | 'demo' | 'ai';
  selectedDemoAudioTrackId: string;
  selectedAiDubLangCode: string;
  onSelectDubbingOff: () => void;
  onSelectDemoAudio: (id: string) => void;
  onSelectAiDub: (code: string) => void;
  audioTracks: TrackDoc[];
  subtitleTracks: TrackDoc[];
  activeTimerPreset: 'off' | '15' | '30' | '60' | 'end' | 'custom';
  onHudInteract?: () => void;

  danmuConfig: DanmuConfig;
  onChangeDanmuConfig: (patch: Partial<DanmuConfig>) => void;
  mirrorFlip: boolean;
  onToggleMirrorFlip: () => void;
  aspectRatio: AspectRatioMode;
  onChangeAspectRatio: (mode: AspectRatioMode) => void;
  colorFilter: ColorFilterMode;
  onChangeColorFilter: (mode: ColorFilterMode) => void;

  // Resolution / HDR / FPS capability
  capabilities: SourceCapabilities;
  selectedResolution: 'auto' | ResolutionTier;
  onSelectResolution: (res: 'auto' | ResolutionTier, trackId?: string) => void;
  selectedDynamicRange: DynamicRangeMode;
  onSelectDynamicRange: (mode: DynamicRangeMode) => void;
  selectedFps: FpsOption;
  onSelectFps: (fps: FpsOption) => void;

  // Quick actions
  isSavedLater: boolean;
  isOfflineSaved: boolean;
  seeOriginalActive: boolean;
  onShareSystem: () => void;
  onCopyLink: () => void;
  onOpenShareEmbed?: () => void;
  onOpenPlaylistPicker: () => void;
  onSeeOriginal: () => void;
  onNotInterested: () => void;
  onToggleWatchLater: () => void;
  onDownloadOffline: () => void;
  onTriggerPiP: () => void;
  onTriggerCast: () => void;
  onAttemptRemoteCast: () => void;
  remoteCastStatus: string;
  onOpenReport: () => void;
  onReportTrack?: (track: TrackDoc) => void;
  watchedEpisodeIds?: Set<string>;

  // Episodes / Series
  seriesName: string;
  activeVideo: VideoItem;
  episodes: VideoItem[];
  onSelectEpisode: (videoId: string) => void;

  // Notes & Bookmarks
  currentTime: number;
  notes: VideoNote[];
  onAddNote: (
    text: string,
    opts?: { kind?: 'note' | 'bookmark'; title?: string; color?: string }
  ) => void;
  onDeleteNote: (noteId: string) => void;
  onSeekTo: (sec: number) => void;
  onOpenMyNotes?: () => void;

  // Stage 10 Power Tools triggers
  onOpenClipCreator?: () => void;
  onOpenCaptureModal?: () => void;
  onOpenCommunityMarkers?: () => void;
  onOpenSplitView?: () => void;
  onSaveChannelPref?: () => void;
  channelPrefSaved?: boolean;

  // Edit player
  editConfig: EditPlayerConfig;
  onChangeEditConfig: (config: EditPlayerConfig) => void;

  // Playback feedback
  onSubmitFeedback: (issues: string[], description: string) => Promise<void>;
}

function formatCompactCount(num: number): string {
  if (!Number.isFinite(num) || num <= 0) return '0';
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(num);
}

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; ariaLabel: string }> = ({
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
    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 flex items-center ${
      checked ? 'bg-[#2596be]' : 'bg-slate-700'
    }`}
  >
    <span
      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

const FEEDBACK_ISSUES = [
  { id: 'endless_buffering', labelEn: enSeed.ui.playerFeedbackIssues.endless_buffering, labelId: 'Buffering tanpa henti' },
  { id: 'playback_stuttering', labelEn: enSeed.ui.playerFeedbackIssues.playback_stuttering, labelId: 'Pemutaran patah-patah' },
  { id: 'page_hijacking', labelEn: enSeed.ui.playerFeedbackIssues.page_hijacking, labelId: 'Halaman teralihkan' },
  { id: 'progress_not_working', labelEn: enSeed.ui.playerFeedbackIssues.progress_not_working, labelId: 'Progress bar macet' },
  { id: 'black_screen', labelEn: enSeed.ui.playerFeedbackIssues.black_screen, labelId: 'Layar hitam' },
  { id: 'av_out_of_sync', labelEn: enSeed.ui.playerFeedbackIssues.av_out_of_sync, labelId: 'Audio/video tidak sinkron' },
  { id: 'danmu_not_displayed', labelEn: enSeed.ui.playerFeedbackIssues.danmu_not_displayed, labelId: 'Danmu tidak tampil' },
  { id: 'poor_quality', labelEn: enSeed.ui.playerFeedbackIssues.poor_quality, labelId: 'Kualitas video buram' },
];

const AI_DUB_LANGUAGES = [
  { code: 'id', countryCode: 'ID', label: 'Bahasa Indonesia' },
  { code: 'en', countryCode: 'US', label: 'English' },
  { code: 'ja', countryCode: 'JP', label: '日本語' },
  { code: 'ko', countryCode: 'KR', label: '한국어' },
  { code: 'zh', countryCode: 'CN', label: '简体中文' },
];

interface UnifiedMediaOption {
  key: string;
  variant: 'ai' | 'demo';
  langCode: string;
  flagCode: string;
  displayLabel: string;
  sortKey: string;
  trackId?: string;
}

function getCanonicalMediaLabel(langCode: string, fallbackLabel: string): string {
  const norm = langCode.toLowerCase().split('-')[0];
  if (norm === 'en') return 'English';
  const catalogMatch = SUBTITLE_LANGUAGE_CATALOG.find((c) => c.code === norm);
  if (catalogMatch) return catalogMatch.nativeLabel;
  const cleaned = fallbackLabel
    .replace(/^dubbing\s+/i, '')
    .replace(/\s*\((demo|ai)\)\s*/gi, '')
    .trim();
  return cleaned || fallbackLabel;
}

function sortUnifiedMediaOptions(items: UnifiedMediaOption[]): UnifiedMediaOption[] {
  return [...items].sort((a, b) => {
    const byName = a.sortKey.localeCompare(b.sortKey, 'en', { sensitivity: 'base' });
    if (byName !== 0) return byName;
    if (a.variant !== b.variant) return a.variant === 'ai' ? -1 : 1;
    return a.key.localeCompare(b.key);
  });
}

export const PlayerSettingsSheets: React.FC<PlayerSettingsSheetsProps> = (props) => {
  const { activeSheet, onClose, onOpenSheet, isLandscapeMode, language } = props;
  const [episodeSortAsc, setEpisodeSortAsc] = useState(true);
  const [noteInput, setNoteInput] = useState('');
  const [noteKind, setNoteKind] = useState<'note' | 'bookmark'>('note');
  const [bookmarkTitle, setBookmarkTitle] = useState('');
  const [bookmarkColor, setBookmarkColor] = useState('#38bdf8');
  const [customTimerMin, setCustomTimerMin] = useState('20');
  const [feedbackIssues, setFeedbackIssues] = useState<string[]>([]);
  const [feedbackOther, setFeedbackOther] = useState(false);
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [isSendingFeedback, setIsSendingFeedback] = useState(false);
  const [tempEditConfig, setTempEditConfig] = useState<EditPlayerConfig>(props.editConfig);
  const [showAdvancedQuality, setShowAdvancedQuality] = useState(false);
  const [showFineSpeed, setShowFineSpeed] = useState(false);
  const [showAiDubHelp, setShowAiDubHelp] = useState(false);
  const [sheetDirection, setSheetDirection] = useState<number>(1);
  const prevSheetRef = useRef<PlayerSheetId>(activeSheet);
  const reduced = useAppReducedMotion();
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prev = prevSheetRef.current;
    if (prev !== activeSheet) {
      if (activeSheet === 'main' && prev !== null) {
        setSheetDirection(-1);
      } else {
        setSheetDirection(1);
      }
      prevSheetRef.current = activeSheet;
    }
    if (activeSheet === 'editPlayer') {
      setTempEditConfig(props.editConfig);
    }
    if (activeSheet === 'quality') {
      setShowAdvancedQuality(false);
    }
    if (activeSheet === 'speed') {
      setShowFineSpeed(false);
    }
    if (activeSheet === 'subtitles') {
      setShowAiDubHelp(false);
    }
  }, [activeSheet, props.editConfig]);

  useEffect(() => {
    const bd = backdropRef.current;
    const sh = sheetRef.current;
    return () => {
      clearEphemeralCompositorHint(bd);
      clearEphemeralCompositorHint(sh);
    };
  }, []);

  const isOpen = Boolean(activeSheet);
  const isSideSheet = isLandscapeMode && activeSheet !== 'editPlayer';
  const backdropCfg = getBackdropTransition(reduced);
  const sheetMotionCfg =
    activeSheet === 'editPlayer'
      ? getFullscreenOverlayTransition(reduced)
      : isSideSheet
        ? {
            initial: reduced ? { opacity: 0 } : { opacity: 0, x: 32 },
            animate: {
              opacity: 1,
              x: 0,
              transition: {
                duration: reduced ? DURATION_REDUCED : DURATION_SHEET,
                ease: EASE_ENTER,
              },
            },
            exit: reduced
              ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
              : { opacity: 0, x: 28, transition: { duration: 0.18, ease: EASE_EXIT } },
          }
        : getBottomSheetTransition(reduced);

  const containerPositionClass =
    activeSheet === 'editPlayer'
      ? 'inset-0 flex flex-col justify-between bg-[#020713]/96'
      : isSideSheet
        ? activeSheet === 'subtitles'
          ? 'inset-y-0 right-0 w-[min(480px,90vw)] bg-[#091122] border-l border-[#1f2d49] flex flex-col'
          : activeSheet === 'feedback'
            ? 'inset-y-0 right-0 w-[min(390px,90vw)] bg-[#091122] border-l border-[#1f2d49] flex flex-col'
            : 'inset-y-0 right-0 w-[min(340px,86vw)] bg-[#091122] border-l border-[#1f2d49] flex flex-col'
        : 'inset-x-0 bottom-0 max-h-[85dvh] bg-[#0b1324] border-t border-[#1e2d48] rounded-t-3xl flex flex-col';

  const sortedEpisodes = [...props.episodes];
  if (!episodeSortAsc) sortedEpisodes.reverse();

  const canSubmitFeedback =
    feedbackIssues.length > 0 || (feedbackOther && feedbackDesc.trim().length > 0) || feedbackDesc.trim().length > 0;

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmitFeedback) return;
    setIsSendingFeedback(true);
    try {
      const submittedIssues = feedbackOther ? [...feedbackIssues, 'other'] : feedbackIssues;
      await props.onSubmitFeedback(submittedIssues, feedbackDesc);
      setFeedbackIssues([]);
      setFeedbackOther(false);
      setFeedbackDesc('');
      onClose();
    } finally {
      setIsSendingFeedback(false);
    }
  };

  const renderCheckBadge = (checked: boolean) => (
    <span
      className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
        checked ? 'bg-[#2596be] border-[#38bdf8] text-white' : 'bg-[#091122]/90 border-slate-500 text-transparent'
      }`}
    >
      <Check className="w-3 h-3 stroke-[3]" />
    </span>
  );

  // Dynamic resolution list built from the active video file's capabilities (4230p down to 144p)
  const tierSubtitleTag: Record<ResolutionTier, string> = {
    '4230p': '4230P (8K)',
    '2160p': '2160P (4K)',
    '1440p': '1440P QHD',
    '1080p': '1080P FHD',
    '768p': '768P HD+',
    '720p': '720P HD',
    '540p': '540P qHD',
    '480p': '480P SD',
    '360p': '360P Smooth',
    '240p': '240P Low',
    '144p': '144P Saver',
  };
  const supports1080p60 =
    Boolean(props.capabilities.resolutions.find((r) => r.tier === '1080p')?.supported) &&
    Boolean(props.capabilities.fpsOptions.find((f) => f.fps === 60)?.supported);

  type QuickResolutionItem = {
    id: 'auto' | ResolutionTier;
    label: string;
    badge?: string;
    preferFps?: FpsOption;
    supported: boolean;
    trackId?: string;
    reason?: string;
  };

  const quickResolutionItems: QuickResolutionItem[] = [
    {
      id: 'auto',
      label: `Auto (${props.capabilities.maxSourceTierHeight}P • ${props.capabilities.measuredVideoFps}fps)`,
      supported: true,
    },
    ...[...props.capabilities.resolutions].reverse().flatMap((resItem): QuickResolutionItem[] => {
      if (resItem.tier === '1080p' && supports1080p60) {
        return [
          {
            id: '1080p',
            label: '1080P 60fps',
            badge: '60FPS',
            preferFps: 60,
            supported: true,
            trackId: resItem.trackId,
          },
          {
            id: '1080p',
            label: tierSubtitleTag['1080p'],
            preferFps: 30,
            supported: resItem.supported,
            trackId: resItem.trackId,
            reason: resItem.reason,
          },
        ];
      }
      return [
        {
          id: resItem.tier,
          label: tierSubtitleTag[resItem.tier] || resItem.label,
          supported: resItem.supported,
          trackId: resItem.trackId,
          reason: resItem.reason,
        },
      ];
    }),
  ];

  const timerMinutesPreset: { key: 'off' | '15' | '30' | '60'; val: number | null; label: string }[] = [
    { key: 'off', val: null, label: tx(language, "Disabled", "Nonaktif") },
    { key: '15', val: 15, label: '15:00' },
    { key: '30', val: 30, label: '30:00' },
    { key: '60', val: 60, label: '60:00' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={backdropRef}
          key="player-settings-backdrop"
          data-sfx="none"
          initial={backdropCfg.initial}
          animate={backdropCfg.animate}
          exit={backdropCfg.exit}
          onAnimationStart={() => applyEphemeralCompositorHint(backdropRef.current)}
          onAnimationComplete={() => clearEphemeralCompositorHint(backdropRef.current)}
          className="fixed inset-0 z-[90] bg-black/75"
          onPointerDown={(e) => {
            e.stopPropagation();
            props.onHudInteract?.();
          }}
          onTouchStart={(e) => e.stopPropagation()}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              soundManager.playCancel();
              onClose();
            }
          }}
        >
          <motion.div
            ref={sheetRef}
            key={isSideSheet ? 'side-sheet' : activeSheet === 'editPlayer' ? 'edit-sheet' : 'bottom-sheet'}
            initial={sheetMotionCfg.initial}
            animate={sheetMotionCfg.animate}
            exit={sheetMotionCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(sheetRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(sheetRef.current)}
            onClick={() => props.onHudInteract?.()}
            className={`fixed ${containerPositionClass} text-slate-100 shadow-2xl overflow-hidden font-['KuroFont']`}
          >
        {/* SHEET HEADER */}
        {activeSheet !== 'editPlayer' && (
          <div className="px-4 py-3 border-b border-[#172238] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              {activeSheet === 'quality' && showAdvancedQuality ? (
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    setSheetDirection(-1);
                    setShowAdvancedQuality(false);
                  }}
                  aria-label={tx(language, "Back to resolution", "Kembali ke resolusi")}
                  className="kuro-press p-1.5 -ml-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                activeSheet !== 'main' &&
                activeSheet !== 'episodes' &&
                activeSheet !== 'series' && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => onOpenSheet('main')}
                    aria-label={tx(language, "Back to settings", "Kembali ke pengaturan")}
                    className="p-1.5 -ml-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )
              )}
              <div className="min-w-0">
                <h3 className="text-sm font-black text-white truncate">
                  {activeSheet === 'main' && (tx(language, "Playback Settings", "Pengaturan Pemutar"))}
                  {activeSheet === 'speed' && (tx(language, "Playback Speed", "Kecepatan Putar"))}
                  {activeSheet === 'quality' &&
                    (showAdvancedQuality
                      ? tx(language, "Advanced Settings (HDR & FPS)", "Pengaturan Lanjutan (HDR & FPS)")
                      : tx(language, "Resolution", "Resolusi"))}
                  {activeSheet === 'subtitles' &&
                    (tx(language, "Translation & Subtitles", "Terjemahan & Subtitle"))}
                  {activeSheet === 'episodes' && (
                    <span>
                      {tx(language, "Episodes", "Episode")}{' '}
                      <span className="text-[11px] font-semibold text-slate-400">
                        ({txf(language, "totalEpisodes", "Total {episodesCount} episode", { episodesCount: props.episodes.length })})
                      </span>
                    </span>
                  )}
                  {activeSheet === 'series' &&
                    `${tx(language, "Series", "Serial")} • ${props.seriesName}`}
                  {activeSheet === 'aspect' && (tx(language, "Aspect Ratio", "Rasio Aspek"))}
                  {activeSheet === 'colorFilter' && (
                    <span>
                      {tx(language, "Color Filters", "Filter Warna")}{' '}
                      <span className="text-[11px] font-medium text-slate-400">
                        {tx(language, "For color-blindness", "Untuk buta warna")}
                      </span>
                    </span>
                  )}
                  {activeSheet === 'timer' && (tx(language, "Sleep Timer", "Timer Tidur"))}
                  {activeSheet === 'danmu' && (tx(language, "Danmu Settings", "Pengaturan Danmu"))}
                  {activeSheet === 'notes' && (tx(language, "Video Notes", "Catatan Video"))}
                  {activeSheet === 'feedback' &&
                    (tx(language, "Playback Feedback", "Umpan Balik Pemutaran"))}
                  {activeSheet === 'qr' && (tx(language, "Video Share Code", "Kode Bagikan Video"))}
                  {activeSheet === 'cast' &&
                    (tx(language, "Cast & External Playback", "Cast & Layar Eksternal"))}
                  {activeSheet === 'audioFx' && 'Kuro Spatial Audio FX'}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {activeSheet === 'quality' && !showAdvancedQuality && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    setSheetDirection(1);
                    setShowAdvancedQuality(true);
                  }}
                  className="kuro-press inline-flex items-center gap-0.5 text-[11px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
                >
                  <span>{tx(language, "Advanced Settings", "Pengaturan Lanjutan")}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}

              {(activeSheet === 'episodes' || activeSheet === 'series') && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setEpisodeSortAsc((p) => !p)}
                  className="kuro-press inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#142038] text-[11px] font-bold text-[#38bdf8] cursor-pointer"
                >
                  <ArrowDownUp className="w-3.5 h-3.5" />
                  <span>
                    {episodeSortAsc
                      ? tx(language, "Asc", "Urut Naik")
                      : tx(language, "Desc", "Urut Turun")}
                  </span>
                </button>
              )}

              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                aria-label={tx(language, "Close", "Tutup")}
                className="kuro-press w-8 h-8 rounded-full hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* SHEET BODY */}
        {activeSheet !== 'editPlayer' ? (
          <div className="flex-1 overflow-y-auto no-scrollbar p-3.5">
            <AnimatedTabContent
              tabKey={`${activeSheet}_${showAdvancedQuality}`}
              direction={sheetDirection}
              className="space-y-3"
            >
            {/* 1. MAIN THREE-DOTS SETTING DRAWER (SettingUI1 + SettingUI2) */}
            {activeSheet === 'main' && (
              <>
                {/* Top Quick-Actions Grid/Row */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {[
                    {
                      id: 'orig',
                      label: tx(language, "See Original", "Lihat Asli"),
                      Icon: Languages,
                      active: props.seeOriginalActive,
                      sfx: 'confirm' as const,
                      onClick: props.onSeeOriginal,
                    },
                    {
                      id: 'audio',
                      label: tx(language, "Audio Mode", "Mode Audio"),
                      Icon: Headphones,
                      active: props.audioMode,
                      sfx: (props.audioMode ? 'toggleOff' : 'toggleOn') as 'toggleOn' | 'toggleOff',
                      onClick: props.onToggleAudioMode,
                    },
                    {
                      id: 'wl',
                      label: tx(language, "Watch Later", "Tonton Nanti"),
                      Icon: Bookmark,
                      active: props.isSavedLater,
                      sfx: 'none' as const,
                      onClick: props.onToggleWatchLater,
                    },
                    {
                      id: 'pip',
                      label: 'PiP',
                      Icon: PictureInPicture2,
                      active: false,
                      sfx: 'confirm' as const,
                      onClick: () => {
                        props.onTriggerPiP();
                        onClose();
                      },
                    },
                    {
                      id: 'cast',
                      label: 'Cast',
                      Icon: Cast,
                      active: false,
                      sfx: 'confirm' as const,
                      onClick: () => props.onTriggerCast(),
                    },
                    ...(props.editConfig.showDownload
                      ? [
                          {
                            id: 'download',
                            label: props.isOfflineSaved
                              ? tx(language, "Saved", "Tersimpan")
                              : tx(language, "Download", "Unduh"),
                            Icon: Download,
                            active: props.isOfflineSaved,
                            sfx: 'confirm' as const,
                            onClick: () => {
                              props.onDownloadOffline();
                              onClose();
                            },
                          },
                        ]
                      : []),
                    ...(props.editConfig.showShare
                      ? [
                          {
                            id: 'share',
                            label: tx(language, "Share", "Bagikan"),
                            Icon: Share2,
                            active: false,
                            sfx: 'confirm' as const,
                            onClick: () => {
                              props.onShareSystem();
                              onClose();
                            },
                          },
                        ]
                      : []),
                    {
                      id: 'copy',
                      label: tx(language, "Copy Link", "Salin Link"),
                      Icon: Copy,
                      active: false,
                      sfx: 'confirm' as const,
                      onClick: () => {
                        props.onCopyLink();
                        onClose();
                      },
                    },
                    {
                      id: 'playlist',
                      label: 'Playlist',
                      Icon: ListVideo,
                      active: false,
                      sfx: 'regular' as const,
                      onClick: () => {
                        onClose();
                        props.onOpenPlaylistPicker();
                      },
                    },
                    {
                      id: 'qr',
                      label: 'QR Code',
                      Icon: QrCode,
                      active: false,
                      sfx: 'regular' as const,
                      onClick: () => onOpenSheet('qr'),
                    },
                    {
                      id: 'notint',
                      label: tx(language, "Not Interested", "Tdk Tertarik"),
                      Icon: EyeOff,
                      active: false,
                      sfx: 'cancel' as const,
                      onClick: () => {
                        props.onNotInterested();
                        onClose();
                      },
                    },
                    ...(props.onOpenClipCreator && props.activeVideo.allowClipping !== false
                      ? [
                          {
                            id: 'clip',
                            label: tx(language, "Clip", "Klip"),
                            Icon: Scissors,
                            active: false,
                            sfx: 'regular' as const,
                            onClick: () => {
                              onClose();
                              props.onOpenClipCreator?.();
                            },
                          },
                        ]
                      : []),
                    ...(props.onOpenCaptureModal && props.activeVideo.allowCapture !== false
                      ? [
                          {
                            id: 'capture',
                            label: tx(language, "Capture", "Tangkap"),
                            Icon: Camera,
                            active: false,
                            sfx: 'regular' as const,
                            onClick: () => {
                              onClose();
                              props.onOpenCaptureModal?.();
                            },
                          },
                        ]
                      : []),
                    ...(props.onOpenSplitView
                      ? [
                          {
                            id: 'split',
                            label: 'Split View',
                            Icon: Columns2,
                            active: false,
                            sfx: 'navigation' as const,
                            onClick: () => {
                              onClose();
                              props.onOpenSplitView?.();
                            },
                          },
                        ]
                      : []),
                  ].map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      data-sfx={act.sfx}
                      onClick={act.onClick}
                      className={`flex flex-col items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-2xl border min-w-[66px] shrink-0 cursor-pointer transition-colors ${
                        act.active
                          ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-300 hover:bg-[#172542]'
                      }`}
                    >
                      <act.Icon className="w-4 h-4" />
                      <span className="text-[10px] font-bold leading-tight whitespace-nowrap">{act.label}</span>
                    </button>
                  ))}
                </div>

                {/* Playback Speed Card */}
                <div className="p-3 rounded-2xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <Gauge className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Playback Speed", "Kecepatan Putar")}</span>
                    </div>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => onOpenSheet('speed')}
                      className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#38bdf8] cursor-pointer"
                    >
                      <span>
                        {props.playbackRate.toFixed(props.playbackRate % 1 === 0 ? 1 : 2).replace(/\.?0+$/, '') || '1'}x
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-6 gap-1">
                    {QUICK_SPEED_PRESETS.map((spd) => {
                      const active = Math.abs(props.playbackRate - spd) < 0.01;
                      return (
                        <button
                          key={spd}
                          type="button"
                          data-sfx="confirm"
                          onClick={() => props.onChangePlaybackRate(spd)}
                          className={`py-1.5 rounded-xl text-[11px] font-extrabold border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#2596be] border-[#38bdf8] text-white'
                              : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300 hover:bg-[#172440]'
                          }`}
                        >
                          {spd.toFixed(spd % 1 === 0 ? 1 : 2).replace(/0$/, '')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Auto-Play Next + Inline Timer + Loop Playback (SettingUI1 & SettingUI2) */}
                <div className="p-3 rounded-2xl bg-[#101a2e] border border-[#1c2b47] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                      <Play className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Auto-play Next", "Putar Berikutnya Otomatis")}</span>
                    </div>
                    <ToggleSwitch
                      checked={props.autoPlayNext}
                      onChange={props.onToggleAutoPlayNext}
                      ariaLabel={tx(language, "Auto-play Next", "Putar Berikutnya Otomatis")}
                    />
                  </div>

                  {/* Inline Timer Strip */}
                  <div className="space-y-2 pt-2.5 border-t border-[#192642]">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#38bdf8]" />
                        <span>{tx(language, "Timer", "Timer")}</span>
                      </span>
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => onOpenSheet('timer')}
                        className="text-[11px] font-bold text-[#38bdf8] inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>
                          {props.timerRemainingSec !== null
                            ? formatPlaybackTime(props.timerRemainingSec)
                            : props.pauseAtEndOfEpisode
                              ? tx(language, "End of Eps", "Akhir Eps")
                              : tx(language, "Custom", "Kustom")}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {timerMinutesPreset.map((t) => {
                        const active = props.activeTimerPreset === t.key;
                        return (
                          <button
                            key={t.label}
                            type="button"
                            data-sfx={t.val === null ? 'cancel' : 'confirm'}
                            onClick={() => props.onSetTimerMinutes(t.val)}
                            className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border cursor-pointer truncate ${
                              active
                                ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                                : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                            }`}
                          >
                            {t.label}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => onOpenSheet('timer')}
                        className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          props.activeTimerPreset === 'custom' || props.activeTimerPreset === 'end'
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300 hover:border-[#38bdf8]'
                        }`}
                      >
                        {tx(language, "Custom", "Kustom")}
                      </button>
                    </div>
                  </div>

                  {/* Loop playback */}
                  <div className="space-y-2 pt-2.5 border-t border-[#192642]">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                      <Repeat className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Loop playback", "Ulangi Pemutaran")}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'single', label: tx(language, "Single Episode", "1 Episode") },
                          { id: 'list', label: tx(language, "List loop", "Putar Daftar") },
                          { id: 'none', label: tx(language, "No loop", "Tidak Ulang") },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          data-sfx={opt.id === 'none' ? 'toggleOff' : 'confirm'}
                          onClick={() => props.onChangeLoopMode(opt.id)}
                          className={`py-2 px-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                            props.loopMode === opt.id
                              ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                              : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Display & Behavior Controls */}
                <div className="rounded-2xl bg-[#101a2e] border border-[#1c2b47] divide-y divide-[#182540]">
                  <div className="px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-200">
                    <span className="flex items-center gap-2.5">
                      <FlipHorizontal2 className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Mirror Flip", "Balik Cermin")}</span>
                    </span>
                    <ToggleSwitch
                      checked={props.mirrorFlip}
                      onChange={props.onToggleMirrorFlip}
                      ariaLabel={tx(language, "Mirror Flip", "Balik Cermin")}
                    />
                  </div>

                  <div className="px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-slate-200">
                    <span className="flex items-center gap-2.5">
                      <Headphones className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Background Play", "Putar di Latar Belakang")}</span>
                    </span>
                    <ToggleSwitch
                      checked={props.backgroundPlay}
                      onChange={props.onToggleBackgroundPlay}
                      ariaLabel={tx(language, "Background Play", "Putar di Latar Belakang")}
                    />
                  </div>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('aspect')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Maximize className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Aspect Ratio", "Rasio Aspek")}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 capitalize">
                      <span>{props.aspectRatio}</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('colorFilter')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Palette className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Color Filters", "Filter Warna")}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 capitalize">
                      <span>
                        {props.colorFilter === 'none'
                          ? tx(language, "Disabled", "Nonaktif")
                          : props.colorFilter}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('audioFx')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <AudioLines className="w-4 h-4 text-[#38bdf8]" />
                      <span>Kuro Audio FX</span>
                    </span>
                    <span className="flex items-center gap-1 text-[#38bdf8] capitalize">
                      <span>{props.audioFxPreset}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('subtitles')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Captions className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Subtitle & AI Dubbing", "Subtitle & AI Dubbing")}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      {props.subtitleMode !== 'off' ? (
                        <>
                          <CountryFlagIcon countryOrLang={props.subtitleDisplayLangCode} className="w-4 h-3" />
                          <span className="text-[10px] font-extrabold text-[#38bdf8] uppercase">
                            {props.subtitleMode === 'demo' ? 'Demo' : 'AI'}
                          </span>
                        </>
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          {tx(language, "Off", "Nonaktif")}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('danmu')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Tv className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Danmu Settings", "Pengaturan Danmu")}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('quality')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "More playback settings", "Pengaturan Pemutaran Lanjutan")}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[#38bdf8]">
                      <span>
                        {props.selectedResolution === 'auto' ? 'Auto' : props.selectedResolution.toUpperCase()} •{' '}
                        {props.selectedFps}fps
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('notes')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <NotebookPen className="w-4 h-4 text-[#38bdf8]" />
                      <span>
                        {tx(language, "Notes & Bookmarks", "Catatan & Bookmark")} ({props.notes.length})
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  {props.onOpenCommunityMarkers && (
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        onClose();
                        props.onOpenCommunityMarkers?.();
                      }}
                      className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <ListOrdered className="w-4 h-4 text-emerald-400" />
                        <span>{tx(language, "Community Chapters & Skip", "Babak & Skip Komunitas")}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  )}

                  {props.onSaveChannelPref && (
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => props.onSaveChannelPref?.()}
                      className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Save className="w-4 h-4 text-[#f472b6]" />
                        <span>
                          {tx(language, "Remember Prefs for Channel", "Ingat Pengaturan untuk Kanal Ini")}
                        </span>
                      </span>
                      <span className="text-[10px] font-extrabold text-[#38bdf8]">
                        {props.channelPrefSaved ? (tx(language, "Saved", "Tersimpan")) : (tx(language, "Save", "Simpan"))}
                      </span>
                    </button>
                  )}
                </div>

                {/* Feedback, Edit Player, Report (SettingUI2 bottom cards) */}
                <div className="rounded-2xl bg-[#101a2e] border border-[#1c2b47] divide-y divide-[#182540]">
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => onOpenSheet('feedback')}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageSquarePlus className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Playback Feedback", "Umpan Balik Pemutaran")}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => {
                      setTempEditConfig(props.editConfig);
                      onOpenSheet('editPlayer');
                    }}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <SlidersHorizontal className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Edit Player", "Edit Pemutar")}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => {
                      onClose();
                      props.onOpenReport();
                    }}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <TriangleAlert className="w-4 h-4 text-amber-400" />
                      <span>{tx(language, "Report", "Laporkan Video")}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </>
            )}

            {/* 2. SPEED UI (Matches SpeedUI.jpeg stacked cards + optional fine-tune 0.1x–8.0x) */}
            {activeSheet === 'speed' && (
              <div className="space-y-2">
                {[2.0, 1.5, 1.25, 1.0, 0.75, 0.5].map((rate) => {
                  const active = Math.abs(props.playbackRate - rate) < 0.01;
                  return (
                    <button
                      key={rate}
                      type="button"
                      data-sfx="confirm"
                      onClick={() => props.onChangePlaybackRate(rate)}
                      className={`w-full px-4 py-3.5 rounded-xl border text-left text-sm font-extrabold flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                      }`}
                    >
                      <span className="tabular-nums">
                        {rate === 1.25 || rate === 0.75 ? `${rate}X` : `${rate.toFixed(1)}X`}
                      </span>
                      {active && <Check className="w-4 h-4 text-[#38bdf8]" />}
                    </button>
                  );
                })}

                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setShowFineSpeed((p) => !p)}
                  className="w-full py-2 text-xs font-bold text-[#38bdf8] hover:underline flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>
                    {showFineSpeed
                      ? tx(language, "Hide Fine-tune (0.1x–8.0x)", "Tutup Pengaturan Halus")
                      : tx(language, "Fine-tune Speed (0.1x–8.0x)", "Pengaturan Halus (0.1x–8.0x)")}
                  </span>
                </button>

                <AnimatedExpandablePanel isOpen={showFineSpeed}>
                  <div className="p-3.5 rounded-2xl bg-[#101a2e] border border-[#1d2d4a] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">
                        {tx(language, "Custom Speed", "Kecepatan Kustom")}
                      </span>
                      <span className="text-lg font-black text-[#38bdf8] tabular-nums">
                        {props.playbackRate.toFixed(2).replace(/\.?0+$/, '')}x
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => props.onChangePlaybackRate(clampPlaybackSpeed(props.playbackRate - 0.1))}
                        className="kuro-press px-2.5 py-1 rounded-lg bg-[#0b1324] border border-[#243658] text-xs font-extrabold text-white cursor-pointer"
                      >
                        -0.1
                      </button>
                      <input
                        type="range"
                        min={0.1}
                        max={8.0}
                        step={0.1}
                        value={props.playbackRate}
                        onChange={(e) => props.onChangePlaybackRate(clampPlaybackSpeed(Number(e.target.value)))}
                        className="flex-1 accent-[#38bdf8] cursor-pointer"
                      />
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={() => props.onChangePlaybackRate(clampPlaybackSpeed(props.playbackRate + 0.1))}
                        className="kuro-press px-2.5 py-1 rounded-lg bg-[#0b1324] border border-[#243658] text-xs font-extrabold text-white cursor-pointer"
                      >
                        +0.1
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {SPEED_PRESETS.filter((p) => ![0.5, 0.75, 1.0, 1.25, 1.5, 2.0].includes(p)).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          data-sfx="confirm"
                          onClick={() => props.onChangePlaybackRate(rate)}
                          className={`kuro-press py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                            Math.abs(props.playbackRate - rate) < 0.01
                              ? 'bg-[#2596be] border-[#38bdf8] text-white'
                              : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </AnimatedExpandablePanel>
              </div>
            )}

            {/* 3. RESOLUTION & FPS UI (Dynamic per video file: 144p–4230p & 24–240 FPS + Advanced Settings >) */}
            {activeSheet === 'quality' && !showAdvancedQuality && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  {quickResolutionItems.map((item) => {
                    const supported = item.supported;
                    const isSelected =
                      item.id === 'auto'
                        ? props.selectedResolution === 'auto'
                        : props.selectedResolution === item.id &&
                          (!item.preferFps ||
                            (item.preferFps === 60
                              ? props.selectedFps >= 50
                              : props.selectedFps < 50));

                    return (
                      <button
                        key={item.label}
                        type="button"
                        data-sfx="confirm"
                        disabled={!supported}
                        onClick={() => {
                          if (item.id === 'auto') {
                            props.onSelectResolution('auto');
                          } else {
                            props.onSelectResolution(item.id, item.trackId);
                            if (item.preferFps) props.onSelectFps(item.preferFps);
                          }
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors ${
                          !supported
                            ? 'bg-[#0e1526] border-[#182238] text-slate-500 cursor-not-allowed opacity-60'
                            : isSelected
                              ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                              : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold">{item.label}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-[#2596be] text-white text-[10px] font-black">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {isSelected ? (
                          <Check className="w-4 h-4 text-[#38bdf8]" />
                        ) : !supported ? (
                          <span className="text-[10px] font-semibold text-slate-500">
                            {item.reason || `${props.capabilities.maxSourceTierHeight}p max`}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {/* Frame Rate (FPS) selector per video file */}
                <div className="pt-2 border-t border-[#172238] space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-extrabold text-slate-200">
                      {tx(language, "Frame Rate (FPS)", "Laju Bingkai (FPS)")}
                    </span>
                    <span className="text-slate-400">
                      {tx(language, "Source", "Sumber")} ~{props.capabilities.measuredVideoFps} FPS
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {props.capabilities.fpsOptions.map((item) => {
                      const selected = props.selectedFps === item.fps;
                      return (
                        <button
                          key={item.fps}
                          type="button"
                          data-sfx="confirm"
                          disabled={!item.supported}
                          onClick={() => props.onSelectFps(item.fps)}
                          className={`py-2 px-1.5 rounded-xl border text-center text-[11px] font-extrabold transition-colors ${
                            !item.supported
                              ? 'bg-[#0b1120] border-[#172136] text-slate-500 cursor-not-allowed opacity-55'
                              : selected
                                ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                                : 'bg-[#101a2e] border-[#1c2b47] text-slate-200 hover:bg-[#16233d] cursor-pointer'
                          }`}
                        >
                          {item.fps}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 3B. ADVANCED QUALITY SETTINGS (HDR / Full 144p–4230p / 24–240 FPS) */}
            {activeSheet === 'quality' && showAdvancedQuality && (
              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-[#0f1b32] border border-[#2596be]/35 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                  <div className="text-[11px] text-slate-300 leading-relaxed">
                    <p className="font-bold text-white">
                      {tx(language, "Video Source & Display Support Check", "Pemeriksaan Sumber Video & Layar")}
                    </p>
                    <p>
                      {tx(language, "Source", "Sumber")}: {props.capabilities.sourceWidth}×{props.capabilities.sourceHeight} (max{' '}
                      {props.capabilities.maxSourceTierHeight}p) • ~{props.capabilities.measuredVideoFps} FPS •{' '}
                      {tx(language, "Display", "Layar")} {props.capabilities.displayMaxRefreshHz}Hz
                    </p>
                  </div>
                </div>

                {/* SDR / HDR */}
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-slate-200">
                    {tx(language, "Dynamic Range (SDR / HDR)", "Rentang Dinamis (SDR / HDR)")}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => props.onSelectDynamicRange('SDR')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold cursor-pointer flex items-center justify-between ${
                        props.selectedDynamicRange === 'SDR'
                          ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-200'
                      }`}
                    >
                      <span>SDR (Standard)</span>
                      {props.selectedDynamicRange === 'SDR' && <Check className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      data-sfx="confirm"
                      disabled={!props.capabilities.dynamicRange.hdrSupported}
                      onClick={() => props.onSelectDynamicRange('HDR')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold flex flex-col items-start justify-center ${
                        !props.capabilities.dynamicRange.hdrSupported
                          ? 'bg-[#0c1322] border-[#182236] text-slate-500 cursor-not-allowed opacity-70'
                          : props.selectedDynamicRange === 'HDR'
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                            : 'bg-[#101a2e] border-[#1c2b47] text-slate-200 cursor-pointer'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between">
                        <span>HDR10 / HLG</span>
                        {props.selectedDynamicRange === 'HDR' && <Check className="w-4 h-4" />}
                      </div>
                      {!props.capabilities.dynamicRange.hdrSupported && (
                        <span className="text-[9px] font-medium text-slate-500 mt-0.5 text-left">
                          {props.capabilities.dynamicRange.hdrReason}
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* All Resolution Tiers 144p..4230p */}
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-slate-200">
                    {tx(language, "All Resolutions", "Semua Resolusi")}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {props.capabilities.resolutions.map((item) => {
                      const selected = props.selectedResolution === item.tier;
                      return (
                        <button
                          key={item.tier}
                          type="button"
                          data-sfx="confirm"
                          disabled={!item.supported}
                          onClick={() => props.onSelectResolution(item.tier, item.trackId)}
                          className={`px-3 py-2 rounded-xl border text-left transition-colors ${
                            !item.supported
                              ? 'bg-[#0b1120] border-[#172136] text-slate-500 cursor-not-allowed opacity-60'
                              : selected
                                ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                                : 'bg-[#101a2e] border-[#1c2b47] text-slate-200 hover:bg-[#16233d] cursor-pointer'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-extrabold">
                            <span>{item.label}</span>
                            {selected ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : !item.supported ? (
                              <span className="text-[9px] font-bold text-slate-500">N/A</span>
                            ) : null}
                          </div>
                          {!item.supported && item.reason && (
                            <p className="text-[9px] text-slate-500 truncate mt-0.5">{item.reason}</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* FPS */}
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-slate-200">Frame Rate (FPS)</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {props.capabilities.fpsOptions.map((item) => {
                      const selected = props.selectedFps === item.fps;
                      return (
                        <button
                          key={item.fps}
                          type="button"
                          data-sfx="confirm"
                          disabled={!item.supported}
                          onClick={() => props.onSelectFps(item.fps)}
                          className={`px-2.5 py-2 rounded-xl border text-left ${
                            !item.supported
                              ? 'bg-[#0b1120] border-[#172136] text-slate-500 cursor-not-allowed opacity-60'
                              : selected
                                ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                                : 'bg-[#101a2e] border-[#1c2b47] text-slate-200 hover:bg-[#16233d] cursor-pointer'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-extrabold">
                            <span>{item.fps} FPS</span>
                            {selected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          {!item.supported && item.reason && (
                            <p className="text-[9px] text-slate-500 truncate mt-0.5">{item.reason}</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 4. TWO-COLUMN DUBBING & SUBTITLES UI (Unified alphabetical lists with independent Demo vs AI modes) */}
            {activeSheet === 'subtitles' && (() => {
              const audioTrackMap = new Map(props.audioTracks.map((t) => [t.id, t]));
              const subtitleTrackMap = new Map(props.subtitleTracks.map((t) => [t.id, t]));

              const unifiedDubbingOptions = sortUnifiedMediaOptions([
                ...props.audioTracks.map((t): UnifiedMediaOption => {
                  const displayLabel = getCanonicalMediaLabel(t.language, t.label);
                  return {
                    key: `demo_${t.id}`,
                    variant: 'demo',
                    langCode: t.language,
                    flagCode: t.language,
                    displayLabel: t.isCommunityContributed && t.contributorName
                      ? `${displayLabel} (v${t.version || 1} • ${t.contributorName})`
                      : displayLabel,
                    sortKey: displayLabel,
                    trackId: t.id,
                  };
                }),
                ...AI_DUB_LANGUAGES.map((lang): UnifiedMediaOption => ({
                  key: `ai_${lang.code}`,
                  variant: 'ai',
                  langCode: lang.code,
                  flagCode: lang.countryCode,
                  displayLabel: lang.label,
                  sortKey: lang.label,
                })),
              ]);

              const unifiedSubtitleOptions = sortUnifiedMediaOptions([
                ...props.subtitleTracks.map((t): UnifiedMediaOption => {
                  const displayLabel = getCanonicalMediaLabel(t.language, t.label);
                  return {
                    key: `demo_${t.id}`,
                    variant: 'demo',
                    langCode: t.language,
                    flagCode: t.language,
                    displayLabel: t.isCommunityContributed && t.contributorName
                      ? `${displayLabel} (v${t.version || 1} • ${t.contributorName})`
                      : displayLabel,
                    sortKey: displayLabel,
                    trackId: t.id,
                  };
                }),
                ...SUBTITLE_LANGUAGE_CATALOG.map((item): UnifiedMediaOption => {
                  const displayLabel = item.code === 'en' ? 'English' : item.nativeLabel;
                  return {
                    key: `ai_${item.code}`,
                    variant: 'ai',
                    langCode: item.code,
                    flagCode: item.countryCode,
                    displayLabel,
                    sortKey: displayLabel,
                  };
                }),
              ]);

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                  {/* LEFT COLUMN: AI Dubbing (Off + Unified Alphabetical Demo & AI List) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-200">AI Dubbing (Beta)</span>
                      <button
                        type="button"
                        data-sfx={showAiDubHelp ? 'cancel' : 'regular'}
                        onClick={() => setShowAiDubHelp((p) => !p)}
                        aria-label={tx(language, "About AI Dubbing", "Tentang AI Dubbing")}
                        className="text-slate-400 hover:text-[#38bdf8] cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4" />
                      </button>
                    </div>

                    <AnimatedExpandablePanel isOpen={showAiDubHelp}>
                      <div className="p-2.5 rounded-xl bg-[#0e1b33] border border-[#2596be]/40 text-[10px] text-slate-300 leading-relaxed">
                        {tx(language, "Choose Demo dubbing (embedded audio track) or AI Dubbing (live translated voiceover). Dubbing selections never alter subtitle settings.", "Pilih dubbing Demo (track audio WAV bawaan) atau AI Dubbing (sulih suara otomatis). Pilihan dubbing tidak memengaruhi pilihan subtitle.")}
                      </div>
                    </AnimatedExpandablePanel>

                    <div className="rounded-xl bg-[#131d32] border border-[#1f2c48] divide-y divide-[#1c2842] overflow-hidden max-h-[260px] overflow-y-auto no-scrollbar">
                      <button
                        type="button"
                        data-sfx="toggleOff"
                        data-testid="dubbing_off_button"
                        onClick={props.onSelectDubbingOff}
                        className={`w-full px-3.5 py-2.5 text-left text-xs font-extrabold flex items-center justify-between cursor-pointer ${
                          props.dubbingMode === 'off'
                            ? 'bg-[#2596be]/15 text-[#38bdf8]'
                            : 'text-slate-200 hover:bg-white/5'
                        }`}
                      >
                        <span>{tx(language, "Off", "Nonaktif (Asli)")}</span>
                        {props.dubbingMode === 'off' && <Check className="w-4 h-4 text-[#38bdf8]" />}
                      </button>

                      {unifiedDubbingOptions.map((opt) => {
                        const active =
                          opt.variant === 'demo'
                            ? props.dubbingMode === 'demo' && props.selectedDemoAudioTrackId === opt.trackId
                            : props.dubbingMode === 'ai' &&
                              props.selectedAiDubLangCode.toLowerCase() === opt.langCode.toLowerCase();
                        const rawTrack = opt.trackId ? audioTrackMap.get(opt.trackId) : undefined;
                        return (
                          <div key={opt.key} className="flex items-center">
                            <button
                              type="button"
                              data-sfx="confirm"
                              data-testid={
                                opt.variant === 'demo'
                                  ? `dubbing_demo_${opt.langCode}`
                                  : `dubbing_ai_${opt.langCode}`
                              }
                              onClick={() => {
                                if (opt.variant === 'demo' && opt.trackId) {
                                  props.onSelectDemoAudio(opt.trackId);
                                } else {
                                  props.onSelectAiDub(opt.langCode);
                                }
                              }}
                              className={`flex-1 min-w-0 px-3.5 py-2.5 text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                                active ? 'bg-[#2596be]/15 text-[#38bdf8]' : 'text-slate-200 hover:bg-white/5'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <CountryFlagIcon countryOrLang={opt.flagCode} className="w-4 h-3" />
                                <span className="truncate">{opt.displayLabel}</span>
                                {rawTrack?.accessibilityRole === 'audio_description' && (
                                  <span className="px-1 py-0.5 rounded bg-violet-500/25 text-[9px] font-black text-violet-200 leading-none shrink-0">
                                    AD
                                  </span>
                                )}
                                {rawTrack?.isCommunityContributed ? (
                                  <span className="px-1 py-0.5 rounded bg-emerald-500/20 text-[9px] font-black text-emerald-300 leading-none shrink-0">
                                    COM
                                  </span>
                                ) : opt.variant === 'demo' ? (
                                  <span className="px-1 py-0.5 rounded bg-[#2596be]/20 text-[9px] font-black text-[#38bdf8] leading-none shrink-0">
                                    DEMO
                                  </span>
                                ) : (
                                  <span className="px-1 py-0.5 rounded border border-slate-500/60 text-[9px] font-black text-slate-300 leading-none shrink-0">
                                    AI
                                  </span>
                                )}
                              </span>
                              {active && <Check className="w-4 h-4 text-[#38bdf8] shrink-0" />}
                            </button>
                            {rawTrack?.isCommunityContributed && props.onReportTrack && (
                              <button
                                type="button"
                                data-sfx="confirm"
                                title={tx(language, "Report this community track", "Laporkan track komunitas ini")}
                                aria-label={tx(language, "Report community audio track", "Laporkan track audio komunitas")}
                                onClick={() => props.onReportTrack?.(rawTrack)}
                                className="px-2.5 py-2.5 text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                              >
                                <Flag className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Subtitles (Off + Unified Alphabetical Demo & AI List) + Bilingual + Large Subtitles */}
                  <div className="space-y-2.5 sm:border-l sm:border-[#1c2842] sm:pl-3.5">
                    <span className="text-xs font-extrabold text-slate-200 block">
                      {tx(language, "Subtitles", "Subtitle")}
                    </span>

                    <div className="rounded-xl bg-[#131d32] border border-[#1f2c48] divide-y divide-[#1c2842] max-h-[225px] overflow-y-auto no-scrollbar">
                      <button
                        type="button"
                        data-sfx="toggleOff"
                        data-testid="subtitle_off_button"
                        onClick={props.onSelectSubtitleOff}
                        className={`w-full px-3.5 py-2.5 text-left text-xs font-extrabold flex items-center justify-between cursor-pointer ${
                          props.subtitleMode === 'off'
                            ? 'bg-[#2596be]/15 text-[#38bdf8]'
                            : 'text-slate-200 hover:bg-white/5'
                        }`}
                      >
                        <span>{tx(language, "Off", "Nonaktif")}</span>
                        {props.subtitleMode === 'off' && <Check className="w-4 h-4 text-[#38bdf8]" />}
                      </button>

                      {unifiedSubtitleOptions.map((opt) => {
                        const active =
                          opt.variant === 'demo'
                            ? props.subtitleMode === 'demo' && props.selectedDemoSubtitleId === opt.trackId
                            : props.subtitleMode === 'ai' &&
                              props.selectedAiSubtitleLangCode.toLowerCase() === opt.langCode.toLowerCase();
                        const rawTrack = opt.trackId ? subtitleTrackMap.get(opt.trackId) : undefined;
                        return (
                          <div key={opt.key} className="flex items-center">
                            <button
                              type="button"
                              data-sfx="confirm"
                              data-testid={
                                opt.variant === 'demo'
                                  ? `subtitle_demo_${opt.langCode}`
                                  : `subtitle_ai_${opt.langCode}`
                              }
                              onClick={() => {
                                if (opt.variant === 'demo' && opt.trackId) {
                                  props.onSelectDemoSubtitle(opt.trackId);
                                } else {
                                  props.onSelectAiSubtitle(opt.langCode);
                                }
                              }}
                              className={`flex-1 min-w-0 px-3.5 py-2.5 text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                                active ? 'bg-[#2596be]/15 text-[#38bdf8]' : 'text-slate-200 hover:bg-white/5'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <CountryFlagIcon countryOrLang={opt.flagCode} className="w-4 h-3" />
                                <span className="truncate">{opt.displayLabel}</span>
                                {rawTrack?.accessibilityRole === 'sdh' && (
                                  <span className="px-1 py-0.5 rounded bg-fuchsia-500/25 text-[9px] font-black text-fuchsia-200 leading-none shrink-0">
                                    SDH
                                  </span>
                                )}
                                {rawTrack?.isCommunityContributed ? (
                                  <span className="px-1 py-0.5 rounded bg-emerald-500/20 text-[9px] font-black text-emerald-300 leading-none shrink-0">
                                    COM
                                  </span>
                                ) : opt.variant === 'demo' ? (
                                  <span className="px-1 py-0.5 rounded bg-[#2596be]/20 text-[9px] font-black text-[#38bdf8] leading-none shrink-0">
                                    DEMO
                                  </span>
                                ) : (
                                  <span className="px-1 py-0.5 rounded border border-slate-500/60 text-[9px] font-black text-slate-300 leading-none shrink-0">
                                    AI
                                  </span>
                                )}
                              </span>
                              {active && <Check className="w-4 h-4 text-[#38bdf8] shrink-0" />}
                            </button>
                            {rawTrack?.isCommunityContributed && props.onReportTrack && (
                              <button
                                type="button"
                                data-sfx="confirm"
                                title={tx(language, "Report this community subtitle", "Laporkan subtitle komunitas ini")}
                                aria-label={tx(language, "Report community subtitle track", "Laporkan track subtitle komunitas")}
                                onClick={() => props.onReportTrack?.(rawTrack)}
                                className="px-2.5 py-2.5 text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                              >
                                <Flag className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Bilingual & Large Subtitles Cards */}
                    <div className="space-y-2">
                      <div className="px-3.5 py-2.5 rounded-xl bg-[#131d32] border border-[#1f2c48] flex items-center justify-between text-xs font-bold">
                        <span>{tx(language, "Bilingual Subtitles", "Subtitle Dwibahasa")}</span>
                        <ToggleSwitch
                          checked={props.bilingualSubtitles}
                          onChange={props.onToggleBilingualSubtitles}
                          ariaLabel={tx(language, "Bilingual Subtitles", "Subtitle Dwibahasa")}
                        />
                      </div>
                      <div className="px-3.5 py-2.5 rounded-xl bg-[#131d32] border border-[#1f2c48] flex items-center justify-between text-xs font-bold">
                        <span>{tx(language, "Large Subtitles", "Subtitle Besar")}</span>
                        <ToggleSwitch
                          checked={props.largeSubtitles}
                          onChange={props.onToggleLargeSubtitles}
                          ariaLabel={tx(language, "Large Subtitles", "Subtitle Besar")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 5. EPISODES / PLAYLIST UI (Matches PlaylistUI.jpeg with thumbnails, stats & animated equalizer) */}
            {(activeSheet === 'episodes' || activeSheet === 'series') && (
              <div className="space-y-2.5">
                {sortedEpisodes.map((ep) => {
                  const isCurrent = ep.id === props.activeVideo.id;
                  const danmuStat = ep.commentsCount || Math.max(120, Math.round((ep.views || 1000) * 0.004));
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      data-sfx="navigation"
                      onClick={() => {
                        props.onSelectEpisode(ep.id);
                        onClose();
                      }}
                      className={`w-full p-2 rounded-xl border flex items-start gap-2.5 text-left cursor-pointer transition-colors ${
                        isCurrent
                          ? 'bg-[#2596be]/15 border-[#38bdf8]/70 text-white'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-200 hover:bg-[#172542]'
                      }`}
                    >
                      <div className="relative w-28 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-white/10">
                        <img
                          src={ep.thumbnailUrl}
                          alt={ep.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-[9px] font-bold text-white tabular-nums">
                          {ep.duration}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                        <div className="flex items-start gap-1.5">
                          {isCurrent && (
                            <span className="inline-flex items-end gap-[2px] h-3.5 shrink-0 mt-0.5" aria-hidden="true">
                              <span className="w-[2.5px] h-3 rounded-full bg-[#38bdf8] animate-kuro-eq-1" />
                              <span className="w-[2.5px] h-3.5 rounded-full bg-[#38bdf8] animate-kuro-eq-2" />
                              <span className="w-[2.5px] h-2.5 rounded-full bg-[#38bdf8] animate-kuro-eq-3" />
                            </span>
                          )}
                          <p
                            className={`text-xs font-bold leading-snug line-clamp-2 ${
                              isCurrent ? 'text-[#38bdf8]' : 'text-white'
                            }`}
                          >
                            {ep.partNumber ? (
                              <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-[#2596be]/25 border border-[#38bdf8]/40 text-[10px] font-black text-[#38bdf8] align-middle">
                                P{ep.partNumber}
                              </span>
                            ) : null}
                            {ep.title}
                            {props.watchedEpisodeIds?.has(ep.id) && (
                              <span className="inline-flex items-center gap-0.5 ml-1.5 px-1.5 py-0.5 rounded bg-emerald-500/20 text-[9px] font-black text-emerald-300 align-middle">
                                <Check className="w-2.5 h-2.5" />
                                <span>{tx(language, "Watched", "Ditonton")}</span>
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="mt-1.5 space-y-0.5 text-[10px] text-slate-400">
                          <p className="truncate">{ep.timestamp}</p>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <Play className="w-2.5 h-2.5" />
                              <span>{formatCompactCount(ep.views)}</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Tv className="w-2.5 h-2.5" />
                              <span>{formatCompactCount(danmuStat)}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 6. ASPECT RATIO UI (Matches AspectRatioUI.jpeg) */}
            {activeSheet === 'aspect' && (
              <div className="space-y-2">
                {(
                  [
                    { id: 'fit', label: tx(language, "Fit", "Pas (Fit)") },
                    { id: 'stretch', label: tx(language, "Stretch", "Regangkan (Stretch)") },
                    { id: 'fill', label: tx(language, "Fill", "Penuhi (Fill)") },
                    { id: '16:9', label: '16 : 9' },
                    { id: '4:3', label: '4 : 3' },
                  ] as const
                ).map((opt) => {
                  const active = props.aspectRatio === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-sfx="confirm"
                      onClick={() => props.onChangeAspectRatio(opt.id)}
                      className={`w-full px-4 py-3.5 rounded-xl border text-left text-sm font-extrabold flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="w-4 h-4 text-[#38bdf8]" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 7. COLOR FILTERS UI (Matches ColorFilterUI.jpeg) */}
            {activeSheet === 'colorFilter' && (
              <div className="space-y-2">
                {(
                  [
                    {
                      id: 'none',
                      label: tx(language, "Disabled", "Nonaktif"),
                      sub: '',
                      swatch: 'from-sky-400 to-indigo-500',
                    },
                    {
                      id: 'protanopia',
                      label: tx(language, "Red/Green filter", "Filter Merah/Hijau"),
                      sub: '(Protanopia)',
                      swatch: 'from-amber-400 to-blue-500',
                    },
                    {
                      id: 'deuteranopia',
                      label: tx(language, "Green/Red filter", "Filter Hijau/Merah"),
                      sub: '(Deuteranopia)',
                      swatch: 'from-yellow-400 to-cyan-500',
                    },
                    {
                      id: 'tritanopia',
                      label: tx(language, "Blue/Yellow filter", "Filter Biru/Kuning"),
                      sub: '(Tritanopia)',
                      swatch: 'from-rose-400 to-teal-400',
                    },
                  ] as const
                ).map((f) => {
                  const active = props.colorFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      data-sfx={f.id === 'none' ? 'cancel' : 'confirm'}
                      onClick={() => props.onChangeColorFilter(f.id)}
                      className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-full bg-gradient-to-br ${f.swatch} shrink-0`} />
                        <div>
                          <p className="text-xs font-extrabold">{f.label}</p>
                          {f.sub && <p className="text-[11px] text-slate-400">{f.sub}</p>}
                        </div>
                      </div>
                      {active && <Check className="w-4 h-4 text-[#38bdf8]" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 8. KURO AUDIO FX SHEET */}
            {activeSheet === 'audioFx' && (
              <div className="space-y-2">
                {(
                  [
                    {
                      id: 'standard',
                      label: 'Standard',
                      desc: tx(language, "Original balanced audio output", "Audio asli tanpa efek"),
                    },
                    {
                      id: 'spatial',
                      label: 'Kuro Spatial Surround',
                      desc: tx(language, "Enhanced stage width & clarity", "Lebar suara panggung & kejelasan detail"),
                    },
                    {
                      id: 'vocal',
                      label: 'Vocal Boost',
                      desc: tx(language, "Focused mid-range dialogue clarity", "Memperjelas suara dialog & narasi"),
                    },
                    {
                      id: 'bass',
                      label: 'Deep Bass+',
                      desc: tx(language, "Warm low-frequency punch", "Dentuman bass ekstra untuk musik & aksi"),
                    },
                  ] as const
                ).map((fx) => {
                  const active = props.audioFxPreset === fx.id;
                  return (
                    <button
                      key={fx.id}
                      type="button"
                      data-sfx="confirm"
                      onClick={() => props.onChangeAudioFxPreset(fx.id)}
                      className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#151e33] border-[#212f4c] text-white hover:bg-[#1a2642]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-extrabold">{fx.label}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{fx.desc}</p>
                      </div>
                      {active && <Check className="w-4 h-4 text-[#38bdf8]" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 9. SLEEP TIMER SHEET */}
            {activeSheet === 'timer' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'off' as const, val: null, label: tx(language, "Disabled", "Nonaktif") },
                    { key: '15' as const, val: 15, label: '15:00' },
                    { key: '30' as const, val: 30, label: '30:00' },
                    { key: '60' as const, val: 60, label: '60:00' },
                    {
                      key: 'end' as const,
                      val: 'end' as const,
                      label: tx(language, "End of episode", "Akhir Episode"),
                    },
                  ].map((t) => {
                    const active = props.activeTimerPreset === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        data-sfx={t.val === null ? 'toggleOff' : 'confirm'}
                        onClick={() => {
                          props.onSetTimerMinutes(t.val);
                          onClose();
                        }}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#101a2e] hover:bg-[#182642] border-[#1c2b47] text-slate-200'
                        }`}
                      >
                        <span>{t.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#101a2e] border border-[#1c2b47]">
                  <input
                    type="number"
                    min={1}
                    max={240}
                    value={customTimerMin}
                    onChange={(e) => setCustomTimerMin(e.target.value)}
                    className="w-20 rounded-lg bg-[#0b1324] border border-[#243658] px-2.5 py-1.5 text-xs text-white outline-none"
                  />
                  <span className="text-xs text-slate-400 flex-1">
                    {tx(language, "custom minutes", "menit kustom")}
                  </span>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      const m = Math.max(1, Math.min(240, Number(customTimerMin) || 15));
                      props.onSetTimerMinutes(m);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#2596be] text-white text-xs font-bold cursor-pointer"
                  >
                    {tx(language, "Set", "Atur")}
                  </button>
                </div>
              </div>
            )}

            {/* 10. DANMU SETTINGS SHEET */}
            {activeSheet === 'danmu' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47]">
                  <span className="text-xs font-bold text-white">
                    {tx(language, "Enable Danmu", "Aktifkan Danmu")}
                  </span>
                  <ToggleSwitch
                    checked={props.danmuConfig.enabled}
                    onChange={() => props.onChangeDanmuConfig({ enabled: !props.danmuConfig.enabled })}
                    ariaLabel={tx(language, "Toggle Danmu", "Aktifkan Danmu")}
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{tx(language, "Opacity", "Opasitas")}</span>
                    <span className="text-[#38bdf8]">{props.danmuConfig.opacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    step={5}
                    value={props.danmuConfig.opacity}
                    onChange={(e) => props.onChangeDanmuConfig({ opacity: Number(e.target.value) })}
                    className="w-full accent-[#38bdf8] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <span className="text-xs font-bold">{tx(language, "Font Size", "Ukuran Teks")}</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'small', label: tx(language, "Small", "Kecil") },
                        { id: 'medium', label: tx(language, "Medium", "Sedang") },
                        { id: 'large', label: tx(language, "Large", "Besar") },
                      ] as const
                    ).map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        data-sfx="confirm"
                        onClick={() => props.onChangeDanmuConfig({ fontSize: sz.id })}
                        className={`py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                          props.danmuConfig.fontSize === sz.id
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <span className="text-xs font-bold">{tx(language, "Scroll Speed", "Kecepatan Danmu")}</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'slow', label: tx(language, "Slow", "Lambat") },
                        { id: 'normal', label: tx(language, "Normal", "Normal") },
                        { id: 'fast', label: tx(language, "Fast", "Cepat") },
                      ] as const
                    ).map((spd) => (
                      <button
                        key={spd.id}
                        type="button"
                        data-sfx="confirm"
                        onClick={() => props.onChangeDanmuConfig({ speed: spd.id })}
                        className={`py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                          props.danmuConfig.speed === spd.id
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                        }`}
                      >
                        {spd.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] space-y-2">
                  <span className="text-xs font-bold">{tx(language, "Display Area", "Area Tampilan")}</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'top', label: tx(language, "Top", "Atas") },
                        { id: 'half', label: tx(language, "Half", "Setengah") },
                        { id: 'full', label: tx(language, "Full", "Penuh") },
                      ] as const
                    ).map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        data-sfx="confirm"
                        onClick={() => props.onChangeDanmuConfig({ area: area.id })}
                        className={`py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                          props.danmuConfig.area === area.id
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#0b1324] border-[#1f2e4d] text-slate-300'
                        }`}
                      >
                        {area.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 11. VIDEO NOTES & COLORED BOOKMARKS SHEET */}
            {activeSheet === 'notes' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="grid grid-cols-2 gap-1.5 flex-1">
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setNoteKind('note')}
                      className={`min-h-[36px] rounded-xl text-[11px] font-bold border cursor-pointer ${
                        noteKind === 'note'
                          ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-300'
                      }`}
                    >
                      {tx(language, "Notes (Markdown)", "Catatan (Markdown)")}
                    </button>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setNoteKind('bookmark')}
                      className={`min-h-[36px] rounded-xl text-[11px] font-bold border cursor-pointer ${
                        noteKind === 'bookmark'
                          ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#101a2e] border-[#1c2b47] text-slate-300'
                      }`}
                    >
                      {tx(language, "Color Bookmarks", "Bookmark Warna")}
                    </button>
                  </div>
                  {props.onOpenMyNotes && (
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => {
                        onClose();
                        props.onOpenMyNotes?.();
                      }}
                      className="min-h-[36px] px-2.5 rounded-xl bg-[#142038] text-[11px] font-bold text-[#38bdf8] shrink-0 cursor-pointer"
                    >
                      {tx(language, "All Notes", "Semua Catatan")}
                    </button>
                  )}
                </div>

                {noteKind === 'bookmark' && (
                  <div className="space-y-2 p-2.5 rounded-xl bg-[#101a2e] border border-[#1c2b47]">
                    <input
                      type="text"
                      value={bookmarkTitle}
                      onChange={(e) => setBookmarkTitle(e.target.value)}
                      placeholder={
                        txf(language, "bookmarkLabelAt", "Label bookmark di {value1}", { value1: formatPlaybackTime(props.currentTime) })
                      }
                      className="w-full rounded-lg bg-[#070b14] border border-[#223456] px-2.5 py-1.5 text-xs text-white outline-none"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 font-semibold">
                        {tx(language, "Marker color:", "Warna penanda:")}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {['#38bdf8', '#f472b6', '#a855f7', '#34d399', '#f59e0b'].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            data-sfx="confirm"
                            onClick={() => setBookmarkColor(hex)}
                            aria-label={txf(language, "selectColor", "Pilih warna {hex}", { hex })}
                            style={{ backgroundColor: hex }}
                            className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                              bookmarkColor === hex ? 'ring-2 ring-white scale-110' : 'opacity-70'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <textarea
                    rows={noteKind === 'note' ? 3 : 2}
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder={
                      noteKind === 'note'
                        ? txf(language, "writeMarkdownNoteAtBoldCode", "Tulis catatan Markdown di {value1}... (**tebal**, `kode`, - daftar)", { value1: formatPlaybackTime(props.currentTime) })
                        : tx(language, "Short bookmark description (optional)...", "Deskripsi singkat bookmark (opsional)...")
                    }
                    className="w-full rounded-xl bg-[#101a2e] border border-[#223456] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none resize-none"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-400 font-mono">
                      Timestamp: {formatPlaybackTime(props.currentTime)}
                    </span>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => {
                        if (noteKind === 'note' && !noteInput.trim()) return;
                        props.onAddNote(
                          noteInput.trim() || bookmarkTitle.trim() || `Bookmark ${formatPlaybackTime(props.currentTime)}`,
                          {
                            kind: noteKind,
                            title: noteKind === 'bookmark' ? bookmarkTitle.trim() || undefined : undefined,
                            color: noteKind === 'bookmark' ? bookmarkColor : '#a855f7',
                          }
                        );
                        setNoteInput('');
                        setBookmarkTitle('');
                      }}
                      className="min-h-[38px] px-4 rounded-xl bg-[#2596be] text-white text-xs font-bold cursor-pointer"
                    >
                      {tx(language, "Save", "Simpan")}
                    </button>
                  </div>
                </div>

                {props.notes.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">
                    {tx(language, "No notes or bookmarks saved yet.", "Belum ada catatan atau bookmark untuk video ini.")}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {props.notes.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl bg-[#101a2e] border border-[#1c2b47] flex items-start justify-between gap-2"
                        onClick={(ev) => {
                          const target = ev.target as HTMLElement | null;
                          const btn = target?.closest('[data-kuro-ts]') as HTMLElement | null;
                          if (btn) {
                            const sec = Number(btn.getAttribute('data-kuro-ts'));
                            if (Number.isFinite(sec)) {
                              props.onSeekTo(sec);
                              onClose();
                            }
                          }
                        }}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => {
                          props.onSeekTo(n.timeSec);
                          onClose();
                        }}
                        className="px-1.5 py-0.5 rounded bg-[#2596be]/20 text-[#38bdf8] text-[10px] font-black cursor-pointer"
                      >
                        {formatPlaybackTime(n.timeSec)}
                      </button>
                      <span
                        style={{ backgroundColor: n.color || (n.kind === 'bookmark' ? '#38bdf8' : '#a855f7') }}
                        className="w-2.5 h-2.5 rounded-full inline-block"
                      />
                      {n.title && (
                        <span className="text-[11px] font-extrabold text-white truncate">
                          {n.title}
                        </span>
                      )}
                    </div>
                    <div
                      className="text-xs text-slate-200 break-words leading-relaxed [&_code]:bg-black/40 [&_code]:px-1 [&_code]:rounded [&_a]:text-[#38bdf8] [&_a]:underline"
                      dangerouslySetInnerHTML={{
                        __html: renderSafeMarkdownToHtml(n.text || ''),
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => props.onDeleteNote(n.id)}
                    aria-label={tx(language, "Delete note", "Hapus catatan")}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 12. PLAYBACK FEEDBACK UI (Matches FeedbackUI.jpeg 2-col 8 issues + Other + inline underline input + meow~) */}
      {activeSheet === 'feedback' && (
        <form onSubmit={handleFeedbackSubmit} className="space-y-4">
          <p className="text-xs font-semibold text-slate-200 leading-relaxed">
            {tx(language, "Submit encountered playback issues, we'll fix them ASAP meow~", "Laporkan kendala pemutaran yang ditemui, akan kami perbaiki secepatnya nyaa~")}
          </p>

          <div className="grid grid-cols-2 gap-x-2.5 gap-y-3">
            {FEEDBACK_ISSUES.map((tag) => {
              const checked = feedbackIssues.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  data-sfx={checked ? 'toggleOff' : 'toggleOn'}
                  onClick={() =>
                    setFeedbackIssues((prev) =>
                      checked ? prev.filter((x) => x !== tag.id) : [...prev, tag.id]
                    )
                  }
                  className="flex items-start gap-2 text-left cursor-pointer group"
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? 'border-[#38bdf8] bg-[#2596be] text-white'
                        : 'border-slate-400 group-hover:border-[#38bdf8]'
                    }`}
                  >
                    {checked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span className={`text-[11px] font-semibold leading-snug ${checked ? 'text-[#38bdf8]' : 'text-slate-200'}`}>
                    {language === 'id' ? tag.labelId : tag.labelEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Other + Inline Underline Issue Description */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              data-sfx={feedbackOther ? 'toggleOff' : 'toggleOn'}
              onClick={() => setFeedbackOther((p) => !p)}
              className="flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  feedbackOther ? 'border-[#38bdf8] bg-[#2596be] text-white' : 'border-slate-400'
                }`}
              >
                {feedbackOther && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </span>
              <span className={`text-xs font-semibold ${feedbackOther ? 'text-[#38bdf8]' : 'text-slate-200'}`}>
                {tx(language, "Other", "Lainnya")}
              </span>
            </button>

            <input
              type="text"
              value={feedbackDesc}
              onFocus={() => setFeedbackOther(true)}
              onChange={(e) => setFeedbackDesc(e.target.value)}
              placeholder={tx(language, "Issue Description", "Deskripsi Kendala")}
              className="flex-1 min-w-0 bg-transparent border-b border-slate-500 focus:border-[#38bdf8] py-1 text-xs text-white placeholder-slate-400 outline-none"
            />
          </div>

          <button
            type="submit"
            data-sfx="none"
            disabled={isSendingFeedback || !canSubmitFeedback}
            className="w-full py-2.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] disabled:bg-white/15 disabled:text-slate-400 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{tx(language, "Submit", "Kirim")}</span>
          </button>
        </form>
      )}

      {/* 13. QR SHARE MATRIX SHEET (Real Reed-Solomon QR SVG) */}
      {activeSheet === 'qr' && (() => {
        const shareUrl = buildCanonicalWatchUrl(props.activeVideo.id);
        const qrSvg = renderQrSvgString(shareUrl, 2);
        return (
          <div className="flex flex-col items-center text-center space-y-4 py-2">
            <div
              className="w-44 h-44 p-3 rounded-2xl bg-white"
              aria-label={txf(language, "qrCodeFor", "Kode QR untuk {title}", { title: props.activeVideo.title })}
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <div className="w-full p-2.5 rounded-xl bg-[#101a2e] border border-[#1c2b47] text-[11px] text-slate-300 break-all">
              {shareUrl}
            </div>
            <div className="w-full flex flex-col gap-2">
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => {
                  props.onCopyLink();
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl bg-[#2596be] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>{tx(language, "Copy Video Link", "Salin Tautan Video")}</span>
              </button>
              {props.onOpenShareEmbed && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    onClose();
                    props.onOpenShareEmbed?.();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#101a2e] border border-[#2596be]/40 text-[#38bdf8] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{tx(language, "Full Share, Timestamp QR & Embed", "Bagikan, QR Timestamp & Embed Lengkap")}</span>
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* 14. CAST & EXTERNAL PLAYBACK SHEET */}
      {activeSheet === 'cast' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-[#101a2e] border border-[#1c2b47] flex items-start gap-3">
            <Cast className="w-5 h-5 text-[#38bdf8] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-extrabold text-white">
                {tx(language, "Cast to TV / External Display", "Transmisikan ke Perangkat TV / Layar")}
              </p>
              <p className="text-[11px] text-slate-400">{props.remoteCastStatus}</p>
            </div>
          </div>

          <button
            type="button"
            data-sfx="confirm"
            onClick={props.onAttemptRemoteCast}
            className="w-full py-2.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Tv className="w-4 h-4" />
            <span>
              {tx(language, "Prompt Remote Playback Device", "Cari Perangkat Layar Terdekat")}
            </span>
          </button>

          <button
            type="button"
            data-sfx="confirm"
            onClick={() => {
              props.onCopyLink();
              onClose();
            }}
            className="w-full py-2.5 rounded-xl bg-[#101a2e] border border-[#1f2f4d] text-slate-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Copy className="w-4 h-4 text-[#38bdf8]" />
            <span>
              {tx(language, "Copy Link for External Player", "Salin Tautan untuk Pemutar Eksternal")}
            </span>
          </button>
        </div>
      )}
            </AnimatedTabContent>
          </div>
        ) : (
          /* 15. FULLSCREEN WYSIWYG EDITOR UI (Matches EditorUI.jpeg with KuroTube cyan-blue theme) */
          <div className="flex-1 flex flex-col justify-between p-3 sm:p-5 overflow-y-auto no-scrollbar">
            {/* Top Bar Preview with Dashed Toggle Checkmarks */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ArrowLeft className="w-5 h-5 text-white shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-white truncate max-w-[35vw]">
                  {props.activeVideo.title}
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center text-white/75">
                  <ThumbsUp className="w-4 h-4" />
                </span>
                <span className="w-9 h-9 rounded-lg flex items-center justify-center text-white/75">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <span className="w-9 h-9 rounded-lg flex items-center justify-center text-white/75">
                  <Star className="w-4 h-4" />
                </span>

                {/* Download Toggle */}
                <button
                  type="button"
                  data-sfx={tempEditConfig.showDownload ? 'toggleOff' : 'toggleOn'}
                  onClick={() => setTempEditConfig((p) => ({ ...p, showDownload: !p.showDownload }))}
                  className={`relative w-10 h-10 rounded-lg border border-dashed flex items-center justify-center cursor-pointer ${
                    tempEditConfig.showDownload ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span className="absolute -top-2 -right-2">{renderCheckBadge(tempEditConfig.showDownload)}</span>
                </button>

                {/* Background Play Toggle */}
                <button
                  type="button"
                  data-sfx={tempEditConfig.showBackgroundToggle ? 'toggleOff' : 'toggleOn'}
                  onClick={() =>
                    setTempEditConfig((p) => ({ ...p, showBackgroundToggle: !p.showBackgroundToggle }))
                  }
                  className={`relative w-10 h-10 rounded-lg border border-dashed flex items-center justify-center cursor-pointer ${
                    tempEditConfig.showBackgroundToggle
                      ? 'border-white/50 text-white'
                      : 'border-white/20 text-slate-500'
                  }`}
                >
                  <Headphones className="w-4 h-4" />
                  <span className="absolute -top-2 -right-2">
                    {renderCheckBadge(tempEditConfig.showBackgroundToggle)}
                  </span>
                </button>

                {/* Share Toggle */}
                <button
                  type="button"
                  data-sfx={tempEditConfig.showShare ? 'toggleOff' : 'toggleOn'}
                  onClick={() => setTempEditConfig((p) => ({ ...p, showShare: !p.showShare }))}
                  className={`relative w-10 h-10 rounded-lg border border-dashed flex items-center justify-center cursor-pointer ${
                    tempEditConfig.showShare ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  <span className="absolute -top-2 -right-2">{renderCheckBadge(tempEditConfig.showShare)}</span>
                </button>

                <span className="w-8 h-9 flex items-center justify-center text-white/75">
                  <MoreVertical className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Middle Gesture Grid + Right Edge Controls */}
            <div className="flex items-center justify-between gap-3 my-auto py-2">
              <div className="flex-1 flex flex-col items-center gap-3.5">
                {/* 4 Gesture Toggles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 max-w-2xl w-full">
                  {[
                    {
                      key: 'showPinchZoom' as const,
                      label: tx(language, "Pinch to rotate or zoom", "Cubit untuk putar / perbesar"),
                      Icon: ZoomIn,
                    },
                    {
                      key: 'showTwoFingerDanmu' as const,
                      label: tx(language, "Two-finger double-tap to toggle danmu", "Ketuk 2x dua jari utk danmu"),
                      Icon: Hand,
                    },
                    {
                      key: 'showDanmuTapAction' as const,
                      label: tx(language, "Single-tap danmu to like or report", "Ketuk danmu utk suka / lapor"),
                      Icon: Tv,
                    },
                    {
                      key: 'showLongPressSpeed' as const,
                      label: tx(language, "Long press to speed up", "Tahan lama utk percepat"),
                      Icon: SkipForward,
                    },
                  ].map((g) => {
                    const active = tempEditConfig[g.key];
                    return (
                      <button
                        key={g.key}
                        type="button"
                        data-sfx={active ? 'toggleOff' : 'toggleOn'}
                        onClick={() => setTempEditConfig((p) => ({ ...p, [g.key]: !p[g.key] }))}
                        className={`relative p-3 rounded-xl border border-dashed flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-colors ${
                          active
                            ? 'border-[#38bdf8]/65 bg-[#0e1b33]/70 text-white'
                            : 'border-white/20 bg-white/5 text-slate-500'
                        }`}
                      >
                        <span className="absolute -top-2 -right-2">{renderCheckBadge(active)}</span>
                        <g.Icon className={`w-6 h-6 ${active ? 'text-[#38bdf8]' : 'text-slate-500'}`} />
                        <span className="text-[10px] font-bold leading-snug">{g.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Info Notice */}
                <div className="px-3.5 py-1.5 rounded-full bg-white/10 text-[10px] sm:text-[11px] text-slate-300 inline-flex items-center gap-1.5 text-center">
                  <Info className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  <span>
                    {tx(language, "Some features may not display on screen due to different video properties", "Beberapa fitur mungkin tidak tampil sesuai properti video")}
                  </span>
                </div>

                {/* Cancel / Done / Reset Default */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={onClose}
                    className="px-6 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-extrabold text-white cursor-pointer"
                  >
                    {tx(language, "Cancel", "Batal")}
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      props.onChangeEditConfig(tempEditConfig);
                      onClose();
                    }}
                    className="px-7 py-2 rounded-full bg-[#2596be] hover:bg-[#38bdf8] text-xs font-extrabold text-white shadow-lg shadow-[#2596be]/40 cursor-pointer"
                  >
                    {tx(language, "Done", "Selesai")}
                  </button>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setTempEditConfig(DEFAULT_EDIT_PLAYER_CONFIG)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] font-bold text-slate-300 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Right Edge Toggle Boxes: Camera (Screenshot), Lock, Side Gesture Bar */}
              <div className="flex flex-col items-center gap-3 shrink-0">
                <button
                  type="button"
                  data-sfx={tempEditConfig.showScreenshot ? 'toggleOff' : 'toggleOn'}
                  onClick={() => setTempEditConfig((p) => ({ ...p, showScreenshot: !p.showScreenshot }))}
                  className={`relative w-11 h-11 rounded-xl border border-dashed flex items-center justify-center cursor-pointer ${
                    tempEditConfig.showScreenshot ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span className="absolute -top-2 -right-2">{renderCheckBadge(tempEditConfig.showScreenshot)}</span>
                </button>

                <button
                  type="button"
                  data-sfx={tempEditConfig.showLock ? 'toggleOff' : 'toggleOn'}
                  onClick={() => setTempEditConfig((p) => ({ ...p, showLock: !p.showLock }))}
                  className={`relative w-11 h-11 rounded-xl border border-dashed flex items-center justify-center cursor-pointer ${
                    tempEditConfig.showLock ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  <span className="absolute -top-2 -right-2">{renderCheckBadge(tempEditConfig.showLock)}</span>
                </button>

                <button
                  type="button"
                  data-sfx={tempEditConfig.showSideGestureBar ? 'toggleOff' : 'toggleOn'}
                  onClick={() =>
                    setTempEditConfig((p) => ({ ...p, showSideGestureBar: !p.showSideGestureBar }))
                  }
                  className={`relative w-11 h-16 rounded-xl border border-dashed flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    tempEditConfig.showSideGestureBar
                      ? 'border-white/50 bg-white/15 text-white'
                      : 'border-white/20 bg-white/5 text-slate-500'
                  }`}
                >
                  <span className="w-1.5 h-8 rounded-full bg-[#38bdf8]/80" />
                  <span className="absolute -top-2 -right-2">
                    {renderCheckBadge(tempEditConfig.showSideGestureBar)}
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Scrub & Action Toggles Preview */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                <span>00:00</span>
                <div className="flex-1 h-1 rounded-full bg-white/25" />
                <span>00:00</span>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5 fill-white text-white" />
                  <SkipForward className="w-4 h-4 fill-white text-white" />

                  <button
                    type="button"
                    data-sfx={tempEditConfig.showDanmu ? 'toggleOff' : 'toggleOn'}
                    onClick={() => setTempEditConfig((p) => ({ ...p, showDanmu: !p.showDanmu }))}
                    className={`relative p-1.5 rounded-lg border border-dashed cursor-pointer ${
                      tempEditConfig.showDanmu ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                    }`}
                  >
                    <Tv className="w-4 h-4" />
                    <span className="absolute -top-2 -right-2">{renderCheckBadge(tempEditConfig.showDanmu)}</span>
                  </button>

                  <span className="px-4 py-1.5 rounded-full bg-white/25 text-slate-300 text-[11px] font-semibold">
                    {tx(language, "Send danmu", "Kirim danmu")}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {(
                    [
                      { key: 'showSubtitles', label: tx(language, "Subtitles", "Subtitle") },
                      { key: 'showEpisodes', label: tx(language, "Episodes", "Episode") },
                      { key: 'showSpeed', label: tx(language, "Speed", "Kecepatan") },
                      { key: 'showAudioFx', label: 'Kuro FX' },
                      { key: 'showQuality', label: tx(language, "Resolution", "Resolusi") },
                    ] as const
                  ).map((btn) => {
                    const active = tempEditConfig[btn.key];
                    return (
                      <button
                        key={btn.key}
                        type="button"
                        data-sfx={active ? 'toggleOff' : 'toggleOn'}
                        onClick={() => setTempEditConfig((p) => ({ ...p, [btn.key]: !p[btn.key] }))}
                        className={`relative px-3 py-1.5 rounded-lg border border-dashed text-[11px] font-bold cursor-pointer ${
                          active ? 'border-white/50 text-white' : 'border-white/20 text-slate-500'
                        }`}
                      >
                        <span>{btn.label}</span>
                        <span className="absolute -top-2 -right-2">{renderCheckBadge(active)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
