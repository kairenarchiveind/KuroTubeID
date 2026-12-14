import React, { useEffect, useState } from 'react';
import { VideoDoc } from '../../types';
import {
  CreatorAnalyticsSummary,
  getCreatorRealAnalytics,
} from '../../services/studioAnalyticsService';
import {
  CreatorInteractiveAnalyticsSummary,
  getCreatorInteractiveAnalytics,
} from '../../services/interactiveService';
import {
  evaluateAbExperiment,
  getAbExperimentEvents,
  getAbExperimentForVideo,
} from '../../services/abTestingService';
import { AbDecisionResult, AbExperimentDoc } from '../../types';
import { AnalyticsIcon, RetryIcon, ClockIcon } from '../icons/KuroIcons';
import { formatDurationSec } from '../../utils/mediaProcessor';
import {
  ANALYTICS_UPDATED_EVENT,
  formatSecondsCompact,
  getRealtimeTelemetrySnapshot,
  REALTIME_TELEMETRY_EVENT,
} from '../../services/realtimeTelemetryService';
import { PLAYBACK_UPDATED_EVENT } from '../../hooks/usePlaybackPosition';
import { getIntlLocale, useT } from '../../i18n';

interface StudioAnalyticsDashboardProps {
  ownerUid: string;
  videos: VideoDoc[];
}

