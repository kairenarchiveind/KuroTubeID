/**
 * KuroTube Stage 14: End-to-End Service & Domain Tests
 * Covers:
 * 1. Feature 6 — X-Ray Info Cards (CRUD, sorting, active range, Spoiler Guard, URL sanitization, Viewer suggestions & Creator moderation)
 * 2. Feature 7 — Synced Lyrics & Karaoke Mode (LRC, eLRC, VTT parsing, diagnostics, active line/word sync + offset, strict Instrumental track detection)
 * 3. Feature 8 — Reaction Duet (strict allowDuets gating, trim clamp, canvas layout rects, sync timing, attribution metadata, publish rejection when disabled)
 * 4. Feature 9 — Incognito Mode, History Auto-Delete (3m/18m/36m/never) & Private Vault gated behind Stage 13 App Lock PIN + Quick-Hide filtering
 * 5. Feature 10 — Study Mode (vocabulary capture & deduplication, deterministic SM-2 math, dashboard stats, RFC-4180 Anki CSV export)
 *
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage14.test.ts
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
const xrayMod = await import('../xrayService');
const lyricsMod = await import('../lyricsService');
const duetMod = await import('../duetService');
const vaultMod = await import('../privacyVaultService');
const studyMod = await import('../studyService');
const securityMod = await import('../securityService');
const videoMod = await import('../videoService');
const playbackMod = await import('../../hooks/usePlaybackPosition');

const CREATOR_USER: any = {
  id: 'usr_s14_creator',
  username: 'stage14_creator',
  displayName: 'Stage14 Creator',
  email: 's14_creator@kurotube.test',
  emailVerified: true,
  avatarUrl: './KuroCon.png',
  role: 'creator',
  interests: ['anime', 'music'],
  preferences: { language: 'id', theme: 'dark', autoPlay: true, kidsMode: false },
  profiles: [],
  activeProfileId: '',
  termsAcceptedVersion: '1.0',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const VIEWER_USER: any = {
  id: 'usr_s14_viewer',
  username: 'stage14_viewer',
  displayName: 'Stage14 Viewer',
  email: 's14_viewer@kurotube.test',
  emailVerified: true,
  avatarUrl: './KuroCon.png',
  role: 'viewer',
  interests: ['anime'],
  preferences: { language: 'id', theme: 'dark', autoPlay: true, kidsMode: false },
  profiles: [],
  activeProfileId: '',
  termsAcceptedVersion: '1.0',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

let activeTestUser: any = CREATOR_USER;
(authService as any).getCurrentUser = () => activeTestUser;

function setActiveUser(user: any) {
  activeTestUser = user;
}

async function seedStage14Fixtures() {
  const now = new Date().toISOString();
  await dataService.setDocument('users', CREATOR_USER.id, CREATOR_USER);
  await dataService.setDocument('users', VIEWER_USER.id, VIEWER_USER);
  await dataService.setDocument('channels', 'ch_s14_main', {
    id: 'ch_s14_main',
    ownerUid: CREATOR_USER.id,
    title: 'Kuro Lab Stage14',
    handle: '@kurolab14',
    avatarUrl: './KuroCon.png',
    subscribersCount: 12000,
    videosCount: 2,
    createdAt: now,
    updatedAt: now,
  });

  await dataService.setDocument('videos', 'vid_s14_duet_ok', {
    id: 'vid_s14_duet_ok',
    ownerUid: CREATOR_USER.id,
    channelId: 'ch_s14_main',
    channelName: 'Kuro Lab Stage14',
    channelAvatar: './KuroCon.png',
    title: 'Anime OP 240fps Duet Enabled',
    description: 'Video yang mengizinkan Reaction Duet dan Study Mode.',
    type: 'video',
    zone: 'anime',
    category: 'Anime',
    duration: 180,
    viewsCount: 900,
    likesCount: 90,
    dislikesCount: 0,
    commentsCount: 0,
    visibility: 'public',
    moderationStatus: 'approved',
    status: 'ready',
    allowDuets: true,
    isStudyFriendly: true,
    videoUrl: './KuropeningH.mp4',
    thumbnailUrl: './KuroCon.png',
    createdAt: now,
    updatedAt: now,
  });

  await dataService.setDocument('videos', 'vid_s14_duet_off', {
    id: 'vid_s14_duet_off',
    ownerUid: CREATOR_USER.id,
    channelId: 'ch_s14_main',
    channelName: 'Kuro Lab Stage14',
    channelAvatar: './KuroCon.png',
    title: 'Locked Copyright Clip (No Duet)',
    description: 'Video tanpa izin duet.',
    type: 'video',
    zone: 'anime',
    category: 'Anime',
    duration: 120,
    viewsCount: 500,
    likesCount: 10,
    dislikesCount: 0,
    commentsCount: 0,
    visibility: 'public',
    moderationStatus: 'approved',
    status: 'ready',
    allowDuets: false,
    isStudyFriendly: false,
    videoUrl: './KuropeningH.mp4',
    thumbnailUrl: './KuroCon.png',
    createdAt: now,
    updatedAt: now,
  });
}

await seedStage14Fixtures();

test('Feature 6: X-Ray Cards CRUD, chronological sorting, Spoiler Guard, URL sanitization, and community suggestion workflow', async () => {
  setActiveUser(CREATOR_USER);

  assert.equal(xrayMod.sanitizeXRayUrl('javascript:alert(1)'), undefined);
  assert.equal(xrayMod.sanitizeXRayUrl('https://anidb.net/char/1'), 'https://anidb.net/char/1');
  assert.equal(xrayMod.sanitizeXRayUrl('/watch/vid_1'), '/watch/vid_1');

  const lateCard = await xrayMod.upsertXRayCard({
    videoId: 'vid_s14_duet_ok',
    category: 'music_track',
    title: 'Main Insert OST',
    description: 'Lagu sisipan episode klimaks.',
    startSec: 45,
    endSec: 90,
    isSpoiler: true,
    linkUrl: 'https://example.com/ost',
  });
  assert.equal(lateCard.card.status, 'published');

  const earlyCard = await xrayMod.upsertXRayCard({
    videoId: 'vid_s14_duet_ok',
    category: 'character',
    title: 'Kuro Mascot',
    description: 'Tokoh utama seri ini.',
    startSec: 10,
    endSec: 30,
    isSpoiler: false,
  });
  assert.ok(earlyCard.card.id);

  // Verify chronological sorting
  const cards = await xrayMod.getVideoXRayCards('vid_s14_duet_ok');
  assert.equal(cards.length, 2);
  assert.equal(cards[0].title, 'Kuro Mascot');
  assert.equal(cards[1].title, 'Main Insert OST');

  // Verify active timestamp matching
  const at15 = xrayMod.findActiveXRayCards(cards, 15);
  assert.equal(at15.length, 1);
  assert.equal(at15[0].id, earlyCard.card.id);

  const at60 = xrayMod.findActiveXRayCards(cards, 60);
  assert.equal(at60.length, 1);
  assert.equal(at60[0].id, lateCard.card.id);

  // Verify Spoiler Guard evaluation masks tagged spoiler card until manually revealed,
  // and masks ahead-of-progress cards until monotonic watch progress reaches them
  const balSettings = {
    enabled: true,
    strictness: 'balanced' as const,
    revealAllTemporary: false,
    perSeriesOverrides: {},
  };
  const spoilerHidden = xrayMod.evaluateXRayCardSpoiler(lateCard.card, {
    settings: balSettings,
    maxReachedSec: 12,
  });
  assert.equal(spoilerHidden.shouldConceal, true);
  assert.equal(spoilerHidden.reason, 'tagged_spoiler');

  const spoilerRevealed = xrayMod.evaluateXRayCardSpoiler(lateCard.card, {
    settings: balSettings,
    maxReachedSec: 12,
    isManuallyRevealed: true,
  });
  assert.equal(spoilerRevealed.shouldConceal, false);

  const untaggedAheadCard = await xrayMod.upsertXRayCard({
    videoId: 'vid_s14_duet_ok',
    category: 'location',
    title: 'Sky Citadel Scene',
    description: 'Lokasi babak akhir.',
    startSec: 75,
    endSec: 95,
    isSpoiler: false,
  });
  assert.equal(
    xrayMod.evaluateXRayCardSpoiler(untaggedAheadCard.card, {
      settings: balSettings,
      maxReachedSec: 20,
    }).shouldConceal,
    true
  );
  assert.equal(
    xrayMod.evaluateXRayCardSpoiler(untaggedAheadCard.card, {
      settings: balSettings,
      maxReachedSec: 76,
    }).shouldConceal,
    false
  );

  // Non-owner cannot directly create official X-Ray cards
  setActiveUser(VIEWER_USER);
  await assert.rejects(
    () =>
      xrayMod.upsertXRayCard({
        videoId: 'vid_s14_duet_ok',
        category: 'trivia',
        title: 'Unauthorized Card',
        description: 'Should fail.',
        startSec: 5,
        endSec: 10,
      }),
    /Hanya pemilik video/
  );

  // Viewer CAN submit community suggestion, Creator moderates it
  const suggestion = await xrayMod.submitXRaySuggestion({
    videoId: 'vid_s14_duet_ok',
    category: 'voice_actor',
    title: 'Seiyuu: Sora Takahashi',
    description: 'Mengisi suara protagonis sejak episode 1.',
    startSec: 20,
    endSec: 40,
  });
  assert.equal(suggestion.status, 'pending');

  // Viewer cannot moderate owner's queue
  await assert.rejects(
    () => xrayMod.reviewXRaySuggestion(suggestion.id, 'approve'),
    /Hanya pemilik video/
  );

  setActiveUser(CREATOR_USER);
  const approved = await xrayMod.reviewXRaySuggestion(suggestion.id, 'edit_approve', {
    title: 'CV: Sora Takahashi',
  });
  assert.equal(approved.suggestion.status, 'approved');
  assert.equal(approved.publishedCard?.title, 'CV: Sora Takahashi');
  assert.equal(approved.publishedCard?.contributorUid, VIEWER_USER.id);

  const afterApprove = await xrayMod.getVideoXRayCards('vid_s14_duet_ok');
  assert.equal(afterApprove.length, 4);
});

test('Feature 7: Synced Lyrics LRC/eLRC/VTT parsing, word sync + offset persistence, and strict Instrumental detection', () => {
  // Enhanced LRC with word-level timings & bilingual secondary line via ||
  const elrcRaw = [
    '[ti:Kuro Anthem]',
    '[00:05.00]<00:05.00>Yoru <00:05.50>no <00:06.00>sora || Langit malam',
    '[00:10.00]<00:10.00>Hikari <00:10.80>e || Menuju cahaya',
  ].join('\n');

  const parsedElrc = lyricsMod.parseLyricsContent(elrcRaw, { durationHintSec: 60 });
  assert.equal(parsedElrc.format, 'elrc');
  assert.equal(parsedElrc.hasWordTiming, true);
  assert.equal(parsedElrc.errors.length, 0);
  assert.equal(parsedElrc.lines.length, 2);
  assert.equal(parsedElrc.lines[0].text, 'Yoru no sora');
  assert.equal(parsedElrc.lines[0].secondaryText, 'Langit malam');
  assert.equal(parsedElrc.lines[0].words?.length, 3);

  // Word highlight accuracy at t=5.65 -> second word "no" (index 1)
  const state1 = lyricsMod.findActiveLyricState(parsedElrc.lines, 5.65, 0);
  assert.equal(state1.activeLineIndex, 0);
  assert.equal(state1.activeWordIndex, 1);

  // Offset adjustment +5.0s shifts t=5.2 -> adjusted 10.2 (second line)
  const stateOffset = lyricsMod.findActiveLyricState(parsedElrc.lines, 5.2, 5.0);
  assert.equal(stateOffset.activeLineIndex, 1);

  // Offset persistence & reset
  lyricsMod.setLyricsOffset('vid_s14_duet_ok', 'trk_lyr_1', -2.5);
  assert.equal(lyricsMod.getLyricsOffset('vid_s14_duet_ok', 'trk_lyr_1'), -2.5);
  lyricsMod.resetLyricsOffset('vid_s14_duet_ok', 'trk_lyr_1');
  assert.equal(lyricsMod.getLyricsOffset('vid_s14_duet_ok', 'trk_lyr_1'), 0);

  // VTT parsing with HTML sanitization
  const vttRaw = [
    'WEBVTT',
    '',
    '00:01.000 --> 00:04.000',
    '<00:01.000><b>Hello</b> <00:02.000>world',
    'Halo dunia',
  ].join('\n');
  const parsedVtt = lyricsMod.parseLyricsContent(vttRaw);
  assert.equal(parsedVtt.format, 'vtt');
  assert.equal(parsedVtt.hasWordTiming, true);
  assert.equal(parsedVtt.lines[0].text, 'Hello world');
  assert.equal(parsedVtt.lines[0].secondaryText, 'Halo dunia');

  // Strict Instrumental track detection (no fake fallback)
  const noInst = lyricsMod.findInstrumentalAudioTrack([
    {
      id: 'trk_v',
      videoId: 'v1',
      type: 'audio',
      language: 'ja',
      label: 'Japanese Vocal',
      srcUrl: './a.mp3',
      isDefault: true,
      format: 'mp3',
      createdAt: '',
    },
  ]);
  assert.equal(noInst, null);

  const hasInst = lyricsMod.findInstrumentalAudioTrack([
    {
      id: 'trk_v',
      videoId: 'v1',
      type: 'audio',
      language: 'ja',
      label: 'Japanese Vocal',
      srcUrl: './a.mp3',
      isDefault: true,
      format: 'mp3',
      createdAt: '',
    },
    {
      id: 'trk_i',
      videoId: 'v1',
      type: 'audio',
      language: 'und',
      label: 'Instrumental Off-Vocal',
      srcUrl: './inst.mp3',
      isDefault: false,
      isInstrumental: true,
      format: 'mp3',
      createdAt: '',
    },
  ]);
  assert.equal(hasInst?.id, 'trk_i');
});

test('Feature 8: Reaction Duet strict creator permission gating, layout rects, trim clamp, sync math & attribution publish', async () => {
  setActiveUser(VIEWER_USER);

  const vidOk = await dataService.getDocument<any>('videos', 'vid_s14_duet_ok');
  const vidOff = await dataService.getDocument<any>('videos', 'vid_s14_duet_off');

  assert.equal(duetMod.canDuetVideo(vidOk), true);
  assert.equal(duetMod.canDuetVideo(vidOff), false);
  assert.equal(duetMod.canDuetVideo({ ...vidOk, visibility: 'private' }), false);

  // Canvas layout rect math
  const sbs = duetMod.computeDuetLayoutRects('side_by_side', 1280, 720);
  assert.equal(sbs.original.width + sbs.reaction.width, 1280);
  assert.equal(sbs.reaction.x, 640);

  const pip = duetMod.computeDuetLayoutRects('pip', 1280, 720);
  assert.ok(pip.reaction.width < pip.original.width);

  const vert = duetMod.computeDuetLayoutRects('vertical', 720, 1280);
  assert.equal(vert.original.height + vert.reaction.height, 1280);
  assert.equal(vert.reaction.y, 640);

  // Trim & sync offset calculation
  const trimmed = duetMod.clampDuetTrim(-5, 99, 25);
  assert.deepEqual(trimmed, { trimStartSec: 0, trimEndSec: 25, durationSec: 25 });
  assert.equal(duetMod.computeDuetSyncTargetTime(10, -250, 2), 11.75);

  const dummyBlob = new Blob(['webm-mock-bytes'], { type: 'video/webm' });

  // Attempt to publish duet for video with allowDuets=false MUST throw at service layer
  await assert.rejects(
    () =>
      duetMod.publishReactionDuet({
        originalVideoId: 'vid_s14_duet_off',
        title: 'Illegal Duet',
        recordedBlob: dummyBlob,
        layout: 'side_by_side',
        syncOffsetMs: 0,
        trimStartSec: 0,
        trimEndSec: 10,
        totalDurationSec: 10,
      }),
    /menonaktifkan izin Reaction Duet/
  );

  // Allowed video publishes with duetSource attribution
  const published = await duetMod.publishReactionDuet({
    originalVideoId: 'vid_s14_duet_ok',
    title: 'My Reaction Duet!',
    recordedBlob: dummyBlob,
    layout: 'vertical',
    syncOffsetMs: -80,
    trimStartSec: 1,
    trimEndSec: 11,
    totalDurationSec: 12,
  });
  assert.equal(published.type, 'short');
  assert.equal(published.duetSource?.originalVideoId, 'vid_s14_duet_ok');
  assert.equal(published.duetSource?.originalChannelName, 'Kuro Lab Stage14');
  assert.equal(published.duetSource?.syncOffsetMs, -80);
});

test('Feature 9: Incognito Mode suppression, History Auto-Delete pruning, and Private Vault gated behind App Lock PIN', async () => {
  setActiveUser(VIEWER_USER);
  vaultMod.exitIncognito();

  // 1. Verify normal history & search write when NOT incognito
  await videoMod.recordVideoView('vid_s14_duet_ok', { progressSeconds: 20, durationSeconds: 180 });
  await videoMod.addSearchHistory('normal_query_stage14');
  playbackMod.savePlaybackPositionRecord('vid_s14_duet_ok', 42, 180);
  assert.ok(playbackMod.getSavedPlaybackPosition('vid_s14_duet_ok'));

  // 2. Enable Incognito Mode -> suppress history, search history, and playback positions
  vaultMod.enterIncognito();
  assert.equal(vaultMod.isIncognitoActive(), true);

  await videoMod.recordVideoView('vid_s14_duet_off', { progressSeconds: 30, durationSeconds: 120 });
  await videoMod.addSearchHistory('secret_incognito_query');
  const savedWhileIncognito = playbackMod.savePlaybackPositionRecord('vid_s14_duet_off', 55, 120);
  assert.equal(savedWhileIncognito, null);
  assert.equal(playbackMod.getSavedPlaybackPosition('vid_s14_duet_off'), null);

  const viewerSearches = await videoMod.getSearchHistory(VIEWER_USER.id);
  assert.equal(viewerSearches.some((s) => s.query === 'secret_incognito_query'), false);
  assert.equal(viewerSearches.some((s) => s.query === 'normal_query_stage14'), true);

  vaultMod.exitIncognito();
  assert.equal(vaultMod.isIncognitoActive(), false);

  // 3. History Auto-Delete pruning (3m cutoff)
  const nowMs = Date.UTC(2026, 10, 25, 12, 0, 0);
  const oldIso = new Date(nowMs - 120 * 24 * 60 * 60 * 1000).toISOString(); // 120 days ago (>90d)
  const recentIso = new Date(nowMs - 10 * 24 * 60 * 60 * 1000).toISOString(); // 10 days ago

  await dataService.setDocument('history', `${VIEWER_USER.id}_old_vid`, {
    id: `${VIEWER_USER.id}_old_vid`,
    uid: VIEWER_USER.id,
    videoId: 'old_vid',
    watchedAt: oldIso,
    progressSeconds: 10,
  });
  await dataService.setDocument('history', `${VIEWER_USER.id}_recent_vid`, {
    id: `${VIEWER_USER.id}_recent_vid`,
    uid: VIEWER_USER.id,
    videoId: 'recent_vid',
    watchedAt: recentIso,
    progressSeconds: 20,
  });

  vaultMod.setHistoryAutoDeletePeriod('3m', VIEWER_USER.id);
  assert.equal(vaultMod.getHistoryAutoDeletePeriod(VIEWER_USER.id), '3m');

  const purgeRes = await vaultMod.purgeExpiredHistoryNow({ nowMs, uid: VIEWER_USER.id });
  assert.ok(purgeRes.deletedHistory >= 1);
  assert.equal(await dataService.getDocument('history', `${VIEWER_USER.id}_old_vid`), null);
  assert.ok(await dataService.getDocument('history', `${VIEWER_USER.id}_recent_vid`));

  // 4. Private Vault gated on Stage 13 App Lock PIN & Quick-Hide feed suppression
  const noPinStatus = await vaultMod.getVaultLockStatus();
  assert.equal(noPinStatus.hasPinConfigured, false);
  assert.equal(noPinStatus.isUnlocked, false);

  // Configure Stage 13 App Lock PIN ("2468")
  await securityMod.enableOrUpdateAppLockPin('2468', 5, true);
  vaultMod.lockVaultSession(false);

  const lockedStatus = await vaultMod.getVaultLockStatus();
  assert.equal(lockedStatus.hasPinConfigured, true);
  assert.equal(lockedStatus.isUnlocked, false);

  // Wrong PIN rejected
  const wrongOk = await vaultMod.verifyVaultAccessWithPin('0000');
  assert.equal(wrongOk, false);
  assert.equal((await vaultMod.getVaultLockStatus()).isUnlocked, false);

  // Correct Stage 13 PIN unlocks Vault
  const rightOk = await vaultMod.verifyVaultAccessWithPin('2468');
  assert.equal(rightOk, true);
  assert.equal((await vaultMod.getVaultLockStatus()).isUnlocked, true);

  // Add video & playlist to vault and verify quick-hide hides them everywhere except includeVaultHidden
  await vaultMod.setVaultQuickHide(true);
  await vaultMod.addVideoToVault('vid_s14_duet_off');

  const pl = await videoMod.createPlaylist('Secret Watchlist', 'private');
  await vaultMod.addPlaylistToVault(pl.id);

  assert.equal(vaultMod.isVideoHiddenByVaultSync('vid_s14_duet_off'), true);
  assert.equal(vaultMod.isPlaylistHiddenByVaultSync(pl.id), true);

  const publicVidsFiltered = await videoMod.getPublicVideoDocs();
  assert.equal(publicVidsFiltered.some((v) => v.id === 'vid_s14_duet_off'), false);

  const publicVidsAll = await videoMod.getPublicVideoDocs({ includeVaultHidden: true });
  assert.equal(publicVidsAll.some((v) => v.id === 'vid_s14_duet_off'), true);

  const playlistsFiltered = await videoMod.getUserPlaylists(VIEWER_USER.id);
  assert.equal(playlistsFiltered.some((p) => p.id === pl.id), false);

  const playlistsIncluded = await videoMod.getUserPlaylists(VIEWER_USER.id, { includeVaultHidden: true });
  assert.equal(playlistsIncluded.some((p) => p.id === pl.id), true);

  // Auto-lock clears vault session
  vaultMod.lockVaultSession(false);
  assert.equal((await vaultMod.getVaultLockStatus()).isUnlocked, false);
});

test('Feature 10: Study Mode vocabulary deduplication, deterministic SM-2 intervals, and RFC-4180 Anki CSV export', async () => {
  setActiveUser(VIEWER_USER);

  // 1. Capture new word + verify duplicate prevention on same normalized word + language
  const first = await studyMod.captureVocabularyEntry({
    word: '  Sekai ',
    reading: 'せかい',
    meaning: 'Dunia, "alam semesta"',
    contextLine: 'Kono sekai wa, utsukushii!',
    language: 'ja',
    videoId: 'vid_s14_duet_ok',
    videoTitle: 'Anime OP 240fps Duet Enabled',
    timestampSec: 42.3,
    lineStartSec: 40,
    lineEndSec: 45,
    tags: ['N4', 'anime'],
  });
  assert.equal(first.deduplicated, false);
  assert.equal(first.entry.word, 'Sekai');
  assert.equal(first.card.repetitions, 0);
  assert.equal(first.card.easeFactor, 2.5);

  const dup = await studyMod.captureVocabularyEntry({
    word: 'sekai',
    meaning: 'Dunia',
    contextLine: 'Atarashii sekai e',
    language: 'ja',
    videoId: 'vid_s14_duet_ok',
    videoTitle: 'Anime OP 240fps Duet Enabled',
    timestampSec: 65,
    tags: ['vocab'],
  });
  assert.equal(dup.deduplicated, true);
  assert.equal(dup.entry.id, first.entry.id);

  const allEntries = await studyMod.listVocabularyEntries(VIEWER_USER.id);
  assert.equal(allEntries.length, 1);

  // 2. Deterministic SM-2 transitions
  const baseMs = Date.UTC(2026, 10, 25, 0, 0, 0);
  // First review q=4 (Good) -> rep 1, interval 1 day, EF=2.5
  const r1 = await studyMod.reviewStudyCard(first.card.id, 4, baseMs);
  assert.equal(r1.repetitions, 1);
  assert.equal(r1.intervalDays, 1);
  assert.equal(r1.easeFactor, 2.5);

  // Second review q=5 (Easy) -> rep 2, interval 6 days, EF=2.6
  const r2 = await studyMod.reviewStudyCard(first.card.id, 5, baseMs + 86400_000);
  assert.equal(r2.repetitions, 2);
  assert.equal(r2.intervalDays, 6);
  assert.equal(r2.easeFactor, 2.6);

  // Third review q=4 -> rep 3, interval = round(6 * 2.6) = 16 days (mastered threshold >=3 reps & >=14d)
  const r3 = await studyMod.reviewStudyCard(first.card.id, 4, baseMs + 7 * 86400_000);
  assert.equal(r3.repetitions, 3);
  assert.equal(r3.intervalDays, 16);

  // Blackout q=0 resets repetitions to 0 & interval to 1 day while dropping EF
  const resetState = studyMod.calculateSm2NextState(r3, 0, baseMs + 23 * 86400_000);
  assert.equal(resetState.repetitions, 0);
  assert.equal(resetState.intervalDays, 1);
  assert.ok(resetState.easeFactor < r3.easeFactor);
  assert.ok(resetState.easeFactor >= 1.3);

  const stats = studyMod.computeStudyStats([r3], baseMs + 7 * 86400_000);
  assert.equal(stats.totalCards, 1);
  assert.equal(stats.masteredCount, 1);
  assert.equal(stats.reviewedToday, 1);

  // 3. RFC-4180 Anki CSV Export check
  assert.equal(studyMod.escapeCsvCell('hello'), 'hello');
  assert.equal(studyMod.escapeCsvCell('a, "b"\nc'), '"a, ""b""\nc"');

  const updatedEntries = await studyMod.listVocabularyEntries(VIEWER_USER.id);
  const updatedCards = await studyMod.listStudyCards(VIEWER_USER.id);
  const csv = studyMod.buildAnkiCsvContent(updatedEntries, updatedCards);
  assert.ok(csv.startsWith('\uFEFFFront,Back,Reading,Context,VideoTitle,Timestamp,SourceRoute,Language,Tags,Repetitions,IntervalDays,EaseFactor,DueDate\r\n'));
  assert.ok(csv.includes('"/watch/vid_s14_duet_ok?t=65"') === false); // no comma/quote so unquoted route
  assert.ok(csv.includes('/watch/vid_s14_duet_ok?t=65'));
  assert.ok(csv.includes('せかい'));
});
