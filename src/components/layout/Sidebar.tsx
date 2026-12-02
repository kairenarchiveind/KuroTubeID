import React, { useMemo, useCallback, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, MessageCircle, ShieldCheck, ShoppingBag, Users, NotebookPen, Tv, Calendar, CalendarHeart, Languages } from 'lucide-react';
import {
  HomeIcon,
  ShortsIcon,
  SubscriptionsIcon,
  HistoryIcon,
  PlaylistIcon,
  WatchLaterIcon,
  LikeIcon,
  WalletIcon,
  SettingsIcon,
  HelpCenterIcon,
  StudioIcon,
} from '../icons/KuroIcons';
import { useAppStore } from '../../store/useAppStore';
import { getTranslation, tx } from '../../i18n';
import { Tooltip } from '../common/Overlays';
import { MascotMenuStage } from '../mascot/MascotMenuStage';
import { authService, AuthUser } from '../../services';

const ZonesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <Compass size={size} className={`${active ? 'text-[#38bdf8]' : 'text-emerald-400'} ${className}`} />
);

const MessagesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <MessageCircle size={size} className={`${active ? 'text-[#38bdf8]' : 'text-rose-400'} ${className}`} />
);

const CirclesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <Users size={size} className={`${active ? 'text-[#38bdf8]' : 'text-violet-400'} ${className}`} />
);

const AdminNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <ShieldCheck size={size} className={`${active ? 'text-[#38bdf8]' : 'text-amber-500'} ${className}`} />
);

const NotesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 20, active = false, className = '' }) => (
  <NotebookPen size={size} className={`${active ? 'text-[#38bdf8]' : 'text-purple-300'} ${className}`} />
);

const ShopNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 20, active = false, className = '' }) => (
  <ShoppingBag size={size} className={`${active ? 'text-[#38bdf8]' : 'text-pink-300'} ${className}`} />
);

const SeriesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <Tv size={size} className={`${active ? 'text-[#38bdf8]' : 'text-amber-400'} ${className}`} />
);

const CalendarNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <Calendar size={size} className={`${active ? 'text-[#38bdf8]' : 'text-cyan-400'} ${className}`} />
);

const ContributionsNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 21, active = false, className = '' }) => (
  <Languages size={size} className={`${active ? 'text-[#38bdf8]' : 'text-pink-400'} ${className}`} />
);

const MemoriesNavIcon: React.FC<{ size?: number; active?: boolean; className?: string }> = ({ size = 20, active = false, className = '' }) => (
  <CalendarHeart size={size} className={`${active ? 'text-[#38bdf8]' : 'text-sky-300'} ${className}`} />
);

