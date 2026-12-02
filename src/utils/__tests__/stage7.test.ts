import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateVideoFile,
  formatBytes,
  formatEta,
  formatDurationSec,
  detectAspectType,
  inferQualityFromDimensions,
  detectCodecLabel,
  parseSrtToVtt,
  parseAssToVtt,
  subtitleFileToVtt,
} from '../mediaProcessor.ts';
import { computeAnalyticsSummaryFromData } from '../analyticsMath.ts';
import type { VideoDoc, AnalyticsEventDoc, CommentDoc, DanmakuDoc } from '../../types/index.ts';

describe('Stage 7 A: Video Upload Validation & Metadata Helpers', () => {
  it('accepts supported video extensions and MIME types', () => {
    const res = validateVideoFile({ name: 'episode_01.mp4', type: 'video/mp4', size: 1024 * 1024 });
    assert.equal(res.valid, true);

    const mkvRes = validateVideoFile({ name: 'anime_raw.mkv', type: '', size: 2048 });
    assert.equal(mkvRes.valid, true);
  });

  it('rejects unsupported file types with clear message', () => {
    const res = validateVideoFile({ name: 'script.exe', type: 'application/octet-stream', size: 1024 });
    assert.equal(res.valid, false);
    assert.match(res.error || '', /tidak didukung/i);
  });

  it('rejects empty/corrupt 0-byte files and oversized files', () => {
    const empty = validateVideoFile({ name: 'empty.mp4', type: 'video/mp4', size: 0 });
    assert.equal(empty.valid, false);
    assert.match(empty.error || '', /0 byte|rusak/i);

    const oversized = validateVideoFile(
      { name: 'huge.mp4', type: 'video/mp4', size: 5000 },
      1024
    );
    assert.equal(oversized.valid, false);
    assert.match(oversized.error || '', /melebihi batas/i);
  });

  it('warns on duplicate active queue files but allows retrying cancelled/error entries', () => {
    const activeQueue = [
      { fileName: 'clip.mp4', fileSizeBytes: 500, status: 'uploading' },
      { fileName: 'retry.mp4', fileSizeBytes: 500, status: 'cancelled' },
    ];
    const dup = validateVideoFile({ name: 'clip.mp4', type: 'video/mp4', size: 500 }, 10000, activeQueue);
    assert.equal(dup.valid, false);
    assert.equal(dup.isDuplicateWarning, true);

    const retry = validateVideoFile({ name: 'retry.mp4', type: 'video/mp4', size: 500 }, 10000, activeQueue);
    assert.equal(retry.valid, true);
  });

  it('detects vertical Shorts vs landscape videos and infers resolution tiers', () => {
    assert.equal(detectAspectType(1080, 1920), 'short');
    assert.equal(detectAspectType(1920, 1080), 'video');
    assert.equal(inferQualityFromDimensions(3840, 2160), '2160p');
    assert.equal(inferQualityFromDimensions(1920, 1080), '1080p');
    assert.equal(inferQualityFromDimensions(1080, 1920), '1080p');
    assert.equal(inferQualityFromDimensions(854, 480), '480p');
    assert.equal(detectCodecLabel('video/webm; codecs=vp9', 'test.webm'), 'VP9');
    assert.equal(detectCodecLabel('', 'clip.mov'), 'MOV (H.264/HEVC)');
  });

  it('formats bytes, ETA, and durations cleanly', () => {
    assert.equal(formatBytes(0), '0 B');
    assert.equal(formatBytes(1024 * 1024), '1.0 MB');
    assert.equal(formatEta(45), '45 dtk lagi');
    assert.equal(formatEta(125), '2 mnt 5 dtk');
    assert.equal(formatDurationSec(75), '01:15');
    assert.equal(formatDurationSec(3665), '1:01:05');
  });
});

describe('Stage 7 B: Subtitle Format Conversion (SRT / ASS / VTT)', () => {
  it('converts SRT cues into valid WEBVTT', () => {
    const srt = `1
00:00:01,500 --> 00:00:04,000
Halo dunia!

2
00:00:05,000 --> 00:00:08,250
Selamat datang di KuroTube`;
    const vtt = parseSrtToVtt(srt);
    assert.ok(vtt.startsWith('WEBVTT'));
    assert.ok(vtt.includes('00:00:01.500 --> 00:00:04.000'));
    assert.ok(vtt.includes('Halo dunia!'));
    assert.ok(vtt.includes('00:00:05.000 --> 00:00:08.250'));
  });

  it('converts ASS Dialogue lines and strips override tags into WEBVTT', () => {
    const ass = `[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:01:02.50,0:01:06.75,Default,,0,0,0,,{\\pos(320,100)}Baris satu\\NBaris dua`;
    const vtt = parseAssToVtt(ass);
    assert.ok(vtt.startsWith('WEBVTT'));
    assert.ok(vtt.includes('00:01:02.500 --> 00:01:06.750'));
    assert.ok(vtt.includes('Baris satu\nBaris dua'));
    assert.ok(!vtt.includes('\\pos'));
  });

  it('counts parsed cues in subtitleFileToVtt across formats', () => {
    const res = subtitleFileToVtt('sub_id.srt', '1\n00:00:00,000 --> 00:00:02,000\nTes satu');
    assert.equal(res.format, 'srt');
    assert.equal(res.cueCount, 1);

    const vttRes = subtitleFileToVtt('sub_en.vtt', '00:00:01.000 --> 00:00:03.000\nHello');
    assert.equal(vttRes.format, 'vtt');
    assert.ok(vttRes.vtt.startsWith('WEBVTT'));
    assert.equal(vttRes.cueCount, 1);
  });
});

