import { idbGet, idbGetAll, idbPut } from './local/indexedDb';
import {
  ChannelNotificationRule,
  ChannelNotificationRuleMode,
  DigestEntryItem,
  Language,
  NotificationDigestDoc,
  NotificationItem,
  NotificationPreferencesDoc,
  PushSubscriptionDoc,
} from '../types';
import { shouldDeliverNotificationCategory } from './settingsService';
import { lt, ltf } from '../i18n/langHelper';

export const DEFAULT_QUIET_HOURS_START = '22:00';
export const DEFAULT_QUIET_HOURS_END = '07:00';

function resolveLang(lang?: Language): Language {
  if (lang === 'en' || lang === 'id') return lang;
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('kurotube_lang');
      if (stored === 'en' || stored === 'id') return stored;
    }
    if (typeof document !== 'undefined' && document.documentElement?.lang === 'id') {
      return 'id';
    }
  } catch {}
  return 'en';
}

export const COMMON_IANA_TIMEZONES = [
  'Asia/Jakarta',
  'Asia/Makassar',
  'Asia/Jayapura',
  'Asia/Tokyo',
  'Asia/Singapore',
  'UTC',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Australia/Sydney',
];

export function detectDeviceTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && isValidIanaTimeZone(tz)) return tz;
  } catch {}
  return 'Asia/Jakarta';
}

export function isValidIanaTimeZone(timeZone: string): boolean {
  const clean = String(timeZone || '').trim();
  if (!clean) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: clean });
    return true;
  } catch {
    return false;
  }
}

export function parseHhMmMinutes(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

export function formatMinutesAsHhMm(totalMinutes: number): string {
  const clamped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getLocalClockParts(
  nowMs: number,
  timeZone: string
): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number; // 0 (Sun) .. 6 (Sat)
  minutesOfDay: number;
  hhmm: string;
  dateKey: string;
} {
  const safeTz = isValidIanaTimeZone(timeZone) ? timeZone : 'UTC';
  const date = new Date(nowMs);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const lookup: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') lookup[p.type] = p.value;
  }

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const year = Number(lookup.year) || date.getUTCFullYear();
  const month = Number(lookup.month) || date.getUTCMonth() + 1;
  const day = Number(lookup.day) || date.getUTCDate();
  const rawHour = Number(lookup.hour);
  const hour = rawHour === 24 ? 0 : Number.isFinite(rawHour) ? rawHour : date.getUTCHours();
  const minute = Number(lookup.minute) || 0;
  const minutesOfDay = hour * 60 + minute;

  return {
    year,
    month,
    day,
    hour,
    minute,
    weekday: weekdayMap[lookup.weekday] ?? date.getUTCDay(),
    minutesOfDay,
    hhmm: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    dateKey: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
  };
}

/**
 * Exact half-open boundary [start, end) quiet hours evaluator.
 * Supports same-day windows (e.g. 13:00 -> 15:00) AND overnight windows (e.g. 22:00 -> 07:00).
 * At exact start (22:00) -> inside quiet hours (true).
 * At exact end (07:00) -> outside quiet hours (false), ensuring clean boundary transition.
 */
export function isWithinQuietHours(
  prefs: Pick<
    NotificationPreferencesDoc,
    'quietHoursEnabled' | 'quietHoursStart' | 'quietHoursEnd' | 'timezone'
  >,
  nowMs: number = Date.now()
): boolean {
  if (!prefs.quietHoursEnabled) return false;
  const startMin = parseHhMmMinutes(prefs.quietHoursStart);
  const endMin = parseHhMmMinutes(prefs.quietHoursEnd);
  if (startMin === null || endMin === null || startMin === endMin) {
    return false;
  }

  const local = getLocalClockParts(nowMs, prefs.timezone);
  const current = local.minutesOfDay;

  if (startMin < endMin) {
    return current >= startMin && current < endMin;
  }
  // Overnight window (e.g. 22:00 .. 07:00)
  return current >= startMin || current < endMin;
}

export function buildDefaultNotificationPreferences(uid: string): NotificationPreferencesDoc {
  return {
    id: uid,
    uid,
    quietHoursEnabled: false,
    quietHoursStart: DEFAULT_QUIET_HOURS_START,
    quietHoursEnd: DEFAULT_QUIET_HOURS_END,
    timezone: detectDeviceTimeZone(),
    digestCadence: 'off',
    digestHourLocal: 20,
    digestWeeklyDay: 0,
    channelRules: {},
    webPushEnabled: false,
    updatedAt: new Date().toISOString(),
  };
}

