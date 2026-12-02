import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Heart, Dices, Smile, Moon, Play, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TakoMascot } from './TakoMascot';
import { MascotExpression } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useGamificationStore } from '../../store/useGamificationStore';
import { getPublicVideoDocs } from '../../services/videoService';
import {
  DURATION_POPOVER,
  DURATION_REDUCED,
  EASE_ENTER,
  EASE_EXIT,
  applyEphemeralCompositorHint,
  clearEphemeralCompositorHint,
  useAppReducedMotion,
} from '../../config/transitions';
import { enSeed, tx, txf } from '../../i18n';

const PET_QUOTES_ID = [
  'Ehehehe~ geli tapi seneng!',
  'Kuro sayang kamu!',
  'Makasih elusannya! Kyuuu~',
];

const MOOD_CYCLE: MascotExpression[] = [
  'happy',
  'sad',
  'scared',
  'angry',
  'jealous',
  'love',
  'excited',
  'winking',
  'thinking',
  'thumbs-up',
];

const MOOD_NAMES_ID: Record<string, string> = {
  happy: 'Bahagia!',
  sad: 'Sedih...',
  scared: 'Takut!',
  angry: 'Marah!',
  jealous: 'Cemburu!',
  love: 'Penuh cinta!',
  excited: 'Super semangat!',
  winking: 'Main mata!',
  thinking: 'Lagi mikir anime seru...',
  'thumbs-up': 'Mantap jiwa!',
};

