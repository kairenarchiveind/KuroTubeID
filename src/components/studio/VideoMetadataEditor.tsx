import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { storageService } from '../../services';
import { AnimatedExpandablePanel } from '../common/MotionPrimitives';
import {
  ChannelDoc,
  ChapterDoc,
  EndScreenElement,
  MoodId,
  PlaylistDoc,
  PreflightReportDoc,
  TrackDoc,
  VideoCardOverlay,
  VideoDoc,
  VideoQuality,
} from '../../types';
import { getLocalizedMoodLabel } from '../../services/moodService';
import { ZONES, getLocalizedZoneList, getZoneById } from '../../data/zones';
import { WORLD_LANGUAGES, getWorldLanguageLabel } from '../../data/worldLanguages';
import { useToastStore } from '../../store/useToastStore';
import { useDebounce } from '../../hooks/useDebounce';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { getLocaleUi, useT } from '../../i18n';
import {
  addVideoTrack,
  deleteVideoTrack,
  generateAiSubtitleTrackForVideo,
  getCreatorPlaylists,
  getVideoChapters,
  getVideoTracks,
  saveCreatorPlaylist,
  saveStudioVideoMetadata,
  saveVideoChapters,
  saveVideoOverlays,
  searchCreatorChannels,
} from '../../services/studioService';
import {
  computePreflightFingerprint,
  evaluatePublishGate,
  getPreflightReport,
} from '../../services/preflightQaService';
import {
  ChapterIcon,
  SubtitlesIcon,
  CardOverlayIcon,
  DubbingIcon,
  VideoTracksIcon,
} from '../icons/KuroIcons';
import {
  ActiveDetailSheet,
  AudienceSheet,
  AttributesSheet,
  ChaptersSheet,
  CommunitySheet,
  DescriptionSheet,
  LocationZoneSheet,
  OverlaysSheet,
  PaidPromotionSheet,
  PlaylistSheet,
  StudioSheetModal,
  TRACK_LANGUAGES,
  ThumbnailSheet,
  ThumbnailTranslationSheet,
  TracksSheet,
  VisibilitySheet,
} from './StudioDetailSheets';
import { XRayAuthoringSheet } from './XRayAuthoringSheet';
import { PreflightQaPanel } from './PreflightQaPanel';
import { AbTestingPanel } from './AbTestingPanel';
import {
  AlignLeft,
  ArrowLeft,
  AtSign,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  EyeOff,
  FlaskConical,
  GitBranch,
  Globe,
  Languages,
  Link2,
  MapPin,
  MessageSquare,
  Pencil,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { InteractiveEventsEditor } from './InteractiveEventsEditor';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { soundManager } from '../../services/soundManager';

interface CandidateThumb {
  timeSec: number;
  label: string;
  blob: Blob;
}

interface VideoMetadataEditorProps {
  video: VideoDoc;
  candidateThumbs?: CandidateThumb[];
  allCreatorVideos: VideoDoc[];
  creatorDisplayName?: string;
  creatorHandle?: string;
  creatorAvatarUrl?: string;
  onBack?: () => void;
  onSaved: (updated: VideoDoc) => void;
}

const DRAFT_PREFIX = 'kurotube_studio_draft_v2_';

const WORLD_CODE_SET = new Set(WORLD_LANGUAGES.map((l) => l.code.toLowerCase()));

function inferLangFromFilename(fileName: string, fallbackCode: string): string {
  const stem = fileName.replace(/\.[^/.]+$/, '').toLowerCase();
  const tokens = stem.split(/[\s._\-()[\]]+/).filter(Boolean);
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    if (WORLD_CODE_SET.has(tokens[i])) {
      return tokens[i];
    }
  }
  return fallbackCode;
}

function formatLangCodesSummary(codes: string[], maxVisible = 4): string {
  const upper = codes.map((c) => c.toUpperCase());
  if (upper.length <= maxVisible) return upper.join(', ');
  return `${upper.slice(0, maxVisible).join(', ')}, +${upper.length - maxVisible}`;
}

const PlaylistPlusSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 6h13" />
    <path d="M3 11h13" />
    <path d="M3 16h8" />
    <path d="M17 13v6" />
    <path d="M14 16h6" />
  </svg>
);

const PaidPromoCoinHandSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="13" cy="8" r="5" />
    <path d="M13 5.5v5" />
    <path d="M14.5 6.8c-.4-.3-.9-.5-1.5-.5-.9 0-1.5.4-1.5 1s.6 1 1.5 1.1c.9.1 1.5.5 1.5 1.1s-.6 1-1.5 1c-.6 0-1.2-.2-1.6-.5" />
    <path d="M3 17.5h4.5c1.1 0 2 .3 2.9.9l2.6 1.6h4.2c1 0 1.8-.8 1.8-1.8 0-.7-.4-1.3-1-1.6l-3.6-1.6H9.5" />
  </svg>
);

const AttributesDocCheckSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 3h9l4 4v5" />
    <path d="M14 3v4h4" />
    <path d="M6 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
    <path d="M8 10h6" />
    <path d="M8 14h4" />
    <path d="m14.5 18.5 2 2 4-4" />
  </svg>
);

