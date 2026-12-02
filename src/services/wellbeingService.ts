import {
  ChannelDoc,
  ChannelPlaybackPrefDoc,
  ClipDoc,
  Language,
  PlaylistDoc,
  ViewerNoteDoc,
  WellbeingLogDoc,
  WellbeingSettings,
} from '../types';
import { UserSubProfile } from './types';
import {
  buildLibraryPortabilityBundle,
  parseLibraryPortabilityInput,
} from '../utils/libraryPortability';
import { authService, dataService } from './index';
import { idbGetAll } from './local/indexedDb';
import { saveCreatorPlaylist } from './studioService';
import {
  getFollowedChannels,
  getUserHistoryDetails,
  getUserPlaylists,
  toggleSubscribeChannel,
} from './videoService';
import { lt, ltf } from '../i18n/langHelper';

export const WELLBEING_UPDATED_EVENT = 'kurotube:wellbeing-updated';
const WELLBEING_SETTINGS_KEY = 'kurotube_wellbeing_settings_v1';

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

const DEFAULT_SETTINGS: WellbeingSettings = {
  dailyLimitEnabled: false,
  dailyLimitMinutes: 90,
  breakReminderEnabled: false,
  breakIntervalMinutes: 45,
  bedtimeEnabled: false,
  bedtimeStartHour: 22,
  bedtimeStartMinute: 0,
  bedtimeEndHour: 6,
  bedtimeEndMinute: 0,
  bedtimeManualOverride: false,
};

function settingsKeyForUid(uid?: string): string {
  return uid ? `${WELLBEING_SETTINGS_KEY}_${uid}` : WELLBEING_SETTINGS_KEY;
}

export function getWellbeingSettings(): WellbeingSettings {
  const uid = authService.getCurrentUser()?.id;
  try {
    const raw =
      localStorage.getItem(settingsKeyForUid(uid)) ||
      localStorage.getItem(WELLBEING_SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      dailyLimitEnabled: Boolean(parsed.dailyLimitEnabled),
      dailyLimitMinutes: Math.max(10, Math.min(600, Number(parsed.dailyLimitMinutes) || 90)),
      breakReminderEnabled: parsed.breakReminderEnabled === true,
      breakIntervalMinutes: Math.max(10, Math.min(180, Number(parsed.breakIntervalMinutes) || 45)),
      bedtimeEnabled: Boolean(parsed.bedtimeEnabled),
      bedtimeStartHour: Math.max(0, Math.min(23, Number(parsed.bedtimeStartHour ?? 22))),
      bedtimeStartMinute: Math.max(0, Math.min(59, Number(parsed.bedtimeStartMinute ?? 0))),
      bedtimeEndHour: Math.max(0, Math.min(23, Number(parsed.bedtimeEndHour ?? 6))),
      bedtimeEndMinute: Math.max(0, Math.min(59, Number(parsed.bedtimeEndMinute ?? 0))),
      bedtimeManualOverride: Boolean(parsed.bedtimeManualOverride),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveWellbeingSettings(patch: Partial<WellbeingSettings>): WellbeingSettings {
  const uid = authService.getCurrentUser()?.id;
  const next: WellbeingSettings = {
    ...getWellbeingSettings(),
    ...patch,
  };
  try {
    localStorage.setItem(settingsKeyForUid(uid), JSON.stringify(next));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(WELLBEING_UPDATED_EVENT, { detail: next }));
    }
  } catch {}
  return next;
}

export function isBedtimeActiveNow(
  settings: WellbeingSettings,
  now: Date = new Date()
): boolean {
  if (settings.bedtimeManualOverride) return true;
  if (!settings.bedtimeEnabled) return false;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = settings.bedtimeStartHour * 60 + Number(settings.bedtimeStartMinute ?? 0);
  const endMinutes = settings.bedtimeEndHour * 60 + Number(settings.bedtimeEndMinute ?? 0);
  if (startMinutes === endMinutes) return false;
  if (startMinutes < endMinutes) {
    return nowMinutes >= startMinutes && nowMinutes < endMinutes;
  }
  // Wraps across midnight (e.g., 22:00 -> 06:00)
  return nowMinutes >= startMinutes || nowMinutes < endMinutes;
}

export function getDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function recordRealWatchProgress(input: {
  video: {
    id: string;
    channelId?: string;
    channelName?: string;
    zone?: string;
    isDemo?: boolean;
  };
  deltaSec: number;
}): Promise<void> {
  // CRITICAL: Demo data must NEVER count toward Digital Wellbeing or KuroWrapped,
  // and this telemetry NEVER awards gamification EXP (avoiding double counting).
  if (!input.video?.id || input.video.isDemo === true) return;
  const delta = Math.max(1, Math.min(300, Math.round(input.deltaSec)));
  const user = authService.getCurrentUser();
  if (!user) return;

  const dateKey = getDateKey();
  const docId = `${user.id}_${dateKey}`;
  const existing = await dataService.getDocument<WellbeingLogDoc>('wellbeing_logs', docId);

  const zone = (input.video.zone || 'anime').toLowerCase();
  const chId = input.video.channelId || `ch_${input.video.channelName || 'unknown'}`;
  const chName = input.video.channelName || (resolveLang() === 'en' ? 'Creator' : 'Kreator');

  const byZoneSec = { ...(existing?.byZoneSec || {}) };
  byZoneSec[zone] = (byZoneSec[zone] || 0) + delta;

  const byChannel = { ...(existing?.byChannel || {}) };
  byChannel[chId] = {
    channelName: chName,
    sec: (byChannel[chId]?.sec || 0) + delta,
  };

  const watchedSet = new Set(existing?.watchedVideoIds || []);
  watchedSet.add(input.video.id);
  const watchedVideoIds = Array.from(watchedSet);

  const nextLog: WellbeingLogDoc = {
    id: docId,
    uid: user.id,
    dateKey,
    totalSec: (existing?.totalSec || 0) + delta,
    byZoneSec,
    byChannel,
    videosCount: watchedVideoIds.length,
    watchedVideoIds,
    updatedAt: new Date().toISOString(),
  };

  await dataService.setDocument('wellbeing_logs', docId, nextLog);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(WELLBEING_UPDATED_EVENT));
  }
}

