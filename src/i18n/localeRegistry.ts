import type { Language } from '../types';
import * as enMod from './locales/en';
import * as idMod from './locales/id';
import * as arMod from './locales/ar';
import * as esMod from './locales/es';
import * as hiMod from './locales/hi';
import * as jaMod from './locales/ja';
import * as koMod from './locales/ko';
import * as nlMod from './locales/nl';
import * as ptMod from './locales/pt';
import * as ruMod from './locales/ru';
import * as thMod from './locales/th';
import * as zhMod from './locales/zh_CN';

export interface LanguageOptionMeta {
  code: Language;
  nativeName: string;
  englishName: string;
  intlLocale: string;
  countryCode: string;
  rtl?: boolean;
}

export const DEFAULT_LANGUAGE: Language = 'en';

export const SUPPORTED_LANGUAGES: readonly LanguageOptionMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', intlLocale: 'en-US', countryCode: 'US' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', intlLocale: 'id-ID', countryCode: 'ID' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', intlLocale: 'ar-SA', countryCode: 'SA', rtl: true },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', intlLocale: 'es-ES', countryCode: 'ES' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', intlLocale: 'hi-IN', countryCode: 'IN' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', intlLocale: 'ja-JP', countryCode: 'JP' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', intlLocale: 'ko-KR', countryCode: 'KR' },
  { code: 'nl', nativeName: 'Nederlands', englishName: 'Dutch', intlLocale: 'nl-NL', countryCode: 'NL' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', intlLocale: 'pt-BR', countryCode: 'BR' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', intlLocale: 'ru-RU', countryCode: 'RU' },
  { code: 'th', nativeName: 'ภาษาไทย', englishName: 'Thai', intlLocale: 'th-TH', countryCode: 'TH' },
  { code: 'zh', nativeName: '简体中文', englishName: 'Chinese (Simplified)', intlLocale: 'zh-CN', countryCode: 'CN' },
] as const;

export const SUPPORTED_LANGUAGE_CODES: readonly Language[] = SUPPORTED_LANGUAGES.map((l) => l.code);

const LANGUAGE_META_MAP: Record<Language, LanguageOptionMeta> = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((m) => [m.code, m])
) as Record<Language, LanguageOptionMeta>;

export function isSupportedLanguage(raw?: string | null): raw is Language {
  if (!raw) return false;
  return Object.prototype.hasOwnProperty.call(LANGUAGE_META_MAP, raw);
}

/**
 * Normalizes any persisted or external language tag to one of the 12 supported codes.
 * Always defaults and falls back to 'en' (English). Never detects from device/IP/geo.
 */
export function normalizeLanguage(raw?: string | null): Language {
  if (!raw || typeof raw !== 'string') return DEFAULT_LANGUAGE;
  const trimmed = raw.trim().toLowerCase().replace(/_/g, '-');
  if (!trimmed) return DEFAULT_LANGUAGE;
  if (isSupportedLanguage(trimmed)) return trimmed;
  if (trimmed === 'in' || trimmed.startsWith('id-') || trimmed.startsWith('in-')) return 'id';
  if (trimmed === 'zh-cn' || trimmed === 'zh-hans' || trimmed.startsWith('zh-')) return 'zh';
  if (trimmed === 'jp' || trimmed.startsWith('ja-')) return 'ja';
  const base = trimmed.split('-')[0];
  if (isSupportedLanguage(base)) return base;
  return DEFAULT_LANGUAGE;
}

type DeepWiden<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends (infer U)[]
        ? DeepWiden<U>[]
        : T extends readonly (infer U)[]
          ? readonly DeepWiden<U>[]
          : T extends Record<string, unknown>
            ? { [K in keyof T]: DeepWiden<T[K]> }
            : T;

