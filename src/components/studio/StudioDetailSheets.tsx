import React, { useEffect, useMemo, useState } from 'react';
import {
  ChapterDoc,
  EndScreenElement,
  MoodId,
  PlaylistDoc,
  TrackDoc,
  VideoCardOverlay,
  VideoDoc,
  VideoQuality,
} from '../../types';
import { MOOD_DEFINITIONS, getLocalizedMoodLabel } from '../../services/moodService';
import { MoodIcon } from '../video/MoodIcon';
import { getLocalizedZoneList } from '../../data/zones';
import { WORLD_LANGUAGES, getWorldLanguageLabel } from '../../data/worldLanguages';
import { ChapterTimelineEditor } from './ChapterTimelineEditor';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { useT } from '../../i18n';
import {
  CheckIcon,
  CloseIcon,
  DubbingIcon,
  PlaylistIcon,
  PlusIcon,
  ScheduleIcon,
  SparkleAiIcon,
  SubtitlesIcon,
  TrashIcon,
  UploadIcon,
  VideoTracksIcon,
  CardOverlayIcon,
} from '../icons/KuroIcons';
import {
  ArrowLeft,
  Globe,
  Link2,
  EyeOff,
  CalendarClock,
  SlidersHorizontal,
  MapPin,
  Music,
  Search,
  Sparkles,
  Users,
  Languages,
  ImagePlus,
  X,
} from 'lucide-react';
import { parseLyricsContent, findActiveLyricState } from '../../services/lyricsService';
import {
  formatTrackRoleLabel,
  parseAndValidateSdhText,
  SdhValidationResult,
} from '../../services/accessibilityTracksService';
import { formatDurationSec } from '../../utils/mediaProcessor';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedExpandablePanel,
  AnimatedFullscreenOverlay,
  AnimatedTabContent,
} from '../common/MotionPrimitives';

export const TRACK_LANGUAGES = WORLD_LANGUAGES;

interface SearchableLanguageSelectProps {
  id?: string;
  value: string;
  onChange: (code: string) => void;
  ariaLabel: string;
  searchPlaceholder?: string;
  compact?: boolean;
}

const SearchableLanguageSelect: React.FC<SearchableLanguageSelectProps> = ({
  id,
  value,
  onChange,
  ariaLabel,
  searchPlaceholder,
  compact = false,
}) => {
  const { t, tf } = useT();
  const [query, setQuery] = useState('');
  const resolvedPlaceholder =
    searchPlaceholder ||
    tf("searchLanguagesEnglishIndonesian", "Cari {WORLD_LANGUAGESCount}+ bahasa (Indonesia, English, 日本語, العربية...)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length });

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    const matches = WORLD_LANGUAGES.filter(
      (l) => l.label.toLowerCase().includes(q) || l.code.toLowerCase().includes(q)
    );
    if (value && !matches.some((l) => l.code === value)) {
      const current = WORLD_LANGUAGES.find((l) => l.code === value);
      if (current) return [current, ...matches];
    }
    return matches;
  }, [query, value]);

  return (
    <div className="space-y-1.5">
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={resolvedPlaceholder}
          aria-label={`Filter ${ariaLabel}`}
          className="w-full min-h-[34px] rounded-lg bg-[#070b14] border border-[#242e44] focus:border-[#38bdf8] pl-8 pr-16 text-[11px] text-white placeholder:text-slate-500 outline-none"
        />
        <div className="absolute right-2 flex items-center gap-1">
          <span className="text-[10px] font-mono text-slate-400 tabular-nums">
            {filteredLanguages.length}
          </span>
          {query && (
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => setQuery('')}
              aria-label={t('Clear language search', 'Hapus pencarian bahasa')}
              className="p-0.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        className={`w-full ${
          compact ? 'min-h-[40px]' : 'min-h-[42px]'
        } rounded-xl bg-[#070b14] border border-[#242e44] focus:border-white px-2.5 text-xs text-white outline-none`}
      >
        {filteredLanguages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label} ({l.code.toUpperCase()})
          </option>
        ))}
      </select>
    </div>
  );
};

const QUICK_LOCATIONS = [
  'Jakarta, Indonesia',
  'Bandung, Indonesia',
  'Surabaya, Indonesia',
  'Yogyakarta, Indonesia',
  'Tokyo, Japan',
  'Akihabara, Tokyo',
];

export type ActiveDetailSheet =
  | null
  | 'thumbnail'
  | 'thumbnail_translation'
  | 'visibility'
  | 'audience'
  | 'description'
  | 'location_zone'
  | 'playlist'
  | 'paid_promotion'
  | 'community'
  | 'attributes'
  | 'chapters'
  | 'tracks'
  | 'overlays'
  | 'xray'
  | 'preflight_qa'
  | 'ab_testing';

interface SheetShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const StudioSheetModal: React.FC<SheetShellProps> = ({
  title,
  subtitle,
  onClose,
  children,
}) => {
  const { t, tf } = useT();
  return (
  <AnimatedBackdrop
    data-sfx="cancel"
    className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4 font-['KuroFont']"
    onClick={onClose}
  >
    <AnimatedBottomSheet
      role="dialog"
      ariaModal={true}
      ariaLabel={title}
      className="w-full sm:max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#0c111c] border-t sm:border border-[#1f293d] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Mobile drag handle */}
      <div className="pt-2.5 pb-1 flex justify-center sm:hidden shrink-0">
        <div className="w-9 h-1 rounded-full bg-slate-600" />
      </div>

      {/* Header */}
      <div className="px-4 py-3 border-b border-[#182133] flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-white truncate">{title}</h3>
          {subtitle && (
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          data-sfx="cancel"
          onClick={onClose}
          aria-label={tf("close", "Tutup {title}", { title })}
          className="kuro-press min-w-[44px] min-h-[44px] -mr-1.5 inline-flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-[#161f33] transition-colors duration-150 cursor-pointer shrink-0"
        >
          <CloseIcon size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 overflow-y-auto space-y-4 pb-6">{children}</div>

      {/* Footer CTA */}
      <div className="px-4 py-3 border-t border-[#182133] bg-[#080c15] shrink-0">
        <button
          type="button"
          data-sfx="confirm"
          onClick={onClose}
          className="kuro-press w-full min-h-[44px] rounded-full bg-white hover:bg-slate-100 text-[#050811] text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer"
        >
          {t('Done', 'Selesai')}
        </button>
      </div>
    </AnimatedBottomSheet>
  </AnimatedBackdrop>
  );
};

interface ToggleRowProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

const SwitchToggleRow: React.FC<ToggleRowProps> = ({
  label,
  description,
  checked,
  onChange,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    data-sfx={checked ? 'toggleOff' : 'toggleOn'}
    onClick={() => onChange(!checked)}
    className="w-full min-h-[56px] px-3.5 py-3 rounded-2xl bg-[#111827] border border-[#1e293b] hover:border-slate-500 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
  >
    <div className="min-w-0">
      <div className="text-xs sm:text-sm font-semibold text-white">{label}</div>
      {description && (
        <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{description}</div>
      )}
    </div>
    <span
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-white' : 'bg-slate-700'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full shadow transition-transform ${
          checked ? 'translate-x-6 bg-[#050811]' : 'translate-x-1 bg-slate-200'
        }`}
      />
    </span>
  </button>
);

export interface ThumbnailSheetProps {
  activeThumbSrc: string;
  candidateUrls: { timeSec: number; label: string; blob: Blob; objectUrl: string }[];
  onSelectCandidate: (blob: Blob) => void;
  onSelectCustomFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClose: () => void;
}

export const ThumbnailSheet: React.FC<ThumbnailSheetProps> = ({
  activeThumbSrc,
  candidateUrls,
  onSelectCandidate,
  onSelectCustomFile,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Edit thumbnail', 'Edit thumbnail')}
    subtitle={t('Choose a video frame or upload a custom image', 'Pilih cuplikan frame video atau unggah gambar kustom')}
    onClose={onClose}
  >
    <div className="aspect-video rounded-xl overflow-hidden bg-[#060911] border border-[#1f293d]">
      {activeThumbSrc && (
        <img src={activeThumbSrc} alt={t('Active thumbnail preview', 'Preview thumbnail aktif')} className="w-full h-full object-cover" />
      )}
    </div>

    {candidateUrls.length > 0 && (
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-300">{t('Video Frame Options', 'Pilihan Frame Video')}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {candidateUrls.map((c) => (
            <button
              key={c.label}
              type="button"
              data-sfx="regular"
              onClick={() => onSelectCandidate(c.blob)}
              className="group relative aspect-video rounded-xl overflow-hidden border border-[#242e44] hover:border-white cursor-pointer"
            >
              <img src={c.objectUrl} alt={`Frame ${c.label}`} className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    )}

    <label
      data-sfx="confirm"
      className="w-full min-h-[48px] px-4 rounded-full bg-[#1a2234] hover:bg-[#232d44] border border-[#2b3752] text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer transition-colors"
    >
      <UploadIcon size={16} />
      <span>{t('Custom thumbnail (PNG / JPG / WebP)', 'Thumbnail kustom (PNG / JPG / WebP)')}</span>
      <input type="file" accept="image/*" onChange={onSelectCustomFile} className="sr-only" />
    </label>
  </StudioSheetModal>
  );
};

export interface VisibilitySheetProps {
  visibility: VideoDoc['visibility'];
  scheduledAt: string;
  isPremiere: boolean;
  onChangeVisibility: (v: VideoDoc['visibility']) => void;
  onChangeScheduledAt: (val: string) => void;
  onChangePremiere: (val: boolean) => void;
  onClose: () => void;
}

export const VisibilitySheet: React.FC<VisibilitySheetProps> = ({
  visibility,
  scheduledAt,
  isPremiere,
  onChangeVisibility,
  onChangeScheduledAt,
  onChangePremiere,
  onClose,
}) => {
  const { t, tf } = useT();
  const options: {
    id: VideoDoc['visibility'];
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'public',
      title: t('Public', 'Publik'),
      desc: t('Anyone can search for and view', 'Siapa saja dapat menelusuri dan menonton'),
      icon: <Globe className="w-5 h-5" />,
    },
    {
      id: 'unlisted',
      title: t('Unlisted', 'Tidak publik'),
      desc: t('Anyone with the link can view', 'Siapa saja yang memiliki link dapat menonton'),
      icon: <Link2 className="w-5 h-5" />,
    },
    {
      id: 'private',
      title: t('Private', 'Pribadi'),
      desc: t('Only you and people you choose can view', 'Hanya Anda dan orang yang Anda pilih yang dapat menonton'),
      icon: <EyeOff className="w-5 h-5" />,
    },
    {
      id: 'scheduled',
      title: t('Schedule', 'Jadwalkan'),
      desc: t('Pick a date and time to make your video public or Premiere', 'Pilih tanggal dan waktu untuk menayangkan video secara publik atau Premiere'),
      icon: <CalendarClock className="w-5 h-5" />,
    },
  ];

  return (
    <StudioSheetModal
      title={t('Visibility', 'Visibilitas')}
      subtitle={t('Control who can see this video', 'Atur siapa saja yang dapat melihat video ini')}
      onClose={onClose}
    >
      <div className="divide-y divide-[#182133] -mx-4">
        {options.map((opt) => {
          const active = visibility === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeVisibility(opt.id)}
              className={`w-full px-4 py-3.5 text-left flex items-start gap-3.5 transition-colors cursor-pointer ${
                active ? 'bg-[#141d2e]' : 'hover:bg-[#101726]'
              }`}
            >
              <span className={`mt-0.5 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`}>
                {opt.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">{opt.title}</div>
                <div className="text-xs text-slate-400 mt-0.5 leading-snug">{opt.desc}</div>
              </div>
              <span
                className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  active ? 'border-white' : 'border-slate-500'
                }`}
              >
                {active && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
              </span>
            </button>
          );
        })}
      </div>

      {visibility === 'scheduled' && (
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#24324a] space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#38bdf8]">
            <ScheduleIcon size={16} />
            <span>{t('Scheduled Release Time', 'Waktu Rilis Terjadwal')}</span>
          </div>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => onChangeScheduledAt(e.target.value)}
            aria-label={t('Scheduled release time', 'Waktu rilis terjadwal')}
            className="w-full min-h-[44px] rounded-xl bg-[#070b14] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-white"
          />
          <SwitchToggleRow
            label={t('Set as Premiere', 'Tetapkan sebagai Premiere')}
            description={t('Show countdown & live chat room before the video plays.', 'Tampilkan hitungan mundur & ruang live chat sebelum video diputar.')}
            checked={isPremiere}
            onChange={onChangePremiere}
          />
        </div>
      )}
    </StudioSheetModal>
  );
};

