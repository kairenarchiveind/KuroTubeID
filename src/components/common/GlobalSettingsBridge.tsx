import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Clock, Keyboard, Link2, RefreshCw, Sparkles, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import {
  getNetworkEnvironmentInfo,
  shouldTriggerScheduledDigestNow,
  updateSettingsGroup,
  useSettingsState,
} from '../../services/settingsService';
import { authService } from '../../services';
import { subscribeNotificationsForUser } from '../../services/videoService';
import { generateDigestBundle } from '../../services/notificationDigestService';
import type { NotificationItem } from '../../types';
import { Modal } from './Overlays';
import { Button } from './Button';
import { logger } from '../../utils/logger';
import { localizeNotificationItem, tx, txf } from '../../i18n';

function parseKuroTubeClipboardUrl(raw: string): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.length > 300) return null;
  // Match kurotube.app links, #/watch/..., #/shorts/..., /watch/..., /shorts/...
  const watchMatch = trimmed.match(/(?:kurotube\.app\/?(?:#\/)?|#\/|\/)(watch|shorts)\/([a-zA-Z0-9_-]{2,64})/);
  if (watchMatch) {
    return `/${watchMatch[1]}/${watchMatch[2]}`;
  }
  return null;
}

export const GlobalSettingsBridge: React.FC<{ bedtimeSnoozedUntil?: number; onSnoozeBedtime?: (untilMs: number) => void }> = ({
  onSnoozeBedtime,
}) => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const bedtimeActive = useAppStore((s) => s.bedtimeActive);
  const setBedtimeActive = useAppStore((s) => s.setBedtimeActive);
  const addToast = useToastStore((s) => s.addToast);
  const { settings } = useSettingsState();

  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [clipboardCandidate, setClipboardCandidate] = useState<string | null>(null);
  const [swUpdateReg, setSwUpdateReg] = useState<ServiceWorkerRegistration | null>(null);
  const lastClipboardSeenRef = useRef<string>('');
  const storeNotifications = useAppStore((s) => s.notifications);
  const [topBannerNotif, setTopBannerNotif] = useState<NotificationItem | null>(null);
  const seenStoreNotifIdsRef = useRef<Set<string>>(new Set());
  const storeNotifHydratedRef = useRef(false);
  const topBannerTimerRef = useRef<number | null>(null);

  // Sleep Timer engine (S05-06)
  const timerOpt = settings['other-settings'].playbackTimerOption;
  const customMin = settings['other-settings'].playbackTimerCustomMinutes || 30;
  const timerEndAtRef = useRef<number | null>(null);
  const lastTimerConfigRef = useRef<string>('');

  useEffect(() => {
    const configKey = `${timerOpt}:${customMin}`;
    if (lastTimerConfigRef.current === configKey) return;
    lastTimerConfigRef.current = configKey;

    if (timerOpt === 'disabled') {
      timerEndAtRef.current = null;
      return;
    }

    const minutes =
      timerOpt === '15'
        ? 15
        : timerOpt === '30'
          ? 30
          : timerOpt === '60'
            ? 60
            : timerOpt === '120'
              ? 120
              : Math.max(1, customMin);

    timerEndAtRef.current = Date.now() + minutes * 60_000;
  }, [timerOpt, customMin]);

  useEffect(() => {
    if (timerOpt === 'disabled') return;
    const interval = window.setInterval(() => {
      const endAt = timerEndAtRef.current;
      if (!endAt || Date.now() < endAt) return;

      timerEndAtRef.current = null;
      if (typeof document !== 'undefined') {
        document.querySelectorAll('video, audio').forEach((el) => {
          try {
            (el as HTMLMediaElement).pause();
          } catch (err) {
            logger.debug('GlobalSettingsBridge', 'Media pause skipped', { err });
          }
        });
      }
      addToast(
        tx(
          language,
          'Sleep timer ended — playback paused.',
          'Timer pemutaran selesai — video dijeda.'
        ),
        'info'
      );
      void updateSettingsGroup('other-settings', { playbackTimerOption: 'disabled' });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerOpt, addToast, language]);

  // Sync External Auto-PiP native Android setting (S07-10)
  useEffect(() => {
    try {
      window.AndroidPlayer?.setExternalAutoPipEnabled?.(Boolean(settings.playback.externalAutoPip));
    } catch {}
  }, [settings.playback.externalAutoPip]);

  // Global '?' Keyboard Shortcuts help modal (B-02)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Clipboard Auto-Jump ONLY on explicit user focus or paste (S05-04)
  useEffect(() => {
    if (!settings['other-settings'].clipboardAutoJump) {
      setClipboardCandidate(null);
      return;
    }

    const inspectText = (txt: string) => {
      const route = parseKuroTubeClipboardUrl(txt);
      if (route && route !== lastClipboardSeenRef.current) {
        lastClipboardSeenRef.current = route;
        setClipboardCandidate(route);
      }
    };

    const onPaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      const txt = e.clipboardData?.getData('text') || '';
      if (txt) inspectText(txt);
    };

    const onFocus = async () => {
      try {
        if (navigator.clipboard?.readText && document.hasFocus()) {
          const txt = await navigator.clipboard.readText();
          if (txt) inspectText(txt);
        }
      } catch (err) {
        logger.debug('GlobalSettingsBridge', 'Clipboard read skipped (permission or gesture)', { err });
      }
    };

    window.addEventListener('paste', onPaste);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('paste', onPaste);
      window.removeEventListener('focus', onFocus);
    };
  }, [settings['other-settings'].clipboardAutoJump]);

  // PWA Service Worker update available banner & S05-03 Auto-prepare on Wi-Fi
  useEffect(() => {
    const onUpdate = (ev: Event) => {
      const reg = (ev as CustomEvent<{ registration?: ServiceWorkerRegistration }>).detail?.registration || null;
      setSwUpdateReg(reg);
    };
    window.addEventListener('kurotube:sw-update-available', onUpdate);
    return () => window.removeEventListener('kurotube:sw-update-available', onUpdate);
  }, []);

  useEffect(() => {
    if (!settings['other-settings'].autoPreparePackagesOnWifi) return;
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const checkAndPrepare = () => {
      const net = getNetworkEnvironmentInfo();
      if (!net.isWifiOrUnmetered) return;
      navigator.serviceWorker
        .getRegistration?.()
        .then((reg) => {
          reg?.update?.().catch(() => {});
        })
        .catch(() => {});
    };
    checkAndPrepare();
    window.addEventListener('online', checkAndPrepare);
    return () => window.removeEventListener('online', checkAndPrepare);
  }, [settings['other-settings'].autoPreparePackagesOnWifi]);

  // PWA beforeinstallprompt capture
  useEffect(() => {
    const onInstallPrompt = (e: Event) => {
      e.preventDefault();
      (window as any).__kuroDeferredInstallPrompt = e;
      window.dispatchEvent(new CustomEvent('kurotube:pwa-install-ready'));
    };
    window.addEventListener('beforeinstallprompt', onInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onInstallPrompt);
  }, []);

  // In-App Top Notification Banner Reminder (S03-24)
  useEffect(() => {
    const showTopBanner = (item: NotificationItem) => {
      const isSecurity = String(item.type || '').includes('security');
      if (!settings.notification.inAppTopBannerReminder) return;
      if (settings.notification.doNotDisturb && !(isSecurity && settings.notification.accountSecurityNotification)) {
        return;
      }
      setTopBannerNotif(item);
      if (topBannerTimerRef.current) window.clearTimeout(topBannerTimerRef.current);
      topBannerTimerRef.current = window.setTimeout(() => setTopBannerNotif(null), 6500);
    };

    if (!storeNotifHydratedRef.current) {
      storeNotifications.forEach((n) => seenStoreNotifIdsRef.current.add(n.id));
      storeNotifHydratedRef.current = true;
    } else {
      for (const n of storeNotifications) {
        if (!seenStoreNotifIdsRef.current.has(n.id)) {
          seenStoreNotifIdsRef.current.add(n.id);
          if (!n.read) showTopBanner(n);
        }
      }
    }
  }, [
    storeNotifications,
    settings.notification.inAppTopBannerReminder,
    settings.notification.doNotDisturb,
    settings.notification.accountSecurityNotification,
  ]);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user?.id) return;
    let hydrated = false;
    const seenIds = new Set<string>();
    const unsub = subscribeNotificationsForUser(user.id, (items) => {
      if (!hydrated) {
        items.forEach((n) => seenIds.add(n.id));
        hydrated = true;
        return;
      }
      for (const item of items) {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          if (!item.read) {
            const isSecurity = String(item.type || '').includes('security');
            if (
              settings.notification.inAppTopBannerReminder &&
              (!settings.notification.doNotDisturb ||
                (isSecurity && settings.notification.accountSecurityNotification))
            ) {
              setTopBannerNotif(item);
              if (topBannerTimerRef.current) window.clearTimeout(topBannerTimerRef.current);
              topBannerTimerRef.current = window.setTimeout(() => setTopBannerNotif(null), 6500);
            }
          }
        }
      }
    });
    return () => {
      unsub();
      if (topBannerTimerRef.current) window.clearTimeout(topBannerTimerRef.current);
    };
  }, [
    settings.notification.inAppTopBannerReminder,
    settings.notification.doNotDisturb,
    settings.notification.accountSecurityNotification,
  ]);

  // Scheduled Daily Digest delivery at configured HH:MM (S03-04 / scheduledDigestTime)
  useEffect(() => {
    if (!settings.notification.scheduledDigest || settings.notification.doNotDisturb) return;
    let running = false;

    const checkAndRunDigest = async () => {
      if (running) return;
      const user = authService.getCurrentUser();
      if (!user?.id) return;
      const storageKey = `kurotube_digest_last_run_${user.id}`;
      let lastKey: string | null = null;
      try {
        lastKey = localStorage.getItem(storageKey);
      } catch {}
      const { due, dateKey } = shouldTriggerScheduledDigestNow(settings, lastKey);
      if (!due) return;

      running = true;
      try {
        await generateDigestBundle({ uid: user.id, previewOnly: false });
        try {
          localStorage.setItem(storageKey, dateKey);
        } catch {}
        addToast(
          tx(
            language,
            'Your scheduled daily digest is ready in Notifications.',
            'Ringkasan harian terjadwal Anda sudah siap di Notifikasi.'
          ),
          'info'
        );
      } catch (err) {
        logger.debug('GlobalSettingsBridge', 'Scheduled digest skipped', { err });
      } finally {
        running = false;
      }
    };

    void checkAndRunDigest();
    const intervalId = window.setInterval(() => {
      void checkAndRunDigest();
    }, 30_000);
    return () => window.clearInterval(intervalId);
  }, [
    settings.notification.scheduledDigest,
    settings.notification.scheduledDigestTime,
    settings.notification.doNotDisturb,
    addToast,
    language,
  ]);

  const shortcutMap = new Map(
    (settings.advanced.keyboardShortcuts || []).map((b) => [b.action, b.key])
  );
  const shortcutsList = [
    { key: shortcutMap.get('play_pause') || 'Space / k', label: tx(language, 'Play / Pause video', 'Putar / Jeda video') },
    {
      key: `${shortcutMap.get('seek_back') || 'j / ArrowLeft'} / ${shortcutMap.get('seek_forward') || 'l / ArrowRight'}`,
      label: txf(
        language,
        'seekS',
        'Lompat -/+ {doubleTapSeekSeconds} detik',
        { doubleTapSeekSeconds: settings.playback.doubleTapSeekSeconds }
      ),
    },
    { key: shortcutMap.get('mute') || 'm', label: tx(language, 'Toggle Mute', 'Bisukan / Nyalakan suara') },
    { key: shortcutMap.get('fullscreen') || 'f', label: tx(language, 'Toggle Fullscreen', 'Layar Penuh') },
    { key: shortcutMap.get('theater') || 't', label: tx(language, 'Toggle Theater Mode', 'Mode Teater') },
    { key: shortcutMap.get('captions') || 'c', label: tx(language, 'Toggle Captions', 'Subtitle') },
    { key: shortcutMap.get('danmaku') || 'd', label: tx(language, 'Toggle Danmaku', 'Tampilkan / Sembunyikan Danmaku') },
    { key: shortcutMap.get('pip') || 'i', label: tx(language, 'Picture-in-Picture', 'Gambar dalam Gambar (PiP)') },
    { key: shortcutMap.get('help') || '?', label: tx(language, 'Open Keyboard Shortcuts', 'Buka Pintasan Keyboard') },
    { key: 'Esc', label: tx(language, 'Close open modal or menu', 'Tutup dialog atau menu aktif') },
  ];

  const localizedTopBanner = topBannerNotif ? localizeNotificationItem(topBannerNotif, language) : null;

  return (
    <>
      {/* In-App Top Notification Banner Reminder (S03-24) */}
      {localizedTopBanner && topBannerNotif && (
        <div
          role="status"
          aria-live="polite"
          data-testid="inapp_top_notification_banner"
          className="fixed top-14 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-24px)] max-w-md rounded-2xl bg-[var(--kuro-surface)] border border-[#38bdf8]/65 p-3 shadow-2xl flex items-center justify-between gap-2.5"
        >
          <button
            type="button"
            onClick={() => {
              const target = topBannerNotif.targetUrl || '/notifications';
              setTopBannerNotif(null);
              navigate(target);
            }}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4 text-[#38bdf8]" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[var(--kuro-text)] truncate">{localizedTopBanner.title}</div>
              <div className="text-[11px] text-[var(--kuro-muted)] truncate">{localizedTopBanner.message}</div>
            </div>
          </button>
          <button
            type="button"
            aria-label={tx(language, 'Dismiss notification', 'Tutup notifikasi')}
            onClick={() => setTopBannerNotif(null)}
            className="w-8 h-8 rounded-full hover:bg-white/10 text-[var(--kuro-muted)] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Clipboard Auto-Jump Toast */}
      {clipboardCandidate && (
        <div
          role="status"
          aria-live="polite"
          data-testid="clipboard_autojump_banner"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-md rounded-2xl bg-[var(--kuro-surface)] border border-[#38bdf8]/60 p-3 shadow-2xl flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Link2 className="w-4 h-4 text-[#38bdf8] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[var(--kuro-text)] truncate">
                {tx(language, 'KuroTube link detected', 'Tautan KuroTube terdeteksi')}
              </div>
              <div className="text-[10px] text-[var(--kuro-muted)] truncate">{clipboardCandidate}</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setClipboardCandidate(null)}
            >
              {tx(language, 'Ignore', 'Abaikan')}
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                const target = clipboardCandidate;
                setClipboardCandidate(null);
                navigate(target);
              }}
            >
              {tx(language, 'Open', 'Buka')}
            </Button>
          </div>
        </div>
      )}

      {/* PWA Update Available Banner */}
      {swUpdateReg && (
        <div
          role="status"
          aria-live="polite"
          data-testid="pwa_update_banner"
          className="fixed bottom-20 left-3 z-50 max-w-xs rounded-2xl bg-[var(--kuro-surface)] border border-emerald-500/60 p-3 shadow-2xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-bold text-[var(--kuro-text)]">
              {tx(language, 'New version available', 'Versi baru tersedia')}
            </span>
          </div>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              swUpdateReg.waiting?.postMessage({ type: 'SKIP_WAITING' });
              window.location.reload();
            }}
          >
            <RefreshCw className="w-3 h-3 mr-1 inline" />
            {tx(language, 'Refresh', 'Muat Ulang')}
          </Button>
        </div>
      )}

      {/* Bedtime Snooze Action (S02-02) */}
      {bedtimeActive && onSnoozeBedtime && (
        <div className="fixed bottom-20 left-3 z-40">
          <button
            type="button"
            data-testid="bedtime_snooze_button"
            onClick={() => {
              onSnoozeBedtime(Date.now() + 10 * 60_000);
              setBedtimeActive(false);
              addToast(
                tx(language, 'Bedtime snoozed for 10 minutes', 'Pengingat tidur ditunda 10 menit'),
                'info'
              );
            }}
            className="min-h-[44px] px-4 py-2 rounded-full bg-amber-950/95 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 shadow-lg cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{tx(language, 'Snooze 10m', 'Tunda 10m')}</span>
          </button>
        </div>
      )}

      {/* Global Keyboard Shortcuts Modal ('?') */}
      <Modal
        isOpen={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        title={tx(language, 'Keyboard Shortcuts', 'Pintasan Keyboard')}
      >
        <div className="space-y-2.5 text-xs">
          <p className="text-[var(--kuro-muted)] flex items-center gap-1.5">
            <Keyboard className="w-4 h-4 text-[#38bdf8]" />
            <span>
              {tx(
                language,
                'Customize playback keys anytime under Settings → Playback → Player.',
                'Ubah tombol pemutar kapan saja di Pengaturan → Pemutaran → Pemutar Video.'
              )}
            </span>
          </p>
          <div className="divide-y divide-[var(--kuro-border)] rounded-xl border border-[var(--kuro-border)] bg-[var(--kuro-bg)]">
            {shortcutsList.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="text-[var(--kuro-text)] font-medium">{item.label}</span>
                <kbd className="px-2 py-1 rounded-md bg-[var(--kuro-surface)] border border-[var(--kuro-border)] text-[#38bdf8] font-mono text-[11px] font-bold">
                  {item.key}
                </kbd>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setShortcutsOpen(false);
                navigate('/settings/adv-player');
              }}
              className="text-xs font-bold text-[#38bdf8] hover:underline cursor-pointer"
            >
              {tx(language, 'Edit shortcuts', 'Atur pintasan')}
            </button>
            <Button size="sm" variant="primary" onClick={() => setShortcutsOpen(false)}>
              {tx(language, 'Close', 'Tutup')}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
