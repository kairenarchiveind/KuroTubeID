import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lock, Sparkles, UserCheck, X } from 'lucide-react';
import {
  AchievementDoc,
  BadgeRarity,
  GamificationProfileDoc,
  Language,
} from '../../types';
import { useInitialListStaggerAllowed } from '../../config/transitions';
import {
  AnimatedBackdrop,
  AnimatedListItem,
  AnimatedModalDialog,
} from '../common/MotionPrimitives';
import { AchievementArtwork } from './AchievementArtwork';
import { getBadgeRarityLabel } from './BadgeIcon';
import { getLocalizedAchievementMeta } from '../../services/gamificationCatalog';
import { soundManager } from '../../services/soundManager';
import { getIntlLocale, tx, txf } from '../../i18n';

interface BadgesSectionProps {
  language: Language;
  profile: GamificationProfileDoc | null;
  achievements: AchievementDoc[];
  unlockedMap: Map<string, string>;
  inventoryCount: number;
  badgeFilter: 'all' | BadgeRarity | 'unlocked';
  busyId?: string | null;
  onChangeFilter: (f: 'all' | BadgeRarity | 'unlocked') => void;
  onToggleShowcase: (badgeId: string) => void;
}

export const RewardsBadgesSection: React.FC<BadgesSectionProps> = ({
  language,
  profile,
  achievements,
  unlockedMap,
  inventoryCount,
  badgeFilter,
  busyId = null,
  onChangeFilter,
  onToggleShowcase,
}) => {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementDoc | null>(null);

  useEffect(() => {
    if (!selectedAchievement) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setSelectedAchievement(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAchievement]);

  const getBadgeProgress = (conditionType: string): number => {
    if (!profile) return 0;
    switch (conditionType) {
      case 'videos_watched':
        return profile.stats.videosWatchedCount;
      case 'watch_minutes':
        return profile.stats.watchMinutes;
      case 'comments_posted':
        return profile.stats.commentsPosted;
      case 'videos_uploaded':
        return profile.stats.videosUploaded;
      case 'likes_received':
        return profile.stats.likesReceived;
      case 'channels_followed':
        return profile.stats.channelsFollowed;
      case 'videos_shared':
        return profile.stats.videosShared;
      case 'streak_days':
        return Math.max(profile.streakDays, profile.longestStreak);
      case 'level':
        return profile.level;
      case 'missions_claimed':
        return profile.stats.missionsClaimed;
      case 'coins_earned':
        return profile.lifetimeCoinsEarned;
      case 'cosmetics_owned':
        return inventoryCount;
      case 'seasonal_event':
        return profile.stats.videosWatchedCount >= 1 ? 1 : 0;
      default:
        return 0;
    }
  };

  const filteredBadges = achievements.filter((a) => {
    if (badgeFilter === 'all') return true;
    if (badgeFilter === 'unlocked') return unlockedMap.has(a.id);
    return a.rarity === badgeFilter;
  });
  const allowListStagger = useInitialListStaggerAllowed(filteredBadges.length > 0);

  const showcasedIds = profile?.showcasedBadgeIds || [];
  const unlockedCount = unlockedMap.size;

  return (
    <div className="flex flex-col gap-3 w-full min-w-0 bg-[#00040C]">
      {/* Showcase & Unlocked Summary Row */}
      <div className="flex items-center justify-between gap-2 px-1 text-[11px] font-bold text-slate-300">
        <span>
          {txf(language, "unlocked", "{unlockedCount}/{achievementsCount} Lencana Terbuka", { unlockedCount, achievementsCount: achievements.length })}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0a2338] border border-[#2596be] text-[#38bdf8] text-[10px] font-black">
          <UserCheck className="w-3 h-3" />
          <span>
            {showcasedIds.length}/3 {tx(language, "Pinned", "Etalase Profil")}
          </span>
        </span>
      </div>

      {/* Symmetrical Full-Width Filter Pills (2 status tabs + 5 rarity tiers) */}
      <div className="flex flex-col gap-1.5 w-full">
        <div className="grid grid-cols-2 gap-1.5 w-full">
          {[
            { id: 'all' as const, label: txf(language, "all", "Semua ({achievementsCount})", { achievementsCount: achievements.length }) },
            { id: 'unlocked' as const, label: txf(language, "unlocked_2", "Terbuka ({unlockedCount})", { unlockedCount }) },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeFilter(f.id)}
              className={`w-full min-h-[40px] px-2 rounded-xl text-xs font-bold flex items-center justify-center truncate cursor-pointer kuro-press transition-colors duration-150 ${
                badgeFilter === f.id
                  ? 'bg-[#38bdf8] text-[#040812]'
                  : 'bg-[#0a1222] border border-[#1d2c46] text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-1 sm:gap-1.5 w-full">
          {[
            { id: 'common' as const, label: tx(language, "Common", "Umum") },
            { id: 'rare' as const, label: tx(language, "Rare", "Langka") },
            { id: 'epic' as const, label: tx(language, "Epic", "Epik") },
            { id: 'legendary' as const, label: tx(language, "Legendary", "Legendaris") },
            { id: 'limited' as const, label: tx(language, "Limited", "Terbatas") },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeFilter(f.id)}
              className={`w-full min-h-[40px] px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center truncate cursor-pointer kuro-press transition-colors duration-150 ${
                badgeFilter === f.id
                  ? 'bg-[#38bdf8] text-[#040812]'
                  : 'bg-[#0a1222] border border-[#1d2c46] text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filteredBadges.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#0a1222] border border-[#1d2c46] text-center flex flex-col items-center gap-3">
          <img
            src="./KuroCon.png"
            alt="Kuro Mascot"
            width={64}
            height={64}
            loading="eager"
            decoding="sync"
            className="w-16 h-16 object-contain mx-auto block"
          />
          <div className="text-sm font-black text-white">
            {badgeFilter === 'unlocked'
              ? tx(language, "No Unlocked Badges Yet", "Belum Ada Lencana Terbuka")
              : tx(language, "No Badges in This Category", "Tidak Ada Lencana di Kategori Ini")}
          </div>
          <p className="text-xs text-slate-400">
            {tx(language, "Watch videos, post comments, or check in daily to unlock your first badges.", "Tonton video, berkomentar, atau lakukan check-in harian untuk membuka lencana pertama Anda.")}
          </p>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => onChangeFilter('all')}
            className="min-h-[40px] px-4 rounded-xl bg-[#122640] border border-[#2596be] text-[#38bdf8] text-xs font-black cursor-pointer"
          >
            {tx(language, "Show All Badges", "Lihat Semua Lencana")}
          </button>
        </div>
      ) : (
        /* Crisp 2-Column Achievement Cards with Flat Artwork (zero nested clip/z-index layers) */
        <div className="grid grid-cols-2 gap-2.5">
          {filteredBadges.map((ach, index) => {
            const isUnlocked = unlockedMap.has(ach.id);
            const isShowcased = showcasedIds.includes(ach.id);
            const rarityTextCls =
              ach.rarity === 'limited'
                ? 'text-pink-300'
                : ach.rarity === 'legendary'
                  ? 'text-amber-300'
                  : ach.rarity === 'epic'
                    ? 'text-purple-300'
                    : ach.rarity === 'rare'
                      ? 'text-[#38bdf8]'
                      : 'text-slate-300';
            const locAch = getLocalizedAchievementMeta(ach, language);
            const progressVal = Math.min(ach.targetValue, getBadgeProgress(ach.conditionType));
            const pct = Math.min(100, Math.round((progressVal / Math.max(1, ach.targetValue)) * 100));

            return (
              <AnimatedListItem
                key={ach.id}
                index={index}
                allowStagger={allowListStagger}
                className="flex flex-col"
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-sfx="regular"
                  onClick={() => setSelectedAchievement(ach)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedAchievement(ach);
                    }
                  }}
                  data-testid={`badge_card_${ach.id}`}
                  style={{ contain: 'layout style' }}
                  className={`flex-1 rounded-2xl border text-left flex flex-col justify-between cursor-pointer kuro-press transition-colors duration-150 ${
                    isShowcased
                      ? 'bg-[#122640] border-[#38bdf8]'
                      : isUnlocked
                        ? 'bg-[#0a1222] border-[#284066]'
                        : 'bg-[#080f1e] border-[#1b2942]'
                  }`}
                >
                <AchievementArtwork
                  achievementId={ach.id}
                  iconKey={ach.iconKey}
                  rarity={ach.rarity}
                  unlocked={isUnlocked}
                  className="w-full h-24 rounded-t-2xl"
                />

                <div className="p-2.5 flex-1 flex flex-col justify-between gap-2 bg-[#0a1222] rounded-b-2xl border-t border-[#162238]">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-[#060b16] border border-[#1d2c46] ${rarityTextCls}`}
                    >
                      {getBadgeRarityLabel(ach.rarity, language)}
                    </span>

                    {isShowcased ? (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#0a2338] border border-[#38bdf8] text-[9px] font-black text-[#38bdf8]">
                        <UserCheck className="w-2.5 h-2.5" />
                        <span>{tx(language, "Pinned", "Dipajang")}</span>
                      </span>
                    ) : isUnlocked ? (
                      <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#040812]" />
                      </span>
                    ) : (
                      <span className="w-5 h-5 rounded-full bg-[#060b16] border border-[#1d2c46] flex items-center justify-center shrink-0">
                        <Lock className="w-3 h-3 text-slate-400" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex flex-col gap-0.5">
                    <h3 className="text-xs font-black text-white truncate">
                      {locAch.title}
                    </h3>
                    <p className="text-[10px] text-slate-300 line-clamp-2 leading-snug">
                      {locAch.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <div className="w-full h-1.5 rounded-full bg-[#050811]">
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isUnlocked ? 'bg-emerald-400' : 'bg-[#38bdf8]'
                        }`}
                        style={{ width: `${isUnlocked ? 100 : pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-300 tabular-nums font-semibold">
                        {isUnlocked ? (tx(language, "Unlocked", "Terbuka")) : `${progressVal}/${ach.targetValue}`}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-black text-amber-300">
                        <img
                          src="./KuroCoin.png"
                          alt=""
                          width={14}
                          height={14}
                          loading="eager"
                          decoding="sync"
                          className="w-3.5 h-3.5 object-contain block"
                        />
                        <span>+{ach.rewardCoins}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              </AnimatedListItem>
            );
          })}
        </div>
      )}

      {/* Interactive Achievement Visual Showcase Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedAchievement &&
              (() => {
                const unlockedIso = unlockedMap.get(selectedAchievement.id);
                const isUnlocked = Boolean(unlockedIso);
                const isShowcased = showcasedIds.includes(selectedAchievement.id);
                const isShowcaseBusy = busyId === 'showcase';
                const selRarityTextCls =
                  selectedAchievement.rarity === 'limited'
                    ? 'text-pink-300'
                    : selectedAchievement.rarity === 'legendary'
                      ? 'text-amber-300'
                      : selectedAchievement.rarity === 'epic'
                        ? 'text-purple-300'
                        : selectedAchievement.rarity === 'rare'
                          ? 'text-[#38bdf8]'
                          : 'text-slate-300';
                const locSelAch = getLocalizedAchievementMeta(selectedAchievement, language);
                const progressVal = Math.min(
                  selectedAchievement.targetValue,
                  getBadgeProgress(selectedAchievement.conditionType)
                );
                const pct = Math.min(
                  100,
                  Math.round((progressVal / Math.max(1, selectedAchievement.targetValue)) * 100)
                );
                const unlockedDateText =
                  unlockedIso && !Number.isNaN(Date.parse(unlockedIso))
                    ? new Date(unlockedIso).toLocaleDateString(getIntlLocale(language), {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })
                    : null;

                return (
                  <AnimatedBackdrop
                    key="badge_detail_backdrop"
                    data-sfx="cancel"
                    className="fixed inset-0 z-[90] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
                    onClick={() => setSelectedAchievement(null)}
                  >
                    <AnimatedModalDialog
                      ariaLabel={locSelAch.title}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-[#0a1222] border border-[#243658] flex flex-col"
                    >
                      <div className="shrink-0">
                        <AchievementArtwork
                          achievementId={selectedAchievement.id}
                          iconKey={selectedAchievement.iconKey}
                          rarity={selectedAchievement.rarity}
                          unlocked={isUnlocked}
                          className="w-full h-36 rounded-t-3xl"
                        />
                        <div className="px-4 pt-3 flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full bg-[#060b16] border border-[#1d2c46] text-[10px] font-black uppercase ${selRarityTextCls}`}
                          >
                            {getBadgeRarityLabel(selectedAchievement.rarity, language)}
                          </span>
                          <button
                            type="button"
                            data-sfx="cancel"
                            onClick={() => setSelectedAchievement(null)}
                            aria-label={tx(language, "Close badge details", "Tutup detail lencana")}
                            className="w-10 h-10 rounded-full bg-[#121c33] hover:bg-[#1a2847] text-white flex items-center justify-center cursor-pointer kuro-press transition-colors duration-150"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                  <div className="p-4 pt-2 space-y-3 overflow-y-auto">
                    <div>
                      <h3 id="badge-modal-title" className="text-base font-black text-white">
                        {locSelAch.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {locSelAch.description}
                      </p>
                      {unlockedDateText && (
                        <p className="text-[11px] text-emerald-300 font-semibold mt-1">
                          {txf(language, "unlockedOn", "Dibuka pada {unlockedDateText}", { unlockedDateText })}
                        </p>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-[#060b16] border border-[#1a273f] space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-300">
                          {isUnlocked
                            ? tx(language, "Status: Unlocked!", "Status: Terbuka!")
                            : `${tx(language, "Progress", "Progres")}: ${progressVal} / ${selectedAchievement.targetValue}`}
                        </span>
                        <span className="text-[#38bdf8] tabular-nums">{isUnlocked ? 100 : pct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#111b2e]">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isUnlocked ? 'bg-emerald-400' : 'bg-[#38bdf8]'
                          }`}
                          style={{ width: `${isUnlocked ? 100 : pct}%` }}
                        />
                      </div>
                      <div className="flex items-center gap-3 text-xs pt-1">
                        <span className="inline-flex items-center gap-1 font-black text-amber-300">
                          <img
                            src="./KuroCoin.png"
                            alt=""
                            width={16}
                            height={16}
                            loading="eager"
                            decoding="sync"
                            className="w-4 h-4 object-contain block"
                          />
                          <span>
                            +{selectedAchievement.rewardCoins} {tx(language, "Coins", "Koin")}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#38bdf8]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>+{selectedAchievement.rewardExp} EXP</span>
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      data-sfx="none"
                      disabled={!isUnlocked || isShowcaseBusy}
                      onClick={() => {
                        if (!isUnlocked) return;
                        onToggleShowcase(selectedAchievement.id);
                        setSelectedAchievement(null);
                      }}
                      className={`w-full min-h-[46px] rounded-xl text-xs font-black flex items-center justify-center gap-2 kuro-press transition-colors duration-150 ${
                        !isUnlocked
                          ? 'bg-[#121a2d] text-slate-400 cursor-not-allowed'
                          : isShowcaseBusy
                            ? 'bg-[#2596be] text-[#040812] cursor-wait'
                            : isShowcased
                              ? 'bg-[#112a40] border border-[#38bdf8] text-[#38bdf8] cursor-pointer'
                              : 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#040812] cursor-pointer'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <UserCheck className="w-4 h-4" />
                          <span>
                            {isShowcased
                              ? tx(language, "Remove from Showcase", "Lepas dari Etalase Profil")
                              : txf(language, "pinToProfileShowcase3", "Pasang di Etalase Profil ({showcasedIdsCount}/3)", { showcasedIdsCount: showcasedIds.length })}
                          </span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>{tx(language, "Complete Target to Unlock", "Selesaikan Target untuk Membuka")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </AnimatedModalDialog>
              </AnimatedBackdrop>
            );
          })()}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
