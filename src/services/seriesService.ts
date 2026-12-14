import { authService, dataService, pushService } from './index';
import { idbGetAll, idbPut } from './local/indexedDb';
import { savePlaybackPositionRecord } from '../hooks/usePlaybackPosition';
import { addComment, toVideoItem } from './videoService';
import {
  ChannelDoc,
  CommentDoc,
  EpisodeProgressDoc,
  EpisodeReminderDoc,
  Language,
  ReleaseScheduleDoc,
  SeriesDoc,
  SeriesEpisodeDoc,
  SeriesFollowDoc,
  SeriesRatingDoc,
  SeriesSeasonDoc,
  SeriesWatchlistDoc,
  VideoDoc,
  VideoItem,
  WatchlistStatus,
} from '../types';
import { getIntlLocale, lt, ltf } from '../i18n';

export interface HydratedSeriesEpisode extends SeriesEpisodeDoc {
  video: VideoDoc | null;
  progress: EpisodeProgressDoc | null;
}

export interface HydratedSeriesSeason extends SeriesSeasonDoc {
  episodes: HydratedSeriesEpisode[];
}

export interface SeriesDetailBundle {
  series: SeriesDoc;
  seasons: HydratedSeriesSeason[];
  userFollow: boolean;
  userWatchlist: WatchlistStatus | null;
  userRating: SeriesRatingDoc | null;
  ratingHistogram: Record<number, number>;
}

export interface WatchlistSeriesSummary {
  entry: SeriesWatchlistDoc;
  series: SeriesDoc;
  watchedCount: number;
  totalEpisodes: number;
  nextEpisode: HydratedSeriesEpisode | null;
}

export interface ContinueSeriesPrompt {
  series: SeriesDoc;
  season: SeriesSeasonDoc | null;
  episode: SeriesEpisodeDoc;
  video: VideoDoc;
  progress: EpisodeProgressDoc | null;
  watchedCount: number;
  totalEpisodes: number;
}

export interface ScheduledReleaseItem {
  schedule: ReleaseScheduleDoc;
  localDateKey: string;
  localDayOfWeek: number; // 0 (Sun) .. 6 (Sat)
  localTimeLabel: string;
  localDateTimeLabel: string;
  isToday: boolean;
  countdownMs: number;
  countdownText: string;
  hasReminder: boolean;
  isNotified: boolean;
}

function getLocalDateKeyFromMs(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatReleaseCountdown(diffMs: number, language: Language = 'en'): string {
  if (diffMs <= 0 && diffMs >= -3600_000) {
    return lt("Airing Now", "Baru Tayang", language);
  }
  if (diffMs < -3600_000) {
    return lt("Released", "Sudah Tayang", language);
  }
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (days > 0) return `${days}d ${hours}h ${mins}m ${secs}s`;
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function requireCreatorOrAdmin(ownerUid?: string): NonNullable<ReturnType<typeof authService.getCurrentUser>> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Silakan masuk terlebih dahulu.'));
  if (user.isBanned) throw new Error(lt('Account is restricted.', 'Akun sedang dibatasi.'));
  if (user.role !== 'creator' && user.role !== 'admin') {
    throw new Error(lt('Only creators or admins can manage series.', 'Hanya kreator atau admin yang dapat mengelola serial.'));
  }
  if (ownerUid && ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('You do not have permission to edit series owned by another creator.', 'Anda tidak memiliki izin untuk mengubah serial milik kreator lain.'));
  }
  return user;
}

// =========================================================================
// 1. Creator Series, Seasons & Episodes Management
// =========================================================================