export interface AudienceSheetProps {
  isMadeForKids: boolean;
  isAgeRestricted: boolean;
  onChangeMadeForKids: (v: boolean) => void;
  onChangeAgeRestricted: (v: boolean) => void;
  onClose: () => void;
}

export const AudienceSheet: React.FC<AudienceSheetProps> = ({
  isMadeForKids,
  isAgeRestricted,
  onChangeMadeForKids,
  onChangeAgeRestricted,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Select audience', 'Pilih audiens')}
    subtitle={t('Is this video made for kids? (Required)', 'Apakah video ini dibuat untuk anak-anak? (Wajib diisi)')}
    onClose={onClose}
  >
    <p className="text-xs text-slate-400 leading-relaxed">
      {t(
        "Regardless of your location, you're legally required to comply with the Children's Online Privacy Protection Act (COPPA). Tell us whether your content is made for kids.",
        "Di mana pun Anda berada, Anda diwajibkan secara hukum untuk mematuhi Children's Online Privacy Protection Act (COPPA). Beri tahu kami apakah konten Anda dibuat untuk anak-anak."
      )}
    </p>

    <div className="divide-y divide-[#182133] -mx-4">
      <button
        type="button"
        data-sfx="regular"
        onClick={() => onChangeMadeForKids(true)}
        className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer ${
          isMadeForKids ? 'bg-[#141d2e]' : 'hover:bg-[#101726]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Users className="w-5 h-5 text-slate-300 shrink-0" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white">
              {t('Yes, it is made for kids', 'Ya, video ini dibuat untuk anak-anak')}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {t('Personalized ads & certain features will be restricted for child safety.', 'Iklan personalisasi & fitur tertentu akan dibatasi demi keamanan anak.')}
            </div>
          </div>
        </div>
        <span
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
            isMadeForKids ? 'border-white' : 'border-slate-500'
          }`}
        >
          {isMadeForKids && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
        </span>
      </button>

      <button
        type="button"
        data-sfx="regular"
        onClick={() => onChangeMadeForKids(false)}
        className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer ${
          !isMadeForKids ? 'bg-[#141d2e]' : 'hover:bg-[#101726]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Users className="w-5 h-5 text-slate-300 shrink-0" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white">
              {t('No, it is not made for kids', 'Tidak, video ini tidak dibuat untuk anak-anak')}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {t('Content is intended for general audiences, teens, or adults.', 'Konten ditujukan untuk penonton umum, remaja, atau dewasa.')}
            </div>
          </div>
        </div>
        <span
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
            !isMadeForKids ? 'border-white' : 'border-slate-500'
          }`}
        >
          {!isMadeForKids && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
        </span>
      </button>
    </div>

    <div className="pt-1">
      <SwitchToggleRow
        label={t('Age restriction (18+ only)', 'Pembatasan usia (khusus 18+)')}
        description={t("Don't show this video to viewers under 18.", 'Jangan tampilkan video ini kepada pemirsa di bawah 18 tahun.')}
        checked={isAgeRestricted}
        onChange={(next) => {
          onChangeAgeRestricted(next);
          if (next) onChangeMadeForKids(false);
        }}
      />
    </div>
  </StudioSheetModal>
  );
};

export interface DescriptionSheetProps {
  description: string;
  onChangeDescription: (val: string) => void;
  onClose: () => void;
}

export const DescriptionSheet: React.FC<DescriptionSheetProps> = ({
  description,
  onChangeDescription,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <AnimatedFullscreenOverlay
    className="fixed inset-0 z-[70] bg-[#00040C] text-white flex flex-col font-['KuroFont']"
    role="dialog"
    ariaModal={true}
    ariaLabel={t('Add description', 'Tambahkan deskripsi')}
  >
    {/* Full-Screen Header Bar */}
    <header className="px-3.5 py-2.5 border-b border-[#182133] bg-[#030712] flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          data-sfx="cancel"
          onClick={onClose}
          aria-label={t('Back from description', 'Kembali dari deskripsi')}
          className="kuro-press min-w-[44px] min-h-[44px] -ml-1.5 inline-flex items-center justify-center rounded-full text-white hover:bg-[#141c2f] transition-colors duration-150 cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-white truncate">{t('Add description', 'Tambahkan deskripsi')}</h2>
          <p className="text-[11px] text-slate-400 truncate">
            {t('Tell viewers about your video, timestamps, credits, or #tags', 'Ceritakan isi video, timestamp, kredit, atau #tag')}
          </p>
        </div>
      </div>

      <button
        type="button"
        data-sfx="confirm"
        onClick={onClose}
        className="kuro-press min-h-[38px] px-4 rounded-full bg-white hover:bg-slate-100 text-[#050811] text-xs font-bold cursor-pointer shrink-0 transition-colors duration-150"
      >
        {t('Done', 'Selesai')}
      </button>
    </header>

    {/* Full-Height Textarea Workspace */}
    <div className="flex-1 flex flex-col p-4 gap-3 min-h-0 bg-[#00040C]">
      <textarea
        autoFocus
        maxLength={10000}
        value={description}
        onChange={(e) => onChangeDescription(e.target.value.slice(0, 10000))}
        placeholder={t(
          'Write full episode synopsis, key chapter timestamps, music credits, reference links, or @mention collaborator channels...',
          'Tulis sinopsis lengkap episode, timestamp babak penting, kredit musik, tautan referensi, atau @mention channel kolaborator...'
        )}
        aria-label={t('Video description up to 10000 characters', 'Deskripsi video maksimal 10000 karakter')}
        data-testid="full_description_textarea"
        className="w-full flex-1 min-h-0 rounded-2xl bg-[#070b14] border border-[#1f293d] focus:border-[#38bdf8] p-4 text-sm text-white placeholder:text-slate-500 leading-relaxed outline-none resize-none"
      />

      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 shrink-0 px-1">
        <span className="truncate">
          {t('Type', 'Ketik')} <strong className="text-slate-200">#tag</strong> {t('or', 'atau')}{' '}
          <strong className="text-slate-200">@channel</strong> {t('to help viewers discover your video.', 'untuk membantu penemuan video.')}
        </span>
        <span
          data-testid="description_char_counter"
          className={`font-mono font-bold tabular-nums shrink-0 ${
            description.length >= 9800 ? 'text-amber-300' : 'text-slate-300'
          }`}
        >
          {description.length}/10000
        </span>
      </div>
    </div>
  </AnimatedFullscreenOverlay>
  );
};

export interface LocationZoneSheetProps {
  location: string;
  zone: string;
  onChangeLocation: (loc: string) => void;
  onChangeZone: (z: string) => void;
  onClose: () => void;
}

export const LocationZoneSheet: React.FC<LocationZoneSheetProps> = ({
  location,
  zone,
  onChangeLocation,
  onChangeZone,
  onClose,
}) => {
  const { language, t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Location & Content Zone', 'Lokasi & Zona Konten')}
    subtitle={t('Add recording location and choose a KuroTube category zone', 'Tambahkan lokasi rekaman serta pilih zona kategori KuroTube')}
    onClose={onClose}
  >
    <div className="space-y-2.5">
      <label htmlFor="sheet-location-input" className="block text-xs font-bold text-slate-300">
        {t('Video Location', 'Lokasi Video')}
      </label>
      <div className="relative">
        <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="sheet-location-input"
          type="text"
          value={location}
          onChange={(e) => onChangeLocation(e.target.value)}
          placeholder={t('Search or type city / country (e.g. Tokyo, Japan)', 'Cari atau ketik kota / negara (contoh: Jakarta, Indonesia)')}
          className="w-full min-h-[46px] rounded-xl bg-[#111827] border border-[#242e44] focus:border-white pl-9 pr-3 text-xs sm:text-sm text-white outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_LOCATIONS.map((loc) => {
          const active = location === loc;
          return (
            <button
              key={loc}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeLocation(active ? '' : loc)}
              className={`min-h-[34px] px-3 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                active
                  ? 'bg-white text-[#050811] border-white'
                  : 'bg-[#111827] border-[#242e44] text-slate-300 hover:border-slate-500'
              }`}
            >
              {loc}
            </button>
          );
        })}
        {location && (
          <button
            type="button"
            data-sfx="cancel"
            onClick={() => onChangeLocation('')}
            className="min-h-[34px] px-3 rounded-full text-[11px] font-semibold bg-rose-500/15 border border-rose-500/35 text-rose-300 cursor-pointer"
          >
            {t('Clear Location', 'Hapus Lokasi')}
          </button>
        )}
      </div>
    </div>

    <div className="space-y-2 pt-2 border-t border-[#182133]">
      <div className="text-xs font-bold text-slate-300">{t('KuroTube Zone / Category', 'Zona / Kategori KuroTube')}</div>
      <div className="grid grid-cols-2 gap-2">
        {getLocalizedZoneList(language).map((z) => {
          const active = zone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeZone(z.id)}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#17253b] border-white text-white'
                  : 'bg-[#111827] border-[#242e44] text-slate-300 hover:border-slate-500'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: z.accentColor || '#38bdf8' }}
              />
              <span className="text-xs font-semibold truncate flex-1">{z.nameEn}</span>
              {active && <CheckIcon size={14} className="text-white shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  </StudioSheetModal>
  );
};

