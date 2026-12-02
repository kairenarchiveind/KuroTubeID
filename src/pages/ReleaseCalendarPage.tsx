import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  BellOff,
  Clock,
  Play,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  List,
  MapPin,
} from 'lucide-react';
import {
  getWeeklySchedule,
  toggleEpisodeReminder,
  processDueEpisodeReminders,
  ScheduledReleaseItem,
} from '../services/seriesService';
import { pushService } from '../services';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { eventBus } from '../services/local/eventBus';
import { soundManager } from '../services/soundManager';
import { logger } from '../utils/logger';
import { CountryFlagIcon } from '../components/video/CountryFlagIcon';
import {
  EmojiCalendarArt,
  EmojiClapper,
  EmojiFireAura,
  EmojiKuroWink,
  EmojiMoonNight,
  EmojiMusicNote,
  EmojiRetroBroadcastTv,
  EmojiSparkleCluster,
  EmojiSunDay,
  EmojiTicketStub,
} from '../components/common/KuroCustomEmojis';
import { enSeed, tx, txf } from '../i18n';

const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

type CalendarViewMode = 'calendar' | 'program';
type ScheduleFilterMode = 'all' | 'anime' | 'music' | 'reminded';
type TimeSlotFilter = 'all' | 'day' | 'night';

function isNightHour(localTimeLabel: string): boolean {
  const hourStr = localTimeLabel.split(/[:.]/)[0];
  const hr = parseInt(hourStr, 10);
  if (!Number.isFinite(hr)) return false;
  return hr < 6 || hr >= 18;
}

const resolveSafeCover = (url?: string): string => {
  if (!url || url === './KuroCon.png') return './thumbnails/banner_1.jpg';
  return url;
};

function resolveCountryFromTimezone(tz: string): string {
  const norm = (tz || '').toLowerCase();
  if (
    norm.includes('jakarta') ||
    norm.includes('makassar') ||
    norm.includes('jayapura') ||
    norm.includes('pontianak') ||
    norm.includes('asia/id')
  ) {
    return 'ID';
  }
  if (norm.includes('tokyo') || norm.includes('osaka') || norm.includes('japan')) return 'JP';
  if (norm.includes('seoul') || norm.includes('korea')) return 'KR';
  if (norm.includes('kuala_lumpur') || norm.includes('kuching') || norm.includes('malaysia')) return 'MY';
  if (norm.includes('bangkok') || norm.includes('thailand')) return 'TH';
  if (norm.includes('ho_chi_minh') || norm.includes('hanoi') || norm.includes('saigon')) return 'VN';
  if (
    norm.includes('shanghai') ||
    norm.includes('beijing') ||
    norm.includes('taipei') ||
    norm.includes('hong_kong')
  ) {
    return 'CN';
  }
  if (norm.includes('london') || norm.includes('europe/gb')) return 'GB';
  if (norm.includes('paris')) return 'FR';
  if (norm.includes('berlin')) return 'DE';
  if (norm.includes('madrid')) return 'ES';
  if (norm.includes('rome')) return 'IT';
  if (norm.includes('moscow')) return 'RU';
  if (norm.includes('riyadh')) return 'SA';
  if (norm.includes('kolkata') || norm.includes('delhi')) return 'IN';
  if (norm.includes('sao_paulo') || norm.includes('brazil')) return 'BR';
  if (norm.startsWith('america/') || norm.startsWith('us/') || norm.includes('pacific/') || norm.includes('utc')) {
    return 'US';
  }
  return 'ID';
}

function formatLocationCity(tz: string): string {
  if (!tz || tz === 'Local') {
    return 'Waktu Lokal';
  }
  const parts = tz.split('/');
  const rawCity = parts[parts.length - 1] || tz;
  return rawCity.replace(/_/g, ' ');
}

function formatLiveClock(d: Date): { hm: string; sec: string; tzOffset: string } {
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  const offsetMin = -d.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const absHr = Math.floor(Math.abs(offsetMin) / 60);
  const absMin = Math.abs(offsetMin) % 60;
  const tzOffset =
    absMin === 0 ? `UTC${sign}${absHr}` : `UTC${sign}${absHr}:${String(absMin).padStart(2, '0')}`;
  return { hm: `${hh}:${mm}`, sec: ss, tzOffset };
}

