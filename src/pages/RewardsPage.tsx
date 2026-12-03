import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Award, Calendar, Target } from 'lucide-react';
import { authService } from '../services';
import { CHECKIN_REWARDS, getLevelConfig } from '../services/gamificationCatalog';
import {
  claimMissionReward,
  performDailyCheckIn,
  updateGamificationPreferences,
} from '../services/gamificationService';
import { useAppStore } from '../store/useAppStore';
import { useGamificationStore } from '../store/useGamificationStore';
import { useToastStore } from '../store/useToastStore';
import { BadgeRarity, MissionPeriod } from '../types';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { RewardsHeroCard } from '../components/gamification/RewardsHeroCard';
import { RewardsCheckInSection } from '../components/gamification/RewardsCheckInSection';
import { RewardsMissionsSection } from '../components/gamification/RewardsMissionsSection';
import { RewardsBadgesSection } from '../components/gamification/RewardsBadgesShopSection';
import { soundManager } from '../services/soundManager';
import { enSeed, tx, txf } from '../i18n';

export type RewardsTabId = 'overview' | 'missions' | 'badges';
const REWARDS_TAB_ORDER: RewardsTabId[] = ['overview', 'missions', 'badges'];

interface RewardsPageProps {
  initialTab?: RewardsTabId;
}

