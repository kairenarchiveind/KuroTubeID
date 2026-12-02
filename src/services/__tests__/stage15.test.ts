/**
 * KuroTube Stage 15: End-to-End Service & Domain Tests
 * Covers:
 * 1. Feature 11 — Time Capsule Comments & On This Day Memories
 * 2. Feature 12 — Voice Chat in Watch Rooms (access, capacity, ICE config, non-cumulative ducking)
 * 3. Feature 13 — Creator A/B Testing (limits, FNV-1a uniformity, dedup, z-test + watch-time guardrail, apply/rollback)
 * 4. Feature 14 — Community Highlight Reel (voting window, single vote/replacement, tie ranking, owner pin/curate/restore, spoiler guard)
 * 5. Feature 15 — Upload Pre-Flight QA (subtitle/audio/luma checks, critical-only gate, private exemption, warning ack, stale fingerprint, cancel)
 *
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage15.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';

function installBrowserTestShims(): void {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();
  const ssMap = new Map<string, string>();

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

  const fakeLocalStorage = makeStorage(lsMap);
  const fakeSessionStorage = makeStorage(ssMap);

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).sessionStorage = fakeSessionStorage;
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    sessionStorage: fakeSessionStorage,
    dispatchEvent: () => true,
    matchMedia: () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  };
  (globalThis as any).CustomEvent = class CustomEvent<T = any> {
    type: string;
    detail?: T;
    constructor(type: string, init?: { detail?: T }) {
      this.type = type;
      this.detail = init?.detail;
    }
  };
}

installBrowserTestShims();

const { authService, dataService } = await import('../index');
const timeCapsuleMod = await import('../timeCapsuleService');
const memoriesMod = await import('../memoriesService');
const voiceMod = await import('../watchRoomVoiceService');
const abMod = await import('../abTestingService');
const highlightsMod = await import('../highlightsService');
const preflightMod = await import('../preflightQaService');
const vaultMod = await import('../privacyVaultService');

const CREATOR_USER: any = {
  id: 'usr_s15_creator',
  username: 's15_creator',
  displayName: 'Stage15 Creator',
  email: 's15_creator@kurotube.test',
  emailVerified: true,
  avatarUrl: './KuroCon.png',
  role: 'creator',
  interests: ['anime'],
  preferences: { language: 'id', theme: 'dark', autoPlay: true, kidsMode: false },
  profiles: [],
  activeProfileId: '',
  termsAcceptedVersion: '1.0',
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-01T00:00:00.000Z',
};

const VIEWER_USER: any = {
  ...CREATOR_USER,
  id: 'usr_s15_viewer',
  username: 's15_viewer',
  displayName: 'Stage15 Viewer',
  email: 's15_viewer@kurotube.test',
  role: 'viewer',
};

const MOD_USER: any = {
  ...CREATOR_USER,
  id: 'usr_s15_mod',
  username: 's15_mod',
  displayName: 'Stage15 Mod',
  email: 's15_mod@kurotube.test',
  role: 'moderator',
};

function setMockCurrentUser(user: any | null): void {
  (authService as any).currentUser = user;
  if (user) {
    localStorage.setItem('kurotube_session_user_v1', JSON.stringify(user));
  } else {
    localStorage.removeItem('kurotube_session_user_v1');
  }
}

function makeSampleVideo(id: string, overrides: Record<string, any> = {}): any {
  return {
    id,
    ownerUid: CREATOR_USER.id,
    channelId: 'ch_s15_1',
    channelName: 'Stage15 Studio',
    channelAvatar: './KuroCon.png',
    isVerified: true,
    title: 'Episode 1 Test Video',
    description: 'Testing Stage 15 features',
    tags: ['anime', 'test'],
    zone: 'anime',
    language: 'id',
    license: 'standard',
    type: 'video',
    duration: 120,
    durationFormatted: '02:00',
    videoUrl: './KuropeningH.mp4',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    viewsCount: 100,
    likesCount: 10,
    dislikesCount: 0,
    commentsCount: 0,
    visibility: 'public',
    allowComments: true,
    allowClipping: true,
    isLive: false,
    isPremiere: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

// =========================================================================
// FEATURE 11 — TIME CAPSULE & MEMORIES
// =========================================================================

test('Feature 11A: Time Capsule timezone validation, UTC conversion, strict DTO concealment, edit/cancel, and idempotent auto-unlock', async () => {
  setMockCurrentUser(CREATOR_USER);
  const video = makeSampleVideo('vid_tc_1');
  await dataService.setDocument('videos', video.id, video);

  assert.equal(timeCapsuleMod.isValidTimeZone('Asia/Jakarta'), true);
  assert.equal(timeCapsuleMod.isValidTimeZone('Invalid/Zone_XYZ'), false);

  const utcIso = timeCapsuleMod.computeUtcFromLocalDateTime('2027-06-15T20:30', 'Asia/Jakarta');
  assert.equal(utcIso, '2027-06-15T13:30:00.000Z');

  // Past unlock date rejected
  await assert.rejects(
    () =>
      timeCapsuleMod.createTimeCapsule({
        videoId: video.id,
        text: 'Masa lalu',
        unlockAtUtc: '2020-01-01T00:00:00.000Z',
        timezone: 'Asia/Jakarta',
      }),
    /masa depan/i
  );

  const futureUtc = new Date(Date.now() + 3600_000).toISOString();
  const created = await timeCapsuleMod.createTimeCapsule({
    videoId: video.id,
    text: 'Pesan rahasia untuk setahun lagi!',
    unlockAtUtc: futureUtc,
    timezone: 'Asia/Jakarta',
    isSpoiler: true,
  });
  assert.equal(created.status, 'scheduled');

  // Strict data-layer confidentiality: non-author viewer must NEVER receive text/imageUrl/isSpoiler before unlock
  const viewerDto = timeCapsuleMod.projectTimeCapsuleDto(created, VIEWER_USER.id, 'viewer');
  assert.equal(viewerDto.isLocked, true);
  assert.equal(viewerDto.text, undefined);
  assert.equal(viewerDto.imageUrl, undefined);
  assert.equal(viewerDto.isSpoiler, undefined);
  assert.equal(viewerDto.canManage, false);

  // Author & moderator can inspect & manage even while still scheduled/locked
  const authorDto = timeCapsuleMod.projectTimeCapsuleDto(created, CREATOR_USER.id, 'creator');
  assert.equal(authorDto.isLocked, true);
  assert.equal(authorDto.text, 'Pesan rahasia untuk setahun lagi!');
  assert.equal(authorDto.canManage, true);

  const modDto = timeCapsuleMod.projectTimeCapsuleDto(created, MOD_USER.id, 'moderator');
  assert.equal(modDto.isLocked, true);
  assert.equal(modDto.text, 'Pesan rahasia untuk setahun lagi!');
  assert.equal(modDto.canManage, true);

  // Edit before unlock
  const edited = await timeCapsuleMod.updateTimeCapsule(created.id, {
    text: 'Pesan rahasia edisi revisi',
  });
  assert.equal(edited.text, 'Pesan rahasia edisi revisi');

  // Non-author cannot cancel
  setMockCurrentUser(VIEWER_USER);
  await assert.rejects(() => timeCapsuleMod.cancelTimeCapsule(created.id), /izin/i);

  // Simulate unlock time reached & run idempotent worker twice
  setMockCurrentUser(CREATOR_USER);
  const dueMs = Date.now() + 3700_000;
  const run1 = await timeCapsuleMod.processDueTimeCapsules({ nowMs: dueMs });
  assert.equal(run1.publishedCount, 1);

  const run2 = await timeCapsuleMod.processDueTimeCapsules({ nowMs: dueMs });
  assert.equal(run2.publishedCount, 0);

  const expectedCommentId = `comment_capsule_${created.id}`;
  const publishedComment = await dataService.getDocument<any>('comments', expectedCommentId);
  assert.ok(publishedComment);
  assert.equal(publishedComment.text, 'Pesan rahasia edisi revisi');

  // After publish, public DTO reveals text
  const refreshedCap = await dataService.getDocument<any>('time_capsules', created.id);
  const unlockedPublicDto = timeCapsuleMod.projectTimeCapsuleDto(refreshedCap, VIEWER_USER.id, 'viewer');
  assert.equal(unlockedPublicDto.isLocked, false);
  assert.equal(unlockedPublicDto.text, 'Pesan rahasia edisi revisi');

  // Cannot cancel after published
  await assert.rejects(() => timeCapsuleMod.cancelTimeCapsule(created.id), /terjadwal/i);

  // Disabled comments video graceful failure during unlock (created when enabled, disabled before unlock)
  const lockedVid = makeSampleVideo('vid_tc_nocomments', { allowComments: true });
  await dataService.setDocument('videos', lockedVid.id, lockedVid);
  const capDisabled = await timeCapsuleMod.createTimeCapsule({
    videoId: lockedVid.id,
    text: 'Komentar pada video yang komentarnya akan dinonaktifkan',
    unlockAtUtc: new Date(Date.now() + 60_000).toISOString(),
    timezone: 'UTC',
  });
  await dataService.setDocument('videos', lockedVid.id, { ...lockedVid, allowComments: false });
  const failRun = await timeCapsuleMod.processDueTimeCapsules({ nowMs: Date.now() + 70_000 });
  assert.equal(failRun.failedCount, 1);
  const capAfterFail = await dataService.getDocument<any>('time_capsules', capDisabled.id);
  assert.equal(capAfterFail.status, 'failed');
});

test('Feature 11B: On This Day Memories matches prior years in target timezone & filters out Incognito, Private Vault, and removed videos', async () => {
  setMockCurrentUser(CREATOR_USER);
  vaultMod.exitIncognito();

  const now = new Date('2026-05-10T10:00:00.000Z'); // May 10 in Jakarta (17:00 WIB)
  const vPublic = makeSampleVideo('vid_mem_pub', { title: 'Kenangan Publik 2025' });
  const vVault = makeSampleVideo('vid_mem_vault', { title: 'Video Vault Rahasia' });
  const vPrivate = makeSampleVideo('vid_mem_priv', { title: 'Video Private', visibility: 'private' });
  await dataService.setDocument('videos', vPublic.id, vPublic);
  await dataService.setDocument('videos', vVault.id, vVault);
  await dataService.setDocument('videos', vPrivate.id, vPrivate);

  await dataService.setDocument('private_vault', CREATOR_USER.id, {
    id: CREATOR_USER.id,
    uid: CREATOR_USER.id,
    quickHide: true,
    videoIds: [vVault.id],
    playlistIds: [],
    updatedAt: now.toISOString(),
  });

  // Same month/day 1 year ago (2025-05-10 Jakarta)
  await dataService.setDocument('history', 'hist_pub_2025', {
    id: 'hist_pub_2025',
    uid: CREATOR_USER.id,
    videoId: vPublic.id,
    title: vPublic.title,
    thumbnailUrl: vPublic.thumbnailUrl,
    watchedAt: '2025-05-10T03:00:00.000Z',
  });
  await dataService.setDocument('history', 'hist_vault_2025', {
    id: 'hist_vault_2025',
    uid: CREATOR_USER.id,
    videoId: vVault.id,
    title: vVault.title,
    thumbnailUrl: vVault.thumbnailUrl,
    watchedAt: '2025-05-10T04:00:00.000Z',
  });
  await dataService.setDocument('history', 'hist_priv_2025', {
    id: 'hist_priv_2025',
    uid: CREATOR_USER.id,
    videoId: vPrivate.id,
    title: vPrivate.title,
    thumbnailUrl: vPrivate.thumbnailUrl,
    watchedAt: '2025-05-10T05:00:00.000Z',
  });
  // Current year (2026) excluded from "previous years"
  await dataService.setDocument('history', 'hist_today_2026', {
    id: 'hist_today_2026',
    uid: CREATOR_USER.id,
    videoId: vPublic.id,
    title: vPublic.title,
    thumbnailUrl: vPublic.thumbnailUrl,
    watchedAt: '2026-05-10T01:00:00.000Z',
  });

  // Incognito-tagged history entry must NEVER appear in memories
  await dataService.setDocument('history', 'hist_incog_2025', {
    id: 'hist_incog_2025',
    uid: CREATOR_USER.id,
    videoId: makeSampleVideo('vid_mem_incog_unused').id,
    title: 'Riwayat Incognito',
    thumbnailUrl: './KuroCon.png',
    incognito: true,
    watchedAt: '2025-05-10T06:00:00.000Z',
  });

  // Clip created in 2024 on 05-10
  await dataService.setDocument('clips', 'clip_mem_2024', {
    id: 'clip_mem_2024',
    videoId: vPublic.id,
    creatorUid: CREATOR_USER.id,
    title: 'Klip Epik 2024',
    startSec: 10,
    endSec: 25,
    status: 'published',
    createdAt: '2024-05-10T12:00:00.000Z',
  });

  const res = await memoriesMod.getOnThisDayMemories({
    uid: CREATOR_USER.id,
    timezone: 'Asia/Jakarta',
    nowMs: now.getTime(),
  });

  assert.equal(res.monthDayKey, '05-10');
  assert.equal(res.incognitoPaused, false);
  const allItems = res.groups.flatMap((g) => g.items);
  assert.equal(allItems.some((i) => i.videoId === vPublic.id && i.year === 2025), true);
  assert.equal(allItems.some((i) => i.clipId === 'clip_mem_2024' && i.year === 2024), true);
  // Strictly excluded Vault, private, incognito-tagged, and current year
  assert.equal(allItems.some((i) => i.videoId === vVault.id), false);
  assert.equal(allItems.some((i) => i.videoId === vPrivate.id), false);
  assert.equal(allItems.some((i) => i.videoId === 'vid_mem_incog_unused'), false);
  assert.equal(allItems.some((i) => i.year === 2026), false);

  // When Incognito is active, incognitoPaused flag notifies UI cleanly
  vaultMod.enterIncognito();
  const incognitoRes = await memoriesMod.getOnThisDayMemories({
    uid: CREATOR_USER.id,
    timezone: 'Asia/Jakarta',
    nowMs: now.getTime(),
  });
  assert.equal(incognitoRes.incognitoPaused, true);
  vaultMod.exitIncognito();
});

// =========================================================================
// FEATURE 12 — VOICE CHAT IN WATCH ROOMS
// =========================================================================

test('Feature 12: Voice chat access guard (private Circle & 6-peer cap), ICE config, and non-cumulative playback ducking', async () => {
  // Non-cumulative ducking check
  const userBase = 0.8;
  const normal = voiceMod.computeEffectivePlaybackVolume({
    userBaselineVolume: userBase,
    aiDubActive: false,
    voiceDuckActive: false,
  });
  assert.equal(normal, 0.8);

  const duckedVoice = voiceMod.computeEffectivePlaybackVolume({
    userBaselineVolume: userBase,
    aiDubActive: false,
    voiceDuckActive: true,
    voiceDuckFactor: 0.25,
  });
  assert.ok(Math.abs(duckedVoice - 0.2) < 1e-6);

  const duckedBoth = voiceMod.computeEffectivePlaybackVolume({
    userBaselineVolume: userBase,
    aiDubActive: true,
    voiceDuckActive: true,
  });
  assert.ok(Math.abs(duckedBoth - 0.16) < 1e-6);

  // Restoring multiple times always returns exact userBase (never accumulates attenuation)
  const restoredAgain = voiceMod.computeEffectivePlaybackVolume({
    userBaselineVolume: userBase,
    aiDubActive: false,
    voiceDuckActive: false,
  });
  assert.equal(restoredAgain, 0.8);

  // Private Circle access check (circle owned by CREATOR_USER)
  setMockCurrentUser(CREATOR_USER);
  await dataService.setDocument('circles', 'circle_priv_1', {
    id: 'circle_priv_1',
    name: 'Private Circle',
    ownerUid: CREATOR_USER.id,
    visibility: 'private',
  });
  setMockCurrentUser(VIEWER_USER);

  const partyEventStub: any = { id: 'evt_priv_1', circleId: 'circle_priv_1', videoId: 'vid_tc_1' };

  const deniedRes = await voiceMod.checkWatchRoomVoiceAccess({
    roomId: 'room_priv_1',
    partyEvent: partyEventStub,
  });
  assert.equal(deniedRes.allowed, false);

  await dataService.setDocument('circle_members', 'circle_priv_1_' + VIEWER_USER.id, {
    id: 'circle_priv_1_' + VIEWER_USER.id,
    circleId: 'circle_priv_1',
    uid: VIEWER_USER.id,
    role: 'member',
    status: 'active',
  });
  const allowedRes = await voiceMod.checkWatchRoomVoiceAccess({
    roomId: 'room_priv_1',
    partyEvent: partyEventStub,
  });
  assert.equal(allowedRes.allowed, true);

  // 6-participant room capacity check (each peer authenticated as themselves per zero-trust policy)
  const nowIso = new Date().toISOString();
  for (let i = 1; i <= 6; i += 1) {
    setMockCurrentUser({ ...VIEWER_USER, id: `peer_${i}` });
    await dataService.setDocument('watch_room_voice_peers', `room_cap_peer_${i}`, {
      id: `room_cap_peer_${i}`,
      roomId: 'room_cap',
      videoId: 'vid_tc_1',
      uid: `peer_${i}`,
      displayName: `Peer ${i}`,
      muted: false,
      deafened: false,
      speaking: false,
      micMode: 'ptt',
      joinedAt: nowIso,
      lastHeartbeatAt: nowIso,
    });
  }
  setMockCurrentUser(VIEWER_USER);
  const seventhCheck = await voiceMod.checkWatchRoomVoiceAccess({
    roomId: 'room_cap',
  });
  assert.equal(seventhCheck.allowed, false);
  assert.match(seventhCheck.reason || '', /penuh/i);

  // Configurable ICE/TURN setup without hardcoded secrets
  const savedIce = voiceMod.saveVoiceIceConfig({
    stunUrls: ['stun:stun.example.org:3478'],
    turnUrl: 'turn:turn.example.org:3478',
    turnUsername: 'demo-user',
    turnCredential: 'runtime-token',
  });
  const rtcServers = voiceMod.buildRtcIceServers(savedIce);
  assert.equal(rtcServers.length, 2);
  assert.equal(rtcServers[1].urls, 'turn:turn.example.org:3478');
});

// =========================================================================
// FEATURE 13 — CREATOR A/B TESTING
// =========================================================================

test('Feature 13: A/B variant limits, deterministic FNV-1a ~50/50 split, dedup, z-test + watch-time guardrail, apply & rollback', async () => {
  setMockCurrentUser(CREATOR_USER);
  const vid = makeSampleVideo('vid_ab_1', {
    title: 'Original Title A',
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
  });
  await dataService.setDocument('videos', vid.id, vid);

  // Enforce max 3 thumbnail variants & 2 title variants
  await assert.rejects(
    () =>
      abMod.saveAbExperiment({
        video: vid,
        variants: [
          { id: 'control', label: 'A', title: 'T1', thumbnailUrl: 'th1.jpg', isControl: true },
          { id: 'v2', label: 'B', title: 'T2', thumbnailUrl: 'th2.jpg', isControl: false },
          { id: 'v3', label: 'C', title: 'T3', thumbnailUrl: 'th3.jpg', isControl: false },
        ],
      }),
    /maksimal 2 varian judul/i
  );

  const exp = await abMod.saveAbExperiment({
    video: vid,
    startImmediately: true,
    minImpressionsPerVariant: 100,
    minWatchRatioVsControl: 0.9,
    variants: [
      { id: 'control', label: 'A', title: vid.title, thumbnailUrl: vid.thumbnailUrl, isControl: true },
      { id: 'v2', label: 'B', title: 'Variant B Title', thumbnailUrl: './thumbnails/demo_vid_02.jpg', isControl: false },
    ],
  });

  // Deterministic assignment + balanced ~50/50 distribution
  let countA = 0;
  let countB = 0;
  for (let i = 0; i < 200; i += 1) {
    const key = `viewer_${i}`;
    const vFirst = abMod.assignExperimentVariant(exp, key);
    const vSecond = abMod.assignExperimentVariant(exp, key);
    assert.equal(vFirst?.id, vSecond?.id);
    if (vFirst?.id === 'control') countA += 1;
    else countB += 1;
  }
  assert.ok(countA >= 70 && countB >= 70, `Expected near 50/50 split, got A=${countA}, B=${countB}`);

  // Insufficient sample case
  const smallEvents: any[] = Array.from({ length: 20 }, (_, idx) => ({
    id: `ev_small_${idx}`,
    experimentId: exp.id,
    videoId: vid.id,
    ownerUid: CREATOR_USER.id,
    variantId: idx % 2 === 0 ? 'control' : 'v2',
    viewerKey: `u_${idx}`,
    eventType: 'impression',
    sessionKey: `sess_small_${idx}`,
    createdAt: new Date().toISOString(),
  }));
  assert.equal(abMod.evaluateAbExperiment(exp, smallEvents).status, 'insufficient_sample');

  // Higher CTR on v2 BUT watch-time guardrail fails (< 0.90x control)
  const guardrailFailEvents: any[] = [];
  for (let i = 0; i < 120; i += 1) {
    guardrailFailEvents.push({
      id: `gf_c_imp_${i}`,
      experimentId: exp.id,
      videoId: vid.id,
      ownerUid: CREATOR_USER.id,
      variantId: 'control',
      viewerKey: `gfc_${i}`,
      eventType: 'impression',
      sessionKey: 'sgf',
      createdAt: '',
    });
    if (i < 10) {
      guardrailFailEvents.push({
        id: `gf_c_clk_${i}`,
        experimentId: exp.id,
        videoId: vid.id,
        ownerUid: CREATOR_USER.id,
        variantId: 'control',
        viewerKey: `gfc_${i}`,
        eventType: 'click',
        sessionKey: 'sgf',
        createdAt: '',
      });
      guardrailFailEvents.push({
        id: `gf_c_wt_${i}`,
        experimentId: exp.id,
        videoId: vid.id,
        ownerUid: CREATOR_USER.id,
        variantId: 'control',
        viewerKey: `gfc_${i}`,
        eventType: 'watch_time',
        watchSecDelta: 100,
        sessionKey: 'sgf',
        createdAt: '',
      });
    }
    guardrailFailEvents.push({
      id: `gf_b_imp_${i}`,
      experimentId: exp.id,
      videoId: vid.id,
      ownerUid: CREATOR_USER.id,
      variantId: 'v2',
      viewerKey: `gfb_${i}`,
      eventType: 'impression',
      sessionKey: 'sgf',
      createdAt: '',
    });
    if (i < 35) {
      guardrailFailEvents.push({
        id: `gf_b_clk_${i}`,
        experimentId: exp.id,
        videoId: vid.id,
        ownerUid: CREATOR_USER.id,
        variantId: 'v2',
        viewerKey: `gfb_${i}`,
        eventType: 'click',
        sessionKey: 'sgf',
        createdAt: '',
      });
      guardrailFailEvents.push({
        id: `gf_b_wt_${i}`,
        experimentId: exp.id,
        videoId: vid.id,
        ownerUid: CREATOR_USER.id,
        variantId: 'v2',
        viewerKey: `gfb_${i}`,
        eventType: 'watch_time',
        watchSecDelta: 5,
        sessionKey: 'sgf',
        createdAt: '',
      });
    }
  }
  assert.equal(abMod.evaluateAbExperiment(exp, guardrailFailEvents).status, 'guardrail_blocked');

  // Winner found when CTR p < 0.05 AND watch time >= 90% control
  const winnerEvents = guardrailFailEvents.map((e) =>
    e.variantId === 'v2' && e.eventType === 'watch_time' ? { ...e, watchSecDelta: 105 } : e
  );
  const winEval = abMod.evaluateAbExperiment(exp, winnerEvents);
  assert.equal(winEval.status, 'winner_found');
  assert.equal(winEval.leaderVariantId, 'v2');
  assert.equal(winEval.isSignificant95, true);

  // Impression deduplication check
  const logged1 = await abMod.recordAbTelemetryEvent({
    experiment: exp,
    variantId: 'v2',
    eventType: 'impression',
    viewerKey: 'dedup_viewer_1',
    sessionKey: 'dedup_sess_1',
  });
  const logged2 = await abMod.recordAbTelemetryEvent({
    experiment: exp,
    variantId: 'v2',
    eventType: 'impression',
    viewerKey: 'dedup_viewer_1',
    sessionKey: 'dedup_sess_1',
  });
  assert.equal(logged1, true);
  assert.equal(logged2, false);

  // Apply winner & rollback to baseline
  const applied = await abMod.applyAbVariantToCanonicalVideo(exp.id, 'v2', false);
  assert.equal(applied.video.title, 'Variant B Title');

  const rolled = await abMod.rollbackAbExperimentToBaseline(applied.experiment.id);
  assert.equal(rolled.video.title, 'Original Title A');
  assert.equal(rolled.experiment.status, 'rolled_back');
});

// =========================================================================
// FEATURE 14 — COMMUNITY HIGHLIGHT REEL
// =========================================================================

test('Feature 14: Highlight Reel voting window, vote replacement, tie ranking, owner pin/curate/restore & spoiler guard', async () => {
  setMockCurrentUser(CREATOR_USER);
  const vid = makeSampleVideo('vid_hl_1', { spoilerHeavy: false });
  await dataService.setDocument('videos', vid.id, vid);

  await dataService.setDocument('clips', 'clip_hl_1', {
    id: 'clip_hl_1',
    videoId: vid.id,
    creatorUid: CREATOR_USER.id,
    title: 'Momen 1',
    startSec: 10,
    endSec: 25,
    status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
  });
  await dataService.setDocument('clips', 'clip_hl_2', {
    id: 'clip_hl_2',
    videoId: vid.id,
    creatorUid: CREATOR_USER.id,
    title: 'Momen 2',
    startSec: 80,
    endSec: 95,
    status: 'published',
    createdAt: '2026-01-02T00:00:00.000Z',
  });
  await dataService.setDocument('clips', 'clip_hl_removed', {
    id: 'clip_hl_removed',
    videoId: vid.id,
    creatorUid: CREATOR_USER.id,
    title: 'Deleted clip',
    startSec: 50,
    endSec: 60,
    status: 'removed',
    createdAt: '2026-01-03T00:00:00.000Z',
  });

  // Viewer votes clip 1 then switches vote to clip 2 (tie with creator vote on clip 1)
  await highlightsMod.castHighlightVote(vid.id, 'clip_hl_1');
  setMockCurrentUser(VIEWER_USER);
  await highlightsMod.castHighlightVote(vid.id, 'clip_hl_1');
  await highlightsMod.castHighlightVote(vid.id, 'clip_hl_2');

  const board = await highlightsMod.getHighlightLeaderboard(vid, {
    maxReachedSec: 50,
  });

  assert.equal(board.entries.length, 2); // deleted clip excluded
  assert.equal(board.entries[0].votesCount, 1);
  assert.equal(board.entries[1].votesCount, 1);
  assert.equal(board.entries[0].isTied, true);
  assert.equal(board.entries.find((e) => e.clip.id === 'clip_hl_2')?.spoilerMasked, true);
  assert.equal(board.entries.find((e) => e.clip.id === 'clip_hl_1')?.spoilerMasked, false);

  // Owner closes voting window -> new votes rejected
  setMockCurrentUser(CREATOR_USER);
  await highlightsMod.setHighlightVotingWindow(vid, 'closed');
  setMockCurrentUser(MOD_USER);
  await assert.rejects(() => highlightsMod.castHighlightVote(vid.id, 'clip_hl_2'), /ditutup/i);

  // Owner pins clip_hl_2 & curates order -> clip_hl_2 moves first, then restores automatic
  setMockCurrentUser(CREATOR_USER);
  await highlightsMod.toggleHighlightPinClip(vid, 'clip_hl_2');
  const pinnedBoard = await highlightsMod.getHighlightLeaderboard(vid, { maxReachedSec: 120 });
  assert.equal(pinnedBoard.entries[0].clip.id, 'clip_hl_2');
  assert.equal(pinnedBoard.entries[0].isPinned, true);
  assert.equal(pinnedBoard.entries[0].sourceMode, 'curated');

  await highlightsMod.saveHighlightConfig(vid, {
    mode: 'curated',
    curatedClipIds: ['clip_hl_2', 'clip_hl_1'],
  });
  const curatedBoard = await highlightsMod.getHighlightLeaderboard(vid, { maxReachedSec: 120 });
  assert.equal(curatedBoard.config.mode, 'curated');

  await highlightsMod.restoreAutomaticHighlights(vid);
  const autoBoard = await highlightsMod.getHighlightLeaderboard(vid, { maxReachedSec: 120 });
  assert.equal(autoBoard.config.mode, 'auto');
});

// =========================================================================
// FEATURE 15 — UPLOAD PRE-FLIGHT QA
// =========================================================================

test('Feature 15: Pre-Flight QA checks, critical-only gate, private draft exemption, warning ack, stale invalidation & cancellation', async () => {
  setMockCurrentUser(CREATOR_USER);
  const vid = makeSampleVideo('vid_pf_1');
  await dataService.setDocument('videos', vid.id, vid);

  // 1. Subtitle analysis: corrupt, overlap, fast CPS, out of range
  const brokenSubFindings = preflightMod.analyzeSubtitleTrackQa({
    trackId: 't_broken',
    label: 'Broken Sub',
    language: 'id',
    rawContent: 'WEBVTT\n\njust random broken text',
    videoDurationSec: 60,
  });
  assert.equal(brokenSubFindings.some((f) => f.severity === 'critical'), true);

  const warningSubFindings = preflightMod.analyzeSubtitleTrackQa({
    trackId: 't_warn',
    label: 'Fast & Overlapping Sub',
    language: 'id',
    rawContent: [
      'WEBVTT',
      '',
      '00:00:01.000 --> 00:00:02.000',
      'Ini adalah kalimat dialog yang sangat panjang sekali untuk satu detik saja.',
      '',
      '00:00:01.500 --> 00:00:04.000',
      'Teks kedua overlap',
      '',
      '00:01:05.000 --> 00:01:10.000',
      'Melebihi durasi',
    ].join('\n'),
    videoDurationSec: 60,
  });
  assert.equal(warningSubFindings.some((f) => f.id.includes('overlap')), true);
  assert.equal(warningSubFindings.some((f) => f.id.includes('cps')), true);
  assert.equal(warningSubFindings.some((f) => f.id.includes('range')), true);
  assert.equal(warningSubFindings.some((f) => f.severity === 'critical'), false);

  // 2. Audio PCM QA: loud + clipping + duration mismatch
  const rate = 8000;
  const loudSamples = new Float32Array(rate * 5); // 5 sec
  for (let i = 0; i < loudSamples.length; i += 1) {
    loudSamples[i] = i % 2 === 0 ? 0.995 : -0.995;
  }
  const audioQa = preflightMod.analyzeAudioPcmBuffer({
    samples: loudSamples,
    sampleRate: rate,
    expectedVideoDurationSec: 12,
    assetLabel: 'Audio test',
  });
  assert.equal(audioQa.findings.some((f) => f.id === 'audio_too_loud'), true);
  assert.equal(audioQa.findings.some((f) => f.id === 'audio_clipping'), true);
  assert.equal(audioQa.findings.some((f) => f.id === 'audio_video_duration_mismatch'), true);

  // 3. Luma sampling QA
  const lumaQa = preflightMod.analyzeLumaSamples({
    samples: [
      { timeSec: 1, meanLuma: 4 },
      { timeSec: 5, meanLuma: 6 },
      { timeSec: 10, meanLuma: 120 },
    ],
    assetLabel: 'Video test',
  });
  assert.equal(lumaQa.findings.some((f) => f.id === 'video_dark_frames'), true);

  // 4. Publish Gate: private ALWAYS allowed, critical blocks, warnings require ack, stale invalidates
  const fp1 = preflightMod.computePreflightFingerprint({
    videoId: vid.id,
    videoUrl: vid.videoUrl,
    title: vid.title,
    thumbnailUrl: vid.thumbnailUrl,
    tracks: [],
    isShort: false,
  });

  // Private draft bypasses even when no report exists
  assert.equal(preflightMod.evaluatePublishGate(null, fp1, 'private').allowed, true);
  assert.equal(preflightMod.evaluatePublishGate(null, fp1, 'public').requiresQaRun, true);

  // Save a report with only non-critical warnings
  await dataService.setDocument('preflight_reports', vid.id, {
    id: vid.id,
    videoId: vid.id,
    ownerUid: CREATOR_USER.id,
    fingerprint: fp1,
    status: 'warnings',
    findings: [warningSubFindings[0]],
    metrics: {
      audioLoudnessStatus: 'unsupported',
      videoBlackFrameStatus: 'unsupported',
      durationDeltaStatus: 'unsupported',
      subtitleChecksStatus: 'confirmed',
      thumbnailChecksStatus: 'confirmed',
    },
    acknowledgedWarnings: false,
    analyzedAt: new Date().toISOString(),
  });

  const storedRep = await preflightMod.getPreflightReport(vid.id);
  const unackedGate = preflightMod.evaluatePublishGate(storedRep, fp1, 'public');
  assert.equal(unackedGate.allowed, false);
  assert.equal(unackedGate.needsWarningAck, true);

  const ackedRep = await preflightMod.acknowledgePreflightWarnings(vid.id, fp1);
  assert.equal(preflightMod.evaluatePublishGate(ackedRep, fp1, 'public').allowed, true);

  // Fingerprint changes when title edits -> report marked stale
  const fpEdited = preflightMod.computePreflightFingerprint({
    videoId: vid.id,
    videoUrl: vid.videoUrl,
    title: 'Updated Title After QA',
    thumbnailUrl: vid.thumbnailUrl,
    tracks: [],
    isShort: false,
  });
  const staleGate = preflightMod.evaluatePublishGate(ackedRep, fpEdited, 'public');
  assert.equal(staleGate.allowed, false);
  assert.equal(staleGate.isStale, true);

  // Cancellation cleanly aborts without overwriting stored report
  const abortCtrl = new AbortController();
  abortCtrl.abort();
  const cancelled = await preflightMod.runPreflightQa({
    video: vid,
    tracks: [],
    signal: abortCtrl.signal,
  });
  assert.equal(cancelled.status, 'cancelled');
  const intactReport = await preflightMod.getPreflightReport(vid.id);
  assert.equal(intactReport?.fingerprint, fp1);
});
