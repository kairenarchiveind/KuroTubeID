import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clapperboard,
  Gamepad2,
  Laptop,
  Moon,
  Music,
  Palette,
  Sparkles,
  Sun,
  Theater,
  Upload,
} from 'lucide-react';
import { authService, storageService } from '../../services';
import { updateSettingsGroup } from '../../services/settingsService';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { CountryFlagIcon } from '../video/CountryFlagIcon';
import {
  AnimatedBackdrop,
  AnimatedModalDialog,
  AnimatedTabContent,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { enSeed, tx, txf } from '../../i18n';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

const AVATAR_PRESETS = [
  './thumbnails/avatar_crest.jpg',
  './thumbnails/avatar_ch_1.jpg',
  './thumbnails/avatar_ch_2.jpg',
  './thumbnails/avatar_ch_3.jpg',
  './thumbnails/avatar_ch_4.jpg',
  './thumbnails/avatar_ch_5.jpg'
];

const INTEREST_CATEGORIES = [
  { id: 'Anime', labelEn: enSeed.ui.onboardingInterests.Anime, labelId: 'Anime Musiman', Icon: Clapperboard },
  { id: 'Gaming', labelEn: enSeed.ui.onboardingInterests.Gaming, labelId: 'Gaming & Esport', Icon: Gamepad2 },
  { id: 'Music', labelEn: enSeed.ui.onboardingInterests.Music, labelId: 'Musik & J-Pop', Icon: Music },
  { id: 'VTuber', labelEn: enSeed.ui.onboardingInterests.VTuber, labelId: 'Virtual YouTuber', Icon: Sparkles },
  { id: 'Tech', labelEn: enSeed.ui.onboardingInterests.Tech, labelId: 'Teknologi & Coding', Icon: Laptop },
  { id: 'Art', labelEn: enSeed.ui.onboardingInterests.Art, labelId: 'Ilustrasi & Desain', Icon: Palette },
  { id: 'Cosplay', labelEn: enSeed.ui.onboardingInterests.Cosplay, labelId: 'Cosplay & Event', Icon: Theater },
  { id: 'Tutorial', labelEn: enSeed.ui.onboardingInterests.Tutorial, labelId: 'Tips & Tutorial', Icon: BookOpen }
];

export const OnboardingModal: React.FC<OnboardingModalProps> = React.memo(({ isOpen, onComplete }) => {
  const setTheme = useAppStore((s) => s.setTheme);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const theme = useAppStore((s) => s.theme);
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stepDirection, setStepDirection] = useState<number>(1);
  const [selectedAvatar, setSelectedAvatar] = useState<string>(AVATAR_PRESETS[0]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Anime', 'Gaming', 'Music']);
  const [localTheme, setLocalTheme] = useState<'dark' | 'light'>((theme as 'dark' | 'light') || 'dark');
  const [localLanguage, setLocalLanguage] = useState<'id' | 'en'>((language as 'id' | 'en') || 'id');
  const [submitting, setSubmitting] = useState(false);

  const isEn = localLanguage === 'en';
  const t = (enText: string, idText: string) => tx(localLanguage, enText, idText);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setLocalLanguage((language as 'id' | 'en') || 'id');
  }, [language]);

  const goToStep = useCallback((next: 1 | 2 | 3) => {
    setStep((prev) => {
      setStepDirection(next >= prev ? 1 : -1);
      return next;
    });
  }, []);

  const handleCustomAvatarUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const compressed = await storageService.compressImage(file, 256, 256, 0.85);
      const res = await storageService.uploadBlob(
        `avatars/onboarding_${Date.now()}.jpg`,
        compressed,
        (p) => {
          if (mountedRef.current) setUploadProgress(p.progressPercent);
        }
      );
      if (!mountedRef.current) return;
      setSelectedAvatar(res.downloadUrl);
      addToast(
        localLanguage === 'en' ? 'Avatar uploaded & compressed!' : 'Avatar berhasil diunggah & dikompres!',
        'success'
      );
    } catch (err: any) {
      if (mountedRef.current) {
        addToast(
          (localLanguage === 'en' ? 'Failed to upload photo: ' : 'Gagal mengunggah foto: ') + (err?.message || 'Error'),
          'error'
        );
      }
    } finally {
      if (mountedRef.current) {
        setUploading(false);
        setUploadProgress(0);
      }
    }
  }, [addToast, localLanguage]);

  const toggleInterest = useCallback((category: string) => {
    setSelectedInterests((prev) => {
      if (prev.includes(category)) {
        if (prev.length <= 1) {
          addToast(localLanguage === 'en' ? 'Select at least 1 interest!' : 'Pilih minimal 1 minat!', 'warning');
          return prev;
        }
        soundManager.playToggleOff();
        return prev.filter((c) => c !== category);
      }
      soundManager.playToggleOn();
      return [...prev, category];
    });
  }, [addToast, localLanguage]);

  const handleFinish = useCallback(async () => {
    setSubmitting(true);
    try {
      setTheme(localTheme);
      setLanguage(localLanguage);
      await updateSettingsGroup(
        'advanced',
        { language: localLanguage, theme: localTheme },
        { immediateFlush: true }
      );

      await authService.updateProfile({
        avatarUrl: selectedAvatar,
        interests: selectedInterests,
        preferences: {
          theme: localTheme,
          language: localLanguage
        }
      });

      if (!mountedRef.current) return;
      soundManager.playConfirm();
      addToast(
        localLanguage === 'en'
          ? 'Your profile and preferences are all set!'
          : 'Profil dan preferensi Anda berhasil dikonfigurasi!',
        'success'
      );
      onComplete();
    } catch (err: any) {
      if (mountedRef.current) {
        addToast(
          (localLanguage === 'en' ? 'Failed to save profile: ' : 'Gagal menyimpan profil: ') + (err?.message || 'Error'),
          'error'
        );
      }
    } finally {
      if (mountedRef.current) setSubmitting(false);
    }
  }, [localTheme, localLanguage, selectedAvatar, selectedInterests, setTheme, setLanguage, addToast, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          key="onboarding-modal-root"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 font-['KuroFont']"
        >
          <AnimatedBackdrop className="fixed inset-0 bg-black/84" />

          <AnimatedModalDialog className="relative z-10 w-full max-w-lg bg-[#141824] border border-[#242e44] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
            {/* Step Indicator Header */}
            <div className="flex items-center justify-between border-b border-[#242e44] pb-4 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#38bdf8]" />
                </div>
                <div>
                  <h2 className="text-base font-black text-white">{t('Welcome to KuroTube!', 'Selamat Datang di KuroTube!')}</h2>
                  <p className="text-xs text-slate-400">
                    {txf(localLanguage, "stepOf3AccountPersonalization", "Langkah {step} dari 3: Personalisasi Akun", { step })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((num) => (
                  <div
                    key={num}
                    className={`w-7 h-1.5 rounded-full origin-center transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      step === num
                        ? 'bg-[#38bdf8] scale-x-110'
                        : step > num
                          ? 'bg-[#2596be] scale-x-100'
                          : 'bg-slate-700 scale-x-90'
                    }`}
                  />
                ))}
              </div>
            </div>

            <AnimatedTabContent tabKey={step} direction={stepDirection}>
              {/* Step 1: Avatar */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-white">{t('Choose Your Profile Avatar', 'Pilih Avatar Profil Anda')}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {t('Pick a favorite preset character or upload your own photo', 'Pilih salah satu karakter anime favorit atau unggah foto Anda sendiri')}
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="relative group mb-4">
                      <img
                        src={selectedAvatar}
                        alt="Selected avatar"
                        decoding="async"
                        className="w-24 h-24 rounded-full object-cover border-4 border-[#2596be] shadow-lg shadow-cyan-500/20"
                      />
                      {uploading && (
                        <div className="absolute inset-0 bg-black/60 rounded-full flex flex-col items-center justify-center text-xs text-cyan-300 font-bold">
                          <span>{uploadProgress}%</span>
                        </div>
                      )}
                    </div>

                    {/* Preset selection grid */}
                    <div className="grid grid-cols-6 gap-2 w-full mb-4">
                      {AVATAR_PRESETS.map((p, i) => (
                        <button
                          key={i}
                          type="button"
                          data-sfx="regular"
                          onClick={() => setSelectedAvatar(p)}
                          className={`kuro-press rounded-full p-0.5 border-2 transition-[transform,border-color,opacity] duration-150 cursor-pointer ${
                            selectedAvatar === p ? 'border-[#38bdf8] scale-110 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={p} alt="Preset" loading="lazy" decoding="async" className="w-10 h-10 rounded-full object-cover" />
                        </button>
                      ))}
                    </div>

                    {/* Upload custom button */}
                    <label
                      data-sfx="confirm"
                      className="kuro-press cursor-pointer px-4 py-2 rounded-xl bg-[#1c2333] hover:bg-[#252f45] border border-[#242e44] text-xs font-bold text-slate-200 transition-colors flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4 text-[#38bdf8]" />
                      <span>{t('Upload Custom Photo', 'Unggah Foto Sendiri')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCustomAvatarUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => goToStep(2)}
                      className="kuro-press px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('Continue', 'Lanjutkan')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Interests */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-white">{t('What Are Your Interests?', 'Apa Minat & Kesukaan Anda?')}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {t('KuroTube will tailor video recommendations on your home feed', 'KuroTube akan menyesuaikan rekomendasi video di beranda Anda')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto p-1">
                    {INTEREST_CATEGORIES.map((cat) => {
                      const isSelected = selectedInterests.includes(cat.id);
                      const CatIcon = cat.Icon;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          data-sfx="none"
                          onClick={() => toggleInterest(cat.id)}
                          className={`kuro-press p-3 rounded-2xl border text-left flex items-center gap-3 transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#1b273b] border-[#2596be] text-white shadow-md shadow-cyan-500/10'
                              : 'bg-[#10141f] border-[#242e44] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                          }`}
                        >
                          <CatIcon className={`w-5 h-5 shrink-0 ${isSelected ? 'text-[#38bdf8]' : 'text-slate-400'}`} />
                          <span className="text-xs font-bold truncate">{isEn ? cat.labelEn : cat.labelId}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => goToStep(1)}
                      className="kuro-press px-4 py-2.5 rounded-xl bg-[#1c2333] text-slate-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t('Back', 'Kembali')}</span>
                    </button>
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => goToStep(3)}
                      className="kuro-press px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('Continue', 'Lanjutkan')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Theme & Language */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-white">{t('Appearance & Language', 'Tampilan & Bahasa')}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {t('Choose your visual theme and app language', 'Pilih preferensi visual dan bahasa aplikasi Anda')}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Theme Selector */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-2">{t('App Theme', 'Tema Aplikasi')}</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setLocalTheme('dark')}
                          className={`kuro-press p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                            localTheme === 'dark'
                              ? 'bg-[#1b273b] border-[#2596be] text-white shadow-md'
                              : 'bg-[#10141f] border-[#242e44] text-slate-400'
                          }`}
                        >
                          <Moon className="w-4 h-4 text-[#38bdf8]" />
                          <span>{t('Dark Theme', 'Tema Gelap (Dark)')}</span>
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => setLocalTheme('light')}
                          className={`kuro-press p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                            localTheme === 'light'
                              ? 'bg-[#1b273b] border-[#2596be] text-white shadow-md'
                              : 'bg-[#10141f] border-[#242e44] text-slate-400'
                          }`}
                        >
                          <Sun className="w-4 h-4 text-amber-400" />
                          <span>{t('Light Theme', 'Tema Terang (Light)')}</span>
                        </button>
                      </div>
                    </div>

                    {/* Language Selector */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-2">{t('Primary Language', 'Bahasa Utama')}</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            setLocalLanguage('id');
                            setLanguage('id');
                            void updateSettingsGroup('advanced', { language: 'id' });
                          }}
                          className={`kuro-press p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                            localLanguage === 'id'
                              ? 'bg-[#1b273b] border-[#2596be] text-white shadow-md'
                              : 'bg-[#10141f] border-[#242e44] text-slate-400'
                          }`}
                        >
                          <CountryFlagIcon countryOrLang="id" className="w-5 h-3.5" />
                          <span>Bahasa Indonesia</span>
                        </button>
                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={() => {
                            setLocalLanguage('en');
                            setLanguage('en');
                            void updateSettingsGroup('advanced', { language: 'en' });
                          }}
                          className={`kuro-press p-3.5 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                            localLanguage === 'en'
                              ? 'bg-[#1b273b] border-[#2596be] text-white shadow-md'
                              : 'bg-[#10141f] border-[#242e44] text-slate-400'
                          }`}
                        >
                          <CountryFlagIcon countryOrLang="en" className="w-5 h-3.5" />
                          <span>English</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => goToStep(2)}
                      className="kuro-press px-4 py-2.5 rounded-xl bg-[#1c2333] text-slate-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t('Back', 'Kembali')}</span>
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={handleFinish}
                      disabled={submitting}
                      className="kuro-press px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-bold text-xs shadow-lg shadow-teal-500/20 hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {submitting ? (
                        t('Saving...', 'Menyimpan...')
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{t('Finish & Enter Home', 'Selesai & Masuk Beranda')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </AnimatedTabContent>
          </AnimatedModalDialog>
        </div>
      )}
    </AnimatePresence>
  );
});
