import { authService, dataService } from './index';
import { idbGetAll } from './local/indexedDb';
import { enforceRateLimit } from '../utils/rateLimiter';
import { TimelineReactionDoc, TimelineReactionEmoji, VideoDoc } from '../types';
import { lt } from '../i18n/langHelper';

export const TIMELINE_REACTION_EMOJIS: TimelineReactionEmoji[] = ['🔥', '😂', '😮', '😭', '💖', '👏'];
export const TIMELINE_BUCKET_SEC = 5;

export interface TimelineDensityBucket {
  bucketIndex: number;
  startSec: number;
  count: number;
  intensity: number; // 0..1
  topEmoji: TimelineReactionEmoji;
}

export async function submitTimelineReaction(input: {
  videoId: string;
  emoji: TimelineReactionEmoji;
  timeSec: number;
}): Promise<TimelineReactionDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to send timeline reactions.', 'Masuk ke akun untuk mengirim reaksi timeline.'));
  if (user.isBanned) throw new Error(lt('Your account is currently restricted.', 'Akun sedang dibatasi.'));
  if (!TIMELINE_REACTION_EMOJIS.includes(input.emoji)) {
    throw new Error(lt('Unsupported reaction emoji.', 'Emoji reaksi tidak didukung.'));
  }

  const video = await dataService.getDocument<VideoDoc>('videos', input.videoId);
  if (video?.timelineReactionsDisabled) {
    throw new Error(lt('Timeline reactions are disabled by the video owner.', 'Reaksi timeline dinonaktifkan oleh pemilik video.'));
  }

  enforceRateLimit({
    key: `timeline_rx:${user.id}:${input.videoId}`,
    maxActions: 6,
    windowMs: 10_000,
    label: lt('timeline reactions', 'reaksi timeline'),
  });

  const cleanSec = Math.max(0, Math.round((Number(input.timeSec) || 0) * 10) / 10);
  const bucketSec = Math.floor(cleanSec / TIMELINE_BUCKET_SEC) * TIMELINE_BUCKET_SEC;
  const doc: TimelineReactionDoc = {
    id: `trx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    videoId: input.videoId,
    uid: user.id,
    emoji: input.emoji,
    timeSec: cleanSec,
    bucketSec,
    createdAt: new Date().toISOString(),
  };

  await dataService.createDocument('timeline_reactions', doc, doc.id);
  return doc;
}

export async function getVideoTimelineReactions(
  videoId: string,
  durationSec = 180
): Promise<{
  reactions: TimelineReactionDoc[];
  buckets: TimelineDensityBucket[];
  maxBucketCount: number;
}> {
  const all = await idbGetAll<TimelineReactionDoc>('timeline_reactions').catch(() => []);
  const reactions = all
    .filter((r) => r.videoId === videoId)
    .sort((a, b) => a.timeSec - b.timeSec);

  const safeDur = Math.max(TIMELINE_BUCKET_SEC, durationSec || 180);
  const totalBuckets = Math.max(1, Math.min(180, Math.ceil(safeDur / TIMELINE_BUCKET_SEC)));
  const counts = new Array<number>(totalBuckets).fill(0);
  const emojiCounts: Array<Record<string, number>> = Array.from({ length: totalBuckets }, () => ({}));

  for (const r of reactions) {
    const idx = Math.min(totalBuckets - 1, Math.max(0, Math.floor((r.timeSec / safeDur) * totalBuckets)));
    counts[idx] += 1;
    emojiCounts[idx][r.emoji] = (emojiCounts[idx][r.emoji] || 0) + 1;
  }

  const maxBucketCount = Math.max(1, ...counts);
  const buckets: TimelineDensityBucket[] = counts.map((count, bucketIndex) => {
    let topEmoji: TimelineReactionEmoji = '🔥';
    let best = -1;
    for (const [emo, cnt] of Object.entries(emojiCounts[bucketIndex])) {
      if (cnt > best) {
        best = cnt;
        topEmoji = emo as TimelineReactionEmoji;
      }
    }
    return {
      bucketIndex,
      startSec: Math.round((bucketIndex / totalBuckets) * safeDur),
      count,
      intensity: count > 0 ? count / maxBucketCount : 0,
      topEmoji,
    };
  });

  return { reactions, buckets, maxBucketCount };
}

export async function toggleVideoTimelineReactionsDisabled(
  videoId: string,
  disabled: boolean
): Promise<VideoDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Please sign in first.', 'Masuk ke akun terlebih dahulu.'));
  const video = await dataService.getDocument<VideoDoc>('videos', videoId);
  if (!video) throw new Error(lt('Video not found.', 'Video tidak ditemukan.'));
  if (video.ownerUid !== user.id && user.role !== 'admin') {
    throw new Error(lt('Only the video owner can manage timeline reactions.', 'Hanya pemilik video yang dapat mengatur reaksi timeline.'));
  }
  const updated: VideoDoc = {
    ...video,
    timelineReactionsDisabled: disabled,
    updatedAt: new Date().toISOString(),
  };
  await dataService.setDocument('videos', videoId, updated);
  return updated;
}
