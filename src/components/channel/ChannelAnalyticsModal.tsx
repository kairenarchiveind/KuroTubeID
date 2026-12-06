import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  BarChart3,
  Clock,
  Eye,
  Flame,
  MessageSquare,
  Play,
  Radio,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import { AudienceAnalyticsCarousel } from '../analytics/AudienceAnalyticsCarousel';
import { LiveAudienceMetrics } from '../analytics/audienceAnalyticsData';
import {
  AnimatedBackdrop,
  AnimatedModalDialog,
  AnimatedTabContent,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { idbGetAll } from '../../services/local/indexedDb';
import {
  AnalyticsEventDoc,
  ChannelDoc,
  CommentDoc,
  DanmakuDoc,
  PlaylistDoc,
  VideoDoc,
} from '../../types';
import {
  ANALYTICS_UPDATED_EVENT,
  formatSecondsCompact,
  getRealtimeTelemetrySnapshot,
  REALTIME_TELEMETRY_EVENT,
} from '../../services/realtimeTelemetryService';
import {
  HISTORY_UPDATED_EVENT,
} from '../../services/videoService';
import { PLAYBACK_UPDATED_EVENT } from '../../hooks/usePlaybackPosition';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { Language } from '../../types';
import { useT, txf, tx } from '../../i18n';

interface ChannelAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  channelId?: string;
  ownerUid?: string;
  channelTitle: string;
  handle: string;
  avatarUrl: string;
  subscribersCount: number;
  onWatchVideo: (videoId: string) => void;
}

type AnalyticsPeriod = '7d' | '28d' | 'all';

interface DailyBar {
  dateKey: string;
  label: string;
  views: number;
  watchSec: number;
}

const PERIOD_ORDER: AnalyticsPeriod[] = ['7d', '28d', 'all'];

function getLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatCompactCountLocalized(n: number, lang: Language): string {
  const num = Math.max(0, Math.round(n));
  const locale = lang === 'en' ? 'en-US' : lang === 'id' ? 'id-ID' : undefined;
  if (num >= 1_000_000) {
    const val = (num / 1_000_000).toFixed(1).replace(/\.0$/, '');
    return txf(lang, "m", "{val} jt", { val: tx(lang, val, val.replace('.', ',')) });
  }
  if (num >= 1_000) {
    const val = (num / 1_000).toFixed(1).replace(/\.0$/, '');
    return txf(lang, "k", "{val} rb", { val: tx(lang, val, val.replace('.', ',')) });
  }
  return num.toLocaleString(locale);
}

function formatWatchDurationLabel(totalSec: number, lang: Language): string {
  const sec = Math.max(0, Math.round(totalSec));
  if (sec < 3600) {
    return formatSecondsCompact(sec, lang);
  }
  const hrs = sec / 3600;
  const locale = lang === 'en' ? 'en-US' : lang === 'id' ? 'id-ID' : undefined;
  if (hrs >= 10) {
    return `${Math.round(hrs).toLocaleString(locale)} ${tx(lang, "hrs", "jam")}`;
  }
  const formatted = hrs.toFixed(1).replace(/\.0$/, '');
  return txf(lang, "hrs", "{formatted} jam", { formatted: tx(lang, formatted, formatted.replace('.', ',')) });
}

function formatRelativeAge(isoDate: string | undefined, lang: Language): string {
  const justNow = tx(lang, "Just now", "Baru saja");
  if (!isoDate) return justNow;
  const ts = new Date(isoDate).getTime();
  if (!Number.isFinite(ts)) return justNow;
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return justNow;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return txf(lang, "mAgo", "{mins} menit lalu", { mins });
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return txf(lang, "hAgo", "{hrs} jam lalu", { hrs });
  const days = Math.floor(hrs / 24);
  if (days < 7) return txf(lang, "dAgo", "{days} hari lalu", { days });
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return txf(lang, "wAgo", "{weeks} minggu lalu", { weeks });
  const months = Math.max(1, Math.floor(days / 30));
  return txf(lang, "moAgo", "{months} bulan lalu", { months });
}

