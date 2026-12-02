import { authService, functionsService } from './index';
import {
  GamificationProfileDoc,
  LeaderboardEntry,
  LeaderboardMetric,
  LeaderboardPeriod,
  MissionActionType,
  MissionDefinitionDoc,
  SeasonalEventDoc,
  ShopCategory,
  ShopItemDoc,
  UserAchievementDoc,
} from '../types';
import { idbGet, idbGetAll } from './local/indexedDb';
import type { ActionRpcResult, GamificationActionKind, GamificationFullState } from './gamificationServer';

export const GAMIFICATION_UPDATED_EVENT = 'kurotube:gamification-updated';

export function emitGamificationUpdated(result?: Partial<ActionRpcResult>) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(GAMIFICATION_UPDATED_EVENT, { detail: result }));
  }
}

export async function fetchGamificationState(): Promise<GamificationFullState | null> {
  return functionsService.call<any, GamificationFullState | null>('gamification:getState', {});
}

export async function recordGamificationAction(
  action: GamificationActionKind,
  options?: { targetId?: string; recipientUid?: string }
): Promise<ActionRpcResult | null> {
  const user = authService.getCurrentUser();
  if (!user && action !== 'like_received') return null;
  if (!user && action === 'like_received') return null;

  try {
    const res = await functionsService.call<any, ActionRpcResult>('gamification:recordAction', {
      action,
      targetId: options?.targetId,
      recipientUid: options?.recipientUid,
    });
    emitGamificationUpdated(res);
    return res;
  } catch {
    return null;
  }
}

export async function performDailyCheckIn() {
  const res = await functionsService.call<any, any>('gamification:checkIn', {});
  emitGamificationUpdated({
    profile: res.profile,
    newlyUnlockedBadges: res.newlyUnlockedBadges,
    mascotEvents: res.mascotEvents,
  });
  return res;
}

export async function claimMissionReward(missionId: string) {
  const res = await functionsService.call<any, any>('gamification:claimMission', { missionId });
  emitGamificationUpdated({
    profile: res.profile,
    newlyUnlockedBadges: res.newlyUnlockedBadges,
    mascotEvents: res.mascotEvents,
  });
  return res;
}

export async function purchaseShopItem(
  itemId: string,
  options?: { emitEvent?: boolean }
) {
  const res = await functionsService.call<any, any>('gamification:buyShopItem', { itemId });
  if (options?.emitEvent !== false) {
    emitGamificationUpdated({
      profile: res.profile,
      newlyUnlockedBadges: res.newlyUnlockedBadges,
      mascotEvents: res.mascotEvents,
    });
  }
  return res;
}

export async function equipCosmeticItem(itemId: string | null, category: ShopCategory) {
  const profile = await functionsService.call<any, GamificationProfileDoc>('gamification:equipItem', {
    itemId,
    category,
  });
  emitGamificationUpdated({ profile });
  return profile;
}

export async function useConsumableItem(
  itemId: string,
  options?: { emitEvent?: boolean }
) {
  const res = await functionsService.call<any, any>('gamification:useConsumableItem', { itemId });
  if (options?.emitEvent !== false) {
    emitGamificationUpdated({
      profile: res.profile,
      mascotEvents: res.mascotEvents,
    });
  }
  return res;
}

export async function updateGamificationPreferences(payload: {
  showcasedBadgeIds?: string[];
  optOutLeaderboard?: boolean;
  equippedDanmakuColor?: string;
}) {
  const profile = await functionsService.call<any, GamificationProfileDoc>(
    'gamification:updatePreferences',
    payload
  );
  emitGamificationUpdated({ profile });
  return profile;
}

export async function fetchZoneLeaderboards(params: {
  zone: string;
  period: LeaderboardPeriod;
  metric: LeaderboardMetric;
}): Promise<LeaderboardEntry[]> {
  return functionsService.call<any, LeaderboardEntry[]>('gamification:getLeaderboards', params);
}

export async function getPublicUserGamificationSummary(uid: string): Promise<{
  profile: GamificationProfileDoc | null;
  unlockedAchievements: UserAchievementDoc[];
}> {
  if (!uid) return { profile: null, unlockedAchievements: [] };
  const [profile, allAchs] = await Promise.all([
    idbGet<GamificationProfileDoc>('gamification_profiles', uid).catch(() => null),
    idbGetAll<UserAchievementDoc>('user_achievements').catch(() => []),
  ]);
  return {
    profile,
    unlockedAchievements: allAchs.filter((a) => a.uid === uid),
  };
}

// Admin functions
export async function adminSaveMissionDefinition(
  mission: Partial<MissionDefinitionDoc> & { title: string; actionType: MissionActionType }
) {
  const saved = await functionsService.call<any, MissionDefinitionDoc>('gamification:adminSaveMission', mission);
  emitGamificationUpdated();
  return saved;
}

export async function adminSaveShopItemDefinition(
  item: Partial<ShopItemDoc> & { name: string; category: ShopCategory }
) {
  const saved = await functionsService.call<any, ShopItemDoc>('gamification:adminSaveShopItem', item);
  emitGamificationUpdated();
  return saved;
}

export async function adminSaveSeasonalEventDefinition(
  event: Partial<SeasonalEventDoc> & { title: string }
) {
  const saved = await functionsService.call<any, SeasonalEventDoc>('gamification:adminSaveSeasonalEvent', event);
  emitGamificationUpdated();
  return saved;
}

export async function adminDeleteGamificationItem(
  collection: 'mission_definitions' | 'shop_items' | 'seasonal_events',
  docId: string
) {
  await functionsService.call('gamification:adminDeleteCatalogItem', { collection, docId });
  emitGamificationUpdated();
}
