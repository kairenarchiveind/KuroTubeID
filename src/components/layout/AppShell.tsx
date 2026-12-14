import React from 'react';
import {
  Link,
  NavigationType,
  useLocation,
  useNavigationType,
  useOutlet,
} from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon } from 'lucide-react';
import { Header } from './Header';
import { MobileBottomNav } from './MobileBottomNav';
import { MobileDrawer } from './MobileDrawer';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { useAppStore } from '../../store/useAppStore';
import { IntroSplash } from './IntroSplash';
import { GamificationOverlay } from '../gamification/GamificationOverlay';
import { SfxLifecycleBridge } from '../sfx/SfxLifecycleBridge';
import { SfxLoadingPill } from '../sfx/SfxLoadingPill';
import {
  WELLBEING_UPDATED_EVENT,
  getWellbeingSettings,
  isBedtimeActiveNow,
} from '../../services/wellbeingService';
import { AnimatedFade } from '../common/MotionPrimitives';
import {
  DURATION_REDUCED,
  EASE_ENTER,
  EASE_EXIT,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getBottomNavTransition,
  getFadeTransition,
  getPageVariants,
  getRouteDirection,
  isBottomNavPath,
  useAppReducedMotion,
} from '../../config/transitions';
import { MiniplayerBar } from '../video/MiniplayerBar';
import { AppLockOverlay } from '../security/AppLockOverlay';
import { verifyCurrentSessionActive } from '../../services/securityService';
import { useToastStore } from '../../store/useToastStore';
import { authService } from '../../services';
import { GlobalSettingsBridge } from '../common/GlobalSettingsBridge';
import { logger } from '../../utils/logger';
import { isRtlLanguage, normalizeLanguage, tx } from '../../i18n';
import type { Language } from '../../types';

function getRouteDocumentTitle(pathname: string, language: Language = 'en'): string {
  if (pathname === '/' || pathname === '') {
    return tx(language, "KuroTube — Anime, Music & Creative Video", "KuroTube — Video Anime, Musik & Kreator");
  }
  if (pathname.startsWith('/shorts')) return 'Shorts — KuroTube';
  if (pathname.startsWith('/watch/')) return `${tx(language, "Watch", "Tonton")} — KuroTube`;
  if (pathname.startsWith('/settings')) return `${tx(language, "Settings", "Pengaturan")} — KuroTube`;
  if (pathname.startsWith('/help')) return `${tx(language, "Help Center", "Pusat Bantuan")} — KuroTube`;
  if (pathname.startsWith('/terms')) return `${tx(language, "Terms of Service", "Ketentuan Layanan")} — KuroTube`;
  if (pathname.startsWith('/privacy')) return `${tx(language, "Privacy Policy", "Kebijakan Privasi")} — KuroTube`;
  if (pathname.startsWith('/guidelines')) return `${tx(language, "Community Guidelines", "Pedoman Komunitas")} — KuroTube`;
  if (pathname.startsWith('/downloads')) return `${tx(language, "Downloads", "Unduhan")} — KuroTube`;
  if (pathname.startsWith('/messages')) return `${tx(language, "Messages", "Pesan")} — KuroTube`;
  if (pathname.startsWith('/wellbeing')) return `${tx(language, "Time Management", "Manajemen Waktu")} — KuroTube`;
  if (pathname.startsWith('/studio')) return `${tx(language, "Creator Studio", "Studio Kreator")} — KuroTube`;
  if (pathname.startsWith('/admin')) return `${tx(language, "Admin Dashboard", "Panel Admin")} — KuroTube`;
  return 'KuroTube';
}

