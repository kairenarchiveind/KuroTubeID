import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { TakoMascot } from '../mascot/TakoMascot';
import { authService, AuthUser } from '../../services';
import { NotificationItem, SpoilerGuardSettings } from '../../types';
import {
  getSpoilerSettings,
  sanitizeSpoilerPreview,
  subscribeSpoilerSettings,
} from '../../services/spoilerGuardService';
import {
  clearDbNotifications,
  deleteDbNotification,
  markAllDbNotificationsRead,
  markDbNotificationRead,
  subscribeNotificationsForUser,
} from '../../services/videoService';
import {
  AnimatedBackdrop,
  AnimatedTabContent,
} from '../common/MotionPrimitives';
import {
  DURATION_REDUCED,
  EASE_ENTER,
  EASE_EXIT,
  STAGGER_LIMIT,
  STAGGER_STEP,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getPopoverTransition,
  useAppReducedMotion,
} from '../../config/transitions';
import { soundManager } from '../../services/soundManager';
import { NotificationPreferencesDoc } from '../../types';
import {
  getNotificationPreferences,
  groupNotificationsForDisplay,
} from '../../services/notificationDigestService';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { localizeNotificationItem, useT } from '../../i18n';

interface NotificationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MenuMediaImg: React.FC<{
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

export const NotificationMenu: React.FC<NotificationMenuProps> = React.memo(({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  const storeNotifications = useAppStore((s) => s.notifications);
  const markNotificationAsRead = useAppStore((s) => s.markNotificationAsRead);
  const markAllNotificationsAsRead = useAppStore((s) => s.markAllNotificationsAsRead);
  const deleteNotification = useAppStore((s) => s.deleteNotification);
  const clearAllNotifications = useAppStore((s) => s.clearAllNotifications);
  const simulateIncomingNotification = useAppStore((s) => s.simulateIncomingNotification);
  const addToast = useToastStore((s) => s.addToast);
  const { language, t } = useT();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [dbNotifications, setDbNotifications] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [spoilerSettings, setSpoilerSettings] = useState<SpoilerGuardSettings>(() =>
    getSpoilerSettings()
  );
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferencesDoc | null>(null);
  const [expandedGroupKeys, setExpandedGroupKeys] = useState<Record<string, boolean>>({});
  const reducedMotion = useAppReducedMotion();
  const popoverCfg = getPopoverTransition(reducedMotion, -6);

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
      return;
    }
    void getNotificationPreferences(currentUser.id).then(setNotifPrefs).catch(() => {});
    return subscribeNotificationsForUser(currentUser.id, setDbNotifications);
  }, [currentUser?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        onClose();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const safeNotifications = useMemo(() => {
    const seen = new Set<string>();
    const combined: NotificationItem[] = [];
    for (const n of dbNotifications) {
      if (!seen.has(n.id)) {
        seen.add(n.id);
        combined.push(n);
      }
    }
    for (const n of Array.isArray(storeNotifications) ? storeNotifications : []) {
      if (!seen.has(n.id)) {
        seen.add(n.id);
        combined.push(n);
      }
    }
    return combined.map((item) => localizeNotificationItem(item, language));
  }, [dbNotifications, storeNotifications, language]);

  const dbIds = useMemo(() => new Set(dbNotifications.map((n) => n.id)), [dbNotifications]);

  const unreadCount = useMemo(
    () => safeNotifications.filter((n) => !n.read).length,
    [safeNotifications]
  );

  const filteredNotifications = useMemo(
    () => (filter === 'unread' ? safeNotifications.filter((n) => !n.read) : safeNotifications),
    [filter, safeNotifications]
  );

  const groupedDisplay = useMemo(
    () => groupNotificationsForDisplay(filteredNotifications, notifPrefs?.channelRules),
    [filteredNotifications, notifPrefs?.channelRules]
  );

  const handleItemClick = useCallback(
    async (item: NotificationItem) => {
      if (dbIds.has(item.id)) {
        await markDbNotificationRead(item.id, true);
      } else {
        markNotificationAsRead(item.id);
      }
      onClose();
      navigate(item.targetUrl || '/notifications');
    },
    [dbIds, markNotificationAsRead, onClose, navigate]
  );

  const handleMarkAllRead = useCallback(async () => {
    markAllNotificationsAsRead();
    if (currentUser?.id) {
      await markAllDbNotificationsRead(currentUser.id).catch(() => {});
    }
    addToast(
      t('All notifications marked as read', 'Semua notifikasi telah ditandai sebagai dibaca'),
      'success'
    );
  }, [markAllNotificationsAsRead, currentUser?.id, addToast, t]);

  const handleDeleteItem = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      if (dbIds.has(id)) {
        await deleteDbNotification(id);
      } else {
        deleteNotification(id);
      }
      addToast(t('Notification removed', 'Notifikasi dihapus'), 'info');
    },
    [dbIds, deleteNotification, addToast, t]
  );

