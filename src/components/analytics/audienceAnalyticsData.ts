import { Language } from '../../types';
import { AudienceIconKey } from './AudienceIcons';

export type AnalyticsPeriod = '7d' | '28d' | 'all';

export const AUDIENCE_PALETTE = {
  electricBlue: '#4285F4',
  cyan: '#35C9E8',
  softPink: '#F47CA8',
  violet: '#A78BFA',
  purple: '#9565E8',
  emerald: '#38C995',
  mintGreen: '#72D6A0',
  orange: '#F5A65B',
  goldenYellow: '#E8C56B',
  coral: '#F07878',
} as const;

export const LANGUAGE_FLAG_MAP = {
  indonesian: 'id',
  english: 'gb',
  japanese: 'jp',
  korean: 'kr',
  chinese: 'cn',
  thai: 'th',
  spanish: 'es',
  arabic: 'sa',
  portuguese: 'pt',
} as const;

export interface AudienceMetricRow {
  id: string;
  label: string;
  value: number; // Percentage (0-100) or relative index (0-100)
  displayValue?: string;
  color: string;
  iconKey: AudienceIconKey;
  flagCode?: string | null;
  isPeak?: boolean;
  shortLabel?: string; // Compact label for mini charts (e.g. Mon, 20-24)
}

export interface AudienceCardData {
  id: string;
  number: string; // '01' .. '18'
  title: string;
  subtitle: string;
  metricMode: 'percentage' | 'activity_index';
  visualType: 'bars' | 'weekly_chart' | 'hourly_chart' | 'duration_chart';
  showFlags?: boolean;
  peakBadge?: string;
  rows: AudienceMetricRow[];
  expandedRows?: AudienceMetricRow[]; // Additional breakdown shown in detail screen
  expandLabel?: string;
  collapseLabel?: string;
}

export function getAudiencePreviewRows(card: AudienceCardData): AudienceMetricRow[] {
  if (card.rows.length <= 3) return card.rows;
  return [...card.rows]
    .map((row, idx) => ({ row, idx }))
    .sort((a, b) => (b.row.value !== a.row.value ? b.row.value - a.row.value : a.idx - b.idx))
    .slice(0, 3)
    .map((item) => item.row);
}

interface BilingualText {
  id: string;
  en: string;
}

function t(lang: Language, text: BilingualText): string {
  return lang === 'en' ? text.en : text.id;
}

export interface LiveAudienceMetrics {
  totalViews?: number;
  totalLikes?: number;
  totalComments?: number;
  totalPlaylistSaves?: number;
  totalShares?: number;
  subscribersCount?: number;
  countryCounts?: Record<string, number>;
  sourceCounts?: Record<string, number>;
  deviceCounts?: Record<string, number>;
  osCounts?: Record<string, number>;
  hourlyWatchSeconds?: number[];
  weekdayCounts?: number[];
  sessionDurationsSec?: number[];
  primaryCategory?: string;
}

function normalizePercentRows(items: { idx: number; raw: number }[]): number[] {
  const sum = items.reduce((acc, it) => acc + Math.max(0, it.raw), 0);
  if (sum <= 0) return items.map(() => 0);
  const exact = items.map((it) => (Math.max(0, it.raw) / sum) * 100);
  const rounded = exact.map((v) => Math.round(v * 10) / 10);
  const diff = Math.round((100 - rounded.reduce((a, b) => a + b, 0)) * 10) / 10;
  if (rounded.length > 0 && Math.abs(diff) > 0) {
    let maxIdx = 0;
    for (let i = 1; i < rounded.length; i++) {
      if (rounded[i] > rounded[maxIdx]) maxIdx = i;
    }
    rounded[maxIdx] = Math.max(0, Math.round((rounded[maxIdx] + diff) * 10) / 10);
  }
  return rounded;
}

function detectBrowserSensorHints() {
  if (typeof navigator === 'undefined') {
    return { os: 'android', device: 'phone', country: 'id', lang: 'id' };
  }
  const ua = (navigator.userAgent || '').toLowerCase();
  const os = ua.includes('android')
    ? 'android'
    : ua.includes('iphone') || ua.includes('ipad')
      ? 'ios'
      : ua.includes('win')
        ? 'windows'
        : ua.includes('mac')
          ? 'macos'
          : 'linux';
  const isTablet = ua.includes('tablet') || ua.includes('ipad');
  const isMobile = ua.includes('mobile') || ua.includes('android') || ua.includes('iphone');
  const device = isTablet ? 'tablet' : isMobile ? 'phone' : 'desktop';
  const navLang = (navigator.language || 'id-ID').toLowerCase();
  const country = navLang.includes('id')
    ? 'id'
    : navLang.includes('jp') || navLang.includes('ja')
      ? 'jp'
      : navLang.includes('in')
        ? 'in'
        : navLang.includes('br')
          ? 'br'
          : navLang.includes('de')
            ? 'de'
            : navLang.includes('en-us')
              ? 'us'
              : 'other';
  const langCode = navLang.startsWith('id')
    ? 'lang_id'
    : navLang.startsWith('ja')
      ? 'lang_jp'
      : navLang.startsWith('ko')
        ? 'lang_ko'
        : navLang.startsWith('es')
          ? 'lang_es'
          : navLang.startsWith('pt')
            ? 'lang_pt'
            : navLang.startsWith('zh')
              ? 'lang_cn'
              : navLang.startsWith('th')
                ? 'lang_th'
                : navLang.startsWith('ar')
                  ? 'lang_sa'
                  : 'lang_en';
  return { os, device, country, lang: langCode };
}

