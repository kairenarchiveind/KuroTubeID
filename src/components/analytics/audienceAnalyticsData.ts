import { Language } from '../../types';
import { formatMessage, getLocaleAnalytics } from '../../i18n';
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

// Audience card copy is resolved dynamically per active language via getLocaleAnalytics(lang).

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
  const analytics = getLocaleAnalytics(lang);
  const cards = analytics.cards;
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
      label: cards.geography.rows.id.label,
      value: is7d ? 44.2 : is28d ? 43.1 : 42.5,
      color: AUDIENCE_PALETTE.cyan,
      iconKey: 'geo_id',
      flagCode: 'id',
    },
    {
      id: 'us',
      label: cards.geography.rows.us.label,
      value: is7d ? 17.6 : is28d ? 18.0 : 18.2,
      color: AUDIENCE_PALETTE.electricBlue,
      iconKey: 'geo_us',
      flagCode: 'us',
    },
    {
      id: 'jp',
      label: cards.geography.rows.jp.label,
      value: is7d ? 14.5 : is28d ? 14.0 : 13.6,
      color: AUDIENCE_PALETTE.softPink,
      iconKey: 'geo_jp',
      flagCode: 'jp',
    },
    {
      id: 'in',
      label: cards.geography.rows.in.label,
      value: is7d ? 8.8 : is28d ? 9.1 : 9.4,
      color: AUDIENCE_PALETTE.orange,
      iconKey: 'geo_in',
      flagCode: 'in',
    },
    {
      id: 'br',
      label: cards.geography.rows.br.label,
      value: is7d ? 6.4 : is28d ? 6.8 : 7.1,
      color: AUDIENCE_PALETTE.emerald,
      iconKey: 'geo_br',
      flagCode: 'br',
    },
    {
      id: 'de',
      label: cards.geography.rows.de.label,
      value: is7d ? 4.8 : is28d ? 5.1 : 5.2,
      color: AUDIENCE_PALETTE.violet,
      iconKey: 'geo_de',
      flagCode: 'de',
    },
    {
      id: 'other',
      label: cards.geography.rows.other.label,
      value: is7d ? 3.7 : is28d ? 3.9 : 4.0,
      color: AUDIENCE_PALETTE.mintGreen,
      iconKey: 'geo_other',
      flagCode: null,
    },
  ];

  const geoExpandedRows: AudienceMetricRow[] = [
    {
      id: 'my',
      label: cards.geography.rows.my.label,
      value: 1.4,
      color: AUDIENCE_PALETTE.goldenYellow,
      iconKey: 'geo_my',
      flagCode: 'my',
    },
    {
      id: 'ph',
      label: cards.geography.rows.ph.label,
      value: 1.0,
      color: AUDIENCE_PALETTE.purple,
      iconKey: 'geo_ph',
      flagCode: 'ph',
    },
    {
      id: 'gb',
      label: cards.geography.rows.gb.label,
      value: 0.9,
      color: AUDIENCE_PALETTE.coral,
      iconKey: 'geo_gb',
      flagCode: 'gb',
    },
    {
      id: 'kr',
      label: cards.geography.rows.kr.label,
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
      title: cards.geography.title,
      subtitle: cards.geography.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: blendedGeoRows,
      expandedRows: geoExpandedRows,
      expandLabel: cards.geography.expandLabel,
      collapseLabel: cards.geography.collapseLabel,
    },

    // Card 02 — Gender
    {
      id: 'gender',
      number: '02',
      title: cards.gender.title,
      subtitle: cards.gender.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'male',
          label: cards.gender.rows.male.label,
          value: is7d ? 55.8 : is28d ? 56.1 : 56.4,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'gender_male',
        },
        {
          id: 'female',
          label: cards.gender.rows.female.label,
          value: is7d ? 41.3 : is28d ? 41.0 : 40.8,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'gender_female',
        },
        {
          id: 'user_specified',
          label: cards.gender.rows.user_specified.label,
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
      title: cards.traffic_sources.title,
      subtitle: cards.traffic_sources.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'yt_search',
          label: cards.traffic_sources.rows.yt_search.label,
          value: is7d ? 27.4 : is28d ? 28.0 : 28.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'source_search',
        },
        {
          id: 'suggested',
          label: cards.traffic_sources.rows.suggested.label,
          value: is7d ? 25.1 : is28d ? 24.6 : 24.2,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'source_suggested',
        },
        {
          id: 'browse',
          label: cards.traffic_sources.rows.browse.label,
          value: is7d ? 20.6 : is28d ? 20.1 : 19.8,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'source_browse',
        },
        {
          id: 'external',
          label: cards.traffic_sources.rows.external.label,
          value: is7d ? 11.9 : is28d ? 12.2 : 12.4,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'source_external',
        },
        {
          id: 'channel_pages',
          label: cards.traffic_sources.rows.channel_pages.label,
          value: is7d ? 7.4 : is28d ? 7.5 : 7.6,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'source_channel',
        },
        {
          id: 'playlists',
          label: cards.traffic_sources.rows.playlists.label,
          value: is7d ? 4.1 : is28d ? 4.2 : 4.2,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'source_playlist',
        },
        {
          id: 'notifications',
          label: cards.traffic_sources.rows.notifications.label,
          value: is7d ? 2.3 : is28d ? 2.2 : 2.1,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'source_notifications',
        },
        {
          id: 'other_sources',
          label: cards.traffic_sources.rows.other_sources.label,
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
      title: cards.device_type.title,
      subtitle: cards.device_type.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'phone',
          label: cards.device_type.rows.phone.label,
          value: is7d ? 54.4 : is28d ? 53.5 : 52.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'device_phone',
        },
        {
          id: 'laptop',
          label: cards.device_type.rows.laptop.label,
          value: is7d ? 15.8 : is28d ? 16.1 : 16.4,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'device_laptop',
        },
        {
          id: 'desktop',
          label: cards.device_type.rows.desktop.label,
          value: is7d ? 12.0 : is28d ? 12.3 : 12.6,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'device_desktop',
        },
        {
          id: 'television',
          label: cards.device_type.rows.television.label,
          value: is7d ? 10.9 : is28d ? 11.1 : 11.2,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'device_tv',
        },
        {
          id: 'tablet',
          label: cards.device_type.rows.tablet.label,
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
      title: cards.age.title,
      subtitle: cards.age.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        { id: '13_17', label: cards.age.rows['13_17'].label, value: 8.5, color: AUDIENCE_PALETTE.mintGreen, iconKey: 'age_13_17' },
        { id: '18_24', label: cards.age.rows['18_24'].label, value: 26.4, color: AUDIENCE_PALETTE.cyan, iconKey: 'age_18_24' },
        { id: '25_34', label: cards.age.rows['25_34'].label, value: 32.8, color: AUDIENCE_PALETTE.electricBlue, iconKey: 'age_25_34' },
        { id: '35_44', label: cards.age.rows['35_44'].label, value: 17.6, color: AUDIENCE_PALETTE.violet, iconKey: 'age_35_44' },
        { id: '45_54', label: cards.age.rows['45_54'].label, value: 9.1, color: AUDIENCE_PALETTE.orange, iconKey: 'age_45_54' },
        { id: '55_64', label: cards.age.rows['55_64'].label, value: 3.8, color: AUDIENCE_PALETTE.goldenYellow, iconKey: 'age_55_64' },
        { id: '65_plus', label: cards.age.rows['65_plus'].label, value: 1.8, color: AUDIENCE_PALETTE.coral, iconKey: 'age_65_plus' },
      ],
    },

    // Card 06 — Top Subtitle/CC Languages
    {
      id: 'subtitle_languages',
      number: '06',
      title: cards.subtitle_languages.title,
      subtitle: cards.subtitle_languages.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: [
        {
          id: 'cc_en',
          label: cards.subtitle_languages.rows.cc_en.label,
          value: 38.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'cc_en',
          flagCode: LANGUAGE_FLAG_MAP.english,
        },
        {
          id: 'cc_id',
          label: cards.subtitle_languages.rows.cc_id.label,
          value: 26.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'cc_id',
          flagCode: LANGUAGE_FLAG_MAP.indonesian,
        },
        {
          id: 'cc_jp',
          label: cards.subtitle_languages.rows.cc_ja.label,
          value: 14.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'cc_jp',
          flagCode: LANGUAGE_FLAG_MAP.japanese,
        },
        {
          id: 'cc_es',
          label: cards.subtitle_languages.rows.cc_es.label,
          value: 6.8,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'cc_es',
          flagCode: LANGUAGE_FLAG_MAP.spanish,
        },
        {
          id: 'cc_ko',
          label: cards.subtitle_languages.rows.cc_ko.label,
          value: 4.5,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'cc_ko',
          flagCode: LANGUAGE_FLAG_MAP.korean,
        },
        {
          id: 'cc_pt',
          label: cards.subtitle_languages.rows.cc_pt.label,
          value: 3.4,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'cc_pt',
          flagCode: LANGUAGE_FLAG_MAP.portuguese,
        },
        {
          id: 'cc_cn',
          label: cards.subtitle_languages.rows['cc_zh-Hans'].label,
          value: 2.6,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'cc_cn',
          flagCode: LANGUAGE_FLAG_MAP.chinese,
        },
        {
          id: 'cc_th',
          label: cards.subtitle_languages.rows.cc_th.label,
          value: 1.8,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'cc_th',
          flagCode: LANGUAGE_FLAG_MAP.thai,
        },
        {
          id: 'cc_sa',
          label: cards.subtitle_languages.rows.cc_ar.label,
          value: 1.1,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'cc_sa',
          flagCode: LANGUAGE_FLAG_MAP.arabic,
        },
        {
          id: 'cc_other',
          label: cards.subtitle_languages.rows.cc_other.label,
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
      title: cards.subscriber_watch_time.title,
      subtitle: cards.subscriber_watch_time.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'subscribed',
          label: cards.subscriber_watch_time.rows.subscribed.label,
          value: is7d ? 38.4 : is28d ? 37.5 : 36.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'sub_yes',
        },
        {
          id: 'not_subscribed',
          label: cards.subscriber_watch_time.rows.not_subscribed.label,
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
      title: cards.returning_vs_new.title,
      subtitle: cards.returning_vs_new.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'returning',
          label: cards.returning_vs_new.rows.returning.label,
          value: is7d ? 40.2 : is28d ? 39.4 : 38.6,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'viewer_returning',
        },
        {
          id: 'new',
          label: cards.returning_vs_new.rows.new.label,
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
      title: cards.viewer_activity.title,
      subtitle: cards.viewer_activity.subtitle,
      metricMode: 'activity_index',
      visualType: 'weekly_chart',
      peakBadge: cards.viewer_activity.peakBadge,
      rows: [
        {
          id: 'mon',
          label: cards.viewer_activity.rows.mon.label,
          shortLabel: cards.viewer_activity.rows.mon.shortLabel,
          value: 62,
          displayValue: '62 idx',
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'day_weekday',
        },
        {
          id: 'tue',
          label: cards.viewer_activity.rows.tue.label,
          shortLabel: cards.viewer_activity.rows.tue.shortLabel,
          value: 75,
          displayValue: '75 idx',
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'day_weekday',
        },
        {
          id: 'wed',
          label: cards.viewer_activity.rows.wed.label,
          shortLabel: cards.viewer_activity.rows.wed.shortLabel,
          value: 83,
          displayValue: '83 idx',
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'day_weekday',
        },
        {
          id: 'thu',
          label: cards.viewer_activity.rows.thu.label,
          shortLabel: cards.viewer_activity.rows.thu.shortLabel,
          value: 69,
          displayValue: '69 idx',
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'day_weekday',
        },
        {
          id: 'fri',
          label: cards.viewer_activity.rows.fri.label,
          shortLabel: cards.viewer_activity.rows.fri.shortLabel,
          value: 91,
          displayValue: '91 idx',
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'day_weekend',
        },
        {
          id: 'sat',
          label: cards.viewer_activity.rows.sat.label,
          shortLabel: cards.viewer_activity.rows.sat.shortLabel,
          value: 96,
          displayValue: '96 idx',
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'day_peak',
          isPeak: true,
        },
        {
          id: 'sun',
          label: cards.viewer_activity.rows.sun.label,
          shortLabel: cards.viewer_activity.rows.sun.shortLabel,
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
      title: cards.active_hours.title,
      subtitle: cards.active_hours.subtitle,
      metricMode: 'activity_index',
      visualType: 'hourly_chart',
      peakBadge: cards.active_hours.peakBadge,
      rows: [
        {
          id: 'h00_04',
          label: cards.active_hours.rows.h00_04.label,
          shortLabel: cards.active_hours.rows.h00_04.shortLabel,
          value: 12,
          displayValue: '12 idx',
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'hour_midnight',
        },
        {
          id: 'h04_08',
          label: cards.active_hours.rows.h04_08.label,
          shortLabel: cards.active_hours.rows.h04_08.shortLabel,
          value: 8,
          displayValue: '8 idx',
          color: AUDIENCE_PALETTE.mintGreen,
          iconKey: 'hour_dawn',
        },
        {
          id: 'h08_12',
          label: cards.active_hours.rows.h08_12.label,
          shortLabel: cards.active_hours.rows.h08_12.shortLabel,
          value: 18,
          displayValue: '18 idx',
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'hour_morning',
        },
        {
          id: 'h12_16',
          label: cards.active_hours.rows.h12_16.label,
          shortLabel: cards.active_hours.rows.h12_16.shortLabel,
          value: 32,
          displayValue: '32 idx',
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'hour_noon',
        },
        {
          id: 'h16_20',
          label: cards.active_hours.rows.h16_20.label,
          shortLabel: cards.active_hours.rows.h16_20.shortLabel,
          value: 76,
          displayValue: '76 idx',
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'hour_evening',
        },
        {
          id: 'h20_24',
          label: cards.active_hours.rows.h20_24.label,
          shortLabel: cards.active_hours.rows.h20_24.shortLabel,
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
      title: cards.viewer_interests.title,
      subtitle: cards.viewer_interests.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'gaming',
          label: cards.viewer_interests.rows.gaming.label,
          value: 32.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'interest_gaming',
        },
        {
          id: 'technology',
          label: cards.viewer_interests.rows.technology.label,
          value: 21.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'interest_tech',
        },
        {
          id: 'entertainment',
          label: cards.viewer_interests.rows.entertainment.label,
          value: 17.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'interest_entertainment',
        },
        {
          id: 'animation',
          label: cards.viewer_interests.rows.animation.label,
          value: 12.6,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'interest_animation',
        },
        {
          id: 'music',
          label: cards.viewer_interests.rows.music.label,
          value: 9.2,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'interest_music',
        },
        {
          id: 'education',
          label: cards.viewer_interests.rows.education.label,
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
      title: cards.operating_systems.title,
      subtitle: cards.operating_systems.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        { id: 'android', label: cards.operating_systems.rows.android.label, value: 54.2, color: AUDIENCE_PALETTE.emerald, iconKey: 'os_android' },
        { id: 'windows', label: cards.operating_systems.rows.windows.label, value: 23.6, color: AUDIENCE_PALETTE.electricBlue, iconKey: 'os_windows' },
        { id: 'ios', label: cards.operating_systems.rows.ios.label, value: 12.4, color: AUDIENCE_PALETTE.cyan, iconKey: 'os_ios' },
        { id: 'macos', label: cards.operating_systems.rows.macos.label, value: 6.8, color: AUDIENCE_PALETTE.violet, iconKey: 'os_macos' },
        { id: 'linux', label: cards.operating_systems.rows.linux.label, value: 2.0, color: AUDIENCE_PALETTE.orange, iconKey: 'os_linux' },
        {
          id: 'os_other',
          label: cards.operating_systems.rows.os_other.label,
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
      title: cards.average_duration.title,
      subtitle: cards.average_duration.subtitle,
      metricMode: 'percentage',
      visualType: 'duration_chart',
      peakBadge: cards.average_duration.peakBadge,
      rows: [
        {
          id: 'under_1',
          label: cards.average_duration.rows.under_1.label,
          shortLabel: cards.average_duration.rows.under_1.shortLabel,
          value: 12.5,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'dur_short',
        },
        {
          id: '1_3',
          label: cards.average_duration.rows['1_3'].label,
          shortLabel: cards.average_duration.rows['1_3'].shortLabel,
          value: 18.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'dur_short',
        },
        {
          id: '3_5',
          label: cards.average_duration.rows['3_5'].label,
          shortLabel: cards.average_duration.rows['3_5'].shortLabel,
          value: 24.6,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'dur_medium',
        },
        {
          id: '5_10',
          label: cards.average_duration.rows['5_10'].label,
          shortLabel: cards.average_duration.rows['5_10'].shortLabel,
          value: 27.8,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'dur_medium',
          isPeak: true,
        },
        {
          id: '10_20',
          label: cards.average_duration.rows['10_20'].label,
          shortLabel: cards.average_duration.rows['10_20'].shortLabel,
          value: 12.2,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'dur_long',
        },
        {
          id: 'over_20',
          label: cards.average_duration.rows.over_20.label,
          shortLabel: cards.average_duration.rows.over_20.shortLabel,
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
      title: cards.viewing_frequency.title,
      subtitle: cards.viewing_frequency.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'daily',
          label: cards.viewing_frequency.rows.daily.label,
          value: 18.5,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'freq_daily',
        },
        {
          id: 'several_week',
          label: cards.viewing_frequency.rows.several_week.label,
          value: 34.2,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'freq_often',
        },
        {
          id: 'weekly',
          label: cards.viewing_frequency.rows.weekly.label,
          value: 26.8,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'freq_weekly',
        },
        {
          id: 'several_month',
          label: cards.viewing_frequency.rows.several_month.label,
          value: 13.5,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'freq_monthly',
        },
        {
          id: 'rarely',
          label: cards.viewing_frequency.rows.rarely.label,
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
      title: cards.content_discovery.title,
      subtitle: cards.content_discovery.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'search_results',
          label: cards.content_discovery.rows.search_results.label,
          value: 30.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'source_search',
        },
        {
          id: 'recommendations',
          label: cards.content_discovery.rows.recommendations.label,
          value: 26.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'source_suggested',
        },
        {
          id: 'home_feed',
          label: cards.content_discovery.rows.home_feed.label,
          value: 18.8,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'source_home',
        },
        {
          id: 'shared_links',
          label: cards.content_discovery.rows.shared_links.label,
          value: 11.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'source_shared',
        },
        {
          id: 'disc_playlists',
          label: cards.content_discovery.rows.disc_playlists.label,
          value: 7.6,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'source_playlist',
        },
        {
          id: 'channel_profile',
          label: cards.content_discovery.rows.channel_profile.label,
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
      title: cards.audience_engagement.title,
      subtitle: cards.audience_engagement.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'likes',
          label: cards.audience_engagement.rows.likes.label,
          value: 42.5,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'eng_likes',
        },
        {
          id: 'comments',
          label: cards.audience_engagement.rows.comments.label,
          value: 23.4,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'eng_comments',
        },
        {
          id: 'shares',
          label: cards.audience_engagement.rows.shares.label,
          value: 18.6,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'eng_shares',
        },
        {
          id: 'playlist_saves',
          label: cards.audience_engagement.rows.playlist_saves.label,
          value: 9.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'eng_saves',
        },
        {
          id: 'other_interactions',
          label: cards.audience_engagement.rows.other_interactions.label,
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
      title: cards.location_type.title,
      subtitle: cards.location_type.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      rows: [
        {
          id: 'urban',
          label: cards.location_type.rows.urban.label,
          value: 58.5,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'loc_urban',
        },
        {
          id: 'suburban',
          label: cards.location_type.rows.suburban.label,
          value: 27.4,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'loc_suburban',
        },
        {
          id: 'rural',
          label: cards.location_type.rows.rural.label,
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
      title: cards.audience_language.title,
      subtitle: cards.audience_language.subtitle,
      metricMode: 'percentage',
      visualType: 'bars',
      showFlags: true,
      rows: [
        {
          id: 'lang_en',
          label: cards.audience_language.rows.lang_en.label,
          value: 35.5,
          color: AUDIENCE_PALETTE.electricBlue,
          iconKey: 'lang_en',
          flagCode: LANGUAGE_FLAG_MAP.english,
        },
        {
          id: 'lang_id',
          label: cards.audience_language.rows.lang_id.label,
          value: 29.8,
          color: AUDIENCE_PALETTE.cyan,
          iconKey: 'lang_id',
          flagCode: LANGUAGE_FLAG_MAP.indonesian,
        },
        {
          id: 'lang_jp',
          label: cards.audience_language.rows.lang_ja.label,
          value: 13.2,
          color: AUDIENCE_PALETTE.softPink,
          iconKey: 'lang_jp',
          flagCode: LANGUAGE_FLAG_MAP.japanese,
        },
        {
          id: 'lang_es',
          label: cards.audience_language.rows.lang_es.label,
          value: 6.4,
          color: AUDIENCE_PALETTE.orange,
          iconKey: 'lang_es',
          flagCode: LANGUAGE_FLAG_MAP.spanish,
        },
        {
          id: 'lang_ko',
          label: cards.audience_language.rows.lang_ko.label,
          value: 4.6,
          color: AUDIENCE_PALETTE.violet,
          iconKey: 'lang_ko',
          flagCode: LANGUAGE_FLAG_MAP.korean,
        },
        {
          id: 'lang_pt',
          label: cards.audience_language.rows.lang_pt.label,
          value: 3.8,
          color: AUDIENCE_PALETTE.emerald,
          iconKey: 'lang_pt',
          flagCode: LANGUAGE_FLAG_MAP.portuguese,
        },
        {
          id: 'lang_cn',
          label: cards.audience_language.rows['lang_zh-Hans'].label,
          value: 2.9,
          color: AUDIENCE_PALETTE.coral,
          iconKey: 'lang_cn',
          flagCode: LANGUAGE_FLAG_MAP.chinese,
        },
        {
          id: 'lang_th',
          label: cards.audience_language.rows.lang_th.label,
          value: 1.9,
          color: AUDIENCE_PALETTE.goldenYellow,
          iconKey: 'lang_th',
          flagCode: LANGUAGE_FLAG_MAP.thai,
        },
        {
          id: 'lang_sa',
          label: cards.audience_language.rows.lang_ar.label,
          value: 1.2,
          color: AUDIENCE_PALETTE.purple,
          iconKey: 'lang_sa',
          flagCode: LANGUAGE_FLAG_MAP.arabic,
        },
        {
          id: 'lang_other',
          label: cards.audience_language.rows.lang_other.label,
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
        peakBadge: formatMessage(analytics.peakActivityBadgeTemplate, {
          label: updatedRows[bestI].label,
          value: updatedRows[bestI].value,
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
        peakBadge: formatMessage(analytics.peakHourBadgeTemplate, {
          range: hourLabels[peakHourIdx] || cards.active_hours.rows.h20_24.label,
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

