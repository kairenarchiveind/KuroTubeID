import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Fingerprint, Lock, LogOut, ShieldAlert, Delete } from 'lucide-react';
import { authService, AuthUser } from '../../services';
import {
  getMfaCredentialDoc,
  getWebAuthnCapability,
  lockAppNow,
  markAppLockUnlocked,
  shouldShowAppLockOverlay,
  subscribeAppLock,
  verifyAppLockPin,
  verifyPasskey,
} from '../../services/securityService';
import { MfaCredentialDoc } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { EASE_ENTER, useAppReducedMotion } from '../../config/transitions';
import { soundManager } from '../../services/soundManager';
import { tx, txf } from '../../i18n';

export const AppLockOverlay: React.FC = () => {
  const language = useAppStore((s) => s.language);
  const isEn = language === 'en';
  const reduced = useAppReducedMotion();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [mfaDoc, setMfaDoc] = useState<MfaCredentialDoc | null>(null);
  const [locked, setLocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  const inactivityTimerRef = useRef<number | null>(null);

  const refreshLockState = useCallback(async () => {
    const user = authService.getCurrentUser();
    if (!user) {
      setMfaDoc(null);
      setLocked(false);
      return;
    }
    const doc = await getMfaCredentialDoc(user.id).catch(() => null);
    setMfaDoc(doc);
    setLocked(shouldShowAppLockOverlay(doc));
  }, []);

  useEffect(() => {
    const unsubAuth = authService.onAuthStateChanged((u) => {
      setCurrentUser(u);
      void refreshLockState();
    });
    const unsubLock = subscribeAppLock(() => {
      void refreshLockState();
    });
    void refreshLockState();
    return () => {
      unsubAuth();
      unsubLock();
    };
  }, [refreshLockState]);

  // Background hide / re-open lock via visibilitychange
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => {
      if (!mfaDoc?.appLockEnabled) return;
      if (document.visibilityState === 'hidden' && mfaDoc.appLockHideOnBackground) {
        lockAppNow('background');
        setLocked(true);
      } else if (document.visibilityState === 'visible') {
        setLocked(shouldShowAppLockOverlay(mfaDoc));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [mfaDoc]);

  // Auto-lock inactivity watchdog
  useEffect(() => {
    if (!mfaDoc?.appLockEnabled || !mfaDoc.appLockAutoMinutes || mfaDoc.appLockAutoMinutes <= 0 || locked) {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }
      return;
    }

    const resetTimer = () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      inactivityTimerRef.current = window.setTimeout(() => {
        lockAppNow('inactivity');
        setLocked(true);
      }, mfaDoc.appLockAutoMinutes * 60_000);
    };

    resetTimer();
    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [mfaDoc?.appLockEnabled, mfaDoc?.appLockAutoMinutes, locked]);

  const handleVerifyPin = useCallback(
    async (candidatePin: string) => {
      if (!candidatePin || verifying) return;
      setVerifying(true);
      setErrorMsg(null);
      try {
        const ok = await verifyAppLockPin(candidatePin);
        if (ok) {
          soundManager.playConfirm();
          setPinInput('');
          setLocked(false);
        } else {
          soundManager.playCancel();
          setPinInput('');
          setErrorMsg(tx(language, "Incorrect App Lock PIN.", "PIN Kunci Aplikasi salah."));
        }
      } catch (err: any) {
        setErrorMsg(err?.message || (tx(language, "Failed to verify PIN.", "Gagal memverifikasi PIN.")));
      } finally {
        setVerifying(false);
      }
    },
    [verifying, isEn]
  );

  const handlePasskeyUnlock = useCallback(async () => {
    if (!currentUser || verifying) return;
    setVerifying(true);
    setErrorMsg(null);
    try {
      const ok = await verifyPasskey(currentUser.id);
      if (ok) {
        markAppLockUnlocked();
        soundManager.playConfirm();
        setPinInput('');
        setLocked(false);
      } else {
        setErrorMsg(tx(language, "Passkey verification cancelled.", "Verifikasi Passkey dibatalkan."));
      }
    } catch (err: any) {
      setErrorMsg(err?.message || (tx(language, "Passkey unavailable.", "Passkey tidak tersedia.")));
    } finally {
      setVerifying(false);
    }
  }, [currentUser, verifying, isEn]);

  const handleDigit = (digit: string) => {
    if (verifying || pinInput.length >= 8) return;
    const next = pinInput + digit;
    setPinInput(next);
    setErrorMsg(null);
    if (next.length >= 4 && next.length === 6) {
      // Also allow manual submit for 4-8 digit PINs
    }
  };

  const canPasskey = Boolean(
    mfaDoc?.webauthnCredentials?.length && getWebAuthnCapability().supported
  );

  return (
    <AnimatePresence>
      {currentUser && locked && (
        <motion.div
          key="app_lock_overlay"
          data-testid="app_lock_overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: reduced ? 0.1 : 0.18, ease: EASE_ENTER } }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          className="fixed inset-0 z-[220] bg-[#00040C]/98 backdrop-blur-xl flex flex-col items-center justify-center p-5 font-['KuroFont'] select-none"
        >
          <div className="w-full max-w-sm rounded-3xl bg-[#0b1324] border border-[#1f3152] p-6 shadow-2xl text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#2596be]/15 border border-[#38bdf8]/40 flex items-center justify-center mb-3.5">
              <Lock className="w-7 h-7 text-[#38bdf8]" />
            </div>

            <h2 className="text-lg font-black text-white">
              {tx(language, "KuroTube Locked", "KuroTube Terkunci")}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {txf(language, "enterPinForToUnlock", "Masukkan PIN untuk {displayName}", { displayName: currentUser.displayName })}
            </p>

            {/* PIN dot display */}
            <div className="mt-5 mb-3 flex items-center justify-center gap-2 min-h-[28px]">
              {Array.from({ length: Math.max(4, pinInput.length) }).map((_, i) => (
                <span
                  key={i}
                  className={`w-3.5 h-3.5 rounded-full border transition-colors ${
                    i < pinInput.length
                      ? 'bg-[#38bdf8] border-[#38bdf8] scale-110'
                      : 'bg-slate-900 border-slate-700'
                  }`}
                />
              ))}
            </div>

            {errorMsg && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center justify-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Numeric keypad */}
            <div className="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto mt-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  data-testid={`applock_key_${d}`}
                  className="min-h-[48px] rounded-2xl bg-[#111c33] hover:bg-[#192949] border border-white/10 text-base font-extrabold text-white cursor-pointer transition-colors"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPinInput((p) => p.slice(0, -1))}
                aria-label={tx(language, "Backspace", "Hapus angka")}
                className="min-h-[48px] rounded-2xl bg-[#111c33] hover:bg-[#192949] border border-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <Delete className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                data-testid="applock_key_0"
                className="min-h-[48px] rounded-2xl bg-[#111c33] hover:bg-[#192949] border border-white/10 text-base font-extrabold text-white cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                data-testid="applock_unlock_btn"
                disabled={pinInput.length < 4 || verifying}
                onClick={() => void handleVerifyPin(pinInput)}
                className="min-h-[48px] rounded-2xl bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-45 text-white text-xs font-extrabold cursor-pointer transition-colors"
              >
                {tx(language, "Open", "Buka")}
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {canPasskey && (
                <button
                  type="button"
                  onClick={() => void handlePasskeyUnlock()}
                  data-testid="applock_passkey_btn"
                  disabled={verifying}
                  className="min-h-[44px] w-full rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>{tx(language, "Unlock with Passkey", "Buka dengan Passkey")}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setLocked(false);
                  void authService.logout();
                }}
                className="min-h-[40px] w-full rounded-xl text-slate-400 hover:text-rose-300 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{tx(language, "Sign out account", "Keluar dari akun")}</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