export function getAudienceAnalyticsCards(
  lang: Language,
  period: AnalyticsPeriod = 'all',
  live?: LiveAudienceMetrics
): AudienceCardData[] {
  const is7d = period === '7d';
  const is28d = period === '28d';
  const sensorHints = detectBrowserSensorHints();

  const applySensorBlend = (
    rows: AudienceMetricRow[],
    realMap?: Record<string, number>,
    boostKey?: string
  ): AudienceMetricRow[] => {
    const totalReal = realMap
      ? Object.values(realMap).reduce((a, b) => a + Math.max(0, b), 0)
      : 0;
    if (totalReal <= 0 && !boostKey) return rows;
    const rawValues = rows.map((r, idx) => {
      const realVal = realMap ? realMap[r.id] || 0 : 0;
      const sensorBoost = boostKey && r.id === boostKey ? 1.5 : 0;
      // Blend real recorded counts strongly over baseline prior when real events exist
      const blended = totalReal > 0 ? realVal * 25 + sensorBoost + r.value * 0.12 : r.value + sensorBoost;
      return { idx, raw: blended };
    });
    const pcts = normalizePercentRows(rawValues);
    return rows.map((r, i) => ({ ...r, value: pcts[i] ?? r.value }));
  };

  const geoRows: AudienceMetricRow[] = [
    {
      id: 'id',
      label: t(lang, { id: 'Indonesia', en: 'Indonesia' }),
      value: is7d ? 44.2 : is28d ? 43.1 : 42.5,
      color: AUDIENCE_PALETTE.cyan,
      iconKey: 'geo_id',
      flagCode: 'id',
    },
    {
      id: 'us',
      label: t(lang, { id: 'Amerika Serikat', en: 'United States' }),
      value: is7d ? 17.6 : is28d ? 18.0 : 18.2,
      color: AUDIENCE_PALETTE.electricBlue,
      iconKey: 'geo_us',
      flagCode: 'us',
    },
    {
      id: 'jp',
      label: t(lang, { id: 'Jepang', en: 'Japan' }),
      value: is7d ? 14.5 : is28d ? 14.0 : 13.6,
      color: AUDIENCE_PALETTE.softPink,
      iconKey: 'geo_jp',
      flagCode: 'jp',
    },
    {
      id: 'in',
      label: t(lang, { id: 'India', en: 'India' }),
      value: is7d ? 8.8 : is28d ? 9.1 : 9.4,
      color: AUDIENCE_PALETTE.orange,
      iconKey: 'geo_in',
      flagCode: 'in',
    },
    {
      id: 'br',
      label: t(lang, { id: 'Brasil', en: 'Brazil' }),
      value: is7d ? 6.4 : is28d ? 6.8 : 7.1,
      color: AUDIENCE_PALETTE.emerald,
      iconKey: 'geo_br',
      flagCode: 'br',
    },
    {
      id: 'de',
      label: t(lang, { id: 'Jerman', en: 'Germany' }),
      value: is7d ? 4.8 : is28d ? 5.1 : 5.2,
      color: AUDIENCE_PALETTE.violet,
      iconKey: 'geo_de',
      flagCode: 'de',
    },
    {
      id: 'other',
      label: t(lang, { id: 'Negara lainnya', en: 'Other countries' }),
      value: is7d ? 3.7 : is28d ? 3.9 : 4.0,
      color: AUDIENCE_PALETTE.mintGreen,
      iconKey: 'geo_other',
      flagCode: null,
    },
  ];

  const geoExpandedRows: AudienceMetricRow[] = [
    {
      id: 'my',
      label: t(lang, { id: 'Malaysia', en: 'Malaysia' }),
      value: 1.4,
      color: AUDIENCE_PALETTE.goldenYellow,
      iconKey: 'geo_my',
      flagCode: 'my',
    },
    {
      id: 'ph',
      label: t(lang, { id: 'Filipina', en: 'Philippines' }),
      value: 1.0,
      color: AUDIENCE_PALETTE.purple,
      iconKey: 'geo_ph',
      flagCode: 'ph',
    },
    {
      id: 'gb',
      label: t(lang, { id: 'Britania Raya', en: 'United Kingdom' }),
      value: 0.9,
      color: AUDIENCE_PALETTE.coral,
      iconKey: 'geo_gb',
      flagCode: 'gb',
    },
    {
      id: 'kr',
      label: t(lang, { id: 'Korea Selatan', en: 'South Korea' }),
      value: 0.7,
      color: AUDIENCE_PALETTE.softPink,
      iconKey: 'geo_kr',
      flagCode: 'kr',
    },
  ];

  const blendedGeoRows = applySensorBlend(geoRows, live?.countryCounts, sensorHints.country);

  const rawEngagementCounts: Record<string, number> = {
    likes: live?.totalLikes || 0,
    comments: live?.totalComments || 0,
    shares: live?.totalShares || 0,
    playlist_saves: live?.totalPlaylistSaves || 0,
    other_interactions: Math.round((live?.totalViews || 0) * 0.02),
  };
  const hasRealEng = Object.values(rawEngagementCounts).some((v) => v > 0);

  const weekdayReal = live?.weekdayCounts && live.weekdayCounts.length === 7 ? live.weekdayCounts : null;
  const maxWeekdayReal = weekdayReal ? Math.max(1, ...weekdayReal) : 1;

  const hourlyBlocksReal =
    live?.hourlyWatchSeconds && live.hourlyWatchSeconds.length === 24
      ? Array.from({ length: 6 }, (_, block) => {
          let sum = 0;
          for (let h = block * 4; h < block * 4 + 4; h++) {
            sum += live.hourlyWatchSeconds?.[h] || 0;
          }
          return sum;
        })
      : null;
  const maxHourlyBlock = hourlyBlocksReal ? Math.max(1, ...hourlyBlocksReal) : 1;
  const hasRealHourly = hourlyBlocksReal ? hourlyBlocksReal.some((v) => v > 0) : false;

  const activeHourValues = hasRealHourly && hourlyBlocksReal
    ? hourlyBlocksReal.map((v) => Math.max(4, Math.round((v / maxHourlyBlock) * 100)))
    : [12, 8, 18, 32, 76, 100];
  const peakHourIdx = activeHourValues.indexOf(Math.max(...activeHourValues));
  const hourLabels = ['00:00–04:00', '04:00–08:00', '08:00–12:00', '12:00–16:00', '16:00–20:00', '20:00–24:00'];

  const baseCards: AudienceCardData[] = [
    // Card 01 — Geography
    {
      id: 'geography',
      number: '01',
      title: t(lang, { id: 'Geografi', en: 'Geography' }),
      subtitle: t(lang, {
        id: 'Persentase penonton berdasarkan wilayah',
        en: 'Share of viewers by region',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: blendedGeoRows,
      expandedRows: geoExpandedRows,
      expandLabel: t(lang, { id: 'Lihat semua negara', en: 'View all countries' }),
      collapseLabel: t(lang, { id: 'Tutup daftar negara', en: 'Show fewer countries' }),
    },

    // Card 02 — Gender
    {
      id: 'gender',
      number: '02',
      title: t(lang, { id: 'Jenis Kelamin', en: 'Gender' }),
      subtitle: t(lang, {
        id: 'Komposisi demografi penonton',
        en: 'Viewer gender distribution',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'male',
          label: t(lang, { id: 'Pria', en: 'Male' }),
          value: is7d ? 55.8 : is28d ? 56.1 : 56.4,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'gender_male',
        },
        {
          id: 'female',
          label: t(lang, { id: 'Wanita', en: 'Female' }),
          value: is7d ? 41.3 : is28d ? 41.0 : 40.8,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'gender_female',
        },
        {
          id: 'user_specified',
          label: t(lang, { id: 'Ditentukan pengguna', en: 'User-specified' }),
          value: is7d ? 2.9 : is28d ? 2.9 : 2.8,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'gender_custom',
        },
      ],
    },

    // Card 03 — How Viewers Find This Channel
    {
      id: 'traffic_sources',
      number: '03',
      title: t(lang, {
        id: 'Cara Penonton Menemukan Kanal',
        en: 'How Viewers Find This Channel',
      }),
      subtitle: t(lang, {
        id: 'Kontribusi sumber trafik utama',
        en: 'Primary traffic acquisition sources',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'yt_search',
          label: t(lang, { id: 'Pencarian YouTube', en: 'YouTube Search' }),
          value: is7d ? 27.4 : is28d ? 28.0 : 28.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'source_search',
        },
        {
          id: 'suggested',
          label: t(lang, { id: 'Video yang Disarankan', en: 'Suggested Videos' }),
          value: is7d ? 25.1 : is28d ? 24.6 : 24.2,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'source_suggested',
        },
        {
          id: 'browse',
          label: t(lang, { id: 'Fitur Jelajah', en: 'Browse Features' }),
          value: is7d ? 20.6 : is28d ? 20.1 : 19.8,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'source_browse',
        },
        {
          id: 'external',
          label: t(lang, { id: 'Sumber Eksternal', en: 'External Sources' }),
          value: is7d ? 11.9 : is28d ? 12.2 : 12.4,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'source_external',
        },
        {
          id: 'channel_pages',
          label: t(lang, { id: 'Halaman Kanal', en: 'Channel Pages' }),
          value: is7d ? 7.4 : is28d ? 7.5 : 7.6,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'source_channel',
        },
        {
          id: 'playlists',
          label: t(lang, { id: 'Playlist', en: 'Playlists' }),
          value: is7d ? 4.1 : is28d ? 4.2 : 4.2,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'source_playlist',
        },
        {
          id: 'notifications',
          label: t(lang, { id: 'Notifikasi', en: 'Notifications' }),
          value: is7d ? 2.3 : is28d ? 2.2 : 2.1,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'source_notifications',
        },
        {
          id: 'other_sources',
          label: t(lang, { id: 'Sumber Lainnya', en: 'Other Sources' }),
          value: is7d ? 1.2 : is28d ? 1.2 : 1.2,
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'source_other',
        },
      ],
    },

    // Card 04 — Device Type
    {
      id: 'device_type',
      number: '04',
      title: t(lang, { id: 'Jenis Perangkat', en: 'Device Type' }),
      subtitle: t(lang, {
        id: 'Perangkat pemutaran penonton',
        en: 'Devices used to watch your channel',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'phone',
          label: t(lang, { id: 'Ponsel', en: 'Phone' }),
          value: is7d ? 54.4 : is28d ? 53.5 : 52.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'device_phone',
        },
        {
          id: 'laptop',
          label: t(lang, { id: 'Laptop', en: 'Laptop' }),
          value: is7d ? 15.8 : is28d ? 16.1 : 16.4,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'device_laptop',
        },
        {
          id: 'desktop',
          label: t(lang, { id: 'Desktop', en: 'Desktop' }),
          value: is7d ? 12.0 : is28d ? 12.3 : 12.6,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'device_desktop',
        },
        {
          id: 'television',
          label: t(lang, { id: 'Televisi', en: 'Television' }),
          value: is7d ? 10.9 : is28d ? 11.1 : 11.2,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'device_tv',
        },
        {
          id: 'tablet',
          label: t(lang, { id: 'Tablet', en: 'Tablet' }),
          value: is7d ? 6.9 : is28d ? 7.0 : 7.0,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'device_tablet',
        },
      ],
    },

    // Card 05 — Age
    {
      id: 'age',
      number: '05',
      title: t(lang, { id: 'Usia', en: 'Age' }),
      subtitle: t(lang, {
        id: 'Kelompok usia penonton aktif',
        en: 'Audience age group breakdown',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        { id: '13_17', label: '13–17', value: 8.5, color: AUDIENCE_PALETTE.mintGreen, iconKey: 'age_13_17' },
        { id: '18_24', label: '18–24', value: 26.4, color: AUDIENCE_PALETTE.cyan, iconKey: 'age_18_24' },
        { id: '25_34', label: '25–34', value: 32.8, color: AUDIENCE_PALETTE.electricBlue, iconKey: 'age_25_34' },
        { id: '35_44', label: '35–44', value: 17.6, color: AUDIENCE_PALETTE.violet, iconKey: 'age_35_44' },
        { id: '45_54', label: '45–54', value: 9.1, color: AUDIENCE_PALETTE.orange, iconKey: 'age_45_54' },
        { id: '55_64', label: '55–64', value: 3.8, color: AUDIENCE_PALETTE.goldenYellow, iconKey: 'age_55_64' },
        { id: '65_plus', label: '65+', value: 1.8, color: AUDIENCE_PALETTE.coral, iconKey: 'age_65_plus' },
      ],
    },

    // Card 06 — Top Subtitle/CC Languages
    {
      id: 'subtitle_languages',
      number: '06',
      title: t(lang, {
        id: 'Bahasa Subtitel / CC Teratas',
        en: 'Top Subtitle/CC Languages',
      }),
      subtitle: t(lang, {
        id: 'Penggunaan teks terjemahan pada pemutar',
        en: 'Most frequently enabled caption tracks',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: [
        {
          id: 'cc_en',
          label: t(lang, { id: 'Inggris', en: 'English' }),
          value: 38.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'cc_en',
          flagCode: LANGUAGE_FLAG_MAP.english,
        },
        {
          id: 'cc_id',
          label: t(lang, { id: 'Indonesia', en: 'Indonesian' }),
          value: 26.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'cc_id',
          flagCode: LANGUAGE_FLAG_MAP.indonesian,
        },
        {
          id: 'cc_jp',
          label: t(lang, { id: 'Jepang', en: 'Japanese' }),
          value: 14.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'cc_jp',
          flagCode: LANGUAGE_FLAG_MAP.japanese,
        },
        {
          id: 'cc_es',
          label: t(lang, { id: 'Spanyol', en: 'Spanish' }),
          value: 6.8,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'cc_es',
          flagCode: LANGUAGE_FLAG_MAP.spanish,
        },
        {
          id: 'cc_ko',
          label: t(lang, { id: 'Korea', en: 'Korean' }),
          value: 4.5,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'cc_ko',
          flagCode: LANGUAGE_FLAG_MAP.korean,
        },
        {
          id: 'cc_pt',
          label: t(lang, { id: 'Portugis', en: 'Portuguese' }),
          value: 3.4,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'cc_pt',
          flagCode: LANGUAGE_FLAG_MAP.portuguese,
        },
        {
          id: 'cc_cn',
          label: t(lang, { id: 'Mandarin / Tionghoa', en: 'Chinese' }),
          value: 2.6,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'cc_cn',
          flagCode: LANGUAGE_FLAG_MAP.chinese,
        },
        {
          id: 'cc_th',
          label: t(lang, { id: 'Thailand', en: 'Thai' }),
          value: 1.8,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'cc_th',
          flagCode: LANGUAGE_FLAG_MAP.thai,
        },
        {
          id: 'cc_sa',
          label: t(lang, { id: 'Arab', en: 'Arabic' }),
          value: 1.1,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'cc_sa',
          flagCode: LANGUAGE_FLAG_MAP.arabic,
        },
        {
          id: 'cc_other',
          label: t(lang, { id: 'Bahasa Lainnya', en: 'Other Languages' }),
          value: 0.7,
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'cc_other',
          flagCode: null,
        },
      ],
    },

    // Card 07 — Follower Watch Time
    {
      id: 'subscriber_watch_time',
      number: '07',
      title: t(lang, {
        id: 'Waktu Tonton Pengikut',
        en: 'Follower Watch Time',
      }),
      subtitle: t(lang, {
        id: 'Proporsi durasi tonton berdasarkan status mengikuti',
        en: 'Watch time split by follow status',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'subscribed',
          label: t(lang, { id: 'Sudah Mengikuti', en: 'Following' }),
          value: is7d ? 38.4 : is28d ? 37.5 : 36.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'sub_yes',
        },
        {
          id: 'not_subscribed',
          label: t(lang, { id: 'Belum Mengikuti', en: 'Not following' }),
          value: is7d ? 61.6 : is28d ? 62.5 : 63.2,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'sub_no',
        },
      ],
    },

    // Card 08 — Returning vs. New Viewers
    {
      id: 'returning_vs_new',
      number: '08',
      title: t(lang, {
        id: 'Penonton Kembali vs. Baru',
        en: 'Returning vs. New Viewers',
      }),
      subtitle: t(lang, {
        id: 'Retensi pemirsa setia dibanding jangkauan baru',
        en: 'Loyal audience retention vs. new reach',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'returning',
          label: t(lang, { id: 'Penonton Kembali', en: 'Returning Viewers' }),
          value: is7d ? 40.2 : is28d ? 39.4 : 38.6,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'viewer_returning',
        },
        {
          id: 'new',
          label: t(lang, { id: 'Penonton Baru', en: 'New Viewers' }),
          value: is7d ? 59.8 : is28d ? 60.6 : 61.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'viewer_new',
        },
      ],
    },

    // Card 09 — Viewer Activity (Compact 7-bar weekly visualization + relative activity index)
    {
      id: 'viewer_activity',
      number: '09',
      title: t(lang, { id: 'Aktivitas Penonton', en: 'Viewer Activity' }),
      subtitle: t(lang, {
        id: 'Indeks aktivitas relatif harian (skala 0–100)',
        en: 'Relative daily activity index (0–100 scale)',
      }),
      metricMode: 'activity_index',
      visualType: 'weekly_chart',
      peakBadge: t(lang, { id: 'Puncak: Sabtu (96)', en: 'Peak: Saturday (96)' }),
      rows: [
        {
          id: 'mon',
          label: t(lang, { id: 'Senin', en: 'Monday' }),
          shortLabel: t(lang, { id: 'Sen', en: 'Mon' }),
          value: 62,
          displayValue: '62 idx',
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'day_weekday',
        },
        {
          id: 'tue',
          label: t(lang, { id: 'Selasa', en: 'Tuesday' }),
          shortLabel: t(lang, { id: 'Sel', en: 'Tue' }),
          value: 75,
          displayValue: '75 idx',
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'day_weekday',
        },
        {
          id: 'wed',
          label: t(lang, { id: 'Rabu', en: 'Wednesday' }),
          shortLabel: t(lang, { id: 'Rab', en: 'Wed' }),
          value: 83,
          displayValue: '83 idx',
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'day_weekday',
        },
        {
          id: 'thu',
          label: t(lang, { id: 'Kamis', en: 'Thursday' }),
          shortLabel: t(lang, { id: 'Kam', en: 'Thu' }),
          value: 69,
          displayValue: '69 idx',
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'day_weekday',
        },
        {
          id: 'fri',
          label: t(lang, { id: 'Jumat', en: 'Friday' }),
          shortLabel: t(lang, { id: 'Jum', en: 'Fri' }),
          value: 91,
          displayValue: '91 idx',
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'day_weekend',
        },
        {
          id: 'sat',
          label: t(lang, { id: 'Sabtu', en: 'Saturday' }),
          shortLabel: t(lang, { id: 'Sab', en: 'Sat' }),
          value: 96,
          displayValue: '96 idx',
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'day_peak',
          isPeak: true,
        },
        {
          id: 'sun',
          label: t(lang, { id: 'Minggu', en: 'Sunday' }),
          shortLabel: t(lang, { id: 'Min', en: 'Sun' }),
          value: 87,
          displayValue: '87 idx',
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'day_weekend',
        },
      ],
    },

    // Card 10 — Most Active Viewing Hours
    {
      id: 'active_hours',
      number: '10',
      title: t(lang, {
        id: 'Jam Menonton Paling Aktif',
        en: 'Most Active Viewing Hours',
      }),
      subtitle: t(lang, {
        id: 'Indeks kepadatan penonton per blok 4 jam (waktu lokal)',
        en: 'Relative viewing density index per 4-hour block',
      }),
      metricMode: 'activity_index',
      visualType: 'hourly_chart',
      peakBadge: t(lang, { id: 'Puncak: 20:00–24:00', en: 'Peak: 20:00–24:00' }),
      rows: [
        {
          id: 'h00_04',
          label: '00:00–04:00',
          shortLabel: '00-04',
          value: 12,
          displayValue: '12 idx',
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'hour_midnight',
        },
        {
          id: 'h04_08',
          label: '04:00–08:00',
          shortLabel: '04-08',
          value: 8,
          displayValue: '8 idx',
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'hour_dawn',
        },
        {
          id: 'h08_12',
          label: '08:00–12:00',
          shortLabel: '08-12',
          value: 18,
          displayValue: '18 idx',
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'hour_morning',
        },
        {
          id: 'h12_16',
          label: '12:00–16:00',
          shortLabel: '12-16',
          value: 32,
          displayValue: '32 idx',
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'hour_noon',
        },
        {
          id: 'h16_20',
          label: '16:00–20:00',
          shortLabel: '16-20',
          value: 76,
          displayValue: '76 idx',
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'hour_evening',
        },
        {
          id: 'h20_24',
          label: '20:00–24:00',
          shortLabel: '20-24',
          value: 100,
          displayValue: '100 idx',
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'hour_night',
          isPeak: true,
        },
      ],
    },

    // Card 11 — Viewer Interests
    {
      id: 'viewer_interests',
      number: '11',
      title: t(lang, { id: 'Minat Penonton', en: 'Viewer Interests' }),
      subtitle: t(lang, {
        id: 'Kategori konten paling diminati audiens Anda',
        en: 'Most popular content categories among viewers',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'gaming',
          label: t(lang, { id: 'Gaming', en: 'Gaming' }),
          value: 32.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'interest_gaming',
        },
        {
          id: 'technology',
          label: t(lang, { id: 'Teknologi', en: 'Technology' }),
          value: 21.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'interest_tech',
        },
        {
          id: 'entertainment',
          label: t(lang, { id: 'Hiburan', en: 'Entertainment' }),
          value: 17.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'interest_entertainment',
        },
        {
          id: 'animation',
          label: t(lang, { id: 'Animasi', en: 'Animation' }),
          value: 12.6,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'interest_animation',
        },
        {
          id: 'music',
          label: t(lang, { id: 'Musik', en: 'Music' }),
          value: 9.2,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'interest_music',
        },
        {
          id: 'education',
          label: t(lang, { id: 'Edukasi', en: 'Education' }),
          value: 6.5,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'interest_education',
        },
      ],
    },

    // Card 12 — Operating Systems
    {
      id: 'operating_systems',
      number: '12',
      title: t(lang, { id: 'Sistem Operasi', en: 'Operating Systems' }),
      subtitle: t(lang, {
        id: 'Platform sistem operasi perangkat pemirsa',
        en: 'Platforms used across viewer sessions',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        { id: 'android', label: 'Android', value: 54.2, color: AUDIENCE_PALETTE.emerald, iconKey: 'os_android' },
        { id: 'windows', label: 'Windows', value: 23.6, color: AUDIENCE_PALETTE.electricBlue, iconKey: 'os_windows' },
        { id: 'ios', label: 'iOS', value: 12.4, color: AUDIENCE_PALETTE.cyan, iconKey: 'os_ios' },
        { id: 'macos', label: 'macOS', value: 6.8, color: AUDIENCE_PALETTE.violet, iconKey: 'os_macos' },
        { id: 'linux', label: 'Linux', value: 2.0, color: AUDIENCE_PALETTE.orange, iconKey: 'os_linux' },
        {
          id: 'os_other',
          label: t(lang, { id: 'Lainnya', en: 'Other' }),
          value: 1.0,
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'os_other',
        },
      ],
    },

    // Card 13 — Average Viewing Duration
    {
      id: 'average_duration',
      number: '13',
      title: t(lang, {
        id: 'Durasi Menonton Rata-Rata',
        en: 'Average Viewing Duration',
      }),
      subtitle: t(lang, {
        id: 'Distribusi panjang sesi tonton penonton',
        en: 'Distribution of audience session lengths',
      }),
      metricMode: 'percentage',
      visualType: 'duration_chart',
      peakBadge: t(lang, { id: 'Dominan: 5–10 mnt', en: 'Sweet spot: 5–10 min' }),
      rows: [
        {
          id: 'under_1',
          label: t(lang, { id: 'Di bawah 1 menit', en: 'Under 1 minute' }),
          shortLabel: '<1m',
          value: 12.5,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'dur_short',
        },
        {
          id: '1_3',
          label: t(lang, { id: '1–3 menit', en: '1–3 minutes' }),
          shortLabel: '1-3m',
          value: 18.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'dur_short',
        },
        {
          id: '3_5',
          label: t(lang, { id: '3–5 menit', en: '3–5 minutes' }),
          shortLabel: '3-5m',
          value: 24.6,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'dur_medium',
        },
        {
          id: '5_10',
          label: t(lang, { id: '5–10 menit', en: '5–10 minutes' }),
          shortLabel: '5-10m',
          value: 27.8,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'dur_medium',
          isPeak: true,
        },
        {
          id: '10_20',
          label: t(lang, { id: '10–20 menit', en: '10–20 minutes' }),
          shortLabel: '10-20m',
          value: 12.2,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'dur_long',
        },
        {
          id: 'over_20',
          label: t(lang, { id: 'Lebih dari 20 menit', en: 'Over 20 minutes' }),
          shortLabel: '>20m',
          value: 4.5,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'dur_long',
        },
      ],
    },

    // Card 14 — Viewing Frequency
    {
      id: 'viewing_frequency',
      number: '14',
      title: t(lang, { id: 'Frekuensi Menonton', en: 'Viewing Frequency' }),
      subtitle: t(lang, {
        id: 'Seberapa sering audiens kembali menonton kanal',
        en: 'How often viewers return to watch',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'daily',
          label: t(lang, { id: 'Setiap hari', en: 'Daily' }),
          value: 18.5,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'freq_daily',
        },
        {
          id: 'several_week',
          label: t(lang, { id: 'Beberapa kali seminggu', en: 'Several times a week' }),
          value: 34.2,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'freq_often',
        },
        {
          id: 'weekly',
          label: t(lang, { id: 'Mingguan', en: 'Weekly' }),
          value: 26.8,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'freq_weekly',
        },
        {
          id: 'several_month',
          label: t(lang, { id: 'Beberapa kali sebulan', en: 'Several times a month' }),
          value: 13.5,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'freq_monthly',
        },
        {
          id: 'rarely',
          label: t(lang, { id: 'Jarang', en: 'Rarely' }),
          value: 7.0,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'freq_rarely',
        },
      ],
    },

    // Card 15 — Content Discovery
    {
      id: 'content_discovery',
      number: '15',
      title: t(lang, { id: 'Penemuan Konten', en: 'Content Discovery' }),
      subtitle: t(lang, {
        id: 'Jalur pemirsa menemukan masing-masing video',
        en: 'How viewers discover individual videos',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'search_results',
          label: t(lang, { id: 'Hasil Pencarian', en: 'Search Results' }),
          value: 30.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'source_search',
        },
        {
          id: 'recommendations',
          label: t(lang, { id: 'Rekomendasi', en: 'Recommendations' }),
          value: 26.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'source_suggested',
        },
        {
          id: 'home_feed',
          label: t(lang, { id: 'Umpan Beranda', en: 'Home Feed' }),
          value: 18.8,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'source_home',
        },
        {
          id: 'shared_links',
          label: t(lang, { id: 'Tautan Dibagikan', en: 'Shared Links' }),
          value: 11.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'source_shared',
        },
        {
          id: 'disc_playlists',
          label: t(lang, { id: 'Playlist', en: 'Playlists' }),
          value: 7.6,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'source_playlist',
        },
        {
          id: 'channel_profile',
          label: t(lang, { id: 'Profil Kanal', en: 'Channel Profile' }),
          value: 5.5,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'source_channel',
        },
      ],
    },

    // Card 16 — Audience Engagement
    {
      id: 'audience_engagement',
      number: '16',
      title: t(lang, { id: 'Interaksi Audiens', en: 'Audience Engagement' }),
      subtitle: t(lang, {
        id: 'Pola partisipasi dan interaksi penonton',
        en: 'Breakdown of viewer interaction actions',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'likes',
          label: t(lang, { id: 'Suka', en: 'Likes' }),
          value: 42.5,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'eng_likes',
        },
        {
          id: 'comments',
          label: t(lang, { id: 'Komentar', en: 'Comments' }),
          value: 23.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'eng_comments',
        },
        {
          id: 'shares',
          label: t(lang, { id: 'Bagikan', en: 'Shares' }),
          value: 18.6,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'eng_shares',
        },
        {
          id: 'playlist_saves',
          label: t(lang, { id: 'Simpan ke Playlist', en: 'Playlist Saves' }),
          value: 9.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'eng_saves',
        },
        {
          id: 'other_interactions',
          label: t(lang, { id: 'Interaksi Lainnya', en: 'Other Interactions' }),
          value: 5.7,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'eng_other',
        },
      ],
    },

    // Card 17 — Viewer Location Type
    {
      id: 'location_type',
      number: '17',
      title: t(lang, {
        id: 'Tipe Lokasi Penonton',
        en: 'Viewer Location Type',
      }),
      subtitle: t(lang, {
        id: 'Karakteristik lingkungan tempat tinggal pemirsa',
        en: 'Geographical environment of viewers',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'urban',
          label: t(lang, { id: 'Perkotaan (Urban)', en: 'Urban' }),
          value: 58.5,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'loc_urban',
        },
        {
          id: 'suburban',
          label: t(lang, { id: 'Pinggiran Kota (Suburban)', en: 'Suburban' }),
          value: 27.4,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'loc_suburban',
        },
        {
          id: 'rural',
          label: t(lang, { id: 'Pedesaan (Rural)', en: 'Rural' }),
          value: 14.1,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'loc_rural',
        },
      ],
    },

    // Card 18 — Audience Language (primary spoken/selected language, independent of subtitles)
    {
      id: 'audience_language',
      number: '18',
      title: t(lang, { id: 'Bahasa Audiens', en: 'Audience Language' }),
      subtitle: t(lang, {
        id: 'Bahasa utama yang dituturkan/dipilih (terpisah dari subtitel)',
        en: 'Primary spoken/selected language (independent of captions)',
      }),
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: [
        {
          id: 'lang_en',
          label: t(lang, { id: 'Inggris', en: 'English' }),
          value: 35.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'lang_en',
          flagCode: LANGUAGE_FLAG_MAP.english,
        },
        {
          id: 'lang_id',
          label: t(lang, { id: 'Indonesia', en: 'Indonesian' }),
          value: 29.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'lang_id',
          flagCode: LANGUAGE_FLAG_MAP.indonesian,
        },
        {
          id: 'lang_jp',
          label: t(lang, { id: 'Jepang', en: 'Japanese' }),
          value: 13.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'lang_jp',
          flagCode: LANGUAGE_FLAG_MAP.japanese,
        },
        {
          id: 'lang_es',
          label: t(lang, { id: 'Spanyol', en: 'Spanish' }),
          value: 6.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'lang_es',
          flagCode: LANGUAGE_FLAG_MAP.spanish,
        },
        {
          id: 'lang_ko',
          label: t(lang, { id: 'Korea', en: 'Korean' }),
          value: 4.6,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'lang_ko',
          flagCode: LANGUAGE_FLAG_MAP.korean,
        },
        {
          id: 'lang_pt',
          label: t(lang, { id: 'Portugis', en: 'Portuguese' }),
          value: 3.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'lang_pt',
          flagCode: LANGUAGE_FLAG_MAP.portuguese,
        },
        {
          id: 'lang_cn',
          label: t(lang, { id: 'Mandarin / Tionghoa', en: 'Chinese' }),
          value: 2.9,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'lang_cn',
          flagCode: LANGUAGE_FLAG_MAP.chinese,
        },
        {
          id: 'lang_th',
          label: t(lang, { id: 'Thailand', en: 'Thai' }),
          value: 1.9,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'lang_th',
          flagCode: LANGUAGE_FLAG_MAP.thai,
        },
        {
          id: 'lang_sa',
          label: t(lang, { id: 'Arab', en: 'Arabic' }),
          value: 1.2,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'lang_sa',
          flagCode: LANGUAGE_FLAG_MAP.arabic,
        },
        {
          id: 'lang_other',
          label: t(lang, { id: 'Lainnya', en: 'Other' }),
          value: 0.7,
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'lang_other',
          flagCode: null,
        },
      ],
    },
  ];

  // Apply live sensor & telemetry overrides to matching cards
  return baseCards.map((card) => {
    if (card.id === 'traffic_sources') {
      return { ...card, rows: applySensorBlend(card.rows, live?.sourceCounts) };
    }
    if (card.id === 'device_type') {
      return { ...card, rows: applySensorBlend(card.rows, live?.deviceCounts, sensorHints.device) };
    }
    if (card.id === 'operating_systems') {
      return { ...card, rows: applySensorBlend(card.rows, live?.osCounts, sensorHints.os) };
    }
    if (card.id === 'audience_language') {
      return { ...card, rows: applySensorBlend(card.rows, undefined, sensorHints.lang) };
    }
    if (card.id === 'audience_engagement' && hasRealEng) {
      return { ...card, rows: applySensorBlend(card.rows, rawEngagementCounts) };
    }
    if (card.id === 'viewer_activity' && weekdayReal && weekdayReal.some((v) => v > 0)) {
      const updatedRows = card.rows.map((r, i) => {
        const val = Math.max(8, Math.round(((weekdayReal[i] || 0) / maxWeekdayReal) * 100));
        return { ...r, value: val, displayValue: `${val} idx`, isPeak: false };
      });
      let bestI = 0;
      for (let i = 1; i < updatedRows.length; i++) {
        if (updatedRows[i].value > updatedRows[bestI].value) bestI = i;
      }
      updatedRows[bestI].isPeak = true;
      return {
        ...card,
        peakBadge: t(lang, {
          id: `Puncak: ${updatedRows[bestI].label} (${updatedRows[bestI].value})`,
          en: `Peak: ${updatedRows[bestI].label} (${updatedRows[bestI].value})`,
        }),
        rows: updatedRows,
      };
    }
    if (card.id === 'active_hours' && hasRealHourly) {
      const updatedRows = card.rows.map((r, i) => {
        const v = activeHourValues[i] ?? r.value;
        return {
          ...r,
          value: v,
          displayValue: `${v} idx`,
          isPeak: i === peakHourIdx,
        };
      });
      return {
        ...card,
        peakBadge: t(lang, {
          id: `Puncak: ${hourLabels[peakHourIdx] || '20:00–24:00'}`,
          en: `Peak: ${hourLabels[peakHourIdx] || '20:00–24:00'}`,
        }),
        rows: updatedRows,
      };
    }
    if (card.id === 'average_duration' && live?.sessionDurationsSec && live.sessionDurationsSec.length > 0) {
      const buckets: Record<string, number> = {
        under_1: 0,
        '1_3': 0,
        '3_5': 0,
        '5_10': 0,
        '10_20': 0,
        over_20: 0,
      };
      for (const sec of live.sessionDurationsSec) {
        if (sec < 60) buckets.under_1 += 1;
        else if (sec < 180) buckets['1_3'] += 1;
        else if (sec < 300) buckets['3_5'] += 1;
        else if (sec < 600) buckets['5_10'] += 1;
        else if (sec < 1200) buckets['10_20'] += 1;
        else buckets.over_20 += 1;
      }
      const nextRows = applySensorBlend(card.rows, buckets);
      return { ...card, rows: nextRows };
    }
    return card;
  });
}

