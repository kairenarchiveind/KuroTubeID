import { authService, dataService } from './coreInstances';
import { storageService, AuthUser } from './index';
import { idbGet, idbGetAll, idbPut, idbDelete } from './local/indexedDb';
import { buildSearchKeywords } from './demoSeed';
import { formatSecMMSS } from './demoMediaGenerator';
import { getPlayableVideoById } from '../data/videos';
import { getAllPlaybackPositions, clearPlaybackPosition, formatPlaybackTime } from '../hooks/usePlaybackPosition';
import { getLevelConfig } from './gamificationCatalog';
import { recordGamificationAction } from './gamificationService';
import {
  getWatchPageSeriesContext,
  searchSeriesList,
} from './seriesService';
import {
  AppConfigDoc,
  ChannelDoc,
  ChapterDoc,
  CircleDoc,
  ContributionSubmissionDoc,
  DanmakuDoc,
  DanmakuStyleId,
  FeaturedBannerDoc,
  GamificationProfileDoc,
  Language,
  MoodId,
  NotificationItem,
  SearchHistoryDoc,
  SeriesDoc,
  TrackDoc,
  UserBlockDoc,
  VideoDoc,
  VideoItem,
  VideoQuality,
} from '../types';
import { enforceRateLimit } from '../utils/rateLimiter';
import { getTimeOfDayMoodSuggestion, isValidMoodId, videoMatchesMood } from './moodService';
import {
  isIncognitoActive,
  isPlaylistHiddenByVaultSync,
  isVideoHiddenByVaultSync,
} from './privacyVaultService';
import { triggerWebhookEvent } from './creatorApiService';
import {
  dispatchLocalWebPushIfPermitted,
  getNotificationPreferences,
  resolveEffectiveChannelRule,
} from './notificationDigestService';
import {
  checkInteractionAgainstRecipientPolicy,
  getCachedUserSettings,
  shouldDeliverNotificationCategory,
} from './settingsService';
import { getActiveLanguage, lt, ltf } from '../i18n/langHelper';

export const HISTORY_UPDATED_EVENT = 'kurotube:history-updated';
export const PLAYLISTS_UPDATED_EVENT = 'kurotube:playlists-updated';
const HISTORY_STORAGE_PREFIX = 'kurotube_watch_history_';
const HISTORY_SEEDED_PREFIX = 'kurotube_history_seeded_v2_';
const HISTORY_PAUSED_KEY = 'kurotube_history_paused';

export type HomeTab = 'recommended' | 'popular' | 'latest' | 'following';
export type ZoneSort = 'popular' | 'newest' | 'comments';
export type RankingPeriod = 'daily' | 'weekly' | 'monthly';

export interface SearchFilters {
  type?: 'all' | 'video' | 'channel' | 'playlist' | 'circle' | 'series';
  duration?: 'all' | 'short' | 'medium' | 'long'; // <1m, 1-10m, >10m
  uploadDate?: 'all' | 'today' | 'week' | 'month' | 'year';
  quality?:
    | 'all'
    | '144p'
    | '240p'
    | '360p'
    | '480p'
    | '540p'
    | '720p'
    | '768p'
    | '1080p'
    | '1440p'
    | '2160p'
    | '4k'
    | '4230p'
    | 'hdr';
  hasSubtitles?: boolean;
  hasDubbing?: boolean;
  hasAudioDescription?: boolean;
  studyFriendlyOnly?: boolean;
  moods?: MoodId[];
  sort?: 'relevance' | 'newest' | 'popular' | 'rating';
}

export interface SearchResults {
  videos: VideoItem[];
  channels: ChannelDoc[];
  playlists: any[];
  circles: CircleDoc[];
  series?: SeriesDoc[];
}

export interface RealAnalyticsSummary {
  totalVideos: number;
  totalChannels: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  demoVideosCount: number;
  openReportsCount: number;
}

const sessionViewedIds = new Set<string>();

export function formatRelativeTime(isoDate?: string, language: Language = 'id'): string {
  if (!isoDate) return lt("Just now", "Baru saja", language);
  const time = new Date(isoDate).getTime();
  if (!Number.isFinite(time)) return lt("Just now", "Baru saja", language);

  const diffSec = Math.max(0, Math.floor((Date.now() - time) / 1000));
  if (diffSec < 60) return lt("Just now", "Baru saja", language);

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return ltf("mAgo_2", "{diffMin} menit lalu", { diffMin }, language);
  }

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) {
    return ltf("hAgo_2", "{diffHour} jam lalu", { diffHour }, language);
  }

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) {
    return ltf("dAgo_2", "{diffDay} hari lalu", { diffDay }, language);
  }

  const diffWeek = Math.floor(diffDay / 7);
  if (diffWeek < 5) {
    return ltf("wAgo_2", "{diffWeek} minggu lalu", { diffWeek }, language);
  }

  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) {
    return ltf("moAgo_2", "{diffMonth} bulan lalu", { diffMonth }, language);
  }

  const diffYear = Math.floor(diffDay / 365);
  return ltf("yAgo", "{diffYear} tahun lalu", { diffYear }, language);
}

export function resolveLocalizedThumbnail(
  defaultThumb: string,
  localizedThumbnails?: Record<string, string>,
  appLanguage?: string
): string {
  if (!localizedThumbnails) return defaultThumb;
  const normalizedApp = (appLanguage || '').trim().toLowerCase().split(/[-_]/)[0];
  if (normalizedApp && localizedThumbnails[normalizedApp]) {
    return localizedThumbnails[normalizedApp];
  }
  const deviceLang =
    typeof navigator !== 'undefined' && navigator.language
      ? navigator.language.trim().toLowerCase().split(/[-_]/)[0]
      : '';
  if (deviceLang && localizedThumbnails[deviceLang]) {
    return localizedThumbnails[deviceLang];
  }
  return defaultThumb;
}