export interface LocaleBundle {
  main: DeepWiden<typeof enMod.en>;
  native: DeepWiden<typeof enMod.enNative>;
  videos: DeepWiden<typeof enMod.enVideos>;
  legal: DeepWiden<typeof enMod.enLegal>;
  zones: DeepWiden<typeof enMod.enZones>;
  settingsSchema: DeepWiden<typeof enMod.enSettingsSchema>;
  helpTopics: DeepWiden<typeof enMod.enHelpTopics>;
  catalogs: DeepWiden<typeof enMod.enCatalogs>;
  services: DeepWiden<typeof enMod.enServices>;
  analytics: DeepWiden<typeof enMod.enAnalytics>;
  ui: DeepWiden<typeof enMod.enUi>;
  seed: DeepWiden<typeof enMod.enSeed>;
  dynamic: DeepWiden<typeof enMod.enDynamic>;
  phrases: DeepWiden<typeof enMod.enPhrases>;
}

function normalizeIdZonesBundle(src: typeof idMod.idZones): LocaleBundle['zones'] {
  const z = src.zones;
  const chips = src.homeCategoryChips;
  const mapSubs = (subs: Record<string, string>, map: Record<string, string>) => {
    const out: Record<string, string> = {};
    for (const [idKey, enKey] of Object.entries(map)) {
      out[enKey] = subs[idKey] || '';
    }
    return out;
  };
  return {
    zones: {
      anime: {
        ...z.anime,
        subCategories: mapSubs(z.anime.subCategories, {
          'serial-musiman': 'seasonal-series',
          'anime-mv': 'anime-mv',
          sakuga: 'sakuga',
          'rekomendasi-anime': 'anime-recommendations',
        }) as LocaleBundle['zones']['zones']['anime']['subCategories'],
      },
      animation: {
        ...z.animasi,
        subCategories: mapSubs(z.animasi.subCategories, {
          'animasi-2d': 'animation-2d',
          'animasi-3d': 'animation-3d',
          'motion-graphics': 'motion-graphics',
          'indie-short': 'indie-short',
        }) as LocaleBundle['zones']['zones']['animation']['subCategories'],
      },
      music: {
        ...z.musik,
        subCategories: mapSubs(z.musik.subCategories, {
          'cover-akustik': 'cover-acoustic',
          'ost-orkestra': 'ost-orchestra',
          'lofi-chill': 'lofi-chill',
          'synth-elektronik': 'synth-electronic',
        }) as LocaleBundle['zones']['zones']['music']['subCategories'],
      },
      dance: {
        ...z.tari,
        subCategories: mapSubs(z.tari.subCategories, {
          'dance-cover': 'dance-cover',
          'tari-tradisional': 'traditional-dance',
          freestyle: 'freestyle',
        }) as LocaleBundle['zones']['zones']['dance']['subCategories'],
      },
      games: {
        ...z.game,
        subCategories: mapSubs(z.game.subCategories, {
          walkthrough: 'walkthrough',
          esports: 'esports',
          'review-game': 'game-reviews',
          'lore-rahasia': 'lore-secrets',
        }) as LocaleBundle['zones']['zones']['games']['subCategories'],
      },
      knowledge: {
        ...z.pengetahuan,
        subCategories: mapSubs(z.pengetahuan.subCategories, {
          'sains-antariksa': 'science-space',
          'sejarah-budaya': 'history-culture',
          bahasa: 'language',
        }) as LocaleBundle['zones']['zones']['knowledge']['subCategories'],
      },
      technology: {
        ...z.teknologi,
        subCategories: mapSubs(z.teknologi.subCategories, {
          'coding-ai': 'coding-ai',
          'review-gadget': 'gadget-reviews',
          'uiux-kreatif': 'uiux-creative',
        }) as LocaleBundle['zones']['zones']['technology']['subCategories'],
      },
      lifestyle: {
        ...z['gaya-hidup'],
        subCategories: mapSubs(z['gaya-hidup'].subCategories, {
          'vlog-harian': 'daily-vlog',
          produktivitas: 'productivity',
          travel: 'travel',
        }) as LocaleBundle['zones']['zones']['lifestyle']['subCategories'],
      },
      food: {
        ...z.kuliner,
        subCategories: mapSubs(z.kuliner.subCategories, {
          'resep-rumahan': 'home-recipes',
          'kuliner-jepang': 'japanese-asian-food',
          'kafe-minuman': 'cafe-drinks',
        }) as LocaleBundle['zones']['zones']['food']['subCategories'],
      },
      animals: {
        ...z.hewan,
        subCategories: mapSubs(z.hewan.subCategories, {
          'kucing-anjing': 'cats-dogs',
          'biota-laut': 'marine-life',
          'edukasi-satwa': 'wildlife-education',
        }) as LocaleBundle['zones']['zones']['animals']['subCategories'],
      },
      sports: {
        ...z.olahraga,
        subCategories: mapSubs(z.olahraga.subCategories, {
          workout: 'workout',
          'raket-tim': 'badminton-football',
        }) as LocaleBundle['zones']['zones']['sports']['subCategories'],
      },
      film: {
        ...z.film,
        subCategories: mapSubs(z.film.subCategories, {
          'film-pendek': 'short-film',
          sinematografi: 'cinematography',
        }) as LocaleBundle['zones']['zones']['film']['subCategories'],
      },
    },
    homeCategoryChips: {
      all: chips.all,
      anime: chips.anime,
      animation: chips.animasi,
      music: chips.musik,
      games: chips.game,
      knowledge: chips.pengetahuan,
      technology: chips.teknologi,
      food: chips.kuliner,
      film: chips.film,
      new_creators: chips.new_creators,
    },
  };
}

