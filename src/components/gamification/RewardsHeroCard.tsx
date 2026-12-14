import React from 'react';
import {
  ChevronRight,
  Eye,
  History,
  MessageSquare,
  Sparkles,
  ThumbsUp,
  Upload,
} from 'lucide-react';
import { ECONOMY_RULES, getLocalizedSeasonalEventMeta } from '../../services/gamificationCatalog';
import { useMediaUrl, safeMediaUrl } from '../../hooks/useMediaUrl';
import { GamificationProfileDoc, Language, LevelConfig, SeasonalEventDoc } from '../../types';
import { UserLevelBadge } from './UserLevelBadge';
import { tx } from '../../i18n';

interface RewardsHeroCardProps {
  displayName: string;
  avatarUrl?: string;
  language: Language;
  profile: GamificationProfileDoc | null;
  currentLevelCfg: LevelConfig;
  nextLevelCfg: LevelConfig | null;
  levelProgressPct: number;
  activeEvents: SeasonalEventDoc[];
  onOpenLedger: () => void;
  onOpenEventMissions: () => void;
}

export const RewardsHeroCard: React.FC<RewardsHeroCardProps> = ({
  displayName,
  avatarUrl,
  language,
  profile,
  currentLevelCfg,
  nextLevelCfg,
  levelProgressPct,
  activeEvents,
  onOpenLedger,
  onOpenEventMissions,
}) => {
  const resolvedAvatar = safeMediaUrl(useMediaUrl(avatarUrl), avatarUrl);

  const capItems = [
    {
      key: 'watch',
      label: tx(language, "Watch", "Tonton"),
      val: profile?.dailyCaps.watchExp ?? 0,
      max: ECONOMY_RULES.DAILY_CAP_WATCH_EXP,
      icon: Eye,
      barColor: 'bg-[#38bdf8]',
    },
    {
      key: 'comment',
      label: tx(language, "Comment", "Komen"),
      val: profile?.dailyCaps.commentExp ?? 0,
      max: ECONOMY_RULES.DAILY_CAP_COMMENT_EXP,
      icon: MessageSquare,
      barColor: 'bg-emerald-400',
    },
    {
      key: 'upload',
      label: tx(language, "Upload", "Unggah"),
      val: profile?.dailyCaps.uploadExp ?? 0,
      max: ECONOMY_RULES.DAILY_CAP_UPLOAD_EXP,
      icon: Upload,
      barColor: 'bg-[#f472b6]',
    },
    {
      key: 'likes',
      label: tx(language, "Likes", "Suka"),
      val: profile?.dailyCaps.likeReceivedExp ?? 0,
      max: ECONOMY_RULES.DAILY_CAP_LIKE_RECEIVED_EXP,
      icon: ThumbsUp,
      barColor: 'bg-amber-400',
    },
  ];

  return (
    <div className="flex flex-col gap-3 w-full min-w-0 bg-[#00040C]">
      {/* Main Creator Rewards Hub Card */}
      <section
        className="rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-3.5 sm:p-4 flex flex-col gap-3.5"
        style={{ contain: 'layout style' }}
      >
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <img
              src={resolvedAvatar || './thumbnails/avatar_crest.jpg'}
              alt={displayName}
              width={56}
              height={56}
              loading="eager"
              decoding="sync"
              className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#060b16] border border-[#2596be] object-cover block"
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <UserLevelBadge level={profile?.level ?? 0} showTitle language={language} size="sm" />
              </div>
              <h1 className="text-sm sm:text-base font-black text-white mt-1 truncate">
                {displayName}
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                {profile?.exp ?? 0} EXP •{' '}
                {nextLevelCfg
                  ? `${Math.max(0, nextLevelCfg.minExp - (profile?.exp ?? 0))} ${tx(language, "to", "ke")} Lv.${nextLevelCfg.level}`
                  : tx(language, "Max Level", "Level Maksimal")}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#060b16] border border-[#b45309] flex items-center gap-1.5 sm:gap-2">
              <img
                src="./KuroCoin.png"
                alt={tx(language, "Virtual Coins", "Koin Virtual")}
                width={20}
                height={20}
                loading="eager"
                decoding="sync"
                className="w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0 block"
              />
              <span
                className="text-sm font-black text-amber-300 tabular-nums"
                data-testid="virtual_coin_balance"
              >
                {profile?.virtualCoins ?? 0}
              </span>
            </div>
            <button
              type="button"
              data-sfx="navigation"
              onClick={onOpenLedger}
              className="kuro-press inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg bg-[#121d33] hover:bg-[#192845] border border-[#253657] text-[11px] font-bold text-slate-200 transition-colors cursor-pointer"
            >
              <History className="w-3 h-3 text-[#38bdf8]" />
              <span>{tx(language, "Ledger", "Riwayat")}</span>
            </button>
          </div>
        </div>

        {/* EXP Progress Bar */}
        <div className="flex flex-col gap-1.5">
          <div className="w-full h-2.5 rounded-full bg-[#050912] border border-[#1a263e]">
            <div
              className="h-full rounded-full bg-[#38bdf8] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${levelProgressPct > 0 ? Math.max(3, Math.min(100, levelProgressPct)) : 0}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
            <span>Lv.{currentLevelCfg.level}</span>
            <span className="text-[#38bdf8] tabular-nums">{levelProgressPct}% EXP</span>
            <span>{nextLevelCfg ? `Lv.${nextLevelCfg.level}` : 'MAX'}</span>
          </div>
        </div>

        {/* Daily Caps Micro-Gauges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#182338]">
          {capItems.map((cap) => {
            const Icon = cap.icon;
            const pct = Math.min(100, Math.round((cap.val / Math.max(1, cap.max)) * 100));
            return (
              <div
                key={cap.key}
                className="rounded-xl bg-[#060b16] border border-[#18243a] p-2.5 flex flex-col justify-between gap-1.5 min-w-0"
              >
                <div className="flex items-center justify-between gap-1.5 min-w-0">
                  <Icon className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span className="text-[11px] font-bold text-slate-300 truncate">
                    {cap.label}
                  </span>
                </div>
                <div className="text-xs font-black text-white tabular-nums truncate">
                  {cap.val}/{cap.max}
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#131d30]">
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${cap.barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Seasonal Event Card */}
      {activeEvents.map((ev) => {
        const locEv = getLocalizedSeasonalEventMeta(ev, language);
        return (
        <section
          key={ev.id}
          className="rounded-2xl border border-[#9d174d] bg-[#111528] flex flex-col"
          style={{ contain: 'layout style' }}
        >
          <img
            src="./thumbnails/ch_banner_2.jpg"
            alt={locEv.title}
            width={640}
            height={192}
            loading="eager"
            decoding="sync"
            style={{ aspectRatio: '16 / 5' }}
            className="block w-full aspect-[16/5] object-cover rounded-t-2xl bg-[#090d1a]"
          />

          <div className="p-3.5 flex flex-col gap-2.5 bg-[#111528] rounded-b-2xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2a1633] text-pink-300 border border-[#be185d]">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>{locEv.badgeText || (tx(language, "LIMITED EVENT", "EVENT TERBATAS"))}</span>
            </div>

            <div>
              <h2 className="text-sm font-black text-white leading-snug">
                {locEv.title}
              </h2>
              <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                {locEv.description}
              </p>
            </div>

            <button
              type="button"
              data-sfx="regular"
              onClick={onOpenEventMissions}
              className="kuro-press w-full min-h-[44px] px-4 rounded-xl bg-[#2a1633] hover:bg-[#3a1d47] border border-[#db2777] text-pink-200 text-xs font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{tx(language, "View Event Missions", "Lihat Misi Event")}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
        );
      })}
    </div>
  );
};
