import { id } from './locales/id';
import { en, enDynamic, enNative, enPhrases, enSeed } from './locales/en';
import {
  EN_DYNAMIC_GETTERS,
  EN_PHRASE_GETTERS,
  formatMessage,
  getMissingEnPhrases,
  hasEnPhrase,
  resolveEnDynamic,
  resolveEnPhrase,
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
  formatMessage,
  hasEnPhrase,
  getMissingEnPhrases,
  getActiveLanguage,
  lt,
  ltf,
};

export type FormatParams = Record<string, string | number | boolean | null | undefined>;

export const translations = {
  id,
  en,
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en;
}

export function tx(language: Language, enText: string, idText: string): string {
  return language === 'en' ? resolveEnPhrase(enText) : idText;
}

export function txf(
  language: Language,
  enTemplateOrKey: string,
  idTemplate: string,
  params?: FormatParams
): string {
  const template = language === 'en' ? resolveEnDynamic(enTemplateOrKey) : idTemplate;
  return formatMessage(template, params);
}

export function useT() {
  const language = useAppStore((s) => s.language);
  const isEn = language === 'en';
  const t = (enText: string, idText: string): string => tx(language, enText, idText);
  const tf = (enTemplateOrKey: string, idTemplate: string, params?: FormatParams): string =>
    txf(language, enTemplateOrKey, idTemplate, params);
  return { language, isEn, isId: !isEn, t, tf, dict: getTranslation(language) };
}

export function getIntlLocale(language: Language): string {
  return language === 'en' ? 'en-US' : 'id-ID';
}

export function formatCompactCount(n: number, language: Language): string {
  if (language === 'en') {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
    return n.toLocaleString('en-US');
  }
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} jt`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} rb`;
  return n.toLocaleString('id-ID');
}

const SEEDED_NOTIF_TRANSLATIONS: Record<
  string,
  {
    en: { author?: string; title?: string; message?: string };
    id: { author?: string; title?: string; message?: string };
  }
> = {
  n1: {
    en: { message: enSeed.notifications.n1.message },
    id: { message: 'Mengupload: Big Buck Bunny 4K 60fps — Film Animasi Open-Source Blender.' },
  },
  n2: {
    en: { message: enSeed.notifications.n2.message },
    id: { message: 'Mengupload: Uji Gerak Cepat 240 FPS & 120 FPS Asli Benchmark.' },
  },
  n3: {
    en: {
      author: enSeed.notifications.n3.author,
      title: enSeed.notifications.n3.title,
      message: enSeed.notifications.n3.message,
    },
    id: {
      author: 'Untuk Anda',
      title: 'Untuk Anda',
      message: 'Aurora Borealis Time-Lapse — Cahaya Hijau Langit Kutub Utara 1080p',
    },
  },
  n4: {
    en: { author: enSeed.notifications.n4.author, title: enSeed.notifications.n4.title },
    id: { author: 'Untuk Anda', title: 'Untuk Anda' },
  },
  n5: {
    en: {
      author: enSeed.notifications.n5.author,
      title: enSeed.notifications.n5.title,
      message: enSeed.notifications.n5.message,
    },
    id: {
      author: 'Anda mendapatkan 6 suka',
      title: 'Anda mendapatkan 6 suka',
      message: '"Detail animasi 60 FPS-nya bening banget!" pada Big Buck Bunny 4K',
    },
  },
  n6: {
    en: {
      title: enSeed.notifications.n6.title,
      message: enSeed.notifications.n6.message,
    },
    id: {
      title: 'Pembaruan KuroTube v1.1.7',
      message: 'Katalog video 4K & 240 FPS serta dukungan multi-window kini aktif!',
    },
  },
  n7: {
    en: {
      message: enSeed.notifications.n7.message,
    },
    id: {
      message: 'Membalas komentar Anda: "Setuju banget, adegan hutan Spring memukau!"',
    },
  },
  n8: {
    en: {
      message: enSeed.notifications.n8.message,
    },
    id: {
      message: 'Menyebut Anda dalam komentar: "@takokuro coba cek demo 240 FPS ini deh"',
    },
  },
};

