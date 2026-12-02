/**
 * KuroTube Stage 11: Animation Platform Expansion End-to-End Integration & Security Tests
 * Covers all 5 features with two real user accounts (Creator vs Viewer), negative permissions,
 * idempotent rewards, rate-limiting, duplicate reminder prevention, and .ics export.
 *
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage11Expansion.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';

function installBrowserTestShims(): Map<string, Map<string, any>> {
  const stores = new Map<string, Map<string, any>>();
  const lsMap = new Map<string, string>();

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

  const fakeLocalStorage = {
    get length() {
      return lsMap.size;
    },
    key: (idx: number) => Array.from(lsMap.keys())[idx] ?? null,
    getItem: (k: string) => (lsMap.has(k) ? lsMap.get(k)! : null),
    setItem: (k: string, v: string) => {
      lsMap.set(k, String(v));
    },
    removeItem: (k: string) => {
      lsMap.delete(k);
    },
    clear: () => {
      lsMap.clear();
    },
  };

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    dispatchEvent: () => true,
  };
  (globalThis as any).CustomEvent = class CustomEvent<T = any> {
    type: string;
    detail?: T;
    constructor(type: string, init?: { detail?: T }) {
      this.type = type;
      this.detail = init?.detail;
    }
  };

  return stores;
}

const memStores = installBrowserTestShims();

const { authService, dataService, pushService } = await import('../index');
const seriesMod = await import('../seriesService');
const contribMod = await import('../contributionService');
const interactiveMod = await import('../interactiveService');
const reactionMod = await import('../timelineReactionService');
const gamServerMod = await import('../gamificationServer');

const CREATOR_USER: any = {
  id: 'usr_s11_creator',
  username: 'studio_azure',
  displayName: 'Studio Azure',
  email: 'creator@kurotube.test',
  emailVerified: true,
  avatarUrl: './KuroCon.png',
  role: 'creator',
  interests: ['anime'],
  preferences: { language: 'id', theme: 'dark', autoPlay: true, kidsMode: false },
  profiles: [],
  activeProfileId: '',
  termsAcceptedVersion: '1.0',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const VIEWER_USER: any = {
  id: 'usr_s11_viewer',
  username: 'ani_viewer',
  displayName: 'Ani Viewer',
  email: 'viewer@kurotube.test',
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

async function seedBaseCreatorVideos() {
  const now = new Date().toISOString();
  await dataService.setDocument('users', CREATOR_USER.id, CREATOR_USER);
  await dataService.setDocument('users', VIEWER_USER.id, VIEWER_USER);
  await dataService.setDocument('channels', 'ch_s11_creator', {
    id: 'ch_s11_creator',
    ownerUid: CREATOR_USER.id,
    title: 'Studio Azure Official',
    handle: '@studio_azure',
    avatarUrl: './KuroCon.png',
    subscribersCount: 5000,
    videosCount: 3,
    createdAt: now,
    updatedAt: now,
  });

  const vids = [
    { id: 'vid_s11_ep1', title: 'Episode 1: Kebangkitan', durationSec: 120 },
    { id: 'vid_s11_ep2', title: 'Episode 2: Gerbang Langit', durationSec: 150 },
    { id: 'vid_s11_ep3', title: 'Season 2 Ep 1: Badai Biru', durationSec: 180 },
  ];
  for (const v of vids) {
    await dataService.setDocument('videos', v.id, {
      id: v.id,
      ownerUid: CREATOR_USER.id,
      channelId: 'ch_s11_creator',
      channelName: 'Studio Azure Official',
      channelAvatar: './KuroCon.png',
      title: v.title,
      description: 'Deskripsi episode uji coba Stage 11.',
      type: 'video',
      zone: 'anime',
      duration: v.durationSec,
      durationSec: v.durationSec,
      viewsCount: 250,
      likesCount: 25,
      dislikesCount: 0,
      commentsCount: 0,
      visibility: 'public',
      status: 'published',
      videoUrl: './KuropeningH.mp4',
      thumbnailUrl: './KuroCon.png',
      createdAt: now,
      updatedAt: now,
    });
  }

  // Original creator track that MUST stay intact when community contributions are approved
  await dataService.setDocument('tracks', 'trk_orig_ja', {
    id: 'trk_orig_ja',
    videoId: 'vid_s11_ep1',
    type: 'audio',
    language: 'ja',
    label: 'Japanese (Original Studio)',
    srcUrl: './KuropeningH.mp4',
    isDefault: true,
    format: 'mp4',
    createdAt: now,
  });
}

await seedBaseCreatorVideos();

test('Feature 1: Series & Seasons Hub CRUD, Permissions, Rating, Isolated Discussion, 90% Auto-Watched & Cross-Season Next Ep', async () => {
  setActiveUser(CREATOR_USER);
  const series = await seriesMod.createOrUpdateSeries({
    title: 'Chronicles of Kuro',
    synopsis: 'Kisah petualangan melintasi batas bintang.',
    coverUrl: './KuroCon.png',
    tags: ['Anime', 'Sci-Fi'],
    zone: 'anime',
    status: 'ongoing',
  });
  assert.equal(series.ownerUid, CREATOR_USER.id);

  // Also create an unfollowed series to ensure .ics only exports followed ones later
  const otherSeries = await seriesMod.createOrUpdateSeries({
    title: 'Unfollowed Fantasy',
    synopsis: 'Serial lain yang tidak diikuti.',
    coverUrl: './KuroCon.png',
    zone: 'anime',
  });

  const s1 = await seriesMod.createOrUpdateSeason({
    seriesId: series.id,
    seasonNumber: 1,
    title: 'Season 1: Genesis',
  });
  const s2 = await seriesMod.createOrUpdateSeason({
    seriesId: series.id,
    seasonNumber: 2,
    title: 'Season 2: Horizon',
  });

  const ep1 = await seriesMod.createOrUpdateEpisode({
    seriesId: series.id,
    seasonId: s1.id,
    episodeNumber: 1,
    title: 'Fajar Pertama',
    videoId: 'vid_s11_ep1',
  });
  const ep2 = await seriesMod.createOrUpdateEpisode({
    seriesId: series.id,
    seasonId: s1.id,
    episodeNumber: 2,
    title: 'Gerbang Langit',
    videoId: 'vid_s11_ep2',
  });
  const ep3 = await seriesMod.createOrUpdateEpisode({
    seriesId: series.id,
    seasonId: s2.id,
    episodeNumber: 1,
    title: 'Badai Biru (S2)',
    videoId: 'vid_s11_ep3',
  });

  // Negative check: Viewer cannot edit or delete Creator's series
  setActiveUser(VIEWER_USER);
  await assert.rejects(
    () => seriesMod.createOrUpdateSeries({ id: series.id, title: 'Hacked Title', synopsis: 'x', coverUrl: 'x' }),
    /kreator atau admin/i
  );
  await assert.rejects(() => seriesMod.deleteSeries(series.id), /kreator atau admin/i);

  // Viewer follows, sets watchlist status, rates, and posts isolated series discussion
  const followRes = await seriesMod.toggleFollowSeries(series.id);
  assert.equal(followRes.following, true);
  assert.equal(followRes.followersCount, 1);

  await seriesMod.setWatchlistStatus(series.id, 'watching');
  const watchlist = await seriesMod.getUserWatchlist(VIEWER_USER.id);
  assert.equal(watchlist.length, 1);
  assert.equal(watchlist[0].entry.status, 'watching');

  const rated = await seriesMod.submitSeriesRating(series.id, 9);
  assert.equal(rated.ratingAvg, 9);
  assert.equal(rated.ratingCount, 1);

  await seriesMod.addSeriesDiscussionComment(series.id, 'Diskusi tingkat serial: pacing mantap!');
  const seriesDiscussion = await seriesMod.getSeriesDiscussion(series.id);
  assert.equal(seriesDiscussion.length, 1);
  assert.equal(seriesDiscussion[0].videoId, `series:${series.id}`);

  // Verify video comments on episode 1 stay isolated from series discussion
  const allComments = Array.from(memStores.get('comments')?.values() || []);
  const ep1Comments = allComments.filter((c: any) => c.videoId === 'vid_s11_ep1');
  assert.equal(ep1Comments.length, 0);

  // Sync progress < 90% -> watched false; >= 90% -> auto-watched true!
  const progUnder = await seriesMod.syncEpisodePlaybackProgress({
    videoId: 'vid_s11_ep1',
    currentTimeSec: 100,
    durationSec: 120, // 83.3%
  });
  assert.equal(progUnder?.watched, false);

  const prog92 = await seriesMod.syncEpisodePlaybackProgress({
    videoId: 'vid_s11_ep1',
    currentTimeSec: 111,
    durationSec: 120, // 92.5%
  });
  assert.equal(prog92?.watched, true);

  // Continue Next Episode prompt on Home should point to Ep 2 (next unwatched)
  const cont = await seriesMod.getContinueNextEpisodeForUser(VIEWER_USER.id);
  assert.ok(cont);
  assert.equal(cont!.episode.id, ep2.id);
  assert.equal(cont!.watchedCount, 1);
  assert.equal(cont!.totalEpisodes, 3);

  // Cross-season resolution: finishing Season 1 Ep 2 should resolve Season 2 Ep 1!
  const nextCrossSeason = await seriesMod.resolveNextSeriesEpisode('vid_s11_ep2');
  assert.equal(nextCrossSeason.nextEpisode?.id, ep3.id);

  // Save unused var assertion cleanly
  assert.ok(ep1.id && otherSeries.id);
});

test('Feature 2: Release Calendar Local Schedule, Duplicate-Safe Due Reminders & RFC 5545 .ICS Export', async () => {
  setActiveUser(CREATOR_USER);
  const allSeries = await seriesMod.listSeries({ ownerUid: CREATOR_USER.id });
  const followedSer = allSeries.find((s) => s.title === 'Chronicles of Kuro')!;
  const unfollowedSer = allSeries.find((s) => s.title === 'Unfollowed Fantasy')!;

  const dueIso = new Date(Date.now() - 2 * 60 * 1000).toISOString(); // 2 mins ago (due for reminder)
  const upcomingIso = new Date(Date.now() + 24 * 3600 * 1000).toISOString();

  const schedFollowed = await seriesMod.saveReleaseScheduleEntry({
    seriesId: followedSer.id,
    episodeNumber: 4,
    episodeTitle: 'Duel di Orbit',
    releaseAtIso: dueIso,
    videoId: 'vid_s11_ep1',
  });
  await seriesMod.saveReleaseScheduleEntry({
    seriesId: unfollowedSer.id,
    episodeNumber: 2,
    episodeTitle: 'Babak Tersembunyi',
    releaseAtIso: upcomingIso,
  });

  setActiveUser(VIEWER_USER);
  const weekly = await seriesMod.getWeeklySchedule({ language: 'id' });
  const matchedItem = weekly.items.find((i) => i.schedule.id === schedFollowed.id);
  assert.ok(matchedItem);
  assert.equal(matchedItem!.isToday, true);

  const remState = await seriesMod.toggleEpisodeReminder(schedFollowed.id);
  assert.equal(remState, true);

  let pushCalls = 0;
  const origPush = pushService.sendNotification;
  (pushService as any).sendNotification = () => {
    pushCalls += 1;
    return null;
  };

  try {
    // First sweep -> 1 notification sent + DB record
    const sentFirst = await seriesMod.processDueEpisodeReminders(VIEWER_USER.id);
    assert.equal(sentFirst.length, 1);
    assert.equal(pushCalls, 1);

    // Second sweep -> strictly 0 duplicates!
    const sentSecond = await seriesMod.processDueEpisodeReminders(VIEWER_USER.id);
    assert.equal(sentSecond.length, 0);
    assert.equal(pushCalls, 1);

    const expectedNotifId = `notif_rel_${VIEWER_USER.id}_${schedFollowed.id}`;
    const notifs = Array.from(memStores.get('notifications')?.values() || []).filter(
      (n: any) => n.id === expectedNotifId
    );
    assert.equal(notifs.length, 1);
  } finally {
    (pushService as any).sendNotification = origPush;
  }

  // .ics export should contain followed series event and NOT unfollowed series event
  const ics = await seriesMod.exportFollowedSeriesIcs(VIEWER_USER.id);
  assert.equal(ics.includes('BEGIN:VCALENDAR'), true);
  assert.equal(ics.includes('END:VCALENDAR'), true);
  assert.equal(ics.includes('Chronicles of Kuro'), true);
  assert.equal(ics.includes('Unfollowed Fantasy'), false);
});

test('Feature 3: Community Contributions, Duplicate Request Guard, Idempotent +50 EXP / +30 Coins, Versions, Moderation & Disabling', async () => {
  setActiveUser(VIEWER_USER);

  // Create request + reject duplicate open request
  const req = await contribMod.createContributionRequest({
    videoId: 'vid_s11_ep1',
    type: 'subtitle',
    language: 'id',
    note: 'Butuh sub Indonesia lengkap!',
  });
  await assert.rejects(
    () =>
      contribMod.createContributionRequest({
        videoId: 'vid_s11_ep1',
        type: 'subtitle',
        language: 'id',
      }),
    /sudah ada/i
  );

  // Upvote toggle & Claim / Unclaim / Re-claim
  const upvoted = await contribMod.toggleRequestUpvote(req.id);
  assert.equal(upvoted.upvotes, 0); // viewer toggled off their initial self-upvote
  const reUpvoted = await contribMod.toggleRequestUpvote(req.id);
  assert.equal(reUpvoted.upvotes, 1);

  const claimed = await contribMod.claimContributionRequest(req.id);
  assert.equal(claimed.status, 'claimed');
  assert.equal(claimed.claimedByUid, VIEWER_USER.id);

  // Submit SRT subtitle -> converted & normalized to VTT
  const srtContent = '1\n00:00:01,000 --> 00:00:04,000\nSelamat datang di KuroTube Stage 11!\n';
  const subV1 = await contribMod.submitTrackContribution({
    videoId: 'vid_s11_ep1',
    type: 'subtitle',
    language: 'id',
    label: 'Bahasa Indonesia Fansub',
    fileName: 'ep1_id.srt',
    blob: new Blob([srtContent], { type: 'text/plain' }),
    requestId: req.id,
  });
  assert.equal(subV1.status, 'pending');
  assert.equal(subV1.version, 1);
  assert.equal(subV1.rawText?.includes('WEBVTT'), true);

  // Also submit a bad audio dub to test Creator rejection with reason
  const subReject = await contribMod.submitTrackContribution({
    videoId: 'vid_s11_ep1',
    type: 'audio',
    language: 'en',
    label: 'English Rough Dub',
    fileName: 'dub_en.mp3',
    blob: new Blob(['fake-audio-bytes'], { type: 'audio/mpeg' }),
  });

  // Negative check: Viewer cannot approve or reject contributions
  await assert.rejects(
    () => contribMod.reviewContributionSubmission({ submissionId: subV1.id, decision: 'approved' }),
    /pemilik video/i
  );

  // Switch to Creator and approve v1
  setActiveUser(CREATOR_USER);
  const queue = await contribMod.getCreatorContributionQueue(CREATOR_USER.id);
  assert.equal(queue.some((q) => q.id === subV1.id), true);

  const approvedV1 = await contribMod.reviewContributionSubmission({
    submissionId: subV1.id,
    decision: 'approved',
  });
  assert.equal(approvedV1.status, 'approved');
  assert.ok(approvedV1.approvedTrackId);

  // Original studio track must remain intact alongside community track
  const origTrack = await dataService.getDocument('tracks', 'trk_orig_ja');
  assert.ok(origTrack);
  const commTrack = await dataService.getDocument<any>('tracks', approvedV1.approvedTrackId!);
  assert.ok(commTrack);
  assert.equal(commTrack.isCommunityContributed, true);
  assert.equal(commTrack.contributorUid, VIEWER_USER.id);
  assert.equal(commTrack.version, 1);

  // Verify request was automatically marked fulfilled
  const fulfilledReq = await dataService.getDocument<any>('contribution_requests', req.id);
  assert.equal(fulfilledReq.status, 'fulfilled');

  // Verify Viewer received +50 EXP, +30 Coins, + ach_contrib_1 badge bonus (+50 EXP, +40 Coins), and replay is strictly blocked
  const viewerState = await gamServerMod.rpcGetFullState(VIEWER_USER);
  assert.ok(viewerState);
  const viewerProfile = viewerState!.profile;
  assert.equal(viewerProfile.exp >= 100, true);
  assert.equal(viewerProfile.virtualCoins >= 70, true);
  assert.equal(
    viewerState!.unlockedAchievements.some((a) => a.achievementId === 'ach_contrib_1'),
    true
  );

  // Re-running approval or direct replay RPC with same targetId yields 0 extra EXP/Coins
  await contribMod.reviewContributionSubmission({ submissionId: subV1.id, decision: 'approved' });
  await gamServerMod.rpcRecordAction(CREATOR_USER, {
    action: 'contribution_approved',
    targetId: subV1.id,
    recipientUid: VIEWER_USER.id,
  });
  const profileAfterReplay = await gamServerMod.getOrCreateProfile(VIEWER_USER.id, VIEWER_USER);
  assert.equal(profileAfterReplay.exp, viewerProfile.exp);
  assert.equal(profileAfterReplay.virtualCoins, viewerProfile.virtualCoins);

  // Creator rejects the rough dub with reason
  const rejectedSub = await contribMod.reviewContributionSubmission({
    submissionId: subReject.id,
    decision: 'rejected',
    rejectionReason: 'Noise latar belakang terlalu keras.',
  });
  assert.equal(rejectedSub.status, 'rejected');
  assert.equal(rejectedSub.rejectionReason, 'Noise latar belakang terlalu keras.');

  // Version history: Viewer uploads v2 subtitle for same language & type
  setActiveUser(VIEWER_USER);
  const subV2 = await contribMod.submitTrackContribution({
    videoId: 'vid_s11_ep1',
    type: 'subtitle',
    language: 'id',
    label: 'Bahasa Indonesia Fansub Revisi',
    fileName: 'ep1_id_v2.vtt',
    blob: new Blob(['WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nRevisi akurat.\n'], { type: 'text/vtt' }),
  });
  assert.equal(subV2.version, 2);

  setActiveUser(CREATOR_USER);
  await contribMod.reviewContributionSubmission({ submissionId: subV2.id, decision: 'approved' });
  const history = await contribMod.getTrackVersionHistory('vid_s11_ep1', 'subtitle', 'id');
  assert.equal(history.length, 2);
  assert.equal(history[0].version, 2);
  assert.equal(history[1].version, 1);

  // Viewer reports community track
  setActiveUser(VIEWER_USER);
  await contribMod.reportCommunityTrack(commTrack, 'spam', 'Sinkronisasi salah di menit 1.');
  const reports = Array.from(memStores.get('reports')?.values() || []);
  assert.equal(reports.some((r: any) => r.targetType === 'track' && r.targetId === commTrack.id), true);

  // Creator disables contributions on vid_s11_ep2 -> submissions & requests blocked
  setActiveUser(CREATOR_USER);
  await contribMod.toggleVideoContributionsDisabled('vid_s11_ep2', true);

  setActiveUser(VIEWER_USER);
  await assert.rejects(
    () =>
      contribMod.submitTrackContribution({
        videoId: 'vid_s11_ep2',
        type: 'subtitle',
        language: 'id',
        label: 'Test Blocked',
        fileName: 'blocked.vtt',
        blob: new Blob(['WEBVTT\n\n00:00:01.000 --> 00:00:02.000\nHi\n']),
      }),
    /menonaktifkan/i
  );
  await assert.rejects(
    () => contribMod.createContributionRequest({ videoId: 'vid_s11_ep2', type: 'subtitle', language: 'en' }),
    /dinonaktifkan/i
  );
});

test('Feature 4 & 5: Interactive Branching, Quiz, Analytics, Path Restart, Timeline Reactions & Rate Limiting', async () => {
  setActiveUser(VIEWER_USER);
  // Negative check: Viewer cannot add interactive events on Creator video
  await assert.rejects(
    () =>
      interactiveMod.saveInteractiveEvent({
        videoId: 'vid_s11_ep1',
        type: 'decision',
        timestampSec: 15,
        title: 'Blocked',
        prompt: 'Should fail',
        choices: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B' },
        ],
      }),
    /pemilik video/i
  );

  // Creator adds Decision Point + Quiz Card
  setActiveUser(CREATOR_USER);
  const decisionEv = await interactiveMod.saveInteractiveEvent({
    videoId: 'vid_s11_ep1',
    type: 'decision',
    timestampSec: 20,
    title: 'Gerbang Portal',
    prompt: 'Pilih jalur portal mana yang akan dimasuki?',
    countdownSec: 10,
    choices: [
      { id: 'c_left', label: 'Portal Kiri', targetTimestampSec: 40 },
      { id: 'c_right', label: 'Portal Kanan', targetVideoId: 'vid_s11_ep2' },
    ],
  });
  const quizEv = await interactiveMod.saveInteractiveEvent({
    videoId: 'vid_s11_ep1',
    type: 'quiz',
    timestampSec: 50,
    title: 'Kuis Lore',
    prompt: 'Apa nama kapal utama Studio Azure?',
    explanation: 'Kapal utama bernama KuroValkyrie.',
    choices: [
      { id: 'q_1', label: 'KuroValkyrie', isCorrect: true },
      { id: 'q_2', label: 'SilverArrow', isCorrect: false },
    ],
  });

  // Viewer plays and chooses both events
  setActiveUser(VIEWER_USER);
  const r1 = await interactiveMod.submitInteractiveResponse({
    videoId: 'vid_s11_ep1',
    eventId: decisionEv.id,
    choiceId: 'c_left',
  });
  assert.equal(r1.path.steps.length, 1);

  const r2 = await interactiveMod.submitInteractiveResponse({
    videoId: 'vid_s11_ep1',
    eventId: quizEv.id,
    choiceId: 'q_1',
  });
  assert.equal(r2.path.steps.length, 2);

  const completedPath = await interactiveMod.markInteractivePathCompleted('vid_s11_ep1');
  assert.equal(completedPath?.completed, true);

  // Real DB Creator Interactive Analytics verification
  setActiveUser(CREATOR_USER);
  const analytics = await interactiveMod.getCreatorInteractiveAnalytics(CREATOR_USER.id, 'vid_s11_ep1');
  assert.equal(analytics.totalResponses, 2);
  assert.equal(analytics.totalPathsCompleted, 1);
  const quizStat = analytics.events.find((e) => e.event.id === quizEv.id)!;
  assert.equal(quizStat.quizAccuracyPercent, 100);
  assert.equal(analytics.topPathSequences.length, 1);

  // Viewer restarts path from step 1 -> clears steps >= step timestamp & returns rewind timestamp
  setActiveUser(VIEWER_USER);
  const restarted = await interactiveMod.restartInteractivePathFromStep('vid_s11_ep1', quizEv.id);
  assert.equal(restarted.path?.steps.length, 1);
  assert.equal(restarted.rewindSec, 49.5);

  // Timeline reactions: send 6 reactions across timeline -> 7th within 10s hits rate limiter!
  for (let i = 0; i < 6; i++) {
    await reactionMod.submitTimelineReaction({
      videoId: 'vid_s11_ep1',
      emoji: i < 4 ? '🔥' : '💖',
      timeSec: 12 + (i % 2),
    });
  }
  await assert.rejects(
    () =>
      reactionMod.submitTimelineReaction({
        videoId: 'vid_s11_ep1',
        emoji: '🔥',
        timeSec: 15,
      }),
    /terlalu cepat/i
  );

  const summary = await reactionMod.getVideoTimelineReactions('vid_s11_ep1', 120);
  assert.equal(summary.reactions.length, 6);
  const peakBucket = summary.buckets.find((b) => b.count === 6);
  assert.ok(peakBucket);
  assert.equal(peakBucket!.topEmoji, '🔥');
  assert.equal(peakBucket!.intensity, 1);

  // Creator disables timeline reactions on ep1 -> next reaction blocked
  setActiveUser(CREATOR_USER);
  await reactionMod.toggleVideoTimelineReactionsDisabled('vid_s11_ep1', true);

  setActiveUser(VIEWER_USER);
  await assert.rejects(
    () =>
      reactionMod.submitTimelineReaction({
        videoId: 'vid_s11_ep1',
        emoji: '😮',
        timeSec: 5,
      }),
    /dinonaktifkan/i
  );
});