const normalizedIdZones = normalizeIdZonesBundle(idMod.idZones);

const normalizedJaPhrases: LocaleBundle['phrases'] = {
  ...jaMod.jaPhrases,
  community: {
    ...jaMod.jaPhrases.community,
    noEpisodesAddedToThisSeason:
      (jaMod.jaPhrases.community as Record<string, string>).noEpisodesAddedToThisSeason ||
      (jaMod.jaPhrases.community as Record<string, string>).noEpisodesAddedToThisSeasonYet ||
      enMod.enPhrases.community.noEpisodesAddedToThisSeason,
  },
};

const normalizedZhServices: LocaleBundle['services'] = {
  ...zhMod.enServices,
  xrayCategories: {
    ...zhMod.enServices.xrayCategories,
    trivia:
      (zhMod.enServices.xrayCategories as Record<string, string>).trivia ||
      (zhMod.enServices.xrayCategories as Record<string, string>)['冷知识'] ||
      enMod.enServices.xrayCategories.trivia,
  },
};

const normalizedZhUi: LocaleBundle['ui'] = {
  ...zhMod.enUi,
  memoriesTimezones: {
    ...zhMod.enUi.memoriesTimezones,
    'Asia/Jakarta':
      (zhMod.enUi.memoriesTimezones as Record<string, string>)['Asia/Jakarta'] ||
      (zhMod.enUi.memoriesTimezones as Record<string, string>)['亚洲/雅加达'] ||
      enMod.enUi.memoriesTimezones['Asia/Jakarta'],
  },
};

const normalizedZhSeed: LocaleBundle['seed'] = {
  ...zhMod.enSeed,
  services: normalizedZhServices,
  ui: normalizedZhUi,
};