describe('Stage 7 D: Real Analytics Aggregation (Zero Invented Numbers)', () => {
  it('returns zeroed metrics and empty breakdowns when there is no telemetry or videos', () => {
    const empty = computeAnalyticsSummaryFromData({
      videos: [],
      events: [],
      comments: [],
      danmaku: [],
      subscriptions: [],
      channelSubscribersCount: 0,
      rangeDays: 30,
    });
    assert.equal(empty.totalViews, 0);
    assert.equal(empty.totalWatchTimeSec, 0);
    assert.equal(empty.avgWatchTimeSec, 0);
    assert.equal(empty.retentionCurve.length, 0);
    assert.equal(empty.trafficSources.length, 0);
    assert.equal(empty.bestPublishingHours.length, 0);
    assert.equal(empty.hasTelemetryData, false);
  });

  it('computes real watch time, retention curve, breakdowns, and filters by videoId', () => {
    const nowIso = new Date().toISOString();
    const videos: VideoDoc[] = [
      {
        id: 'v1',
        title: 'Video 1',
        description: '',
        tags: [],
        category: 'Anime',
        zone: 'Anime',
        type: 'video',
        ownerUid: 'u1',
        channelId: 'ch1',
        channelName: 'Creator',
        channelHandle: 'creator',
        thumbnailUrl: '',
        videoUrl: '',
        durationSec: 100,
        visibility: 'public',
        moderationStatus: 'approved',
        viewsCount: 120,
        likesCount: 15,
        dislikesCount: 1,
        commentsCount: 2,
        danmakuCount: 1,
        createdAt: '2026-01-10T14:00:00.000Z',
        updatedAt: '2026-01-10T14:00:00.000Z',
      },
      {
        id: 'v2',
        title: 'Video 2',
        description: '',
        tags: [],
        category: 'Gaming',
        zone: 'Game',
        type: 'video',
        ownerUid: 'u1',
        channelId: 'ch1',
        channelName: 'Creator',
        channelHandle: 'creator',
        thumbnailUrl: '',
        videoUrl: '',
        durationSec: 60,
        visibility: 'public',
        moderationStatus: 'approved',
        viewsCount: 80,
        likesCount: 10,
        dislikesCount: 0,
        commentsCount: 0,
        danmakuCount: 0,
        createdAt: '2026-01-10T20:00:00.000Z',
        updatedAt: '2026-01-10T20:00:00.000Z',
      },
    ];

    const events: AnalyticsEventDoc[] = [
      {
        id: 'e1',
        videoId: 'v1',
        ownerUid: 'u1',
        eventType: 'watch_progress',
        watchedSec: 80,
        maxReachedSec: 80,
        videoDurationSec: 100,
        source: 'search',
        device: 'mobile',
        countryCode: 'ID',
        createdAt: nowIso,
      },
      {
        id: 'e2',
        videoId: 'v1',
        ownerUid: 'u1',
        eventType: 'watch_progress',
        watchedSec: 40,
        maxReachedSec: 40,
        videoDurationSec: 100,
        source: 'home',
        device: 'desktop',
        countryCode: 'JP',
        createdAt: nowIso,
      },
      {
        id: 'e3',
        videoId: 'v2',
        ownerUid: 'u1',
        eventType: 'watch_progress',
        watchedSec: 60,
        maxReachedSec: 60,
        videoDurationSec: 60,
        source: 'shorts',
        device: 'mobile',
        countryCode: 'ID',
        createdAt: nowIso,
      },
    ];

    const comments: CommentDoc[] = [
      {
        id: 'c1',
        videoId: 'v1',
        authorUid: 'u2',
        authorName: 'Viewer',
        text: 'Mantap!',
        likesCount: 0,
        createdAt: nowIso,
      },
    ];

    const danmaku: DanmakuDoc[] = [
      {
        id: 'd1',
        videoId: 'v1',
        userUid: 'u2',
        userName: 'Viewer',
        text: '888',
        timeSec: 12,
        mode: 'scroll',
        color: '#ffffff',
        likesCount: 0,
        createdAt: nowIso,
      },
    ];

    const allSummary = computeAnalyticsSummaryFromData({
      videos,
      events,
      comments,
      danmaku,
      subscriptions: [{ channelId: 'ch1', createdAt: nowIso }],
      channelSubscribersCount: 55,
      rangeDays: 30,
    });

    assert.equal(allSummary.totalViews, 200);
    assert.equal(allSummary.totalWatchTimeSec, 180);
    assert.equal(allSummary.avgWatchTimeSec, 60);
    assert.equal(allSummary.totalLikes, 25);
    assert.equal(allSummary.totalDislikes, 1);
    assert.equal(allSummary.totalComments, 1);
    assert.equal(allSummary.totalDanmaku, 1);
    assert.equal(allSummary.newFollowersInRange, 1);
    assert.equal(allSummary.totalSubscribers, 55);
    assert.ok(allSummary.retentionCurve.length > 0);
    assert.equal(allSummary.retentionCurve[0].retainedPercent, 100);
    assert.equal(allSummary.devices[0].label, 'mobile');
    assert.equal(allSummary.countries[0].label, 'ID');
    assert.equal(allSummary.bestPublishingHours.length, 2);

    const v1Summary = computeAnalyticsSummaryFromData({
      videos,
      events,
      comments,
      danmaku,
      subscriptions: [{ channelId: 'ch1', createdAt: nowIso }],
      channelSubscribersCount: 55,
      rangeDays: 30,
      videoIdFilter: 'v1',
    });
    assert.equal(v1Summary.totalViews, 120);
    assert.equal(v1Summary.totalWatchTimeSec, 120);
    assert.equal(v1Summary.avgWatchTimeSec, 60);
  });
});
