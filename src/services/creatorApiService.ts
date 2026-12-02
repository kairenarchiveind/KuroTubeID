import { authService } from './index';
import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import {
  buildWebhookSignatureHeader,
  generateRandomHex,
  sha256Hex,
} from '../utils/securityCrypto';
import { validateSafeExternalUrl } from '../utils/libraryPortability';
import {
  ApiKeyDoc,
  ApiRateLimitProfile,
  ApiUsageLogDoc,
  AuthUser,
  ChannelDoc,
  CreatorApiScope,
  VideoDoc,
  WebhookDeliveryAttempt,
  WebhookDeliveryDoc,
  WebhookEventType,
  WebhookSubscriptionDoc,
} from '../types';
import { tx, txf } from '../i18n';
import { useAppStore } from '../store/useAppStore';

const tSvc = (en: string, id: string) => tx(useAppStore.getState().language, en, id);

export const ALLOWED_API_SCOPES: CreatorApiScope[] = [
  'channel:read',
  'videos:read',
  'videos:write_draft',
];

export const ALLOWED_WEBHOOK_EVENTS: WebhookEventType[] = [
  'new_comment',
  'new_upload',
  'new_follower',
];

export const DEFAULT_WEBHOOK_MAX_ATTEMPTS = 5;
export const DEFAULT_WEBHOOK_TIMEOUT_MS = 5000;

interface SlidingCounterEntry {
  timestamps: number[];
}

// Per-key and per-endpoint sliding window trackers (resettable in tests)
const apiRateBuckets = new Map<string, SlidingCounterEntry>();

