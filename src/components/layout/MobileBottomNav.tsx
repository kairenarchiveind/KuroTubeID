import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { useAppReducedMotion } from '../../config/transitions';
import { NavTabId } from '../../types';
import { useT } from '../../i18n';

const FALLBACK_AVATAR = './thumbnails/avatar_crest.jpg';

const NAV_SLIDE_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const INDICATOR_SLIDE_MS = 240;
const REDUCED_FADE_MS = 100;

export const MobileBottomNav: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const userAvatar = useAppStore((s) => s.user?.avatar);
  const isFullscreen = useAppStore((s) => s.isFullscreen);
  const isMobileDrawerOpen = useAppStore((s) => s.isMobileDrawerOpen);
  const setMobileDrawerOpen = useAppStore((s) => s.setMobileDrawerOpen);
  const reducedMotion = useAppReducedMotion();
  const { language, t } = useT();

  // Optimistic clicked path lets the bottom bar indicator start sliding immediately on tap (frame 0)
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [isIndicatorMoving, setIsIndicatorMoving] = useState(false);

  const indicatorCarrierRef = useRef<HTMLDivElement | null>(null);
  const lastValidIndexRef = useRef<number>(0);
  const prevResolvedIndexRef = useRef<number>(-1);
  const indicatorTimerRef = useRef<number | null>(null);

  const isLoginRoute = location.pathname === '/login';

  useEffect(() => {
    setPendingPath(null);
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (indicatorTimerRef.current !== null) {
        window.clearTimeout(indicatorTimerRef.current);
      }
    };
  }, []);

  const tabs = useMemo(
    () => [
      {
        id: 'home' as NavTabId,
        label: t('Home', 'Beranda'),
        path: '/',
        renderIcon: (active: boolean) => (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill={active ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={active ? '2.4' : '2'}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V14H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
              fill={active ? 'currentColor' : 'none'}
            />
          </svg>
        ),
      },
      {
        id: 'shorts' as NavTabId,
        label: 'Shorts',
        path: '/shorts',
        renderIcon: (active: boolean) => (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={active ? '2.4' : '2'}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="3" width="12" height="18" rx="3" fill={active ? 'currentColor' : 'none'} />
            <polygon points="10 9.5 15.5 12.5 10 15.5 10 9.5" fill={active ? '#00040C' : 'currentColor'} stroke="none" />
          </svg>
        ),
      },
      {
        id: 'subscriptions' as NavTabId,
        label: t('Follow', 'Mengikuti'),
        path: '/subscriptions',
        renderIcon: (active: boolean) => (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill={active ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={active ? '2.4' : '2'}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6H20" />
            <path d="M6 3H18" />
            <rect x="3" y="9" width="18" height="12" rx="2" fill={active ? 'currentColor' : 'none'} />
            <polygon points="10 12 15 15 10 18 10 12" fill={active ? '#00040C' : 'currentColor'} />
          </svg>
        ),
      },
      {
        id: 'profile' as NavTabId,
        label: t('Profile', 'Profil'),
        path: '/profile',
        renderIcon: (active: boolean) => (
          <div
            className={`w-6 h-6 rounded-full p-[1.5px] flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active ? 'ring-2 ring-white' : 'ring-1 ring-slate-600'
            }`}
          >
            <img
              src={userAvatar || FALLBACK_AVATAR}
              alt={t('Profile', 'Profil')}
              loading="eager"
              decoding="sync"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        ),
      },
    ],
    [userAvatar, language]
  );

  const effectivePath = pendingPath ?? location.pathname;

  const activeIndex = tabs.findIndex(
    (tab) =>
      effectivePath === tab.path ||
      (tab.id === 'profile' &&
        (effectivePath.startsWith('/profile') ||
          effectivePath.startsWith('/channel') ||
          effectivePath.startsWith('/@')))
  );

  const hasActiveTab = activeIndex >= 0;
  if (hasActiveTab) {
    lastValidIndexRef.current = activeIndex;
  }
  const resolvedIndex = hasActiveTab ? activeIndex : lastValidIndexRef.current;

  const wasActivePreviously = prevResolvedIndexRef.current >= 0;
  const shouldSlide =
    !reducedMotion && hasActiveTab && wasActivePreviously && prevResolvedIndexRef.current !== activeIndex;

  useEffect(() => {
    const prevIdx = prevResolvedIndexRef.current;
    prevResolvedIndexRef.current = activeIndex;

    if (!reducedMotion && activeIndex >= 0 && prevIdx >= 0 && prevIdx !== activeIndex) {
      setIsIndicatorMoving(true);
      if (indicatorTimerRef.current !== null) {
        window.clearTimeout(indicatorTimerRef.current);
      }
      indicatorTimerRef.current = window.setTimeout(() => {
        setIsIndicatorMoving(false);
        indicatorTimerRef.current = null;
      }, INDICATOR_SLIDE_MS + 20);
    } else if (activeIndex < 0 || reducedMotion) {
      setIsIndicatorMoving(false);
    }
  }, [activeIndex, reducedMotion]);

  if (isFullscreen || isLoginRoute) {
    return null;
  }

  const indicatorTransition = reducedMotion
    ? `opacity ${REDUCED_FADE_MS}ms ease-out`
    : shouldSlide || isIndicatorMoving
    ? `transform ${INDICATOR_SLIDE_MS}ms ${NAV_SLIDE_EASING}, opacity 160ms ease-out`
    : 'opacity 160ms ease-out';

  const hasNativeAndroidInsets =
    typeof window !== 'undefined' && Boolean(window.AndroidSplash?.isAvailable?.());
  const bottomSafeInset = hasNativeAndroidInsets ? '0px' : 'env(safe-area-inset-bottom, 0px)';

  return (
    <nav
      data-testid="bottom_nav_bar"
      data-active-index={activeIndex}
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#00040C] border-t border-[#1a2130] px-2 select-none font-['KuroFont']"
      style={{
        height: hasNativeAndroidInsets ? '3.5rem' : 'calc(3.5rem + env(safe-area-inset-bottom, 0px))',
        paddingBottom: bottomSafeInset,
        contain: 'layout style paint',
        transform: 'translateZ(0)',
      }}
    >
      <div className="relative w-full h-full flex items-center">
        {/* Single shared GPU-composited sliding indicator bar across the 4 footer tabs */}
        <div
          aria-hidden="true"
          data-testid="bottom_nav_indicator_track"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] overflow-hidden"
        >
          <div
            ref={indicatorCarrierRef}
            data-testid="bottom_nav_active_indicator"
            onTransitionEnd={(e) => {
              if (e.target === indicatorCarrierRef.current && e.propertyName === 'transform') {
                if (indicatorTimerRef.current !== null) {
                  window.clearTimeout(indicatorTimerRef.current);
                  indicatorTimerRef.current = null;
                }
                setIsIndicatorMoving(false);
              }
            }}
            style={{
              width: `${100 / tabs.length}%`,
              transform: `translate3d(${resolvedIndex * 100}%, 0, 0)`,
              opacity: hasActiveTab ? 1 : 0,
              transition: indicatorTransition,
              willChange: isIndicatorMoving ? 'transform' : 'auto',
              backfaceVisibility: 'hidden',
            }}
            className="h-full flex justify-center"
          >
            <span
              style={{
                transform: isIndicatorMoving && !reducedMotion ? 'scaleX(1.16)' : 'scaleX(1)',
                transition: reducedMotion ? 'none' : `transform ${INDICATOR_SLIDE_MS}ms ${NAV_SLIDE_EASING}`,
              }}
              className="w-9 h-[3px] rounded-full bg-white origin-center"
            />
          </div>
        </div>

        {tabs.map((tab, idx) => {
          const isActive = idx === activeIndex;

          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`bottom_nav_tab_${tab.id}`}
              data-active={isActive ? 'true' : 'false'}
              data-sfx="navigation"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                if (isMobileDrawerOpen) {
                  setMobileDrawerOpen(false);
                }
                if (typeof document !== 'undefined' && document.body.style.overflow !== '') {
                  document.body.style.overflow = '';
                }
                if (location.pathname === tab.path) {
                  setPendingPath(null);
                  window.dispatchEvent(new CustomEvent('kurotube:scroll-to-top'));
                } else {
                  setPendingPath(tab.path);
                  navigate(tab.path);
                }
              }}
              className="kuro-press flex-1 h-full flex flex-col items-center justify-center py-1 gap-0.5 relative group outline-none focus:outline-none select-none cursor-pointer [-webkit-tap-highlight-color:transparent]"
              aria-label={tab.label}
            >
              <div
                style={{
                  transform: reducedMotion
                    ? 'translate3d(0, 0, 0)'
                    : isActive
                    ? 'translate3d(0, -1px, 0) scale(1.06)'
                    : 'translate3d(0, 0, 0) scale(1)',
                  transition: reducedMotion
                    ? 'color 100ms ease-out'
                    : `transform 200ms ${NAV_SLIDE_EASING}, color 150ms ease-out`,
                }}
                className={`relative flex items-center justify-center h-6 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              >
                {tab.renderIcon(isActive)}
              </div>
              <span
                style={{
                  transform: reducedMotion
                    ? 'translate3d(0, 0, 0)'
                    : isActive
                    ? 'translate3d(0, 0, 0) scale(1.02)'
                    : 'translate3d(0, 0, 0) scale(1)',
                  transition: reducedMotion
                    ? 'color 100ms ease-out'
                    : `transform 200ms ${NAV_SLIDE_EASING}, color 150ms ease-out`,
                }}
                className={`text-[10px] leading-none text-center ${
                  isActive ? 'text-white font-bold' : 'text-slate-400 font-semibold group-hover:text-slate-200'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
});
MobileBottomNav.displayName = 'MobileBottomNav';