export const ReleaseCalendarPage: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const isId = language === 'id';

  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [selectedDay, setSelectedDay] = useState<number>(() => new Date().getDay());
  const [selectedDateNum, setSelectedDateNum] = useState<number>(() => new Date().getDate());
  const [viewMonthDate, setViewMonthDate] = useState<Date>(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );
  const [viewMode, setViewMode] = useState<CalendarViewMode>('calendar');
  const [filterMode, setFilterMode] = useState<ScheduleFilterMode>('all');
  const [timeSlotFilter, setTimeSlotFilter] = useState<TimeSlotFilter>('all');
  const [todayDay, setTodayDay] = useState<number>(() => new Date().getDay());
  const [timezoneName, setTimezoneName] = useState<string>(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
    } catch {
      return 'Local';
    }
  });
  const [items, setItems] = useState<ScheduledReleaseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const hasLoadedOnceRef = useRef(false);

  const loadSchedule = useCallback(async () => {
    if (!hasLoadedOnceRef.current) {
      setLoading(true);
    }
    try {
      const res = await getWeeklySchedule({ language });
      setItems(res.items);
      setTodayDay(res.todayDayOfWeek);
      if (res.timezoneName) {
        setTimezoneName(res.timezoneName);
      }
      hasLoadedOnceRef.current = true;
    } catch (err) {
      logger.error('ReleaseCalendarPage', 'Failed loading release schedule', { err });
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    loadSchedule();
    processDueEpisodeReminders().catch(() => {});

    const clockTimer = setInterval(() => {
      setNowDate(new Date());
    }, 1000);

    const scheduleTimer = setInterval(() => {
      loadSchedule();
      processDueEpisodeReminders().catch(() => {});
    }, 30_000);

    const unsub = eventBus.subscribe((ev) => {
      if (ev.collection === 'release_schedule' || ev.collection === 'episode_reminders') {
        loadSchedule();
      }
    });

    return () => {
      clearInterval(clockTimer);
      clearInterval(scheduleTimer);
      unsub();
    };
  }, [loadSchedule]);

  const handleToggleReminder = async (scheduleId: string) => {
    try {
      const enabled = await toggleEpisodeReminder(scheduleId);
      if (enabled) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      if (enabled) {
        await pushService.requestPermission().catch(() => {});
        await processDueEpisodeReminders().catch(() => {});
      }
      addToast(
        enabled
          ? tx(language, "Reminder enabled! You will be notified when it releases.", "Pengingat aktif! Anda akan menerima notifikasi saat episode rilis.")
          : tx(language, "Reminder removed.", "Pengingat dinonaktifkan."),
        'success'
      );
      await loadSchedule();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Please sign in first.", "Silakan masuk terlebih dahulu.")),
        'warning'
      );
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filterMode === 'anime' && item.schedule.zone !== 'anime') return false;
      if (filterMode === 'music' && item.schedule.zone !== 'music') return false;
      if (filterMode === 'reminded' && !item.hasReminder) return false;
      if (timeSlotFilter === 'night' && !isNightHour(item.localTimeLabel)) return false;
      if (timeSlotFilter === 'day' && isNightHour(item.localTimeLabel)) return false;
      return true;
    });
  }, [items, filterMode, timeSlotFilter]);

  const dayItems = useMemo(
    () => filteredItems.filter((item) => item.localDayOfWeek === selectedDay),
    [filteredItems, selectedDay]
  );

  const nextUpcoming = useMemo(() => {
    const upcoming = items
      .filter((i) => i.countdownMs > 0)
      .sort((a, b) => a.countdownMs - b.countdownMs);
    return upcoming[0] || items[0] || null;
  }, [items]);

  const monthCells = useMemo(() => {
    const year = viewMonthDate.getFullYear();
    const month = viewMonthDate.getMonth();
    const firstDow = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalNeeded = Math.ceil((firstDow + daysInMonth) / 7) * 7;
    const cells: Array<{
      dateNum: number;
      monthOffset: number;
      year: number;
      month: number;
      dow: number;
      isToday: boolean;
      isOutsideMonth: boolean;
    }> = [];
    for (let i = 0; i < totalNeeded; i++) {
      const dayOffset = i - firstDow + 1;
      const d = new Date(year, month, dayOffset);
      const isOutsideMonth = d.getMonth() !== month || d.getFullYear() !== year;
      const isToday =
        d.getFullYear() === nowDate.getFullYear() &&
        d.getMonth() === nowDate.getMonth() &&
        d.getDate() === nowDate.getDate();
      cells.push({
        dateNum: d.getDate(),
        monthOffset: isOutsideMonth ? (dayOffset < 1 ? -1 : 1) : 0,
        year: d.getFullYear(),
        month: d.getMonth(),
        dow: d.getDay(),
        isToday,
        isOutsideMonth,
      });
    }
    return cells;
  }, [viewMonthDate, nowDate]);

  const selectWeekdaySmart = (targetDow: number) => {
    setSelectedDay(targetDow);
    if (
      viewMonthDate.getFullYear() === nowDate.getFullYear() &&
      viewMonthDate.getMonth() === nowDate.getMonth() &&
      nowDate.getDay() === targetDow
    ) {
      setSelectedDateNum(nowDate.getDate());
    } else {
      const match = monthCells.find((c) => !c.isOutsideMonth && c.dow === targetDow);
      if (match) {
        setSelectedDateNum(match.dateNum);
      }
    }
    if (viewMode === 'program') {
      setViewMode('calendar');
    }
  };

  const stepSelectedDate = (delta: number) => {
    const base = new Date(viewMonthDate.getFullYear(), viewMonthDate.getMonth(), selectedDateNum + delta);
    setViewMonthDate(new Date(base.getFullYear(), base.getMonth(), 1));
    setSelectedDateNum(base.getDate());
    setSelectedDay(base.getDay());
    if (viewMode === 'program') {
      setViewMode('calendar');
    }
  };

  const resetToToday = () => {
    const fresh = new Date();
    setNowDate(fresh);
    setViewMonthDate(new Date(fresh.getFullYear(), fresh.getMonth(), 1));
    setSelectedDateNum(fresh.getDate());
    setSelectedDay(fresh.getDay());
    setViewMode('calendar');
  };

  const dayNames = isId ? DAYS_ID : enSeed.calendar.daysEn;
  const dayShortNames = isId ? DAYS_SHORT_ID : enSeed.calendar.daysShortEn;
  const monthNames = isId ? MONTHS_ID : enSeed.calendar.monthsEn;
  const countryCode = resolveCountryFromTimezone(timezoneName);
  const locationCity = formatLocationCity(timezoneName);
  const clockInfo = formatLiveClock(nowDate);

  const renderScheduleCard = (item: ScheduledReleaseItem) => {
    const { schedule } = item;
    const night = isNightHour(item.localTimeLabel);

    return (
      <article
        key={schedule.id}
        data-testid={`schedule_card_${schedule.id}`}
        className="rounded-2xl bg-[#0a1222] border-2 border-[#223557] p-3.5 sm:p-4 flex flex-col gap-3"
        style={{ contain: 'layout style' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <img
            data-sfx="navigation"
            onClick={() => navigate(`/series/${schedule.seriesId}`)}
            src={resolveSafeCover(schedule.coverUrl)}
            alt={schedule.seriesTitle}
            loading="eager"
            decoding="sync"
            onError={(e) => {
              e.currentTarget.src = './thumbnails/banner_1.jpg';
            }}
            className="w-full sm:w-44 aspect-video object-cover rounded-xl bg-[#060b16] border border-[#24395c] shrink-0 cursor-pointer block"
          />

          <div className="flex-1 min-w-0 flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md bg-[#060b16] border border-[#2596be] text-[10px] font-mono font-black text-[#7dd3fc] inline-flex items-center gap-1">
                {night ? <EmojiMoonNight size={11} /> : <EmojiSunDay size={11} />}
                <span>{item.localTimeLabel}</span>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#060b16] border border-amber-500 text-[10px] font-black text-amber-300 inline-flex items-center gap-1">
                {schedule.zone === 'music' ? <EmojiMusicNote size={11} /> : <EmojiClapper size={11} />}
                <span>EP {schedule.episodeNumber}</span>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#11223d] border border-[#274675] text-[10px] font-black text-slate-200">
                {dayNames[item.localDayOfWeek]}
              </span>
              {item.isToday && (
                <span className="px-2 py-0.5 rounded-md bg-[#063829] border border-emerald-500 text-emerald-300 text-[10px] font-black inline-flex items-center gap-1">
                  <EmojiFireAura size={11} />
                  <span>{tx(language, "TODAY", "HARI INI")}</span>
                </span>
              )}
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold inline-flex items-center gap-1 border ${
                  item.countdownMs <= 0
                    ? 'bg-[#12253f] border-[#2596be] text-[#7dd3fc]'
                    : 'bg-[#1f1636] border-amber-500 text-amber-200'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>{item.countdownText}</span>
              </span>
            </div>

            <Link
              to={`/series/${schedule.seriesId}`}
              className="block text-base font-black text-white leading-snug"
            >
              {schedule.seriesTitle}
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed">
              Episode {schedule.episodeNumber}:{' '}
              <span className="font-bold text-white">{schedule.episodeTitle}</span>
            </p>
          </div>
        </div>

        {/* Full-width action buttons bar — zero dead horizontal gap */}
        <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-dashed border-[#1b2e4d]">
          {schedule.videoId && item.countdownMs <= 0 ? (
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate(`/watch/${schedule.videoId}`)}
              className="min-h-[42px] px-3 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-[#020814]" />
              <span>{tx(language, "Watch", "Tonton")}</span>
            </button>
          ) : (
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate(`/series/${schedule.seriesId}`)}
              className="min-h-[42px] px-3 rounded-xl bg-[#11223d] border-2 border-[#264270] text-[#7dd3fc] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <EmojiClapper size={13} />
              <span>{tx(language, "View Series", "Detail Serial")}</span>
            </button>
          )}

          <button
            type="button"
            data-sfx="none"
            data-testid={`remind_me_btn_${schedule.id}`}
            onClick={() => handleToggleReminder(schedule.id)}
            className={`min-h-[42px] px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              item.hasReminder
                ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                : 'bg-[#070d1a] border-[#24324f] text-white'
            }`}
          >
            {item.isNotified ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : item.hasReminder ? (
              <Bell className="w-4 h-4 fill-emerald-300 shrink-0" />
            ) : (
              <BellOff className="w-4 h-4 text-slate-400 shrink-0" />
            )}
            <span>
              {item.hasReminder
                ? tx(language, "Reminded", "Pengingat Aktif")
                : tx(language, "Remind Me", "Ingatkan Saya")}
            </span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
      <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-3.5 flex flex-col gap-4 bg-[#00040C]">
        {/* Header Card: Balanced Full-Width Location (Flag + City only) & Broadcast Clock Bar + Animasi Terkini */}
        <section
          className="rounded-2xl bg-[#0a1222] border-2 border-[#233a61] p-3.5 sm:p-5 flex flex-col gap-3"
          style={{ contain: 'layout style' }}
        >
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2.5 flex-wrap">
            <EmojiRetroBroadcastTv size={24} />
            <span>{tx(language, "Simulcast Release Calendar", "Jadwal Rilis & Kalender Tayang")}</span>
          </h1>

          {/* Full-width Location (Flag + City only, no raw IANA string) & Live Clock Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full">
            <div className="w-full rounded-xl bg-[#070d1a] border-2 border-[#203457] px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <CountryFlagIcon countryOrLang={countryCode} className="w-7 h-5" />
                <div className="flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                  <span className="text-xs sm:text-sm font-black text-white truncate">
                    {locationCity}
                  </span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#11223d] border border-[#274675] text-[10px] font-mono font-black text-[#7dd3fc] shrink-0">
                {clockInfo.tzOffset}
              </span>
            </div>

            <div className="w-full rounded-xl bg-[#070d1a] border-2 border-[#264270] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[#11223d] border border-[#2c4e82] flex items-center justify-center shrink-0">
                  <EmojiCalendarArt size={20} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase text-amber-300">
                    {dayNames[todayDay]}
                  </div>
                  <div className="text-xs font-bold text-slate-200 truncate">
                    {nowDate.getDate()} {monthNames[nowDate.getMonth()]} {nowDate.getFullYear()}
                  </div>
                </div>
              </div>

              <div className="flex items-baseline gap-0.5 px-2.5 py-1 rounded-lg bg-[#0d1c33] border border-[#2c4e82] shrink-0">
                <span className="text-lg sm:text-xl font-mono font-black tracking-tight text-[#7dd3fc] tabular-nums">
                  {clockInfo.hm}
                </span>
                <span className="text-xs font-mono font-black text-amber-300 tabular-nums">
                  :{clockInfo.sec}
                </span>
              </div>
            </div>
          </div>

          {/* Highlight Card: Animasi Terkini (Full-Width Bottom Action Strip) */}
          {nextUpcoming && (
            <div
              data-sfx="regular"
              onClick={() => selectWeekdaySmart(nextUpcoming.localDayOfWeek)}
              className="cursor-pointer rounded-xl bg-[#070d1a] border-2 border-dashed border-[#2c4a7a] p-3 flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={resolveSafeCover(nextUpcoming.schedule.coverUrl)}
                  alt={nextUpcoming.schedule.seriesTitle}
                  loading="eager"
                  decoding="sync"
                  onError={(e) => {
                    e.currentTarget.src = './thumbnails/banner_1.jpg';
                  }}
                  className="w-20 aspect-video object-cover rounded-lg border border-[#27416b] bg-[#060b16] shrink-0 block"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-black text-amber-300 flex items-center gap-1.5">
                    <EmojiFireAura size={13} />
                    <span>{tx(language, "Latest Animation", "Animasi Terkini")}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-black text-white leading-snug">
                    {nextUpcoming.schedule.seriesTitle} • Ep {nextUpcoming.schedule.episodeNumber}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full">
                <span className="min-h-[34px] px-3 rounded-lg bg-[#132c47] border border-[#2596be] text-[11px] font-bold text-[#7dd3fc] flex items-center justify-center">
                  {dayShortNames[nextUpcoming.localDayOfWeek]} • {nextUpcoming.localTimeLabel}
                </span>
                <span className="min-h-[34px] px-3 rounded-lg bg-[#063829] border border-emerald-500 text-[11px] font-black text-emerald-300 flex items-center justify-center">
                  {nextUpcoming.countdownText}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Full-Width Mode Tabs & Full-Width Zone Filters */}
        <section
          className="flex flex-col gap-2.5 bg-[#00040C]"
          style={{ contain: 'layout style' }}
        >
          <div className="w-full grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0a1222] border-2 border-[#1d2c46]">
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setViewMode('calendar')}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === 'calendar'
                  ? 'bg-[#2596be] text-[#020814] font-black'
                  : 'text-slate-300'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{tx(language, "Release Calendar", "Kalender Rilis")}</span>
            </button>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setViewMode('program')}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === 'program'
                  ? 'bg-[#2596be] text-[#020814] font-black'
                  : 'text-slate-300'
              }`}
            >
              <List className="w-3.5 h-3.5 shrink-0" />
              <span>{tx(language, "Full Schedule", "Semua Siaran")}</span>
            </button>
          </div>

          <div className="w-full grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'all', label: tx(language, "All", "Semua"), icon: <EmojiSparkleCluster size={13} /> },
                { id: 'anime', label: 'Anime', icon: <EmojiClapper size={13} /> },
                { id: 'music', label: tx(language, "Music", "Musik"), icon: <EmojiMusicNote size={13} /> },
                {
                  id: 'reminded',
                  label: tx(language, "Saved", "Pengingat"),
                  icon: <Bell className="w-3.5 h-3.5 text-emerald-300 shrink-0" />,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                data-sfx="regular"
                onClick={() => setFilterMode(f.id)}
                className={`min-h-[36px] px-1.5 rounded-lg border-2 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                  filterMode === f.id
                    ? 'bg-[#132c47] border-[#38bdf8] text-[#7dd3fc]'
                    : 'bg-[#0a1222] border-[#1d2c46] text-slate-300'
                }`}
              >
                {f.icon}
                <span className="truncate">{f.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* CLASSIC ALMANAC SYMMETRICAL CALENDAR WITH VISUAL ARTWORK */}
        {viewMode === 'calendar' && (
          <section
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{
              backgroundColor: '#0c111d',
              border: '2px solid #8a6d3b',
              contain: 'layout style',
            }}
          >
            {/* Classic Almanac Spiral/Ring-Binder Top Bar (7 symmetrical pins aligned with 7 columns) */}
            <div
              className="grid grid-cols-7 gap-1.5 px-3.5 sm:px-5 py-2"
              style={{
                backgroundColor: '#17130d',
                borderBottom: '2px solid #6b532b',
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
                <div key={ring} className="flex flex-col items-center justify-center">
                  <span
                    className="w-2.5 h-3.5 rounded-full block"
                    style={{
                      backgroundColor: '#d4af37',
                      border: '1.5px solid #3a2c14',
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="p-3.5 sm:p-5 flex flex-col gap-3.5">
              {/* Strictly Symmetrical 3-Column Header: [<] | Month Year + Today | [>] */}
              <div
                className="flex items-center justify-between gap-2 pb-3"
                style={{ borderBottom: '1.5px dashed #4a3d28' }}
              >
                <button
                  type="button"
                  data-sfx="regular"
                  aria-label={tx(language, "Previous month", "Bulan sebelumnya")}
                  onClick={() =>
                    setViewMonthDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                  }
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-amber-200 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: '#141923',
                    border: '1.5px solid #6b532b',
                  }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex-1 min-w-0 flex flex-col items-center text-center gap-1">
                  <div className="text-base sm:text-xl font-black tracking-wide text-amber-100 flex items-center justify-center gap-2">
                    <EmojiCalendarArt size={18} />
                    <span className="truncate">
                      {monthNames[viewMonthDate.getMonth()]} {viewMonthDate.getFullYear()}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[10px] font-bold text-slate-300">
                      {dayItems.length > 0
                        ? txf(language, "releases", "{dayItemsCount} Tayangan • {value2}", { dayItemsCount: dayItems.length, value2: dayNames[selectedDay] })
                        : tx(language, "Classic Broadcast Almanac", "Jadwal Tayang Klasik")}
                    </span>
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={resetToToday}
                      className="px-2 py-0.5 rounded-md text-[10px] font-black text-emerald-300 cursor-pointer shrink-0"
                      style={{
                        backgroundColor: '#072a20',
                        border: '1px solid #10b981',
                      }}
                    >
                      {tx(language, "Today", "Hari Ini")}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  data-sfx="regular"
                  aria-label={tx(language, "Next month", "Bulan berikutnya")}
                  onClick={() =>
                    setViewMonthDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                  }
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-amber-200 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: '#141923',
                    border: '1.5px solid #6b532b',
                  }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Classic Illustrated Selected-Day Visual Banner */}
              <div
                className="rounded-xl p-2.5 sm:p-3 flex items-center gap-3"
                style={{
                  backgroundColor: '#121826',
                  border: '1.5px solid #594627',
                }}
              >
                <div
                  className="w-24 sm:w-28 aspect-video rounded-lg overflow-hidden shrink-0"
                  style={{
                    backgroundColor: '#070b14',
                    border: '1.5px solid #8a6d3b',
                  }}
                >
                  <img
                    src={resolveSafeCover(dayItems[0]?.schedule.coverUrl || nextUpcoming?.schedule.coverUrl)}
                    alt={dayItems[0]?.schedule.seriesTitle || 'Visual Kalender Siaran'}
                    loading="eager"
                    decoding="sync"
                    onError={(e) => {
                      e.currentTarget.src = './thumbnails/banner_1.jpg';
                    }}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 truncate">
                      {dayNames[selectedDay]}, {selectedDateNum} {monthNames[viewMonthDate.getMonth()]}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-black shrink-0"
                      style={{
                        backgroundColor: dayItems.length > 0 ? '#2b200d' : '#0b1324',
                        border: dayItems.length > 0 ? '1px solid #d4af37' : '1px solid #263859',
                        color: dayItems.length > 0 ? '#fde68a' : '#94a3b8',
                      }}
                    >
                      {dayItems.length > 0
                        ? `${dayItems.length} ${tx(language, "Shows", "Siaran")}`
                        : tx(language, "Off-Air", "Jeda Tayang")}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-black text-white truncate">
                    {dayItems[0]
                      ? `${dayItems[0].schedule.seriesTitle} • Ep ${dayItems[0].schedule.episodeNumber}`
                      : tx(language, "Tap any highlighted date to inspect releases", "Ketuk tanggal bertanda jadwal untuk melihat daftar anime")}
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">
                    {dayItems[0]
                      ? `${dayItems[0].localTimeLabel} • ${dayItems[0].schedule.episodeTitle}`
                      : nextUpcoming
                      ? `${tx(language, "Next:", "Terdekat:")} ${nextUpcoming.schedule.seriesTitle} (${dayShortNames[nextUpcoming.localDayOfWeek]})`
                      : ''}
                  </div>
                </div>
              </div>

              {/* Symmetrical 7-Column Weekday Headers */}
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {[0, 1, 2, 3, 4, 5, 6].map((dow) => {
                  const isSel = selectedDay === dow;
                  const isTod = todayDay === dow;
                  return (
                    <button
                      key={dow}
                      type="button"
                      data-sfx="regular"
                      data-testid={`calendar_day_${dow}`}
                      onClick={() => selectWeekdaySmart(dow)}
                      className="rounded-lg text-center flex items-center justify-center cursor-pointer"
                      style={{
                        padding: '8px 4px',
                        backgroundColor: isSel ? '#241c10' : isTod ? '#08241d' : '#111726',
                        border: isSel
                          ? '1.5px solid #d4af37'
                          : isTod
                          ? '1.5px solid #10b981'
                          : '1.5px solid #24334f',
                        color: isSel ? '#fde68a' : isTod ? '#6ee7b7' : '#cbd5e1',
                      }}
                    >
                      <span className="text-[11px] font-black leading-none">{dayShortNames[dow]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Strictly Symmetrical Square Date Cells */}
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {monthCells.map((cell, idx) => {
                  const cellSchedules = filteredItems.filter((i) => i.localDayOfWeek === cell.dow);
                  const isCellSelected =
                    !cell.isOutsideMonth &&
                    selectedDay === cell.dow &&
                    selectedDateNum === cell.dateNum;
                  const hasSchedule = !cell.isOutsideMonth && cellSchedules.length > 0;

                  return (
                    <button
                      key={`cell_${idx}_${cell.month}_${cell.dateNum}`}
                      type="button"
                      data-sfx="regular"
                      onClick={() => {
                        if (cell.isOutsideMonth) {
                          setViewMonthDate(new Date(cell.year, cell.month, 1));
                        }
                        setSelectedDay(cell.dow);
                        setSelectedDateNum(cell.dateNum);
                      }}
                      className="aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer overflow-hidden"
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        padding: '4px',
                        gap: '4px',
                        backgroundColor: cell.isOutsideMonth
                          ? '#070a12'
                          : isCellSelected
                          ? '#261e11'
                          : cell.isToday
                          ? '#072b21'
                          : hasSchedule
                          ? '#11192b'
                          : '#0b111f',
                        border: cell.isOutsideMonth
                          ? '1px solid #162033'
                          : isCellSelected
                          ? '2px solid #eab308'
                          : cell.isToday
                          ? '2px solid #34d399'
                          : hasSchedule
                          ? '1.5px solid #6b532b'
                          : '1px solid #1c2942',
                        opacity: cell.isOutsideMonth ? 0.45 : 1,
                      }}
                    >
                      <span
                        className="text-xs sm:text-sm font-mono font-black leading-none tabular-nums"
                        style={{
                          color: isCellSelected
                            ? '#fef08a'
                            : cell.isToday
                            ? '#6ee7b7'
                            : cell.isOutsideMonth
                            ? '#64748b'
                            : hasSchedule
                            ? '#fde68a'
                            : '#e2e8f0',
                        }}
                      >
                        {cell.dateNum}
                      </span>
                      {(hasSchedule || cell.isToday) && (
                        <div className="flex items-center justify-center" style={{ gap: '3px' }}>
                          {cell.isToday && (
                            <span
                              style={{
                                width: '5px',
                                height: '5px',
                                borderRadius: '9999px',
                                backgroundColor: '#34d399',
                                display: 'block',
                              }}
                            />
                          )}
                          {hasSchedule && (
                            <span
                              style={{
                                width: '5px',
                                height: '5px',
                                borderRadius: '9999px',
                                backgroundColor: '#fbbf24',
                                display: 'block',
                              }}
                            />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Symmetrical Date Stepper + Time Slot Filter */}
              <div
                className="flex flex-col gap-2.5 pt-3"
                style={{ borderTop: '1.5px dashed #4a3d28' }}
              >
                <div className="grid grid-cols-12 gap-2 w-full items-center">
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => stepSelectedDate(-1)}
                    aria-label={tx(language, "Previous date", "Tanggal sebelumnya")}
                    className="col-span-3 min-h-[38px] px-2 rounded-lg text-xs font-bold text-slate-200 inline-flex items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: '#111726',
                      border: '1.5px solid #354769',
                    }}
                  >
                    <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tx(language, "Prev", "Kemarin")}</span>
                  </button>
                  <div
                    className="col-span-6 min-h-[38px] px-2.5 rounded-lg text-xs font-black text-amber-200 flex items-center justify-center text-center truncate"
                    style={{
                      backgroundColor: '#1f180c',
                      border: '1.5px solid #a17c38',
                    }}
                  >
                    <span className="truncate">
                      {dayNames[selectedDay]}, {selectedDateNum} {monthNames[viewMonthDate.getMonth()]}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => stepSelectedDate(1)}
                    aria-label={tx(language, "Next date", "Tanggal berikutnya")}
                    className="col-span-3 min-h-[38px] px-2 rounded-lg text-xs font-bold text-slate-200 inline-flex items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: '#111726',
                      border: '1.5px solid #354769',
                    }}
                  >
                    <span className="truncate">{tx(language, "Next", "Besok")}</span>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5 w-full">
                  {(
                    [
                      { id: 'all', label: tx(language, "All Hours", "Semua Jam"), icon: <EmojiSparkleCluster size={13} /> },
                      { id: 'day', label: tx(language, "Daytime", "Siang"), icon: <EmojiSunDay size={13} /> },
                      { id: 'night', label: tx(language, "Night", "Malam"), icon: <EmojiMoonNight size={13} /> },
                    ] as const
                  ).map((ts) => (
                    <button
                      key={ts.id}
                      type="button"
                      data-sfx="regular"
                      onClick={() => setTimeSlotFilter(ts.id)}
                      className="min-h-[36px] px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: timeSlotFilter === ts.id ? '#241838' : '#0f1626',
                        border: timeSlotFilter === ts.id ? '1.5px solid #f472b6' : '1px solid #24334f',
                        color: timeSlotFilter === ts.id ? '#fbcfe8' : '#94a3b8',
                      }}
                    >
                      {ts.icon}
                      <span>{ts.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Broadcast Program Results */}
        {loading ? (
          <div className="flex flex-col gap-3 bg-[#00040C]">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] flex items-center justify-center text-xs font-bold text-slate-400"
              >
                {tx(language, "Loading schedule...", "Memuat jadwal tayang...")}
              </div>
            ))}
          </div>
        ) : viewMode === 'program' ? (
          filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-2.5">
              <EmojiKuroWink size={42} />
              <p className="text-sm font-bold text-slate-200">
                {tx(language, "No scheduled episodes match this filter.", "Tidak ada jadwal yang cocok dengan filter ini.")}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5 bg-[#00040C]">
              {[0, 1, 2, 3, 4, 5, 6].map((dow) => {
                const list = filteredItems.filter((i) => i.localDayOfWeek === dow);
                if (list.length === 0) return null;
                return (
                  <div key={dow} className="flex flex-col gap-2.5 bg-[#00040C]">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-black border-2 ${
                          dow === todayDay
                            ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                            : 'bg-[#0a1222] border-[#223557] text-white'
                        }`}
                      >
                        {dayNames[dow]} {dow === todayDay ? `(${tx(language, "Today", "Hari Ini")})` : ''}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {list.length} {tx(language, "episodes", "episode")}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">{list.map(renderScheduleCard)}</div>
                  </div>
                );
              })}
            </div>
          )
        ) : dayItems.length === 0 ? (
          <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-8 sm:p-10 text-center flex flex-col items-center gap-3">
            <EmojiTicketStub size={42} />
            <p className="text-sm font-bold text-slate-200">
              {txf(language, "noScheduledEpisodesFor", "Belum ada episode terjadwal pada {value1}.", { value1: dayNames[selectedDay] })}
            </p>
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setViewMode('program')}
              className="min-h-[40px] px-4 rounded-xl bg-[#132c47] border-2 border-[#2596be] text-xs font-bold text-[#7dd3fc] cursor-pointer"
            >
              {tx(language, "View Full Weekly Schedule", "Lihat Semua Siaran Minggu Ini")}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 bg-[#00040C]">
            <div className="flex items-center justify-between px-1">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <EmojiSparkleCluster size={15} />
                <span>
                  {dayNames[selectedDay]} ({dayItems.length} {tx(language, "broadcasts", "siaran")})
                </span>
              </div>
            </div>
            {dayItems.map(renderScheduleCard)}
          </div>
        )}
      </div>
    </div>
  );
};