export function aggregateWellbeingLogsForDays(
  logs: WellbeingLogDoc[],
  days = 7,
  referenceDate: Date = new Date(),
  lang?: Language
): {
  totalSec: number;
  dailyBars: Array<{ dateKey: string; label: string; minutes: number }>;
  topZones: Array<{ zone: string; minutes: number }>;
  topChannels: Array<{ channelId: string; channelName: string; minutes: number }>;
  videosCount: number;
} {
  const activeLang = resolveLang(lang);
  const intlLocale = activeLang === 'en' ? 'en-US' : 'id-ID';
  const byKey = new Map(logs.map((l) => [l.dateKey, l]));
  const dailyBars: Array<{ dateKey: string; label: string; minutes: number }> = [];
  const zoneTotals = new Map<string, number>();
  const channelTotals = new Map<string, { channelName: string; sec: number }>();
  const videoIds = new Set<string>();
  let totalSec = 0;

  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(referenceDate);
    dt.setDate(referenceDate.getDate() - i);
    const key = getDateKey(dt);
    const label = dt.toLocaleDateString(intlLocale, { weekday: 'short' });
    const log = byKey.get(key);
    const sec = log?.totalSec || 0;
    totalSec += sec;
    dailyBars.push({
      dateKey: key,
      label,
      minutes: Math.round(sec / 60),
    });

    if (log) {
      for (const vid of log.watchedVideoIds || []) videoIds.add(vid);
      for (const [z, zSec] of Object.entries(log.byZoneSec || {})) {
        zoneTotals.set(z, (zoneTotals.get(z) || 0) + zSec);
      }
      for (const [chId, chVal] of Object.entries(log.byChannel || {})) {
        const prev = channelTotals.get(chId);
        channelTotals.set(chId, {
          channelName: chVal.channelName,
          sec: (prev?.sec || 0) + chVal.sec,
        });
      }
    }
  }

  const topZones = Array.from(zoneTotals.entries())
    .map(([zone, sec]) => ({ zone, minutes: Math.round(sec / 60) }))
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 5);

  const topChannels = Array.from(channelTotals.entries())
    .map(([channelId, info]) => ({
      channelId,
      channelName: info.channelName,
      minutes: Math.round(info.sec / 60),
    }))
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 5);

  return {
    totalSec,
    dailyBars,
    topZones,
    topChannels,
    videosCount: videoIds.size,
  };
}

