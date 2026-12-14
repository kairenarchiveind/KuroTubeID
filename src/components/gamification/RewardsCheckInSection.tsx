import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Crown,
  Flame,
  Frame,
  Gift,
  Lock,
  MessageSquare,
  Palette,
  Snowflake,
  Trophy,
} from 'lucide-react';
import {
  CHECKIN_REWARDS,
  LEVEL_CONFIGS,
  getLevelConfig,
  getLocalizedCheckinRewardLabel,
  getLocalizedLevelMeta,
} from '../../services/gamificationCatalog';
import {
  getCheckInDayCaption,
  getCheckInDayVisual,
  getLevelTierCaption,
  getLevelTierVisual,
} from '../../services/gamificationVisuals';
import { GamificationProfileDoc, Language } from '../../types';
import { UserLevelBadge } from './UserLevelBadge';
import { tx, txf } from '../../i18n';

interface RewardsCheckInSectionProps {
  language: Language;
  profile: GamificationProfileDoc | null;
  checkedInToday: boolean;
  activeDayNumber: number;
  willUseFreeze?: boolean;
  willResetStreak?: boolean;
  busyId: string | null;
  onDailyCheckIn: () => void;
}

export const RewardsCheckInSection: React.FC<RewardsCheckInSectionProps> = ({
  language,
  profile,
  checkedInToday,
  activeDayNumber,
  willUseFreeze = false,
  willResetStreak = false,
  busyId,
  onDailyCheckIn,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(activeDayNumber);
  const [selectedLevel, setSelectedLevel] = useState<number>(profile?.level ?? 0);
  const [previewDanmuHex, setPreviewDanmuHex] = useState<string>('#38bdf8');

  useEffect(() => {
    setSelectedDay(activeDayNumber);
  }, [activeDayNumber]);

  useEffect(() => {
    if (!profile) return;
    const lvl = profile.level ?? 0;
    setSelectedLevel(lvl);
    const cfg = getLevelConfig(lvl);
    setPreviewDanmuHex(
      cfg.unlockedDanmuColors[cfg.unlockedDanmuColors.length - 1] || '#38bdf8'
    );
  }, [profile?.level]);

  const inspectedReward =
    CHECKIN_REWARDS.find((r) => r.day === selectedDay) || CHECKIN_REWARDS[0];
  const inspectedDayVisual = getCheckInDayVisual(inspectedReward.day);
  const inspectedRewardLabel = getLocalizedCheckinRewardLabel(inspectedReward, language);
  const inspectedDayCaption = getCheckInDayCaption(inspectedReward.day, language);

  const inspectedLevel =
    LEVEL_CONFIGS.find((l) => l.level === selectedLevel) || LEVEL_CONFIGS[0];
  const inspectedLevelVisual = getLevelTierVisual(inspectedLevel.level);
  const inspectedLevelMeta = getLocalizedLevelMeta(inspectedLevel, language);
  const inspectedLevelCaption = getLevelTierCaption(inspectedLevel.level, language);
  const currentUserLevel = profile?.level ?? 0;
  const freezeCount = profile?.streakFreezeCount ?? 0;

  const getBonusLabel = (bonusItemId?: string) => {
    if (bonusItemId === 'item_streak_freeze') {
      return tx(language, "+1 Streak Freeze Crystal", "+1 Kristal Pembeku Streak");
    }
    if (bonusItemId === 'frame_ocean') {
      return tx(language, "Bonus: Tidal Cyan Frame", "Bonus: Bingkai Ombak Cyan");
    }
    return null;
  };

  const inspectedBonusLabel = getBonusLabel(inspectedReward.bonusItemId);
  const inspectedCompleted = checkedInToday
    ? inspectedReward.day <= activeDayNumber
    : inspectedReward.day < activeDayNumber;
  const inspectedIsToday = !checkedInToday && inspectedReward.day === activeDayNumber;

  return (
    <div className="flex flex-col gap-4 w-full min-w-0 bg-[#00040C]">
      {/* Interactive Visual Daily Check-In Calendar */}
      <section
        className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-3.5 sm:p-4 flex flex-col gap-3.5"
        style={{ contain: 'layout style' }}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{tx(language, "Daily Check-In", "Check-In Harian")}</span>
          </h2>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              title={tx(language, "Streak Freeze Crystals", "Kristal Pembeku Streak")}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#060b16] border border-[#0891b2] text-[11px] font-bold text-cyan-300 shrink-0 tabular-nums"
            >
              <Snowflake className="w-3 h-3 text-cyan-300 shrink-0" />
              <span>{freezeCount}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#060b16] border border-[#b45309] text-[11px] font-bold text-amber-300 shrink-0 tabular-nums">
              <Flame className="w-3 h-3 text-amber-400 shrink-0" />
              <span>{profile?.streakDays ?? 0}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#060b16] border border-[#1c2b44] text-[11px] font-bold text-slate-200 shrink-0 tabular-nums">
              <Trophy className="w-3 h-3 text-[#38bdf8] shrink-0" />
              <span>{tx(language, "Best", "Rekor")}: {profile?.longestStreak ?? 0}</span>
            </span>
          </div>
        </div>

        {(willUseFreeze || willResetStreak) && (
          <div
            className={`px-3 py-2 rounded-xl border text-[11px] font-semibold flex items-center gap-2 ${
              willUseFreeze
                ? 'bg-[#082f49] border-[#06b6d4] text-cyan-200'
                : 'bg-[#451a03] border-[#d97706] text-amber-200'
            }`}
          >
            {willUseFreeze ? (
              <Snowflake className="w-4 h-4 text-cyan-300 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
            )}
            <span>
              {willUseFreeze
                ? tx(language, "1 day missed — 1 Streak Freeze will auto-protect your streak today.", "1 hari terlewat — 1 Kristal Pembeku akan dipakai otomatis untuk menjaga streak Anda.")
                : tx(language, "Missed 2+ days — check-in restarts from Day 1.", "Terlewat 2+ hari — streak dimulai ulang dari Hari ke-1.")}
            </span>
          </div>
        )}

        {/* Clean Split Spotlight Card: Unclipped Photo on Top, Status + Metadata Below */}
        <div className="rounded-2xl border border-[#243758] bg-[#081020] flex flex-col">
          <img
            src={inspectedDayVisual.imageUrl}
            alt={inspectedRewardLabel}
            width={640}
            height={224}
            loading="eager"
            decoding="sync"
            style={{ aspectRatio: '16 / 6' }}
            className="block w-full aspect-[16/6] object-cover rounded-t-2xl bg-[#040812]"
          />

          <div className="p-3 bg-[#081020] border-t border-[#182640] rounded-b-2xl flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-[#060b16] border border-[#2596be] text-[10px] font-black text-[#38bdf8]">
                {txf(language, "day", "HARI {day}", { day: inspectedReward.day })}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                  inspectedCompleted
                    ? 'bg-[#09241b] text-emerald-300 border-[#10b981]'
                    : inspectedIsToday
                      ? 'bg-[#0b1f33] text-[#38bdf8] border-[#38bdf8]'
                      : 'bg-[#060b16] text-slate-300 border-[#475569]'
                }`}
              >
                {inspectedCompleted
                  ? tx(language, "Claimed", "Selesai")
                  : inspectedIsToday
                    ? tx(language, "Ready Today", "Siap Diklaim")
                    : tx(language, "Upcoming", "Mendatang")}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1 flex flex-col gap-1">
                <div className="text-xs sm:text-sm font-black text-white">
                  {inspectedRewardLabel}
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  {inspectedDayCaption}
                </p>
                {inspectedBonusLabel && (
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0d1c33] border border-[#0891b2] text-[10px] font-black text-cyan-200">
                    {inspectedReward.bonusItemId === 'item_streak_freeze' ? (
                      <Snowflake className="w-3 h-3 text-cyan-300 shrink-0" />
                    ) : (
                      <Frame className="w-3 h-3 text-amber-300 shrink-0" />
                    )}
                    <span>{inspectedBonusLabel}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <div className="px-2 py-0.5 rounded-lg bg-[#0c1629] border border-[#b45309] flex items-center gap-1 text-xs font-black text-amber-300">
                  <img
                    src="./KuroCoin.png"
                    alt=""
                    width={14}
                    height={14}
                    loading="eager"
                    decoding="sync"
                    className="w-3.5 h-3.5 object-contain block"
                  />
                  <span>+{inspectedReward.coins}</span>
                </div>
                <div className="px-2 py-0.5 rounded-lg bg-[#0c1629] border border-[#0284c7] text-[10px] font-black text-[#38bdf8]">
                  +{inspectedReward.exp} EXP
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 7-Day Illustrated Picture Grid (Zero nested clip/overlay layers) */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {CHECKIN_REWARDS.map((r) => {
            const isCompleted = checkedInToday ? r.day <= activeDayNumber : r.day < activeDayNumber;
            const isTodayTarget = !checkedInToday && r.day === activeDayNumber;
            const isSelected = selectedDay === r.day;
            const isGrandDay = r.day === 7;
            const dayVisual = getCheckInDayVisual(r.day);

            return (
              <button
                key={r.day}
                type="button"
                data-sfx="regular"
                onClick={() => setSelectedDay(r.day)}
                className={`${isGrandDay ? 'col-span-2' : 'col-span-1'} min-w-0 rounded-2xl border text-left flex flex-col cursor-pointer kuro-press transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#122640] border-[#38bdf8]'
                    : isTodayTarget
                      ? 'bg-[#0f2238] border-[#2596be]'
                      : isCompleted
                        ? 'bg-[#091c18] border-[#10b981]'
                        : 'bg-[#060b16] border-[#1a273f]'
                }`}
              >
                <img
                  src={dayVisual.imageUrl}
                  alt={getLocalizedCheckinRewardLabel(r, language)}
                  width={isGrandDay ? 320 : 160}
                  height={96}
                  loading="eager"
                  decoding="sync"
                  className="block w-full h-11 sm:h-12 object-cover rounded-t-2xl bg-[#040812]"
                />

                {/* Day Label + Status Row */}
                <div className="px-1.5 pt-1.5 flex items-center justify-between gap-1 w-full min-w-0">
                  <span className="text-[9px] font-black uppercase text-white truncate">
                    {isGrandDay ? (tx(language, "D7 • Grand", "H7 • Utama")) : txf(language, "d", "H{day}", { day: r.day })}
                  </span>
                  {isCompleted ? (
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-2.5 h-2.5 text-[#040812]" />
                    </span>
                  ) : r.bonusItemId ? (
                    <span className="px-1 py-0.5 rounded bg-[#0c182c] text-[8px] font-black text-cyan-300 flex items-center gap-0.5 shrink-0">
                      {r.bonusItemId === 'item_streak_freeze' ? (
                        <>
                          <Snowflake className="w-2.5 h-2.5" />
                          <span>+1</span>
                        </>
                      ) : (
                        <Frame className="w-2.5 h-2.5 text-amber-300" />
                      )}
                    </span>
                  ) : null}
                </div>

                {/* Reward Metrics Footer */}
                <div
                  className={`p-1.5 sm:p-2 pt-1 flex flex-1 min-w-0 w-full ${
                    isGrandDay
                      ? 'items-center justify-between gap-2'
                      : 'flex-col items-center justify-center text-center gap-0.5'
                  }`}
                >
                  <div className="flex items-center gap-1 text-[11px] sm:text-xs font-black text-amber-300">
                    <img
                      src="./KuroCoin.png"
                      alt=""
                      width={14}
                      height={14}
                      loading="eager"
                      decoding="sync"
                      className="w-3.5 h-3.5 object-contain shrink-0 block"
                    />
                    <span>+{r.coins}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-[#38bdf8]">+{r.exp} EXP</span>
                    {isGrandDay && (
                      <span className="text-[9px] font-bold text-amber-200 truncate">
                        {tx(language, "+Avatar Frame", "+Bingkai Avatar")}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          data-sfx="none"
          disabled={checkedInToday || busyId === 'checkin'}
          onClick={onDailyCheckIn}
          data-testid="daily_checkin_button"
          className={`w-full min-h-[48px] rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 kuro-press transition-colors duration-150 ${
            checkedInToday
              ? 'bg-[#0b231b] border border-[#10b981] text-emerald-300 cursor-default'
              : busyId === 'checkin'
                ? 'bg-[#2596be] text-[#040812] cursor-wait'
                : 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#040812] cursor-pointer'
          }`}
        >
          <Gift className="w-4 h-4 shrink-0" />
          <span>
            {checkedInToday
              ? tx(language, "Checked In Today", "Check-In Hari Ini Selesai")
              : busyId === 'checkin'
                ? tx(language, "Claiming...", "Memproses Check-In...")
                : txf(language, "claimDayReward", "Klaim Hadiah Hari ke-{activeDayNumber}", { activeDayNumber })}
          </span>
        </button>
      </section>

      {/* Interactive Level 0–6 Visual Roadmap */}
      <section
        className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-3.5 sm:p-4 flex flex-col gap-3.5"
        style={{ contain: 'layout style' }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{tx(language, "Levels 0–6 Roadmap", "Peta Level 0–6")}</span>
          </h2>
          <span className="text-[10px] font-bold text-slate-400">
            {tx(language, "Tap level", "Ketuk level")}
          </span>
        </div>

        {/* Responsive Level Node Selector (4+3 on compact phones, 7-across on sm+) */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
          {LEVEL_CONFIGS.map((cfg) => {
            const unlocked = currentUserLevel >= cfg.level;
            const isCurrent = currentUserLevel === cfg.level;
            const isSelected = selectedLevel === cfg.level;
            return (
              <button
                key={cfg.level}
                type="button"
                data-sfx="regular"
                onClick={() => {
                  setSelectedLevel(cfg.level);
                  setPreviewDanmuHex(
                    cfg.unlockedDanmuColors[cfg.unlockedDanmuColors.length - 1] || '#38bdf8'
                  );
                }}
                className={`min-h-[48px] rounded-xl border flex flex-col items-center justify-center gap-0.5 cursor-pointer kuro-press transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#17324f] border-[#38bdf8] text-white'
                    : isCurrent
                      ? 'bg-[#10243a] border-[#2596be] text-[#38bdf8]'
                      : unlocked
                        ? 'bg-[#060b16] border-[#10b981] text-emerald-300'
                        : 'bg-[#060b16] border-[#1a253b] text-slate-400'
                }`}
              >
                <span className="text-xs font-black">Lv.{cfg.level}</span>
                {isCurrent ? (
                  <Award className="w-3 h-3 text-amber-300" />
                ) : unlocked ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Lock className="w-3 h-3 text-slate-500" />
                )}
              </button>
            );
          })}
        </div>

        {/* Neat Split-Panel Level Showcase Card (No overlaid status pill over image) */}
        <div className="rounded-2xl bg-[#081020] border border-[#1a273f] flex flex-col">
          <img
            src={inspectedLevelVisual.imageUrl}
            alt={inspectedLevelMeta.name}
            width={640}
            height={192}
            loading="eager"
            decoding="sync"
            style={{ aspectRatio: '16 / 5' }}
            className="block w-full aspect-[16/5] object-cover rounded-t-2xl bg-[#040812]"
          />

          <div className="p-3.5 flex flex-col gap-3 bg-[#081020] rounded-b-2xl border-t border-[#182640]">
            {/* Level Header Row */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                <UserLevelBadge level={inspectedLevel.level} showTitle language={language} size="sm" />
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                    currentUserLevel === inspectedLevel.level
                      ? 'bg-[#0b1f33] text-[#38bdf8] border-[#38bdf8]'
                      : currentUserLevel > inspectedLevel.level
                        ? 'bg-[#09241b] text-emerald-300 border-[#10b981]'
                        : 'bg-[#0d1322] text-slate-200 border-[#475569]'
                  }`}
                >
                  {currentUserLevel === inspectedLevel.level
                    ? tx(language, "Current", "Saat Ini")
                    : currentUserLevel > inspectedLevel.level
                      ? tx(language, "Unlocked", "Terbuka")
                      : tx(language, "Locked", "Terkunci")}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#0d172a] border border-[#1e2e4a] text-xs font-black text-amber-300 tabular-nums shrink-0">
                {inspectedLevel.minExp} EXP
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-snug">
              {inspectedLevelCaption}
            </p>

            {/* Interactive Danmaku Color Tester Strip */}
            <div className="rounded-xl bg-[#040914] border border-[#1a2842] px-3 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Palette className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                <span
                  className="text-xs font-black truncate"
                  style={{ color: previewDanmuHex }}
                >
                  {txf(language, "lvDanmaku", "Danmaku Lv.{level} • Sugoi!", { level: inspectedLevel.level })}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {inspectedLevel.unlockedDanmuColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setPreviewDanmuHex(hex)}
                    aria-label={txf(language, "previewColor", "Uji warna {hex}", { hex })}
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer bg-[#0a1222] kuro-press"
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 ${
                        previewDanmuHex === hex ? 'border-white' : 'border-[#334155]'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Clean 2-Column Cap Metrics */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#0c1629] border border-[#1d2b44] p-2.5 flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 min-w-0">
                  <img
                    src="./KuroCoin.png"
                    alt=""
                    width={16}
                    height={16}
                    loading="eager"
                    decoding="sync"
                    className="w-4 h-4 object-contain shrink-0 block"
                  />
                  <span className="truncate">{tx(language, "Coins/Day Cap", "Batas Koin/Hari")}</span>
                </div>
                <span className="text-xs font-black text-amber-300 tabular-nums shrink-0">
                  {inspectedLevel.dailyCoinCap}
                </span>
              </div>

              <div className="rounded-xl bg-[#0c1629] border border-[#1d2b44] p-2.5 flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  <span className="truncate">{tx(language, "Comments", "Komentar")}</span>
                </div>
                <span className="text-xs font-black text-white tabular-nums shrink-0">
                  {inspectedLevel.commentMaxChars} chr
                </span>
              </div>
            </div>

            {/* Clean Perk Chips */}
            <div className="flex flex-col gap-1.5">
              {inspectedLevelMeta.perks.map((perk, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#0c1629] border border-[#1c2a42] text-[11px] text-slate-200"
                >
                  <Check className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