export const StudioAnalyticsDashboard: React.FC<StudioAnalyticsDashboardProps> = ({
  ownerUid,
  videos,
}) => {
  const { language, t } = useT();
  const locale = getIntlLocale(language);
  const [rangeDays, setRangeDays] = useState<number>(30);
  const [selectedVideoId, setSelectedVideoId] = useState<string>('');
  const [summary, setSummary] = useState<CreatorAnalyticsSummary | null>(null);
  const [interactiveSummary, setInteractiveSummary] = useState<CreatorInteractiveAnalyticsSummary | null>(null);
  const [abSummaries, setAbSummaries] = useState<Array<{ videoTitle: string; exp: AbExperimentDoc; decision: AbDecisionResult }>>([]);
  const [telemetry, setTelemetry] = useState(() => getRealtimeTelemetrySnapshot(ownerUid));
  const [loading, setLoading] = useState(true);
  const [hoverBucketIdx, setHoverBucketIdx] = useState<number | null>(null);

  const loadAnalytics = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const targetVideos = selectedVideoId ? videos.filter((v) => v.id === selectedVideoId) : videos;
      const [data, interactiveData, abList] = await Promise.all([
        getCreatorRealAnalytics(ownerUid, {
          rangeDays,
          videoId: selectedVideoId || undefined,
        }),
        getCreatorInteractiveAnalytics(ownerUid, selectedVideoId || undefined).catch(() => null),
        Promise.all(
          targetVideos.slice(0, 12).map(async (v) => {
            const exp = await getAbExperimentForVideo(v.id).catch(() => null);
            if (!exp) return null;
            const evs = await getAbExperimentEvents(exp.id).catch(() => []);
            return { videoTitle: v.title, exp, decision: evaluateAbExperiment(exp, evs) };
          })
        ),
      ]);
      setSummary(data);
      setInteractiveSummary(interactiveData);
      setAbSummaries(abList.filter((item): item is { videoTitle: string; exp: AbExperimentDoc; decision: AbDecisionResult } => Boolean(item)));
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    void loadAnalytics(false);
    const onTelemetry = () => setTelemetry(getRealtimeTelemetrySnapshot(ownerUid));
    const onLiveData = () => {
      setTelemetry(getRealtimeTelemetrySnapshot(ownerUid));
      void loadAnalytics(true);
    };
    window.addEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
    window.addEventListener(ANALYTICS_UPDATED_EVENT, onLiveData);
    window.addEventListener(PLAYBACK_UPDATED_EVENT, onLiveData);
    window.addEventListener('kurotube:subscriptions-updated', onLiveData);
    const pollTimer = window.setInterval(() => {
      void loadAnalytics(true);
    }, 4000);
    return () => {
      window.clearInterval(pollTimer);
      window.removeEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
      window.removeEventListener(ANALYTICS_UPDATED_EVENT, onLiveData);
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, onLiveData);
      window.removeEventListener('kurotube:subscriptions-updated', onLiveData);
    };
  }, [ownerUid, rangeDays, selectedVideoId, videos.length]);

  if (loading) {
    return (
      <div className="space-y-4 w-full min-w-0">
        <div className="grid grid-cols-2 gap-2.5">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-24 rounded-2xl bg-[#101624] border border-[#242e44] animate-pulse" />
          ))}
        </div>
        <div className="h-56 rounded-2xl bg-[#101624] border border-[#242e44] animate-pulse" />
      </div>
    );
  }

  if (!summary || (!summary.hasTelemetryData && videos.length === 0)) {
    return (
      <div className="w-full min-w-0 p-6 rounded-2xl bg-[#0a1222] border border-[#1d2c46] text-center space-y-3 font-['KuroFont']">
        <img
          src="./KuroCon.png"
          alt={t('Kuro Analytics', 'Kuro Analitik')}
          decoding="sync"
          className="w-20 h-20 object-contain mx-auto"
        />
        <h3 className="text-base sm:text-lg font-bold text-white">
          {t('No Real Analytics Data Yet', 'Belum Ada Data Analitik Nyata')}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          {t(
            'KuroTube Studio only displays real metrics from your views, watch time, comments, and subscriptions. Upload and watch your videos to start recording telemetry.',
            'KuroTube Studio hanya menampilkan metrik nyata dari tayangan, waktu tonton, komentar, dan langganan Anda. Unggah dan tonton video Anda untuk mulai mencatat telemetri.'
          )}
        </p>
      </div>
    );
  }

  const retentionPoints = summary.retentionCurve;
  const chartW = 600;
  const chartH = 180;
  const padX = 28;
  const padY = 20;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padY * 2;

  const polyPoints =
    retentionPoints.length > 1
      ? retentionPoints
          .map((pt, idx) => {
            const x = padX + (idx / (retentionPoints.length - 1)) * innerW;
            const y = padY + innerH - (pt.retainedPercent / 100) * innerH;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ')
      : '';

  const areaPoints =
    retentionPoints.length > 1
      ? `${padX},${padY + innerH} ${polyPoints} ${padX + innerW},${padY + innerH}`
      : '';

  const hoveredPoint =
    hoverBucketIdx !== null && retentionPoints[hoverBucketIdx]
      ? retentionPoints[hoverBucketIdx]
      : null;

  return (
    <div className="space-y-4 w-full min-w-0 font-['KuroFont']">
      {/* Controls */}
      <div className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-[#101624] border border-[#242e44] w-full min-w-0">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-white min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <AnalyticsIcon size={18} className="text-[#38bdf8] shrink-0" />
            <span className="truncate">{t('Real-Time Analytics', 'Analitik Data Nyata (Real-Time)')}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold shrink-0 tabular-nums">
            LIVE • {telemetry.fps} FPS • {formatSecondsCompact(telemetry.todayWatchSeconds)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full min-w-0">
          <select
            value={selectedVideoId}
            onChange={(e) => setSelectedVideoId(e.target.value)}
            aria-label={t('Filter analytics video', 'Filter video analitik')}
            className="flex-1 min-w-[140px] min-h-[40px] rounded-xl bg-[#0b101b] border border-[#242e44] px-2.5 text-xs text-white"
          >
            <option value="">{t('All Channel Videos', 'Semua Video Kanal')}</option>
            {videos.map((v) => (
              <option key={v.id} value={v.id}>{v.title}</option>
            ))}
          </select>

          <select
            value={rangeDays}
            onChange={(e) => setRangeDays(Number(e.target.value))}
            aria-label={t('Analytics time range', 'Rentang waktu analitik')}
            className="min-w-0 min-h-[40px] rounded-xl bg-[#0b101b] border border-[#242e44] px-2.5 text-xs text-white"
          >
            <option value={7}>{t('Last 7 Days', '7 Hari Terakhir')}</option>
            <option value={30}>{t('Last 30 Days', '30 Hari Terakhir')}</option>
            <option value={90}>{t('Last 90 Days', '90 Hari Terakhir')}</option>
            <option value={0}>{t('All Time', 'Sepanjang Waktu')}</option>
          </select>

          <button
            type="button"
            data-sfx="regular"
            onClick={() => void loadAnalytics(false)}
            title={t('Refresh analytics', 'Segarkan analitik')}
            aria-label={t('Refresh analytics', 'Segarkan analitik')}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[#0b101b] border border-[#242e44] text-slate-200 hover:border-[#38bdf8] shrink-0 cursor-pointer"
          >
            <RetryIcon size={16} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-2.5 w-full min-w-0">
        {[
          { label: t('Total Views', 'Total Tayangan'), value: summary.totalViews.toLocaleString(locale), sub: t(`${summary.telemetrySessionCount} watch sessions recorded`, `${summary.telemetrySessionCount} sesi tonton tercatat`) },
          { label: t('Avg Watch Time', 'Rata-Rata Tonton'), value: formatDurationSec(summary.avgWatchTimeSec), sub: t(`Total ${formatDurationSec(summary.totalWatchTimeSec)}`, `Total ${formatDurationSec(summary.totalWatchTimeSec)}`) },
          { label: t('Interactions & Reactions', 'Interaksi & Reaksi'), value: t(`${summary.totalLikes} Likes`, `${summary.totalLikes} Suka`), sub: t(`${summary.totalComments} comments | ${summary.totalDanmaku} danmaku`, `${summary.totalComments} komentar | ${summary.totalDanmaku} danmaku`) },
          { label: t('Channel Followers', 'Pengikut Kanal'), value: `${summary.totalSubscribers}`, sub: t(`+${summary.newFollowersInRange} new in this period`, `+${summary.newFollowersInRange} baru di periode ini`) },
        ].map((kpi) => (
          <div key={kpi.label} className="p-3 rounded-2xl bg-[#101624] border border-[#242e44] min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">{kpi.label}</div>
            <div className="mt-1 text-base font-bold text-white truncate">{kpi.value}</div>
            <div className="mt-1 text-[10px] text-[#38bdf8] break-words">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Interactive SVG Per-Second Audience Retention Graph */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-white">{t('Audience Retention Curve (Per Second)', 'Grafik Retensi Penonton (Per Detik)')}</h4>
            <p className="text-[11px] text-slate-400">
              {t(
                'Percentage of viewers retained up to each timestamp based on real playback samples.',
                'Persentase penonton yang bertahan hingga detik tertentu berdasarkan sampel pemutaran nyata.'
              )}
            </p>
          </div>
          {hoveredPoint && (
            <div className="px-3 py-1 rounded-full bg-[#183148] border border-[#2596be] text-xs font-bold text-[#38bdf8]">
              {t('Second', 'Detik')} {hoveredPoint.label}: {hoveredPoint.retainedPercent}% ({hoveredPoint.viewerCount} {t('sessions', 'sesi')})
            </div>
          )}
        </div>

        {retentionPoints.length < 2 ? (
          <div className="p-5 rounded-xl bg-[#0b101b] border border-dashed border-[#242e44] text-center text-xs text-slate-400">
            {t(
              'No complete playback sessions yet to build a retention curve. Watch one of your videos on the Watch page for a few seconds to record real samples.',
              'Belum ada sesi pemutaran lengkap untuk membangun kurva retensi. Putar salah satu video Anda di halaman Tonton selama beberapa detik untuk merekam sampel retensi nyata.'
            )}
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-48 sm:h-56 select-none">
              <defs>
                <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 50, 100].map((pct) => {
                const y = padY + innerH - (pct / 100) * innerH;
                return (
                  <g key={pct}>
                    <line x1={padX} y1={y} x2={padX + innerW} y2={y} stroke="#242e44" strokeDasharray="3 3" />
                    <text x={4} y={y + 4} fill="#94a3b8" fontSize="10">{pct}%</text>
                  </g>
                );
              })}
              <polygon points={areaPoints} fill="url(#retGrad)" />
              <polyline fill="none" stroke="#38bdf8" strokeWidth="2.5" points={polyPoints} />
              {retentionPoints.map((pt, idx) => {
                const x = padX + (idx / (retentionPoints.length - 1)) * innerW;
                const y = padY + innerH - (pt.retainedPercent / 100) * innerH;
                const active = hoverBucketIdx === idx;
                return (
                  <g
                    key={pt.secondMark}
                    data-sfx="regular"
                    onMouseEnter={() => setHoverBucketIdx(idx)}
                    onClick={() => setHoverBucketIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={x} cy={y} r={active ? 6 : 3.5} fill={active ? '#f472b6' : '#38bdf8'} />
                    {idx % Math.max(1, Math.floor(retentionPoints.length / 5)) === 0 && (
                      <text x={x} y={chartH - 3} textAnchor="middle" fill="#94a3b8" fontSize="10">
                        {pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Breakdown grid: Traffic, Devices, Approx Countries, Best Publishing Times */}
      <div className="grid grid-cols-1 gap-3.5 w-full min-w-0">
        {[
          { title: t('Traffic Sources', 'Sumber Lalu Lintas'), items: summary.trafficSources, barColor: 'bg-[#38bdf8]' },
          { title: t('Viewer Devices', 'Perangkat Penonton'), items: summary.devices, barColor: 'bg-[#f472b6]' },
          { title: t('Estimated Region / Country (Locale)', 'Perkiraan Wilayah / Negara (Locale)'), items: summary.countries, barColor: 'bg-emerald-400' },
        ].map((card) => (
          <div key={card.title} className="p-3.5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3 w-full min-w-0">
            <h4 className="text-sm font-bold text-white">{card.title}</h4>
            {card.items.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No session records in this category yet.', 'Belum ada catatan sesi pada kategori ini.')}</p>
            ) : (
              <div className="space-y-2.5">
                {card.items.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-200 uppercase truncate">{item.label}</span>
                      <span className="text-slate-400 shrink-0">{item.count} ({item.percent}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#0b101b] overflow-hidden">
                      <div className={`h-full ${card.barColor}`} style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Best Publishing Hours */}
        <div className="p-3.5 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3 w-full min-w-0">
          <div className="flex items-center gap-2">
            <ClockIcon size={17} className="text-amber-300 shrink-0" />
            <h4 className="text-sm font-bold text-white">{t('Best Publishing Hours', 'Waktu Publikasi Terbaik')}</h4>
          </div>
          {summary.bestPublishingHours.length === 0 ? (
            <p className="text-xs text-slate-400">{t('Publish videos to compare release hour performance.', 'Publikasikan video untuk membandingkan performa jam rilis.')}</p>
          ) : (
            <div className="space-y-2">
              {[...summary.bestPublishingHours]
                .sort((a, b) => b.avgViews - a.avgViews)
                .slice(0, 6)
                .map((h) => (
                  <div key={h.hour} className="flex flex-wrap items-center justify-between gap-1.5 p-2 rounded-xl bg-[#0b101b] border border-[#242e44] text-xs">
                    <span className="font-mono font-bold text-[#38bdf8]">{h.label}</span>
                    <span className="text-slate-300">{h.videosPublished} {t('videos', 'video')}</span>
                    <span className="font-bold text-white">{h.avgViews} {t('avg views', 'rata-rata tayangan')}</span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Interactive Video Analytics (Stage 11 Feature 4) */}
        <div
          data-testid="studio_interactive_analytics_section"
          className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3 w-full min-w-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-white">{t('Interactive Video Analytics', 'Analitik Video Interaktif')}</h4>
            {interactiveSummary && (
              <span className="text-[11px] font-bold text-[#38bdf8]">
                {interactiveSummary.totalResponses} {t('responses', 'respons')} • {interactiveSummary.totalPathsCompleted} {t('paths completed', 'jalur selesai')}
              </span>
            )}
          </div>

          {!interactiveSummary || interactiveSummary.events.length === 0 ? (
            <p className="text-xs text-slate-400">
              {t('No interactive events (Decision/Quiz/Poll) or viewer responses recorded yet.', 'Belum ada event interaktif (Decision/Quiz/Poll) atau respons penonton yang tercatat.')}
            </p>
          ) : (
            <div className="space-y-3">
              {interactiveSummary.events.map((evStat) => (
                <div
                  key={evStat.event.id}
                  className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-white">
                      [{evStat.event.type.toUpperCase()} @{evStat.event.timestampSec}s] {evStat.event.prompt}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {evStat.totalResponses} {t('responses', 'respons')}
                      {evStat.event.type === 'quiz' && (
                        <span className="text-emerald-400 font-bold ml-2">
                          • {t('Quiz Accuracy:', 'Akurasi Kuis:')} {evStat.quizAccuracyPercent}%
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {evStat.choiceBreakdown.map((cb) => (
                      <div key={cb.choiceId} className="space-y-1">
                        <div className="flex justify-between text-[11px] text-slate-300">
                          <span className="truncate">{cb.label}</span>
                          <span className="shrink-0 font-mono">
                            {cb.count} ({cb.percent}%)
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#162035] overflow-hidden">
                          <div className="h-full bg-[#38bdf8]" style={{ width: `${cb.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {interactiveSummary.topPathSequences.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-300">{t('Popular Choice Paths:', 'Jalur Pilihan Populer:')}</div>
                  {interactiveSummary.topPathSequences.map((p) => (
                    <div
                      key={p.sequenceLabel}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#0b101b] border border-[#242e44]"
                    >
                      <span className="text-slate-200 truncate">{p.sequenceLabel}</span>
                      <span className="text-[#38bdf8] font-bold shrink-0">{p.count} {t('viewers', 'penonton')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Creator A/B Experiments Analytics */}
        <div
          data-testid="studio_ab_analytics_section"
          className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3 w-full min-w-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-white">{t('Title & Thumbnail A/B Experiments', 'Eksperimen A/B Judul & Thumbnail')}</h4>
            <span className="text-[11px] font-bold text-[#38bdf8]">
              {abSummaries.length} {t('experiments', 'eksperimen')}
            </span>
          </div>

          {abSummaries.length === 0 ? (
            <p className="text-xs text-slate-400">
              {t('No active A/B experiments yet. Open the video editor in My Videos to start variant testing.', 'Belum ada eksperimen A/B aktif. Buka editor video di tab Video Saya untuk memulai pengujian varian.')}
            </p>
          ) : (
            <div className="space-y-2.5">
              {abSummaries.map(({ videoTitle, exp, decision }) => (
                <div
                  key={exp.id}
                  className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white truncate">{videoTitle}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 text-[#38bdf8] text-[10px] font-black uppercase shrink-0">
                      {exp.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">{decision.reason}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {decision.metrics.map((m) => (
                      <div key={m.variantId} className="p-2 rounded-lg bg-[#11192b] border border-[#1f2e4d]">
                        <span className="text-[10px] font-extrabold text-[#38bdf8] uppercase block">{m.variantId}</span>
                        <span className="text-[11px] text-slate-200 tabular-nums">
                          CTR {(m.ctr * 100).toFixed(2)}% ({m.clicks}/{m.impressions}) • Avg {m.avgWatchSec}s
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
