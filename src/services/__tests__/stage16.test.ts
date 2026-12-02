/**
 * KuroTube Stage 16: End-to-End Service & Domain Tests
 * Covers:
 * 1. Feature 16 — Creator API & Webhooks (SHA-256 keys, one-time reveal, rotation, revocation, scopes, rate limits, private-only drafts, SSRF block, HMAC-SHA256 replay protection, retry->dead_letter, usage dashboard)
 * 2. Feature 17 — Embeds & Share Cards (privacy/embed gates, autoplay->muted=1 enforcement, timestamp parsing, oEmbed open-redirect guard, escaped OG/Twitter meta + crawler note, Reed-Solomon QR SVG)
 * 3. Feature 18 — RSS/Atom & OPML Portability (RSS 2.0 + Atom 1.0 exclusion of private/unlisted/scheduled/Vault items, pagination + ETag, XXE/SSRF/limit OPML hardening, preview/duplicate/partial-retry)
 * 4. Feature 19 — Smart Notification Digest (Quiet Hours overnight [start, end) + IANA tz, mute > priority precedence, grouping/dedup, daily/weekly digest + pause/snooze, honest Web Push status)
 * 5. Feature 20 — Advanced Accessibility Tracks (AD search filter, non-cumulative ducking, Sign Language PiP clamping, SDH [SFX]/SPEAKER:/CPS/malformed checks, deduplicated aria-live announcements)
 * 6. Static Policy Checks — Zero keyboard emojis as UI icons in Stage 16 UI files, 4-tab mobile bottom nav preserved
 *
 * Runnable via: ./node_modules/.bin/jiti src/services/__tests__/stage16.test.ts
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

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

  const fakeLocalStorage = makeStorage(lsMap);
  const fakeSessionStorage = makeStorage(ssMap);

  (globalThis as any).localStorage = fakeLocalStorage;
  (globalThis as any).sessionStorage = fakeSessionStorage;
  (globalThis as any).window = {
    indexedDB: fakeIndexedDb,
    localStorage: fakeLocalStorage,
    sessionStorage: fakeSessionStorage,
    location: { origin: 'https://kurotube.app' },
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

const { authService } = await import('../index');
const { idbPut } = await import('../local/indexedDb');
const videoMod = await import('../videoService');
const apiMod = await import('../creatorApiService');
const embedMod = await import('../embedShareService');
const feedMod = await import('../feedPortabilityService');
const notifMod = await import('../notificationDigestService');
const a11yMod = await import('../accessibilityTracksService');
const cryptoMod = await import('../../utils/securityCrypto');
const qrMod = await import('../../utils/qrSvg');
const portabilityMod = await import('../../utils/libraryPortability');

const CREATOR_USER: any = {
  id: 'usr_s16_creator',
  username: 's16_creator',
  displayName: 'Hoshino Atelier S16',
  email: 's16_creator@kurotube.test',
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

const CREATOR_CHANNEL: any = {
  id: 'ch_s16_atelier',
  ownerUid: CREATOR_USER.id,
  title: 'Hoshino Atelier',
  handle: '@hoshino.atelier',
  description: 'Studio animasi & musik.',
  avatarUrl: './KuroCon.png',
  bannerUrl: '',
  subscribersCount: 4200,
  verified: true,
  allowEmbedsDefault: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const SECOND_CHANNEL: any = {
  id: 'ch_s16_sakura',
  ownerUid: 'usr_other_creator',
  title: 'Sakura Soundlab',
  handle: '@sakura.sound',
  description: 'Kanal musik lofi & audio.',
  avatarUrl: './KuroCon.png',
  bannerUrl: '',
  subscribersCount: 1500,
  verified: false,
  allowEmbedsDefault: false,
  createdAt: '2026-01-02T00:00:00.000Z',
  updatedAt: '2026-01-02T00:00:00.000Z',
};

async function seedBaseline(): Promise<void> {
  (authService as any).currentUser = CREATOR_USER;
  await idbPut('channels', CREATOR_CHANNEL);
  await idbPut('channels', SECOND_CHANNEL);

  await idbPut('videos', {
    id: 'vid_s16_public_1',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    channelName: CREATOR_CHANNEL.title,
    channelHandle: CREATOR_CHANNEL.handle,
    channelAvatar: CREATOR_CHANNEL.avatarUrl,
    title: 'Koleksi Animasi Terbuka S16',
    description: 'Video publik dengan "kutipan" & <b>tag</b>.',
    thumbnailUrl: 'https://cdn.example.com/thumb1.jpg',
    videoUrl: 'https://cdn.example.com/video1.mp4',
    duration: 245,
    durationFormatted: '04:05',
    category: 'anime',
    zone: 'anime',
    subCategory: 'animasi',
    tags: ['anime', 'ad'],
    keywords: ['koleksi', 'animasi', 'terbuka', 's16'],
    visibility: 'public',
    moderationStatus: 'approved',
    type: 'video',
    qualities: ['720p', '1080p'],
    maxQuality: '1080p',
    hasHdr: false,
    hasSubtitles: true,
    hasDubbing: true,
    hasAudioDescription: true,
    hasSignLanguage: true,
    hasSdhCaptions: true,
    allowEmbeds: true,
    viewsCount: 950,
    likesCount: 80,
    dislikesCount: 1,
    commentsCount: 12,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-01T10:00:00.000Z',
  });

  await idbPut('videos', {
    id: 'vid_s16_public_2',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    channelName: CREATOR_CHANNEL.title,
    channelHandle: CREATOR_CHANNEL.handle,
    title: 'Behind The Scenes Studio',
    description: 'Di balik layar pembuatan frame.',
    thumbnailUrl: 'https://cdn.example.com/thumb2.jpg',
    videoUrl: 'https://cdn.example.com/video2.mp4',
    duration: 180,
    durationFormatted: '03:00',
    category: 'anime',
    zone: 'anime',
    subCategory: 'bts',
    tags: ['bts'],
    keywords: ['behind', 'scenes', 'studio'],
    visibility: 'public',
    moderationStatus: 'approved',
    type: 'video',
    qualities: ['720p'],
    maxQuality: '720p',
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    allowEmbeds: false, // Explicit disable
    viewsCount: 250,
    likesCount: 20,
    dislikesCount: 0,
    commentsCount: 4,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    createdAt: '2026-05-02T10:00:00.000Z',
    updatedAt: '2026-05-02T10:00:00.000Z',
  });

  await idbPut('videos', {
    id: 'vid_s16_private',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    channelName: CREATOR_CHANNEL.title,
    title: 'Draf Rahasia Private',
    description: 'Tidak boleh bocor ke feed atau embed.',
    thumbnailUrl: '',
    videoUrl: '',
    duration: 90,
    durationFormatted: '01:30',
    category: 'anime',
    zone: 'anime',
    tags: [],
    keywords: ['rahasia'],
    visibility: 'private',
    moderationStatus: 'approved',
    type: 'video',
    qualities: ['720p'],
    maxQuality: '720p',
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    viewsCount: 0,
    likesCount: 0,
    dislikesCount: 0,
    commentsCount: 0,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    createdAt: '2026-05-03T10:00:00.000Z',
    updatedAt: '2026-05-03T10:00:00.000Z',
  });

  await idbPut('videos', {
    id: 'vid_s16_vault_public',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    channelName: CREATOR_CHANNEL.title,
    title: 'Arsip Vault Tersembunyi',
    description: 'Video yang dimasukkan ke Vault privat.',
    thumbnailUrl: '',
    videoUrl: '',
    duration: 120,
    durationFormatted: '02:00',
    category: 'anime',
    zone: 'anime',
    tags: [],
    keywords: ['vault'],
    visibility: 'public',
    moderationStatus: 'approved',
    type: 'video',
    qualities: ['720p'],
    maxQuality: '720p',
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    viewsCount: 0,
    likesCount: 0,
    dislikesCount: 0,
    commentsCount: 0,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    createdAt: '2026-05-04T10:00:00.000Z',
    updatedAt: '2026-05-04T10:00:00.000Z',
  });

  await idbPut('private_vault', {
    id: CREATOR_USER.id,
    uid: CREATOR_USER.id,
    videoIds: ['vid_s16_vault_public'],
    updatedAt: '2026-05-04T10:00:00.000Z',
  });

  await idbPut('tracks', {
    id: 'trk_s16_ad',
    videoId: 'vid_s16_public_1',
    type: 'audio',
    language: 'id-ad',
    label: 'Indonesia AD',
    accessibilityRole: 'audio_description',
    syncOffsetMs: 120,
    filePath: 'https://cdn.example.com/ad_id.mp3',
    createdAt: '2026-05-01T10:00:00.000Z',
  });

  await idbPut('tracks', {
    id: 'trk_s16_sl',
    videoId: 'vid_s16_public_1',
    type: 'video',
    language: 'bisindo',
    label: 'BISINDO',
    accessibilityRole: 'sign_language',
    filePath: 'https://cdn.example.com/sl.mp4',
    createdAt: '2026-05-01T10:00:00.000Z',
  });
}

await seedBaseline();

// =========================================================================
// Feature 16 — Creator API & Webhooks
// =========================================================================

test('Feature 16: API key SHA-256 hashing, one-time reveal, scopes, rate-limit, private-only draft & rotation/revocation', async () => {
  apiMod.clearCreatorApiRateBuckets();

  const created = await apiMod.createCreatorApiKey({
    name: 'Automation Bot',
    scopes: ['channel:read', 'videos:read'],
    rateLimit: { requestsPerMinute: 5, burstLimit: 4 },
    actor: CREATOR_USER,
  });

  assert.ok(created.plaintextKey.startsWith('krt_live_'));
  assert.equal(created.apiKey.keyHashSha256.length, 64);
  assert.notEqual(created.apiKey.keyHashSha256, created.plaintextKey);
  assert.equal((created.apiKey as any).plaintextKey, undefined);

  const listed = await apiMod.listCreatorApiKeys(CREATOR_USER);
  const storedKey = listed.find((k) => k.id === created.apiKey.id)!;
  assert.equal(storedKey.keyHashSha256, created.apiKey.keyHashSha256);
  assert.equal((storedKey as any).plaintextKey, undefined);

  // Allowed GET /v1/channel/stats
  const statsRes = await apiMod.dispatchCreatorApiRequest({
    bearerKey: `Bearer ${created.plaintextKey}`,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_000_000,
  });
  assert.equal(statsRes.status, 200);
  assert.equal(statsRes.body.data.channelId, CREATOR_CHANNEL.id);
  assert.ok(statsRes.headers['X-RateLimit-Remaining'] !== undefined);

  // Paginated GET /v1/videos
  const videosRes = await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'GET',
    path: '/v1/videos',
    query: { limit: 1, cursor: 0 },
    nowMs: 1_770_000_001_000,
  });
  assert.equal(videosRes.status, 200);
  assert.equal(videosRes.body.data.length, 1);
  assert.ok(videosRes.body.pagination.total >= 2);
  assert.ok(videosRes.body.pagination.nextCursor !== null);

  // Missing scope videos:write_draft -> 403
  const forbiddenDraft = await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'POST',
    path: '/v1/videos/drafts',
    body: { title: 'Draft Denied', visibility: 'private' },
    nowMs: 1_770_000_002_000,
  });
  assert.equal(forbiddenDraft.status, 403);
  assert.equal(forbiddenDraft.body.error.code, 'INSUFFICIENT_SCOPE');

  // Key with videos:write_draft enforces private-only & rejects auto-publish
  const writerCreated = await apiMod.createCreatorApiKey({
    name: 'Draft Uploader',
    scopes: ['videos:write_draft'],
    rateLimit: { requestsPerMinute: 10, burstLimit: 10 },
    actor: CREATOR_USER,
  });

  const autoPublishRes = await apiMod.dispatchCreatorApiRequest({
    bearerKey: writerCreated.plaintextKey,
    method: 'POST',
    path: '/v1/videos/drafts',
    body: { title: 'Attempt Public', visibility: 'public' },
    nowMs: 1_770_000_003_000,
  });
  assert.equal(autoPublishRes.status, 400);
  assert.equal(autoPublishRes.body.error.code, 'AUTO_PUBLISH_FORBIDDEN');

  const okDraftRes = await apiMod.dispatchCreatorApiRequest({
    bearerKey: writerCreated.plaintextKey,
    method: 'POST',
    path: '/v1/videos/drafts',
    body: { title: 'Episode 99 Rough Cut', zone: 'anime', tags: ['wip'] },
    nowMs: 1_770_000_004_000,
  });
  assert.equal(okDraftRes.status, 201);
  assert.equal(okDraftRes.body.data.visibility, 'private');

  // Rate limit 429 enforcement on first key (rpm=5, already used 3 calls; 4th & 5th succeed, 6th triggers 429)
  await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_005_000,
  });
  await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_005_500,
  });
  const limitedRes = await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_006_000,
  });
  assert.equal(limitedRes.status, 429);
  assert.equal(limitedRes.body.error.code, 'RATE_LIMITED');
  assert.ok(Number(limitedRes.headers['Retry-After']) >= 1);

  // Rotate invalidates old key & issues working new key
  const rotated = await apiMod.rotateCreatorApiKey(created.apiKey.id, CREATOR_USER);
  assert.equal(rotated.previousKey.status, 'rotated');
  assert.notEqual(rotated.plaintextKey, created.plaintextKey);

  const oldAfterRotate = await apiMod.dispatchCreatorApiRequest({
    bearerKey: created.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_070_000,
  });
  assert.equal(oldAfterRotate.status, 401);

  const newAfterRotate = await apiMod.dispatchCreatorApiRequest({
    bearerKey: rotated.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_071_000,
  });
  assert.equal(newAfterRotate.status, 200);

  // Revoke immediately blocks access
  await apiMod.revokeCreatorApiKey(rotated.apiKey.id, CREATOR_USER);
  const afterRevoke = await apiMod.dispatchCreatorApiRequest({
    bearerKey: rotated.plaintextKey,
    method: 'GET',
    path: '/v1/channel/stats',
    nowMs: 1_770_000_072_000,
  });
  assert.equal(afterRevoke.status, 401);
});

test('Feature 16: Webhooks SSRF validation, HMAC-SHA256 replay protection, bounded retries -> dead_letter, secret rotation & usage dashboard', async () => {
  await assert.rejects(
    () =>
      apiMod.createWebhookSubscription({
        name: 'Local SSRF Hook',
        endpointUrl: 'http://127.0.0.1:8080/hook',
        events: ['new_upload'],
        actor: CREATOR_USER,
      }),
    /lokal|privat|SSRF/i
  );

  const { webhook, signingSecret } = await apiMod.createWebhookSubscription({
    name: 'Discord Bridge',
    endpointUrl: 'https://hooks.example.org/kurotube',
    events: ['new_comment', 'new_upload'],
    maxAttempts: 3,
    actor: CREATOR_USER,
  });

  // Successful signed delivery & constant-time HMAC verification
  let capturedHeaders: Record<string, string> = {};
  let capturedBody = '';
  const deliveredList = await apiMod.triggerWebhookEvent({
    eventType: 'new_upload',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    data: { videoId: 'vid_s16_public_1', title: 'Koleksi Animasi Terbuka S16' },
    transport: async ({ body, headers }) => {
      capturedBody = body;
      capturedHeaders = headers;
      return { ok: true, status: 200 };
    },
  });

  assert.equal(deliveredList.length, 1);
  assert.equal(deliveredList[0].status, 'delivered');
  assert.ok(capturedHeaders['X-KuroTube-Signature'].includes('v1='));
  assert.equal(capturedHeaders['X-KuroTube-Event'], 'new_upload');

  const sigCheck = await cryptoMod.verifyWebhookSignatureHeader({
    secret: signingSecret,
    payloadJson: capturedBody,
    signatureHeader: capturedHeaders['X-KuroTube-Signature'],
  });
  assert.equal(sigCheck.valid, true);

  // Replay window protection rejects stale timestamps
  const expiredCheck = await cryptoMod.verifyWebhookSignatureHeader({
    secret: signingSecret,
    payloadJson: capturedBody,
    signatureHeader: capturedHeaders['X-KuroTube-Signature'],
    nowSec: Math.floor(Date.now() / 1000) + 1000,
    toleranceSec: 300,
  });
  assert.equal(expiredCheck.valid, false);

  // Bounded backoff + jitter retries -> dead_letter
  let attemptCounter = 0;
  const deadList = await apiMod.triggerWebhookEvent({
    eventType: 'new_comment',
    channelId: CREATOR_CHANNEL.id,
    ownerUid: CREATOR_USER.id,
    data: { commentId: 'cmt_99' },
    runRetriesImmediately: true,
    transport: async () => {
      attemptCounter += 1;
      return { ok: false, status: 503, error: 'HTTP 503 Upstream unavailable' };
    },
  });
  assert.equal(attemptCounter, 3);
  assert.equal(deadList[0].status, 'dead_letter');
  assert.equal(deadList[0].attemptCount, 3);
  assert.ok(deadList[0].attempts[0].nextBackoffMs! >= 1000);

  // Secret rotation changes signing secret
  const rotatedHook = await apiMod.rotateWebhookSecret(webhook.id, CREATOR_USER);
  assert.notEqual(rotatedHook.signingSecret, signingSecret);

  // Usage dashboard reflects calls & dead-letter deliveries (query with matching window nowMs)
  const dash = await apiMod.getApiUsageDashboard({
    window: '24h',
    actor: CREATOR_USER,
    nowMs: 1_770_000_080_000,
  });
  assert.ok(dash.totalCalls >= 5);
  assert.ok(dash.rateLimitedCalls >= 1);
  const webhookDash = await apiMod.getApiUsageDashboard({
    window: '24h',
    actor: CREATOR_USER,
  });
  assert.ok(webhookDash.webhookStats.delivered >= 1);
  assert.ok(webhookDash.webhookStats.deadLetter >= 1);
});

// =========================================================================
// Feature 17 — Embeds & Share Cards
// =========================================================================

test('Feature 17: Embed privacy gates, autoplay->muted=1 enforcement, timestamps, oEmbed anti-open-redirect, escaped OG meta & QR SVG', async () => {
  // Privacy & embed disable gates
  const privateCheck = embedMod.evaluateEmbedAccess({
    video: { id: 'v1', visibility: 'private', moderationStatus: 'approved', allowEmbeds: true },
    channel: CREATOR_CHANNEL,
  });
  assert.equal(privateCheck.allowed, false);
  assert.equal(privateCheck.code, 'PRIVACY_RESTRICTED');

  const disabledVideoCheck = embedMod.evaluateEmbedAccess({
    video: { id: 'v2', visibility: 'public', moderationStatus: 'approved', allowEmbeds: false },
    channel: CREATOR_CHANNEL,
  });
  assert.equal(disabledVideoCheck.allowed, false);
  assert.equal(disabledVideoCheck.code, 'EMBEDS_DISABLED');

  const disabledChannelCheck = embedMod.evaluateEmbedAccess({
    video: { id: 'v3', visibility: 'public', moderationStatus: 'approved' },
    channel: SECOND_CHANNEL, // allowEmbedsDefault: false
  });
  assert.equal(disabledChannelCheck.allowed, false);

  const vaultCheck = embedMod.evaluateEmbedAccess({
    video: { id: 'v4', visibility: 'public', moderationStatus: 'approved', allowEmbeds: true },
    channel: CREATOR_CHANNEL,
    isInPrivateVault: true,
  });
  assert.equal(vaultCheck.allowed, false);

  // Timestamp & autoplay=1 -> muted=1 invariants
  assert.equal(embedMod.parseTimestampParam('1m30s'), 90);
  assert.equal(embedMod.parseTimestampParam('1h2m3s'), 3723);
  const parsedParams = embedMod.parseEmbedSearchParams('?autoplay=1&muted=0&t=1m30s&sub=id', 500);
  assert.equal(parsedParams.autoplay, true);
  assert.equal(parsedParams.muted, true); // Strictly forced!
  assert.equal(parsedParams.startSec, 90);
  assert.equal(parsedParams.subLang, 'id');

  // oEmbed open-redirect & SSRF guard + disabled video 403
  const openRedirect = await embedMod.handleOEmbedRequest({
    url: 'https://evil-phish.example.com/#/watch/vid_s16_public_1',
  });
  assert.equal(openRedirect.status, 400);

  const disabledOEmbed = await embedMod.handleOEmbedRequest({
    url: 'https://kurotube.app/#/watch/vid_s16_public_2',
  });
  assert.equal(disabledOEmbed.status, 403);

  const validOEmbed = await embedMod.handleOEmbedRequest({
    url: 'https://kurotube.app/#/watch/vid_s16_public_1?t=90',
    baseOrigin: 'https://kurotube.app',
  });
  assert.equal(validOEmbed.status, 200);
  assert.equal((validOEmbed.body as any).version, '1.0');
  assert.ok((validOEmbed.body as any).html.includes('/#/embed/vid_s16_public_1?start=90'));

  // Escaped OG/Twitter meta + honest crawler note
  const metaBundle = await embedMod.generateSocialMetaBundle('vid_s16_public_1', 'https://kurotube.app');
  assert.ok(metaBundle.metaTagsHtml.includes('&quot;kutipan&quot;'));
  assert.ok(metaBundle.metaTagsHtml.includes('&lt;b&gt;tag&lt;/b&gt;'));
  assert.ok(metaBundle.crawlerLimitationNote.toLowerCase().includes('webview') || metaBundle.crawlerLimitationNote.toLowerCase().includes('spa'));

  // Real Reed-Solomon QR SVG
  const qrSvg = qrMod.renderQrSvgString('https://kurotube.app/#/watch/vid_s16_public_1?t=45');
  assert.ok(qrSvg.startsWith('<svg '));
  assert.ok(qrSvg.includes('viewBox="0 0 '));
  assert.ok(qrSvg.includes('<path d="M'));
});

// =========================================================================
// Feature 18 — RSS/Atom & OPML Portability
// =========================================================================

test('Feature 18: RSS 2.0 & Atom 1.0 exclusion of private/Vault items, pagination + ETag, OPML XXE/SSRF/limit & partial retry', async () => {
  // Public playlist & private playlist test
  await idbPut('playlists', {
    id: 'pl_s16_pub',
    ownerUid: CREATOR_USER.id,
    title: 'Playlist Publik S16',
    description: 'Playlist terbuka',
    visibility: 'public',
    videoIds: ['vid_s16_public_1', 'vid_s16_private', 'vid_s16_vault_public'],
    createdAt: '2026-05-01T00:00:00.000Z',
    updatedAt: '2026-05-01T00:00:00.000Z',
  });
  await idbPut('playlists', {
    id: 'pl_s16_priv',
    ownerUid: CREATOR_USER.id,
    title: 'Playlist Privat S16',
    visibility: 'private',
    videoIds: ['vid_s16_public_1'],
    createdAt: '2026-05-01T00:00:00.000Z',
    updatedAt: '2026-05-01T00:00:00.000Z',
  });

  // Channel RSS excludes private and vault videos
  const chRss = await feedMod.generateFeedXml({
    targetType: 'channel',
    targetId: CREATOR_CHANNEL.id,
    format: 'rss',
    limit: 1,
    page: 1,
  });
  assert.equal(chRss.status, 200);
  assert.ok(chRss.etag.startsWith('W/"'));
  assert.equal(chRss.hasMore, true);
  assert.equal(chRss.totalItems, 2); // Only vid_s16_public_1 & vid_s16_public_2
  assert.ok(chRss.xml.includes('<rss version="2.0"'));
  assert.ok(!chRss.xml.includes('Draf Rahasia Private'));
  assert.ok(!chRss.xml.includes('Arsip Vault Tersembunyi'));

  // Public playlist Atom excludes private/Vault videos inside the playlist
  const plAtom = await feedMod.generateFeedXml({
    targetType: 'playlist',
    targetId: 'pl_s16_pub',
    format: 'atom',
  });
  assert.equal(plAtom.status, 200);
  assert.ok(plAtom.xml.includes('xmlns="http://www.w3.org/2005/Atom"'));
  assert.equal(plAtom.totalItems, 1);

  // Private playlist feed blocked with 403
  const privPlFeed = await feedMod.generateFeedXml({
    targetType: 'playlist',
    targetId: 'pl_s16_priv',
    format: 'rss',
  });
  assert.equal(privPlFeed.status, 403);

  // OPML XXE guard
  assert.throws(
    () => portabilityMod.parseOpmlDetailed('<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><opml/>'),
    /XXE|DOCTYPE|ENTITY/i
  );

  // OPML SSRF/javascript URL filtering + max 200 limit
  const overLimitOutlines = Array.from({ length: 205 }, (_, i) =>
    `<outline type="rss" text="Channel ${i}" xmlUrl="https://kurotube.app/feeds/channel/ch_${i}.xml?channel_id=ch_${i}" />`
  ).join('\n');
  const opmlDoc = `<?xml version="1.0"?><opml version="2.0"><body>
    <outline type="rss" text="Bad JS" xmlUrl="javascript:alert(1)" />
    <outline type="rss" text="Bad SSRF" xmlUrl="http://169.254.169.254/latest/meta-data" />
    ${overLimitOutlines}
  </body></opml>`;
  const parsed = portabilityMod.parseOpmlDetailed(opmlDoc);
  assert.equal(parsed.invalidEntries.length, 2);
  assert.equal(parsed.entries.length, portabilityMod.MAX_OPML_OUTLINES);
  assert.ok(parsed.truncatedCount >= 5);

  // OPML preview + partial failure + retry recovery
  const validOpml = portabilityMod.exportSubscriptionsToOpml([
    { channelId: CREATOR_CHANNEL.id, title: CREATOR_CHANNEL.title, handle: CREATOR_CHANNEL.handle },
    { channelId: SECOND_CHANNEL.id, title: SECOND_CHANNEL.title, handle: SECOND_CHANNEL.handle },
  ]);
  const preview = await feedMod.previewOpmlImport(validOpml, []);
  assert.equal(preview.readyCount, 2);

  const partial = await feedMod.executeOpmlImport(preview.items, {
    actor: CREATOR_USER,
    simulateFailChannelIds: new Set([SECOND_CHANNEL.id]),
  });
  assert.equal(partial.subscribedCount, 1);
  assert.equal(partial.failedCount, 1);
  assert.equal(partial.retryableFailedItems.length, 1);

  const retryRes = await feedMod.executeOpmlImport(partial.retryableFailedItems, {
    actor: CREATOR_USER,
  });
  assert.equal(retryRes.subscribedCount, 1);
  assert.equal(retryRes.failedCount, 0);

  // Duplicate check on re-preview
  const rePreview = await feedMod.previewOpmlImport(validOpml, [CREATOR_CHANNEL.id, SECOND_CHANNEL.id]);
  assert.equal(rePreview.duplicateCount, 2);
  assert.equal(rePreview.readyCount, 0);
});

// =========================================================================
// Feature 19 — Smart Notification Digest & Quiet Hours
// =========================================================================

test('Feature 19: Quiet Hours overnight [start, end) + IANA tz, mute > priority precedence, grouping/dedup & digest pause/snooze', async () => {
  await idbPut('user_settings', {
    id: `${CREATOR_USER.id}_notification`,
    uid: CREATOR_USER.id,
    groupId: 'notification',
    data: { scheduledDigest: true, masterSwitch: true, doNotDisturb: false },
    updatedAt: new Date().toISOString(),
  });
  await notifMod.saveNotificationPreferences(CREATOR_USER.id, {
    quietHoursEnabled: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
    timezone: 'Asia/Jakarta', // UTC+7
    digestCadence: 'daily',
  });

  // Asia/Jakarta 22:00 = UTC 15:00 -> exact start is inclusive (true)
  const at2200Jkt = Date.UTC(2026, 4, 10, 15, 0, 0);
  // Asia/Jakarta 02:30 = UTC 19:30 -> overnight middle (true)
  const at0230Jkt = Date.UTC(2026, 4, 10, 19, 30, 0);
  // Asia/Jakarta 07:00 = UTC 00:00 -> exact end is exclusive (false)
  const at0700Jkt = Date.UTC(2026, 4, 11, 0, 0, 0);

  const prefs = await notifMod.getNotificationPreferences(CREATOR_USER.id);
  assert.equal(notifMod.isWithinQuietHours(prefs, at2200Jkt), true);
  assert.equal(notifMod.isWithinQuietHours(prefs, at0230Jkt), true);
  assert.equal(notifMod.isWithinQuietHours(prefs, at0700Jkt), false);

  // Strict precedence: mute > isPriority
  await notifMod.setChannelNotificationRule({
    uid: CREATOR_USER.id,
    channelId: SECOND_CHANNEL.id,
    channelName: SECOND_CHANNEL.title,
    rule: 'mute',
    isPriority: true,
  });
  await notifMod.setChannelNotificationRule({
    uid: CREATOR_USER.id,
    channelId: CREATOR_CHANNEL.id,
    channelName: CREATOR_CHANNEL.title,
    rule: 'all',
    isPriority: true,
  });

  const updatedPrefs = await notifMod.getNotificationPreferences(CREATOR_USER.id);
  const mutedDecision = notifMod.resolveEffectiveChannelRule(updatedPrefs, SECOND_CHANNEL.id, at0700Jkt);
  assert.equal(mutedDecision.muted, true);
  assert.equal(mutedDecision.isPriority, true);
  assert.equal(mutedDecision.deliverRealtimeInApp, false);
  assert.equal(mutedDecision.includeInDigest, false);
  assert.equal(mutedDecision.allowWebPush, false);

  // Grouping & deduplication
  const rawNotifs: any[] = [
    {
      id: 'n1',
      recipientUid: CREATOR_USER.id,
      channelId: CREATOR_CHANNEL.id,
      author: CREATOR_CHANNEL.title,
      title: 'Video 1',
      videoId: 'v_1',
      timeAgo: '1j',
      read: false,
      type: 'upload',
      section: 'today',
      dedupeKey: 'upload:v_1',
      createdAt: new Date(at0700Jkt - 3600_000).toISOString(),
    },
    {
      id: 'n1_dup',
      recipientUid: CREATOR_USER.id,
      channelId: CREATOR_CHANNEL.id,
      author: CREATOR_CHANNEL.title,
      title: 'Video 1 Duplikat',
      videoId: 'v_1',
      timeAgo: '1j',
      read: false,
      type: 'upload',
      section: 'today',
      dedupeKey: 'upload:v_1',
      createdAt: new Date(at0700Jkt - 3500_000).toISOString(),
    },
    {
      id: 'n2',
      recipientUid: CREATOR_USER.id,
      channelId: CREATOR_CHANNEL.id,
      author: CREATOR_CHANNEL.title,
      title: 'Video 2',
      videoId: 'v_2',
      timeAgo: '30m',
      read: false,
      type: 'upload',
      section: 'today',
      dedupeKey: 'upload:v_2',
      createdAt: new Date(at0700Jkt - 1800_000).toISOString(),
    },
    {
      id: 'n3_muted',
      recipientUid: CREATOR_USER.id,
      channelId: SECOND_CHANNEL.id,
      author: SECOND_CHANNEL.title,
      title: 'Video Channel Muted',
      videoId: 'v_muted',
      timeAgo: '10m',
      read: false,
      type: 'upload',
      section: 'today',
      dedupeKey: 'upload:v_muted',
      createdAt: new Date(at0700Jkt - 600_000).toISOString(),
    },
  ];

  const grouped = notifMod.groupNotificationsForDisplay(rawNotifs, updatedPrefs.channelRules, 'id');
  assert.equal(grouped.length, 1);
  assert.equal(grouped[0].kind, 'group');
  assert.equal(grouped[0].distinctCount, 2);
  assert.equal(grouped[0].isPriority, true);
  assert.ok(grouped[0].groupTitle.includes('2 video baru'));

  // Seed notifications for digest + snooze test
  for (const n of rawNotifs) {
    await idbPut('notifications', n);
  }
  const digest = await notifMod.generateDigestBundle({
    uid: CREATOR_USER.id,
    cadence: 'daily',
    nowMs: at0700Jkt,
  });
  assert.ok(digest);
  assert.equal(digest!.totalItems, 2); // Muted channel excluded & v_1 deduped!

  await notifMod.snoozeOrPauseDigest({ uid: CREATOR_USER.id, pauseDays: 1, nowMs: at0700Jkt });
  const skippedWhenPaused = await notifMod.generateDigestBundle({
    uid: CREATOR_USER.id,
    cadence: 'daily',
    nowMs: at0700Jkt + 60_000,
  });
  assert.equal(skippedWhenPaused, null);

  const pushCap = notifMod.getWebPushCapabilityStatus();
  assert.equal(pushCap.supportedByBrowser, false);
  assert.equal(pushCap.permission, 'unsupported');
});

// =========================================================================
// Feature 20 — Advanced Accessibility Tracks
// =========================================================================

test('Feature 20: AD search filter, non-cumulative ducking, Sign Language PiP clamp, SDH parser & aria-live deduplication', async () => {
  // Search filter backed by tracks & hasAudioDescription flag
  const adResults = await videoMod.searchContent('S16', { hasAudioDescription: true });
  assert.ok(adResults.videos.some((v) => v.id === 'vid_s16_public_1'));
  assert.ok(!adResults.videos.some((v) => v.id === 'vid_s16_public_2'));

  // Non-cumulative ducking preserves baseline across toggles
  const ducked = a11yMod.computeAccessibilityPlaybackVolume({
    userBaselineVolume: 0.8,
    audioDescriptionActive: true,
    duckOriginalAudioOnAd: true,
    adDuckLevel: 0.25,
  });
  assert.equal(ducked, 0.2);

  const restored = a11yMod.computeAccessibilityPlaybackVolume({
    userBaselineVolume: 0.8,
    audioDescriptionActive: false,
    duckOriginalAudioOnAd: true,
    adDuckLevel: 0.25,
  });
  assert.equal(restored, 0.8);

  // Sign language PiP coordinates clamped safely
  const clamped = a11yMod.clampSignLanguagePipPosition(-15, 99);
  assert.deepEqual(clamped, { xPct: 2, yPct: 72 });

  // SDH validator checks [SFX], SPEAKER:, CPS reading speed, and malformed captions
  const sdhSample = `WEBVTT

00:00:01.000 --> 00:00:02.000
RINA: Ini kalimat sangat cepat sekali melebihi dua puluh karakter per detik!

00:00:03.000 --> 00:00:07.000
[musik latar lembut]
NARATOR: Selamat datang.`;
  const sdhRes = a11yMod.parseAndValidateSdhText(sdhSample, 20);
  assert.equal(sdhRes.valid, true);
  assert.equal(sdhRes.status, 'warning'); // Fast CPS cue triggers warning
  assert.equal(sdhRes.hasSfxTags, true);
  assert.equal(sdhRes.hasSpeakerLabels, true);
  assert.ok(sdhRes.maxCps > 20);

  const malformedRes = a11yMod.parseAndValidateSdhText('Not a valid subtitle file', 20);
  assert.equal(malformedRes.valid, false);
  assert.equal(malformedRes.status, 'malformed');

  // Aria-live announcement deduplication
  const firstPolite = a11yMod.createPlayerAnnouncementIfNeeded({
    key: 'ad_toggle',
    text: 'Deskripsi Audio diaktifkan',
    nowMs: 1000,
  });
  assert.ok(firstPolite);
  const noisyRepeat = a11yMod.createPlayerAnnouncementIfNeeded({
    key: 'ad_toggle',
    text: 'Deskripsi Audio diaktifkan',
    previous: firstPolite,
    nowMs: 1300,
  });
  assert.equal(noisyRepeat, null);
  const assertiveError = a11yMod.createPlayerAnnouncementIfNeeded({
    key: 'ad_toggle',
    text: 'Gagal memuat track',
    politeness: 'assertive',
    previous: firstPolite,
    nowMs: 1300,
  });
  assert.ok(assertiveError);
});

// =========================================================================
// Static UI Policy & Hygiene Checks
// =========================================================================

test('Static Checks: No keyboard emojis in Stage 16 UI files and mobile bottom nav stays 4 tabs', () => {
  const uiFiles = [
    'src/components/studio/StudioDeveloperApiPanel.tsx',
    'src/components/video/ShareEmbedModal.tsx',
    'src/components/common/FeedSubscribeControl.tsx',
    'src/components/common/OpmlImportModal.tsx',
    'src/pages/EmbedPlayerPage.tsx',
    'src/pages/NotificationsPage.tsx',
    'src/components/layout/NotificationMenu.tsx',
    'src/pages/SettingsPage.tsx',
  ];

  const emojiRegex = /[\u{1F300}-\u{1FAFF}]/u;
  for (const rel of uiFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(
      emojiRegex.test(content),
      false,
      `Found prohibited keyboard emoji icon in ${rel}`
    );
  }

  const bottomNav = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/layout/MobileBottomNav.tsx'),
    'utf8'
  );
  // Mobile bottom nav strictly keeps 4 items without Notifications tab
  assert.equal(bottomNav.includes('/notifications'), false);
  assert.ok(bottomNav.includes("label: t('Home', 'Beranda')"));
  assert.ok(bottomNav.includes("label: 'Shorts'"));
  assert.ok(bottomNav.includes("label: t('Follow', 'Mengikuti')"));
  assert.ok(bottomNav.includes("label: t('Profile', 'Profil')"));
});