const AnalyticsThumbImg: React.FC<{
  src?: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className }) => {
  const resolved = useMediaUrl(src);
  const finalSrc = safeMediaUrl(resolved, src) || './thumbnails/demo_vid_01.jpg';
  return <img src={finalSrc} alt={alt} className={className} />;
};

export const ChannelAnalyticsModal: React.FC<ChannelAnalyticsModalProps> = React.memo(
  ({
    isOpen,
    onClose,
    channelId,
    ownerUid,
    channelTitle,
    handle,
    avatarUrl,
    subscribersCount,
    onWatchVideo,
  }) => {
    const { language, t } = useT();
    const locale = language === 'en' ? 'en-US' : 'id-ID';
    const [period, setPeriod] = useState<AnalyticsPeriod>('all');
    const [periodDirection, setPeriodDirection] = useState<number>(1);
    const [selectedBarIdx, setSelectedBarIdx] = useState<number>(6);
    const [telemetry, setTelemetry] = useState(() => getRealtimeTelemetrySnapshot());

    const [dbState, setDbState] = useState<{
      videos: VideoDoc[];
      events: AnalyticsEventDoc[];
      comments: CommentDoc[];
      danmaku: DanmakuDoc[];
      subscriptions: any[];
      history: any[];
      reactions: any[];
      playlists: PlaylistDoc[];
      channelDoc: ChannelDoc | null;
    }>({
      videos: [],
      events: [],
      comments: [],
      danmaku: [],
      subscriptions: [],
      history: [],
      reactions: [],
      playlists: [],
      channelDoc: null,
    });

    const loadLiveDbData = useCallback(async () => {
      try {
        const [
          videosAll,
          eventsAll,
          commentsAll,
          danmakuAll,
          subsAll,
          historyAll,
          reactionsAll,
          playlistsAll,
          channelsAll,
        ] = await Promise.all([
          idbGetAll<VideoDoc>('videos').catch(() => []),
          idbGetAll<AnalyticsEventDoc>('analytics_events').catch(() => []),
          idbGetAll<CommentDoc>('comments').catch(() => []),
          idbGetAll<DanmakuDoc>('danmaku').catch(() => []),
          idbGetAll<any>('subscriptions').catch(() => []),
          idbGetAll<any>('history').catch(() => []),
          idbGetAll<any>('reactions').catch(() => []),
          idbGetAll<PlaylistDoc>('playlists').catch(() => []),
          idbGetAll<ChannelDoc>('channels').catch(() => []),
        ]);

        const normalizedHandle = handle.toLowerCase();
        const matchedChannel =
          channelsAll.find((c) => channelId && c.id === channelId) ||
          channelsAll.find((c) => ownerUid && (c.ownerUid === ownerUid || c.id === ownerUid)) ||
          channelsAll.find((c) => c.handle?.toLowerCase() === normalizedHandle) ||
          null;

        const targetChannelId = channelId || matchedChannel?.id;
        const targetOwnerUid = ownerUid || matchedChannel?.ownerUid;

        const channelVideos = videosAll.filter(
          (v) =>
            v.moderationStatus !== 'removed' &&
            ((targetChannelId && v.channelId === targetChannelId) ||
              (targetOwnerUid && v.ownerUid === targetOwnerUid))
        );
        const videoIdSet = new Set(channelVideos.map((v) => v.id));

        const channelEvents = eventsAll.filter(
          (e) =>
            videoIdSet.has(e.videoId) ||
            (targetOwnerUid && e.ownerUid === targetOwnerUid)
        );
        const channelComments = commentsAll.filter((c) => videoIdSet.has(c.videoId));
        const channelDanmaku = danmakuAll.filter((d) => videoIdSet.has(d.videoId));
        const channelSubs = subsAll.filter(
          (s) =>
            (targetChannelId && s.channelId === targetChannelId) ||
            (targetOwnerUid && s.channelId === targetOwnerUid)
        );
        const channelHistory = historyAll.filter((h) => videoIdSet.has(h.videoId));
        const channelReactions = reactionsAll.filter((r) => videoIdSet.has(r.videoId));
        const channelPlaylists = playlistsAll.filter((p) =>
          (p.videoIds || []).some((vid) => videoIdSet.has(vid))
        );

        setDbState({
          videos: channelVideos,
          events: channelEvents,
          comments: channelComments,
          danmaku: channelDanmaku,
          subscriptions: channelSubs,
          history: channelHistory,
          reactions: channelReactions,
          playlists: channelPlaylists,
          channelDoc: matchedChannel,
        });
      } catch {}
    }, [channelId, ownerUid, handle]);

    useEffect(() => {
      if (!isOpen) return;
      setTelemetry(getRealtimeTelemetrySnapshot());
      void loadLiveDbData();

      const onTelemetry = () => setTelemetry(getRealtimeTelemetrySnapshot());
      const onDataChange = () => {
        setTelemetry(getRealtimeTelemetrySnapshot());
        void loadLiveDbData();
      };

      window.addEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
      window.addEventListener(ANALYTICS_UPDATED_EVENT, onDataChange);
      window.addEventListener('kurotube:subscriptions-updated', onDataChange);
      window.addEventListener(HISTORY_UPDATED_EVENT, onDataChange);
      window.addEventListener(PLAYBACK_UPDATED_EVENT, onDataChange);
      const pollTimer = window.setInterval(() => {
        void loadLiveDbData();
      }, 2500);

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundManager.playCancel();
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);

      return () => {
        window.clearInterval(pollTimer);
        window.removeEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
        window.removeEventListener(ANALYTICS_UPDATED_EVENT, onDataChange);
        window.removeEventListener('kurotube:subscriptions-updated', onDataChange);
        window.removeEventListener(HISTORY_UPDATED_EVENT, onDataChange);
        window.removeEventListener(PLAYBACK_UPDATED_EVENT, onDataChange);
        window.removeEventListener('keydown', onKeyDown);
      };
    }, [isOpen, loadLiveDbData, onClose]);

    const handleSelectPeriod = (nextPeriod: AnalyticsPeriod) => {
      if (nextPeriod === period) return;
      setPeriodDirection(
        PERIOD_ORDER.indexOf(nextPeriod) >= PERIOD_ORDER.indexOf(period) ? 1 : -1
      );
      setPeriod(nextPeriod);
    };

    const computed = useMemo(() => {
      const now = new Date();
      const rangeDays = period === '7d' ? 7 : period === '28d' ? 28 : 0;
      const cutoffMs = rangeDays > 0 ? now.getTime() - rangeDays * 86400_000 : 0;

      const filteredEvents = dbState.events.filter(
        (e) => cutoffMs === 0 || new Date(e.createdAt).getTime() >= cutoffMs
      );
      const filteredComments = dbState.comments.filter(
        (c) => cutoffMs === 0 || new Date(c.createdAt).getTime() >= cutoffMs
      );
      const filteredDanmaku = dbState.danmaku.filter(
        (d) => cutoffMs === 0 || new Date(d.createdAt).getTime() >= cutoffMs
      );
      const filteredHistory = dbState.history.filter(
        (h) => cutoffMs === 0 || new Date(h.updatedAt || h.createdAt || 0).getTime() >= cutoffMs
      );
      const filteredReactions = dbState.reactions.filter(
        (r) =>
          r.type === 'like' &&
          (cutoffMs === 0 || new Date(r.updatedAt || r.createdAt || 0).getTime() >= cutoffMs)
      );

      const baseVideoViews = dbState.videos.reduce((s, v) => s + (v.viewsCount || 0), 0);
      const baseVideoLikes = dbState.videos.reduce((s, v) => s + (v.likesCount || 0), 0);
      const baseVideoComments = dbState.videos.reduce((s, v) => s + (v.commentsCount || 0), 0);

      const eventViewCount = filteredEvents.filter((e) => e.eventType === 'view').length;
      const eventWatchSec = filteredEvents.reduce(
        (s, e) => s + (e.eventType === 'watch_progress' ? e.watchedSec || 0 : 0),
        0
      );
      const historyProgressSec = filteredHistory.reduce(
        (s, h) => s + (Number(h.progressSeconds) || 0),
        0
      );

      const totalViews =
        period === 'all'
          ? Math.max(baseVideoViews, eventViewCount + filteredHistory.length)
          : Math.max(
              eventViewCount + filteredHistory.length,
              Math.round(baseVideoViews * (period === '7d' ? 0.12 : 0.34))
            );

      const totalLikes =
        period === 'all'
          ? Math.max(baseVideoLikes, filteredReactions.length)
          : Math.max(
              filteredReactions.length,
              Math.round(baseVideoLikes * (period === '7d' ? 0.14 : 0.36))
            );

      const totalComments =
        period === 'all'
          ? Math.max(baseVideoComments, filteredComments.length + filteredDanmaku.length)
          : Math.max(
              filteredComments.length + filteredDanmaku.length,
              Math.round(baseVideoComments * (period === '7d' ? 0.14 : 0.36))
            );

      const totalPlaylistSaves = dbState.playlists.length;
      const totalShares = Math.max(
        filteredEvents.filter((e) => e.eventType === 'subscribe').length,
        Math.round(totalLikes * 0.15)
      );

      const totalWatchSec = Math.max(
        eventWatchSec + telemetry.todayWatchSeconds,
        historyProgressSec + telemetry.todayWatchSeconds
      );

      // Build real 7-day rolling chart ending today
      const todayKey = getLocalDateKey(now);
      const bars: DailyBar[] = [];
      const eventViewsByDay = new Map<string, number>();
      const eventWatchByDay = new Map<string, number>();

      for (const ev of dbState.events) {
        const k = ev.createdAt ? getLocalDateKey(new Date(ev.createdAt)) : todayKey;
        if (ev.eventType === 'view') {
          eventViewsByDay.set(k, (eventViewsByDay.get(k) || 0) + 1);
        } else if (ev.eventType === 'watch_progress') {
          eventWatchByDay.set(k, (eventWatchByDay.get(k) || 0) + (ev.watchedSec || 0));
        }
      }
      for (const h of dbState.history) {
        const k = h.updatedAt ? getLocalDateKey(new Date(h.updatedAt)) : todayKey;
        eventViewsByDay.set(k, (eventViewsByDay.get(k) || 0) + 1);
      }

      for (let i = 6; i >= 0; i--) {
        const dt = new Date(now);
        dt.setDate(now.getDate() - i);
        const key = getLocalDateKey(dt);
        const label =
          i === 0
            ? t('Today', 'Hari ini')
            : dt.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
        const sensorWatchSec = telemetry.dailyWatchSeconds[key] || 0;
        const watchSec = Math.max(eventWatchByDay.get(key) || 0, sensorWatchSec);
        const liveViewPulse = i === 0 && telemetry.isVideoPlaying ? 1 : 0;
        const views = (eventViewsByDay.get(key) || 0) + (watchSec > 0 ? Math.max(1, Math.round(watchSec / 20)) : 0) + liveViewPulse;
        bars.push({ dateKey: key, label, views, watchSec });
      }

      const recentViews7d = bars.reduce((acc, b) => acc + b.views, 0);

      // Sort real channel videos
      const sortedByNewest = [...dbState.videos].sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      );
      const sortedByTopViews = [...dbState.videos].sort(
        (a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)
      );

      // Audience metrics aggregation from real events + sensors
      const countryCounts: Record<string, number> = {};
      const sourceCounts: Record<string, number> = {};
      const deviceCounts: Record<string, number> = {};
      const hourlyWatchSeconds = new Array(24).fill(0);
      const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
      const sessionDurationsSec: number[] = [];

      for (const ev of filteredEvents) {
        const cc = (ev.countryCode || 'id').toLowerCase();
        countryCounts[cc] = (countryCounts[cc] || 0) + 1;
        const src = (ev.source || 'browse').toLowerCase();
        const mappedSrc = src.includes('search')
          ? 'yt_search'
          : src.includes('suggest') || src.includes('related')
            ? 'suggested'
            : src.includes('channel')
              ? 'channel_pages'
              : src.includes('playlist')
                ? 'playlists'
                : 'browse';
        sourceCounts[mappedSrc] = (sourceCounts[mappedSrc] || 0) + 1;

        const dev = (ev.device || 'phone').toLowerCase();
        const mappedDev = dev.includes('tablet')
          ? 'tablet'
          : dev.includes('desktop') || dev.includes('laptop')
            ? 'desktop'
            : 'phone';
        deviceCounts[mappedDev] = (deviceCounts[mappedDev] || 0) + 1;

        if (ev.createdAt) {
          const dt = new Date(ev.createdAt);
          const h = dt.getHours();
          if (h >= 0 && h < 24) {
            hourlyWatchSeconds[h] += ev.watchedSec || 10;
          }
          const jsDay = dt.getDay(); // 0=Sun..6=Sat
          const monIdx = jsDay === 0 ? 6 : jsDay - 1;
          weekdayCounts[monIdx] += 1;
        }
        if (ev.eventType === 'watch_progress' && ev.watchedSec > 0) {
          sessionDurationsSec.push(ev.watchedSec);
        }
      }

      const todayMonIdx = now.getDay() === 0 ? 6 : now.getDay() - 1;
      if (telemetry.todayWatchSeconds > 0 || telemetry.todayScreenSeconds > 0) {
        weekdayCounts[todayMonIdx] += Math.max(
          1,
          Math.round((telemetry.todayWatchSeconds + telemetry.todayScreenSeconds) / 30)
        );
      }

      const liveAudience: LiveAudienceMetrics = {
        totalViews,
        totalLikes,
        totalComments,
        totalPlaylistSaves,
        totalShares,
        subscribersCount: Math.max(
          subscribersCount || 0,
          dbState.channelDoc?.subscribersCount || 0,
          dbState.subscriptions.length
        ),
        countryCounts,
        sourceCounts,
        deviceCounts,
        hourlyWatchSeconds,
        weekdayCounts,
        sessionDurationsSec,
      };

      return {
        totalViews,
        totalLikes,
        totalComments,
        totalShares,
        totalWatchSec,
        recentViews7d,
        bars,
        latestVideo: sortedByNewest[0] || null,
        topVideos: sortedByTopViews.slice(0, 6),
        liveAudience,
      };
    }, [dbState, period, subscribersCount, telemetry, language, locale]);

    const maxBarViews = useMemo(
      () => Math.max(...computed.bars.map((b) => b.views), 1),
      [computed.bars]
    );

    const formattedSubscribers = Math.max(
      subscribersCount || 0,
      dbState.channelDoc?.subscribersCount || 0,
      dbState.subscriptions.length
    ).toLocaleString(locale);

    const modalContent = (
      <AnimatePresence>
        {isOpen && (
          <AnimatedBackdrop
            key="channel-analytics-overlay"
            data-sfx="cancel"
            className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 bg-black/84 font-['KuroFont'] select-none"
            onClick={onClose}
          >
            <AnimatedModalDialog
              key="channel-analytics-sheet"
              ariaLabel={`Analytics ${channelTitle}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-w-lg bg-[#050914] rounded-none sm:rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative flex flex-col overflow-hidden"
            >
              {/* Top Studio Header */}
              <div className="px-4 py-3 border-b border-[#162038] bg-[#070d1c] flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={onClose}
                    aria-label={t('Back', 'Kembali')}
                    className="kuro-press w-9 h-9 rounded-full bg-[#10182b] hover:bg-[#192542] border border-[#22304f] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-[#38bdf8] shrink-0" strokeWidth={2.3} />
                      <h2 className="text-base font-black text-white tracking-tight truncate">
                        {t('Channel Analytics', 'Analytics Kanal')}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable Telemetry Body */}
              <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
                {/* Period Filter Chips */}
                <div className="flex items-center gap-2">
                  {(
                    [
                      { id: '7d', label: t('7 Days', '7 Hari') },
                      { id: '28d', label: t('28 Days', '28 Hari') },
                      { id: 'all', label: t('All Time', 'Sepanjang Masa') },
                    ] as { id: AnalyticsPeriod; label: string }[]
                  ).map((item) => {
                    const active = period === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-sfx="regular"
                        onClick={() => handleSelectPeriod(item.id)}
                        className={`kuro-press px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors duration-150 cursor-pointer border ${
                          active
                            ? 'bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#03111d] border-[#7dd3fc] shadow-[0_0_16px_rgba(56,189,248,0.28)]'
                            : 'bg-[#0d1424] text-slate-300 border-[#1e2942] hover:border-[#38bdf8]/40'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatedTabContent tabKey={period} direction={periodDirection} className="space-y-4">
                  {/* Hero Pengikut + 4 KPI Strip */}
                  <div className="rounded-2xl bg-[#0b1220] border border-[#1d2b46] p-4 shadow-md space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-full p-[2px] bg-[#2596be] shrink-0">
                          <img
                            src={avatarUrl}
                            alt={channelTitle}
                            className="w-full h-full rounded-full object-cover bg-slate-800"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-2xl font-black text-white leading-none tracking-tight tabular-nums">
                            {formattedSubscribers}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 font-medium">
                            {t('Total Followers', 'Total Pengikut')}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 4-Column Metric Grid */}
                    <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#18233a]">
                      <div className="p-2 rounded-xl bg-[#070c18] border border-[#141f35]">
                        <Eye className="w-3.5 h-3.5 text-[#38bdf8] mb-1.5" strokeWidth={2.2} />
                        <div className="text-sm font-black text-white tabular-nums">
                          {formatCompactCountLocalized(computed.totalViews, language)}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('Views', 'Tayangan')}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070c18] border border-[#141f35]">
                        <ThumbsUp className="w-3.5 h-3.5 text-emerald-400 mb-1.5" strokeWidth={2.2} />
                        <div className="text-sm font-black text-white tabular-nums">
                          {formatCompactCountLocalized(computed.totalLikes, language)}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('Likes', 'Suka')}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070c18] border border-[#141f35]">
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-400 mb-1.5" strokeWidth={2.2} />
                        <div className="text-sm font-black text-white tabular-nums">
                          {formatCompactCountLocalized(computed.totalComments, language)}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('Comments', 'Komentar')}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#070c18] border border-[#141f35]">
                        <Share2 className="w-3.5 h-3.5 text-pink-400 mb-1.5" strokeWidth={2.2} />
                        <div className="text-sm font-black text-white tabular-nums">
                          {formatCompactCountLocalized(computed.totalShares, language)}
                        </div>
                        <div className="text-[10px] text-slate-400">{t('Shares', 'Berbagi')}</div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity Interactive Bar Graph */}
                  <div className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                          {t('Recent Activity', 'Aktivitas Terkini')}
                        </h3>
                        <div className="text-2xl font-black text-white leading-none tabular-nums">
                          {formatCompactCountLocalized(computed.recentViews7d, language)}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <div className="px-2.5 py-1 rounded-xl bg-[#10192e] border border-[#203050] flex items-center gap-1.5 whitespace-nowrap shrink-0">
                          <Clock className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" strokeWidth={2.2} />
                          <span className="text-[10px] text-slate-400 font-medium">{t('Watch time', 'Waktu tonton')}</span>
                          <span className="text-xs font-black text-white tabular-nums">
                            {formatWatchDurationLabel(computed.totalWatchSec, language)}
                          </span>
                        </div>
                        <span className="text-[11px] text-emerald-300 font-semibold whitespace-nowrap tabular-nums pr-1">
                          • {t('Session', 'Sesi')} {formatSecondsCompact(telemetry.sessionSeconds, language)}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Daily Bar Graph */}
                    <div className="pt-2">
                      <div className="flex items-end justify-between gap-2 h-24 px-1">
                        {computed.bars.map((bar, idx) => {
                          const pct =
                            bar.views > 0
                              ? Math.max(18, Math.round((bar.views / maxBarViews) * 100))
                              : 8;
                          const isSelected = idx === selectedBarIdx;
                          return (
                            <button
                              key={bar.dateKey}
                              type="button"
                              data-sfx="regular"
                              onClick={() => setSelectedBarIdx(idx)}
                              className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group"
                            >
                              <div
                                style={{ transform: `scaleY(${pct / 100})` }}
                                className={`w-full h-full origin-bottom rounded-t-lg transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isSelected
                                    ? 'bg-gradient-to-t from-[#2596be] to-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                                    : bar.views > 0
                                      ? 'bg-[#213659] group-hover:bg-[#2d4875]'
                                      : 'bg-[#141c2f] group-hover:bg-[#1e2a45]'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-2 border-t border-[#151f35]">
                        <span>{computed.bars[0]?.label}</span>
                        <span>{computed.bars[computed.bars.length - 1]?.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Latest Creation Highlight (Real) */}
                  {computed.latestVideo && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black text-white">{t('Latest Creation', 'Kreasi Terbaru')}</h3>
                        <span className="text-[10px] font-bold text-[#38bdf8] px-2 py-0.5 rounded-full bg-[#2596be]/15 border border-[#38bdf8]/30">
                          {t('Latest Release', 'Rilis Terakhir')}
                        </span>
                      </div>

                      <div
                        data-sfx="navigation"
                        onClick={() => {
                          onClose();
                          onWatchVideo(computed.latestVideo!.id);
                        }}
                        className="rounded-2xl bg-[#0b1120] border border-[#19243b] hover:border-[#38bdf8]/50 overflow-hidden transition-colors cursor-pointer group"
                      >
                        <div className="relative aspect-video bg-slate-900 overflow-hidden">
                          <AnalyticsThumbImg
                            src={computed.latestVideo.thumbnailUrl}
                            alt={computed.latestVideo.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-bold text-white flex items-center gap-1">
                            <Play className="w-2.5 h-2.5 fill-current text-[#38bdf8]" />
                            <span>
                              {computed.latestVideo.durationFormatted ||
                                formatDurationSec(computed.latestVideo.duration || 0)}
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 space-y-2">
                          <h4 className="text-xs font-bold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                            {computed.latestVideo.title}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {t('Published', 'Dipublikasikan')} {formatRelativeAge(computed.latestVideo.createdAt, language)}
                          </p>
                          <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-300 font-semibold tabular-nums">
                            <span className="flex items-center gap-1.5">
                              <Eye className="w-3.5 h-3.5 text-[#38bdf8]" strokeWidth={2.2} />
                              <span>{formatCompactCountLocalized(computed.latestVideo.viewsCount || 0, language)}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.2} />
                              <span>{formatCompactCountLocalized(computed.latestVideo.likesCount || 0, language)}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2.2} />
                              <span>{formatCompactCountLocalized(computed.latestVideo.commentsCount || 0, language)}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Top Videos & Live Streams (Real) */}
                  {computed.topVideos.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black text-white">
                          {t('Top Videos & Live Streams', 'Video dan Live Stream Teratas')}
                        </h3>
                        <Flame className="w-4 h-4 text-amber-400" strokeWidth={2.2} />
                      </div>

                      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                        {computed.topVideos.map((vid, idx) => (
                          <div
                            key={vid.id}
                            data-sfx="navigation"
                            onClick={() => {
                              onClose();
                              onWatchVideo(vid.id);
                            }}
                            className="w-44 shrink-0 rounded-2xl bg-[#0b1120] border border-[#19243b] hover:border-[#38bdf8]/50 overflow-hidden cursor-pointer group transition-colors"
                          >
                            <div className="relative aspect-video bg-slate-900">
                              <AnalyticsThumbImg
                                src={vid.thumbnailUrl}
                                alt={vid.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/80 border border-white/15 text-[9px] font-black text-[#38bdf8]">
                                #{idx + 1}
                              </div>
                              {(vid.isPremiere || vid.tags?.includes('live')) && (
                                <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-rose-600/90 text-[9px] font-bold text-white flex items-center gap-1">
                                  <Radio className="w-2.5 h-2.5" strokeWidth={2.4} />
                                  <span>LIVE</span>
                                </div>
                              )}
                              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[9px] font-bold text-white">
                                {vid.durationFormatted || formatDurationSec(vid.duration || 0)}
                              </div>
                            </div>
                            <div className="p-2.5 space-y-1">
                              <h4 className="text-[11px] font-bold text-white line-clamp-2 leading-snug group-hover:text-[#38bdf8]">
                                {vid.title}
                              </h4>
                              <p className="text-[10px] text-slate-400 truncate">
                                {formatCompactCountLocalized(vid.viewsCount || 0, language)} {t('views', 'x')} • {formatRelativeAge(vid.createdAt, language)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Your Audience: 18-Card Interactive Analytics Carousel */}
                  <AudienceAnalyticsCarousel
                    period={period}
                    liveAnalytics={computed.liveAudience}
                  />
                </AnimatedTabContent>
              </div>
            </AnimatedModalDialog>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    );

    return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
  }
);