export async function getNotificationPreferences(uid: string): Promise<NotificationPreferencesDoc> {
  if (!uid) return buildDefaultNotificationPreferences('guest');
  const existing = await idbGet<NotificationPreferencesDoc>('notification_preferences', uid).catch(() => null);
  if (!existing) {
    return buildDefaultNotificationPreferences(uid);
  }
  return {
    ...buildDefaultNotificationPreferences(uid),
    ...existing,
    channelRules: existing.channelRules || {},
  };
}

export async function saveNotificationPreferences(
  uid: string,
  patch: Partial<NotificationPreferencesDoc>,
  lang?: Language
): Promise<NotificationPreferencesDoc> {
  const isEn = resolveLang(lang) === 'en';
  if (!uid) {
    throw new Error(
      lt("Sign in to your account to save notification preferences.", "Masuk ke akun untuk menyimpan preferensi notifikasi.", resolveLang(lang))
    );
  }
  const current = await getNotificationPreferences(uid);

  const nextTz = patch.timezone !== undefined ? patch.timezone.trim() : current.timezone;
  if (!isValidIanaTimeZone(nextTz)) {
    throw new Error(
      ltf("invalidIanaTimeZoneValidExample", "Zona waktu IANA tidak valid: \"{nextTz}\". Contoh valid: Asia/Jakarta.", { nextTz }, resolveLang(lang))
    );
  }

  const nextStart = patch.quietHoursStart !== undefined ? patch.quietHoursStart : current.quietHoursStart;
  const nextEnd = patch.quietHoursEnd !== undefined ? patch.quietHoursEnd : current.quietHoursEnd;
  if (parseHhMmMinutes(nextStart) === null || parseHhMmMinutes(nextEnd) === null) {
    throw new Error(
      lt("Quiet hours format must be HH:mm (00:00 - 23:59).", "Format jam tenang harus HH:mm (00:00 - 23:59).", resolveLang(lang))
    );
  }

  const merged: NotificationPreferencesDoc = {
    ...current,
    ...patch,
    id: uid,
    uid,
    timezone: nextTz,
    quietHoursStart: formatMinutesAsHhMm(parseHhMmMinutes(nextStart)!),
    quietHoursEnd: formatMinutesAsHhMm(parseHhMmMinutes(nextEnd)!),
    digestHourLocal: Math.max(0, Math.min(23, Math.round(patch.digestHourLocal ?? current.digestHourLocal))),
    digestWeeklyDay: Math.max(0, Math.min(6, Math.round(patch.digestWeeklyDay ?? current.digestWeeklyDay))),
    channelRules: patch.channelRules ?? current.channelRules ?? {},
    updatedAt: new Date().toISOString(),
  };

  await idbPut('notification_preferences', merged);
  return merged;
}

export async function setChannelNotificationRule(input: {
  uid: string;
  channelId: string;
  channelName: string;
  rule: ChannelNotificationRuleMode;
  isPriority?: boolean;
}): Promise<NotificationPreferencesDoc> {
  const prefs = await getNotificationPreferences(input.uid);
  const existing = prefs.channelRules[input.channelId];
  const nextRule: ChannelNotificationRule = {
    channelId: input.channelId,
    channelName: input.channelName || existing?.channelName || 'Channel',
    rule: input.rule,
    isPriority: input.isPriority !== undefined ? input.isPriority : existing?.isPriority ?? false,
    updatedAt: new Date().toISOString(),
  };

  return saveNotificationPreferences(input.uid, {
    channelRules: {
      ...prefs.channelRules,
      [input.channelId]: nextRule,
    },
  });
}

export async function snoozeOrPauseDigest(input: {
  uid: string;
  snoozeMinutes?: number;
  pauseDays?: number;
  clear?: boolean;
  nowMs?: number;
}): Promise<NotificationPreferencesDoc> {
  const nowMs = input.nowMs ?? Date.now();
  if (input.clear) {
    return saveNotificationPreferences(input.uid, {
      digestSnoozedUntil: undefined,
      digestPausedUntil: undefined,
    });
  }
  const patch: Partial<NotificationPreferencesDoc> = {};
  if (typeof input.snoozeMinutes === 'number' && input.snoozeMinutes > 0) {
    patch.digestSnoozedUntil = new Date(nowMs + input.snoozeMinutes * 60_000).toISOString();
  }
  if (typeof input.pauseDays === 'number' && input.pauseDays > 0) {
    patch.digestPausedUntil = new Date(nowMs + input.pauseDays * 24 * 3600 * 1000).toISOString();
  }
  return saveNotificationPreferences(input.uid, patch);
}

