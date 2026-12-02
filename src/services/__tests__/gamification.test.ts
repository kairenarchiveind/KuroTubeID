/**
 * KuroTube Stage 9: Gamification & Rewards Unit & Server-RPC Integration Tests
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/gamification.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';

// Lightweight in-memory IndexedDB shim for Node test runtime (before importing indexedDb-backed modules)
function installInMemoryIndexedDbShim(): Map<string, Map<string, any>> {
  const stores = new Map<string, Map<string, any>>();

  const makeReq = (executor: () => any) => {
    const req: any = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      try {
        req.result = executor();
        req.onsuccess?.({ target: req });
      } catch (err) {
        req.error = err;
        req.onerror?.({ target: req });
      }
    });
    return req;
  };

  const makeObjectStore = (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const map = stores.get(name)!;
    return {
      get: (key: string) => makeReq(() => (map.has(key) ? structuredClone(map.get(key)) : undefined)),
      put: (val: any) =>
        makeReq(() => {
          const k = val?.id ?? val?.path;
          map.set(k, structuredClone(val));
          return k;
        }),
      delete: (key: string) =>
        makeReq(() => {
          map.delete(key);
          return undefined;
        }),
      getAll: () => makeReq(() => Array.from(map.values()).map((v) => structuredClone(v))),
      clear: () =>
        makeReq(() => {
          map.clear();
          return undefined;
        }),
      createIndex: () => ({}),
    };
  };

  const fakeDb: any = {
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return makeObjectStore(name);
    },
    transaction: (name: string) => {
      const tx: any = {
        objectStore: () => makeObjectStore(name),
        oncomplete: null,
        onerror: null,
      };
      queueMicrotask(() => tx.oncomplete?.({}));
      return tx;
    },
  };

  const fakeIndexedDb = {
    open: () => {
      const req: any = { result: fakeDb, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        req.onupgradeneeded?.({ target: req });
        req.onsuccess?.({ target: req });
      });
      return req;
    },
  };

  (globalThis as any).window = { indexedDB: fakeIndexedDb };
  return stores;
}

const memStores = installInMemoryIndexedDbShim();

// Dynamic imports after window.indexedDB shim is ready
const catalog = await import('../gamificationCatalog');
const policyMod = await import('../policy');
const serverMod = await import('../gamificationServer');
const idbMod = await import('../local/indexedDb');
const costumeMod = await import('../../components/mascot/costumeCatalog');

function makeUser(overrides: Partial<any> = {}): any {
  const id = overrides.id || 'usr_viewer_test';
  return {
    id,
    username: overrides.username || 'kuro_viewer',
    displayName: overrides.displayName || 'Kuro Viewer',
    email: overrides.email || `${id}@kurotube.test`,
    emailVerified: true,
    avatarUrl: './thumbnails/avatar_crest.jpg',
    role: overrides.role || 'viewer',
    interests: overrides.interests || ['anime', 'game'],
    preferences: {
      language: 'id',
      theme: 'dark',
      autoPlay: true,
      kidsMode: false,
      privacy: {
        subscriptionsPrivate: false,
        likedVideosPrivate: false,
        savedPlaylistsPrivate: false,
        optOutLeaderboard: false,
        ...(overrides.privacy || {}),
      },
    },
    profiles: [],
    activeProfileId: '',
    termsAcceptedVersion: '1.0',
    isBanned: overrides.isBanned ?? false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

function resetStores() {
  for (const col of idbMod.COLLECTIONS) {
    if (!memStores.has(col)) memStores.set(col, new Map());
    memStores.get(col)!.clear();
  }
}

test('Stage 9 Catalog: Levels 0..6, Economy Caps & 30+ Badges', () => {
  assert.equal(catalog.LEVEL_CONFIGS.length, 7);
  assert.equal(catalog.LEVEL_CONFIGS[0].level, 0);
  assert.equal(catalog.LEVEL_CONFIGS[6].level, 6);
  for (let i = 1; i < catalog.LEVEL_CONFIGS.length; i++) {
    assert.ok(catalog.LEVEL_CONFIGS[i].minExp > catalog.LEVEL_CONFIGS[i - 1].minExp);
    assert.ok(catalog.LEVEL_CONFIGS[i].dailyCoinCap > catalog.LEVEL_CONFIGS[i - 1].dailyCoinCap);
    assert.ok(catalog.LEVEL_CONFIGS[i].commentMaxChars > catalog.LEVEL_CONFIGS[i - 1].commentMaxChars);
  }
  assert.equal(catalog.computeLevelFromExp(0), 0);
  assert.equal(catalog.computeLevelFromExp(99), 0);
  assert.equal(catalog.computeLevelFromExp(100), 1);
  assert.equal(catalog.computeLevelFromExp(350), 2);
  assert.equal(catalog.computeLevelFromExp(800), 3);
  assert.equal(catalog.computeLevelFromExp(1600), 4);
  assert.equal(catalog.computeLevelFromExp(3000), 5);
  assert.equal(catalog.computeLevelFromExp(5000), 6);

  assert.ok(catalog.DEFAULT_ACHIEVEMENTS.length >= 30, `Expected >= 30 badges, got ${catalog.DEFAULT_ACHIEVEMENTS.length}`);
  assert.ok(catalog.DEFAULT_ACHIEVEMENTS.some((b) => b.rarity === 'limited'));
});

test('Stage 9 Zero-Trust Security Policy blocks direct client writes on protected collections', () => {
  const viewer = makeUser({ id: 'usr_v1', role: 'viewer' });
  const admin = makeUser({ id: 'usr_admin', role: 'admin' });
  const clientAdminCtx = { currentUser: admin, currentRole: 'admin' as const, isServerTrusted: false };
  const serverCtx = { currentUser: viewer, currentRole: 'viewer' as const, isServerTrusted: true };

  for (const col of [
    'gamification_profiles',
    'gamification_ledgers',
    'user_missions',
    'user_achievements',
    'user_inventory',
  ]) {
    assert.throws(
      () => policyMod.checkPolicy(col, 'create', clientAdminCtx, { id: 'x', uid: 'usr_v1' }),
      policyMod.PolicyViolationError
    );
    assert.throws(
      () => policyMod.checkPolicy(col, 'update', clientAdminCtx, { id: 'x', uid: 'usr_v1' }, { id: 'x', uid: 'usr_v1' }),
      policyMod.PolicyViolationError
    );
    assert.doesNotThrow(() =>
      policyMod.checkPolicy(col, 'create', serverCtx, { id: 'x', uid: 'usr_v1' })
    );
  }

  // Catalog definitions editable only by Admin or trusted server
  const viewerCtx = { currentUser: viewer, currentRole: 'viewer' as const, isServerTrusted: false };
  assert.throws(
    () => policyMod.checkPolicy('mission_definitions', 'create', viewerCtx, { id: 'm1' }),
    policyMod.PolicyViolationError
  );
  assert.doesNotThrow(() =>
    policyMod.checkPolicy('mission_definitions', 'create', clientAdminCtx, { id: 'm1' })
  );

  // Privacy: optOutLeaderboard profile cannot be read by other viewers
  const otherViewer = makeUser({ id: 'usr_v2', role: 'viewer' });
  const otherCtx = { currentUser: otherViewer, currentRole: 'viewer' as const };
  assert.throws(
    () =>
      policyMod.checkPolicy('gamification_profiles', 'read', otherCtx, {
        id: 'usr_v1',
        uid: 'usr_v1',
        optOutLeaderboard: true,
      }),
    policyMod.PolicyViolationError
  );
});

test('Stage 9 Server Actions: Watch cap, self-like rejection, comment & upload progression', async () => {
  resetStores();
  const viewer = makeUser({ id: 'usr_w1', role: 'viewer' });
  const baseMs = Date.parse('2026-11-10T10:00:00.000Z');

  // Watch 13 minutes -> watch EXP cap is 60 (12 * 5 = 60), Lv0 daily coin cap is 30
  let lastRes: any = null;
  for (let i = 0; i < 13; i++) {
    lastRes = await serverMod.rpcRecordAction(viewer, {
      action: 'watch_minute',
      targetId: `vid_${i % 4}`,
      nowMs: baseMs + i * 60000,
    });
  }
  assert.equal(lastRes.profile.dailyCaps.watchExp, catalog.ECONOMY_RULES.DAILY_CAP_WATCH_EXP);
  assert.equal(lastRes.gainedExp, 0);
  assert.equal(lastRes.cappedOut, true);
  assert.ok(lastRes.profile.dailyCaps.dailyCoins <= 30);
  assert.equal(lastRes.profile.stats.videosWatchedCount, 4);

  // Anti-self-like: liking own video yields 0 EXP & 0 Coins
  const selfLike = await serverMod.rpcRecordAction(viewer, {
    action: 'like_received',
    targetId: 'vid_own',
    recipientUid: viewer.id,
    nowMs: baseMs + 900000,
  });
  assert.equal(selfLike.gainedExp, 0);
  assert.equal(selfLike.gainedCoins, 0);
});

test('Stage 9 Daily Check-In: Double check-in block, auto Streak-Freeze, and reset on 2+ missed days', async () => {
  resetStores();
  const viewer = makeUser({ id: 'usr_ci_1', role: 'viewer' });
  const day1 = Date.parse('2026-11-01T09:00:00.000Z');

  const d1 = await serverMod.rpcDailyCheckIn(viewer, day1);
  assert.equal(d1.alreadyCheckedIn, false);
  assert.equal(d1.streakDays, 1);
  assert.equal(d1.rewardCoins, 15);
  assert.equal(d1.profile.streakFreezeCount, 1);

  // Same day repeat
  const d1Again = await serverMod.rpcDailyCheckIn(viewer, day1 + 3600000);
  assert.equal(d1Again.alreadyCheckedIn, true);
  assert.equal(d1Again.rewardCoins, 0);

  // Miss Day 2 (2026-11-02), check in on Day 3 (2026-11-03, gap = 2 days) -> uses 1 Streak Freeze
  const day3 = Date.parse('2026-11-03T09:00:00.000Z');
  const d3 = await serverMod.rpcDailyCheckIn(viewer, day3);
  assert.equal(d3.usedStreakFreeze, true);
  assert.equal(d3.streakDays, 2);
  assert.equal(d3.profile.streakFreezeCount, 0);
  assert.deepEqual(d3.profile.streakFrozenDates, ['2026-11-02']);

  // Miss 2 days without freeze (check in 2026-11-06, gap = 3 days) -> resets streak to 1
  const day6 = Date.parse('2026-11-06T09:00:00.000Z');
  const d6 = await serverMod.rpcDailyCheckIn(viewer, day6);
  assert.equal(d6.usedStreakFreeze, false);
  assert.equal(d6.streakDays, 1);
});

test('Stage 9 Missions, Shop Purchase, Equip, Showcase & Admin CRUD', async () => {
  resetStores();
  const admin = makeUser({ id: 'usr_adm', role: 'admin' });
  const viewer = makeUser({ id: 'usr_shopper', role: 'viewer' });
  const nowMs = Date.parse('2026-11-12T12:00:00.000Z');

  // Viewer cannot edit admin mission catalog
  await assert.rejects(
    () => serverMod.rpcAdminSaveMission(viewer, { title: 'Cheat Mission', actionType: 'post_comment' }),
    /Admin/
  );

  // Admin creates seasonal event & custom daily mission
  const evt = await serverMod.rpcAdminSaveSeasonalEvent(admin, {
    id: 'evt_winter_2026',
    title: 'Winter Matsuri',
    startAt: '2026-01-01T00:00:00.000Z',
    endAt: '2027-01-01T00:00:00.000Z',
    enabled: true,
  });
  assert.equal(evt.id, 'evt_winter_2026');

  const customMission = await serverMod.rpcAdminSaveMission(admin, {
    id: 'mis_test_share',
    title: 'Share Once',
    period: 'daily',
    actionType: 'share_video',
    targetCount: 1,
    rewardExp: 50,
    rewardCoins: 40,
  });
  assert.equal(customMission.id, 'mis_test_share');

  // Attempting claim before completion fails
  await assert.rejects(() => serverMod.rpcClaimMission(viewer, 'mis_test_share', nowMs));

  // Perform share action, then claim once; double-claim fails
  await serverMod.rpcRecordAction(viewer, { action: 'share_video', targetId: 'v_1', nowMs });
  const claimed = await serverMod.rpcClaimMission(viewer, 'mis_test_share', nowMs);
  assert.equal(claimed.profile.stats.missionsClaimed, 1);
  await assert.rejects(() => serverMod.rpcClaimMission(viewer, 'mis_test_share', nowMs));

  // Buy Tidal Cyan avatar frame (60 coins, starter 100 + share + mission > 60) & Streak Freeze (45 coins)
  const buyFrame = await serverMod.rpcBuyShopItem(viewer, 'frame_ocean', nowMs);
  assert.equal(buyFrame.inventoryItem.itemId, 'frame_ocean');
  await assert.rejects(() => serverMod.rpcBuyShopItem(viewer, 'frame_ocean', nowMs));

  const equipped = await serverMod.rpcEquipItem(viewer, 'frame_ocean', 'avatar_frame', nowMs);
  assert.equal(equipped.equippedFrameId, 'frame_ocean');

  // Showcase badges: unlocked ones kept (up to 3), locked ones filtered out by server
  const prefsUpdated = await serverMod.rpcUpdateGamificationPreferences(
    viewer,
    { showcasedBadgeIds: ['ach_share_1', 'ach_mis_1', 'ach_cos_1', 'ach_lvl_6'], optOutLeaderboard: false },
    nowMs
  );
  assert.ok(!prefsUpdated.showcasedBadgeIds.includes('ach_lvl_6'));
  assert.ok(prefsUpdated.showcasedBadgeIds.length <= 3);

  // Admin deletes custom event
  await serverMod.rpcAdminDeleteCatalogItem(admin, 'seasonal_events', 'evt_winter_2026');
  const full = await serverMod.rpcGetFullState(viewer, nowMs);
  assert.ok(!full!.seasonalEvents.some((e) => e.id === 'evt_winter_2026'));
});

test('Stage 9 Zone Leaderboards: Weekly/Monthly Creators & Viewers, Anti-Cheat & Opt-Out Privacy', async () => {
  resetStores();
  const nowMs = Date.parse('2026-11-15T12:00:00.000Z');

  const uHonest = makeUser({ id: 'u_honest', username: 'honest', displayName: 'Honest Viewer', interests: ['anime'] });
  const uOptOut = makeUser({
    id: 'u_optout',
    username: 'optout',
    displayName: 'Private Viewer',
    interests: ['anime'],
    privacy: { optOutLeaderboard: true },
  });
  const uCheater = makeUser({ id: 'u_cheater', username: 'cheater', displayName: 'Farm Bot', interests: ['anime'] });

  await idbMod.idbPut('users', uHonest);
  await idbMod.idbPut('users', uOptOut);
  await idbMod.idbPut('users', uCheater);

  await serverMod.getOrCreateProfile(uHonest.id, uHonest, nowMs);
  await serverMod.rpcRecordAction(uHonest, { action: 'watch_minute', targetId: 'vid_a', nowMs });

  await serverMod.getOrCreateProfile(uOptOut.id, uOptOut, nowMs);
  await serverMod.rpcRecordAction(uOptOut, { action: 'watch_minute', targetId: 'vid_b', nowMs });

  // Inject tampered dailyExp cheater profile directly into store to verify leaderboard filter
  const cheatProf = await serverMod.getOrCreateProfile(uCheater.id, uCheater, nowMs);
  cheatProf.exp = 99999;
  cheatProf.dailyCaps.totalExp = catalog.ECONOMY_RULES.DAILY_CAP_TOTAL_EXP + 999;
  await idbMod.idbPut('gamification_profiles', cheatProf);

  // Public video for Honest creator vs anomalous like-bot video
  await idbMod.idbPut('videos', {
    id: 'v_good',
    ownerUid: uHonest.id,
    zone: 'anime',
    visibility: 'public',
    moderationStatus: 'approved',
    viewsCount: 500,
    likesCount: 40,
    createdAt: new Date(nowMs - 86400000).toISOString(),
  });
  await idbMod.idbPut('videos', {
    id: 'v_anomalous',
    ownerUid: uCheater.id,
    zone: 'anime',
    visibility: 'public',
    moderationStatus: 'approved',
    viewsCount: 5,
    likesCount: 9999,
    createdAt: new Date(nowMs - 86400000).toISOString(),
  });

  const viewerLb = await serverMod.rpcGetLeaderboards({
    zone: 'anime',
    period: 'weekly',
    metric: 'viewer_exp',
    nowMs,
  });
  assert.ok(viewerLb.some((e) => e.uid === uHonest.id));
  assert.ok(!viewerLb.some((e) => e.uid === uOptOut.id), 'Opt-out user must be hidden');
  assert.ok(!viewerLb.some((e) => e.uid === uCheater.id), 'Cheater profile must be filtered');

  const creatorLikesLb = await serverMod.rpcGetLeaderboards({
    zone: 'anime',
    period: 'monthly',
    metric: 'creator_likes',
    nowMs,
  });
  assert.equal(creatorLikesLb.length, 1);
  assert.equal(creatorLikesLb[0].uid, uHonest.id);
  assert.equal(creatorLikesLb[0].score, 40);
});

test('Kuro Costume Catalog: >100 Unique Costumes, Matched Expressions, Zero Duplicates & Upsert Seeding', async () => {
  const costumes = costumeMod.MASCOT_COSTUME_CATALOG;
  assert.ok(costumes.length > 100, `Expected > 100 costumes, got ${costumes.length}`);

  const seenIds = new Set<string>();
  const seenTokens = new Set<string>();
  const seenNames = new Set<string>();
  const seenNamesId = new Set<string>();
  const seenVisualSignatures = new Set<string>();

  for (const c of costumes) {
    assert.ok(!seenIds.has(c.id), `Duplicate costume id: ${c.id}`);
    assert.ok(!seenTokens.has(c.previewToken), `Duplicate previewToken: ${c.previewToken}`);
    assert.ok(!seenNames.has(c.name), `Duplicate English name: ${c.name}`);
    assert.ok(!seenNamesId.has(c.nameId), `Duplicate Indonesian name: ${c.nameId}`);

    const visualSig = [
      c.headgear,
      c.neckwear,
      c.heldProp,
      c.face.eyeStyle,
      c.face.mouthStyle,
      c.face.eyewear || 'none',
      c.palette.primary,
    ].join('|');
    assert.ok(!seenVisualSignatures.has(visualSig), `Duplicate visual signature for ${c.id}: ${visualSig}`);

    seenIds.add(c.id);
    seenTokens.add(c.previewToken);
    seenNames.add(c.name);
    seenNamesId.add(c.nameId);
    seenVisualSignatures.add(visualSig);
  }

  // Starter 5 outfits must remain preserved
  for (const starter of ['sailor_cap', 'sakura_bow', 'cyber_visor', 'oni_mask', 'crown_aurora']) {
    assert.ok(seenTokens.has(starter), `Missing starter costume ${starter}`);
  }

  // Upsert check when shop_items already contains starter item
  resetStores();
  const starterItem = catalog.DEFAULT_SHOP_ITEMS.find((i) => i.id === 'outfit_sailor_cap')!;
  await idbMod.idbPut('shop_items', starterItem);
  await serverMod.ensureGamificationCatalogSeeded();
  const seededShop = await idbMod.idbGetAll<any>('shop_items');
  assert.ok(
    seededShop.filter((s) => s.category === 'mascot_outfit').length > 100,
    'Upsert seeding must populate all >100 outfits even when starter rows exist'
  );

  // Buying and equipping Football Striker outfit
  const viewer = makeUser({ id: 'usr_costume_buyer', role: 'viewer' });
  const nowMs = Date.parse('2026-11-18T12:00:00.000Z');
  await serverMod.getOrCreateProfile(viewer.id, viewer, nowMs);
  const bought = await serverMod.rpcBuyShopItem(viewer, 'outfit_football_striker', nowMs);
  assert.equal(bought.inventoryItem.itemId, 'outfit_football_striker');
  const equipped = await serverMod.rpcEquipItem(viewer, 'outfit_football_striker', 'mascot_outfit', nowMs);
  assert.equal(equipped.equippedMascotOutfitId, 'football_striker');
});

test('Stage 9 Bugfixes: watch_video non-double-count, Day 7 already-owned fallback coins & showcasedBadgeIds deduplication', async () => {
  resetStores();
  const viewer = makeUser({ id: 'usr_fixes_1', role: 'viewer' });
  const dayStart = Date.parse('2026-11-01T10:00:00.000Z');

  // 1. watch_video increments videosWatchedCount & watch_videos missions once per unique video without granting EXP/Coins
  const w1 = await serverMod.rpcRecordAction(viewer, {
    action: 'watch_video',
    targetId: 'vid_short_1',
    nowMs: dayStart,
  });
  assert.equal(w1.gainedExp, 0);
  assert.equal(w1.gainedCoins, 0);
  assert.equal(w1.profile.stats.videosWatchedCount, 1);

  // Repeat watch_video on same video same day should not double-count
  const w1Repeat = await serverMod.rpcRecordAction(viewer, {
    action: 'watch_video',
    targetId: 'vid_short_1',
    nowMs: dayStart + 5000,
  });
  assert.equal(w1Repeat.profile.stats.videosWatchedCount, 1);

  // Subsequent watch_minute for same targetId grants watch EXP/Coins without double-counting videosWatchedCount
  const w1Min = await serverMod.rpcRecordAction(viewer, {
    action: 'watch_minute',
    targetId: 'vid_short_1',
    nowMs: dayStart + 60000,
  });
  assert.ok(w1Min.gainedExp > 0);
  assert.equal(w1Min.profile.stats.videosWatchedCount, 1);

  const stateAfterWatch = await serverMod.rpcGetFullState(viewer, dayStart + 60000);
  const dailyWatch3 = stateAfterWatch!.missions.find((m) => m.id === 'mis_daily_watch3');
  assert.ok(dailyWatch3, 'Expected mis_daily_watch3 mission');
  assert.equal(dailyWatch3!.progress.progress, 1);

  // 2. Day 7 check-in fallback coins (+40) if frame_ocean is already owned
  await serverMod.rpcBuyShopItem(viewer, 'frame_ocean', dayStart + 70000);
  for (let d = 0; d < 6; d++) {
    const res = await serverMod.rpcDailyCheckIn(viewer, dayStart + d * 86400000);
    assert.equal(res.alreadyCheckedIn, false);
    assert.equal(res.streakDays, d + 1);
  }
  const coinsBeforeDay7 = (await serverMod.getOrCreateProfile(viewer.id, viewer, dayStart + 6 * 86400000)).virtualCoins;
  const d7 = await serverMod.rpcDailyCheckIn(viewer, dayStart + 6 * 86400000);
  assert.equal(d7.streakDays, 7);
  assert.equal(d7.bonusItemId, 'frame_ocean');
  assert.equal(d7.bonusAlreadyOwned, true);
  assert.equal(d7.fallbackCoinsGranted, 40);
  // Day 7 base reward is 90 coins + 40 fallback = 130 coins total (plus 60 coins from unlocking ach_checkin_7)
  assert.equal(d7.rewardCoins, 130);
  const fullOnDay7 = await serverMod.rpcGetFullState(viewer, dayStart + 6 * 86400000);
  const badgeBonusCoins = fullOnDay7!.ledger
    .filter((l) => l.action === 'achievement_bonus' && l.createdAt === new Date(dayStart + 6 * 86400000).toISOString())
    .reduce((acc, l) => acc + l.coinDelta, 0);
  assert.equal(d7.profile.virtualCoins, coinsBeforeDay7 + 130 + badgeBonusCoins);

  // 3. showcasedBadgeIds deduplication (passing duplicate unlocked badge IDs yields unique list)
  const prefs = await serverMod.rpcUpdateGamificationPreferences(
    viewer,
    {
      showcasedBadgeIds: ['ach_watch_1', 'ach_watch_1', 'ach_str_3', 'ach_str_7'],
      optOutLeaderboard: false,
    },
    dayStart + 6 * 86400000
  );
  assert.deepEqual(prefs.showcasedBadgeIds, ['ach_watch_1', 'ach_str_3', 'ach_str_7']);
});

test('Rewards UI WebView Safeguards: Zero GPU tile corruption triggers across Mission, Check-In & Badge components', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const rewardFiles = [
    'src/pages/RewardsPage.tsx',
    'src/components/gamification/RewardsHeroCard.tsx',
    'src/components/gamification/RewardsCheckInSection.tsx',
    'src/components/gamification/RewardsMissionsSection.tsx',
    'src/components/gamification/RewardsBadgesShopSection.tsx',
    'src/components/gamification/AchievementArtwork.tsx',
  ];

  const forbiddenTokens = [
    'decoding="async"',
    'saturate-',
    'drop-shadow',
    'backdrop-blur',
    'mix-blend',
    'active:opacity-',
    'animate-pulse',
    'overflow-hidden',
    'overflow-x-clip',
    'will-change',
  ];

  for (const relPath of rewardFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
    for (const token of forbiddenTokens) {
      assert.equal(
        content.includes(token),
        false,
        `${relPath} must not contain WebView GPU tile trigger "${token}"`
      );
    }
  }
});

test('Kuro Coin Starter Upgrade: fresh creator gets 500 coins & legacy 280 creator migrates once to 500', async () => {
  resetStores();
  const nowMs = Date.parse('2026-12-01T08:00:00.000Z');
  const freshCreator = makeUser({ id: 'usr_fresh_creator', role: 'creator' });
  const freshProfile = await serverMod.getOrCreateProfile(freshCreator.id, freshCreator, nowMs);
  assert.equal(freshProfile.virtualCoins, 500);
  assert.equal(freshProfile.lifetimeCoinsEarned, 500);

  // Legacy creator who previously received starter_grant = 280
  const legacyCreator = makeUser({ id: 'usr_legacy_creator', role: 'creator' });
  const legacySeed = await serverMod.getOrCreateProfile(legacyCreator.id, legacyCreator, nowMs);
  legacySeed.virtualCoins = 280;
  legacySeed.lifetimeCoinsEarned = 280;
  await idbMod.idbPut('gamification_profiles', legacySeed);

  const ledgers = await idbMod.idbGetAll<any>('gamification_ledgers');
  const legacyStarter = ledgers.find(
    (entry) => entry.uid === legacyCreator.id && entry.action === 'starter_grant'
  );
  assert.ok(legacyStarter);
  legacyStarter.coinDelta = 280;
  await idbMod.idbPut('gamification_ledgers', legacyStarter);

  const migratedOnce = await serverMod.getOrCreateProfile(legacyCreator.id, legacyCreator, nowMs + 1000);
  assert.equal(migratedOnce.virtualCoins, 500);
  assert.equal(migratedOnce.lifetimeCoinsEarned, 500);

  // Calling again must be idempotent (stays 500)
  const migratedTwice = await serverMod.getOrCreateProfile(legacyCreator.id, legacyCreator, nowMs + 2000);
  assert.equal(migratedTwice.virtualCoins, 500);
  assert.equal(migratedTwice.lifetimeCoinsEarned, 500);
});