export async function getWellbeingDashboardSummary(lang?: Language) {
  const activeLang = resolveLang(lang);
  const user = authService.getCurrentUser();
  const settings = getWellbeingSettings();
  const todayKey = getDateKey();

  const logs = user
    ? (
        await dataService.queryDocuments<WellbeingLogDoc>('wellbeing_logs', {
          filters: [{ field: 'uid', op: '==', value: user.id }],
          limit: 400,
        })
      ).docs
    : [];

  const weekly = aggregateWellbeingLogsForDays(logs, 7, new Date(), activeLang);
  const todayLog = logs.find((l) => l.dateKey === todayKey);
  const todayMinutes = Math.round((todayLog?.totalSec || 0) / 60);
  const weeklyTotalMinutes = Math.round(weekly.totalSec / 60);
  const dailyLimitReached = settings.dailyLimitEnabled && todayMinutes >= settings.dailyLimitMinutes;

  return {
    todayMinutes,
    weeklyTotalMinutes,
    videosWatchedThisWeek: weekly.videosCount,
    dailyBars: weekly.dailyBars,
    topZones: weekly.topZones,
    topChannels: weekly.topChannels,
    dailyLimitEnabled: settings.dailyLimitEnabled,
    dailyLimitMinutes: settings.dailyLimitMinutes,
    dailyLimitReached,
    bedtimeActive: isBedtimeActiveNow(settings),
    settings,
  };
}

export async function getKidsWeeklyReport(lang?: Language): Promise<{
  kidsProfile: UserSubProfile | null;
  activeInKidsMode: boolean;
  weeklyMinutes: number;
  videosWatched: number;
  topZones: Array<{ zone: string; minutes: number }>;
}> {
  const activeLang = resolveLang(lang);
  const user = authService.getCurrentUser();
  const kidsProfile = user?.profiles?.find((p) => p.type === 'kids') || null;
  const activeProfile = user?.profiles?.find((p) => p.id === user.activeProfileId);
  const activeInKidsMode = Boolean(user?.preferences?.kidsMode || activeProfile?.type === 'kids');

  if (!user) {
    return {
      kidsProfile: null,
      activeInKidsMode: false,
      weeklyMinutes: 0,
      videosWatched: 0,
      topZones: [],
    };
  }

  const logsRes = await dataService.queryDocuments<WellbeingLogDoc>('wellbeing_logs', {
    filters: [{ field: 'uid', op: '==', value: user.id }],
    limit: 60,
  });
  const agg = aggregateWellbeingLogsForDays(logsRes.docs, 7, new Date(), activeLang);

  return {
    kidsProfile,
    activeInKidsMode,
    weeklyMinutes: Math.round(agg.totalSec / 60),
    videosWatched: agg.videosCount,
    topZones: agg.topZones,
  };
}

// =========================================================================
// H. KuroWrapped Yearly Recap & Shareable Mascot Card + Full Data Export
// =========================================================================

export interface KuroWrappedRecap {
  year: number;
  hasRealData: boolean;
  totalMinutes: number;
  totalHours: number;
  activeDays: number;
  videosCount: number;
  clipsCreatedCount: number;
  notesSavedCount: number;
  topChannels: Array<{ channelName: string; minutes: number }>;
  topZones: Array<{ zone: string; minutes: number }>;
}