export interface EffectiveChannelDecision {
  rule: ChannelNotificationRuleMode;
  isPriority: boolean;
  muted: boolean;
  inQuietHours: boolean;
  digestPausedOrSnoozed: boolean;
  deliverRealtimeInApp: boolean;
  includeInDigest: boolean;
  allowWebPush: boolean;
}

/**
 * Rule precedence contract:
 * 1. Explicit 'mute' ALWAYS suppresses real-time, digest, and push delivery,
 *    even if channel is marked isPriority=true.
 * 2. 'digest' holds notifications out of real-time and routes them into digest summaries.
 * 3. During Quiet Hours, non-muted 'all' notifications avoid disruptive push and defer to digest/quiet in-app log.
 * 4. Priority boosts display/digest ordering for non-muted channels only.
 */
export function resolveEffectiveChannelRule(
  prefs: NotificationPreferencesDoc,
  channelId?: string,
  nowMs: number = Date.now()
): EffectiveChannelDecision {
  const entry = channelId ? prefs.channelRules?.[channelId] : undefined;
  const rule: ChannelNotificationRuleMode = entry?.rule || 'all';
  const isPriority = Boolean(entry?.isPriority);
  const inQuietHours = isWithinQuietHours(prefs, nowMs);

  const pauseUntilMs = prefs.digestPausedUntil ? Date.parse(prefs.digestPausedUntil) : 0;
  const snoozeUntilMs = prefs.digestSnoozedUntil ? Date.parse(prefs.digestSnoozedUntil) : 0;
  const digestPausedOrSnoozed =
    (Number.isFinite(pauseUntilMs) && pauseUntilMs > nowMs) ||
    (Number.isFinite(snoozeUntilMs) && snoozeUntilMs > nowMs);

  if (rule === 'mute') {
    return {
      rule,
      isPriority,
      muted: true,
      inQuietHours,
      digestPausedOrSnoozed,
      deliverRealtimeInApp: false,
      includeInDigest: false,
      allowWebPush: false,
    };
  }

  if (rule === 'digest') {
    return {
      rule,
      isPriority,
      muted: false,
      inQuietHours,
      digestPausedOrSnoozed,
      deliverRealtimeInApp: false,
      includeInDigest: !digestPausedOrSnoozed,
      allowWebPush: false,
    };
  }

  return {
    rule,
    isPriority,
    muted: false,
    inQuietHours,
    digestPausedOrSnoozed,
    deliverRealtimeInApp: !inQuietHours,
    includeInDigest:
      !digestPausedOrSnoozed && (inQuietHours || prefs.digestCadence !== 'off'),
    allowWebPush: Boolean(prefs.webPushEnabled) && !inQuietHours,
  };
}

export interface GroupedNotificationDisplayEntry {
  kind: 'single' | 'group';
  key: string;
  channelId?: string;
  author: string;
  avatar?: string;
  isPriority: boolean;
  groupTitle: string;
  distinctCount: number;
  section: NotificationItem['section'];
  read: boolean;
  latestCreatedAt?: string;
  items: NotificationItem[];
}