export const Sidebar: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSidebarOpen = useAppStore((s) => s.isSidebarOpen);
  const language = useAppStore((s) => s.language);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => setCurrentUser(u));
    return unsub;
  }, []);

  const t = useMemo(() => getTranslation(language), [language]);
  const isEn = language === 'en';

  const mainNavItems = useMemo(
    () => [
      { id: 'home', label: t.nav.home, icon: HomeIcon, path: '/', colorClass: 'text-blue-400' },
      { id: 'series', label: tx(language, "Series & Seasons", "Serial & Season"), icon: SeriesNavIcon, path: '/series', colorClass: 'text-amber-400' },
      { id: 'calendar', label: tx(language, "Release Schedule", "Jadwal Rilis"), icon: CalendarNavIcon, path: '/calendar', colorClass: 'text-cyan-400' },
      { id: 'contributions', label: tx(language, "Track Contributions", "Kontribusi Track"), icon: ContributionsNavIcon, path: '/contributions', colorClass: 'text-pink-400' },
      { id: 'zones', label: tx(language, "Zones & Rankings", "Zona & Ranking"), icon: ZonesNavIcon, path: '/zones', colorClass: 'text-emerald-400' },
      { id: 'circles', label: tx(language, "Community Circles", "Circle Komunitas"), icon: CirclesNavIcon, path: '/circles', colorClass: 'text-violet-400' },
      { id: 'messages', label: tx(language, "Messages", "Pesan"), icon: MessagesNavIcon, path: '/messages', colorClass: 'text-rose-400' },
      { id: 'shorts', label: t.nav.shorts, icon: ShortsIcon, path: '/shorts', colorClass: 'text-orange-400' },
      { id: 'subscriptions', label: t.nav.subscriptions, icon: SubscriptionsIcon, path: '/subscriptions', colorClass: 'text-teal-400' },
    ],
    [t, isEn]
  );

  const libraryNavItems = useMemo(
    () => [
      { id: 'history', label: t.nav.history, icon: HistoryIcon, path: '/history', colorClass: 'text-indigo-400' },
      { id: 'playlists', label: t.nav.playlists, icon: PlaylistIcon, path: '/playlists', colorClass: 'text-lime-400' },
      { id: 'watch-later', label: t.nav.watchLater, icon: WatchLaterIcon, path: '/watch-later', colorClass: 'text-cyan-300' },
      { id: 'liked', label: t.nav.likedVideos, icon: LikeIcon, path: '/liked', colorClass: 'text-fuchsia-400' },
      { id: 'memories', label: tx(language, "Memories", "Kenangan"), icon: MemoriesNavIcon, path: '/memories', colorClass: 'text-sky-300' },
      { id: 'notes', label: tx(language, "My Notes", "Catatan Saya"), icon: NotesNavIcon, path: '/notes', colorClass: 'text-purple-300' },
      { id: 'shop', label: t.nav.shop, icon: ShopNavIcon, path: '/shop', colorClass: 'text-pink-300' },
      { id: 'wallet', label: t.nav.wallet, icon: WalletIcon, path: '/wallet', colorClass: 'text-yellow-400' },
      { id: 'help', label: t.nav.helpCenter, icon: HelpCenterIcon, path: '/help', colorClass: 'text-teal-300' },
    ],
    [t, isEn]
  );

  const devNavItems = useMemo(() => {
    const items: {
      id: string;
      label: string;
      icon: React.FC<any>;
      path: string;
      badge?: string;
      colorClass: string;
    }[] = [
      { id: 'studio', label: 'KuroTube Studio', icon: StudioIcon, path: '/studio', colorClass: 'text-[#38bdf8]' },
    ];
    if (currentUser?.role === 'admin') {
      items.push({
        id: 'admin',
        label: tx(language, "Admin Panel", "Panel Admin"),
        icon: AdminNavIcon,
        path: '/admin',
        badge: 'ADMIN',
        colorClass: 'text-amber-500',
      });
    }
    items.push({ id: 'settings', label: t.common.settings, icon: SettingsIcon, path: '/settings', colorClass: 'text-indigo-300' });
    return items;
  }, [currentUser?.role, t, isEn]);

  const renderNavItem = useCallback(
    (item: {
      id: string;
      label: string;
      icon: React.FC<any>;
      path: string;
      badge?: string;
      colorClass?: string;
    }) => {
      const isActive = location.pathname === item.path;
      const Icon = item.icon;

      const buttonContent = (
        <button
          type="button"
          data-sfx="navigation"
          onClick={() => navigate(item.path)}
          className={`group w-full flex items-center rounded-xl transition-colors duration-150 font-['KuroFont'] outline-none cursor-pointer ${
            isSidebarOpen ? 'px-3 py-2.5 gap-3.5' : 'p-2.5 justify-center'
          } ${
            isActive
              ? 'bg-[#162235] text-[#38bdf8] font-bold border-l-2 border-[#2596be]'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
          }`}
        >
          <div className="shrink-0 transition-transform duration-150 group-hover:scale-110 group-active:scale-95">
            <Icon size={21} active={isActive} className={isActive ? '' : item.colorClass || ''} />
          </div>
          {isSidebarOpen && (
            <div className="flex-1 text-left flex items-center justify-between text-xs sm:text-sm truncate">
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.2 text-[10px] bg-[#f472b6]/20 text-[#f472b6] border border-[#f472b6]/30 rounded-md">
                  {item.badge}
                </span>
              )}
            </div>
          )}
        </button>
      );

      if (!isSidebarOpen) {
        return (
          <Tooltip key={item.id} content={item.label} position="right">
            {buttonContent}
          </Tooltip>
        );
      }

      return <div key={item.id}>{buttonContent}</div>;
    },
    [isSidebarOpen, location.pathname, navigate]
  );

  return (
    <aside
      className={`hidden lg:flex flex-col shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 bg-[#00040C] border-r border-[#242e44]/60 transition-opacity duration-200 select-none z-30 ${
        isSidebarOpen ? 'w-56 p-3' : 'w-[4.5rem] p-2'
      }`}
    >
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
        <div className="space-y-1">{mainNavItems.map(renderNavItem)}</div>

        <div className="h-[1px] bg-[#242e44]/60 my-2" />

        {isSidebarOpen && (
          <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-['KuroFont']">
            {t.nav.profile}
          </div>
        )}
        <div className="space-y-1">{libraryNavItems.map(renderNavItem)}</div>

        <div className="h-[1px] bg-[#242e44]/60 my-2" />

        {isSidebarOpen && (
          <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-['KuroFont']">
            {tx(language, "System", "Sistem")}
          </div>
        )}
        <div className="space-y-1">{devNavItems.map(renderNavItem)}</div>

        {isSidebarOpen && (
          <div className="pt-2">
            <MascotMenuStage compact={true} />
          </div>
        )}
      </div>
    </aside>
  );
});
Sidebar.displayName = 'Sidebar';
