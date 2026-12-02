import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AlertTriangle, Check, Eye, EyeOff, X } from 'lucide-react';
import { authService } from '../../services';
import { idbGetAll } from '../../services/local/indexedDb';
import { AnimatedMascot, MascotState } from '../../components/mascot/AnimatedMascot';
import { OnboardingModal } from '../../components/auth/OnboardingModal';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

const RegisterPageInner: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useT();
  const mountedRef = useRef(true);

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [dob, setDob] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Status validasi
  const [usernameChecking, setUsernameChecking] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mascotState, setMascotState] = useState<MascotState>('idle');
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Real-time username check dengan debounce & cancellation guard
  useEffect(() => {
    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser || cleanUser.length < 3) {
      setUsernameAvailable(null);
      setUsernameChecking(false);
      return;
    }

    if (!/^[a-z0-9_.-]+$/.test(cleanUser)) {
      setUsernameAvailable(false);
      setUsernameChecking(false);
      return;
    }

    let cancelled = false;
    setUsernameChecking(true);
    const timer = window.setTimeout(async () => {
      try {
        const all = await idbGetAll('users');
        if (cancelled || !mountedRef.current) return;
        const exists = Array.isArray(all) && all.some((u: any) => (u?.username ?? '').toLowerCase() === cleanUser);
        setUsernameAvailable(!exists);
      } catch {
        if (!cancelled && mountedRef.current) setUsernameAvailable(null);
      } finally {
        if (!cancelled && mountedRef.current) setUsernameChecking(false);
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [username]);

  // Derived password strength (0 - 4) without extra state/effect re-render
  const passwordStrength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMessage(null);

      if (!displayName.trim()) {
        setErrorMessage(t('Please enter your display name', 'Harap masukkan nama tampilan Anda'));
        setMascotState('sad');
        return;
      }

      if (!username.trim() || usernameAvailable === false) {
        setErrorMessage(t('Username is invalid or already taken', 'Username tidak valid atau sudah digunakan'));
        setMascotState('sad');
        return;
      }

      if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
        setErrorMessage(t('Invalid email address format', 'Format alamat email tidak valid'));
        setMascotState('sad');
        return;
      }

      if (password.length < 8) {
        setErrorMessage(t('Password must be at least 8 characters', 'Kata sandi harus minimal 8 karakter'));
        setMascotState('sad');
        return;
      }

      if (!dob) {
        setErrorMessage(t('Please enter your date of birth (Age Policy)', 'Harap tentukan tanggal lahir Anda (Kebijakan Usia)'));
        setMascotState('sad');
        return;
      }

      const birthYear = new Date(dob).getFullYear();
      const currentYear = new Date().getFullYear();
      if (Number.isNaN(birthYear) || currentYear - birthYear < 13) {
        setErrorMessage(t('KuroTube users must be at least 13 years old.', 'Pengguna KuroTube harus berusia minimal 13 tahun.'));
        setMascotState('sad');
        return;
      }

      if (!termsAccepted) {
        setErrorMessage(t('You must agree to the KuroTube Terms of Service.', 'Anda harus menyetujui Ketentuan Layanan KuroTube.'));
        setMascotState('sad');
        return;
      }

      setLoading(true);
      setMascotState('thinking');

      try {
        await authService.register({
          displayName,
          username,
          email,
          password,
          dob,
          termsAcceptedVersion: '1.0',
        });

        if (!mountedRef.current) return;
        soundManager.playConfirm();
        setMascotState('excited');
        addToast(t('Account created! Please personalize your profile.', 'Akun berhasil dibuat! Silakan lakukan personalisasi profil.'), 'success');
        setShowOnboarding(true);
      } catch (err: any) {
        if (!mountedRef.current) return;
        setErrorMessage(err?.message || t('Registration failed. Please try again.', 'Gagal mendaftar. Silakan coba lagi.'));
        setMascotState('sad');
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    },
    [displayName, username, usernameAvailable, email, password, dob, termsAccepted, addToast, t]
  );

  const strengthColor = useMemo(() => {
    if (passwordStrength <= 1) return 'bg-red-500';
    if (passwordStrength === 2) return 'bg-amber-500';
    if (passwordStrength === 3) return 'bg-blue-500';
    return 'bg-emerald-500';
  }, [passwordStrength]);

  const strengthLabel = useMemo(() => {
    if (passwordStrength === 0) return '';
    if (passwordStrength <= 1) return t('Very Weak', 'Sangat Lemah');
    if (passwordStrength === 2) return t('Fair', 'Cukup');
    if (passwordStrength === 3) return t('Strong', 'Kuat');
    return t('Very Strong (Secure)', 'Sangat Kuat (Aman)');
  }, [passwordStrength, t]);

  const handleOnboardingComplete = useCallback(() => {
    setShowOnboarding(false);
    navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#0b0e14] flex flex-col justify-center items-center p-4 font-['KuroFont'] relative overflow-hidden select-none">
      {/* Lightweight CSS Radial Ambient Gradients (no blur-[120px] GPU overdraw) */}
      <div
        className="absolute top-[-15%] right-[-15%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(37,150,190,0.14) 0%, rgba(37,150,190,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-15%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0) 70%)',
        }}
      />

      {/* Main Card */}
      <div className="w-full max-w-md bg-[#141824] border border-[#242e44] rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 my-8">
        {/* Mascot Centerpiece */}
        <div className="flex flex-col items-center justify-center -mt-16 mb-4">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-[#1a2030] to-[#141824] p-1 border-2 border-[#2596be]/40 shadow-xl flex items-center justify-center">
            <AnimatedMascot state={mascotState} size={95} />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-3 text-center tracking-tight">
            {t('Create KuroTube Account', 'Daftar Akun KuroTube')}
          </h1>
          <p className="text-xs text-slate-400 mt-1 text-center">
            {t('Join the largest community of anime creators and viewers', 'Bergabunglah dengan komunitas kreator & penikmat anime terbesar')}
          </p>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-200 text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium leading-relaxed">{errorMessage}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Display Name', 'Nama Tampilan (Display Name)')}
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={t('Example: Sakura Haruka', 'Contoh: Sakura Haruka')}
              className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] focus:ring-1 focus:ring-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
            />
          </div>

          {/* Username with Realtime Check */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-300">{t('Unique Username', 'Username Unik')}</label>
              {usernameChecking ? (
                <span className="text-[11px] text-cyan-400">{t('Checking availability...', 'Memeriksa ketersediaan...')}</span>
              ) : usernameAvailable === true ? (
                <span className="text-[11px] text-emerald-400 font-bold inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{t('Available', 'Tersedia')}</span>
                </span>
              ) : usernameAvailable === false ? (
                <span className="text-[11px] text-red-400 font-bold inline-flex items-center gap-1">
                  <X className="w-3.5 h-3.5" />
                  <span>{t('Unavailable', 'Tidak tersedia')}</span>
                </span>
              ) : null}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-mono">
                @
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.-]/g, ''))}
                placeholder="username"
                className={`w-full bg-[#0d111a] border rounded-xl pl-8 pr-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors ${
                  usernameAvailable === true
                    ? 'border-emerald-500 focus:border-emerald-400'
                    : usernameAvailable === false
                    ? 'border-red-500 focus:border-red-400'
                    : 'border-[#242e44] focus:border-[#2596be]'
                }`}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Email Address', 'Alamat Email')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('name@email.com', 'nama@email.com')}
              className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] focus:ring-1 focus:ring-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
            />
          </div>

          {/* Password with Strength Indicator & Mascot Covering Eyes */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Password', 'Kata Sandi (Password)')}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setMascotState('covering_eyes')}
                onBlur={() => {
                  setMascotState((prev) => (prev === 'covering_eyes' ? 'idle' : prev));
                }}
                placeholder={t('Minimum 8 characters...', 'Minimal 8 karakter...')}
                className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] focus:ring-1 focus:ring-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none pr-10 font-sans"
              />
              <button
                type="button"
                data-sfx={showPassword ? 'toggleOff' : 'toggleOn'}
                onClick={() => {
                  setShowPassword((prev) => {
                    const next = !prev;
                    setMascotState(next ? 'peeking' : 'covering_eyes');
                    return next;
                  });
                }}
                aria-label={showPassword ? t('Hide password', 'Sembunyikan sandi') : t('Show password', 'Lihat sandi')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 text-xs"
              >
                {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>

            {/* Password Strength Meter */}
            {password.length > 0 && (
              <div className="mt-1.5 space-y-1">
                <div className="flex gap-1 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className={`h-full flex-1 transition-colors ${
                        passwordStrength >= bar ? strengthColor : 'opacity-20 bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>{t('Password strength:', 'Kekuatan sandi:')}</span>
                  <span className="font-bold text-slate-300">{strengthLabel}</span>
                </div>
              </div>
            )}
          </div>

          {/* Age Gate (DOB) */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Date of Birth (Min. 13 years old)', 'Tanggal Lahir (Wajib min. 13 tahun)')}
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] rounded-xl px-4 py-2 text-sm text-white outline-none"
            />
          </div>

          {/* Terms Consent */}
          <div className="pt-1">
            <label data-sfx="none" className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  const next = e.target.checked;
                  setTermsAccepted(next);
                  if (next) soundManager.playToggleOn();
                  else soundManager.playToggleOff();
                }}
                className="mt-0.5 rounded border-slate-700 bg-slate-900 text-[#2596be] focus:ring-[#2596be]"
              />
              <span className="leading-tight">
                {t('I agree to KuroTube', 'Saya menyetujui')}{' '}
                <span className="text-[#38bdf8] font-bold">{t('Terms of Service v1.0', 'Ketentuan Layanan v1.0')}</span>{' '}
                {t('and', 'dan')}{' '}
                <span className="text-[#38bdf8] font-bold">{t('Privacy Policy', 'Kebijakan Privasi')}</span>
                {t('.', ' KuroTube.')}
              </span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            data-sfx="none"
            disabled={loading}
            className="kuro-press w-full py-3 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-sm shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{t('Creating account...', 'Mendaftarkan akun...')}</span>
              </>
            ) : (
              <span>{t('Sign Up Now', 'Daftar Sekarang')}</span>
            )}
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-5 text-center text-xs text-slate-400">
          {t('Already have an account?', 'Sudah memiliki akun?')}{' '}
          <Link to="/login" className="text-[#38bdf8] font-bold hover:underline">
            {t('Sign in here', 'Masuk di sini')}
          </Link>
        </div>
      </div>

      <OnboardingModal isOpen={showOnboarding} onComplete={handleOnboardingComplete} />
    </div>
  );
};

export const RegisterPage = React.memo(RegisterPageInner);
