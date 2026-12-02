import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { AnimatedMascot } from '../mascot/AnimatedMascot';
import { AnimatedBackdrop, AnimatedModalDialog } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface GuestAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionName?: string; // misal 'menyukai video', 'menulis komentar', 'berlangganan channel'
}

export const GuestAuthModal: React.FC<GuestAuthModalProps> = React.memo(({
  isOpen,
  onClose,
  actionName
}) => {
  const navigate = useNavigate();
  const { t, tf } = useT();
  const resolvedAction = actionName || t('continue this action', 'melanjutkan aksi ini');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          key="guest-auth-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 font-['KuroFont'] select-none"
        >
          <AnimatedBackdrop
            data-sfx="cancel"
            onClick={onClose}
            className="fixed inset-0 bg-black/82"
          />

          <AnimatedModalDialog
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-sm bg-[#141824] border border-[#242e44] rounded-3xl p-6 shadow-2xl text-center"
          >
            {/* Close Button */}
            <button
              type="button"
              data-sfx="cancel"
              onClick={onClose}
              aria-label={t('Close', 'Tutup')}
              className="kuro-press absolute right-4 top-4 text-slate-400 hover:text-white p-1.5 rounded-full text-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Mascot Header */}
            <div className="flex justify-center -mt-12 mb-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#1a2030] to-[#141824] p-1 border-2 border-[#2596be]/40 shadow-xl flex items-center justify-center">
                <AnimatedMascot state="thinking" size={75} />
              </div>
            </div>

            <h3 className="text-lg font-black text-white">
              {tf("wantTo", "Ingin {resolvedAction}?", { resolvedAction })}
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {t(
                'Sign in with your KuroTube account to interact, save watch history, and support your favorite creators!',
                'Masuk dengan akun KuroTube Anda untuk mulai berinteraksi, menyimpan riwayat, dan mendukung kreator favorit!'
              )}
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/login');
                }}
                className="kuro-press w-full py-2.5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-xs shadow-md shadow-cyan-500/20 hover:opacity-95 transition-opacity cursor-pointer"
              >
                {t('Sign In', 'Masuk ke Akun')}
              </button>

              <button
                type="button"
                data-sfx="navigation"
                onClick={() => {
                  onClose();
                  navigate('/register');
                }}
                className="kuro-press w-full py-2.5 rounded-xl bg-[#1c2333] hover:bg-[#252f45] border border-[#242e44] text-slate-300 hover:text-white font-bold text-xs transition-colors cursor-pointer"
              >
                {t('Create New Account', 'Daftar Akun Baru')}
              </button>

              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                className="text-xs text-slate-500 hover:text-slate-400 pt-1 cursor-pointer"
              >
                {t('Continue Watching as Guest', 'Tetap Menonton sebagai Tamu')}
              </button>
            </div>
          </AnimatedModalDialog>
        </div>
      )}
    </AnimatePresence>
  );
});
