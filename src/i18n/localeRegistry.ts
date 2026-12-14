import type { Language } from '../types';
import * as enMod from './locales/en';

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
  { code: 'en', nativeName: 'English', englishName: 'English (United States)', intlLocale: 'en-US', countryCode: 'US' },
] as const;

export const SUPPORTED_LANGUAGE_CODES: readonly Language[] = SUPPORTED_LANGUAGES.map((l) => l.code);

const LANGUAGE_META_MAP: Record<Language, LanguageOptionMeta> = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((m) => [m.code, m])
) as Record<Language, LanguageOptionMeta>;

const LOWER_CODE_CANONICAL_MAP: Record<string, Language> = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((m) => [m.code.toLowerCase(), m.code])
);

export function isSupportedLanguage(raw?: string | null): raw is Language {
  if (!raw) return false;
  return Object.prototype.hasOwnProperty.call(LANGUAGE_META_MAP, raw);
}

/**
 * Normalizes any persisted or external language tag to a supported language code.
 * Currently only English ('en') is active, so all inputs resolve to 'en'.
 */
export function normalizeLanguage(raw?: string | null): Language {
  if (!raw || typeof raw !== 'string') return DEFAULT_LANGUAGE;
  const trimmed = raw.trim().toLowerCase().replace(/_/g, '-');
  if (!trimmed) return DEFAULT_LANGUAGE;
  if (LOWER_CODE_CANONICAL_MAP[trimmed]) return LOWER_CODE_CANONICAL_MAP[trimmed];
  const base = trimmed.split('-')[0];
  if (LOWER_CODE_CANONICAL_MAP[base]) return LOWER_CODE_CANONICAL_MAP[base];
  return DEFAULT_LANGUAGE;
}

export function isRtlLanguage(lang?: Language | string | null): boolean {
  return Boolean(getLanguageMeta(lang).rtl);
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
