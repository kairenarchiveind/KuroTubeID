import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  CalendarClock,
  Film,
  ImagePlus,
  ListChecks,
  Loader2,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AuthUser } from '../../services';
import { buildSharedVideoSnapshot, saveDynamicPost } from '../../services/socialService';
import { VideoDoc } from '../../types';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { useToastStore } from '../../store/useToastStore';
import { StudioHubSection } from './StudioGalleryMode';
import { AnimatedExpandablePanel, AnimatedFade } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { enSeed, getLocaleUi, useT } from '../../i18n';

interface StudioPostingModeProps {
  currentUser: AuthUser | null;
  videos: VideoDoc[];
  onClose: () => void;
  onOpenHub: (section: StudioHubSection) => void;
  onRequireLogin: () => void;
}

const STUDIO_GALLERY_PICKS = [
  { id: 'pick_1', labelEn: enSeed.ui.studioPostingPicks.pick_1, labelId: 'Festival Kuro Matsuri', src: './thumbnails/banner_2.jpg' },
  { id: 'pick_2', labelEn: enSeed.ui.studioPostingPicks.pick_2, labelId: 'Klip Animasi Studio', src: './thumbnails/demo_vid_06.jpg' },
  { id: 'pick_3', labelEn: enSeed.ui.studioPostingPicks.pick_3, labelId: 'Sakura Short Spotlight', src: './thumbnails/demo_short_12.jpg' },
];

