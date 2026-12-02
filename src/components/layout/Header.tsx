import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, EyeOff, Flame, MessageCircle, Search as SearchLucide, ShieldAlert, X } from 'lucide-react';
import { KuroLogo } from '../mascot/KuroLogo';
import { TakoMascot } from '../mascot/TakoMascot';
import {
  exitIncognito,
  getIncognitoLimitations,
  isIncognitoActive,
  subscribeIncognito,
} from '../../services/privacyVaultService';
import {
  SearchIcon,
  NotificationsIcon,
  MicIcon,
} from '../icons/KuroIcons';
import { IconButton } from '../common/Button';
import { Avatar } from '../common/Displays';
import { ProfileMenu } from './ProfileMenu';
import { VoiceListeningIndicator, VoiceListeningBeacon } from '../common/VoiceListeningIndicator';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { getTranslation, tx } from '../../i18n';
import { useVoiceSearch } from '../../hooks/useVoiceSearch';
import { useDebounce } from '../../hooks/useDebounce';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import { authService, AuthUser } from '../../services';
import { NotificationItem, SearchHistoryDoc } from '../../types';
import {
  addSearchHistory,
  getSearchHistory,
  getSearchSuggestions,
  getTrendingSearches,
  removeSearchHistoryItem,
  subscribeNotificationsForUser,
} from '../../services/videoService';
import { subscribeTotalUnreadDms } from '../../services/socialService';
import {
  EASE_ENTER,
  EASE_EXIT,
  DURATION_MODAL,
  DURATION_REDUCED,
  DURATION_SHEET,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  useAppReducedMotion,
} from '../../config/transitions';

