import { en, enDynamic, enNative, enPhrases, enSeed } from './locales/en';
import {
  DEFAULT_LANGUAGE,
  LOCALE_BUNDLES,
  SUPPORTED_LANGUAGES,
  SUPPORTED_LANGUAGE_CODES,
  getLanguageMeta,
  getLocaleAnalytics,
  getLocaleBundle,
  getLocaleCatalogs,
  getLocaleDynamic,
  getLocaleHelpTopics,
  getLocaleIntlTag,
  getLocaleLegal,
  getLocaleMain,
  getLocaleNative,
  getLocalePhrases,
  getLocaleSeed,
  getLocaleServices,
  getLocaleSettingsSchema,
  getLocaleUi,
  getLocaleVideos,
  getLocaleZones,
  isSupportedLanguage,
  isRtlLanguage,
  normalizeLanguage,
  type LanguageOptionMeta,
  type LocaleBundle,
} from './localeRegistry';
import {
  EN_DYNAMIC_GETTERS,
  EN_PHRASE_GETTERS,
  formatMessage,
  getMissingEnPhrases,
  hasEnPhrase,
  resolveEnDynamic,
  resolveEnPhrase,
  resolveLocalizedDynamic,
  resolveLocalizedPhrase,
} from './phraseIndex';
import { getActiveLanguage, lt, ltf } from './langHelper';
import { Language, NotificationItem } from '../types';
import { useAppStore } from '../store/useAppStore';

export {
  enNative,
  enSeed,
  enDynamic,
  enPhrases,
  EN_PHRASE_GETTERS,
  EN_DYNAMIC_GETTERS,
  resolveEnPhrase,
  resolveEnDynamic,
  resolveLocalizedPhrase,
  resolveLocalizedDynamic,
  formatMessage,
  hasEnPhrase,
  getMissingEnPhrases,
  getActiveLanguage,
  lt,
  ltf,
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  SUPPORTED_LANGUAGE_CODES,
  LOCALE_BUNDLES,
  isSupportedLanguage,
  isRtlLanguage,
  normalizeLanguage,
  getLanguageMeta,
  getLocaleBundle,
  getLocaleMain,
  getLocaleNative,
  getLocaleVideos,
  getLocaleLegal,
  getLocaleZones,
  getLocaleSettingsSchema,
  getLocaleHelpTopics,
  getLocaleCatalogs,
  getLocaleServices,
  getLocaleAnalytics,
  getLocaleUi,
  getLocaleSeed,
  getLocaleDynamic,
  getLocalePhrases,
  getLocaleIntlTag,
  type LanguageOptionMeta,
  type LocaleBundle,
};

export type FormatParams = Record<string, string | number | boolean | null | undefined>;

export const translations: Record<Language, LocaleBundle['main']> = Object.fromEntries(
  SUPPORTED_LANGUAGE_CODES.map((code) => [code, LOCALE_BUNDLES[code].main])
) as Record<Language, LocaleBundle['main']>;

export function getTranslation(lang: Language) {
  return translations[normalizeLanguage(lang)] || translations.en;
}

export function tx(language: Language, enText: string, idText: string): string {
  const norm = normalizeLanguage(language);
  if (norm === 'en') return resolveEnPhrase(enText);
  if ((norm as string) === 'id') return idText;
  return resolveLocalizedPhrase(enText, norm);
}

export function txf(
  language: Language,
  enTemplateOrKey: string,
  idTemplate: string,
  params?: FormatParams
): string {
  const norm = normalizeLanguage(language);
  const template =
    norm === 'en'
      ? resolveEnDynamic(enTemplateOrKey)
      : (norm as string) === 'id'
        ? idTemplate
        : resolveLocalizedDynamic(enTemplateOrKey, norm);
  return formatMessage(template, params);
}