export const LOCALE_BUNDLES: Record<Language, LocaleBundle> = {
  en: {
    main: enMod.en,
    native: enMod.enNative,
    videos: enMod.enVideos,
    legal: enMod.enLegal,
    zones: enMod.enZones,
    settingsSchema: enMod.enSettingsSchema,
    helpTopics: enMod.enHelpTopics,
    catalogs: enMod.enCatalogs,
    services: enMod.enServices,
    analytics: enMod.enAnalytics,
    ui: enMod.enUi,
    seed: enMod.enSeed,
    dynamic: enMod.enDynamic,
    phrases: enMod.enPhrases,
  },
  id: {
    main: idMod.id,
    native: idMod.idNative,
    videos: idMod.idVideos,
    legal: idMod.idLegal,
    zones: normalizedIdZones,
    settingsSchema: idMod.idSettingsSchema,
    helpTopics: idMod.idHelpTopics,
    catalogs: idMod.idCatalogs,
    services: idMod.idServices,
    analytics: idMod.idAnalytics,
    ui: idMod.idUi,
    seed: { ...idMod.idSeed, zones: normalizedIdZones } as unknown as LocaleBundle['seed'],
    dynamic: idMod.idDynamic,
    phrases: idMod.idPhrases,
  },
  ar: {
    main: arMod.ar,
    native: arMod.enNative,
    videos: arMod.enVideos,
    legal: arMod.enLegal,
    zones: arMod.enZones,
    settingsSchema: arMod.enSettingsSchema,
    helpTopics: arMod.enHelpTopics,
    catalogs: arMod.enCatalogs,
    services: arMod.enServices,
    analytics: arMod.enAnalytics,
    ui: arMod.enUi,
    seed: arMod.enSeed,
    dynamic: arMod.enDynamic,
    phrases: arMod.enPhrases,
  },
  es: {
    main: esMod.es,
    native: esMod.enNative,
    videos: esMod.enVideos,
    legal: esMod.enLegal,
    zones: esMod.enZones,
    settingsSchema: esMod.enSettingsSchema,
    helpTopics: esMod.enHelpTopics,
    catalogs: esMod.enCatalogs,
    services: esMod.enServices,
    analytics: esMod.enAnalytics,
    ui: esMod.enUi,
    seed: esMod.enSeed,
    dynamic: esMod.enDynamic,
    phrases: esMod.enPhrases,
  },
  hi: {
    main: hiMod.hi,
    native: hiMod.enNative,
    videos: hiMod.enVideos,
    legal: hiMod.enLegal,
    zones: hiMod.enZones,
    settingsSchema: hiMod.enSettingsSchema,
    helpTopics: hiMod.enHelpTopics,
    catalogs: hiMod.enCatalogs,
    services: hiMod.enServices,
    analytics: hiMod.enAnalytics,
    ui: hiMod.enUi,
    seed: hiMod.enSeed,
    dynamic: hiMod.enDynamic,
    phrases: hiMod.enPhrases,
  },
  ja: {
    main: jaMod.ja,
    native: jaMod.jaNative,
    videos: jaMod.jaVideos,
    legal: jaMod.jaLegal,
    zones: jaMod.jaZones,
    settingsSchema: jaMod.jaSettingsSchema,
    helpTopics: jaMod.jaHelpTopics,
    catalogs: jaMod.jaCatalogs,
    services: jaMod.jaServices,
    analytics: jaMod.jaAnalytics,
    ui: jaMod.jaUi,
    seed: jaMod.jaSeed,
    dynamic: jaMod.jaDynamic,
    phrases: normalizedJaPhrases,
  },
  ko: {
    main: koMod.ko,
    native: koMod.enNative,
    videos: koMod.enVideos,
    legal: koMod.enLegal,
    zones: koMod.enZones,
    settingsSchema: koMod.enSettingsSchema,
    helpTopics: koMod.enHelpTopics,
    catalogs: koMod.enCatalogs,
    services: koMod.enServices,
    analytics: koMod.enAnalytics,
    ui: koMod.enUi,
    seed: koMod.enSeed,
    dynamic: koMod.enDynamic,
    phrases: koMod.enPhrases,
  },
  nl: {
    main: nlMod.nl,
    native: nlMod.enNative,
    videos: nlMod.enVideos,
    legal: nlMod.enLegal,
    zones: nlMod.enZones,
    settingsSchema: nlMod.enSettingsSchema,
    helpTopics: nlMod.enHelpTopics,
    catalogs: nlMod.enCatalogs,
    services: nlMod.enServices,
    analytics: nlMod.enAnalytics,
    ui: nlMod.enUi,
    seed: nlMod.enSeed,
    dynamic: nlMod.enDynamic,
    phrases: nlMod.enPhrases,
  },
  pt: {
    main: ptMod.pt,
    native: ptMod.enNative,
    videos: ptMod.enVideos,
    legal: ptMod.enLegal,
    zones: ptMod.enZones,
    settingsSchema: ptMod.enSettingsSchema,
    helpTopics: ptMod.enHelpTopics,
    catalogs: ptMod.enCatalogs,
    services: ptMod.enServices,
    analytics: ptMod.enAnalytics,
    ui: ptMod.enUi,
    seed: ptMod.enSeed,
    dynamic: ptMod.enDynamic,
    phrases: ptMod.enPhrases,
  },
  ru: {
    main: ruMod.ru,
    native: ruMod.enNative,
    videos: ruMod.enVideos,
    legal: ruMod.enLegal,
    zones: ruMod.enZones,
    settingsSchema: ruMod.enSettingsSchema,
    helpTopics: ruMod.enHelpTopics,
    catalogs: ruMod.enCatalogs,
    services: ruMod.enServices,
    analytics: ruMod.enAnalytics,
    ui: ruMod.enUi,
    seed: ruMod.enSeed,
    dynamic: ruMod.enDynamic,
    phrases: ruMod.enPhrases,
  },
  th: {
    main: thMod.th,
    native: thMod.enNative,
    videos: thMod.enVideos,
    legal: thMod.enLegal,
    zones: thMod.enZones,
    settingsSchema: thMod.enSettingsSchema,
    helpTopics: thMod.enHelpTopics,
    catalogs: thMod.enCatalogs,
    services: thMod.enServices,
    analytics: thMod.enAnalytics,
    ui: thMod.enUi,
    seed: thMod.enSeed,
    dynamic: thMod.enDynamic,
    phrases: thMod.enPhrases,
  },
  zh: {
    main: zhMod.zh,
    native: zhMod.enNative,
    videos: zhMod.enVideos,
    legal: zhMod.enLegal,
    zones: zhMod.enZones,
    settingsSchema: zhMod.enSettingsSchema,
    helpTopics: zhMod.enHelpTopics,
    catalogs: zhMod.enCatalogs,
    services: normalizedZhServices,
    analytics: zhMod.enAnalytics,
    ui: normalizedZhUi,
    seed: normalizedZhSeed,
    dynamic: zhMod.enDynamic,
    phrases: zhMod.enPhrases,
  },
};

