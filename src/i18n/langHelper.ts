import { Language } from '../types';
import { normalizeLanguage } from './localeRegistry';
import {
  formatMessage,
  resolveEnDynamic,
  resolveEnPhrase,
  resolveLocalizedDynamic,
  resolveLocalizedPhrase,
} from './phraseIndex';

export function getActiveLanguage(): Language {
  if (typeof document !== 'undefined') {
    const docLang = (document.documentElement?.lang || '').trim();
    if (docLang) return normalizeLanguage(docLang);
  }
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem('kurotube_lang');
      if (saved) return normalizeLanguage(saved);
    } catch {}
  }
  return 'en';
}

export function lt(enText: string, idText: string, lang?: Language): string {
  const active = normalizeLanguage(lang || getActiveLanguage());
  if (active === 'en') return resolveEnPhrase(enText);
  if ((active as string) === 'id') return idText;
  return resolveLocalizedPhrase(enText, active);
}

export function ltf(
  enTemplateOrKey: string,
  idTemplate: string,
  params?: Record<string, string | number | boolean | null | undefined>,
  lang?: Language
): string {
  const active = normalizeLanguage(lang || getActiveLanguage());
  const template =
    active === 'en'
      ? resolveEnDynamic(enTemplateOrKey)
      : (active as string) === 'id'
        ? idTemplate
        : resolveLocalizedDynamic(enTemplateOrKey, active);
  return formatMessage(template, params);
}