export async function computeKuroWrappedRecap(
  year: number = new Date().getFullYear()
): Promise<KuroWrappedRecap> {
  const user = authService.getCurrentUser();
  if (!user) {
    return {
      year,
      hasRealData: false,
      totalMinutes: 0,
      totalHours: 0,
      activeDays: 0,
      videosCount: 0,
      clipsCreatedCount: 0,
      notesSavedCount: 0,
      topChannels: [],
      topZones: [],
    };
  }

  const prefix = `${year}-`;
  const [logsRes, notesRes, clipsRes] = await Promise.all([
    dataService.queryDocuments<WellbeingLogDoc>('wellbeing_logs', {
      filters: [{ field: 'uid', op: '==', value: user.id }],
      limit: 400,
    }),
    dataService.queryDocuments<ViewerNoteDoc>('viewer_notes', {
      filters: [{ field: 'uid', op: '==', value: user.id }],
      limit: 500,
    }),
    dataService.queryDocuments<ClipDoc>('clips', {
      filters: [{ field: 'creatorUid', op: '==', value: user.id }],
      limit: 500,
    }),
  ]);

  const yearLogs = logsRes.docs.filter((l) => l.dateKey.startsWith(prefix));
  const zoneSec = new Map<string, number>();
  const chSec = new Map<string, { channelName: string; sec: number }>();
  const vids = new Set<string>();
  let totalSec = 0;

  for (const log of yearLogs) {
    totalSec += log.totalSec || 0;
    for (const v of log.watchedVideoIds || []) vids.add(v);
    for (const [z, s] of Object.entries(log.byZoneSec || {})) {
      zoneSec.set(z, (zoneSec.get(z) || 0) + s);
    }
    for (const [cId, info] of Object.entries(log.byChannel || {})) {
      const prev = chSec.get(cId);
      chSec.set(cId, { channelName: info.channelName, sec: (prev?.sec || 0) + info.sec });
    }
  }

  const totalMinutes = Math.round(totalSec / 60);
  const topZones = Array.from(zoneSec.entries())
    .map(([zone, s]) => ({ zone, minutes: Math.round(s / 60) }))
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 5);
  const topChannels = Array.from(chSec.values())
    .map((c) => ({ channelName: c.channelName, minutes: Math.round(c.sec / 60) }))
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 5);

  const clipsCreatedCount = clipsRes.docs.filter((c) => (c.createdAt || '').startsWith(prefix)).length;
  const notesSavedCount = notesRes.docs.filter((n) => (n.createdAt || '').startsWith(prefix)).length;

  return {
    year,
    hasRealData: totalMinutes > 0 || vids.size > 0 || clipsCreatedCount > 0 || notesSavedCount > 0,
    totalMinutes,
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
    activeDays: yearLogs.filter((l) => l.totalSec > 0).length,
    videosCount: vids.size,
    clipsCreatedCount,
    notesSavedCount,
    topChannels,
    topZones,
  };
}

