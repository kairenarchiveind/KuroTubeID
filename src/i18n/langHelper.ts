import { Language } from '../types';
import { formatMessage, resolveEnDynamic, resolveEnPhrase } from './phraseIndex';

export function getActiveLanguage(): Language {
  if (typeof document !== 'undefined') {
    const docLang = (document.documentElement?.lang || '').toLowerCase();
    if (docLang.startsWith('id')) return 'id';
    if (docLang.startsWith('en')) return 'en';
  }
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = (localStorage.getItem('kurotube_lang') || '').toLowerCase();
      if (saved === 'en' || saved === 'id') return saved;
    } catch {}
  }
  return 'en';
}

export function lt(enText: string, idText: string, lang?: Language): string {
  const active = lang || getActiveLanguage();
  return active === 'en' ? resolveEnPhrase(enText) : idText;
}

export function ltf(
  enTemplateOrKey: string,
  idTemplate: string,
  params?: Record<string, string | number | boolean | null | undefined>,
  lang?: Language
): string {
  const active = lang || getActiveLanguage();
  const template = active === 'en' ? resolveEnDynamic(enTemplateOrKey) : idTemplate;
  return formatMessage(template, params);
}