export const Header: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const location = useLocation();

  const language = useAppStore((s) => s.language);
  const notifications = useAppStore((s) => s.notifications);
  const setMobileDrawerOpen = useAppStore((s) => s.setMobileDrawerOpen);
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const addToast = useToastStore((s) => s.addToast);
  const reducedMotion = useAppReducedMotion();
  const searchBarRef = useRef<HTMLDivElement | null>(null);
  const searchBackdropRef = useRef<HTMLDivElement | null>(null);

  const t = useMemo(() => getTranslation(language), [language]);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [dbNotifications, setDbNotifications] = useState<NotificationItem[]>([]);
  const [unreadDmCount, setUnreadDmCount] = useState(0);
  const [mobileSearchActive, setMobileSearchActive] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryDoc[]>([]);
  const [trendingSearches, setTrendingSearches] = useState<string[]>([]);
  const debouncedQuery = useDebounce(searchQuery, 200);
  const [incognitoActive, setIncognitoActive] = useState(() => isIncognitoActive());
  const [incognitoPopoverOpen, setIncognitoPopoverOpen] = useState(false);

  useEffect(() => {
    setIncognitoActive(isIncognitoActive());
    return subscribeIncognito(() => {
      const next = isIncognitoActive();
      setIncognitoActive(next);
      if (!next) setIncognitoPopoverOpen(false);
    });
  }, []);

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

  const unreadCount = useMemo(() => {
    const storeUnread = notifications.filter((n) => !n.read).length;
    const dbUnread = dbNotifications.filter((n) => !n.read).length;
    return storeUnread + dbUnread;
  }, [notifications, dbNotifications]);

  // Refresh history & trending when search UI opens
  useEffect(() => {
    if (!mobileSearchActive) return;
    let active = true;
    Promise.all([
      getSearchHistory(currentUser?.id),
      getTrendingSearches(),
    ]).then(([hist, trend]) => {
      if (!active) return;
      setSearchHistory(hist);
      setTrendingSearches(trend);
    });
    return () => {
      active = false;
    };
  }, [mobileSearchActive, currentUser?.id]);

  // Debounced search suggestions
  useEffect(() => {
    let active = true;
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }
    getSearchSuggestions(debouncedQuery).then((res) => {
      if (active) setSuggestions(res);
    });
    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  const executeSearch = useCallback(
    async (rawQuery: string) => {
      const q = rawQuery.trim();
      if (!q) return;
      setSearchQuery(q);
      setMobileSearchActive(false);
      await addSearchHistory(q).catch(() => {});
      navigate(`/search?q=${encodeURIComponent(q)}`);
    },
    [navigate, setSearchQuery]
  );

  const handleRemoveHistory = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      await removeSearchHistoryItem(id).catch(() => {});
      setSearchHistory((prev) => prev.filter((item) => item.id !== id));
    },
    []
  );

  const {
    isListening: isVoiceListening,
    audioLevel: voiceAudioLevel,
    audioBands: voiceAudioBands,
    stopListening: stopVoiceSearch,
    toggleListening: toggleVoiceSearch,
  } = useVoiceSearch({
    language,
    onTranscript: useCallback(
      (text: string) => {
        setSearchQuery(text);
        if (text.trim()) {
          executeSearch(text);
        }
      },
      [setSearchQuery, executeSearch]
    ),
    onError: useCallback(
      (code: string) => {
        if (code === 'permission_denied') {
          addToast(t.header.voiceSearchPermissionDenied, 'error');
        } else if (code === 'unavailable') {
          addToast(t.header.voiceSearchUnavailable, 'info');
        } else if (code !== 'aborted') {
          addToast(t.header.voiceSearchNoMatch, 'info');
        }
      },
      [addToast, t]
    ),
  });

  const handleCloseMobileSearch = useCallback(() => {
    stopVoiceSearch();
    setMobileSearchActive(false);
  }, [stopVoiceSearch]);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      stopVoiceSearch();
      if (searchQuery.trim()) {
        executeSearch(searchQuery);
      }
    },
    [stopVoiceSearch, searchQuery, executeSearch]
  );

  const renderSearchDropdownContent = () => (
    <div className="p-3 space-y-3 max-h-[65vh] overflow-y-auto">
      {debouncedQuery.trim() && suggestions.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
            {tx(language, "Search Suggestions", "Saran Pencarian")}
          </p>
          <div className="space-y-0.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                data-sfx="navigation"
                onMouseDown={(e) => {
                  e.preventDefault();
                  executeSearch(s);
                }}
                onClick={() => executeSearch(s)}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-[#1a2234] text-left text-xs text-slate-200 transition-colors cursor-pointer"
              >
                <SearchLucide className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <span className="truncate">{s}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {searchHistory.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
            {tx(language, "Search History", "Riwayat Pencarian")}
          </p>
          <div className="space-y-0.5">
            {searchHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                data-sfx="navigation"
                onMouseDown={(e) => {
                  e.preventDefault();
                  executeSearch(item.query);
                }}
                onClick={() => executeSearch(item.query)}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl hover:bg-[#1a2234] text-xs text-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{item.query}</span>
                </div>
                <button
                  type="button"
                  data-sfx="cancel"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => handleRemoveHistory(e, item.id)}
                  className="p-1 text-slate-500 hover:text-rose-400 rounded-lg cursor-pointer"
                  aria-label={tx(language, "Remove history", "Hapus riwayat")}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {trendingSearches.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1 flex items-center gap-1.5">
            <Flame className="w-3 h-3 text-[#f472b6]" />
            {tx(language, "Trending Searches", "Pencarian Populer")}
          </p>
          <div className="flex flex-wrap gap-1.5 px-1">
            {trendingSearches.map((phrase) => (
              <button
                key={phrase}
                type="button"
                data-sfx="navigation"
                onMouseDown={(e) => {
                  e.preventDefault();
                  executeSearch(phrase);
                }}
                onClick={() => executeSearch(phrase)}
                className="px-3 py-1.5 rounded-full bg-[#1a2234] hover:bg-[#2596be]/25 border border-[#242e44] hover:border-[#38bdf8]/50 text-[11px] font-semibold text-slate-200 transition-colors cursor-pointer text-left max-w-full truncate"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Animated Mobile Search Overlay */}
      <AnimatePresence>
        {mobileSearchActive && (
          <>
            <motion.div
              ref={searchBackdropRef}
              key="search-backdrop"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: reducedMotion ? DURATION_REDUCED : DURATION_MODAL, ease: EASE_ENTER },
              }}
              exit={{
                opacity: 0,
                transition: { duration: reducedMotion ? DURATION_REDUCED : 0.16, ease: EASE_EXIT },
              }}
              data-sfx="cancel"
              onAnimationStart={() => applyEphemeralCompositorHint(searchBackdropRef.current)}
              onAnimationComplete={() => clearEphemeralCompositorHint(searchBackdropRef.current)}
              onClick={handleCloseMobileSearch}
              className="fixed inset-0 top-14 sm:top-16 z-40 bg-black/78"
            />

            <motion.div
              ref={searchBarRef}
              key="search-slide-bar"
              initial={reducedMotion ? { opacity: 0 } : { y: -24, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: reducedMotion ? DURATION_REDUCED : DURATION_SHEET, ease: EASE_ENTER },
              }}
              exit={
                reducedMotion
                  ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                  : { y: -20, opacity: 0, transition: { duration: 0.17, ease: EASE_EXIT } }
              }
              onAnimationStart={() => applyEphemeralCompositorHint(searchBarRef.current)}
              onAnimationComplete={() => clearEphemeralCompositorHint(searchBarRef.current)}
              className="fixed top-0 left-0 right-0 z-50 bg-[#00040C] border-b border-[#242e44] shadow-2xl font-['KuroFont']"
            >
              <div className="h-14 sm:h-16 px-2 sm:px-4 flex items-center gap-2">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={handleCloseMobileSearch}
                  className="kuro-press p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
                  aria-label={tx(language, "Back from search", "Kembali dari pencarian")}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </button>

                <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center min-w-0">
                  <div
                    className={`relative flex items-center gap-1.5 w-full rounded-full py-1.5 px-3 border transition-colors duration-150 ${
                      isVoiceListening
                        ? 'bg-[#162136] border-[#38bdf8] ring-2 ring-[#38bdf8]/35'
                        : 'bg-[#141824] border-[#242e44] focus-within:border-[#2596be] focus-within:ring-2 focus-within:ring-[#2596be]/30'
                    }`}
                  >
                    <span className="text-slate-400 shrink-0 flex items-center">
                      {isVoiceListening ? <VoiceListeningBeacon audioLevel={voiceAudioLevel} /> : <SearchIcon size={16} />}
                    </span>
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isVoiceListening ? t.header.voiceListeningPlaceholder : t.common.searchPlaceholder}
                      aria-label={t.header.searchAria}
                      className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                    />
                    <AnimatePresence>
                      {isVoiceListening && (
                        <VoiceListeningIndicator
                          label={t.header.voiceListening}
                          stopLabel={t.header.voiceSearchStop}
                          audioLevel={voiceAudioLevel}
                          audioBands={voiceAudioBands}
                          compact={true}
                          onStop={stopVoiceSearch}
                        />
                      )}
                    </AnimatePresence>
                    {searchQuery && (
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setSearchQuery('')}
                        aria-label={tx(language, "Clear search", "Hapus pencarian")}
                        className="p-1 text-slate-400 hover:text-white shrink-0"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    )}
                  </div>
                </form>

                <div className="relative shrink-0 flex items-center justify-center">
                  <IconButton
                    aria-label={isVoiceListening ? t.header.voiceSearchStop : t.header.voiceSearchStart}
                    aria-pressed={isVoiceListening}
                    data-sfx={isVoiceListening ? 'toggleOff' : 'toggleOn'}
                    size="sm"
                    onClick={toggleVoiceSearch}
                    className={`relative z-10 shrink-0 transition-opacity duration-150 ${
                      isVoiceListening
                        ? '!bg-[#162136] border border-[#38bdf8] !text-[#38bdf8]'
                        : ''
                    }`}
                  >
                    <MicIcon size={18} active={isVoiceListening} />
                  </IconButton>
                </div>
              </div>

              <div className="border-t border-[#242e44]/70 bg-[#0d121d]">
                {renderSearchDropdownContent()}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header
        style={{
          contain: 'layout style',
          transform: 'translateZ(0)',
        }}
        className="fixed top-0 left-0 right-0 z-30 w-full h-14 bg-[#00040C] border-b border-[#242e44] px-2.5 flex items-center justify-between gap-1 font-['KuroFont'] select-none isolate"
      >
        {/* Left: Menu Trigger + KuroTube Brand Logo */}
        <div className="flex items-center gap-1 min-w-0 shrink">
          <button
            type="button"
            data-sfx="confirm"
            onClick={() => setMobileDrawerOpen(true)}
            className="kuro-press p-2 -ml-1 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer"
            aria-label={tx(language, "Open Navigation Drawer", "Buka Menu Drawer")}
            title={tx(language, "Navigation Drawer", "Menu Drawer")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => {
              setIsProfileMenuOpen(false);
              setMobileSearchActive(false);
              setMobileDrawerOpen(false);
              if (location.pathname === '/') {
                window.dispatchEvent(new CustomEvent('kurotube:scroll-to-top'));
              } else {
                navigate('/');
              }
            }}
            aria-label={tx(language, "KuroTube Home", "Beranda KuroTube")}
            className="kuro-press cursor-pointer shrink-0 flex items-center min-h-[44px]"
          >
            <KuroLogo mascotSize={32} />
          </button>
        </div>

        {/* Right: Mobile Actions */}
        <div className="flex items-center gap-1 shrink-0">
          {incognitoActive && (
            <div className="relative">
              <button
                type="button"
                data-sfx="regular"
                data-testid="header_incognito_pill"
                onClick={() => setIncognitoPopoverOpen((o) => !o)}
                className="kuro-press inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900 border border-[#38bdf8]/50 text-[#7dd3fc] text-[10px] font-black cursor-pointer"
                aria-label={tx(language, "Incognito Mode Status", "Status Mode Samaran")}
              >
                <TakoMascot size={18} outfitId="surfer_wave" ignoreGlobalMood hideDialogueAndEmojis />
                <EyeOff className="w-3 h-3 shrink-0" />
                <span className="hidden xs:inline">{tx(language, "Incognito", "Samaran")}</span>
              </button>

              {incognitoPopoverOpen && (
                <div
                  data-testid="header_incognito_popover"
                  className="absolute right-0 top-11 w-72 rounded-2xl bg-[#0e1526] border border-[#38bdf8]/40 shadow-2xl p-3.5 space-y-2.5 z-50 text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-[#38bdf8] inline-flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{tx(language, "Incognito Mode Active", "Mode Samaran Aktif")}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setIncognitoPopoverOpen(false)}
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                      aria-label={tx(language, "Close incognito info", "Tutup info samaran")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-300 leading-relaxed">
                    {getIncognitoLimitations(language).map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    data-sfx="toggleOff"
                    data-testid="header_exit_incognito_btn"
                    onClick={() => {
                      exitIncognito();
                      setIncognitoPopoverOpen(false);
                      addToast(tx(language, "Exited Incognito Mode", "Keluar dari Mode Samaran"), 'info');
                    }}
                    className="w-full min-h-[38px] rounded-xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-700/60 text-rose-200 text-xs font-bold cursor-pointer"
                  >
                    {tx(language, "Exit Incognito Mode", "Keluar Mode Samaran")}
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            data-sfx="navigation"
            onClick={() => setMobileSearchActive(true)}
            className="kuro-press p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer"
            aria-label={t.header.searchAria}
          >
            <SearchIcon size={20} />
          </button>

          <div className="relative">
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => {
                setIsProfileMenuOpen(false);
                navigate('/messages');
              }}
              data-testid="header_messages_button"
              className="kuro-press relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer select-none"
              aria-label={tx(language, "Open Messages", "Buka Pesan")}
            >
              <MessageCircle
                size={20}
                className={location.pathname.startsWith('/messages') ? 'text-[#38bdf8]' : ''}
              />
              {unreadDmCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[#f472b6] text-white text-[10px] font-bold rounded-full inline-flex items-center justify-center leading-none text-center">
                  {unreadDmCount > 99 ? '99+' : unreadDmCount}
                </span>
              )}
            </button>
          </div>

          <div className="relative">
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => {
                setIsProfileMenuOpen(false);
                navigate('/notifications');
              }}
              className="kuro-press relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer select-none"
              aria-label={tx(language, "Open Notifications", "Buka Notifikasi")}
            >
              <NotificationsIcon size={21} active={unreadCount > 0 || location.pathname === '/notifications'} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-600 text-white text-[10px] font-bold rounded-full inline-flex items-center justify-center leading-none text-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          <div className="relative">
            <div
              role="button"
              tabIndex={0}
              data-sfx={isProfileMenuOpen ? 'cancel' : 'regular'}
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsProfileMenuOpen(!isProfileMenuOpen);
                }
              }}
              className="kuro-press flex items-center cursor-pointer p-0.5 rounded-full hover:ring-2 hover:ring-[#2596be]/60 select-none"
              aria-label={tx(language, "User Profile Menu", "Menu Profil Pengguna")}
            >
              <Avatar
                src={currentUser ? (resolvedAvatar || currentUser.avatarUrl) : undefined}
                fallbackText={currentUser ? (currentUser.displayName || 'KU').slice(0, 2).toUpperCase() : 'KU'}
                size="md"
                online={!!currentUser}
              />
            </div>

            <ProfileMenu
              isOpen={isProfileMenuOpen}
              onClose={() => setIsProfileMenuOpen(false)}
            />
          </div>
        </div>
      </header>
    </>
  );
});