export function toVideoItem(doc: VideoDoc, language: Language = 'id'): VideoItem {
  return {
    id: doc.id,
    title: doc.title,
    channelName: doc.channelName,
    channelAvatar: doc.channelAvatar,
    views: doc.viewsCount || 0,
    timestamp: formatRelativeTime(doc.createdAt, language),
    duration: doc.durationFormatted || formatSecMMSS(doc.duration || 0),
    thumbnailUrl: resolveLocalizedThumbnail(doc.thumbnailUrl, doc.localizedThumbnails, language),
    thumbnailFallbackUrl: doc.thumbnailFallbackUrl,
    localizedThumbnails: doc.localizedThumbnails,
    previewVideoUrl: doc.previewUrl || doc.videoUrl,
    category: doc.category || 'Anime',
    isVerified: doc.isVerified,
    isMusic: doc.isMusic,
    channelId: doc.channelId,
    channelHandle: doc.channelHandle,
    ownerUid: doc.ownerUid,
    description: doc.description,
    durationSeconds: doc.duration,
    zone: doc.zone,
    subCategory: doc.subCategory,
    tags: doc.tags,
    keywords: doc.keywords,
    visibility: doc.visibility,
    scheduledAt: doc.scheduledAt,
    isPremiere: doc.isPremiere,
    language: doc.language,
    license: doc.license,
    allowComments: doc.allowComments,
    allowDanmaku: doc.allowDanmaku,
    allowDislikes: doc.allowDislikes,
    allowCollaboration: doc.allowCollaboration,
    allowRemix: doc.allowRemix,
    allowClipping: doc.allowClipping,
    allowCapture: doc.allowCapture,
    contributionsDisabled: doc.contributionsDisabled,
    timelineReactionsDisabled: doc.timelineReactionsDisabled,
    seriesId: doc.seriesId,
    partNumber: doc.partNumber,
    codec: doc.codec,
    resolutionWidth: doc.resolutionWidth,
    resolutionHeight: doc.resolutionHeight,
    fileSizeBytes: doc.fileSizeBytes,
    blockedCommentUserIds: doc.blockedCommentUserIds,
    endScreens: doc.endScreens,
    videoCards: doc.videoCards,
    moderationStatus: doc.moderationStatus,
    type: doc.type,
    isShort: doc.type === 'short',
    videoUrl: doc.videoUrl,
    spriteUrl: doc.spriteUrl,
    spriteMeta: doc.spriteMeta,
    qualities: doc.qualities,
    maxQuality: doc.maxQuality,
    fps: doc.fps,
    hasHdr: doc.hasHdr,
    hasSubtitles: doc.hasSubtitles,
    hasDubbing: doc.hasDubbing,
    allowEmbeds: doc.allowEmbeds,
    hasAudioDescription: doc.hasAudioDescription,
    hasSignLanguage: doc.hasSignLanguage,
    hasSdh: doc.hasSdh,
    spoilerHeavy: doc.spoilerHeavy,
    mood: doc.mood,
    moodCounts: doc.moodCounts,
    allowDuets: doc.allowDuets,
    isStudyFriendly: doc.isStudyFriendly,
    duetSource: doc.duetSource,
    likesCount: doc.likesCount,
    dislikesCount: doc.dislikesCount,
    commentsCount: doc.commentsCount,
    isAgeRestricted: doc.isAgeRestricted,
    isKidsSafe: doc.isKidsSafe,
    status: doc.status,
    isDemo: doc.isDemo,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

/**
 * Resolves the active user context used for personalization, filtering, and access control.
 */
async function getActiveUserSignals() {
  const currentUser = authService.getCurrentUser();
  if (!currentUser || isIncognitoActive()) {
    return {
      user: (isIncognitoActive() ? null : currentUser) as AuthUser | null,
      kidsMode: Boolean((currentUser as any)?.isKidsMode),
      interests: [] as string[],
      notInterestedIds: new Set<string>(),
      followedChannelIds: new Set<string>(),
      historyCategories: new Map<string, number>(),
      likedCategories: new Map<string, number>(),
      historyMoods: new Map<MoodId, number>(),
      watchedIds: new Set<string>(),
    };
  }

  const [notInterestedAll, subsAll, historyAll, reactionsAll, allVideos] = await Promise.all([
    idbGetAll<any>('not_interested'),
    idbGetAll<any>('subscriptions'),
    idbGetAll<any>('history'),
    idbGetAll<any>('reactions'),
    idbGetAll<VideoDoc>('videos'),
  ]);

  const videoMap = new Map<string, VideoDoc>(allVideos.map((v) => [v.id, v]));
  const notInterestedIds = new Set<string>(
    notInterestedAll.filter((n) => n.uid === currentUser.id).map((n) => n.videoId)
  );
  const followedChannelIds = new Set<string>(
    subsAll.filter((s) => s.subscriberId === currentUser.id).map((s) => s.channelId)
  );

  const historyCategories = new Map<string, number>();
  const historyMoods = new Map<MoodId, number>();
  const watchedIds = new Set<string>();
  for (const h of historyAll) {
    if (h.uid !== currentUser.id) continue;
    watchedIds.add(h.videoId);
    const v = videoMap.get(h.videoId);
    if (v) {
      const zoneKey = (v.zone || v.category || '').toLowerCase();
      if (zoneKey) historyCategories.set(zoneKey, (historyCategories.get(zoneKey) || 0) + 1);
      for (const tag of v.tags || []) {
        const tk = tag.toLowerCase();
        historyCategories.set(tk, (historyCategories.get(tk) || 0) + 0.5);
      }
      if (v.mood && isValidMoodId(v.mood)) {
        historyMoods.set(v.mood, (historyMoods.get(v.mood) || 0) + 1);
      }
    }
  }

  const likedCategories = new Map<string, number>();
  for (const r of reactionsAll) {
    if (r.uid !== currentUser.id || r.type !== 'like' || r.targetType !== 'video') continue;
    const v = videoMap.get(r.targetId);
    if (v) {
      const zoneKey = (v.zone || v.category || '').toLowerCase();
      if (zoneKey) likedCategories.set(zoneKey, (likedCategories.get(zoneKey) || 0) + 1);
      for (const tag of v.tags || []) {
        const tk = tag.toLowerCase();
        likedCategories.set(tk, (likedCategories.get(tk) || 0) + 0.5);
      }
      if (v.mood && isValidMoodId(v.mood)) {
        historyMoods.set(v.mood, (historyMoods.get(v.mood) || 0) + 1.5);
      }
    }
  }

  const activeProfile = currentUser.profiles?.find((p) => p.id === currentUser.activeProfileId);
  const kidsMode = Boolean(currentUser.preferences?.kidsMode || activeProfile?.type === 'kids');
  const cachedAdv = getCachedUserSettings().advanced;

  return {
    user: currentUser,
    kidsMode,
    kidsProfileDefaultLimit: cachedAdv.kidsProfileDefaultLimit || 'kids',
    contentRegion: cachedAdv.contentRegion || 'ID',
    interests: (currentUser.interests || []).map((i) => i.toLowerCase()),
    notInterestedIds,
    followedChannelIds,
    historyCategories,
    likedCategories,
    historyMoods,
    watchedIds,
  };
}

/**
 * KUROTUBE HOME RECOMMENDATION ALGORITHM
 * -----------------------------------------------------------------------------
 * Combines 4 weighted relevance signals + creator follow affinity + diversity:
 *
 *   score =
 *     0.35 * onboardingInterestsScore   (user profile `interests` vs zone/category/tags)
 *   + 0.30 * watchHistoryAffinity       (TF frequency of zones & tags user recently watched)
 *   + 0.20 * likedCategoryAffinity      (TF frequency of zones & tags user explicitly liked)
 *   + 0.15 * timeDecayedPopularity      (log10(views + 2*likes + 1) decayed over hours^0.35)
 *   + 0.12 (bonus)                      if the user follows the video's channel
 *   - 0.10 (penalty)                    if the user already watched the video recently
 *
 * Cold-start fallback (guests or users with empty history):
 *   Relies smoothly on time-decayed popularity and category variety so fresh uploads
 *   and top community videos surface near the top while avoiding channel clustering.
 */
export function scoreRecommendedVideos(
  docs: VideoDoc[],
  signals: Awaited<ReturnType<typeof getActiveUserSignals>>
): VideoDoc[] {
  const nowMs = Date.now();
  const maxHistScore = Math.max(1, ...Array.from(signals.historyCategories.values()));
  const maxLikeScore = Math.max(1, ...Array.from(signals.likedCategories.values()));
  const maxMoodScore = Math.max(1, ...Array.from(signals.historyMoods.values()));
  const timeMood = getTimeOfDayMoodSuggestion(new Date(nowMs));

  const scored = docs.map((doc) => {
    const zoneKey = (doc.zone || '').toLowerCase();
    const catKey = (doc.category || '').toLowerCase();
    const lowerTags = (doc.tags || []).map((t) => t.toLowerCase());

    // 1. Onboarding interests match (0..1)
    let interestScore = 0;
    if (signals.interests.length > 0) {
      const matched = signals.interests.some(
        (intKey) =>
          zoneKey.includes(intKey) ||
          catKey.includes(intKey) ||
          intKey.includes(zoneKey) ||
          lowerTags.some((tg) => tg.includes(intKey) || intKey.includes(tg))
      );
      interestScore = matched ? 1 : 0.1;
    } else {
      interestScore = 0.25;
    }

    // 2. Watch history affinity (0..1)
    let histRaw = (signals.historyCategories.get(zoneKey) || 0) + (signals.historyCategories.get(catKey) || 0);
    for (const t of lowerTags) histRaw += signals.historyCategories.get(t) || 0;
    const historyScore = Math.min(1, histRaw / maxHistScore);

    // 3. Liked category affinity (0..1)
    let likeRaw = (signals.likedCategories.get(zoneKey) || 0) + (signals.likedCategories.get(catKey) || 0);
    for (const t of lowerTags) likeRaw += signals.likedCategories.get(t) || 0;
    const likedScore = Math.min(1, likeRaw / maxLikeScore);

    // 4. Time-decayed popularity normalized roughly to (0..1)
    const ageHours = Math.max(1, (nowMs - new Date(doc.createdAt).getTime()) / 3600_000);
    const engagement = (doc.viewsCount || 0) + (doc.likesCount || 0) * 4 + (doc.commentsCount || 0) * 6;
    const rawPop = Math.log10(engagement + 10) / Math.pow(ageHours + 2, 0.28);
    const popularityScore = Math.min(1, rawPop / 3.5);

    // 5. Mood affinity (watched/liked mood + gentle time-of-day baseline)
    const moodAff =
      doc.mood && isValidMoodId(doc.mood)
        ? Math.min(1, (signals.historyMoods.get(doc.mood) || 0) / maxMoodScore) * 0.08
        : 0;
    const timeMoodBonus =
      videoMatchesMood(doc, timeMood.primaryMood)
        ? 0.04
        : videoMatchesMood(doc, timeMood.secondaryMood)
          ? 0.02
          : 0;

    // Follow boost + content region affinity + already watched penalty
    const followBonus = signals.followedChannelIds.has(doc.channelId) ? 0.12 : 0;
    const regionLower = (signals.contentRegion || 'ID').toLowerCase();
    const regionKeywordMap: Record<string, string[]> = {
      id: ['id', 'indo', 'indonesia', 'bahasa'],
      jp: ['jp', 'japan', 'jepang', 'anime', 'nihon', 'tokyo'],
      us: ['us', 'en', 'english', 'america'],
      sg: ['sg', 'singapore', 'en', 'sea'],
    };
    const regionTokens = regionKeywordMap[regionLower] || [regionLower];
    const regionBonus =
      lowerTags.some((tg) => regionTokens.some((rt) => tg.includes(rt))) ||
      (doc.zone || '').toLowerCase() === 'anime' && regionLower === 'jp'
        ? 0.06
        : 0;
    const watchedPenalty = signals.watchedIds.has(doc.id) ? 0.1 : 0;

    const total =
      0.35 * interestScore +
      0.30 * historyScore +
      0.20 * likedScore +
      0.15 * popularityScore +
      moodAff +
      timeMoodBonus +
      followBonus +
      regionBonus -
      watchedPenalty;

    return { doc, score: total };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.doc);
}

export async function getPublicVideoDocs(options?: {
  type?: 'video' | 'short' | 'all';
  includeUnlisted?: boolean;
  includeVaultHidden?: boolean;
}): Promise<VideoDoc[]> {
  const res = await dataService.queryDocuments<VideoDoc>('videos', { limit: 500 });
  const signals = await getActiveUserSignals();

  return res.docs.filter((doc) => {
    if (doc.moderationStatus === 'removed' || doc.moderationStatus === 'flagged') return false;
    if (doc.visibility === 'private') return false;
    if (doc.visibility === 'scheduled') {
      const schedMs = doc.scheduledAt ? new Date(doc.scheduledAt).getTime() : 0;
      const isReleased = schedMs > 0 && schedMs <= Date.now();
      if (!doc.isPremiere && !isReleased) return false;
    }
    if (!options?.includeUnlisted && doc.visibility === 'unlisted') return false;
    if (options?.type && options.type !== 'all' && doc.type !== options.type) return false;
    if (signals.kidsMode) {
      const limit = signals.kidsProfileDefaultLimit || 'kids';
      if (limit === 'kids' && (doc.isAgeRestricted || doc.isKidsSafe === false)) return false;
      if (limit === 'pg13' && doc.isAgeRestricted) return false;
    }
    if (signals.notInterestedIds.has(doc.id)) return false;
    if (!options?.includeVaultHidden && isVideoHiddenByVaultSync(doc.id)) return false;
    return true;
  });
}

export async function getHomeFeed(params: {
  tab: HomeTab;
  category: string;
  language?: Language;
}): Promise<VideoItem[]> {
  const { tab, category, language = 'id' } = params;
  const [docs, signals, channelsRes] = await Promise.all([
    getPublicVideoDocs({ type: 'video' }),
    getActiveUserSignals(),
    dataService.queryDocuments<ChannelDoc>('channels', { limit: 200 }),
  ]);

  const channelMap = new Map<string, ChannelDoc>(channelsRes.docs.map((c) => [c.id, c]));

  let filtered = docs;
  if (category && category !== 'all') {
    if (category === 'new_creators') {
      const twoWeeksAgo = Date.now() - 14 * 86400_000;
      filtered = docs.filter((d) => {
        const ch = channelMap.get(d.channelId);
        const subCount = ch?.subscribersCount ?? 999999;
        const createdMs = ch?.createdAt ? new Date(ch.createdAt).getTime() : 0;
        return subCount < 70000 || createdMs > twoWeeksAgo || !d.isVerified;
      });
    } else {
      const catLow = category.toLowerCase();
      filtered = docs.filter(
        (d) =>
          (d.zone || '').toLowerCase() === catLow ||
          (d.category || '').toLowerCase() === catLow ||
          (d.subCategory || '').toLowerCase() === catLow
      );
    }
  }

  let ordered: VideoDoc[];
  if (tab === 'following') {
    ordered = filtered
      .filter((d) => signals.followedChannelIds.has(d.channelId))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (tab === 'popular') {
    ordered = [...filtered].sort((a, b) => {
      const scoreA = (a.viewsCount || 0) + (a.likesCount || 0) * 5;
      const scoreB = (b.viewsCount || 0) + (b.likesCount || 0) * 5;
      return scoreB - scoreA;
    });
  } else if (tab === 'latest') {
    ordered = [...filtered].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else {
    ordered = scoreRecommendedVideos(filtered, signals);
  }

  return ordered.map((d) => toVideoItem(d, language));
}

export async function getShortsFeed(language: Language = 'id'): Promise<VideoItem[]> {
  const docs = await getPublicVideoDocs({ type: 'short' });
  const signals = await getActiveUserSignals();
  const ordered = scoreRecommendedVideos(docs, signals);
  return ordered.map((d) => toVideoItem(d, language));
}

export async function getZoneVideos(
  zoneId: string,
  options: { subCategory?: string; sort?: ZoneSort; language?: Language }
): Promise<VideoItem[]> {
  const { subCategory = 'all', sort = 'popular', language = 'id' } = options;
  const docs = await getPublicVideoDocs({ type: 'all' });
  const zLow = zoneId.toLowerCase();

  let list = docs.filter(
    (d) =>
      (d.zone || '').toLowerCase() === zLow ||
      (d.category || '').toLowerCase() === zLow
  );

  if (subCategory && subCategory !== 'all') {
    const sLow = subCategory.toLowerCase();
    list = list.filter((d) => (d.subCategory || '').toLowerCase() === sLow);
  }

  if (sort === 'newest') {
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (sort === 'comments') {
    list.sort((a, b) => (b.commentsCount || 0) - (a.commentsCount || 0));
  } else {
    list.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
  }

  return list.map((d) => toVideoItem(d, language));
}

export async function getZoneRankings(
  zoneId: string,
  period: RankingPeriod,
  language: Language = 'id'
): Promise<{ video: VideoItem; rankScore: number }[]> {
  const docs = await getPublicVideoDocs({ type: 'all' });
  const zLow = zoneId.toLowerCase();
  const zoneDocs =
    zLow === 'all'
      ? docs
      : docs.filter(
          (d) =>
            (d.zone || '').toLowerCase() === zLow ||
            (d.category || '').toLowerCase() === zLow
        );

  const nowMs = Date.now();
  const periodDays = period === 'daily' ? 2 : period === 'weekly' ? 7 : 30;
  const windowMs = periodDays * 86400_000;

  // Prefer videos inside period window; include older ones with gentle decay so leaderboards stay rich
  const ranked = zoneDocs
    .map((doc) => {
      const ageMs = Math.max(0, nowMs - new Date(doc.createdAt).getTime());
      const inWindowBoost = ageMs <= windowMs ? 1.5 : 0.45;
      const baseEngagement =
        (doc.viewsCount || 0) +
        (doc.likesCount || 0) * 6 +
        (doc.commentsCount || 0) * 10;
      const rankScore = Math.round(baseEngagement * inWindowBoost);
      return { doc, rankScore };
    })
    .sort((a, b) => b.rankScore - a.rankScore)
    .slice(0, 20);

  return ranked.map((r) => ({
    video: toVideoItem(r.doc, language),
    rankScore: r.rankScore,
  }));
}

export async function getSearchSuggestions(query: string): Promise<string[]> {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const [docs, channelsRes] = await Promise.all([
    getPublicVideoDocs({ type: 'all' }),
    dataService.queryDocuments<ChannelDoc>('channels', { limit: 100 }),
  ]);

  const stripHashtags = (text: string) =>
    text.replace(/#[a-z0-9_-]+/gi, '').replace(/\s+/g, ' ').trim();

  const candidates = new Set<string>();
  for (const d of docs) {
    const cleanTitle = stripHashtags(d.title || '');
    if (cleanTitle && cleanTitle.toLowerCase().includes(clean)) candidates.add(cleanTitle);
    for (const tag of d.tags || []) {
      const cleanedTag = stripHashtags(tag || '');
      if (cleanedTag && !tag.includes('#') && cleanedTag.toLowerCase().includes(clean)) {
        candidates.add(cleanedTag);
      }
    }
    if (d.keywords?.some((kw) => !kw.includes('#') && kw.startsWith(clean)) && candidates.size < 12 && cleanTitle) {
      candidates.add(cleanTitle);
    }
  }
  for (const ch of channelsRes.docs) {
    const chTitle = stripHashtags(ch.title || '');
    if (chTitle && chTitle.toLowerCase().includes(clean)) candidates.add(chTitle);
  }

  return Array.from(candidates)
    .filter((c) => Boolean(c) && !c.includes('#'))
    .slice(0, 8);
}

function toReadablePopularPhrase(title: string): string {
  const withoutHashtags = title.replace(/#[a-z0-9_-]+/gi, '').replace(/\s+/g, ' ').trim();
  const withoutBrackets = withoutHashtags.replace(/\s*\[[^\]]*\]/g, '').trim();
  const primaryPart = withoutBrackets.split(/\s*[—–|]\s*/)[0]?.trim() || withoutBrackets;
  if (primaryPart.length >= 10 && primaryPart.length <= 44) return primaryPart;
  if (withoutBrackets.length <= 44) return withoutBrackets;
  return `${withoutBrackets.slice(0, 41).trimEnd()}...`;
}

export async function getTrendingSearches(): Promise<string[]> {
  const fallbackPhrases = [
    'Big Buck Bunny 4K 60fps',
    'Sintel 4K Film Animasi Fantasi',
    'Tur Stasiun Luar Angkasa ISS Ultra HD',
    'Spring Prolog Pegunungan 4K',
    'Tears of Steel Fiksi Ilmiah 4K',
    'Oceans Eksplorasi Biota Laut Dalam',
  ];

  const docs = await getPublicVideoDocs({ type: 'all' });
  if (docs.length === 0) {
    return fallbackPhrases;
  }

  const ranked = [...docs].sort((a, b) => {
    const scoreA = (a.viewsCount || 0) + (a.likesCount || 0) * 4;
    const scoreB = (b.viewsCount || 0) + (b.likesCount || 0) * 4;
    return scoreB - scoreA;
  });

  const phrases: string[] = [];
  const seen = new Set<string>();

  for (const d of ranked) {
    const phrase = toReadablePopularPhrase(d.title || '');
    const key = phrase.toLowerCase();
    // Require full multi-word readable phrases with no hashtags anywhere
    if (!phrase || phrase.includes('#') || phrase.split(/\s+/).length < 2 || seen.has(key)) {
      continue;
    }
    seen.add(key);
    phrases.push(phrase);
    if (phrases.length >= 6) break;
  }

  if (phrases.length < 4) {
    for (const f of fallbackPhrases) {
      if (!seen.has(f.toLowerCase())) {
        seen.add(f.toLowerCase());
        phrases.push(f);
      }
      if (phrases.length >= 6) break;
    }
  }

  return phrases;
}

export async function getSearchHistory(uid?: string): Promise<SearchHistoryDoc[]> {
  const targetUid = uid || authService.getCurrentUser()?.id || 'guest';
  if (targetUid === 'guest') {
    try {
      const raw = localStorage.getItem('kurotube_guest_search_history');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
  const res = await dataService.queryDocuments<SearchHistoryDoc>('search_history', {
    filters: [{ field: 'uid', op: '==', value: targetUid }],
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 20,
  });
  return res.docs;
}

export async function addSearchHistory(query: string): Promise<void> {
  if (isIncognitoActive()) return;
  const clean = query.trim();
  if (!clean) return;
  const uid = authService.getCurrentUser()?.id || 'guest';
  const now = new Date().toISOString();

  if (uid === 'guest') {
    const current = await getSearchHistory('guest');
    const filtered = current.filter((c) => c.query.toLowerCase() !== clean.toLowerCase());
    const next: SearchHistoryDoc[] = [
      { id: `sh_${Date.now()}`, uid: 'guest', query: clean, createdAt: now },
      ...filtered,
    ].slice(0, 12);
    try {
      localStorage.setItem('kurotube_guest_search_history', JSON.stringify(next));
    } catch {}
    return;
  }

  const existing = await getSearchHistory(uid);
  const dup = existing.find((e) => e.query.toLowerCase() === clean.toLowerCase());
  if (dup) {
    await dataService.deleteDocument('search_history', dup.id);
  }
  await dataService.createDocument('search_history', {
    uid,
    query: clean,
    createdAt: now,
  });
}

export async function removeSearchHistoryItem(id: string): Promise<void> {
  const uid = authService.getCurrentUser()?.id || 'guest';
  if (uid === 'guest') {
    const current = await getSearchHistory('guest');
    const next = current.filter((c) => c.id !== id);
    try {
      localStorage.setItem('kurotube_guest_search_history', JSON.stringify(next));
    } catch {}
    return;
  }
  await dataService.deleteDocument('search_history', id);
}

export async function searchContent(
  query: string,
  filters: SearchFilters = {},
  language: Language = 'id'
): Promise<SearchResults> {
  const clean = query.trim().toLowerCase();
  const terms = clean.split(/\s+/).filter((t) => t.length > 0);
  const typeFilter = filters.type || 'all';

  const [allVideoDocs, channelsRes, playlistsRes, circlesRes, adTrackVideoIds] = await Promise.all([
    getPublicVideoDocs({ type: 'all' }),
    dataService.queryDocuments<ChannelDoc>('channels', { limit: 200 }),
    dataService.queryDocuments<any>('playlists', { limit: 200 }),
    dataService.queryDocuments<CircleDoc>('circles', { limit: 200 }),
    filters.hasAudioDescription
      ? idbGetAll<TrackDoc>('tracks')
          .then(
            (list) =>
              new Set(
                list
                  .filter(
                    (t) =>
                      t.type === 'audio' &&
                      t.accessibilityRole === 'audio_description' &&
                      t.validationStatus !== 'malformed'
                  )
                  .map((t) => t.videoId)
              )
          )
          .catch(() => new Set<string>())
      : Promise.resolve(new Set<string>()),
  ]);

  const nowMs = Date.now();
  const qualityRank: Record<string, number> = {
    '144p': 1,
    '240p': 2,
    '360p': 3,
    '480p': 4,
    '540p': 5,
    '720p': 6,
    '768p': 7,
    '1080p': 8,
    '1440p': 9,
    '2160p': 10,
    '4k': 10,
    '4230p': 11,
  };

  // 1. Videos matching indexed keywords, title, description, tags, channelName
  let matchedVideos: { doc: VideoDoc; score: number }[] = [];
  if (typeFilter === 'all' || typeFilter === 'video') {
    for (const doc of allVideoDocs) {
      let score = 0;
      if (terms.length === 0) {
        score = 1;
      } else {
        const titleLow = doc.title.toLowerCase();
        const descLow = (doc.description || '').toLowerCase();
        const chLow = (doc.channelName || '').toLowerCase();
        const tagsLow = (doc.tags || []).map((t) => t.toLowerCase());
        const kws = doc.keywords || [];

        if (titleLow.includes(clean)) score += 12;
        if (chLow.includes(clean)) score += 6;
        for (const term of terms) {
          if (titleLow.includes(term)) score += 5;
          if (tagsLow.some((t) => t.includes(term))) score += 4;
          if (chLow.includes(term)) score += 3;
          if (descLow.includes(term)) score += 2;
          if (kws.includes(term) || kws.some((k) => k.startsWith(term))) score += 2;
        }
      }

      if (score <= 0) continue;

      // Apply Stage 3 filters
      if (filters.duration && filters.duration !== 'all') {
        const dur = doc.duration || 0;
        if (filters.duration === 'short' && dur >= 60) continue;
        if (filters.duration === 'medium' && (dur < 60 || dur > 600)) continue;
        if (filters.duration === 'long' && dur <= 600) continue;
      }

      if (filters.uploadDate && filters.uploadDate !== 'all') {
        const ageHours = (nowMs - new Date(doc.createdAt).getTime()) / 3600_000;
        if (filters.uploadDate === 'today' && ageHours > 24) continue;
        if (filters.uploadDate === 'week' && ageHours > 24 * 7) continue;
        if (filters.uploadDate === 'month' && ageHours > 24 * 30) continue;
        if (filters.uploadDate === 'year' && ageHours > 24 * 365) continue;
      }

      if (filters.quality && filters.quality !== 'all') {
        if (filters.quality === 'hdr') {
          if (!doc.hasHdr) continue;
        } else {
          const minRank = qualityRank[filters.quality] || 1;
          const docRank = qualityRank[doc.maxQuality || '720p'] || 2;
          if (docRank < minRank) continue;
        }
      }

      if (filters.hasSubtitles && !doc.hasSubtitles) continue;
      if (filters.hasDubbing && !doc.hasDubbing) continue;
      if (filters.hasAudioDescription && !doc.hasAudioDescription && !adTrackVideoIds.has(doc.id)) {
        continue;
      }
      if (filters.studyFriendlyOnly && !doc.isStudyFriendly) continue;
      if (
        filters.moods &&
        filters.moods.length > 0 &&
        !filters.moods.some((m) => videoMatchesMood(doc, m))
      ) {
        continue;
      }

      matchedVideos.push({ doc, score });
    }

    const sortBy = filters.sort || 'relevance';
    matchedVideos.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.doc.createdAt).getTime() - new Date(a.doc.createdAt).getTime();
      }
      if (sortBy === 'popular') {
        return (b.doc.viewsCount || 0) - (a.doc.viewsCount || 0);
      }
      if (sortBy === 'rating') {
        const ratioA = (a.doc.likesCount || 0) / Math.max(1, (a.doc.likesCount || 0) + (a.doc.dislikesCount || 0));
        const ratioB = (b.doc.likesCount || 0) / Math.max(1, (b.doc.likesCount || 0) + (b.doc.dislikesCount || 0));
        return ratioB - ratioA;
      }
      return b.score - a.score || (b.doc.viewsCount || 0) - (a.doc.viewsCount || 0);
    });
  }

  // 2. Channels
  let matchedChannels: ChannelDoc[] = [];
  if (typeFilter === 'all' || typeFilter === 'channel') {
    matchedChannels = channelsRes.docs.filter((ch) => {
      if (!clean) return true;
      const hay = `${ch.title} ${ch.handle} ${ch.description}`.toLowerCase();
      return terms.every((t) => hay.includes(t)) || hay.includes(clean);
    });
  }

  // 3. Playlists
  let matchedPlaylists: any[] = [];
  if (typeFilter === 'all' || typeFilter === 'playlist') {
    matchedPlaylists = playlistsRes.docs.filter((pl) => {
      if (pl.visibility === 'private') return false;
      if (isPlaylistHiddenByVaultSync(pl.id)) return false;
      if (!clean) return true;
      const hay = `${pl.title || ''} ${pl.description || ''}`.toLowerCase();
      return terms.every((t) => hay.includes(t)) || hay.includes(clean);
    });
  }

  // 4. Circles (Stage 8)
  let matchedCircles: CircleDoc[] = [];
  if (typeFilter === 'all' || typeFilter === 'circle') {
    matchedCircles = circlesRes.docs.filter((cir) => {
      if (!clean) return true;
      const hay = `${cir.name || ''} ${cir.description || ''} ${cir.topicTag || ''}`.toLowerCase();
      return terms.every((t) => hay.includes(t)) || hay.includes(clean);
    });
  }

  // 5. Series (Stage 11)
  let matchedSeries: SeriesDoc[] = [];
  if (typeFilter === 'all' || typeFilter === 'series') {
    matchedSeries = await searchSeriesList(query).catch(() => []);
  }

  return {
    videos: matchedVideos.map((m) => toVideoItem(m.doc, language)),
    channels: matchedChannels,
    playlists: matchedPlaylists,
    circles: matchedCircles,
    series: matchedSeries,
  };
}

export async function getAppConfig(): Promise<AppConfigDoc> {
  const existing = await dataService.getDocument<AppConfigDoc>('app_config', 'global');
  if (existing) return existing;
  return {
    id: 'global',
    showDemoBadge: true,
    updatedAt: new Date().toISOString(),
  };
}

export async function setAppConfig(patch: Partial<AppConfigDoc>): Promise<AppConfigDoc> {
  const current = await getAppConfig();
  const next: AppConfigDoc = {
    ...current,
    ...patch,
    id: 'global',
    updatedAt: new Date().toISOString(),
    updatedBy: authService.getCurrentUser()?.id,
  };
  await dataService.setDocument('app_config', 'global', next);
  return next;
}

export async function getFeaturedBanners(onlyEnabled = true): Promise<FeaturedBannerDoc[]> {
  const res = await dataService.queryDocuments<FeaturedBannerDoc>('featured_banners', {
    sorts: [{ field: 'order', direction: 'asc' }],
    limit: 50,
  });
  return onlyEnabled ? res.docs.filter((b) => b.enabled !== false) : res.docs;
}

export async function saveFeaturedBanner(banner: Partial<FeaturedBannerDoc> & { title: string; imageUrl: string }): Promise<string> {
  const now = new Date().toISOString();
  const id = banner.id || `banner_${Date.now()}`;
  await dataService.setDocument('featured_banners', id, {
    id,
    title: banner.title,
    subtitle: banner.subtitle || '',
    imageUrl: banner.imageUrl,
    badgeText: banner.badgeText || 'UNGULAN',
    targetUrl: banner.targetUrl || '/',
    videoId: banner.videoId,
    order: banner.order ?? 10,
    enabled: banner.enabled ?? true,
    isDemo: banner.isDemo ?? false,
    createdAt: banner.createdAt || now,
    updatedAt: now,
  });
  return id;
}

export async function deleteFeaturedBanner(id: string): Promise<void> {
  await dataService.deleteDocument('featured_banners', id);
}

/**
 * Inspects a Video File in the browser to extract duration & dimensions, and captures a poster frame if needed.
 */
async function probeVideoFile(
  file: File,
  captureThumb: boolean
): Promise<{ duration: number; width: number; height: number; thumbnailBlob?: Blob }> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const videoEl = document.createElement('video');
    videoEl.preload = 'metadata';
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.src = objectUrl;

    const cleanup = () => {
      try {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.load();
      } catch {}
      URL.revokeObjectURL(objectUrl);
    };

    videoEl.onloadedmetadata = async () => {
      const duration = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? Math.round(videoEl.duration) : 15;
      const width = videoEl.videoWidth || 1280;
      const height = videoEl.videoHeight || 720;

      if (!captureThumb) {
        cleanup();
        resolve({ duration, width, height });
        return;
      }

      try {
        videoEl.currentTime = Math.min(2, Math.max(0.1, duration * 0.2));
        await new Promise<void>((resSeek) => {
          const timer = window.setTimeout(resSeek, 900);
          videoEl.onseeked = () => {
            window.clearTimeout(timer);
            resSeek();
          };
        });
        const canvas = document.createElement('canvas');
        canvas.width = width > height ? 640 : 360;
        canvas.height = width > height ? 360 : 640;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
          const blob = await new Promise<Blob | null>((resBlob) =>
            canvas.toBlob((b) => resBlob(b), 'image/jpeg', 0.85)
          );
          cleanup();
          resolve({ duration, width, height, thumbnailBlob: blob || undefined });
          return;
        }
      } catch {}

      cleanup();
      resolve({ duration, width, height });
    };

    videoEl.onerror = () => {
      cleanup();
      resolve({ duration: 15, width: 1280, height: 720 });
    };
  });
}

/**
 * Simple Stage 3 Admin-only video uploader:
 * 1 video file + title + optional thumbnail -> stores in /uploads/, writes VideoDoc, notifies subscribers.
 */
export async function adminUploadVideo(input: {
  title: string;
  description?: string;
  videoFile: File;
  thumbnailFile?: File | null;
  zone: string;
  subCategory?: string;
  tags?: string[];
  isShort?: boolean;
  mood?: MoodId;
  spoilerHeavy?: boolean;
}): Promise<VideoDoc> {
  const user = authService.getCurrentUser();
  if (!user || user.role !== 'admin') {
    throw new Error(lt('Only Admin accounts are allowed to use this quick upload feature.', 'Hanya akun Admin yang diizinkan menggunakan fitur unggah cepat ini.'));
  }

  const cleanTitle = input.title.trim().slice(0, 100);
  if (!cleanTitle) {
    throw new Error(lt('Video title is required.', 'Judul video wajib diisi.'));
  }

  const videoId = `vid_${Date.now()}`;
  const probe = await probeVideoFile(input.videoFile, !input.thumbnailFile);
  const detectedShort = typeof input.isShort === 'boolean' ? input.isShort : probe.height > probe.width;

  const videoExt = input.videoFile.name.split('.').pop()?.toLowerCase() || 'mp4';
  const videoPath = `/uploads/videos/${videoId}.${videoExt}`;
  const videoUp = await storageService.uploadBlob(videoPath, input.videoFile);

  const storagePaths = [videoPath];
  let thumbUrl = '';
  if (input.thumbnailFile) {
    const thumbExt = input.thumbnailFile.name.split('.').pop()?.toLowerCase() || 'jpg';
    const thumbPath = `/uploads/thumbnails/${videoId}.${thumbExt}`;
    const thumbUp = await storageService.uploadBlob(thumbPath, input.thumbnailFile);
    thumbUrl = thumbUp.downloadUrl;
    storagePaths.push(thumbPath);
  } else if (probe.thumbnailBlob) {
    const thumbPath = `/uploads/thumbnails/${videoId}.jpg`;
    const thumbUp = await storageService.uploadBlob(thumbPath, probe.thumbnailBlob);
    thumbUrl = thumbUp.downloadUrl;
    storagePaths.push(thumbPath);
  }

  // Ensure admin has a channel doc
  let channel = await dataService.getDocument<ChannelDoc>('channels', user.id);
  const now = new Date().toISOString();
  if (!channel) {
    channel = {
      id: user.id,
      ownerUid: user.id,
      handle: `@${user.username}`,
      title: user.displayName || 'KuroTube Official',
      description: user.bio || lt('Official KuroTube channel.', 'Kanal resmi KuroTube.'),
      avatarUrl: user.avatarUrl || '',
      bannerUrl: user.bannerUrl || '',
      subscribersCount: 1,
      videosCount: 0,
      viewsCount: 0,
      verified: true,
      badge: 'official',
      links: user.links || [],
      isDemo: false,
      createdAt: now,
      updatedAt: now,
    };
    await dataService.setDocument('channels', channel.id, channel);
  }

  const tags = (input.tags || []).filter(Boolean);
  const minDim = Math.min(probe.width, probe.height);
  const ladder: { tier: VideoQuality; px: number }[] = [
    { tier: '144p', px: 144 },
    { tier: '240p', px: 240 },
    { tier: '360p', px: 360 },
    { tier: '480p', px: 480 },
    { tier: '540p', px: 540 },
    { tier: '720p', px: 720 },
    { tier: '768p', px: 768 },
    { tier: '1080p', px: 1080 },
    { tier: '1440p', px: 1440 },
    { tier: '2160p', px: 2160 },
    { tier: '4230p', px: 4230 },
  ];
  const supportedQualities: VideoQuality[] = ladder
    .filter((entry) => entry.px <= minDim + 8)
    .map((entry) => entry.tier);
  if (supportedQualities.length === 0) supportedQualities.push('144p');
  const qualityLabel: VideoQuality = supportedQualities[supportedQualities.length - 1];

  const videoDoc: VideoDoc = {
    id: videoId,
    channelId: channel.id,
    ownerUid: user.id,
    channelName: channel.title,
    channelHandle: channel.handle,
    channelAvatar: channel.avatarUrl,
    isVerified: channel.verified,
    title: cleanTitle,
    description: input.description?.trim() || ltf("uploadedBy", "{cleanTitle} — Diunggah oleh {title}.", { cleanTitle, title: channel.title }),
    thumbnailUrl: thumbUrl,
    previewUrl: videoUp.downloadUrl,
    videoUrl: videoUp.downloadUrl,
    duration: probe.duration,
    durationFormatted: formatSecMMSS(probe.duration),
    category: input.zone,
    zone: input.zone,
    subCategory: input.subCategory || 'umum',
    tags,
    keywords: buildSearchKeywords([cleanTitle, input.description, tags, channel.title, input.zone]),
    visibility: 'public',
    moderationStatus: 'approved',
    type: detectedShort ? 'short' : 'video',
    qualities: supportedQualities,
    maxQuality: qualityLabel,
    hasHdr: false,
    hasSubtitles: false,
    hasDubbing: false,
    spoilerHeavy: Boolean(input.spoilerHeavy),
    mood: input.mood,
    viewsCount: 0,
    likesCount: 0,
    dislikesCount: 0,
    commentsCount: 0,
    isAgeRestricted: false,
    isKidsSafe: true,
    status: 'ready',
    isDemo: false,
    storagePaths,
    createdAt: now,
    updatedAt: now,
  };

  await dataService.setDocument('videos', videoId, videoDoc);
  await dataService.setDocument('channels', channel.id, {
    videosCount: (channel.videosCount || 0) + 1,
    updatedAt: now,
  });

  // Notify subscribers in real time (respecting quiet hours, channel rules, and mute precedence)
  await emitUploadNotificationForSubscribers(videoDoc, channel);

  if (videoDoc.visibility === 'public' && videoDoc.moderationStatus === 'approved') {
    void triggerWebhookEvent({
      eventType: 'new_upload',
      channelId: channel.id,
      ownerUid: videoDoc.ownerUid,
      data: {
        videoId: videoDoc.id,
        title: videoDoc.title,
        zone: videoDoc.zone,
        visibility: videoDoc.visibility,
        durationSec: videoDoc.duration,
      },
    }).catch(() => {});
  }

  return videoDoc;
}

export async function emitUploadNotificationForSubscribers(video: VideoDoc, channel: ChannelDoc): Promise<void> {
  if (video.visibility !== 'public' || video.moderationStatus !== 'approved') return;
  const subsAll = await idbGetAll<any>('subscriptions');
  const existingNotifs = await idbGetAll<any>('notifications').catch(() => []);
  const subscribers = subsAll.filter((s) => s.channelId === channel.id && s.subscriberId !== video.ownerUid);
  const now = new Date().toISOString();
  const dedupeKey = `upload:${channel.id}:${video.id}`;

  for (const sub of subscribers) {
    const recipientUid = sub.subscriberId;
    const alreadySent = existingNotifs.some(
      (n) => n.recipientUid === recipientUid && n.dedupeKey === dedupeKey
    );
    if (alreadySent) continue;

    const prefs = await getNotificationPreferences(recipientUid);
    const decision = resolveEffectiveChannelRule(prefs, channel.id);
    if (decision.muted) {
      // Explicit mute strictly overrides priority and suppresses delivery
      continue;
    }

    const categoryGate = await shouldDeliverNotificationCategory({
      recipientUid,
      category: video.seriesId ? 'seriesUpdates' : 'subscriptions',
      actorUid: video.ownerUid,
    });
    if (!categoryGate.deliver) {
      continue;
    }

    await dataService.createDocument('notifications', {
      recipientUid,
      channelId: channel.id,
      seriesId: video.seriesId,
      senderName: channel.title,
      senderAvatar: channel.avatarUrl,
      title: channel.title,
      message: lt(`Uploaded: ${video.title}`, `Mengupload: ${video.title}`),
      type: 'upload',
      read: decision.rule === 'digest' || decision.inQuietHours || categoryGate.silentSound ? true : false,
      videoId: video.id,
      thumbnailUrl: video.thumbnailUrl,
      targetUrl: `/watch/${video.id}`,
      isSpoiler: Boolean(video.spoilerHeavy),
      videoSpoilerHeavy: Boolean(video.spoilerHeavy),
      isPriority: decision.isPriority,
      dedupeKey,
      isDemo: video.isDemo,
      createdAt: now,
    });

    if (decision.allowWebPush && !categoryGate.silentSound) {
      void dispatchLocalWebPushIfPermitted({
        uid: recipientUid,
        channelId: channel.id,
        title: lt(`${channel.title} uploaded a new video`, `${channel.title} mengupload video baru`),
        body: video.title,
      });
    }
  }
}

export async function moderateVideo(
  videoId: string,
  moderationStatus: VideoDoc['moderationStatus'],
  visibility?: VideoDoc['visibility']
): Promise<void> {
  const patch: Partial<VideoDoc> = {
    moderationStatus,
    updatedAt: new Date().toISOString(),
  };
  if (visibility) patch.visibility = visibility;
  await dataService.setDocument('videos', videoId, patch);
}

export async function deleteVideo(videoId: string): Promise<void> {
  const doc = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (doc?.storagePaths) {
    for (const p of doc.storagePaths) {
      await storageService.deleteBlob(p).catch(() => {});
    }
  }
  await dataService.deleteDocument('videos', videoId);
}

export async function getAllVideosForAdmin(): Promise<VideoDoc[]> {
  const res = await dataService.queryDocuments<VideoDoc>('videos', {
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 500,
  });
  return res.docs;
}

/**
 * Computes real platform analytics strictly excluding `isDemo === true` documents
 * so demo content never pollutes production metrics.
 */
export async function getRealAnalyticsSummary(): Promise<RealAnalyticsSummary> {
  const [videosAll, channelsAll, reportsAll] = await Promise.all([
    idbGetAll<VideoDoc>('videos'),
    idbGetAll<ChannelDoc>('channels'),
    idbGetAll<any>('reports'),
  ]);

  const realVideos = videosAll.filter((v) => v.isDemo !== true);
  const realChannels = channelsAll.filter((c) => c.isDemo !== true);
  const demoVideosCount = videosAll.filter((v) => v.isDemo === true).length;

  return {
    totalVideos: realVideos.length,
    totalChannels: realChannels.length,
    totalViews: realVideos.reduce((s, v) => s + (v.viewsCount || 0), 0),
    totalLikes: realVideos.reduce((s, v) => s + (v.likesCount || 0), 0),
    totalComments: realVideos.reduce((s, v) => s + (v.commentsCount || 0), 0),
    demoVideosCount,
    openReportsCount: reportsAll.filter((r) => r.status !== 'resolved' && r.status !== 'dismissed').length,
  };
}

export async function getReportsForAdmin(): Promise<any[]> {
  const res = await dataService.queryDocuments<any>('reports', {
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 200,
  });
  return res.docs;
}

export async function resolveReport(reportId: string, status: 'resolved' | 'dismissed'): Promise<void> {
  await dataService.setDocument('reports', reportId, {
    status,
    updatedAt: new Date().toISOString(),
  });
}

export async function submitReport(
  targetType: 'video' | 'comment' | 'channel' | 'user' | 'post' | 'message' | 'circle' | 'track' | 'contribution',
  targetId: string,
  reason: string,
  details: string
): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first to report content.', 'Silakan masuk terlebih dahulu untuk melaporkan konten.'));

  let targetOwnerUid: string | undefined;
  let targetTitle: string | undefined;
  if (targetType === 'video') {
    const vid = await dataService.getDocument<VideoDoc>('videos', targetId).catch(() => null);
    targetOwnerUid = vid?.ownerUid;
    targetTitle = vid?.title;
  } else if (targetType === 'comment') {
    const cmt = await dataService.getDocument<any>('comments', targetId).catch(() => null);
    targetOwnerUid = cmt?.authorUid;
    targetTitle = cmt?.text ? String(cmt.text).slice(0, 80) : undefined;
  } else if (targetType === 'channel') {
    const ch = await dataService.getDocument<ChannelDoc>('channels', targetId).catch(() => null);
    targetOwnerUid = ch?.ownerUid;
    targetTitle = ch?.title;
  } else if (targetType === 'post') {
    const post = await dataService.getDocument<any>('community_posts', targetId).catch(() => null);
    targetOwnerUid = post?.ownerUid;
    targetTitle = post?.content ? String(post.content).slice(0, 80) : lt('Dynamic Post', 'Postingan Dinamika');
  } else if (targetType === 'message') {
    const dm = await dataService.getDocument<any>('direct_messages', targetId).catch(() => null);
    targetOwnerUid = dm?.senderUid;
    targetTitle = dm?.text ? String(dm.text).slice(0, 80) : lt('Direct Message', 'Pesan Langsung');
  } else if (targetType === 'circle') {
    const cir = await dataService.getDocument<CircleDoc>('circles', targetId).catch(() => null);
    targetOwnerUid = cir?.ownerUid;
    targetTitle = cir?.name || lt('Community Circle', 'Circle Komunitas');
  } else if (targetType === 'track') {
    const trk = await dataService.getDocument<TrackDoc>('tracks', targetId).catch(() => null);
    targetOwnerUid = trk?.contributorUid;
    targetTitle = trk?.label || trk?.language || lt('Community Track', 'Track Komunitas');
  } else if (targetType === 'contribution') {
    const sub = await dataService.getDocument<ContributionSubmissionDoc>('contribution_submissions', targetId).catch(() => null);
    targetOwnerUid = sub?.contributorUid;
    targetTitle = sub?.label || sub?.language || lt('Community Contribution', 'Kontribusi Komunitas');
  } else if (targetType === 'user') {
    targetOwnerUid = targetId;
  }

  await dataService.createDocument('reports', {
    reporterUid: user.id,
    reporterName: user.displayName,
    targetType,
    targetId,
    targetOwnerUid,
    targetTitle,
    reason,
    detail: details.trim(),
    details: details.trim(),
    status: 'open',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export async function getVideoDetails(videoId: string): Promise<{
  video: VideoDoc | null;
  channel: ChannelDoc | null;
  tracks: TrackDoc[];
  chapters: ChapterDoc[];
  danmaku: DanmakuDoc[];
  comments: any[];
}> {
  const video = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (!video) {
    return { video: null, channel: null, tracks: [], chapters: [], danmaku: [], comments: [] };
  }

  const [channel, tracksRes, chaptersRes, danmakuRes, commentsRes] = await Promise.all([
    dataService.getDocument<ChannelDoc>('channels', video.channelId),
    dataService.queryDocuments<TrackDoc>('tracks', {
      filters: [{ field: 'videoId', op: '==', value: videoId }],
      limit: 1000,
    }),
    dataService.queryDocuments<ChapterDoc>('chapters', {
      filters: [{ field: 'videoId', op: '==', value: videoId }],
      limit: 50,
    }),
    dataService.queryDocuments<DanmakuDoc>('danmaku', {
      filters: [{ field: 'videoId', op: '==', value: videoId }],
      limit: 200,
    }),
    dataService.queryDocuments<any>('comments', {
      filters: [{ field: 'videoId', op: '==', value: videoId }],
      sorts: [{ field: 'createdAt', direction: 'desc' }],
      limit: 200,
    }),
  ]);

  const blockedSet = new Set(video.blockedCommentUserIds || []);
  const currentUid = authService.getCurrentUser()?.id;
  const userBlocks = currentUid ? await idbGetAll<UserBlockDoc>('user_blocks').catch(() => []) : [];
  for (const b of userBlocks) {
    if (b.ownerUid === currentUid) blockedSet.add(b.targetUid);
    else if (b.targetUid === currentUid && b.mode === 'block') blockedSet.add(b.ownerUid);
  }
  const isOwner = Boolean(currentUid && currentUid === video.ownerUid);

  const chapters = [...chaptersRes.docs].sort((a, b) => a.startSec - b.startSec);
  const danmaku = [...danmakuRes.docs]
    .filter((d) => !blockedSet.has(d.authorUid) && (isOwner || !d.isHidden))
    .sort((a, b) => a.timeSec - b.timeSec);

  const visibleComments = commentsRes.docs.filter(
    (c) => !blockedSet.has(c.authorUid) && (isOwner || !c.isHidden)
  );

  return {
    video,
    channel,
    tracks: tracksRes.docs,
    chapters,
    danmaku,
    comments: visibleComments,
  };
}

interface LocalHistoryRecord {
  id: string;
  uid: string;
  videoId: string;
  watchedAt: string;
  progressSeconds: number;
  durationSeconds?: number;
  completed: boolean;
}

function getActiveHistoryUid(): string {
  return authService.getCurrentUser()?.id || 'guest';
}

function emitHistoryUpdated(videoId?: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(HISTORY_UPDATED_EVENT, { detail: { videoId } }));
  } catch {}
}

export function isWatchHistoryPaused(): boolean {
  try {
    return localStorage.getItem(HISTORY_PAUSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setWatchHistoryPaused(paused: boolean): void {
  try {
    if (paused) localStorage.setItem(HISTORY_PAUSED_KEY, '1');
    else localStorage.removeItem(HISTORY_PAUSED_KEY);
    emitHistoryUpdated();
  } catch {}
}

function readLocalHistoryRecords(uid: string): LocalHistoryRecord[] {
  try {
    const raw = localStorage.getItem(`${HISTORY_STORAGE_PREFIX}${uid}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalHistoryRecords(uid: string, records: LocalHistoryRecord[]): void {
  try {
    localStorage.setItem(`${HISTORY_STORAGE_PREFIX}${uid}`, JSON.stringify(records.slice(0, 120)));
  } catch {}
}

async function ensureInitialHistorySeeded(uid: string): Promise<LocalHistoryRecord[]> {
  try {
    const seededFlag = localStorage.getItem(`${HISTORY_SEEDED_PREFIX}${uid}`);
    if (seededFlag) return [];
  } catch {}

  const [idbHist, allDocs] = await Promise.all([
    idbGetAll<LocalHistoryRecord>('history').catch(() => []),
    idbGetAll<VideoDoc>('videos').catch(() => []),
  ]);
  const existingForUid = idbHist.filter((h) => h.uid === uid);
  const localForUid = readLocalHistoryRecords(uid);
  if (existingForUid.length > 0 || localForUid.length > 0) {
    try {
      localStorage.setItem(`${HISTORY_SEEDED_PREFIX}${uid}`, '1');
    } catch {}
    return [];
  }

  const docIds = new Set(allDocs.map((d) => d.id));
  const preferredPairs: Array<[string, string, number, number, number]> = [
    ['demo_vid_03', 'h1', 15 * 60_000, 312, 888],
    ['demo_vid_01', 'h2', 2 * 3600_000, 210, 635],
    ['demo_vid_07', 'h3', 26 * 3600_000, 145, 464],
    ['demo_vid_02', 'h4', 52 * 3600_000, 9, 9],
  ];

  const nowMs = Date.now();
  const initialRecords: LocalHistoryRecord[] = preferredPairs.map(([primaryId, fallbackId, ageMs, progressSec, durSec]) => {
    const targetId = docIds.has(primaryId) ? primaryId : fallbackId;
    return {
      id: `${uid}_${targetId}`,
      uid,
      videoId: targetId,
      watchedAt: new Date(nowMs - ageMs).toISOString(),
      progressSeconds: progressSec,
      durationSeconds: durSec,
      completed: progressSec >= durSec * 0.95,
    };
  });

  writeLocalHistoryRecords(uid, initialRecords);
  for (const rec of initialRecords) {
    await idbPut('history', rec).catch(() => {});
  }
  try {
    localStorage.setItem(`${HISTORY_SEEDED_PREFIX}${uid}`, '1');
  } catch {}
  return initialRecords;
}

export async function recordVideoView(
  videoId: string,
  progressPatch?: { progressSeconds?: number; durationSeconds?: number; completed?: boolean }
): Promise<void> {
  if (!videoId) return;
  if (isIncognitoActive()) return;
  const user = authService.getCurrentUser();
  const uid = user?.id || 'guest';
  const now = new Date().toISOString();

  if (!isWatchHistoryPaused()) {
    const histId = `${uid}_${videoId}`;
    const existingLocal = readLocalHistoryRecords(uid).find((r) => r.videoId === videoId);
    const existingIdb = await idbGetAll<LocalHistoryRecord>('history')
      .then((all) => all.find((h) => h.id === histId))
      .catch(() => undefined);
    const existing = existingIdb || existingLocal;

    const record: LocalHistoryRecord = {
      id: histId,
      uid,
      videoId,
      watchedAt: now,
      progressSeconds: progressPatch?.progressSeconds ?? existing?.progressSeconds ?? 0,
      durationSeconds: progressPatch?.durationSeconds ?? existing?.durationSeconds,
      completed: progressPatch?.completed ?? existing?.completed ?? false,
    };

    const nextLocal = [
      record,
      ...readLocalHistoryRecords(uid).filter((r) => r.videoId !== videoId),
    ];
    writeLocalHistoryRecords(uid, nextLocal);
    await idbPut('history', record).catch(() => {});
    if (user) {
      await dataService.setDocument('history', histId, record).catch(() => {});
    }
    try {
      localStorage.setItem(`${HISTORY_SEEDED_PREFIX}${uid}`, '1');
    } catch {}
    emitHistoryUpdated(videoId);
  }

  if (!sessionViewedIds.has(videoId)) {
    sessionViewedIds.add(videoId);
    const doc = await idbGetAll<VideoDoc>('videos').then((all) => all.find((v) => v.id === videoId)).catch(() => undefined);
    if (doc) {
      await idbPut('videos', {
        ...doc,
        viewsCount: (doc.viewsCount || 0) + 1,
        updatedAt: now,
      }).catch(() => {});

      // Record genuine view telemetry for Stage 7 Analytics (no invented numbers)
      try {
        const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
        const device: 'mobile' | 'tablet' | 'desktop' = /iPad|Tablet/i.test(ua)
          ? 'tablet'
          : /Android|iPhone|Mobile/i.test(ua)
          ? 'mobile'
          : 'desktop';
        const locale =
          (typeof navigator !== 'undefined' && navigator.language) ||
          Intl.DateTimeFormat().resolvedOptions().locale ||
          'id-ID';
        const regionPart = locale.includes('-') ? locale.split('-')[1].toUpperCase() : locale.slice(0, 2).toUpperCase();
        const publishedHour = doc.createdAt ? new Date(doc.createdAt).getHours() : new Date().getHours();
        await idbPut('analytics_events', {
          id: `evt_view_${videoId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          videoId,
          ownerUid: doc.ownerUid,
          viewerUid: uid,
          eventType: 'view',
          watchedSec: Math.max(0, progressPatch?.progressSeconds || 0),
          videoDurationSec: doc.duration || progressPatch?.durationSeconds || 0,
          maxReachedSec: Math.max(0, progressPatch?.progressSeconds || 0),
          source: doc.type === 'short' ? 'shorts' : 'direct',
          device,
          countryCode: regionPart || 'ID',
          publishedHour,
          isDemoVideo: Boolean(doc.isDemo),
          createdAt: now,
        });
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('kurotube:analytics-updated'));
        }
      } catch {}
    }
  }
}

