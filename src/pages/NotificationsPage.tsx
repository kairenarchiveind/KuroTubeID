import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { useDebounce } from '../hooks/useDebounce';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { useWindowedItems } from '../components/common/WindowedList';
import { NotificationItem, SpoilerGuardSettings } from '../types';
import {
  getSpoilerSettings,
  sanitizeSpoilerPreview,
  subscribeSpoilerSettings,
} from '../services/spoilerGuardService';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { authService, AuthUser } from '../services';
import {
  clearDbNotifications,
  deleteDbNotification,
  markAllDbNotificationsRead,
  markDbNotificationRead,
  subscribeNotificationsForUser,
} from '../services/videoService';
import {
  AnimatedBackdrop,
  AnimatedModalDialog,
  AnimatedPopover,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { soundManager } from '../services/soundManager';
import {
  ChannelNotificationRuleMode,
  NotificationDigestDoc,
  NotificationPreferencesDoc,
} from '../types';
import {
  generateDigestBundle,
  getNotificationPreferences,
  groupNotificationsForDisplay,
  GroupedNotificationDisplayEntry,
  isWithinQuietHours,
  listUserDigests,
  setChannelNotificationRule,
  snoozeOrPauseDigest,
} from '../services/notificationDigestService';
import { ChevronDown, ChevronUp, Moon, Sparkles, Star } from 'lucide-react';
import { enSeed, localizeNotificationItem, localizeRelativeTime, useT } from '../i18n';

type FilterType = 'all' | 'comments' | 'mentions' | 'subscriptions';

const NOTIF_FILTERS: { id: FilterType; labelId: string; labelEn: string }[] = [
  { id: 'all', labelId: 'Semua', labelEn: enSeed.ui.notificationFilters.all },
  { id: 'comments', labelId: 'Komentar', labelEn: enSeed.ui.notificationFilters.comments },
  { id: 'mentions', labelId: 'Sebutan', labelEn: enSeed.ui.notificationFilters.mentions },
  { id: 'subscriptions', labelId: 'Mengikuti', labelEn: enSeed.ui.notificationFilters.subscriptions },
];

const FALLBACK_AVATAR = './thumbnails/avatar_crest.jpg';

const NotifMediaImg: React.FC<{
  src?: string;
  alt: string;
  className?: string;
  fallback?: string;
}> = React.memo(({ src, alt, className, fallback }) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src) || fallback;
  if (!safeSrc) {
    return <div className={className} />;
  }
  return (
    <img
      src={safeSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) {
          e.currentTarget.src = fallback;
        }
      }}
    />
  );
});

