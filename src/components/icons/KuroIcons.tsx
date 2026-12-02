import React from 'react';
import { motion } from 'framer-motion';

export interface IconProps {
  size?: number | string;
  className?: string;
  active?: boolean;
  color?: string;
  onClick?: () => void;
}

// Base container for consistent clean SVG rendering
const BaseIcon: React.FC<{
  children: React.ReactNode;
  size?: number | string;
  className?: string;
  active?: boolean;
  hoverAnim?: any;
  tapAnim?: any;
}> = ({ children, size = 24, className = '', active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${active ? 'text-[#38bdf8]' : ''} ${className}`}
  >
    {children}
  </svg>
);

// 1. Home
export const HomeIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: -2, scale: 1.1 }}>
    {active ? (
      <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V14H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill="currentColor" fillOpacity="0.2" />
    ) : null}
    <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V14H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z" />
    <path d="M9 21V14H15V21" />
  </BaseIcon>
);

// 2. Shorts (Vertical video badge with pulse play)
export const ShortsIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ rotate: [-4, 4, 0], scale: 1.15 }}>
    <rect x="6" y="3" width="12" height="18" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
    <path d="M9 3H15" />
    <path d="M9 21H15" />
  </BaseIcon>
);

// 3. Subscriptions (Layered cards)
export const SubscriptionsIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: -2, scale: 1.1 }}>
    <path d="M4 6H20" />
    <path d="M6 3H18" />
    <rect x="3" y="9" width="18" height="12" rx="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M10 12L15 15L10 18V12Z" fill="currentColor" />
  </BaseIcon>
);

// 4. History (Clock with back arrow)
export const HistoryIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ rotate: -25, scale: 1.15 }}>
    <path d="M3 12A9 9 0 1 0 5.64 5.64L3 8" />
    <path d="M3 3V8H8" />
    <path d="M12 7V12L15 14" />
  </BaseIcon>
);

// 5. Playlist
export const PlaylistIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M4 6H15" />
    <path d="M4 12H15" />
    <path d="M4 18H11" />
    <path d="M17 14L21 16.5L17 19V14Z" fill="currentColor" />
  </BaseIcon>
);

// 6. Watch Later (Clock with bookmark notch)
export const WatchLaterIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <circle cx="12" cy="12" r="9" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M12 7V12L15.5 14" />
  </BaseIcon>
);

// 7. Like
export const LikeIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${active ? 'text-[#f472b6]' : ''} ${className}`}
  >
    <path
      d="M7 10V20M7 10L12 4C13 4 14 5 13.5 7L12.5 10H19C20.1 10 21 10.9 20.8 12L19.5 18.5C19.3 19.4 18.5 20 17.5 20H7M7 10H4C3.45 10 3 10.45 3 11V19C3 19.55 3.45 20 4 20H7"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.3 : 0}
    />
  </svg>
);

// 8. Dislike
export const DislikeIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: 2, scale: 1.15 }}>
    <path
      d="M17 14V4M17 14L12 20C11 20 10 19 10.5 17L11.5 14H5C3.9 14 3 13.1 3.2 12L4.5 5.5C4.7 4.6 5.5 4 6.5 4H17M17 14H20C20.55 14 21 13.55 21 13V5C21 4.45 20.55 4 20 4H17"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.2 : 0}
    />
  </BaseIcon>
);

// 9. Coin (Official KuroCoin artwork with rotating sparkle)
export const CoinIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <motion.img
    src="./KuroCoin.png"
    alt="KuroCoin"
    loading="eager"
    decoding="sync"
    style={{ width: size, height: size }}
    className={`inline-block shrink-0 object-contain select-none pointer-events-none ${className}`}
    whileHover={{ rotateY: 180, scale: 1.15 }}
    transition={{ duration: 0.4 }}
    onError={(e) => {
      const target = e.currentTarget;
      if (target.dataset.fallbackStep === '1') {
        target.dataset.fallbackStep = '2';
        target.src = '/assets/aistudio/KuroCoin_5704ae9a.png';
      } else if (!target.dataset.fallbackStep) {
        target.dataset.fallbackStep = '1';
        target.src = '/KuroCoin.png';
      }
    }}
  />
);

// 10. Favorite (Star with sparkle)
export const FavoriteIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block ${active ? 'text-[#fbbf24]' : ''} ${className}`}
    whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
  >
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      fill={active ? '#fbbf24' : 'none'}
      fillOpacity={active ? 0.3 : 0}
    />
  </motion.svg>
);

// 11. Share
export const ShareIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ scale: 1.15, rotate: 5 }}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </BaseIcon>
);

// 12. Download
export const DownloadIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: 2, scale: 1.15 }}>
    <path d="M21 15V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V15" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </BaseIcon>
);

// 13. Settings
export const SettingsIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${active ? 'text-[#38bdf8]' : ''} ${className}`}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

