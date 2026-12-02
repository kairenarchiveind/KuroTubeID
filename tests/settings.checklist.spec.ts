/**
 * KuroTube Stage 17 — Binding Settings Gate Tests (T-A-01 .. T-A-08)
 * Verifies all 82 sketch checklist settings across 12 categories, persistence,
 * cross-tab sync, device-bound isolation, offline queue + flush, listener
 * cleanup on logout, policy rejections, and anti-harassment/notification rules.
 *
 * Runnable via: ./node_modules/.bin/jiti tests/settings.checklist.spec.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function installBrowserAndIdbShims() {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();
  const ssMap = new Map<string, string>();
  const winListeners = new Map<string, Set<(...args: any[]) => void>>();
  const bcPeers = new Map<string, Set<any>>();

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
          const k = val?.id ?? val?.uid ?? val?.path;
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

  const makeStorage = (map: Map<string, string>) => ({
    get length() {
      return map.size;
    },
    key: (idx: number) => Array.from(map.keys())[idx] ?? null,
    getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
    setItem: (k: string, v: string) => {
      map.set(k, String(v));
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    clear: () => {
      map.clear();
    },
  });

  class FakeBroadcastChannel {
    name: string;
    onmessage: ((ev: { data: any }) => void) | null = null;
    constructor(name: string) {
      this.name = name;
      if (!bcPeers.has(name)) bcPeers.set(name, new Set());
      bcPeers.get(name)!.add(this);
    }
    postMessage(data: any) {
      const peers = bcPeers.get(this.name);
      if (!peers) return;
      for (const peer of peers) {
        if (peer !== this && typeof peer.onmessage === 'function') {
          peer.onmessage({ data: structuredClone(data) });
        }
      }
    }
    close() {
      bcPeers.get(this.name)?.delete(this);
    }
  }

  const fakeLocalStorage = makeStorage(lsMap);
  const fakeSessionStorage = makeStorage(ssMap);

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).sessionStorage = fakeSessionStorage;
  (globalThis as any).BroadcastChannel = FakeBroadcastChannel;
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    writable: true,
    value: {
      onLine: true,
      userAgent: 'KuroTube-TestRunner/1.1.4',
      language: 'en-US',
    },
  });
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    sessionStorage: fakeSessionStorage,
    location: { origin: 'https://kurotube.app', hash: '#/' },
    addEventListener: (ev: string, fn: (...args: any[]) => void) => {
      if (!winListeners.has(ev)) winListeners.set(ev, new Set());
      winListeners.get(ev)!.add(fn);
    },
    removeEventListener: (ev: string, fn: (...args: any[]) => void) => {
      winListeners.get(ev)?.delete(fn);
    },
    dispatchEvent: (ev: any) => {
      const name = ev?.type || '';
      winListeners.get(name)?.forEach((fn) => fn(ev));
      return true;
    },
    matchMedia: () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  };
  (globalThis as any).document = {
    documentElement: {
      classList: {
        add: () => {},
        remove: () => {},
      },
      setAttribute: () => {},
      style: {
        fontSize: '',
        setProperty: () => {},
        removeProperty: () => {},
      },
    },
  };

  return {
    stores,
    lsMap,
    triggerWindowEvent: (type: string, detail?: any) => {
      winListeners.get(type)?.forEach((fn) => fn({ type, ...detail }));
    },
    setOnline: (online: boolean) => {
      (globalThis.navigator as any).onLine = online;
    },
  };
}

const env = installBrowserAndIdbShims();

// Import app modules after browser shims are installed
const {
  CHECKLIST_ITEMS,
  SKETCH_CATEGORIES,
  ADVANCED_TABS,
  DEFAULT_SETTINGS_STATE,
} = await import('../src/config/settingsSchema');
const { authService, dataService } = await import('../src/services/index');
const { checkPolicy, PolicyViolationError, checkAntiHarassmentPermission } = await import('../src/services/policy');
const {
  initSettingsService,
  getSettingsSnapshot,
  updateSettingsGroup,
  flushPendingSettingsWrites,
  getActiveSettingsListenerCount,
  shouldDeliverNotificationCategory,
  checkInteractionAgainstRecipientPolicy,
  evaluateSmartMessageFilter,
} = await import('../src/services/settingsService');

function expectedIdsInOrder(): string[] {
  const counts = [7, 4, 24, 9, 6, 3, 4, 9, 6, 4, 1, 5];
  const ids: string[] = [];
  counts.forEach((cnt, idx) => {
    const cat = String(idx + 1).padStart(2, '0');
    for (let i = 1; i <= cnt; i++) {
      ids.push(`S${cat}-${String(i).padStart(2, '0')}`);
    }
  });
  return ids;
}

test('T-A-01: Checklist Audit — 82 of 82 settings across 12 sketch categories in exact order with UI testIds & coverage doc', () => {
  assert.equal(SKETCH_CATEGORIES.length, 12);
  assert.equal(ADVANCED_TABS.length, 14);
  assert.equal(CHECKLIST_ITEMS.length, 82);

  const actualIds = CHECKLIST_ITEMS.map((i) => i.id);
  const expectedIds = expectedIdsInOrder();
  assert.deepEqual(actualIds, expectedIds);

  // Zero duplicate IDs & every item has non-empty defaults, descriptions, wiredTargets
  assert.equal(new Set(actualIds).size, 82);
  for (const item of CHECKLIST_ITEMS) {
    assert.ok(item.labelEn.trim().length > 0, `Missing labelEn on ${item.id}`);
    assert.ok(item.labelId.trim().length > 0, `Missing labelId on ${item.id}`);
    assert.ok(item.descriptionEn.trim().length > 0, `Missing descriptionEn on ${item.id}`);
    assert.ok(item.descriptionId.trim().length > 0, `Missing descriptionId on ${item.id}`);
    assert.ok(item.defaultValueText.trim().length > 0, `Missing defaultValueText on ${item.id}`);
    assert.ok(item.wiredTargets.length > 0, `Missing wiredTargets on ${item.id}`);
  }

  // Exact sketch ordering rules A-ORD-01, A-ORD-02, A-ORD-03
  assert.equal(CHECKLIST_ITEMS.find((i) => i.id === 'S03-01')?.orderIndex, 1);
  assert.equal(CHECKLIST_ITEMS.find((i) => i.id === 'S03-01')?.controlKind, 'action_link');
  assert.equal(DEFAULT_SETTINGS_STATE.notification.promotionalContentAndOffers, false);

  const downloads = CHECKLIST_ITEMS.filter((i) => i.groupId === 'downloads');
  assert.equal(downloads[4].id, 'S09-05');
  assert.equal(downloads[5].id, 'S09-06'); // Available Storage MUST follow Delete All Downloads

  const helpItems = CHECKLIST_ITEMS.filter((i) => i.groupId === 'help-and-policy');
  assert.equal(helpItems[0].id, 'S12-01');
  assert.equal(helpItems[0].submenuGroupLabelEn, undefined);
  for (let idx = 1; idx < helpItems.length; idx++) {
    assert.equal(helpItems[idx].submenuGroupLabelEn, 'Information Center');
  }

  // Verify every single setting renders via explicit setting-SNN-NN or mapped item.id in Categories1to6 / 7to12
  const cat16 = fs.readFileSync(path.resolve('src/components/settings/SettingsCategories1to6.tsx'), 'utf8');
  const cat712 = fs.readFileSync(path.resolve('src/components/settings/SettingsCategories7to12.tsx'), 'utf8');
  const combinedSource = cat16 + '\n' + cat712;

  for (const id of expectedIds) {
    const hasExplicit = combinedSource.includes(`setting-${id}`);
    const isDynamicGroup =
      (/^S03-(0[2-9]|1[0-9]|2[0-4])$/.test(id) && cat16.includes('testId={`setting-${item.id}`}')) ||
      (/^S08-0[1-9]$/.test(id) && cat712.includes('testId={`setting-${item.id}`}')) ||
      (/^S10-0[1-4]$/.test(id) && cat712.includes('testId={`setting-${item.id}`}'));
    assert.ok(hasExplicit || isDynamicGroup, `UI row for ${id} is missing setting-${id} testId`);
  }

  const covMd = fs.readFileSync(path.resolve('docs/settings-coverage.md'), 'utf8');
  assert.ok(covMd.includes('82/82'));
  assert.ok(covMd.includes('setting-S01-01') && covMd.includes('setting-S12-05'));
});

test('T-A-02..06: Account Persistence, Cross-Tab BroadcastChannel, Device-Bound Isolation, Offline Queue & Listener Cleanup', async () => {
  initSettingsService();
  env.setOnline(true);

  const uniqueSuffix = Date.now();
  const { user } = await authService.register({
    email: `stage17_${uniqueSuffix}@kurotube.app`,
    username: `stage17_${uniqueSuffix}`,
    displayName: 'Stage 17 Tester',
    password: 'Password123!',
  });

  // Give initial handleAuthUserChange microtasks time to attach listener
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(getActiveSettingsListenerCount(), 1, 'Live listener should attach once signed in (T-A-06)');

  // T-A-02: Update playback seek + message anti-harassment and flush to user_settings store
  const res1 = await updateSettingsGroup(
    'playback',
    { doubleTapSeekSeconds: 25, autoplayNextVideo: false },
    { immediateFlush: true }
  );
  assert.equal(res1.ok, true);
  assert.equal(getSettingsSnapshot().state.playback.doubleTapSeekSeconds, 25);

  const persistedDoc = await dataService.getDocument<any>('user_settings', `${user.id}_playback`);
  assert.ok(persistedDoc);
  assert.equal(persistedDoc.data.doubleTapSeekSeconds, 25);
  assert.equal(persistedDoc.data.autoplayNextVideo, false);

  // T-A-03: Cross-tab BroadcastChannel message updates live snapshot
  const peerChannel = new (globalThis as any).BroadcastChannel('kurotube_settings_sync_v1');
  const futureTs = Date.now() + 60_000;
  peerChannel.postMessage({
    type: 'settings_patch',
    uid: user.id,
    groupId: 'quality',
    data: { mobileNetworkQuality: 'data_saver' },
    meta: { mobileNetworkQuality: { updatedAt: futureTs } },
    updatedAt: new Date(futureTs).toISOString(),
  });
  assert.equal(getSettingsSnapshot().state.quality.mobileNetworkQuality, 'data_saver');
  peerChannel.close();

  // T-A-04: Device-bound setting S09-04 stays ONLY in local device storage and NEVER writes user_settings/${uid}_device
  const devRes = await updateSettingsGroup('device', { useSdCard: true }, { immediateFlush: true });
  assert.equal(devRes.ok, true);
  assert.equal(getSettingsSnapshot().state.device.useSdCard, true);
  const leakedDeviceDoc = await dataService.getDocument<any>('user_settings', `${user.id}_device`);
  assert.equal(leakedDeviceDoc, null, 'Device-bound settings must not sync into user_settings store');

  // T-A-05: Offline toggle queues write cleanly and flushes when back online
  env.setOnline(false);
  const offRes = await updateSettingsGroup(
    'data-saving',
    { dataSavingMode: true, reduceVideoQuality: true },
    { immediateFlush: true }
  );
  assert.equal(offRes.ok, true);
  assert.equal(getSettingsSnapshot().status.syncStatus, 'offline_queued');
  assert.ok(getSettingsSnapshot().status.queuedCount >= 1);

  env.setOnline(true);
  env.triggerWindowEvent('online');
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(getSettingsSnapshot().status.queuedCount, 0);
  const syncedDataSaving = await dataService.getDocument<any>('user_settings', `${user.id}_data-saving`);
  assert.equal(syncedDataSaving?.data?.dataSavingMode, true);
  assert.equal(syncedDataSaving?.data?.reduceVideoQuality, true);

  // T-A-06: Logout detaches live settings subscription -> zero leaked listeners
  await flushPendingSettingsWrites();
  await authService.logout();
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(getActiveSettingsListenerCount(), 0);
});

test('T-A-07: Security Policy & Schema Validation Rejection', async () => {
  const ctxUser = {
    id: 'user_a',
    email: 'a@kurotube.app',
    username: 'usera',
    displayName: 'User A',
    role: 'viewer' as const,
    avatarUrl: '',
    bannerUrl: '',
    links: [],
    interests: [],
    isVerified: true,
    isBanned: false,
    preferences: {
      language: 'en' as const,
      theme: 'dark' as const,
      kidsMode: false,
      autoPlay: true,
      privacy: {
        subscriptionsPrivate: false,
        likedVideosPrivate: false,
        savedPlaylistsPrivate: false,
        allowFanPosts: true,
      },
    },
    profiles: [],
    activeProfileId: 'main',
    createdAt: new Date().toISOString(),
  };

  // Cross-user write rejected by PolicyViolationError
  assert.throws(
    () =>
      checkPolicy(
        'user_settings',
        'create',
        { currentUser: ctxUser, currentRole: 'viewer' },
        {
          id: 'user_b_playback',
          uid: 'user_b',
          groupId: 'playback',
          schemaVersion: 1,
          data: { autoplayNextVideo: false },
        }
      ),
    (err: any) => err instanceof PolicyViolationError
  );

  // Out-of-range integer & unknown enum rejected by updateSettingsGroup + policy validate
  const badRange = await updateSettingsGroup('playback', { doubleTapSeekSeconds: 999 });
  assert.equal(badRange.ok, false);

  const badEnum = await updateSettingsGroup('quality', { mobileNetworkQuality: '8k' as any });
  assert.equal(badEnum.ok, false);
});

test('T-A-08: Sketch Grouping Independence, Notification DND Security Bypass & Anti-Harassment Rules', async () => {
  const uniqueSuffix = Date.now() + 1;
  const { user: targetUser } = await authService.register({
    email: `target_${uniqueSuffix}@kurotube.app`,
    username: `target_${uniqueSuffix}`,
    displayName: 'Target Creator',
    password: 'Password123!',
  });

  // S04-04 Replies & @ vs S04-05 Likes MUST remain independent!
  await updateSettingsGroup(
    'message-settings',
    {
      repliesAndMentions: 'followed_users',
      likesNotification: 'everyone',
    },
    { immediateFlush: true }
  );

  // WhoCanSendPrivateMessages rejects disabled_all (sketch O: Everyone | Followed only)
  const invalidDm = await updateSettingsGroup('message-settings', {
    whoCanSendPrivateMessages: 'disabled_all' as any,
  });
  assert.equal(invalidDm.ok, false);

  // Valid independent S04-09a/b/c
  await updateSettingsGroup(
    'message-settings',
    {
      whoCanPostComments: 'followed',
      whoCanPostOpinion: 'everyone',
      whoCanSendPrivateMessages: 'followed',
    },
    { immediateFlush: true }
  );

  // Reply blocked for non-follower while Like still allowed (S04-04 !== S04-05)
  const replyCheck = await shouldDeliverNotificationCategory({
    recipientUid: targetUser.id,
    actorUid: 'stranger_99',
    category: 'reply_mention',
  });
  const likeCheck = await shouldDeliverNotificationCategory({
    recipientUid: targetUser.id,
    actorUid: 'stranger_99',
    category: 'like',
  });
  assert.equal(replyCheck.deliver, false);
  assert.equal(likeCheck.deliver, true);

  // S04-09a/b/c independent checks
  const commentBlocked = await checkInteractionAgainstRecipientPolicy({
    targetUid: targetUser.id,
    actorUid: 'stranger_99',
    action: 'comment',
  });
  const opinionAllowed = await checkInteractionAgainstRecipientPolicy({
    targetUid: targetUser.id,
    actorUid: 'stranger_99',
    action: 'opinion',
  });
  const dmBlocked = await checkInteractionAgainstRecipientPolicy({
    targetUid: targetUser.id,
    actorUid: 'stranger_99',
    action: 'dm',
  });
  assert.equal(commentBlocked.allowed, false);
  assert.equal(opinionAllowed.allowed, true);
  assert.equal(dmBlocked.allowed, false);

  // S03-23 Security notification bypasses S03-02 Do Not Disturb, while S03-10 Recommended is silenced
  await updateSettingsGroup(
    'notification',
    { doNotDisturb: true, accountSecurityNotification: true, recommendedVideos: true },
    { immediateFlush: true }
  );
  const secRes = await shouldDeliverNotificationCategory({
    recipientUid: targetUser.id,
    category: 'accountSecurity',
  });
  const recRes = await shouldDeliverNotificationCategory({
    recipientUid: targetUser.id,
    category: 'recommendedVideos',
  });
  assert.equal(secRes.deliver, true);
  assert.equal(recRes.deliver, false);

  // Smart Message Filter & Blocklist keywords (S04-02 / S04-03)
  const cleanMsg = evaluateSmartMessageFilter('Great episode review today!');
  const spamMsg = evaluateSmartMessageFilter('Claim free nitro https://a.co https://b.co https://c.co');
  assert.equal(cleanMsg.filtered, false);
  assert.equal(spamMsg.filtered, true);

  await authService.logout();
  await flushPendingSettingsWrites();

  // Direct policy helper sanity check
  const directBlock = checkAntiHarassmentPermission({
    targetUid: 't1',
    actorUid: 'a1',
    action: 'dm',
    actorFollowsTarget: false,
    isActorBlockedByTarget: true,
    targetSettings: { whoCanSendPrivateMessages: 'everyone' },
  });
  assert.equal(directBlock.allowed, false);
  assert.equal(directBlock.reasonCode, 'blocked');
});