export async function listSeries(opts?: {
  zone?: string;
  ownerUid?: string;
  channelId?: string;
}): Promise<SeriesDoc[]> {
  const [res, seasonsAll, episodesAll] = await Promise.all([
    dataService.queryDocuments<SeriesDoc>('series', { limit: 300 }),
    idbGetAll<SeriesSeasonDoc>('series_seasons').catch(() => []),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
  ]);
  const seasonCounts = new Map<string, number>();
  for (const sn of seasonsAll) {
    seasonCounts.set(sn.seriesId, (seasonCounts.get(sn.seriesId) || 0) + 1);
  }
  const episodeCounts = new Map<string, number>();
  for (const ep of episodesAll) {
    episodeCounts.set(ep.seriesId, (episodeCounts.get(ep.seriesId) || 0) + 1);
  }
  return res.docs
    .filter((s) => {
      if (opts?.zone && opts.zone !== 'all' && s.zone !== opts.zone) return false;
      if (opts?.ownerUid && s.ownerUid !== opts.ownerUid) return false;
      if (opts?.channelId && s.channelId !== opts.channelId) return false;
      return true;
    })
    .map((s) => ({
      ...s,
      seasonsCount: seasonCounts.get(s.id) ?? s.seasonsCount ?? 0,
      episodesCount: episodeCounts.get(s.id) ?? s.episodesCount ?? 0,
    }))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export async function createOrUpdateSeries(input: {
  id?: string;
  title: string;
  synopsis: string;
  coverUrl: string;
  tags?: string[];
  zone?: string;
  status?: SeriesDoc['status'];
  channelId?: string;
  releaseDayOfWeek?: number;
  releaseTimeUtc?: string;
}): Promise<SeriesDoc> {
  const existing = input.id ? await dataService.getDocument<SeriesDoc>('series', input.id) : null;
  const user = requireCreatorOrAdmin(existing?.ownerUid);

  const title = input.title.trim();
  const synopsis = (input.synopsis || '').trim();
  if (!title) throw new Error(lt('Series title is required.', 'Judul serial wajib diisi.'));

  const allChannels = await idbGetAll<ChannelDoc>('channels').catch(() => []);
  const channel =
    (input.channelId ? allChannels.find((c) => c.id === input.channelId) : undefined) ||
    allChannels.find((c) => c.ownerUid === user.id) ||
    allChannels.find((c) => c.id === existing?.channelId);

  const now = new Date().toISOString();
  const cleanTags = Array.from(
    new Set(
      (input.tags || existing?.tags || [])
        .map((t) => t.trim().replace(/^#/, ''))
        .filter(Boolean)
    )
  ).slice(0, 15);

  const doc: SeriesDoc = {
    id: existing?.id || input.id || `ser_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    ownerUid: existing?.ownerUid || user.id,
    channelId: channel?.id || existing?.channelId || `ch_${user.id}`,
    channelName: channel?.title || existing?.channelName || user.displayName,
    channelHandle: channel?.handle || existing?.channelHandle || `@${user.username}`,
    channelAvatar: channel?.avatarUrl || existing?.channelAvatar || user.avatarUrl || './KuroCon.png',
    title,
    synopsis: synopsis || lt('Featured animated series on KuroTube.', 'Serial animasi pilihan di KuroTube.'),
    coverUrl: input.coverUrl?.trim() || existing?.coverUrl || './KuroCon.png',
    tags: cleanTags,
    zone: input.zone || existing?.zone || 'anime',
    status: input.status || existing?.status || 'ongoing',
    releaseDayOfWeek:
      typeof input.releaseDayOfWeek === 'number' ? input.releaseDayOfWeek : existing?.releaseDayOfWeek,
    releaseTimeUtc: input.releaseTimeUtc ?? existing?.releaseTimeUtc,
    followersCount: existing?.followersCount ?? 0,
    ratingAvg: existing?.ratingAvg ?? 0,
    ratingCount: existing?.ratingCount ?? 0,
    isDemo: existing?.isDemo ?? false,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('series', doc.id, doc);
  return doc;
}

export async function deleteSeries(seriesId: string): Promise<void> {
  const existing = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!existing) return;
  requireCreatorOrAdmin(existing.ownerUid);

  const [seasons, episodes, schedules] = await Promise.all([
    idbGetAll<SeriesSeasonDoc>('series_seasons').catch(() => []),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    idbGetAll<ReleaseScheduleDoc>('release_schedule').catch(() => []),
  ]);

  await Promise.all([
    ...episodes.filter((e) => e.seriesId === seriesId).map((e) => dataService.deleteDocument('series_episodes', e.id)),
    ...seasons.filter((s) => s.seriesId === seriesId).map((s) => dataService.deleteDocument('series_seasons', s.id)),
    ...schedules.filter((r) => r.seriesId === seriesId).map((r) => dataService.deleteDocument('release_schedule', r.id)),
  ]);
  await dataService.deleteDocument('series', seriesId);
}

export async function createOrUpdateSeason(input: {
  id?: string;
  seriesId: string;
  seasonNumber: number;
  title: string;
  synopsis?: string;
  releaseYear?: number;
  order?: number;
}): Promise<SeriesSeasonDoc> {
  const series = await dataService.getDocument<SeriesDoc>('series', input.seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));
  requireCreatorOrAdmin(series.ownerUid);

  const title = input.title.trim();
  if (!title) throw new Error(lt('Season title is required.', 'Judul musim wajib diisi.'));

  const existing = input.id ? await dataService.getDocument<SeriesSeasonDoc>('series_seasons', input.id) : null;
  const existingSeasons = (await idbGetAll<SeriesSeasonDoc>('series_seasons')).filter(
    (s) => s.seriesId === input.seriesId
  );

  const now = new Date().toISOString();
  const doc: SeriesSeasonDoc = {
    id: existing?.id || input.id || `ssn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    seriesId: input.seriesId,
    ownerUid: series.ownerUid,
    seasonNumber: Math.max(1, Number(input.seasonNumber) || existingSeasons.length + 1),
    title,
    synopsis: input.synopsis?.trim() ?? existing?.synopsis,
    releaseYear: input.releaseYear ?? existing?.releaseYear ?? new Date().getFullYear(),
    order: typeof input.order === 'number' ? input.order : existing?.order ?? existingSeasons.length + 1,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('series_seasons', doc.id, doc);
  return doc;
}

export async function deleteSeason(seasonId: string): Promise<void> {
  const season = await dataService.getDocument<SeriesSeasonDoc>('series_seasons', seasonId);
  if (!season) return;
  requireCreatorOrAdmin(season.ownerUid);

  const episodes = await idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []);
  await Promise.all(
    episodes.filter((e) => e.seasonId === seasonId).map((e) => dataService.deleteDocument('series_episodes', e.id))
  );
  await dataService.deleteDocument('series_seasons', seasonId);
}

export async function reorderSeasons(seriesId: string, orderedSeasonIds: string[]): Promise<SeriesSeasonDoc[]> {
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));
  requireCreatorOrAdmin(series.ownerUid);

  const all = (await idbGetAll<SeriesSeasonDoc>('series_seasons')).filter((s) => s.seriesId === seriesId);
  const byId = new Map(all.map((s) => [s.id, s]));
  const now = new Date().toISOString();
  const updated: SeriesSeasonDoc[] = [];

  for (let i = 0; i < orderedSeasonIds.length; i++) {
    const item = byId.get(orderedSeasonIds[i]);
    if (!item) continue;
    const next: SeriesSeasonDoc = { ...item, order: i + 1, updatedAt: now };
    await dataService.setDocument('series_seasons', next.id, next);
    updated.push(next);
  }
  return updated;
}

export async function createOrUpdateEpisode(input: {
  id?: string;
  seriesId: string;
  seasonId: string;
  episodeNumber: number;
  title: string;
  coverUrl?: string;
  synopsis?: string;
  releaseDate?: string;
  videoId: string;
  order?: number;
}): Promise<SeriesEpisodeDoc> {
  const series = await dataService.getDocument<SeriesDoc>('series', input.seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));
  requireCreatorOrAdmin(series.ownerUid);

  const season = await dataService.getDocument<SeriesSeasonDoc>('series_seasons', input.seasonId);
  if (!season || season.seriesId !== input.seriesId) {
    throw new Error(lt('Invalid season for this series.', 'Musim tidak valid untuk serial ini.'));
  }
  if (!input.title.trim() || !input.videoId) {
    throw new Error(lt('Episode title and reference video are required.', 'Judul episode dan video referensi wajib diisi.'));
  }

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (!video) throw new Error(lt('Reference video not found in database.', 'Video referensi tidak ditemukan di database.'));

  const existing = input.id ? await dataService.getDocument<SeriesEpisodeDoc>('series_episodes', input.id) : null;
  const seasonEps = (await idbGetAll<SeriesEpisodeDoc>('series_episodes')).filter(
    (e) => e.seasonId === input.seasonId
  );

  const now = new Date().toISOString();
  const parsedRelease = input.releaseDate ? new Date(input.releaseDate) : new Date();
  const releaseIso = Number.isFinite(parsedRelease.getTime()) ? parsedRelease.toISOString() : now;

  const doc: SeriesEpisodeDoc = {
    id: existing?.id || input.id || `sep_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    seriesId: input.seriesId,
    seasonId: input.seasonId,
    ownerUid: series.ownerUid,
    episodeNumber: Math.max(1, Number(input.episodeNumber) || seasonEps.length + 1),
    title: input.title.trim(),
    coverUrl: input.coverUrl?.trim() || video.thumbnailUrl || series.coverUrl,
    synopsis: (input.synopsis || video.description || '').trim(),
    releaseDate: releaseIso,
    videoId: input.videoId,
    durationSec: video.duration || 0,
    order: typeof input.order === 'number' ? input.order : existing?.order ?? seasonEps.length + 1,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('series_episodes', doc.id, doc);

  // Sync video back-reference so WatchPage playlist bar also reflects this Series
  if (video.ownerUid === series.ownerUid || authService.getCurrentUser()?.role === 'admin') {
    await idbPut('videos', {
      ...video,
      seriesId: series.id,
      partNumber: doc.episodeNumber,
      updatedAt: now,
    }).catch(() => {});
  }

  return doc;
}

export async function deleteEpisode(episodeId: string): Promise<void> {
  const existing = await dataService.getDocument<SeriesEpisodeDoc>('series_episodes', episodeId);
  if (!existing) return;
  requireCreatorOrAdmin(existing.ownerUid);
  await dataService.deleteDocument('series_episodes', episodeId);
}

export async function reorderEpisodes(seasonId: string, orderedEpisodeIds: string[]): Promise<SeriesEpisodeDoc[]> {
  const season = await dataService.getDocument<SeriesSeasonDoc>('series_seasons', seasonId);
  if (!season) throw new Error(lt('Season not found.', 'Musim tidak ditemukan.'));
  requireCreatorOrAdmin(season.ownerUid);

  const all = (await idbGetAll<SeriesEpisodeDoc>('series_episodes')).filter((e) => e.seasonId === seasonId);
  const byId = new Map(all.map((e) => [e.id, e]));
  const now = new Date().toISOString();
  const updated: SeriesEpisodeDoc[] = [];

  for (let i = 0; i < orderedEpisodeIds.length; i++) {
    const ep = byId.get(orderedEpisodeIds[i]);
    if (!ep) continue;
    const next: SeriesEpisodeDoc = { ...ep, order: i + 1, episodeNumber: i + 1, updatedAt: now };
    await dataService.setDocument('series_episodes', next.id, next);
    updated.push(next);
  }
  return updated;
}

// =========================================================================
// 2. Series Detail, Follow, Rating, Watchlist & Isolated Discussion
// =========================================================================

export async function getSeriesDetail(seriesId: string): Promise<SeriesDetailBundle | null> {
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) return null;

  const user = authService.getCurrentUser();
  const [seasonsAll, episodesAll, videosAll, ratingsAll, progressAll, followDoc, watchlistDoc] =
    await Promise.all([
      idbGetAll<SeriesSeasonDoc>('series_seasons'),
      idbGetAll<SeriesEpisodeDoc>('series_episodes'),
      idbGetAll<VideoDoc>('videos'),
      idbGetAll<SeriesRatingDoc>('series_ratings'),
      user ? idbGetAll<EpisodeProgressDoc>('episode_progress') : Promise.resolve([]),
      user ? dataService.getDocument<SeriesFollowDoc>('series_follows', `${user.id}_${seriesId}`).catch(() => null) : Promise.resolve(null),
      user ? dataService.getDocument<SeriesWatchlistDoc>('series_watchlist', `${user.id}_${seriesId}`).catch(() => null) : Promise.resolve(null),
    ]);

  const videoMap = new Map(videosAll.map((v) => [v.id, v]));
  const progressMap = new Map(
    progressAll.filter((p) => p.uid === user?.id).map((p) => [p.videoId, p])
  );

  const seriesSeasons = seasonsAll
    .filter((s) => s.seriesId === seriesId)
    .sort((a, b) => a.order - b.order || a.seasonNumber - b.seasonNumber);

  const seriesEpisodes = episodesAll.filter((e) => e.seriesId === seriesId);
  const hydratedSeasons: HydratedSeriesSeason[] = seriesSeasons.map((season) => {
    const eps = seriesEpisodes
      .filter((e) => e.seasonId === season.id)
      .sort((a, b) => a.order - b.order || a.episodeNumber - b.episodeNumber)
      .map((e) => ({
        ...e,
        video: videoMap.get(e.videoId) || null,
        progress: progressMap.get(e.videoId) || null,
      }));
    return { ...season, episodes: eps };
  });

  const seriesRatings = ratingsAll.filter((r) => r.seriesId === seriesId);
  const histogram: Record<number, number> = {};
  for (let i = 1; i <= 10; i++) histogram[i] = 0;
  for (const r of seriesRatings) {
    const bucket = Math.min(10, Math.max(1, Math.round(r.score)));
    histogram[bucket] = (histogram[bucket] || 0) + 1;
  }
  const userRating = user ? seriesRatings.find((r) => r.uid === user.id) || null : null;

  return {
    series,
    seasons: hydratedSeasons,
    userFollow: Boolean(followDoc),
    userWatchlist: watchlistDoc?.status || null,
    userRating,
    ratingHistogram: histogram,
  };
}

export async function toggleFollowSeries(seriesId: string): Promise<{ following: boolean; followersCount: number }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to follow this series.', 'Masuk ke akun untuk mengikuti serial.'));
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));

  const docId = `${user.id}_${seriesId}`;
  const existing = await dataService.getDocument<SeriesFollowDoc>('series_follows', docId);
  let following = false;

  if (existing) {
    await dataService.deleteDocument('series_follows', docId);
    following = false;
  } else {
    const followDoc: SeriesFollowDoc = {
      id: docId,
      uid: user.id,
      seriesId,
      createdAt: new Date().toISOString(),
    };
    await dataService.setDocument('series_follows', docId, followDoc);
    following = true;
  }

  const allFollows = (await idbGetAll<SeriesFollowDoc>('series_follows')).filter((f) => f.seriesId === seriesId);
  const nextCount = Math.max(following ? 1 : 0, allFollows.length);
  await idbPut('series', {
    ...series,
    followersCount: nextCount,
    updatedAt: new Date().toISOString(),
  });

  return { following, followersCount: nextCount };
}

export async function setWatchlistStatus(
  seriesId: string,
  status: WatchlistStatus | null
): Promise<WatchlistStatus | null> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to save to your watchlist.', 'Masuk ke akun untuk menyimpan watchlist.'));
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));

  const docId = `${user.id}_${seriesId}`;
  if (!status) {
    await dataService.deleteDocument('series_watchlist', docId);
    return null;
  }

  const doc: SeriesWatchlistDoc = {
    id: docId,
    uid: user.id,
    seriesId,
    status,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('series_watchlist', docId, doc);
  return status;
}

export async function getUserWatchlist(uid?: string): Promise<WatchlistSeriesSummary[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];

  const [entriesAll, seriesAll, seasonsAll, episodesAll, videosAll, progressAll] = await Promise.all([
    idbGetAll<SeriesWatchlistDoc>('series_watchlist'),
    idbGetAll<SeriesDoc>('series'),
    idbGetAll<SeriesSeasonDoc>('series_seasons'),
    idbGetAll<SeriesEpisodeDoc>('series_episodes'),
    idbGetAll<VideoDoc>('videos'),
    idbGetAll<EpisodeProgressDoc>('episode_progress'),
  ]);

  const seriesMap = new Map(seriesAll.map((s) => [s.id, s]));
  const videoMap = new Map(videosAll.map((v) => [v.id, v]));
  const progressMap = new Map(progressAll.filter((p) => p.uid === targetUid).map((p) => [p.videoId, p]));

  return entriesAll
    .filter((e) => e.uid === targetUid && seriesMap.has(e.seriesId))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .map((entry) => {
      const series = seriesMap.get(entry.seriesId)!;
      const orderedEps = getOrderedSeriesEpisodesFromLists(entry.seriesId, seasonsAll, episodesAll);
      const hydrated: HydratedSeriesEpisode[] = orderedEps.map((e) => ({
        ...e,
        video: videoMap.get(e.videoId) || null,
        progress: progressMap.get(e.videoId) || null,
      }));
      const watchedCount = hydrated.filter((e) => e.progress?.watched).length;
      const nextEpisode = hydrated.find((e) => !e.progress?.watched) || hydrated[0] || null;
      return {
        entry,
        series,
        watchedCount,
        totalEpisodes: hydrated.length,
        nextEpisode,
      };
    });
}

export async function submitSeriesRating(
  seriesId: string,
  score: number,
  review?: string
): Promise<{ ratingAvg: number; ratingCount: number; userScore: number }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to rate this series.', 'Masuk ke akun untuk memberi rating serial.'));
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));

  const cleanScore = Math.round(Number(score));
  if (!Number.isFinite(cleanScore) || cleanScore < 1 || cleanScore > 10) {
    throw new Error(lt('Rating score must be between 1 and 10.', 'Skor rating harus antara 1 sampai 10.'));
  }

  const docId = `${user.id}_${seriesId}`;
  const doc: SeriesRatingDoc = {
    id: docId,
    uid: user.id,
    seriesId,
    score: cleanScore,
    review: review?.trim() || undefined,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('series_ratings', docId, doc);

  const allRatings = (await idbGetAll<SeriesRatingDoc>('series_ratings')).filter((r) => r.seriesId === seriesId);
  const count = allRatings.length;
  const avg = count > 0 ? Math.round((allRatings.reduce((acc, r) => acc + r.score, 0) / count) * 10) / 10 : 0;

  await idbPut('series', {
    ...series,
    ratingAvg: avg,
    ratingCount: count,
    updatedAt: new Date().toISOString(),
  });

  return { ratingAvg: avg, ratingCount: count, userScore: cleanScore };
}

export function getSeriesDiscussionTargetId(seriesId: string): string {
  return `series:${seriesId}`;
}

export async function getSeriesDiscussion(seriesId: string): Promise<CommentDoc[]> {
  const targetId = getSeriesDiscussionTargetId(seriesId);
  const res = await dataService.queryDocuments<CommentDoc>('comments', {
    filters: [{ field: 'videoId', op: '==', value: targetId }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 200,
  });
  return res.docs.filter((c) => !c.isHidden);
}

export async function addSeriesDiscussionComment(
  seriesId: string,
  text: string,
  parentId: string | null = null
): Promise<CommentDoc> {
  const series = await dataService.getDocument<SeriesDoc>('series', seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));
  return addComment(getSeriesDiscussionTargetId(seriesId), text, parentId);
}

// =========================================================================
// 3. Episode Progress (>= 90% Watched), Autoplay Next & Continue Watching
// =========================================================================

function getOrderedSeriesEpisodesFromLists(
  seriesId: string,
  seasonsAll: SeriesSeasonDoc[],
  episodesAll: SeriesEpisodeDoc[]
): SeriesEpisodeDoc[] {
  const seasonOrderMap = new Map(
    seasonsAll
      .filter((s) => s.seriesId === seriesId)
      .sort((a, b) => a.order - b.order || a.seasonNumber - b.seasonNumber)
      .map((s, idx) => [s.id, idx])
  );
  return episodesAll
    .filter((e) => e.seriesId === seriesId)
    .sort((a, b) => {
      const sa = seasonOrderMap.get(a.seasonId) ?? 999;
      const sb = seasonOrderMap.get(b.seasonId) ?? 999;
      if (sa !== sb) return sa - sb;
      return a.order - b.order || a.episodeNumber - b.episodeNumber;
    });
}

export async function syncEpisodePlaybackProgress(input: {
  videoId: string;
  currentTimeSec: number;
  durationSec: number;
}): Promise<EpisodeProgressDoc | null> {
  const user = authService.getCurrentUser();
  if (!user || !input.videoId) return null;

  const dur = Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : 0;
  const cur = Number.isFinite(input.currentTimeSec) && input.currentTimeSec >= 0 ? input.currentTimeSec : 0;
  const ratio = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;
  const thresholdReached = dur > 0 && ratio >= 0.9;

  const docId = `${user.id}_${input.videoId}`;
  const [existing, allEpisodes] = await Promise.all([
    idbGetAll<EpisodeProgressDoc>('episode_progress').then((all) => all.find((p) => p.id === docId) || null),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
  ]);
  const ep = allEpisodes.find((e) => e.videoId === input.videoId);

  const watched = Boolean(existing?.watched || thresholdReached);
  const nextDoc: EpisodeProgressDoc = {
    id: docId,
    uid: user.id,
    videoId: input.videoId,
    seriesId: ep?.seriesId || existing?.seriesId,
    seasonId: ep?.seasonId || existing?.seasonId,
    episodeId: ep?.id || existing?.episodeId,
    currentTimeSec: Math.round(cur * 100) / 100,
    durationSec: Math.round(dur * 100) / 100,
    progress: watched ? Math.max(ratio, 0.9) : ratio,
    watched,
    updatedAt: new Date().toISOString(),
  };

  await dataService.setDocument('episode_progress', docId, nextDoc);

  // Also ensure localStorage playback entry reflects watched completion at >= 90%
  if (dur > 0) {
    savePlaybackPositionRecord(input.videoId, cur, dur, { completionThreshold: 0.9 });
  }

  return nextDoc;
}

export async function markEpisodeWatchedManual(
  videoId: string,
  watched: boolean
): Promise<EpisodeProgressDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to mark episode progress.', 'Masuk ke akun untuk menandai progres episode.'));

  const docId = `${user.id}_${videoId}`;
  const [existing, epList, video] = await Promise.all([
    dataService.getDocument<EpisodeProgressDoc>('episode_progress', docId).catch(() => null),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    dataService.getDocument<VideoDoc>('videos', videoId).catch(() => null),
  ]);
  const ep = epList.find((e) => e.videoId === videoId);
  const dur = existing?.durationSec || ep?.durationSec || video?.duration || 100;

  const next: EpisodeProgressDoc = {
    id: docId,
    uid: user.id,
    videoId,
    seriesId: ep?.seriesId || existing?.seriesId,
    seasonId: ep?.seasonId || existing?.seasonId,
    episodeId: ep?.id || existing?.episodeId,
    currentTimeSec: watched ? dur : 0,
    durationSec: dur,
    progress: watched ? 1 : 0,
    watched,
    updatedAt: new Date().toISOString(),
  };

  await dataService.setDocument('episode_progress', docId, next);
  savePlaybackPositionRecord(videoId, watched ? dur : 0, dur, { completionThreshold: 0.9 });
  return next;
}

export async function resolveNextSeriesEpisode(videoId: string): Promise<{
  series: SeriesDoc | null;
  currentEpisode: SeriesEpisodeDoc | null;
  nextEpisode: SeriesEpisodeDoc | null;
  orderedEpisodes: SeriesEpisodeDoc[];
  seasons: SeriesSeasonDoc[];
}> {
  const [episodesAll, seasonsAll] = await Promise.all([
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    idbGetAll<SeriesSeasonDoc>('series_seasons').catch(() => []),
  ]);
  const match = episodesAll.find((e) => e.videoId === videoId) || null;
  if (!match) {
    return { series: null, currentEpisode: null, nextEpisode: null, orderedEpisodes: [], seasons: [] };
  }

  const series = await dataService.getDocument<SeriesDoc>('series', match.seriesId).catch(() => null);
  const seriesSeasons = seasonsAll
    .filter((s) => s.seriesId === match.seriesId)
    .sort((a, b) => a.order - b.order || a.seasonNumber - b.seasonNumber);
  const ordered = getOrderedSeriesEpisodesFromLists(match.seriesId, seriesSeasons, episodesAll);
  const idx = ordered.findIndex((e) => e.id === match.id);
  const nextEpisode = idx >= 0 && idx + 1 < ordered.length ? ordered[idx + 1] : null;

  return {
    series,
    currentEpisode: match,
    nextEpisode,
    orderedEpisodes: ordered,
    seasons: seriesSeasons,
  };
}

export async function getContinueNextEpisodeForUser(uid?: string): Promise<ContinueSeriesPrompt | null> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return null;

  const [watchlistAll, progressAll, seriesAll, seasonsAll, episodesAll, videosAll] = await Promise.all([
    idbGetAll<SeriesWatchlistDoc>('series_watchlist').catch(() => []),
    idbGetAll<EpisodeProgressDoc>('episode_progress').catch(() => []),
    idbGetAll<SeriesDoc>('series').catch(() => []),
    idbGetAll<SeriesSeasonDoc>('series_seasons').catch(() => []),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    idbGetAll<VideoDoc>('videos').catch(() => []),
  ]);

  const seriesMap = new Map(seriesAll.map((s) => [s.id, s]));
  const seasonMap = new Map(seasonsAll.map((s) => [s.id, s]));
  const videoMap = new Map(videosAll.map((v) => [v.id, v]));
  const userProgress = progressAll.filter((p) => p.uid === targetUid);
  const progressByVideo = new Map(userProgress.map((p) => [p.videoId, p]));

  // Candidate series ordered by latest activity (watching watchlist entries + recent episode progress)
  const candidateScores = new Map<string, number>();
  for (const w of watchlistAll) {
    if (w.uid !== targetUid || !seriesMap.has(w.seriesId)) continue;
    if (w.status === 'dropped' || w.status === 'completed') continue;
    const bonus = w.status === 'watching' ? 1_000_000_000 : 0;
    candidateScores.set(w.seriesId, Date.parse(w.updatedAt) + bonus);
  }
  for (const p of userProgress) {
    if (!p.seriesId || !seriesMap.has(p.seriesId)) continue;
    const wl = watchlistAll.find((w) => w.uid === targetUid && w.seriesId === p.seriesId);
    if (wl && (wl.status === 'dropped' || wl.status === 'completed')) continue;
    const prev = candidateScores.get(p.seriesId) || 0;
    const score = Date.parse(p.updatedAt) + 2_000_000_000;
    if (score > prev) candidateScores.set(p.seriesId, score);
  }

  const orderedSeriesIds = Array.from(candidateScores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([sid]) => sid);

  for (const sid of orderedSeriesIds) {
    const series = seriesMap.get(sid);
    if (!series) continue;
    const orderedEps = getOrderedSeriesEpisodesFromLists(sid, seasonsAll, episodesAll);
    if (orderedEps.length === 0) continue;

    const watchedCount = orderedEps.filter((e) => progressByVideo.get(e.videoId)?.watched).length;
    if (watchedCount >= orderedEps.length) continue; // Finished all episodes

    // Prefer in-progress episode first, else first unwatched episode
    const inProgressEp = orderedEps.find((e) => {
      const pr = progressByVideo.get(e.videoId);
      return pr && !pr.watched && pr.currentTimeSec > 0;
    });
    const nextUnwatchedEp = inProgressEp || orderedEps.find((e) => !progressByVideo.get(e.videoId)?.watched);
    if (!nextUnwatchedEp) continue;

    const video = videoMap.get(nextUnwatchedEp.videoId);
    if (!video) continue;

    return {
      series,
      season: seasonMap.get(nextUnwatchedEp.seasonId) || null,
      episode: nextUnwatchedEp,
      video,
      progress: progressByVideo.get(nextUnwatchedEp.videoId) || null,
      watchedCount,
      totalEpisodes: orderedEps.length,
    };
  }

  return null;
}

export async function getWatchPageSeriesContext(
  video: VideoItem,
  language: Language = 'en'
): Promise<{ seriesName: string; seriesId?: string; videos: VideoItem[]; watchedVideoIds: string[] }> {
  const user = authService.getCurrentUser();
  const [episodesAll, seasonsAll, videosAll, progressAll] = await Promise.all([
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    idbGetAll<SeriesSeasonDoc>('series_seasons').catch(() => []),
    idbGetAll<VideoDoc>('videos').catch(() => []),
    user ? idbGetAll<EpisodeProgressDoc>('episode_progress').catch(() => []) : Promise.resolve([]),
  ]);

  const matchedEp = episodesAll.find((e) => e.videoId === video.id);
  if (!matchedEp) {
    return { seriesName: '', videos: [], watchedVideoIds: [] };
  }

  const series = await dataService.getDocument<SeriesDoc>('series', matchedEp.seriesId).catch(() => null);
  const ordered = getOrderedSeriesEpisodesFromLists(matchedEp.seriesId, seasonsAll, episodesAll);
  const videoMap = new Map(videosAll.map((v) => [v.id, v]));
  const seasonMap = new Map(seasonsAll.map((s) => [s.id, s]));

  const items: VideoItem[] = [];
  for (const ep of ordered) {
    const vDoc = videoMap.get(ep.videoId);
    if (!vDoc) continue;
    const item = toVideoItem(vDoc, language);
    const s = seasonMap.get(ep.seasonId);
    item.title = s ? `S${s.seasonNumber} E${ep.episodeNumber} • ${ep.title}` : `Ep ${ep.episodeNumber} • ${ep.title}`;
    item.partNumber = ep.episodeNumber;
    items.push(item);
  }

  const watchedVideoIds = progressAll
    .filter((p) => p.uid === user?.id && p.watched)
    .map((p) => p.videoId);

  return {
    seriesName: series ? `${series.title} (${items.length} Episode)` : 'Series',
    seriesId: matchedEp.seriesId,
    videos: items,
    watchedVideoIds,
  };
}

export async function searchSeriesList(query: string): Promise<SeriesDoc[]> {
  const clean = query.trim().toLowerCase();
  const terms = clean.split(/\s+/).filter(Boolean);
  const all = await listSeries();
  if (terms.length === 0) return all;

  return all
    .map((s) => {
      const titleLow = s.title.toLowerCase();
      const synLow = (s.synopsis || '').toLowerCase();
      const tagsLow = (s.tags || []).map((t) => t.toLowerCase());
      const chLow = (s.channelName || '').toLowerCase();
      let score = 0;
      if (titleLow.includes(clean)) score += 10;
      for (const term of terms) {
        if (titleLow.includes(term)) score += 5;
        if (tagsLow.some((t) => t.includes(term))) score += 4;
        if (chLow.includes(term)) score += 3;
        if (synLow.includes(term)) score += 2;
      }
      return { s, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.s.followersCount - a.s.followersCount)
    .map((x) => x.s);
}

export async function getZoneSeriesRankings(
  zoneId: string
): Promise<Array<{ series: SeriesDoc; episodeCount: number; totalViews: number; score: number }>> {
  const [seriesAll, episodesAll, videosAll] = await Promise.all([
    listSeries({ zone: zoneId === 'all' ? undefined : zoneId }),
    idbGetAll<SeriesEpisodeDoc>('series_episodes').catch(() => []),
    idbGetAll<VideoDoc>('videos').catch(() => []),
  ]);
  const videoMap = new Map(videosAll.map((v) => [v.id, v]));

  return seriesAll
    .map((series) => {
      const eps = episodesAll.filter((e) => e.seriesId === series.id);
      const totalViews = eps.reduce((acc, e) => acc + (videoMap.get(e.videoId)?.viewsCount || 0), 0);
      const score = totalViews + series.followersCount * 20 + Math.round(series.ratingAvg * 150);
      return {
        series,
        episodeCount: eps.length,
        totalViews,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}

// =========================================================================
// 4. Feature 2 — Release Calendar, Reminders & .ICS Export
// =========================================================================

export async function saveReleaseScheduleEntry(input: {
  id?: string;
  seriesId: string;
  seasonId?: string;
  episodeId?: string;
  episodeNumber: number;
  episodeTitle: string;
  releaseAtIso: string; // Converted & stored as strict UTC ISO-8601
  videoId?: string;
}): Promise<ReleaseScheduleDoc> {
  const series = await dataService.getDocument<SeriesDoc>('series', input.seriesId);
  if (!series) throw new Error(lt('Series not found.', 'Serial tidak ditemukan.'));
  requireCreatorOrAdmin(series.ownerUid);

  const parsedMs = Date.parse(input.releaseAtIso);
  if (!Number.isFinite(parsedMs)) {
    throw new Error(lt('Invalid release time.', 'Waktu rilis tidak valid.'));
  }
  const utcIso = new Date(parsedMs).toISOString();
  const existing = input.id
    ? await dataService.getDocument<ReleaseScheduleDoc>('release_schedule', input.id)
    : null;
  const now = new Date().toISOString();

  const doc: ReleaseScheduleDoc = {
    id: existing?.id || input.id || `rel_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    seriesId: series.id,
    seasonId: input.seasonId ?? existing?.seasonId,
    episodeId: input.episodeId ?? existing?.episodeId,
    ownerUid: series.ownerUid,
    seriesTitle: series.title,
    episodeNumber: Math.max(1, Number(input.episodeNumber) || 1),
    episodeTitle: input.episodeTitle.trim() || `Episode ${input.episodeNumber}`,
    coverUrl: series.coverUrl,
    zone: series.zone,
    releaseAtIso: utcIso,
    videoId: input.videoId ?? existing?.videoId,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  await dataService.setDocument('release_schedule', doc.id, doc);
  return doc;
}

export async function deleteReleaseScheduleEntry(scheduleId: string): Promise<void> {
  const existing = await dataService.getDocument<ReleaseScheduleDoc>('release_schedule', scheduleId);
  if (!existing) return;
  requireCreatorOrAdmin(existing.ownerUid);
  await dataService.deleteDocument('release_schedule', scheduleId);
}

export async function getWeeklySchedule(opts?: {
  nowMs?: number;
  zone?: string;
  language?: Language;
}): Promise<{
  items: ScheduledReleaseItem[];
  todayLocalKey: string;
  todayDayOfWeek: number;
  timezoneName: string;
}> {
  const nowMs = opts?.nowMs ?? Date.now();
  const language = opts?.language ?? 'en';
  const todayLocalKey = getLocalDateKeyFromMs(nowMs);
  const todayDayOfWeek = new Date(nowMs).getDay();
  const timezoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
  const user = authService.getCurrentUser();

  const [schedules, reminders] = await Promise.all([
    idbGetAll<ReleaseScheduleDoc>('release_schedule').catch(() => []),
    user ? idbGetAll<EpisodeReminderDoc>('episode_reminders').catch(() => []) : Promise.resolve([]),
  ]);

  const reminderMap = new Map(
    reminders.filter((r) => r.uid === user?.id).map((r) => [r.scheduleId, r])
  );

  const items: ScheduledReleaseItem[] = schedules
    .filter((s) => !opts?.zone || opts.zone === 'all' || s.zone === opts.zone)
    .map((schedule) => {
      const targetMs = Date.parse(schedule.releaseAtIso);
      const localDate = new Date(targetMs);
      const localDateKey = getLocalDateKeyFromMs(targetMs);
      const intlLocale = getIntlLocale(language);
      const localTimeLabel = localDate.toLocaleTimeString(intlLocale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const localDateTimeLabel = localDate.toLocaleString(intlLocale, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const reminder = reminderMap.get(schedule.id);
      const diffMs = targetMs - nowMs;

      return {
        schedule,
        localDateKey,
        localDayOfWeek: localDate.getDay(),
        localTimeLabel,
        localDateTimeLabel,
        isToday: localDateKey === todayLocalKey,
        countdownMs: diffMs,
        countdownText: formatReleaseCountdown(diffMs, language),
        hasReminder: Boolean(reminder),
        isNotified: Boolean(reminder?.notifiedAt),
      };
    })
    .sort((a, b) => Date.parse(a.schedule.releaseAtIso) - Date.parse(b.schedule.releaseAtIso));

  return {
    items,
    todayLocalKey,
    todayDayOfWeek,
    timezoneName,
  };
}

export async function toggleEpisodeReminder(scheduleId: string): Promise<boolean> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to enable release reminders.', 'Masuk ke akun untuk mengaktifkan pengingat rilis.'));
  const schedule = await dataService.getDocument<ReleaseScheduleDoc>('release_schedule', scheduleId);
  if (!schedule) throw new Error(lt('Release schedule not found.', 'Jadwal rilis tidak ditemukan.'));

  const docId = `${user.id}_${scheduleId}`;
  const existing = await dataService.getDocument<EpisodeReminderDoc>('episode_reminders', docId);
  if (existing) {
    await dataService.deleteDocument('episode_reminders', docId);
    return false;
  }

  const reminder: EpisodeReminderDoc = {
    id: docId,
    uid: user.id,
    scheduleId: schedule.id,
    seriesId: schedule.seriesId,
    seriesTitle: schedule.seriesTitle,
    episodeTitle: `Ep ${schedule.episodeNumber} • ${schedule.episodeTitle}`,
    releaseAtIso: schedule.releaseAtIso,
    createdAt: new Date().toISOString(),
  };
  await dataService.setDocument('episode_reminders', docId, reminder);
  return true;
}

export async function getUserReminders(uid?: string): Promise<EpisodeReminderDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const all = await idbGetAll<EpisodeReminderDoc>('episode_reminders').catch(() => []);
  return all.filter((r) => r.uid === targetUid);
}

const inFlightReminderIds = new Set<string>();

export async function processDueEpisodeReminders(
  uid?: string,
  nowMs: number = Date.now()
): Promise<EpisodeReminderDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];

  const allReminders = await idbGetAll<EpisodeReminderDoc>('episode_reminders').catch(() => []);
  const due = allReminders.filter((r) => {
    if (r.uid !== targetUid) return false;
    if (r.notifiedAt) return false;
    if (inFlightReminderIds.has(r.id)) return false;
    const dueMs = Date.parse(r.releaseAtIso);
    return Number.isFinite(dueMs) && dueMs <= nowMs;
  });

  const dispatched: EpisodeReminderDoc[] = [];
  for (const rem of due) {
    inFlightReminderIds.add(rem.id);
    try {
      // Double-check latest record in DB & atomically stamp notifiedAt before dispatch
      const latest = await idbGetAll<EpisodeReminderDoc>('episode_reminders').then(
        (list) => list.find((item) => item.id === rem.id) || null
      );
      if (!latest || latest.notifiedAt) continue;

      const schedule = await dataService.getDocument<ReleaseScheduleDoc>('release_schedule', rem.scheduleId).catch(() => null);
      const stampedAt = new Date(nowMs).toISOString();
      const updatedRem: EpisodeReminderDoc = {
        ...latest,
        notifiedAt: stampedAt,
        pushSentAt: stampedAt,
      };
      await idbPut('episode_reminders', updatedRem);

      const notifId = `notif_rel_${rem.uid}_${rem.scheduleId}`;
      const existingNotif = await dataService.getDocument<any>('notifications', notifId).catch(() => null);
      if (!existingNotif) {
        await dataService.setDocument('notifications', notifId, {
          id: notifId,
          recipientUid: rem.uid,
          senderName: rem.seriesTitle,
          title: lt(`New Episode Airing: ${rem.seriesTitle}`, `Episode Baru Tayang: ${rem.seriesTitle}`),
          message: lt(`${rem.episodeTitle} has now been released!`, `${rem.episodeTitle} kini telah dirilis!`),
          type: 'release_reminder',
          thumbnailUrl: schedule?.coverUrl,
          videoId: schedule?.videoId,
          targetUrl: `/series/${rem.seriesId}`,
          read: false,
          createdAt: stampedAt,
        });
      }

      await pushService.sendNotification({
        title: lt(`Airing Now: ${rem.seriesTitle}`, `Tayang Sekarang: ${rem.seriesTitle}`),
        body: rem.episodeTitle,
        icon: schedule?.coverUrl || '/icon.png',
        tag: `kurotube-rel-${rem.scheduleId}`,
        data: { url: `/series/${rem.seriesId}` },
      });

      dispatched.push(updatedRem);
    } finally {
      inFlightReminderIds.delete(rem.id);
    }
  }

  return dispatched;
}