export function getLanguageMeta(lang?: Language | string | null): LanguageOptionMeta {
  return LANGUAGE_META_MAP[normalizeLanguage(lang)] || LANGUAGE_META_MAP.en;
}

export function getLocaleBundle(lang?: Language | string | null): LocaleBundle {
  return LOCALE_BUNDLES[normalizeLanguage(lang)] || LOCALE_BUNDLES.en;
}

export function getLocaleMain(lang?: Language | string | null): LocaleBundle['main'] {
  return getLocaleBundle(lang).main;
}

export function getLocaleNative(lang?: Language | string | null): LocaleBundle['native'] {
  return getLocaleBundle(lang).native;
}

export function getLocaleVideos(lang?: Language | string | null): LocaleBundle['videos'] {
  return getLocaleBundle(lang).videos;
}

export function getLocaleLegal(lang?: Language | string | null): LocaleBundle['legal'] {
  return getLocaleBundle(lang).legal;
}

export function getLocaleZones(lang?: Language | string | null): LocaleBundle['zones'] {
  return getLocaleBundle(lang).zones;
}

export function getLocaleSettingsSchema(lang?: Language | string | null): LocaleBundle['settingsSchema'] {
  return getLocaleBundle(lang).settingsSchema;
}

export function getLocaleHelpTopics(lang?: Language | string | null): LocaleBundle['helpTopics'] {
  return getLocaleBundle(lang).helpTopics;
}

export function getLocaleCatalogs(lang?: Language | string | null): LocaleBundle['catalogs'] {
  return getLocaleBundle(lang).catalogs;
}

export function getLocaleServices(lang?: Language | string | null): LocaleBundle['services'] {
  return getLocaleBundle(lang).services;
}

export function getLocaleAnalytics(lang?: Language | string | null): LocaleBundle['analytics'] {
  return getLocaleBundle(lang).analytics;
}

export function getLocaleUi(lang?: Language | string | null): LocaleBundle['ui'] {
  return getLocaleBundle(lang).ui;
}

export function getLocaleSeed(lang?: Language | string | null): LocaleBundle['seed'] {
  return getLocaleBundle(lang).seed;
}

export function getLocaleDynamic(lang?: Language | string | null): LocaleBundle['dynamic'] {
  return getLocaleBundle(lang).dynamic;
}

export function getLocalePhrases(lang?: Language | string | null): LocaleBundle['phrases'] {
  return getLocaleBundle(lang).phrases;
}

export function getLocaleIntlTag(lang?: Language | string | null): string {
  return getLanguageMeta(lang).intlLocale;
}
