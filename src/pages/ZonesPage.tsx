import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Flame,
  Clock,
  MessageSquare,
  Trophy,
  Compass,
  ChevronRight,
  Layers,
  Sparkles,
  ShieldCheck,
  Eye,
  Heart,
  Zap,
  Tv,
  Star,
} from 'lucide-react';
import { ZONES, getZoneById } from '../data/zones';
import {
  CircleDoc,
  LeaderboardEntry,
  LeaderboardMetric,
  LeaderboardPeriod,
  SeriesDoc,
  VideoItem,
} from '../types';
import {
  getAppConfig,
  getPublicVideoDocs,
  getZoneRankings,
  getZoneVideos,
  RankingPeriod,
  ZoneSort,
} from '../services/videoService';
import { fetchZoneLeaderboards } from '../services/gamificationService';
import { listDiscoverableCircles } from '../services/socialService';
import { listSeries, getZoneSeriesRankings } from '../services/seriesService';
import { VideoCard } from '../components/video/VideoCard';
import { Avatar } from '../components/common/Displays';
import { UserLevelBadge } from '../components/gamification/UserLevelBadge';
import {
  AnimatedListItem,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { useInitialListStaggerAllowed } from '../config/transitions';
import { useAppStore } from '../store/useAppStore';
import { formatViews } from '../utils';
import { ZoneVectorCover } from '../components/zones/ZoneVectorCover';
import { RankingList } from '../components/zones/ZoneRankingList';
import { ZoneDirectoryCard, ZoneStat } from '../components/zones/ZoneOverviewCards';
import { tx, txf } from '../i18n';

export const ZonesPage: React.FC = () => {
  const { zoneId } = useParams<{ zoneId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);

  const selectedZone = getZoneById(zoneId);
  const querySub = searchParams.get('sub') || 'all';
  const queryTab = searchParams.get('tab') === 'ranking' ? 'ranking' : 'zones';

  const [overviewTab, setOverviewTab] = useState<'zones' | 'ranking'>(queryTab);
  const [rankingZoneFilter, setRankingZoneFilter] = useState<string>('all');
  const [subCat, setSubCat] = useState<string>(querySub);
  const [sort, setSort] = useState<ZoneSort>('popular');
  const [mode, setMode] = useState<'browse' | 'ranking'>(
    queryTab === 'ranking' ? 'ranking' : 'browse'
  );
  const [rankingPeriod, setRankingPeriod] = useState<RankingPeriod>('weekly');
  const [leaderboardCategory, setLeaderboardCategory] = useState<'videos' | LeaderboardMetric>('videos');
  const [communityBoard, setCommunityBoard] = useState<LeaderboardEntry[]>([]);
  const [communityLoading, setCommunityLoading] = useState(false);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [rankings, setRankings] = useState<{ video: VideoItem; rankScore: number }[]>([]);
  const [globalRankings, setGlobalRankings] = useState<{ video: VideoItem; rankScore: number }[]>([]);
  const [zoneStats, setZoneStats] = useState<Record<string, ZoneStat>>({});
  const [zoneCircles, setZoneCircles] = useState<CircleDoc[]>([]);
  const [zoneSeries, setZoneSeries] = useState<SeriesDoc[]>([]);
  const [seriesRankings, setSeriesRankings] = useState<{ series: SeriesDoc; score: number }[]>([]);
  const [showDemoBadge, setShowDemoBadge] = useState(true);
  const [loading, setLoading] = useState(false);
  const allowZoneStagger = useInitialListStaggerAllowed(true);

  // Sync URL query params cleanly across forward/back navigation
  useEffect(() => {
    setSubCat(querySub);
    if (!zoneId) {
      setOverviewTab(queryTab);
    }
    setMode(queryTab === 'ranking' ? 'ranking' : 'browse');
  }, [zoneId, querySub, queryTab]);

  const handleSelectOverviewTab = useCallback(
    (tab: 'zones' | 'ranking') => {
      setOverviewTab(tab);
      if (tab === 'ranking') {
        setSearchParams({ tab: 'ranking' }, { replace: true });
      } else {
        setSearchParams({}, { replace: true });
      }
    },
    [setSearchParams]
  );

  // Fetch per-zone video counts once for clean card metadata
  useEffect(() => {
    let active = true;
    getPublicVideoDocs({ type: 'all' })
      .then((docs) => {
        if (!active) return;
        const map: Record<string, ZoneStat> = {};
        for (const doc of docs) {
          const key = (doc.zone || doc.category || '').toLowerCase();
          if (!key) continue;
          const prev = map[key] || { videoCount: 0, totalViews: 0 };
          map[key] = {
            videoCount: prev.videoCount + 1,
            totalViews: prev.totalViews + (doc.viewsCount || 0),
          };
        }
        setZoneStats(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const loadZoneData = useCallback(async () => {
    setLoading(true);
    try {
      if (selectedZone) {
        const [cfg, list, rankList, circles, sList, sRank] = await Promise.all([
          getAppConfig(),
          getZoneVideos(selectedZone.id, { subCategory: subCat, sort, language }),
          getZoneRankings(selectedZone.id, rankingPeriod, language),
          listDiscoverableCircles({ zoneId: selectedZone.id }).catch(() => []),
          listSeries({ zone: selectedZone.id }).catch(() => []),
          getZoneSeriesRankings(selectedZone.id).catch(() => []),
        ]);
        setShowDemoBadge(cfg.showDemoBadge !== false);
        setVideos(list);
        setRankings(rankList);
        setZoneCircles(circles);
        setZoneSeries(sList);
        setSeriesRankings(sRank);
      } else if (overviewTab === 'ranking') {
        const [cfg, globalList, sRank] = await Promise.all([
          getAppConfig(),
          getZoneRankings(rankingZoneFilter, rankingPeriod, language),
          getZoneSeriesRankings(rankingZoneFilter).catch(() => []),
        ]);
        setShowDemoBadge(cfg.showDemoBadge !== false);
        setGlobalRankings(globalList);
        setSeriesRankings(sRank);
      } else {
        const [circles, sList] = await Promise.all([
          listDiscoverableCircles().catch(() => []),
          listSeries().catch(() => []),
        ]);
        setZoneCircles(circles.slice(0, 6));
        setZoneSeries(sList.slice(0, 6));
      }
    } finally {
      setLoading(false);
    }
  }, [selectedZone, subCat, sort, rankingPeriod, language, overviewTab, rankingZoneFilter]);

  useEffect(() => {
    loadZoneData();
  }, [loadZoneData]);

  // Fetch Creator / Viewer leaderboards (G) when a community board metric is active
  useEffect(() => {
    if (leaderboardCategory === 'videos') return;
    if (!selectedZone && overviewTab !== 'ranking') return;
    if (selectedZone && mode !== 'ranking') return;

    let active = true;
    setCommunityLoading(true);
    const lbPeriod: LeaderboardPeriod = rankingPeriod === 'monthly' ? 'monthly' : 'weekly';
    const targetZone = selectedZone ? selectedZone.id : rankingZoneFilter;

    fetchZoneLeaderboards({
      zone: targetZone,
      period: lbPeriod,
      metric: leaderboardCategory,
    })
      .then((list) => {
        if (active) setCommunityBoard(list);
      })
      .catch(() => {
        if (active) setCommunityBoard([]);
      })
      .finally(() => {
        if (active) setCommunityLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    leaderboardCategory,
    selectedZone,
    overviewTab,
    mode,
    rankingPeriod,
    rankingZoneFilter,
  ]);

  const openZoneTarget = useCallback(
    (id: string, options?: { subId?: string; tab?: 'ranking' }) => {
      const params = new URLSearchParams();
      if (options?.subId) params.set('sub', options.subId);
      if (options?.tab) params.set('tab', options.tab);
      const qs = params.toString();
      navigate(qs ? `/zones/${id}?${qs}` : `/zones/${id}`);
    },
    [navigate]
  );

  const periodOptions: { id: RankingPeriod; label: string }[] = [
    ...(leaderboardCategory === 'videos'
      ? [{ id: 'daily' as RankingPeriod, label: tx(language, "Daily", "Harian") }]
      : []),
    { id: 'weekly', label: tx(language, "Weekly", "Mingguan") },
    { id: 'monthly', label: tx(language, "Monthly", "Bulanan") },
  ];

  const metricOptions: { id: 'videos' | LeaderboardMetric; label: string; icon: React.ReactNode }[] = [
    {
      id: 'videos',
      label: tx(language, "Top Videos", "Video Top"),
      icon: <Trophy className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'creator_views',
      label: tx(language, "Creators (Views)", "Kreator (Views)"),
      icon: <Eye className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'creator_likes',
      label: tx(language, "Creators (Likes)", "Kreator (Suka)"),
      icon: <Heart className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'viewer_exp',
      label: tx(language, "Viewers (EXP)", "Penonton (EXP)"),
      icon: <Zap className="w-3.5 h-3.5 shrink-0" />,
    },
  ];

  const renderCommunityLeaderboard = () => (
    <div className="space-y-3">
      <div className="p-3 rounded-xl bg-[#0d1424] border border-[#1f2b44] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {tx(language, "Anti-cheat verified & respects privacy opt-out settings.", "Skor diverifikasi anti-cheat server & menghormati opt-out privasi.")}
          </span>
        </div>
        <button
          type="button"
          data-sfx="navigation"
          onClick={() => navigate('/settings')}
          className="font-bold text-[#38bdf8] hover:underline cursor-pointer shrink-0"
        >
          {tx(language, "Privacy Settings", "Atur Privasi")}
        </button>
      </div>

      {communityLoading ? (
        <div className="space-y-2.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-2xl bg-[#0d1424] border border-[#1f2b44] animate-pulse" />
          ))}
        </div>
      ) : communityBoard.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#0d1424] border border-[#1f2b44] text-center text-xs text-slate-400">
          {tx(language, "No verified leaderboard entries for this filter yet.", "Belum ada data peringkat terverifikasi untuk filter ini.")}
        </div>
      ) : (
        <div className="space-y-2">
          {communityBoard.map((entry) => {
            const rankStyle =
              entry.rank === 1
                ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                : entry.rank === 2
                  ? 'bg-slate-300/20 text-slate-200 border-slate-300/40'
                  : entry.rank === 3
                    ? 'bg-orange-600/20 text-orange-300 border-orange-500/40'
                    : 'bg-[#121c33] text-slate-400 border-[#24324d]';

            const scoreUnit =
              leaderboardCategory === 'viewer_exp'
                ? 'EXP'
                : leaderboardCategory === 'creator_views'
                  ? tx(language, "views", "tayangan")
                  : tx(language, "likes", "suka");

            return (
              <div
                key={`${entry.uid}_${entry.rank}`}
                data-sfx={leaderboardCategory !== 'viewer_exp' && entry.username ? 'navigation' : 'none'}
                onClick={() => {
                  if (leaderboardCategory !== 'viewer_exp' && entry.username) {
                    navigate(`/channel/${entry.username}`);
                  }
                }}
                className={`p-3 rounded-2xl bg-[#0d1424] border border-[#1f2b44] flex items-center justify-between gap-3 ${
                  leaderboardCategory !== 'viewer_exp' ? 'hover:border-[#38bdf8]/60 cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl border text-xs font-black flex items-center justify-center shrink-0 tabular-nums ${rankStyle}`}
                  >
                    #{entry.rank}
                  </span>
                  <Avatar
                    src={entry.avatarUrl}
                    alt={entry.displayName}
                    size="md"
                    frameId={entry.equippedFrameId}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs sm:text-sm font-extrabold text-white truncate">
                        {entry.displayName}
                      </span>
                      <UserLevelBadge level={entry.level} language={language} />
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      @{entry.username} • {entry.zone}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm font-black text-[#38bdf8] tabular-nums">
                    {entry.score.toLocaleString(language === 'id' ? 'id-ID' : 'en-US')}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">{scoreUnit}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // Overview Directory (2 Columns x 6 Rows = 12 Category Cards) & Global Ranking
  if (!selectedZone) {
    const activeRankingZone =
      rankingZoneFilter !== 'all' ? getZoneById(rankingZoneFilter) : undefined;

    return (
      <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont'] pb-8">
        <div className="w-full min-w-0 max-w-xl md:max-w-3xl lg:max-w-4xl mx-auto px-3 sm:px-5 pt-4 space-y-4 sm:space-y-5">
          {/* Header & Segmented View Switcher */}
          <section className="rounded-2xl bg-[#0d1424] border border-[#1f2b44] p-3.5 sm:p-4 space-y-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#132238] border border-[#2596be] text-[#38bdf8] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-black text-white leading-tight break-words">
                  {tx(language, "Zones & Rankings", "Zona & Peringkat")}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug break-words">
                  {tx(language, "Explore 12 curated content categories & top leaderboards.", "Eksplorasi 12 kategori konten kurasi & papan peringkat teratas.")}
                </p>
              </div>
            </div>

            <div className="relative grid grid-cols-2 p-1 rounded-xl bg-[#080d18] border border-[#1a243b] overflow-hidden">
              <div
                aria-hidden="true"
                style={{ transform: `translate3d(${(overviewTab === 'ranking' ? 1 : 0) * 100}%, 0, 0)` }}
                className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  overviewTab === 'ranking' ? 'bg-amber-500' : 'bg-[#2596be]'
                }`}
              />
              <button
                type="button"
                data-sfx="regular"
                onClick={() => handleSelectOverviewTab('zones')}
                data-testid="tab_all_zones"
                className={`kuro-press relative z-10 min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer ${
                  overviewTab === 'zones'
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>
                  {txf(language, "allZones", "Semua Zona ({ZONESCount})", { ZONESCount: ZONES.length })}
                </span>
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => handleSelectOverviewTab('ranking')}
                data-testid="tab_leaderboard"
                className={`kuro-press relative z-10 min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer ${
                  overviewTab === 'ranking'
                    ? 'text-[#00040C]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Trophy className="w-4 h-4 shrink-0" />
                <span>{tx(language, "Leaderboard", "Papan Peringkat")}</span>
              </button>
            </div>
          </section>

          <AnimatedTabContent
            tabKey={overviewTab}
            direction={overviewTab === 'ranking' ? 1 : -1}
          >
          {overviewTab === 'zones' ? (
            <div className="space-y-4 sm:space-y-5">
              {/* Primary 2 Columns x 6 Rows Symmetrical Category Grid (12 Cards) */}
              <section
                aria-label={tx(language, "12 Zone Categories", "Daftar 12 Kategori Zona")}
                data-testid="zones_category_grid"
                className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 w-full min-w-0 items-stretch"
              >
                {ZONES.map((zone, index) => (
                  <AnimatedListItem
                    key={zone.id}
                    index={index}
                    allowStagger={allowZoneStagger}
                    className="flex flex-col"
                  >
                    <ZoneDirectoryCard
                      zone={zone}
                      stat={zoneStats[zone.id]}
                      language={language}
                      onOpenZone={(id) => openZoneTarget(id)}
                    />
                  </AnimatedListItem>
                ))}
              </section>

              {/* Quick Leaderboard Shortcut Card */}
              <button
                type="button"
                data-sfx="regular"
                onClick={() => handleSelectOverviewTab('ranking')}
                data-testid="leaderboard_shortcut_card"
                className="w-full min-h-[56px] p-3.5 sm:p-4 rounded-2xl bg-[#111728] hover:bg-[#161e34] border border-[#3a2f16] text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#291f0d] border border-[#b45309] text-amber-300 flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug break-words">
                      {tx(language, "View Weekly Top Rankings", "Lihat Peringkat Teratas Mingguan")}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 break-words">
                      {tx(language, "Track top scoring videos across all 12 zones", "Pantau video skor tertinggi lintas 12 zona")}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-amber-300 shrink-0" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Leaderboard Type Switcher (Videos vs Creators Views/Likes vs Viewers EXP) */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {metricOptions.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-sfx="regular"
                    data-testid={`leaderboard_metric_${m.id}`}
                    onClick={() => {
                      setLeaderboardCategory(m.id);
                      if (m.id !== 'videos' && rankingPeriod === 'daily') {
                        setRankingPeriod('weekly');
                      }
                    }}
                    className={`kuro-press min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      leaderboardCategory === m.id
                        ? 'bg-[#2596be] border-[#38bdf8] text-white'
                        : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                    }`}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>

              {/* Period Filter */}
              <div className={`relative grid gap-1 p-1 rounded-xl bg-[#0d1424] border border-[#1f2b44] overflow-hidden ${periodOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                <div
                  aria-hidden="true"
                  style={{
                    width: periodOptions.length === 2 ? 'calc(50% - 4px)' : 'calc(33.333% - 3px)',
                    transform: `translate3d(${Math.max(0, periodOptions.findIndex((p) => p.id === rankingPeriod)) * 100}%, 0, 0)`,
                  }}
                  className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-lg bg-amber-500 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {periodOptions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setRankingPeriod(p.id)}
                    className={`kuro-press relative z-10 min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer ${
                      rankingPeriod === p.id
                        ? 'text-[#00040C]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Zone Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setRankingZoneFilter('all')}
                  className={`kuro-press min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer border whitespace-nowrap shrink-0 ${
                    rankingZoneFilter === 'all'
                      ? 'bg-[#2596be] border-[#38bdf8] text-white'
                      : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                  }`}
                >
                  {tx(language, "All Zones", "Semua Zona")}
                </button>
                {ZONES.map((z) => {
                  const active = rankingZoneFilter === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      data-sfx="regular"
                      onClick={() => setRankingZoneFilter(z.id)}
                      className={`kuro-press min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer border inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#182942] border-[#38bdf8] text-white'
                          : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: z.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{language === 'id' ? z.name : z.nameEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Uncropped 4:3 Zone Summary Card when filtered to a specific zone */}
              {activeRankingZone && (
                <div
                  className="rounded-2xl border bg-[#0d1424] p-3 sm:p-3.5 flex items-center gap-3 sm:gap-4"
                  style={{ borderColor: '#2a3c5e' }}
                >
                  <div
                    className="w-28 sm:w-36 aspect-[4/3] shrink-0"
                    style={{ aspectRatio: '4 / 3' }}
                  >
                    <ZoneVectorCover
                      zoneId={activeRankingZone.id}
                      accentColor={activeRankingZone.accentColor}
                      alt={language === 'id' ? activeRankingZone.name : activeRankingZone.nameEn}
                      className="rounded-xl border border-[#24324d]"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: activeRankingZone.accentColor }}
                          aria-hidden="true"
                        />
                        <div className="text-sm sm:text-base font-black text-white truncate">
                          {txf(language, "topZone", "Top Zona {nameEn}", { nameEn: tx(language, activeRankingZone.nameEn, activeRankingZone.name) })}
                        </div>
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5">
                        {language === 'id'
                          ? activeRankingZone.tagline
                          : activeRankingZone.taglineEn}
                      </div>
                    </div>

                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => openZoneTarget(activeRankingZone.id)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-black text-[#00040C] shrink-0 cursor-pointer self-start sm:self-center"
                      style={{ backgroundColor: activeRankingZone.accentColor }}
                    >
                      {tx(language, "Open Zone", "Buka Zona")}
                    </button>
                  </div>
                </div>
              )}

              <AnimatedTabContent
                tabKey={`${leaderboardCategory}_${rankingPeriod}_${rankingZoneFilter}`}
                direction={1}
              >
              {leaderboardCategory === 'videos' ? (
                <RankingList
                  rankings={globalRankings}
                  showDemoBadge={showDemoBadge}
                  language={language}
                  loading={loading}
                  showZoneLabel={rankingZoneFilter === 'all'}
                  onSelectVideo={(id) => navigate(`/watch/${id}`)}
                />
              ) : (
                renderCommunityLeaderboard()
              )}
              </AnimatedTabContent>
            </div>
          )}
          </AnimatedTabContent>
        </div>
      </div>
    );
  }

  const selectedStat = zoneStats[selectedZone.id];

  // Selected Zone Detail Screen
  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont'] pb-8">
      <div className="w-full min-w-0 max-w-xl md:max-w-3xl lg:max-w-4xl mx-auto px-3 sm:px-5 pt-4 space-y-4 sm:space-y-5">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/zones')}
            data-testid="back_to_all_zones"
            className="kuro-press min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0d1424] hover:bg-[#142038] border border-[#1f2b44] text-xs sm:text-sm font-bold text-white cursor-pointer shrink-0 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{tx(language, "All Zones", "Semua Zona")}</span>
          </button>

          <div className="relative grid grid-cols-2 bg-[#0d1424] p-1 rounded-xl border border-[#1f2b44] shrink-0 overflow-hidden">
            <div
              aria-hidden="true"
              style={{ transform: `translate3d(${(mode === 'ranking' ? 1 : 0) * 100}%, 0, 0)` }}
              className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mode === 'ranking' ? 'bg-amber-500' : 'bg-[#2596be]'
              }`}
            />
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setMode('browse')}
              className={`kuro-press relative z-10 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer ${
                mode === 'browse' ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {tx(language, "Videos", "Video")}
            </button>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setMode('ranking')}
              className={`kuro-press relative z-10 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer ${
                mode === 'ranking' ? 'text-[#00040C]' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 shrink-0" />
              <span>{tx(language, "Rankings", "Peringkat")}</span>
            </button>
          </div>
        </div>

        {/* Uncropped 4:3 Cover-Backed Zone Detail Card */}
        <section
          className="rounded-2xl bg-[#0d1424] border border-[#24324d] p-3.5 sm:p-4 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
            <div
              className="w-full sm:w-56 md:w-64 aspect-[4/3] shrink-0"
              style={{ aspectRatio: '4 / 3' }}
            >
              <ZoneVectorCover
                zoneId={selectedZone.id}
                accentColor={selectedZone.accentColor}
                alt={language === 'id' ? selectedZone.name : selectedZone.nameEn}
                className="rounded-xl border border-[#24324d]"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: selectedZone.accentColor }}
                  aria-hidden="true"
                />
                <h1 className="text-lg sm:text-xl leading-tight font-black text-white break-words">
                  {txf(language, "zone", "Zona {nameEn}", { nameEn: tx(language, selectedZone.nameEn, selectedZone.name) })}
                </h1>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed break-words">
                {language === 'id' ? selectedZone.description : (selectedZone.descriptionEn || selectedZone.description)}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] sm:text-xs font-bold text-slate-200">
                <span
                  className="px-2.5 py-1 rounded-lg bg-[#131e36] border border-[#233357]"
                  style={{ color: selectedZone.accentColor }}
                >
                  {selectedZone.subCategories.length}{' '}
                  {tx(language, "sub-categories", "sub-kategori")}
                </span>
                {selectedStat && (
                  <>
                    <span className="px-2.5 py-1 rounded-lg bg-[#131e36] border border-[#233357]">
                      {selectedStat.videoCount} {tx(language, "videos", "video")}
                    </span>
                    {selectedStat.totalViews > 0 && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#131e36] border border-[#233357]">
                        {formatViews(selectedStat.totalViews, language)}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {mode === 'browse' && (
            <div className="w-full flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-[#1b263d]">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setSubCat('all')}
                className={`kuro-press min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer border whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  subCat === 'all'
                    ? 'bg-white border-white text-[#00040C]'
                    : 'bg-[#131e36] text-slate-200 border-[#233357] hover:bg-[#192847]'
                }`}
              >
                {tx(language, "All", "Semua")}
              </button>
              {selectedZone.subCategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setSubCat(sub.id)}
                  className={`kuro-press min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer border whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    subCat === sub.id
                      ? 'bg-white border-white text-[#00040C]'
                      : 'bg-[#131e36] text-slate-200 border-[#233357] hover:bg-[#192847]'
                  }`}
                >
                  {language === 'id' ? sub.label : sub.labelEn}
                </button>
              ))}
            </div>
          )}
        </section>

        <AnimatedTabContent
          tabKey={mode}
          direction={mode === 'ranking' ? 1 : -1}
        >
        {mode === 'browse' ? (
          <div className="space-y-4">
            {zoneSeries.length > 0 && (
              <section className="rounded-2xl bg-[#0d1424] border border-[#1f2b44] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                    <Tv className="w-3.5 h-3.5 text-[#38bdf8]" />
                    {txf(language, "seriesInZone", "Serial di Zona {nameEn}", { nameEn: tx(language, selectedZone.nameEn, selectedZone.name) })}
                  </span>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate('/series')}
                    className="text-[11px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
                  >
                    {tx(language, "All Series →", "Semua Serial →")}
                  </button>
                </div>
                <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {zoneSeries.map((ser) => (
                    <button
                      key={ser.id}
                      type="button"
                      data-sfx="navigation"
                      data-testid={`zone_series_card_${ser.id}`}
                      onClick={() => navigate(`/series/${ser.id}`)}
                      className="w-52 shrink-0 text-left p-2.5 rounded-xl bg-[#080d18] hover:bg-[#11192e] border border-[#24324d] space-y-1.5 cursor-pointer"
                    >
                      <div className="text-xs font-bold text-white truncate">{ser.title}</div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>{ser.seasonsCount}S • {ser.episodesCount} Ep</span>
                        <span className="text-amber-300 flex items-center gap-0.5 font-bold">
                          <Star className="w-3 h-3 fill-amber-300" />
                          {ser.ratingAvg > 0 ? ser.ratingAvg.toFixed(1) : '—'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {zoneCircles.length > 0 && (
              <section className="rounded-2xl bg-[#0d1424] border border-[#1f2b44] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#f472b6]" />
                    {txf(language, "circlesInZone", "Circle Terkait Zona {nameEn}", { nameEn: tx(language, selectedZone.nameEn, selectedZone.name) })}
                  </span>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate('/circles')}
                    className="text-[11px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
                  >
                    {tx(language, "All Circles →", "Semua Circle →")}
                  </button>
                </div>
                <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {zoneCircles.map((circle) => (
                    <button
                      key={circle.id}
                      type="button"
                      data-sfx="navigation"
                      onClick={() => navigate(`/circles/${circle.id}`)}
                      className="w-44 shrink-0 text-left p-2.5 rounded-xl bg-[#080d18] hover:bg-[#11192e] border border-[#24324d] space-y-1 cursor-pointer"
                    >
                      <div className="text-xs font-bold text-white truncate">{circle.name}</div>
                      <div className="text-[10px] text-slate-400">
                        {circle.membersCount || 1} {tx(language, "members", "anggota")}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span className="text-xs sm:text-sm font-bold text-slate-400">
                {videos.length} {tx(language, "videos found", "video ditemukan")}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      id: 'popular',
                      label: tx(language, "Popular", "Terpopuler"),
                      icon: <Flame className="w-3.5 h-3.5 shrink-0" />,
                    },
                    {
                      id: 'newest',
                      label: tx(language, "Newest", "Terbaru"),
                      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
                    },
                    {
                      id: 'comments',
                      label: tx(language, "Most Commented", "Komentar"),
                      icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" />,
                    },
                  ] as { id: ZoneSort; label: string; icon: React.ReactNode }[]
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setSort(s.id)}
                    className={`kuro-press min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border transition-colors duration-150 ${
                      sort === s.id
                        ? 'bg-[#13293d] border-[#38bdf8] text-[#38bdf8]'
                        : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                    }`}
                  >
                    {s.icon}
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="w-full">
                    <VideoCard isLoading />
                  </div>
                ))}
              </div>
            ) : (
              <AnimatedTabContent
                tabKey={`${videos.length === 0 ? 'empty' : 'list'}_${subCat}_${sort}`}
                direction={1}
              >
                {videos.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#0d1424] border border-[#1f2b44] text-center text-xs sm:text-sm text-slate-400">
                    {tx(language, "No videos found in this sub-category yet.", "Belum ada video pada sub-kategori ini.")}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {videos.map((v, idx) => (
                      <AnimatedListItem key={v.id} index={idx} allowStagger={allowZoneStagger} className="w-full">
                        <VideoCard
                          video={v}
                          showDemoBadge={showDemoBadge}
                          mobileRounded
                          onClick={() => navigate(`/watch/${v.id}`)}
                        />
                      </AnimatedListItem>
                    ))}
                  </div>
                )}
              </AnimatedTabContent>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {metricOptions.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    setLeaderboardCategory(m.id);
                    if (m.id !== 'videos' && rankingPeriod === 'daily') {
                      setRankingPeriod('weekly');
                    }
                  }}
                  className={`kuro-press min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    leaderboardCategory === m.id
                      ? 'bg-[#2596be] border-[#38bdf8] text-white'
                      : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                  }`}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <div className={`grid gap-2 ${periodOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {periodOptions.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setRankingPeriod(p.id)}
                  className={`kuro-press min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-colors duration-150 ${
                    rankingPeriod === p.id
                      ? 'bg-amber-500 border-amber-400 text-[#00040C]'
                      : 'bg-[#0d1424] border-[#1f2b44] text-slate-300 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <AnimatedTabContent
              tabKey={`${leaderboardCategory}_${rankingPeriod}`}
              direction={1}
            >
            {leaderboardCategory === 'videos' ? (
              <div className="space-y-4">
                <RankingList
                  rankings={rankings}
                  showDemoBadge={showDemoBadge}
                  language={language}
                  loading={loading}
                  onSelectVideo={(id) => navigate(`/watch/${id}`)}
                />
                {seriesRankings.length > 0 && (
                  <div className="rounded-2xl bg-[#0d1424] border border-[#1f2b44] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5">
                        <Tv className="w-4 h-4 text-[#38bdf8]" />
                        {tx(language, "Top Zone Series", "Peringkat Serial Terbaik Zona")}
                      </h3>
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => navigate('/series')}
                        className="text-[11px] text-[#38bdf8] font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>{tx(language, "View Hub", "Lihat Hub")}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {seriesRankings.slice(0, 5).map(({ series }, idx) => (
                        <button
                          key={series.id}
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate(`/series/${series.id}`)}
                          className="w-full p-2.5 rounded-xl bg-[#080d18] hover:bg-[#11192e] border border-[#24324d] flex items-center justify-between gap-3 text-left"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-xs font-black text-amber-300 w-5">#{idx + 1}</span>
                            <span className="text-xs font-bold text-white truncate">{series.title}</span>
                          </div>
                          <span className="text-[11px] font-bold text-amber-300 shrink-0 inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                            <span>
                              {series.ratingAvg > 0 ? series.ratingAvg.toFixed(1) : '—'} • {series.followersCount}{' '}
                              {tx(language, "followers", "pengikut")}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              renderCommunityLeaderboard()
            )}
            </AnimatedTabContent>
          </div>
        )}
        </AnimatedTabContent>
      </div>
    </div>
  );
};