export async function getUserReaction(targetType: 'video' | 'comment', targetId: string): Promise<'like' | 'dislike' | null> {
  const user = authService.getCurrentUser();
  if (!user) return null;
  const doc = await dataService.getDocument<any>('reactions', `${user.id}_${targetType}_${targetId}`);
  return doc?.type || null;
}

export async function toggleVideoReaction(
  videoId: string,
  type: 'like' | 'dislike'
): Promise<{ reaction: 'like' | 'dislike' | null; likesCount: number; dislikesCount: number }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to like this video.', 'Masuk ke akun untuk menyukai video.'));
  enforceRateLimit({
    key: `vid_react_${user.id}`,
    maxActions: 24,
    windowMs: 60_000,
    burstMaxActions: 7,
    burstWindowMs: 4_000,
    cooldownMs: 12_000,
    label: lt('video reaction', 'reaksi video'),
  });

  const docId = `${user.id}_video_${videoId}`;
  const existing = await dataService.getDocument<any>('reactions', docId);
  const video = await dataService.getDocument<VideoDoc>('videos', videoId);
  let likes = video?.likesCount || 0;
  let dislikes = video?.dislikesCount || 0;
  let nextReaction: 'like' | 'dislike' | null = type;

  if (existing?.type === type) {
    await dataService.deleteDocument('reactions', docId);
    if (type === 'like') likes = Math.max(0, likes - 1);
    else dislikes = Math.max(0, dislikes - 1);
    nextReaction = null;
  } else {
    if (existing?.type === 'like') likes = Math.max(0, likes - 1);
    if (existing?.type === 'dislike') dislikes = Math.max(0, dislikes - 1);
    if (type === 'like') likes += 1;
    else dislikes += 1;
    await dataService.setDocument('reactions', docId, {
      uid: user.id,
      targetType: 'video',
      targetId: videoId,
      type,
      createdAt: new Date().toISOString(),
    });
  }

  if (video) {
    await idbPut('videos', {
      ...video,
      likesCount: likes,
      dislikesCount: dislikes,
      updatedAt: new Date().toISOString(),
    });
  }

  if (nextReaction === 'like' && video?.ownerUid) {
    void recordGamificationAction('like_received', {
      targetId: videoId,
      recipientUid: video.ownerUid,
    });
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PLAYLISTS_UPDATED_EVENT));
    window.dispatchEvent(new CustomEvent('kurotube:analytics-updated'));
  }

  return { reaction: nextReaction, likesCount: likes, dislikesCount: dislikes };
}

