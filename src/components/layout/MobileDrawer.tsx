import React, { useMemo, useCallback, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, MessageCircle, ShieldCheck, ShoppingBag, Users, NotebookPen, Tv, Calendar, CalendarHeart, Languages } from 'lucide-react';
import { Drawer } from '../common/Overlays';
import { KuroLogo } from '../mascot/KuroLogo';
import { MascotMenuStage } from '../mascot/MascotMenuStage';
import {
  HomeIcon,
  ShortsIcon,
  SubscriptionsIcon,
  NotificationsIcon,
  HistoryIcon,
  PlaylistIcon,
  WatchLaterIcon,
  LikeIcon,
  WalletIcon,
  HelpCenterIcon,
  SettingsIcon,
  StudioIcon,
} from '../icons/KuroIcons';
import { Avatar } from '../common/Displays';
import { useAppStore } from '../../store/useAppStore';
import { getTranslation, tx } from '../../i18n';
import { authService, AuthUser } from '../../services';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { subscribeNotificationsForUser } from '../../services/videoService';
import { subscribeTotalUnreadDms } from '../../services/socialService';
import { NotificationItem } from '../../types';

const ZonesDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <Compass size={size} className={`${active ? 'text-[#38bdf8]' : 'text-emerald-400'} ${className}`} />;

const MessagesDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <MessageCircle size={size} className={`${active ? 'text-[#38bdf8]' : 'text-rose-400'} ${className}`} />;

const CirclesDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <Users size={size} className={`${active ? 'text-[#38bdf8]' : 'text-violet-400'} ${className}`} />;

const AdminDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 18,
  active = false,
  className = '',
}) => <ShieldCheck size={size} className={`${active ? 'text-[#38bdf8]' : 'text-amber-500'} ${className}`} />;

const SeriesDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <Tv size={size} className={`${active ? 'text-[#38bdf8]' : 'text-amber-400'} ${className}`} />;

const CalendarDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <Calendar size={size} className={`${active ? 'text-[#38bdf8]' : 'text-cyan-400'} ${className}`} />;

const ContributionsDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <Languages size={size} className={`${active ? 'text-[#38bdf8]' : 'text-pink-400'} ${className}`} />;

const MemoriesDrawerIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({
  size = 19,
  active = false,
  className = '',
}) => <CalendarHeart size={size} className={`${active ? 'text-[#38bdf8]' : 'text-sky-300'} ${className}`} />;

