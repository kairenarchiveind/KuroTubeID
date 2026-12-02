import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Baby,
  Battery,
  Clock,
  Coffee,
  Gauge,
  Moon,
  Radio,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import {
  getKidsWeeklyReport,
  getWellbeingDashboardSummary,
  isBedtimeActiveNow,
  saveWellbeingSettings,
  WELLBEING_UPDATED_EVENT,
} from '../services/wellbeingService';
import {
  formatSecondsCompact,
  getRealtimeTelemetrySnapshot,
  REALTIME_TELEMETRY_EVENT,
} from '../services/realtimeTelemetryService';
import { PLAYBACK_UPDATED_EVENT } from '../hooks/usePlaybackPosition';
import { HISTORY_UPDATED_EVENT } from '../services/videoService';
import { WellbeingSettings } from '../types';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { useT } from '../i18n';

export const WellbeingDashboardPage: React.FC = () => {
  const addToast = useToastStore((s) => s.addToast);
  const setBedtimeActive = useAppStore((s) => s.setBedtimeActive);
  const { language, t, tf } = useT();

  const [summary, setSummary] = useState<Awaited<ReturnType<typeof getWellbeingDashboardSummary>> | null>(null);
  const [kidsReport, setKidsReport] = useState<Awaited<ReturnType<typeof getKidsWeeklyReport>> | null>(null);
  const [telemetry, setTelemetry] = useState(() => getRealtimeTelemetrySnapshot());
  const [loading, setLoading] = useState(true);
  const promptedSensorsRef = useRef(false);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [sum, kids] = await Promise.all([
        getWellbeingDashboardSummary(language),
        getKidsWeeklyReport(language),
      ]);
      setSummary(sum);
      setKidsReport(kids);
    } finally {
      if (!silent) setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    if (!promptedSensorsRef.current && typeof window !== 'undefined') {
      const bridge = window.AndroidPermission;
      if (bridge && typeof bridge.requestSensorsPermission === 'function') {
        const alreadyGranted =
          typeof bridge.hasSensorsPermission === 'function'
            ? Boolean(bridge.hasSensorsPermission())
            : false;
        if (!alreadyGranted) {
          promptedSensorsRef.current = true;
          try {
            bridge.requestSensorsPermission();
          } catch {}
        }
      }
    }
  }, []);

  useEffect(() => {
    void loadData(false);
    const onTelemetry = () => {
      setTelemetry(getRealtimeTelemetrySnapshot());
    };
    const onWellbeingOrWatch = () => {
      setTelemetry(getRealtimeTelemetrySnapshot());
      void loadData(true);
    };
    window.addEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
    window.addEventListener(WELLBEING_UPDATED_EVENT, onWellbeingOrWatch);
    window.addEventListener(PLAYBACK_UPDATED_EVENT, onWellbeingOrWatch);
    window.addEventListener(HISTORY_UPDATED_EVENT, onWellbeingOrWatch);
    window.addEventListener('kurotube:android-permissions-updated', onTelemetry);
    return () => {
      window.removeEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
      window.removeEventListener(WELLBEING_UPDATED_EVENT, onWellbeingOrWatch);
      window.removeEventListener(PLAYBACK_UPDATED_EVENT, onWellbeingOrWatch);
      window.removeEventListener(HISTORY_UPDATED_EVENT, onWellbeingOrWatch);
      window.removeEventListener('kurotube:android-permissions-updated', onTelemetry);
    };
  }, [loadData]);

  const updateSetting = (patch: Partial<WellbeingSettings>, toastMsg?: string) => {
    const next = saveWellbeingSettings(patch);
    const bedtimeNow = isBedtimeActiveNow(next);
    setBedtimeActive(bedtimeNow);
    setSummary((prev) =>
      prev
        ? {
            ...prev,
            settings: next,
            dailyLimitEnabled: next.dailyLimitEnabled,
            dailyLimitMinutes: next.dailyLimitMinutes,
            dailyLimitReached: next.dailyLimitEnabled && prev.todayMinutes >= next.dailyLimitMinutes,
            bedtimeActive: bedtimeNow,
          }
        : prev
    );
    if (toastMsg) addToast(toastMsg, 'success');
  };

  const mergedDailyBars = useMemo(() => {
    if (!summary) return [];
    return summary.dailyBars.map((bar) => {
      const dbSec = bar.minutes * 60;
      const screenSec = telemetry.dailyScreenSeconds[bar.dateKey] || 0;
      const watchSec = telemetry.dailyWatchSeconds[bar.dateKey] || 0;
      const combinedSec = Math.max(dbSec, screenSec, watchSec);
      return {
        ...bar,
        seconds: combinedSec,
        minutes: Math.round(combinedSec / 60),
      };
    });
  }, [summary, telemetry.dailyScreenSeconds, telemetry.dailyWatchSeconds]);

  const todayCombinedSec = Math.max(
    (summary?.todayMinutes || 0) * 60,
    telemetry.todayScreenSeconds,
    telemetry.todayWatchSeconds
  );
  const weeklyCombinedSec = mergedDailyBars.reduce((acc, b) => acc + b.seconds, 0);
  const maxBarSec = Math.max(60, ...mergedDailyBars.map((b) => b.seconds));
  const maxHourlySec = Math.max(
    60,
    ...telemetry.todayHourlyScreenSeconds,
    ...telemetry.todayHourlyWatchSeconds
  );

  return (
    <div
      data-testid="wellbeing_page"
      className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-4 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#242e44]">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>{t('Digital Wellbeing', 'Kesejahteraan Digital')}</span>
          </h1>
        </div>
      </div>

      {loading || !summary ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-[#0c1220] border border-[#242e44] animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          {/* Live Sensor Telemetry Card */}
          <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span>{t('Real-Time Device & Screen Sensors', 'Sensor Perangkat & Layar Real-Time')}</span>
              </div>
              {telemetry.nativeSensorActive && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  {telemetry.isDeviceMoving
                    ? t('Motion Active', 'Gerak Aktif')
                    : t('Sensor Ready', 'Sensor Siap')}
                </span>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-xl bg-[#141824] border border-[#1f2940]">
                <Gauge className="w-3.5 h-3.5 text-[#38bdf8] mx-auto mb-1" />
                <div className="text-xs font-black text-white tabular-nums">{telemetry.fps} FPS</div>
                <div className="text-[10px] text-slate-400">{t('Screen', 'Layar')}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#141824] border border-[#1f2940]">
                <Clock className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
                <div className="text-xs font-black text-white tabular-nums">
                  {formatSecondsCompact(telemetry.sessionSeconds, language)}
                </div>
                <div className="text-[10px] text-slate-400">{t('Session', 'Sesi')}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#141824] border border-[#1f2940]">
                <Wifi className="w-3.5 h-3.5 text-violet-400 mx-auto mb-1" />
                <div className="text-xs font-black text-white truncate">{telemetry.networkType}</div>
                <div className="text-[10px] text-slate-400">
                  {telemetry.downlinkMbps ? `${telemetry.downlinkMbps} Mbps` : t('Network', 'Jaringan')}
                </div>
              </div>
              <div className="p-2 rounded-xl bg-[#141824] border border-[#1f2940]">
                <Battery className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                <div className="text-xs font-black text-white tabular-nums">
                  {telemetry.batteryPercent !== null ? `${telemetry.batteryPercent}%` : 'Web'}
                </div>
                <div className="text-[10px] text-slate-400">
                  {telemetry.batteryCharging ? t('Charging', 'Mengisi') : t('Power', 'Daya')}
                </div>
              </div>
            </div>

            {/* Live 1-Second Intensity Pulse Graph */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>{t('Real-Time Activity Pulse (1s Interval)', 'Denyut Aktivitas Real-Time (Interval 1 Detik)')}</span>
                <span className="tabular-nums text-[#38bdf8]">
                  {t('Watched today', 'Tonton hari ini')}: {formatSecondsCompact(telemetry.todayWatchSeconds, language)}
                </span>
              </div>
              <div className="h-9 flex items-end gap-1 rounded-lg bg-[#070b14] border border-[#182238] px-2 py-1.5">
                {Array.from({ length: 24 }).map((_, idx) => {
                  const samples = telemetry.recentPulseSamples;
                  const val = idx < samples.length ? samples[idx] : 0;
                  return (
                    <div
                      key={idx}
                      className="flex-1 h-full flex items-end"
                      title={`${t('Sample', 'Sampel')} #${idx + 1}: ${val}%`}
                    >
                      <div
                        className={`w-full rounded-sm transition-all duration-300 ${
                          val >= 65 ? 'bg-[#38bdf8]' : val > 0 ? 'bg-emerald-400/80' : 'bg-[#1a243a]'
                        }`}
                        style={{ height: `${Math.max(12, val)}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary KPI Row */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-[#0c1220] border border-[#242e44]">
              <div className="text-[10px] font-bold text-slate-400 uppercase">{t('Today', 'Hari Ini')}</div>
              <div className="text-xl font-black text-white mt-0.5 tabular-nums">
                {todayCombinedSec < 60
                  ? formatSecondsCompact(todayCombinedSec, language)
                  : `${Math.round(todayCombinedSec / 60)}m`}
              </div>
              {summary.dailyLimitEnabled && (
                <div
                  className={`text-[10px] font-bold mt-0.5 ${
                    summary.dailyLimitReached ? 'text-amber-300' : 'text-[#38bdf8]'
                  }`}
                >
                  {tf("limitM", "Batas {dailyLimitMinutes}m", { dailyLimitMinutes: summary.dailyLimitMinutes })}
                </div>
              )}
            </div>
            <div className="p-3 rounded-2xl bg-[#0c1220] border border-[#242e44]">
              <div className="text-[10px] font-bold text-slate-400 uppercase">{t('7 Days', '7 Hari')}</div>
              <div className="text-xl font-black text-white mt-0.5 tabular-nums">
                {weeklyCombinedSec < 60
                  ? formatSecondsCompact(weeklyCombinedSec, language)
                  : `${Math.round(weeklyCombinedSec / 60)}m`}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">{t('Sensors & Watch', 'Sensor & Tonton')}</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#0c1220] border border-[#242e44]">
              <div className="text-[10px] font-bold text-slate-400 uppercase">{t('Videos', 'Video')}</div>
              <div className="text-xl font-black text-white mt-0.5 tabular-nums">{summary.videosWatchedThisWeek}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{t('Watched this week', 'Ditonton minggu ini')}</div>
            </div>
          </div>

          {summary.dailyLimitReached && (
            <div className="p-3.5 rounded-2xl bg-amber-950/50 border border-amber-500/40 text-xs text-amber-200 flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                {tf("dailyLimitOfMinutesReachedToday", "Batas harian {dailyLimitMinutes} menit telah tercapai hari ini. Pertimbangkan beristirahat sejenak.", { dailyLimitMinutes: summary.dailyLimitMinutes })}
              </span>
            </div>
          )}

          {/* 24-Hour Screen & Watch Activity Chart (Today) */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-white">
                {t("Today's Screen & Watch Time (24 Hours)", 'Waktu Layar & Menonton Hari Ini (24 Jam)')}
              </h2>
            </div>
            <div className="grid grid-cols-12 gap-1.5 items-end h-20 pt-2">
              {Array.from({ length: 12 }).map((_, blockIdx) => {
                const h1 = blockIdx * 2;
                const h2 = h1 + 1;
                const blockScreen =
                  (telemetry.todayHourlyScreenSeconds[h1] || 0) +
                  (telemetry.todayHourlyScreenSeconds[h2] || 0);
                const blockWatch =
                  (telemetry.todayHourlyWatchSeconds[h1] || 0) +
                  (telemetry.todayHourlyWatchSeconds[h2] || 0);
                const totalBlock = Math.max(blockScreen, blockWatch);
                const pct = totalBlock > 0 ? Math.max(10, Math.round((totalBlock / maxHourlySec) * 100)) : 4;
                const labelHour = String(h1).padStart(2, '0');
                return (
                  <div
                    key={blockIdx}
                    className="flex flex-col items-center justify-end h-full gap-1"
                    title={`${labelHour}:00–${String(h2 + 1).padStart(2, '0')}:00 • ${formatSecondsCompact(totalBlock, language)}`}
                  >
                    <div className="w-full flex-1 flex items-end overflow-hidden">
                      <div
                        className={`w-full rounded-t-sm transition-all duration-300 ${
                          blockWatch > 0
                            ? 'bg-gradient-to-t from-[#2596be] to-[#38bdf8]'
                            : blockScreen > 0
                              ? 'bg-emerald-400/75'
                              : 'bg-[#1a243a]'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-slate-500 tabular-nums">{labelHour}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7-Day Bar Chart */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">{t('7-Day Watch Activity', 'Aktivitas Menonton 7 Hari')}</h2>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
              {mergedDailyBars.map((bar) => {
                const heightPct = bar.seconds > 0 ? Math.max(8, Math.round((bar.seconds / maxBarSec) * 100)) : 4;
                const dayLabel = t(
                  ({
                    Min: 'Sun',
                    Sen: 'Mon',
                    Sel: 'Tue',
                    Rab: 'Wed',
                    Kam: 'Thu',
                    Jum: 'Fri',
                    Sab: 'Sat',
                  } as Record<string, string>)[bar.label] || bar.label,
                  bar.label
                );
                return (
                  <div key={bar.dateKey} className="flex flex-col items-center justify-end h-full gap-1.5">
                    <span className="text-[10px] font-mono text-slate-300 tabular-nums">
                      {bar.seconds > 0 && bar.seconds < 60
                        ? formatSecondsCompact(bar.seconds, language)
                        : `${bar.minutes}m`}
                    </span>
                    <div className="w-full flex-1 flex items-end overflow-hidden">
                      <div
                        className={`w-full h-full rounded-t-lg origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          bar.seconds > 0
                            ? 'bg-gradient-to-t from-[#2596be] to-[#38bdf8]'
                            : 'bg-[#1b2439]'
                        }`}
                        style={{ transform: `scaleY(${Math.max(0.05, Math.min(1, heightPct / 100))})` }}
                        title={`${bar.dateKey}: ${formatSecondsCompact(bar.seconds, language)}`}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">{dayLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls: Daily Limit, Break Reminder, Bedtime Mode */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Reminders & Bedtime Mode', 'Pengingat & Mode Tidur')}</span>
            </h2>

            {/* Daily Limit */}
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white">{t('Daily Watch Limit', 'Batas Harian Menonton')}</div>
                  <div className="text-[11px] text-slate-400">
                    {tf("gentleReminderAfterExceedingDailyDuration", "Pengingat lembut setelah melewati durasi harian ({dailyLimitMinutes} mnt)", { dailyLimitMinutes: summary.settings.dailyLimitMinutes })}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  data-sfx={summary.settings.dailyLimitEnabled ? 'toggleOff' : 'toggleOn'}
                  aria-checked={summary.settings.dailyLimitEnabled}
                  aria-label={t('Enable daily limit', 'Aktifkan batas harian')}
                  onClick={() =>
                    updateSetting(
                      { dailyLimitEnabled: !summary.settings.dailyLimitEnabled },
                      t('Daily limit settings saved', 'Pengaturan batas harian disimpan')
                    )
                  }
                  className={`min-w-[48px] min-h-[28px] px-1 rounded-full flex items-center transition-colors cursor-pointer ${
                    summary.settings.dailyLimitEnabled ? 'bg-[#38bdf8] justify-end' : 'bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </button>
              </div>
              <input
                type="range"
                min={15}
                max={360}
                step={15}
                value={summary.settings.dailyLimitMinutes}
                onChange={(e) => updateSetting({ dailyLimitMinutes: Number(e.target.value) })}
                aria-label={t('Daily limit duration', 'Durasi batas harian')}
                className="w-full accent-[#38bdf8]"
              />
            </div>

            {/* Break Reminder (reusing Kuro Mascot) */}
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Coffee className="w-3.5 h-3.5 text-[#38bdf8]" />
                    <span>
                      {tf("kuroBreakReminderMin", "Pengingat Istirahat Kuro ({breakIntervalMinutes} mnt)", { breakIntervalMinutes: summary.settings.breakIntervalMinutes })}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {t(
                      'Triggers Kuro mascot break suggestions during continuous watching',
                      'Memicu saran istirahat maskot Kuro saat menonton terus-menerus'
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  data-sfx={summary.settings.breakReminderEnabled ? 'toggleOff' : 'toggleOn'}
                  aria-checked={summary.settings.breakReminderEnabled}
                  aria-label={t('Enable break reminder', 'Aktifkan pengingat istirahat')}
                  onClick={() =>
                    updateSetting(
                      { breakReminderEnabled: !summary.settings.breakReminderEnabled },
                      t('Break reminder updated', 'Pengingat istirahat diperbarui')
                    )
                  }
                  className={`min-w-[48px] min-h-[28px] px-1 rounded-full flex items-center transition-colors cursor-pointer ${
                    summary.settings.breakReminderEnabled ? 'bg-[#38bdf8] justify-end' : 'bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </button>
              </div>
              <input
                type="range"
                min={10}
                max={180}
                step={5}
                value={summary.settings.breakIntervalMinutes}
                onChange={(e) => updateSetting({ breakIntervalMinutes: Number(e.target.value) })}
                aria-label={t('Break reminder interval', 'Interval pengingat istirahat')}
                className="w-full accent-[#38bdf8]"
              />
            </div>

            {/* Bedtime Mode */}
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 text-amber-300" />
                    <span>{t('Bedtime Mode (Dim UI & Pause Autoplay)', 'Mode Tidur (Redupkan UI & Hentikan Autoplay)')}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {t('Schedule', 'Jadwal')} {String(summary.settings.bedtimeStartHour).padStart(2, '0')}:00 –{' '}
                    {String(summary.settings.bedtimeEndHour).padStart(2, '0')}:00
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  data-sfx={summary.settings.bedtimeEnabled ? 'toggleOff' : 'toggleOn'}
                  aria-checked={summary.settings.bedtimeEnabled}
                  aria-label={t('Enable bedtime schedule', 'Aktifkan jadwal mode tidur')}
                  onClick={() =>
                    updateSetting(
                      { bedtimeEnabled: !summary.settings.bedtimeEnabled },
                      t('Bedtime schedule saved', 'Jadwal mode tidur disimpan')
                    )
                  }
                  className={`min-w-[48px] min-h-[28px] px-1 rounded-full flex items-center transition-colors cursor-pointer ${
                    summary.settings.bedtimeEnabled ? 'bg-amber-400 justify-end' : 'bg-slate-700 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] text-slate-300 space-y-1">
                  <span className="block font-semibold">{t('Start Time', 'Jam Mulai')}</span>
                  <select
                    value={summary.settings.bedtimeStartHour}
                    onChange={(e) => updateSetting({ bedtimeStartHour: Number(e.target.value) })}
                    className="w-full min-h-[42px] rounded-xl bg-[#0c1220] border border-[#242e44] px-2.5 text-xs text-white"
                  >
                    {Array.from({ length: 24 }).map((_, h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] text-slate-300 space-y-1">
                  <span className="block font-semibold">{t('End Time', 'Jam Selesai')}</span>
                  <select
                    value={summary.settings.bedtimeEndHour}
                    onChange={(e) => updateSetting({ bedtimeEndHour: Number(e.target.value) })}
                    className="w-full min-h-[42px] rounded-xl bg-[#0c1220] border border-[#242e44] px-2.5 text-xs text-white"
                  >
                    {Array.from({ length: 24 }).map((_, h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                data-sfx={summary.settings.bedtimeManualOverride ? 'toggleOff' : 'toggleOn'}
                data-testid="bedtime_manual_toggle"
                onClick={() =>
                  updateSetting(
                    { bedtimeManualOverride: !summary.settings.bedtimeManualOverride },
                    summary.settings.bedtimeManualOverride
                      ? t('Manual Bedtime Mode turned off', 'Mode Tidur Manual dimatikan')
                      : t('Bedtime Mode active now', 'Mode Tidur aktif sekarang')
                  )
                }
                className={`kuro-press w-full min-h-[48px] rounded-xl border text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  summary.bedtimeActive
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-[#0c1220] border-[#242e44] text-slate-200'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>
                  {summary.settings.bedtimeManualOverride
                    ? t('Turn Off Bedtime Mode Now', 'Matikan Mode Tidur Sekarang')
                    : t('Enable Bedtime Mode Now (Test UI Dim)', 'Aktifkan Mode Tidur Sekarang (Uji Redup UI)')}
                </span>
              </button>
            </div>
          </div>

          {/* Kids Profile Weekly Report */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Baby className="w-4 h-4 text-[#f472b6]" />
              <span>{t('Kids Profile Weekly Report', 'Laporan Mingguan Profil Anak (Kids)')}</span>
            </h2>
            {kidsReport?.kidsProfile ? (
              <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{kidsReport.kidsProfile.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-bold">
                    {kidsReport.activeInKidsMode
                      ? t('Currently Active', 'Sedang Aktif')
                      : t('Kids Profile Available', 'Profil Anak Tersedia')}
                  </span>
                </div>
                <p className="text-slate-300">
                  {t('Weekly total', 'Total minggu ini')}:{' '}
                  <strong>
                    {kidsReport.weeklyMinutes} {t('minutes', 'menit')}
                  </strong>{' '}
                  • <strong>{kidsReport.videosWatched} {t('videos', 'video')}</strong>
                </p>
                {kidsReport.topZones.length > 0 && (
                  <p className="text-slate-400">
                    {t('Top safe zones', 'Zona aman teratas')}: {kidsReport.topZones.map((z) => `${z.zone} (${z.minutes}m)`).join(', ')}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {t(
                  'No Kids profile configured yet. Create a Kids sub-profile in the Profile page to monitor child-specific weekly reports.',
                  'Belum ada profil Anak yang dikonfigurasi. Buat sub-profil Kids di halaman Profil untuk memantau laporan mingguan khusus anak.'
                )}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};