export interface CommentAttachmentInput {
  imageUrl: string;
  imageName?: string;
  imageMime?: string;
}

export function deriveUserLevel(user?: Partial<AuthUser> | null): number {
  if (!user) return 1;
  if (user.role === 'admin') return 6;
  if (user.role === 'creator') return 5;
  const seed = (user.username || user.id || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (seed % 5) + 1;
}

export async function uploadCommentPhoto(file: File): Promise<CommentAttachmentInput> {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  const mime = (file.type || '').toLowerCase();
  const allowedExts = ['png', 'jpg', 'jpeg', 'heic', 'gif'];
  const allowedMimes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/heic',
    'image/heif',
    'image/gif',
  ];
  if (!allowedExts.includes(ext) && !allowedMimes.includes(mime)) {
    throw new Error(lt('Unsupported photo format. Use .png, .jpg, .jpeg, .heic, or .gif.', 'Format foto tidak didukung. Gunakan .png, .jpg, .jpeg, .heic, atau .gif.'));
  }

  let blobToStore: Blob = file;
  const isGifOrHeic = ext === 'gif' || ext === 'heic' || mime.includes('gif') || mime.includes('heic') || mime.includes('heif');
  if (!isGifOrHeic && file.size > 1.5 * 1024 * 1024) {
    try {
      blobToStore = await storageService.compressImage(file, 1440, 1440, 0.86);
    } catch {
      blobToStore = file;
    }
  }

  const resolvedExt = ext || (mime.includes('png') ? 'png' : mime.includes('gif') ? 'gif' : mime.includes('heic') ? 'heic' : 'jpg');
  const resolvedMime =
    mime ||
    (resolvedExt === 'png'
      ? 'image/png'
      : resolvedExt === 'gif'
        ? 'image/gif'
        : resolvedExt === 'heic'
          ? 'image/heic'
          : 'image/jpeg');

  const path = `/uploads/comments/cmt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${resolvedExt}`;
  const uploaded = await storageService.uploadBlob(path, blobToStore);
  return {
    imageUrl: uploaded.downloadUrl,
    imageName: file.name,
    imageMime: resolvedMime,
  };
}