export function clearCreatorApiRateBuckets(): void {
  apiRateBuckets.clear();
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${generateRandomHex(4)}`;
}

async function resolveActorChannel(actor: AuthUser): Promise<ChannelDoc> {
  const channels = await idbGetAll<ChannelDoc>('channels').catch(() => []);
  const own = channels.find((c) => c.ownerUid === actor.id);
  if (own) return own;
  throw new Error(
    tSvc(
      'Creator channel not found for this account.',
      'Channel kreator tidak ditemukan untuk akun ini.'
    )
  );
}

function requireActor(overrideActor?: AuthUser | null): AuthUser {
  const actor = overrideActor || authService.getCurrentUser();
  if (!actor) {
    throw new Error(
      tSvc(
        'Authentication is required to manage the Creator API.',
        'Autentikasi diperlukan untuk mengelola Creator API.'
      )
    );
  }
  return actor;
}

function sanitizeScopes(scopes: CreatorApiScope[]): CreatorApiScope[] {
  const unique = Array.from(
    new Set((scopes || []).filter((s): s is CreatorApiScope => ALLOWED_API_SCOPES.includes(s)))
  );
  if (unique.length === 0) {
    throw new Error(
      tSvc(
        'Select at least one valid API permission scope.',
        'Pilih minimal satu scope izin API yang valid.'
      )
    );
  }
  return unique;
}

function normalizeRateProfile(profile?: Partial<ApiRateLimitProfile>): ApiRateLimitProfile {
  const rpm = Math.max(5, Math.min(600, Math.round(Number(profile?.requestsPerMinute) || 60)));
  const burst = Math.max(2, Math.min(rpm, Math.round(Number(profile?.burstLimit) || Math.min(15, rpm))));
  return { requestsPerMinute: rpm, burstLimit: burst };
}

export async function createCreatorApiKey(input: {
  name: string;
  scopes: CreatorApiScope[];
  rateLimit?: Partial<ApiRateLimitProfile>;
  actor?: AuthUser | null;
}): Promise<{ apiKey: ApiKeyDoc; plaintextKey: string }> {
  const actor = requireActor(input.actor);
  const channel = await resolveActorChannel(actor);
  const cleanName = String(input.name || '').trim().slice(0, 64);
  if (!cleanName) {
    throw new Error(
      tSvc('API key name cannot be empty.', 'Nama API key tidak boleh kosong.')
    );
  }

  const scopes = sanitizeScopes(input.scopes);
  const rateLimit = normalizeRateProfile(input.rateLimit);
  const rawSecret = `krt_live_${generateRandomHex(24)}`;
  const keyPrefix = rawSecret.slice(0, 18);
  const keyHashSha256 = await sha256Hex(rawSecret);
  const now = new Date().toISOString();

  const apiKey: ApiKeyDoc = {
    id: makeId('apikey'),
    ownerUid: actor.id,
    channelId: channel.id,
    name: cleanName,
    keyPrefix,
    keyHashSha256,
    scopes,
    status: 'active',
    rateLimit,
    usageCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  await idbPut('api_keys', apiKey);
  return { apiKey, plaintextKey: rawSecret };
}

export async function listCreatorApiKeys(actorOverride?: AuthUser | null): Promise<ApiKeyDoc[]> {
  const actor = requireActor(actorOverride);
  const all = await idbGetAll<ApiKeyDoc>('api_keys').catch(() => []);
  return all
    .filter((k) => k.ownerUid === actor.id)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function revokeCreatorApiKey(
  keyId: string,
  actorOverride?: AuthUser | null
): Promise<ApiKeyDoc> {
  const actor = requireActor(actorOverride);
  const existing = await idbGet<ApiKeyDoc>('api_keys', keyId);
  if (!existing || existing.ownerUid !== actor.id) {
    throw new Error(
      tSvc(
        'API key not found or does not belong to you.',
        'API key tidak ditemukan atau bukan milik Anda.'
      )
    );
  }
  const now = new Date().toISOString();
  const updated: ApiKeyDoc = {
    ...existing,
    status: 'revoked',
    revokedAt: now,
    updatedAt: now,
  };
  await idbPut('api_keys', updated);
  return updated;
}

export async function rotateCreatorApiKey(
  keyId: string,
  actorOverride?: AuthUser | null
): Promise<{ apiKey: ApiKeyDoc; plaintextKey: string; previousKey: ApiKeyDoc }> {
  const actor = requireActor(actorOverride);
  const existing = await idbGet<ApiKeyDoc>('api_keys', keyId);
  if (!existing || existing.ownerUid !== actor.id) {
    throw new Error(
      tSvc(
        'API key not found or does not belong to you.',
        'API key tidak ditemukan atau bukan milik Anda.'
      )
    );
  }
  if (existing.status === 'revoked') {
    throw new Error(
      tSvc(
        'A revoked API key cannot be rotated. Create a new key.',
        'API key yang sudah dicabut tidak dapat dirotasi. Buat key baru.'
      )
    );
  }

  const now = new Date().toISOString();
  const previousKey: ApiKeyDoc = {
    ...existing,
    status: 'rotated',
    revokedAt: now,
    updatedAt: now,
  };
  await idbPut('api_keys', previousKey);

  const rawSecret = `krt_live_${generateRandomHex(24)}`;
  const newDoc: ApiKeyDoc = {
    id: makeId('apikey'),
    ownerUid: actor.id,
    channelId: existing.channelId,
    name: existing.name,
    keyPrefix: rawSecret.slice(0, 18),
    keyHashSha256: await sha256Hex(rawSecret),
    scopes: existing.scopes,
    status: 'active',
    rateLimit: existing.rateLimit,
    usageCount: 0,
    rotatedFromKeyId: existing.id,
    createdAt: now,
    updatedAt: now,
  };
  await idbPut('api_keys', newDoc);
  return { apiKey: newDoc, plaintextKey: rawSecret, previousKey };
}

export interface CreatorApiHttpResponse<T = any> {
  status: number;
  headers: Record<string, string>;
  body: T;
}

function checkSlidingLimit(
  bucketKey: string,
  limit: number,
  windowMs: number,
  nowMs: number
): { allowed: boolean; remaining: number; resetEpochSec: number } {
  const entry = apiRateBuckets.get(bucketKey) || { timestamps: [] };
  const cutoff = nowMs - windowMs;
  const recent = entry.timestamps.filter((ts) => ts > cutoff);
  const resetEpochSec = Math.ceil(((recent[0] ?? nowMs) + windowMs) / 1000);

  if (recent.length >= limit) {
    apiRateBuckets.set(bucketKey, { timestamps: recent });
    return { allowed: false, remaining: 0, resetEpochSec };
  }

  recent.push(nowMs);
  apiRateBuckets.set(bucketKey, { timestamps: recent });
  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    resetEpochSec,
  };
}

async function logApiUsage(entry: Omit<ApiUsageLogDoc, 'id' | 'createdAt'> & { nowMs?: number }): Promise<void> {
  const ts = new Date(entry.nowMs ?? Date.now()).toISOString();
  const doc: ApiUsageLogDoc = {
    id: makeId('apilog'),
    keyId: entry.keyId,
    keyPrefix: entry.keyPrefix,
    ownerUid: entry.ownerUid,
    endpoint: entry.endpoint,
    method: entry.method,
    statusCode: entry.statusCode,
    latencyMs: entry.latencyMs,
    rateLimited: entry.rateLimited,
    errorCode: entry.errorCode,
    createdAt: ts,
  };
  await idbPut('api_usage_logs', doc).catch(() => {});
}

export async function dispatchCreatorApiRequest(input: {
  bearerKey: string;
  method: 'GET' | 'POST';
  path: string;
  query?: Record<string, string | number | undefined>;
  body?: Record<string, any>;
  nowMs?: number;
}): Promise<CreatorApiHttpResponse> {
  const startedMs = Date.now();
  const nowMs = input.nowMs ?? Date.now();
  const cleanPath = String(input.path || '').split('?')[0].trim();
  const token = String(input.bearerKey || '').replace(/^Bearer\s+/i, '').trim();

  if (!token) {
    return {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
      body: {
        error: {
          code: 'UNAUTHORIZED',
          message: tSvc(
            'Authorization Bearer API key header is required.',
            'Header Authorization Bearer API key wajib disertakan.'
          ),
        },
      },
    };
  }

  const incomingHash = await sha256Hex(token);
  const allKeys = await idbGetAll<ApiKeyDoc>('api_keys').catch(() => []);
  const matchedKey = allKeys.find((k) => k.keyHashSha256 === incomingHash);

  if (!matchedKey) {
    return {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
      body: {
        error: {
          code: 'INVALID_API_KEY',
          message: tSvc('Invalid API key.', 'API key tidak valid.'),
        },
      },
    };
  }

  if (matchedKey.status !== 'active') {
    await logApiUsage({
      keyId: matchedKey.id,
      keyPrefix: matchedKey.keyPrefix,
      ownerUid: matchedKey.ownerUid,
      endpoint: cleanPath,
      method: input.method,
      statusCode: 401,
      latencyMs: Math.max(1, Date.now() - startedMs),
      rateLimited: false,
      errorCode: 'KEY_REVOKED_OR_ROTATED',
      nowMs,
    });
    return {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
      body: {
        error: {
          code: 'API_KEY_REVOKED',
          message: tSvc(
            `API key has status ${matchedKey.status} and is no longer active.`,
            `API key berstatus ${matchedKey.status} dan tidak lagi berlaku.`
          ),
        },
      },
    };
  }

  // Per-key 60s window + per-endpoint burst/write guard
  const keyLimit = checkSlidingLimit(
    `key:${matchedKey.id}`,
    matchedKey.rateLimit.requestsPerMinute,
    60_000,
    nowMs
  );
  const endpointCap =
    cleanPath === '/v1/videos/drafts'
      ? Math.max(2, Math.min(10, matchedKey.rateLimit.burstLimit))
      : matchedKey.rateLimit.burstLimit;
  const endpointLimit = checkSlidingLimit(
    `ep:${matchedKey.id}:${input.method}:${cleanPath}`,
    endpointCap,
    15_000,
    nowMs
  );

  const remaining = Math.min(keyLimit.remaining, endpointLimit.remaining);
  const resetEpochSec = Math.max(keyLimit.resetEpochSec, endpointLimit.resetEpochSec);
  const rateHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-RateLimit-Limit': String(matchedKey.rateLimit.requestsPerMinute),
    'X-RateLimit-Remaining': String(remaining),
    'X-RateLimit-Reset': String(resetEpochSec),
  };

  if (!keyLimit.allowed || !endpointLimit.allowed) {
    const retryAfter = Math.max(1, resetEpochSec - Math.floor(nowMs / 1000));
    rateHeaders['Retry-After'] = String(retryAfter);
    await logApiUsage({
      keyId: matchedKey.id,
      keyPrefix: matchedKey.keyPrefix,
      ownerUid: matchedKey.ownerUid,
      endpoint: cleanPath,
      method: input.method,
      statusCode: 429,
      latencyMs: Math.max(1, Date.now() - startedMs),
      rateLimited: true,
      errorCode: 'RATE_LIMITED',
      nowMs,
    });
    return {
      status: 429,
      headers: rateHeaders,
      body: {
        error: {
          code: 'RATE_LIMITED',
          message: tSvc(
            `Rate limit exceeded. Try again in ${retryAfter} seconds.`,
            `Batas laju tercapai. Coba lagi dalam ${retryAfter} detik.`
          ),
          retryAfterSec: retryAfter,
        },
      },
    };
  }

  const updateKeyAudit = async () => {
    const updatedKey: ApiKeyDoc = {
      ...matchedKey,
      usageCount: (matchedKey.usageCount || 0) + 1,
      lastUsedAt: new Date(nowMs).toISOString(),
      lastUsedEndpoint: `${input.method} ${cleanPath}`,
      updatedAt: new Date(nowMs).toISOString(),
    };
    await idbPut('api_keys', updatedKey).catch(() => {});
  };

  // Route 1: GET /v1/channel/stats
  if (input.method === 'GET' && cleanPath === '/v1/channel/stats') {
    if (!matchedKey.scopes.includes('channel:read')) {
      await logApiUsage({
        keyId: matchedKey.id,
        keyPrefix: matchedKey.keyPrefix,
        ownerUid: matchedKey.ownerUid,
        endpoint: cleanPath,
        method: input.method,
        statusCode: 403,
        latencyMs: Math.max(1, Date.now() - startedMs),
        rateLimited: false,
        errorCode: 'INSUFFICIENT_SCOPE',
        nowMs,
      });
      return {
        status: 403,
        headers: rateHeaders,
        body: {
          error: {
            code: 'INSUFFICIENT_SCOPE',
            message: tSvc(
              'The channel:read scope is required for this endpoint.',
              'Scope channel:read diperlukan untuk endpoint ini.'
            ),
          },
        },
      };
    }

    const channel = await idbGet<ChannelDoc>('channels', matchedKey.channelId);
    const allVideos = await idbGetAll<VideoDoc>('videos').catch(() => []);
    const ownVideos = allVideos.filter((v) => v.ownerUid === matchedKey.ownerUid);
    const totalViews = ownVideos.reduce((acc, v) => acc + (v.viewsCount || 0), 0);
    const totalLikes = ownVideos.reduce((acc, v) => acc + (v.likesCount || 0), 0);
    const totalComments = ownVideos.reduce((acc, v) => acc + (v.commentsCount || 0), 0);

    await updateKeyAudit();
    await logApiUsage({
      keyId: matchedKey.id,
      keyPrefix: matchedKey.keyPrefix,
      ownerUid: matchedKey.ownerUid,
      endpoint: cleanPath,
      method: input.method,
      statusCode: 200,
      latencyMs: Math.max(1, Date.now() - startedMs),
      rateLimited: false,
      nowMs,
    });

    return {
      status: 200,
      headers: rateHeaders,
      body: {
        data: {
          channelId: channel?.id || matchedKey.channelId,
          handle: channel?.handle || '',
          title: channel?.title || 'Creator Channel',
          subscribersCount: channel?.subscribersCount || 0,
          videosCount: ownVideos.length,
          publishedVideosCount: ownVideos.filter((v) => v.visibility === 'public').length,
          privateDraftsCount: ownVideos.filter((v) => v.visibility === 'private').length,
          totalViews,
          totalLikes,
          totalComments,
          allowEmbedsDefault: channel?.allowEmbedsDefault !== false,
          generatedAt: new Date(nowMs).toISOString(),
        },
      },
    };
  }

  // Route 2: GET /v1/videos
  if (input.method === 'GET' && cleanPath === '/v1/videos') {
    if (!matchedKey.scopes.includes('videos:read')) {
      await logApiUsage({
        keyId: matchedKey.id,
        keyPrefix: matchedKey.keyPrefix,
        ownerUid: matchedKey.ownerUid,
        endpoint: cleanPath,
        method: input.method,
        statusCode: 403,
        latencyMs: Math.max(1, Date.now() - startedMs),
        rateLimited: false,
        errorCode: 'INSUFFICIENT_SCOPE',
        nowMs,
      });
      return {
        status: 403,
        headers: rateHeaders,
        body: {
          error: {
            code: 'INSUFFICIENT_SCOPE',
            message: tSvc(
              'The videos:read scope is required for this endpoint.',
              'Scope videos:read diperlukan untuk endpoint ini.'
            ),
          },
        },
      };
    }

    const limit = Math.max(1, Math.min(50, Number(input.query?.limit) || 10));
    const cursor = Math.max(0, Number(input.query?.cursor) || 0);
    const visibilityFilter = input.query?.visibility ? String(input.query.visibility) : '';

    const allVideos = await idbGetAll<VideoDoc>('videos').catch(() => []);
    const ownVideos = allVideos
      .filter((v) => v.ownerUid === matchedKey.ownerUid)
      .filter((v) => (!visibilityFilter ? true : v.visibility === visibilityFilter))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

    const slice = ownVideos.slice(cursor, cursor + limit);
    const nextCursor = cursor + slice.length < ownVideos.length ? String(cursor + slice.length) : null;

    await updateKeyAudit();
    await logApiUsage({
      keyId: matchedKey.id,
      keyPrefix: matchedKey.keyPrefix,
      ownerUid: matchedKey.ownerUid,
      endpoint: cleanPath,
      method: input.method,
      statusCode: 200,
      latencyMs: Math.max(1, Date.now() - startedMs),
      rateLimited: false,
      nowMs,
    });

    return {
      status: 200,
      headers: rateHeaders,
      body: {
        data: slice.map((v) => ({
          id: v.id,
          title: v.title,
          visibility: v.visibility,
          moderationStatus: v.moderationStatus,
          zone: v.zone,
          durationSec: v.duration,
          viewsCount: v.viewsCount,
          likesCount: v.likesCount,
          commentsCount: v.commentsCount,
          allowEmbeds: v.allowEmbeds !== false,
          hasAudioDescription: Boolean(v.hasAudioDescription),
          hasSignLanguage: Boolean(v.hasSignLanguage),
          hasSdh: Boolean(v.hasSdh),
          createdAt: v.createdAt,
          updatedAt: v.updatedAt,
        })),
        pagination: {
          limit,
          total: ownVideos.length,
          nextCursor,
          hasMore: nextCursor !== null,
        },
      },
    };
  }

  // Route 3: POST /v1/videos/drafts
  if (input.method === 'POST' && cleanPath === '/v1/videos/drafts') {
    if (!matchedKey.scopes.includes('videos:write_draft')) {
      await logApiUsage({
        keyId: matchedKey.id,
        keyPrefix: matchedKey.keyPrefix,
        ownerUid: matchedKey.ownerUid,
        endpoint: cleanPath,
        method: input.method,
        statusCode: 403,
        latencyMs: Math.max(1, Date.now() - startedMs),
        rateLimited: false,
        errorCode: 'INSUFFICIENT_SCOPE',
        nowMs,
      });
      return {
        status: 403,
        headers: rateHeaders,
        body: {
          error: {
            code: 'INSUFFICIENT_SCOPE',
            message: tSvc(
              'The videos:write_draft scope is required to create video drafts.',
              'Scope videos:write_draft diperlukan untuk membuat draf video.'
            ),
          },
        },
      };
    }

    const body = input.body || {};
    const title = String(body.title || '').trim();
    if (title.length < 3 || title.length > 140) {
      await logApiUsage({
        keyId: matchedKey.id,
        keyPrefix: matchedKey.keyPrefix,
        ownerUid: matchedKey.ownerUid,
        endpoint: cleanPath,
        method: input.method,
        statusCode: 400,
        latencyMs: Math.max(1, Date.now() - startedMs),
        rateLimited: false,
        errorCode: 'VALIDATION_ERROR',
        nowMs,
      });
      return {
        status: 400,
        headers: rateHeaders,
        body: {
          error: {
            code: 'VALIDATION_ERROR',
            message: tSvc(
              'Draft title must be between 3 and 140 characters.',
              'Judul draf harus antara 3 hingga 140 karakter.'
            ),
          },
        },
      };
    }

    // Strict non-auto-publish guarantee
    if (
      (body.visibility && body.visibility !== 'private') ||
      body.publish === true
    ) {
      await logApiUsage({
        keyId: matchedKey.id,
        keyPrefix: matchedKey.keyPrefix,
        ownerUid: matchedKey.ownerUid,
        endpoint: cleanPath,
        method: input.method,
        statusCode: 400,
        latencyMs: Math.max(1, Date.now() - startedMs),
        rateLimited: false,
        errorCode: 'AUTO_PUBLISH_FORBIDDEN',
        nowMs,
      });
      return {
        status: 400,
        headers: rateHeaders,
        body: {
          error: {
            code: 'AUTO_PUBLISH_FORBIDDEN',
            message: tSvc(
              'The drafts API endpoint can only create private drafts (visibility: "private") and cannot auto-publish.',
              'Endpoint draf API hanya dapat membuat draf privat (visibility: "private") dan tidak boleh mempublikasikan otomatis.'
            ),
          },
        },
      };
    }

    const channel = await idbGet<ChannelDoc>('channels', matchedKey.channelId);
    const description = String(body.description || '').trim().slice(0, 5000);
    const zone = String(body.zone || body.category || 'anime').trim().slice(0, 40) || 'anime';
    const tags = Array.isArray(body.tags)
      ? body.tags.map((t: any) => String(t || '').trim().slice(0, 32)).filter(Boolean).slice(0, 15)
      : [];
    const duration = Math.max(0, Math.min(43200, Math.round(Number(body.durationSec) || 0)));
    const mins = Math.floor(duration / 60);
    const secs = duration % 60;
    const durationFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const nowIso = new Date(nowMs).toISOString();

    const draftDoc: VideoDoc = {
      id: makeId('vid_draft'),
      channelId: matchedKey.channelId,
      ownerUid: matchedKey.ownerUid,
      channelName: channel?.title || 'Creator Channel',
      channelHandle: channel?.handle,
      channelAvatar: channel?.avatarUrl || '',
      isVerified: channel?.verified,
      title,
      description,
      thumbnailUrl: '',
      videoUrl: '',
      duration,
      durationFormatted,
      category: zone,
      zone,
      subCategory: String(body.subCategory || 'umum'),
      tags,
      keywords: [...title.toLowerCase().split(/\s+/), ...tags.map((t: string) => t.toLowerCase())].filter(Boolean),
      visibility: 'private',
      moderationStatus: 'approved',
      type: body.type === 'short' ? 'short' : 'video',
      qualities: ['720p'],
      maxQuality: '720p',
      hasHdr: false,
      hasSubtitles: false,
      hasDubbing: false,
      allowEmbeds: body.allowEmbeds === false ? false : channel?.allowEmbedsDefault !== false,
      viewsCount: 0,
      likesCount: 0,
      dislikesCount: 0,
      commentsCount: 0,
      isAgeRestricted: false,
      isKidsSafe: true,
      status: 'ready',
      isDemo: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    await idbPut('videos', draftDoc);
    await updateKeyAudit();
    await logApiUsage({
      keyId: matchedKey.id,
      keyPrefix: matchedKey.keyPrefix,
      ownerUid: matchedKey.ownerUid,
      endpoint: cleanPath,
      method: input.method,
      statusCode: 201,
      latencyMs: Math.max(1, Date.now() - startedMs),
      rateLimited: false,
      nowMs,
    });

    return {
      status: 201,
      headers: rateHeaders,
      body: {
        data: {
          id: draftDoc.id,
          title: draftDoc.title,
          visibility: draftDoc.visibility,
          zone: draftDoc.zone,
          tags: draftDoc.tags,
          createdAt: draftDoc.createdAt,
          note: tSvc(
            'Draft saved privately. Upload media and publish manually via KuroTube Studio.',
            'Draf disimpan secara privat. Unggah media dan publikasikan secara manual melalui KuroTube Studio.'
          ),
        },
      },
    };
  }

  await logApiUsage({
    keyId: matchedKey.id,
    keyPrefix: matchedKey.keyPrefix,
    ownerUid: matchedKey.ownerUid,
    endpoint: cleanPath,
    method: input.method,
    statusCode: 404,
    latencyMs: Math.max(1, Date.now() - startedMs),
    rateLimited: false,
    errorCode: 'ENDPOINT_NOT_FOUND',
    nowMs,
  });

  return {
    status: 404,
    headers: rateHeaders,
    body: {
      error: {
        code: 'NOT_FOUND',
        message: tSvc(
          `Endpoint ${input.method} ${cleanPath} is not available.`,
          `Endpoint ${input.method} ${cleanPath} tidak tersedia.`
        ),
      },
    },
  };
}

// =========================================================================
// Webhooks Management, Signed Payloads & Bounded Retries with Jitter
// =========================================================================

export async function createWebhookSubscription(input: {
  name: string;
  endpointUrl: string;
  events: WebhookEventType[];
  timeoutMs?: number;
  maxAttempts?: number;
  actor?: AuthUser | null;
}): Promise<{ webhook: WebhookSubscriptionDoc; signingSecret: string }> {
  const actor = requireActor(input.actor);
  const channel = await resolveActorChannel(actor);
  const cleanName = String(input.name || '').trim().slice(0, 64);
  if (!cleanName) {
    throw new Error(tSvc('Webhook name cannot be empty.', 'Nama webhook tidak boleh kosong.'));
  }

  const urlCheck = validateSafeExternalUrl(input.endpointUrl);
  if (!urlCheck.valid || !urlCheck.normalizedUrl) {
    throw new Error(
      urlCheck.reason ||
        tSvc(
          'Webhook endpoint URL is invalid or blocked.',
          'Endpoint URL webhook tidak valid atau diblokir.'
        )
    );
  }

  const events = Array.from(
    new Set((input.events || []).filter((e): e is WebhookEventType => ALLOWED_WEBHOOK_EVENTS.includes(e)))
  );
  if (events.length === 0) {
    throw new Error(
      tSvc('Select at least one webhook event type.', 'Pilih minimal satu jenis event webhook.')
    );
  }

  const signingSecret = `whsec_${generateRandomHex(24)}`;
  const now = new Date().toISOString();
  const webhook: WebhookSubscriptionDoc = {
    id: makeId('whk'),
    ownerUid: actor.id,
    channelId: channel.id,
    name: cleanName,
    endpointUrl: urlCheck.normalizedUrl,
    events,
    enabled: true,
    signingSecretRef: signingSecret,
    signingSecretHint: `••••${signingSecret.slice(-4)}`,
    maxAttempts: Math.max(1, Math.min(DEFAULT_WEBHOOK_MAX_ATTEMPTS, Number(input.maxAttempts) || DEFAULT_WEBHOOK_MAX_ATTEMPTS)),
    timeoutMs: Math.max(1000, Math.min(15000, Number(input.timeoutMs) || DEFAULT_WEBHOOK_TIMEOUT_MS)),
    createdAt: now,
    updatedAt: now,
  };

  await idbPut('webhooks', webhook);
  return { webhook, signingSecret };
}

export async function listWebhookSubscriptions(actorOverride?: AuthUser | null): Promise<WebhookSubscriptionDoc[]> {
  const actor = requireActor(actorOverride);
  const all = await idbGetAll<WebhookSubscriptionDoc>('webhooks').catch(() => []);
  return all
    .filter((w) => w.ownerUid === actor.id)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function toggleWebhookSubscription(
  webhookId: string,
  enabled: boolean,
  actorOverride?: AuthUser | null
): Promise<WebhookSubscriptionDoc> {
  const actor = requireActor(actorOverride);
  const wh = await idbGet<WebhookSubscriptionDoc>('webhooks', webhookId);
  if (!wh || wh.ownerUid !== actor.id) {
    throw new Error(tSvc('Webhook not found.', 'Webhook tidak ditemukan.'));
  }
  if (wh.revokedAt) {
    throw new Error(
      tSvc(
        'A revoked webhook cannot be re-enabled.',
        'Webhook yang sudah dicabut tidak dapat diaktifkan kembali.'
      )
    );
  }
  const updated: WebhookSubscriptionDoc = {
    ...wh,
    enabled,
    updatedAt: new Date().toISOString(),
  };
  await idbPut('webhooks', updated);
  return updated;
}

export async function revokeWebhookSubscription(
  webhookId: string,
  actorOverride?: AuthUser | null
): Promise<WebhookSubscriptionDoc> {
  const actor = requireActor(actorOverride);
  const wh = await idbGet<WebhookSubscriptionDoc>('webhooks', webhookId);
  if (!wh || wh.ownerUid !== actor.id) {
    throw new Error(tSvc('Webhook not found.', 'Webhook tidak ditemukan.'));
  }
  const now = new Date().toISOString();
  const updated: WebhookSubscriptionDoc = {
    ...wh,
    enabled: false,
    revokedAt: now,
    updatedAt: now,
  };
  await idbPut('webhooks', updated);
  return updated;
}

export async function rotateWebhookSecret(
  webhookId: string,
  actorOverride?: AuthUser | null
): Promise<{ webhook: WebhookSubscriptionDoc; signingSecret: string }> {
  const actor = requireActor(actorOverride);
  const wh = await idbGet<WebhookSubscriptionDoc>('webhooks', webhookId);
  if (!wh || wh.ownerUid !== actor.id) {
    throw new Error(tSvc('Webhook not found.', 'Webhook tidak ditemukan.'));
  }
  if (wh.revokedAt) {
    throw new Error(
      tSvc(
        'Cannot rotate the secret on a revoked webhook.',
        'Tidak dapat merotasi secret pada webhook yang sudah dicabut.'
      )
    );
  }
  const signingSecret = `whsec_${generateRandomHex(24)}`;
  const now = new Date().toISOString();
  const updated: WebhookSubscriptionDoc = {
    ...wh,
    signingSecretRef: signingSecret,
    signingSecretHint: `••••${signingSecret.slice(-4)}`,
    secretRotatedAt: now,
    updatedAt: now,
  };
  await idbPut('webhooks', updated);
  return { webhook: updated, signingSecret };
}

export type WebhookTransportFn = (params: {
  url: string;
  body: string;
  headers: Record<string, string>;
  timeoutMs: number;
}) => Promise<{ ok: boolean; status: number; error?: string }>;

export function computeWebhookBackoffMs(attemptNumber: number, jitterRatio = Math.random()): number {
  const baseMs = 1000 * Math.pow(2, Math.max(0, attemptNumber - 1));
  const cappedMs = Math.min(60_000, baseMs);
  const jitter = Math.round(cappedMs * 0.25 * Math.max(0, Math.min(1, jitterRatio)));
  return cappedMs + jitter;
}

async function defaultFetchTransport(params: {
  url: string;
  body: string;
  headers: Record<string, string>;
  timeoutMs: number;
}): Promise<{ ok: boolean; status: number; error?: string }> {
  if (typeof fetch !== 'function') {
    return {
      ok: false,
      status: 0,
      error: tSvc(
        'Fetch API is not available in this runtime.',
        'Fetch API tidak tersedia pada runtime ini.'
      ),
    };
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer =
    controller && typeof setTimeout !== 'undefined'
      ? setTimeout(() => controller.abort(), params.timeoutMs)
      : null;

  try {
    const res = await fetch(params.url, {
      method: 'POST',
      headers: params.headers,
      body: params.body,
      signal: controller?.signal,
    });
    return {
      ok: res.ok,
      status: res.status,
      error: res.ok ? undefined : `HTTP ${res.status}`,
    };
  } catch (err: any) {
    const isAbort = err?.name === 'AbortError';
    return {
      ok: false,
      status: 0,
      error: isAbort
        ? txf(useAppStore.getState().language, "requestTimedOutAfterMs", "Request timeout setelah {timeoutMs}ms", { timeoutMs: params.timeoutMs })
        : err?.message ||
          tSvc(
            'Failed to reach webhook endpoint (check CORS / server connectivity).',
            'Gagal menghubungi endpoint webhook (periksa CORS / konektivitas server).'
          ),
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function executeDeliveryAttempt(
  delivery: WebhookDeliveryDoc,
  transport: WebhookTransportFn
): Promise<WebhookDeliveryDoc> {
  const started = Date.now();
  const nextAttemptNumber = delivery.attemptCount + 1;
  const res = await transport({
    url: delivery.endpointUrl,
    body: delivery.payloadJson,
    headers: {
      'Content-Type': 'application/json',
      'X-KuroTube-Event': delivery.eventType,
      'X-KuroTube-Delivery': delivery.eventId,
      'X-KuroTube-Signature': delivery.signatureHeader,
      'X-KuroTube-Timestamp': String(delivery.timestampSec),
    },
    timeoutMs: DEFAULT_WEBHOOK_TIMEOUT_MS,
  });
  const latencyMs = Math.max(1, Date.now() - started);
  const nowIso = new Date().toISOString();

  if (res.ok) {
    const attemptEntry: WebhookDeliveryAttempt = {
      attempt: nextAttemptNumber,
      at: nowIso,
      httpStatus: res.status || 200,
      latencyMs,
    };
    const updated: WebhookDeliveryDoc = {
      ...delivery,
      attemptCount: nextAttemptNumber,
      status: 'delivered',
      lastHttpStatus: res.status || 200,
      lastError: undefined,
      nextRetryAt: undefined,
      attempts: [...delivery.attempts, attemptEntry],
      updatedAt: nowIso,
    };
    await idbPut('webhook_deliveries', updated);
    return updated;
  }

  const exhausted = nextAttemptNumber >= delivery.maxAttempts;
  const backoffMs = exhausted ? 0 : computeWebhookBackoffMs(nextAttemptNumber);
  const attemptEntry: WebhookDeliveryAttempt = {
    attempt: nextAttemptNumber,
    at: nowIso,
    httpStatus: res.status || undefined,
    latencyMs,
    error: res.error || `HTTP ${res.status}`,
    nextBackoffMs: exhausted ? undefined : backoffMs,
  };
  const updated: WebhookDeliveryDoc = {
    ...delivery,
    attemptCount: nextAttemptNumber,
    status: exhausted ? 'dead_letter' : 'retrying',
    lastHttpStatus: res.status || undefined,
    lastError: res.error || `HTTP ${res.status}`,
    nextRetryAt: exhausted ? undefined : new Date(Date.now() + backoffMs).toISOString(),
    attempts: [...delivery.attempts, attemptEntry],
    updatedAt: nowIso,
  };
  await idbPut('webhook_deliveries', updated);
  return updated;
}

export async function triggerWebhookEvent(input: {
  eventType: WebhookEventType;
  channelId: string;
  ownerUid: string;
  data: Record<string, any>;
  eventId?: string;
  transport?: WebhookTransportFn;
  runRetriesImmediately?: boolean;
}): Promise<WebhookDeliveryDoc[]> {
  const allHooks = await idbGetAll<WebhookSubscriptionDoc>('webhooks').catch(() => []);
  const matchingHooks = allHooks.filter(
    (w) =>
      w.ownerUid === input.ownerUid &&
      !w.revokedAt &&
      w.enabled &&
      w.events.includes(input.eventType)
  );

  if (matchingHooks.length === 0) return [];

  const transport = input.transport || defaultFetchTransport;
  const results: WebhookDeliveryDoc[] = [];

  for (const hook of matchingHooks) {
    const eventId = input.eventId || makeId('evt');
    const createdIso = new Date().toISOString();
    const payloadObj = {
      id: eventId,
      event: input.eventType,
      channelId: input.channelId,
      createdAt: createdIso,
      idempotencyKey: eventId,
      data: input.data,
    };
    const payloadJson = JSON.stringify(payloadObj);
    const sig = await buildWebhookSignatureHeader({
      secret: hook.signingSecretRef,
      payloadJson,
    });

    let delivery: WebhookDeliveryDoc = {
      id: makeId('whd'),
      webhookId: hook.id,
      ownerUid: hook.ownerUid,
      eventId,
      eventType: input.eventType,
      endpointUrl: hook.endpointUrl,
      payloadJson,
      signatureHeader: sig.header,
      timestampSec: sig.timestampSec,
      attemptCount: 0,
      maxAttempts: Math.min(DEFAULT_WEBHOOK_MAX_ATTEMPTS, hook.maxAttempts || DEFAULT_WEBHOOK_MAX_ATTEMPTS),
      status: 'pending',
      attempts: [],
      createdAt: createdIso,
      updatedAt: createdIso,
    };
    await idbPut('webhook_deliveries', delivery);

    delivery = await executeDeliveryAttempt(delivery, transport);

    if (input.runRetriesImmediately) {
      while (delivery.status === 'retrying' && delivery.attemptCount < delivery.maxAttempts) {
        delivery = await executeDeliveryAttempt(delivery, transport);
      }
    }

    const updatedHook: WebhookSubscriptionDoc = {
      ...hook,
      lastDeliveredAt: delivery.status === 'delivered' ? delivery.updatedAt : hook.lastDeliveredAt,
      lastStatus:
        delivery.status === 'delivered'
          ? 'delivered'
          : delivery.status === 'dead_letter'
            ? 'dead_letter'
            : 'retrying',
      updatedAt: delivery.updatedAt,
    };
    await idbPut('webhooks', updatedHook).catch(() => {});
    results.push(delivery);
  }

  return results;
}

export async function retryWebhookDelivery(
  deliveryId: string,
  actorOverride?: AuthUser | null,
  transport?: WebhookTransportFn
): Promise<WebhookDeliveryDoc> {
  const actor = requireActor(actorOverride);
  const existing = await idbGet<WebhookDeliveryDoc>('webhook_deliveries', deliveryId);
  if (!existing || existing.ownerUid !== actor.id) {
    throw new Error(
      tSvc('Webhook delivery log not found.', 'Log pengiriman webhook tidak ditemukan.')
    );
  }
  if (existing.status === 'delivered') {
    return existing;
  }
  if (existing.attemptCount >= existing.maxAttempts) {
    const deadDoc: WebhookDeliveryDoc = {
      ...existing,
      status: 'dead_letter',
      updatedAt: new Date().toISOString(),
    };
    await idbPut('webhook_deliveries', deadDoc);
    throw new Error(
      txf(useAppStore.getState().language, "attemptLimitReachedDeliveryMovedTo", "Batas percobaan ({maxAttempts}/{maxAttempts2}) tercapai — pengiriman dipindahkan ke status Dead Letter.", { maxAttempts: existing.maxAttempts, maxAttempts2: existing.maxAttempts })
    );
  }
  const hook = await idbGet<WebhookSubscriptionDoc>('webhooks', existing.webhookId);
  const sig = hook
    ? await buildWebhookSignatureHeader({
        secret: hook.signingSecretRef,
        payloadJson: existing.payloadJson,
      })
    : { header: existing.signatureHeader, timestampSec: existing.timestampSec };

  const refreshed: WebhookDeliveryDoc = {
    ...existing,
    signatureHeader: sig.header,
    timestampSec: sig.timestampSec,
  };
  const updated = await executeDeliveryAttempt(refreshed, transport || defaultFetchTransport);
  if (hook) {
    await idbPut('webhooks', {
      ...hook,
      lastDeliveredAt: updated.status === 'delivered' ? updated.updatedAt : hook.lastDeliveredAt,
      lastStatus:
        updated.status === 'delivered'
          ? 'delivered'
          : updated.status === 'dead_letter'
            ? 'dead_letter'
            : 'retrying',
      updatedAt: updated.updatedAt,
    }).catch(() => {});
  }
  return updated;
}

export async function listWebhookDeliveries(
  actorOverride?: AuthUser | null,
  webhookId?: string
): Promise<WebhookDeliveryDoc[]> {
  const actor = requireActor(actorOverride);
  const all = await idbGetAll<WebhookDeliveryDoc>('webhook_deliveries').catch(() => []);
  return all
    .filter((d) => d.ownerUid === actor.id && (!webhookId || d.webhookId === webhookId))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 100);
}

export interface ApiUsageDashboardSummary {
  window: '24h' | '7d' | '30d';
  totalCalls: number;
  successCalls: number;
  clientErrors: number;
  serverErrors: number;
  rateLimitedCalls: number;
  avgLatencyMs: number;
  activeKeysCount: number;
  webhookStats: {
    totalDeliveries: number;
    delivered: number;
    retrying: number;
    deadLetter: number;
  };
  endpointBreakdown: { endpoint: string; calls: number; errors: number; avgLatencyMs: number }[];
  recentLogs: ApiUsageLogDoc[];
}

export async function getApiUsageDashboard(input: {
  window: '24h' | '7d' | '30d';
  actor?: AuthUser | null;
  nowMs?: number;
}): Promise<ApiUsageDashboardSummary> {
  const actor = requireActor(input.actor);
  const nowMs = input.nowMs ?? Date.now();
  const windowMs =
    input.window === '24h'
      ? 24 * 3600 * 1000
      : input.window === '7d'
        ? 7 * 24 * 3600 * 1000
        : 30 * 24 * 3600 * 1000;
  const cutoffMs = nowMs - windowMs;

  const [allLogs, allKeys, allDeliveries] = await Promise.all([
    idbGetAll<ApiUsageLogDoc>('api_usage_logs').catch(() => []),
    idbGetAll<ApiKeyDoc>('api_keys').catch(() => []),
    idbGetAll<WebhookDeliveryDoc>('webhook_deliveries').catch(() => []),
  ]);

  const logs = allLogs
    .filter((l) => l.ownerUid === actor.id && Date.parse(l.createdAt) >= cutoffMs)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

  const deliveries = allDeliveries.filter(
    (d) => d.ownerUid === actor.id && Date.parse(d.createdAt) >= cutoffMs
  );

  const byEndpoint = new Map<string, { calls: number; errors: number; totalLat: number }>();
  let totalLat = 0;
  for (const log of logs) {
    totalLat += log.latencyMs || 0;
    const ep = `${log.method} ${log.endpoint}`;
    const cur = byEndpoint.get(ep) || { calls: 0, errors: 0, totalLat: 0 };
    cur.calls += 1;
    if (log.statusCode >= 400) cur.errors += 1;
    cur.totalLat += log.latencyMs || 0;
    byEndpoint.set(ep, cur);
  }

  return {
    window: input.window,
    totalCalls: logs.length,
    successCalls: logs.filter((l) => l.statusCode >= 200 && l.statusCode < 400).length,
    clientErrors: logs.filter((l) => l.statusCode >= 400 && l.statusCode < 500).length,
    serverErrors: logs.filter((l) => l.statusCode >= 500).length,
    rateLimitedCalls: logs.filter((l) => l.rateLimited || l.statusCode === 429).length,
    avgLatencyMs: logs.length > 0 ? Math.round(totalLat / logs.length) : 0,
    activeKeysCount: allKeys.filter((k) => k.ownerUid === actor.id && k.status === 'active').length,
    webhookStats: {
      totalDeliveries: deliveries.length,
      delivered: deliveries.filter((d) => d.status === 'delivered').length,
      retrying: deliveries.filter((d) => d.status === 'retrying' || d.status === 'pending').length,
      deadLetter: deliveries.filter((d) => d.status === 'dead_letter' || d.status === 'failed').length,
    },
    endpointBreakdown: Array.from(byEndpoint.entries()).map(([endpoint, stat]) => ({
      endpoint,
      calls: stat.calls,
      errors: stat.errors,
      avgLatencyMs: Math.round(stat.totalLat / Math.max(1, stat.calls)),
    })),
    recentLogs: logs.slice(0, 25),
  };
}

export function getCreatorApiDocumentation() {
  return {
    basePath: '/v1',
    authHeader: 'Authorization: Bearer krt_live_<api_key>',
    scopes: [
      {
        scope: 'channel:read',
        description: tSvc(
          'Read channel statistics belonging to the authenticated creator.',
          'Membaca statistik kanal milik kreator yang terautentikasi.'
        ),
      },
      {
        scope: 'videos:read',
        description: tSvc(
          'Read the creator video list & metadata (with cursor pagination).',
          'Membaca daftar & metadata video milik kreator (dengan paginasi kursor).'
        ),
      },
      {
        scope: 'videos:write_draft',
        description: tSvc(
          'Create a new private video draft (always private status; never auto-published).',
          'Membuat draf video privat baru (selalu berstatus private; tidak pernah auto-publish).'
        ),
      },
    ],
    rateLimitHeaders: [
      tSvc(
        'X-RateLimit-Limit: Maximum requests per minute for the API key',
        'X-RateLimit-Limit: Maksimum permintaan per menit untuk API key'
      ),
      tSvc(
        'X-RateLimit-Remaining: Remaining quota in the active window',
        'X-RateLimit-Remaining: Sisa kuota pada jendela aktif'
      ),
      tSvc(
        'X-RateLimit-Reset: Epoch seconds when the quota resets',
        'X-RateLimit-Reset: Epoch detik saat kuota diperbarui'
      ),
      tSvc(
        'Retry-After: Wait seconds when HTTP 429 RATE_LIMITED is returned',
        'Retry-After: Detik tunggu saat HTTP 429 RATE_LIMITED dikembalikan'
      ),
    ],
    endpoints: [
      {
        method: 'GET',
        path: '/v1/channel/stats',
        scope: 'channel:read',
        description: tSvc(
          'Summary of subscribers, video count, views, likes, comments, and embed policy.',
          'Ringkasan subscriber, jumlah video, tayangan, suka, komentar, dan kebijakan embed.'
        ),
        example: `curl -H "Authorization: Bearer YOUR_KEY" https://kurotube.app/api/v1/channel/stats`,
      },
      {
        method: 'GET',
        path: '/v1/videos?limit=10&cursor=0&visibility=public',
        scope: 'videos:read',
        description: tSvc(
          'List of channel videos with cursor pagination and accessibility status.',
          'Daftar video milik kanal dengan paginasi cursor dan status aksesibilitas.'
        ),
        example: `curl -H "Authorization: Bearer YOUR_KEY" "https://kurotube.app/api/v1/videos?limit=10&cursor=0"`,
      },
      {
        method: 'POST',
        path: '/v1/videos/drafts',
        scope: 'videos:write_draft',
        description: tSvc(
          'Create a private video draft (title 3-140 chars, description, zone, tags). Auto-publish is rejected (HTTP 400).',
          'Membuat draf video privat (title 3-140 char, description, zone, tags). Auto-publish ditolak (HTTP 400).'
        ),
        example: `curl -X POST -H "Authorization: Bearer YOUR_KEY" -H "Content-Type: application/json" -d '{"title":"Episode 12 Draft","zone":"anime","visibility":"private"}' https://kurotube.app/api/v1/videos/drafts`,
      },
    ],
    webhookHeaders: [
      'X-KuroTube-Signature: t=<unix_sec>,v1=<hmac_sha256_hex>',
      tSvc(
        'X-KuroTube-Delivery: <event_id> (use as idempotency key)',
        'X-KuroTube-Delivery: <event_id> (gunakan sebagai kunci idempoten)'
      ),
      'X-KuroTube-Event: new_comment | new_upload | new_follower',
    ],
    retrySemantics: tSvc(
      'Maximum 5 attempts with exponential backoff (1s, 2s, 4s, 8s, 16s) + random jitter up to 25% and 5s AbortController timeout. If all attempts fail, delivery moves to dead_letter status.',
      'Maksimal 5 kali percobaan dengan exponential backoff (1s, 2s, 4s, 8s, 16s) + jitter acak hingga 25% dan timeout AbortController 5 detik. Jika gagal semua, pengiriman dipindah ke status dead_letter.'
    ),
    verificationExample: `// ${tSvc('Node.js / Express webhook HMAC-SHA256 verification', 'Node.js / Express verifikasi HMAC-SHA256 webhook')}
import crypto from 'node:crypto';
function verifyKuroTubeWebhook(rawBody, sigHeader, secret, maxAgeSec = 300) {
  const parts = Object.fromEntries(sigHeader.split(',').map(p => p.trim().split('=')));
  const ts = Number(parts.t);
  if (!ts || Math.abs(Math.floor(Date.now() / 1000) - ts) > maxAgeSec) return false;
  const expected = crypto.createHmac('sha256', secret).update(\`\${ts}.\${rawBody}\`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1 || ''));
}`,
    errorSchema: `{ "error": { "code": "RATE_LIMITED | UNAUTHORIZED | INSUFFICIENT_SCOPE | VALIDATION_ERROR", "message": "..." } }`,
  };
}
