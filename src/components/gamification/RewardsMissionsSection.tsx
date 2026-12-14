import React from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  MessageSquare,
  Play,
  Share2,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react';
import { HydratedMission } from '../../store/useGamificationStore';
import { getLocalizedMissionMeta } from '../../services/gamificationCatalog';
import { Language, MissionActionType, MissionPeriod } from '../../types';
import { tx, txf } from '../../i18n';

interface RewardsMissionsSectionProps {
  language: Language;
  missions: HydratedMission[];
  missionFilter: 'all' | MissionPeriod;
  busyId: string | null;
  onChangeFilter: (filter: 'all' | MissionPeriod) => void;
  onClaimMission: (missionId: string) => void;
}

function getMissionActionIcon(actionType: MissionActionType) {
  switch (actionType) {
    case 'watch_videos':
      return Play;
    case 'watch_minutes':
      return Clock;
    case 'post_comment':
      return MessageSquare;
    case 'follow_channel':
      return Users;
    case 'share_video':
      return Share2;
    case 'upload_video':
      return Upload;
    case 'receive_like':
      return Heart;
    case 'daily_checkin':
    default:
      return Flame;
  }
}

function getPeriodLabel(period: MissionPeriod, language: Language): string {
  switch (period) {
    case 'daily':
      return tx(language, 'Daily', 'Harian');
    case 'weekly':
      return tx(language, 'Weekly', 'Mingguan');
    case 'one_time':
      return tx(language, 'One-Time', 'Sekali');
    case 'seasonal':
      return tx(language, 'Seasonal', 'Event');
    default:
      return period;
  }
}

