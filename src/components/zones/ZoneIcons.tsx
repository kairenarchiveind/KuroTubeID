import React from 'react';

export const ZoneCustomIcon: React.FC<{
  zoneId: string;
  accentColor: string;
  size?: 'sm' | 'md' | 'lg';
  translucent?: boolean;
}> = ({ zoneId, accentColor, size = 'md', translucent = false }) => {
  const iconSize = size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const iconSvg = (() => {
    switch (zoneId) {
      case 'anime':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" stroke="none" />
            <path d="M7 2.5L9.5 5M17 2.5L14.5 5" />
          </svg>
        );
      case 'animasi':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" fill="currentColor" fillOpacity="0.22" />
            <path d="M5 19l2.5-2.5M18 19l1-3M14 19h5" />
          </svg>
        );
      case 'musik':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 17.5V6l11-2v11.5" />
            <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" fillOpacity="0.25" />
            <circle cx="17.5" cy="15.5" r="2.5" fill="currentColor" fillOpacity="0.25" />
            <path d="M9 10l11-2" />
          </svg>
        );
      case 'tari':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="5" r="2" fill="currentColor" fillOpacity="0.25" />
            <path d="M6.5 11.5L12 9l5.5-1.5M12 9v5.5l-3.5 5M12 14.5l4 4.5" />
          </svg>
        );
      case 'game':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="7" width="19" height="10" rx="5" fill="currentColor" fillOpacity="0.16" />
            <path d="M6.5 12h4M8.5 10v4" />
            <circle cx="15.5" cy="11" r="0.9" fill="currentColor" />
            <circle cx="17.5" cy="13" r="0.9" fill="currentColor" />
          </svg>
        );
      case 'pengetahuan':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z" fill="currentColor" fillOpacity="0.16" />
            <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v16h5.5a2.5 2.5 0 0 1 2.5 2.5V5.5z" />
          </svg>
        );
      case 'teknologi':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.2" />
            <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
          </svg>
        );
      case 'gaya-hidup':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20V11" />
            <path d="M12 11c0-4.5 3.5-7 7.5-7 0 4.5-2.5 7.5-7.5 7.5z" fill="currentColor" fillOpacity="0.22" />
            <path d="M12 13.5c0-3.5-2.8-5.5-6.5-5.5 0 3.5 2.2 6 6.5 6z" />
          </svg>
        );
      case 'kuliner':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16a8 8 0 0 1-16 0z" fill="currentColor" fillOpacity="0.2" />
            <path d="M8 19h8M7 6.5l1.5 2M12 5v3.5M17 6.5l-1.5 2" />
          </svg>
        );
      case 'hewan':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="10" r="5" fill="currentColor" fillOpacity="0.2" />
            <circle cx="10.2" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="13.8" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
            <path d="M7.5 14c-1.5 1.5-2 3.5-.5 4.5M10 15c0 2-1 4 0 5M14 15c0 2 1 4 0 5M16.5 14c1.5 1.5 2 3.5.5 4.5" />
          </svg>
        );
      case 'olahraga':
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 4h12v4a6 6 0 0 1-12 0V4z" fill="currentColor" fillOpacity="0.2" />
            <path d="M6 6H3.5A1.5 1.5 0 0 0 2 7.5V8a3 3 0 0 0 3 3h1M18 6h2.5A1.5 1.5 0 0 1 22 7.5V8a3 3 0 0 1-3 3h-1M12 14v5M8.5 19h7" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fillOpacity="0.16" />
            <path d="M7 4v16M17 4v16M3 8.5h4M3 15.5h4M17 8.5h4M17 15.5h4" />
          </svg>
        );
    }
  })();

  const boxClass =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : size === 'sm'
        ? 'w-8 h-8 rounded-lg'
        : 'w-9 h-9 rounded-xl';

  return (
    <span
      className={`${boxClass} shrink-0 flex items-center justify-center border ${
        translucent ? 'bg-[#081022]/90 shadow-md' : 'bg-[#121a2d]'
      }`}
      style={{
        color: accentColor,
        borderColor: `${accentColor}aa`,
      }}
    >
      {iconSvg}
    </span>
  );
};
