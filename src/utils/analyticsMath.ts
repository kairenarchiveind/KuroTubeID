import type {
  AnalyticsEventDoc,
  CommentDoc,
  DanmakuDoc,
  VideoDoc,
} from '../types';

export interface RetentionBucket {
  secondMark: number;
  label: string;
  retainedPercent: number;
  viewerCount: number;
}

export interface AnalyticsKeyCount {
  label: string;
  count: number;
  percent: number;
}

export interface PublishingHourPoint {
  hour: number;
  label: string;
  videosPublished: number;
  avgViews: number;
  totalViews: number;
}

export interface CreatorAnalyticsSummary {
  totalViews: number;
  totalWatchTimeSec: number;
  avgWatchTimeSec: number;
  totalLikes: number;
  totalDislikes: number;
  totalComments: number;
  totalDanmaku: number;
  totalSubscribers: number;
  newFollowersInRange: number;
  telemetrySessionCount: number;
  retentionCurve: RetentionBucket[];
  trafficSources: AnalyticsKeyCount[];
  devices: AnalyticsKeyCount[];
  countries: AnalyticsKeyCount[];
  bestPublishingHours: PublishingHourPoint[];
  hasTelemetryData: boolean;
}

export function computeAnalyticsSummaryFromData(input: {
  videos: VideoDoc[];
  events: AnalyticsEventDoc[];
  comments: CommentDoc[];
  danmaku: DanmakuDoc[];
  subscriptions: { channelId: string; createdAt?: string }[];
  channelSubscribersCount: number;
  rangeDays: number;
  videoIdFilter?: string;
}): CreatorAnalyticsSummary {
  const nowMs = Date.now();
  const cutoffMs = input.rangeDays > 0 ? nowMs - input.rangeDays * 86400_000 : 0;

  const targetVideos = input.videoIdFilter
    ? input.videos.filter((v) => v.id === input.videoIdFilter)
    : input.videos;
  const videoIdSet = new Set(targetVideos.map((v) => v.id));

  const filteredEvents = input.events.filter((e) => {
    if (!videoIdSet.has(e.videoId)) return false;
    if (cutoffMs > 0 && new Date(e.createdAt).getTime() < cutoffMs) return false;
    return true;
  });

  const filteredComments = input.comments.filter(
    (c) => videoIdSet.has(c.videoId) && (cutoffMs === 0 || new Date(c.createdAt).getTime() >= cutoffMs)
  );
  const filteredDanmaku = input.danmaku.filter(
    (d) => videoIdSet.has(d.videoId) && (cutoffMs === 0 || new Date(d.createdAt).getTime() >= cutoffMs)
  );

  const newFollowersInRange = input.subscriptions.filter(
    (s) => cutoffMs === 0 || !s.createdAt || new Date(s.createdAt).getTime() >= cutoffMs
  ).length;

  const viewsFromVideos = targetVideos.reduce((acc, v) => acc + (v.viewsCount || 0), 0);
  const likesFromVideos = targetVideos.reduce((acc, v) => acc + (v.likesCount || 0), 0);
  const dislikesFromVideos = targetVideos.reduce((acc, v) => acc + (v.dislikesCount || 0), 0);

  const watchSessions = filteredEvents.filter((e) => e.eventType === 'watch_progress' && e.watchedSec > 0);
  const totalWatchTimeSec = Math.round(watchSessions.reduce((acc, e) => acc + (e.watchedSec || 0), 0));
  const avgWatchTimeSec = watchSessions.length > 0 ? Math.round(totalWatchTimeSec / watchSessions.length) : 0;

  const retentionCurve: RetentionBucket[] = [];
  if (watchSessions.length > 0) {
    const maxObservedDur = Math.max(
      10,
      ...watchSessions.map((s) => s.videoDurationSec || s.maxReachedSec || 10)
    );
    const stepCount = Math.min(20, Math.max(5, Math.ceil(maxObservedDur / 5)));
    for (let i = 0; i <= stepCount; i += 1) {
      const ratio = i / stepCount;
      const secondMark = Math.round(ratio * maxObservedDur);
      const retained = watchSessions.filter((s) => {
        const dur = Math.max(1, s.videoDurationSec || maxObservedDur);
        const reachedRatio = Math.min(1, (s.maxReachedSec || s.watchedSec) / dur);
        return reachedRatio >= ratio;
      }).length;
      const m = Math.floor(secondMark / 60);
      const sec = secondMark % 60;
      retentionCurve.push({
        secondMark,
        label: `${m}:${String(sec).padStart(2, '0')}`,
        retainedPercent: Math.round((retained / watchSessions.length) * 100),
        viewerCount: retained,
      });
    }
  }

  const countBy = (items: string[]): AnalyticsKeyCount[] => {
    if (items.length === 0) return [];
    const map = new Map<string, number>();
    for (const key of items) {
      map.set(key, (map.get(key) || 0) + 1);
    }
    const total = items.length;
    return Array.from(map.entries())
      .map(([label, count]) => ({
        label,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  };

  const trafficSources = countBy(filteredEvents.map((e) => e.source || 'direct'));
  const devices = countBy(filteredEvents.map((e) => e.device || 'desktop'));
  const countries = countBy(filteredEvents.map((e) => e.countryCode || 'ID'));

  const hourBuckets = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: `${String(hour).padStart(2, '0')}:00`,
    videosPublished: 0,
    totalViews: 0,
    avgViews: 0,
  }));
  for (const vid of targetVideos) {
    if (!vid.createdAt) continue;
    const hr = new Date(vid.createdAt).getHours();
    if (hr >= 0 && hr < 24) {
      hourBuckets[hr].videosPublished += 1;
      hourBuckets[hr].totalViews += vid.viewsCount || 0;
    }
  }
  for (const b of hourBuckets) {
    b.avgViews = b.videosPublished > 0 ? Math.round(b.totalViews / b.videosPublished) : 0;
  }

  return {
    totalViews: Math.max(viewsFromVideos, filteredEvents.filter((e) => e.eventType === 'view').length),
    totalWatchTimeSec,
    avgWatchTimeSec,
    totalLikes: likesFromVideos,
    totalDislikes: dislikesFromVideos,
    totalComments: filteredComments.length,
    totalDanmaku: filteredDanmaku.length,
    totalSubscribers: input.channelSubscribersCount,
    newFollowersInRange,
    telemetrySessionCount: watchSessions.length,
    retentionCurve,
    trafficSources,
    devices,
    countries,
    bestPublishingHours: hourBuckets.filter((h) => h.videosPublished > 0),
    hasTelemetryData: filteredEvents.length > 0 || targetVideos.length > 0,
  };
}