export const VideoMetadataEditor: React.FC<VideoMetadataEditorProps> = ({
  video,
  candidateThumbs = [],
  allCreatorVideos,
  creatorDisplayName,
  creatorHandle,
  creatorAvatarUrl,
  onBack,
  onSaved,
}) => {
  const { language: appLanguage, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const resolvedThumb = useMediaUrl(video.thumbnailUrl);
  const resolvedAvatar = useMediaUrl(creatorAvatarUrl || video.channelAvatar);
  const titleInputRef = useRef<HTMLTextAreaElement>(null);

  const [title, setTitle] = useState(video.title);
  const [description, setDescription] = useState(video.description || '');
  const [tagsText, setTagsText] = useState((video.tags || []).join(', '));
  const [zone, setZone] = useState(video.zone || ZONES[0]?.id || 'anime');
  const [location, setLocation] = useState(video.location || '');
  const [language, setLanguage] = useState(video.language || 'id');
  const [license, setLicense] = useState<'standard' | 'cc-by' | 'original'>(video.license || 'standard');
  const [visibility, setVisibility] = useState<VideoDoc['visibility']>(video.visibility || 'unlisted');
  const [scheduledAt, setScheduledAt] = useState(() => {
    if (video.scheduledAt) return video.scheduledAt.slice(0, 16);
    const soon = new Date(Date.now() + 3600_000);
    return new Date(soon.getTime() - soon.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [isPremiere, setIsPremiere] = useState(Boolean(video.isPremiere));
  const [isMadeForKids, setIsMadeForKids] = useState(Boolean(video.isMadeForKids));
  const [isAgeRestricted, setIsAgeRestricted] = useState(Boolean(video.isAgeRestricted));
  const [paidPromotion, setPaidPromotion] = useState(Boolean(video.paidPromotion));
  const [paidPromotionBrand, setPaidPromotionBrand] = useState(video.paidPromotionBrand || '');
  const [allowCollaboration, setAllowCollaboration] = useState(video.allowCollaboration !== false);
  const [allowComments, setAllowComments] = useState(video.allowComments !== false);
  const [allowRemix, setAllowRemix] = useState(video.allowRemix !== false);
  const [allowDuets, setAllowDuets] = useState(Boolean(video.allowDuets));
  const [allowDanmaku, setAllowDanmaku] = useState(video.allowDanmaku !== false);
  const [allowDislikes, setAllowDislikes] = useState(video.allowDislikes !== false);
  const [allowClipping, setAllowClipping] = useState(video.allowClipping !== false);
  const [allowCapture, setAllowCapture] = useState(video.allowCapture !== false);
  const [allowEmbeds, setAllowEmbeds] = useState(video.allowEmbeds !== false);
  const [contributionsDisabled, setContributionsDisabled] = useState(Boolean(video.contributionsDisabled));
  const [timelineReactionsDisabled, setTimelineReactionsDisabled] = useState(Boolean(video.timelineReactionsDisabled));
  const [showInteractiveEditor, setShowInteractiveEditor] = useState(false);
  const [usesAiContent, setUsesAiContent] = useState(Boolean(video.usesAiContent));
  const [mood, setMood] = useState<MoodId | undefined>(video.mood);
  const [spoilerHeavy, setSpoilerHeavy] = useState(Boolean(video.spoilerHeavy));
  const [isStudyFriendly, setIsStudyFriendly] = useState(Boolean(video.isStudyFriendly));
  const [mentionedChannels, setMentionedChannels] = useState<string[]>(video.mentionedChannels || []);

  // @mention autocomplete state
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionStartIndex, setMentionStartIndex] = useState<number>(-1);
  const [mentionResults, setMentionResults] = useState<ChannelDoc[]>([]);
  const [mentionLoading, setMentionLoading] = useState(false);

  const [customThumbBlob, setCustomThumbBlob] = useState<Blob | null>(null);
  const [customThumbPreview, setCustomThumbPreview] = useState<string>('');
  const [localizedThumbBlobs, setLocalizedThumbBlobs] = useState<Record<string, Blob>>({});
  const [localizedThumbPreviews, setLocalizedThumbPreviews] = useState<Record<string, string>>({});
  const [removedLocalizedThumbLangs, setRemovedLocalizedThumbLangs] = useState<string[]>([]);
  const [chapters, setChapters] = useState<ChapterDoc[]>([]);
  const [tracks, setTracks] = useState<TrackDoc[]>([]);
  const [endScreens, setEndScreens] = useState<EndScreenElement[]>(video.endScreens || []);
  const [videoCards, setVideoCards] = useState<VideoCardOverlay[]>(video.videoCards || []);

  // Playlists attachment state
  const [playlists, setPlaylists] = useState<PlaylistDoc[]>([]);
  const [selectedPlaylistIds, setSelectedPlaylistIds] = useState<string[]>([]);
  const [playlistsLoading, setPlaylistsLoading] = useState(false);

  // Track creation inputs
  const [audioLang, setAudioLang] = useState('id');
  const [audioLabel, setAudioLabel] = useState(() => t('Indonesian Dubbing', 'Dubbing Indonesia'));
  const [audioRole, setAudioRole] = useState<'standard' | 'audio_description'>('standard');
  const [audioSyncOffsetMs, setAudioSyncOffsetMs] = useState(0);
  const [audioIsInstrumental, setAudioIsInstrumental] = useState(false);
  const [altVideoLang, setAltVideoLang] = useState('ja');
  const [altVideoQuality, setAltVideoQuality] = useState<VideoQuality>('720p');
  const [altVideoLabel, setAltVideoLabel] = useState(() => t('Dubbed / Alternative Version', 'Versi Dubbing / Alternatif'));
  const [altVideoRole, setAltVideoRole] = useState<'standard' | 'sign_language'>('standard');
  const [altVideoSyncOffsetMs, setAltVideoSyncOffsetMs] = useState(0);
  const [subLang, setSubLang] = useState('id');
  const [subLabel, setSubLabel] = useState('Bahasa Indonesia');
  const [subRole, setSubRole] = useState<'standard' | 'sdh'>('standard');
  const [aiSubLang, setAiSubLang] = useState('en');
  const [lyricsLang, setLyricsLang] = useState('ja');
  const [lyricsLabel, setLyricsLabel] = useState(() => t('Lyrics (Japanese)', 'Lirik (Japanese)'));

  // UI state
  const [activeSheet, setActiveSheet] = useState<ActiveDetailSheet>(null);
  const [tracksInitialTab, setTracksInitialTab] = useState<'subtitle' | 'lyrics' | 'audio' | 'video'>('subtitle');
  const [showMoreRows, setShowMoreRows] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isBusyTrack, setIsBusyTrack] = useState(false);
  const [draftStatus, setDraftStatus] = useState<'saved' | 'idle'>('idle');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preflightReport, setPreflightReport] = useState<PreflightReportDoc | null>(null);

  const candidateUrls = useMemo(
    () =>
      candidateThumbs.map((c) => ({
        ...c,
        objectUrl: URL.createObjectURL(c.blob),
      })),
    [candidateThumbs]
  );

  useEffect(() => {
    return () => {
      candidateUrls.forEach((c) => URL.revokeObjectURL(c.objectUrl));
    };
  }, [candidateUrls]);

  useEffect(() => {
    return () => {
      if (customThumbPreview) URL.revokeObjectURL(customThumbPreview);
    };
  }, [customThumbPreview]);

  useEffect(() => {
    return () => {
      Object.values(localizedThumbPreviews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [localizedThumbPreviews]);

  useEffect(() => {
    setTitle(video.title);
    setDescription(video.description || '');
    setTagsText((video.tags || []).join(', '));
    setZone(video.zone || ZONES[0]?.id || 'anime');
    setLocation(video.location || '');
    setLanguage(video.language || 'id');
    setLicense(video.license || 'standard');
    setVisibility(video.visibility || 'unlisted');
    setIsPremiere(Boolean(video.isPremiere));
    setIsMadeForKids(Boolean(video.isMadeForKids));
    setIsAgeRestricted(Boolean(video.isAgeRestricted));
    setPaidPromotion(Boolean(video.paidPromotion));
    setPaidPromotionBrand(video.paidPromotionBrand || '');
    setAllowCollaboration(video.allowCollaboration !== false);
    setAllowComments(video.allowComments !== false);
    setAllowRemix(video.allowRemix !== false);
    setAllowDuets(Boolean(video.allowDuets));
    setAllowDanmaku(video.allowDanmaku !== false);
    setAllowDislikes(video.allowDislikes !== false);
    setAllowClipping(video.allowClipping !== false);
    setAllowCapture(video.allowCapture !== false);
    setAllowEmbeds(video.allowEmbeds !== false);
    setContributionsDisabled(Boolean(video.contributionsDisabled));
    setTimelineReactionsDisabled(Boolean(video.timelineReactionsDisabled));
    setUsesAiContent(Boolean(video.usesAiContent));
    setIsStudyFriendly(Boolean(video.isStudyFriendly));
    setMentionedChannels(video.mentionedChannels || []);
    setEndScreens(video.endScreens || []);
    setVideoCards(video.videoCards || []);
    setCustomThumbBlob(null);
    setCustomThumbPreview('');
    setLocalizedThumbBlobs({});
    setLocalizedThumbPreviews({});
    setRemovedLocalizedThumbLangs([]);
    setValidationError(null);
    setMentionQuery(null);

    try {
      const raw = localStorage.getItem(`${DRAFT_PREFIX}${video.id}`);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft && typeof draft.title === 'string' && draft.updatedAt > (video.updatedAt || '')) {
          setTitle(draft.title);
          setDescription(draft.description || '');
          setTagsText(draft.tagsText || '');
          if (typeof draft.location === 'string') setLocation(draft.location);
          setDraftStatus('saved');
        }
      }
    } catch {}

    let active = true;
    setPlaylistsLoading(true);
    Promise.all([
      getVideoChapters(video.id),
      getVideoTracks(video.id),
      getCreatorPlaylists(video.ownerUid).catch(() => [] as PlaylistDoc[]),
      getPreflightReport(video.id).catch(() => null),
    ]).then(([chs, trks, pls, qaRep]) => {
      if (!active) return;
      setChapters(chs);
      setTracks(trks);
      setPlaylists(pls);
      setPreflightReport(qaRep);
      setSelectedPlaylistIds(
        pls.filter((p) => (p.videoIds || []).includes(video.id)).map((p) => p.id)
      );
      setPlaylistsLoading(false);
    }).catch(() => {
      if (active) setPlaylistsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [video]);

  const currentPreflightFingerprint = useMemo(
    () =>
      computePreflightFingerprint({
        videoId: video.id,
        videoUrl: video.videoUrl,
        title,
        thumbnailUrl: video.thumbnailUrl,
        customThumbBlob,
        tracks,
        isShort: video.type === 'short',
      }),
    [video.id, video.videoUrl, video.thumbnailUrl, video.type, title, customThumbBlob, tracks]
  );

  const publishGate = useMemo(
    () => evaluatePublishGate(preflightReport, currentPreflightFingerprint, visibility),
    [preflightReport, currentPreflightFingerprint, visibility]
  );

  const draftPayload = useMemo(
    () => ({
      title,
      description,
      tagsText,
      zone,
      location,
      visibility,
      updatedAt: new Date().toISOString(),
    }),
    [title, description, tagsText, zone, location, visibility]
  );
  const debouncedDraft = useDebounce(draftPayload, 600);

  useEffect(() => {
    try {
      localStorage.setItem(`${DRAFT_PREFIX}${video.id}`, JSON.stringify(debouncedDraft));
      setDraftStatus('saved');
    } catch {}
  }, [debouncedDraft, video.id]);

  // Search channels when @mention token is active
  const debouncedMention = useDebounce(mentionQuery, 150);
  useEffect(() => {
    if (debouncedMention === null) {
      setMentionResults([]);
      return;
    }
    let active = true;
    setMentionLoading(true);
    searchCreatorChannels(debouncedMention)
      .then((res) => {
        if (active) setMentionResults(res);
      })
      .catch(() => {
        if (active) setMentionResults([]);
      })
      .finally(() => {
        if (active) setMentionLoading(false);
      });
    return () => {
      active = false;
    };
  }, [debouncedMention]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const nextVal = e.target.value.slice(0, 100);
    setTitle(nextVal);
    if (validationError) setValidationError(null);

    const cursor = e.target.selectionStart ?? nextVal.length;
    const beforeCursor = nextVal.slice(0, cursor);
    const match = beforeCursor.match(/(^|\s)@([a-zA-Z0-9_.-]{0,30})$/);
    if (match) {
      const tokenOffset = beforeCursor.lastIndexOf('@');
      setMentionStartIndex(tokenOffset);
      setMentionQuery(match[2]);
    } else {
      setMentionStartIndex(-1);
      setMentionQuery(null);
    }
  };

  const handleSelectMentionChannel = (ch: ChannelDoc) => {
    const cleanHandle = ch.handle.startsWith('@') ? ch.handle : `@${ch.handle}`;
    const cursor = titleInputRef.current?.selectionStart ?? title.length;
    const startIdx = mentionStartIndex >= 0 ? mentionStartIndex : title.lastIndexOf('@');
    let nextTitle = title;
    if (startIdx >= 0) {
      const before = title.slice(0, startIdx);
      const after = title.slice(cursor);
      nextTitle = `${before}${cleanHandle} ${after}`.slice(0, 100);
    } else {
      nextTitle = `${title} ${cleanHandle} `.trimStart().slice(0, 100);
    }

    setTitle(nextTitle);
    setMentionedChannels((prev) => Array.from(new Set([...prev, cleanHandle])));
    setMentionQuery(null);
    setMentionStartIndex(-1);
    requestAnimationFrame(() => titleInputRef.current?.focus());
  };

  const handleSelectCandidateThumb = (blob: Blob) => {
    if (customThumbPreview) URL.revokeObjectURL(customThumbPreview);
    setCustomThumbBlob(blob);
    setCustomThumbPreview(URL.createObjectURL(blob));
  };

  const handleCustomThumbFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast(t('Select an image file (PNG/JPG/WebP) for the thumbnail.', 'Pilih berkas gambar (PNG/JPG/WebP) untuk thumbnail.'), 'error');
      return;
    }
    try {
      const compressed = await storageService.compressImage(file, 1280, 720, 0.85);
      handleSelectCandidateThumb(compressed);
    } catch {
      handleSelectCandidateThumb(file);
    }
  };

  const handleUploadLocalizedThumb = async (langCode: string, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast(t('Select an image file (PNG/JPG/WebP) for thumbnail translation.', 'Pilih berkas gambar (PNG/JPG/WebP) untuk terjemahan thumbnail.'), 'error');
      return;
    }
    let processed: Blob = file;
    try {
      processed = await storageService.compressImage(file, 1280, 720, 0.85);
    } catch {}
    const nextUrl = URL.createObjectURL(processed);
    setLocalizedThumbBlobs((prev) => ({ ...prev, [langCode]: processed }));
    setLocalizedThumbPreviews((prev) => {
      if (prev[langCode]) URL.revokeObjectURL(prev[langCode]);
      return { ...prev, [langCode]: nextUrl };
    });
    setRemovedLocalizedThumbLangs((prev) => prev.filter((c) => c !== langCode));
    addToast(
      tf("languageThumbnailReadyToSave", "Thumbnail bahasa ({langCode}) siap disimpan", { langCode: langCode.toUpperCase() }),
      'success'
    );
  };

  const handleUploadMultipleLangThumbs = (defaultLangCode: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    let addedCount = 0;
    const nextBlobs: Record<string, Blob> = {};
    const nextPreviews: Record<string, string> = {};
    const addedCodes: string[] = [];

    for (let i = 0; i < files.length; i += 1) {
      const f = files[i];
      if (!f) continue;
      const detected = inferLangFromFilename(f.name, defaultLangCode);
      const langCode = nextBlobs[detected]
        ? WORLD_LANGUAGES[i % WORLD_LANGUAGES.length]?.code || detected
        : detected;
      nextBlobs[langCode] = f;
      nextPreviews[langCode] = URL.createObjectURL(f);
      addedCodes.push(langCode);
      addedCount += 1;
    }

    if (addedCount === 0) return;
    setLocalizedThumbBlobs((prev) => ({ ...prev, ...nextBlobs }));
    setLocalizedThumbPreviews((prev) => {
      const merged = { ...prev };
      for (const [code, url] of Object.entries(nextPreviews)) {
        if (merged[code]) URL.revokeObjectURL(merged[code]);
        merged[code] = url;
      }
      return merged;
    });
    setRemovedLocalizedThumbLangs((prev) => prev.filter((c) => !addedCodes.includes(c)));
    addToast(
      tf("languageThumbnailsReadyToSave", "{addedCount} thumbnail bahasa siap disimpan", { addedCount }),
      'success'
    );
  };

  const handleRemoveLocalizedThumb = (langCode: string) => {
    setLocalizedThumbBlobs((prev) => {
      const copy = { ...prev };
      delete copy[langCode];
      return copy;
    });
    setLocalizedThumbPreviews((prev) => {
      const copy = { ...prev };
      if (copy[langCode]) URL.revokeObjectURL(copy[langCode]);
      delete copy[langCode];
      return copy;
    });
    setRemovedLocalizedThumbLangs((prev) =>
      prev.includes(langCode) ? prev : [...prev, langCode]
    );
    addToast(
      tf("thumbnailTranslationRemoved", "Terjemahan thumbnail ({langCode}) dihapus", { langCode: langCode.toUpperCase() }),
      'info'
    );
  };

  const syncVideoPlaylists = useCallback(
    async (targetVideoId: string) => {
      for (const pl of playlists) {
        const currentlyHas = (pl.videoIds || []).includes(targetVideoId);
        const shouldHave = selectedPlaylistIds.includes(pl.id);
        if (currentlyHas === shouldHave) continue;
        const nextIds = shouldHave
          ? Array.from(new Set([...(pl.videoIds || []), targetVideoId]))
          : (pl.videoIds || []).filter((id) => id !== targetVideoId);
        await saveCreatorPlaylist({
          id: pl.id,
          title: pl.title,
          description: pl.description,
          visibility: pl.visibility,
          videoIds: nextIds,
        });
      }
    },
    [playlists, selectedPlaylistIds]
  );

  const handleCreateInlinePlaylist = async (
    plTitle: string,
    plVis: PlaylistDoc['visibility']
  ) => {
    try {
      const created = await saveCreatorPlaylist({
        title: plTitle,
        visibility: plVis,
        videoIds: [video.id],
      });
      setPlaylists((prev) => [created, ...prev]);
      setSelectedPlaylistIds((prev) => Array.from(new Set([...prev, created.id])));
      soundManager.playConfirm();
      addToast(tf("playlistCreated", "Playlist \"{title}\" dibuat", { title: created.title }), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to create playlist.', 'Gagal membuat playlist.'), 'error');
    }
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setValidationError(t('Video title is required.', 'Judul video wajib diisi.'));
      titleInputRef.current?.focus();
      return;
    }
    if (cleanTitle.length > 100) {
      setValidationError(t('Video title must be 100 characters or fewer.', 'Judul video maksimal 100 karakter.'));
      return;
    }
    if (visibility === 'scheduled') {
      const schedDate = new Date(scheduledAt);
      if (Number.isNaN(schedDate.getTime())) {
        setValidationError(t('Select a valid scheduled broadcast time.', 'Pilih waktu jadwal penayangan yang valid.'));
        return;
      }
    }

    if (!publishGate.allowed) {
      setValidationError(publishGate.reason);
      addToast(publishGate.reason, 'error');
      setActiveSheet('preflight_qa');
      return;
    }

    setValidationError(null);
    setIsSaving(true);
    try {
      const parsedTags = tagsText
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 20);

      const inlineMentions = Array.from(
        new Set([
          ...mentionedChannels,
          ...(cleanTitle.match(/@[a-zA-Z0-9_.-]+/g) || []),
        ])
      );

      await saveVideoChapters(video.id, chapters);
      await saveVideoOverlays(video.id, endScreens, videoCards);
      await syncVideoPlaylists(video.id);
      const updated = await saveStudioVideoMetadata(video.id, {
        title: cleanTitle,
        description: description.trim(),
        tags: parsedTags,
        zone,
        location: location.trim(),
        language,
        license,
        visibility,
        scheduledAt: visibility === 'scheduled' ? new Date(scheduledAt).toISOString() : undefined,
        isPremiere: visibility === 'scheduled' ? isPremiere : false,
        isMadeForKids,
        isAgeRestricted,
        paidPromotion,
        paidPromotionBrand: paidPromotion ? paidPromotionBrand.trim() : '',
        allowCollaboration,
        allowComments,
        allowRemix,
        allowDuets,
        allowDanmaku,
        allowDislikes,
        allowClipping,
        allowCapture,
        allowEmbeds,
        contributionsDisabled,
        timelineReactionsDisabled,
        usesAiContent,
        mood,
        spoilerHeavy,
        isStudyFriendly,
        mentionedChannels: inlineMentions,
        customThumbBlob,
        localizedThumbBlobs,
        removedLocalizedThumbLangs,
      });

      try {
        localStorage.removeItem(`${DRAFT_PREFIX}${video.id}`);
      } catch {}
      setCustomThumbBlob(null);
      setLocalizedThumbBlobs({});
      setRemovedLocalizedThumbLangs([]);
      soundManager.playConfirm();
      onSaved(updated);
      addToast(t('Video details uploaded & saved', 'Detail video berhasil diunggah & disimpan'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to save video changes.', 'Gagal menyimpan perubahan video.'), 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadTrackFile = async (
    type: 'audio' | 'video' | 'subtitle' | 'lyrics',
    file: File | undefined
  ) => {
    if (!file || isBusyTrack) return;
    setIsBusyTrack(true);
    try {
      const created = await addVideoTrack({
        videoId: video.id,
        type,
        accessibilityRole:
          type === 'audio'
            ? audioRole
            : type === 'video'
              ? altVideoRole
              : type === 'subtitle'
                ? subRole
                : 'standard',
        language:
          type === 'audio'
            ? audioLang
            : type === 'subtitle'
            ? subLang
            : type === 'lyrics'
            ? lyricsLang
            : altVideoLang,
        label:
          type === 'audio'
            ? audioLabel
            : type === 'subtitle'
            ? subLabel
            : type === 'lyrics'
            ? lyricsLabel
            : `${altVideoLabel} (${altVideoQuality})`,
        file,
        quality: type === 'video' ? altVideoQuality : undefined,
        syncOffsetMs:
          type === 'audio'
            ? audioSyncOffsetMs
            : type === 'video'
              ? altVideoSyncOffsetMs
              : undefined,
        isInstrumental: type === 'audio' ? audioIsInstrumental : undefined,
      });
      setTracks((prev) => [...prev, created]);
      soundManager.playConfirm();
      addToast(
        tf("trackAdded", "Track {type} \"{label}\" berhasil ditambahkan", { type, label: created.label }),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to upload track.', 'Gagal mengunggah track.'), 'error');
    } finally {
      setIsBusyTrack(false);
    }
  };

  const handleSaveLyricsText = async (lang: string, label: string, rawText: string) => {
    if (isBusyTrack) return;
    setIsBusyTrack(true);
    try {
      const created = await addVideoTrack({
        videoId: video.id,
        type: 'lyrics',
        language: lang,
        label,
        textContent: rawText,
      });
      setTracks((prev) => [...prev, created]);
      soundManager.playConfirm();
      addToast(
        tf("lyricsTrackSaved", "Track lirik \"{label}\" berhasil disimpan!", { label: created.label }),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to save lyrics.', 'Gagal menyimpan lirik.'), 'error');
    } finally {
      setIsBusyTrack(false);
    }
  };

  const handleUploadTrackFiles = async (
    type: 'audio' | 'video' | 'subtitle' | 'lyrics',
    files: FileList | null
  ) => {
    if (!files || files.length === 0 || isBusyTrack) return;
    if (files.length === 1) {
      await handleUploadTrackFile(type, files[0]);
      return;
    }

    setIsBusyTrack(true);
    const createdList: TrackDoc[] = [];
    const fallbackLang = type === 'audio' ? audioLang : type === 'subtitle' ? subLang : altVideoLang;
    try {
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        if (!file) continue;
        const detectedLang = inferLangFromFilename(file.name, fallbackLang);
        const langDisplay = getWorldLanguageLabel(detectedLang);
        const autoLabel =
          type === 'audio'
            ? audioRole === 'audio_description'
              ? tf("audioDescription", "Deskripsi Audio {langDisplay}", { langDisplay })
              : tf("dubbing", "Dubbing {value1}", { value1: langDisplay })
            : type === 'subtitle'
            ? subRole === 'sdh'
              ? `${langDisplay} (SDH)`
              : langDisplay
            : altVideoRole === 'sign_language'
            ? tf("signLanguage", "Bahasa Isyarat {langDisplay}", { langDisplay })
            : `${tf("version", "Versi {value1}", { value1: langDisplay })} (${altVideoQuality})`;
        const created = await addVideoTrack({
          videoId: video.id,
          type,
          accessibilityRole:
            type === 'audio'
              ? audioRole
              : type === 'video'
                ? altVideoRole
                : type === 'subtitle'
                  ? subRole
                  : 'standard',
          language: detectedLang,
          label: autoLabel,
          file,
          quality: type === 'video' ? altVideoQuality : undefined,
          syncOffsetMs:
            type === 'audio'
              ? audioSyncOffsetMs
              : type === 'video'
                ? altVideoSyncOffsetMs
                : undefined,
        });
        createdList.push(created);
      }
      if (createdList.length > 0) {
        setTracks((prev) => [...prev, ...createdList]);
        soundManager.playConfirm();
        addToast(
          tf("multiLanguageTracksAdded", "{createdListCount} track {type} multi-bahasa berhasil ditambahkan", { createdListCount: createdList.length, type }),
          'success'
        );
      }
    } catch (err: any) {
      if (createdList.length > 0) {
        setTracks((prev) => [...prev, ...createdList]);
      }
      addToast(err?.message || t('Some tracks failed to upload.', 'Sebagian track gagal diunggah.'), 'error');
    } finally {
      setIsBusyTrack(false);
    }
  };

  const handleGenerateAiSubtitles = async () => {
    if (isBusyTrack) return;
    setIsBusyTrack(true);
    try {
      const langInfo =
        TRACK_LANGUAGES.find((l) => l.code === aiSubLang) || {
          code: aiSubLang,
          label: aiSubLang.toUpperCase(),
        };
      const created = await generateAiSubtitleTrackForVideo(
        video.id,
        langInfo.code,
        langInfo.label
      );
      setTracks((prev) => [...prev, created]);
      soundManager.playConfirm();
      addToast(
        tf("aiSubtitlesGenerated", "Subtitle AI ({label}) berhasil dibuat", { label: langInfo.label }),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to generate AI subtitles.', 'Gagal membuat subtitle AI.'), 'error');
    } finally {
      setIsBusyTrack(false);
    }
  };

  const handleDeleteTrack = async (trackId: string) => {
    try {
      await deleteVideoTrack(trackId);
      setTracks((prev) => prev.filter((trk) => trk.id !== trackId));
      soundManager.playCancel();
      addToast(t('Track removed', 'Track dihapus'), 'info');
    } catch (err: any) {
      addToast(err?.message || t('Failed to delete track.', 'Gagal menghapus track.'), 'error');
    }
  };

  const handleAddCard = () => {
    const fallbackTarget = allCreatorVideos.find((v) => v.id !== video.id) || video;
    setVideoCards((prev) => [
      ...prev,
      {
        id: `crd_${Date.now()}`,
        timeSec: Math.min(
          Math.max(2, Math.round((video.duration || 30) * 0.4)),
          Math.max(2, (video.duration || 30) - 5)
        ),
        durationSec: 8,
        type: 'video',
        targetId: fallbackTarget.id,
        title: fallbackTarget.title,
        teaserText: t('Watch related episode', 'Tonton juga episode terkait'),
      },
    ]);
  };

  const handleAddEndScreen = () => {
    const fallbackTarget = allCreatorVideos.find((v) => v.id !== video.id) || video;
    setEndScreens((prev) => [
      ...prev.slice(0, 3),
      {
        id: `end_${Date.now()}`,
        type: 'video',
        targetId: fallbackTarget.id,
        title: fallbackTarget.title,
        subtitle: fallbackTarget.channelName,
        thumbnailUrl: fallbackTarget.thumbnailUrl,
        startBeforeEndSec: 15,
      },
    ]);
  };

  const activeThumbSrc = customThumbPreview || resolvedThumb || video.thumbnailUrl;
  const displayCreatorName = creatorDisplayName || video.channelName || t('KuroTube Creator', 'Kreator KuroTube');
  const displayCreatorHandle =
    creatorHandle || video.channelHandle || `@${displayCreatorName.toLowerCase().replace(/\s+/g, '')}`;
  const activeZoneObj =
    getLocalizedZoneList(appLanguage).find((z) => z.id === zone.toLowerCase()) || getZoneById(zone);
  const parsedTagCount = tagsText
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean).length;

  const visibilitySummary = useMemo(() => {
    if (visibility === 'public') return t('Public', 'Publik');
    if (visibility === 'unlisted') return t('Unlisted', 'Tidak publik');
    if (visibility === 'scheduled') {
      const formatted = scheduledAt ? scheduledAt.replace('T', ' ') : t('Scheduled', 'Terjadwal');
      return isPremiere
        ? `Premiere • ${formatted}`
        : `${t('Scheduled', 'Terjadwal')} • ${formatted}`;
    }
    return t('Private', 'Pribadi');
  }, [visibility, scheduledAt, isPremiere, t]);

  const VisibilityIcon = useMemo(() => {
    if (visibility === 'public') return Globe;
    if (visibility === 'unlisted') return Link2;
    if (visibility === 'scheduled') return CalendarClock;
    return EyeOff;
  }, [visibility]);

  const visibilityIconColor = useMemo(() => {
    if (visibility === 'public') return 'text-emerald-400';
    if (visibility === 'scheduled') return 'text-sky-400';
    if (visibility === 'unlisted') return 'text-amber-300';
    return 'text-violet-400';
  }, [visibility]);

  const audienceSummary = isMadeForKids
    ? t('Yes, it is made for kids', 'Ya, video ini dibuat untuk anak-anak')
    : t('No, it is not made for kids', 'Tidak, video ini tidak dibuat untuk anak-anak');

  const playlistSummary = useMemo(() => {
    if (selectedPlaylistIds.length === 0) return null;
    const names = playlists
      .filter((p) => selectedPlaylistIds.includes(p.id))
      .map((p) => p.title);
    if (names.length === 1) return names[0];
    return tf("more", "{value1} (+{value2} lainnya)", { value1: names[0], value2: names.length - 1 });
  }, [playlists, selectedPlaylistIds, t]);

  const communitySummary = useMemo(() => {
    const anyEnabled =
      allowCollaboration ||
      allowComments ||
      allowDuets ||
      allowRemix ||
      allowClipping ||
      allowCapture;
    if (!anyEnabled) return t('All interactions disabled', 'Semua interaksi dinonaktifkan');
    return t('Manage Interactions & Collaboration', 'Kelola Interaksi & Kolaborasi');
  }, [allowCollaboration, allowComments, allowDuets, allowRemix, allowClipping, allowCapture, t]);

  const attributesSummary = useMemo(() => {
    const parts: string[] = [];
    if (mood) {
      parts.push(`${t('Mood', 'Mood')}: ${getLocalizedMoodLabel(mood, appLanguage) || mood}`);
    }
    if (spoilerHeavy) parts.push(t('Spoiler-Heavy Video', 'Video Penuh Spoiler'));
    if (isStudyFriendly) parts.push(t('Study Friendly', 'Ramah Belajar'));
    parts.push(usesAiContent ? t('AI content disclosed', 'Konten AI aktif') : t('AI disclosure', 'Penggunaan AI'));
    parts.push(parsedTagCount > 0 ? tf("tags", "Tag ({parsedTagCount})", { parsedTagCount }) : t('Tags', 'Tag'));
    return parts.join(' • ');
  }, [mood, spoilerHeavy, isStudyFriendly, usesAiContent, parsedTagCount, appLanguage, t]);

  const localizedThumbEntries = useMemo(() => {
    const map: Record<string, { src: string; isPending: boolean }> = {};
    const existing = video.localizedThumbnails || {};
    for (const [langCode, url] of Object.entries(existing)) {
      if (!removedLocalizedThumbLangs.includes(langCode) && url) {
        map[langCode] = { src: url, isPending: false };
      }
    }
    for (const [langCode, previewUrl] of Object.entries(localizedThumbPreviews)) {
      map[langCode] = { src: previewUrl, isPending: true };
    }
    return map;
  }, [video.localizedThumbnails, localizedThumbPreviews, removedLocalizedThumbLangs]);

  const subtitleTracksList = useMemo(
    () => tracks.filter((trk) => trk.type === 'subtitle'),
    [tracks]
  );
  const audioTracksList = useMemo(
    () => tracks.filter((trk) => trk.type === 'audio'),
    [tracks]
  );
  const videoTracksList = useMemo(
    () => tracks.filter((trk) => trk.type === 'video'),
    [tracks]
  );
  const localizedLangCodes = Object.keys(localizedThumbEntries);

  return (
    <form
      onSubmit={handleSaveAll}
      className="w-full min-w-0 font-['KuroFont'] bg-[#00040C] text-slate-100"
    >
      {/* Top Bar matching Reference ("<- Tambahkan detail") */}
      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-[#00040C]">
        <div className="flex items-center gap-3 min-w-0">
          {onBack && (
            <button
              type="button"
              data-sfx="navigation"
              onClick={onBack}
              aria-label={t('Back', 'Kembali')}
              className="min-w-[44px] min-h-[44px] -ml-1.5 inline-flex items-center justify-center rounded-full text-white hover:bg-[#141c2f] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h2 className="text-base sm:text-lg font-bold text-white truncate">
            {t('Add details', 'Tambahkan detail')}
          </h2>
        </div>

        {draftStatus === 'saved' && (
          <span className="text-[10px] font-semibold text-slate-400 shrink-0">
            {t('Draft saved', 'Draf tersimpan')}
          </span>
        )}
      </div>

      {/* Edge-to-Edge Full-Bleed 16:9 Media Preview Hero */}
      <div className="relative aspect-video w-full bg-[#060911]">
        {activeThumbSrc ? (
          <img
            src={activeThumbSrc}
            alt={title || video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
            <img src="./KuroCon.png" alt="" decoding="sync" className="w-10 h-10 object-contain opacity-80" />
            <span>{t('Video Preview', 'Pratinjau Video')}</span>
          </div>
        )}

        {/* Top-left floating circular Pencil Edit Thumbnail button */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('thumbnail')}
          aria-label={t('Edit video thumbnail', 'Edit thumbnail video')}
          title={t('Edit video thumbnail', 'Edit thumbnail video')}
          className="absolute top-3 left-3 w-11 h-11 rounded-full bg-black/70 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <Pencil className="w-4 h-4" />
        </button>

        {/* Subtle Bottom-Right Duration Pill */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
          {video.type === 'short' && (
            <span className="px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-pink-300 uppercase">
              Shorts
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono font-semibold text-white">
            {video.durationFormatted || formatDurationSec(video.duration || 0)}
          </span>
        </div>
      </div>

      {/* Creator Identity Row */}
      <div className="px-4 py-3 border-b border-[#182133] flex items-center gap-3">
        <div className="w-9 h-9 rounded-full overflow-hidden bg-[#182235] flex items-center justify-center shrink-0">
          {resolvedAvatar ? (
            <img
              src={resolvedAvatar}
              alt={displayCreatorName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xs font-bold text-white">
              {displayCreatorName.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-sm font-semibold text-white truncate">
              {displayCreatorName}
            </span>
            {video.isVerified && (
              <BadgeCheck className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
            )}
          </div>
          <div className="text-xs text-slate-400 truncate">
            {displayCreatorHandle}
          </div>
        </div>
      </div>

      {/* Borderless Multiline Title Input + Interactive @channel Mention Picker */}
      <div className="relative px-4 py-3.5 border-b border-[#182133] space-y-1.5">
        <label htmlFor="meta-title" className="sr-only">
          {t('Create a title (type @ to mention a channel)', 'Buat judul (ketik @ untuk menyebutkan channel)')}
        </label>
        <textarea
          ref={titleInputRef}
          id="meta-title"
          rows={2}
          maxLength={100}
          value={title}
          onChange={handleTitleChange}
          placeholder={t('Create a title (type @ to mention a channel)', 'Buat judul (ketik @ untuk menyebutkan channel)')}
          className="w-full bg-transparent text-[15px] font-normal text-white placeholder:text-slate-400 outline-none resize-none leading-snug"
        />

        {/* @ Mention Autocomplete Menu */}
        <AnimatedExpandablePanel isOpen={mentionQuery !== null}>
          <div className="rounded-2xl bg-[#0c1220] border border-[#24324a] overflow-hidden divide-y divide-[#182133]">
            <div className="px-3 py-2 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <AtSign className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{t('Mention channel', 'Sebutkan channel')} {mentionQuery ? `"@${mentionQuery}"` : ''}</span>
              </span>
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setMentionQuery(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
            {mentionLoading ? (
              <div className="px-3 py-3 text-xs text-slate-400">{t('Searching channels...', 'Mencari channel...')}</div>
            ) : mentionResults.length === 0 ? (
              <div className="px-3 py-3 text-xs text-slate-400">
                {t('No matching channels found.', 'Tidak ada channel yang cocok.')}
              </div>
            ) : (
              <div className="max-h-44 overflow-y-auto divide-y divide-[#182133]">
                {mentionResults.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    data-sfx="confirm"
                    onClick={() => handleSelectMentionChannel(ch)}
                    className="w-full px-3 py-2.5 flex items-center gap-2.5 text-left hover:bg-[#141d2e] transition-colors cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#1a253a] overflow-hidden shrink-0 flex items-center justify-center text-[11px] font-bold text-white">
                      {ch.avatarUrl ? (
                        <img src={ch.avatarUrl} alt={ch.title} className="w-full h-full object-cover" />
                      ) : (
                        ch.title.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">{ch.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">{ch.handle}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </AnimatedExpandablePanel>

        <div className="flex items-center justify-between gap-2">
          {validationError ? (
            <span role="alert" className="text-[11px] font-semibold text-rose-400">
              {validationError}
            </span>
          ) : (
            <span className="text-[11px] text-slate-500">
              {mentionedChannels.length > 0
                ? tf("mentioning", "Menyebutkan {value1}", { value1: mentionedChannels.join(', ') })
                : ''}
            </span>
          )}
          <span className="text-[11px] font-mono text-slate-400 shrink-0">
            {title.length}/100
          </span>
        </div>
      </div>

      {/* Hairline-Divided Setting Rows matching Screenshot_20261118-161632_YouTube.png */}
      <div className="divide-y divide-[#182133]">
        {/* 1. Visibilitas */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('visibility')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <VisibilityIcon className={`w-5 h-5 ${visibilityIconColor} shrink-0`} />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Visibility', 'Visibilitas')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {visibilitySummary}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 2. Audiens */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('audience')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Users className="w-5 h-5 text-cyan-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Audience', 'Audiens')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {audienceSummary}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 3. Tambahkan deskripsi */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('description')}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <AlignLeft className="w-5 h-5 text-indigo-400 shrink-0" />
          <div className="flex-1 min-w-0">
            {description.trim() ? (
              <>
                <div className="text-[11px] text-slate-400 leading-tight">{t('Description', 'Deskripsi')}</div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {description.trim()}
                </div>
              </>
            ) : (
              <div className="text-sm font-medium text-white truncate">{t('Add description', 'Tambahkan deskripsi')}</div>
            )}
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 4. Lokasi */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('location_zone')}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <MapPin className="w-5 h-5 text-rose-400 shrink-0" />
          <div className="flex-1 min-w-0">
            {location.trim() ? (
              <>
                <div className="text-[11px] text-slate-400 leading-tight">
                  {t('Location • Zone', 'Lokasi • Zona')} {activeZoneObj?.nameEn || zone}
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {location.trim()}
                </div>
              </>
            ) : (
              <div className="text-sm font-medium text-white truncate">
                {t('Location', 'Lokasi')}{' '}
                <span className="text-xs text-slate-400 font-normal">
                  ({activeZoneObj?.nameEn || zone})
                </span>
              </div>
            )}
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 5. Tambahkan ke playlist */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('playlist')}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <PlaylistPlusSvg className="w-5 h-5 text-teal-400 shrink-0" />
          <div className="flex-1 min-w-0">
            {playlistSummary ? (
              <>
                <div className="text-[11px] text-slate-400 leading-tight">Playlist</div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {playlistSummary}
                </div>
              </>
            ) : (
              <div className="text-sm font-medium text-white truncate">{t('Add to playlist', 'Tambahkan ke playlist')}</div>
            )}
          </div>
          <Plus className="w-5 h-5 text-teal-300 shrink-0" />
        </button>

        {/* 6. Promosi berbayar & brand */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('paid_promotion')}
          className="w-full min-h-[56px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <PaidPromoCoinHandSvg className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="flex-1 min-w-0">
            {paidPromotion ? (
              <>
                <div className="text-[11px] text-slate-400 leading-tight">{t('Paid promotion & brand', 'Promosi berbayar & brand')}</div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {paidPromotionBrand.trim()
                    ? tf("sponsoredBy", "Disponsori oleh {paidPromotionBrand}", { paidPromotionBrand: paidPromotionBrand.trim() })
                    : t('Includes paid promotion', 'Berisi promosi berbayar')}
                </div>
              </>
            ) : (
              <div className="text-sm font-medium text-white truncate">{t('Paid promotion & brand', 'Promosi berbayar & brand')}</div>
            )}
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 7. Komunitas */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('community')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 text-fuchsia-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Community', 'Komunitas')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {communitySummary}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 8. Atribut */}
        <button
          type="button"
          data-sfx="regular"
          onClick={() => setActiveSheet('attributes')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <AttributesDocCheckSvg className="w-5 h-5 text-purple-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Attributes', 'Atribut')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {attributesSummary}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 9. Subtitle (Opsional — mendukung >1 hingga 180+ bahasa) */}
        <button
          type="button"
          data-testid="upload_subtitle_row"
          data-sfx="regular"
          onClick={() => {
            setTracksInitialTab('subtitle');
            setActiveSheet('tracks');
          }}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <span className="text-[#f472b6] shrink-0 inline-flex">
            <SubtitlesIcon size={20} />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight flex items-center gap-1.5">
              <span>{t('Subtitles', 'Subtitle')}</span>
              <span className="text-[10px] text-slate-500">• {tf("multiLanguage", "Multi-bahasa ({WORLD_LANGUAGESCount}+)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}</span>
            </div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {subtitleTracksList.length > 0
                ? tf("subtitles", "{subtitleTracksListCount} subtitle ({value2})", { subtitleTracksListCount: subtitleTracksList.length, value2: formatLangCodesSummary(subtitleTracksList.map((trk) => trk.language)) })
                : t('Upload Subtitles or Auto-generate', 'Upload Subtitle atau Buat otomatis')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 10. Audio Track Dubbing (Opsional — mendukung >1 hingga 180+ bahasa) */}
        <button
          type="button"
          data-testid="upload_audio_dubbing_row"
          data-sfx="regular"
          onClick={() => {
            setTracksInitialTab('audio');
            setActiveSheet('tracks');
          }}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <span className="text-[#38bdf8] shrink-0 inline-flex">
            <DubbingIcon size={20} />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight flex items-center gap-1.5">
              <span>{t('Audio Dubbing Tracks', 'Audio Track Dubbing')}</span>
              <span className="text-[10px] text-slate-500">• {tf("multiLanguage", "Multi-bahasa ({WORLD_LANGUAGESCount}+)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}</span>
            </div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {audioTracksList.length > 0
                ? tf("tracks", "{audioTracksListCount} track ({value2})", { audioTracksListCount: audioTracksList.length, value2: formatLangCodesSummary(audioTracksList.map((trk) => trk.language)) })
                : t('Manage multi-language dubbing', 'Kelola Dubbing berbagai Bahasa')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 11. Video Track Dubbing (Opsional — mendukung >1 hingga 180+ bahasa) */}
        <button
          type="button"
          data-testid="upload_video_dubbing_row"
          data-sfx="regular"
          onClick={() => {
            setTracksInitialTab('video');
            setActiveSheet('tracks');
          }}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <span className="text-amber-300 shrink-0 inline-flex">
            <VideoTracksIcon size={20} />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight flex items-center gap-1.5">
              <span>{t('Video Dubbing Tracks', 'Video Track Dubbing')}</span>
              <span className="text-[10px] text-slate-500">• {tf("multiLanguage", "Multi-bahasa ({WORLD_LANGUAGESCount}+)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}</span>
            </div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {videoTracksList.length > 0
                ? tf("videos_2", "{videoTracksListCount} video ({value2})", { videoTracksListCount: videoTracksList.length, value2: formatLangCodesSummary(videoTracksList.map((trk) => trk.language)) })
                : t('Manage video versions', 'Kelola versi video')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* 12. Terjemahan Thumbnail (Multi-bahasa unggahan pengguna — mendukung 180+ bahasa) */}
        <button
          type="button"
          data-testid="upload_thumbnail_translation_row"
          data-sfx="regular"
          onClick={() => setActiveSheet('thumbnail_translation')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          <Languages className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight flex items-center gap-1.5">
              <span>{t('Thumbnail Translations', 'Terjemahan Thumbnail')}</span>
              <span className="text-[10px] text-slate-500">• {tf("multiLanguage", "Multi-bahasa ({WORLD_LANGUAGESCount}+)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}</span>
            </div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {localizedLangCodes.length > 0
                ? tf("languages_2", "{localizedLangCodesCount} bahasa ({value2})", { localizedLangCodesCount: localizedLangCodes.length, value2: formatLangCodesSummary(localizedLangCodes) })
                : t('Thumbnails per language', 'Thumbnail untuk tiap Bahasa')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        {/* Collapsible Pro Studio Tools */}
        <AnimatedExpandablePanel isOpen={showMoreRows} className="divide-y divide-[#182133]">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setActiveSheet('chapters')}
              className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
            >
              <span className="text-orange-400 shrink-0 inline-flex">
                <ChapterIcon size={20} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400 leading-tight">{t('Video Chapters', 'Babak Video')}</div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {chapters.length > 0
                    ? tf("chapters", "{chaptersCount} babak • {title}", { chaptersCount: chapters.length, title: chapters[0].title })
                    : t('Manage video chapters', 'Atur chapter video')}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              data-sfx="regular"
              onClick={() => setActiveSheet('overlays')}
              className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
            >
              <span className="text-sky-300 shrink-0 inline-flex">
                <CardOverlayIcon size={20} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400 leading-tight">
                  {t('Cards & End Screens', 'Kartu & Layar Akhir')}
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {tf("cardsEndScreens", "{videoCardsCount} kartu • {endScreensCount} layar akhir", { videoCardsCount: videoCards.length, endScreensCount: endScreens.length })}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              data-testid="studio_open_interactive_events_row"
              data-sfx="regular"
              onClick={() => setShowInteractiveEditor(true)}
              className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
            >
              <GitBranch className="w-5 h-5 text-[#38bdf8] shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400 leading-tight">
                  {t('Interactive Video (Branching, Quiz, Poll)', 'Video Interaktif (Cabang, Kuis, Poll)')}
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {t('Add video interactions', 'Tambah interaksi di video')}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              data-testid="studio_open_xray_row"
              data-sfx="regular"
              onClick={() => setActiveSheet('xray')}
              className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
            >
              <BadgeCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400 leading-tight">
                  {t('X-Ray Info Cards & Community Suggestions', 'Kartu Info X-Ray & Saran Komunitas')}
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {t('Add video info & trivia', 'Tambahkan Info & Trivia video')}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              data-testid="studio_open_ab_testing_row"
              data-sfx="regular"
              onClick={() => setActiveSheet('ab_testing')}
              className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
            >
              <FlaskConical className="w-5 h-5 text-sky-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400 leading-tight">
                  {t('A/B Experiments (Title & Thumbnail)', 'Eksperimen A/B (Judul & Thumbnail)')}
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">
                  {t('Test titles and thumbnails', 'Uji judul dan Thumbnail')}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
        </AnimatedExpandablePanel>

        {/* Pre-Flight QA Health Row (Always accessible before Publish) */}
        <button
          type="button"
          data-testid="studio_open_preflight_row"
          data-sfx="regular"
          onClick={() => setActiveSheet('preflight_qa')}
          className="w-full min-h-[58px] px-4 py-3 flex items-center gap-4 text-left hover:bg-[#090f1c] active:bg-[#0f1829] transition-colors cursor-pointer"
        >
          {publishGate.criticalCount > 0 ? (
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
          ) : (
            <ShieldCheck
              className={`w-5 h-5 shrink-0 ${
                publishGate.allowed && !publishGate.isStale ? 'text-emerald-400' : 'text-sky-400'
              }`}
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-slate-400 leading-tight">{t('Pre-Publish Pre-Flight QA', 'Pre-Flight QA Sebelum Terbit')}</div>
            <div className="text-sm font-medium text-white truncate mt-0.5">
              {!preflightReport || preflightReport.status === 'cancelled'
                ? t('Check video quality before publishing', 'Periksa kualitas video sebelum terbit')
                : publishGate.isStale
                ? t('QA report is stale • Re-run before publishing', 'Laporan QA kedaluwarsa • Jalankan ulang sebelum publikasi')
                : publishGate.criticalCount > 0
                ? tf("criticalIssuesBlockingPublish", "{criticalCount} masalah kritis memblokir publikasi", { criticalCount: publishGate.criticalCount })
                : publishGate.warningCount > 0
                ? tf("warnings", "{warningCount} peringatan {value2}", {
                    warningCount: publishGate.warningCount,
                    value2: preflightReport.acknowledgedWarnings
                      ? `(${getLocaleUi(appLanguage).preflightQa.capability.confirmed.toLowerCase()})`
                      : `(${t('Pending', 'Perlu konfirmasi')})`,
                  })
                : t('Passed all Pre-Flight QA checks', 'Lolos seluruh pemeriksaan Pre-Flight QA')}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>
      </div>

      {/* Expand/Collapse Pill + Legal Notice + White Primary "Upload" Pill */}
      <div className="px-4 py-4 space-y-3.5 bg-[#00040C] border-t border-[#182133]">
        <button
          type="button"
          data-sfx={showMoreRows ? 'cancel' : 'regular'}
          onClick={() => setShowMoreRows((prev) => !prev)}
          className="kuro-press w-full min-h-[44px] rounded-full bg-[#1a1f2b] hover:bg-[#232a3a] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
        >
          <span>{showMoreRows ? t('Show less', 'Tampilkan lebih sedikit') : t('Show more', 'Tampilkan lebih banyak')}</span>
          {showMoreRows ? (
            <ChevronUp className="w-4 h-4 text-slate-300" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-300" />
          )}
        </button>

        {!publishGate.allowed && visibility !== 'private' && (
          <div
            data-testid="studio_preflight_gate_notice"
            className={`rounded-2xl border px-3.5 py-2.5 flex items-start justify-between gap-3 text-xs ${
              publishGate.criticalCount > 0
                ? 'border-rose-500/45 bg-rose-500/10 text-rose-200'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-100'
            }`}
          >
            <span className="leading-snug">{publishGate.reason}</span>
            <button
              type="button"
              onClick={() => setActiveSheet('preflight_qa')}
              className="px-2.5 py-1 rounded-lg bg-white text-[#050811] text-[11px] font-bold shrink-0 cursor-pointer"
            >
              {t('Open QA', 'Buka QA')}
            </button>
          </div>
        )}

        <p className="text-[11px] text-slate-400 leading-relaxed text-center px-1">
          {t(
            "Regardless of your location, you are legally required to comply with the Children's Online Privacy Protection Act (COPPA) & KuroTube Community Guidelines.",
            "Di mana pun Anda berada, Anda diwajibkan secara hukum untuk mematuhi Children's Online Privacy Protection Act (COPPA) & Panduan Komunitas KuroTube."
          )}
        </p>

        <button
          type="submit"
          data-sfx="none"
          disabled={isSaving}
          className="kuro-press w-full min-h-[48px] rounded-full bg-white hover:bg-slate-100 disabled:opacity-50 text-[#050811] text-sm font-bold transition-colors duration-150 cursor-pointer"
        >
          {isSaving
            ? t('Uploading details...', 'Mengunggah detail...')
            : visibility === 'private'
            ? t('Save Private Draft', 'Simpan Draf Pribadi')
            : t('Upload', 'Upload')}
        </button>
      </div>

      {/* Focused Bottom-Sheet Editors */}
      <AnimatePresence mode="wait">
        {activeSheet === 'thumbnail' ? (
          <ThumbnailSheet
            key="thumbnail"
            activeThumbSrc={activeThumbSrc || ''}
            candidateUrls={candidateUrls}
            onSelectCandidate={handleSelectCandidateThumb}
            onSelectCustomFile={handleCustomThumbFile}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'visibility' ? (
          <VisibilitySheet
            key="visibility"
            visibility={visibility}
            scheduledAt={scheduledAt}
            isPremiere={isPremiere}
            onChangeVisibility={setVisibility}
            onChangeScheduledAt={setScheduledAt}
            onChangePremiere={setIsPremiere}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'audience' ? (
          <AudienceSheet
            key="audience"
            isMadeForKids={isMadeForKids}
            isAgeRestricted={isAgeRestricted}
            onChangeMadeForKids={setIsMadeForKids}
            onChangeAgeRestricted={setIsAgeRestricted}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'description' ? (
          <DescriptionSheet
            key="description"
            description={description}
            onChangeDescription={setDescription}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'location_zone' ? (
          <LocationZoneSheet
            key="location_zone"
            location={location}
            zone={zone}
            onChangeLocation={setLocation}
            onChangeZone={setZone}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'playlist' ? (
          <PlaylistSheet
            key="playlist"
            playlists={playlists}
            selectedPlaylistIds={selectedPlaylistIds}
            loading={playlistsLoading}
            onTogglePlaylist={(plId) =>
              setSelectedPlaylistIds((prev) =>
                prev.includes(plId) ? prev.filter((x) => x !== plId) : [...prev, plId]
              )
            }
            onCreatePlaylist={handleCreateInlinePlaylist}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'paid_promotion' ? (
          <PaidPromotionSheet
            key="paid_promotion"
            paidPromotion={paidPromotion}
            paidPromotionBrand={paidPromotionBrand}
            license={license}
            onChangePaidPromotion={setPaidPromotion}
            onChangePaidPromotionBrand={setPaidPromotionBrand}
            onChangeLicense={setLicense}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'community' ? (
          <CommunitySheet
            key="community"
            allowCollaboration={allowCollaboration}
            allowComments={allowComments}
            allowRemix={allowRemix}
            allowDuets={allowDuets}
            allowDanmaku={allowDanmaku}
            allowDislikes={allowDislikes}
            allowClipping={allowClipping}
            allowCapture={allowCapture}
            allowEmbeds={allowEmbeds}
            contributionsDisabled={contributionsDisabled}
            timelineReactionsDisabled={timelineReactionsDisabled}
            onChangeAllowCollaboration={setAllowCollaboration}
            onChangeAllowComments={setAllowComments}
            onChangeAllowRemix={setAllowRemix}
            onChangeAllowDuets={setAllowDuets}
            onChangeAllowDanmaku={setAllowDanmaku}
            onChangeAllowDislikes={setAllowDislikes}
            onChangeAllowClipping={setAllowClipping}
            onChangeAllowCapture={setAllowCapture}
            onChangeAllowEmbeds={setAllowEmbeds}
            onChangeContributionsDisabled={setContributionsDisabled}
            onChangeTimelineReactionsDisabled={setTimelineReactionsDisabled}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'attributes' ? (
          <AttributesSheet
            key="attributes"
            usesAiContent={usesAiContent}
            language={language}
            tagsText={tagsText}
            mood={mood}
            spoilerHeavy={spoilerHeavy}
            isStudyFriendly={isStudyFriendly}
            onChangeUsesAiContent={setUsesAiContent}
            onChangeLanguage={setLanguage}
            onChangeTagsText={setTagsText}
            onChangeMood={setMood}
            onChangeSpoilerHeavy={setSpoilerHeavy}
            onChangeIsStudyFriendly={setIsStudyFriendly}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'chapters' ? (
          <ChaptersSheet
            key="chapters"
            videoId={video.id}
            durationSec={video.duration || 60}
            chapters={chapters}
            onChangeChapters={setChapters}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'thumbnail_translation' ? (
          <ThumbnailTranslationSheet
            key="thumbnail_translation"
            defaultThumbSrc={activeThumbSrc || ''}
            localizedThumbEntries={localizedThumbEntries}
            onUploadLangThumb={handleUploadLocalizedThumb}
            onUploadMultipleLangThumbs={handleUploadMultipleLangThumbs}
            onRemoveLangThumb={handleRemoveLocalizedThumb}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'tracks' ? (
          <TracksSheet
            key="tracks"
            initialTab={tracksInitialTab}
            tracks={tracks}
            isBusyTrack={isBusyTrack}
            audioLang={audioLang}
            audioLabel={audioLabel}
            audioRole={audioRole}
            audioSyncOffsetMs={audioSyncOffsetMs}
            audioIsInstrumental={audioIsInstrumental}
            altVideoLang={altVideoLang}
            altVideoQuality={altVideoQuality}
            altVideoLabel={altVideoLabel}
            altVideoRole={altVideoRole}
            altVideoSyncOffsetMs={altVideoSyncOffsetMs}
            subLang={subLang}
            subLabel={subLabel}
            subRole={subRole}
            aiSubLang={aiSubLang}
            lyricsLang={lyricsLang}
            lyricsLabel={lyricsLabel}
            onChangeAudioLang={setAudioLang}
            onChangeAudioLabel={setAudioLabel}
            onChangeAudioRole={setAudioRole}
            onChangeAudioSyncOffsetMs={setAudioSyncOffsetMs}
            onChangeAudioIsInstrumental={setAudioIsInstrumental}
            onChangeAltVideoLang={setAltVideoLang}
            onChangeAltVideoQuality={setAltVideoQuality}
            onChangeAltVideoLabel={setAltVideoLabel}
            onChangeAltVideoRole={setAltVideoRole}
            onChangeAltVideoSyncOffsetMs={setAltVideoSyncOffsetMs}
            onChangeSubLang={setSubLang}
            onChangeSubLabel={setSubLabel}
            onChangeSubRole={setSubRole}
            onChangeAiSubLang={setAiSubLang}
            onChangeLyricsLang={setLyricsLang}
            onChangeLyricsLabel={setLyricsLabel}
            onSaveLyricsText={handleSaveLyricsText}
            onUploadTrackFile={handleUploadTrackFile}
            onUploadTrackFiles={handleUploadTrackFiles}
            onGenerateAiSubtitles={handleGenerateAiSubtitles}
            onDeleteTrack={handleDeleteTrack}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'overlays' ? (
          <OverlaysSheet
            key="overlays"
            videoDuration={video.duration || 30}
            allCreatorVideos={allCreatorVideos}
            videoCards={videoCards}
            endScreens={endScreens}
            onChangeVideoCards={setVideoCards}
            onChangeEndScreens={setEndScreens}
            onAddCard={handleAddCard}
            onAddEndScreen={handleAddEndScreen}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'xray' ? (
          <XRayAuthoringSheet
            key="xray"
            videoId={video.id}
            videoDuration={video.duration || 60}
            onClose={() => setActiveSheet(null)}
          />
        ) : activeSheet === 'preflight_qa' ? (
          <StudioSheetModal
            key="preflight_qa"
            title="Pre-Flight QA"
            subtitle={t('Media & metadata check before publishing', 'Pemeriksaan media & metadata sebelum publikasi')}
            onClose={() => setActiveSheet(null)}
          >
            <PreflightQaPanel
              video={video}
              title={title}
              thumbnailUrl={video.thumbnailUrl}
              customThumbBlob={customThumbBlob}
              tracks={tracks}
              currentFingerprint={currentPreflightFingerprint}
              report={preflightReport}
              onReportUpdated={setPreflightReport}
            />
          </StudioSheetModal>
        ) : activeSheet === 'ab_testing' ? (
          <StudioSheetModal
            key="ab_testing"
            title={t('A/B Experiments', 'Eksperimen A/B')}
            subtitle={t('Test thumbnails & titles with statistical significance', 'Uji thumbnail & judul dengan signifikansi statistik')}
            onClose={() => setActiveSheet(null)}
          >
            <AbTestingPanel
              video={video}
              onVideoUpdated={onSaved}
            />
          </StudioSheetModal>
        ) : null}
      </AnimatePresence>

      <InteractiveEventsEditor
        open={showInteractiveEditor}
        videoId={video.id}
        videoTitle={title || video.title}
        onClose={() => setShowInteractiveEditor(false)}
      />
    </form>
  );
};