export function groupNotificationsForDisplay(
  notifications: NotificationItem[],
  channelRules?: Record<string, ChannelNotificationRule>,
  lang: Language = 'en'
): GroupedNotificationDisplayEntry[] {
  const seenDedupeKeys = new Set<string>();
  const deduped: NotificationItem[] = [];

  for (const item of notifications) {
    const dKey = item.dedupeKey || `${item.type}:${item.videoId || item.id}`;
    if (seenDedupeKeys.has(dKey)) continue;
    seenDedupeKeys.add(dKey);
    deduped.push(item);
  }

  // Group upload / release_reminder items per channel when >= 2 distinct items exist
  const groupMap = new Map<string, NotificationItem[]>();
  const singles: NotificationItem[] = [];

  for (const item of deduped) {
    const channelRule = item.channelId ? channelRules?.[item.channelId] : undefined;
    if (channelRule?.rule === 'mute') {
      continue;
    }
    if (
      (item.type === 'upload' || item.type === 'release_reminder') &&
      item.author
    ) {
      const chKey = `${item.channelId || item.author.toLowerCase()}__${item.type}`;
      const list = groupMap.get(chKey) || [];
      list.push(item);
      groupMap.set(chKey, list);
    } else {
      singles.push(item);
    }
  }

  const output: GroupedNotificationDisplayEntry[] = [];

  for (const [key, items] of groupMap.entries()) {
    const distinctVideoIds = new Set<string>();
    const uniqueItems: NotificationItem[] = [];
    for (const it of items) {
      const itemIdentity = it.videoId || it.id;
      if (distinctVideoIds.has(itemIdentity)) continue;
      distinctVideoIds.add(itemIdentity);
      uniqueItems.push(it);
    }

    const first = uniqueItems[0];
    const isPriority = Boolean(
      (first.channelId && channelRules?.[first.channelId]?.isPriority) || first.isPriority
    );

    if (uniqueItems.length === 1) {
      output.push({
        kind: 'single',
        key: first.id,
        channelId: first.channelId,
        author: first.author,
        avatar: first.avatar,
        isPriority,
        groupTitle: first.title,
        distinctCount: 1,
        section: first.section,
        read: first.read,
        latestCreatedAt: first.createdAt,
        items: uniqueItems,
      });
    } else {
      const noun =
        first.type === 'release_reminder'
          ? lt("new episodes", "episode baru", lang)
          : lt("new videos", "video baru", lang);
      const title =
        ltf("from", "{uniqueItemsCount} {noun} dari {author}", { uniqueItemsCount: uniqueItems.length, noun, author: first.author }, lang);

      output.push({
        kind: 'group',
        key: `grp_${key}`,
        channelId: first.channelId,
        author: first.author,
        avatar: first.avatar,
        isPriority,
        groupTitle: title,
        distinctCount: uniqueItems.length,
        section: uniqueItems.some((i) => !i.read) ? 'today' : first.section,
        read: uniqueItems.every((i) => i.read),
        latestCreatedAt: first.createdAt,
        items: uniqueItems,
      });
    }
  }

  for (const single of singles) {
    const isPriority = Boolean(
      (single.channelId && channelRules?.[single.channelId]?.isPriority) || single.isPriority
    );
    output.push({
      kind: 'single',
      key: single.id,
      channelId: single.channelId,
      author: single.author,
      avatar: single.avatar,
      isPriority,
      groupTitle: single.title,
      distinctCount: 1,
      section: single.section,
      read: single.read,
      latestCreatedAt: single.createdAt,
      items: [single],
    });
  }

  return output.sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    if (a.isPriority !== b.isPriority) return a.isPriority ? -1 : 1;
    return Date.parse(b.latestCreatedAt || '0') - Date.parse(a.latestCreatedAt || '0');
  });
}