export const AppShell: React.FC = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const outlet = useOutlet();
  const appReducedMotion = useAppReducedMotion();
  const isWatchRoute = location.pathname.startsWith('/watch/');
  const isShortsRoute =
    location.pathname === '/shorts' || location.pathname.startsWith('/shorts/');
  const isStaticViewportRoute =
    location.pathname === '/shop' ||
    location.pathname.startsWith('/shop') ||
    location.pathname === '/series' ||
    location.pathname.startsWith('/series/') ||
    location.pathname === '/calendar' ||
    location.pathname === '/contributions' ||
    location.pathname === '/help' ||
    location.pathname.startsWith('/help/') ||
    location.pathname === '/rewards' ||
    location.pathname.startsWith('/rewards/') ||
    location.pathname === '/profile' ||
    location.pathname.startsWith('/profile/') ||
    location.pathname === '/channel' ||
    location.pathname.startsWith('/channel/') ||
    location.pathname.startsWith('/@');
  const isStudioRoute =
    location.pathname.startsWith('/studio') || location.pathname.startsWith('/upload');
  const hideOuterChrome = isWatchRoute || isStudioRoute;
  const hideTopHeader = hideOuterChrome || isShortsRoute;
  const isIntroPlaying = useAppStore((state) => state.isIntroPlaying);
  const introPhase = useAppStore((state) => state.introPhase);
  const openingBg = useAppStore((state) => state.openingBg);
  const isFullscreen = useAppStore((state) => state.isFullscreen);
  const reducedMotion = useAppStore((state) => state.reducedMotion);
  const setIsOnline = useAppStore((state) => state.setIsOnline);
  const setMobileDrawerOpen = useAppStore((state) => state.setMobileDrawerOpen);
  const language = useAppStore((state) => state.language);
  const bedtimeActive = useAppStore((state) => state.bedtimeActive);
  const setBedtimeActive = useAppStore((state) => state.setBedtimeActive);
  const mainScrollRef = React.useRef<HTMLElement | null>(null);
  const routeMotionRef = React.useRef<HTMLDivElement | null>(null);
  const bedtimePillRef = React.useRef<HTMLDivElement | null>(null);
  const [bedtimeSnoozedUntil, setBedtimeSnoozedUntil] = React.useState<number>(0);
  const hasMountedRouteRef = React.useRef(false);

  const lastPathRef = React.useRef<string>(location.pathname);
  const lastSearchRef = React.useRef<string>(location.search);
  const committedPathRef = React.useRef<string>(location.pathname);
  const transitionMetaRef = React.useRef<{
    pathname: string;
    isBottomNav: boolean;
    direction: number;
  }>({
    pathname: location.pathname,
    isBottomNav: isBottomNavPath(location.pathname),
    direction: 1,
  });

  if (transitionMetaRef.current.pathname !== location.pathname) {
    const prevPath = committedPathRef.current;
    transitionMetaRef.current = {
      pathname: location.pathname,
      isBottomNav: isBottomNavPath(prevPath) && isBottomNavPath(location.pathname),
      direction: getRouteDirection(prevPath, location.pathname, navigationType === NavigationType.Pop),
    };
  }

  React.useLayoutEffect(() => {
    committedPathRef.current = location.pathname;
  }, [location.pathname]);

  React.useLayoutEffect(() => {
    try {
      (window as any).__kuroAppMounted = true;
      (window as any).__kuroBootError = null;
      window.AndroidSplash?.onSplashReady?.();
    } catch (err) {
      logger.debug('AppShell', 'AndroidSplash hook skipped', { err });
    }
  }, []);

  // Failsafe guarantee: never leave home_underlay_wrapper locked at pointer-events: none past 11.5s
  React.useEffect(() => {
    if (introPhase === 'done') return;
    const failsafe = window.setTimeout(() => {
      if (useAppStore.getState().introPhase !== 'done') {
        try {
          window.AndroidSplash?.abandonIntroAudioFocus?.();
          window.AndroidSplash?.setFullScreen?.(false);
          window.AndroidSplash?.onIntroDone?.();
        } catch {}
        useAppStore.getState().setIntroPhase('done');
      }
    }, 11500);
    return () => window.clearTimeout(failsafe);
  }, [introPhase === 'done']);

  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      const normLang = normalizeLanguage(language);
      document.title = getRouteDocumentTitle(location.pathname, normLang);
      document.documentElement.lang = normLang;
      document.documentElement.dir = isRtlLanguage(normLang) ? 'rtl' : 'ltr';
    }
    if (!hasMountedRouteRef.current) {
      hasMountedRouteRef.current = true;
      return;
    }
    if (isIntroPlaying) return;
    const t = window.setTimeout(() => {
      const mainEl = mainScrollRef.current;
      if (!mainEl) return;
      const heading = mainEl.querySelector('h1') as HTMLElement | null;
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }, 80);
    return () => window.clearTimeout(t);
  }, [location.pathname, isIntroPlaying, language]);

  const scrollToTopImmediate = React.useCallback(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, []);

  React.useEffect(() => {
    const syncBedtime = () => {
      const snoozed = Date.now() < bedtimeSnoozedUntil;
      setBedtimeActive(!snoozed && isBedtimeActiveNow(getWellbeingSettings()));
    };
    syncBedtime();
    window.addEventListener(WELLBEING_UPDATED_EVENT, syncBedtime);
    const intervalId = window.setInterval(syncBedtime, 60_000);
    return () => {
      window.removeEventListener(WELLBEING_UPDATED_EVENT, syncBedtime);
      window.clearInterval(intervalId);
    };
  }, [setBedtimeActive, bedtimeSnoozedUntil]);

  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.reducedMotion = String(Boolean(reducedMotion));
    }
  }, [reducedMotion]);

  React.useLayoutEffect(() => {
    setMobileDrawerOpen(false);
    if (!isFullscreen && typeof document !== 'undefined' && document.body.style.overflow !== '') {
      document.body.style.overflow = '';
    }
    const pathUnchanged = lastPathRef.current === location.pathname;
    const searchChanged = lastSearchRef.current !== location.search;
    if ((pathUnchanged && searchChanged) || (!pathUnchanged && isStaticViewportRoute)) {
      scrollToTopImmediate();
    }
    lastPathRef.current = location.pathname;
    lastSearchRef.current = location.search;
  }, [location.pathname, location.search, isStaticViewportRoute, isFullscreen, setMobileDrawerOpen, scrollToTopImmediate]);

  React.useEffect(() => {
    const handleScrollTop = () => {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('kurotube:scroll-to-top', handleScrollTop);
    return () => window.removeEventListener('kurotube:scroll-to-top', handleScrollTop);
  }, []);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setIsOnline]);

  // Verify active device session periodically & on focus so remote revocation logs out cleanly
  React.useEffect(() => {
    let checking = false;
    const checkSession = async () => {
      if (checking || !authService.getCurrentUser()) return;
      checking = true;
      try {
        const active = await verifyCurrentSessionActive();
        if (!active && authService.getCurrentUser()) {
          const langNow = useAppStore.getState().language;
          useToastStore
            .getState()
            .addToast(
              langNow === 'en'
                ? 'This device session was revoked from Security Center. Please sign in again.'
                : 'Sesi perangkat ini telah dicabut dari Pusat Keamanan. Silakan masuk kembali.',
              'warning'
            );
          await authService.logout().catch(() => {});
        }
      } finally {
        checking = false;
      }
    };
    const onFocus = () => void checkSession();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void checkSession();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    const interval = window.setInterval(() => void checkSession(), 30_000);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(interval);
    };
  }, []);

  React.useEffect(() => {
    if (!isIntroPlaying) {
      const alreadyTriggered =
        localStorage.getItem('kurotube_permission_onboarding_completed') === 'true' ||
        localStorage.getItem('kurotube_initial_permission_flow_triggered') === 'true';

      if (!alreadyTriggered) {
        const timer = setTimeout(() => {
          localStorage.setItem('kurotube_initial_permission_flow_triggered', 'true');
          try {
            if (typeof window !== 'undefined' && window.AndroidPermission?.requestOfficialPermissions) {
              window.AndroidPermission.requestOfficialPermissions();
            }
          } catch {}
        }, 600);

        return () => clearTimeout(timer);
      }
    }
  }, [isIntroPlaying]);

  const hideBottomNav = location.pathname === '/login' || hideOuterChrome;
  const routeVariants = isWatchRoute
    ? getFadeTransition(true, 0.12, 0.1)
    : transitionMetaRef.current.isBottomNav
      ? getBottomNavTransition(appReducedMotion)
      : getPageVariants(appReducedMotion);
  const routeDirection = transitionMetaRef.current.direction;

  const isHomeInteractive = introPhase === 'done';
  const isHomeVisible =
    introPhase === 'holding' || introPhase === 'fading' || introPhase === 'done';
  const hasNativeAndroidInsets =
    typeof window !== 'undefined' && Boolean(window.AndroidSplash?.isAvailable?.());

  return (
    <div
      className={`relative flex-1 w-full min-w-0 max-w-full text-slate-100 flex flex-col font-['KuroFont',sans-serif] select-none ${
        isFullscreen ? 'h-full overflow-hidden' : 'min-h-screen'
      }`}
      style={{ backgroundColor: isHomeInteractive ? '#00040C' : openingBg }}
    >
      {/* WCAG 2.1 AA Skip to main content link */}
      <a
        href="#main-content"
        data-testid="skip_to_main_link"
        onClick={(e) => {
          e.preventDefault();
          mainScrollRef.current?.focus({ preventScroll: false });
          mainScrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#38bdf8] focus:text-[#00040C] focus:font-extrabold focus:text-xs focus:shadow-2xl"
      >
        {tx(language, "Skip to main content", "Lewati ke konten utama")}
      </a>

      {/* Pre-mounted Home underneath: pre-rasterized at opacity 1 during 0.5s holding behind opaque IntroSplash, revealed smoothly as IntroSplash crossfades */}
      <div
        data-testid="home_underlay_wrapper"
        aria-hidden={!isHomeInteractive}
        style={{
          opacity: isHomeVisible ? 1 : 0,
          pointerEvents: isHomeInteractive ? 'auto' : 'none',
          transition: 'none',
          transform:
            !isWatchRoute && !isFullscreen && (introPhase === 'holding' || introPhase === 'fading')
              ? 'translate3d(0, 0, 0)'
              : 'none',
          willChange: isWatchRoute || isFullscreen ? 'auto' : undefined,
          flex: '1 1 0%',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          minWidth: 0,
          maxWidth: '100%',
        }}
      >
          {/* Header (hidden on /watch/:id, /shorts, and fullscreen /studio & /upload) */}
          {!hideTopHeader && (
            <ErrorBoundary compact fallbackTitle={tx(language, "Header Error", "Kesalahan Header")} resetKey={location.pathname}>
              <Header />
            </ErrorBoundary>
          )}

          {/* Main Body */}
          <div className={`flex-1 flex w-full min-w-0 max-w-full relative ${isFullscreen ? 'overflow-hidden' : ''}`}>
            {/* Page Content Viewport - Mobile Size Flow */}
            <main
              id="main-content"
              tabIndex={-1}
              ref={mainScrollRef}
              className={`flex-1 min-w-0 w-full max-w-full bg-[#00040C] focus:outline-none ${
                !hideTopHeader ? 'pt-14' : ''
              } ${isFullscreen ? 'overflow-hidden' : ''}`}
              style={{
                paddingBottom: hideBottomNav
                  ? '0px'
                  : hasNativeAndroidInsets
                  ? '3.5rem'
                  : 'calc(3.5rem + env(safe-area-inset-bottom, 0px))',
              }}
            >
              {isStaticViewportRoute ? (
                <div className="w-full min-w-0 max-w-full bg-[#00040C] flex flex-col">
                  <ErrorBoundary fallbackTitle={tx(language, "Failed to Load Page", "Gagal Memuat Halaman")} resetKey={location.pathname}>
                    {outlet}
                  </ErrorBoundary>
                </div>
              ) : (
                <AnimatePresence
                  mode="wait"
                  initial={false}
                  custom={routeDirection}
                  onExitComplete={scrollToTopImmediate}
                >
                  <motion.div
                    ref={routeMotionRef}
                    key={location.pathname}
                    custom={routeDirection}
                    variants={routeVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    style={isWatchRoute || isFullscreen ? { transform: 'none', willChange: 'auto' } : undefined}
                    onAnimationStart={() => {
                      if (!isWatchRoute && !isFullscreen) {
                        applyEphemeralCompositorHint(routeMotionRef.current);
                      } else {
                        clearEphemeralCompositorHint(routeMotionRef.current);
                      }
                    }}
                    onAnimationComplete={() => clearEphemeralCompositorHint(routeMotionRef.current)}
                    className={`w-full min-w-0 max-w-full bg-[#00040C] flex flex-col ${
                      isFullscreen ? 'h-full overflow-hidden' : ''
                    }`}
                  >
                    <ErrorBoundary fallbackTitle={tx(language, "Failed to Load Page", "Gagal Memuat Halaman")} resetKey={location.pathname}>
                      {outlet}
                    </ErrorBoundary>
                  </motion.div>
                </AnimatePresence>
              )}
            </main>
          </div>

          {/* Stage 13 Persistent Miniplayer */}
          <ErrorBoundary compact fallbackTitle={tx(language, "Miniplayer Error", "Kesalahan Pemutar Mini")} resetKey={location.pathname}>
            <MiniplayerBar />
          </ErrorBoundary>

          {/* Mobile YouTube-style Bottom Navigation Bar */}
          {!hideOuterChrome && (
            <ErrorBoundary compact fallbackTitle={tx(language, "Bottom Navigation Error", "Navigasi Bawah Error")} resetKey={location.pathname}>
              <MobileBottomNav />
            </ErrorBoundary>
          )}

          {/* Mobile Slide-out Drawer */}
          <ErrorBoundary compact fallbackTitle={tx(language, "Drawer Menu Error", "Menu Drawer Error")} resetKey={location.pathname}>
            <MobileDrawer />
          </ErrorBoundary>

          {/* Stage 9 Level-Up & Badge Unlock Celebration Overlay */}
          <ErrorBoundary compact fallbackTitle={tx(language, "Gamification Overlay Error", "Kesalahan Overlay Gamifikasi")} resetKey={location.pathname}>
            <GamificationOverlay />
          </ErrorBoundary>

          {/* Stage 10 Bedtime Mode Global Dimming Overlay */}
          <AnimatePresence>
            {bedtimeActive && (
              <AnimatedFade
                key="bedtime_dim_overlay"
                dataTestId="bedtime_dim_overlay"
                ariaHidden={true}
                className="pointer-events-none fixed inset-0 z-40 bg-amber-950/20"
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {bedtimeActive && !hideOuterChrome && (
              <motion.div
                ref={bedtimePillRef}
                key="bedtime_status_pill"
                initial={appReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: {
                    duration: appReducedMotion ? DURATION_REDUCED : 0.18,
                    ease: EASE_ENTER,
                  },
                }}
                exit={
                  appReducedMotion
                    ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                    : { opacity: 0, scale: 0.96, y: 6, transition: { duration: 0.14, ease: EASE_EXIT } }
                }
                onAnimationStart={() => applyEphemeralCompositorHint(bedtimePillRef.current)}
                onAnimationComplete={() => clearEphemeralCompositorHint(bedtimePillRef.current)}
                className="fixed bottom-20 right-3 z-40"
              >
                <Link
                  to="/wellbeing"
                  data-testid="bedtime_status_pill"
                  data-sfx="navigation"
                  className="kuro-press px-3 py-1.5 rounded-full bg-amber-950/90 border border-amber-500/45 text-amber-200 text-[11px] font-bold flex items-center gap-1.5 shadow-lg"
                >
                  <Moon className="w-3.5 h-3.5 text-amber-300" />
                  <span>{tx(language, "Bedtime Mode", "Mode Tidur")}</span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Centralized SFX Startup Preloading Pill */}
          <SfxLoadingPill />

          {/* Global Settings Bridge: Sleep Timer, Clipboard Auto-Jump, Bedtime Snooze, SW Update, '?' Shortcuts */}
          <GlobalSettingsBridge
            bedtimeSnoozedUntil={bedtimeSnoozedUntil}
            onSnoozeBedtime={(until) => setBedtimeSnoozedUntil(until)}
          />
      </div>

      {/* Centralized SFX Engine Lifecycle & Event Bridge */}
      <SfxLifecycleBridge />

      {/* Stage 13 App Lock PIN / Passkey Protection Overlay */}
      <AppLockOverlay />

      {/* Opening Video Overlay (mounted on top during waiting -> playing -> 450ms fading, unmounts on done) */}
      <ErrorBoundary
        compact
        fallbackTitle={tx(language, "Intro Splash Error", "Kesalahan Layar Pembuka")}
        resetKey={location.pathname}
        onReset={() => {
          try {
            window.AndroidSplash?.abandonIntroAudioFocus?.();
            window.AndroidSplash?.setFullScreen?.(false);
            window.AndroidSplash?.onIntroDone?.();
          } catch {}
          useAppStore.getState().setIntroPhase('done');
        }}
      >
        <IntroSplash />
      </ErrorBoundary>
    </div>
  );
};