export async function renderKuroWrappedCardBlob(
  recap: KuroWrappedRecap,
  displayName?: string,
  lang?: Language
): Promise<Blob> {
  const isEn = resolveLang(lang) === 'en';
  const resolvedDisplayName = displayName || (lt("KuroTube Viewer", "Penonton KuroTube", resolveLang(lang)));
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(lt("Canvas is unavailable.", "Kanvas tidak tersedia.", resolveLang(lang)));

  // Obsidian navy & cyan/sakura gradient background
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#040814');
  grad.addColorStop(0.55, '#0b1830');
  grad.addColorStop(1, '#1a102b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative glow orbs
  ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.beginPath();
  ctx.arc(880, 220, 260, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(244, 114, 182, 0.12)';
  ctx.beginPath();
  ctx.arc(180, 1120, 240, 0, Math.PI * 2);
  ctx.fill();

  // Header badge
  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 32px sans-serif';
  ctx.fillText(`KUROWRAPPED ${recap.year}`, 72, 110);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 60px sans-serif';
  ctx.fillText(resolvedDisplayName.slice(0, 26), 72, 190);

  // Drawn Kuro octopus silhouette badge (zero emojis!)
  ctx.save();
  ctx.translate(910, 145);
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#040814';
  ctx.beginPath();
  ctx.arc(-18, -6, 8, 0, Math.PI * 2);
  ctx.arc(18, -6, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#040814';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 8, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();

  // Stat cards
  const stats = [
    {
      label: lt("TOTAL WATCH TIME (REAL)", "TOTAL MENONTON (NYATA)", resolveLang(lang)),
      val: ltf("minsHrs", "{totalMinutes} menit ({totalHours} jam)", { totalMinutes: recap.totalMinutes, totalHours: recap.totalHours }, resolveLang(lang)),
    },
    {
      label: lt("ACTIVE DAYS & VIDEOS", "HARI AKTIF & VIDEO", resolveLang(lang)),
      val: ltf("daysVideos", "{activeDays} hari • {videosCount} video", { activeDays: recap.activeDays, videosCount: recap.videosCount }, resolveLang(lang)),
    },
    {
      label: lt("CLIPS & NOTES", "KLIP & CATATAN", resolveLang(lang)),
      val: ltf("clipsNotes", "{clipsCreatedCount} klip • {notesSavedCount} catatan", { clipsCreatedCount: recap.clipsCreatedCount, notesSavedCount: recap.notesSavedCount }, resolveLang(lang)),
    },
  ];

  stats.forEach((st, idx) => {
    const y = 260 + idx * 175;
    ctx.fillStyle = 'rgba(16, 26, 46, 0.9)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(72, y, width - 144, 145, 28);
    } else {
      ctx.rect(72, y, width - 144, 145);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 24px sans-serif';
    ctx.fillText(st.label, 108, y + 52);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 42px sans-serif';
    ctx.fillText(st.val, 108, y + 108);
  });

  // Top zones & channels
  const noDataLabel = lt("No real activity yet", "Belum ada data riil", resolveLang(lang));
  const minUnit = lt("min", "mnt", resolveLang(lang));

  ctx.fillStyle = '#f472b6';
  ctx.font = '800 28px sans-serif';
  ctx.fillText(lt("TOP ZONES", "ZONA TERATAS", resolveLang(lang)), 72, 835);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 32px sans-serif';
  (recap.topZones.length > 0 ? recap.topZones : [{ zone: noDataLabel, minutes: 0 }])
    .slice(0, 3)
    .forEach((z, idx) => {
      ctx.fillText(`${idx + 1}. ${z.zone.toUpperCase()} (${z.minutes} ${minUnit})`, 72, 892 + idx * 48);
    });

  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 28px sans-serif';
  ctx.fillText(lt("FAVORITE CREATORS", "KREATOR FAVORIT", resolveLang(lang)), 72, 1080);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 32px sans-serif';
  (recap.topChannels.length > 0 ? recap.topChannels : [{ channelName: noDataLabel, minutes: 0 }])
    .slice(0, 3)
    .forEach((c, idx) => {
      ctx.fillText(`${idx + 1}. ${c.channelName} (${c.minutes} ${minUnit})`, 72, 1136 + idx * 48);
    });

  ctx.fillStyle = '#64748b';
  ctx.font = '600 24px sans-serif';
  ctx.fillText(
    lt("KuroTube • Real Stats (No Demo Data)", "KuroTube • Statistik Asli (Tanpa Data Demo)", resolveLang(lang)),
    72,
    1295
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) =>
        b
          ? resolve(b)
          : reject(new Error(lt("Failed to generate KuroWrapped card.", "Gagal membuat kartu KuroWrapped.", resolveLang(lang)))),
      'image/png'
    );
  });
}