export async function generateDigestBundle(input: {
  uid: string;
  cadence?: 'daily' | 'weekly';
  previewOnly?: boolean;
  nowMs?: number;
  lang?: Language;
}): Promise<NotificationDigestDoc | null> {
  const nowMs = input.nowMs ?? Date.now();
  const prefs = await getNotificationPreferences(input.uid);
  const cadence = input.cadence || (prefs.digestCadence === 'weekly' ? 'weekly' : 'daily');

  const pauseUntilMs = prefs.digestPausedUntil ? Date.parse(prefs.digestPausedUntil) : 0;
  const snoozeUntilMs = prefs.digestSnoozedUntil ? Date.parse(prefs.digestSnoozedUntil) : 0;
  if (
    !input.previewOnly &&
    ((Number.isFinite(pauseUntilMs) && pauseUntilMs > nowMs) ||
      (Number.isFinite(snoozeUntilMs) && snoozeUntilMs > nowMs))
  ) {
    return null;
  }
  if (!input.previewOnly) {
    const digestGate = await shouldDeliverNotificationCategory({
      recipientUid: input.uid,
      category: 'scheduledDigest',
    });
    if (!digestGate.deliver) {
      return null;
    }
  }

  const allNotifs = await idbGetAll<NotificationItem & { recipientUid?: string }>('notifications').catch(
    () => []
  );
  const lookbackMs = cadence === 'weekly' ? 7 * 24 * 3600 * 1000 : 24 * 3600 * 1000;
  const cutoff = nowMs - lookbackMs;

  const seenVideoOrId = new Set<string>();
  const entries: DigestEntryItem[] = [];

  for (const n of allNotifs) {
    if (n.recipientUid && n.recipientUid !== input.uid) continue;
    if (n.type === 'digest') continue;
    const createdMs = Date.parse(n.createdAt || '');
    if (Number.isFinite(createdMs) && createdMs < cutoff) continue;

    const decision = resolveEffectiveChannelRule(prefs, n.channelId, nowMs);
    if (decision.muted) continue; // Strict precedence: mute suppresses even priority channels
    if (!input.previewOnly && !decision.includeInDigest && decision.rule !== 'digest') {
      continue;
    }

    const dedupeId = n.videoId || n.id;
    if (seenVideoOrId.has(dedupeId)) continue;
    seenVideoOrId.add(dedupeId);

    entries.push({
      notificationId: n.id,
      channelId: n.channelId,
      channelName: n.author,
      videoId: n.videoId,
      seriesId: n.seriesId,
      title: n.title,
      kind:
        n.type === 'release_reminder'
          ? 'episode'
          : n.type === 'upload'
            ? 'video'
            : n.type === 'comment'
              ? 'comment'
              : 'system',
      isPriority: decision.isPriority,
      targetUrl: n.targetUrl,
      createdAt: n.createdAt || new Date(nowMs).toISOString(),
    });
  }

  // Sort priority entries first
  entries.sort((a, b) => {
    if (a.isPriority !== b.isPriority) return a.isPriority ? -1 : 1;
    return Date.parse(b.createdAt) - Date.parse(a.createdAt);
  });

  const local = getLocalClockParts(nowMs, prefs.timezone);
  const periodKey =
    cadence === 'weekly'
      ? `${local.year}-W${String(Math.ceil(local.day / 7)).padStart(2, '0')}-${local.month}`
      : local.dateKey;

  const isEn = resolveLang(input.lang) === 'en';
  const uniqueChannels = new Set(entries.map((e) => e.channelId || e.channelName));
  const summaryText =
    entries.length === 0
      ? ltf("noNewUpdatesForDigest", "Belum ada pembaruan baru untuk ringkasan {value1} ({periodKey}).", { value1: lt(cadence === 'weekly' ? 'weekly' : 'daily', cadence === 'weekly' ? 'mingguan' : 'harian', resolveLang(input.lang)), periodKey }, resolveLang(input.lang))
      : ltf("updatesFromChannels", "{entriesCount} pembaruan dari {size} kanal ({value3}).", { entriesCount: entries.length, size: uniqueChannels.size, value3: lt(cadence === 'weekly' ? 'Weekly' : 'Daily', cadence === 'weekly' ? 'Mingguan' : 'Harian', resolveLang(input.lang)) }, resolveLang(input.lang));

  const digestDoc: NotificationDigestDoc = {
    id: `digest_${input.uid}_${cadence}_${periodKey}`,
    uid: input.uid,
    cadence,
    periodKey,
    totalItems: entries.length,
    channelGroupsCount: uniqueChannels.size,
    summaryText,
    items: entries,
    deliveredInAppAt: input.previewOnly ? undefined : new Date(nowMs).toISOString(),
    createdAt: new Date(nowMs).toISOString(),
  };

  if (!input.previewOnly && entries.length > 0) {
    await idbPut('notification_digests', digestDoc);
    // Deliver single deduplicated in-app digest summary card
    const notifId = `notif_digest_${input.uid}_${cadence}_${periodKey}`;
    await idbPut('notifications', {
      id: notifId,
      recipientUid: input.uid,
      author: 'KuroTube Digest',
      title: ltf("digestUpdates", "Ringkasan {value1}: {entriesCount} pembaruan", { value1: lt(cadence === 'weekly' ? 'Weekly' : 'Daily', cadence === 'weekly' ? 'Mingguan' : 'Harian', resolveLang(input.lang)), entriesCount: entries.length }, resolveLang(input.lang)),
      message: summaryText,
      timeAgo: lt("Just now", "Baru saja", resolveLang(input.lang)),
      read: false,
      type: 'digest',
      section: 'today',
      targetUrl: '/notifications',
      dedupeKey: notifId,
      createdAt: new Date(nowMs).toISOString(),
    });
  }

  return digestDoc;
}

export async function listUserDigests(uid: string): Promise<NotificationDigestDoc[]> {
  if (!uid) return [];
  const all = await idbGetAll<NotificationDigestDoc>('notification_digests').catch(() => []);
  return all
    .filter((d) => d.uid === uid)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 20);
}

