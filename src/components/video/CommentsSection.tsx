import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowDownUp,
  Award,
  ChevronRight,
  Coffee,
  Flag,
  Flame,
  Heart,
  ImagePlus,
  Languages,
  Lightbulb,
  Loader2,
  MoreVertical,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
  ZoomIn,
  FileImage,
  Ban,
  VolumeX,
  ShieldAlert,
  Eye,
  Clock,
  Lock,
  Pencil,
} from 'lucide-react';
import { Avatar } from '../common/Displays';
import { VirtualWindowList } from '../common/WindowedList';
import { UserLevelBadge } from '../gamification/UserLevelBadge';
import {
  AnimatedBackdrop,
  AnimatedExpandablePanel,
  AnimatedModalDialog,
  AnimatedPopover,
} from '../common/MotionPrimitives';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { formatRelativeTime } from '../../services/videoService';
import { inferTargetTranslationLang, translateTextReal } from './subtitleAndTranslate';
import { CommentDoc, Language, TimeCapsulePublicDto } from '../../types';
import { extractTimestamps } from '../../utils/markdownAndTimestamps';
import { getStickerPackVisual } from '../../services/shopCosmeticStyles';
import { SingleStickerSvg } from '../gamification/StickerPackArt';
import { soundManager } from '../../services/soundManager';

import {
  evaluateSpoilerProtection,
  getSpoilerSettings,
  subscribeSpoilerSettings,
} from '../../services/spoilerGuardService';
import { SpoilerGuardSettings } from '../../types';
import {
  formatCapsuleCountdown,
  formatUtcInTimeZone,
  getDefaultTimeZone,
} from '../../services/timeCapsuleService';
import { checkInteractionAgainstRecipientPolicy, useSettingsState } from '../../services/settingsService';
import { AntiHarassmentCheckResult } from '../../services/policy';
import { getIntlLocale, getLocaleServices, tx, txf } from '../../i18n';

interface CommentsSectionProps {
  comments: CommentDoc[];
  initialReactions?: Record<string, 'like' | 'dislike'>;
  language: Language;
  currentUserId?: string;
  currentUserRole?: string;
  creatorChannelId?: string;
  maxCommentLength?: number;
  equippedStickerPackIds?: string[];
  maxReachedSec?: number;
  currentEpisodeIndex?: number;
  videoSpoilerHeavy?: boolean;
  seriesId?: string;
  onPostComment: (
    text: string,
    parentId: string | null,
    photoFile: File | null,
    isSpoiler?: boolean
  ) => Promise<void>;
  onReactComment: (commentId: string, type: 'like' | 'dislike') => Promise<void>;
  onDeleteComment: (commentId: string) => Promise<void>;
  onReportComment: (comment: CommentDoc) => void;
  onBlockOrMuteUser?: (comment: CommentDoc, mode: 'block' | 'mute') => void;
  onSeekTimestamp?: (sec: number) => void;
  allowComments?: boolean;
  timeCapsules?: TimeCapsulePublicDto[];
  onScheduleTimeCapsule?: (
    text: string,
    localDateTimeStr: string,
    timezone: string,
    parentId: string | null,
    photoFile: File | null,
    isSpoiler?: boolean
  ) => Promise<void>;
  onUpdateTimeCapsule?: (
    capsuleId: string,
    updates: { text: string; localDateTimeStr?: string; timezone: string }
  ) => Promise<void>;
  onCancelTimeCapsule?: (capsuleId: string) => Promise<void>;
  onRefreshTimeCapsules?: () => Promise<void>;
}

const KURO_STICKER_TOKENS = [
  { id: 'happy', token: '[Kuro:Happy]', label: 'Happy', color: '#38bdf8', icon: Sparkles, packId: null },
  { id: 'hyped', token: '[Kuro:Hyped]', label: 'Hyped', color: '#0ea5e9', icon: Flame, packId: null },
  { id: 'love', token: '[Kuro:Love]', label: 'Support', color: '#f472b6', icon: Heart, packId: null },
  { id: 'think', token: '[Kuro:Think]', label: 'Curious', color: '#94a3b8', icon: Lightbulb, packId: null },
  { id: 'clap', token: '[Kuro:GG]', label: 'GG', color: '#22d3ee', icon: Award, packId: null },
  { id: 'chill', token: '[Kuro:Chill]', label: 'Chill', color: '#34d399', icon: Coffee, packId: null },
  { id: 'party', token: '[Kuro:Party]', label: 'Party', color: '#fbbf24', icon: Sparkles, packId: 'pack_kuro_party' },
  { id: 'starlight', token: '[Kuro:Starlight]', label: 'Starlight', color: '#c084fc', icon: Sparkles, packId: 'pack_kuro_party' },
  { id: 'blossom', token: '[Kuro:Blossom]', label: 'Blossom', color: '#fb7185', icon: Heart, packId: 'pack_sakura_chibi' },
  { id: 'encore', token: '[Kuro:Encore]', label: 'Encore', color: '#38bdf8', icon: Flame, packId: 'pack_sakura_chibi' },
] as const;

const STICKER_BY_TOKEN = new Map<string, (typeof KURO_STICKER_TOKENS)[number]>(
  KURO_STICKER_TOKENS.map((item) => [item.token, item])
);

const STICKER_SPLIT_REGEX = /(\[Kuro:(?:Happy|Hyped|Love|Think|GG|Chill|Party|Starlight|Blossom|Encore|Pack:[^\]]+)\])/g;

const renderTextWithClickableTimestamps = (
  chunk: string,
  keyPrefix: string,
  onSeekTimestamp?: (sec: number) => void
): React.ReactNode => {
  if (!onSeekTimestamp) return chunk;
  const matches = extractTimestamps(chunk);
  if (matches.length === 0) return chunk;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  matches.forEach((m, i) => {
    if (m.index > cursor) {
      nodes.push(chunk.slice(cursor, m.index));
    }
    nodes.push(
      <button
        key={`${keyPrefix}_ts_${i}`}
        type="button"
        data-sfx="navigation"
        onClick={(e) => {
          e.stopPropagation();
          onSeekTimestamp(m.seconds);
        }}
        className="inline-block px-1 py-0.2 rounded bg-[#2596be]/20 text-[#38bdf8] hover:underline font-mono font-bold cursor-pointer mx-0.5"
      >
        {m.raw}
      </button>
    );
    cursor = m.index + m.raw.length;
  });
  if (cursor < chunk.length) {
    nodes.push(chunk.slice(cursor));
  }
  return nodes;
};