export const TakoCompanion: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const companionEnabled = useAppStore((s) => s.companionEnabled);
  const mascotAnimationEnabled = useAppStore((s) => s.mascotAnimationEnabled);
  const appReducedMotion = useAppReducedMotion();
  const isReducedMotion = Boolean(appReducedMotion || !mascotAnimationEnabled);

  const profile = useGamificationStore((s) => s.profile);
  const mascotEvents = useGamificationStore((s) => s.mascotEvents);
  const continuousWatchMinutes = useGamificationStore((s) => s.continuousWatchMinutes);

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentExpr, setCurrentExpr] = useState<MascotExpression>('happy');
  const [speech, setSpeech] = useState<string>(
    tx(language, "Kyuuu~! Tap Kuro to chat!", "Kyuuu~! Ketuk Kuro buat ngobrol!")
  );
  const [petCount, setPetCount] = useState(0);
  const [recommendedVideo, setRecommendedVideo] = useState<{ id: string; title: string } | null>(null);
  const [hasUnreadEvent, setHasUnreadEvent] = useState(false);
  const [moodOverride, setMoodOverride] = useState(false);
  const lastProcessedEventId = useRef<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    return () => clearEphemeralCompositorHint(el);
  }, []);

  useEffect(() => {
    setMoodOverride(false);
  }, [profile?.equippedMascotOutfitId]);

  // React to gamification & watch break-reminder events
  useEffect(() => {
    const latest = mascotEvents[0];
    if (!latest || latest.id === lastProcessedEventId.current) return;
    lastProcessedEventId.current = latest.id;

    setCurrentExpr(latest.mood || 'excited');
    setMoodOverride(true);
    setSpeech(`${latest.title}: ${latest.message}`);
    setHasUnreadEvent(true);

    // Suggest a break by smoothly peeking open when session crosses threshold
    if (latest.kind === 'break_reminder') {
      setIsMinimized(false);
      setIsOpen(true);
    }
  }, [mascotEvents]);

  const handlePet = useCallback(() => {
    setPetCount((prev) => prev + 1);
    setCurrentExpr('love');
    setMoodOverride(true);
    setHasUnreadEvent(false);
    const quotes = language === 'id' ? PET_QUOTES_ID : enSeed.takoCompanion.petQuotesEn;
    setSpeech(quotes[Math.floor(Math.random() * quotes.length)]);
  }, [language]);

  const handleRandomAnime = useCallback(async () => {
    setCurrentExpr('excited');
    setMoodOverride(true);
    setHasUnreadEvent(false);
    try {
      const realVideos = await getPublicVideoDocs({ type: 'all' });
      if (realVideos.length > 0) {
        const picked = realVideos[Math.floor(Math.random() * realVideos.length)];
        setRecommendedVideo({ id: picked.id, title: picked.title });
        setSpeech(
          txf(language, "kuroRecommends", "Kuro merekomendasikan: \"{title}\"!", { title: picked.title })
        );
        return;
      }
    } catch {
      // Fallback handled cleanly below
    }
    setSpeech(
      tx(language, "No public catalog videos found yet.", "Belum ada video publik ditemukan di katalog.")
    );
  }, [language]);

  const handleCycleMood = useCallback(() => {
    setHasUnreadEvent(false);
    setMoodOverride(true);
    setCurrentExpr((prev) => {
      const nextIndex = (MOOD_CYCLE.indexOf(prev) + 1) % MOOD_CYCLE.length;
      const next = MOOD_CYCLE[nextIndex];
      const names: Record<string, string> = language === 'id' ? MOOD_NAMES_ID : enSeed.takoCompanion.moodNamesEn;
      setSpeech(
        txf(language, "kuroMood", "Mood Kuro sekarang: {next}", { next: names[next] || next })
      );
      return next;
    });
  }, [language]);

  const handleNap = useCallback(() => {
    setHasUnreadEvent(false);
    setMoodOverride(true);
    setCurrentExpr('sleeping');
    setSpeech(
      tx(language, "Yaaawn... Kuro is taking a 5-minute nap... Zzz", "Hoaaam... Kuro bobo dulu 5 menit ya... Zzz")
    );
  }, [language]);

  if (!companionEnabled) {
    return null;
  }

  return (
    <aside
      aria-label="Kuro Companion"
      data-testid="kuro_companion_widget"
      className="fixed z-40 right-3 bottom-20 pointer-events-auto select-none"
    >
      {isMinimized ? (
        <motion.button
          type="button"
          data-sfx="regular"
          initial={isReducedMotion ? { opacity: 1 } : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={isReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={isReducedMotion ? undefined : { scale: 0.94 }}
          onClick={() => {
            setIsMinimized(false);
            setIsOpen(true);
            setHasUnreadEvent(false);
          }}
          className="kuro-press relative group min-w-[48px] min-h-[48px] p-2 rounded-full bg-slate-900/95 border-2 border-[#38bdf8] shadow-lg shadow-[#38bdf8]/30 flex items-center justify-center cursor-pointer"
          title={tx(language, "Open Kuro Buddy", "Buka Teman Kuro")}
          aria-label={tx(language, "Open Kuro Buddy", "Buka Teman Kuro")}
        >
          <div className="w-9 h-9 flex items-center justify-center">
            <TakoMascot
              expression={currentExpr}
              outfitId={profile?.equippedMascotOutfitId}
              size={36}
              interactive={false}
              animated={!isReducedMotion}
              useOutfitExpression={!moodOverride}
            />
          </div>
          {!isReducedMotion && hasUnreadEvent && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gradient-to-r from-[#f43f5e] to-[#c084fc] rounded-full animate-ping" />
          )}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-[#f43f5e] to-[#c084fc] rounded-full flex items-center justify-center text-white">
            <Sparkles className="w-2.5 h-2.5" />
          </span>
        </motion.button>
      ) : (
        <div className="relative flex flex-col items-end">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                ref={panelRef}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: {
                    duration: isReducedMotion ? DURATION_REDUCED : DURATION_POPOVER,
                    ease: EASE_ENTER,
                  },
                }}
                exit={
                  isReducedMotion
                    ? { opacity: 0, transition: { duration: DURATION_REDUCED, ease: EASE_EXIT } }
                    : { opacity: 0, scale: 0.96, y: 6, transition: { duration: 0.14, ease: EASE_EXIT } }
                }
                onAnimationStart={() => applyEphemeralCompositorHint(panelRef.current)}
                onAnimationComplete={() => clearEphemeralCompositorHint(panelRef.current)}
                className="mb-3 w-72 sm:w-80 rounded-2xl bg-[#141824]/98 border border-[#38bdf8]/50 shadow-2xl shadow-[#38bdf8]/20 p-4 font-['KuroFont'] text-slate-100"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#242e44]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#f43f5e] to-[#c084fc]">
                      Kuro Buddy
                    </span>
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#38bdf8]/20 text-[#38bdf8]">
                      Lv.{profile?.level ?? 0}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => navigate('/rewards')}
                      className="p-1.5 text-amber-300 hover:text-amber-200 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                      title={tx(language, "Rewards & Outfits", "Hadiah & Kostum")}
                      aria-label={tx(language, "Rewards & Outfits", "Hadiah & Kostum")}
                    >
                      <Award className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setIsMinimized(true)}
                      className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                      title={tx(language, "Minimize", "Kecilkan ke pojok")}
                      aria-label={tx(language, "Minimize", "Kecilkan ke pojok")}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setIsOpen(false)}
                      className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                      title={tx(language, "Close dialog", "Tutup dialog")}
                      aria-label={tx(language, "Close dialog", "Tutup dialog")}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="my-3 p-3 rounded-xl bg-[#0e121a] border border-[#242e44] relative text-xs text-slate-200 leading-relaxed font-medium space-y-2">
                  <div className="flex items-start gap-2">
                    <MessageCircle className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                    <span>{speech}</span>
                  </div>
                  {recommendedVideo && (
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/watch/${recommendedVideo.id}`);
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-bold hover:bg-[#2596be]/30 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{tx(language, "Watch Now", "Tonton Sekarang")}</span>
                    </button>
                  )}
                  {continuousWatchMinutes >= 15 && (
                    <div className="text-[10px] text-slate-400">
                      {txf(language, "activeWatchSessionM", "Sesi tonton aktif: {value1} menit", { value1: continuousWatchMinutes })}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={handlePet}
                    className="kuro-press flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-to-r from-[#f43f5e]/20 to-[#fb7185]/20 hover:from-[#f43f5e]/35 hover:to-[#fb7185]/35 border border-[#f43f5e]/40 text-[#f43f5e] font-bold transition-colors duration-150 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>{txf(language, "pet", "Elus ({petCount})", { petCount })}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={handleRandomAnime}
                    className="kuro-press flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-to-r from-[#38bdf8]/20 to-[#60a5fa]/20 hover:from-[#38bdf8]/35 hover:to-[#60a5fa]/35 border border-[#38bdf8]/40 text-[#38bdf8] font-bold transition-colors duration-150 cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5 shrink-0" />
                    <span>{tx(language, "Recommend", "Rekomendasi")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={handleCycleMood}
                    className="kuro-press flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-[#242e44] text-slate-200 font-semibold transition-colors duration-150 cursor-pointer"
                  >
                    <Smile className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                    <span>{tx(language, "Mood", "Ganti Mood")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={handleNap}
                    className="kuro-press flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-[#242e44] text-slate-200 font-semibold transition-colors duration-150 cursor-pointer"
                  >
                    <Moon className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    <span>{tx(language, "Rest", "Istirahat")}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative group flex items-center gap-2">
            {!isOpen && (
              <motion.div
                initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: isReducedMotion ? DURATION_REDUCED : DURATION_POPOVER, ease: EASE_ENTER }}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/95 border border-[#38bdf8]/40 text-[11px] text-slate-200 font-bold shadow-md pointer-events-none"
              >
                <Sparkles className="w-3 h-3 text-[#38bdf8]" />
                <span>{hasUnreadEvent ? mascotEvents[0]?.title || 'Kuro!' : tx(language, "Tap Kuro!", "Ketuk Kuro!")}</span>
              </motion.div>
            )}

            <button
              type="button"
              data-sfx={isOpen ? 'cancel' : 'confirm'}
              onClick={() => {
                setIsOpen((prev) => !prev);
                setHasUnreadEvent(false);
              }}
              aria-label={tx(language, "Toggle Kuro Buddy panel", "Buka panel Teman Kuro")}
              className="kuro-press relative p-1.5 rounded-full bg-gradient-to-b from-[#141824] to-[#0e121a] border-2 border-[#38bdf8] shadow-xl shadow-[#38bdf8]/25 cursor-pointer active:border-[#f43f5e] transition-colors duration-150"
            >
              <TakoMascot
                expression={currentExpr}
                outfitId={profile?.equippedMascotOutfitId}
                size={52}
                interactive={false}
                animated={!isReducedMotion}
                soundEnabled={true}
                useOutfitExpression={!moodOverride}
              />
              <span
                className={`absolute bottom-1 right-1 w-3.5 h-3.5 border-2 border-[#0e121a] rounded-full shadow-sm ${
                  hasUnreadEvent ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
});
TakoCompanion.displayName = 'TakoCompanion';