export async function exportFullUserDataJson(): Promise<string> {
  const activeLang = resolveLang();
  const user = authService.getCurrentUser();
  const [followed, playlists, history, allNotes, allPrefs, wellbeingSummary, rawDump] =
    await Promise.all([
      getFollowedChannels(),
      getUserPlaylists(user?.id),
      getUserHistoryDetails(activeLang),
      user
        ? dataService.queryDocuments<ViewerNoteDoc>('viewer_notes', {
            filters: [{ field: 'uid', op: '==', value: user.id }],
            limit: 500,
          })
        : Promise.resolve({ docs: [] as ViewerNoteDoc[] }),
      user
        ? dataService.queryDocuments<ChannelPlaybackPrefDoc>('channel_prefs', {
            filters: [{ field: 'uid', op: '==', value: user.id }],
            limit: 200,
          })
        : Promise.resolve({ docs: [] as ChannelPlaybackPrefDoc[] }),
      getWellbeingDashboardSummary(activeLang),
      dataService.exportAllData(),
    ]);

  const userClips = user
    ? (await idbGetAll<ClipDoc>('clips')).filter((c) => c.creatorUid === user.id)
    : [];
  const userWellbeingLogs = user
    ? (await idbGetAll<WellbeingLogDoc>('wellbeing_logs')).filter((l) => l.uid === user.id)
    : [];

  const sanitizedUser = user ? { ...user } : null;
  if (sanitizedUser && 'passwordHash' in sanitizedUser) {
    delete (sanitizedUser as any).passwordHash;
  }

  const portability = buildLibraryPortabilityBundle({
    subscriptions: followed.map((ch) => ({
      channelId: ch.id,
      title: ch.title,
      handle: ch.handle,
    })),
    playlists: playlists.map((pl: any) => ({
      id: pl.id,
      title: pl.title,
      description: pl.description,
      visibility: pl.visibility,
      videoIds: pl.videoIds || [],
    })),
  });

  const payload = {
    schema: 'kurotube.user_export.v2',
    exportedAt: new Date().toISOString(),
    account: sanitizedUser,
    wellbeingSettings: wellbeingSummary.settings,
    wellbeingSummary: {
      todayMinutes: wellbeingSummary.todayMinutes,
      weeklyTotalMinutes: wellbeingSummary.weeklyTotalMinutes,
      topZones: wellbeingSummary.topZones,
      topChannels: wellbeingSummary.topChannels,
    },
    wellbeingLogs: userWellbeingLogs,
    viewerNotes: allNotes.docs,
    clips: userClips,
    channelPreferences: allPrefs.docs,
    history: history.map((h) => ({
      videoId: h.video.id,
      title: h.video.title,
      watchedAt: h.watchedAt,
      progressSeconds: h.progressSeconds,
      completed: h.completed,
    })),
    libraryPortability: portability,
    rawCollectionsSummary: Object.fromEntries(
      Object.entries(rawDump).map(([k, v]) => [k, Array.isArray(v) ? v.length : 0])
    ),
  };

  return JSON.stringify(payload, null, 2);
}

export async function importSubscriptionsAndPlaylists(
  rawText: string,
  lang?: Language
): Promise<{
  importedSubscriptions: number;
  importedPlaylists: number;
}> {
  const isEn = resolveLang(lang) === 'en';
  const user = authService.getCurrentUser();
  if (!user) {
    throw new Error(
      lt("Sign in to import subscriptions or playlists.", "Masuk ke akun untuk mengimpor langganan atau playlist.", resolveLang(lang))
    );
  }

  const parsed = parseLibraryPortabilityInput(rawText);
  let importedSubscriptions = 0;
  let importedPlaylists = 0;

  if (parsed.subscriptions.length > 0) {
    const [allChannelsRes, followed] = await Promise.all([
      dataService.queryDocuments<ChannelDoc>('channels', { limit: 300 }),
      getFollowedChannels(),
    ]);
    const followedSet = new Set(followed.map((c) => c.id));

    for (const sub of parsed.subscriptions) {
      const targetChannel =
        allChannelsRes.docs.find((c) => sub.channelId && c.id === sub.channelId) ||
        allChannelsRes.docs.find(
          (c) => sub.handle && c.handle.toLowerCase() === sub.handle.toLowerCase()
        ) ||
        allChannelsRes.docs.find(
          (c) => sub.title && c.title.toLowerCase() === sub.title.toLowerCase()
        );

      if (targetChannel && !followedSet.has(targetChannel.id)) {
        await toggleSubscribeChannel(targetChannel).catch(() => false);
        followedSet.add(targetChannel.id);
        importedSubscriptions += 1;
      }
    }
  }

  if (parsed.playlists.length > 0) {
    const existingPls = await getUserPlaylists(user.id);
    const existingTitles = new Set(
      existingPls.map((p: PlaylistDoc) => (p.title || '').trim().toLowerCase())
    );
    for (const pl of parsed.playlists) {
      if (existingTitles.has(pl.title.trim().toLowerCase())) continue;
      await saveCreatorPlaylist({
        title: pl.title,
        description: pl.description,
        visibility: pl.visibility || 'private',
        videoIds: pl.videoIds || [],
      });
      existingTitles.add(pl.title.trim().toLowerCase());
      importedPlaylists += 1;
    }
  }

  return { importedSubscriptions, importedPlaylists };
}