const NotificationsPageInner: React.FC = () => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const storeNotifications = useAppStore((s) => s.notifications);
  const markNotificationAsRead = useAppStore((s) => s.markNotificationAsRead);
  const toggleNotificationRead = useAppStore((s) => s.toggleNotificationRead);
  const markAllNotificationsAsRead = useAppStore((s) => s.markAllNotificationsAsRead);
  const deleteNotification = useAppStore((s) => s.deleteNotification);
  const muteChannelNotifications = useAppStore((s) => s.muteChannelNotifications);
  const clearAllNotifications = useAppStore((s) => s.clearAllNotifications);
  const addToast = useToastStore((s) => s.addToast);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [dbNotifications, setDbNotifications] = useState<NotificationItem[]>([]);
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() =>
    getSpoilerSettings()
  );

  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferencesDoc | null>(null);
  const [digests, setDigests] = useState<NotificationDigestDoc[]>([]);
  const [expandedGroupKeys, setExpandedGroupKeys] = useState<Record<string, boolean>>({});
  const [generatingDigest, setGeneratingDigest] = useState(false);

  useEffect(() => {
    setSpoilerSettings(getSpoilerSettings());
    return subscribeSpoilerSettings(() => setSpoilerSettings(getSpoilerSettings()));
  }, []);

  useEffect(() => {
    return authService.onAuthStateChanged((u) => setCurrentUser(u));
  }, []);

  useEffect(() => {
    if (!currentUser?.id) {
      setDbNotifications([]);
      setNotifPrefs(null);
      setDigests([]);
      return;
    }
    void getNotificationPreferences(currentUser.id).then(setNotifPrefs).catch(() => {});
    void listUserDigests(currentUser.id).then(setDigests).catch(() => {});
    return subscribeNotificationsForUser(currentUser.id, setDbNotifications);
  }, [currentUser?.id]);

  // Merge real-time DB notifications with local store notifications
  const notifications = useMemo(() => {
    const seen = new Set<string>();
    const combined: NotificationItem[] = [];
    for (const n of dbNotifications) {
      if (!seen.has(n.id)) {
        seen.add(n.id);
        combined.push(localizeNotificationItem(n, language));
      }
    }
    for (const n of Array.isArray(storeNotifications) ? storeNotifications : []) {
      if (!seen.has(n.id)) {
        seen.add(n.id);
        combined.push(localizeNotificationItem(n, language));
      }
    }
    return combined;
  }, [dbNotifications, storeNotifications, language]);

  const dbIds = useMemo(() => new Set(dbNotifications.map((n) => n.id)), [dbNotifications]);

  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [filterDir, setFilterDir] = useState<number>(1);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const debouncedSearch = useDebounce(searchKeyword, 150);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [previewVideo, setPreviewVideo] = useState<NotificationItem | null>(null);

  useEffect(() => {
    if (!previewVideo && !activeMenuId && !isHeaderMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setPreviewVideo(null);
        setActiveMenuId(null);
        setIsHeaderMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewVideo, activeMenuId, isHeaderMenuOpen]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const filteredList = useMemo(() => {
    const query = (debouncedSearch ?? '').toLowerCase().trim();
    return notifications.filter((item) => {
      if (activeFilter === 'comments' && item.type !== 'comment') return false;
      if (activeFilter === 'mentions' && item.type !== 'mention') return false;
      if (activeFilter === 'subscriptions' && item.type !== 'upload') return false;

      if (query) {
        const matchesAuthor = (item.author ?? '').toLowerCase().includes(query);
        const matchesMessage = (item.message ?? '').toLowerCase().includes(query);
        return matchesAuthor || matchesMessage;
      }
      return true;
    });
  }, [notifications, activeFilter, debouncedSearch]);

  const { visibleItems: visibleNotifications, hasMore, sentinelRef } = useWindowedItems(
    filteredList,
    20,
    20
  );

  const displayEntries = useMemo(
    () => groupNotificationsForDisplay(visibleNotifications, notifPrefs?.channelRules, language),
    [visibleNotifications, notifPrefs?.channelRules, language]
  );

  const quietActive = useMemo(
    () => (notifPrefs ? isWithinQuietHours(notifPrefs) : false),
    [notifPrefs]
  );

  const groupedSections = useMemo(() => {
    const important: GroupedNotificationDisplayEntry[] = [];
    const today: GroupedNotificationDisplayEntry[] = [];
    const older: GroupedNotificationDisplayEntry[] = [];

    displayEntries.forEach((entry) => {
      if (entry.section === 'important' || entry.isPriority) {
        important.push(entry);
      } else if (entry.section === 'today') {
        today.push(entry);
      } else {
        older.push(entry);
      }
    });

    return [
      { key: 'important', title: t('Important & Priority', 'Penting & Prioritas'), items: important },
      { key: 'today', title: t('Today', 'Hari ini'), items: today },
      { key: 'older', title: t('Earlier', 'Sebelumnya'), items: older },
    ].filter((group) => group.items.length > 0);
  }, [displayEntries, t]);

  const handleNotificationClick = useCallback(
    async (item: NotificationItem) => {
      if (!item.read) {
        if (dbIds.has(item.id)) {
          await markDbNotificationRead(item.id, true);
        } else {
          markNotificationAsRead(item.id);
        }
      }
      setPreviewVideo(item);
    },
    [dbIds, markNotificationAsRead]
  );

  const handleMarkAllRead = useCallback(async () => {
    markAllNotificationsAsRead();
    if (currentUser?.id) {
      await markAllDbNotificationsRead(currentUser.id).catch(() => {});
    }
    setIsHeaderMenuOpen(false);
    addToast(t('All notifications marked as read', 'Semua notifikasi ditandai sebagai dibaca'), 'success');
  }, [markAllNotificationsAsRead, currentUser?.id, addToast, t]);

  const handleClearAll = useCallback(async () => {
    clearAllNotifications();
    if (currentUser?.id) {
      await clearDbNotifications(currentUser.id).catch(() => {});
    }
    setIsHeaderMenuOpen(false);
    addToast(t('Notifications cleared', 'Daftar notifikasi telah dibersihkan'), 'info');
  }, [clearAllNotifications, currentUser?.id, addToast, t]);

  const handleToggleRead = useCallback(
    async (e: React.MouseEvent, item: NotificationItem) => {
      e.stopPropagation();
      if (dbIds.has(item.id)) {
        await markDbNotificationRead(item.id, !item.read);
      } else {
        toggleNotificationRead(item.id);
      }
      setActiveMenuId(null);
    },
    [dbIds, toggleNotificationRead]
  );

  const handleDeleteItem = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      if (dbIds.has(id)) {
        await deleteDbNotification(id);
      } else {
        deleteNotification(id);
      }
      setActiveMenuId(null);
      addToast(t('Notification hidden', 'Notifikasi disembunyikan'), 'info');
    },
    [dbIds, deleteNotification, addToast, t]
  );

  const handleMuteChannel = useCallback(
    async (e: React.MouseEvent, author: string, channelId?: string) => {
      e.stopPropagation();
      muteChannelNotifications(author);
      if (currentUser?.id && channelId) {
        const updated = await setChannelNotificationRule({
          uid: currentUser.id,
          channelId,
          channelName: author,
          rule: 'mute',
        }).catch(() => null);
        if (updated) setNotifPrefs(updated);
      }
      setActiveMenuId(null);
      addToast(
        tf("notificationsFromMuted", "Notifikasi dari \"{author}\" dinonaktifkan", { author }),
        'info'
      );
    },
    [muteChannelNotifications, currentUser?.id, addToast, t]
  );

  const handleSetChannelRule = useCallback(
    async (
      e: React.MouseEvent,
      channelId: string | undefined,
      author: string,
      rule: ChannelNotificationRuleMode,
      isPriority?: boolean
    ) => {
      e.stopPropagation();
      if (!currentUser?.id || !channelId) {
        addToast(t('Sign in to save channel rules.', 'Masuk ke akun untuk menyimpan aturan kanal.'), 'info');
        return;
      }
      const updated = await setChannelNotificationRule({
        uid: currentUser.id,
        channelId,
        channelName: author,
        rule,
        isPriority,
      });
      setNotifPrefs(updated);
      setActiveMenuId(null);
      addToast(tf("channelRuleForUpdated", "Aturan kanal {author} diperbarui.", { author }), 'success');
    },
    [currentUser?.id, addToast, t]
  );

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#0e121a] text-slate-100 font-['KuroFont',sans-serif] pb-24 select-none overflow-x-hidden">
      {/* Header Bar */}
      <div className="sticky top-0 z-30 bg-[#0e121a] border-b border-[#242e44]/60 px-3 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {isSearchActive ? (
            <div className="flex-1 flex items-center bg-[#161c28] rounded-full border border-[#242e44] px-3 py-1">
              <input
                type="text"
                autoFocus
                placeholder={t('Search notifications...', 'Cari dalam notifikasi...')}
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
              />
              {searchKeyword && (
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setSearchKeyword('')}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white">{t('Notifications', 'Notifikasi')}</h1>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 relative">
          <button
            type="button"
            data-sfx={isSearchActive ? 'cancel' : 'regular'}
            onClick={() => {
              setIsSearchActive((prev) => {
                if (prev) setSearchKeyword('');
                return !prev;
              });
            }}
            className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
            aria-label={t('Search Notifications', 'Cari Notifikasi')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button
            type="button"
            data-sfx={isHeaderMenuOpen ? 'cancel' : 'regular'}
            onClick={() => setIsHeaderMenuOpen((prev) => !prev)}
            className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
            aria-label={t('Options Menu', 'Menu Opsi')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="12" cy="5" r="1.5" />
              <circle cx="12" cy="19" r="1.5" />
            </svg>
          </button>

          <AnimatePresence>
            {isHeaderMenuOpen && (
              <>
                <AnimatedBackdrop
                  data-sfx="cancel"
                  className="fixed inset-0 z-40 bg-transparent"
                  onClick={() => setIsHeaderMenuOpen(false)}
                />
                <AnimatedPopover
                  className="absolute right-0 top-12 z-50 w-56 bg-[#161c28] border border-[#242e44] rounded-2xl shadow-2xl py-1.5 overflow-hidden"
                >
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={handleMarkAllRead}
                    className="w-full px-4 py-2.5 text-left text-xs font-semibold text-slate-200 hover:bg-[#20293d] flex items-center gap-2.5 transition-colors"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.4">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{t('Mark all as read', 'Tandai semua telah dibaca')}</span>
                  </button>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={handleClearAll}
                    className="w-full px-4 py-2.5 text-left text-xs font-semibold text-red-400 hover:bg-red-500/10 flex items-center gap-2.5 transition-colors"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    <span>{t('Clear notifications', 'Kosongkan notifikasi')}</span>
                  </button>
                  <div className="h-px bg-[#242e44] my-1" />
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => {
                      setIsHeaderMenuOpen(false);
                      navigate('/settings');
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-400 hover:bg-[#20293d] flex items-center gap-2.5 transition-colors"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    <span>{t('Notification settings', 'Setelan notifikasi')}</span>
                  </button>
                </AnimatedPopover>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Horizontal Filter Chips — Full Width */}
      <div className="px-3 pt-3 pb-2.5 grid grid-cols-4 gap-1.5 border-b border-[#242e44]/40 bg-[#00040C]">
        {NOTIF_FILTERS.map((chip, idx) => {
          const isActive = activeFilter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              data-sfx="regular"
              onClick={() => {
                const prevIdx = NOTIF_FILTERS.findIndex((f) => f.id === activeFilter);
                setFilterDir(idx >= prevIdx ? 1 : -1);
                setActiveFilter(chip.id);
              }}
              className={`kuro-press relative w-full px-2 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer flex items-center justify-center truncate ${
                isActive
                  ? 'bg-slate-100 text-slate-900 shadow-sm'
                  : 'bg-[#182030] text-slate-300 hover:bg-[#20293d] hover:text-white border border-[#242e44]/70'
              }`}
            >
              <span className="truncate">{t(chip.labelEn, chip.labelId)}</span>
              {chip.id === 'all' && unreadCount > 0 && (
                <span className="ml-1 text-[10px] opacity-75 shrink-0">({unreadCount})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Notifications Feed Grouped by Sections + Smart Digest Banner */}
      <div className="w-full min-w-0 max-w-lg mx-auto px-2.5 pt-3 space-y-3">
        {(quietActive || notifPrefs?.digestCadence !== 'off' || digests.length > 0) && currentUser?.id && (
          <div
            data-testid="notifications_digest_banner"
            className="p-3 rounded-2xl bg-[#101829] border border-[#24324d] space-y-2"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                {quietActive ? (
                  <Moon className="w-4 h-4 text-amber-300 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#38bdf8] shrink-0" />
                )}
                <span>
                  {quietActive
                    ? `${t('Quiet Hours Active', 'Jam Tenang Aktif')} (${notifPrefs?.quietHoursStart} - ${notifPrefs?.quietHoursEnd})`
                    : `${t('Smart Digest', 'Ringkasan Cerdas')} (${
                        notifPrefs?.digestCadence === 'weekly'
                          ? t('Weekly', 'Mingguan')
                          : notifPrefs?.digestCadence === 'daily'
                            ? t('Daily', 'Harian')
                            : t('Ready to Preview', 'Siap Dipratinjau')
                      })`}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={generatingDigest}
                  onClick={async () => {
                    if (!currentUser?.id) return;
                    setGeneratingDigest(true);
                    try {
                      const d = await generateDigestBundle({ uid: currentUser.id, previewOnly: false });
                      if (d) {
                        setDigests(await listUserDigests(currentUser.id));
                        addToast(d.summaryText, 'success');
                      } else {
                        addToast(t('Digest is currently paused or snoozed.', 'Digest sedang dijeda/ditunda.'), 'info');
                      }
                    } finally {
                      setGeneratingDigest(false);
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[11px] font-bold text-[#38bdf8] cursor-pointer"
                >
                  {generatingDigest ? t('Building...', 'Menyusun...') : t('Build Digest', 'Buat Digest')}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!currentUser?.id) return;
                    const updated = await snoozeOrPauseDigest({ uid: currentUser.id, snoozeMinutes: 120 });
                    setNotifPrefs(updated);
                    addToast(t('Digest snoozed for 2 hours.', 'Digest ditunda 2 jam.'), 'info');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#161f33] border border-[#283550] text-[11px] font-semibold text-slate-300 cursor-pointer"
                >
                  {t('Snooze 2h', 'Tunda 2j')}
                </button>
              </div>
            </div>
            {digests[0] && digests[0].items.length > 0 && (
              <div className="pt-1.5 border-t border-[#1d2a42] space-y-1">
                <div className="text-[11px] font-semibold text-slate-300">{digests[0].summaryText}</div>
                <div className="flex flex-wrap gap-1.5">
                  {digests[0].items.slice(0, 4).map((entry) => (
                    <button
                      key={entry.notificationId}
                      type="button"
                      onClick={() => navigate(entry.targetUrl || '/notifications')}
                      className="px-2 py-0.5 rounded-lg bg-[#182236] border border-[#2a3854] text-[10px] text-sky-200 hover:text-white truncate max-w-[180px] cursor-pointer"
                    >
                      {entry.isPriority ? t('Priority: ', 'Prioritas: ') : ''}
                      {entry.channelName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <AnimatedTabContent tabKey={activeFilter} direction={filterDir}>
            {filteredList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <TakoMascot expression="thinking" size={110} interactive={true} />
                <h3 className="text-base font-bold text-slate-200 mt-4">
                  {debouncedSearch ? t('No matching results', 'Tidak ada hasil yang cocok') : t('No notifications', 'Tidak ada notifikasi')}
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  {debouncedSearch
                    ? tf("noNotificationsFoundFor", "Tidak ditemukan notifikasi untuk \"{searchKeyword}\".", { searchKeyword })
                    : t(
                        'New video alerts from channels you follow, comment replies, and interactions will appear here in real time.',
                        'Pemberitahuan video baru dari kanal yang Anda ikuti, balasan komentar, dan interaksi akan muncul secara real-time di sini.'
                      )}
                </p>
                {searchKeyword && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setSearchKeyword('')}
                    className="mt-4 px-4 py-1.5 bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    {t('Clear Search', 'Hapus Pencarian')}
                  </button>
                )}
              </div>
            ) : (
              <>
                {groupedSections.map((section) => (
                  <div key={section.key} className="mb-6">
                    <div className="px-2 py-2 text-xs font-bold tracking-wide text-slate-400 uppercase">
                      {section.title}
                    </div>

                    <div className="space-y-1.5">
                      {section.items.map((entry) => {
                        if (entry.kind === 'group') {
                          const isExpanded = Boolean(expandedGroupKeys[entry.key]);
                          return (
                            <div
                              key={entry.key}
                              data-testid={`notif_group_${entry.key}`}
                              className={`rounded-2xl border overflow-hidden transition-colors ${
                                !entry.read
                                  ? 'bg-[#141b29] border-[#2596be]/35'
                                  : 'bg-[#10141f]/75 border-[#1e273a]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedGroupKeys((prev) => ({
                                    ...prev,
                                    [entry.key]: !prev[entry.key],
                                  }))
                                }
                                className="w-full p-2.5 flex items-center gap-2.5 text-left cursor-pointer"
                              >
                                {entry.avatar ? (
                                  <NotifMediaImg
                                    src={entry.avatar}
                                    alt={entry.author}
                                    fallback={FALLBACK_AVATAR}
                                    className="w-10 h-10 rounded-full object-cover border border-[#242e44] shrink-0"
                                  />
                                ) : (
                                  <div className="w-10 h-10 rounded-full bg-[#2596be]/20 border border-[#2596be]/40 text-[#38bdf8] flex items-center justify-center font-bold text-sm shrink-0">
                                    {entry.author.slice(0, 1)}
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-xs font-bold text-white truncate">
                                      {entry.groupTitle}
                                    </span>
                                      {entry.isPriority && (
                                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-bold">
                                          <Star className="w-2.5 h-2.5 fill-amber-300" />
                                          <span>{t('Priority', 'Prioritas')}</span>
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[11px] text-slate-400">
                                      {entry.distinctCount} {t('items', 'item')} • {isExpanded ? t('Tap to collapse', 'Ketuk untuk tutup') : t('Tap to expand', 'Ketuk untuk buka tautan')}
                                    </span>
                                  </div>
                                  {isExpanded ? (
                                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                                  )}
                                </button>

                                {isExpanded && (
                                  <div className="px-3 pb-2.5 pt-1 border-t border-[#1e273a] space-y-1.5 bg-[#0c111c]">
                                    {entry.items.map((child) => (
                                      <div
                                        key={child.id}
                                        onClick={() => handleNotificationClick(child)}
                                        className="p-2 rounded-xl bg-[#141b29] hover:bg-[#1a2335] flex items-center justify-between gap-2 cursor-pointer"
                                      >
                                        <div className="min-w-0 flex-1">
                                          <div className="text-xs font-semibold text-white truncate">
                                            {sanitizeSpoilerPreview(child.message, {
                                              isSpoiler: child.isSpoiler,
                                              videoSpoilerHeavy: child.videoSpoilerHeavy,
                                              settings: spoilerSettings,
                                            })}
                                          </div>
                                          <div className="text-[10px] text-slate-400">{localizeRelativeTime(child.timeAgo, language)}</div>
                                        </div>
                                        <span className="text-[10px] font-bold text-[#38bdf8] shrink-0">{t('Open', 'Buka')}</span>
                                      </div>
                                    ))}
                                    {entry.channelId && currentUser?.id && (
                                      <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                                        <button
                                          type="button"
                                          onClick={(e) =>
                                            void handleSetChannelRule(
                                              e,
                                              entry.channelId,
                                              entry.author,
                                              'all',
                                              !entry.isPriority
                                            )
                                          }
                                          className="px-2 py-1 rounded-lg bg-[#182236] border border-[#2a3854] text-[10px] font-semibold text-amber-200 cursor-pointer"
                                        >
                                          {entry.isPriority ? t('Remove Priority', 'Hapus Prioritas') : t('Set Priority', 'Jadikan Prioritas')}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={(e) =>
                                            void handleSetChannelRule(
                                              e,
                                              entry.channelId,
                                              entry.author,
                                              'digest',
                                              entry.isPriority
                                            )
                                          }
                                          className="px-2 py-1 rounded-lg bg-[#182236] border border-[#2a3854] text-[10px] font-semibold text-sky-200 cursor-pointer"
                                        >
                                          {t('Move to Digest', 'Pindah ke Digest')}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={(e) => void handleMuteChannel(e, entry.author, entry.channelId)}
                                          className="px-2 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-[10px] font-semibold text-rose-300 cursor-pointer"
                                        >
                                          {t('Mute Channel', 'Bisukan Kanal')}
                                        </button>
                                      </div>
                                    )}
                                </div>
                              )}
                            </div>
                          );
                        }

                        const item = entry.items[0];
                        const safeAuthor = item.author || 'KuroTube';
                        return (
                          <div
                            key={item.id}
                            data-sfx="navigation"
                            onClick={() => handleNotificationClick(item)}
                            className={`kuro-row-item relative group flex items-start gap-2.5 p-2.5 rounded-2xl transition-colors cursor-pointer ${
                              !item.read
                                ? 'bg-[#141b29] hover:bg-[#182236] border border-[#2596be]/30'
                                : 'bg-[#10141f]/70 hover:bg-[#151b2a] border border-transparent'
                            }`}
                          >
                            <div className="shrink-0 pt-0.5">
                              {item.type === 'like' ? (
                                <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white shadow-md">
                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                                  </svg>
                                </div>
                              ) : item.avatar ? (
                                <NotifMediaImg
                                  src={item.avatar}
                                  alt={safeAuthor}
                                  fallback={FALLBACK_AVATAR}
                                  className="w-10 h-10 rounded-full object-cover border border-[#242e44] shadow-sm"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-[#2596be]/20 border border-[#2596be]/40 text-[#38bdf8] flex items-center justify-center font-bold text-sm">
                                  {safeAuthor.slice(0, 1)}
                                </div>
                              )}
                            </div>

                            <div className="flex-1 min-w-0 pr-1">
                              <p className="text-xs text-slate-100 leading-snug">
                                <span className="font-bold text-white mr-1.5">{safeAuthor}</span>
                                {entry.isPriority && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 mr-1 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-bold">
                                    {t('Priority', 'Prioritas')}
                                  </span>
                                )}
                                <span className="text-slate-300">
                                  {sanitizeSpoilerPreview(item.message, {
                                    isSpoiler: item.isSpoiler,
                                    videoSpoilerHeavy: item.videoSpoilerHeavy,
                                    settings: spoilerSettings,
                                  })}
                                </span>
                              </p>
                              <span className="inline-block mt-1 text-[11px] text-slate-500 font-medium">
                                {localizeRelativeTime(item.timeAgo, language)}
                              </span>
                            </div>

                            {item.thumbnailUrl && (
                              <div className="relative w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden shrink-0 border border-[#242e44] bg-slate-900 shadow-md">
                                <NotifMediaImg
                                  src={item.thumbnailUrl}
                                  alt={t('Video Preview', 'Pratinjau Video')}
                                  className={`w-full h-full object-cover transition-transform duration-200 ${
                                    spoilerSettings.enabled &&
                                    !spoilerSettings.revealAllTemporary &&
                                    (item.isSpoiler || item.videoSpoilerHeavy)
                                      ? 'blur-md'
                                      : 'group-hover:scale-105'
                                  }`}
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                              </div>
                            )}

                            <div className="relative shrink-0 self-center">
                              <button
                                type="button"
                                data-sfx={activeMenuId === item.id ? 'cancel' : 'regular'}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveMenuId((prev) => (prev === item.id ? null : item.id));
                                }}
                                className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
                                aria-label={t('Notification Options', 'Pilihan Notifikasi')}
                              >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                  <circle cx="12" cy="12" r="1.5" />
                                  <circle cx="12" cy="5" r="1.5" />
                                  <circle cx="12" cy="19" r="1.5" />
                                </svg>
                              </button>

                              <AnimatePresence>
                                {activeMenuId === item.id && (
                                  <>
                                    <AnimatedBackdrop
                                      data-sfx="cancel"
                                      className="fixed inset-0 z-40 bg-black/40"
                                      onClick={() => setActiveMenuId(null)}
                                    />
                                    <AnimatedPopover
                                      onClick={(e) => e.stopPropagation()}
                                      className="absolute right-0 top-8 z-50 w-64 bg-[#182030] border border-[#242e44] rounded-2xl shadow-2xl py-1.5 overflow-hidden"
                                    >
                                      <button
                                        type="button"
                                        data-sfx={item.read ? 'toggleOff' : 'toggleOn'}
                                        onClick={(e) => handleToggleRead(e, item)}
                                        className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-[#20293d] flex items-center gap-2.5"
                                      >
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                          <circle cx="12" cy="12" r="10" />
                                          <line x1="12" y1="8" x2="12" y2="12" />
                                          <line x1="12" y1="16" x2="12.01" y2="16" />
                                        </svg>
                                        <span>{item.read ? t('Mark as unread', 'Tandai belum dibaca') : t('Mark as read', 'Tandai sudah dibaca')}</span>
                                      </button>

                                      <button
                                        type="button"
                                        data-sfx="cancel"
                                        onClick={(e) => handleDeleteItem(e, item.id)}
                                        className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-[#20293d] flex items-center gap-2.5"
                                      >
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                          <polyline points="3 6 5 6 21 6" />
                                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                        </svg>
                                        <span>{t('Hide this notification', 'Sembunyikan notifikasi ini')}</span>
                                      </button>

                                      {item.channelId && item.type !== 'system' && (
                                        <>
                                          <button
                                            type="button"
                                            onClick={(e) =>
                                              void handleSetChannelRule(
                                                e,
                                                item.channelId,
                                                safeAuthor,
                                                'all',
                                                !entry.isPriority
                                              )
                                            }
                                            className="w-full px-4 py-2 text-left text-xs font-medium text-amber-200 hover:bg-[#20293d] flex items-center gap-2.5"
                                          >
                                            <Star className="w-3.5 h-3.5" />
                                            <span>{entry.isPriority ? t('Remove Channel Priority', 'Hapus Prioritas Kanal') : t('Mark Channel Priority', 'Tandai Kanal Prioritas')}</span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={(e) =>
                                              void handleSetChannelRule(
                                                e,
                                                item.channelId,
                                                safeAuthor,
                                                'digest',
                                                entry.isPriority
                                              )
                                            }
                                            className="w-full px-4 py-2 text-left text-xs font-medium text-sky-200 hover:bg-[#20293d] flex items-center gap-2.5"
                                          >
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span>{t('Bundle into Digest', 'Kumpulkan ke Digest')}</span>
                                          </button>
                                        </>
                                      )}

                                      {item.author && item.type !== 'system' && item.type !== 'like' && (
                                        <button
                                          type="button"
                                          data-sfx="toggleOff"
                                          onClick={(e) => void handleMuteChannel(e, item.author, item.channelId)}
                                          className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-[#20293d] flex items-center gap-2.5"
                                        >
                                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                          </svg>
                                          <span className="truncate">{tf("muteNotifications", "Nonaktifkan notifikasi {author}", { author: item.author })}</span>
                                        </button>
                                      )}
                                    </AnimatedPopover>
                                  </>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {hasMore && (
                  <div ref={sentinelRef} className="h-8 flex items-center justify-center text-xs text-slate-500">
                    {t('Loading more notifications...', 'Memuat notifikasi lainnya...')}
                  </div>
                )}
              </>
            )}
        </AnimatedTabContent>
      </div>

      {/* Interactive Video Quick Preview Modal */}
      <AnimatePresence>
        {previewVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <AnimatedBackdrop
              data-sfx="cancel"
              className="fixed inset-0 bg-black/80"
              onClick={() => setPreviewVideo(null)}
            />
            <AnimatedModalDialog
              ariaLabel={previewVideo.author}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-md bg-[#161c28] border border-[#242e44] rounded-3xl shadow-2xl overflow-hidden p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {previewVideo.avatar ? (
                    <NotifMediaImg
                      src={previewVideo.avatar}
                      alt={previewVideo.author}
                      fallback={FALLBACK_AVATAR}
                      className="w-9 h-9 rounded-full object-cover border border-[#242e44]"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#2596be]/20 text-[#38bdf8] flex items-center justify-center font-bold text-xs">
                      {(previewVideo.author || 'K').slice(0, 1)}
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-white">{previewVideo.author}</h4>
                    <span className="text-[10px] text-slate-400">{localizeRelativeTime(previewVideo.timeAgo, language)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setPreviewVideo(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {previewVideo.thumbnailUrl && (
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-[#242e44] bg-slate-900 group">
                  <NotifMediaImg
                    src={previewVideo.thumbnailUrl}
                    alt={previewVideo.message}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#2596be] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <p className="text-sm font-semibold text-white leading-snug">
                  {sanitizeSpoilerPreview(previewVideo.message, {
                    isSpoiler: previewVideo.isSpoiler,
                    videoSpoilerHeavy: previewVideo.videoSpoilerHeavy,
                    settings: spoilerSettings,
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => {
                    const dest = previewVideo.targetUrl || `/watch/${previewVideo.videoId || 'demo'}`;
                    setPreviewVideo(null);
                    navigate(dest);
                  }}
                  className="flex-1 py-2.5 bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold rounded-xl transition-colors text-center"
                >
                  {t('Watch Now', 'Tonton Sekarang')}
                </button>
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={() => setPreviewVideo(null)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-colors"
                >
                  {t('Close', 'Tutup')}
                </button>
              </div>
            </AnimatedModalDialog>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const NotificationsPage = React.memo(NotificationsPageInner);
