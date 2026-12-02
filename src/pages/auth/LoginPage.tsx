import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, X, Check, ShieldCheck, AlertCircle, KeyRound, Fingerprint, LifeBuoy } from 'lucide-react';
import { authService, AuthUser, MfaLoginChallenge } from '../../services';
import { idbGetAll } from '../../services/local/indexedDb';
import { TakoMascot } from '../../components/mascot/TakoMascot';
import { MascotExpression } from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { useAppStore } from '../../store/useAppStore';
import {
  AnimatedBackdrop,
  AnimatedExpandablePanel,
  AnimatedModalDialog,
} from '../../components/common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import {
  consumeRecoveryCode,
  detectAndAlertNewDeviceLogin,
  verifyPasskey,
  verifyTotpChallenge,
} from '../../services/securityService';
import { tx, txf } from '../../i18n';

type MascotState = 'idle' | 'covering_eyes' | 'peeking' | 'thinking' | 'happy' | 'sad';

const mapMascotExpression = (state: MascotState): MascotExpression => {
  switch (state) {
    case 'covering_eyes':
      return 'sleeping';
    case 'peeking':
      return 'winking';
    case 'thinking':
      return 'thinking';
    case 'happy':
      return 'excited';
    case 'sad':
      return 'sad';
    default:
      return 'winking';
  }
};