const renderCommentWithStickers = (
  text: string,
  onSeekTimestamp?: (sec: number) => void
): React.ReactNode => {
  if (!text.includes('[Kuro:')) {
    return renderTextWithClickableTimestamps(text, 'plain', onSeekTimestamp);
  }
  const parts = text.split(STICKER_SPLIT_REGEX);
  return parts.map((part, idx) => {
    const sticker = STICKER_BY_TOKEN.get(part);
    if (!sticker) {
      if (part.startsWith('[Kuro:Pack:') && part.endsWith(']')) {
        const inner = part.slice('[Kuro:Pack:'.length, -1);
        const sepIdx = inner.indexOf(':');
        const packId = sepIdx > 0 ? inner.slice(0, sepIdx) : inner;
        const label = sepIdx > 0 ? inner.slice(sepIdx + 1) : 'Sticker';
        const visual = getStickerPackVisual(packId);
        const badgeSlot = Math.max(0, visual.badges.indexOf(label)) % 3;
        return (
          <span
            key={idx}
            style={{
              borderColor: `${visual.accentColor}66`,
              backgroundColor: `${visual.accentColor}1c`,
              color: visual.accentColor,
            }}
            className="inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 rounded-full border text-[10px] font-extrabold align-middle"
          >
            <SingleStickerSvg
              universeSlug={visual.universeSlug}
              slot={badgeSlot as 0 | 1 | 2}
              editionIndex={visual.editionIndex}
              frameShape={visual.frameShape}
              accentColor={visual.accentColor}
              secondaryColor={visual.secondaryColor}
              size={15}
              className="shrink-0"
            />
            <span className="text-slate-100">{label}</span>
          </span>
        );
      }
      return (
        <React.Fragment key={idx}>
          {renderTextWithClickableTimestamps(part, `p${idx}`, onSeekTimestamp)}
        </React.Fragment>
      );
    }
    const Icon = sticker.icon;
    return (
      <span
        key={idx}
        style={{
          borderColor: `${sticker.color}55`,
          backgroundColor: `${sticker.color}18`,
          color: sticker.color,
        }}
        className="inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 rounded-full border text-[10px] font-extrabold align-middle"
      >
        <Icon className="w-3 h-3 shrink-0" />
        <span className="text-slate-100">{sticker.label}</span>
      </span>
    );
  });
};

