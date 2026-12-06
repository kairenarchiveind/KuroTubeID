import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  EyeOff,
  Film,
  Globe,
  Heart,
  RefreshCw,
  RotateCcw,
  Scissors,
  Share2,
  Sparkles,
} from 'lucide-react';
import { authService } from '../services';
import {
  getOnThisDayMemories,
  renderMemoryCardBlob,
} from '../services/memoriesService';
import { getDefaultTimeZone, isValidTimeZone } from '../services/timeCapsuleService';
import { saveOrShareCapturedMedia } from '../utils/mediaCapture';
import { useToastStore } from '../store/useToastStore';
import { Language, MascotExpression, MemoriesFeedResult, MemoryDayGroup, MemoryItemKind } from '../types';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { enSeed, getIntlLocale, tx, useT } from '../i18n';

const COMMON_TIMEZONES: Array<{ id: string; enLabel: string; idLabel: string }> = [
  { id: 'Asia/Jakarta', enLabel: enSeed.ui.memoriesTimezones['Asia/Jakarta'], idLabel: 'Jakarta (WIB)' },
  { id: 'Asia/Makassar', enLabel: enSeed.ui.memoriesTimezones['Asia/Makassar'], idLabel: 'Makassar (WITA)' },
  { id: 'Asia/Jayapura', enLabel: enSeed.ui.memoriesTimezones['Asia/Jayapura'], idLabel: 'Jayapura (WIT)' },
  { id: 'Asia/Singapore', enLabel: enSeed.ui.memoriesTimezones['Asia/Singapore'], idLabel: 'Singapura (SGT)' },
  { id: 'Asia/Tokyo', enLabel: enSeed.ui.memoriesTimezones['Asia/Tokyo'], idLabel: 'Tokyo (JST)' },
  { id: 'America/Los_Angeles', enLabel: enSeed.ui.memoriesTimezones['America/Los_Angeles'], idLabel: 'Los Angeles (PT)' },
  { id: 'America/New_York', enLabel: enSeed.ui.memoriesTimezones['America/New_York'], idLabel: 'New York (ET)' },
  { id: 'Europe/London', enLabel: enSeed.ui.memoriesTimezones['Europe/London'], idLabel: 'London (UK)' },
  { id: 'UTC', enLabel: enSeed.ui.memoriesTimezones.UTC, idLabel: 'UTC' },
];

type MemoryFilterTab = 'all' | 'history' | 'clip' | 'achievement';

function formatTimeZoneOptionLabel(tz: string, language: Language): string {
  const known = COMMON_TIMEZONES.find((item) => item.id === tz);
  if (known) return tx(language, known.enLabel, known.idLabel);
  const city = tz.includes('/') ? tz.split('/').pop()?.replace(/_/g, ' ') || tz : tz;
  return city;
}