export const LoginPage: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const addToast = useToastStore((s) => s.addToast);
  const language = useAppStore((s) => s.language);
  const isEn = language === 'en';

  const mountedRef = useRef(true);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mascotState, setMascotState] = useState<MascotState>('idle');

  // Google account picker modal state
  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [savedUsers, setSavedUsers] = useState<AuthUser[]>([]);
  const [googleEmailInput, setGoogleEmailInput] = useState('');

  // Stage 13 2FA challenge modal state
  const [mfaChallenge, setMfaChallenge] = useState<MfaLoginChallenge | null>(null);
  const [mfaTab, setMfaTab] = useState<'totp' | 'passkey' | 'recovery'>('totp');
  const [mfaCode, setMfaCode] = useState('');
  const [mfaBusy, setMfaBusy] = useState(false);
  const [mfaError, setMfaError] = useState<string | null>(null);

  // Check for verification token in URL: ?verify=...
  useEffect(() => {
    const verifyToken = searchParams.get('verify');
    if (!verifyToken) return;
    let cancelled = false;
    authService.verifyEmail(verifyToken).then((success) => {
      if (cancelled || !mountedRef.current) return;
      if (success) {
        addToast(
          tx(language, "Your email has been verified! Please sign in.", "Email Anda berhasil diverifikasi! Silakan masuk."),
          'success'
        );
        setMascotState('happy');
      } else {
        addToast(
          tx(language, "Verification token is invalid or expired.", "Token verifikasi tidak valid atau telah kedaluwarsa."),
          'error'
        );
      }
    }).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [searchParams, addToast, isEn]);

  const handleOpenGooglePicker = useCallback(async () => {
    setErrorMessage(null);
    setMascotState('thinking');
    try {
      const users = await idbGetAll<AuthUser>('users');
      if (!mountedRef.current) return;
      setSavedUsers(Array.isArray(users) ? users : []);
    } catch {
      if (mountedRef.current) setSavedUsers([]);
    }
    if (mountedRef.current) setShowGooglePicker(true);
  }, []);

  const finishAuthenticatedLogin = useCallback(
    (user: AuthUser, session: { userAgent?: string; [k: string]: any }, toastMsg: string) => {
      void detectAndAlertNewDeviceLogin(user, session as any).catch(() => {});
      soundManager.playConfirm();
      setMfaChallenge(null);
      setMfaCode('');
      setMfaError(null);
      setShowGooglePicker(false);
      setMascotState('happy');
      addToast(toastMsg, 'success');
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => {
        if (mountedRef.current) navigate('/');
      }, 150);
    },
    [addToast, navigate]
  );

  const openMfaModal = useCallback((challenge: MfaLoginChallenge) => {
    setMfaChallenge(challenge);
    const defaultTab: 'totp' | 'passkey' | 'recovery' =
      challenge.webauthnCount > 0 && !challenge.totpEnabled
        ? 'passkey'
        : challenge.totpEnabled
          ? 'totp'
          : 'recovery';
    setMfaTab(defaultTab);
    setMfaCode('');
    setMfaError(null);
    setShowGooglePicker(false);
    setMascotState('thinking');
  }, []);

  const handleVerifyMfa = useCallback(
    async (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      if (!mfaChallenge || !authService.completeMfaLogin) return;
      setMfaError(null);
      setMfaBusy(true);
      try {
        if (mfaTab === 'totp') {
          const ok = await verifyTotpChallenge(mfaChallenge.uid, mfaCode);
          if (!ok) throw new Error(tx(language, "Invalid authenticator code.", "Kode autentikator tidak valid."));
        } else if (mfaTab === 'passkey') {
          const ok = await verifyPasskey(mfaChallenge.uid);
          if (!ok) throw new Error(tx(language, "Passkey verification cancelled.", "Verifikasi Passkey dibatalkan."));
        } else {
          const ok = await consumeRecoveryCode(mfaChallenge.uid, mfaCode);
          if (!ok) throw new Error(tx(language, "Invalid or already used recovery code.", "Kode pemulihan tidak valid atau sudah terpakai."));
        }
        const res = await authService.completeMfaLogin(mfaChallenge.uid, mfaChallenge.source);
        if (!mountedRef.current) return;
        finishAuthenticatedLogin(
          res.user,
          res.session,
          txf(language, "twoStepVerificationPassedWelcomeBack", "Verifikasi 2 langkah berhasil. Selamat datang kembali, {displayName}!", { displayName: res.user.displayName })
        );
      } catch (err: any) {
        if (!mountedRef.current) return;
        setMfaError(
          err?.message ||
            (tx(language, "Verification failed. Please check your code.", "Verifikasi gagal. Periksa kembali kode Anda."))
        );
      } finally {
        if (mountedRef.current) setMfaBusy(false);
      }
    },
    [mfaChallenge, mfaTab, mfaCode, isEn, finishAuthenticatedLogin]
  );

  const handleGoogleAccountSelect = useCallback(async (payload: {
    email?: string;
    displayName?: string;
    avatarUrl?: string;
  }) => {
    setGoogleLoading(true);
    setMascotState('thinking');
    try {
      const step = authService.beginGoogleLogin
        ? await authService.beginGoogleLogin(payload)
        : { status: 'authenticated' as const, ...(await authService.loginWithGoogle(payload)) };
      if (!mountedRef.current) return;

      if (step.status === 'mfa_required') {
        openMfaModal(step);
        return;
      }

      finishAuthenticatedLogin(
        step.user,
        step.session,
        txf(language, "signedInWithGoogleAs", "Berhasil masuk via Google sebagai {displayName}!", { displayName: step.user.displayName })
      );
    } catch (err: any) {
      if (!mountedRef.current) return;
      setShowGooglePicker(false);
      setErrorMessage(
        err?.message ||
          (tx(language, "Google sign-in failed. Please try again.", "Gagal masuk dengan Google. Silakan coba lagi."))
      );
      setMascotState('sad');
    } finally {
      if (mountedRef.current) setGoogleLoading(false);
    }
  }, [finishAuthenticatedLogin, isEn, openMfaModal]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!emailOrUsername.trim()) {
      setErrorMessage(
        tx(language, "Please enter your KuroTube email or username", "Harap masukkan email atau username KuroTube Anda")
      );
      setMascotState('sad');
      return;
    }
    if (!password) {
      setErrorMessage(tx(language, "Please enter your password", "Harap masukkan kata sandi Anda"));
      setMascotState('sad');
      return;
    }

    setLoading(true);
    setMascotState('thinking');

    try {
      const creds = { emailOrUsername, password, rememberMe };
      const step = authService.beginPasswordLogin
        ? await authService.beginPasswordLogin(creds)
        : { status: 'authenticated' as const, ...(await authService.login(creds)) };

      if (!mountedRef.current) return;
      if (step.status === 'mfa_required') {
        openMfaModal(step);
        return;
      }

      finishAuthenticatedLogin(
        step.user,
        step.session,
        txf(language, "welcomeBackToKurotube", "Selamat datang kembali di KuroTube, {displayName}!", { displayName: step.user.displayName })
      );
    } catch (err: any) {
      if (!mountedRef.current) return;
      setErrorMessage(
        err?.message ||
          (tx(language, "Sign in failed. Please verify your credentials.", "Gagal masuk. Periksa kembali kredensial akun KuroTube Anda."))
      );
      setMascotState('sad');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [emailOrUsername, password, rememberMe, isEn, finishAuthenticatedLogin, openMfaModal]);

  return (
    <div className="flex-1 min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] w-full bg-[#040812] flex flex-col justify-center items-center p-3 sm:p-5 font-['KuroFont'] relative overflow-x-hidden select-none">
      {/* Zero-blur GPU radial ambient glows */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[340px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34, 211, 238, 0.14) 0%, rgba(34, 211, 238, 0.04) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-24 right-1/4 w-[420px] h-[320px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 150, 190, 0.12) 0%, rgba(37, 150, 190, 0.03) 45%, transparent 72%)',
        }}
      />

      {/* Main Auth Card (GPU composited, balanced 4:5 reference proportion, centered in middle) */}
      <div
        className="my-auto w-full max-w-[435px] rounded-[24px] border border-[#1b2942] bg-[#0a1322] shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative z-10 overflow-hidden"
      >
        {/* Dotted Matrix Pattern & Top Radial Cyan Glow inside card */}
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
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
              'radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.16) 0%, rgba(14, 165, 233, 0.05) 38%, transparent 68%)',
          }}
        />

        {/* Top-Right Close Button */}
        <button
          type="button"
          data-sfx="cancel"
          onClick={() => navigate('/')}
          aria-label={tx(language, "Close sign in", "Tutup halaman masuk")}
          className="kuro-press absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-[#131e33]/90 hover:bg-[#1a2944] border border-[#243554] text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Card Content */}
        <div className="relative z-10 px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5">
          {/* App Mascot Centerpiece */}
          <div className="flex flex-col items-center justify-center mb-3.5">
            <div className="relative flex items-center justify-center mb-1.5">
              <div
                className="absolute w-28 h-28 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(34, 211, 238, 0.24) 0%, rgba(34, 211, 238, 0.06) 45%, transparent 72%)',
                }}
              />
              <TakoMascot
                expression={mapMascotExpression(mascotState)}
                size={68}
                animated={true}
                interactive={true}
                ignoreGlobalMood={true}
                hideDialogueAndEmojis={true}
                showSpeechOnTap={false}
                showBubbleOnTap={false}
                soundEnabled={false}
                onClick={() =>
                  setMascotState((prev) => (prev === 'happy' ? 'idle' : 'happy'))
                }
              />
            </div>

            <h1 className="text-[22px] sm:text-[24px] font-black text-white text-center tracking-tight leading-tight">
              {tx(language, "Sign in to KuroTube", "Masuk ke KuroTube")}
            </h1>
            <p className="text-[11.5px] sm:text-xs text-slate-400 mt-1 text-center leading-snug max-w-[330px]">
              {tx(language, "Please enter your KuroTube account details.", "Silakan masukkan detail akun KuroTube Anda.")}
            </p>
          </div>

          {/* Login via Google Button */}
          <button
            type="button"
            data-sfx="regular"
            onClick={handleOpenGooglePicker}
            disabled={loading || googleLoading}
            className="kuro-press w-full py-2.5 px-4 rounded-xl bg-[#0e1b33]/90 hover:bg-[#142544] border border-[#1f3458] hover:border-[#2e4c7d] text-white font-bold text-[13px] flex items-center justify-center gap-2.5 transition-colors duration-150 disabled:opacity-60 cursor-pointer shadow-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.54 1.69 14.96.6 12 .6 7.36.6 3.36 3.26 1.41 7.14l3.73 2.9C6.02 7.36 8.76 5.04 12 5.04z"
              />
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.82-.07-1.61-.21-2.37H12v4.49h6.45c-.28 1.49-1.12 2.75-2.39 3.6l3.69 2.86c2.16-1.99 3.74-4.92 3.74-8.58z"
              />
              <path
                fill="#FBBC05"
                d="M5.14 14.96A7.13 7.13 0 0 1 4.77 12c0-1.03.18-2.02.49-2.96l-3.73-2.9A11.89 11.89 0 0 0 .25 12c0 1.92.46 3.74 1.28 5.36l3.61-2.4z"
              />
              <path
                fill="#34A853"
                d="M12 23.4c3.24 0 5.96-1.07 7.95-2.91l-3.69-2.86c-1.07.72-2.44 1.15-4.26 1.15-3.24 0-5.98-2.32-6.86-5.42l-3.61 2.4C3.48 20.74 7.45 23.4 12 23.4z"
              />
            </svg>
            <span>{tx(language, "Sign in with Google", "Masuk via Google")}</span>
          </button>

          {/* Divider: ATAU */}
          <div className="my-3.5 flex items-center gap-3">
            <div className="flex-1 h-px bg-[#1a2942]" />
            <span className="text-[10px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
              {tx(language, "OR", "ATAU")}
            </span>
            <div className="flex-1 h-px bg-[#1a2942]" />
          </div>

          {/* Error Alert Box */}
          <AnimatedExpandablePanel isOpen={!!errorMessage} className="mb-3">
            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-red-950/45 border border-red-800/80 text-red-200 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1 font-medium leading-snug">{errorMessage}</div>
              </div>
            )}
          </AnimatedExpandablePanel>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-2.5">
            {/* Email or Username Input */}
            <div className="relative flex items-center bg-[#0b1526]/90 border border-[#1d2e4a] focus-within:border-[#22d3ee] focus-within:ring-1 focus-within:ring-[#22d3ee]/40 rounded-xl transition-colors duration-150">
              <div className="pl-3.5 text-slate-400 flex items-center pointer-events-none">
                <Mail className="w-[17px] h-[17px]" />
              </div>
              <input
                type="text"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                onFocus={() => {
                  if (mascotState === 'covering_eyes' || mascotState === 'sad') {
                    setMascotState('idle');
                  }
                }}
                placeholder={
                  tx(language, "Enter your email or username...", "Masukkan email atau username Anda...")
                }
                aria-label={tx(language, "Email or username", "Email atau username")}
                className="w-full bg-transparent px-3 py-2.5 text-[13px] text-white placeholder-slate-500 outline-none select-text"
                autoComplete="username"
              />
            </div>

            {/* Password Input */}
            <div className="relative flex items-center bg-[#0b1526]/90 border border-[#1d2e4a] focus-within:border-[#22d3ee] focus-within:ring-1 focus-within:ring-[#22d3ee]/40 rounded-xl transition-colors duration-150">
              <div className="pl-3.5 text-slate-400 flex items-center pointer-events-none">
                <Lock className="w-[17px] h-[17px]" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setMascotState('covering_eyes')}
                onBlur={() => {
                  if (mascotState === 'covering_eyes') {
                    setMascotState('idle');
                  }
                }}
                placeholder={
                  tx(language, "Enter your password...", "Masukkan kata sandi...")
                }
                aria-label={tx(language, "Password", "Kata sandi")}
                className="w-full bg-transparent px-3 py-2.5 text-[13px] text-white placeholder-slate-500 outline-none font-sans select-text"
                autoComplete="current-password"
              />
              <button
                type="button"
                data-sfx={showPassword ? 'toggleOff' : 'toggleOn'}
                onClick={() => {
                  const nextShow = !showPassword;
                  setShowPassword(nextShow);
                  setMascotState(nextShow ? 'peeking' : 'covering_eyes');
                }}
                aria-label={
                  showPassword
                    ? tx(language, "Hide password", "Sembunyikan kata sandi")
                    : tx(language, "Show password", "Tampilkan kata sandi")
                }
                className="pr-3.5 pl-1.5 py-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-[17px] h-[17px]" />
                ) : (
                  <Eye className="w-[17px] h-[17px]" />
                )}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-0.5 pb-0.5">
              <button
                type="button"
                data-sfx={rememberMe ? 'toggleOff' : 'toggleOn'}
                onClick={() => setRememberMe((prev) => !prev)}
                className="flex items-center gap-2 cursor-pointer select-none group"
              >
                <span
                  className={`w-4 h-4 rounded-[4px] flex items-center justify-center border transition-colors ${
                    rememberMe
                      ? 'bg-[#22d3ee] border-[#22d3ee]'
                      : 'bg-[#0b1526] border-[#2c4063] group-hover:border-slate-400'
                  }`}
                >
                  {rememberMe && (
                    <Check className="w-3 h-3 text-[#04121d] stroke-[3.2]" />
                  )}
                </span>
                <span className="text-xs font-medium text-slate-200">
                  {tx(language, "Remember me", "Ingat saya")}
                </span>
              </button>

              <Link
                to="/forgot-password"
                className="text-xs font-bold text-white hover:text-[#22d3ee] transition-colors"
              >
                {tx(language, "Forgot password?", "Lupa kata sandi?")}
              </Link>
            </div>

            {/* Primary Sign-In Button */}
            <button
              type="submit"
              data-sfx="none"
              disabled={loading || googleLoading}
              className="kuro-press w-full py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#22d3ee] via-[#1dc8f2] to-[#0ea5e9] text-[#041320] font-extrabold text-sm shadow-[0_8px_24px_rgba(34,211,238,0.35)] hover:brightness-105 transition-opacity duration-150 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#041320]/30 border-t-[#041320] rounded-full animate-spin" />
                  <span>{tx(language, "Signing in...", "Memverifikasi...")}</span>
                </>
              ) : (
                <span>{tx(language, "Sign in", "Masuk")}</span>
              )}
            </button>
          </form>

          {/* Bottom Divider */}
          <div className="my-3.5 border-t border-[#18253b]" />

          {/* Community Sign Up Prompt */}
          <p className="text-center text-xs text-slate-400">
            {tx(language, "New to KuroTube Community?", "Baru di Komunitas KuroTube?")}{' '}
            <Link
              to="/register"
              className="text-[#22d3ee] font-bold hover:underline ml-0.5"
            >
              {tx(language, "Sign Up", "Daftar")}
            </Link>
          </p>

          {/* Secured Authentication Badge */}
          <div className="mt-2.5 flex items-center justify-center gap-2 text-[10.5px] font-mono tracking-wider text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>KUROTUBE Secured Authentication</span>
          </div>
        </div>
      </div>

      {/* Google Account Picker Modal (portaled to document.body to stay viewport-centered) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showGooglePicker && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-['KuroFont']">
                <AnimatedBackdrop
                  data-sfx="cancel"
                  className="fixed inset-0 bg-[#02060f]/82"
                  onClick={() => {
                    if (!googleLoading) {
                      setShowGooglePicker(false);
                      setMascotState('idle');
                    }
                  }}
                />
                <AnimatedModalDialog
                  ariaLabel={tx(language, "Choose a Google account", "Pilih Akun Google")}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 w-full max-w-sm rounded-2xl bg-[#0e1729] border border-[#1f3252] p-5 shadow-2xl text-slate-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#EA4335"
                          d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.54 1.69 14.96.6 12 .6 7.36.6 3.36 3.26 1.41 7.14l3.73 2.9C6.02 7.36 8.76 5.04 12 5.04z"
                        />
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.82-.07-1.61-.21-2.37H12v4.49h6.45c-.28 1.49-1.12 2.75-2.39 3.6l3.69 2.86c2.16-1.99 3.74-4.92 3.74-8.58z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.14 14.96A7.13 7.13 0 0 1 4.77 12c0-1.03.18-2.02.49-2.96l-3.73-2.9A11.89 11.89 0 0 0 .25 12c0 1.92.46 3.74 1.28 5.36l3.61-2.4z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23.4c3.24 0 5.96-1.07 7.95-2.91l-3.69-2.86c-1.07.72-2.44 1.15-4.26 1.15-3.24 0-5.98-2.32-6.86-5.42l-3.61 2.4C3.48 20.74 7.45 23.4 12 23.4z"
                        />
                      </svg>
                      <h2 className="text-sm font-bold text-white">
                        {tx(language, "Choose a Google account", "Pilih Akun Google")}
                      </h2>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => {
                        setShowGooglePicker(false);
                        setMascotState('idle');
                      }}
                      className="kuro-press text-slate-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 mb-3">
                    {tx(language, "Continue to KuroTube with one tap:", "Lanjutkan masuk ke KuroTube dalam satu ketukan:")}
                  </p>

                  {/* Saved KuroTube Accounts */}
                  {savedUsers.length > 0 && (
                    <div className="space-y-1.5 max-h-44 overflow-y-auto mb-3 pr-0.5">
                      {savedUsers.slice(0, 4).map((acc) => (
                        <button
                          key={acc.id}
                          type="button"
                          data-sfx="none"
                          disabled={googleLoading}
                          onClick={() =>
                            handleGoogleAccountSelect({
                              email: acc.email,
                              displayName: acc.displayName,
                              avatarUrl: acc.avatarUrl,
                            })
                          }
                          className="kuro-press w-full p-2.5 rounded-xl bg-[#131f36] hover:bg-[#192947] border border-[#223557] flex items-center gap-3 text-left transition-colors cursor-pointer"
                        >
                          <img
                            src={acc.avatarUrl}
                            alt={acc.displayName}
                            loading="lazy"
                            decoding="async"
                            className="w-8 h-8 rounded-full object-cover border border-white/10 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-white truncate">
                              {acc.displayName}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {acc.email}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Or custom Google email */}
                  <div className="pt-2 border-t border-[#1e2e4a] space-y-2.5">
                    <input
                      type="email"
                      value={googleEmailInput}
                      onChange={(e) => setGoogleEmailInput(e.target.value)}
                      placeholder={tx(language, "name@gmail.com", "nama@gmail.com")}
                      className="w-full bg-[#09101d] border border-[#223557] focus:border-[#22d3ee] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none select-text"
                    />
                    <button
                      type="button"
                      data-sfx="none"
                      disabled={googleLoading}
                      onClick={() =>
                        handleGoogleAccountSelect({
                          email: googleEmailInput.trim() || 'nakama.kuro@gmail.com',
                        })
                      }
                      className="kuro-press w-full py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#0ea5e9] text-[#041320] font-bold text-xs shadow-md hover:brightness-105 transition-opacity duration-150 cursor-pointer disabled:opacity-60"
                    >
                      {googleLoading
                        ? tx(language, "Connecting...", "Menghubungkan...")
                        : googleEmailInput.trim()
                        ? tx(language, "Continue with this email", "Lanjutkan dengan Email Ini")
                        : tx(language, "Quick Sign in as Nakama Google", "Masuk Cepat (Akun Google Nakama)")}
                    </button>
                  </div>
                </AnimatedModalDialog>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Stage 13 Two-Step Verification Challenge Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mfaChallenge && (
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 font-['KuroFont']">
                <AnimatedBackdrop
                  data-sfx="cancel"
                  className="fixed inset-0 bg-[#02060f]/86 backdrop-blur-sm"
                  onClick={() => {
                    if (!mfaBusy) {
                      setMfaChallenge(null);
                      setMascotState('idle');
                    }
                  }}
                />
                <AnimatedModalDialog
                  ariaLabel={tx(language, "Two-Step Verification", "Verifikasi 2 Langkah")}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 w-full max-w-sm rounded-2xl bg-[#0e1729] border border-[#1f3252] p-5 shadow-2xl text-slate-100"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5 text-cyan-300" />
                      </div>
                      <div>
                        <h2 className="text-sm font-black text-white">
                          {tx(language, "Two-Step Verification", "Verifikasi 2 Langkah")}
                        </h2>
                        <p className="text-[11px] text-slate-400 truncate max-w-[210px]">
                          {mfaChallenge.displayName} ({mfaChallenge.email})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      disabled={mfaBusy}
                      onClick={() => {
                        setMfaChallenge(null);
                        setMascotState('idle');
                      }}
                      className="kuro-press text-slate-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Method Switcher */}
                  <div className="grid grid-cols-3 gap-1.5 mb-3 bg-[#09101d] p-1 rounded-xl border border-[#1d2e4a]">
                    {mfaChallenge.totpEnabled && (
                      <button
                        type="button"
                        onClick={() => {
                          setMfaTab('totp');
                          setMfaCode('');
                          setMfaError(null);
                        }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          mfaTab === 'totp'
                            ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>TOTP</span>
                      </button>
                    )}
                    {mfaChallenge.webauthnCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMfaTab('passkey');
                          setMfaError(null);
                        }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          mfaTab === 'passkey'
                            ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Fingerprint className="w-3.5 h-3.5" />
                        <span>Passkey</span>
                      </button>
                    )}
                    {mfaChallenge.recoveryCodesRemaining > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMfaTab('recovery');
                          setMfaCode('');
                          setMfaError(null);
                        }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          mfaTab === 'recovery'
                            ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <LifeBuoy className="w-3.5 h-3.5" />
                        <span>{tx(language, "Recovery", "Pemulihan")}</span>
                      </button>
                    )}
                  </div>

                  {mfaError && (
                    <div className="mb-3 p-2.5 rounded-xl bg-red-950/50 border border-red-800/80 text-red-200 text-xs flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{mfaError}</span>
                    </div>
                  )}

                  {mfaTab === 'passkey' ? (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {tx(language, "Verify using your registered WebAuthn passkey or device biometrics.", "Verifikasi masuk menggunakan Passkey WebAuthn atau biometrik perangkat yang terdaftar.")}
                      </p>
                      <button
                        type="button"
                        disabled={mfaBusy}
                        onClick={() => void handleVerifyMfa()}
                        data-testid="mfa_passkey_verify_btn"
                        className="kuro-press w-full py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#0ea5e9] text-[#041320] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        <Fingerprint className="w-4 h-4" />
                        <span>
                          {mfaBusy
                            ? tx(language, "Verifying Passkey...", "Memverifikasi Passkey...")
                            : tx(language, "Verify with Passkey", "Verifikasi dengan Passkey")}
                        </span>
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => void handleVerifyMfa(e)} className="space-y-3">
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {mfaTab === 'totp'
                          ? tx(language, "Enter the 6-digit code from your authenticator app.", "Masukkan kode 6 digit dari aplikasi autentikator Anda.")
                          : tx(language, "Enter one of your unused single-use recovery codes (e.g. ABCD-1234).", "Masukkan salah satu kode pemulihan sekali pakai Anda (mis. ABCD-1234).")}
                      </p>
                      <input
                        type="text"
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.target.value)}
                        autoFocus
                        data-testid="mfa_challenge_input"
                        placeholder={mfaTab === 'totp' ? '000000' : 'XXXX-XXXX'}
                        className="w-full bg-[#09101d] border border-[#223557] focus:border-[#22d3ee] rounded-xl px-3.5 py-2.5 text-center font-mono text-base tracking-[0.2em] text-white placeholder-slate-500 outline-none select-text"
                      />
                      <button
                        type="submit"
                        disabled={mfaBusy || !mfaCode.trim()}
                        data-testid="mfa_challenge_submit_btn"
                        className="kuro-press w-full py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#0ea5e9] text-[#041320] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {mfaBusy
                          ? tx(language, "Verifying...", "Memverifikasi...")
                          : tx(language, "Verify & Sign In", "Verifikasi & Masuk")}
                      </button>
                    </form>
                  )}
                </AnimatedModalDialog>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
});