// 14. Notifications
export const NotificationsIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${active ? 'text-[#38bdf8]' : ''} ${className}`}
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

// 15. Search
export const SearchIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ scale: 1.15, rotate: 10 }}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </BaseIcon>
);

// 16. Upload (Cloud with arrow up)
export const UploadIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: -3, scale: 1.15 }}>
    <path d="M16 16L12 12L8 16" />
    <path d="M12 12V21" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9H16.74A8 8 0 1 0 3 16.3" />
  </BaseIcon>
);

// 17. Mic
export const MicIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </BaseIcon>
);

// 18. Subtitles (CC box)
export const SubtitlesIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="2" y="4" width="20" height="16" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M7 15H10" />
    <path d="M14 15H17" />
    <path d="M7 11H17" />
  </BaseIcon>
);

// 19. Dubbing / Audio Tracks (Headphones with wave)
export const DubbingIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ scale: 1.2 }}>
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    <path d="M10 12c.5-1 1.5-1.5 2-1.5s1.5.5 2 1.5" />
  </BaseIcon>
);

// 20. Video Tracks (Layers with camera lens)
export const VideoTracksIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polygon points="23 7 16 12 23 17 23 7" fill={active ? 'currentColor' : 'none'} />
    <rect x="1" y="5" width="15" height="14" rx="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
  </BaseIcon>
);

// 21. Quality (HD badge)
export const QualityIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="2" y="5" width="20" height="14" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M6 9V15M6 12H9M9 9V15" />
    <path d="M13 9H15C16.1 9 17 9.9 17 11V13C17 14.1 16.1 15 15 15H13V9Z" />
  </BaseIcon>
);

// 22. Speed (Speedometer/Gauge)
export const SpeedIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ rotate: [0, 30, 0] }}>
    <path d="M12 2A10 10 0 0 0 2 12c0 2.5 1 4.8 2.6 6.5L12 12l5.5 4.5A9.9 9.9 0 0 0 22 12A10 10 0 0 0 12 2z" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </BaseIcon>
);

// 23. PiP (Picture in Picture)
export const PipIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <rect x="12" y="11" width="8" height="6" rx="1.5" fill="currentColor" fillOpacity="0.4" />
  </BaseIcon>
);

// 24. Fullscreen
export const FullscreenIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ scale: 1.2 }}>
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
  </BaseIcon>
);

// 25. Theater Mode
export const TheaterModeIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="15" x2="22" y2="15" strokeDasharray="2 2" />
  </BaseIcon>
);

// 26. Danmaku (Bullet comments floating across screen)
export const DanmakuIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block ${active ? 'text-[#38bdf8]' : ''} ${className}`}
    whileHover={{ x: [0, 4, -2, 0] }}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M7 11h6" />
    <path d="M10 14h5" />
    <circle cx="16" cy="11" r="0.8" fill="currentColor" />
  </motion.svg>
);

// 27. Help Center (Pusat Bantuan - Lifebuoy / Help Badge)
export const HelpCenterIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ rotate: [0, -15, 15, 0], scale: 1.15 }}>
    <circle cx="12" cy="12" r="10" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
  </BaseIcon>
);

// 28. Wallet (Dompet Saya)
export const WalletIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ y: -2, scale: 1.15 }}>
    <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    <rect x="15" y="7" width="7" height="10" rx="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.25 : 0} />
    <circle cx="18.5" cy="12" r="1" fill="currentColor" />
  </BaseIcon>
);

// 29. Shell (Kerang / Shell Currency)
export const ShellIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active} hoverAnim={{ scale: 1.2, rotate: [0, -10, 10, 0] }}>
    <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 1.8 6.6 4.5 8.4L12 22l5.5-1.6C20.2 18.6 22 15.5 22 12c0-5.5-4.5-10-10-10z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M12 2v20M6.5 4.5c2.5 4 2.5 11 0 15M17.5 4.5c-2.5 4-2.5 11 0 15" />
  </BaseIcon>
);

// 30. KuroCoin alias
export const KuroCoinIcon: React.FC<IconProps> = CoinIcon;

// 31. Studio Icon (Creator Clapperboard / Slated Spark)
export const StudioIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="3" y="8" width="18" height="13" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M3 8L21 4L21 8" />
    <path d="M8 7L10.5 11" />
    <path d="M13.5 5.8L16 10" />
    <polygon points="10.5 12.5 15 15 10.5 17.5 10.5 12.5" fill="currentColor" />
  </BaseIcon>
);

// 32. Play Icon
export const PlayIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" fillOpacity={active ? 0.35 : 0.15} />
  </BaseIcon>
);

// 33. Pause Icon
export const PauseIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" />
    <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" />
  </BaseIcon>
);

// 34. Retry / Refresh Icon
export const RetryIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
    <polyline points="21 3 21 8 16 8" />
  </BaseIcon>
);