export const RewardsMissionsSection: React.FC<RewardsMissionsSectionProps> = ({
  language,
  missions,
  missionFilter,
  busyId,
  onChangeFilter,
  onClaimMission,
}) => {
  const filteredMissions = missions
    .filter((m) => (missionFilter === 'all' ? true : m.period === missionFilter))
    .slice()
    .sort((a, b) => {
      const rank = (m: HydratedMission) =>
        m.progress.completed && !m.progress.claimed ? 0 : !m.progress.claimed ? 1 : 2;
      const diff = rank(a) - rank(b);
      if (diff !== 0) return diff;
      return (a.order || 0) - (b.order || 0);
    });

  const claimableCount = missions.filter((m) => m.progress.completed && !m.progress.claimed).length;

  return (
    <div className="flex flex-col gap-3 w-full min-w-0 bg-[#00040C]">
      {/* Wrapped Category Filter Strip (never clips Event next to Ready badge on compact phones) */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <span className="text-[11px] font-bold text-slate-300">
            {txf(
              language,
              'missions',
              '{filteredMissionsCount} Misi Ditampilkan',
              { filteredMissionsCount: filteredMissions.length }
            )}
          </span>
          {claimableCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#2a2109] border border-[#b45309] text-[10px] font-black text-amber-300 shrink-0">
              {claimableCount} {tx(language, 'Ready', 'Siap Klaim')}
            </span>
          )}
        </div>

        <div className="grid grid-cols-5 gap-1.5 w-full">
          {[
            { id: 'all' as const, label: tx(language, 'All', 'Semua') },
            { id: 'daily' as const, label: tx(language, 'Daily', 'Harian') },
            { id: 'weekly' as const, label: tx(language, 'Weekly', 'Mingguan') },
            { id: 'one_time' as const, label: tx(language, 'One-Time', 'Sekali') },
            { id: 'seasonal' as const, label: tx(language, 'Seasonal', 'Event') },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              data-sfx="regular"
              onClick={() => onChangeFilter(f.id)}
              className={`w-full min-h-[40px] px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center truncate cursor-pointer kuro-press transition-colors duration-150 ${
                missionFilter === f.id
                  ? 'bg-[#38bdf8] text-[#040812]'
                  : 'bg-[#0a1222] border border-[#1d2c46] text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        {filteredMissions.length === 0 ? (
          <div className="p-6 rounded-2xl bg-[#0a1222] border border-[#1d2c46] text-center flex flex-col items-center gap-2.5">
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
              {tx(language, 'No Active Missions', 'Belum Ada Misi Aktif')}
            </div>
            <p className="text-xs text-slate-400">
              {tx(language, 'Try selecting another mission filter.', 'Coba pilih filter kategori misi lainnya.')}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filteredMissions.map((m) => {
              const pct = Math.min(
                100,
                Math.round((m.progress.progress / Math.max(1, m.targetCount)) * 100)
              );
              const canClaim = m.progress.completed && !m.progress.claimed;
              const isBusy = busyId === m.id;
              const ActionIcon = getMissionActionIcon(m.actionType);

              return (
                <div
                  key={m.id}
                  data-testid={`mission_card_${m.id}`}
                  style={{ contain: 'layout style' }}
                  className={`p-3.5 rounded-2xl border flex flex-col gap-3 ${
                    canClaim
                      ? 'bg-[#0f1f36] border-[#38bdf8]'
                      : m.progress.claimed
                        ? 'bg-[#09121d] border-[#059669]'
                        : 'bg-[#0a1222] border-[#1d2c46]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Visual Mission Icon Tile */}
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                        m.progress.claimed
                          ? 'bg-[#0a261e] border-[#10b981] text-emerald-300'
                          : canClaim
                            ? 'bg-[#0e2a42] border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#060b16] border-[#1c2b44] text-slate-300'
                      }`}
                    >
                      {m.progress.claimed ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <ActionIcon className="w-5 h-5" />
                      )}
                    </div>

                    {/* Mission Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-[#142038] text-[#38bdf8]">
                          {getPeriodLabel(m.period, language)}
                        </span>
                        {m.seasonalEventId && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-[#2e1432] text-pink-300">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>EVENT</span>
                          </span>
                        )}
                      </div>
                      {(() => {
                        const locM = getLocalizedMissionMeta(m, language);
                        return (
                          <>
                            <h3 className="text-xs sm:text-sm font-black text-white mt-1 leading-snug">
                              {locM.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">
                              {locM.description}
                            </p>
                          </>
                        );
                      })()}
                    </div>

                    {/* Reward Pill Stack */}
                    <div className="shrink-0 flex flex-col items-end gap-1">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#060b16] border border-[#b45309] text-[11px] font-black text-amber-300">
                        <img
                          src="./KuroCoin.png"
                          alt=""
                          width={14}
                          height={14}
                          loading="eager"
                          decoding="sync"
                          className="w-3.5 h-3.5 object-contain block"
                        />
                        <span>+{m.rewardCoins}</span>
                      </div>
                      <span className="text-[10px] font-bold text-[#38bdf8]">+{m.rewardExp} EXP</span>
                    </div>
                  </div>

                  {/* Progress Track + Action Row */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-300">
                        <span className="tabular-nums">
                          {m.progress.progress} / {m.targetCount}
                        </span>
                        <span className="tabular-nums text-[#38bdf8]">{pct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#060b16] border border-[#19263e]">
                        <div
                          className={`w-full h-full rounded-full origin-left transition-transform duration-300 ${
                            m.progress.claimed ? 'bg-emerald-400' : 'bg-[#38bdf8]'
                          }`}
                          style={{ transform: `scaleX(${pct / 100})` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      data-sfx="none"
                      disabled={!canClaim || isBusy}
                      onClick={() => onClaimMission(m.id)}
                      data-testid={`claim_mission_${m.id}`}
                      className={`min-h-[42px] px-3.5 rounded-xl text-[11px] font-black shrink-0 kuro-press transition-colors duration-150 ${
                        m.progress.claimed
                          ? 'bg-[#0a261e] text-emerald-300 border border-[#10b981] cursor-default'
                          : isBusy
                            ? 'bg-[#2596be] text-[#040812] cursor-wait'
                            : canClaim
                              ? 'bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#040812] cursor-pointer'
                              : 'bg-[#121a2d] text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {m.progress.claimed
                        ? tx(language, 'Claimed', 'Diklaim')
                        : isBusy
                          ? tx(language, 'Claiming...', 'Mengklaim...')
                          : canClaim
                            ? tx(language, 'Claim', 'Klaim')
                            : `${pct}%`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
