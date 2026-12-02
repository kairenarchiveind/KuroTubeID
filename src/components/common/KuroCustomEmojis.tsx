import React from 'react';

export interface CustomEmojiProps {
  size?: number;
  className?: string;
}

export const EmojiClapper: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <rect x="3" y="8" width="18" height="13" rx="3" fill="#0f2544" stroke="#38bdf8" strokeWidth="1.6" />
    <path d="M3.5 8L6 3.5L20.5 6.2L18.5 10L3.5 8Z" fill="#1e3a5f" stroke="#7dd3fc" strokeWidth="1.4" />
    <polygon points="7,4.2 9.5,4.6 8.2,8.4 5.7,8" fill="#38bdf8" />
    <polygon points="12.5,5.1 15,5.6 13.7,9.2 11.2,8.8" fill="#f472b6" />
    <polygon points="10,12 10,17.5 15.5,14.75" fill="#fbbf24" />
    <circle cx="17.5" cy="17.5" r="1.4" fill="#34d399" />
  </svg>
);

export const EmojiSparkleCluster: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M11 2L12.7 7.3L18 9L12.7 10.7L11 16L9.3 10.7L4 9L9.3 7.3L11 2Z"
      fill="#38bdf8"
    />
    <path
      d="M18.5 12L19.5 15L22.5 16L19.5 17L18.5 20L17.5 17L14.5 16L17.5 15L18.5 12Z"
      fill="#f472b6"
    />
    <path
      d="M6 15.5L6.8 17.7L9 18.5L6.8 19.3L6 21.5L5.2 19.3L3 18.5L5.2 17.7L6 15.5Z"
      fill="#fbbf24"
    />
  </svg>
);

export const EmojiCalendarArt: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <rect x="3" y="4.5" width="18" height="16.5" rx="3.5" fill="#0d1e38" stroke="#38bdf8" strokeWidth="1.6" />
    <path d="M3 8.5C3 6.29 4.79 4.5 7 4.5H17C19.21 4.5 21 6.29 21 8.5V10H3V8.5Z" fill="#0284c7" />
    <rect x="7" y="2.2" width="2.2" height="4" rx="1.1" fill="#f472b6" />
    <rect x="14.8" y="2.2" width="2.2" height="4" rx="1.1" fill="#f472b6" />
    <polygon points="12,11.8 13.1,14.1 15.6,14.4 13.8,16.1 14.3,18.6 12,17.4 9.7,18.6 10.2,16.1 8.4,14.4 10.9,14.1" fill="#fbbf24" />
  </svg>
);

export const EmojiCrownGold: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M3.5 17.5L2.5 8L7.5 11.5L12 5L16.5 11.5L21.5 8L20.5 17.5H3.5Z"
      fill="#fbbf24"
      stroke="#fde68a"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <rect x="4" y="18.2" width="16" height="2.6" rx="1.3" fill="#d97706" />
    <circle cx="12" cy="13.5" r="1.6" fill="#38bdf8" />
    <circle cx="7.2" cy="14.6" r="1.1" fill="#f472b6" />
    <circle cx="16.8" cy="14.6" r="1.1" fill="#f472b6" />
  </svg>
);

export const EmojiFireAura: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M12.5 2.5C13.6 6.1 18.2 8.2 18.2 13.8C18.2 17.6 15.5 20.8 12 20.8C8.3 20.8 5.8 18 5.8 14.3C5.8 11.4 7.5 9.2 9.2 7.8C8.9 9.7 9.9 11 11.2 11.2C10.5 8.1 11.1 5.1 12.5 2.5Z"
      fill="#f43f5e"
    />
    <path
      d="M12 10.5C13.6 12.3 15 13.7 15 15.8C15 17.7 13.7 19.2 12 19.2C10.3 19.2 9 17.7 9 15.8C9 14.2 10 13 11 12.2C11 13.1 11.5 13.7 12.1 13.8C11.9 12.7 11.8 11.6 12 10.5Z"
      fill="#fbbf24"
    />
  </svg>
);

export const EmojiMusicNote: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path d="M9.5 16.5V5.5L19.5 3.5V14.5" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7" cy="17.5" r="3" fill="#f472b6" />
    <circle cx="17" cy="15.5" r="3" fill="#38bdf8" />
    <circle cx="6.2" cy="16.7" r="0.9" fill="#fbcfe8" />
    <circle cx="16.2" cy="14.7" r="0.9" fill="#bae6fd" />
  </svg>
);