export async function addComment(
  videoId: string,
  text: string,
  parentId: string | null = null,
  attachment?: CommentAttachmentInput | null,
  isSpoiler = false
): Promise<any> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to post a comment.', 'Masuk ke akun untuk menulis komentar.'));
  enforceRateLimit({
    key: `comment_${user.id}`,
    maxActions: 12,
    windowMs: 60_000,
    burstMaxActions: 4,
    burstWindowMs: 5_000,
    cooldownMs: 15_000,
    label: lt('video comment', 'komentar video'),
  });
  const clean = text.trim();
  if (!clean && !attachment?.imageUrl) throw new Error(lt('Comment or photo cannot be empty.', 'Komentar atau foto tidak boleh kosong.'));

  const video = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (video?.ownerUid) {
    const antiHarassment = await checkInteractionAgainstRecipientPolicy({
      targetUid: video.ownerUid,
      actorUid: user.id,
      action: 'comment',
    });
    if (!antiHarassment.allowed) {
      throw new Error(getActiveLanguage() === 'en' ? (antiHarassment.messageEn || antiHarassment.messageId) : (antiHarassment.messageId || antiHarassment.messageEn));
    }
  }
  const gProfile = await idbGet<GamificationProfileDoc>('gamification_profiles', user.id).catch(() => null);
  const realLevel = typeof gProfile?.level === 'number' ? gProfile.level : deriveUserLevel(user);
  const maxChars = getLevelConfig(realLevel).commentMaxChars;
  if (clean.length > maxChars) {
    throw new Error(
      ltf("commentExceedsTheLevelCharacterLimit", "Komentar melebihi batas karakter Level {realLevel} ({cleanCount}/{maxChars} karakter). Tingkatkan Level EXP untuk batas lebih panjang.", { realLevel, cleanCount: clean.length, maxChars })
    );
  }

  const now = new Date().toISOString();
  const commentData = {
    videoId,
    channelId: video?.channelId || '',
    authorUid: user.id,
    authorName: user.displayName,
    authorAvatar: user.avatarUrl || '',
    authorHandle: `@${user.username}`,
    authorLevel: realLevel,
    region: getCachedUserSettings()['other-settings'].ipLocationDisplayEnabled ? 'ID' : '',
    text: clean,
    imageUrl: attachment?.imageUrl || '',
    imageName: attachment?.imageName || '',
    imageMime: attachment?.imageMime || '',
    isSpoiler: Boolean(isSpoiler),
    parentId,
    likesCount: 0,
    dislikesCount: 0,
    replyCount: 0,
    pinned: false,
    isHeartedByCreator: false,
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  };
  const id = await dataService.createDocument('comments', commentData);

  if (parentId) {
    const parent = await dataService.getDocument<any>('comments', parentId);
    if (parent) {
      await dataService.setDocument('comments', parentId, {
        replyCount: (parent.replyCount || 0) + 1,
        updatedAt: now,
      });
      if (parent.authorUid && parent.authorUid !== user.id) {
        const replyGate = await shouldDeliverNotificationCategory({
          recipientUid: parent.authorUid,
          category: 'reply_mention',
          actorUid: user.id,
        });
        if (replyGate.deliver) {
          await dataService
            .createDocument('notifications', {
              recipientUid: parent.authorUid,
              senderUid: user.id,
              senderName: user.displayName,
              senderAvatar: user.avatarUrl || '',
              title: lt(`${user.displayName} replied to your comment`, `${user.displayName} membalas komentar Anda`),
              message: clean.slice(0, 120),
              type: 'comment',
              videoId,
              read: replyGate.silentSound,
              targetUrl: `/watch/${videoId}`,
              createdAt: now,
            })
            .catch(() => {});
        }
      }
    }
  } else if (video?.ownerUid && video.ownerUid !== user.id) {
    const commentGate = await shouldDeliverNotificationCategory({
      recipientUid: video.ownerUid,
      category: 'comment',
      actorUid: user.id,
    });
    if (commentGate.deliver) {
      await dataService
        .createDocument('notifications', {
          recipientUid: video.ownerUid,
          senderUid: user.id,
          senderName: user.displayName,
          senderAvatar: user.avatarUrl || '',
          title: lt(`${user.displayName} commented on your video`, `${user.displayName} mengomentari video Anda`),
          message: clean.slice(0, 120),
          type: 'comment',
          videoId,
          read: commentGate.silentSound,
          targetUrl: `/watch/${videoId}`,
          createdAt: now,
        })
        .catch(() => {});
    }
  }

  if (video) {
    await idbPut('videos', {
      ...video,
      commentsCount: (video.commentsCount || 0) + 1,
      updatedAt: now,
    });

    void triggerWebhookEvent({
      eventType: 'new_comment',
      channelId: video.channelId,
      ownerUid: video.ownerUid,
      data: {
        commentId: id,
        videoId,
        videoTitle: video.title,
        authorName: user.displayName,
        authorHandle: `@${user.username}`,
        parentId,
        textPreview: clean.slice(0, 180),
      },
    }).catch(() => {});
  }

  void recordGamificationAction('comment', { targetId: videoId });

  return { id, ...commentData };
}