export const MobileDrawer: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const location = useLocation();

  const isMobileDrawerOpen = useAppStore((s) => s.isMobileDrawerOpen);
  const setMobileDrawerOpen = useAppStore((s) => s.setMobileDrawerOpen);
  const isIntroPlaying = useAppStore((s) => s.isIntroPlaying);
  const language = useAppStore((s) => s.language);
  const notifications = useAppStore((s) => s.notifications);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [dbNotifications, setDbNotifications] = useState<NotificationItem[]>([]);
  const [unreadDmCount, setUnreadDmCount] = useState(0);

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => setCurrentUser(u));
    return unsub;
  }, []);

  useEffect(() => {
    if (!currentUser?.id) {
      setDbNotifications([]);
      setUnreadDmCount(0);
      return;
    }
    const unsubNotif = subscribeNotificationsForUser(currentUser.id, setDbNotifications);
    const unsubDm = subscribeTotalUnreadDms(currentUser.id, setUnreadDmCount);
    return () => {
      unsubNotif();
      unsubDm();
    };
  }, [currentUser?.id]);

  const resolvedAvatar = useMediaUrl(currentUser?.avatarUrl);
  const t = useMemo(() => getTranslation(language), [language]);

  const unreadCount = useMemo(() => {
    const storeUnread = Array.isArray(notifications) ? notifications.filter((n) => !n.read).length : 0;
    const dbUnread = dbNotifications.filter((n) => !n.read).length;
    return storeUnread + dbUnread;
  }, [notifications, dbNotifications]);

  const isEn = language === 'en';
  const mainLinks = useMemo(
    () => [
      { label: t.nav.home, icon: HomeIcon, path: '/', colorClass: 'text-blue-400' },
      { label: tx(language, "Series & Seasons", "Serial & Season"), icon: SeriesDrawerIcon, path: '/series', colorClass: 'text-amber-400' },
      { label: tx(language, "Release Schedule", "Jadwal Rilis"), icon: CalendarDrawerIcon, path: '/calendar', colorClass: 'text-cyan-400' },
      { label: tx(language, "Track Contributions", "Kontribusi Track"), icon: ContributionsDrawerIcon, path: '/contributions', colorClass: 'text-pink-400' },
      { label: tx(language, "Zones & Rankings", "Zona & Ranking"), icon: ZonesDrawerIcon, path: '/zones', colorClass: 'text-emerald-400' },
      { label: tx(language, "Community Circles", "Circle Komunitas"), icon: CirclesDrawerIcon, path: '/circles', colorClass: 'text-violet-400' },
      { label: tx(language, "Messages", "Pesan"), icon: MessagesDrawerIcon, path: '/messages', badge: unreadDmCount, colorClass: 'text-rose-400' },
      { label: t.nav.shorts, icon: ShortsIcon, path: '/shorts', colorClass: 'text-orange-400' },
      { label: t.nav.subscriptions, icon: SubscriptionsIcon, path: '/subscriptions', colorClass: 'text-teal-400' },
      { label: t.common.notifications, icon: NotificationsIcon, path: '/notifications', badge: unreadCount, colorClass: 'text-yellow-300' },
    ],
    [t, isEn, unreadCount, unreadDmCount]
  );

  const libraryLinks = useMemo(
    () => [
      { label: t.nav.history, icon: HistoryIcon, path: '/history', colorClass: 'text-indigo-400' },
      { label: t.nav.playlists, icon: PlaylistIcon, path: '/playlists', colorClass: 'text-lime-400' },
      { label: t.nav.watchLater, icon: WatchLaterIcon, path: '/watch-later', colorClass: 'text-cyan-300' },
      { label: t.nav.likedVideos, icon: LikeIcon, path: '/liked', colorClass: 'text-fuchsia-400' },
      { label: tx(language, "On This Day Memories", "Kenangan Pada Hari Ini"), icon: MemoriesDrawerIcon, path: '/memories', colorClass: 'text-sky-300' },
    ],
    [t, isEn]
  );

  const handleClose = useCallback(() => setMobileDrawerOpen(false), [setMobileDrawerOpen]);

  const handleNavigate = useCallback(
    (path: string) => {
      setMobileDrawerOpen(false);
      navigate(path);
    },
    [setMobileDrawerOpen, navigate]
  );

  const iconMotionClass = 'transition-transform duration-150 group-hover:scale-110 group-active:scale-95';

  return (
    <Drawer
      isOpen={isMobileDrawerOpen}
      onClose={handleClose}
      title={<KuroLogo mascotSize={30} />}
      position="left"
      preloadWhenIdle={!isIntroPlaying}
    >
      <div
        style={{ backgroundColor: '#0e121a' }}
        className="flex flex-col gap-3 font-['KuroFont'] text-slate-100 select-none pb-4"
      >
        {/* 1. User Profile Card */}
        <div className="p-3 rounded-2xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-3">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate(currentUser ? '/profile' : '/login')}
            className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
          >
            <Avatar
              src={currentUser ? (resolvedAvatar || currentUser.avatarUrl) : undefined}
              fallbackText={currentUser ? (currentUser.displayName || 'KU').slice(0, 2).toUpperCase() : 'KU'}
              size="md"
              online={!!currentUser}
            />
            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-sm font-bold text-white leading-tight break-words">
                {currentUser ? currentUser.displayName : (tx(language, "Guest", "Tamu (Guest)"))}
              </span>
              <span className="text-[11px] text-slate-400 mt-0.5 break-words">
                {currentUser ? `@${currentUser.username}` : (tx(language, "Guest Mode", "Mode Tanpa Akun"))}
              </span>
            </div>
          </button>
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate(currentUser ? '/profile' : '/login')}
            className="kuro-press min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold bg-[#183148] text-[#38bdf8] border border-[#2596be] hover:bg-[#1f405e] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            {currentUser ? t.common.profile : t.common.login}
          </button>
        </div>

        {/* 2. Interactive Mascot Stage */}
        <MascotMenuStage disableIdleFloat={true} />

        {/* 3. Section 1: Main Navigation */}
        <div className="flex flex-col gap-1">
          <div className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            {tx(language, "Main Navigation", "Navigasi Utama")}
          </div>
          {mainLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.path === '/zones'
                ? location.pathname.startsWith('/zones')
                : location.pathname === link.path;
            return (
              <button
                key={link.path}
                type="button"
                data-sfx="navigation"
                onClick={() => handleNavigate(link.path)}
                className={`group w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                    : 'bg-[#0e121a] text-slate-200 font-semibold hover:text-white hover:bg-[#141a26]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    size={19}
                    active={isActive}
                    className={`${isActive ? '' : link.colorClass} ${iconMotionClass}`}
                  />
                  <span>{link.label}</span>
                </div>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#f472b6] text-white shrink-0">
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="h-[1px] bg-[#242e44] my-1" />

        {/* 4. Section 2: Your Library */}
        <div className="flex flex-col gap-1">
          <div className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            {tx(language, "Your Collection", "Koleksi Anda")}
          </div>
          {libraryLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                type="button"
                data-sfx="navigation"
                onClick={() => handleNavigate(link.path)}
                className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                    : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
                }`}
              >
                <Icon
                  size={18}
                  active={isActive}
                  className={`${isActive ? '' : link.colorClass} ${iconMotionClass}`}
                />
                <span>{link.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/shop')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/shop'
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <ShoppingBag
              size={18}
              className={`${location.pathname === '/shop' ? 'text-[#38bdf8]' : 'text-pink-300'} ${iconMotionClass}`}
            />
            <span>{t.nav.shop}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/wallet')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/wallet'
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <WalletIcon
              size={18}
              active={location.pathname === '/wallet'}
              className={`${location.pathname === '/wallet' ? '' : 'text-yellow-400'} ${iconMotionClass}`}
            />
            <span>{t.nav.wallet}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/notes')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/notes' || location.pathname.startsWith('/notes/')
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <NotebookPen
              size={18}
              className={`${
                location.pathname === '/notes' || location.pathname.startsWith('/notes/')
                  ? 'text-[#38bdf8]'
                  : 'text-purple-300'
              } ${iconMotionClass}`}
            />
            <span>{tx(language, "My Notes", "Catatan Saya")}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/help')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/help'
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <HelpCenterIcon
              size={18}
              active={location.pathname === '/help'}
              className={`${location.pathname === '/help' ? '' : 'text-teal-300'} ${iconMotionClass}`}
            />
            <span>{t.nav.helpCenter}</span>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/studio')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/studio'
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <StudioIcon
              size={18}
              active={location.pathname === '/studio'}
              className={`${location.pathname === '/studio' ? '' : 'text-[#38bdf8]'} ${iconMotionClass}`}
            />
            <span>KuroTube Studio</span>
          </button>

          {currentUser?.role === 'admin' && (
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => handleNavigate('/admin')}
              className={`group w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left kuro-press transition-colors duration-150 cursor-pointer ${
                location.pathname === '/admin'
                  ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                  : 'bg-[#0e121a] text-amber-300 hover:text-white hover:bg-[#141a26]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <AdminDrawerIcon
                  size={18}
                  active={location.pathname === '/admin'}
                  className={iconMotionClass}
                />
                <span>{tx(language, "Admin Panel", "Panel Admin")}</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                ADMIN
              </span>
            </button>
          )}

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => handleNavigate('/settings')}
            className={`group w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-left kuro-press transition-colors duration-150 cursor-pointer ${
              location.pathname === '/settings'
                ? 'bg-[#152438] text-[#38bdf8] font-bold border-l-2 border-[#38bdf8]'
                : 'bg-[#0e121a] text-slate-300 font-medium hover:text-white hover:bg-[#141a26]'
            }`}
          >
            <SettingsIcon
              size={18}
              active={location.pathname === '/settings'}
              className={`${location.pathname === '/settings' ? '' : 'text-indigo-300'} ${iconMotionClass}`}
            />
            <span>{t.common.settings}</span>
          </button>
        </div>
      </div>
    </Drawer>
  );
});
MobileDrawer.displayName = 'MobileDrawer';