export function localizeRelativeTime(raw: string, language: Language): string {
  if (!raw) return raw;
  const trimmed = raw.trim();
  if (language === 'en') {
    const rt = enSeed.relativeTime;
    if (/^baru\s+saja$/i.test(trimmed)) return rt.justNow;
    if (/^kemarin$/i.test(trimmed)) return rt.yesterday;
    if (/^minggu\s+lalu$/i.test(trimmed)) return rt.lastWeek;
    if (/^bulan\s+lalu$/i.test(trimmed)) return rt.lastMonth;
    if (/^hari\s+ini$/i.test(trimmed)) return rt.today;
    return trimmed
      .replace(/(\d+)\s+detik\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.secondsAgo, { count: c }))
      .replace(/(\d+)\s+menit\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.minutesAgo, { count: c }))
      .replace(/(\d+)\s+jam\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.hoursAgo, { count: c }))
      .replace(/(\d+)\s+hari\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.daysAgo, { count: c }))
      .replace(/(\d+)\s+minggu\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.weeksAgo, { count: c }))
      .replace(/(\d+)\s+bulan\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.monthsAgo, { count: c }))
      .replace(/(\d+)\s+tahun\s+(?:yang\s+)?lalu/gi, (_, c) => formatMessage(rt.yearsAgo, { count: c }));
  }

  if (/^just\s+now$/i.test(trimmed)) return 'Baru saja';
  if (/^yesterday$/i.test(trimmed)) return 'Kemarin';
  if (/^last\s+week$/i.test(trimmed)) return 'Minggu lalu';
  if (/^last\s+month$/i.test(trimmed)) return 'Bulan lalu';
  if (/^today$/i.test(trimmed)) return 'Hari ini';
  return trimmed
    .replace(/(\d+)\s*s\s+ago/gi, '$1 detik yang lalu')
    .replace(/(\d+)\s+(?:sec|secs|second|seconds)\s+ago/gi, '$1 detik yang lalu')
    .replace(/(\d+)\s+(?:min|mins|minute|minutes)\s+ago/gi, '$1 menit yang lalu')
    .replace(/(\d+)\s+(?:hr|hrs|hour|hours)\s+ago/gi, '$1 jam yang lalu')
    .replace(/(\d+)\s+(?:day|days)\s+ago/gi, '$1 hari yang lalu')
    .replace(/(\d+)\s+(?:wk|wks|week|weeks)\s+ago/gi, '$1 minggu yang lalu')
    .replace(/(\d+)\s+(?:mo|mos|month|months)\s+ago/gi, '$1 bulan yang lalu')
    .replace(/(\d+)\s+(?:yr|yrs|year|years)\s+ago/gi, '$1 tahun yang lalu');
}

function translateNotificationTextBidirectional(text: string, language: Language): string {
  if (!text) return text;
  if (language === 'en') {
    const nd = enSeed.notificationDigest;
    return text
      .replace(/^Untuk Anda$/i, nd.forYou)
      .replace(/^Anda mendapatkan (\d+) suka$/i, (_, count) => formatMessage(nd.receivedLikes, { count }))
      .replace(
        /^Ringkasan (Harian|Mingguan):\s*(\d+)\s*pembaruan$/i,
        (_, cadence, count) =>
          formatMessage(nd.digestCount, {
            cadence: cadence.toLowerCase() === 'mingguan' ? 'Weekly' : 'Daily',
            count,
          })
      )
      .replace(
        /^(\d+)\s*pembaruan dari (\d+)\s*kanal \((Harian|Mingguan)\)\.?$/i,
        (_, count, channels, cadence) =>
          formatMessage(nd.updatesFromChannels, {
            count,
            channels,
            cadence: cadence.toLowerCase() === 'mingguan' ? 'Weekly' : 'Daily',
          })
      )
      .replace(
        /^Belum ada pembaruan baru untuk ringkasan (harian|mingguan) \(([^)]+)\)\.?$/i,
        (_, cadence, period) =>
          formatMessage(nd.noNewUpdates, {
            cadence: cadence.toLowerCase() === 'mingguan' ? 'weekly' : 'daily',
            period,
          })
      )
      .replace(/^Ringkasan Harian$/i, nd.dailyDigest)
      .replace(/^Ringkasan Mingguan$/i, nd.weeklyDigest)
      .replace(/^Ringkasan Notifikasi$/i, nd.digestSummary)
      .replace(/^Ringkasan\s+(.+)$/i, `$1 ${nd.digestSuffix}`)
      .replace(/^Mengupload:\s*/i, nd.uploadedPrefix)
      .replace(/^Menyebut Anda dalam komentar:\s*/i, nd.mentionedPrefix)
      .replace(/^Membalas komentar Anda:\s*/i, nd.repliedPrefix)
      .replace(/^Menyukai komentar Anda:\s*/i, nd.likedPrefix)
      .replace(/^Memulai Pemutaran 4K 60FPS:\s*/i, nd.premierePrefix)
      .replace(
        /^Ada (\d+) pembaruan dalam ringkasan ini\.$/i,
        (_, count) => formatMessage(nd.summaryUpdates, { count })
      );
  }

  return text
    .replace(/^For You$/i, 'Untuk Anda')
    .replace(/^You received (\d+) likes$/i, 'Anda mendapatkan $1 suka')
    .replace(
      /^(Daily|Weekly) Digest:\s*(\d+)\s*updates?$/i,
      (_, cadence, count) =>
        `Ringkasan ${cadence.toLowerCase() === 'weekly' ? 'Mingguan' : 'Harian'}: ${count} pembaruan`
    )
    .replace(
      /^(\d+)\s*updates? from (\d+)\s*channels? \((Daily|Weekly)\)\.?$/i,
      (_, count, channels, cadence) =>
        `${count} pembaruan dari ${channels} kanal (${
          cadence.toLowerCase() === 'weekly' ? 'Mingguan' : 'Harian'
        }).`
    )
    .replace(
      /^No new updates for (daily|weekly) digest \(([^)]+)\)\.?$/i,
      (_, cadence, period) =>
        `Belum ada pembaruan baru untuk ringkasan ${
          cadence.toLowerCase() === 'weekly' ? 'mingguan' : 'harian'
        } (${period}).`
    )
    .replace(/^Daily Digest$/i, 'Ringkasan Harian')
    .replace(/^Weekly Digest$/i, 'Ringkasan Mingguan')
    .replace(/^Digest Summary$/i, 'Ringkasan Notifikasi')
    .replace(/^Uploaded:\s*/i, 'Mengupload: ')
    .replace(/^Mentioned you in a comment:\s*/i, 'Menyebut Anda dalam komentar: ')
    .replace(/^Replied to your comment:\s*/i, 'Membalas komentar Anda: ')
    .replace(/^Liked your comment:\s*/i, 'Menyukai komentar Anda: ')
    .replace(/^Started 4K 60FPS Premiere:\s*/i, 'Memulai Pemutaran 4K 60FPS: ')
    .replace(
      /^You have (\d+) updates in this summary\.$/i,
      'Ada $1 pembaruan dalam ringkasan ini.'
    );
}