export async function toggleCommentReaction(
  commentId: string,
  type: 'like' | 'dislike'
): Promise<{ reaction: 'like' | 'dislike' | null; likesCount: number; dislikesCount: number }> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to react to comments.', 'Masuk ke akun untuk memberi reaksi pada komentar.'));
  enforceRateLimit({
    key: `cmt_react_${user.id}`,
    maxActions: 24,
    windowMs: 60_000,
    burstMaxActions: 7,
    burstWindowMs: 4_000,
    cooldownMs: 12_000,
    label: lt('comment reaction', 'reaksi komentar'),
  });

  const docId = `${user.id}_comment_${commentId}`;
  const existing = await dataService.getDocument<any>('reactions', docId);
  const comment = await dataService.getDocument<any>('comments', commentId);
  let likes = comment?.likesCount || 0;
  let dislikes = comment?.dislikesCount || 0;
  let nextReaction: 'like' | 'dislike' | null = type;

  if (existing?.type === type) {
    await dataService.deleteDocument('reactions', docId);
    if (type === 'like') likes = Math.max(0, likes - 1);
    else dislikes = Math.max(0, dislikes - 1);
    nextReaction = null;
  } else {
    if (existing?.type === 'like') likes = Math.max(0, likes - 1);
    if (existing?.type === 'dislike') dislikes = Math.max(0, dislikes - 1);
    if (type === 'like') likes += 1;
    else dislikes += 1;
    await dataService.setDocument('reactions', docId, {
      uid: user.id,
      targetType: 'comment',
      targetId: commentId,
      type,
      createdAt: new Date().toISOString(),
    });
  }

  if (comment) {
    await idbPut('comments', {
      ...comment,
      likesCount: likes,
      dislikesCount: dislikes,
      updatedAt: new Date().toISOString(),
    });
  }

  return { reaction: nextReaction, likesCount: likes, dislikesCount: dislikes };
}