const CommentAttachmentImage: React.FC<{
  src: string;
  fileName?: string;
  mimeType?: string;
  language?: Language;
  onZoom: (resolvedUrl: string, fileName?: string) => void;
}> = ({ src, fileName, mimeType, language = 'en', onZoom }) => {
  const resolved = useMediaUrl(src);
  const displayUrl = safeMediaUrl(resolved, src);
  const [decodeError, setDecodeError] = useState(false);

  const isHeic =
    (fileName || '').toLowerCase().endsWith('.heic') ||
    (mimeType || '').toLowerCase().includes('heic') ||
    (mimeType || '').toLowerCase().includes('heif');
  const extBadge = (fileName?.split('.').pop() || (isHeic ? 'HEIC' : 'IMG')).toUpperCase();

  if (!displayUrl) return null;

  if (decodeError) {
    return (
      <div className="mt-2 max-w-[260px] rounded-xl bg-[#0e172a] border border-[#2596be]/35 p-3 flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 flex items-center justify-center shrink-0">
          <FileImage className="w-5 h-5 text-[#38bdf8]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold text-white truncate">
            {fileName || (tx(language, "Attachment", "Lampiran"))}
          </p>
          <p className="text-[10px] text-[#38bdf8] font-semibold">
            {txf(language, "imageAttached", "Gambar {extBadge} Terlampir", { extBadge })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      data-sfx="regular"
      onClick={() => onZoom(displayUrl, fileName)}
      className="mt-2 relative group rounded-xl overflow-hidden border border-[#1f2d47] bg-[#0b1120] max-w-[260px] block cursor-pointer"
    >
      <img
        src={displayUrl}
        alt={fileName || 'Comment attachment'}
        loading="lazy"
        onError={() => setDecodeError(true)}
        className="w-full max-h-48 object-cover block"
      />
      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-black text-slate-200 border border-white/10">
        {extBadge}
      </span>
      <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <ZoomIn className="w-3.5 h-3.5" />
      </span>
    </button>
  );
};

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  comments,
  initialReactions = {},
  language,
  currentUserId,
  currentUserRole,
  creatorChannelId,
  maxCommentLength = 500,
  equippedStickerPackIds = [],
  maxReachedSec = 0,
  currentEpisodeIndex,
  videoSpoilerHeavy = false,
  seriesId,
  onPostComment,
  onReactComment,
  onDeleteComment,
  onReportComment,
  onBlockOrMuteUser,
  onSeekTimestamp,
  allowComments = true,
  timeCapsules = [],
  onScheduleTimeCapsule,
  onUpdateTimeCapsule,
  onCancelTimeCapsule,
  onRefreshTimeCapsules,
}) => {
  const { settings: userSettings } = useSettingsState();
  const showRegionBadge = Boolean(userSettings['other-settings'].ipLocationDisplayEnabled);
  const allowCommentReactions = userSettings['message-settings'].reactionManagementEnabled !== false;
  const [commentPolicyCheck, setCommentPolicyCheck] = useState<AntiHarassmentCheckResult | null>(null);
  React.useEffect(() => {
    let active = true;
    if (!creatorChannelId) {
      setCommentPolicyCheck(null);
      return;
    }
    checkInteractionAgainstRecipientPolicy({
      targetUid: creatorChannelId,
      actorUid: currentUserId || null,
      action: 'comment',
    })
      .then((res) => {
        if (active) setCommentPolicyCheck(res);
      })
      .catch(() => {
        if (active) setCommentPolicyCheck(null);
      });
    return () => {
      active = false;
    };
  }, [creatorChannelId, currentUserId]);

  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular');
  const [commentInput, setCommentInput] = useState('');
  const [composerSpoiler, setComposerSpoiler] = useState(false);
  const [isCapsuleMode, setIsCapsuleMode] = useState(false);
  const [capsuleDateTime, setCapsuleDateTime] = useState<string>(() => {
    const dt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
  });
  const [capsuleTimezone, setCapsuleTimezone] = useState<string>(() => getDefaultTimeZone());
  const [capsuleNowMs, setCapsuleNowMs] = useState<number>(() => Date.now());
  const [editingCapsule, setEditingCapsule] = useState<TimeCapsulePublicDto | null>(null);
  const [editCapsuleText, setEditCapsuleText] = useState('');
  const [editCapsuleDateTime, setEditCapsuleDateTime] = useState('');
  const [editCapsuleTimezone, setEditCapsuleTimezone] = useState('');
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() =>
    getSpoilerSettings()
  );
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAllLocal, setRevealAllLocal] = useState(false);

  React.useEffect(() => {
    setSpoilerSettings(getSpoilerSettings());
    return subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings()));
  }, []);

  const hasScheduledCapsules = timeCapsules.some((c) => c.status === 'scheduled');
  React.useEffect(() => {
    if (!hasScheduledCapsules) return;
    let refreshedForDue = false;
    const timer = setInterval(() => {
      const now = Date.now();
      setCapsuleNowMs(now);
      if (!refreshedForDue && onRefreshTimeCapsules) {
        const anyDue = timeCapsules.some(
          (c) => c.status === 'scheduled' && Date.parse(c.unlockAtUtc) <= now
        );
        if (anyDue) {
          refreshedForDue = true;
          void onRefreshTimeCapsules();
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [hasScheduledCapsules, timeCapsules, onRefreshTimeCapsules]);
  const [replyTarget, setReplyTarget] = useState<CommentDoc | null>(null);
  const [expandedThreads, setExpandedThreads] = useState<Record<string, boolean>>({});
  const [translatedTexts, setTranslatedTexts] = useState<Record<string, { text: string; lang: string } | null>>({});
  const [translatingId, setTranslatingId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [reactedMap, setReactedMap] = useState<Record<string, 'like' | 'dislike' | null>>(initialReactions);

  React.useEffect(() => {
    setReactedMap((prev) => ({ ...initialReactions, ...prev }));
  }, [initialReactions]);
  const [showStickerBar, setShowStickerBar] = useState(false);

  const [selectedPhotoFile, setSelectedPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string>('');
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; name?: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const composerInputRef = useRef<HTMLInputElement | null>(null);

  const { topLevelComments, repliesByParent } = useMemo(() => {
    const map: Record<string, CommentDoc[]> = {};
    const roots: CommentDoc[] = [];

    for (const c of comments) {
      if (c.parentId) {
        if (!map[c.parentId]) map[c.parentId] = [];
        map[c.parentId].push(c);
      } else {
        roots.push(c);
      }
    }

    for (const parentId of Object.keys(map)) {
      map[parentId].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }

    roots.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (sortBy === 'popular') {
        const scoreA = (a.likesCount || 0) * 2 + (a.replyCount || 0);
        const scoreB = (b.likesCount || 0) * 2 + (b.replyCount || 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return { topLevelComments: roots, repliesByParent: map };
  }, [comments, sortBy]);

  const evalSpoilerForItem = React.useCallback(
    (item: CommentDoc) => {
      const firstTs = extractTimestamps(item.text || '')[0]?.seconds ?? null;
      return evaluateSpoilerProtection({
        settings: spoilerSettings,
        contentIsSpoiler: Boolean(item.isSpoiler),
        contentTimestampSec: firstTs,
        videoSpoilerHeavy,
        maxReachedSec,
        seriesId,
        currentEpisodeIndex,
        isManuallyRevealed: revealAllLocal || Boolean(revealedIds[item.id]),
      });
    },
    [
      spoilerSettings,
      videoSpoilerHeavy,
      maxReachedSec,
      seriesId,
      currentEpisodeIndex,
      revealAllLocal,
      revealedIds,
    ]
  );

  const hiddenSpoilerCount = useMemo(() => {
    return comments.reduce((acc, c) => acc + (evalSpoilerForItem(c).shouldConceal ? 1 : 0), 0);
  }, [comments, evalSpoilerForItem]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const mime = (file.type || '').toLowerCase();
    const valid =
      ['png', 'jpg', 'jpeg', 'heic', 'gif'].includes(ext) ||
      ['image/png', 'image/jpeg', 'image/jpg', 'image/heic', 'image/heif', 'image/gif'].includes(mime);

    if (!valid) {
      setPhotoError(
        tx(language, "Unsupported format. Choose .png, .jpg, .jpeg, .heic, or .gif", "Format tidak didukung. Pilih .png, .jpg, .jpeg, .heic, atau .gif")
      );
      return;
    }

    setPhotoError(null);
    if (photoPreviewUrl) {
      try {
        URL.revokeObjectURL(photoPreviewUrl);
      } catch {}
    }
    setSelectedPhotoFile(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const clearSelectedPhoto = () => {
    if (photoPreviewUrl) {
      try {
        URL.revokeObjectURL(photoPreviewUrl);
      } catch {}
    }
    setSelectedPhotoFile(null);
    setPhotoPreviewUrl('');
    setPhotoError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!commentInput.trim() && !selectedPhotoFile) || isSending) return;
    setIsSending(true);
    try {
      if (isCapsuleMode && onScheduleTimeCapsule) {
        await onScheduleTimeCapsule(
          commentInput,
          capsuleDateTime,
          capsuleTimezone,
          replyTarget?.id || null,
          selectedPhotoFile,
          composerSpoiler
        );
        setIsCapsuleMode(false);
      } else {
        await onPostComment(commentInput, replyTarget?.id || null, selectedPhotoFile, composerSpoiler);
      }
      soundManager.playSend();
      setCommentInput('');
      setComposerSpoiler(false);
      if (replyTarget) {
        setExpandedThreads((prev) => ({ ...prev, [replyTarget.id]: true }));
        setReplyTarget(null);
      }
      clearSelectedPhoto();
      setShowStickerBar(false);
    } finally {
      setIsSending(false);
    }
  };

  const handleToggleReaction = async (c: CommentDoc, type: 'like' | 'dislike') => {
    await onReactComment(c.id, type);
    setReactedMap((prev) => ({
      ...prev,
      [c.id]: prev[c.id] === type ? null : type,
    }));
  };

  const handleToggleTranslate = async (c: CommentDoc) => {
    if (translatedTexts[c.id]) {
      setTranslatedTexts((prev) => ({ ...prev, [c.id]: null }));
      return;
    }
    if (!c.text.trim()) return;
    setTranslatingId(c.id);
    try {
      const targetLang = inferTargetTranslationLang(language, c.text);
      const translated = await translateTextReal(c.text, targetLang);
      setTranslatedTexts((prev) => ({
        ...prev,
        [c.id]: { text: translated, lang: targetLang.toUpperCase() },
      }));
    } finally {
      setTranslatingId(null);
    }
  };

  return (
    <div className="flex flex-col min-h-[420px] pb-24">
      {/* Top Comments Sort Header */}
      <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-[#141c2f]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-extrabold text-slate-200 tracking-tight">
            {tx(language, "Top Comments", "Komentar Teratas")}
          </span>
          {(hiddenSpoilerCount > 0 || revealAllLocal) && (
            <button
              type="button"
              data-sfx="regular"
              data-testid="comments_reveal_all_spoilers"
              onClick={() => setRevealAllLocal((v) => !v)}
              className={`kuro-press inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border cursor-pointer transition-colors ${
                revealAllLocal
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                  : 'bg-[#121a2d] border-[#263654] text-slate-300 hover:border-amber-400/50'
              }`}
            >
              {revealAllLocal ? (
                <>
                  <Eye className="w-3 h-3" />
                  <span>{tx(language, "Hide Spoilers", "Sembunyikan Spoiler")}</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3 h-3 text-amber-400" />
                  <span>
                    {txf(language, "revealAll", "Tampilkan Semua ({hiddenSpoilerCount})", { hiddenSpoilerCount })}
                  </span>
                </>
              )}
            </button>
          )}
        </div>

        <button
          type="button"
          data-sfx="regular"
          onClick={() => setSortBy((s) => (s === 'popular' ? 'newest' : 'popular'))}
          data-testid="comment_sort_toggle"
          className="kuro-press inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-slate-300 hover:bg-white/5 transition-colors duration-150 cursor-pointer min-h-[36px] shrink-0"
        >
          <ArrowDownUp className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>
            {sortBy === 'popular'
              ? tx(language, "By popularity", "Terpopuler")
              : tx(language, "Newest", "Terbaru")}
          </span>
        </button>
      </div>

      {/* Scheduled Time Capsules Shelf */}
      {timeCapsules.length > 0 && (
        <div
          data-testid="time_capsules_section"
          className="px-3 sm:px-4 py-2.5 border-b border-[#141c2f] bg-[#070f1f] space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black text-[#38bdf8] inline-flex items-center gap-1.5 uppercase tracking-wide">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {txf(language, "scheduledTimeCapsules", "Kapsul Waktu Terjadwal ({timeCapsulesCount})", { timeCapsulesCount: timeCapsules.length })}
              </span>
            </span>
          </div>

          <div className="space-y-2">
            {timeCapsules.map((cap) => {
              const countdown = formatCapsuleCountdown(cap.unlockAtUtc, language, capsuleNowMs);
              const isOwnOrMod = !cap.isLocked && cap.canManage;
              return (
                <div
                  key={cap.id}
                  data-testid={`time_capsule_card_${cap.id}`}
                  className="p-2.5 rounded-xl bg-[#0c162b] border border-[#2596be]/35 flex gap-2.5 items-start"
                >
                  <Avatar src={cap.authorAvatar} alt={cap.authorName} size="sm" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-xs font-extrabold text-slate-200 truncate">
                          {cap.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#2596be]/20 border border-[#38bdf8]/40 text-[9px] font-black text-[#38bdf8]">
                          <Lock className="w-2.5 h-2.5" />
                          <span>
                            {cap.status === 'failed'
                              ? tx(language, "Publish Failed", "Gagal Terbit")
                              : countdown}
                          </span>
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {formatUtcInTimeZone(
                          cap.unlockAtUtc,
                          cap.timezone,
                          getIntlLocale(language)
                        )}
                      </span>
                    </div>

                    {cap.isLocked || !cap.text ? (
                      <p className="text-[11px] text-slate-400 italic">
                        {tx(language, "Time-capsule comment content is locked until unlock time.", "Komentar kapsul waktu terkunci hingga waktu buka tiba.")}
                      </p>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-xs text-sky-100 leading-relaxed">{cap.text}</p>
                        {cap.lastError && (
                          <p className="text-[10px] text-rose-300">{cap.lastError}</p>
                        )}
                        {isOwnOrMod && (
                          <div className="flex items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              data-sfx="regular"
                              onClick={() => {
                                setEditingCapsule(cap);
                                setEditCapsuleText(cap.text || '');
                                setEditCapsuleTimezone(cap.timezone);
                                const d = new Date(cap.unlockAtUtc);
                                const pad = (n: number) => String(n).padStart(2, '0');
                                setEditCapsuleDateTime(
                                  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
                                );
                              }}
                              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>{tx(language, "Edit", "Ubah Jadwal / Teks")}</span>
                            </button>
                            {onCancelTimeCapsule && (
                              <button
                                type="button"
                                data-sfx="cancel"
                                onClick={() => onCancelTimeCapsule(cap.id)}
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-300 hover:underline cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{tx(language, "Cancel", "Batalkan")}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Comments Feed */}
      {topLevelComments.length === 0 ? (
        <div className="py-12 px-4 text-center space-y-2">
          <p className="text-xs font-semibold text-slate-400">
            {tx(language, "No comments yet. Be the first to comment!", "Belum ada komentar. Jadilah yang pertama berkomentar!")}
          </p>
        </div>
      ) : (
        <VirtualWindowList
          items={topLevelComments}
          estimateItemHeight={125}
          overscan={5}
          maxMountedItems={36}
          virtualizeThreshold={25}
          testId="comments_virtual_list"
          className="divide-y divide-[#121a2d]"
          getItemKey={(c) => c.id}
          renderItem={(c) => {
            const childReplies = repliesByParent[c.id] || [];
            const isThreadExpanded = Boolean(expandedThreads[c.id]);
            const visibleReplies = isThreadExpanded ? childReplies : childReplies.slice(0, 2);
            const totalReplyCount = Math.max(c.replyCount || 0, childReplies.length);
            const translatedEntry = translatedTexts[c.id];
            const isTranslated = Boolean(translatedEntry);
            const userReaction = reactedMap[c.id] || null;
            const canDelete = currentUserId === c.authorUid || currentUserRole === 'admin';
            const spoilerEval = evalSpoilerForItem(c);

            return (
              <div key={c.id} className="px-3 sm:px-4 py-3.5 flex gap-3 items-start">
                <Avatar src={c.authorAvatar} alt={c.authorName} size="md" />

                <div className="flex-1 min-w-0">
                  {/* Author + Level Badge */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-extrabold text-slate-200 truncate">
                      {c.authorName}
                    </span>
                    <UserLevelBadge level={c.authorLevel ?? 0} language={language} />
                    {c.pinned && (
                      <span className="px-1.5 py-0.5 rounded bg-[#2596be]/20 border border-[#38bdf8]/40 text-[9px] font-bold text-[#38bdf8]">
                        {tx(language, "Pinned", "Disematkan")}
                      </span>
                    )}
                    {(c.isSpoiler || spoilerEval.shouldConceal) && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-[9px] font-bold text-amber-300">
                        <ShieldAlert className="w-2.5 h-2.5" />
                        <span>{spoilerEval.badgeLabel || 'Spoiler'}</span>
                      </span>
                    )}
                  </div>

                  {/* Comment Body */}
                  {spoilerEval.shouldConceal ? (
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setRevealedIds((prev) => ({ ...prev, [c.id]: true }))}
                      data-testid={`comment_reveal_${c.id}`}
                      className="mt-1.5 w-full text-left p-2.5 rounded-xl bg-[#0e1526] border border-amber-500/30 hover:border-amber-400/60 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-amber-200 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>
                            {spoilerEval.badgeLabel ||
                              (tx(language, "Contains Spoiler", "Mengandung Spoiler"))}
                          </span>
                        </span>
                        <span className="text-[10px] font-bold text-[#38bdf8] group-hover:underline">
                          {tx(language, "Tap to reveal", "Ketuk untuk lihat")}
                        </span>
                      </div>
                      {c.text && (
                        <p className="mt-1 text-[12px] text-slate-300 blur-sm select-none pointer-events-none line-clamp-2">
                          {c.text}
                        </p>
                      )}
                    </button>
                  ) : (
                    <>
                      {c.text && (
                        <p className="mt-1 text-[13px] text-slate-100 leading-relaxed break-words whitespace-pre-line">
                          {renderCommentWithStickers(c.text, onSeekTimestamp)}
                        </p>
                      )}

                      {translatedEntry && (
                        <div className="mt-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d172a] border border-[#2596be]/30 text-[11px] text-[#7dd3fc] space-y-0.5">
                          <span className="text-[9px] font-black uppercase tracking-wider text-[#38bdf8] block">
                            {translatedEntry.lang}
                          </span>
                          <p>{translatedEntry.text}</p>
                        </div>
                      )}

                      {/* Comment Photo Attachment */}
                      {c.imageUrl && (
                        <CommentAttachmentImage
                          src={c.imageUrl}
                          fileName={c.imageName}
                          mimeType={c.imageMime}
                          language={language}
                          onZoom={(url, name) => setLightboxImage({ url, name })}
                        />
                      )}
                    </>
                  )}

                  {/* Meta & Action Row */}
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      <span>
                        {formatRelativeTime(c.createdAt, language)}
                        {showRegionBadge && c.region ? ` • ${c.region}` : ''}
                      </span>
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => {
                          setReplyTarget(c);
                          composerInputRef.current?.focus();
                        }}
                        className="font-bold text-slate-300 hover:text-[#38bdf8] cursor-pointer py-1"
                      >
                        {tx(language, "Reply", "Balas")}
                      </button>
                      {c.text && (
                        <button
                          type="button"
                          data-sfx={isTranslated ? 'toggleOff' : 'toggleOn'}
                          onClick={() => handleToggleTranslate(c)}
                          aria-label={tx(language, "Translate comment", "Terjemahkan komentar")}
                          className={`inline-flex items-center gap-0.5 p-1 rounded cursor-pointer ${
                            isTranslated ? 'text-[#38bdf8]' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {translatingId === c.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#38bdf8]" />
                          ) : (
                            <Languages className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 relative">
                      {allowCommentReactions && (
                        <>
                          <button
                            type="button"
                            data-sfx="none"
                            onClick={() => handleToggleReaction(c, 'like')}
                            className={`kuro-press inline-flex items-center gap-1 py-1 px-1.5 rounded transition-colors duration-150 cursor-pointer ${
                              userReaction === 'like' ? 'text-[#38bdf8]' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            {(c.likesCount || 0) > 0 && (
                              <span className="text-[11px] font-semibold tabular-nums">{c.likesCount}</span>
                            )}
                          </button>

                          <button
                            type="button"
                            data-sfx="none"
                            onClick={() => handleToggleReaction(c, 'dislike')}
                            aria-label={tx(language, "Dislike comment", "Tidak suka komentar")}
                            className={`kuro-press p-1 rounded transition-colors duration-150 cursor-pointer ${
                              userReaction === 'dislike' ? 'text-rose-400' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        data-sfx={openMenuId === c.id ? 'cancel' : 'regular'}
                        onClick={() => setOpenMenuId((prev) => (prev === c.id ? null : c.id))}
                        aria-label={tx(language, "Comment options", "Opsi komentar")}
                        className="kuro-press p-1 rounded text-slate-400 hover:text-white transition-colors duration-150 cursor-pointer"
                      >
                        <MoreVertical className="w-3.5 h-3.5" />
                      </button>

                      <AnimatePresence>
                        {openMenuId === c.id && (
                          <AnimatedPopover
                            yOffset={4}
                            className="absolute right-0 bottom-7 z-30 w-40 rounded-xl bg-[#10192d] border border-[#243454] shadow-xl py-1 text-xs"
                          >
                            <button
                              type="button"
                              data-sfx="none"
                              onClick={() => {
                                setOpenMenuId(null);
                                onReportComment(c);
                              }}
                              className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                            >
                              <Flag className="w-3.5 h-3.5 text-amber-400" />
                              <span>{tx(language, "Report", "Laporkan")}</span>
                            </button>
                            {onBlockOrMuteUser && c.authorUid && c.authorUid !== currentUserId && (
                              <>
                                <button
                                  type="button"
                                  data-sfx="none"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onBlockOrMuteUser(c, 'mute');
                                  }}
                                  className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-amber-300 hover:bg-white/10 transition-colors duration-150 text-left cursor-pointer"
                                >
                                  <VolumeX className="w-3.5 h-3.5" />
                                  <span>{tx(language, "Mute User", "Bisukan Akun")}</span>
                                </button>
                                <button
                                  type="button"
                                  data-sfx="none"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onBlockOrMuteUser(c, 'block');
                                  }}
                                  className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 transition-colors duration-150 text-left cursor-pointer"
                                >
                                  <Ban className="w-3.5 h-3.5" />
                                  <span>{tx(language, "Block User", "Blokir Akun")}</span>
                                </button>
                              </>
                            )}
                            {canDelete && (
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onDeleteComment(c.id);
                                }}
                                className="kuro-press w-full px-3 py-2 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 transition-colors duration-150 text-left cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{tx(language, "Delete", "Hapus")}</span>
                              </button>
                            )}
                          </AnimatedPopover>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Nested Replies Box */}
                  {childReplies.length > 0 && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-[#0b1324] border border-[#1a2742] space-y-2">
                      {visibleReplies.map((r) => {
                        const rSpoiler = evalSpoilerForItem(r);
                        return (
                          <div key={r.id} className="text-xs leading-relaxed">
                            <span className="font-bold text-[#7dd3fc]">{r.authorName}</span>
                            <span className="text-slate-400 mx-1">:</span>
                            {rSpoiler.shouldConceal ? (
                              <button
                                type="button"
                                data-sfx="regular"
                                onClick={() => setRevealedIds((prev) => ({ ...prev, [r.id]: true }))}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold cursor-pointer"
                              >
                                <ShieldAlert className="w-3 h-3" />
                                <span>
                                  {rSpoiler.badgeLabel || 'Spoiler'} —{' '}
                                  {tx(language, "Tap to reveal", "Ketuk untuk lihat")}
                                </span>
                              </button>
                            ) : (
                              <>
                                <span className="text-slate-200">
                                  {renderCommentWithStickers(r.text, onSeekTimestamp)}
                                </span>
                                {r.imageUrl && (
                                  <CommentAttachmentImage
                                    src={r.imageUrl}
                                    fileName={r.imageName}
                                    mimeType={r.imageMime}
                                    language={language}
                                    onZoom={(url, name) => setLightboxImage({ url, name })}
                                  />
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}

                      {totalReplyCount > 2 && (
                        <button
                          type="button"
                          data-sfx={isThreadExpanded ? 'toggleOff' : 'toggleOn'}
                          onClick={() =>
                            setExpandedThreads((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                          }
                          className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#38bdf8] hover:underline cursor-pointer pt-0.5"
                        >
                          <span>
                            {isThreadExpanded
                              ? tx(language, "Collapse replies", "Tutup balasan")
                              : txf(language, "totalReplies", "Total {totalReplyCount} Balasan", { totalReplyCount })}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          }}
        />
      )}

      {/* Sticky Bottom Composer */}
      {allowComments === false || (commentPolicyCheck && !commentPolicyCheck.allowed) ? (
        <div
          role="status"
          data-testid="comments_restricted_notice"
          className="fixed bottom-0 inset-x-0 z-30 max-w-lg mx-auto bg-[#070d1b] border-t border-[#19253e] px-4 py-3 text-center text-xs text-slate-300"
        >
          {allowComments === false
            ? tx(language, "Comments are turned off by the creator for this video.", "Komentar dinonaktifkan oleh kreator untuk video ini.")
            : commentPolicyCheck?.messageKey
              ? getLocaleServices(language).policyAntiHarassment[commentPolicyCheck.messageKey]
              : commentPolicyCheck?.messageEn}
        </div>
      ) : (
      <div className="fixed bottom-0 inset-x-0 z-30 max-w-lg mx-auto bg-[#070d1b] border-t border-[#19253e] px-3 py-2 space-y-2">
        <AnimatedExpandablePanel isOpen={Boolean(replyTarget)}>
          {replyTarget && (
            <div className="flex items-center justify-between px-3 py-1 rounded-lg bg-[#111c33] border border-[#2596be]/40 text-[11px]">
              <span className="text-slate-300 truncate">
                {tx(language, "Replying to", "Membalas")}{' '}
                <strong className="text-[#38bdf8]">{replyTarget.authorName}</strong>
              </span>
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setReplyTarget(null)}
                className="kuro-press p-0.5 text-slate-400 hover:text-white transition-colors duration-150 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </AnimatedExpandablePanel>

        <AnimatedExpandablePanel isOpen={Boolean(photoError)}>
          {photoError && (
            <div className="px-3 py-1.5 rounded-lg bg-rose-950/70 border border-rose-500/40 text-[11px] text-rose-200 flex items-center justify-between">
              <span>{photoError}</span>
              <button type="button" data-sfx="cancel" onClick={() => setPhotoError(null)} className="kuro-press cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </AnimatedExpandablePanel>

        <AnimatedExpandablePanel isOpen={Boolean(selectedPhotoFile && photoPreviewUrl)}>
          {selectedPhotoFile && photoPreviewUrl && (
            <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-[#0f192d] border border-[#2596be]/40">
              {selectedPhotoFile.name.toLowerCase().endsWith('.heic') ? (
                <div className="w-10 h-10 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 flex items-center justify-center shrink-0">
                  <FileImage className="w-5 h-5 text-[#38bdf8]" />
                </div>
              ) : (
                <img
                  src={photoPreviewUrl}
                  alt={selectedPhotoFile.name}
                  className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-white truncate">{selectedPhotoFile.name}</p>
                <p className="text-[10px] text-[#38bdf8]">
                  {(selectedPhotoFile.size / 1024).toFixed(0)} KB
                </p>
              </div>
              <button
                type="button"
                data-sfx="cancel"
                onClick={clearSelectedPhoto}
                className="kuro-press p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </AnimatedExpandablePanel>

        <AnimatedExpandablePanel isOpen={showStickerBar}>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {KURO_STICKER_TOKENS.filter(
              (st) => !st.packId || equippedStickerPackIds.includes(st.packId)
            ).map((st) => {
              const Icon = st.icon;
              return (
                <button
                  key={st.id}
                  type="button"
                  data-sfx="confirm"
                  onClick={() =>
                    setCommentInput((prev) =>
                      `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${st.token} `.slice(0, maxCommentLength)
                    )
                  }
                  style={{ borderColor: `${st.color}55` }}
                  className="kuro-press min-h-[34px] px-2.5 py-1 rounded-full bg-[#101a2f] border text-[11px] font-extrabold text-slate-100 whitespace-nowrap hover:bg-[#162645] inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: st.color }} />
                  <span>{st.label}</span>
                </button>
              );
            })}
            {equippedStickerPackIds
              .filter((packId) => packId !== 'pack_kuro_party' && packId !== 'pack_sakura_chibi')
              .flatMap((packId) => {
                const visual = getStickerPackVisual(packId);
                return visual.badges.map((badgeLabel, bIdx) => ({
                  key: `${packId}_${bIdx}`,
                  token: `[Kuro:Pack:${packId}:${badgeLabel}]`,
                  label: badgeLabel,
                  color: visual.accentColor,
                  secondaryColor: visual.secondaryColor,
                  universeSlug: visual.universeSlug,
                  editionIndex: visual.editionIndex,
                  frameShape: visual.frameShape,
                  slot: (bIdx % 3) as 0 | 1 | 2,
                }));
              })
              .map((stk) => (
                <button
                  key={stk.key}
                  type="button"
                  data-sfx="confirm"
                  onClick={() =>
                    setCommentInput((prev) =>
                      `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${stk.token} `.slice(0, maxCommentLength)
                    )
                  }
                  style={{ borderColor: `${stk.color}55` }}
                  className="kuro-press min-h-[34px] px-2.5 py-1 rounded-full bg-[#101a2f] border text-[11px] font-extrabold text-slate-100 whitespace-nowrap hover:bg-[#162645] inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
                >
                  <SingleStickerSvg
                    universeSlug={stk.universeSlug}
                    slot={stk.slot}
                    editionIndex={stk.editionIndex}
                    frameShape={stk.frameShape}
                    accentColor={stk.color}
                    secondaryColor={stk.secondaryColor}
                    size={18}
                    className="shrink-0"
                  />
                  <span>{stk.label}</span>
                </button>
              ))}
          </div>
        </AnimatedExpandablePanel>

        <AnimatedExpandablePanel isOpen={isCapsuleMode && Boolean(onScheduleTimeCapsule)}>
          <div
            data-testid="time_capsule_scheduler_panel"
            className="p-2.5 rounded-xl bg-[#0d182d] border border-[#2596be]/40 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold text-[#38bdf8] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {tx(language, "Schedule as Time Capsule (Confidential until unlock)", "Jadwalkan sebagai Kapsul Waktu (Terkunci hingga terbuka)")}
                </span>
              </span>
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setIsCapsuleMode(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="datetime-local"
                value={capsuleDateTime}
                onChange={(e) => setCapsuleDateTime(e.target.value)}
                aria-label={tx(language, "Time capsule unlock time", "Waktu buka kapsul waktu")}
                className="min-h-[38px] rounded-lg bg-[#081020] border border-[#213354] px-2.5 text-[11px] text-white"
              />
              <select
                value={capsuleTimezone}
                onChange={(e) => setCapsuleTimezone(e.target.value)}
                aria-label={tx(language, "Capsule timezone", "Zona waktu kapsul")}
                className="min-h-[38px] rounded-lg bg-[#081020] border border-[#213354] px-2.5 text-[11px] text-slate-200"
              >
                {Array.from(
                  new Set([
                    capsuleTimezone,
                    'Asia/Jakarta',
                    'Asia/Makassar',
                    'Asia/Jayapura',
                    'Asia/Tokyo',
                    'UTC',
                    'America/New_York',
                  ])
                ).map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AnimatedExpandablePanel>

        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.heic,.gif,image/png,image/jpeg,image/heic,image/heif,image/gif"
            onChange={handlePhotoChange}
            className="hidden"
          />

          <div className="flex-1 flex items-center gap-2 bg-[#121c30] border border-[#21304f] focus-within:border-[#38bdf8] rounded-full px-3.5 py-1.5 min-h-[42px] transition-colors duration-150">
            <input
              ref={composerInputRef}
              type="text"
              maxLength={maxCommentLength}
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value.slice(0, maxCommentLength))}
              placeholder={
                isCapsuleMode
                  ? tx(language, "Write a confidential message for the future...", "Tulis pesan rahasia untuk masa depan...")
                  : tx(language, "Brave soul! Go forge those trending comments!", "Jiwa pemberani! Tulis komentar terbaikmu!")
              }
              className="flex-1 bg-transparent text-xs text-white placeholder-slate-400 outline-none min-w-0"
            />
            {commentInput.length > 0 && (
              <span
                className={`text-[10px] font-bold tabular-nums shrink-0 ${
                  commentInput.length >= maxCommentLength * 0.9 ? 'text-amber-400' : 'text-slate-500'
                }`}
              >
                {commentInput.length}/{maxCommentLength}
              </span>
            )}
          </div>

          {onScheduleTimeCapsule && (
            <button
              type="button"
              data-sfx={isCapsuleMode ? 'toggleOff' : 'toggleOn'}
              onClick={() => setIsCapsuleMode((v) => !v)}
              data-testid="comment_time_capsule_toggle"
              aria-pressed={isCapsuleMode}
              aria-label={tx(language, "Time Capsule Mode", "Mode Kapsul Waktu")}
              title={tx(language, "Time Capsule", "Kapsul Waktu")}
              className={`kuro-press w-10 h-10 rounded-full border transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer ${
                isCapsuleMode
                  ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                  : 'bg-[#121c30] hover:bg-[#1a2944] border-[#21304f] text-slate-300'
              }`}
            >
              <Clock className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            data-sfx={composerSpoiler ? 'toggleOff' : 'toggleOn'}
            onClick={() => setComposerSpoiler((v) => !v)}
            data-testid="comment_spoiler_toggle"
            aria-pressed={composerSpoiler}
            aria-label={tx(language, "Mark comment as spoiler", "Tandai komentar sebagai spoiler")}
            title={tx(language, "Mark as Spoiler", "Tandai sebagai Spoiler")}
            className={`kuro-press w-10 h-10 rounded-full border transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer ${
              composerSpoiler
                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                : 'bg-[#121c30] hover:bg-[#1a2944] border-[#21304f] text-slate-300'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-sfx="regular"
            onClick={() => fileInputRef.current?.click()}
            aria-label={tx(language, "Attach photo", "Unggah foto komentar")}
            className="kuro-press w-10 h-10 rounded-full bg-[#121c30] hover:bg-[#1a2944] border border-[#21304f] text-slate-300 hover:text-[#38bdf8] transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer"
            title=".PNG, .JPG, .JPEG, .HEIC, .GIF"
          >
            <ImagePlus className="w-4 h-4" />
          </button>

          {allowCommentReactions && (
            <button
              type="button"
              data-sfx={showStickerBar ? 'toggleOff' : 'toggleOn'}
              onClick={() => setShowStickerBar((p) => !p)}
              aria-label={tx(language, "KuroTube Stickers", "Stiker KuroTube")}
              className={`kuro-press w-10 h-10 rounded-full border transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer ${
                showStickerBar
                  ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                  : 'bg-[#121c30] hover:bg-[#1a2944] border-[#21304f] text-slate-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </button>
          )}

          {(commentInput.trim() || selectedPhotoFile) && (
            <button
              type="submit"
              data-sfx="none"
              disabled={isSending}
              aria-label={tx(language, "Send comment", "Kirim komentar")}
              className="kuro-press w-10 h-10 rounded-full bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-50 text-white transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer shadow-lg shadow-[#2596be]/30"
            >
              {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          )}
        </form>
      </div>
      )}

      {/* Edit Time Capsule Modal */}
      <AnimatePresence>
        {editingCapsule && onUpdateTimeCapsule && (
          <AnimatedBackdrop
            data-sfx="cancel"
            onClick={() => setEditingCapsule(null)}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          >
            <AnimatedModalDialog
              ariaLabel={tx(language, "Edit Time Capsule", "Ubah Kapsul Waktu")}
              className="w-full max-w-md rounded-2xl bg-[#0c1528] border border-[#243456] p-4 space-y-3"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-white">
                    {tx(language, "Edit Time Capsule", "Ubah Kapsul Waktu")}
                  </h3>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setEditingCapsule(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  maxLength={1500}
                  value={editCapsuleText}
                  onChange={(e) => setEditCapsuleText(e.target.value)}
                  className="w-full rounded-xl bg-[#070e1c] border border-[#213354] p-2.5 text-xs text-white outline-none focus:border-[#38bdf8]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="datetime-local"
                    value={editCapsuleDateTime}
                    onChange={(e) => setEditCapsuleDateTime(e.target.value)}
                    className="min-h-[40px] rounded-xl bg-[#070e1c] border border-[#213354] px-2.5 text-xs text-white"
                  />
                  <select
                    value={editCapsuleTimezone}
                    onChange={(e) => setEditCapsuleTimezone(e.target.value)}
                    className="min-h-[40px] rounded-xl bg-[#070e1c] border border-[#213354] px-2.5 text-xs text-slate-200"
                  >
                    {Array.from(
                      new Set([
                        editCapsuleTimezone,
                        'Asia/Jakarta',
                        'Asia/Makassar',
                        'Asia/Jayapura',
                        'Asia/Tokyo',
                        'UTC',
                        'America/New_York',
                      ])
                    ).map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setEditingCapsule(null)}
                    className="min-h-[40px] px-4 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 cursor-pointer"
                  >
                    {tx(language, "Cancel", "Batal")}
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={async () => {
                      await onUpdateTimeCapsule(editingCapsule.id, {
                        text: editCapsuleText,
                        localDateTimeStr: editCapsuleDateTime,
                        timezone: editCapsuleTimezone,
                      });
                      setEditingCapsule(null);
                    }}
                    className="min-h-[40px] px-4 rounded-xl bg-[#2596be] text-xs font-bold text-white cursor-pointer"
                  >
                    {tx(language, "Save Changes", "Simpan Perubahan")}
                  </button>
                </div>
              </div>
            </AnimatedModalDialog>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <AnimatedBackdrop
            data-sfx="cancel"
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4"
          >
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => setLightboxImage(null)}
              className="kuro-press self-end mb-3 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors duration-150"
            >
              <X className="w-5 h-5" />
            </button>
            <AnimatedModalDialog
              ariaLabel={lightboxImage.name || 'Comment photo'}
              className="flex flex-col items-center justify-center max-w-full"
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.name || 'Comment photo'}
                className="max-w-full max-h-[80vh] rounded-xl object-contain"
              />
              {lightboxImage.name && (
                <span className="mt-2 text-xs text-slate-300">{lightboxImage.name}</span>
              )}
            </AnimatedModalDialog>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    </div>
  );
};
