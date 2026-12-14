import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Tv,
  Users,
  Bookmark,
  BookmarkCheck,
  Play,
  Layers,
  CheckCircle2,
  Clock,
  Search,
  X,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Check,
  Sparkles,
} from 'lucide-react';
import {
  listSeries,
  getUserWatchlist,
  setWatchlistStatus,
  WatchlistSeriesSummary,
} from '../services/seriesService';
import { SeriesDoc, WatchlistStatus } from '../types';
import { getLocalizedZoneList } from '../data/zones';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { authService } from '../services';
import { eventBus } from '../services/local/eventBus';
import { soundManager } from '../services/soundManager';
import { logger } from '../utils/logger';
import {
  EmojiClapper,
  EmojiCompassZone,
  EmojiCrownGold,
  EmojiDanceRibbon,
  EmojiFireAura,
  EmojiKuroWink,
  EmojiMusicNote,
  EmojiRetroBroadcastTv,
  EmojiSparkleCluster,
  EmojiStarBurst,
  EmojiTicketStub,
} from '../components/common/KuroCustomEmojis';
import { getLocaleUi, tx } from '../i18n';

const WATCHLIST_LABELS_ID: Record<WatchlistStatus, string> = {
  watching: 'Sedang Ditonton',
  plan_to_watch: 'Rencana Tonton',
  completed: 'Selesai',
  dropped: 'Dihentikan',
};

type SortMode = 'updated' | 'rating' | 'followers' | 'ongoing';

const renderZoneEmoji = (zoneId: string, size = 14) => {
  switch (zoneId) {
    case 'music':
    case 'musik':
      return <EmojiMusicNote size={size} />;
    case 'dance':
    case 'tari':
      return <EmojiDanceRibbon size={size} />;
    case 'anime':
      return <EmojiKuroWink size={size} />;
    case 'animation':
    case 'animasi':
    case 'film':
      return <EmojiClapper size={size} />;
    case 'game':
      return <EmojiFireAura size={size} />;
    case 'pengetahuan':
      return <EmojiSparkleCluster size={size} />;
    case 'teknologi':
      return <EmojiRetroBroadcastTv size={size} />;
    default:
      return <EmojiCompassZone size={size} />;
  }
};

const resolveSafeCover = (url?: string): string => {
  if (!url || url === './KuroCon.png') return './thumbnails/banner_1.jpg';
  return url;
};

const resolveSafeAvatar = (url?: string): string => {
  if (!url || url === './KuroCon.png') return './thumbnails/avatar_crest.jpg';
  return url;
};

const CompletionRing: React.FC<{ percent: number; size?: number }> = ({
  percent,
  size = 54,
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#15243e"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x={size / 2}
          y={size / 2 + 4}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="900"
        >
          {clamped}%
        </text>
      </svg>
    </div>
  );
};

