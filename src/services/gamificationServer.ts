import {
  AchievementDoc,
  ActiveUtilityBoost,
  ChannelDoc,
  CoinExpLedgerDoc,
  DanmakuStyleId,
  GamificationProfileDoc,
  KuroMascotEvent,
  LeaderboardEntry,
  LeaderboardMetric,
  LeaderboardPeriod,
  MascotOutfitId,
  MissionActionType,
  MissionDefinitionDoc,
  SeasonalEventDoc,
  ShopItemDoc,
  UserAchievementDoc,
  UserInventoryDoc,
  UserMissionProgressDoc,
  VideoDoc,
} from '../types';
import { AuthUser } from './types';
import { checkPolicy, PolicyContext } from './policy';
import { idbDelete, idbGet, idbGetAll, idbPut, idbPutMany } from './local/indexedDb';
import { eventBus } from './local/eventBus';
import { generateId } from './local/crypto';
import {
  CHECKIN_REWARDS,
  computeLevelFromExp,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_MISSIONS,
  DEFAULT_SEASONAL_EVENTS,
  DEFAULT_SHOP_ITEMS,
  ECONOMY_RULES,
  getLevelConfig,
} from './gamificationCatalog';
import { getConsumableVisual } from './shopCosmeticStyles';
import { enforceRateLimit } from '../utils/rateLimiter';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';

export type GamificationActionKind =
  | 'watch_video'
  | 'watch_minute'
  | 'comment'
  | 'upload'
  | 'like_received'
  | 'follow_channel'
  | 'share_video'
  | 'contribution_approved';

export interface GamificationFullState {
  profile: GamificationProfileDoc;
  missions: (MissionDefinitionDoc & { progress: UserMissionProgressDoc })[];
  achievements: AchievementDoc[];
  unlockedAchievements: UserAchievementDoc[];
  shopItems: ShopItemDoc[];
  inventory: UserInventoryDoc[];
  seasonalEvents: SeasonalEventDoc[];
  ledger: CoinExpLedgerDoc[];
}

export interface ActionRpcResult {
  profile: GamificationProfileDoc;
  gainedExp: number;
  gainedCoins: number;
  cappedOut: boolean;
  leveledUpTo: number | null;
  newlyUnlockedBadges: AchievementDoc[];
  mascotEvents: KuroMascotEvent[];
}