function getLiveClockLabel(ms: number, timezone: string, language: Language): string {
  try {
    return new Intl.DateTimeFormat(getIntlLocale(language), {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

const MemoryThumbnail: React.FC<{ src?: string; alt: string; kind: string }> = ({ src, alt, kind }) => {
  const resolved = useMediaUrl(src);
  const url = safeMediaUrl(resolved, src);
  if (!url) {
    return (
      <div className="w-20 h-14 rounded-xl bg-[#0e1a32] border border-[#2596be]/30 flex items-center justify-center shrink-0">
        {kind === 'achievement' ? (
          <Award className="w-6 h-6 text-amber-400" />
        ) : (
          <Film className="w-6 h-6 text-[#38bdf8]" />
        )}
      </div>
    );
  }
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      className="w-20 h-14 rounded-xl object-cover border border-[#1f2e4d] shrink-0"
    />
  );
};

export const MemoriesPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const currentUser = authService.getCurrentUser();

  const [timezone, setTimezone] = useState<string>(() => {
    const def = getDefaultTimeZone();
    return isValidTimeZone(def) ? def : 'Asia/Jakarta';
  });
  const [dayOffset, setDayOffset] = useState<number>(0);
  const [activeFilter, setActiveFilter] = useState<MemoryFilterTab>('all');
  const [mascotMood, setMascotMood] = useState<MascotExpression>('winking');
  const [feed, setFeed] = useState<MemoriesFeedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [exportingYear, setExportingYear] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<{ year: number; url: string } | null>(null);

  const tzOptions = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ id: string; label: string }> = [];
    const addTz = (id: string) => {
      if (!id || seen.has(id)) return;
      seen.add(id);
      list.push({ id, label: formatTimeZoneOptionLabel(id, language) });
    };
    addTz(timezone);
    COMMON_TIMEZONES.forEach((item) => addTz(item.id));
    return list;
  }, [timezone, language]);

  const targetNowMs = useMemo(
    () => Date.now() + dayOffset * 86_400_000,
    [dayOffset]
  );

  const loadMemories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getOnThisDayMemories({
        nowMs: targetNowMs,
        timezone,
        language,
      });
      setFeed(res);
    } finally {
      setLoading(false);
    }
  }, [targetNowMs, timezone, language]);

  useEffect(() => {
    void loadMemories();
  }, [loadMemories]);

  useEffect(() => {
    return () => {
      if (previewUrl?.url) {
        try {
          URL.revokeObjectURL(previewUrl.url);
        } catch {}
      }
    };
  }, [previewUrl]);

  const monthDayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-US', {
        timeZone: timezone,
        day: 'numeric',
        month: 'long',
      }).format(new Date(targetNowMs));
    } catch {
      return feed?.monthDayKey || '';
    }
  }, [timezone, targetNowMs, feed?.monthDayKey, language]);

  const weekdayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-US', {
        timeZone: timezone,
        weekday: 'long',
      }).format(new Date(targetNowMs));
    } catch {
      return '';
    }
  }, [timezone, targetNowMs, language]);

  const liveClock = useMemo(() => getLiveClockLabel(Date.now(), timezone, language), [timezone, language]);

  const categoryCounts = useMemo(() => {
    const counts = { all: 0, history: 0, clip: 0, achievement: 0 };
    if (!feed) return counts;
    for (const group of feed.groups) {
      for (const item of group.items) {
        counts.all += 1;
        if (item.kind === 'history') counts.history += 1;
        else if (item.kind === 'clip_created' || item.kind === 'clip_liked') counts.clip += 1;
        else if (item.kind === 'achievement') counts.achievement += 1;
      }
    }
    return counts;
  }, [feed]);

  const filteredGroups = useMemo(() => {
    if (!feed) return [];
    if (activeFilter === 'all') return feed.groups;
    const matchKind = (kind: MemoryItemKind) => {
      if (activeFilter === 'history') return kind === 'history';
      if (activeFilter === 'clip') return kind === 'clip_created' || kind === 'clip_liked';
      if (activeFilter === 'achievement') return kind === 'achievement';
      return true;
    };
    return feed.groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => matchKind(item.kind)),
      }))
      .filter((g) => g.items.length > 0);
  }, [feed, activeFilter]);

  const handlePreviewCard = async (group: MemoryDayGroup) => {
    setExportingYear(group.year);
    try {
      const blob = await renderMemoryCardBlob({
        group,
        monthDayLabel,
        displayName: currentUser?.username || currentUser?.displayName || t('viewer', 'penonton'),
      });
      if (previewUrl?.url) {
        try {
          URL.revokeObjectURL(previewUrl.url);
        } catch {}
      }
      setPreviewUrl({ year: group.year, url: URL.createObjectURL(blob) });
    } catch (err: any) {
      addToast(err?.message || t('Failed to render memory card preview.', 'Gagal merender pratinjau kartu memori.'), 'error');
    } finally {
      setExportingYear(null);
    }
  };

  const handleExportCard = async (group: MemoryDayGroup, mode: 'save' | 'share') => {
    setExportingYear(group.year);
    try {
      const blob = await renderMemoryCardBlob({
        group,
        monthDayLabel,
        displayName: currentUser?.username || currentUser?.displayName || t('viewer', 'penonton'),
      });
      await saveOrShareCapturedMedia({
        blob,
        filename: `KuroTube-Memory-${group.year}-${feed?.monthDayKey || 'today'}.png`,
        title: `KuroTube Memories • ${group.year}`,
        mode,
      });
      addToast(
        mode === 'share'
          ? t('Memory card is ready to share!', 'Kartu memori siap dibagikan!')
          : t('Memory card downloaded.', 'Kartu memori berhasil diunduh.'),
        'success'
      );
    } catch (err: any) {
      if (err?.name === 'AbortError' || String(err?.message || '').toLowerCase().includes('abort')) {
        addToast(t('Memory card sharing cancelled.', 'Berbagi kartu memori dibatalkan.'), 'info');
      } else {
        addToast(err?.message || t('Failed to export memory card.', 'Gagal mengekspor kartu memori.'), 'error');
      }
    } finally {
      setExportingYear(null);
    }
  };

  const filterChips: Array<{
    id: MemoryFilterTab;
    label: string;
    count: number;
    icon: React.ReactNode;
  }> = [
    {
      id: 'all',
      label: t('All', 'Semua'),
      count: categoryCounts.all,
      icon: <Sparkles className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />,
    },
    {
      id: 'history',
      label: t('Watched', 'Tontonan'),
      count: categoryCounts.history,
      icon: <Film className="w-3.5 h-3.5 text-sky-400 shrink-0" />,
    },
    {
      id: 'clip',
      label: t('Clips', 'Klip'),
      count: categoryCounts.clip,
      icon: <Scissors className="w-3.5 h-3.5 text-emerald-400 shrink-0" />,
    },
    {
      id: 'achievement',
      label: t('Badges', 'Lencana'),
      count: categoryCounts.achievement,
      icon: <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />,
    },
  ];

  return (
    <div
      data-testid="memories_page"
      className="w-full min-w-0 max-w-lg mx-auto px-3 py-3.5 pb-28 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Interactive Hero Header Card */}
      <section
        data-testid="memories_hero_header"
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071226] via-[#0c1a36] to-[#131533] border border-[#38bdf8]/30 p-3.5 sm:p-4 shadow-xl space-y-3"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full opacity-50"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.28) 0%, transparent 70%)',
          }}
        />

        {/* Row 1: Title + Subtitle */}
        <div className="relative flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2596be]/30 to-[#38bdf8]/10 border border-[#38bdf8]/40 flex items-center justify-center shrink-0 shadow-inner">
            <CalendarHeart className="w-5 h-5 text-[#38bdf8]" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg font-black text-white tracking-tight leading-snug">
              {t('On This Day Memories', 'Kenangan Pada Hari Ini')}
            </h1>
            <p className="text-[11px] text-slate-300/90 leading-snug">
              {t('Flashback of watched videos, moment clips & badges from previous years', 'Kilas balik tontonan, klip momen & lencana tahun lalu')}
            </p>
          </div>
        </div>

        {/* Row 2: Full-width Timezone Bar + Refresh Control (no trailing gap) */}
        <div className="relative flex items-center gap-2">
          <div className="flex-1 min-w-0 flex items-center justify-between gap-2 rounded-xl bg-[#0e1930]/90 border border-[#2a3b61] hover:border-[#38bdf8]/60 transition-colors px-3 min-h-[40px]">
            <div className="flex items-center min-w-0 flex-1">
              <Globe className="w-3.5 h-3.5 text-[#38bdf8] mr-2 shrink-0" />
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                aria-label={t('Memories timezone', 'Zona waktu memori')}
                className="w-full min-w-0 bg-transparent text-[11px] font-bold text-slate-100 outline-none cursor-pointer pr-1 truncate"
              >
                {tzOptions.map((tz) => (
                  <option key={tz.id} value={tz.id} className="bg-[#0b1529] text-slate-100">
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>
            {liveClock && (
              <span className="pl-2 border-l border-[#2a3b61] text-[11px] font-extrabold text-[#7dd3fc] tabular-nums shrink-0">
                {liveClock}
              </span>
            )}
          </div>

          <button
            type="button"
            data-sfx="regular"
            disabled={loading}
            onClick={() => void loadMemories()}
            aria-label={t('Refresh memories', 'Segarkan kenangan')}
            className="kuro-press shrink-0 min-h-[40px] px-3 rounded-xl bg-[#111e38] hover:bg-[#192b4d] border border-[#2a3b61] hover:border-[#38bdf8]/50 inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200 cursor-pointer transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#38bdf8] ${loading ? 'animate-spin' : ''}`} />
            <span>{t('Refresh', 'Segarkan')}</span>
          </button>
        </div>

        {/* Row 3: Interactive Date Stepper */}
        <div className="relative flex items-center justify-between gap-2 rounded-xl bg-[#081020]/85 border border-[#1d2d4e] p-1.5">
          <button
            type="button"
            data-sfx="navigation"
            data-testid="memories_prev_day_btn"
            onClick={() => setDayOffset((d) => d - 1)}
            aria-label={t('Previous day', 'Hari sebelumnya')}
            className="kuro-press min-w-[40px] min-h-[40px] rounded-lg bg-[#111e38] hover:bg-[#192b4d] border border-[#24375e] flex items-center justify-center text-slate-200 cursor-pointer transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center justify-center text-center min-w-0 px-1">
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-xs sm:text-sm font-black text-white">
                {weekdayLabel ? `${weekdayLabel}, ${monthDayLabel}` : monthDayLabel}
              </span>
              {dayOffset !== 0 && (
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setDayOffset(0)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2596be]/25 hover:bg-[#2596be]/40 border border-[#38bdf8]/50 text-[10px] font-extrabold text-[#7dd3fc] cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>{t('Today', 'Hari Ini')}</span>
                </button>
              )}
            </div>
            <span className="text-[10.5px] font-semibold text-slate-400">
              {loading
                ? t('Loading memories archive...', 'Memuat arsip kenangan...')
                : feed && feed.totalItems > 0
                ? tf(
                    'memoriesFromPastYearS',
                    '{totalItems} kenangan dari {groupsCount} tahun lalu',
                    { totalItems: feed.totalItems, groupsCount: feed.groups.length }
                  )
                : t('Tap arrows to browse other dates', 'Ketuk panah untuk menelusuri tanggal lain')}
            </span>
          </div>

          <button
            type="button"
            data-sfx="navigation"
            data-testid="memories_next_day_btn"
            onClick={() => setDayOffset((d) => d + 1)}
            aria-label={t('Next day', 'Hari berikutnya')}
            className="kuro-press min-w-[40px] min-h-[40px] rounded-lg bg-[#111e38] hover:bg-[#192b4d] border border-[#24375e] flex items-center justify-center text-slate-200 cursor-pointer transition-colors shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Row 4: Symmetrical Interactive Category Filter Grid (zero trailing whitespace) */}
        <div
          className="relative grid grid-cols-2 sm:grid-cols-4 gap-2"
          role="group"
          aria-label={t('Memories category filter', 'Filter kategori kenangan')}
        >
          {filterChips.map((chip) => {
            const selected = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                data-sfx={selected ? 'regular' : 'toggleOn'}
                aria-pressed={selected}
                onClick={() => setActiveFilter(chip.id)}
                className={`kuro-press w-full min-h-[38px] px-3 py-1.5 rounded-xl border text-[11px] font-bold flex items-center justify-between gap-2 cursor-pointer transition-all ${
                  selected
                    ? 'bg-[#2596be]/25 border-[#38bdf8]/70 text-white shadow-[0_0_12px_rgba(56,189,248,0.18)]'
                    : 'bg-[#0b1529]/80 border-[#1e2d4c] text-slate-300 hover:border-[#38bdf8]/40 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                  {chip.icon}
                  <span className="truncate">{chip.label}</span>
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums shrink-0 ${
                    selected ? 'bg-[#38bdf8]/25 text-[#7dd3fc]' : 'bg-[#152340] text-slate-400'
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Incognito active privacy notice */}
      {feed?.incognitoPaused && (
        <div
          data-testid="memories_incognito_notice"
          className="p-3 rounded-2xl bg-[#0c1d30] border border-[#38bdf8]/40 flex items-center gap-2.5 text-xs text-sky-100"
        >
          <EyeOff className="w-4 h-4 text-[#38bdf8] shrink-0" />
          <span>
            {t(
              'Incognito Mode is active: current watches and Private Vault items are never added to Memories.',
              'Mode Samaran aktif: tontonan saat ini dan item Vault Pribadi tidak pernah dimasukkan ke Kenangan.'
            )}
          </span>
        </div>
      )}

      {loading ? (
        <div className="space-y-3 py-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-[#0c1424] border border-[#19253d] animate-pulse" />
          ))}
        </div>
      ) : !feed || feed.groups.length === 0 ? (
        <div
          data-testid="memories_empty_state"
          className="p-6 rounded-2xl bg-[#0a1222] border border-[#1a2742] text-center space-y-3"
        >
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(37, 150, 190, 0.08) 50%, transparent 74%)',
              }}
            />
            <TakoMascot
              expression={mascotMood}
              size={84}
              animated={true}
              interactive={true}
              idleFloat={true}
              ignoreGlobalMood={true}
              hideDialogueAndEmojis={true}
              showSpeechOnTap={false}
              showBubbleOnTap={false}
              soundEnabled={false}
              onClick={() =>
                setMascotMood((prev) =>
                  prev === 'winking' ? 'happy' : prev === 'happy' ? 'excited' : 'winking'
                )
              }
            />
          </div>
          <h2 className="text-sm font-black text-white">
            {tf('noMemoriesForYet', 'Belum ada kenangan untuk {monthDayLabel}', { monthDayLabel })}
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
            {t(
              'When you watch anime, create highlight clips, or unlock badges today, those moments will reappear on this date next year.',
              'Saat kamu menonton anime, membuat klip momen favorit, atau membuka lencana hari ini, momen tersebut akan muncul kembali pada tanggal ini tahun depan.'
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {dayOffset !== 0 && (
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setDayOffset(0)}
                className="min-h-[44px] px-4 rounded-xl bg-[#0f223d] border border-[#38bdf8]/40 text-xs font-bold text-[#7dd3fc] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('Back to Today', 'Kembali ke Hari Ini')}</span>
              </button>
            )}
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/wrapped')}
              className="min-h-[44px] px-4 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-xs font-bold text-[#38bdf8] cursor-pointer"
            >
              {t('View KuroWrapped', 'Lihat KuroWrapped')}
            </button>
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/')}
              className="min-h-[44px] px-4 rounded-xl bg-[#15223b] text-xs font-bold text-slate-200 cursor-pointer"
            >
              {t('Explore Videos', 'Jelajah Video')}
            </button>
          </div>
        </div>
      ) : filteredGroups.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#0a1222] border border-[#1a2742] text-center space-y-3">
          <p className="text-xs font-bold text-slate-300">
            {tf(
              'noMemoriesInThisCategoryFor',
              'Tidak ada kenangan di kategori ini untuk {monthDayLabel}.',
              { monthDayLabel }
            )}
          </p>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setActiveFilter('all')}
            className="min-h-[40px] px-4 rounded-xl bg-[#2596be]/25 border border-[#38bdf8]/50 text-xs font-bold text-[#7dd3fc] cursor-pointer"
          >
            {t('Show All Categories', 'Tampilkan Semua Kategori')}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredGroups.map((group) => (
            <section
              key={group.year}
              data-testid={`memories_year_${group.year}`}
              className="rounded-2xl bg-[#0a1222] border border-[#1b2944] p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-xs font-black text-[#38bdf8]">
                    {tf(
                      group.yearsAgo === 1 ? 'memoriesYearsAgoHeaderOne' : 'memoriesYearsAgoHeaderOther',
                      '{yearsAgo} Tahun Lalu • {year}',
                      { yearsAgo: group.yearsAgo, year: group.year }
                    )}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {tf(
                      group.items.length === 1 ? 'memoriesItemCountOne' : 'memoriesItemCountOther',
                      '{count} kenangan',
                      { count: group.items.length }
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-sfx="regular"
                    disabled={exportingYear === group.year}
                    onClick={() => handlePreviewCard(group)}
                    className="min-h-[38px] px-2.5 rounded-xl bg-[#121e35] border border-[#253657] text-[11px] font-bold text-slate-200 hover:border-[#38bdf8]/50 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
                    <span>{t('Preview', 'Pratinjau')}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    disabled={exportingYear === group.year}
                    onClick={() => handleExportCard(group, 'save')}
                    aria-label={t('Download PNG memory card', 'Unduh kartu memori PNG')}
                    className="min-h-[38px] px-2.5 rounded-xl bg-[#121e35] border border-[#253657] text-[11px] font-bold text-slate-200 hover:border-[#38bdf8]/50 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#38bdf8]" />
                    <span>PNG</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="confirm"
                    disabled={exportingYear === group.year}
                    onClick={() => handleExportCard(group, 'share')}
                    aria-label={t('Share memory card', 'Bagikan kartu memori')}
                    className="min-h-[38px] px-2.5 rounded-xl bg-[#2596be] text-[11px] font-bold text-white hover:bg-[#38bdf8] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{t('Share', 'Bagikan')}</span>
                  </button>
                </div>
              </div>

              {previewUrl && previewUrl.year === group.year && (
                <div className="rounded-xl overflow-hidden border border-[#38bdf8]/40 bg-[#050a14] p-2 space-y-2">
                  <img
                    src={previewUrl.url}
                    alt={tf('memoryCardPreview', 'Pratinjau Kartu Kenangan {year}', { year: group.year })}
                    className="w-full max-h-96 object-contain rounded-lg mx-auto"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setPreviewUrl(null)}
                      className="min-h-[34px] px-3 rounded-lg bg-slate-800 text-[11px] font-bold text-slate-300 cursor-pointer"
                    >
                      {t('Close Preview', 'Tutup Pratinjau')}
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(item.targetPath)}
                    className="w-full p-2.5 rounded-xl bg-[#0e182c] hover:bg-[#13203b] border border-[#1d2c4a] flex items-center gap-3 text-left cursor-pointer transition-colors"
                  >
                    <MemoryThumbnail src={item.thumbnailUrl} alt={item.title} kind={item.kind} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        {item.kind === 'history' && <Clock className="w-3 h-3 text-[#38bdf8]" />}
                        {item.kind === 'clip_created' && <Scissors className="w-3 h-3 text-emerald-400" />}
                        {item.kind === 'clip_liked' && <Heart className="w-3 h-3 text-pink-400" />}
                        {item.kind === 'achievement' && <Award className="w-3 h-3 text-amber-400" />}
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                          {item.badgeText}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white line-clamp-1">{item.title}</p>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{item.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