export async function deleteComment(commentId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to delete comments.', 'Masuk ke akun untuk menghapus komentar.'));
  const comment = await dataService.getDocument<any>('comments', commentId);
  if (!comment) return;
  if (comment.authorUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('You do not have permission to delete this comment.', 'Tidak memiliki izin untuk menghapus komentar ini.'));
  }
  await dataService.deleteDocument('comments', commentId);
  if (comment.videoId) {
    const video = await dataService.getDocument<VideoDoc>('videos', comment.videoId);
    if (video) {
      await idbPut('videos', {
        ...video,
        commentsCount: Math.max(0, (video.commentsCount || 1) - 1),
        updatedAt: new Date().toISOString(),
      });
    }
  }
}

export async function getUserCommentReactions(
  commentIds: string[]
): Promise<Record<string, 'like' | 'dislike'>> {
  const user = authService.getCurrentUser();
  if (!user || commentIds.length === 0) return {};
  const idSet = new Set(commentIds);
  const res = await dataService.queryDocuments<any>('reactions', {
    filters: [{ field: 'uid', op: '==', value: user.id }],
    limit: 500,
  });
  const map: Record<string, 'like' | 'dislike'> = {};
  for (const r of res.docs) {
    if (r.targetType === 'comment' && idSet.has(r.targetId) && (r.type === 'like' || r.type === 'dislike')) {
      map[r.targetId] = r.type;
    }
  }
  return map;
}

export async function getSeriesVideosForWatch(
  video: VideoItem,
  language: Language = 'id'
): Promise<{ seriesName: string; videos: VideoItem[] }> {
  // Priority -1: Stage 11 Series & Seasons Hub
  const stage11Ctx = await getWatchPageSeriesContext(video, language).catch(() => null);
  if (stage11Ctx && stage11Ctx.videos.length > 0) {
    return {
      seriesName: stage11Ctx.seriesName,
      videos: stage11Ctx.videos,
    };
  }

  const allDocs = await getPublicVideoDocs({ type: 'video' });

  // Priority 0: Multi-part series (P1, P2, ...) uploaded via Creator Studio
  if (video.seriesId) {
    const partDocs = allDocs
      .filter((d) => d.seriesId === video.seriesId)
      .sort((a, b) => (a.partNumber ?? 999) - (b.partNumber ?? 999) || new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    if (partDocs.length > 0) {
      return {
        seriesName: `${video.channelName} • ${ltf("multiPartSeriesParts", "Seri Multi-Part ({partDocsCount} Part)", { partDocsCount: partDocs.length })}`,
        videos: partDocs.map((d) => toVideoItem(d, language)),
      };
    }
  }

  // First check if active video belongs to any user playlist
  const user = authService.getCurrentUser();
  if (user) {
    const pls = await getUserPlaylists(user.id).catch(() => []);
    const matchedPl = pls.find((p) => Array.isArray(p.videoIds) && p.videoIds.includes(video.id));
    if (matchedPl && matchedPl.videoIds.length > 1) {
      const docMap = new Map(allDocs.map((d) => [d.id, d]));
      const items = (matchedPl.videoIds as string[])
        .map((vidId) => docMap.get(vidId))
        .filter((d): d is VideoDoc => Boolean(d))
        .map((d) => toVideoItem(d, language));
      if (items.length > 0) {
        return { seriesName: matchedPl.title, videos: items };
      }
    }
  }

  // Otherwise group by channel or category series sorted oldest-to-newest (episode order)
  const sameChannel = allDocs
    .filter((d) => (video.channelId ? d.channelId === video.channelId : d.category === video.category))
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  if (sameChannel.length > 1) {
    return {
      seriesName: `${video.channelName} • ${video.category}`,
      videos: sameChannel.map((d) => toVideoItem(d, language)),
    };
  }

  const sameCat = allDocs
    .filter((d) => d.category === video.category || d.id === video.id)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const finalDocs = sameCat.length > 0 ? sameCat : allDocs.slice(0, 12);
  return {
    seriesName: video.category || 'Series',
    videos: finalDocs.map((d) => toVideoItem(d, language)),
  };
}

export async function addDanmaku(
  videoId: string,
  timeSec: number,
  text: string,
  color = '#38bdf8',
  style: DanmakuStyleId = 'classic',
  isSpoiler = false
): Promise<DanmakuDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to send danmaku.', 'Masuk untuk mengirim danmaku.'));
  enforceRateLimit({
    key: `danmaku_${user.id}`,
    maxActions: 15,
    windowMs: 30_000,
    burstMaxActions: 5,
    burstWindowMs: 4_000,
    cooldownMs: 12_000,
    label: 'danmaku',
  });
  const clean = text.trim().slice(0, 80);
  if (!clean) throw new Error(lt('Danmaku text cannot be empty.', 'Teks danmaku tidak boleh kosong.'));

  const dmk: Omit<DanmakuDoc, 'id'> = {
    videoId,
    timeSec: Math.max(0, Math.round(timeSec * 10) / 10),
    text: clean,
    color,
    style,
    authorUid: user.id,
    isSpoiler: Boolean(isSpoiler),
    isDemo: false,
    createdAt: new Date().toISOString(),
  };
  const id = await dataService.createDocument('danmaku', dmk);
  return { id, ...dmk };
}

export async function getWatchLaterPlaylist(): Promise<any | null> {
  const user = authService.getCurrentUser();
  if (!user) return null;
  return dataService.getDocument('playlists', `wl_${user.id}`);
}

export async function isVideoInWatchLater(videoId: string): Promise<boolean> {
  const wl = await getWatchLaterPlaylist();
  return Boolean(wl?.videoIds?.includes(videoId));
}

export async function toggleWatchLater(videoId: string): Promise<boolean> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to save to Watch Later.', 'Masuk ke akun untuk menyimpan ke Tonton Nanti.'));

  const wlId = `wl_${user.id}`;
  const existing = await dataService.getDocument<any>('playlists', wlId);
  const currentIds: string[] = existing?.videoIds || [];
  const exists = currentIds.includes(videoId);
  const nextIds = exists ? currentIds.filter((id) => id !== videoId) : [videoId, ...currentIds];
  const now = new Date().toISOString();

  await dataService.setDocument('playlists', wlId, {
    id: wlId,
    ownerUid: user.id,
    title: lt('Watch Later', 'Tonton Nanti'),
    description: lt('Videos saved to watch later.', 'Daftar video yang disimpan untuk ditonton nanti.'),
    visibility: 'private',
    videoIds: nextIds,
    itemCount: nextIds.length,
    isSystemWatchLater: true,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PLAYLISTS_UPDATED_EVENT));
  }

  return !exists;
}

export async function getUserPlaylists(
  uid?: string,
  options?: { includeVaultHidden?: boolean }
): Promise<any[]> {
  const targetUid = uid || authService.getCurrentUser()?.id;
  if (!targetUid) return [];
  const res = await dataService.queryDocuments<any>('playlists', {
    filters: [{ field: 'ownerUid', op: '==', value: targetUid }],
    limit: 50,
  });
  return options?.includeVaultHidden
    ? res.docs
    : res.docs.filter((pl) => !isPlaylistHiddenByVaultSync(pl.id));
}

export async function createPlaylist(title: string, visibility: 'public' | 'unlisted' | 'private' = 'public'): Promise<any> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to create a playlist.', 'Masuk ke akun untuk membuat playlist.'));
  const clean = title.trim();
  if (!clean) throw new Error(lt('Playlist name cannot be empty.', 'Nama playlist tidak boleh kosong.'));
  const now = new Date().toISOString();
  const payload = {
    ownerUid: user.id,
    title: clean,
    description: '',
    visibility,
    videoIds: [] as string[],
    itemCount: 0,
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  };
  const id = await dataService.createDocument('playlists', payload);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PLAYLISTS_UPDATED_EVENT));
  }
  return { id, ...payload };
}

export async function toggleVideoInPlaylist(playlistId: string, videoId: string): Promise<boolean> {
  const pl = await dataService.getDocument<any>('playlists', playlistId);
  if (!pl) throw new Error(lt('Playlist not found.', 'Playlist tidak ditemukan.'));
  const currentIds: string[] = pl.videoIds || [];
  const exists = currentIds.includes(videoId);
  const nextIds = exists ? currentIds.filter((id) => id !== videoId) : [videoId, ...currentIds];
  await dataService.setDocument('playlists', playlistId, {
    videoIds: nextIds,
    itemCount: nextIds.length,
    updatedAt: new Date().toISOString(),
  });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PLAYLISTS_UPDATED_EVENT));
  }
  return !exists;
}

export async function markNotInterested(videoId: string): Promise<void> {
  const user = authService.getCurrentUser();
  if (!user) {
    try {
      const raw = localStorage.getItem('kurotube_guest_not_interested');
      const arr: string[] = raw ? JSON.parse(raw) : [];
      if (!arr.includes(videoId)) arr.push(videoId);
      localStorage.setItem('kurotube_guest_not_interested', JSON.stringify(arr));
    } catch {}
    return;
  }
  await dataService.setDocument('not_interested', `${user.id}_${videoId}`, {
    uid: user.id,
    videoId,
    createdAt: new Date().toISOString(),
  });
}

