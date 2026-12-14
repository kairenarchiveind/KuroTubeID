import React, { useEffect } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { Crown, Sparkles, X } from 'lucide-react';
import { authService } from '../../services';
import { GAMIFICATION_UPDATED_EVENT } from '../../services/gamificationService';
import { useGamificationStore } from '../../store/useGamificationStore';
import { useAppStore } from '../../store/useAppStore';
import { BadgeIcon } from './BadgeIcon';
import { TakoMascot } from '../mascot/TakoMascot';
import {
  getLevelConfig,
  getLocalizedAchievementMeta,
  getLocalizedLevelMeta,
} from '../../services/gamificationCatalog';
import { AnimatedBackdrop, AnimatedModalDialog } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { tx } from '../../i18n';

export const GamificationOverlay: React.FC = React.memo(() => {
  const language = useAppStore((s) => s.language);
  const reducedMotionToggle = useAppStore((s) => s.reducedMotion);
  const mascotAnimationEnabled = useAppStore((s) => s.mascotAnimationEnabled);
  const osReducedMotion = useReducedMotion();
  void (reducedMotionToggle || osReducedMotion || !mascotAnimationEnabled);

  const refresh = useGamificationStore((s) => s.refresh);
  const setProfileImmediate = useGamificationStore((s) => s.setProfileImmediate);
  const clearUserState = useGamificationStore((s) => s.clearUserState);
  const pushMascotEvents = useGamificationStore((s) => s.pushMascotEvents);
  const activeCelebration = useGamificationStore((s) => s.activeCelebration);
  const dismissCelebration = useGamificationStore((s) => s.dismissCelebration);
  const achievements = useGamificationStore((s) => s.achievements);
  const profile = useGamificationStore((s) => s.profile);

  useEffect(() => {
    refresh();
    const unsubAuth = authService.onAuthStateChanged((user) => {
      if (user) {
        refresh();
      } else {
        clearUserState();
      }
    });

    const handleGamificationUpdated = (evt: Event) => {
      const detail = (evt as CustomEvent)?.detail;
      if (detail?.profile) {
        setProfileImmediate(detail.profile);
      }
      if (detail?.mascotEvents?.length) {
        pushMascotEvents(detail.mascotEvents);
      }
      refresh();
    };

    window.addEventListener(GAMIFICATION_UPDATED_EVENT, handleGamificationUpdated);
    return () => {
      unsubAuth();
      window.removeEventListener(GAMIFICATION_UPDATED_EVENT, handleGamificationUpdated);
    };
  }, [refresh, setProfileImmediate, clearUserState, pushMascotEvents]);

  useEffect(() => {
    if (!activeCelebration) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        dismissCelebration();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCelebration, dismissCelebration]);

  const badgeObj = activeCelebration?.badgeId
    ? achievements.find((a) => a.id === activeCelebration.badgeId)
    : null;
  const levelCfg = activeCelebration?.level !== undefined
    ? getLevelConfig(activeCelebration.level)
    : null;
  const locLevelMeta = levelCfg ? getLocalizedLevelMeta(levelCfg, language) : null;
  const locBadgeMeta = badgeObj ? getLocalizedAchievementMeta(badgeObj, language) : null;

  return (
    <AnimatePresence>
      {activeCelebration &&
        (activeCelebration.kind === 'level_up' || activeCelebration.kind === 'achievement') && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
            <AnimatedBackdrop
              data-sfx="cancel"
              onClick={dismissCelebration}
              className="fixed inset-0 bg-black/75"
            />
            <AnimatedModalDialog
              ariaLabel={activeCelebration.title}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-sm rounded-3xl bg-[#0e1526] border border-[#38bdf8]/50 p-5 text-center space-y-3.5 shadow-2xl shadow-[#38bdf8]/25 font-['KuroFont']"
            >
              <button
                type="button"
                data-sfx="cancel"
                onClick={dismissCelebration}
                aria-label={tx(language, "Close celebration", "Tutup perayaan")}
                className="kuro-press absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto w-fit flex items-center justify-center gap-3 pt-1">
                <TakoMascot
                  expression={activeCelebration.mood || 'excited'}
                  size={68}
                  interactive={false}
                  outfitId={profile?.equippedMascotOutfitId}
                />
                {badgeObj && (
                  <BadgeIcon
                    iconKey={badgeObj.iconKey}
                    rarity={badgeObj.rarity}
                    unlocked
                    size={28}
                  />
                )}
                {activeCelebration.kind === 'level_up' && (
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/25 to-cyan-500/25 border border-amber-400/60 flex items-center justify-center text-amber-300">
                    <Crown className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>
                  {activeCelebration.kind === 'level_up'
                    ? tx(language, "LEVEL UP!", "NAIK LEVEL!")
                    : tx(language, "BADGE UNLOCKED!", "LENCANA TERBUKA!")}
                </span>
              </div>

              <h2 className="text-lg font-black text-white leading-tight">
                {activeCelebration.kind === 'level_up' && levelCfg && locLevelMeta
                  ? `Lv.${levelCfg.level} - ${locLevelMeta.name}`
                  : locBadgeMeta
                    ? locBadgeMeta.title
                    : activeCelebration.title}
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed">
                {activeCelebration.message}
              </p>

              {levelCfg && locLevelMeta && (
                <div className="p-2.5 rounded-xl bg-[#141d33] border border-[#24324d] text-left space-y-1">
                  <div className="text-[10px] font-bold uppercase text-[#38bdf8]">
                    {tx(language, "New Perks Unlocked:", "Keuntungan Level Baru:")}
                  </div>
                  {locLevelMeta.perks.map((p, i) => (
                    <div key={i} className="text-[11px] text-slate-200">
                      • {p}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                data-sfx="cancel"
                onClick={dismissCelebration}
                data-testid="dismiss_celebration_btn"
                className="kuro-press w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black cursor-pointer"
              >
                {tx(language, "Awesome!", "Mantap!")}
              </button>
            </AnimatedModalDialog>
          </div>
        )}
    </AnimatePresence>
  );
});