function getDateKey(ms: number = Date.now()): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function getWeekKey(ms: number = Date.now()): string {
  const d = new Date(ms);
  const utcDay = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - utcDay);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function diffDaysBetweenDateKeys(olderKey: string, newerKey: string): number {
  const a = Date.parse(`${olderKey}T00:00:00.000Z`);
  const b = Date.parse(`${newerKey}T00:00:00.000Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 999;
  return Math.round((b - a) / 86400000);
}

function createTrustedCtx(actor: AuthUser | null): PolicyContext {
  return {
    currentUser: actor,
    currentRole: actor ? actor.role : 'admin',
    isServerTrusted: true,
  };
}

async function serverSave(
  collection: string,
  doc: any,
  ctx: PolicyContext
): Promise<void> {
  const existing = await idbGet<any>(collection, doc.id);
  checkPolicy(collection, existing ? 'update' : 'create', ctx, existing || doc, doc);
  await idbPut(collection, doc);
  eventBus.emit({
    collection,
    action: existing ? 'update' : 'create',
    docId: doc.id,
    doc,
  });
}

async function serverRemove(
  collection: string,
  docId: string,
  ctx: PolicyContext
): Promise<void> {
  const existing = await idbGet<any>(collection, docId);
  if (!existing) return;
  checkPolicy(collection, 'delete', ctx, existing);
  await idbDelete(collection, docId);
  eventBus.emit({
    collection,
    action: 'delete',
    docId,
    doc: existing,
  });
}

async function serverSaveNewBatch(
  collection: string,
  docs: any[],
  ctx: PolicyContext
): Promise<void> {
  if (docs.length === 0) return;
  for (const doc of docs) {
    checkPolicy(collection, 'create', ctx, doc, doc);
  }
  await idbPutMany(collection, docs);
  for (const doc of docs) {
    eventBus.emit({
      collection,
      action: 'create',
      docId: doc.id,
      doc,
    });
  }
}

let catalogSeedingPromise: Promise<void> | null = null;

export async function ensureGamificationCatalogSeeded(): Promise<void> {
  if (catalogSeedingPromise) {
    return catalogSeedingPromise;
  }

  const run = (async () => {
    const ctx = createTrustedCtx(null);

    const existingMissions = await idbGetAll<MissionDefinitionDoc>('mission_definitions');
    if (existingMissions.length === 0) {
      await serverSaveNewBatch('mission_definitions', DEFAULT_MISSIONS, ctx);
    }

    const existingAchievements = await idbGetAll<AchievementDoc>('achievement_definitions');
    const existingAchById = new Map(existingAchievements.map((a) => [a.id, a]));
    const missingAchievements = DEFAULT_ACHIEVEMENTS.filter((a) => !existingAchById.has(a.id));
    if (missingAchievements.length > 0) {
      await serverSaveNewBatch('achievement_definitions', missingAchievements, ctx);
    }
    const needDifficultyBackfill = DEFAULT_ACHIEVEMENTS.filter((def) => {
      const existing = existingAchById.get(def.id);
      return existing && existing.difficulty !== def.difficulty;
    });
    for (const def of needDifficultyBackfill) {
      const existing = existingAchById.get(def.id);
      if (existing) {
        await serverSave('achievement_definitions', { ...existing, difficulty: def.difficulty }, ctx);
      }
    }

    const existingShop = await idbGetAll<ShopItemDoc>('shop_items');
    const existingShopIds = new Set(existingShop.map((s) => s.id));
    const missingShopItems = DEFAULT_SHOP_ITEMS.filter((item) => !existingShopIds.has(item.id));
    if (missingShopItems.length > 0) {
      await serverSaveNewBatch('shop_items', missingShopItems, ctx);
    }

    const existingEvents = await idbGetAll<SeasonalEventDoc>('seasonal_events');
    if (existingEvents.length === 0) {
      await serverSaveNewBatch('seasonal_events', DEFAULT_SEASONAL_EVENTS, ctx);
    }
  })();

  catalogSeedingPromise = run;
  try {
    await run;
  } finally {
    if (catalogSeedingPromise === run) {
      catalogSeedingPromise = null;
    }
  }
}

function buildDefaultProfile(uid: string, user?: AuthUser | null, nowMs = Date.now()): GamificationProfileDoc {
  const todayKey = getDateKey(nowMs);
  const nowIso = new Date(nowMs).toISOString();
  const isStaff = user?.role === 'admin' || user?.role === 'creator';
  const starterExp = isStaff ? 420 : 0;
  const starterLevel = computeLevelFromExp(starterExp);
  const starterCoins = user?.role === 'admin' ? 600 : user?.role === 'creator' ? 500 : 100;

  return {
    id: uid,
    uid,
    exp: starterExp,
    level: starterLevel,
    virtualCoins: starterCoins,
    lifetimeCoinsEarned: starterCoins,
    lifetimeCoinsSpent: 0,
    streakDays: 0,
    longestStreak: 0,
    lastCheckInDate: null,
    streakFreezeCount: 1,
    streakFrozenDates: [],
    dailyCaps: {
      dateKey: todayKey,
      watchExp: 0,
      commentExp: 0,
      uploadExp: 0,
      likeReceivedExp: 0,
      checkInExp: 0,
      totalExp: 0,
      dailyCoins: 0,
    },
    stats: {
      watchMinutes: 0,
      videosWatchedCount: 0,
      commentsPosted: 0,
      videosUploaded: 0,
      likesReceived: 0,
      channelsFollowed: 0,
      videosShared: 0,
      missionsClaimed: 0,
      contributionsApproved: 0,
    },
    equippedFrameId: null,
    equippedThemeId: null,
    equippedDanmakuStyleId: 'classic',
    equippedDanmakuColor: '#38bdf8',
    equippedMascotOutfitId: 'none',
    equippedStickerPackIds: [],
    showcasedBadgeIds: [],
    optOutLeaderboard: Boolean(user?.preferences?.privacy?.optOutLeaderboard),
    watchedVideoIdsToday: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

function normalizeDailyRollover(profile: GamificationProfileDoc, nowMs: number): GamificationProfileDoc {
  const todayKey = getDateKey(nowMs);
  if (profile.dailyCaps?.dateKey === todayKey) {
    return profile;
  }
  return {
    ...profile,
    dailyCaps: {
      dateKey: todayKey,
      watchExp: 0,
      commentExp: 0,
      uploadExp: 0,
      likeReceivedExp: 0,
      checkInExp: 0,
      totalExp: 0,
      dailyCoins: 0,
    },
    watchedVideoIdsToday: [],
    updatedAt: new Date(nowMs).toISOString(),
  };
}

export async function getOrCreateProfile(
  uid: string,
  user?: AuthUser | null,
  nowMs = Date.now()
): Promise<GamificationProfileDoc> {
  await ensureGamificationCatalogSeeded();
  let profile = await idbGet<GamificationProfileDoc>('gamification_profiles', uid);
  const ctx = createTrustedCtx(user || null);
  if (!profile) {
    profile = buildDefaultProfile(uid, user, nowMs);
    await serverSave('gamification_profiles', profile, ctx);
    if (profile.virtualCoins > 0) {
      await appendLedgerEntry(
        uid,
        {
          type: 'coin',
          action: 'starter_grant',
          expDelta: profile.exp,
          coinDelta: profile.virtualCoins,
          title: 'Welcome Ocean Gift',
          titleId: 'Hadiah Selamat Datang KuroTube',
          note: 'Virtual starter reward credited by server.',
        },
        ctx,
        nowMs
      );
    }
  } else {
    let dirty = false;
    const rolled = normalizeDailyRollover(profile, nowMs);
    if (rolled !== profile) {
      profile = rolled;
      dirty = true;
    }
    const uidLedgers = (await idbGetAll<CoinExpLedgerDoc>('gamification_ledgers')).filter(
      (entry) => entry.uid === uid
    );
    const hadOld280Starter = uidLedgers.some(
      (entry) => entry.action === 'starter_grant' && entry.coinDelta === 280
    );
    const hasUpgradedTo500 = uidLedgers.some(
      (entry) => entry.action === 'starter_upgrade_500'
    );
    if (hadOld280Starter && !hasUpgradedTo500) {
      const bonusDelta = 220;
      profile = {
        ...profile,
        virtualCoins: profile.virtualCoins + bonusDelta,
        lifetimeCoinsEarned: profile.lifetimeCoinsEarned + bonusDelta,
        updatedAt: new Date(nowMs).toISOString(),
      };
      dirty = true;
      await appendLedgerEntry(
        uid,
        {
          type: 'coin',
          action: 'starter_upgrade_500',
          expDelta: 0,
          coinDelta: bonusDelta,
          title: 'Kuro Coin Starter Upgrade (280 -> 500)',
          titleId: 'Upgrade Saldo Awal Kuro Coin (280 -> 500)',
          note: 'Starter balance upgrade credited by server.',
        },
        ctx,
        nowMs
      );
    }
    if (dirty) {
      await serverSave('gamification_profiles', profile, ctx);
    }
  }
  return profile;
}

async function appendLedgerEntry(
  uid: string,
  entry: Omit<CoinExpLedgerDoc, 'id' | 'uid' | 'createdAt'>,
  ctx: PolicyContext,
  nowMs = Date.now()
): Promise<void> {
  const doc: CoinExpLedgerDoc = {
    id: generateId('gldg'),
    uid,
    createdAt: new Date(nowMs).toISOString(),
    ...entry,
  };
  await serverSave('gamification_ledgers', doc, ctx);
}

function getMissionPeriodKey(mission: MissionDefinitionDoc, nowMs: number): string {
  switch (mission.period) {
    case 'daily':
      return getDateKey(nowMs);
    case 'weekly':
      return getWeekKey(nowMs);
    case 'seasonal':
      return mission.seasonalEventId || 'seasonal';
    case 'one_time':
    default:
      return 'lifetime';
  }
}

function isSeasonalActive(event: SeasonalEventDoc | undefined, nowMs: number): boolean {
  if (!event || !event.enabled) return false;
  const start = Date.parse(event.startAt);
  const end = Date.parse(event.endAt);
  if (Number.isFinite(start) && nowMs < start) return false;
  if (Number.isFinite(end) && nowMs > end) return false;
  return true;
}

async function evaluateAndUnlockAchievements(
  profile: GamificationProfileDoc,
  inventoryCount: number,
  activeEvents: SeasonalEventDoc[],
  ctx: PolicyContext,
  nowMs: number
): Promise<{
  profile: GamificationProfileDoc;
  unlockedBadges: AchievementDoc[];
  mascotEvents: KuroMascotEvent[];
}> {
  const defs = (await idbGetAll<AchievementDoc>('achievement_definitions')).filter((a) => a.enabled);
  const existing = (await idbGetAll<UserAchievementDoc>('user_achievements')).filter(
    (ua) => ua.uid === profile.uid
  );
  const existingMap = new Map(existing.map((e) => [e.achievementId, e]));
  const newlyUnlocked: AchievementDoc[] = [];
  const mascotEvents: KuroMascotEvent[] = [];

  let nextProfile = { ...profile };
  let bonusExp = 0;
  let bonusCoins = 0;

  for (const def of defs) {
    if (existingMap.has(def.id)) continue;

    if (def.seasonalEventId) {
      const ev = activeEvents.find((e) => e.id === def.seasonalEventId);
      if (!isSeasonalActive(ev, nowMs)) continue;
    }

    let metricValue = 0;
    switch (def.conditionType) {
      case 'level':
        metricValue = nextProfile.level;
        break;
      case 'watch_minutes':
        metricValue = nextProfile.stats.watchMinutes;
        break;
      case 'videos_watched':
        metricValue = nextProfile.stats.videosWatchedCount;
        break;
      case 'comments_posted':
        metricValue = nextProfile.stats.commentsPosted;
        break;
      case 'videos_uploaded':
        metricValue = nextProfile.stats.videosUploaded;
        break;
      case 'likes_received':
        metricValue = nextProfile.stats.likesReceived;
        break;
      case 'channels_followed':
        metricValue = nextProfile.stats.channelsFollowed;
        break;
      case 'videos_shared':
        metricValue = nextProfile.stats.videosShared;
        break;
      case 'streak_days':
        metricValue = Math.max(nextProfile.streakDays, nextProfile.longestStreak);
        break;
      case 'missions_claimed':
        metricValue = nextProfile.stats.missionsClaimed;
        break;
      case 'coins_earned':
        metricValue = nextProfile.lifetimeCoinsEarned;
        break;
      case 'cosmetics_owned':
        metricValue = inventoryCount;
        break;
      case 'contributions_approved':
        metricValue = nextProfile.stats.contributionsApproved || 0;
        break;
      case 'seasonal_event':
        metricValue = nextProfile.stats.videosWatchedCount >= 1 ? 1 : 0;
        break;
    }

    if (metricValue >= def.targetValue) {
      const unlockedDoc: UserAchievementDoc = {
        id: `${nextProfile.uid}_${def.id}`,
        uid: nextProfile.uid,
        achievementId: def.id,
        unlockedAt: new Date(nowMs).toISOString(),
        progress: metricValue,
      };
      await serverSave('user_achievements', unlockedDoc, ctx);
      newlyUnlocked.push(def);
      bonusExp += def.rewardExp || 0;
      bonusCoins += def.rewardCoins || 0;

      mascotEvents.push({
        id: generateId('kme'),
        kind: 'achievement',
        title: getActiveLanguage() === 'en' ? def.title : def.titleId,
        message: lt(
          `New badge unlocked: ${def.title}! (+${def.rewardCoins} Coins)`,
          `Lencana baru terbuka: ${def.titleId}! (+${def.rewardCoins} Koin)`
        ),
        mood: 'excited',
        badgeId: def.id,
        timestamp: nowMs,
      });
    }
  }

  if (newlyUnlocked.length > 0 && (bonusExp > 0 || bonusCoins > 0)) {
    nextProfile.exp += bonusExp;
    nextProfile.level = computeLevelFromExp(nextProfile.exp);
    nextProfile.virtualCoins += bonusCoins;
    nextProfile.lifetimeCoinsEarned += bonusCoins;
    nextProfile.updatedAt = new Date(nowMs).toISOString();
    await serverSave('gamification_profiles', nextProfile, ctx);
    await appendLedgerEntry(
      nextProfile.uid,
      {
        type: 'both',
        action: 'achievement_bonus',
        expDelta: bonusExp,
        coinDelta: bonusCoins,
        title: `Badge Unlocked (${newlyUnlocked.length})`,
        titleId: `Hadiah Lencana (${newlyUnlocked[0].titleId})`,
      },
      ctx,
      nowMs
    );
  }

  return { profile: nextProfile, unlockedBadges: newlyUnlocked, mascotEvents };
}

async function incrementMissionsForAction(
  uid: string,
  actionType: MissionActionType,
  amount: number,
  activeEvents: SeasonalEventDoc[],
  ctx: PolicyContext,
  nowMs: number
): Promise<void> {
  if (amount <= 0) return;
  const defs = (await idbGetAll<MissionDefinitionDoc>('mission_definitions')).filter(
    (m) => m.enabled && m.actionType === actionType
  );

  for (const def of defs) {
    if (def.period === 'seasonal' && def.seasonalEventId) {
      const ev = activeEvents.find((e) => e.id === def.seasonalEventId);
      if (!isSeasonalActive(ev, nowMs)) continue;
    }

    const periodKey = getMissionPeriodKey(def, nowMs);
    const docId = `${uid}_${def.id}_${periodKey}`;
    const existing = await idbGet<UserMissionProgressDoc>('user_missions', docId);

    const nextProgress = Math.min(
      def.targetCount,
      (existing?.progress || 0) + amount
    );
    const nextDoc: UserMissionProgressDoc = {
      id: docId,
      uid,
      missionId: def.id,
      periodKey,
      progress: nextProgress,
      completed: nextProgress >= def.targetCount,
      claimed: existing?.claimed || false,
      claimedAt: existing?.claimedAt,
      updatedAt: new Date(nowMs).toISOString(),
    };
    await serverSave('user_missions', nextDoc, ctx);
  }
}

export async function rpcGetFullState(
  actor: AuthUser | null,
  nowMs = Date.now()
): Promise<GamificationFullState | null> {
  await ensureGamificationCatalogSeeded();
  if (!actor) return null;

  const profile = await getOrCreateProfile(actor.id, actor, nowMs);
  const [missionDefs, userMissions, achDefs, userAchs, shopItems, inventory, seasonalEvents, ledgers] =
    await Promise.all([
      idbGetAll<MissionDefinitionDoc>('mission_definitions'),
      idbGetAll<UserMissionProgressDoc>('user_missions'),
      idbGetAll<AchievementDoc>('achievement_definitions'),
      idbGetAll<UserAchievementDoc>('user_achievements'),
      idbGetAll<ShopItemDoc>('shop_items'),
      idbGetAll<UserInventoryDoc>('user_inventory'),
      idbGetAll<SeasonalEventDoc>('seasonal_events'),
      idbGetAll<CoinExpLedgerDoc>('gamification_ledgers'),
    ]);

  const activeEvents = seasonalEvents.filter((ev) => isSeasonalActive(ev, nowMs));
  const activeEventIds = new Set(activeEvents.map((e) => e.id));
  const progressMap = new Map(
    userMissions.filter((um) => um.uid === actor.id).map((um) => [um.id, um])
  );

  const hydratedMissions = missionDefs
    .filter((m) => m.enabled && (!m.seasonalEventId || activeEventIds.has(m.seasonalEventId)))
    .sort((a, b) => (a.order || 99) - (b.order || 99))
    .map((m) => {
      const periodKey = getMissionPeriodKey(m, nowMs);
      const docId = `${actor.id}_${m.id}_${periodKey}`;
      const existingProg = progressMap.get(docId);
      const progress: UserMissionProgressDoc = existingProg || {
        id: docId,
        uid: actor.id,
        missionId: m.id,
        periodKey,
        progress: 0,
        completed: false,
        claimed: false,
        updatedAt: profile.updatedAt,
      };
      return { ...m, progress };
    });

  return {
    profile,
    missions: hydratedMissions,
    achievements: achDefs.filter((a) => a.enabled),
    unlockedAchievements: userAchs.filter((ua) => ua.uid === actor.id),
    shopItems: shopItems.filter((s) => s.enabled),
    inventory: inventory.filter((inv) => inv.uid === actor.id),
    seasonalEvents,
    ledger: ledgers
      .filter((l) => l.uid === actor.id)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)),
  };
}

export async function rpcRecordAction(
  actor: AuthUser,
  payload: {
    action: GamificationActionKind;
    targetId?: string;
    recipientUid?: string;
    nowMs?: number;
  }
): Promise<ActionRpcResult> {
  if (!actor || actor.isBanned) {
    throw new Error(lt('Account is inactive or restricted.', 'Akun tidak aktif atau sedang dibatasi.'));
  }

  const nowMs = payload.nowMs || Date.now();
  const targetUid =
    (payload.action === 'like_received' || payload.action === 'contribution_approved') && payload.recipientUid
      ? payload.recipientUid
      : actor.id;

  // Anti-cheat: cannot farm "like_received" on own video
  if (payload.action === 'like_received' && payload.recipientUid === actor.id) {
    const selfProfile = await getOrCreateProfile(actor.id, actor, nowMs);
    return {
      profile: selfProfile,
      gainedExp: 0,
      gainedCoins: 0,
      cappedOut: false,
      leveledUpTo: null,
      newlyUnlockedBadges: [],
      mascotEvents: [],
    };
  }

  const ctx = createTrustedCtx(actor);
  const recipientUser =
    targetUid === actor.id
      ? actor
      : await idbGet<AuthUser>('users', targetUid);
  let profile = await getOrCreateProfile(targetUid, recipientUser || actor, nowMs);
  const seasonalEvents = await idbGetAll<SeasonalEventDoc>('seasonal_events');

  const prevLevel = profile.level;
  const levelCfg = getLevelConfig(profile.level);

  let rawExp = 0;
  let rawCoins = 0;
  let actionCapRemaining = 0;
  let capField: 'watchExp' | 'commentExp' | 'uploadExp' | 'likeReceivedExp' | 'checkInExp' = 'watchExp';
  let titleEn = '';
  let titleId = '';

  switch (payload.action) {
    case 'watch_video':
      rawExp = 0;
      rawCoins = 0;
      capField = 'watchExp';
      actionCapRemaining = 0;
      titleEn = 'Watched Video';
      titleId = 'Menonton Video';
      if (payload.targetId && !profile.watchedVideoIdsToday.includes(payload.targetId)) {
        profile.watchedVideoIdsToday = [...profile.watchedVideoIdsToday, payload.targetId];
        profile.stats.videosWatchedCount += 1;
        await incrementMissionsForAction(targetUid, 'watch_videos', 1, seasonalEvents, ctx, nowMs);
      }
      break;

    case 'watch_minute':
      rawExp = ECONOMY_RULES.WATCH_MINUTE_EXP;
      rawCoins = ECONOMY_RULES.WATCH_MINUTE_COINS;
      capField = 'watchExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_WATCH_EXP - profile.dailyCaps.watchExp);
      titleEn = 'Video Watch Time';
      titleId = 'Menonton Video (1 Menit)';
      profile.stats.watchMinutes += 1;
      if (payload.targetId && !profile.watchedVideoIdsToday.includes(payload.targetId)) {
        profile.watchedVideoIdsToday = [...profile.watchedVideoIdsToday, payload.targetId];
        profile.stats.videosWatchedCount += 1;
        await incrementMissionsForAction(targetUid, 'watch_videos', 1, seasonalEvents, ctx, nowMs);
      }
      await incrementMissionsForAction(targetUid, 'watch_minutes', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'comment':
      rawExp = ECONOMY_RULES.COMMENT_EXP;
      rawCoins = ECONOMY_RULES.COMMENT_COINS;
      capField = 'commentExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_COMMENT_EXP - profile.dailyCaps.commentExp);
      titleEn = 'Posted Comment';
      titleId = 'Komentar Komunitas';
      profile.stats.commentsPosted += 1;
      await incrementMissionsForAction(targetUid, 'post_comment', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'upload':
      rawExp = ECONOMY_RULES.UPLOAD_EXP;
      rawCoins = ECONOMY_RULES.UPLOAD_COINS;
      capField = 'uploadExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_UPLOAD_EXP - profile.dailyCaps.uploadExp);
      titleEn = 'Uploaded Video';
      titleId = 'Unggah Video Studio';
      profile.stats.videosUploaded += 1;
      await incrementMissionsForAction(targetUid, 'upload_video', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'like_received':
      rawExp = ECONOMY_RULES.LIKE_RECEIVED_EXP;
      rawCoins = ECONOMY_RULES.LIKE_RECEIVED_COINS;
      capField = 'likeReceivedExp';
      actionCapRemaining = Math.max(
        0,
        ECONOMY_RULES.DAILY_CAP_LIKE_RECEIVED_EXP - profile.dailyCaps.likeReceivedExp
      );
      titleEn = 'Received Video Like';
      titleId = 'Menerima Suka di Video';
      profile.stats.likesReceived += 1;
      await incrementMissionsForAction(targetUid, 'receive_like', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'follow_channel':
      rawExp = ECONOMY_RULES.FOLLOW_CHANNEL_EXP;
      rawCoins = ECONOMY_RULES.FOLLOW_CHANNEL_COINS;
      capField = 'watchExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_TOTAL_EXP - profile.dailyCaps.totalExp);
      titleEn = 'Followed Channel';
      titleId = 'Mengikuti Kanal Baru';
      profile.stats.channelsFollowed += 1;
      await incrementMissionsForAction(targetUid, 'follow_channel', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'share_video':
      rawExp = ECONOMY_RULES.SHARE_VIDEO_EXP;
      rawCoins = ECONOMY_RULES.SHARE_VIDEO_COINS;
      capField = 'watchExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_TOTAL_EXP - profile.dailyCaps.totalExp);
      titleEn = 'Shared Video';
      titleId = 'Berbagi Video';
      profile.stats.videosShared += 1;
      await incrementMissionsForAction(targetUid, 'share_video', 1, seasonalEvents, ctx, nowMs);
      break;

    case 'contribution_approved': {
      // Idempotency guard: prevent double-rewarding the same contributionId
      if (payload.targetId) {
        const existingLedgers = await idbGetAll<CoinExpLedgerDoc>('gamification_ledgers');
        const alreadyCredited = existingLedgers.some(
          (l) =>
            l.uid === targetUid &&
            l.action === 'contribution_approved' &&
            l.note === `contrib:${payload.targetId}`
        );
        if (alreadyCredited) {
          return {
            profile,
            gainedExp: 0,
            gainedCoins: 0,
            cappedOut: false,
            leveledUpTo: null,
            newlyUnlockedBadges: [],
            mascotEvents: [],
          };
        }
      }
      rawExp = ECONOMY_RULES.CONTRIBUTION_APPROVED_EXP;
      rawCoins = ECONOMY_RULES.CONTRIBUTION_APPROVED_COINS;
      capField = 'uploadExp';
      actionCapRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_TOTAL_EXP - profile.dailyCaps.totalExp);
      titleEn = 'Approved Sub/Dub Contribution';
      titleId = 'Kontribusi Sub/Dub Disetujui';
      profile.stats.contributionsApproved = (profile.stats.contributionsApproved || 0) + 1;
      break;
    }
  }

  const activeBoosts = profile.activeUtilityBoosts || {};
  const expBoost = activeBoosts.exp_elixir;
  if (expBoost && Date.parse(expBoost.expiresAt) > nowMs && rawExp > 0) {
    rawExp = Math.round(rawExp * (1 + expBoost.powerPct / 100));
  }
  const coinBoost = activeBoosts.coin_magnet;
  if (coinBoost && Date.parse(coinBoost.expiresAt) > nowMs && rawCoins > 0) {
    rawCoins = Math.round(rawCoins * (1 + coinBoost.powerPct / 100));
  }

  const totalExpRemaining = Math.max(0, ECONOMY_RULES.DAILY_CAP_TOTAL_EXP - profile.dailyCaps.totalExp);
  const gainedExp = Math.min(rawExp, actionCapRemaining, totalExpRemaining);

  const dailyCoinRemaining = Math.max(0, levelCfg.dailyCoinCap - profile.dailyCaps.dailyCoins);
  const gainedCoins = Math.min(rawCoins, dailyCoinRemaining);

  const cappedOut = gainedExp < rawExp || gainedCoins < rawCoins;

  if (gainedExp > 0) {
    profile.exp += gainedExp;
    profile.dailyCaps.totalExp += gainedExp;
    profile.dailyCaps[capField] += gainedExp;
  }
  if (gainedCoins > 0) {
    profile.virtualCoins += gainedCoins;
    profile.lifetimeCoinsEarned += gainedCoins;
    profile.dailyCaps.dailyCoins += gainedCoins;
  }

  profile.level = computeLevelFromExp(profile.exp);
  profile.updatedAt = new Date(nowMs).toISOString();

  await serverSave('gamification_profiles', profile, ctx);

  if (gainedExp > 0 || gainedCoins > 0) {
    await appendLedgerEntry(
      targetUid,
      {
        type: gainedExp > 0 && gainedCoins > 0 ? 'both' : gainedExp > 0 ? 'exp' : 'coin',
        action: payload.action,
        expDelta: gainedExp,
        coinDelta: gainedCoins,
        title: titleEn,
        titleId,
        note: payload.action === 'contribution_approved' && payload.targetId ? `contrib:${payload.targetId}` : undefined,
      },
      ctx,
      nowMs
    );
  }

  const mascotEvents: KuroMascotEvent[] = [];
  const leveledUpTo = profile.level > prevLevel ? profile.level : null;
  if (leveledUpTo !== null) {
    const newCfg = getLevelConfig(leveledUpTo);
    const levelName = getActiveLanguage() === 'en' ? newCfg.name : newCfg.nameId;
    mascotEvents.push({
      id: generateId('kme'),
      kind: 'level_up',
      title: `Level ${leveledUpTo}: ${levelName}`,
      message: lt(
        `Congrats! You leveled up to Level ${leveledUpTo} (${levelName})! Daily coin cap increased to ${newCfg.dailyCoinCap}.`,
        `Selamat! Kamu naik ke Level ${leveledUpTo} (${levelName})! Batas koin harian naik ke ${newCfg.dailyCoinCap}.`
      ),
      mood: 'excited',
      level: leveledUpTo,
      timestamp: nowMs,
    });
  }

  const inventory = (await idbGetAll<UserInventoryDoc>('user_inventory')).filter(
    (inv) => inv.uid === targetUid
  );
  const achResult = await evaluateAndUnlockAchievements(
    profile,
    inventory.length,
    seasonalEvents,
    ctx,
    nowMs
  );
  profile = achResult.profile;
  mascotEvents.push(...achResult.mascotEvents);

  return {
    profile,
    gainedExp,
    gainedCoins,
    cappedOut,
    leveledUpTo,
    newlyUnlockedBadges: achResult.unlockedBadges,
    mascotEvents,
  };
}

export async function rpcDailyCheckIn(
  actor: AuthUser,
  nowMs = Date.now()
): Promise<{
  profile: GamificationProfileDoc;
  rewardCoins: number;
  rewardExp: number;
  streakDays: number;
  usedStreakFreeze: boolean;
  bonusItemId?: string;
  bonusAlreadyOwned?: boolean;
  fallbackCoinsGranted?: number;
  alreadyCheckedIn: boolean;
  newlyUnlockedBadges: AchievementDoc[];
  mascotEvents: KuroMascotEvent[];
}> {
  if (!actor || actor.isBanned) {
    throw new Error(lt('Sign in with an active account to perform daily check-in.', 'Masuk ke akun aktif untuk melakukan check-in harian.'));
  }
  enforceRateLimit({
    key: `checkin_${actor.id}`,
    maxActions: 6,
    windowMs: 60_000,
    burstMaxActions: 3,
    burstWindowMs: 3_000,
    cooldownMs: 10_000,
    label: lt('daily check-in', 'check-in harian'),
  }, nowMs);

  const ctx = createTrustedCtx(actor);
  let profile = await getOrCreateProfile(actor.id, actor, nowMs);
  const todayKey = getDateKey(nowMs);

  if (profile.lastCheckInDate === todayKey) {
    return {
      profile,
      rewardCoins: 0,
      rewardExp: 0,
      streakDays: profile.streakDays,
      usedStreakFreeze: false,
      alreadyCheckedIn: true,
      newlyUnlockedBadges: [],
      mascotEvents: [],
    };
  }

  let usedFreeze = false;
  let nextStreak = 1;
  if (profile.lastCheckInDate) {
    const gap = diffDaysBetweenDateKeys(profile.lastCheckInDate, todayKey);
    if (gap === 1) {
      nextStreak = profile.streakDays + 1;
    } else if (gap === 2 && profile.streakFreezeCount > 0) {
      usedFreeze = true;
      profile.streakFreezeCount -= 1;
      const missedMs = nowMs - 86400000;
      const missedKey = getDateKey(missedMs);
      profile.streakFrozenDates = [...(profile.streakFrozenDates || []), missedKey];
      nextStreak = profile.streakDays + 1;
    } else {
      nextStreak = 1;
    }
  }

  const cycleIdx = (nextStreak - 1) % CHECKIN_REWARDS.length;
  const reward = CHECKIN_REWARDS[cycleIdx];
  const prevLevel = profile.level;

  let bonusAlreadyOwned = false;
  let fallbackCoinsGranted = 0;

  profile.streakDays = nextStreak;
  profile.longestStreak = Math.max(profile.longestStreak || 0, nextStreak);
  profile.lastCheckInDate = todayKey;
  profile.exp += reward.exp;
  profile.dailyCaps.checkInExp += reward.exp;
  profile.dailyCaps.totalExp += reward.exp;
  profile.virtualCoins += reward.coins;
  profile.lifetimeCoinsEarned += reward.coins;

  if (reward.bonusItemId === 'item_streak_freeze') {
    profile.streakFreezeCount += reward.bonusQuantity || 1;
  } else if (reward.bonusItemId) {
    const invId = `${actor.id}_${reward.bonusItemId}`;
    const existingInv = await idbGet<UserInventoryDoc>('user_inventory', invId);
    if (!existingInv) {
      await serverSave(
        'user_inventory',
        {
          id: invId,
          uid: actor.id,
          itemId: reward.bonusItemId,
          quantity: reward.bonusQuantity || 1,
          acquiredAt: new Date(nowMs).toISOString(),
          source: 'checkin',
        },
        ctx
      );
    } else {
      bonusAlreadyOwned = true;
      fallbackCoinsGranted = 40;
      profile.virtualCoins += fallbackCoinsGranted;
      profile.lifetimeCoinsEarned += fallbackCoinsGranted;
    }
  }

  const totalGrantedCoins = reward.coins + fallbackCoinsGranted;
  profile.level = computeLevelFromExp(profile.exp);
  profile.updatedAt = new Date(nowMs).toISOString();

  await serverSave('gamification_profiles', profile, ctx);
  await appendLedgerEntry(
    actor.id,
    {
      type: 'both',
      action: 'daily_checkin',
      expDelta: reward.exp,
      coinDelta: totalGrantedCoins,
      title: `Daily Check-In Day ${nextStreak}`,
      titleId: `Check-In Harian Hari ke-${nextStreak}`,
      note: [
        usedFreeze ? 'Dilindungi Kristal Pembeku Streak' : '',
        bonusAlreadyOwned ? `Bonus konversi kosmetik +${fallbackCoinsGranted} Koin` : '',
      ]
        .filter(Boolean)
        .join(' • ') || undefined,
    },
    ctx,
    nowMs
  );

  const seasonalEvents = await idbGetAll<SeasonalEventDoc>('seasonal_events');
  await incrementMissionsForAction(actor.id, 'daily_checkin', 1, seasonalEvents, ctx, nowMs);

  const mascotEvents: KuroMascotEvent[] = [
    {
      id: generateId('kme'),
      kind: 'checkin',
      title: lt(`Check-In Day ${nextStreak}`, `Check-In Hari ke-${nextStreak}`),
      message: lt(
        `Awesome! +${totalGrantedCoins} Coins & +${reward.exp} EXP from daily check-in!`,
        `Mantap! +${totalGrantedCoins} Koin & +${reward.exp} EXP dari check-in harian!`
      ),
      mood: 'happy',
      timestamp: nowMs,
    },
  ];
  if (profile.level > prevLevel) {
    const newCfg = getLevelConfig(profile.level);
    const levelName = getActiveLanguage() === 'en' ? newCfg.name : newCfg.nameId;
    mascotEvents.push({
      id: generateId('kme'),
      kind: 'level_up',
      title: `Level ${profile.level}: ${levelName}`,
      message: lt(
        `Hooray! You reached Level ${profile.level} (${levelName})!`,
        `Horee! Kamu naik ke Level ${profile.level} (${levelName})!`
      ),
      mood: 'excited',
      level: profile.level,
      timestamp: nowMs,
    });
  }

  const inventory = (await idbGetAll<UserInventoryDoc>('user_inventory')).filter(
    (inv) => inv.uid === actor.id
  );
  const achRes = await evaluateAndUnlockAchievements(
    profile,
    inventory.length,
    seasonalEvents,
    ctx,
    nowMs
  );
  profile = achRes.profile;
  mascotEvents.push(...achRes.mascotEvents);

  return {
    profile,
    rewardCoins: totalGrantedCoins,
    rewardExp: reward.exp,
    streakDays: nextStreak,
    usedStreakFreeze: usedFreeze,
    bonusItemId: reward.bonusItemId,
    bonusAlreadyOwned,
    fallbackCoinsGranted,
    alreadyCheckedIn: false,
    newlyUnlockedBadges: achRes.unlockedBadges,
    mascotEvents,
  };
}

export async function rpcClaimMission(
  actor: AuthUser,
  missionId: string,
  nowMs = Date.now()
): Promise<{
  profile: GamificationProfileDoc;
  mission: MissionDefinitionDoc;
  newlyUnlockedBadges: AchievementDoc[];
  mascotEvents: KuroMascotEvent[];
}> {
  if (!actor || actor.isBanned) throw new Error(lt('Sign in with an active account to claim missions.', 'Masuk ke akun aktif untuk klaim misi.'));
  enforceRateLimit({
    key: `mission_claim_${actor.id}`,
    maxActions: 12,
    windowMs: 60_000,
    burstMaxActions: 5,
    burstWindowMs: 3_000,
    cooldownMs: 10_000,
    label: lt('mission reward claim', 'klaim hadiah misi'),
  }, nowMs);

  const ctx = createTrustedCtx(actor);
  const def = await idbGet<MissionDefinitionDoc>('mission_definitions', missionId);
  if (!def || !def.enabled) throw new Error(lt('Mission not found.', 'Misi tidak ditemukan.'));

  const periodKey = getMissionPeriodKey(def, nowMs);
  const progId = `${actor.id}_${def.id}_${periodKey}`;
  const prog = await idbGet<UserMissionProgressDoc>('user_missions', progId);

  if (!prog || prog.progress < def.targetCount) {
    throw new Error(lt('Mission progress has not reached the target yet.', 'Progres misi belum memenuhi target.'));
  }
  if (prog.claimed) {
    throw new Error(lt('Mission reward has already been claimed for this period.', 'Hadiah misi sudah diklaim untuk periode ini.'));
  }

  let profile = await getOrCreateProfile(actor.id, actor, nowMs);
  const prevLevel = profile.level;

  const claimedProg: UserMissionProgressDoc = {
    ...prog,
    completed: true,
    claimed: true,
    claimedAt: new Date(nowMs).toISOString(),
    updatedAt: new Date(nowMs).toISOString(),
  };
  await serverSave('user_missions', claimedProg, ctx);

  profile.exp += def.rewardExp;
  profile.virtualCoins += def.rewardCoins;
  profile.lifetimeCoinsEarned += def.rewardCoins;
  profile.level = computeLevelFromExp(profile.exp);
  profile.stats.missionsClaimed += 1;
  profile.updatedAt = new Date(nowMs).toISOString();

  await serverSave('gamification_profiles', profile, ctx);
  await appendLedgerEntry(
    actor.id,
    {
      type: 'both',
      action: 'mission_claim',
      expDelta: def.rewardExp,
      coinDelta: def.rewardCoins,
      title: `Mission Claimed: ${def.title}`,
      titleId: `Klaim Misi: ${def.titleId}`,
    },
    ctx,
    nowMs
  );

  const mascotEvents: KuroMascotEvent[] = [
    {
      id: generateId('kme'),
      kind: 'mission_claim',
      title: getActiveLanguage() === 'en' ? def.title : def.titleId,
      message: lt(
        `Mission completed! +${def.rewardCoins} Virtual Coins & +${def.rewardExp} EXP received!`,
        `Misi selesai! +${def.rewardCoins} Koin Virtual & +${def.rewardExp} EXP diterima!`
      ),
      mood: 'thumbs-up',
      timestamp: nowMs,
    },
  ];
  if (profile.level > prevLevel) {
    const newCfg = getLevelConfig(profile.level);
    const levelName = getActiveLanguage() === 'en' ? newCfg.name : newCfg.nameId;
    mascotEvents.push({
      id: generateId('kme'),
      kind: 'level_up',
      title: `Level ${profile.level}: ${levelName}`,
      message: lt(
        `Congrats! You leveled up to Level ${profile.level} (${levelName})!`,
        `Selamat! Kamu naik ke Level ${profile.level} (${levelName})!`
      ),
      mood: 'excited',
      level: profile.level,
      timestamp: nowMs,
    });
  }

  const seasonalEvents = await idbGetAll<SeasonalEventDoc>('seasonal_events');
  const inventory = (await idbGetAll<UserInventoryDoc>('user_inventory')).filter(
    (inv) => inv.uid === actor.id
  );
  const achRes = await evaluateAndUnlockAchievements(
    profile,
    inventory.length,
    seasonalEvents,
    ctx,
    nowMs
  );
  profile = achRes.profile;
  mascotEvents.push(...achRes.mascotEvents);

  return { profile, mission: def, newlyUnlockedBadges: achRes.unlockedBadges, mascotEvents };
}

export async function rpcBuyShopItem(
  actor: AuthUser,
  itemId: string,
  nowMs = Date.now()
): Promise<{
  profile: GamificationProfileDoc;
  item: ShopItemDoc;
  inventoryItem: UserInventoryDoc;
  newlyUnlockedBadges: AchievementDoc[];
  mascotEvents: KuroMascotEvent[];
}> {
  if (!actor || actor.isBanned) throw new Error(lt('Sign in with an active account to shop.', 'Masuk ke akun aktif untuk berbelanja.'));

  const ctx = createTrustedCtx(actor);
  const item = await idbGet<ShopItemDoc>('shop_items', itemId);
  if (!item || !item.enabled) throw new Error(lt('Item is not available in the shop.', 'Item tidak tersedia di toko.'));

  let profile = await getOrCreateProfile(actor.id, actor, nowMs);
  if (profile.level < item.minLevel) {
    throw new Error(ltf("requiresAtLeastLevelToUnlock", "Memerlukan minimal Level {minLevel} untuk membuka item ini.", { minLevel: item.minLevel }));
  }

  if (item.seasonalEventId) {
    const ev = await idbGet<SeasonalEventDoc>('seasonal_events', item.seasonalEventId);
    if (!isSeasonalActive(ev || undefined, nowMs)) {
      throw new Error(lt('This seasonal edition item is no longer active.', 'Item edisi musiman ini sudah tidak aktif.'));
    }
  }

  const invId = `${actor.id}_${item.id}`;
  const existingInv = await idbGet<UserInventoryDoc>('user_inventory', invId);
  if (item.category !== 'consumable' && existingInv && existingInv.quantity >= 1) {
    throw new Error(lt('You already own this cosmetic item.', 'Anda sudah memiliki item kosmetik ini.'));
  }

  if (profile.virtualCoins < item.priceCoins) {
    throw new Error(lt('Insufficient Virtual Coins balance.', 'Saldo Koin Virtual tidak mencukupi.'));
  }

  profile.virtualCoins -= item.priceCoins;
  profile.lifetimeCoinsSpent += item.priceCoins;
  profile.updatedAt = new Date(nowMs).toISOString();
  if (item.id === 'item_streak_freeze') {
    profile.streakFreezeCount += 1;
  }

  const nextInv: UserInventoryDoc = {
    id: invId,
    uid: actor.id,
    itemId: item.id,
    quantity: (existingInv?.quantity || 0) + 1,
    acquiredAt: existingInv?.acquiredAt || new Date(nowMs).toISOString(),
    source: 'shop',
  };

  await serverSave('user_inventory', nextInv, ctx);
  await serverSave('gamification_profiles', profile, ctx);
  await appendLedgerEntry(
    actor.id,
    {
      type: 'spend',
      action: 'shop_purchase',
      expDelta: 0,
      coinDelta: -item.priceCoins,
      title: `Purchased: ${item.name}`,
      titleId: `Beli Kosmetik: ${item.nameId}`,
    },
    ctx,
    nowMs
  );

  const seasonalEvents = await idbGetAll<SeasonalEventDoc>('seasonal_events');
  const allInv = (await idbGetAll<UserInventoryDoc>('user_inventory')).filter(
    (inv) => inv.uid === actor.id
  );
  const achRes = await evaluateAndUnlockAchievements(
    profile,
    allInv.length,
    seasonalEvents,
    ctx,
    nowMs
  );
  profile = achRes.profile;

  return {
    profile,
    item,
    inventoryItem: nextInv,
    newlyUnlockedBadges: achRes.unlockedBadges,
    mascotEvents: achRes.mascotEvents,
  };
}

export async function rpcEquipItem(
  actor: AuthUser,
  itemId: string | null,
  category: ShopItemDoc['category'],
  nowMs = Date.now()
): Promise<GamificationProfileDoc> {
  if (!actor || actor.isBanned) throw new Error(lt('Sign in to equip items.', 'Masuk ke akun untuk memasang item.'));
  const ctx = createTrustedCtx(actor);
  const profile = await getOrCreateProfile(actor.id, actor, nowMs);

  if (itemId) {
    const inv = await idbGet<UserInventoryDoc>('user_inventory', `${actor.id}_${itemId}`);
    if (!inv || inv.quantity <= 0) {
      throw new Error(lt('Item not owned in inventory.', 'Item belum dimiliki di inventaris.'));
    }
    const item = await idbGet<ShopItemDoc>('shop_items', itemId);
    if (!item) throw new Error(lt('Shop item not found.', 'Item toko tidak ditemukan.'));

    switch (category) {
      case 'avatar_frame':
        profile.equippedFrameId = item.id;
        break;
      case 'profile_theme':
        profile.equippedThemeId = item.id;
        break;
      case 'danmaku_style':
        profile.equippedDanmakuStyleId = item.previewToken as DanmakuStyleId;
        break;
      case 'mascot_outfit':
        profile.equippedMascotOutfitId = item.previewToken as MascotOutfitId;
        break;
      case 'sticker_pack': {
        const set = new Set(profile.equippedStickerPackIds || []);
        if (set.has(item.id)) set.delete(item.id);
        else set.add(item.id);
        profile.equippedStickerPackIds = Array.from(set);
        break;
      }
      case 'consumable':
        break;
    }
  } else {
    if (category === 'avatar_frame') profile.equippedFrameId = null;
    if (category === 'profile_theme') profile.equippedThemeId = null;
    if (category === 'danmaku_style') profile.equippedDanmakuStyleId = 'classic';
    if (category === 'mascot_outfit') profile.equippedMascotOutfitId = 'none';
  }

  profile.updatedAt = new Date(nowMs).toISOString();
  await serverSave('gamification_profiles', profile, ctx);
  return profile;
}

const CONSUMABLE_TIER_POWER_PCT = [5, 10, 15, 20, 25, 35, 45, 60, 80, 100] as const;
const CONSUMABLE_TIER_HOURS = [0.5, 1, 2, 4, 6, 12, 24, 48, 72, 168] as const;

export async function rpcUseConsumableItem(
  actor: AuthUser,
  itemId: string,
  nowMs = Date.now()
): Promise<{
  profile: GamificationProfileDoc;
  item: ShopItemDoc;
  inventoryItem: UserInventoryDoc;
  activatedBoost: ActiveUtilityBoost;
  bonusExp: number;
  grantedFreeze: boolean;
  mascotEvents: KuroMascotEvent[];
}> {
  if (!actor || actor.isBanned) {
    throw new Error(lt('Sign in with an active account to use utility items.', 'Masuk ke akun aktif untuk menggunakan item utilitas.'));
  }

  const ctx = createTrustedCtx(actor);
  const item = await idbGet<ShopItemDoc>('shop_items', itemId);
  if (!item || !item.enabled || item.category !== 'consumable') {
    throw new Error(lt('Utility item not found.', 'Item utilitas tidak ditemukan.'));
  }

  if (item.id === 'item_streak_freeze') {
    throw new Error(lt('Streak Freeze Crystal works automatically to protect your streak if you miss 1 day.', 'Kristal Pembeku Streak bekerja otomatis melindungi streak saat Anda terlewat 1 hari.'));
  }

  const invId = `${actor.id}_${item.id}`;
  const existingInv = await idbGet<UserInventoryDoc>('user_inventory', invId);
  if (!existingInv || existingInv.quantity <= 0) {
    throw new Error(lt('Out of stock. Purchase one first in the Kuro Shop.', 'Stok item kosong. Beli terlebih dahulu di Toko Kuro.'));
  }

  let profile = await getOrCreateProfile(actor.id, actor, nowMs);
  const prevLevel = profile.level;
  const visual = getConsumableVisual(item.id, item.previewToken);
  const tierIdx = Math.max(0, Math.min(9, visual.tierIndex));
  const powerPct = CONSUMABLE_TIER_POWER_PCT[tierIdx] ?? 15;
  const durationHours = CONSUMABLE_TIER_HOURS[tierIdx] ?? 4;

  const activatedBoost: ActiveUtilityBoost = {
    itemId: item.id,
    familySlug: visual.familySlug,
    badgeTag: visual.badgeTag,
    powerPct,
    activatedAt: new Date(nowMs).toISOString(),
    expiresAt: new Date(nowMs + durationHours * 3600000).toISOString(),
  };

  const nextBoosts: Record<string, ActiveUtilityBoost> = {};
  for (const [k, existingBoost] of Object.entries(profile.activeUtilityBoosts || {})) {
    if (existingBoost && Date.parse(existingBoost.expiresAt) > nowMs) {
      nextBoosts[k] = existingBoost;
    }
  }
  nextBoosts[visual.familySlug] = activatedBoost;
  profile.activeUtilityBoosts = nextBoosts;

  let bonusExp = 0;
  let grantedFreeze = false;

  if (visual.familySlug === 'exp_elixir') {
    bonusExp = Math.max(10, Math.round(powerPct * 0.5));
  } else if (visual.familySlug === 'lucky_pearl') {
    bonusExp = Math.max(8, Math.round(powerPct * 0.4));
  } else if ((visual.familySlug === 'streak_charm' || visual.familySlug === 'aegis_core') && tierIdx >= 3) {
    profile.streakFreezeCount += 1;
    grantedFreeze = true;
  } else if (visual.familySlug === 'quest_scroll') {
    const todayKey = getDateKey(nowMs);
    const defs = (await idbGetAll<MissionDefinitionDoc>('mission_definitions')).filter(
      (m) => m.enabled && m.period === 'daily' && m.actionType !== 'daily_checkin'
    );
    let advanced = 0;
    for (const def of defs) {
      if (advanced >= 2) break;
      const progId = `${actor.id}_${def.id}_${todayKey}`;
      const existingProg = await idbGet<UserMissionProgressDoc>('user_missions', progId);
      if (existingProg && existingProg.progress >= def.targetCount) continue;
      const nextProgCount = Math.min(def.targetCount, (existingProg?.progress || 0) + 1);
      await serverSave(
        'user_missions',
        {
          id: progId,
          uid: actor.id,
          missionId: def.id,
          periodKey: todayKey,
          progress: nextProgCount,
          completed: nextProgCount >= def.targetCount,
          claimed: existingProg?.claimed || false,
          claimedAt: existingProg?.claimedAt,
          updatedAt: new Date(nowMs).toISOString(),
        },
        ctx
      );
      advanced += 1;
    }
    bonusExp = 5;
  }

  if (bonusExp > 0) {
    profile.exp += bonusExp;
    profile.level = computeLevelFromExp(profile.exp);
  }

  const nextInv: UserInventoryDoc = {
    ...existingInv,
    quantity: Math.max(0, existingInv.quantity - 1),
  };

  profile.updatedAt = new Date(nowMs).toISOString();
  await serverSave('user_inventory', nextInv, ctx);
  await serverSave('gamification_profiles', profile, ctx);

  await appendLedgerEntry(
    actor.id,
    {
      type: bonusExp > 0 ? 'exp' : 'freeze',
      action: 'use_consumable',
      expDelta: bonusExp,
      coinDelta: 0,
      title: `Activated: ${item.name}`,
      titleId: `Aktifkan Utilitas: ${item.nameId}`,
      note: `${visual.badgeTag}${grantedFreeze ? ' • +1 Kristal Pembeku' : ''}`,
    },
    ctx,
    nowMs
  );

  const itemName = getActiveLanguage() === 'en' ? item.name : item.nameId;
  const mascotEvents: KuroMascotEvent[] = [
    {
      id: generateId('kme'),
      kind: 'utility_use',
      title: itemName,
      message: lt(
        `${itemName} activated!${bonusExp > 0 ? ` (+${bonusExp} EXP)` : ''}${grantedFreeze ? ' (+1 Streak Shield)' : ''}`,
        `${itemName} aktif!${bonusExp > 0 ? ` (+${bonusExp} EXP)` : ''}${grantedFreeze ? ' (+1 Pelindung Streak)' : ''}`
      ),
      mood: 'excited',
      timestamp: nowMs,
    },
  ];

  if (profile.level > prevLevel) {
    const newCfg = getLevelConfig(profile.level);
    const levelName = getActiveLanguage() === 'en' ? newCfg.name : newCfg.nameId;
    mascotEvents.push({
      id: generateId('kme'),
      kind: 'level_up',
      title: `Level ${profile.level}: ${levelName}`,
      message: lt(
        `Congrats! You leveled up to Level ${profile.level} (${levelName})!`,
        `Selamat! Kamu naik ke Level ${profile.level} (${levelName})!`
      ),
      mood: 'excited',
      level: profile.level,
      timestamp: nowMs,
    });
  }

  return {
    profile,
    item,
    inventoryItem: nextInv,
    activatedBoost,
    bonusExp,
    grantedFreeze,
    mascotEvents,
  };
}

export async function rpcUpdateGamificationPreferences(
  actor: AuthUser,
  payload: {
    showcasedBadgeIds?: string[];
    optOutLeaderboard?: boolean;
    equippedDanmakuColor?: string;
  },
  nowMs = Date.now()
): Promise<GamificationProfileDoc> {
  if (!actor) throw new Error(lt('Sign in is required.', 'Masuk ke akun diperlukan.'));
  const ctx = createTrustedCtx(actor);
  const profile = await getOrCreateProfile(actor.id, actor, nowMs);

  if (Array.isArray(payload.showcasedBadgeIds)) {
    const unlocked = new Set(
      (await idbGetAll<UserAchievementDoc>('user_achievements'))
        .filter((ua) => ua.uid === actor.id)
        .map((ua) => ua.achievementId)
    );
    profile.showcasedBadgeIds = Array.from(
      new Set(payload.showcasedBadgeIds.filter((id) => unlocked.has(id)))
    ).slice(0, 3);
  }

  if (typeof payload.optOutLeaderboard === 'boolean') {
    profile.optOutLeaderboard = payload.optOutLeaderboard;
  }

  if (typeof payload.equippedDanmakuColor === 'string') {
    const cfg = getLevelConfig(profile.level);
    if (cfg.unlockedDanmuColors.includes(payload.equippedDanmakuColor)) {
      profile.equippedDanmakuColor = payload.equippedDanmakuColor;
    }
  }

  profile.updatedAt = new Date(nowMs).toISOString();
  await serverSave('gamification_profiles', profile, ctx);
  return profile;
}

export async function rpcGetLeaderboards(params: {
  zone: string;
  period: LeaderboardPeriod;
  metric: LeaderboardMetric;
  nowMs?: number;
}): Promise<LeaderboardEntry[]> {
  await ensureGamificationCatalogSeeded();
  const nowMs = params.nowMs || Date.now();
  const cutoffMs =
    params.period === 'weekly'
      ? nowMs - 7 * 86400000
      : nowMs - 30 * 86400000;

  const [users, profiles, videos, channels] = await Promise.all([
    idbGetAll<AuthUser>('users'),
    idbGetAll<GamificationProfileDoc>('gamification_profiles'),
    idbGetAll<VideoDoc>('videos'),
    idbGetAll<ChannelDoc>('channels'),
  ]);

  const userMap = new Map(users.map((u) => [u.id, u]));
  const profileMap = new Map(profiles.map((p) => [p.uid, p]));
  const channelByOwner = new Map(channels.map((c) => [c.ownerUid, c]));

  const isSuspectedCheatProfile = (p: GamificationProfileDoc | undefined): boolean => {
    if (!p) return false;
    if ((p.dailyCaps?.totalExp || 0) > ECONOMY_RULES.DAILY_CAP_TOTAL_EXP + 500) return true;
    if (p.virtualCoins < 0 || p.exp < 0) return true;
    return false;
  };

  if (params.metric === 'viewer_exp') {
    const entries: LeaderboardEntry[] = [];
    for (const u of users) {
      if (u.isBanned) continue;
      const p = profileMap.get(u.id);
      if (p?.optOutLeaderboard || u.preferences?.privacy?.optOutLeaderboard) continue;
      if (isSuspectedCheatProfile(p)) continue;

      const userZones = Array.isArray(u.interests) ? u.interests : [];
      if (params.zone !== 'all' && userZones.length > 0 && !userZones.includes(params.zone)) {
        continue;
      }

      const expScore = p
        ? params.period === 'weekly'
          ? Math.max(p.dailyCaps?.totalExp || 0, Math.round(p.exp * 0.45))
          : p.exp
        : 0;
      if (expScore <= 0 && !p) continue;

      entries.push({
        rank: 0,
        uid: u.id,
        displayName: u.displayName,
        username: u.username,
        avatarUrl: u.avatarUrl,
        level: p ? p.level : 0,
        score: expScore,
        zone: userZones[0] || 'anime',
        equippedFrameId: p?.equippedFrameId || null,
        verified: u.emailVerified,
      });
    }

    return entries
      .sort((a, b) => b.score - a.score)
      .slice(0, 20)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }

  // Creator Views or Likes per zone & period
  const creatorScoreMap = new Map<string, { views: number; likes: number; zone: string }>();
  for (const v of videos) {
    if (v.visibility !== 'public' || v.moderationStatus !== 'approved') continue;
    if (params.zone !== 'all' && (v.zone || 'anime') !== params.zone) continue;

    // Anti-cheat sanity check on absurd unverified anomalies
    if ((v.viewsCount || 0) < 0 || (v.likesCount || 0) < 0) continue;
    if ((v.viewsCount || 0) > 0 && (v.likesCount || 0) > (v.viewsCount || 0) * 5 + 50) continue;

    const createdMs = Date.parse(v.createdAt || '');
    const inPeriod = !Number.isFinite(createdMs) || createdMs >= cutoffMs || v.isDemo;
    if (!inPeriod) continue;

    const weight = params.period === 'weekly' && !Number.isNaN(createdMs) && createdMs < cutoffMs ? 0.35 : 1;
    const prev = creatorScoreMap.get(v.ownerUid) || { views: 0, likes: 0, zone: v.zone || 'anime' };
    prev.views += Math.round((v.viewsCount || 0) * weight);
    prev.likes += Math.round((v.likesCount || 0) * weight);
    creatorScoreMap.set(v.ownerUid, prev);
  }

  const creatorEntries: LeaderboardEntry[] = [];
  for (const [ownerUid, agg] of creatorScoreMap.entries()) {
    const u = userMap.get(ownerUid);
    const ch = channelByOwner.get(ownerUid);
    if (u?.isBanned) continue;
    const p = profileMap.get(ownerUid);
    if (p?.optOutLeaderboard || u?.preferences?.privacy?.optOutLeaderboard) continue;
    if (isSuspectedCheatProfile(p)) continue;

    const score = params.metric === 'creator_views' ? agg.views : agg.likes;
    if (score <= 0) continue;

    creatorEntries.push({
      rank: 0,
      uid: ownerUid,
      displayName: ch?.title || u?.displayName || 'Creator',
      username: ch?.handle?.replace(/^@/, '') || u?.username || ownerUid,
      avatarUrl: ch?.avatarUrl || u?.avatarUrl || './thumbnails/avatar_crest.jpg',
      level: p ? p.level : u?.role === 'creator' || u?.role === 'admin' ? 4 : 1,
      score,
      zone: agg.zone,
      equippedFrameId: p?.equippedFrameId || null,
      verified: Boolean(ch?.verified || u?.emailVerified),
    });
  }

  return creatorEntries
    .sort((a, b) => b.score - a.score)
    .slice(0, 20)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}

// Admin Catalog Management RPCs (C, E, H)
export async function rpcAdminSaveMission(
  actor: AuthUser,
  mission: Partial<MissionDefinitionDoc> & { title: string; actionType: MissionActionType }
): Promise<MissionDefinitionDoc> {
  if (!actor || actor.role !== 'admin') throw new Error(lt('Only Admins can modify missions.', 'Hanya Admin yang dapat mengubah misi.'));
  const ctx = createTrustedCtx(actor);
  const now = new Date().toISOString();
  const id = mission.id || generateId('mis');
  const existing = await idbGet<MissionDefinitionDoc>('mission_definitions', id);
  const doc: MissionDefinitionDoc = {
    id,
    title: mission.title.trim(),
    titleId: (mission.titleId || mission.title).trim(),
    description: (mission.description || '').trim(),
    descriptionId: (mission.descriptionId || mission.description || '').trim(),
    period: mission.period || existing?.period || 'daily',
    actionType: mission.actionType,
    targetCount: Math.max(1, Number(mission.targetCount || 1)),
    rewardExp: Math.max(0, Number(mission.rewardExp || 20)),
    rewardCoins: Math.max(0, Number(mission.rewardCoins || 15)),
    seasonalEventId: mission.seasonalEventId || undefined,
    enabled: mission.enabled ?? true,
    order: mission.order ?? existing?.order ?? 99,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await serverSave('mission_definitions', doc, ctx);
  return doc;
}

export async function rpcAdminSaveShopItem(
  actor: AuthUser,
  item: Partial<ShopItemDoc> & { name: string; category: ShopItemDoc['category'] }
): Promise<ShopItemDoc> {
  if (!actor || actor.role !== 'admin') throw new Error(lt('Only Admins can modify shop items.', 'Hanya Admin yang dapat mengubah toko.'));
  const ctx = createTrustedCtx(actor);
  const now = new Date().toISOString();
  const id = item.id || generateId('shop');
  const existing = await idbGet<ShopItemDoc>('shop_items', id);
  const doc: ShopItemDoc = {
    id,
    name: item.name.trim(),
    nameId: (item.nameId || item.name).trim(),
    description: (item.description || '').trim(),
    descriptionId: (item.descriptionId || item.description || '').trim(),
    category: item.category,
    priceCoins: Math.max(5, Number(item.priceCoins || 50)),
    rarity: item.rarity || existing?.rarity || 'rare',
    previewToken: item.previewToken || existing?.previewToken || 'from-cyan-400 via-sky-500 to-blue-500',
    minLevel: item.minLevel ?? existing?.minLevel ?? 0,
    seasonalEventId: item.seasonalEventId || undefined,
    enabled: item.enabled ?? true,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await serverSave('shop_items', doc, ctx);
  return doc;
}

export async function rpcAdminSaveSeasonalEvent(
  actor: AuthUser,
  event: Partial<SeasonalEventDoc> & { title: string }
): Promise<SeasonalEventDoc> {
  if (!actor || actor.role !== 'admin') throw new Error(lt('Only Admins can manage seasonal events.', 'Hanya Admin yang dapat mengelola event.'));
  const ctx = createTrustedCtx(actor);
  const now = new Date().toISOString();
  const id = event.id || generateId('evt');
  const existing = await idbGet<SeasonalEventDoc>('seasonal_events', id);
  const doc: SeasonalEventDoc = {
    id,
    title: event.title.trim(),
    titleId: (event.titleId || event.title).trim(),
    description: (event.description || '').trim(),
    descriptionId: (event.descriptionId || event.description || '').trim(),
    badgeText: (event.badgeText || 'SEASONAL').trim(),
    accentColor: event.accentColor || '#f472b6',
    startAt: event.startAt || now,
    endAt: event.endAt || new Date(Date.now() + 30 * 86400000).toISOString(),
    enabled: event.enabled ?? true,
    featuredBadgeId: event.featuredBadgeId || 'ach_seasonal_sakura_wave',
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  await serverSave('seasonal_events', doc, ctx);
  return doc;
}

export async function rpcAdminDeleteCatalogItem(
  actor: AuthUser,
  collection: 'mission_definitions' | 'shop_items' | 'seasonal_events',
  docId: string
): Promise<void> {
  if (!actor || actor.role !== 'admin') throw new Error(lt('Only Admins can delete catalog items.', 'Hanya Admin yang dapat menghapus item.'));
  const ctx = createTrustedCtx(actor);
  await serverRemove(collection, docId, ctx);
}