  const handleClearAll = useCallback(async () => {
    clearAllNotifications();
    if (currentUser?.id) {
      await clearDbNotifications(currentUser.id).catch(() => {});
    }
    addToast(t('All notifications cleared', 'Semua notifikasi dikosongkan'), 'info');
  }, [clearAllNotifications, currentUser?.id, addToast, t]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="relative font-['KuroFont',sans-serif]">
          <AnimatedBackdrop
            data-sfx="cancel"
            className="fixed inset-0 z-40 bg-black/60"
            onClick={onClose}
          />

          <motion.div
            ref={containerRef}
            initial={popoverCfg.initial}
            animate={popoverCfg.animate}
            exit={popoverCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(containerRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(containerRef.current)}
            className="fixed top-14 sm:top-16 right-2 sm:right-16 w-[calc(100vw-1rem)] max-w-[390px] bg-[#141824] border border-[#242e44] rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col font-['KuroFont'] select-none max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-3.5 border-b border-[#242e44] bg-[#0e121a] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">{t('Notifications', 'Notifikasi')}</span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#f472b6]/20 text-[#f472b6] border border-[#f472b6]/40">
                    {unreadCount} {t('new', 'baru')}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  data-sfx="none"
                  onClick={() => {
                    simulateIncomingNotification();
                    addToast(t('New notification received!', 'Pesan notifikasi baru masuk!'), 'info');
                  }}
                  className="kuro-press px-2 py-1 rounded-lg text-[11px] font-semibold text-[#f472b6] bg-[#f472b6]/10 hover:bg-[#f472b6]/25 border border-[#f472b6]/30 transition-colors flex items-center gap-1 cursor-pointer"
                  title={t('Simulate incoming notification', 'Simulasikan notifikasi baru masuk')}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6] animate-ping" />
                  <span>{t('+ Simulate', '+ Simulasi')}</span>
                </button>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={handleMarkAllRead}
                    className="kuro-press px-2 py-1 rounded-lg text-[11px] font-semibold text-[#38bdf8] hover:bg-[#2596be]/20 transition-colors flex items-center gap-1 cursor-pointer"
                    title={t('Mark all as read', 'Tandai semua telah dibaca')}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{t('Read All', 'Baca Semua')}</span>
                  </button>
                )}
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={onClose}
                  className="kuro-press p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label={t('Close', 'Tutup')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center justify-between px-3 pt-2 pb-1.5 bg-[#141824] border-b border-[#242e44]/60 shrink-0">
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[#0e121a] border border-[#242e44]/80">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setFilter('all')}
                  className={`kuro-press relative px-3 py-1 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    filter === 'all' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-lg bg-[#2596be] transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      filter === 'all' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                  <span className="relative z-10">{t('All', 'Semua')} ({safeNotifications.length})</span>
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setFilter('unread')}
                  className={`kuro-press relative px-3 py-1 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    filter === 'unread' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-lg bg-[#2596be] transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      filter === 'unread' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                  <span className="relative z-10">{t('Unread', 'Belum Dibaca')} ({unreadCount})</span>
                </button>
              </div>

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/notifications');
                }}
                className="text-[11px] font-semibold text-[#38bdf8] hover:underline cursor-pointer"
              >
                {t('Open Full →', 'Buka Penuh →')}
              </button>
            </div>

            {/* Notification Items List */}
            <AnimatedTabContent
              tabKey={filter}
              direction={filter === 'unread' ? 1 : -1}
              className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1.5 min-h-[140px] max-h-[380px]"
            >
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                  <TakoMascot expression="happy" size={70} interactive={false} />
                  <p className="text-xs font-bold text-slate-200 mt-2">
                    {filter === 'unread'
                      ? t('No unread notifications', 'Tidak ada notifikasi belum dibaca')
                      : t('No notifications', 'Tidak ada notifikasi')}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 max-w-[220px]">
                    {t(
                      'All watch activity and creator updates will appear here.',
                      'Semua tontonan dan pembaruan kreator akan muncul di sini.'
                    )}
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {groupedDisplay.map((entry, index) => {
                    if (entry.kind === 'group') {
                      const isExpanded = Boolean(expandedGroupKeys[entry.key]);
                      return (
                        <div
                          key={entry.key}
                          className={`rounded-xl border overflow-hidden ${
                            !entry.read
                              ? 'bg-[#1a2234] border-[#2596be]/50'
                              : 'bg-[#141824]/70 border-[#242e44]/50'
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
                            className="w-full p-2.5 flex items-center gap-2 text-left cursor-pointer"
                          >
                            <div className="w-1.5 flex justify-center shrink-0">
                              {!entry.read && <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-white truncate">
                                {entry.groupTitle}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {entry.distinctCount} {entry.distinctCount === 1 ? t('video', 'video') : t('videos', 'video')} • {entry.isPriority ? t('Priority', 'Prioritas') : t('Tap to expand', 'Ketuk untuk buka')}
                              </div>
                            </div>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            )}
                          </button>
                          {isExpanded && (
                            <div className="px-2 pb-2 space-y-1 border-t border-[#242e44]/60 bg-[#0e131e]">
                              {entry.items.map((child) => (
                                <button
                                  key={child.id}
                                  type="button"
                                  onClick={() => handleItemClick(child)}
                                  className="w-full p-1.5 rounded-lg hover:bg-[#1a2234] text-left text-[11px] text-slate-200 truncate block cursor-pointer"
                                >
                                  {sanitizeSpoilerPreview(child.message, {
                                    isSpoiler: child.isSpoiler,
                                    videoSpoilerHeavy: child.videoSpoilerHeavy,
                                    settings: spoilerSettings,
                                  })}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                    const n = entry.items[0];
                    return (
                    <motion.div
                      key={n.id}
                      data-sfx="navigation"
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={
                        reducedMotion
                          ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                          : { opacity: 0, x: 16, transition: { duration: 0.14, ease: EASE_EXIT } }
                      }
                      transition={{
                        duration: reducedMotion ? DURATION_REDUCED : 0.16,
                        delay: !reducedMotion && index < STAGGER_LIMIT ? index * STAGGER_STEP : 0,
                        ease: EASE_ENTER,
                      }}
                      onClick={() => handleItemClick(n)}
                      className={`kuro-press group w-full p-2.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-2.5 text-left relative overflow-hidden kuro-row-item ${
                        !n.read
                          ? 'bg-[#1a2234] border-[#2596be]/50 hover:border-[#38bdf8] shadow-md shadow-[#2596be]/10'
                          : 'bg-[#141824]/60 border-[#242e44]/50 hover:bg-[#1a2030] text-slate-300'
                      } ${n.timeAgo === 'Baru saja' || n.timeAgo === 'Just now' ? 'ring-1 ring-[#38bdf8]/60' : ''}`}
                    >
                      <div className="pt-2 w-1.5 flex justify-center shrink-0">
                        {!n.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_6px_#38bdf8] animate-pulse" />
                        )}
                      </div>

                      <div className="shrink-0">
                        {n.type === 'like' ? (
                          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white shadow-sm">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                            </svg>
                          </div>
                        ) : n.avatar ? (
                          <MenuMediaImg
                            src={n.avatar}
                            alt={n.author}
                            fallback="./thumbnails/avatar_crest.jpg"
                            className="w-9 h-9 rounded-full object-cover border border-[#242e44] shadow-sm"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-[#2596be]/20 border border-[#2596be]/40 text-[#38bdf8] flex items-center justify-center font-bold text-xs">
                            {(n.author || 'K').slice(0, 1)}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 pr-1">
                        <p className="text-xs text-slate-200 line-clamp-2 leading-snug">
                          <span className="font-bold text-white mr-1">{n.author}</span>
                          <span>
                            {sanitizeSpoilerPreview(n.message, {
                              isSpoiler: n.isSpoiler,
                              videoSpoilerHeavy: n.videoSpoilerHeavy,
                              settings: spoilerSettings,
                            })}
                          </span>
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-slate-400">
                            {n.timeAgo}
                          </span>
                          {(n.timeAgo === 'Baru saja' || n.timeAgo === 'Just now') && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-[#38bdf8]/20 text-[#38bdf8] rounded-full border border-[#38bdf8]/40">
                              {t('New', 'Baru')}
                            </span>
                          )}
                        </div>
                      </div>

                      {n.thumbnailUrl && (
                        <div className="w-14 h-9 rounded-md overflow-hidden shrink-0 border border-[#242e44] bg-slate-900 shadow-sm self-center">
                          <MenuMediaImg
                            src={n.thumbnailUrl}
                            alt="Thumbnail"
                            className={`w-full h-full object-cover ${
                              spoilerSettings.enabled &&
                              !spoilerSettings.revealAllTemporary &&
                              (n.isSpoiler || n.videoSpoilerHeavy)
                                ? 'blur-md'
                                : ''
                            }`}
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={(e) => handleDeleteItem(e, n.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-opacity shrink-0 self-center cursor-pointer"
                        title={t('Delete', 'Hapus')}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                        </button>
                    </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </AnimatedTabContent>

            {/* Footer */}
            <div className="p-2.5 border-t border-[#242e44] bg-[#0e121a] flex items-center justify-between text-xs text-slate-400 shrink-0">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/notifications');
                }}
                className="kuro-press text-[#38bdf8] hover:text-[#7dd3fc] font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>{t('View All Notifications', 'Lihat Semua Notifikasi')}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              <button
                type="button"
                data-sfx="cancel"
                onClick={handleClearAll}
                className="kuro-press text-red-400 hover:text-red-300 font-medium px-2 py-0.5 rounded hover:bg-red-500/10 transition-colors text-[11px] cursor-pointer"
              >
                {t('Clear All', 'Kosongkan')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
NotificationMenu.displayName = 'NotificationMenu';