export async function getFollowedChannels(): Promise<ChannelDoc[]> {
  const user = authService.getCurrentUser();
  if (!user) return [];
  const [subsRes, chRes] = await Promise.all([
    dataService.queryDocuments<any>('subscriptions', {
      filters: [{ field: 'subscriberId', op: '==', value: user.id }],
      limit: 200,
    }),
    dataService.queryDocuments<ChannelDoc>('channels', { limit: 200 }),
  ]);
  const chMap = new Map<string, ChannelDoc>(chRes.docs.map((c) => [c.id, c]));
  return subsRes.docs
    .map((s) => chMap.get(s.channelId))
    .filter((c): c is ChannelDoc => Boolean(c));
}

export async function getSubscriptionsFeed(channelFilterId = 'all', language: Language = 'id'): Promise<VideoItem[]> {
  const followed = await getFollowedChannels();
  if (followed.length === 0) return [];
  const followedIds = new Set(followed.map((c) => c.id));
  const docs = await getPublicVideoDocs({ type: 'all' });

  return docs
    .filter((d) => followedIds.has(d.channelId) && (channelFilterId === 'all' || d.channelId === channelFilterId))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((d) => toVideoItem(d, language));
}

export async function toggleSubscribeChannel(channel: ChannelDoc): Promise<boolean> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to follow channels.', 'Masuk ke akun untuk mengikuti kanal.'));
  const subId = `${user.id}_${channel.id}`;
  const existing = await dataService.getDocument('subscriptions', subId);
  if (existing) {
    await dataService.deleteDocument('subscriptions', subId);
    await idbPut('channels', {
      ...channel,
      subscribersCount: Math.max(0, (channel.subscribersCount || 1) - 1),
      updatedAt: new Date().toISOString(),
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kurotube:subscriptions-updated'));
      window.dispatchEvent(new CustomEvent('kurotube:analytics-updated'));
    }
    return false;
  } else {
    await dataService.createDocument(
      'subscriptions',
      {
        subscriberId: user.id,
        channelId: channel.id,
        channelTitle: channel.title,
        channelAvatar: channel.avatarUrl,
        notificationLevel: 'all',
        createdAt: new Date().toISOString(),
      },
      subId
    );
    await idbPut('channels', {
      ...channel,
      subscribersCount: (channel.subscribersCount || 0) + 1,
      updatedAt: new Date().toISOString(),
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kurotube:subscriptions-updated'));
      window.dispatchEvent(new CustomEvent('kurotube:analytics-updated'));
    }
    void recordGamificationAction('follow_channel', { targetId: channel.id });
    void triggerWebhookEvent({
      eventType: 'new_follower',
      channelId: channel.id,
      ownerUid: channel.ownerUid,
      data: {
        followerUid: user.id,
        followerName: user.displayName,
        followerUsername: user.username,
        subscribersCount: (channel.subscribersCount || 0) + 1,
      },
    }).catch(() => {});
    return true;
  }
}

export interface HistoryEntryVideo {
  video: VideoItem;
  watchedAt: string;
  watchedLabel: string;
  progressSeconds: number;
  durationSeconds: number;
  progressRatio: number;
  completed: boolean;
  resumeLabel?: string;
}

export async function getUserHistoryDetails(language: Language = 'id'): Promise<HistoryEntryVideo[]> {
  const uid = getActiveHistoryUid();
  await ensureInitialHistorySeeded(uid);

  const [idbHistAll, docs] = await Promise.all([
    idbGetAll<LocalHistoryRecord>('history').catch(() => []),
    getPublicVideoDocs({ type: 'all', includeUnlisted: true }),
  ]);

  const localHist = readLocalHistoryRecords(uid);
  const playbackMap = getAllPlaybackPositions();

  // Merge IndexedDB history + localStorage history + active playback positions for complete detection
  const mergedByVideoId = new Map<string, LocalHistoryRecord>();
  const upsert = (rec: LocalHistoryRecord) => {
    const prev = mergedByVideoId.get(rec.videoId);
    if (!prev || new Date(rec.watchedAt).getTime() >= new Date(prev.watchedAt).getTime()) {
      mergedByVideoId.set(rec.videoId, {
        ...prev,
        ...rec,
        progressSeconds: Math.max(rec.progressSeconds || 0, prev?.progressSeconds || 0),
        completed: Boolean(rec.completed || prev?.completed),
      });
    }
  };

  for (const h of idbHistAll) {
    if (h && h.uid === uid && h.videoId) upsert(h);
  }
  for (const h of localHist) {
    if (h && h.videoId) upsert(h);
  }

  // Detect any video activity tracked by HTML5 playback positions even if opened externally/embedded
  for (const [vidId, pos] of Object.entries(playbackMap)) {
    if (!pos) continue;
    const updatedIso = new Date(pos.updatedAt || Date.now()).toISOString();
    const existing = mergedByVideoId.get(vidId);
    mergedByVideoId.set(vidId, {
      id: `${uid}_${vidId}`,
      uid,
      videoId: vidId,
      watchedAt:
        existing && new Date(existing.watchedAt).getTime() > (pos.updatedAt || 0)
          ? existing.watchedAt
          : updatedIso,
      progressSeconds: Math.max(pos.currentTime || 0, existing?.progressSeconds || 0),
      durationSeconds: pos.duration || existing?.durationSeconds,
      completed: Boolean(pos.completed || existing?.completed),
    });
  }

  const docMap = new Map(docs.map((d) => [d.id, d]));
  const sorted = Array.from(mergedByVideoId.values())
    .filter((entry) => !isVideoHiddenByVaultSync(entry.videoId))
    .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime());

  return sorted.map((entry) => {
    const doc = docMap.get(entry.videoId);
    const videoItem = doc ? toVideoItem(doc, language) : getPlayableVideoById(entry.videoId, language);
    const pb = playbackMap[entry.videoId];
    const dur = pb?.duration || entry.durationSeconds || videoItem.durationSeconds || 0;
    const progressSec = pb && !pb.completed ? pb.currentTime : entry.progressSeconds || 0;
    const completed = Boolean(pb?.completed || entry.completed);
    const progressRatio = completed ? 1 : pb?.progress ?? (dur > 0 ? Math.min(1, progressSec / dur) : 0);

    return {
      video: videoItem,
      watchedAt: entry.watchedAt,
      watchedLabel: formatRelativeTime(entry.watchedAt, language),
      progressSeconds: progressSec,
      durationSeconds: dur,
      progressRatio,
      completed,
      resumeLabel: !completed && progressSec >= 2 ? formatPlaybackTime(progressSec) : undefined,
    };
  });
}

export async function getUserHistoryVideos(language: Language = 'id'): Promise<VideoItem[]> {
  const details = await getUserHistoryDetails(language);
  return details.map((d) => d.video);
}

export async function removeHistoryItem(videoId: string): Promise<void> {
  const uid = getActiveHistoryUid();
  const histId = `${uid}_${videoId}`;
  const nextLocal = readLocalHistoryRecords(uid).filter((r) => r.videoId !== videoId);
  writeLocalHistoryRecords(uid, nextLocal);
  await idbDelete('history', histId).catch(() => {});
  clearPlaybackPosition(videoId);
  emitHistoryUpdated(videoId);
}

export async function clearAllWatchHistory(): Promise<void> {
  const uid = getActiveHistoryUid();
  writeLocalHistoryRecords(uid, []);
  try {
    localStorage.setItem(`${HISTORY_SEEDED_PREFIX}${uid}`, 'cleared');
  } catch {}
  const allIdb = await idbGetAll<LocalHistoryRecord>('history').catch(() => []);
  await Promise.all(
    allIdb.filter((h) => h.uid === uid).map((h) => idbDelete('history', h.id).catch(() => {}))
  );
  // Also clear playback positions so cleared history stays clean
  const allPositions = getAllPlaybackPositions();
  for (const vidId of Object.keys(allPositions)) {
    clearPlaybackPosition(vidId);
  }
  emitHistoryUpdated();
}

export async function getUserWatchLaterVideos(language: Language = 'id'): Promise<VideoItem[]> {
  const wl = await getWatchLaterPlaylist();
  if (!wl?.videoIds?.length) return [];
  const docs = await getPublicVideoDocs({ type: 'all', includeUnlisted: true });
  const map = new Map(docs.map((d) => [d.id, d]));
  return (wl.videoIds as string[])
    .map((id) => map.get(id))
    .filter((d): d is VideoDoc => Boolean(d))
    .map((d) => toVideoItem(d, language));
}

export async function getUserLikedVideos(language: Language = 'id'): Promise<VideoItem[]> {
  const user = authService.getCurrentUser();
  if (!user) return [];
  const [reactRes, docs] = await Promise.all([
    dataService.queryDocuments<any>('reactions', {
      filters: [{ field: 'uid', op: '==', value: user.id }],
      limit: 200,
    }),
    getPublicVideoDocs({ type: 'all', includeUnlisted: true }),
  ]);
  const map = new Map(docs.map((d) => [d.id, d]));
  return reactRes.docs
    .filter((r) => r.targetType === 'video' && r.type === 'like')
    .map((r) => map.get(r.targetId))
    .filter((d): d is VideoDoc => Boolean(d))
    .map((d) => toVideoItem(d, language));
}

export function subscribeNotificationsForUser(
  uid: string,
  callback: (items: NotificationItem[]) => void
): () => void {
  return dataService.subscribeQuery<any>(
    'notifications',
    {
      filters: [{ field: 'recipientUid', op: '==', value: uid }],
      sorts: [{ field: 'createdAt', direction: 'desc' }],
      limit: 100,
    },
    (res) => {
      const mapped: NotificationItem[] = res.docs
        .filter((d) => !isVideoHiddenByVaultSync(d.videoId))
        .map((d) => {
          const ageMs = Date.now() - new Date(d.createdAt || Date.now()).getTime();
          const section: NotificationItem['section'] =
            ageMs < 3600_000 * 6 ? 'important' : ageMs < 86400_000 ? 'today' : 'older';
          return {
            id: d.id,
            author: d.senderName || d.title || 'KuroTube',
            channelId: d.channelId,
            seriesId: d.seriesId,
            title: d.title || d.senderName || lt('Notification', 'Notifikasi'),
            message: d.message || '',
            timeAgo: formatRelativeTime(d.createdAt, getActiveLanguage()),
            read: Boolean(d.read),
            avatar: d.senderAvatar,
            thumbnailUrl: d.thumbnailUrl,
            type: d.type || 'system',
            section,
            videoId: d.videoId,
            targetUrl: d.targetUrl,
            isSpoiler: Boolean(d.isSpoiler),
            videoSpoilerHeavy: Boolean(d.videoSpoilerHeavy),
            digestGroupKey: d.digestGroupKey,
            dedupeKey: d.dedupeKey,
            isPriority: Boolean(d.isPriority),
            createdAt: d.createdAt,
          };
        });
      callback(mapped);
    }
  );
}

export async function markDbNotificationRead(id: string, read = true): Promise<void> {
  await dataService.setDocument('notifications', id, { read }).catch(() => {});
}

export async function deleteDbNotification(id: string): Promise<void> {
  await dataService.deleteDocument('notifications', id).catch(() => {});
}

export async function markAllDbNotificationsRead(uid: string): Promise<void> {
  const res = await dataService.queryDocuments<any>('notifications', {
    filters: [{ field: 'recipientUid', op: '==', value: uid }],
    limit: 200,
  });
  await Promise.all(
    res.docs.filter((d) => !d.read).map((d) => dataService.setDocument('notifications', d.id, { read: true }))
  );
}

export async function clearDbNotifications(uid: string): Promise<void> {
  const res = await dataService.queryDocuments<any>('notifications', {
    filters: [{ field: 'recipientUid', op: '==', value: uid }],
    limit: 200,
  });
  await Promise.all(res.docs.map((d) => idbDelete('notifications', d.id)));
}