export function useT() {
  const language = useAppStore((s) => s.language);
  const norm = normalizeLanguage(language);
  const isEn = norm === 'en';
  const t = (enText: string, idText: string): string => tx(norm, enText, idText);
  const tf = (enTemplateOrKey: string, idTemplate: string, params?: FormatParams): string =>
    txf(norm, enTemplateOrKey, idTemplate, params);
  return { language: norm, isEn, isId: (norm as string) === 'id', t, tf, dict: getTranslation(norm) };
}

export function getIntlLocale(language: Language): string {
  return getLocaleIntlTag(language);
}

export function formatCompactCount(n: number, language: Language): string {
  const norm = normalizeLanguage(language);
  if (norm === 'en') {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
    return n.toLocaleString('en-US');
  }
  if ((norm as string) === 'id') {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} jt`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} rb`;
    return n.toLocaleString('id-ID');
  }
  try {
    return new Intl.NumberFormat(getIntlLocale(norm), {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(n);
  } catch {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
    return String(n);
  }
}

export function localizeRelativeTime(raw: string, language: Language): string {
  if (!raw) return raw;
  const trimmed = raw.trim();
  const norm = normalizeLanguage(language);
  const rt = getLocaleSeed(norm).relativeTime;

  if ((norm as string) === 'id') {
    if (/^just\s+now$/i.test(trimmed)) return rt.justNow;
    if (/^yesterday$/i.test(trimmed)) return rt.yesterday;
    if (/^last\s+week$/i.test(trimmed)) return rt.lastWeek;
    if (/^last\s+month$/i.test(trimmed)) return rt.lastMonth;
    if (/^today$/i.test(trimmed)) return rt.today;
    return trimmed
      .replace(/(\d+)\s*s\s+ago/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
      .replace(/(\d+)\s+(?:sec|secs|second|seconds)\s+ago/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
      .replace(/(\d+)\s+(?:min|mins|minute|minutes)\s+ago/gi, (_, c) => formatMessage(rt.minutesAgo, { count: c }))
      .replace(/(\d+)\s+(?:hr|hrs|hour|hours)\s+ago/gi, (_, c) => formatMessage(rt.hoursAgo, { count: c }))
      .replace(/(\d+)\s+(?:day|days)\s+ago/gi, (_, c) => formatMessage(rt.daysAgo, { count: c }))
      .replace(/(\d+)\s+(?:wk|wks|week|weeks)\s+ago/gi, (_, c) => formatMessage(rt.weeksAgo, { count: c }))
      .replace(/(\d+)\s+(?:mo|mos|month|months)\s+ago/gi, (_, c) => formatMessage(rt.monthsAgo, { count: c }))
      .replace(/(\d+)\s+(?:yr|yrs|year|years)\s+ago/gi, (_, c) => formatMessage(rt.yearsAgo, { count: c }));
  }

  if (/^(?:baru\s+saja|just\s+now)$/i.test(trimmed)) return rt.justNow;
  if (/^(?:kemarin|yesterday)$/i.test(trimmed)) return rt.yesterday;
  if (/^(?:minggu\s+lalu|last\s+week)$/i.test(trimmed)) return rt.lastWeek;
  if (/^(?:bulan\s+lalu|last\s+month)$/i.test(trimmed)) return rt.lastMonth;
  if (/^(?:hari\s+ini|today)$/i.test(trimmed)) return rt.today;

  return trimmed
    .replace(/(\d+)\s+(?:detik|dtk)(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
    .replace(/(\d+)\s+(?:menit|mnt)(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.minutesAgo, { count: c }))
    .replace(/(\d+)\s+jam(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.hoursAgo, { count: c }))
    .replace(/(\d+)\s+hari(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.daysAgo, { count: c }))
    .replace(/(\d+)\s+minggu(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.weeksAgo, { count: c }))
    .replace(/(\d+)\s+bulan(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.monthsAgo, { count: c }))
    .replace(/(\d+)\s+tahun(?:\s+yang)?\s+lalu/gi, (_, c) => formatMessage(rt.yearsAgo, { count: c }))
    .replace(/(\d+)\s*s\s+ago/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
    .replace(/(\d+)\s+(?:sec|secs|second|seconds)\s+ago/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
    .replace(/(\d+)\s+(?:min|mins|minute|minutes)\s+ago/gi, (_, c) => formatMessage(rt.minutesAgo, { count: c }))
    .replace(/(\d+)\s+(?:hr|hrs|hour|hours)\s+ago/gi, (_, c) => formatMessage(rt.hoursAgo, { count: c }))
    .replace(/(\d+)\s+(?:day|days)\s+ago/gi, (_, c) => formatMessage(rt.daysAgo, { count: c }))
    .replace(/(\d+)\s+(?:wk|wks|week|weeks)\s+ago/gi, (_, c) => formatMessage(rt.weeksAgo, { count: c }))
    .replace(/(\d+)\s+(?:mo|mos|month|months)\s+ago/gi, (_, c) => formatMessage(rt.monthsAgo, { count: c }))
    .replace(/(\d+)\s+(?:yr|yrs|year|years)\s+ago/gi, (_, c) => formatMessage(rt.yearsAgo, { count: c }));
}

function translateNotificationTextBidirectional(text: string, language: Language): string {
  if (!text) return text;
  const norm = normalizeLanguage(language);
  const nd = getLocaleSeed(norm).notificationDigest;
  const dyn = getLocaleDynamic(norm) as Record<string, string>;
  const weeklyLabel = resolveLocalizedPhrase('Weekly', norm);
  const dailyLabel = resolveLocalizedPhrase('Daily', norm);

  return text
    .replace(/^(?:Untuk Anda|For You)$/i, nd.forYou)
    .replace(/^(?:Anda mendapatkan|You received) (\d+) (?:suka|likes?)$/i, (_, count) =>
      formatMessage(nd.receivedLikes, { count })
    )
    .replace(
      /^(?:Ringkasan (Harian|Mingguan)|(Daily|Weekly) Digest):\s*(\d+)\s*(?:pembaruan|updates?)$/i,
      (_, idCad, enCad, count) => {
        const isWeekly = (idCad || enCad || '').toLowerCase().startsWith('m') || (enCad || '').toLowerCase() === 'weekly';
        return formatMessage(nd.digestCount, {
          cadence: isWeekly ? weeklyLabel : dailyLabel,
          count,
        });
      }
    )
    .replace(
      /^(\d+)\s*(?:pembaruan|updates?) (?:dari|from) (\d+)\s*(?:kanal|channels?) \((Harian|Mingguan|Daily|Weekly)\)\.?$/i,
      (_, count, channels, cad) => {
        const isWeekly = cad.toLowerCase() === 'mingguan' || cad.toLowerCase() === 'weekly';
        return formatMessage(nd.updatesFromChannels, {
          count,
          channels,
          cadence: isWeekly ? weeklyLabel : dailyLabel,
        });
      }
    )
    .replace(
      /^(?:Belum ada pembaruan baru untuk ringkasan (harian|mingguan)|No new updates for (daily|weekly) digest) \(([^)]+)\)\.?$/i,
      (_, idCad, enCad, period) => {
        const isWeekly = (idCad || enCad || '').toLowerCase() === 'mingguan' || (enCad || '').toLowerCase() === 'weekly';
        return formatMessage(nd.noNewUpdates, {
          cadence: isWeekly ? weeklyLabel.toLowerCase() : dailyLabel.toLowerCase(),
          period,
        });
      }
    )
    .replace(/^(?:Ringkasan Harian|Daily Digest)$/i, nd.dailyDigest)
    .replace(/^(?:Ringkasan Mingguan|Weekly Digest)$/i, nd.weeklyDigest)
    .replace(/^(?:Ringkasan Notifikasi|Digest Summary)$/i, nd.digestSummary)
    .replace(/^Ringkasan\s+(.+)$/i, `$1 ${nd.digestSuffix}`)
    .replace(/^(?:Mengupload|Diunggah|Uploaded):\s*/i, nd.uploadedPrefix)
    .replace(/^(?:Menyebut Anda dalam komentar|Mentioned you in a comment):\s*/i, nd.mentionedPrefix)
    .replace(/^(?:Membalas komentar Anda|Replied to your comment):\s*/i, nd.repliedPrefix)
    .replace(/^(?:Menyukai komentar Anda|Liked your comment):\s*/i, nd.likedPrefix)
    .replace(/^(?:Memulai Pemutaran 4K 60FPS|Started 4K 60FPS Premiere):\s*/i, nd.premierePrefix)
    .replace(
      /^(?:Ada (\d+) pembaruan dalam ringkasan ini|You have (\d+) updates in this summary)\.?$/i,
      (_, c1, c2) => formatMessage(nd.summaryUpdates || dyn.summaryUpdates || '{count}', { count: c1 || c2 })
    );
}

export function localizeNotificationItem(item: NotificationItem, language: Language): NotificationItem {
  const norm = normalizeLanguage(language);
  const seedNotifs = getLocaleSeed(norm).notifications as Record<
    string,
    { author?: string; title?: string; message?: string }
  >;
  const override = seedNotifs[item.id];
  return {
    ...item,
    author: override?.author ?? translateNotificationTextBidirectional(item.author, norm),
    title: override?.title ?? translateNotificationTextBidirectional(item.title, norm),
    message: override?.message ?? translateNotificationTextBidirectional(item.message, norm),
    timeAgo: localizeRelativeTime(item.timeAgo, norm),
  };
}

export function localizeEqPresetLabel(preset: string, language: Language): string {
  const norm = normalizeLanguage(language);
  const presets = getLocaleSeed(norm).eqPresets as Record<string, string>;
  return presets[preset] || preset.replace(/_/g, ' ');
}

export function localizeShortcutActionLabel(action: string, language: Language): string {
  const norm = normalizeLanguage(language);
  const actions = getLocaleSeed(norm).shortcutActions as Record<string, string>;
  return actions[action] || action.replace(/_/g, ' ');
}

const LEGACY_ID_HELP_CATEGORY_TO_KEY: Record<string, string> = {
  Semua: 'All',
  'Aksesibilitas & Tampilan': 'Accessibility & Display',
  'Akun & Profil': 'Account & Profile',
  'Anti-Pelecehan & Keselamatan': 'Anti-Harassment & Safety',
  'Bantuan Teknis': 'Technical Support',
  'Interaksi & Komunitas': 'Interaction & Community',
  'Keamanan & Privasi': 'Security & Privacy',
  Klip: 'Clips',
  'Klip, Catatan & X-Ray': 'Clips, Notes & X-Ray',
  'Koleksi & Offline': 'Library & Offline',
  KuroShorts: 'KuroShorts',
  'Langganan & Feed': 'Subscriptions & Feed',
  'Manajemen Waktu & Kesejahteraan': 'Time Management & Wellbeing',
  'Memulai & Navigasi': 'Getting Started & Navigation',
  'Mode Belajar': 'Study Mode',
  'Mode Belajar, Seri & Circle': 'Study Mode, Series & Circles',
  'My KuroCoin & Monetisasi': 'My KuroCoin & Monetization',
  'Notifikasi & Ringkasan': 'Notifications & Digest',
  'Pemutaran Video': 'Video Playback',
  'Pencarian & Personalisasi': 'Search & Personalization',
  'Studio Kreator': 'Creator Studio',
};

export function translateHelpCategory(category: string, language: Language): string {
  const norm = normalizeLanguage(language);
  const helpCats = getLocaleSeed(norm).helpCategories as Record<string, string>;
  if (helpCats[category]) return helpCats[category];
  const mappedKey = LEGACY_ID_HELP_CATEGORY_TO_KEY[category];
  if (mappedKey && helpCats[mappedKey]) return helpCats[mappedKey];
  for (const [k, v] of Object.entries(enSeed.helpCategories as Record<string, string>)) {
    if (v === category && helpCats[k]) return helpCats[k];
  }
  return category;
}
