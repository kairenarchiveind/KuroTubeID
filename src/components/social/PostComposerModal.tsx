import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BarChart2,
  CalendarClock,
  CheckCircle2,
  Clock,
  Film,
  Globe,
  Hash,
  ImagePlus,
  MoreVertical,
  Pin,
  Plus,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatedExpandablePanel, AnimatedFade } from '../common/MotionPrimitives';
import { Avatar } from '../common/Displays';
import { CommunityPostDoc, SharedVideoSnapshot, VideoItem } from '../../types';
import { authService } from '../../services';
import { getPublicVideoDocs, toVideoItem } from '../../services/videoService';
import { buildSharedVideoSnapshot, saveDynamicPost } from '../../services/socialService';
import { useToastStore } from '../../store/useToastStore';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { soundManager } from '../../services/soundManager';
import { enSeed, getLocaleUi, useT, type LocaleBundle } from '../../i18n';

export type ComposerInitialMode = 'default' | 'poll' | 'video' | 'schedule';

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  channelId?: string;
  circleId?: string;
  circleName?: string;
  authorName?: string;
  authorAvatar?: string;
  initialText?: string;
  initialSharedVideo?: SharedVideoSnapshot;
  initialMode?: ComposerInitialMode;
  editingPost?: CommunityPostDoc | null;
  onSaved: (post: CommunityPostDoc) => void;
}

const POST_VIBES: {
  id: string;
  uiKey: keyof LocaleBundle['ui']['postComposer']['vibes'];
  enLabel: string;
  idLabel: string;
  tag: string;
  color: string;
  bg: string;
  border: string;
}[] = [
  { id: 'update', uiKey: 'update', enLabel: enSeed.ui.postComposer.vibes.update, idLabel: 'Update', tag: '#rilisbaru', color: '#7dd3fc', bg: '#0c233a', border: '#2596be' },
  { id: 'sakuga', uiKey: 'sakuga', enLabel: enSeed.ui.postComposer.vibes.sakuga, idLabel: 'Sakuga', tag: '#sakuga', color: '#f9a8d4', bg: '#2b1328', border: '#ec4899' },
  { id: 'musik', uiKey: 'music', enLabel: enSeed.ui.postComposer.vibes.music, idLabel: 'Musik', tag: '#musik', color: '#c4b5fd', bg: '#1e1636', border: '#8b5cf6' },
  { id: 'diskusi', uiKey: 'discussion', enLabel: enSeed.ui.postComposer.vibes.discussion, idLabel: 'Diskusi', tag: '#anime', color: '#6ee7b7', bg: '#0d2922', border: '#10b981' },
  { id: 'bts', uiKey: 'bts', enLabel: enSeed.ui.postComposer.vibes.bts, idLabel: 'Di Balik Layar', tag: '#behindthescenes', color: '#fcd34d', bg: '#2a1d0a', border: '#f59e0b' },
];

const QUICK_TOPICS = ['#anime', '#sakuga', '#musik', '#behindthescenes', '#rilisbaru'];

const QUICK_STILLS = [
  './thumbnails/demo_vid_01.jpg',
  './thumbnails/demo_vid_03.jpg',
  './thumbnails/demo_vid_07.jpg',
  './thumbnails/banner_1.jpg',
  './thumbnails/banner_2.jpg',
  './thumbnails/demo_short_01.jpg',
];

const QUICK_TEMPLATES: {
  id: string;
  uiKey: keyof LocaleBundle['ui']['postComposer']['templates'];
  enLabel: string;
  idLabel: string;
  enText: string;
  idText: string;
  vibeId: string;
}[] = [
  {
    id: 'rilis',
    uiKey: 'release',
    enLabel: enSeed.ui.postComposer.templates.release.label,
    idLabel: 'Pengumuman Rilis',
    vibeId: 'update',
    enText: enSeed.ui.postComposer.templates.release.text,
    idText: 'Episode terbaru sudah tayang sekarang! Adegan mana yang paling bikin merinding? #rilisbaru #anime',
  },
  {
    id: 'tanya',
    uiKey: 'tanya',
    enLabel: enSeed.ui.postComposer.templates.tanya.label,
    idLabel: 'Tanya Penggemar',
    vibeId: 'diskusi',
    enText: enSeed.ui.postComposer.templates.tanya.text,
    idText: 'Menurut kalian, momen atau karakter terbaik minggu ini jatuh ke siapa? Tulis pendapat kalian di komentar! #anime',
  },
  {
    id: 'sakuga',
    uiKey: 'sakuga',
    enLabel: enSeed.ui.postComposer.templates.sakuga.label,
    idLabel: 'Sorotan Sakuga',
    vibeId: 'sakuga',
    enText: enSeed.ui.postComposer.templates.sakuga.text,
    idText: 'Breakdown animasi frame-by-frame favorit di adegan klimaks kali ini. Detail geraknya luar biasa! #sakuga',
  },
  {
    id: 'bts',
    uiKey: 'bts',
    enLabel: enSeed.ui.postComposer.templates.bts.label,
    idLabel: 'Di Balik Layar',
    vibeId: 'bts',
    enText: enSeed.ui.postComposer.templates.bts.text,
    idText: 'Cuplikan proses produksi minggu ini sebelum masuk tahap final render! #behindthescenes',
  },
];