export const EmojiStarBurst: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <polygon
      points="12,2.5 14.8,8.3 21.2,9.2 16.6,13.7 17.7,20.1 12,17 6.3,20.1 7.4,13.7 2.8,9.2 9.2,8.3"
      fill="#fbbf24"
      stroke="#fde68a"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2.2" fill="#fffbeb" />
  </svg>
);

export const EmojiSpeechSub: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M4 5.5C4 4.12 5.12 3 6.5 3H17.5C18.88 3 20 4.12 20 5.5V14.5C20 15.88 18.88 17 17.5 17H11L6.5 20.5V17H6.5C5.12 17 4 15.88 4 14.5V5.5Z"
      fill="#0d2542"
      stroke="#38bdf8"
      strokeWidth="1.6"
    />
    <rect x="7" y="7.5" width="10" height="2" rx="1" fill="#38bdf8" />
    <rect x="7" y="11" width="6.5" height="2" rx="1" fill="#f472b6" />
    <circle cx="16.2" cy="12" r="1.2" fill="#fbbf24" />
  </svg>
);

export const EmojiMicWave: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <rect x="8.5" y="3" width="7" height="11" rx="3.5" fill="#a855f7" stroke="#e9d5ff" strokeWidth="1.2" />
    <path d="M5.5 11.5C5.5 15.09 8.41 18 12 18C15.59 18 18.5 15.09 18.5 11.5" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="12" y1="18" x2="12" y2="21.5" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="9" y1="21.5" x2="15" y2="21.5" stroke="#f472b6" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="7" r="1.2" fill="#fde047" />
  </svg>
);

export const EmojiTrophyCoin: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path d="M7 4H17V10.5C17 13.26 14.76 15.5 12 15.5C9.24 15.5 7 13.26 7 10.5V4Z" fill="#fbbf24" />
    <path d="M7 6H4.5C4.5 9.2 5.4 10.8 7 11.2" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M17 6H19.5C19.5 9.2 18.6 10.8 17 11.2" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="10.6" y="15.5" width="2.8" height="3" fill="#d97706" />
    <rect x="8" y="18.5" width="8" height="2.5" rx="1.2" fill="#f59e0b" />
    <circle cx="12" cy="9" r="2" fill="#38bdf8" />
  </svg>
);

export const EmojiKuroWink: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <circle cx="12" cy="11.5" r="7.5" fill="#38bdf8" />
    <path d="M5.2 9.5C7 7.5 17 7.5 18.8 9.5L18.4 7.5C16 6 8 6 5.6 7.5L5.2 9.5Z" fill="#1e3a8a" />
    <path d="M7.5 12.2C8.3 11.3 9.5 11.3 10.2 12.2" stroke="#082f49" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="15" cy="12" r="1.4" fill="#082f49" />
    <circle cx="15.4" cy="11.5" r="0.45" fill="#ffffff" />
    <circle cx="7.4" cy="14.2" r="1.1" fill="#f472b6" />
    <circle cx="16.6" cy="14.2" r="1.1" fill="#f472b6" />
    <path d="M10.4 14.8C11.2 15.8 12.8 15.8 13.6 14.8" stroke="#082f49" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="7.5" cy="19.5" r="1.8" fill="#0ea5e9" />
    <circle cx="12" cy="20" r="1.8" fill="#0ea5e9" />
    <circle cx="16.5" cy="19.5" r="1.8" fill="#0ea5e9" />
  </svg>
);

export const EmojiSunDay: React.FC<CustomEmojiProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <circle cx="12" cy="12" r="5" fill="#fbbf24" />
    <path
      d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
      stroke="#fde047"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const EmojiMoonNight: React.FC<CustomEmojiProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5A7.5 7.5 0 1 0 19.5 14.5Z"
      fill="#818cf8"
      stroke="#c7d2fe"
      strokeWidth="1.3"
    />
    <circle cx="16.5" cy="6.5" r="1.2" fill="#fbbf24" />
    <circle cx="19" cy="10" r="0.9" fill="#38bdf8" />
  </svg>
);

export const EmojiCompassZone: React.FC<CustomEmojiProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <circle cx="12" cy="12" r="9" fill="#0d2542" stroke="#34d399" strokeWidth="1.6" />
    <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="#f472b6" />
    <polygon points="15.5,8.5 13.5,13.5 10.5,10.5" fill="#38bdf8" />
    <circle cx="12" cy="12" r="1.2" fill="#ffffff" />
  </svg>
);