export const StudioPostingMode: React.FC<StudioPostingModeProps> = ({
  currentUser,
  videos,
  onClose,
  onOpenHub,
  onRequireLogin,
}) => {
  const { language, t } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const resolvedAvatar = useMediaUrl(currentUser?.avatarUrl);

  const [content, setContent] = useState('');
  const [enablePoll, setEnablePoll] = useState(false);
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [selectedPresetThumb, setSelectedPresetThumb] = useState<string>('');
  const [attachedVideoId, setAttachedVideoId] = useState<string>('');
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(file);
    setSelectedPresetThumb('');
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    const clean = content.trim();
    const validPoll = enablePoll ? pollOptions.map((p) => p.trim()).filter(Boolean) : [];
    const linkedVideo = videos.find((v) => v.id === attachedVideoId);

    if (!clean && !imageFile && !selectedPresetThumb && !linkedVideo) {
      addToast(t('Write a message or attach a photo/video first.', 'Tulis pesan atau lampirkan foto/video terlebih dahulu.'), 'error');
      return;
    }
    if (enablePoll && validPoll.length < 2) {
      addToast(t('Enter at least 2 poll options.', 'Isi minimal 2 opsi untuk jajak pendapat.'), 'error');
      return;
    }

    setIsPublishing(true);
    try {
      await saveDynamicPost({
        content: clean || t('New update from KuroTube Studio!', 'Pembaruan baru dari KuroTube Studio!'),
        imageFiles: imageFile ? [imageFile] : undefined,
        keepImageUrls: !imageFile && selectedPresetThumb ? [selectedPresetThumb] : undefined,
        pollOptionsText: validPoll.length >= 2 ? validPoll : undefined,
        sharedVideo: linkedVideo ? buildSharedVideoSnapshot(linkedVideo) : undefined,
      });
      soundManager.playSend();
      setContent('');
      setEnablePoll(false);
      setPollOptions(['', '']);
      setImageFile(null);
      setImagePreviewUrl('');
      setSelectedPresetThumb('');
      setAttachedVideoId('');
      addToast(t('Community post published!', 'Postingan Komunitas berhasil diterbitkan!'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to publish post.', 'Gagal menerbitkan postingan.'), 'error');
    } finally {
      setIsPublishing(false);
    }
  };

  const hubCards: {
    id: StudioHubSection;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'content',
      title: t('Manage Content', 'Kelola Konten'),
      subtitle: t(`${videos.length} videos & drafts`, `${videos.length} video & draf`),
      icon: <Film className="w-5 h-5" />,
      accent: 'text-[#38bdf8] bg-[#38bdf8]/15',
    },
    {
      id: 'analytics',
      title: t('Channel Analytics', 'Analitik Kanal'),
      subtitle: t('Retention, views & performance', 'Retensi, tayangan & performa'),
      icon: <BarChart3 className="w-5 h-5" />,
      accent: 'text-emerald-400 bg-emerald-500/15',
    },
    {
      id: 'upload',
      title: t('Upload Queue', 'Antrean Upload'),
      subtitle: t('Chunked & multi-part uploads', 'Unggah chunked & multi-bagian'),
      icon: <Upload className="w-5 h-5" />,
      accent: 'text-pink-400 bg-pink-500/15',
    },
    {
      id: 'premiere',
      title: t('Premiere Schedule', 'Jadwal Premiere'),
      subtitle: t('Configure countdown & waiting room', 'Atur countdown & ruang tunggu'),
      icon: <CalendarClock className="w-5 h-5" />,
      accent: 'text-amber-300 bg-amber-500/15',
    },
    {
      id: 'appeals',
      title: t('Status & Appeals', 'Status & Banding'),
      subtitle: t('Policy & account reviews', 'Kebijakan & peninjauan akun'),
      icon: <ShieldAlert className="w-5 h-5" />,
      accent: 'text-rose-400 bg-rose-500/15',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#00040C] text-white pb-28 font-['KuroFont'] select-none">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={handlePickImage}
        className="hidden"
      />

      {/* Top Bar */}
      <div className="sticky top-0 z-30 px-3.5 py-2.5 bg-[#00040C]/95 border-b border-[#182133] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-sfx="cancel"
            onClick={onClose}
            aria-label={t('Close Post', 'Tutup Posting')}
            className="kuro-press min-w-[44px] min-h-[44px] -ml-1.5 inline-flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-bold text-white">{t('Create Post', 'Buat Postingan')}</h1>
        </div>

        <button
          type="button"
          data-sfx="none"
          disabled={isPublishing}
          onClick={handlePublishPost}
          className="kuro-press inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-white hover:bg-slate-100 disabled:opacity-50 text-[#050811] text-xs font-bold transition-colors duration-150 cursor-pointer"
        >
          {isPublishing ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          <span>{t('Post', 'Posting')}</span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
        {/* Post Composer Card */}
        <form
          onSubmit={handlePublishPost}
          className="p-4 rounded-2xl bg-[#0b101d] border border-[#1d2a42] space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-[#182235] flex items-center justify-center shrink-0">
              {resolvedAvatar ? (
                <img
                  src={resolvedAvatar}
                  alt={currentUser?.displayName || t('Creator', 'Kreator')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold text-white">
                  {(currentUser?.displayName || 'K').charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">
                {currentUser?.displayName || t('KuroTube Guest', 'Tamu KuroTube')}
              </div>
              <div className="text-[11px] text-slate-400">
                {t('Public • Community & Circle Feed', 'Publik • Feed Komunitas & Circle')}
              </div>
            </div>
          </div>

          <textarea
            rows={4}
            maxLength={3000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t(
              'What are you working on? Share clips, polls, or your latest release...',
              'Apa yang sedang Anda kerjakan? Bagikan cuplikan, polling, atau rilis terbaru...'
            )}
            className="w-full rounded-xl bg-[#060912] border border-[#1d2a42] p-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#38bdf8] resize-none"
          />

          {/* Attached Visual Preview */}
          <AnimatePresence>
            {(imagePreviewUrl || selectedPresetThumb) && (
              <AnimatedFade className="relative rounded-xl overflow-hidden border border-[#24324a]">
                <img
                  src={imagePreviewUrl || selectedPresetThumb}
                  alt={t('Post attachment', 'Lampiran postingan')}
                  className="w-full max-h-56 object-cover"
                />
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => {
                    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
                    setImageFile(null);
                    setImagePreviewUrl('');
                    setSelectedPresetThumb('');
                  }}
                  aria-label={t('Remove image', 'Hapus gambar')}
                  className="kuro-press absolute top-2 right-2 w-8 h-8 rounded-full bg-black/75 flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </AnimatedFade>
            )}
          </AnimatePresence>

          {/* Optional Poll Builder */}
          <AnimatedExpandablePanel isOpen={enablePoll}>
            <div className="p-3 rounded-xl bg-[#060912] border border-[#1d2a42] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>{t('Poll Options', 'Opsi Jajak Pendapat')}</span>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setEnablePoll(false)}
                  className="text-rose-400 hover:underline cursor-pointer"
                >
                  {t('Remove Poll', 'Hapus Polling')}
                </button>
              </div>
              {pollOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={60}
                    value={opt}
                    onChange={(e) =>
                      setPollOptions((prev) =>
                        prev.map((item, i) => (i === idx ? e.target.value : item))
                      )
                    }
                    placeholder={`${t('Option', 'Opsi')} ${idx + 1}`}
                    className="flex-1 min-h-[38px] rounded-lg bg-[#0d1424] border border-[#24324a] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
                  />
                  {pollOptions.length > 2 && (
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() =>
                        setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
              {pollOptions.length < 5 && (
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => setPollOptions((prev) => [...prev, ''])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#38bdf8] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('Add Option', 'Tambah Opsi')}</span>
                </button>
              )}
            </div>
          </AnimatedExpandablePanel>

          {/* Quick Scene Photo Strip */}
          <div>
            <div className="text-[11px] font-semibold text-slate-400 mb-2">
              {t('Pick a quick photo or upload from gallery:', 'Pilih foto cepat atau unggah dari galeri:')}
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => imageInputRef.current?.click()}
                className="kuro-press min-h-[40px] px-3 rounded-xl bg-[#162033] hover:bg-[#1e2c45] border border-[#283754] text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#38bdf8]" />
                <span>{t('Device Photo', 'Foto HP')}</span>
              </button>

              <button
                type="button"
                data-sfx={enablePoll ? 'toggleOff' : 'toggleOn'}
                onClick={() => setEnablePoll((p) => !p)}
                className={`kuro-press min-h-[40px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors duration-150 cursor-pointer ${
                  enablePoll
                    ? 'bg-[#f472b6]/20 border-[#f472b6] text-[#f472b6]'
                    : 'bg-[#162033] border-[#283754] text-slate-200'
                }`}
              >
                <ListChecks className="w-4 h-4" />
                <span>{t('Poll', 'Polling')}</span>
              </button>

              {STUDIO_GALLERY_PICKS.map((pick) => (
                <button
                  key={pick.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
                    setImageFile(null);
                    setImagePreviewUrl('');
                    setSelectedPresetThumb(pick.src);
                  }}
                  className={`kuro-press h-10 w-16 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                    selectedPresetThumb === pick.src
                      ? 'border-white'
                      : 'border-white/15 opacity-80'
                  }`}
                >
                  <img
                    src={pick.src}
                    alt={
                      getLocaleUi(language).studioPostingPicks[
                        pick.id as keyof ReturnType<typeof getLocaleUi>['studioPostingPicks']
                      ] || pick.labelEn
                    }
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {videos.length > 0 && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                {t('Attach Your Channel Video (optional)', 'Sematkan Video Kanal Anda (opsional)')}
              </label>
              <select
                value={attachedVideoId}
                onChange={(e) => setAttachedVideoId(e.target.value)}
                className="w-full min-h-[40px] rounded-xl bg-[#060912] border border-[#1d2a42] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
              >
                <option value="">{t('Do not attach a video', 'Tidak menyematkan video')}</option>
                {videos.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title} ({v.visibility})
                  </option>
                ))}
              </select>
            </div>
          )}
        </form>

        {/* Creator Studio Management Hub */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            {t('KuroTube Studio Management Tools', 'Alat Manajemen KuroTube Studio')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {hubCards.map((card) => (
              <button
                key={card.id}
                type="button"
                data-sfx="regular"
                onClick={() => onOpenHub(card.id)}
                className="kuro-press p-3.5 rounded-2xl bg-[#0b101d] hover:bg-[#121a2d] border border-[#1d2a42] flex items-center gap-3 text-left transition-colors duration-150 cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}
                >
                  {card.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-white truncate">{card.title}</div>
                  <div className="text-[11px] text-slate-400 truncate">{card.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