export function localizeNotificationItem(item: NotificationItem, language: Language): NotificationItem {
  const override = SEEDED_NOTIF_TRANSLATIONS[item.id]?.[language];
  return {
    ...item,
    author: override?.author ?? translateNotificationTextBidirectional(item.author, language),
    title: override?.title ?? translateNotificationTextBidirectional(item.title, language),
    message: override?.message ?? translateNotificationTextBidirectional(item.message, language),
    timeAgo: localizeRelativeTime(item.timeAgo, language),
  };
}

export function localizeEqPresetLabel(preset: string, language: Language): string {
  const map: Record<string, { en: string; id: string }> = {
    flat: { en: enSeed.eqPresets.flat, id: 'Datar (Flat)' },
    anime_ost: { en: enSeed.eqPresets.anime_ost, id: 'OST Anime' },
    anime_vocals: { en: enSeed.eqPresets.anime_vocals, id: 'Vokal Anime' },
    voice: { en: enSeed.eqPresets.voice, id: 'Vokal Jelas' },
    bass_boost: { en: enSeed.eqPresets.bass_boost, id: 'Bass Mantap' },
    concert: { en: enSeed.eqPresets.concert, id: 'Konser' },
    night: { en: enSeed.eqPresets.night, id: 'Mode Malam' },
  };
  const entry = map[preset];
  if (!entry) return preset.replace(/_/g, ' ');
  return language === 'en' ? entry.en : entry.id;
}

export function localizeShortcutActionLabel(action: string, language: Language): string {
  const map: Record<string, { en: string; id: string }> = {
    play_pause: { en: enSeed.shortcutActions.play_pause, id: 'Putar / Jeda' },
    seek_back: { en: enSeed.shortcutActions.seek_back, id: 'Mundur Cepat' },
    seek_forward: { en: enSeed.shortcutActions.seek_forward, id: 'Maju Cepat' },
    mute: { en: enSeed.shortcutActions.mute, id: 'Bisukan Audio' },
    fullscreen: { en: enSeed.shortcutActions.fullscreen, id: 'Layar Penuh' },
    theater: { en: enSeed.shortcutActions.theater, id: 'Mode Teater' },
    captions: { en: enSeed.shortcutActions.captions, id: 'Takarir / Subtitle' },
    danmaku: { en: enSeed.shortcutActions.danmaku, id: 'Aktif/Nonaktifkan Danmaku' },
    pip: { en: enSeed.shortcutActions.pip, id: 'Gambar dalam Gambar (PiP)' },
    volume_up: { en: enSeed.shortcutActions.volume_up, id: 'Naikkan Volume' },
    volume_down: { en: enSeed.shortcutActions.volume_down, id: 'Turunkan Volume' },
    help: { en: enSeed.shortcutActions.help, id: 'Pintasan Keyboard' },
  };
  const entry = map[action];
  if (!entry) return action.replace(/_/g, ' ');
  return language === 'en' ? entry.en : entry.id;
}

const HELP_CATEGORY_EN: Record<string, string> = enSeed.helpCategories;

export function translateHelpCategory(category: string, language: Language): string {
  if (language !== 'en') return category;
  return HELP_CATEGORY_EN[category] || category;
}
