import React from 'react';

export interface SubtitleLanguageOption {
  code: string;
  countryCode: string;
  label: string;
  nativeLabel: string;
}

export const SUBTITLE_LANGUAGE_CATALOG: SubtitleLanguageOption[] = [
  { code: 'id', countryCode: 'ID', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia' },
  { code: 'en', countryCode: 'US', label: 'English', nativeLabel: 'English (US)' },
  { code: 'ja', countryCode: 'JP', label: 'Japanese', nativeLabel: '日本語' },
  { code: 'zh', countryCode: 'CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文' },
  { code: 'ko', countryCode: 'KR', label: 'Korean', nativeLabel: '한국어' },
  { code: 'ms', countryCode: 'MY', label: 'Malay', nativeLabel: 'Bahasa Melayu' },
  { code: 'th', countryCode: 'TH', label: 'Thai', nativeLabel: 'ไทย' },
  { code: 'vi', countryCode: 'VN', label: 'Vietnamese', nativeLabel: 'Tiếng Việt' },
  { code: 'es', countryCode: 'ES', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'fr', countryCode: 'FR', label: 'French', nativeLabel: 'Français' },
  { code: 'de', countryCode: 'DE', label: 'German', nativeLabel: 'Deutsch' },
  { code: 'pt', countryCode: 'BR', label: 'Portuguese', nativeLabel: 'Português' },
  { code: 'ar', countryCode: 'SA', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'hi', countryCode: 'IN', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ru', countryCode: 'RU', label: 'Russian', nativeLabel: 'Русский' },
  { code: 'it', countryCode: 'IT', label: 'Italian', nativeLabel: 'Italiano' },
];

export function resolveCountryCodeFromLanguage(langOrCode?: string): string {
  const norm = (langOrCode || '').trim().toLowerCase();
  if (!norm) return 'US';
  if (norm.startsWith('id') || norm.includes('indo')) return 'ID';
  if (norm.startsWith('ja') || norm.startsWith('jp') || norm.includes('japan')) return 'JP';
  if (norm.startsWith('zh') || norm.startsWith('cn') || norm.includes('mandarin') || norm.includes('chin')) return 'CN';
  if (norm.startsWith('ko') || norm.startsWith('kr') || norm.includes('korea')) return 'KR';
  if (norm.startsWith('ms') || norm.startsWith('my') || norm.includes('malay')) return 'MY';
  if (norm.startsWith('th') || norm.includes('thai')) return 'TH';
  if (norm.startsWith('vi') || norm.startsWith('vn') || norm.includes('viet')) return 'VN';
  if (norm.startsWith('es') || norm.includes('span')) return 'ES';
  if (norm.startsWith('fr') || norm.includes('fren')) return 'FR';
  if (norm.startsWith('de') || norm.includes('germ')) return 'DE';
  if (norm.startsWith('pt') || norm.startsWith('br') || norm.includes('portug')) return 'BR';
  if (norm.startsWith('ar') || norm.startsWith('sa') || norm.includes('arab')) return 'SA';
  if (norm.startsWith('hi') || norm.startsWith('in') || norm.includes('hind')) return 'IN';
  if (norm.startsWith('ru') || norm.includes('russ')) return 'RU';
  if (norm.startsWith('it') || norm.includes('ital')) return 'IT';
  if (norm.startsWith('en-gb') || norm.includes('uk')) return 'GB';
  return 'US';
}

interface CountryFlagIconProps {
  countryOrLang: string;
  className?: string;
}

/**
 * Original geometric vector SVG flags — built from scratch with crisp vector paths (no AI assets, no OS emoji flags).
 */
export const CountryFlagIcon: React.FC<CountryFlagIconProps> = React.memo(({ countryOrLang, className = 'w-5 h-3.5' }) => {
  const code =
    countryOrLang.length === 2 && countryOrLang === countryOrLang.toUpperCase()
      ? countryOrLang
      : resolveCountryCodeFromLanguage(countryOrLang);

  return (
    <svg
      viewBox="0 0 28 20"
      className={`${className} rounded-[3px] shrink-0 shadow-sm ring-1 ring-white/15 overflow-hidden`}
      aria-hidden="true"
    >
      {code === 'ID' && (
        <>
          <rect width="28" height="10" fill="#DC2626" />
          <rect y="10" width="28" height="10" fill="#F8FAFC" />
        </>
      )}

      {code === 'JP' && (
        <>
          <rect width="28" height="20" fill="#F8FAFC" />
          <circle cx="14" cy="10" r="5" fill="#BE123C" />
        </>
      )}

      {code === 'CN' && (
        <>
          <rect width="28" height="20" fill="#DC2626" />
          <polygon points="5.5,3 6.2,5.1 8.4,5.1 6.6,6.4 7.3,8.5 5.5,7.2 3.7,8.5 4.4,6.4 2.6,5.1 4.8,5.1" fill="#FACC15" />
          <circle cx="10.2" cy="3.2" r="0.8" fill="#FACC15" />
          <circle cx="11.5" cy="5.0" r="0.8" fill="#FACC15" />
          <circle cx="11.5" cy="7.2" r="0.8" fill="#FACC15" />
          <circle cx="10.2" cy="9.0" r="0.8" fill="#FACC15" />
        </>
      )}

      {code === 'KR' && (
        <>
          <rect width="28" height="20" fill="#F8FAFC" />
          <path d="M14,5.5 A4.5,4.5 0 0,1 14,14.5 A2.25,2.25 0 0,1 14,10 A2.25,2.25 0 0,0 14,5.5 Z" fill="#E11D48" />
          <path d="M14,14.5 A4.5,4.5 0 0,1 14,5.5 A2.25,2.25 0 0,1 14,10 A2.25,2.25 0 0,0 14,14.5 Z" fill="#1D4ED8" />
          <rect x="4" y="4" width="3.5" height="0.9" transform="rotate(-35 5.75 4.45)" fill="#0F172A" />
          <rect x="4.8" y="5.5" width="3.5" height="0.9" transform="rotate(-35 6.55 5.95)" fill="#0F172A" />
          <rect x="19.5" y="13.5" width="3.5" height="0.9" transform="rotate(-35 21.25 13.95)" fill="#0F172A" />
          <rect x="20.3" y="15.0" width="3.5" height="0.9" transform="rotate(-35 22.05 15.45)" fill="#0F172A" />
        </>
      )}

      {code === 'MY' && (
        <>
          <rect width="28" height="20" fill="#F8FAFC" />
          {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((y, idx) => (
            <rect key={y} y={y} width="28" height="1.5" fill={idx % 2 === 0 ? '#DC2626' : '#F8FAFC'} />
          ))}
          <rect width="14" height="11" fill="#1E3A8A" />
          <circle cx="6.2" cy="5.5" r="3.2" fill="#FACC15" />
          <circle cx="7.4" cy="5.5" r="2.6" fill="#1E3A8A" />
          <circle cx="9.6" cy="5.5" r="1.5" fill="#FACC15" />
        </>
      )}

      {code === 'TH' && (
        <>
          <rect width="28" height="20" fill="#DC2626" />
          <rect y="3.3" width="28" height="13.4" fill="#F8FAFC" />
          <rect y="6.6" width="28" height="6.8" fill="#1E3A8A" />
        </>
      )}

      {code === 'VN' && (
        <>
          <rect width="28" height="20" fill="#DC2626" />
          <polygon points="14,4.2 15.4,8.4 19.8,8.4 16.2,11 17.6,15.2 14,12.6 10.4,15.2 11.8,11 8.2,8.4 12.6,8.4" fill="#FACC15" />
        </>
      )}

      {code === 'ES' && (
        <>
          <rect width="28" height="5" fill="#DC2626" />
          <rect y="5" width="28" height="10" fill="#FACC15" />
          <rect y="15" width="28" height="5" fill="#DC2626" />
          <rect x="6" y="7.5" width="3" height="5" rx="0.8" fill="#B91C1C" />
        </>
      )}

      {code === 'FR' && (
        <>
          <rect width="9.33" height="20" fill="#1D4ED8" />
          <rect x="9.33" width="9.34" height="20" fill="#F8FAFC" />
          <rect x="18.67" width="9.33" height="20" fill="#DC2626" />
        </>
      )}

      {code === 'DE' && (
        <>
          <rect width="28" height="6.67" fill="#0F172A" />
          <rect y="6.67" width="28" height="6.67" fill="#DC2626" />
          <rect y="13.34" width="28" height="6.66" fill="#FACC15" />
        </>
      )}

      {code === 'BR' && (
        <>
          <rect width="28" height="20" fill="#16A34A" />
          <polygon points="14,2.5 25,10 14,17.5 3,10" fill="#FACC15" />
          <circle cx="14" cy="10" r="3.8" fill="#1E3A8A" />
          <path d="M10.5,9.8 Q14,8.5 17.5,10.5" stroke="#F8FAFC" strokeWidth="0.9" fill="none" />
        </>
      )}

      {code === 'SA' && (
        <>
          <rect width="28" height="20" fill="#15803D" />
          <rect x="6" y="7" width="16" height="1.6" rx="0.8" fill="#F8FAFC" />
          <rect x="8" y="10" width="12" height="1.4" rx="0.7" fill="#F8FAFC" />
          <rect x="7" y="13.2" width="14" height="1.2" rx="0.6" fill="#F8FAFC" />
        </>
      )}

      {code === 'IN' && (
        <>
          <rect width="28" height="6.67" fill="#F97316" />
          <rect y="6.67" width="28" height="6.67" fill="#F8FAFC" />
          <rect y="13.34" width="28" height="6.66" fill="#16A34A" />
          <circle cx="14" cy="10" r="2.2" fill="none" stroke="#1E3A8A" strokeWidth="1" />
          <circle cx="14" cy="10" r="0.6" fill="#1E3A8A" />
        </>
      )}

      {code === 'RU' && (
        <>
          <rect width="28" height="6.67" fill="#F8FAFC" />
          <rect y="6.67" width="28" height="6.67" fill="#2563EB" />
          <rect y="13.34" width="28" height="6.66" fill="#DC2626" />
        </>
      )}

      {code === 'IT' && (
        <>
          <rect width="9.33" height="20" fill="#16A34A" />
          <rect x="9.33" width="9.34" height="20" fill="#F8FAFC" />
          <rect x="18.67" width="9.33" height="20" fill="#DC2626" />
        </>
      )}

      {code === 'GB' && (
        <>
          <rect width="28" height="20" fill="#1E3A8A" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#F8FAFC" strokeWidth="3.5" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#DC2626" strokeWidth="1.6" />
          <rect x="11.5" width="5" height="20" fill="#F8FAFC" />
          <rect y="7.5" width="28" height="5" fill="#F8FAFC" />
          <rect x="12.5" width="3" height="20" fill="#DC2626" />
          <rect y="8.5" width="28" height="3" fill="#DC2626" />
        </>
      )}

      {code === 'US' && (
        <>
          <rect width="28" height="20" fill="#F8FAFC" />
          {[0, 3, 6, 9, 12, 15, 18].map((y) => (
            <rect key={y} y={y} width="28" height="1.6" fill="#DC2626" />
          ))}
          <rect width="12.5" height="10.8" fill="#1E3A8A" />
          <circle cx="3" cy="2.6" r="0.65" fill="#F8FAFC" />
          <circle cx="6.2" cy="2.6" r="0.65" fill="#F8FAFC" />
          <circle cx="9.4" cy="2.6" r="0.65" fill="#F8FAFC" />
          <circle cx="4.6" cy="5.2" r="0.65" fill="#F8FAFC" />
          <circle cx="7.8" cy="5.2" r="0.65" fill="#F8FAFC" />
          <circle cx="3" cy="7.8" r="0.65" fill="#F8FAFC" />
          <circle cx="6.2" cy="7.8" r="0.65" fill="#F8FAFC" />
          <circle cx="9.4" cy="7.8" r="0.65" fill="#F8FAFC" />
        </>
      )}
    </svg>
  );
});
