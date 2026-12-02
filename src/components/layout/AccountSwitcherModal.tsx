import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Users, X, Check, UserPlus, LogOut, Baby, User } from 'lucide-react';
import { authService, AuthUser } from '../../services';
import { idbGetAll } from '../../services/local/indexedDb';
import { useToastStore } from '../../store/useToastStore';
import { useAppStore } from '../../store/useAppStore';
import { AnimatedBackdrop, AnimatedModalDialog } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { tx, txf } from '../../i18n';

interface AccountSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountSwitcherModal: React.FC<AccountSwitcherModalProps> = React.memo(({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const language = useAppStore((s) => s.language);
  const isEn = language === 'en';

  const [users, setUsers] = useState<AuthUser[]>([]);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [switchingUid, setSwitchingUid] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    idbGetAll<AuthUser>('users')
      .then((list) => {
        if (!cancelled) setUsers(Array.isArray(list) ? list : []);
      })
      .catch(() => {
        if (!cancelled) setUsers([]);
      });
    setCurrentUser(authService.getCurrentUser());
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelectUser = useCallback(
    async (uid: string) => {
      if (switchingUid) return;
      setSwitchingUid(uid);
      try {
        const u = await authService.switchUser(uid);
        soundManager.playConfirm();
        setCurrentUser(u);
        addToast(
          txf(language, "switchedTo_2", "Beralih ke akun {displayName}!", { displayName: u.displayName }),
          'success'
        );
        onClose();
      } catch (err: any) {
        addToast(err?.message || (tx(language, "Failed to switch account", "Gagal beralih akun")), 'error');
      } finally {
        setSwitchingUid(null);
      }
    },
    [switchingUid, addToast, isEn, onClose]
  );

  const handleSwitchSubProfile = useCallback(
    async (profId: string) => {
      try {
        const u = await authService.switchSubProfile(profId);
        soundManager.playConfirm();
        setCurrentUser(u);
        const activeProf = u.profiles?.find((p) => p.id === profId);
        addToast(
          txf(language, "switchedToProfile", "Beralih ke profil: {value1}", { value1: activeProf?.name ?? '' }),
          'success'
        );
        onClose();
      } catch (err: any) {
        addToast(err?.message || (tx(language, "Failed to switch profile", "Gagal beralih profil")), 'error');
      }
    },
    [addToast, isEn, onClose]
  );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          key="account-switcher-root"
          className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-5 font-['KuroFont'] select-none"
        >
          <AnimatedBackdrop
            data-sfx="cancel"
            onClick={onClose}
            className="fixed inset-0 bg-[#02060f]/82"
          />

          <AnimatedModalDialog
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-[435px] max-h-[min(470px,74vh)] flex flex-col rounded-[24px] border border-[#1b2942] bg-[#0a1322] shadow-[0_24px_64px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            {/* Subtle Dotted Matrix & Top Cyan Ambient Glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-55"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.14) 0%, transparent 58%)',
              }}
            />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-4 pb-3 border-b border-[#18253b]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#22d3ee]/15 border border-[#22d3ee]/35 text-[#22d3ee] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-extrabold text-white truncate leading-tight">
                    {tx(language, "Switch Account & Profile", "Ganti Akun & Profil")}
                  </h3>
                  <p className="text-[10.5px] text-slate-400 truncate mt-0.5">
                    {tx(language, "Choose an active KuroTube account", "Pilih akun aktif KuroTube Anda")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                aria-label={tx(language, "Close account switcher", "Tutup ganti akun")}
                className="kuro-press w-8 h-8 rounded-full bg-[#131e33] hover:bg-[#1a2944] border border-[#243554] text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="relative z-10 flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {currentUser && Array.isArray(currentUser.profiles) && currentUser.profiles.length > 1 && (
                <div className="p-2.5 rounded-2xl bg-[#0e192d]/90 border border-[#1d2e4a]">
                  <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                    {txf(language, "profilesInThisAccount", "Profil di Akun Ini ({displayName})", { displayName: currentUser.displayName })}
                  </span>
                  <div className="space-y-1.5">
                    {currentUser.profiles.map((p) => {
                      const isActiveProf = currentUser.activeProfileId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          data-sfx="none"
                          onClick={() => handleSwitchSubProfile(p.id)}
                          className={`kuro-press w-full p-2.5 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                            isActiveProf
                              ? 'bg-[#22d3ee]/15 border border-[#22d3ee]/50 text-white'
                              : 'bg-[#09111f]/70 border border-transparent hover:border-[#243554] text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={p.avatarUrl}
                              alt={p.name}
                              loading="lazy"
                              decoding="async"
                              className="w-8 h-8 rounded-full object-cover border border-white/15 shrink-0"
                            />
                            <div className="text-left min-w-0">
                              <span className="text-xs font-bold block leading-tight truncate">
                                {p.name}
                              </span>
                              <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                                {p.type === 'kids' ? (
                                  <>
                                    <Baby className="w-3 h-3 text-amber-400" />
                                    <span>{tx(language, "Kids Profile", "Profil Anak (Kids Mode)")}</span>
                                  </>
                                ) : (
                                  <>
                                    <User className="w-3 h-3 text-[#22d3ee]" />
                                    <span>Standard</span>
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                          {isActiveProf && (
                            <span className="w-5 h-5 rounded-full bg-[#22d3ee] text-[#041320] flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {tx(language, "Saved Accounts", "Daftar Akun Tersimpan")}
                  </span>
                </div>

                {users.length === 0 ? (
                  <div className="p-5 rounded-2xl bg-[#0d172a] border border-[#1a2942] text-center">
                    <p className="text-xs text-slate-400">
                      {tx(language, "No saved accounts yet. Sign in to add an account.", "Belum ada akun tersimpan. Silakan masuk untuk menambahkan akun.")}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {users.map((u) => {
                      const isCurrent = currentUser?.id === u.id;
                      const isSwitching = switchingUid === u.id;
                      return (
                        <button
                          key={u.id}
                          type="button"
                          data-sfx="none"
                          disabled={!!switchingUid}
                          onClick={() => handleSelectUser(u.id)}
                          className={`kuro-press w-full p-2.5 rounded-xl flex items-center justify-between gap-2.5 transition-colors cursor-pointer kuro-compact-row ${
                            isCurrent
                              ? 'bg-[#102138] border border-[#22d3ee]/70 shadow-[0_0_16px_rgba(34,211,238,0.12)]'
                              : 'bg-[#0d1729]/90 border border-[#1b2b46] hover:border-[#2c456e] hover:bg-[#111e35]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <div className="relative shrink-0">
                              <img
                                src={u.avatarUrl}
                                alt={u.displayName}
                                loading="lazy"
                                decoding="async"
                                className={`w-9 h-9 rounded-full object-cover border-2 ${
                                  isCurrent ? 'border-[#22d3ee]' : 'border-[#243554]'
                                }`}
                              />
                              {isCurrent && (
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#102138]" />
                              )}
                            </div>
                            <div className="text-left min-w-0 flex-1">
                              <span className="text-[13px] font-bold text-white block leading-tight truncate">
                                {u.displayName}
                              </span>
                              <span className="text-[11px] text-slate-400 block truncate mt-0.5">
                                @{u.username}
                              </span>
                            </div>
                          </div>

                          {(isSwitching || isCurrent) && (
                            <div className="flex items-center shrink-0">
                              {isSwitching ? (
                                <div className="w-5 h-5 border-2 border-[#22d3ee]/30 border-t-[#22d3ee] rounded-full animate-spin" />
                              ) : (
                                <span className="w-5 h-5 rounded-full bg-[#22d3ee] text-[#041320] flex items-center justify-center">
                                  <Check className="w-3 h-3 stroke-[3.2]" />
                                </span>
                              )}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="relative z-10 px-4 py-3 border-t border-[#18253b] bg-[#08101d]/90 space-y-1.5">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/login');
                }}
                className="kuro-press w-full py-2.5 px-4 rounded-xl bg-[#111d33] hover:bg-[#172845] border border-[#213457] hover:border-[#22d3ee]/50 text-xs font-bold text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-[#22d3ee]" />
                <span>{tx(language, "Add Another Account", "Tambah Akun Lain")}</span>
              </button>

              {currentUser && (
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={async () => {
                    await authService.logout();
                    addToast(
                      tx(language, "Signed out of all accounts", "Berhasil keluar dari akun"),
                      'info'
                    );
                    onClose();
                  }}
                  className="kuro-press w-full py-1.5 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{tx(language, "Sign Out of All Accounts", "Keluar dari Semua Akun")}</span>
                </button>
              )}
            </div>
          </AnimatedModalDialog>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
});
AccountSwitcherModal.displayName = 'AccountSwitcherModal';
