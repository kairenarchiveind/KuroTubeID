import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { authService } from '../../services';
import { AnimatedMascot, MascotState } from '../../components/mascot/AnimatedMascot';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

const ResetPasswordPageInner: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useT();

  const mountedRef = useRef(true);
  const navTimerRef = useRef<number | null>(null);

  const token = searchParams.get('token') ?? '';
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mascotState, setMascotState] = useState<MascotState>('idle');

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMessage(null);

      if (!token) {
        setErrorMessage(t('Reset token not found. Please check your link again.', 'Token reset tidak ditemukan. Silakan periksa kembali tautan Anda.'));
        setMascotState('sad');
        return;
      }

      if (newPassword.length < 8) {
        setErrorMessage(t('New password must be at least 8 characters', 'Kata sandi baru harus minimal 8 karakter'));
        setMascotState('sad');
        return;
      }

      if (newPassword !== confirmPassword) {
        setErrorMessage(t('Password confirmation does not match', 'Konfirmasi kata sandi tidak cocok'));
        setMascotState('sad');
        return;
      }

      setLoading(true);
      setMascotState('thinking');

      try {
        await authService.resetPassword({
          token,
          newPassword,
        });

        if (!mountedRef.current) return;
        soundManager.playConfirm();
        setMascotState('happy');
        addToast(t('Password updated! Please sign in.', 'Kata sandi berhasil diperbarui! Silakan masuk.'), 'success');
        if (navTimerRef.current !== null) {
          window.clearTimeout(navTimerRef.current);
        }
        navTimerRef.current = window.setTimeout(() => {
          navTimerRef.current = null;
          if (mountedRef.current) {
            navigate('/login');
          }
        }, 800);
      } catch (err: any) {
        if (!mountedRef.current) return;
        setErrorMessage(err?.message || t('Failed to reset password', 'Gagal mengatur ulang kata sandi'));
        setMascotState('sad');
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    },
    [token, newPassword, confirmPassword, addToast, navigate, t]
  );

  return (
    <div className="min-h-screen bg-[#0b0e14] flex flex-col justify-center items-center p-4 font-['KuroFont'] relative overflow-hidden select-none">
      <div className="w-full max-w-md bg-[#141824] border border-[#242e44] rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10">
        <div className="flex flex-col items-center justify-center -mt-16 mb-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-b from-[#1a2030] to-[#141824] p-1 border-2 border-[#2596be]/40 shadow-xl flex items-center justify-center">
            <AnimatedMascot state={mascotState} size={85} />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-3 text-center">
            {t('Reset Password', 'Atur Ulang Kata Sandi')}
          </h1>
          <p className="text-xs text-slate-400 mt-1 text-center">
            {t('Create a strong new password for your KuroTube account', 'Buat kata sandi baru yang kuat untuk akun KuroTube Anda')}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-200 text-xs">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Verification Token', 'Token Verifikasi')}
            </label>
            <input
              type="text"
              value={token}
              readOnly
              className="w-full bg-[#0d111a] border border-[#242e44] rounded-xl px-4 py-2 text-xs text-cyan-400 font-mono outline-none opacity-80"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('New Password', 'Kata Sandi Baru')}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onFocus={() => setMascotState('covering_eyes')}
                onBlur={() => setMascotState((prev) => (prev === 'covering_eyes' ? 'idle' : prev))}
                placeholder={t('Minimum 8 characters...', 'Minimal 8 karakter...')}
                className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none pr-10 font-sans"
              />
              <button
                type="button"
                data-sfx={showPassword ? 'toggleOff' : 'toggleOn'}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t('Hide password', 'Sembunyikan sandi') : t('Show password', 'Lihat sandi')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 text-xs"
              >
                {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('Confirm New Password', 'Konfirmasi Kata Sandi Baru')}
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t('Repeat new password...', 'Ulangi kata sandi baru...')}
              className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none font-sans"
            />
          </div>

          <button
            type="submit"
            data-sfx="none"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-sm shadow-lg hover:opacity-95 disabled:opacity-50"
          >
            {loading ? t('Updating...', 'Memperbarui...') : t('Save New Password', 'Simpan Kata Sandi Baru')}
          </button>

          <div className="text-center pt-2">
            <Link to="/login" data-sfx="navigation" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('Back to Sign In', 'Kembali ke Masuk')}</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ResetPasswordPage = React.memo(ResetPasswordPageInner);
