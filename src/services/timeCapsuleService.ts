import { authService, dataService } from './index';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';
import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { enforceRateLimit } from '../utils/rateLimiter';
import {
  CommentDoc,
  Language,
  NotificationItem,
  TimeCapsuleDoc,
  TimeCapsulePublicDto,
  UserBlockDoc,
  VideoDoc,
} from '../types';

export function getDefaultTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
  } catch {
    return 'Asia/Jakarta';
  }
}

export function isValidTimeZone(tz: string): boolean {
  if (!tz || typeof tz !== 'string') return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

function getDatePartsInZone(
  utcMs: number,
  timeZone: string
): { year: number; month: number; day: number; hour: number; minute: number; second: number } {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = dtf.formatToParts(new Date(utcMs));
  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = Number(p.value);
    }
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

/**
 * Converts a local wall-clock string (`YYYY-MM-DDTHH:mm`) in an IANA timezone into UTC ISO string.
 * Handles DST gaps/folds deterministically without external date libraries.
 */
export function computeUtcFromLocalDateTime(
  localDateTimeStr: string,
  timezone: string,
  lang?: Language
): string {
  if (!isValidTimeZone(timezone)) {
    throw new Error(ltf("invalidTimezone", "Zona waktu tidak valid: {timezone}", { timezone }, lang));
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(localDateTimeStr.trim());
  if (!match) {
    throw new Error(
      lt(
        'Invalid date/time format. Use YYYY-MM-DDTHH:mm',
        'Format tanggal/waktu tidak valid. Gunakan YYYY-MM-DDTHH:mm',
        lang
      )
    );
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6] || '0');

  const targetUtcApprox = Date.UTC(year, month - 1, day, hour, minute, second);
  let guessMs = targetUtcApprox;

  for (let i = 0; i < 4; i++) {
    const rendered = getDatePartsInZone(guessMs, timezone);
    const renderedAsUtc = Date.UTC(
      rendered.year,
      rendered.month - 1,
      rendered.day,
      rendered.hour,
      rendered.minute,
      rendered.second
    );
    const diffMs = targetUtcApprox - renderedAsUtc;
    if (diffMs === 0) break;
    guessMs += diffMs;
  }

  return new Date(guessMs).toISOString();
}

export function formatUtcInTimeZone(utcIso: string, timezone: string, locale = 'id-ID'): string {
  const ts = Date.parse(utcIso);
  if (!Number.isFinite(ts)) return utcIso;
  const tz = isValidTimeZone(timezone) ? timezone : 'UTC';
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date(ts));
  } catch {
    return utcIso;
  }
}

export function formatCapsuleCountdown(
  unlockAtUtc: string,
  lang: 'id' | 'en' = 'id',
  nowMs = Date.now()
): string {
  const unlockMs = Date.parse(unlockAtUtc);
  if (!Number.isFinite(unlockMs)) return '';
  const diffSec = Math.max(0, Math.floor((unlockMs - nowMs) / 1000));
  if (diffSec === 0) {
    return lt("Unlocking now", "Segera terbuka", lang);
  }
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  if (days > 0) {
    return ltf("dHM", "{days}h {hours}j {mins}m", { days, hours, mins }, lang);
  }
  if (hours > 0) {
    return ltf("hMS", "{hours}j {mins}m {secs}d", { hours, mins, secs }, lang);
  }
  return ltf("mS", "{mins}m {secs}d", { mins, secs }, lang);
}

/**
 * STRICT CONFIDENTIALITY BOUNDARY:
 * Never exposes `text`, `imageUrl`, `imageName`, or `isSpoiler` of an un-published capsule
 * to callers who are not the author, admin, or moderator.
 */