export interface WebPushCapabilityStatus {
  supportedByBrowser: boolean;
  serviceWorkerAvailable: boolean;
  permission: 'granted' | 'denied' | 'default' | 'unsupported';
  vapidServerConfigured: boolean;
  statusMessage: string;
}

export function getWebPushCapabilityStatus(lang?: Language): WebPushCapabilityStatus {
  const isEn = resolveLang(lang) === 'en';
  const hasNotification = typeof window !== 'undefined' && 'Notification' in window;
  const swAvailable = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  const vapidKey =
    (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_VAPID_PUBLIC_KEY) || '';
  const vapidServerConfigured = Boolean(String(vapidKey).trim());
  const permission: WebPushCapabilityStatus['permission'] = hasNotification
    ? (window.Notification.permission as any) || 'default'
    : 'unsupported';

  let statusMessage = '';
  if (!hasNotification) {
    statusMessage = lt("This browser / Android WebView does not support the Web Notification API. Alerts will still be delivered to your in-app notifications.", "Browser / Android WebView ini tidak mendukung Web Notification API. Pengiriman tetap masuk ke daftar notifikasi dalam aplikasi.", resolveLang(lang));
  } else if (permission === 'denied') {
    statusMessage = lt("Browser notification permission is denied. Enable it in your browser site settings.", "Izin notifikasi browser ditolak. Aktifkan melalui pengaturan situs browser Anda.", resolveLang(lang));
  } else if (!vapidServerConfigured) {
    statusMessage = lt("Local notification permission is available, but VAPID / FCM background push is not configured in this local runtime — remote background push when closed requires server deployment.", "Izin notifikasi lokal tersedia, namun server VAPID / FCM background push belum dikonfigurasi pada runtime lokal — push jarak jauh saat tab tertutup memerlukan deployment server/Cloud Function.", resolveLang(lang));
  } else {
    statusMessage = lt("Web Push is ready to receive notifications when permitted.", "Web Push siap menerima notifikasi ketika diizinkan.", resolveLang(lang));
  }

  return {
    supportedByBrowser: hasNotification,
    serviceWorkerAvailable: swAvailable,
    permission,
    vapidServerConfigured,
    statusMessage,
  };
}

export async function requestAndSaveWebPushPermission(
  uid: string,
  lang?: Language
): Promise<{
  status: WebPushCapabilityStatus;
  saved: PushSubscriptionDoc;
}> {
  let cap = getWebPushCapabilityStatus(lang);
  if (cap.supportedByBrowser && cap.permission === 'default') {
    try {
      await window.Notification.requestPermission();
    } catch {}
    cap = getWebPushCapabilityStatus(lang);
  }

  const record: PushSubscriptionDoc = {
    id: `${uid}_browser`,
    uid,
    permissionState: cap.permission,
    serverConfigured: cap.vapidServerConfigured,
    updatedAt: new Date().toISOString(),
  };
  await idbPut('push_subscriptions', record).catch(() => {});

  if (cap.permission === 'granted') {
    await saveNotificationPreferences(uid, { webPushEnabled: true }).catch(() => {});
  } else {
    await saveNotificationPreferences(uid, { webPushEnabled: false }).catch(() => {});
  }

  return { status: cap, saved: record };
}

export async function dispatchLocalWebPushIfPermitted(input: {
  uid: string;
  channelId?: string;
  title: string;
  body: string;
  nowMs?: number;
}): Promise<{ delivered: boolean; reason?: string }> {
  const prefs = await getNotificationPreferences(input.uid);
  const decision = resolveEffectiveChannelRule(prefs, input.channelId, input.nowMs);

  if (decision.muted) {
    return { delivered: false, reason: 'channel_muted' };
  }
  if (decision.inQuietHours) {
    return { delivered: false, reason: 'quiet_hours_active' };
  }
  if (!decision.allowWebPush) {
    return { delivered: false, reason: 'rule_or_push_disabled' };
  }

  const cap = getWebPushCapabilityStatus();
  if (!cap.supportedByBrowser || cap.permission !== 'granted') {
    return { delivered: false, reason: `permission_${cap.permission}` };
  }

  try {
    new window.Notification(input.title, {
      body: input.body,
      tag: input.channelId ? `kurotube_${input.channelId}` : 'kurotube_alert',
    });
    return { delivered: true };
  } catch (err: any) {
    return { delivered: false, reason: err?.message || 'notification_ctor_failed' };
  }
}
