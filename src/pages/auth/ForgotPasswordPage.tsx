import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { authService } from '../../services';
import { AnimatedMascot } from '../../components/mascot/AnimatedMascot';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

const ForgotPasswordPageInner: React.FC = () => {
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useT();
  const mountedRef = useRef(true);

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMessage(null);

      if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
        setErrorMessage(t('Please enter a valid email address', 'Harap masukkan alamat email yang valid'));
        return;
      }

      setLoading(true);
      try {
        await authService.requestPasswordReset(email);
        if (!mountedRef.current) return;
        soundManager.playConfirm();
        setSubmitted(true);
        addToast(t('Password reset link sent to /dev/mailbox!', 'Tautan reset kata sandi telah dikirim ke /dev/mailbox!'), 'info');
      } catch (err: any) {
        if (!mountedRef.current) return;
        setErrorMessage(err?.message || t('An error occurred while processing the request.', 'Terjadi kesalahan saat memproses permintaan.'));
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    },
    [email, addToast, t]
  );

  return (
    <div className="min-h-screen bg-[#0b0e14] flex flex-col justify-center items-center p-4 font-['KuroFont'] relative overflow-hidden select-none">
      <div className="w-full max-w-md bg-[#141824] border border-[#242e44] rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10">
        <div className="flex flex-col items-center justify-center -mt-16 mb-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-b from-[#1a2030] to-[#141824] p-1 border-2 border-[#2596be]/40 shadow-xl flex items-center justify-center">
            <AnimatedMascot state={submitted ? 'happy' : 'thinking'} size={85} />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-3 text-center">
            {t('Forgot Password?', 'Lupa Kata Sandi?')}
          </h1>
          <p className="text-xs text-slate-400 mt-1 text-center">
            {t('Enter your registered email to receive a recovery link', 'Masukkan email terdaftar untuk menerima tautan pemulihan')}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-200 text-xs">
            {errorMessage}
          </div>
        )}

        {submitted ? (
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-800 text-cyan-200 text-xs space-y-2">
              <p className="font-bold text-sm inline-flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{t('Recovery Link Sent!', 'Tautan Pemulihan Terkirim!')}</span>
              </p>
              <p>
                {t(
                  'Because KuroTube runs on a local Stage 2 backend, a simulated email has been sent to ',
                  'Karena KuroTube berjalan di backend lokal pada Stage 2, email simulasi telah dikirim ke '
                )}
                <strong className="text-white">{t('Dev Mailbox (/dev/mailbox)', 'Kotak Masuk Dev (/dev/mailbox)')}</strong>.
              </p>
            </div>

            <Link
              to="/dev/mailbox"
              data-sfx="navigation"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-sm shadow-md inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{t('Open Dev Mailbox', 'Buka Kotak Masuk Dev')}</span>
            </Link>

            <Link
              to="/login"
              data-sfx="navigation"
              className="inline-flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-white pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('Back to Sign In', 'Kembali ke Halaman Masuk')}</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                {t('Account Email Address', 'Alamat Email Akun')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('name@email.com', 'nama@email.com')}
                className="w-full bg-[#0d111a] border border-[#242e44] focus:border-[#2596be] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
              />
            </div>

            <button
              type="submit"
              data-sfx="none"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-sm shadow-lg hover:opacity-95 disabled:opacity-50"
            >
              {loading ? t('Sending...', 'Mengirim...') : t('Send Recovery Link', 'Kirim Tautan Pemulihan')}
            </button>

            <div className="text-center pt-2">
              <Link to="/login" data-sfx="navigation" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('Back to Sign In', 'Kembali ke Masuk')}</span>
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const ForgotPasswordPage = React.memo(ForgotPasswordPageInner);