export interface PlaylistSheetProps {
  playlists: PlaylistDoc[];
  selectedPlaylistIds: string[];
  loading: boolean;
  onTogglePlaylist: (playlistId: string) => void;
  onCreatePlaylist: (title: string, visibility: PlaylistDoc['visibility']) => Promise<void>;
  onClose: () => void;
}

export const PlaylistSheet: React.FC<PlaylistSheetProps> = ({
  playlists,
  selectedPlaylistIds,
  loading,
  onTogglePlaylist,
  onCreatePlaylist,
  onClose,
}) => {
  const { t, tf } = useT();
  const [newTitle, setNewTitle] = useState('');
  const [newVis, setNewVis] = useState<PlaylistDoc['visibility']>('public');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    const clean = newTitle.trim();
    if (!clean || creating) return;
    setCreating(true);
    try {
      await onCreatePlaylist(clean, newVis);
      setNewTitle('');
    } finally {
      setCreating(false);
    }
  };

  return (
    <StudioSheetModal
      title={t('Add to playlist', 'Tambahkan ke playlist')}
      subtitle={t('Save this video to your channel playlist collection or series', 'Simpan video ke koleksi atau seri playlist kanal Anda')}
      onClose={onClose}
    >
      {loading ? (
        <div className="h-24 rounded-2xl bg-[#111827] border border-[#242e44] animate-pulse" />
      ) : playlists.length === 0 ? (
        <div className="p-4 rounded-2xl bg-[#111827] border border-dashed border-[#242e44] text-center text-xs text-slate-400">
          {t('No playlists yet. Create your first playlist below.', 'Belum ada playlist. Buat playlist pertama Anda di bawah ini.')}
        </div>
      ) : (
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {playlists.map((pl) => {
            const checked = selectedPlaylistIds.includes(pl.id);
            const visLabel =
              pl.visibility === 'public'
                ? t('public', 'publik')
                : pl.visibility === 'unlisted'
                ? t('unlisted', 'tidak publik')
                : t('private', 'pribadi');
            return (
              <button
                key={pl.id}
                type="button"
                data-sfx={checked ? 'toggleOff' : 'toggleOn'}
                onClick={() => onTogglePlaylist(pl.id)}
                className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#17253b] border-white text-white'
                    : 'bg-[#111827] border-[#242e44] text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <PlaylistIcon size={18} active={checked} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{pl.title}</div>
                    <div className="text-[10px] text-slate-400">
                      {tf("videos", "{value1} video", { value1: pl.videoIds?.length || 0 })} • {visLabel}
                    </div>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    checked
                      ? 'bg-white border-white text-[#050811]'
                      : 'border-slate-500'
                  }`}
                >
                  {checked && <CheckIcon size={13} />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
        <div className="text-xs font-bold text-white flex items-center gap-1.5">
          <PlusIcon size={15} />
          <span>{t('Create New Playlist', 'Buat Playlist Baru')}</span>
        </div>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={t('Playlist name (e.g., Favorite Anime 2026)', 'Nama playlist (misal: Anime Favorit 2026)')}
          aria-label={t('New playlist name', 'Nama playlist baru')}
          className="w-full min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-white"
        />
        <div className="flex items-center gap-2">
          <select
            value={newVis}
            onChange={(e) => setNewVis(e.target.value as any)}
            aria-label={t('New playlist visibility', 'Visibilitas playlist baru')}
            className="min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
          >
            <option value="public">{t('Public', 'Publik')}</option>
            <option value="unlisted">{t('Unlisted', 'Tidak publik')}</option>
            <option value="private">{t('Private', 'Pribadi')}</option>
          </select>
          <button
            type="button"
            data-sfx="none"
            disabled={!newTitle.trim() || creating}
            onClick={handleCreate}
            className="flex-1 min-h-[42px] px-3 rounded-xl bg-white hover:bg-slate-200 disabled:opacity-40 text-[#050811] text-xs font-bold cursor-pointer"
          >
            {creating ? t('Creating...', 'Membuat...') : t('Create & Add', 'Buat & Tambahkan')}
          </button>
        </div>
      </div>
    </StudioSheetModal>
  );
};

export interface PaidPromotionSheetProps {
  paidPromotion: boolean;
  paidPromotionBrand: string;
  license: 'standard' | 'cc-by' | 'original';
  onChangePaidPromotion: (v: boolean) => void;
  onChangePaidPromotionBrand: (b: string) => void;
  onChangeLicense: (l: 'standard' | 'cc-by' | 'original') => void;
  onClose: () => void;
}

export const PaidPromotionSheet: React.FC<PaidPromotionSheetProps> = ({
  paidPromotion,
  paidPromotionBrand,
  license,
  onChangePaidPromotion,
  onChangePaidPromotionBrand,
  onChangeLicense,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Paid promotion & brand', 'Promosi berbayar & brand')}
    subtitle={t('Declare paid sponsorships or brand partnerships', 'Deklarasikan sponsorship berbayar atau kerja sama brand')}
    onClose={onClose}
  >
    <SwitchToggleRow
      label={t('My video contains paid promotion', 'Video saya berisi promosi berbayar')}
      description={t('Such as paid product placement, sponsorships, or endorsements.', 'Misalnya penempatan produk berbayar, sponsor, atau endorsement.')}
      checked={paidPromotion}
      onChange={onChangePaidPromotion}
    />

    <AnimatedExpandablePanel isOpen={paidPromotion} className="space-y-2">
        <label htmlFor="sheet-brand-input" className="block text-xs font-bold text-slate-300">
          {t('Brand / Sponsor Partner Name (Optional)', 'Nama Brand / Mitra Sponsor (Opsional)')}
        </label>
        <input
          id="sheet-brand-input"
          type="text"
          value={paidPromotionBrand}
          onChange={(e) => onChangePaidPromotionBrand(e.target.value)}
          placeholder={t('Example: Studio Animedia ID', 'Contoh: Studio Animedia ID')}
          className="w-full min-h-[46px] rounded-xl bg-[#111827] border border-[#242e44] focus:border-white px-3 text-xs sm:text-sm text-white outline-none"
        />
    </AnimatedExpandablePanel>

    <div className="space-y-2 pt-2 border-t border-[#182133]">
      <label htmlFor="sheet-promo-license" className="block text-xs font-bold text-slate-300">
        {t('License & Distribution Rights', 'Lisensi & Hak Distribusi')}
      </label>
      <select
        id="sheet-promo-license"
        value={license}
        onChange={(e) => onChangeLicense(e.target.value as any)}
        className="w-full min-h-[46px] rounded-xl bg-[#111827] border border-[#242e44] px-3 text-xs sm:text-sm text-white outline-none focus:border-white"
      >
        <option value="standard">{t('Standard KuroTube License', 'Lisensi Standar KuroTube')}</option>
        <option value="cc-by">Creative Commons (CC-BY)</option>
        <option value="original">{t('Creator Original Work', 'Karya Orisinal Kreator')}</option>
      </select>
    </div>
  </StudioSheetModal>
  );
};

export interface CommunitySheetProps {
  allowCollaboration: boolean;
  allowComments: boolean;
  allowRemix: boolean;
  allowDuets?: boolean;
  allowDanmaku: boolean;
  allowDislikes: boolean;
  allowClipping?: boolean;
  allowCapture?: boolean;
  allowEmbeds?: boolean;
  contributionsDisabled?: boolean;
  timelineReactionsDisabled?: boolean;
  onChangeAllowCollaboration: (v: boolean) => void;
  onChangeAllowComments: (v: boolean) => void;
  onChangeAllowRemix: (v: boolean) => void;
  onChangeAllowDuets?: (v: boolean) => void;
  onChangeAllowDanmaku: (v: boolean) => void;
  onChangeAllowDislikes: (v: boolean) => void;
  onChangeAllowClipping?: (v: boolean) => void;
  onChangeAllowCapture?: (v: boolean) => void;
  onChangeAllowEmbeds?: (v: boolean) => void;
  onChangeContributionsDisabled?: (v: boolean) => void;
  onChangeTimelineReactionsDisabled?: (v: boolean) => void;
  onClose: () => void;
}

export const CommunitySheet: React.FC<CommunitySheetProps> = ({
  allowCollaboration,
  allowComments,
  allowRemix,
  allowDuets = false,
  allowDanmaku,
  allowDislikes,
  allowClipping = true,
  allowCapture = true,
  allowEmbeds = true,
  contributionsDisabled = false,
  timelineReactionsDisabled = false,
  onChangeAllowCollaboration,
  onChangeAllowComments,
  onChangeAllowRemix,
  onChangeAllowDuets,
  onChangeAllowDanmaku,
  onChangeAllowDislikes,
  onChangeAllowClipping,
  onChangeAllowCapture,
  onChangeAllowEmbeds,
  onChangeContributionsDisabled,
  onChangeTimelineReactionsDisabled,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Community & Viewer Permissions', 'Komunitas & Izin Penonton')}
    subtitle={t('Collaboration, Comments, Clips, Reaction Duet, Remix & Danmaku', 'Kolaborasi, Komentar, Klip, Reaction Duet, Remix & Danmaku')}
    onClose={onClose}
  >
    <div className="space-y-2.5">
      <SwitchToggleRow
        label={t('Collaboration', 'Kolaborasi')}
        description={t('Allow partner creators to collaborate and link this video.', 'Izinkan kreator mitra berkolaborasi dan menautkan video ini.')}
        checked={allowCollaboration}
        onChange={onChangeAllowCollaboration}
      />
      <SwitchToggleRow
        label={t('Comments', 'Komentar')}
        description={t('Allow viewers to write and discuss in the comments section.', 'Izinkan penonton menulis dan berdiskusi di kolom komentar.')}
        checked={allowComments}
        onChange={onChangeAllowComments}
      />
      <SwitchToggleRow
        label={t('Allow Reaction Duets', 'Izinkan Reaction Duet')}
        description={t('Allow viewers to record side-by-side or Picture-in-Picture reaction videos with original source credit.', 'Izinkan penonton merekam video reaksi side-by-side atau Picture-in-Picture dengan kredit sumber asli.')}
        checked={allowDuets}
        onChange={(v) => onChangeAllowDuets?.(v)}
      />
      <SwitchToggleRow
        label={t('Remix creation', 'Pembuatan remix')}
        description={t('Allow other creators to use audio or clips for Shorts remixes.', 'Izinkan kreator lain menggunakan audio atau klip untuk video Shorts remix.')}
        checked={allowRemix}
        onChange={onChangeAllowRemix}
      />
      <SwitchToggleRow
        label={t('Viewer Clipping', 'Pembuatan Klip Penonton')}
        description={t('Allow viewers to clip 5-60s segments to share on a Clip page.', 'Izinkan penonton memotong segmen 5-60 detik untuk dibagikan sebagai halaman Klip.')}
        checked={allowClipping}
        onChange={(v) => onChangeAllowClipping?.(v)}
      />
      <SwitchToggleRow
        label={t('Frame & Loop Capture', 'Tangkapan Frame & Loop')}
        description={t('Allow viewers to capture PNG/WebP frames or record short loops from this video.', 'Izinkan penonton menangkap frame PNG/WebP atau merekam loop pendek dari video ini.')}
        checked={allowCapture}
        onChange={(v) => onChangeAllowCapture?.(v)}
      />
      <SwitchToggleRow
        label={t('Real-Time Danmaku', 'Danmaku Real-Time')}
        description={t('Display floating live comments directly over the video player.', 'Tampilkan komentar melayang langsung di layar pemutar video.')}
        checked={allowDanmaku}
        onChange={onChangeAllowDanmaku}
      />
      <SwitchToggleRow
        label={t('Show dislike count', 'Tampilkan jumlah dislike')}
        description={t('Allow the dislike feedback button to appear below the player.', 'Izinkan tombol umpan balik dislike tampil di bawah pemutar.')}
        checked={allowDislikes}
        onChange={onChangeAllowDislikes}
      />
      <SwitchToggleRow
        label={t('Community Contributions (Sub & Dub)', 'Kontribusi Komunitas (Sub & Dub)')}
        description={t('Allow viewers to submit community subtitles or dubbing tracks for this video.', 'Izinkan penonton mengajukan subtitle atau sulih suara komunitas untuk video ini.')}
        checked={!contributionsDisabled}
        onChange={(allow) => onChangeContributionsDisabled?.(!allow)}
      />
      <SwitchToggleRow
        label={t('Real-Time Timeline Reactions', 'Reaksi Timeline Real-Time')}
        description={t('Allow reaction bar and floating reactions along the video timeline.', 'Izinkan bar reaksi emoji dan aliran reaksi melayang di timeline video.')}
        checked={!timelineReactionsDisabled}
        onChange={(allow) => onChangeTimelineReactionsDisabled?.(!allow)}
      />
      <SwitchToggleRow
        label={t('Allow Embedding (Embed & oEmbed)', 'Izinkan Penyematan (Embed & oEmbed)')}
        description={t('Allow this video to be embedded on external sites via chromeless embed, oEmbed, and RSS.', 'Izinkan video disematkan di situs eksternal melalui pemutar embed chromeless, oEmbed, dan RSS.')}
        checked={allowEmbeds}
        onChange={(v) => onChangeAllowEmbeds?.(v)}
      />
    </div>
  </StudioSheetModal>
  );
};

export interface AttributesSheetProps {
  usesAiContent: boolean;
  language: string;
  tagsText: string;
  mood?: MoodId;
  spoilerHeavy: boolean;
  isStudyFriendly?: boolean;
  onChangeUsesAiContent: (v: boolean) => void;
  onChangeLanguage: (l: string) => void;
  onChangeTagsText: (t: string) => void;
  onChangeMood: (m?: MoodId) => void;
  onChangeSpoilerHeavy: (v: boolean) => void;
  onChangeIsStudyFriendly?: (v: boolean) => void;
  onClose: () => void;
}

export const AttributesSheet: React.FC<AttributesSheetProps> = ({
  usesAiContent,
  language,
  tagsText,
  mood,
  spoilerHeavy,
  isStudyFriendly = false,
  onChangeUsesAiContent,
  onChangeLanguage,
  onChangeTagsText,
  onChangeMood,
  onChangeSpoilerHeavy,
  onChangeIsStudyFriendly,
  onClose,
}) => {
  const { language: appLanguage, t, tf } = useT();
  const tags = tagsText
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 20);

  return (
    <StudioSheetModal
      title={t('Attributes', 'Atribut')}
      subtitle={t('Video Mood, Spoiler Protection, AI, Language & Tags', 'Mood Video, Perlindungan Spoiler, AI, Bahasa & Tag')}
      onClose={onClose}
    >
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-300">
          {t('Video Mood / Vibe (Mood Discovery)', 'Mood / Suasana Video (Penemuan Mood)')}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <button
            type="button"
            data-sfx="regular"
            onClick={() => onChangeMood(undefined)}
            className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-bold text-left transition-colors cursor-pointer ${
              !mood
                ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                : 'bg-[#111827] border-[#242e44] text-slate-300 hover:border-slate-500'
            }`}
          >
            {t('Auto', 'Otomatis')}
          </button>
          {MOOD_DEFINITIONS.map((m) => {
            const active = mood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                data-sfx="regular"
                data-testid={`studio_mood_option_${m.id}`}
                onClick={() => onChangeMood(m.id)}
                className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 text-left transition-colors cursor-pointer ${
                  active
                    ? `${m.badgeBgClass} ${m.badgeBorderClass} ${m.badgeTextClass}`
                    : 'bg-[#111827] border-[#242e44] text-slate-300 hover:border-slate-500'
                }`}
              >
                <MoodIcon mood={m.id} className="w-4 h-4 shrink-0" />
                <span className="truncate">{getLocalizedMoodLabel(m.id, appLanguage)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <SwitchToggleRow
        label={t('Mark Video as Spoiler Heavy', 'Tandai Video Penuh Spoiler (Spoiler Heavy)')}
        description={t('Enable if the video covers plot endings; viewers with Spoiler Guard enabled will get a warning before seeing previews/comments.', 'Aktifkan jika video membahas alur akhir cerita; penonton dengan Spoiler Guard aktif akan mendapat peringatan sebelum melihat pratinjau/komentar.')}
        checked={spoilerHeavy}
        onChange={onChangeSpoilerHeavy}
      />

      <SwitchToggleRow
        label={t('Study-Friendly', 'Ramah Belajar (Study-Friendly)')}
        description={t('Mark this video as great for language practice with Study Mode, subtitle vocab capture & line looping.', 'Tandai video ini cocok untuk latihan bahasa dengan Mode Belajar, tangkap kosakata subtitle & loop baris.')}
        checked={isStudyFriendly}
        onChange={(v) => onChangeIsStudyFriendly?.(v)}
      />

      <SwitchToggleRow
        label={t('Altered or synthetic AI content', 'Konten diubah atau dibuat dengan AI')}
        description={t('Enable a disclosure label if visuals, voices, or realistic scenes were generated using AI.', 'Aktifkan label transparansi jika visual, suara, atau adegan realistis dihasilkan menggunakan AI.')}
        checked={usesAiContent}
        onChange={onChangeUsesAiContent}
      />

      <div className="space-y-2">
        <label htmlFor="sheet-attr-lang" className="block text-xs font-bold text-slate-300">
          {tf("originalVideoLanguageLanguages", "Bahasa Asli Video ({WORLD_LANGUAGESCount}+ Bahasa)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
        </label>
        <SearchableLanguageSelect
          id="sheet-attr-lang"
          value={language}
          onChange={onChangeLanguage}
          ariaLabel={t('Original Video Language', 'Bahasa Asli Video')}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="sheet-attr-tags" className="block text-xs font-bold text-slate-300">
          {t('Video Tags (Comma-separated, max 20)', 'Tag Video (Pisahkan dengan koma, maks 20)')}
        </label>
        <input
          id="sheet-attr-tags"
          type="text"
          value={tagsText}
          onChange={(e) => onChangeTagsText(e.target.value)}
          placeholder="anime, amv, sub eng, 1080p"
          className="w-full min-h-[46px] rounded-xl bg-[#111827] border border-[#242e44] focus:border-white px-3 text-xs sm:text-sm text-white outline-none"
        />
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="px-2.5 py-1 rounded-full bg-[#182235] border border-[#2a3854] text-[11px] font-semibold text-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {usesAiContent && (
        <div className="p-3 rounded-xl bg-[#131d2f] border border-[#253654] flex items-center gap-2 text-[11px] text-[#7dd3fc]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{t('An AI Usage disclosure label will be attached to video details.', 'Label transparansi Penggunaan AI akan disematkan pada detail video.')}</span>
        </div>
      )}
    </StudioSheetModal>
  );
};

export interface ChaptersSheetProps {
  videoId: string;
  durationSec: number;
  chapters: ChapterDoc[];
  onChangeChapters: (next: ChapterDoc[]) => void;
  onClose: () => void;
}

export const ChaptersSheet: React.FC<ChaptersSheetProps> = ({
  videoId,
  durationSec,
  chapters,
  onChangeChapters,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Video Chapters', 'Babak Video (Chapters)')}
    subtitle={t('Split episode segments so viewers can jump to key moments', 'Bagi segmen episode agar penonton mudah melompat ke bagian tertentu')}
    onClose={onClose}
  >
    <ChapterTimelineEditor
      videoId={videoId}
      durationSec={durationSec}
      chapters={chapters}
      onChange={onChangeChapters}
    />
  </StudioSheetModal>
  );
};

export interface TracksSheetProps {
  initialTab?: 'subtitle' | 'lyrics' | 'audio' | 'video';
  tracks: TrackDoc[];
  isBusyTrack: boolean;
  audioLang: string;
  audioLabel: string;
  audioRole?: 'standard' | 'audio_description';
  audioSyncOffsetMs?: number;
  audioIsInstrumental?: boolean;
  altVideoLang: string;
  altVideoQuality: VideoQuality;
  altVideoLabel: string;
  altVideoRole?: 'standard' | 'sign_language';
  altVideoSyncOffsetMs?: number;
  subLang: string;
  subLabel: string;
  subRole?: 'standard' | 'sdh';
  aiSubLang: string;
  lyricsLang?: string;
  lyricsLabel?: string;
  onChangeAudioLang: (v: string) => void;
  onChangeAudioLabel: (v: string) => void;
  onChangeAudioRole?: (r: 'standard' | 'audio_description') => void;
  onChangeAudioSyncOffsetMs?: (ms: number) => void;
  onChangeAudioIsInstrumental?: (v: boolean) => void;
  onChangeAltVideoLang: (v: string) => void;
  onChangeAltVideoQuality: (v: VideoQuality) => void;
  onChangeAltVideoLabel: (v: string) => void;
  onChangeAltVideoRole?: (r: 'standard' | 'sign_language') => void;
  onChangeAltVideoSyncOffsetMs?: (ms: number) => void;
  onChangeSubLang: (v: string) => void;
  onChangeSubLabel: (v: string) => void;
  onChangeSubRole?: (r: 'standard' | 'sdh') => void;
  onChangeAiSubLang: (v: string) => void;
  onChangeLyricsLang?: (v: string) => void;
  onChangeLyricsLabel?: (v: string) => void;
  onSaveLyricsText?: (lang: string, label: string, rawText: string) => Promise<void> | void;
  onUploadTrackFile: (type: 'audio' | 'video' | 'subtitle' | 'lyrics', file: File | undefined) => void;
  onUploadTrackFiles?: (type: 'audio' | 'video' | 'subtitle' | 'lyrics', files: FileList | null) => void;
  onGenerateAiSubtitles: () => void;
  onDeleteTrack: (trackId: string) => void;
  onClose: () => void;
}

export const TracksSheet: React.FC<TracksSheetProps> = ({
  initialTab = 'subtitle',
  tracks,
  isBusyTrack,
  audioLang,
  audioLabel,
  audioRole = 'standard',
  audioSyncOffsetMs = 0,
  audioIsInstrumental = false,
  altVideoLang,
  altVideoQuality,
  altVideoLabel,
  altVideoRole = 'standard',
  altVideoSyncOffsetMs = 0,
  subLang,
  subLabel,
  subRole = 'standard',
  aiSubLang,
  lyricsLang = 'ja',
  lyricsLabel = 'Karaoke Lyrics',
  onChangeAudioLang,
  onChangeAudioLabel,
  onChangeAudioRole,
  onChangeAudioSyncOffsetMs,
  onChangeAudioIsInstrumental,
  onChangeAltVideoLang,
  onChangeAltVideoQuality,
  onChangeAltVideoLabel,
  onChangeAltVideoRole,
  onChangeAltVideoSyncOffsetMs,
  onChangeSubLang,
  onChangeSubLabel,
  onChangeSubRole,
  onChangeAiSubLang,
  onChangeLyricsLang,
  onChangeLyricsLabel,
  onSaveLyricsText,
  onUploadTrackFile,
  onUploadTrackFiles,
  onGenerateAiSubtitles,
  onDeleteTrack,
  onClose,
}) => {
  const { t, tf } = useT();
  const [subTab, setSubTab] = useState<'subtitle' | 'lyrics' | 'audio' | 'video'>(initialTab);
  const [subTabDir, setSubTabDir] = useState(1);
  const [trackListFilter, setTrackListFilter] = useState('');
  const [lyricsDraftText, setLyricsDraftText] = useState('');
  const [lyricsPreviewSec, setLyricsPreviewSec] = useState(0);
  const [sdhPreviewResult, setSdhPreviewResult] = useState<SdhValidationResult | null>(null);

  useEffect(() => {
    setSubTab(initialTab);
  }, [initialTab]);

  const handleSelectSubTab = (next: 'subtitle' | 'lyrics' | 'audio' | 'video') => {
    const order = { subtitle: 0, lyrics: 1, audio: 2, video: 3 };
    setSubTabDir(order[next] >= order[subTab] ? 1 : -1);
    setSubTab(next);
  };

  const subtitleCount = tracks.filter((trk) => trk.type === 'subtitle').length;
  const lyricsCount = tracks.filter((trk) => trk.type === 'lyrics').length;
  const audioCount = tracks.filter((trk) => trk.type === 'audio').length;
  const videoCount = tracks.filter((trk) => trk.type === 'video').length;

  const parsedLyricsPreview = useMemo(() => {
    if (!lyricsDraftText.trim()) return null;
    return parseLyricsContent(lyricsDraftText);
  }, [lyricsDraftText]);

  const activePreviewState = useMemo(() => {
    if (!parsedLyricsPreview?.lines.length) return null;
    return findActiveLyricState(parsedLyricsPreview.lines, lyricsPreviewSec, 0);
  }, [parsedLyricsPreview, lyricsPreviewSec]);

  const filteredTracks = useMemo(() => {
    const q = trackListFilter.trim().toLowerCase();
    if (!q) return tracks;
    return tracks.filter(
      (trk) =>
        trk.label.toLowerCase().includes(q) ||
        trk.language.toLowerCase().includes(q) ||
        getWorldLanguageLabel(trk.language).toLowerCase().includes(q) ||
        trk.type.toLowerCase().includes(q)
    );
  }, [tracks, trackListFilter]);

  const handleSubLangSelect = (nextCode: string) => {
    const prevDefault = getWorldLanguageLabel(subLang);
    onChangeSubLang(nextCode);
    if (!subLabel.trim() || subLabel === prevDefault) {
      onChangeSubLabel(getWorldLanguageLabel(nextCode));
    }
  };

  const handleLyricsLangSelect = (nextCode: string) => {
    const prevDefaultId = `Lirik (${getWorldLanguageLabel(lyricsLang)})`;
    const prevDefaultEn = `Lyrics (${getWorldLanguageLabel(lyricsLang)})`;
    onChangeLyricsLang?.(nextCode);
    if (
      !lyricsLabel.trim() ||
      lyricsLabel === 'Lirik Karaoke' ||
      lyricsLabel === 'Karaoke Lyrics' ||
      lyricsLabel === prevDefaultId ||
      lyricsLabel === prevDefaultEn
    ) {
      onChangeLyricsLabel?.(tf("lyrics", "Lirik ({value1})", { value1: getWorldLanguageLabel(nextCode) }));
    }
  };

  const handleAudioLangSelect = (nextCode: string) => {
    const prevDefaultId = `Dubbing ${getWorldLanguageLabel(audioLang)}`;
    const prevDefaultEn = `${getWorldLanguageLabel(audioLang)} Dubbing`;
    onChangeAudioLang(nextCode);
    if (
      !audioLabel.trim() ||
      audioLabel === 'Dubbing Indonesia' ||
      audioLabel === 'Indonesian Dubbing' ||
      audioLabel === prevDefaultId ||
      audioLabel === prevDefaultEn
    ) {
      onChangeAudioLabel(tf("dubbing", "Dubbing {value1}", { value1: getWorldLanguageLabel(nextCode) }));
    }
  };

  const handleAltVideoLangSelect = (nextCode: string) => {
    const prevDefaultId = `Versi ${getWorldLanguageLabel(altVideoLang)}`;
    const prevDefaultEn = `${getWorldLanguageLabel(altVideoLang)} Version`;
    onChangeAltVideoLang(nextCode);
    if (
      !altVideoLabel.trim() ||
      altVideoLabel === 'Versi Dubbing / Alternatif' ||
      altVideoLabel === 'Dubbed / Alternative Version' ||
      altVideoLabel === prevDefaultId ||
      altVideoLabel === prevDefaultEn
    ) {
      onChangeAltVideoLabel(tf("version", "Versi {value1}", { value1: getWorldLanguageLabel(nextCode) }));
    }
  };

  const handleFileInputChange = (
    type: 'audio' | 'video' | 'subtitle' | 'lyrics',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (type === 'lyrics' && files?.[0]) {
      void files[0].text().then((txt) => {
        setLyricsDraftText(txt);
        setLyricsPreviewSec(0);
      });
      e.target.value = '';
      return;
    }
    if (type === 'subtitle' && files?.[0]) {
      void files[0].text().then((txt) => {
        setSdhPreviewResult(parseAndValidateSdhText(txt));
      });
    }
    if (onUploadTrackFiles) {
      onUploadTrackFiles(type, files);
    } else if (files) {
      for (let i = 0; i < files.length; i += 1) {
        onUploadTrackFile(type, files[i]);
      }
    }
    e.target.value = '';
  };

  return (
    <StudioSheetModal
      title={t('Subtitles, Lyrics, Audio & Video', 'Subtitle, Lirik, Audio & Video')}
      subtitle={tf("supports1UpToGlobalLanguages", "Mendukung >1 hingga {WORLD_LANGUAGESCount}+ bahasa di seluruh dunia", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
      onClose={onClose}
    >
      <div className="grid grid-cols-4 gap-1">
        {[
          { id: 'subtitle', label: subtitleCount > 0 ? `Sub (${subtitleCount})` : t('Subtitles', 'Subtitle') },
          { id: 'lyrics', label: lyricsCount > 0 ? tf("lyrics_2", "Lirik ({lyricsCount})", { lyricsCount }) : t('Lyrics', 'Lirik') },
          { id: 'audio', label: audioCount > 0 ? `Audio (${audioCount})` : 'Audio' },
          { id: 'video', label: videoCount > 0 ? `Video (${videoCount})` : 'Video' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-sfx="regular"
            onClick={() => handleSelectSubTab(tab.id as 'subtitle' | 'lyrics' | 'audio' | 'video')}
            className={`kuro-press min-h-[40px] px-1.5 rounded-xl text-[11px] font-bold border transition-colors duration-150 cursor-pointer truncate ${
              subTab === tab.id
                ? 'bg-white text-[#050811] border-white'
                : 'bg-[#111827] text-slate-300 border-[#242e44]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatedTabContent tabKey={subTab} direction={subTabDir}>
      {subTab === 'subtitle' && (
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#f472b6]">
              <SubtitlesIcon size={16} />
              <span>{t('Subtitles (VTT / SRT / ASS) & AI Captions', 'Subtitle (VTT / SRT / ASS) & AI Caption')}</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400">
              {tf("languages", "{WORLD_LANGUAGESCount}+ bahasa", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
            </span>
          </div>

          <SearchableLanguageSelect
            value={subLang}
            onChange={handleSubLangSelect}
            ariaLabel={t('Subtitle language', 'Bahasa subtitle')}
            compact
          />

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeSubRole?.('standard')}
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                subRole === 'standard'
                  ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('Standard Subtitles', 'Subtitle Standar')}
            </button>
            <button
              type="button"
              onClick={() => onChangeSubRole?.('sdh')}
              data-testid="studio_sub_role_sdh"
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                subRole === 'sdh'
                  ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('SDH (Deaf/HoH: [SFX] & Speakers)', 'SDH (Tunanetra/Tuli: [SFX] & Pembicara)')}
            </button>
          </div>

          <input
            type="text"
            value={subLabel}
            onChange={(e) => onChangeSubLabel(e.target.value)}
            placeholder={t('Subtitle label (auto-filled by language)', 'Label subtitle (otomatis terisi sesuai bahasa)')}
            aria-label={t('Subtitle label', 'Label subtitle')}
            className="w-full min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
          />

          <label
            data-sfx="confirm"
            className="w-full min-h-[44px] rounded-xl bg-[#172136] hover:bg-[#1f2c47] text-slate-200 border border-[#242e44] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer px-3 text-center"
          >
            <UploadIcon size={15} />
            <span>{t('Upload 1 or Multiple VTT / SRT / ASS Files', 'Unggah 1 atau Banyak Berkas VTT / SRT / ASS')}</span>
            <input
              type="file"
              multiple
              accept=".vtt,.srt,.ass,.ssa,text/vtt"
              disabled={isBusyTrack}
              onChange={(e) => handleFileInputChange('subtitle', e)}
              className="sr-only"
            />
          </label>

          {sdhPreviewResult && (
            <div
              className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
                sdhPreviewResult.status === 'malformed'
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                  : sdhPreviewResult.status === 'warning'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-200'
                    : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
              }`}
            >
              <div className="font-bold">
                {tf("captionValidationCuesMaxChSec", "Validasi Caption: {cuesCount} cue • Maks {maxCps} kar/dtk", { cuesCount: sdhPreviewResult.cuesCount, maxCps: sdhPreviewResult.maxCps })}
                {sdhPreviewResult.hasSfxTags ? t(' • [SFX] detected', ' • [SFX] terdeteksi') : ''}
                {sdhPreviewResult.hasSpeakerLabels ? t(' • Speaker labels detected', ' • Label pembicara terdeteksi') : ''}
              </div>
              {sdhPreviewResult.errors[0] && <div>{sdhPreviewResult.errors[0]}</div>}
              {!sdhPreviewResult.errors[0] && sdhPreviewResult.warnings[0] && (
                <div>{sdhPreviewResult.warnings[0]}</div>
              )}
            </div>
          )}

          <div className="pt-2 border-t border-[#1e293b] space-y-2">
            <div className="text-[11px] font-semibold text-slate-300">
              {tf("orAutoGenerateAiSubtitlesIn", "Atau buat Subtitle AI otomatis ke salah satu dari {WORLD_LANGUAGESCount}+ bahasa:", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
            </div>
            <SearchableLanguageSelect
              value={aiSubLang}
              onChange={onChangeAiSubLang}
              ariaLabel={t('Target AI subtitle language', 'Bahasa target subtitle AI')}
              searchPlaceholder={t('Search AI caption target language...', 'Cari bahasa target AI caption...')}
              compact
            />
            <button
              type="button"
              data-sfx="none"
              disabled={isBusyTrack}
              onClick={onGenerateAiSubtitles}
              className="w-full min-h-[42px] px-3 rounded-xl bg-gradient-to-r from-[#f472b6]/25 to-[#38bdf8]/25 hover:from-[#f472b6]/35 hover:to-[#38bdf8]/35 border border-[#f472b6]/40 text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <SparkleAiIcon size={15} active />
              <span>{tf("generateAiSubtitles", "Buat Subtitle AI ({value1})", { value1: getWorldLanguageLabel(aiSubLang) })}</span>
            </button>
          </div>
        </div>
      )}

      {subTab === 'lyrics' && (
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
              <Music className="w-4 h-4" />
              <span>{t('Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)', 'Lirik Tersinkron & Karaoke (LRC / Enhanced LRC / VTT)')}</span>
            </div>
          </div>

          <SearchableLanguageSelect
            value={lyricsLang}
            onChange={handleLyricsLangSelect}
            ariaLabel={t('Lyrics language', 'Bahasa lirik')}
            compact
          />

          <input
            type="text"
            value={lyricsLabel}
            onChange={(e) => onChangeLyricsLabel?.(e.target.value)}
            placeholder={t('Lyrics label (e.g., Romaji + English Translation)', 'Label lirik (mis. Romaji + Terjemahan ID)')}
            aria-label={t('Lyrics track label', 'Label track lirik')}
            className="w-full min-h-[40px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
          />

          <label className="w-full min-h-[42px] rounded-xl bg-[#172136] hover:bg-[#1f2c47] text-slate-200 border border-[#242e44] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer px-3 text-center">
            <UploadIcon size={15} />
            <span>{t('Import .LRC / .VTT File to Preview', 'Impor Berkas .LRC / .VTT untuk Pratinjau')}</span>
            <input
              type="file"
              accept=".lrc,.elrc,.vtt,.txt"
              disabled={isBusyTrack}
              onChange={(e) => handleFileInputChange('lyrics', e)}
              className="sr-only"
            />
          </label>

          <textarea
            rows={4}
            value={lyricsDraftText}
            onChange={(e) => setLyricsDraftText(e.target.value)}
            placeholder={'[00:05.20]<00:05.20>Yoru <00:05.80>ni <00:06.10>kakeru || Racing into the night'}
            data-testid="studio_lyrics_textarea"
            className="w-full rounded-xl bg-[#070b14] border border-[#242e44] p-2.5 text-[11px] font-mono text-white resize-y"
          />

          {parsedLyricsPreview && (
            <div className="p-2.5 rounded-xl bg-[#070b14] border border-[#1f3152] space-y-2">
              {parsedLyricsPreview.errors.length > 0 ? (
                <div className="text-[11px] text-rose-300">
                  {parsedLyricsPreview.errors[0]}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-[10px] text-emerald-300 font-bold">
                    <span>
                      {tf("lines", "{linesCount} baris", { linesCount: parsedLyricsPreview.lines.length })} ({parsedLyricsPreview.format.toUpperCase()})
                      {parsedLyricsPreview.hasWordTiming ? ' • Word-Level' : ' • Line-Level'}
                    </span>
                    <span>{tf("previewS", "Pratinjau @ {value1}s", { value1: lyricsPreviewSec.toFixed(1) })}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(
                      10,
                      Math.ceil(parsedLyricsPreview.lines[parsedLyricsPreview.lines.length - 1]?.endSec || 30)
                    )}
                    step={0.5}
                    value={lyricsPreviewSec}
                    onChange={(e) => setLyricsPreviewSec(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                  <div className="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#111827] text-xs text-white flex flex-col justify-center">
                    {activePreviewState?.activeLine ? (
                      <>
                        {activePreviewState.activeLine.words ? (
                          <div className="flex flex-wrap gap-1">
                            {activePreviewState.activeLine.words.map((w, wi) => (
                              <span
                                key={wi}
                                className={
                                  wi <= activePreviewState.activeWordIndex
                                    ? 'text-emerald-300 font-bold'
                                    : 'text-slate-400'
                                }
                              >
                                {w.text}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div className="font-semibold">{activePreviewState.activeLine.text}</div>
                        )}
                        {activePreviewState.activeLine.secondaryText && (
                          <div className="text-[10px] text-slate-400">
                            {activePreviewState.activeLine.secondaryText}
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="text-slate-500 text-[11px]">
                        {t('Drag the scrubber to preview lyrics timing...', 'Geser scrubber untuk pratinjau sinkronisasi lirik...')}
                      </span>
                    )}
                  </div>
                </>
              )}
              {parsedLyricsPreview.warnings.length > 0 && (
                <div className="text-[10px] text-amber-300">
                  {parsedLyricsPreview.warnings[0]}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={isBusyTrack || !parsedLyricsPreview?.lines.length}
            data-testid="studio_lyrics_save_btn"
            onClick={() => void onSaveLyricsText?.(lyricsLang, lyricsLabel, lyricsDraftText)}
            className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white text-xs font-bold cursor-pointer"
          >
            {t('Save & Publish Lyrics Track', 'Simpan & Terbitkan Track Lirik')}
          </button>
        </div>
      )}

      {subTab === 'audio' && (
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#38bdf8]">
              <DubbingIcon size={16} />
              <span>{t('Audio Dubbing / Instrumental Track', 'Audio Track Dubbing / Instrumental')}</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400">
              {tf("languages", "{WORLD_LANGUAGESCount}+ bahasa", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
            </span>
          </div>

          <SearchableLanguageSelect
            value={audioLang}
            onChange={handleAudioLangSelect}
            ariaLabel={t('Audio dubbing language', 'Bahasa audio dubbing')}
          />

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeAudioRole?.('standard')}
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                audioRole === 'standard'
                  ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('Standard Dubbing / Audio', 'Dubbing / Audio Standar')}
            </button>
            <button
              type="button"
              onClick={() => onChangeAudioRole?.('audio_description')}
              data-testid="studio_audio_role_ad"
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                audioRole === 'audio_description'
                  ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('Audio Description (AD)', 'Deskripsi Audio (AD)')}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <input
              type="text"
              value={audioLabel}
              onChange={(e) => onChangeAudioLabel(e.target.value)}
              placeholder={t('Audio track label (e.g., English Dub / Audio Description)', 'Label track audio (misal: Dubbing English / Deskripsi Audio)')}
              aria-label={t('Audio track label', 'Label track audio')}
              className="col-span-2 min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
            />
            <input
              type="number"
              step={100}
              min={-15000}
              max={15000}
              value={audioSyncOffsetMs}
              onChange={(e) => onChangeAudioSyncOffsetMs?.(Number(e.target.value) || 0)}
              aria-label={t('Audio sync offset milliseconds', 'Offset sinkronisasi audio milidetik')}
              placeholder="Offset ms"
              className="col-span-1 min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer py-1">
            <input
              type="checkbox"
              checked={audioIsInstrumental}
              onChange={(e) => onChangeAudioIsInstrumental?.(e.target.checked)}
              className="rounded border-slate-600"
            />
            <span>{t('Mark as Instrumental Track (for 1-tap Karaoke mode)', 'Tandai sebagai Track Instrumental (untuk mode Karaoke 1-ketuk)')}</span>
          </label>

          <label
            data-sfx="confirm"
            className="w-full min-h-[44px] rounded-xl bg-[#183148] hover:bg-[#1f405e] text-[#38bdf8] border border-[#2596be]/40 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer px-3 text-center"
          >
            <UploadIcon size={15} />
            <span>{t('Upload 1 or Multiple Audio Dubs', 'Unggah 1 atau Banyak Audio Dubbing')}</span>
            <input
              type="file"
              multiple
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              disabled={isBusyTrack}
              onChange={(e) => handleFileInputChange('audio', e)}
              className="sr-only"
            />
          </label>
          <p className="text-[10px] text-slate-400 leading-snug">
            {tf("tipUploadRepeatedlyToAddUp", "Tip: Anda dapat mengunggah berulang kali untuk menambah hingga {WORLD_LANGUAGESCount}+ bahasa, atau pilih banyak file sekaligus (akhiran kode seperti ", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
            <span className="font-mono text-slate-200">_en.mp3</span>, <span className="font-mono text-slate-200">_ja.mp3</span>
            {t(' are auto-detected).', ' otomatis dikenali).')}
          </p>
        </div>
      )}

      {subTab === 'video' && (
        <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <VideoTracksIcon size={16} />
              <span>{t('Video Dubbing Track / Language Version', 'Video Track Dubbing / Versi Bahasa')}</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400">
              {tf("languages", "{WORLD_LANGUAGESCount}+ bahasa", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
            </span>
          </div>

          <SearchableLanguageSelect
            value={altVideoLang}
            onChange={handleAltVideoLangSelect}
            ariaLabel={t('Video dubbing track language', 'Bahasa video track dubbing')}
          />

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onChangeAltVideoRole?.('standard')}
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                altVideoRole === 'standard'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('Standard Video Version', 'Versi Video Standar')}
            </button>
            <button
              type="button"
              onClick={() => onChangeAltVideoRole?.('sign_language')}
              data-testid="studio_video_role_sl"
              className={`min-h-[36px] rounded-xl text-[11px] font-bold border px-2 cursor-pointer ${
                altVideoRole === 'sign_language'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-[#070b14] border-[#242e44] text-slate-400'
              }`}
            >
              {t('Sign Language Interpreter (PiP)', 'Interpreter Bahasa Isyarat (PiP)')}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <select
              value={altVideoQuality}
              onChange={(e) => onChangeAltVideoQuality(e.target.value as VideoQuality)}
              aria-label={t('Alternative video resolution', 'Resolusi video alternatif')}
              className="col-span-1 min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2 text-xs text-white"
            >
              {(['360p', '480p', '720p', '1080p', '1440p', '2160p'] as VideoQuality[]).map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={altVideoLabel}
              onChange={(e) => onChangeAltVideoLabel(e.target.value)}
              placeholder={t('Video track label', 'Label track video')}
              aria-label={t('Alternative video track label', 'Label track video alternatif')}
              className="col-span-2 min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2.5 text-xs text-white"
            />
            <input
              type="number"
              step={100}
              min={-15000}
              max={15000}
              value={altVideoSyncOffsetMs}
              onChange={(e) => onChangeAltVideoSyncOffsetMs?.(Number(e.target.value) || 0)}
              aria-label={t('Video sync offset milliseconds', 'Offset sinkronisasi video milidetik')}
              placeholder="Offset ms"
              className="col-span-1 min-h-[42px] rounded-xl bg-[#070b14] border border-[#242e44] px-2 text-xs text-white"
            />
          </div>

          <label
            data-sfx="confirm"
            className="w-full min-h-[44px] rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/35 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer px-3 text-center"
          >
            <UploadIcon size={15} />
            <span>{t('Upload 1 or Multiple Video Dub Tracks', 'Unggah 1 atau Banyak Video Track Dubbing')}</span>
            <input
              type="file"
              multiple
              accept="video/*,.mp4,.webm"
              disabled={isBusyTrack}
              onChange={(e) => handleFileInputChange('video', e)}
              className="sr-only"
            />
          </label>
          <p className="text-[10px] text-slate-400 leading-snug">
            {tf("tipAddVideoVersionsInUp", "Tip: Tambah versi video dalam berbagai bahasa hingga {WORLD_LANGUAGESCount}+ bahasa atau unggah multi-file sekaligus.", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
          </p>
        </div>
      )}
      </AnimatedTabContent>

      {tracks.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-300">
              {tf("attachedTracks", "Track Terpasang ({tracksCount})", { tracksCount: tracks.length })}
            </div>
            {tracks.length > 4 && (
              <input
                type="text"
                value={trackListFilter}
                onChange={(e) => setTrackListFilter(e.target.value)}
                placeholder={t('Filter tracks...', 'Filter track...')}
                aria-label={t('Filter attached tracks list', 'Filter daftar track terpasang')}
                className="w-36 min-h-[30px] rounded-lg bg-[#070b14] border border-[#242e44] px-2.5 text-[11px] text-white outline-none focus:border-[#38bdf8]"
              />
            )}
          </div>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {filteredTracks.map((trk) => (
              <div
                key={trk.id}
                className="p-2.5 rounded-xl bg-[#111827] border border-[#242e44] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded bg-[#183148] text-[#38bdf8] text-[10px] font-bold uppercase shrink-0">
                      {trk.type}
                    </span>
                    {trk.accessibilityRole && trk.accessibilityRole !== 'standard' && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase shrink-0">
                        {trk.accessibilityRole === 'audio_description'
                          ? 'AD'
                          : trk.accessibilityRole === 'sign_language'
                            ? t('SIGN', 'ISYARAT')
                            : 'SDH'}
                      </span>
                    )}
                    <span className="text-xs font-semibold text-white truncate">
                      {formatTrackRoleLabel(trk)}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                    {t('Language', 'Bahasa')}: {getWorldLanguageLabel(trk.language)} ({trk.language.toUpperCase()}){' '}
                    {trk.quality ? `• ${trk.quality}` : ''}{' '}
                    {trk.syncOffsetMs ? `• Offset ${trk.syncOffsetMs}ms` : ''}{' '}
                    {trk.isAiGenerated ? '• AI Caption' : ''}
                    {trk.validationStatus && trk.validationStatus !== 'valid'
                      ? ` • ${trk.validationError || trk.validationStatus}`
                      : ''}
                  </div>
                </div>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={() => onDeleteTrack(trk.id)}
                  aria-label={tf("deleteTrack", "Hapus track {label}", { label: trk.label })}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 cursor-pointer shrink-0"
                >
                  <TrashIcon size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </StudioSheetModal>
  );
};

const ResolvedThumbPreview: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className = '',
}) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  if (!safeSrc) {
    return <div className={`bg-[#070b14] ${className}`} />;
  }
  return <img src={safeSrc} alt={alt} className={className} />;
};

export interface ThumbnailTranslationSheetProps {
  defaultThumbSrc: string;
  localizedThumbEntries: Record<string, { src: string; isPending: boolean }>;
  onUploadLangThumb: (langCode: string, file: File | undefined) => void;
  onUploadMultipleLangThumbs?: (defaultLangCode: string, files: FileList | null) => void;
  onRemoveLangThumb: (langCode: string) => void;
  onClose: () => void;
}

export const ThumbnailTranslationSheet: React.FC<ThumbnailTranslationSheetProps> = ({
  defaultThumbSrc,
  localizedThumbEntries,
  onUploadLangThumb,
  onUploadMultipleLangThumbs,
  onRemoveLangThumb,
  onClose,
}) => {
  const { t, tf } = useT();
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [listFilter, setListFilter] = useState('');
  const entries = Object.entries(localizedThumbEntries);

  const filteredEntries = useMemo(() => {
    const q = listFilter.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      ([code]) =>
        code.toLowerCase().includes(q) || getWorldLanguageLabel(code).toLowerCase().includes(q)
    );
  }, [entries, listFilter]);

  const getLangName = (code: string) => getWorldLanguageLabel(code);

  return (
    <StudioSheetModal
      title={t('Thumbnail Translations', 'Terjemahan Thumbnail')}
      subtitle={tf("uploadThumbnailsForUpToViewer", "Unggah thumbnail hingga {WORLD_LANGUAGESCount}+ bahasa penonton (Opsional)", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
      onClose={onClose}
    >
      {/* Explanatory Note: User Upload Only, Auto-Switches by App/Device Language */}
      <div className="p-3 rounded-2xl bg-[#0e1b30] border border-[#2596be]/40 flex items-start gap-2.5 text-[11px] text-slate-200 leading-relaxed">
        <Languages className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
        <div>
          {tf("uploadYourOwnCustomThumbnailImages", "Unggah gambar thumbnail buatan Anda sendiri untuk tiap bahasa (hingga {WORLD_LANGUAGESCount}+ bahasa dunia). Thumbnail di feed & pemutar akan otomatis menyesuaikan bahasa aplikasi atau perangkat penonton.", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
        </div>
      </div>

      {/* Default Fallback Preview */}
      <div className="p-3 rounded-2xl bg-[#111827] border border-[#242e44] flex items-center gap-3">
        <div className="w-24 aspect-video rounded-lg overflow-hidden bg-[#060911] border border-[#2a3854] shrink-0">
          <ResolvedThumbPreview
            src={defaultThumbSrc}
            alt={t('Main Thumbnail', 'Thumbnail Utama')}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-white">{t('Primary Thumbnail (Default)', 'Thumbnail Utama (Default)')}</div>
          <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
            {t("Shown when a viewer's language doesn't have a localized thumbnail.", 'Ditampilkan jika bahasa penonton belum memiliki terjemahan thumbnail khusus.')}
          </div>
        </div>
      </div>

      {/* Add Multiple Language Thumbnails (User-Uploaded Images) */}
      <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-bold text-white flex items-center gap-1.5">
            <ImagePlus className="w-4 h-4 text-[#38bdf8]" />
            <span>{tf("addLanguageThumbnailAttached", "Tambah Thumbnail Bahasa ({entriesCount} terpasang)", { entriesCount: entries.length })}</span>
          </div>
          <span className="text-[10px] font-bold text-slate-400">
            {tf("languages", "{WORLD_LANGUAGESCount}+ bahasa", { WORLD_LANGUAGESCount: WORLD_LANGUAGES.length })}
          </span>
        </div>

        <SearchableLanguageSelect
          value={selectedLang}
          onChange={setSelectedLang}
          ariaLabel={t('Select language for thumbnail translation', 'Pilih bahasa untuk terjemahan thumbnail')}
        />

        <label
          data-sfx="confirm"
          className="w-full min-h-[44px] rounded-xl bg-[#183148] hover:bg-[#1f405e] border border-[#2596be]/45 text-xs font-bold text-[#7dd3fc] flex items-center justify-center gap-2 cursor-pointer transition-colors px-3 text-center"
        >
          <UploadIcon size={15} />
          <span>
            {localizedThumbEntries[selectedLang]
              ? tf("replaceThumbnailImage", "Ganti Gambar Thumbnail ({selectedLang})", { selectedLang: selectedLang.toUpperCase() })
              : t(`Upload Thumbnail (${getLangName(selectedLang)})`, `Unggah Thumbnail (${getLangName(selectedLang)})`)}
          </span>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const files = e.target.files;
              if (files && files.length > 1 && onUploadMultipleLangThumbs) {
                onUploadMultipleLangThumbs(selectedLang, files);
              } else {
                onUploadLangThumb(selectedLang, files?.[0]);
              }
              e.target.value = '';
            }}
            className="sr-only"
          />
        </label>
        <p className="text-[10px] text-slate-400 leading-snug">
          {t(
            'You can choose 1 image for the selected language, or select multiple files named ',
            'Anda dapat memilih 1 gambar untuk bahasa terpilih, atau memilih beberapa gambar bernama '
          )}
          <span className="font-mono text-slate-200">thumb_en.jpg</span>, <span className="font-mono text-slate-200">thumb_ja.png</span>
          {t(' at once.', ' sekaligus.')}
        </p>
      </div>

      {/* Configured Language Thumbnails List */}
      {entries.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-300">
              {tf("thumbnailTranslations", "Daftar Terjemahan Thumbnail ({entriesCount})", { entriesCount: entries.length })}
            </div>
            {entries.length > 4 && (
              <input
                type="text"
                value={listFilter}
                onChange={(e) => setListFilter(e.target.value)}
                placeholder={t('Filter languages...', 'Filter bahasa...')}
                aria-label={t('Filter thumbnail translations list', 'Filter daftar terjemahan thumbnail')}
                className="w-36 min-h-[30px] rounded-lg bg-[#070b14] border border-[#242e44] px-2.5 text-[11px] text-white outline-none focus:border-[#38bdf8]"
              />
            )}
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {filteredEntries.map(([langCode, item]) => (
              <div
                key={langCode}
                className="p-2.5 rounded-2xl bg-[#111827] border border-[#242e44] flex items-center gap-3"
              >
                <div className="w-24 aspect-video rounded-lg overflow-hidden bg-[#060911] border border-[#2a3854] shrink-0">
                  <ResolvedThumbPreview
                    src={item.src}
                    alt={`Thumbnail ${langCode}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#183148] text-[#38bdf8] text-[10px] font-black uppercase shrink-0">
                      {langCode}
                    </span>
                    <span className="text-xs font-bold text-white truncate">
                      {getLangName(langCode)}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {item.isPending ? t('Ready to save on Upload/Save', 'Siap disimpan saat Upload/Simpan') : t('Saved', 'Tersimpan')}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <label
                    data-sfx="confirm"
                    className="min-h-[36px] px-2.5 rounded-xl bg-[#172136] hover:bg-[#1f2c47] text-[11px] font-bold text-slate-200 inline-flex items-center cursor-pointer"
                    title={tf("replaceImage", "Ganti gambar {langCode}", { langCode })}
                  >
                    <span>{t('Replace', 'Ganti')}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        onUploadLangThumb(langCode, e.target.files?.[0]);
                        e.target.value = '';
                      }}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => onRemoveLangThumb(langCode)}
                    aria-label={tf("deleteThumbnailTranslation", "Hapus terjemahan thumbnail {langCode}", { langCode })}
                    className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                  >
                    <TrashIcon size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </StudioSheetModal>
  );
};

export interface OverlaysSheetProps {
  videoDuration: number;
  allCreatorVideos: VideoDoc[];
  videoCards: VideoCardOverlay[];
  endScreens: EndScreenElement[];
  onChangeVideoCards: React.Dispatch<React.SetStateAction<VideoCardOverlay[]>>;
  onChangeEndScreens: React.Dispatch<React.SetStateAction<EndScreenElement[]>>;
  onAddCard: () => void;
  onAddEndScreen: () => void;
  onClose: () => void;
}

export const OverlaysSheet: React.FC<OverlaysSheetProps> = ({
  videoDuration,
  allCreatorVideos,
  videoCards,
  endScreens,
  onChangeVideoCards,
  onChangeEndScreens,
  onAddCard,
  onAddEndScreen,
  onClose,
}) => {
  const { t, tf } = useT();
  return (
  <StudioSheetModal
    title={t('Cards & End Screens', 'Kartu & Layar Akhir (End Screen)')}
    subtitle={t('Direct viewers to other episodes or videos on your channel', 'Arahkan penonton ke episode atau video lain di kanal Anda')}
    onClose={onClose}
  >
    <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <CardOverlayIcon size={18} className="text-[#38bdf8] shrink-0" />
          <h4 className="text-xs font-bold text-white truncate">{t('In-Video Cards', 'Kartu Dalam Video')}</h4>
        </div>
        <button
          type="button"
          data-sfx="confirm"
          onClick={onAddCard}
          className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl bg-[#183148] text-[#38bdf8] text-xs font-bold shrink-0 cursor-pointer"
        >
          <PlusIcon size={14} />
          <span>{t('Add Card', 'Tambah Kartu')}</span>
        </button>
      </div>

      {videoCards.length === 0 ? (
        <p className="text-xs text-slate-400">{t('No interactive cards scheduled at any timestamp yet.', 'Belum ada kartu interaktif pada detik tertentu.')}</p>
      ) : (
        <div className="space-y-2">
          {videoCards.map((card, idx) => (
            <div key={card.id} className="p-2.5 rounded-xl bg-[#070b14] border border-[#242e44] space-y-2">
              <div className="flex items-center gap-2">
                <select
                  value={card.targetId}
                  onChange={(e) => {
                    const target = allCreatorVideos.find((v) => v.id === e.target.value);
                    onChangeVideoCards((prev) =>
                      prev.map((c, i) =>
                        i === idx ? { ...c, targetId: e.target.value, title: target?.title || c.title } : c
                      )
                    );
                  }}
                  aria-label={t('Card target video', 'Video tujuan kartu')}
                  className="flex-1 min-w-0 min-h-[40px] rounded-lg bg-[#111827] border border-[#242e44] px-2 text-xs text-white"
                >
                  {allCreatorVideos.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => onChangeVideoCards((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label={t('Delete card', 'Hapus kartu')}
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 shrink-0 cursor-pointer"
                >
                  <TrashIcon size={15} />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400 shrink-0">
                  {t('Appears', 'Muncul')} ({formatDurationSec(card.timeSec)}):
                </span>
                <input
                  type="number"
                  min={0}
                  max={Math.max(10, videoDuration || 600)}
                  value={card.timeSec}
                  onChange={(e) =>
                    onChangeVideoCards((prev) =>
                      prev.map((c, i) =>
                        i === idx ? { ...c, timeSec: Math.max(0, Number(e.target.value) || 0) } : c
                      )
                    )
                  }
                  className="w-20 shrink-0 min-h-[36px] rounded-lg bg-[#111827] border border-[#242e44] px-2 text-white"
                />
                <input
                  type="text"
                  value={card.teaserText || ''}
                  onChange={(e) =>
                    onChangeVideoCards((prev) =>
                      prev.map((c, i) => (i === idx ? { ...c, teaserText: e.target.value } : c))
                    )
                  }
                  placeholder={t('Callout text', 'Teks ajakan')}
                  className="flex-1 min-w-[120px] min-h-[36px] rounded-lg bg-[#111827] border border-[#242e44] px-2 text-white"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

    <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#242e44] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <SlidersHorizontal className="w-4 h-4 text-[#f472b6] shrink-0" />
          <h4 className="text-xs font-bold text-white truncate">{t('End Screens', 'Layar Akhir (End Screens)')}</h4>
        </div>
        <button
          type="button"
          data-sfx="confirm"
          onClick={onAddEndScreen}
          className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl bg-[#f472b6]/15 text-[#f472b6] border border-[#f472b6]/35 text-xs font-bold shrink-0 cursor-pointer"
        >
          <PlusIcon size={14} />
          <span>{t('Add End Screen', 'Tambah End Screen')}</span>
        </button>
      </div>

      {endScreens.length === 0 ? (
        <p className="text-xs text-slate-400">{t('No end screen video recommendations yet.', 'Belum ada rekomendasi layar akhir video.')}</p>
      ) : (
        <div className="space-y-2">
          {endScreens.map((el, idx) => (
            <div
              key={el.id}
              className="p-2.5 rounded-xl bg-[#070b14] border border-[#242e44] flex flex-wrap items-center gap-2"
            >
              <select
                value={el.targetId}
                onChange={(e) => {
                  const target = allCreatorVideos.find((v) => v.id === e.target.value);
                  onChangeEndScreens((prev) =>
                    prev.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            targetId: e.target.value,
                            title: target?.title || item.title,
                            thumbnailUrl: target?.thumbnailUrl,
                          }
                        : item
                    )
                  );
                }}
                aria-label={t('End screen target video', 'Video tujuan layar akhir')}
                className="flex-1 min-w-0 min-h-[40px] rounded-lg bg-[#111827] border border-[#242e44] px-2 text-xs text-white"
              >
                {allCreatorVideos.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={5}
                max={30}
                value={el.startBeforeEndSec}
                onChange={(e) =>
                  onChangeEndScreens((prev) =>
                    prev.map((item, i) =>
                      i === idx
                        ? { ...item, startBeforeEndSec: Math.min(30, Math.max(5, Number(e.target.value) || 15)) }
                        : item
                    )
                  )
                }
                aria-label={t('Seconds before end', 'Detik sebelum selesai')}
                className="w-16 min-h-[40px] rounded-lg bg-[#111827] border border-[#242e44] px-2 text-xs text-white"
              />
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => onChangeEndScreens((prev) => prev.filter((_, i) => i !== idx))}
                aria-label={t('Delete end screen', 'Hapus layar akhir')}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 cursor-pointer"
              >
                <TrashIcon size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </StudioSheetModal>
  );
};