export const EmojiHeartPop: React.FC<CustomEmojiProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M12 20.5L10.6 19.2C5.6 14.7 2.5 11.9 2.5 8.4C2.5 5.6 4.7 3.5 7.5 3.5C9.1 3.5 10.7 4.3 12 5.6C13.3 4.3 14.9 3.5 16.5 3.5C19.3 3.5 21.5 5.6 21.5 8.4C21.5 11.9 18.4 14.7 13.4 19.2L12 20.5Z"
      fill="#f472b6"
    />
    <circle cx="8" cy="7.5" r="1.2" fill="#fbcfe8" />
  </svg>
);

export const EmojiDanceRibbon: React.FC<CustomEmojiProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path d="M5 17C8 12 10 8 15 5C18 3.2 20 5.5 17.5 8.5C14.5 12 11 15 19 19" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="6" cy="7" r="2" fill="#fbbf24" />
    <circle cx="17" cy="14" r="1.5" fill="#38bdf8" />
  </svg>
);

export const EmojiRetroBroadcastTv: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path d="M8.5 3L12 6.8L15.8 2.8" stroke="#fbbf24" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="2.5" y="6.8" width="19" height="14" rx="3" fill="#0f2544" stroke="#38bdf8" strokeWidth="1.6" />
    <rect x="4.6" y="9" width="11.2" height="9.6" rx="1.8" fill="#061224" stroke="#2596be" strokeWidth="1.2" />
    <polygon points="8.6,11.6 8.6,16.2 12.6,13.9" fill="#38bdf8" />
    <circle cx="18.5" cy="11.2" r="1.3" fill="#f472b6" />
    <circle cx="18.5" cy="15.2" r="1.3" fill="#fbbf24" />
    <line x1="17.2" y1="18" x2="19.8" y2="18" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const EmojiTicketStub: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M3 7.5A2 2 0 0 1 5 5.5H19A2 2 0 0 1 21 7.5V10A2 2 0 0 0 21 14V16.5A2 2 0 0 1 19 18.5H5A2 2 0 0 1 3 16.5V14A2 2 0 0 0 3 10V7.5Z"
      fill="#1b1433"
      stroke="#f472b6"
      strokeWidth="1.6"
    />
    <line x1="15.5" y1="6.5" x2="15.5" y2="17.5" stroke="#f472b6" strokeWidth="1.3" strokeDasharray="2 2" />
    <polygon points="9.2,9.2 10.1,11.1 12.2,11.4 10.7,12.8 11.1,14.9 9.2,13.9 7.3,14.9 7.7,12.8 6.2,11.4 8.3,11.1" fill="#fbbf24" />
  </svg>
);

export const EmojiGuildCrest: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M12 2.4L19.5 5.6V11.8C19.5 16.5 16.2 20.1 12 21.8C7.8 20.1 4.5 16.5 4.5 11.8V5.6L12 2.4Z"
      fill="#0d2340"
      stroke="#38bdf8"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M12 6.2L15.4 12L12 17.5L8.6 12L12 6.2Z" fill="#fbbf24" />
    <circle cx="12" cy="12" r="1.7" fill="#0d2340" />
    <circle cx="12" cy="12" r="0.8" fill="#f472b6" />
  </svg>
);

export const EmojiHankoStamp: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#3a0f21" stroke="#fb7185" strokeWidth="1.8" />
    <rect x="6" y="6" width="12" height="12" rx="2.2" stroke="#fda4af" strokeWidth="1" strokeDasharray="2 1.5" />
    <path d="M9 12L11.2 14.3L15.5 9.6" stroke="#fde047" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const EmojiScrollBounty: React.FC<CustomEmojiProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    overflow="hidden"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <rect x="5" y="4" width="14" height="16" rx="2.5" fill="#1d1832" stroke="#fbbf24" strokeWidth="1.6" />
    <circle cx="5.5" cy="5.5" r="2" fill="#f59e0b" />
    <circle cx="18.5" cy="18.5" r="2" fill="#f59e0b" />
    <line x1="8.5" y1="9" x2="15.5" y2="9" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke="#f472b6" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="8.5" y1="16" x2="12.5" y2="16" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