const formatLocalDatetimeValue = (date: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
};

const ExistingImageThumb: React.FC<{ url: string; onRemove: () => void }> = ({ url, onRemove }) => {
  const { t, tf } = useT();
  const resolved = useMediaUrl(url);
  const src = safeMediaUrl(resolved, url);
  return (
    <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-900 border border-[#243659]">
      {src && <img src={src} alt={t('Attachment', 'Lampiran')} className="w-full h-full object-cover" />}
      <button
        type="button"
        data-sfx="cancel"
        onClick={onRemove}
        aria-label={t('Remove image', 'Hapus gambar')}
        className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/80 text-white flex items-center justify-center border border-white/20 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const PostComposerModal: React.FC<PostComposerModalProps> = ({
  isOpen,
  onClose,
  channelId,
  circleId,
  circleName,
  authorName,
  authorAvatar,
  initialText = '',
  initialSharedVideo,
  initialMode = 'default',
  editingPost,
  onSaved,
}) => {
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const currentUser = authService.getCurrentUser();

  const [content, setContent] = useState(initialText);
  const [keptImages, setKeptImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [newPreviews, setNewPreviews] = useState<string[]>([]);

  const [showPoll, setShowPoll] = useState(false);
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);

  const [sharedVideo, setSharedVideo] = useState<SharedVideoSnapshot | undefined>(initialSharedVideo);
  const [showVideoPicker, setShowVideoPicker] = useState(false);
  const [videoSearch, setVideoSearch] = useState('');
  const [availableVideos, setAvailableVideos] = useState<VideoItem[]>([]);

  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduledLocal, setScheduledLocal] = useState('');
  const [pinned, setPinned] = useState(false);
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState<string>('update');
  const [showQuickStrip, setShowQuickStrip] = useState(true);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingPost) {
      setContent(editingPost.content);
      setKeptImages(editingPost.imageUrls || (editingPost.imageUrl ? [editingPost.imageUrl] : []));
      setNewFiles([]);
      setShowPoll(Boolean(editingPost.pollOptions && editingPost.pollOptions.length > 0));
      setPollOptions(
        editingPost.pollOptions && editingPost.pollOptions.length > 0
          ? editingPost.pollOptions.map((o) => o.text)
          : ['', '']
      );
      setSharedVideo(editingPost.sharedVideo);
      setPinned(Boolean(editingPost.pinned));
      setIsSpoiler(Boolean(editingPost.isSpoiler));
      setShowSchedule(Boolean(editingPost.scheduledAt));
      setScheduledLocal(
        editingPost.scheduledAt ? formatLocalDatetimeValue(new Date(editingPost.scheduledAt)) : ''
      );
      setShowVideoPicker(false);
    } else {
      setContent(initialText);
      setKeptImages([]);
      setNewFiles([]);
      setShowPoll(initialMode === 'poll');
      setPollOptions(['', '']);
      setSharedVideo(initialSharedVideo);
      setPinned(false);
      setIsSpoiler(false);
      setShowSchedule(initialMode === 'schedule');
      setScheduledLocal('');
      setShowVideoPicker(initialMode === 'video');
    }
    setShowOptionsMenu(false);
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 60);
  }, [isOpen, editingPost, initialText, initialSharedVideo, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const urls = newFiles.map((f) => URL.createObjectURL(f));
    setNewPreviews(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [newFiles]);

  useEffect(() => {
    if (!showVideoPicker) return;
    getPublicVideoDocs({ type: 'all' })
      .then((docs) => setAvailableVideos(docs.map((d) => toVideoItem(d, language))))
      .catch(() => {});
  }, [showVideoPicker, language]);

  if (!isOpen) return null;

  const displayAuthorName =
    authorName || editingPost?.authorName || currentUser?.displayName || 'Hoshino Atelier';
  const displayAuthorAvatar =
    authorAvatar || editingPost?.authorAvatar || currentUser?.avatarUrl || './thumbnails/avatar_crest.jpg';
  const displayHandle =
    editingPost?.authorUsername || currentUser?.username || 'hoshino.atelier';

  const totalImages = keptImages.length + newFiles.length;
  const charCount = content.length;
  const charPct = Math.min(100, Math.round((charCount / 2000) * 100));
  const hasPayload = Boolean(content.trim() || totalImages > 0 || sharedVideo);

  const handleSelectFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    const room = Math.max(0, 9 - keptImages.length - newFiles.length);
    if (room === 0) {
      addToast(t('Maximum 9 images per post.', 'Maksimal 9 gambar per postingan.'), 'warning');
      return;
    }
    setNewFiles((prev) => [...prev, ...selected.slice(0, room)]);
    e.target.value = '';
  };

  const handlePickQuickStill = (stillUrl: string) => {
    if (keptImages.includes(stillUrl)) {
      soundManager.playCancel();
      setKeptImages((prev) => prev.filter((u) => u !== stillUrl));
      return;
    }
    if (totalImages >= 9) {
      addToast(t('Maximum 9 images per post.', 'Maksimal 9 gambar per postingan.'), 'warning');
      return;
    }
    soundManager.playConfirm();
    setKeptImages((prev) => [...prev, stillUrl]);
  };

  const appendQuickTag = (tag: string) => {
    soundManager.playRegular();
    setContent((prev) => {
      const trimmed = prev.trimEnd();
      if (trimmed.includes(tag)) return prev;
      return trimmed ? `${trimmed} ${tag} ` : `${tag} `;
    });
  };

  const handleSelectVibe = (vibe: (typeof POST_VIBES)[number]) => {
    setSelectedVibe(vibe.id);
    appendQuickTag(vibe.tag);
  };

  const applySchedulePreset = (hoursLater: number | 'tonight' | 'tomorrowNoon') => {
    soundManager.playConfirm();
    const d = new Date();
    if (hoursLater === 'tonight') {
      d.setHours(19, 0, 0, 0);
      if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
    } else if (hoursLater === 'tomorrowNoon') {
      d.setDate(d.getDate() + 1);
      d.setHours(12, 0, 0, 0);
    } else {
      d.setHours(d.getHours() + hoursLater);
    }
    setScheduledLocal(formatLocalDatetimeValue(d));
  };

  const handleSave = async () => {
    setSubmitting(true);
    try {
      const scheduledIso =
        showSchedule && scheduledLocal ? new Date(scheduledLocal).toISOString() : undefined;
      const saved = await saveDynamicPost({
        id: editingPost?.id,
        channelId,
        circleId,
        circleName,
        content,
        keepImageUrls: keptImages,
        imageFiles: newFiles,
        pollOptionsText: showPoll ? pollOptions : undefined,
        sharedVideo,
        scheduledAt: scheduledIso,
        pinned,
        isSpoiler,
      });
      soundManager.playConfirm();
      addToast(
        saved.status === 'scheduled'
          ? t('Post scheduled for automatic publishing.', 'Postingan dijadwalkan untuk terbit otomatis.')
          : editingPost
          ? t('Post updated.', 'Postingan diperbarui.')
          : t('Post published successfully!', 'Postingan berhasil diterbitkan!'),
        'success'
      );
      onSaved(saved);
      onClose();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save post.', 'Gagal menyimpan postingan.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredVideos = availableVideos
    .filter((v) =>
      !videoSearch.trim()
        ? true
        : v.title.toLowerCase().includes(videoSearch.toLowerCase()) ||
          v.channelName.toLowerCase().includes(videoSearch.toLowerCase())
    )
    .slice(0, 12);

  const headerTitle = editingPost
    ? t('Edit post', 'Edit postingan')
    : circleName
    ? tf("postIn", "Posting di {circleName}", { circleName })
    : t('Create post', 'Buat postingan');

  const submitLabel = submitting
    ? t('Posting...', 'Mengirim...')
    : showSchedule && scheduledLocal
    ? t('Schedule', 'Jadwalkan')
    : editingPost
    ? t('Save', 'Simpan')
    : t('Post', 'Posting');

  return (
    <div
      data-testid="post_composer_fullscreen"
      className="fixed inset-0 z-[110] flex flex-col font-['KuroFont'] text-slate-100 overflow-hidden"
      style={{ backgroundColor: '#050914', isolation: 'isolate' }}
    >
      {/* Clean Minimal Sticky Header (Reference 1 Hierarchy + KuroTube Polish) */}
      <header
        className="shrink-0 px-3 sm:px-5 py-3 flex items-center justify-between gap-3"
        style={{
          backgroundColor: '#070d1b',
          borderBottom: '1px solid #16223b',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={t('Close composer', 'Tutup composer')}
            className="kuro-press w-10 h-10 rounded-full flex items-center justify-center text-slate-200 hover:bg-white/10 cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-white truncate leading-tight">
              {headerTitle}
            </h1>
            {circleName && (
              <p className="text-[11px] text-[#7dd3fc] truncate">{t('Community', 'Komunitas')} • {circleName}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          data-sfx="none"
          disabled={submitting}
          data-testid="composer_submit_post_button"
          onClick={handleSave}
          className="kuro-press min-h-[38px] px-4 rounded-full text-xs sm:text-sm font-black inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-all"
          style={{
            backgroundColor: hasPayload ? '#38bdf8' : '#1b263d',
            color: hasPayload ? '#04101f' : '#64748b',
            boxShadow: hasPayload ? '0 0 18px rgba(56,189,248,0.28)' : 'none',
          }}
        >
          {showSchedule && scheduledLocal ? (
            <CalendarClock className="w-3.5 h-3.5" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          <span>{submitLabel}</span>
        </button>
      </header>

      {/* Scrollable Writing Canvas & Interactive Studio Modules */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="w-full max-w-2xl mx-auto min-h-full px-4 sm:px-5 pt-3.5 pb-4 flex flex-col gap-3.5">
          {/* Author Identity Row + Full-Width Status Control Strip (no dead gaps) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar
                  src={displayAuthorAvatar}
                  fallbackText={displayAuthorName.slice(0, 2).toUpperCase()}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-white truncate leading-tight">
                    {displayAuthorName}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">@{displayHandle}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1"
                  style={{
                    backgroundColor: showSchedule && scheduledLocal ? '#2a1c08' : '#0f1c33',
                    border:
                      showSchedule && scheduledLocal
                        ? '1px solid #f59e0b'
                        : '1px solid #223559',
                    color: showSchedule && scheduledLocal ? '#fcd34d' : '#7dd3fc',
                  }}
                >
                  {showSchedule && scheduledLocal ? (
                    <CalendarClock className="w-3 h-3" />
                  ) : (
                    <Globe className="w-3 h-3" />
                  )}
                  <span>{showSchedule && scheduledLocal ? t('Scheduled', 'Terjadwal') : t('Public', 'Publik')}</span>
                </span>
                <button
                  type="button"
                  data-sfx="regular"
                  aria-label={t('More options', 'Opsi tambahan')}
                  onClick={() => setShowOptionsMenu((o) => !o)}
                  className="kuro-press w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-300 cursor-pointer"
                  style={{
                    backgroundColor: showOptionsMenu ? '#1a2946' : '#121c30',
                    border: '1px solid #243658',
                  }}
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Full-Width Evenly Spaced Controls */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setShowSchedule((p) => !p)}
                className="kuro-press min-h-[34px] px-2 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: showSchedule ? '#2a1c08' : '#0d1526',
                  border: showSchedule ? '1px solid #f59e0b' : '1px solid #1e2d4a',
                  color: showSchedule ? '#fcd34d' : '#cbd5e1',
                }}
              >
                <CalendarClock className="w-3.5 h-3.5" />
                <span>{showSchedule && scheduledLocal ? t('Scheduled', 'Terjadwal') : t('Schedule', 'Jadwalkan')}</span>
              </button>

              <button
                type="button"
                data-sfx={isSpoiler ? 'toggleOff' : 'toggleOn'}
                data-testid="composer_spoiler_toggle"
                aria-pressed={isSpoiler}
                onClick={() => setIsSpoiler((s) => !s)}
                className="kuro-press min-h-[34px] px-2 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: isSpoiler ? '#2d1f09' : '#0d1526',
                  border: isSpoiler ? '1px solid #f59e0b' : '1px solid #1e2d4a',
                  color: isSpoiler ? '#fcd34d' : '#cbd5e1',
                }}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Spoiler</span>
              </button>

              <button
                type="button"
                data-sfx={pinned ? 'toggleOff' : 'toggleOn'}
                aria-pressed={pinned}
                onClick={() => setPinned((p) => !p)}
                className="kuro-press min-h-[34px] px-2 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: pinned ? '#2d1328' : '#0d1526',
                  border: pinned ? '1px solid #f472b6' : '1px solid #1e2d4a',
                  color: pinned ? '#f9a8d4' : '#cbd5e1',
                }}
              >
                <Pin className="w-3.5 h-3.5" />
                <span>{t('Pin', 'Sematkan')}</span>
              </button>
            </div>

            {showOptionsMenu && (
              <div
                className="p-2.5 rounded-xl flex items-center justify-between gap-2 text-[11px]"
                style={{
                  backgroundColor: '#0c1528',
                  border: '1px solid #223559',
                }}
              >
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setShowQuickStrip((s) => !s)}
                  className="font-bold text-[#7dd3fc] cursor-pointer"
                >
                  {showQuickStrip ? t('Hide Scene Strip', 'Sembunyikan Strip Cuplikan') : t('Show Scene Strip', 'Tampilkan Strip Cuplikan')}
                </button>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    setContent('');
                    setKeptImages([]);
                    setNewFiles([]);
                    setSharedVideo(undefined);
                    setShowPoll(false);
                    setShowSchedule(false);
                    setPinned(false);
                    setIsSpoiler(false);
                    setShowOptionsMenu(false);
                  }}
                  className="font-bold text-rose-300 cursor-pointer"
                >
                  {t('Reset Draft', 'Reset Draf')}
                </button>
              </div>
            )}
          </div>

          {/* KuroTube-Exclusive Feature: Vibe / Mood Post Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 shrink-0">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-slate-400 shrink-0 mr-1">
              <Sparkles className="w-3 h-3 text-[#38bdf8]" />
              <span>Vibe</span>
            </span>
            {POST_VIBES.map((vibe) => {
              const active = selectedVibe === vibe.id;
              return (
                <button
                  key={vibe.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => handleSelectVibe(vibe)}
                  className="kuro-press px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? vibe.bg : '#0c1322',
                    border: active ? `1px solid ${vibe.border}` : '1px solid #1d2b47',
                    color: active ? vibe.color : '#94a3b8',
                  }}
                >
                  {getLocaleUi(language).postComposer.vibes[vibe.uiKey]}
                </button>
              );
            })}
          </div>

          {/* Expanding Grounded Writing Surface */}
          <div
            className="flex-1 flex flex-col justify-between rounded-2xl p-3.5 gap-3"
            style={{
              backgroundColor: '#09101f',
              border: '1px solid #17243f',
              minHeight: '200px',
            }}
          >
            <textarea
              ref={textareaRef}
              rows={6}
              value={content}
              maxLength={2000}
              onChange={(e) => setContent(e.target.value)}
              data-testid="composer_post_textarea"
              placeholder={t('Share a clip, anime theory, or your next update...', 'Bagikan cuplikan, teori anime, atau pembaruan Anda berikutnya...')}
              className="w-full flex-1 bg-transparent text-[15px] sm:text-base text-white placeholder-slate-500 outline-none resize-none leading-relaxed"
              style={{ minHeight: '140px' }}
            />

            {/* Topic Helper Chips + Character Meter */}
            <div className="space-y-2 pt-2.5" style={{ borderTop: '1px solid #142038' }}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {QUICK_TOPICS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      data-sfx="regular"
                      onClick={() => appendQuickTag(tag)}
                      className="kuro-press px-2 py-0.5 rounded-md text-[11px] font-semibold text-slate-300 inline-flex items-center gap-0.5 shrink-0 cursor-pointer"
                      style={{
                        backgroundColor: '#0d1629',
                        border: '1px solid #1f2f4f',
                      }}
                    >
                      <Hash className="w-2.5 h-2.5 text-[#38bdf8]" />
                      <span>{tag.replace(/^#/, '')}</span>
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-400 tabular-nums shrink-0">
                  {charCount}/2000
                </span>
              </div>
              <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#111b30' }}>
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${charPct}%`,
                    backgroundColor: charPct > 90 ? '#f59e0b' : '#38bdf8',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Quick Templates & Interactive Studio Modules (fills lower empty void cleanly when panels are closed) */}
          {!showPoll && !showSchedule && !showVideoPicker && totalImages === 0 && !sharedVideo && (
            <div className="space-y-3 shrink-0">
              {/* Starter Templates */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                  <span>{t('Creator Quick Templates', 'Template Cepat Kreator')}</span>
                  <span className="text-[#38bdf8]">{t('1-Tap Fill', '1-Ketuk Isi')}</span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {QUICK_TEMPLATES.map((tpl) => {
                    const localizedTpl = getLocaleUi(language).postComposer.templates[tpl.uiKey];
                    const tplText = localizedTpl.text;
                    const tplLabel = localizedTpl.label;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        data-sfx="confirm"
                        onClick={() => {
                          soundManager.playConfirm();
                          setSelectedVibe(tpl.vibeId);
                          setContent((prev) =>
                            prev.trim() ? `${prev.trim()}\n\n${tplText}` : tplText
                          );
                        }}
                        className="kuro-press px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-200 shrink-0 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: '#0b1426',
                          border: '1px solid #1f3154',
                        }}
                      >
                        {tplLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2x2 Quick Studio Attachment Modules */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-sfx="toggleOn"
                  onClick={() => setShowPoll(true)}
                  className="kuro-press p-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                  style={{
                    backgroundColor: '#091121',
                    border: '1px solid #1b2a47',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#38bdf8]"
                    style={{ backgroundColor: '#10243d', border: '1px solid #22446e' }}
                  >
                    <BarChart2 className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{t('Create Poll', 'Buat Polling')}</div>
                    <div className="text-[10px] text-slate-400 truncate">{t('2–5 voting options', '2–5 pilihan suara')}</div>
                  </div>
                </button>

                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => setShowVideoPicker(true)}
                  className="kuro-press p-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                  style={{
                    backgroundColor: '#091121',
                    border: '1px solid #1b2a47',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#f472b6]"
                    style={{ backgroundColor: '#291326', border: '1px solid #592551' }}
                  >
                    <Film className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{t('Clips & Moments', 'Klip & Momen')}</div>
                    <div className="text-[10px] text-slate-400 truncate">{t('Bookmark favorite timestamp', 'Tandai detik favorit')}</div>
                  </div>
                </button>

                <button
                  type="button"
                  data-sfx="toggleOn"
                  onClick={() => setShowSchedule(true)}
                  className="kuro-press p-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                  style={{
                    backgroundColor: '#091121',
                    border: '1px solid #1b2a47',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-amber-300"
                    style={{ backgroundColor: '#261a08', border: '1px solid #573a0d' }}
                  >
                    <CalendarClock className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{t('Schedule Release', 'Jadwal Rilis')}</div>
                    <div className="text-[10px] text-slate-400 truncate">{t('Auto-publish', 'Terbit otomatis')}</div>
                  </div>
                </button>

                <label
                  data-sfx="confirm"
                  className="kuro-press p-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                  style={{
                    backgroundColor: '#091121',
                    border: '1px solid #1b2a47',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-emerald-300"
                    style={{ backgroundColor: '#0d2620', border: '1px solid #1b5245' }}
                  >
                    <ImagePlus className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{t('Photo Gallery', 'Galeri Foto')}</div>
                    <div className="text-[10px] text-slate-400 truncate">{t('Up to 9 images', 'Hingga 9 gambar')}</div>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleSelectFiles}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Attached Images Preview Grid */}
          {totalImages > 0 && (
            <section
              className="rounded-2xl p-3 space-y-2.5"
              style={{
                backgroundColor: '#0a1222',
                border: '1px solid #1e2f50',
              }}
            >
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span className="inline-flex items-center gap-1.5">
                  <ImagePlus className="w-4 h-4 text-[#38bdf8]" />
                  <span>{tf("imageAttachments9", "Lampiran Gambar ({totalImages}/9)", { totalImages })}</span>
                </span>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    setKeptImages([]);
                    setNewFiles([]);
                  }}
                  className="text-[11px] font-bold text-rose-400 cursor-pointer"
                >
                  {t('Clear All', 'Hapus Semua')}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {keptImages.map((url, idx) => (
                  <ExistingImageThumb
                    key={`${url}_${idx}`}
                    url={url}
                    onRemove={() => setKeptImages((prev) => prev.filter((_, i) => i !== idx))}
                  />
                ))}
                {newPreviews.map((blobUrl, idx) => (
                  <div
                    key={`new_${idx}`}
                    className="relative aspect-square rounded-xl overflow-hidden bg-slate-900 border border-[#38bdf8]/50"
                  >
                    <img src={blobUrl} alt={t('New', 'Baru')} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setNewFiles((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label={t('Remove new image', 'Hapus gambar baru')}
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/80 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {totalImages < 9 && (
                  <label
                    data-sfx="confirm"
                    className="aspect-square rounded-xl flex flex-col items-center justify-center gap-1 text-slate-300 cursor-pointer"
                    style={{
                      backgroundColor: '#070d1a',
                      border: '1.5px dashed #2e4a7a',
                    }}
                  >
                    <Plus className="w-5 h-5 text-[#38bdf8]" />
                    <span className="text-[10px] font-bold">{t('Add', 'Tambah')}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleSelectFiles}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </section>
          )}

          {/* Shared Video Preview + KuroTube Timestamp Bookmark */}
          <AnimatePresence initial={false}>
            {sharedVideo && (
              <AnimatedFade key="shared-video-preview">
                <div
                  className="p-3 rounded-2xl space-y-2.5"
                  style={{
                    backgroundColor: '#0a1222',
                    border: '1px solid #2596be',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={sharedVideo.thumbnailUrl}
                      alt={sharedVideo.title}
                      className="w-24 aspect-video rounded-xl object-cover shrink-0 bg-slate-900"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-black uppercase text-[#38bdf8] flex items-center gap-1">
                        <Film className="w-3 h-3" />
                        <span>KuroTube Clip</span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white truncate">
                        {sharedVideo.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {sharedVideo.channelName}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setSharedVideo(undefined)}
                      aria-label={t('Remove attached video', 'Hapus video terlampir')}
                      className="kuro-press p-2 rounded-xl text-slate-400 cursor-pointer"
                      style={{ backgroundColor: '#111b30' }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Timestamp Bookmark Feature */}
                  <div
                    className="flex items-center justify-between gap-2 pt-2 text-[11px]"
                    style={{ borderTop: '1px solid #162542' }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t('Bookmark Moment Start (sec)', 'Tandai Mulai Momen (detik)')}</span>
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={36000}
                      value={sharedVideo.startAtSec ?? ''}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSharedVideo((prev) =>
                          prev
                            ? {
                                ...prev,
                                startAtSec:
                                  e.target.value === '' || !Number.isFinite(val) || val <= 0
                                    ? undefined
                                    : Math.floor(val),
                              }
                            : prev
                        );
                      }}
                      placeholder="0"
                      className="w-20 rounded-lg px-2 py-1 text-right text-xs font-mono text-white outline-none"
                      style={{
                        backgroundColor: '#060c18',
                        border: '1px solid #24385c',
                      }}
                    />
                  </div>
                </div>
              </AnimatedFade>
            )}
          </AnimatePresence>

          {/* Interactive Poll Editor */}
          <AnimatedExpandablePanel isOpen={showPoll}>
            <div
              className="p-3.5 rounded-2xl space-y-2.5"
              style={{
                backgroundColor: '#0a1222',
                border: '1px solid #2596be',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#38bdf8] flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4" />
                  <span>{tf("pollOptions5", "Opsi Polling ({pollOptionsCount}/5)", { pollOptionsCount: pollOptions.length })}</span>
                </span>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setShowPoll(false)}
                  className="text-[11px] font-bold text-rose-400 cursor-pointer"
                >
                  {t('Close', 'Tutup')}
                </button>
              </div>
              {pollOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-lg text-[11px] font-black text-[#7dd3fc] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: '#0f243d',
                      border: '1px solid #2596be',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) =>
                      setPollOptions((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))
                    }
                    placeholder={tf("option", "Pilihan {value1}", { value1: idx + 1 })}
                    className="flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm text-white outline-none"
                    style={{
                      backgroundColor: '#060c18',
                      border: '1px solid #213457',
                    }}
                  />
                  {pollOptions.length > 2 && (
                    <button
                      type="button"
                      data-sfx="cancel"
                      aria-label={t('Remove option', 'Hapus pilihan')}
                      onClick={() => setPollOptions((prev) => prev.filter((_, i) => i !== idx))}
                      className="kuro-press p-2 rounded-lg text-slate-400 cursor-pointer"
                      style={{ backgroundColor: '#111b30' }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
              {pollOptions.length < 5 && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setPollOptions((prev) => [...prev, ''])}
                  className="kuro-press w-full min-h-[38px] rounded-xl text-xs font-bold text-[#38bdf8] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: '#070d1a',
                    border: '1px dashed #2596be',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('Add Option', 'Tambah Pilihan')}</span>
                </button>
              )}
            </div>
          </AnimatedExpandablePanel>

          {/* Interactive Schedule Editor with Presets */}
          <AnimatedExpandablePanel isOpen={showSchedule}>
            <div
              className="p-3.5 rounded-2xl space-y-2.5"
              style={{
                backgroundColor: '#0a1222',
                border: '1px solid #d97706',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4" />
                  <span>{t('Auto-Publish Schedule', 'Jadwal Terbit Otomatis')}</span>
                </label>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    setShowSchedule(false);
                    setScheduledLocal('');
                  }}
                  className="text-[11px] font-bold text-slate-400 cursor-pointer"
                >
                  {t('Cancel', 'Batalkan')}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => applySchedulePreset(1)}
                  className="min-h-[34px] px-2 rounded-lg text-[11px] font-bold text-amber-200 cursor-pointer"
                  style={{ backgroundColor: '#1c1509', border: '1px solid #92400e' }}
                >
                  {t('+1 Hour', '+1 Jam')}
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => applySchedulePreset('tonight')}
                  className="min-h-[34px] px-2 rounded-lg text-[11px] font-bold text-amber-200 cursor-pointer"
                  style={{ backgroundColor: '#1c1509', border: '1px solid #92400e' }}
                >
                  {t('Tonight 19:00', 'Malam 19:00')}
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => applySchedulePreset('tomorrowNoon')}
                  className="min-h-[34px] px-2 rounded-lg text-[11px] font-bold text-amber-200 cursor-pointer"
                  style={{ backgroundColor: '#1c1509', border: '1px solid #92400e' }}
                >
                  {t('Tomorrow 12:00', 'Besok 12:00')}
                </button>
              </div>
              <input
                type="datetime-local"
                value={scheduledLocal}
                onChange={(e) => setScheduledLocal(e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm text-white outline-none"
                style={{
                  backgroundColor: '#060c18',
                  border: '1px solid #78350f',
                }}
              />
            </div>
          </AnimatedExpandablePanel>

          {/* Interactive Video Picker */}
          <AnimatedExpandablePanel isOpen={showVideoPicker}>
            <div
              className="p-3.5 rounded-2xl space-y-2.5 max-h-60 overflow-y-auto"
              style={{
                backgroundColor: '#0a1222',
                border: '1px solid #2596be',
              }}
            >
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  backgroundColor: '#060c18',
                  border: '1px solid #223457',
                }}
              >
                <Search className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <input
                  type="text"
                  value={videoSearch}
                  onChange={(e) => setVideoSearch(e.target.value)}
                  placeholder={t('Search KuroTube videos to attach...', 'Cari video KuroTube untuk ditautkan...')}
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white outline-none"
                />
              </div>
              {filteredVideos.map((v) => {
                const selected = sharedVideo?.videoId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    data-sfx="confirm"
                    onClick={() => {
                      setSharedVideo(buildSharedVideoSnapshot(v));
                      setShowVideoPicker(false);
                    }}
                    className="kuro-press w-full p-2 rounded-xl flex items-center gap-3 text-left cursor-pointer"
                    style={{
                      backgroundColor: selected ? '#11253e' : '#070d1a',
                      border: selected ? '1px solid #38bdf8' : '1px solid #182742',
                    }}
                  >
                    <img
                      src={v.thumbnailUrl}
                      alt={v.title}
                      className="w-16 aspect-video rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{v.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">{v.channelName}</div>
                    </div>
                    {selected && <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </AnimatedExpandablePanel>
        </div>
      </div>

      {/* Bottom Dock: Quick Scene Stills Strip + Minimal Interactive Icon Toolbar (Reference 1) */}
      <footer
        className="shrink-0"
        style={{
          backgroundColor: '#070d1b',
          borderTop: '1px solid #16223b',
        }}
      >
        {showQuickStrip && (
          <div className="px-3 sm:px-5 pt-2.5 pb-1.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <label
              data-sfx="confirm"
              aria-label={t('Choose photo from device', 'Pilih foto dari perangkat')}
              className="w-14 h-14 rounded-xl shrink-0 flex flex-col items-center justify-center gap-0.5 text-[#38bdf8] cursor-pointer"
              style={{
                backgroundColor: '#0d182e',
                border: '1.5px dashed #294978',
              }}
            >
              <ImagePlus className="w-4 h-4" />
              <span className="text-[9px] font-bold">{t('Gallery', 'Galeri')}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleSelectFiles}
                className="hidden"
              />
            </label>

            {QUICK_STILLS.map((stillUrl, idx) => {
              const chosen = keptImages.includes(stillUrl);
              return (
                <button
                  key={stillUrl}
                  type="button"
                  data-sfx="regular"
                  onClick={() => handlePickQuickStill(stillUrl)}
                  aria-label={tf("attachScene", "Lampirkan cuplikan {value1}", { value1: idx + 1 })}
                  className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 cursor-pointer"
                  style={{
                    border: chosen ? '2px solid #38bdf8' : '1px solid #1e2d4a',
                  }}
                >
                  <img
                    src={stillUrl}
                    alt={tf("scene", "Cuplikan {value1}", { value1: idx + 1 })}
                    className="w-full h-full object-cover"
                  />
                  {chosen && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#38bdf8] text-[#04101f] flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className="px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {/* Poll Icon */}
            <button
              type="button"
              data-sfx={showPoll ? 'toggleOff' : 'toggleOn'}
              aria-label={t('Add poll', 'Tambah polling')}
              onClick={() => setShowPoll((p) => !p)}
              className="kuro-press w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: showPoll ? '#102840' : 'transparent',
                color: showPoll ? '#38bdf8' : '#cbd5e1',
              }}
            >
              <BarChart2 className="w-5 h-5" />
            </button>

            {/* Photo Upload Icon with counter dot */}
            <label
              data-sfx="confirm"
              aria-label={t('Upload image', 'Unggah gambar')}
              className="kuro-press relative w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: totalImages > 0 ? '#102840' : 'transparent',
                color: totalImages > 0 ? '#38bdf8' : '#cbd5e1',
              }}
            >
              <ImagePlus className="w-5 h-5" />
              {totalImages > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#38bdf8] text-[#04101f] text-[9px] font-black flex items-center justify-center">
                  {totalImages}
                </span>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleSelectFiles}
                className="hidden"
              />
            </label>

            {/* KuroTube Clip Icon */}
            <button
              type="button"
              data-sfx={showVideoPicker ? 'cancel' : 'confirm'}
              aria-label={t('Attach KuroTube video', 'Tautkan video KuroTube')}
              onClick={() => setShowVideoPicker((p) => !p)}
              className="kuro-press w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: sharedVideo || showVideoPicker ? '#102840' : 'transparent',
                color: sharedVideo || showVideoPicker ? '#38bdf8' : '#cbd5e1',
              }}
            >
              <Film className="w-5 h-5" />
            </button>

            {/* Schedule Icon */}
            <button
              type="button"
              data-sfx={showSchedule ? 'toggleOff' : 'toggleOn'}
              aria-label={t('Schedule post', 'Jadwalkan postingan')}
              onClick={() => setShowSchedule((p) => !p)}
              className="kuro-press w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: showSchedule ? '#2a1d0a' : 'transparent',
                color: showSchedule ? '#fbbf24' : '#cbd5e1',
              }}
            >
              <CalendarClock className="w-5 h-5" />
            </button>

            {/* Toggle Quick Stills Strip */}
            <button
              type="button"
              data-sfx="regular"
              aria-label={t('Show or hide scene strip', 'Tampilkan atau sembunyikan strip cuplikan')}
              onClick={() => setShowQuickStrip((s) => !s)}
              className="kuro-press w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
              style={{
                backgroundColor: showQuickStrip ? '#111d36' : 'transparent',
                color: showQuickStrip ? '#7dd3fc' : '#94a3b8',
              }}
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            data-sfx="cancel"
            disabled={!hasPayload && !showPoll && !showSchedule && !pinned && !isSpoiler}
            onClick={() => {
              soundManager.playCancel();
              setContent('');
              setKeptImages([]);
              setNewFiles([]);
              setSharedVideo(undefined);
              setShowPoll(false);
              setShowSchedule(false);
              setScheduledLocal('');
              setPinned(false);
              setIsSpoiler(false);
            }}
            aria-label={t('Reset draft', 'Reset draf')}
            className="kuro-press min-h-[34px] px-3 rounded-xl text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors disabled:opacity-40"
            style={{
              backgroundColor: hasPayload ? '#2a121d' : '#0f172a',
              border: hasPayload ? '1px solid #be123c' : '1px solid #1e2d4a',
              color: hasPayload ? '#fda4af' : '#64748b',
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