export function projectTimeCapsuleDto(
  doc: TimeCapsuleDoc,
  viewerUid: string | null | undefined,
  viewerRole: string | null | undefined = 'user'
): TimeCapsulePublicDto {
  const isPrivileged =
    (viewerUid && doc.authorUid === viewerUid) ||
    viewerRole === 'admin' ||
    viewerRole === 'moderator';
  const isPublished = doc.status === 'published';
  const canReadContent = Boolean(isPrivileged || isPublished);
  const canManage = Boolean(
    doc.status === 'scheduled' &&
      ((viewerUid && doc.authorUid === viewerUid) || viewerRole === 'admin' || viewerRole === 'moderator')
  );

  if (!canReadContent) {
    return {
      id: doc.id,
      videoId: doc.videoId,
      authorUid: doc.authorUid,
      authorName: doc.authorName,
      authorAvatar: doc.authorAvatar,
      parentId: doc.parentId ?? null,
      unlockAtUtc: doc.unlockAtUtc,
      timezone: doc.timezone,
      status: doc.status,
      isLocked: true,
      canManage: false,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }

  return {
    id: doc.id,
    videoId: doc.videoId,
    authorUid: doc.authorUid,
    authorName: doc.authorName,
    authorAvatar: doc.authorAvatar,
    parentId: doc.parentId ?? null,
    unlockAtUtc: doc.unlockAtUtc,
    timezone: doc.timezone,
    status: doc.status,
    isLocked: doc.status === 'scheduled',
    canManage,
    text: doc.text,
    imageUrl: doc.imageUrl,
    imageName: doc.imageName,
    isSpoiler: doc.isSpoiler,
    publishedCommentId: doc.publishedCommentId,
    publishedAt: doc.publishedAt,
    lastError: doc.lastError,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function createTimeCapsule(input: {
  videoId: string;
  text: string;
  localDateTimeStr?: string;
  unlockAtUtc?: string;
  timezone?: string;
  parentId?: string | null;
  imageUrl?: string;
  imageName?: string;
  isSpoiler?: boolean;
  nowMs?: number;
  language?: Language;
}): Promise<TimeCapsuleDoc> {
  const lang = input.language || getActiveLanguage();
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(
      lt('Sign in to schedule a time capsule.', 'Masuk ke akun untuk menjadwalkan kapsul waktu.', lang)
    );
  }
  if (user.isBanned) {
    throw new Error(
      lt('Account is restricted from creating time capsules.', 'Akun dibatasi untuk membuat kapsul waktu.', lang)
    );
  }

  enforceRateLimit({
    key: `time_capsule_${user.id}`,
    maxActions: 8,
    windowMs: 60_000,
    burstMaxActions: 3,
    burstWindowMs: 5_000,
    cooldownMs: 15_000,
    label: lt('time capsule', 'kapsul waktu', lang),
  });

  const cleanText = String(input.text || '').trim();
  if (!cleanText) {
    throw new Error(
      lt('Time capsule comment cannot be empty.', 'Isi komentar kapsul waktu tidak boleh kosong.', lang)
    );
  }
  if (cleanText.length > 1500) {
    throw new Error(
      lt('Time capsule length must be 1500 characters or less.', 'Panjang kapsul waktu maksimal 1500 karakter.', lang)
    );
  }

  const timezone = (input.timezone || getDefaultTimeZone()).trim();
  if (!isValidTimeZone(timezone)) {
    throw new Error(lt('Invalid IANA timezone.', 'Zona waktu IANA tidak valid.', lang));
  }

  const unlockAtUtc = input.unlockAtUtc
    ? new Date(Date.parse(input.unlockAtUtc)).toISOString()
    : input.localDateTimeStr
      ? computeUtcFromLocalDateTime(input.localDateTimeStr, timezone, lang)
      : '';
  const unlockMs = Date.parse(unlockAtUtc);
  const nowMs = input.nowMs ?? Date.now();
  if (!Number.isFinite(unlockMs) || unlockMs <= nowMs + 10_000) {
    throw new Error(
      lt('Time capsule unlock time must be in the future.', 'Waktu buka kapsul waktu harus berada di masa depan.', lang)
    );
  }

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video || (video as any).isHidden || (video as any).status === 'removed' || video.moderationStatus === 'removed') {
    throw new Error(
      lt('Video is unavailable for time capsules.', 'Video tidak tersedia untuk kapsul waktu.', lang)
    );
  }
  if (video.allowComments === false) {
    throw new Error(lt('Comments are disabled on this video.', 'Komentar dinonaktifkan pada video ini.', lang));
  }

  const nowIso = new Date(nowMs).toISOString();
  const payload: Omit<TimeCapsuleDoc, 'id'> = {
    videoId: input.videoId,
    authorUid: user.id,
    authorName: user.displayName,
    authorAvatar: user.avatarUrl || '',
    parentId: input.parentId || null,
    text: cleanText,
    imageUrl: input.imageUrl || '',
    imageName: input.imageName || '',
    isSpoiler: Boolean(input.isSpoiler),
    unlockAtUtc,
    timezone,
    status: 'scheduled',
    notificationDelivered: false,
    notificationRetryCount: 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const id = await dataService.createDocument('time_capsules', payload);
  return { id, ...payload };
}

export async function updateTimeCapsule(
  capsuleId: string,
  updates: {
    text?: string;
    localDateTimeStr?: string;
    unlockAtUtc?: string;
    timezone?: string;
    isSpoiler?: boolean;
    nowMs?: number;
    language?: Language;
  }
): Promise<TimeCapsuleDoc> {
  const lang = updates.language || getActiveLanguage();
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(lt('Sign in to edit a time capsule.', 'Masuk akun untuk mengubah kapsul waktu.', lang));
  }

  const existing = await dataService.getDocument<TimeCapsuleDoc>('time_capsules', capsuleId);
  if (!existing) {
    throw new Error(lt('Time capsule not found.', 'Kapsul waktu tidak ditemukan.', lang));
  }

  if (existing.authorUid !== user.id && user.role !== 'admin' && user.role !== 'moderator') {
    throw new Error(
      lt('You do not have permission to edit this time capsule.', 'Anda tidak memiliki izin mengubah kapsul waktu ini.', lang)
    );
  }
  if (existing.status !== 'scheduled') {
    throw new Error(
      lt('Only scheduled time capsules can be edited.', 'Hanya kapsul waktu berstatus terjadwal yang dapat diubah.', lang)
    );
  }

  const nextTz = updates.timezone ? updates.timezone.trim() : existing.timezone;
  if (!isValidTimeZone(nextTz)) {
    throw new Error(lt('Invalid IANA timezone.', 'Zona waktu IANA tidak valid.', lang));
  }

  let nextUnlock = existing.unlockAtUtc;
  if (updates.unlockAtUtc) {
    nextUnlock = new Date(Date.parse(updates.unlockAtUtc)).toISOString();
  } else if (updates.localDateTimeStr) {
    nextUnlock = computeUtcFromLocalDateTime(updates.localDateTimeStr, nextTz, lang);
  }

  const nowMs = updates.nowMs ?? Date.now();
  const unlockMs = Date.parse(nextUnlock);
  if (!Number.isFinite(unlockMs) || unlockMs <= nowMs + 5_000) {
    throw new Error(lt('Unlock time must be in the future.', 'Waktu buka harus berada di masa depan.', lang));
  }

  const nextText = updates.text !== undefined ? updates.text.trim() : existing.text;
  if (!nextText || nextText.length > 1500) {
    throw new Error(
      lt('Time capsule text must be 1 to 1500 characters.', 'Isi kapsul waktu harus 1 hingga 1500 karakter.', lang)
    );
  }

  const updated: TimeCapsuleDoc = {
    ...existing,
    text: nextText,
    timezone: nextTz,
    unlockAtUtc: nextUnlock,
    isSpoiler: updates.isSpoiler !== undefined ? updates.isSpoiler : existing.isSpoiler,
    updatedAt: new Date(nowMs).toISOString(),
  };

  await dataService.setDocument('time_capsules', existing.id, updated);
  return updated;
}

export async function cancelTimeCapsule(capsuleId: string, language?: Language): Promise<TimeCapsuleDoc> {
  const lang = language || getActiveLanguage();
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(lt('Sign in to cancel a time capsule.', 'Masuk akun untuk membatalkan kapsul waktu.', lang));
  }

  const existing = await dataService.getDocument<TimeCapsuleDoc>('time_capsules', capsuleId);
  if (!existing) {
    throw new Error(lt('Time capsule not found.', 'Kapsul waktu tidak ditemukan.', lang));
  }

  if (existing.authorUid !== user.id && user.role !== 'admin' && user.role !== 'moderator') {
    throw new Error(
      lt('You do not have permission to cancel this time capsule.', 'Anda tidak memiliki izin membatalkan kapsul waktu ini.', lang)
    );
  }
  if (existing.status !== 'scheduled') {
    throw new Error(
      lt('Time capsule is no longer in scheduled status.', 'Kapsul waktu sudah tidak dalam status terjadwal.', lang)
    );
  }

  const next: TimeCapsuleDoc = {
    ...existing,
    status: 'cancelled',
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('time_capsules', existing.id, next);
  return next;
}

async function deliverCapsuleUnlockedNotification(capsule: TimeCapsuleDoc, videoTitle: string, nowIso: string): Promise<boolean> {
  try {
    const lang = getActiveLanguage();
    const notifId = `notif_capsule_${capsule.id}`;
    const existingNotif = await idbGet<NotificationItem>('notifications', notifId).catch(() => null);
    if (!existingNotif) {
      await idbPut<NotificationItem>('notifications', {
        id: notifId,
        author: 'KuroTube',
        type: 'comment',
        section: 'important',
        title: lt('Time Capsule Unlocked', 'Kapsul Waktu Terbuka', lang),
        message: lt(
          `Your time capsule comment on "${videoTitle}" is now publicly posted.`,
          `Komentar kapsul waktumu di "${videoTitle}" kini telah diterbitkan ke publik.`,
          lang
        ),
        timeAgo: lt('Just now', 'Baru saja', lang),
        read: false,
        videoId: capsule.videoId,
        targetUrl: `/watch/${capsule.videoId}`,
        createdAt: nowIso,
        ...({ recipientUid: capsule.authorUid } as any),
      });
    }
    return true;
  } catch {
    return false;
  }
}

export interface ProcessDueCapsulesResult {
  publishedCount: number;
  failedCount: number;
  retriedNotificationCount: number;
}

/**
 * Idempotent due-capsule publisher & notification delivery watcher.
 * Safe to invoke on startup, interval timer, or video load without duplicating comments.
 */
export async function processDueTimeCapsules(options?: {
  videoId?: string;
  nowMs?: number;
}): Promise<ProcessDueCapsulesResult> {
  const nowMs = options?.nowMs ?? Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const allCapsules = await idbGetAll<TimeCapsuleDoc>('time_capsules').catch(() => []);

  let publishedCount = 0;
  let failedCount = 0;
  let retriedNotificationCount = 0;

  for (const cap of allCapsules) {
    if (options?.videoId && cap.videoId !== options.videoId) continue;

    // Retry pending notification if capsule already published
    if (cap.status === 'published' && !cap.notificationDelivered && (cap.notificationRetryCount || 0) < 3) {
      const vid = await idbGet<VideoDoc>('videos', cap.videoId).catch(() => null);
      const delivered = await deliverCapsuleUnlockedNotification(cap, vid?.title || 'Video', nowIso);
      await idbPut<TimeCapsuleDoc>('time_capsules', {
        ...cap,
        notificationDelivered: delivered,
        notificationRetryCount: (cap.notificationRetryCount || 0) + 1,
        updatedAt: nowIso,
      });
      if (delivered) retriedNotificationCount++;
      continue;
    }

    if (cap.status !== 'scheduled') continue;
    const unlockMs = Date.parse(cap.unlockAtUtc);
    if (!Number.isFinite(unlockMs) || unlockMs > nowMs) continue;

    // Verify video & moderation eligibility before unlocking
    const video = await idbGet<VideoDoc>('videos', cap.videoId).catch(() => null);
    if (!video || (video as any).isHidden || (video as any).status === 'removed' || video.moderationStatus === 'removed') {
      await idbPut<TimeCapsuleDoc>('time_capsules', {
        ...cap,
        status: 'failed',
        lastError: lt(
          'Video was removed or hidden by moderation before capsule unlocked.',
          'Video telah dihapus atau disembunyikan oleh moderasi sebelum kapsul terbuka.'
        ),
        updatedAt: nowIso,
      });
      failedCount++;
      continue;
    }

    if (video.allowComments === false) {
      await idbPut<TimeCapsuleDoc>('time_capsules', {
        ...cap,
        status: 'failed',
        lastError: lt(
          'Video comments were disabled by the creator when the unlock time arrived.',
          'Komentar video dinonaktifkan oleh kreator saat jadwal pembukaan tiba.'
        ),
        updatedAt: nowIso,
      });
      failedCount++;
      continue;
    }

    // Idempotent check: reuse deterministic comment id so parallel triggers never duplicate
    const commentId = cap.publishedCommentId || `comment_capsule_${cap.id}`;
    const existingComment = await idbGet<CommentDoc>('comments', commentId).catch(() => null);
    if (!existingComment) {
      const safeHandle = `@${(cap.authorName || cap.authorUid).toLowerCase().replace(/[^a-z0-9_]/g, '') || cap.authorUid.slice(0, 8)}`;
      const commentDoc: CommentDoc = {
        id: commentId,
        videoId: cap.videoId,
        channelId: video.channelId || '',
        authorUid: cap.authorUid,
        authorName: cap.authorName,
        authorAvatar: cap.authorAvatar || '',
        authorHandle: safeHandle,
        text: cap.text,
        imageUrl: cap.imageUrl || '',
        imageName: cap.imageName || '',
        isSpoiler: Boolean(cap.isSpoiler),
        parentId: cap.parentId || null,
        likesCount: 0,
        dislikesCount: 0,
        replyCount: 0,
        pinned: false,
        isHeartedByCreator: false,
        isDemo: false,
        createdAt: cap.unlockAtUtc || nowIso,
        updatedAt: nowIso,
      };
      await idbPut('comments', {
        ...commentDoc,
        isTimeCapsule: true,
        timeCapsuleId: cap.id,
        timeCapsuleScheduledAt: cap.createdAt,
      });

      if (cap.parentId) {
        const parent = await idbGet<CommentDoc>('comments', cap.parentId).catch(() => null);
        if (parent) {
          await idbPut('comments', {
            ...parent,
            replyCount: (parent.replyCount || 0) + 1,
            updatedAt: nowIso,
          });
        }
      }

      await idbPut('videos', {
        ...video,
        commentsCount: (video.commentsCount || 0) + 1,
        updatedAt: nowIso,
      });
    }

    const delivered = await deliverCapsuleUnlockedNotification(cap, video.title, nowIso);
    await idbPut<TimeCapsuleDoc>('time_capsules', {
      ...cap,
      status: 'published',
      publishedCommentId: commentId,
      publishedAt: nowIso,
      notificationDelivered: delivered,
      notificationRetryCount: (cap.notificationRetryCount || 0) + (delivered ? 0 : 1),
      lastError: undefined,
      updatedAt: nowIso,
    });
    publishedCount++;
  }

  return { publishedCount, failedCount, retriedNotificationCount };
}

export async function getTimeCapsulesForVideo(
  videoId: string,
  options?: { nowMs?: number }
): Promise<TimeCapsulePublicDto[]> {
  await processDueTimeCapsules({ videoId, nowMs: options?.nowMs }).catch(() => {});

  const user = authService.getCurrentUser();
  const viewerUid = user?.id || null;
  const viewerRole = user?.role || 'guest';

  const [allCapsules, userBlocks] = await Promise.all([
    idbGetAll<TimeCapsuleDoc>('time_capsules').catch(() => []),
    viewerUid ? idbGetAll<UserBlockDoc>('user_blocks').catch(() => []) : Promise.resolve([]),
  ]);

  const blockedSet = new Set<string>();
  if (viewerUid) {
    for (const b of userBlocks) {
      if (b.ownerUid === viewerUid) blockedSet.add(b.targetUid);
      else if (b.targetUid === viewerUid && b.mode === 'block') blockedSet.add(b.ownerUid);
    }
  }

  return allCapsules
    .filter((c) => {
      if (c.videoId !== videoId) return false;
      if (c.status === 'cancelled') return false;
      if (blockedSet.has(c.authorUid)) return false;
      if (c.status === 'failed' && c.authorUid !== viewerUid && viewerRole !== 'admin') return false;
      // Only return scheduled (and failed for owner) capsules here; published ones live in `comments`
      return c.status === 'scheduled' || c.status === 'failed';
    })
    .sort((a, b) => Date.parse(a.unlockAtUtc) - Date.parse(b.unlockAtUtc))
    .map((c) => projectTimeCapsuleDto(c, viewerUid, viewerRole));
}
