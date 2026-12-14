import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Compass, Flame, Sparkles, Clock, Users, ShieldCheck, ArrowRight, Tv, Calendar, Play, Languages } from 'lucide-react';
import { VideoCard } from '../components/video/VideoCard';
import { FeaturedCarousel } from '../components/home/FeaturedCarousel';
import { VirtualWindowList } from '../components/common/WindowedList';
import { logger } from '../utils/logger';
import {
  AnimatedFade,
  AnimatedListItem,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { GESTURE_THRESHOLDS, useInitialListStaggerAllowed } from '../config/transitions';
import { FeaturedBannerDoc, VideoItem } from '../types';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { getLocalizedHomeCategoryChips, HOME_CATEGORY_CHIPS } from '../data/zones';
import { authService, AuthUser } from '../services';
import { eventBus } from '../services/local/eventBus';
import {
  getAppConfig,
  getFeaturedBanners,
  getHomeFeed,
  HomeTab,
} from '../services/videoService';
import { ensureInitialDemoSeedReady } from '../services/seedData';
import {
  ContinueSeriesPrompt,
  getContinueNextEpisodeForUser,
} from '../services/seriesService';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { usePerformance } from '../context/PerformanceContext';
import { enSeed, getLocaleUi, tx } from '../i18n';

const BILIBILI_TABS: { id: HomeTab; label: string; labelEn: string; icon: React.ReactNode }[] = [
  { id: 'recommended', label: 'Rekomendasi', labelEn: enSeed.ui.homeFeedTabs.recommended, icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'popular', label: 'Populer', labelEn: enSeed.ui.homeFeedTabs.popular, icon: <Flame className="w-3.5 h-3.5" /> },
  { id: 'latest', label: 'Terbaru', labelEn: enSeed.ui.homeFeedTabs.latest, icon: <Clock className="w-3.5 h-3.5" /> },
  { id: 'following', label: 'Mengikuti', labelEn: enSeed.ui.homeFeedTabs.following, icon: <Users className="w-3.5 h-3.5" /> },
];

const HomePageInner: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const isIntroPlaying = useAppStore((s) => s.isIntroPlaying);
  const isOnline = useAppStore((s) => s.isOnline);
  const setIsOnline = useAppStore((s) => s.setIsOnline);
  const addToast = useToastStore((s) => s.addToast);
  const { enableAmbient, prefetchAllowed, schedulePrefetch, prefetchRouteChunk } = usePerformance();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [banners, setBanners] = useState<FeaturedBannerDoc[]>([]);
  const [showDemoBadge, setShowDemoBadge] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<HomeTab>('recommended');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [tabDir, setTabDir] = useState<'next' | 'prev'>('next');
  const [continuePrompt, setContinuePrompt] = useState<ContinueSeriesPrompt | null>(null);

  const handleSelectHomeTab = useCallback(
    (nextTab: HomeTab) => {
      const prevIdx = BILIBILI_TABS.findIndex((t) => t.id === activeTab);
      const nextIdx = BILIBILI_TABS.findIndex((t) => t.id === nextTab);
      setTabDir(nextIdx >= prevIdx ? 'next' : 'prev');
      setActiveTab(nextTab);
    },
    [activeTab]
  );

  const handleSelectHomeCategory = useCallback(
    (nextCat: string) => {
      const prevIdx = HOME_CATEGORY_CHIPS.findIndex((c) => c.id === selectedCategory);
      const nextIdx = HOME_CATEGORY_CHIPS.findIndex((c) => c.id === nextCat);
      setTabDir(nextIdx >= prevIdx ? 'next' : 'prev');
      setSelectedCategory(nextCat);
    },
    [selectedCategory]
  );

  // Pull-to-refresh state with RAF throttle + unmount cleanup
  const [pullDistance, setPullDistance] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const touchStartYRef = useRef<number | null>(null);
  const lastPullDistRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);

  const loadFeed = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      await ensureInitialDemoSeedReady();
      const [feedItems, bannerDocs, cfg, nextEpPrompt] = await Promise.all([
        getHomeFeed({ tab: activeTab, category: selectedCategory, language }),
        getFeaturedBanners(true),
        getAppConfig(),
        getContinueNextEpisodeForUser().catch(() => null),
      ]);
      if (!mountedRef.current) return;
      setVideos(feedItems);
      setBanners(bannerDocs);
      setShowDemoBadge(cfg.showDemoBadge !== false);
      setContinuePrompt(nextEpPrompt);
    } catch (err) {
      logger.error('HomePage', 'Failed loading home feed', { err });
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [activeTab, selectedCategory, language]);

  useEffect(() => {
    mountedRef.current = true;
    loadFeed(true);
    return () => {
      mountedRef.current = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [loadFeed]);

  // Listen to auth changes & IndexedDB mutations so Home updates automatically after Admin seed/upload
  useEffect(() => {
    const unsubAuth = authService.onAuthStateChanged((u) => {
      if (mountedRef.current) {
        setCurrentUser(u);
        loadFeed(false);
      }
    });
    const unsubBus = eventBus.subscribe((ev) => {
      if (
        ev.collection === 'videos' ||
        ev.collection === 'featured_banners' ||
        ev.collection === 'app_config' ||
        ev.collection === 'subscriptions' ||
        ev.collection === 'not_interested' ||
        ev.collection === 'episode_progress' ||
        ev.collection === 'series_watchlist' ||
        ev.collection === 'series' ||
        ev.collection === 'mood_votes'
      ) {
        loadFeed(false);
      }
    });
    return () => {
      unsubAuth();
      unsubBus();
    };
  }, [loadFeed]);

  const allowListStagger = useInitialListStaggerAllowed(!isIntroPlaying && !loading && videos.length > 0);

  // Bounded predictive prefetching when device & network tier permit
  useEffect(() => {
    if (!prefetchAllowed || loading || videos.length === 0) return;
    prefetchRouteChunk('/watch');
    videos.slice(0, 3).forEach((v) => {
      if (v.thumbnailUrl && /^https?:|^\/|^\.\//.test(v.thumbnailUrl)) {
        schedulePrefetch({
          key: `home_thumb_${v.id}`,
          kind: 'image',
          url: v.thumbnailUrl,
          priority: 'low',
        });
      }
    });
  }, [prefetchAllowed, loading, videos, schedulePrefetch, prefetchRouteChunk]);

  const triggerPullRefresh = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    lastPullDistRef.current = 56;
    setPullDistance(56);
    await loadFeed(false);
    if (!mountedRef.current) return;
    setIsRefreshing(false);
    lastPullDistRef.current = 0;
    setPullDistance(0);
    addToast(tx(language, "KuroTube feed refreshed!", "Feed KuroTube diperbarui!"), 'success');
  }, [isRefreshing, loadFeed, addToast, language]);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (isRefreshing || e.touches.length === 0) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      touchStartYRef.current = scrollTop <= 5 ? e.touches[0].clientY : null;
    },
    [isRefreshing]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartYRef.current === null || isRefreshing || e.touches.length === 0) return;
      const currentY = e.touches[0].clientY;
      const diff = currentY - touchStartYRef.current;

      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!mountedRef.current || touchStartYRef.current === null) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const nextDist =
          diff > 0 && scrollTop <= 5
            ? Math.round(Math.min(GESTURE_THRESHOLDS.pullRefreshMaxPx, diff * 0.45))
            : 0;
        if (Math.abs(nextDist - lastPullDistRef.current) >= 2 || nextDist === 0) {
          lastPullDistRef.current = nextDist;
          setPullDistance(nextDist);
        }
      });
    },
    [isRefreshing]
  );

  const handleTouchEnd = useCallback(() => {
    if (touchStartYRef.current === null) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (lastPullDistRef.current >= GESTURE_THRESHOLDS.pullRefreshTriggerPx && !isRefreshing) {
      triggerPullRefresh();
    } else {
      lastPullDistRef.current = 0;
      setPullDistance(0);
    }
    touchStartYRef.current = null;
  }, [isRefreshing, triggerPullRefresh]);

  const handleVideoSelect = useCallback(
    (video: VideoItem) => {
      navigate(`/watch/${video.id}`);
    },
    [navigate]
  );

  const handleNotInterested = useCallback((videoId: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== videoId));
  }, []);

  const handleReconnect = useCallback(() => {
    const nowOnline = typeof navigator !== 'undefined' ? navigator.onLine : false;
    if (nowOnline) {
      setIsOnline(true);
      addToast(tx(language, "Internet connection restored!", "Koneksi internet terhubung kembali!"), 'success');
    } else {
      addToast(
        tx(language, "Device is still offline. Check Wi-Fi or airplane mode.", "Perangkat masih offline. Periksa Wi-Fi atau mode pesawat."),
        'warning'
      );
    }
  }, [setIsOnline, addToast, language]);

  const isAdmin = currentUser?.role === 'admin';
  const pullReady = pullDistance >= GESTURE_THRESHOLDS.pullRefreshTriggerPx;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full pb-24 font-['KuroFont',sans-serif] min-h-[calc(100vh-4rem)]"
    >
      {/* Adaptive Ambient Top Glow (gated by Performance Engine enableAmbient) */}
      {enableAmbient && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_70%)] z-0"
        />
      )}

      {/* Out-of-flow GPU Pull-to-Refresh Banner with TakoMascot (no height reflow) */}
      {(isRefreshing || pullDistance > 0) && (
        <div
          data-testid="home_pull_refresh_banner"
          style={{
            transform: `translate3d(0, ${Math.min(0, (isRefreshing ? 56 : pullDistance) - 56)}px, 0)`,
            opacity: isRefreshing ? 1 : Math.min(1, pullDistance / 44),
          }}
          className="absolute top-0 left-0 right-0 z-20 h-14 overflow-hidden flex items-center justify-center bg-[#121826]/95 border-b border-[#242e44]/60 select-none pointer-events-none transition-[transform,opacity] duration-150 ease-out"
        >
          <div className="flex items-center gap-2.5 py-1.5 px-4 text-xs font-bold font-['KuroFont']">
            <TakoMascot
              size={34}
              expression={isRefreshing ? 'excited' : pullReady ? 'happy' : 'thinking'}
              interactive={false}
            />
            {isRefreshing ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-[#38bdf8] border-t-transparent animate-spin shrink-0" />
                <span className="text-[#38bdf8]">
                  {tx(language, "Refreshing videos from database...", "Memuat ulang video dari database...")}
                </span>
              </div>
            ) : (
              <span className={pullReady ? 'text-[#38bdf8]' : 'text-slate-400'}>
                {pullReady
                  ? (tx(language, "Release to refresh feed", "Lepaskan untuk menyegarkan feed"))
                  : (tx(language, "Pull down to refresh feed", "Tarik ke bawah untuk menyegarkan feed"))}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Offline Status Banner */}
      {!isOnline && (
        <div className="w-full bg-amber-950/75 border-b border-amber-500/40 px-3 py-2.5 text-amber-300 text-xs sm:text-sm font-semibold">
          <div className="w-full min-w-0 max-w-lg mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
              </span>
              <span className="truncate">
                {tx(language, "Offline Mode — No internet connection. Showing saved local data.", "Mode Offline — Tidak ada koneksi internet. Menampilkan data lokal tersimpan.")}
              </span>
            </div>
            <button
              type="button"
              data-sfx="confirm"
              onClick={handleReconnect}
              className="kuro-press px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold shrink-0 cursor-pointer transition-colors duration-150"
            >
              {tx(language, "Reconnect", "Coba Hubungkan")}
            </button>
          </div>
        </div>
      )}

      {/* Top Sticky Category Chips + Bilibili Tabs */}
      <div className="w-full bg-[#00040C] border-b border-[#242e44]/70 px-3 py-2.5 space-y-2.5">
        <div className="w-full min-w-0 max-w-lg mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          {getLocalizedHomeCategoryChips(language).map((chip) => {
            const isActive = selectedCategory === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                data-sfx="regular"
                onClick={() => handleSelectHomeCategory(chip.id)}
                className={`relative kuro-press px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap transition-colors duration-150 select-none cursor-pointer ${
                  isActive
                    ? 'text-[#0e121a] font-extrabold'
                    : 'bg-[#141824] hover:bg-[#1e2638] text-slate-300 font-semibold border border-[#242e44]/70'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-xl bg-slate-100 shadow-sm transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                />
                <span className="relative z-10">{chip.labelEn}</span>
              </button>
            );
          })}

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/zones')}
            className="kuro-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-[#2596be]/15 hover:bg-[#2596be]/25 text-[#38bdf8] border border-[#2596be]/40 transition-colors shrink-0 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{tx(language, "All Zones", "Semua Zona")}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            data-testid="home_chip_series"
            onClick={() => navigate('/series')}
            className="kuro-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-[#141824] hover:bg-[#1e2638] text-sky-300 border border-sky-400/30 transition-colors shrink-0 cursor-pointer"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>{tx(language, "Series", "Serial")}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            data-testid="home_chip_calendar"
            onClick={() => navigate('/calendar')}
            className="kuro-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-[#141824] hover:bg-[#1e2638] text-emerald-300 border border-emerald-400/30 transition-colors shrink-0 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{tx(language, "Schedule", "Jadwal Rilis")}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            data-testid="home_chip_contributions"
            onClick={() => navigate('/contributions')}
            className="kuro-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-[#141824] hover:bg-[#1e2638] text-indigo-300 border border-indigo-400/30 transition-colors shrink-0 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{tx(language, "Contribute", "Kontribusi")}</span>
          </button>
        </div>

        {/* Bilibili-style Feed Tabs */}
        <div className="w-full min-w-0 max-w-lg mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex-1 min-w-0 flex items-center gap-1">
            {BILIBILI_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => handleSelectHomeTab(tab.id)}
                  className={`relative flex-auto kuro-press inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                    active
                      ? 'text-[#38bdf8] border-[#38bdf8]/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-transparent'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-lg bg-[#2596be]/20 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    <span>{getLocaleUi(language).homeFeedTabs[tab.id]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {isAdmin && (
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/admin')}
              className="kuro-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full min-w-0 max-w-lg mx-auto px-2.5 pt-3 space-y-4">
        {/* Featured Banner Carousel */}
        <AnimatePresence initial={false}>
          {banners.length > 0 && activeTab === 'recommended' && selectedCategory === 'all' && (
            <AnimatedFade key="home-featured-carousel" className="w-full">
              <FeaturedCarousel banners={banners} />
            </AnimatedFade>
          )}
        </AnimatePresence>

        {/* Continue Next Episode Banner (Stage 11 Feature 1) */}
        {continuePrompt && (
          <div
            data-testid="home_continue_next_episode_card"
            className="rounded-2xl bg-gradient-to-r from-[#0b1324] via-[#0e1d36] to-[#082f49] border border-[#38bdf8]/35 p-3.5 flex items-center justify-between gap-3 shadow-lg"
          >
            <div
              data-sfx="navigation"
              onClick={() => navigate(`/series/${continuePrompt.series.id}`)}
              className="flex items-center gap-3 min-w-0 cursor-pointer flex-1"
            >
              <img
                src={continuePrompt.episode.coverUrl || continuePrompt.series.coverUrl}
                alt={continuePrompt.series.title}
                className="w-16 h-12 rounded-xl object-cover border border-white/15 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                  {tx(language, "Continue Watching Series", "Lanjutkan Serial Anda")} •{' '}
                  {continuePrompt.watchedCount}/{continuePrompt.totalEpisodes} Ep
                </div>
                <div className="text-xs font-extrabold text-white truncate">
                  {continuePrompt.series.title}
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  {continuePrompt.season?.title || `Season ${continuePrompt.season?.seasonNumber || 1}`} • Ep {continuePrompt.episode.episodeNumber}: {continuePrompt.episode.title}
                </div>
              </div>
            </div>
            <button
              type="button"
              data-sfx="navigation"
              data-testid="home_continue_next_episode_btn"
              onClick={() => navigate(`/watch/${continuePrompt.episode.videoId}`)}
              className="min-h-[42px] px-3.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{tx(language, "Next Ep", "Lanjut Ep")}</span>
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 gap-y-5 w-full min-w-0">
            {Array.from({ length: 6 }).map((_, idx) => (
              <VideoCard key={idx} isLoading />
            ))}
          </div>
        ) : (
          <AnimatedTabContent
            tabKey={`${videos.length === 0 ? 'empty' : 'list'}_${activeTab}_${selectedCategory}`}
            direction={tabDir === 'next' ? 1 : -1}
            className="w-full min-w-0"
          >
            {videos.length === 0 ? (
              <div className="max-w-lg mx-auto my-8 p-6 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-4">
                <div className="flex justify-center">
                  <TakoMascot expression="thinking" size={100} interactive />
                </div>

                {activeTab === 'following' ? (
                  <>
                    <h3 className="text-base font-extrabold text-white">
                      {tx(language, "No Videos from Followed Channels Yet", "Belum Ada Video dari Kanal yang Diikuti")}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {tx(language, "Follow your favorite creators so their latest uploads appear in the Following tab.", "Ikuti kreator favorit Anda agar unggahan terbaru mereka muncul di tab Mengikuti.")}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => setActiveTab('recommended')}
                        className="kuro-press px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold cursor-pointer transition-colors duration-150"
                      >
                        {tx(language, "Explore Recommended", "Jelajahi Rekomendasi")}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-base font-extrabold text-white">
                      {selectedCategory === 'all'
                        ? (tx(language, "No Videos in Database Yet", "Belum Ada Video di Database"))
                        : (tx(language, "No Videos in This Category", "Belum Ada Video di Kategori Ini"))}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {selectedCategory === 'all'
                        ? (tx(language, "Content is loaded directly from the local database. Sign in as Admin to upload videos or seed demo data.", "Konten kini bersumber langsung dari database lokal (Firestore/IndexedDB). Masuk sebagai Admin untuk mengunggah video atau mengisi data demo pengujian."))
                        : (tx(language, "Try picking another category or reset the filter to All.", "Coba pilih kategori lain atau reset filter ke Semua."))}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {selectedCategory !== 'all' && (
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setSelectedCategory('all')}
                          className="kuro-press px-4 py-2 rounded-xl bg-[#1a2030] border border-[#242e44] text-slate-200 text-xs font-bold cursor-pointer transition-colors duration-150"
                        >
                          {tx(language, "View All Categories", "Lihat Semua Kategori")}
                        </button>
                      )}
                      {isAdmin ? (
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate('/admin')}
                          className="kuro-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#1f83a8] text-white text-xs font-bold cursor-pointer transition-colors duration-150"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>{tx(language, "Open Admin Panel", "Buka Panel Admin")}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate('/dev/data')}
                          className="kuro-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-xs font-bold cursor-pointer transition-colors duration-150"
                        >
                          <span>{tx(language, "Switch to Admin / Demo Account", "Beralih ke Akun Admin / Demo")}</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <VirtualWindowList
                items={videos}
                estimateItemHeight={310}
                gapPx={20}
                overscan={3}
                maxMountedItems={32}
                virtualizeThreshold={18}
                testId="home_virtual_feed"
                className="grid grid-cols-1 gap-y-5 w-full min-w-0"
                getItemKey={(video) => video.id}
                renderItem={(video, index) => (
                  <AnimatedListItem
                    index={index}
                    allowStagger={allowListStagger}
                    className="w-full min-w-0"
                  >
                    <VideoCard
                      video={video}
                      showDemoBadge={showDemoBadge}
                      mobileRounded
                      feedContext="homepage"
                      onClick={() => handleVideoSelect(video)}
                      onNotInterested={handleNotInterested}
                    />
                  </AnimatedListItem>
                )}
              />
            )}
          </AnimatedTabContent>
        )}
      </div>
    </div>
  );
};

export const HomePage = React.memo(HomePageInner);
