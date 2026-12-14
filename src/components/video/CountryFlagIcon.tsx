import React from 'react';
import { FLAG_SVG_DATA_URIS } from '../../assets/flags/flagDataUris';

export interface SubtitleLanguageOption {
  code: string;
  countryCode: string;
  label: string;
  nativeLabel: string;
}

export const SUBTITLE_LANGUAGE_CATALOG: SubtitleLanguageOption[] = [
  { code: 'en', countryCode: 'US', label: 'English', nativeLabel: 'English (US)' },
  { code: 'id', countryCode: 'ID', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia' },
  { code: 'ja', countryCode: 'JP', label: 'Japanese', nativeLabel: '日本語' },
  { code: 'zh', countryCode: 'CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文（中国大陆）' },
  { code: 'zh-Hant', countryCode: 'HK', label: 'Chinese (Traditional, Hong Kong)', nativeLabel: '繁體中文（香港）' },
  { code: 'zh-TW', countryCode: 'TW', label: 'Chinese (Traditional, Taiwan)', nativeLabel: '繁體中文（台灣）' },
  { code: 'ko', countryCode: 'KR', label: 'Korean', nativeLabel: '한국어' },
  { code: 'ms', countryCode: 'MY', label: 'Malay', nativeLabel: 'Bahasa Melayu' },
  { code: 'th', countryCode: 'TH', label: 'Thai', nativeLabel: 'ภาษาไทย' },
  { code: 'vi', countryCode: 'VN', label: 'Vietnamese', nativeLabel: 'Tiếng Việt' },
  { code: 'es', countryCode: 'ES', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'ca', countryCode: 'ES-CT', label: 'Catalan', nativeLabel: 'Català' },
  { code: 'fr', countryCode: 'FR', label: 'French', nativeLabel: 'Français' },
  { code: 'de', countryCode: 'DE', label: 'German', nativeLabel: 'Deutsch' },
  { code: 'pt', countryCode: 'BR', label: 'Portuguese (Brazil)', nativeLabel: 'Português (Brasil)' },
  { code: 'ar', countryCode: 'SA', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'hi', countryCode: 'IN', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ru', countryCode: 'RU', label: 'Russian', nativeLabel: 'Русский' },
  { code: 'it', countryCode: 'IT', label: 'Italian', nativeLabel: 'Italiano' },
];

export function resolveCountryCodeFromLanguage(langOrCode?: string): string {
  const raw = (langOrCode || '').trim();
  if (!raw) return 'US';

  // Exact region/country codes (e.g. 'US', 'HK', 'TW', 'ES-CT', 'ET', 'AM', 'MM', 'MY') take precedence
  // to avoid ambiguity between ISO-639-1 language codes ('am', 'my') and ISO-3166-1 country codes ('AM', 'MY').
  const upper = raw.toUpperCase().replace(/_/g, '-');
  if (FLAG_SVG_DATA_URIS[upper] && (raw === upper || upper === 'ES-CT' || /^[A-Z]{2}$/.test(raw))) {
    return upper;
  }

  const norm = raw.toLowerCase().replace(/_/g, '-');
  if (norm === 'zh-tw' || norm === 'zhtw') return 'TW';
  if (norm === 'zh-hant' || norm === 'zhhant' || norm === 'zh-hk' || norm === 'zh-mo') return 'HK';
  if (norm.startsWith('zh') || norm.startsWith('cn') || norm.includes('mandarin') || norm.includes('chin')) return 'CN';

  if (norm === 'en-gb' || norm === 'gb' || norm.includes('uk')) return 'GB';
  if (norm.startsWith('en') || norm === 'us') return 'US';
  if (norm.startsWith('id') || norm === 'in' || norm.startsWith('in-') || norm.includes('indo')) return 'ID';
  if (norm.startsWith('af') || norm === 'za') return 'ZA';
  if (norm.startsWith('am') || norm === 'et') return 'ET';
  if (norm.startsWith('arc') || norm === 'syc' || norm === 'sy') return 'SY';
  if (norm.startsWith('ar') || norm === 'sa' || norm.includes('arab')) return 'SA';
  if (norm.startsWith('ay') || norm === 'bo') return 'BO';
  if (norm.startsWith('az')) return 'AZ';
  if (norm.startsWith('be') || norm === 'by') return 'BY';
  if (norm.startsWith('bg')) return 'BG';
  if (norm.startsWith('bi') || norm === 'vu') return 'VU';
  if (norm.startsWith('bn') || norm === 'bd') return 'BD';
  if (norm.startsWith('bs') || norm === 'ba') return 'BA';
  if (norm.startsWith('ca') || norm === 'es-ct') return 'ES-CT';
  if (norm.startsWith('es') || norm.includes('span')) return 'ES';
  if (norm.startsWith('hi') || norm.includes('hind')) return 'IN';
  if (norm.startsWith('hy')) return 'AM';
  if (norm.startsWith('ja') || norm.startsWith('jp') || norm.includes('japan')) return 'JP';
  if (norm.startsWith('ko') || norm.startsWith('kr') || norm.includes('korea')) return 'KR';
  if (norm.startsWith('my') || norm === 'mm') return 'MM';
  if (norm.startsWith('ms') || norm.includes('malay')) return 'MY';
  if (norm.startsWith('nl')) return 'NL';
  if (norm.startsWith('ny') || norm === 'mw') return 'MW';
  if (norm.startsWith('pt-pt')) return 'PT';
  if (norm.startsWith('pt') || norm === 'br' || norm.includes('portug')) return 'BR';
  if (norm.startsWith('ru') || norm.includes('russ')) return 'RU';
  if (norm.startsWith('sq') || norm === 'al') return 'AL';
  if (norm.startsWith('th') || norm.includes('thai')) return 'TH';
  if (norm.startsWith('vi') || norm.startsWith('vn') || norm.includes('viet')) return 'VN';
  if (norm.startsWith('fr') || norm.includes('fren')) return 'FR';
  if (norm.startsWith('de') || norm.includes('germ')) return 'DE';
  if (norm.startsWith('it') || norm.includes('ital')) return 'IT';

  return 'US';
}

interface CountryFlagIconProps {
  countryOrLang: string;
  className?: string;
}

/**
 * Authentic 4:3 SVG country & regional flags bundled locally from flag-icons (MIT).
 */
export const CountryFlagIcon: React.FC<CountryFlagIconProps> = React.memo(
  ({ countryOrLang, className = 'w-5 h-3.5' }) => {
    const code = resolveCountryCodeFromLanguage(countryOrLang);
    const src = FLAG_SVG_DATA_URIS[code] || FLAG_SVG_DATA_URIS.US;

    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="eager"
        decoding="async"
        className={`${className} rounded-[3px] shrink-0 object-cover shadow-sm ring-1 ring-white/15 select-none bg-slate-900`}
      />
    );
  }
);
