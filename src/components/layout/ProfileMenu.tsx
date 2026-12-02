import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Avatar } from '../common/Displays';
import { authService, AuthUser } from '../../services';
import { useToastStore } from '../../store/useToastStore';
import { AccountSwitcherModal } from './AccountSwitcherModal';
import { Users, Wrench, ChevronRight } from 'lucide-react';
import { StudioIcon } from '../icons/KuroIcons';
import {
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  getBackdropTransition,
  getPopoverTransition,
  useAppReducedMotion,
} from '../../config/transitions';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface ProfileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileMenu: React.FC<ProfileMenuProps> = React.memo(({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const addToast = useToastStore((s) => s.addToast);
  const reducedMotion = useAppReducedMotion();
  const { t } = useT();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [isAccountSwitcherOpen, setIsAccountSwitcherOpen] = useState(false);

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => {
      setCurrentUser(u);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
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

  const handleLogout = useCallback(async () => {
    await authService.logout();
    addToast(
      t('You have signed out of your account.', 'Anda telah keluar dari akun.'),
      'info'
    );
    onClose();
  }, [addToast, onClose, t]);

  const closeSwitcher = useCallback(() => setIsAccountSwitcherOpen(false), []);

  const backdropCfg = getBackdropTransition(reducedMotion);
  const popoverCfg = getPopoverTransition(reducedMotion, -6);

  const menuOverlay = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 font-['KuroFont',sans-serif]">
          <motion.div
            ref={backdropRef}
            initial={backdropCfg.initial}
            animate={backdropCfg.animate}
            exit={backdropCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(backdropRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(backdropRef.current)}
            className="fixed inset-0 bg-[#02060f]/75"
            data-sfx="cancel"
            onClick={onClose}
          />

          <motion.div
            ref={menuRef}
            initial={popoverCfg.initial}
            animate={popoverCfg.animate}
            exit={popoverCfg.exit}
            onAnimationStart={() => applyEphemeralCompositorHint(menuRef.current)}
            onAnimationComplete={() => clearEphemeralCompositorHint(menuRef.current)}
            className="fixed top-14 sm:top-16 right-2 sm:right-4 w-[calc(100vw-1rem)] max-w-[310px] max-h-[calc(100vh-5rem)] overflow-y-auto bg-[#141824] border border-[#242e44] rounded-2xl shadow-2xl shadow-black/90 p-3 z-50 select-none font-['KuroFont']"
            onClick={(e) => e.stopPropagation()}
          >
            {/* User Profile Header Card */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#1a2030] to-[#0e121a] border border-[#242e44]/80 flex items-center justify-between gap-3 mb-2">
              <div
                data-sfx="navigation"
                className="flex items-center gap-3 min-w-0 cursor-pointer"
                onClick={() => {
                  onClose();
                  navigate(
                    currentUser
                      ? `/channel/${currentUser.username}?mode=creator`
                      : '/login'
                  );
                }}
              >
                <div className="relative shrink-0">
                  <Avatar
                    src={currentUser?.avatarUrl}
                    fallbackText={currentUser ? (currentUser.displayName || 'KU').slice(0, 2).toUpperCase() : 'KU'}
                    size="md"
                    online={!!currentUser}
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-white truncate leading-tight">
                    {currentUser ? currentUser.displayName : t('Guest', 'Tamu (Guest)')}
                  </span>
                  <span className="text-xs text-slate-400 truncate mt-0.5">
                    {currentUser ? `@${currentUser.username}` : t('Guest Mode', 'Mode Tanpa Akun')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                data-sfx={currentUser ? 'regular' : 'navigation'}
                onClick={() => {
                  onClose();
                  if (currentUser) {
                    setIsAccountSwitcherOpen(true);
                  } else {
                    navigate('/login');
                  }
                }}
                className="kuro-press px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#2596be]/20 text-[#38bdf8] border border-[#2596be]/40 hover:bg-[#2596be]/30 transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>{currentUser ? t('Switch', 'Ganti') : t('Sign In', 'Masuk')}</span>
              </button>
            </div>

            {/* Menu List */}
            <div className="space-y-1">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  if (currentUser) {
                    navigate(`/channel/${currentUser.username}?mode=creator`);
                  } else {
                    navigate('/channel?mode=creator');
                  }
                }}
                className="kuro-press w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#2596be]/15 border border-[#2596be]/30 flex items-center justify-center text-[#38bdf8] shrink-0 group-hover:scale-105 transition-transform">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white truncate">
                      {t('Channel & Profile', 'Saluran & Profil')}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {currentUser
                        ? t('Manage videos & branding', 'Kelola video & branding')
                        : t('Open Creator Studio', 'Buka Studio Kreator')}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 shrink-0" />
              </button>

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/studio');
                }}
                className="kuro-press w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 flex items-center justify-center text-[#38bdf8] shrink-0 group-hover:scale-105 transition-transform">
                    <StudioIcon size={17} active />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#38bdf8] truncate">
                      KuroTube Studio
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {t('Upload, AI subtitles & analytics', 'Unggah, subtitle AI & analitik')}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 shrink-0" />
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => {
                  onClose();
                  setIsAccountSwitcherOpen(true);
                }}
                className="kuro-press w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-400/35 flex items-center justify-center text-violet-300 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <Users className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white truncate">
                      {t('Switch Account & Profile', 'Ganti Akun & Profil')}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {t('Multi-account & Kids Profile', 'Multi-akun & Profil Anak')}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 shrink-0" />
              </button>

              {currentUser?.role === 'admin' && (
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => {
                    onClose();
                    navigate('/admin');
                  }}
                  className="kuro-press w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2596be]/25 to-emerald-500/20 border border-[#38bdf8]/40 flex items-center justify-center text-[#38bdf8] shrink-0 group-hover:scale-105 transition-transform">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#38bdf8] truncate">
                        {t('Admin Panel & Upload', 'Panel Admin & Upload')}
                      </span>
                      <span className="text-[11px] text-slate-400 truncate">
                        {t('Demo Seeder, Moderation & Banners', 'Demo Seeder, Moderasi & Banner')}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#2596be]/20 text-[#38bdf8] border border-[#38bdf8]/40 font-bold shrink-0">
                    ADMIN
                  </span>
                </button>
              )}

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/dev/data');
                }}
                className="kuro-press w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300 shrink-0 group-hover:scale-105 transition-transform">
                    <Wrench className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-amber-300 group-hover:text-amber-200 truncate">
                      Dev Data &amp; Mailbox
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {t('Local data & email inspector', 'Inspeksi data & email lokal')}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-900/40 text-amber-400 border border-amber-700/50 font-bold shrink-0">
                  DEV
                </span>
              </button>
            </div>

            {currentUser && (
              <div className="mt-2 pt-2 border-t border-[#242e44]/80">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={handleLogout}
                  className="kuro-press w-full flex items-center gap-3 p-2 rounded-xl text-xs sm:text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-colors text-left cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                  </div>
                  <span>{t('Sign Out', 'Keluar dari Akun')}</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {typeof document !== 'undefined' ? createPortal(menuOverlay, document.body) : null}

      <AccountSwitcherModal
        isOpen={isAccountSwitcherOpen}
        onClose={closeSwitcher}
      />
    </>
  );
});
ProfileMenu.displayName = 'ProfileMenu';