export const SeriesHubPage: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const localizedZones = useMemo(() => getLocalizedZoneList(language), [language]);
  const zoneLabelMap = useMemo(
    () => new Map(localizedZones.map((z) => [z.id, z.nameEn])),
    [localizedZones]
  );
  const watchlistLabels = useMemo(
    () => getLocaleUi(language).seriesWatchlistLabels,
    [language]
  );

  const [tab, setTab] = useState<'discover' | 'watchlist'>('discover');
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('updated');
  const [openMenu, setOpenMenu] = useState<'zone' | 'sort' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [watchlistFilter, setWatchlistFilter] = useState<'all' | WatchlistStatus>('all');
  const [seriesList, setSeriesList] = useState<SeriesDoc[]>([]);
  const [watchlistItems, setWatchlistItems] = useState<WatchlistSeriesSummary[]>([]);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const hasLoadedOnceRef = useRef(false);
  const filterMenuRef = useRef<HTMLDivElement | null>(null);
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openMenu]);

  const loadData = useCallback(async () => {
    if (!hasLoadedOnceRef.current) {
      setLoading(true);
    }
    try {
      const [allSeries, userWl] = await Promise.all([
        listSeries({ zone: zoneFilter }),
        currentUser ? getUserWatchlist(currentUser.id) : Promise.resolve([]),
      ]);
      setSeriesList(allSeries);
      setWatchlistItems(userWl);
      hasLoadedOnceRef.current = true;
    } catch (err) {
      logger.error('SeriesHubPage', 'Failed loading series hub', { err });
    } finally {
      setLoading(false);
    }
  }, [zoneFilter, currentUser?.id]);

  useEffect(() => {
    loadData();
    const unsub = eventBus.subscribe((ev) => {
      if (
        ev.collection === 'series' ||
        ev.collection === 'series_watchlist' ||
        ev.collection === 'episode_progress' ||
        ev.collection === 'series_follows'
      ) {
        loadData();
      }
    });
    return unsub;
  }, [loadData]);

  const watchlistStatusBySeriesId = useMemo(() => {
    const map = new Map<string, WatchlistStatus>();
    for (const item of watchlistItems) {
      map.set(item.series.id, item.entry.status);
    }
    return map;
  }, [watchlistItems]);

  const handleStatusChange = async (seriesId: string, status: WatchlistStatus | '') => {
    try {
      await setWatchlistStatus(seriesId, status === '' ? null : status);
      if (status === '') {
        soundManager.playToggleOff();
      } else {
        soundManager.playToggleOn();
      }
      addToast(tx(language, "Watchlist updated", "Status watchlist diperbarui"), 'success');
      await loadData();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Please sign in first to save to watchlist.", "Silakan masuk terlebih dahulu untuk menyimpan watchlist.")),
        'warning'
      );
    }
  };

  const handleQuickBookmark = async (e: React.MouseEvent, seriesId: string) => {
    e.stopPropagation();
    const currentStatus = watchlistStatusBySeriesId.get(seriesId);
    if (currentStatus) {
      await handleStatusChange(seriesId, '');
    } else {
      await handleStatusChange(seriesId, 'plan_to_watch');
    }
  };

  const displayedSeries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = seriesList.filter((s) => {
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.channelName.toLowerCase().includes(q) ||
        s.synopsis.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'ongoing') {
      list = list.filter((s) => s.status === 'ongoing');
    }

    const sorted = [...list];
    if (sortMode === 'rating') {
      sorted.sort((a, b) => (b.ratingAvg || 0) - (a.ratingAvg || 0));
    } else if (sortMode === 'followers') {
      sorted.sort((a, b) => (b.followersCount || 0) - (a.followersCount || 0));
    } else {
      sorted.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
    }
    return sorted;
  }, [seriesList, searchQuery, sortMode]);

  const spotlightCandidates = useMemo(() => {
    if (seriesList.length === 0) return [];
    return [...seriesList].sort((a, b) => (b.ratingAvg || 0) - (a.ratingAvg || 0)).slice(0, 4);
  }, [seriesList]);

  const activeSpotlight =
    spotlightCandidates.length > 0
      ? spotlightCandidates[spotlightIndex % spotlightCandidates.length]
      : null;

  const totalEpisodesAll = useMemo(
    () => seriesList.reduce((sum, s) => sum + (s.episodesCount || 0), 0),
    [seriesList]
  );
  const totalFollowersAll = useMemo(
    () => seriesList.reduce((sum, s) => sum + (s.followersCount || 0), 0),
    [seriesList]
  );

  const filteredWatchlist = useMemo(
    () =>
      watchlistItems.filter(
        (item) => watchlistFilter === 'all' || item.entry.status === watchlistFilter
      ),
    [watchlistItems, watchlistFilter]
  );

  const watchlistSummary = useMemo(() => {
    const watched = watchlistItems.reduce((acc, i) => acc + i.watchedCount, 0);
    const total = watchlistItems.reduce((acc, i) => acc + i.totalEpisodes, 0);
    const pct = total > 0 ? Math.round((watched / total) * 100) : 0;
    const byStatus: Record<WatchlistStatus, number> = {
      watching: 0,
      plan_to_watch: 0,
      completed: 0,
      dropped: 0,
    };
    for (const item of watchlistItems) {
      byStatus[item.entry.status] = (byStatus[item.entry.status] || 0) + 1;
    }
    return { watched, total, pct, byStatus };
  }, [watchlistItems]);

  const showSpotlight =
    tab === 'discover' &&
    !loading &&
    activeSpotlight !== null &&
    zoneFilter === 'all' &&
    searchQuery.trim() === '' &&
    sortMode === 'updated';

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
      <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-3.5 flex flex-col gap-4 bg-[#00040C]">
        {/* Portal Header */}
        <section
          className="rounded-2xl bg-[#0a1222] border-2 border-[#1d3354] p-4 sm:p-5 flex flex-col gap-3.5"
          style={{ contain: 'layout style' }}
        >
          <div className="flex flex-col gap-1.5 min-w-0">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2.5 flex-wrap">
              <EmojiRetroBroadcastTv size={24} />
              <span>{tx(language, "Seasons Archive & Watchlist", "Arsip Musim & Watchlist")}</span>
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              {tx(language, "Curated multi-season episodes, auto-tracked progress, and watchlist management.", "Kurasi serial episode berurutan, progres tonton otomatis, dan pelacakan watchlist.")}
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t-2 border-dashed border-[#182844]">
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-3 py-2 flex items-center gap-2.5 min-w-0">
              <EmojiClapper size={19} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  {tx(language, "Active Titles", "Judul Aktif")}
                </div>
                <div className="text-sm font-black text-white tabular-nums">{seriesList.length}</div>
              </div>
            </div>
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-3 py-2 flex items-center gap-2.5 min-w-0">
              <EmojiTicketStub size={19} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  {tx(language, "Total Episodes", "Total Episode")}
                </div>
                <div className="text-sm font-black text-[#38bdf8] tabular-nums">{totalEpisodesAll}</div>
              </div>
            </div>
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-3 py-2 flex items-center gap-2.5 min-w-0">
              <EmojiCrownGold size={19} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  {tx(language, "Followers", "Pengikut")}
                </div>
                <div className="text-sm font-black text-amber-300 tabular-nums">{totalFollowersAll}</div>
              </div>
            </div>
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-3 py-2 flex items-center gap-2.5 min-w-0">
              <EmojiStarBurst size={19} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                  Watchlist
                </div>
                <div className="text-sm font-black text-[#f472b6] tabular-nums">{watchlistItems.length}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Spotlight (Clean flow card without absolute-over-image GPU layer issues) */}
        {showSpotlight && activeSpotlight && (
          <section
            data-sfx="navigation"
            onClick={() => navigate(`/series/${activeSpotlight.id}`)}
            className="cursor-pointer rounded-2xl bg-[#0a1428] border-2 border-[#2596be] p-3.5 sm:p-4 flex flex-col gap-3"
            style={{ contain: 'layout style' }}
          >
            {/* Top Spotlight Strip */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#182c4d]">
              <span className="px-2.5 py-0.5 rounded-md bg-[#070d1a] border border-amber-500 text-amber-300 text-[10px] font-black inline-flex items-center gap-1.5">
                <EmojiCrownGold size={12} />
                <span>{tx(language, "SERIES SPOTLIGHT", "SOROTAN SERIAL")}</span>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#070d1a] border border-amber-500 text-amber-300 text-xs font-black inline-flex items-center gap-1">
                <EmojiStarBurst size={12} />
                <span>
                  {activeSpotlight.ratingAvg > 0 ? activeSpotlight.ratingAvg.toFixed(1) : 'NEW'}
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
              <div className="md:col-span-5">
                <img
                  src={resolveSafeCover(activeSpotlight.coverUrl)}
                  alt={activeSpotlight.title}
                  loading="eager"
                  decoding="sync"
                  onError={(e) => {
                    e.currentTarget.src = './thumbnails/banner_1.jpg';
                  }}
                  className="w-full aspect-video rounded-xl object-cover bg-[#050a14] border border-[#24395c] block"
                />
              </div>

              <div className="md:col-span-7 flex flex-col justify-between gap-2.5 bg-[#0a1428] min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={resolveSafeAvatar(activeSpotlight.channelAvatar)}
                    alt={activeSpotlight.channelName}
                    loading="eager"
                    decoding="sync"
                    className="w-5 h-5 rounded-full object-cover border border-[#38bdf8] shrink-0"
                  />
                  <span className="text-xs font-bold text-[#7dd3fc] truncate">
                    {activeSpotlight.channelName}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {activeSpotlight.title}
                </h2>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {activeSpotlight.synopsis}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1 w-full">
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/series/${activeSpotlight.id}`);
                    }}
                    className="min-h-[42px] px-3 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#020814]" />
                    <span>{tx(language, "Watch Series", "Mulai Nonton")}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={(e) => handleQuickBookmark(e, activeSpotlight.id)}
                    className={`min-h-[42px] px-3 rounded-xl border-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      watchlistStatusBySeriesId.has(activeSpotlight.id)
                        ? 'bg-[#082c22] border-emerald-500 text-emerald-300'
                        : 'bg-[#070d1a] border-[#263a5c] text-slate-200'
                    }`}
                  >
                    {watchlistStatusBySeriesId.has(activeSpotlight.id) ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                    <span className="truncate">
                      {watchlistStatusBySeriesId.has(activeSpotlight.id)
                        ? watchlistLabels[watchlistStatusBySeriesId.get(activeSpotlight.id)!]
                        : '+ Watchlist'}
                    </span>
                  </button>
                </div>

                {spotlightCandidates.length > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-1">
                    {spotlightCandidates.map((cand, idx) => (
                      <button
                        key={cand.id}
                        type="button"
                        data-sfx="regular"
                        aria-label={`Spotlight ${idx + 1}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSpotlightIndex(idx);
                        }}
                        className={`h-2 rounded-full cursor-pointer ${
                          idx === spotlightIndex % spotlightCandidates.length
                            ? 'w-6 bg-[#38bdf8]'
                            : 'w-2.5 bg-[#233757]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Mode Switcher + Search + Filters */}
        <section className="relative z-20 flex flex-col gap-3 bg-[#00040C]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex gap-1.5 p-1 rounded-xl bg-[#0a1222] border-2 border-[#1d2c46]">
              <button
                type="button"
                data-sfx="regular"
                data-testid="series_hub_tab_discover"
                onClick={() => setTab('discover')}
                className={`min-h-[40px] px-3 sm:px-4 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  tab === 'discover'
                    ? 'bg-[#2596be] text-[#020814] font-black'
                    : 'text-slate-300'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>{tx(language, "Series Catalog", "Katalog Serial")}</span>
              </button>
              <button
                type="button"
                data-sfx="regular"
                data-testid="series_hub_tab_watchlist"
                onClick={() => setTab('watchlist')}
                className={`min-h-[40px] px-3 sm:px-4 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  tab === 'watchlist'
                    ? 'bg-[#2596be] text-[#020814] font-black'
                    : 'text-slate-300'
                }`}
              >
                <Bookmark className="w-4 h-4 shrink-0" />
                <span>
                  {tx(language, "Watchlist", "Watchlist")} ({watchlistItems.length})
                </span>
              </button>
            </div>

            {tab === 'discover' && (
              <div className="relative flex-1 sm:max-w-xs min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tx(language, "Search series or #tag...", "Cari anime, studio, atau #tag...")}
                  className="w-full min-h-[42px] pl-10 pr-9 rounded-xl bg-[#0a1222] border-2 border-[#1d2c46] text-xs text-white placeholder:text-slate-400 focus:border-[#38bdf8] outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    aria-label={tx(language, "Clear search", "Hapus pencarian")}
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {tab === 'discover' ? (() => {
            const zoneOptions = [
              { id: 'all', label: tx(language, "All Zones", "Semua Zona"), icon: <EmojiSparkleCluster size={14} /> },
              ...localizedZones.slice(0, 7).map((z) => ({
                id: z.id,
                label: z.nameEn,
                icon: renderZoneEmoji(z.id, 14),
              })),
            ];
            const sortOptions: Array<{ id: SortMode; label: string; icon: React.ReactNode }> = [
              { id: 'updated', label: tx(language, "Latest", "Terbaru"), icon: <EmojiSparkleCluster size={14} /> },
              { id: 'rating', label: tx(language, "Top Rated", "Rating Top"), icon: <EmojiStarBurst size={14} /> },
              { id: 'followers', label: tx(language, "Popular", "Terpopuler"), icon: <EmojiFireAura size={14} /> },
              { id: 'ongoing', label: tx(language, "Ongoing", "Tayang"), icon: <EmojiRetroBroadcastTv size={14} /> },
            ];
            const selectedZone = zoneOptions.find((z) => z.id === zoneFilter) ?? zoneOptions[0];
            const selectedSort = sortOptions.find((s) => s.id === sortMode) ?? sortOptions[0];

            return (
              <div ref={filterMenuRef} className="grid grid-cols-2 gap-2 relative">
                {/* Zone Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    data-sfx="regular"
                    data-testid="series_zone_dropdown"
                    aria-haspopup="listbox"
                    aria-expanded={openMenu === 'zone'}
                    onClick={() => setOpenMenu((prev) => (prev === 'zone' ? null : 'zone'))}
                    className={`w-full min-h-[42px] px-3 rounded-xl text-xs font-bold border-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      openMenu === 'zone' || zoneFilter !== 'all'
                        ? 'bg-[#132c47] border-[#38bdf8] text-[#7dd3fc]'
                        : 'bg-[#0a1222] border-[#1d2c46] text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="shrink-0">{selectedZone.icon}</span>
                      <span className="truncate">{selectedZone.label}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        openMenu === 'zone' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openMenu === 'zone' && (
                    <div
                      role="listbox"
                      aria-label={tx(language, "Zone filter", "Filter zona")}
                      className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl bg-[#0a1222] border-2 border-[#2596be]/70 shadow-2xl py-1 max-h-72 overflow-y-auto"
                    >
                      {zoneOptions.map((opt) => {
                        const active = zoneFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            data-sfx="regular"
                            onClick={() => {
                              setZoneFilter(opt.id);
                              setOpenMenu(null);
                            }}
                            className={`w-full min-h-[40px] px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 text-left cursor-pointer ${
                              active
                                ? 'bg-[#132c47] text-[#7dd3fc]'
                                : 'text-slate-200 hover:bg-[#111c33]'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className="shrink-0">{opt.icon}</span>
                              <span className="truncate">{opt.label}</span>
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    data-sfx="regular"
                    data-testid="series_sort_dropdown"
                    aria-haspopup="listbox"
                    aria-expanded={openMenu === 'sort'}
                    onClick={() => setOpenMenu((prev) => (prev === 'sort' ? null : 'sort'))}
                    className={`w-full min-h-[42px] px-3 rounded-xl text-xs font-bold border-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      openMenu === 'sort' || sortMode !== 'updated'
                        ? 'bg-[#221638] border-[#f472b6] text-[#fbcfe8]'
                        : 'bg-[#0a1222] border-[#1d2c46] text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="shrink-0">{selectedSort.icon}</span>
                      <span className="truncate">{selectedSort.label}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        openMenu === 'sort' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openMenu === 'sort' && (
                    <div
                      role="listbox"
                      aria-label={tx(language, "Sort order", "Urutkan")}
                      className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl bg-[#0a1222] border-2 border-[#f472b6]/70 shadow-2xl py-1"
                    >
                      {sortOptions.map((opt) => {
                        const active = sortMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            data-sfx="regular"
                            onClick={() => {
                              setSortMode(opt.id);
                              setOpenMenu(null);
                            }}
                            className={`w-full min-h-[40px] px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 text-left cursor-pointer ${
                              active
                                ? 'bg-[#221638] text-[#fbcfe8]'
                                : 'text-slate-200 hover:bg-[#111c33]'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className="shrink-0">{opt.icon}</span>
                              <span className="truncate">{opt.label}</span>
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#f472b6] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })() : (
            <div className="w-full grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              {(['all', 'watching', 'plan_to_watch', 'completed', 'dropped'] as const).map((st) => {
                const count = st === 'all' ? watchlistItems.length : watchlistSummary.byStatus[st];
                return (
                  <button
                    key={st}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setWatchlistFilter(st)}
                    className={`w-full min-h-[38px] px-2.5 rounded-xl text-xs font-bold whitespace-nowrap border-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                      st === 'all' ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      watchlistFilter === st
                        ? 'bg-[#132c47] border-[#38bdf8] text-[#7dd3fc]'
                        : 'bg-[#0a1222] border-[#1d2c46] text-slate-300'
                    }`}
                  >
                    <span className="truncate">
                      {st === 'all'
                        ? tx(language, "All", "Semua")
                        : watchlistLabels[st]}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#060b16] text-[10px] font-black shrink-0">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Main Content Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#00040C]">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] flex items-center justify-center text-xs font-bold text-slate-400"
              >
                {tx(language, "Loading series...", "Memuat katalog serial...")}
              </div>
            ))}
          </div>
        ) : tab === 'discover' ? (
          displayedSeries.length === 0 ? (
            <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-3">
              <EmojiKuroWink size={44} />
              <p className="text-sm font-bold text-slate-200">
                {tx(language, "No matching series found.", "Tidak ada serial yang cocok dengan filter ini.")}
              </p>
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => {
                  setZoneFilter('all');
                  setSearchQuery('');
                  setSortMode('updated');
                }}
                className="min-h-[38px] px-4 rounded-xl bg-[#132c47] border-2 border-[#2596be] text-xs font-bold text-[#7dd3fc] cursor-pointer"
              >
                {tx(language, "Reset Filters", "Reset Filter")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#00040C]">
              {displayedSeries.map((ser) => {
                const wlStatus = watchlistStatusBySeriesId.get(ser.id);

                return (
                  <article
                    key={ser.id}
                    data-sfx="navigation"
                    data-testid={`series_card_${ser.id}`}
                    onClick={() => navigate(`/series/${ser.id}`)}
                    className="cursor-pointer rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] flex flex-col"
                    style={{ contain: 'layout style' }}
                  >
                    {/* Card Top Metadata Bar (Clean flow strip, NO absolute overlays over img) */}
                    <div className="px-3 py-2 bg-[#070e1c] rounded-t-2xl border-b border-[#16233b] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-[#0d1d36] border border-[#2596be] text-[10px] font-black text-[#7dd3fc] inline-flex items-center gap-1 shrink-0">
                          <EmojiClapper size={11} />
                          <span>
                            S{ser.seasonsCount} • {ser.episodesCount} Ep
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded bg-[#060b16] border border-amber-500 text-amber-300 text-[11px] font-black inline-flex items-center gap-1">
                          <EmojiStarBurst size={11} />
                          <span>{ser.ratingAvg > 0 ? ser.ratingAvg.toFixed(1) : 'NEW'}</span>
                        </span>
                        <button
                          type="button"
                          data-sfx="none"
                          aria-label={tx(language, "Toggle Watchlist", "Simpan ke Watchlist")}
                          onClick={(e) => handleQuickBookmark(e, ser.id)}
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer ${
                            wlStatus
                              ? 'bg-emerald-500 border-emerald-300 text-[#02120b]'
                              : 'bg-[#060b16] border-[#284066] text-slate-200'
                          }`}
                        >
                          {wlStatus ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Clean 16:9 Cover Image */}
                    <img
                      src={resolveSafeCover(ser.coverUrl)}
                      alt={ser.title}
                      loading="eager"
                      decoding="sync"
                      onError={(e) => {
                        e.currentTarget.src = './thumbnails/banner_1.jpg';
                      }}
                      className="w-full aspect-video object-cover bg-[#060b16] block"
                    />

                    {/* Card Body */}
                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5 bg-[#0a1222] rounded-b-2xl">
                      <div className="flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#11203a] border border-[#20365c] text-[10px] font-extrabold text-slate-200 uppercase">
                            {renderZoneEmoji(ser.zone, 12)}
                            <span>{zoneLabelMap.get(ser.zone) || ser.zone}</span>
                          </span>
                          {wlStatus && (
                            <span className="px-2 py-0.5 rounded bg-[#0b2a22] border border-emerald-500 text-[10px] font-bold text-emerald-300">
                              {watchlistLabels[wlStatus]}
                            </span>
                          )}
                        </div>

                        <h3 className="font-black text-xl text-white leading-snug flex items-center justify-between gap-1.5 min-w-0">
                          <span className="truncate">{ser.title}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                        </h3>

                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {ser.synopsis}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {ser.tags.slice(0, 3).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            data-sfx="regular"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSearchQuery(tag);
                            }}
                            className="px-2.5 py-0.5 rounded bg-[#101a2e] border border-[#223354] text-[10px] font-semibold text-slate-300 cursor-pointer"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-[#182844] text-xs text-slate-300">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={resolveSafeAvatar(ser.channelAvatar)}
                            alt={ser.channelName}
                            loading="eager"
                            decoding="sync"
                            className="w-5 h-5 rounded-full object-cover border border-[#2596be] shrink-0"
                          />
                          <span className="truncate font-semibold">{ser.channelName}</span>
                        </div>
                        <span className="flex items-center gap-1 shrink-0 font-bold text-[#7dd3fc] tabular-nums">
                          <Users className="w-3.5 h-3.5 text-[#38bdf8]" />
                          {ser.followersCount}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : !currentUser ? (
          <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-3">
            <EmojiKuroWink size={46} />
            <p className="text-sm font-bold text-white">
              {tx(language, "Sign in to manage your Watchlist", "Masuk untuk mengelola Watchlist Anda")}
            </p>
            <Link
              to="/login"
              className="inline-flex min-h-[44px] px-5 items-center justify-center rounded-xl bg-[#2596be] text-[#020814] text-xs font-black"
            >
              {tx(language, "Sign In", "Masuk Akun")}
            </Link>
          </div>
        ) : filteredWatchlist.length === 0 ? (
          <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-2.5">
            <Tv className="w-10 h-10 text-slate-500" />
            <p className="text-sm font-bold text-slate-200">
              {tx(language, "No watchlist items in this status.", "Watchlist masih kosong pada filter ini.")}
            </p>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setTab('discover')}
              className="min-h-[40px] px-4 rounded-xl bg-[#132c47] border-2 border-[#2596be] text-xs font-bold text-[#7dd3fc] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{tx(language, "Discover Series", "Jelajahi Serial")}</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 bg-[#00040C]">
            {/* Watchlist Summary HUD */}
            <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d3354] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <CompletionRing percent={watchlistSummary.pct} size={56} />
                <div className="min-w-0">
                  <div className="text-xs font-black text-white flex items-center gap-1.5">
                    <EmojiSparkleCluster size={15} />
                    <span>{tx(language, "Watchlist Completion", "Progres Koleksi Watchlist")}</span>
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    {watchlistSummary.watched} / {watchlistSummary.total}{' '}
                    {tx(language, "episodes watched", "episode telah ditonton")}
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[11px] font-bold text-[#7dd3fc]">
                <EmojiCrownGold size={18} />
                <span>
                  {watchlistItems.length} {tx(language, "Saved Titles", "Serial Tersimpan")}
                </span>
              </div>
            </div>

            {filteredWatchlist.map(({ entry, series, watchedCount, totalEpisodes, nextEpisode }) => {
              const pct = totalEpisodes > 0 ? Math.round((watchedCount / totalEpisodes) * 100) : 0;
              return (
                <div
                  key={entry.id}
                  data-testid={`watchlist_item_${series.id}`}
                  className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-3.5 sm:p-4 flex flex-col md:flex-row gap-3.5 items-start md:items-center"
                >
                  <img
                    data-sfx="navigation"
                    onClick={() => navigate(`/series/${series.id}`)}
                    src={resolveSafeCover(series.coverUrl)}
                    alt={series.title}
                    loading="eager"
                    decoding="sync"
                    className="w-full md:w-44 aspect-video rounded-xl object-cover bg-[#060b16] shrink-0 cursor-pointer block"
                  />

                  <div className="flex-1 min-w-0 flex flex-col gap-2 w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/series/${series.id}`}
                        className="text-xl font-black text-white leading-snug truncate"
                      >
                        {series.title}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#13233d] border border-[#263f6b] text-[11px] font-bold text-slate-100 inline-flex items-center gap-1">
                        {watchedCount >= totalEpisodes && totalEpisodes > 0 ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
                        )}
                        {watchedCount}/{totalEpisodes} Ep ({pct}%)
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-[#152238] w-full">
                      <div className="h-full rounded-full bg-[#38bdf8]" style={{ width: `${pct}%` }} />
                    </div>

                    {nextEpisode && (
                      <p className="text-xs text-slate-400 flex items-center gap-1 truncate">
                        <ChevronRight className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                        <span>{tx(language, "Next:", "Lanjut:")}</span>
                        <span className="text-slate-200 font-semibold truncate">
                          Ep {nextEpisode.episodeNumber} • {nextEpisode.title}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:flex md:items-center gap-2 w-full md:w-auto shrink-0">
                    <select
                      aria-label={tx(language, "Change watchlist status", "Ubah status watchlist")}
                      value={entry.status}
                      onChange={(e) => handleStatusChange(series.id, e.target.value as WatchlistStatus)}
                      className="min-h-[42px] px-3 rounded-xl bg-[#070b14] border-2 border-[#24324f] text-xs font-bold text-white outline-none"
                    >
                      <option value="watching">{watchlistLabels.watching}</option>
                      <option value="plan_to_watch">
                        {watchlistLabels.plan_to_watch}
                      </option>
                      <option value="completed">{watchlistLabels.completed}</option>
                      <option value="dropped">{watchlistLabels.dropped}</option>
                    </select>
                    {nextEpisode?.videoId && (
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => navigate(`/watch/${nextEpisode.videoId}`)}
                        className="min-h-[42px] px-4 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#020814]" />
                        <span>{tx(language, "Watch", "Lanjutkan")}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