// 35. Trash / Delete Icon
export const TrashIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </BaseIcon>
);

// 36. Drag Handle / Grip Icon
export const DragHandleIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <circle cx="9" cy="6" r="1.2" fill="currentColor" />
    <circle cx="15" cy="6" r="1.2" fill="currentColor" />
    <circle cx="9" cy="12" r="1.2" fill="currentColor" />
    <circle cx="15" cy="12" r="1.2" fill="currentColor" />
    <circle cx="9" cy="18" r="1.2" fill="currentColor" />
    <circle cx="15" cy="18" r="1.2" fill="currentColor" />
  </BaseIcon>
);

// 37. Chapter Timeline Icon
export const ChapterIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <circle cx="4" cy="6" r="1.2" fill="currentColor" />
    <circle cx="4" cy="12" r="1.2" fill="currentColor" />
    <circle cx="4" cy="18" r="1.2" fill="currentColor" />
  </BaseIcon>
);

// 38. Analytics Chart Icon
export const AnalyticsIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 4 3 5-7" />
    <circle cx="20" cy="7" r="1.5" fill="currentColor" />
  </BaseIcon>
);

// 39. Schedule / Calendar Icon
export const ScheduleIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="3" y="4" width="18" height="17" rx="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M12 14v3l2 1" />
  </BaseIcon>
);

// 40. Report / Flag Icon
export const ReportIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <line x1="4" y1="22" x2="4" y2="15" />
  </BaseIcon>
);

// 41. Checkmark Icon
export const CheckIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polyline points="20 6 9 17 4 12" />
  </BaseIcon>
);

// 42. Close / Cross Icon
export const CloseIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </BaseIcon>
);

// 43. Chevron Down Icon
export const ChevronDownIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polyline points="6 9 12 15 18 9" />
  </BaseIcon>
);

// 44. Chevron Right Icon
export const ChevronRightIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polyline points="9 18 15 12 9 6" />
  </BaseIcon>
);

// 45. Plus Icon
export const PlusIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </BaseIcon>
);

// 46. Edit / Pencil Icon
export const EditIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </BaseIcon>
);

// 47. Filter Icon
export const FilterIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
  </BaseIcon>
);

// 48. Eye Icon
export const EyeIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </BaseIcon>
);

// 49. Eye Off Icon
export const EyeOffIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </BaseIcon>
);

// 50. Lock Icon
export const LockIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="3" y="11" width="18" height="11" rx="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </BaseIcon>
);

// 51. Shield / Moderation Icon
export const ShieldIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
  </BaseIcon>
);

// 52. Warn / Alert Triangle Icon
export const WarnIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
  </BaseIcon>
);

// 53. Ban Icon
export const BanIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <circle cx="12" cy="12" r="9" />
    <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
  </BaseIcon>
);

// 54. Sparkle AI Icon (for AI Subtitle Generation)
export const SparkleAiIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 2L14.2 8.2L20.5 10.5L14.2 12.8L12 19L9.8 12.8L3.5 10.5L9.8 8.2L12 2Z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.25 : 0} />
    <path d="M19 16L19.8 18.2L22 19L19.8 19.8L19 22L18.2 19.8L16 19L18.2 18.2L19 16Z" />
  </BaseIcon>
);

// 55. Card Overlay / End Screen Icon
export const CardOverlayIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <rect x="12" y="7" width="7" height="5" rx="1" fill="currentColor" fillOpacity={0.35} />
    <line x1="5" y1="16" x2="13" y2="16" />
  </BaseIcon>
);

// 56. Live / Premiere Broadcast Icon
export const LivePremiereIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
    <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    <path d="M4.93 19.07a10 10 0 0 1 0-14.14" />
  </BaseIcon>
);

// 57. Folder Queue Icon
export const FolderQueueIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.18 : 0} />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </BaseIcon>
);

// 58. Arrow Up / Down
export const ArrowUpIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </BaseIcon>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </BaseIcon>
);

// 59. Pin Icon
export const PinIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.25 : 0} />
  </BaseIcon>
);

// 60. Heart Icon
export const HeartIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.35 : 0} />
  </BaseIcon>
);

// 61. Community / Chat Bubble Icon
export const CommunityIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
  </BaseIcon>
);

// 62. Appeal / Balance Scale Icon
export const AppealIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M12 3v18" />
    <path d="M5 7h14" />
    <path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z" />
    <path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z" />
    <path d="M8 21h8" />
  </BaseIcon>
);

// 63. Save Draft / Floppy Icon
export const SaveDraftIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </BaseIcon>
);

// 64. Link Icon
export const LinkIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </BaseIcon>
);

// 65. Clock Icon
export const ClockIcon: React.FC<IconProps> = ({ size = 24, className = '', active = false }) => (
  <BaseIcon size={size} className={className} active={active}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 14" />
  </BaseIcon>
);