function toIcsUtcStamp(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${d.getUTCFullYear()}` +
    `${pad(d.getUTCMonth() + 1)}` +
    `${pad(d.getUTCDate())}T` +
    `${pad(d.getUTCHours())}` +
    `${pad(d.getUTCMinutes())}` +
    `${pad(d.getUTCSeconds())}Z`
  );
}

function escapeIcsText(raw: string): string {
  return String(raw || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export async function exportFollowedSeriesIcs(uid?: string): Promise<string> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) throw new Error(lt('Sign in to export followed series calendar.', 'Masuk ke akun untuk mengekspor kalender serial yang diikuti.'));

  const [follows, schedules] = await Promise.all([
    idbGetAll<SeriesFollowDoc>('series_follows').catch(() => []),
    idbGetAll<ReleaseScheduleDoc>('release_schedule').catch(() => []),
  ]);

  const followedIds = new Set(follows.filter((f) => f.uid === targetUid).map((f) => f.seriesId));
  if (followedIds.size === 0) {
    throw new Error(lt('Follow at least 1 series first to export schedules to your calendar (.ics).', 'Ikuti minimal 1 serial terlebih dahulu untuk mengekspor jadwal ke kalender (.ics).'));
  }

  const matched = schedules
    .filter((s) => followedIds.has(s.seriesId))
    .sort((a, b) => Date.parse(a.releaseAtIso) - Date.parse(b.releaseAtIso));

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KuroTube//Release Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:KuroTube Followed Anime Schedule',
  ];

  const stampNow = toIcsUtcStamp(new Date().toISOString());
  for (const item of matched) {
    const startMs = Date.parse(item.releaseAtIso);
    const endIso = new Date(startMs + 25 * 60_000).toISOString();
    lines.push(
      'BEGIN:VEVENT',
      `UID:${item.id}@kurotube.app`,
      `DTSTAMP:${stampNow}`,
      `DTSTART:${toIcsUtcStamp(item.releaseAtIso)}`,
      `DTEND:${toIcsUtcStamp(endIso)}`,
      `SUMMARY:${escapeIcsText(`${item.seriesTitle} — Ep ${item.episodeNumber}: ${item.episodeTitle}`)}`,
      `DESCRIPTION:${escapeIcsText(ltf("kurotubeReleaseScheduleForEpisode", "Jadwal rilis KuroTube untuk {seriesTitle} Episode {episodeNumber}", { seriesTitle: item.seriesTitle, episodeNumber: item.episodeNumber }))}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