function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function diffDaysBetweenDateKeys(olderKey: string, newerKey: string): number {
  const a = Date.parse(`${olderKey}T00:00:00.000Z`);
  const b = Date.parse(`${newerKey}T00:00:00.000Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 999;
  return Math.round((b - a) / 86400000);
}

function isValidRewardsTab(val: string | null): val is RewardsTabId {
  return val === 'overview' || val === 'missions' || val === 'badges';
}

export const RewardsPage: React.FC<RewardsPageProps> = ({ initialTab = 'overview' }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const isId = language === 'id';

  const {
    loading,
    profile,
    missions,
    achievements,
    unlockedAchievements,
    inventory,
    seasonalEvents,
    refresh,
  } = useGamificationStore();

  const currentUser = authService.getCurrentUser();

  const tabFromQuery = searchParams.get('tab');
  const resolvedInitialTab: RewardsTabId = isValidRewardsTab(tabFromQuery)
    ? tabFromQuery
    : initialTab;

  const [activeTab, setActiveTab] = useState<RewardsTabId>(resolvedInitialTab);
  const [tabDirection, setTabDirection] = useState<number>(1);
  const prevTabRef = useRef<RewardsTabId>(resolvedInitialTab);
  const [missionFilter, setMissionFilter] = useState<'all' | MissionPeriod>('all');
  const [badgeFilter, setBadgeFilter] = useState<'all' | BadgeRarity | 'unlocked'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const selectRewardsTab = (next: RewardsTabId) => {
    const prevIdx = REWARDS_TAB_ORDER.indexOf(prevTabRef.current);
    const nextIdx = REWARDS_TAB_ORDER.indexOf(next);
    if (prevIdx !== nextIdx) {
      setTabDirection(nextIdx >= prevIdx ? 1 : -1);
      prevTabRef.current = next;
    }
    setActiveTab(next);
  };

  useEffect(() => {
    const qTab = searchParams.get('tab');
    const target = isValidRewardsTab(qTab) ? qTab : initialTab;
    const prevIdx = REWARDS_TAB_ORDER.indexOf(prevTabRef.current);
    const nextIdx = REWARDS_TAB_ORDER.indexOf(target);
    if (prevIdx !== nextIdx) {
      setTabDirection(nextIdx >= prevIdx ? 1 : -1);
      prevTabRef.current = target;
    }
    setActiveTab(target);
  }, [initialTab, searchParams]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const unlockedMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const u of unlockedAchievements) {
      map.set(u.achievementId, u.unlockedAt);
    }
    return map;
  }, [unlockedAchievements]);

  const currentLevelCfg = useMemo(() => getLevelConfig(profile?.level ?? 0), [profile?.level]);
  const nextLevelCfg = useMemo(() => {
    const cur = profile?.level ?? 0;
    return cur < 6 ? getLevelConfig(cur + 1) : null;
  }, [profile?.level]);

  const levelProgressPct = useMemo(() => {
    if (!profile) return 0;
    if (!nextLevelCfg) return 100;
    const span = Math.max(1, nextLevelCfg.minExp - currentLevelCfg.minExp);
    return Math.min(100, Math.max(0, Math.round(((profile.exp - currentLevelCfg.minExp) / span) * 100)));
  }, [profile, currentLevelCfg, nextLevelCfg]);

  const activeEvents = useMemo(() => {
    const now = Date.now();
    return seasonalEvents.filter((ev) => {
      if (!ev.enabled) return false;
      const start = Date.parse(ev.startAt);
      const end = Date.parse(ev.endAt);
      return (!Number.isFinite(start) || now >= start) && (!Number.isFinite(end) || now <= end);
    });
  }, [seasonalEvents]);

  const claimableMissionsCount = useMemo(
    () => missions.filter((m) => m.progress.completed && !m.progress.claimed).length,
    [missions]
  );

  const todayKey = getTodayDateKey();
  const checkedInToday = profile?.lastCheckInDate === todayKey;
  const checkInGapDays = profile?.lastCheckInDate
    ? diffDaysBetweenDateKeys(profile.lastCheckInDate, todayKey)
    : 0;
  const willUseFreeze = Boolean(
    profile &&
      !checkedInToday &&
      profile.lastCheckInDate &&
      checkInGapDays === 2 &&
      (profile.streakFreezeCount || 0) > 0
  );
  const willResetStreak = Boolean(
    profile &&
      !checkedInToday &&
      profile.lastCheckInDate &&
      (checkInGapDays >= 3 || (checkInGapDays === 2 && (profile.streakFreezeCount || 0) === 0))
  );

  const predictedStreak = !profile
    ? 1
    : checkedInToday
      ? Math.max(1, profile.streakDays || 1)
      : willResetStreak || !profile.lastCheckInDate
        ? 1
        : (profile.streakDays || 0) + 1;

  const activeDayNumber = ((predictedStreak - 1) % CHECKIN_REWARDS.length) + 1;

  const handleDailyCheckIn = async () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setBusyId('checkin');
    try {
      const res = await performDailyCheckIn();
      await refresh();
      if (res.alreadyCheckedIn) {
        addToast(tx(language, "Already checked in today.", "Anda sudah check-in hari ini."), 'info');
      } else {
        soundManager.playConfirm();
        const freezeNote = res.usedStreakFreeze
          ? tx(language, " (Streak Freeze active!)", " (Freeze aktif!)")
          : '';
        const fallbackNote = res.bonusAlreadyOwned
          ? txf(language, "frameOwnedBonusCoins", " (Bingkai sudah dimiliki: +{value1} Koin bonus)", { value1: res.fallbackCoinsGranted || 40 })
          : '';
        addToast(
          txf(language, "dayCheckInCoinsExp", "Check-in Hari ke-{streakDays}! +{rewardCoins} Koin Virtual, +{rewardExp} EXP{freezeNote}{fallbackNote}", { streakDays: res.streakDays, rewardCoins: res.rewardCoins, rewardExp: res.rewardExp, freezeNote, fallbackNote }),
          'success'
        );
      }
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Check-in failed", "Gagal check-in")), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleClaimMission = async (missionId: string) => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setBusyId(missionId);
    try {
      const res = await claimMissionReward(missionId);
      soundManager.playConfirm();
      await refresh();
      addToast(
        txf(language, "missionClaimedCoinsExp", "Misi diklaim! +{rewardCoins} Koin & +{rewardExp} EXP", { rewardCoins: res.mission.rewardCoins, rewardExp: res.mission.rewardExp }),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || (tx(language, "Failed to claim mission", "Gagal klaim misi")), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleShowcaseBadge = async (badgeId: string) => {
    if (!profile || busyId === 'showcase') return;
    if (!unlockedMap.has(badgeId)) {
      addToast(
        tx(language, "Unlock this badge first to showcase it.", "Buka lencana ini dulu untuk memajangnya."),
        'info'
      );
      return;
    }
    const current = profile.showcasedBadgeIds || [];
    const wasShowcased = current.includes(badgeId);
    const next = wasShowcased
      ? current.filter((id) => id !== badgeId)
      : current.length >= 3
        ? [...current.slice(1), badgeId]
        : [...current, badgeId];

    setBusyId('showcase');
    try {
      await updateGamificationPreferences({ showcasedBadgeIds: next });
      if (wasShowcased) soundManager.playToggleOff();
      else soundManager.playToggleOn();
      await refresh();
      addToast(
        txf(language, "showcaseUpdated3", "Etalase lencana diperbarui ({nextCount}/3)", { nextCount: next.length }),
        'success'
      );
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to update profile showcase", "Gagal memperbarui lencana profil")),
        'error'
      );
    } finally {
      setBusyId(null);
    }
  };

  if (!currentUser && !loading) {
    return (
      <div className="min-h-[calc(100vh-5rem)] bg-[#00040C] text-slate-100 flex items-center justify-center p-4 font-['KuroFont']">
        <div className="max-w-md w-full rounded-2xl bg-[#0a1222] border border-[#1d2c46] p-6 text-center space-y-4">
          <div className="mx-auto w-fit">
            <TakoMascot expression="winking" size={88} interactive={false} />
          </div>
          <h1 className="text-lg font-black text-white">
            Kuro Reward
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            {tx(language, "Sign in to earn Level 0–6 EXP, Daily Check-In streaks, missions, and 34 illustrated badges.", "Masuk untuk mengumpulkan EXP Level 0–6, Check-In Harian berhadiah, misi kreator, dan koleksi 34 lencana bergambar.")}
          </p>
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/login')}
            data-testid="rewards_signin_cta"
            className="w-full min-h-[44px] rounded-xl bg-[#38bdf8] text-[#050811] text-xs font-black cursor-pointer kuro-press transition-colors duration-150"
          >
            {tx(language, "Sign In Now", "Masuk Sekarang")}
          </button>
        </div>
      </div>
    );
  }

  if ((loading || !profile) && currentUser) {
    return (
      <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont']">
        <div className="w-full min-w-0 max-w-2xl mx-auto px-3 sm:px-4 pt-3.5 flex flex-col gap-3.5">
          <div className="h-52 rounded-2xl bg-[#0a1222] border border-[#1d2c46]" />
          <div className="h-14 rounded-2xl bg-[#070d19] border border-[#1a273f]" />
          <div className="h-80 rounded-2xl bg-[#0a1222] border border-[#1d2c46]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont']">
      <div className="w-full min-w-0 max-w-2xl mx-auto px-3 sm:px-4 pt-3.5 flex flex-col gap-3.5 bg-[#00040C]">
        <RewardsHeroCard
          displayName={currentUser?.displayName || 'Nakama'}
          avatarUrl={currentUser?.avatarUrl}
          language={language}
          profile={profile}
          currentLevelCfg={currentLevelCfg}
          nextLevelCfg={nextLevelCfg}
          levelProgressPct={levelProgressPct}
          activeEvents={activeEvents}
          onOpenLedger={() => navigate('/wallet')}
          onOpenEventMissions={() => {
            selectRewardsTab('missions');
            setMissionFilter('seasonal');
          }}
        />

        {/* Symmetrical 3-Tile Navigation Bar (Check-In | Misi | Lencana — Shop is separate at /shop) */}
        <div
          className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#070d19] border border-[#1a273f]"
          role="tablist"
          aria-label={tx(language, "Kuro Reward Navigation", "Navigasi Kuro Reward")}
        >
          {[
            { id: 'overview' as const, labelId: 'Check-In', labelEn: enSeed.ui.rewardsTabs.overview, icon: Calendar, badgeCount: 0 },
            { id: 'missions' as const, labelId: 'Misi', labelEn: enSeed.ui.rewardsTabs.missions, icon: Target, badgeCount: claimableMissionsCount },
            { id: 'badges' as const, labelId: 'Lencana', labelEn: enSeed.ui.rewardsTabs.badges, icon: Award, badgeCount: 0 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-sfx="regular"
                data-testid={`rewards_tab_${tab.id}`}
                onClick={() => selectRewardsTab(tab.id)}
                className={`min-h-[52px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer kuro-press transition-colors duration-150 ${
                  active
                    ? 'bg-[#38bdf8] text-[#040812]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.badgeCount > 0 && (
                    <span
                      className={`min-w-[16px] h-4 px-1 rounded-full text-[9px] font-black flex items-center justify-center ${
                        active
                          ? 'bg-[#040812] text-[#38bdf8]'
                          : 'bg-amber-400 text-[#040812]'
                      }`}
                    >
                      {tab.badgeCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-black leading-none">
                  {isId ? tab.labelId : tab.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatedTabContent
          tabKey={activeTab}
          direction={tabDirection}
          className="w-full min-w-0 flex flex-col bg-[#00040C]"
        >
          {activeTab === 'overview' && (
            <RewardsCheckInSection
              language={language}
              profile={profile}
              checkedInToday={checkedInToday}
              activeDayNumber={activeDayNumber}
              willUseFreeze={willUseFreeze}
              willResetStreak={willResetStreak}
              busyId={busyId}
              onDailyCheckIn={handleDailyCheckIn}
            />
          )}

          {activeTab === 'missions' && (
            <RewardsMissionsSection
              language={language}
              missions={missions}
              missionFilter={missionFilter}
              busyId={busyId}
              onChangeFilter={setMissionFilter}
              onClaimMission={handleClaimMission}
            />
          )}

          {activeTab === 'badges' && (
            <RewardsBadgesSection
              language={language}
              profile={profile}
              achievements={achievements}
              unlockedMap={unlockedMap}
              inventoryCount={inventory.length}
              badgeFilter={badgeFilter}
              busyId={busyId}
              onChangeFilter={setBadgeFilter}
              onToggleShowcase={handleToggleShowcaseBadge}
            />
          )}
        </AnimatedTabContent>
      </div>
    </div>
  );
};

export default RewardsPage;
