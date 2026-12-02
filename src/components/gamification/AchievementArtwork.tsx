import React from 'react';
import {
  Anchor,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Coins,
  Compass,
  Crown,
  Film,
  Flame,
  Flower2,
  Gem,
  Heart,
  MessageCircle,
  MessageSquare,
  Palette,
  Play,
  Radio,
  Shield,
  Sparkles,
  Star,
  Target,
  ThumbsUp,
  Trophy,
  Tv,
  Upload,
  Users,
  Video,
  Zap,
} from 'lucide-react';
import { BadgeRarity } from '../../types';

interface AchievementArtworkProps {
  achievementId: string;
  iconKey?: string;
  rarity: BadgeRarity;
  unlocked: boolean;
  className?: string;
}

interface ArtTheme {
  bgColor: string;
  glow: string;
  accent: string;
  secondary: string;
}

const RARITY_BG: Record<BadgeRarity, ArtTheme> = {
  common: {
    bgColor: '#09182b',
    glow: '#38bdf8',
    accent: '#7dd3fc',
    secondary: '#0ea5e9',
  },
  rare: {
    bgColor: '#0a1c30',
    glow: '#22d3ee',
    accent: '#67e8f9',
    secondary: '#2596be',
  },
  epic: {
    bgColor: '#14122e',
    glow: '#c084fc',
    accent: '#e879f9',
    secondary: '#38bdf8',
  },
  legendary: {
    bgColor: '#1e160c',
    glow: '#fbbf24',
    accent: '#fde68a',
    secondary: '#f59e0b',
  },
  limited: {
    bgColor: '#231122',
    glow: '#f472b6',
    accent: '#fbcfe8',
    secondary: '#c084fc',
  },
};

const LOCKED_THEME: ArtTheme = {
  bgColor: '#08101e',
  glow: '#475569',
  accent: '#64748b',
  secondary: '#334155',
};

export const AchievementArtwork: React.FC<AchievementArtworkProps> = React.memo(({
  achievementId,
  iconKey,
  rarity,
  unlocked,
  className = 'w-full h-24',
}) => {
  const activeTheme = RARITY_BG[rarity] || RARITY_BG.common;
  const theme = unlocked ? activeTheme : LOCKED_THEME;
  const goldPrimary = unlocked ? '#fbbf24' : '#78716c';
  const goldLight = unlocked ? '#fde047' : '#a8a29e';
  const cyanPrimary = unlocked ? '#38bdf8' : '#475569';
  const cyanLight = unlocked ? '#7dd3fc' : '#64748b';
  const cyanSoft = unlocked ? '#bae6fd' : '#64748b';
  const emeraldPrimary = unlocked ? '#34d399' : '#64748b';
  const pinkPrimary = unlocked ? '#f472b6' : '#64748b';
  const pinkLight = unlocked ? '#fbcfe8' : '#94a3b8';

  const renderScene = () => {
    switch (achievementId) {
      case 'ach_watch_1':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid slice" className="block w-full h-full" aria-hidden="true">
            <path d="M0 72 Q35 55 72 68 T145 62 T180 70 L180 96 L0 96 Z" fill={unlocked ? '#0e7490' : '#1e293b'} opacity="0.45" />
            <path d="M0 80 Q45 65 92 78 T180 76 L180 96 L0 96 Z" fill={cyanPrimary} opacity="0.35" />
            <circle cx="90" cy="44" r="24" fill="#07182c" stroke={cyanPrimary} strokeWidth="2.5" />
            <circle cx="90" cy="44" r="31" fill="none" stroke={cyanPrimary} strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
            <polygon points="84,33 84,55 103,44" fill={cyanLight} />
            <circle cx="52" cy="30" r="3" fill={cyanSoft} opacity="0.7" />
            <circle cx="128" cy="28" r="2.5" fill={cyanSoft} opacity="0.6" />
          </svg>
        );

      case 'ach_watch_10':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <rect x="46" y="20" width="88" height="52" rx="10" fill="#07182d" stroke={cyanPrimary} strokeWidth="2" />
            <rect x="53" y="27" width="74" height="38" rx="6" fill={unlocked ? '#0d2a4a' : '#111b2e'} />
            <polygon points="84,37 84,55 100,46" fill={cyanPrimary} />
            <path d="M68 78 L112 78" stroke={cyanLight} strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="30" r="2.5" fill={goldLight} opacity="0.8" />
            <circle cx="148" cy="34" r="3" fill={cyanLight} opacity="0.8" />
          </svg>
        );

      case 'ach_watch_25':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <rect x="24" y="28" width="132" height="40" rx="8" fill="#081a30" stroke={unlocked ? '#22d3ee' : '#475569'} strokeWidth="2" />
            <rect x="33" y="34" width="26" height="28" rx="4" fill={unlocked ? '#133a5c' : '#152033'} />
            <rect x="65" y="34" width="26" height="28" rx="4" fill={unlocked ? '#164e63' : '#19263b'} />
            <rect x="97" y="34" width="26" height="28" rx="4" fill={unlocked ? '#0e7490' : '#1e2d45'} />
            <rect x="129" y="34" width="18" height="28" rx="4" fill={unlocked ? '#22d3ee' : '#334155'} opacity="0.7" />
            <path d="M90 14 L94 22 L103 22 L96 27 L98 35 L90 30 L82 35 L84 27 L77 22 L86 22 Z" fill={goldPrimary} />
          </svg>
        );

      case 'ach_watch_50':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="48" r="32" fill="#111033" stroke={unlocked ? '#c084fc' : '#475569'} strokeWidth="2.5" />
            <circle cx="90" cy="48" r="23" fill="none" stroke={cyanPrimary} strokeWidth="1.5" strokeDasharray="5 3" />
            <polygon points="90,22 96,42 116,48 96,54 90,74 84,54 64,48 84,42" fill={unlocked ? '#e879f9' : '#64748b'} opacity="0.9" />
            <circle cx="90" cy="48" r="6" fill="#080d1d" stroke={goldLight} strokeWidth="2" />
          </svg>
        );

      case 'ach_min_30':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="48" r="28" fill="#07192e" stroke={cyanPrimary} strokeWidth="2.5" />
            <path d="M90 26 A22 22 0 0 1 90 70 Z" fill={unlocked ? '#0ea5e9' : '#334155'} opacity="0.4" />
            <line x1="90" y1="48" x2="90" y2="30" stroke={cyanSoft} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="90" y1="48" x2="104" y2="54" stroke={cyanPrimary} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="90" cy="48" r="3" fill="#e2e8f0" />
          </svg>
        );

      case 'ach_min_120':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid slice" className="block w-full h-full" aria-hidden="true">
            <path d="M0 80 Q45 69 90 78 T180 75 L180 96 L0 96 Z" fill={unlocked ? '#1e1b4b' : '#151c2e'} opacity="0.7" />
            <circle cx="90" cy="48" r="32" fill="#0d152e" stroke={unlocked ? '#818cf8' : '#475569'} strokeWidth="2" />
            <circle cx="90" cy="48" r="21" fill="none" stroke={cyanPrimary} strokeWidth="1.2" opacity="0.6" />
            <circle cx="90" cy="48" r="11" fill="none" stroke={unlocked ? '#c084fc' : '#64748b'} strokeWidth="1.2" opacity="0.8" />
            <line x1="90" y1="48" x2="112" y2="31" stroke={cyanPrimary} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="110" cy="33" r="3.5" fill={emeraldPrimary} />
          </svg>
        );

      case 'ach_cmt_1':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <ellipse cx="90" cy="64" rx="54" ry="16" fill="none" stroke={cyanPrimary} strokeWidth="1.5" opacity="0.35" />
            <ellipse cx="90" cy="64" rx="34" ry="9" fill="none" stroke={cyanLight} strokeWidth="1.8" opacity="0.6" />
            <rect x="56" y="20" width="68" height="38" rx="12" fill="#092038" stroke={cyanPrimary} strokeWidth="2.4" />
            <polygon points="82,58 92,58 84,68" fill="#092038" stroke={cyanPrimary} strokeWidth="2" strokeLinejoin="round" />
            <rect x="68" y="33" width="44" height="4" rx="2" fill={cyanSoft} />
            <rect x="68" y="42" width="28" height="4" rx="2" fill={cyanPrimary} />
          </svg>
        );

      case 'ach_cmt_10':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <rect x="34" y="20" width="64" height="36" rx="10" fill="#0a2540" stroke={unlocked ? '#22d3ee' : '#475569'} strokeWidth="2.2" />
            <rect x="44" y="31" width="38" height="4" rx="2" fill={unlocked ? '#a5f3fc' : '#64748b'} />
            <rect x="44" y="40" width="26" height="4" rx="2" fill={unlocked ? '#22d3ee' : '#475569'} />
            <rect x="82" y="38" width="64" height="36" rx="10" fill="#0e3148" stroke={emeraldPrimary} strokeWidth="2.2" />
            <rect x="92" y="49" width="40" height="4" rx="2" fill={unlocked ? '#a7f3d0' : '#64748b'} />
            <rect x="92" y="58" width="24" height="4" rx="2" fill={emeraldPrimary} />
            <circle cx="144" cy="22" r="3" fill={goldLight} />
          </svg>
        );

      case 'ach_cmt_30':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <ellipse cx="90" cy="48" rx="46" ry="30" fill={unlocked ? '#c084fc' : '#475569'} opacity="0.14" />
            <path d="M40 26 Q65 20 90 30 L90 74 Q65 66 40 72 Z" fill="#17163b" stroke={unlocked ? '#c084fc' : '#475569'} strokeWidth="2.2" />
            <path d="M140 26 Q115 20 90 30 L90 74 Q115 66 140 72 Z" fill="#1f1b4b" stroke={cyanPrimary} strokeWidth="2.2" />
            <line x1="51" y1="39" x2="78" y2="42" stroke={unlocked ? '#e9d5ff' : '#64748b'} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="51" y1="49" x2="76" y2="52" stroke={unlocked ? '#c084fc' : '#475569'} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="102" y1="42" x2="128" y2="39" stroke={cyanSoft} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="102" y1="52" x2="126" y2="49" stroke={cyanPrimary} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="90" cy="20" r="4" fill={goldLight} />
          </svg>
        );

      case 'ach_follow_1':
      case 'ach_follow_5':
      case 'ach_follow_12': {
        const count = achievementId === 'ach_follow_1' ? 1 : achievementId === 'ach_follow_5' ? 3 : 5;
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="44" r="30" fill="none" stroke={theme.accent} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
            {Array.from({ length: count }).map((_, i) => {
              const cx = count === 1 ? 90 : 48 + (i * 84) / Math.max(1, count - 1);
              const cy = i % 2 === 0 ? 48 : 38;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy - 6} r="7" fill={theme.accent} opacity="0.92" />
                  <path d={`M${cx - 11} ${cy + 14} Q${cx} ${cy + 2} ${cx + 11} ${cy + 14} Z`} fill={theme.glow} />
                </g>
              );
            })}
          </svg>
        );
      }

      case 'ach_share_1':
      case 'ach_share_10':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="52" r="10" fill={theme.glow} />
            <path d="M68 38 A30 30 0 0 1 112 38" fill="none" stroke={cyanLight} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M54 28 A46 46 0 0 1 126 28" fill="none" stroke={cyanPrimary} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <line x1="90" y1="52" x2="90" y2="82" stroke={cyanSoft} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="52" cy="60" r="5" fill={unlocked ? '#22d3ee' : '#475569'} />
            <circle cx="128" cy="60" r="5" fill={unlocked ? '#22d3ee' : '#475569'} />
            <line x1="82" y1="54" x2="57" y2="59" stroke={cyanPrimary} strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="98" y1="54" x2="123" y2="59" stroke={cyanPrimary} strokeWidth="1.5" strokeDasharray="3 2" />
          </svg>
        );

      case 'ach_up_1':
      case 'ach_up_5':
      case 'ach_up_15':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <rect x="48" y="28" width="84" height="48" rx="8" fill="#0d182b" stroke={theme.glow} strokeWidth="2.4" />
            <path d="M48 36 L132 36" stroke={theme.accent} strokeWidth="2" />
            <line x1="64" y1="28" x2="72" y2="36" stroke={theme.accent} strokeWidth="2.5" />
            <line x1="88" y1="28" x2="96" y2="36" stroke={theme.accent} strokeWidth="2.5" />
            <line x1="112" y1="28" x2="120" y2="36" stroke={theme.accent} strokeWidth="2.5" />
            <polygon points="90,42 103,56 95,56 95,68 85,68 85,56 77,56" fill={theme.accent} />
            {achievementId === 'ach_up_15' && (
              <polygon points="90,10 95,18 104,18 97,23 99,30 90,25 81,30 83,23 76,18 85,18" fill={goldPrimary} />
            )}
          </svg>
        );

      case 'ach_like_5':
      case 'ach_like_25':
      case 'ach_like_100':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="48" r="30" fill={theme.glow} opacity="0.18" />
            <path
              d="M90 70 C68 56 58 44 58 33 C58 24 65 18 74 18 C80 18 86 21 90 27 C94 21 100 18 106 18 C115 18 122 24 122 33 C122 44 112 56 90 70 Z"
              fill={theme.glow}
              stroke={theme.accent}
              strokeWidth="2"
            />
            <circle cx="48" cy="26" r="2.5" fill={goldLight} />
            <circle cx="132" cy="28" r="3" fill={goldLight} />
          </svg>
        );

      case 'ach_str_3':
      case 'ach_str_7':
      case 'ach_str_14':
      case 'ach_str_30':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <rect x="46" y="20" width="88" height="58" rx="10" fill="#0b182c" stroke={theme.glow} strokeWidth="2.2" />
            <rect x="46" y="20" width="88" height="16" rx="10" fill={theme.glow} opacity="0.3" />
            <path d="M90 42 C96 49 102 55 102 62 A12 12 0 1 1 78 62 C78 55 84 49 90 42 Z" fill={goldPrimary} />
            <path d="M90 52 C93 56 95 59 95 62 A5 5 0 1 1 85 62 C85 59 87 56 90 52 Z" fill={unlocked ? '#fef08a' : '#d6d3d1'} />
          </svg>
        );

      case 'ach_lvl_2':
      case 'ach_lvl_4':
      case 'ach_lvl_6':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <polygon points="90,14 128,32 120,72 90,84 60,72 52,32" fill="#0d1b32" stroke={theme.glow} strokeWidth="2.5" />
            <polygon points="90,22 118,36 112,66 90,76 68,66 62,36" fill={theme.glow} opacity="0.2" />
            <polygon points="90,31 96,43 109,45 99,54 102,67 90,60 78,67 81,54 71,45 84,43" fill={theme.accent} />
          </svg>
        );

      case 'ach_mis_1':
      case 'ach_mis_10':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <circle cx="90" cy="48" r="30" fill="#081a30" stroke={theme.glow} strokeWidth="2.5" />
            <circle cx="90" cy="48" r="20" fill="none" stroke={theme.accent} strokeWidth="2" />
            <circle cx="90" cy="48" r="9" fill={theme.glow} opacity="0.35" />
            <path d="M79 48 L87 56 L104 39" fill="none" stroke={emeraldPrimary} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case 'ach_coins_200':
      case 'ach_coins_1000':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid slice" className="block w-full h-full" aria-hidden="true">
            <path d="M0 78 Q45 66 90 78 T180 76 L180 96 L0 96 Z" fill={unlocked ? '#0e7490' : '#1e293b'} opacity="0.45" />
            <rect x="44" y="22" width="92" height="54" rx="12" fill="#131932" stroke={goldPrimary} strokeWidth="2.4" />
            <rect x="52" y="30" width="76" height="38" rx="8" fill="#090f20" stroke={unlocked ? '#c084fc' : '#475569'} strokeWidth="1.5" />
            <circle cx="32" cy="24" r="3" fill={goldLight} opacity="0.85" />
            <circle cx="148" cy="24" r="2.5" fill={cyanLight} opacity="0.85" />
            <circle cx={achievementId === 'ach_coins_1000' ? 81 : 90} cy="49" r="14" fill={goldPrimary} stroke={goldLight} strokeWidth="2.5" />
            <circle cx={achievementId === 'ach_coins_1000' ? 81 : 90} cy="49" r="9" fill="#92400e" opacity="0.45" />
            <path
              d={`M${achievementId === 'ach_coins_1000' ? 78 : 87} 43 L${achievementId === 'ach_coins_1000' ? 78 : 87} 55 M${achievementId === 'ach_coins_1000' ? 84 : 93} 43 L${achievementId === 'ach_coins_1000' ? 79 : 88} 49 L${achievementId === 'ach_coins_1000' ? 85 : 94} 55`}
              fill="none"
              stroke={goldLight}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {achievementId === 'ach_coins_1000' && (
              <>
                <circle cx="102" cy="52" r="11" fill={goldLight} stroke="#d97706" strokeWidth="2" />
                <circle cx="102" cy="52" r="7" fill="#78350f" opacity="0.4" />
              </>
            )}
          </svg>
        );

      case 'ach_cos_1':
      case 'ach_cos_5':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid meet" className="block w-full h-full" aria-hidden="true">
            <polygon points="90,16 116,42 90,80 64,42" fill="#102945" stroke={cyanPrimary} strokeWidth="2.4" />
            <line x1="64" y1="42" x2="116" y2="42" stroke={cyanSoft} strokeWidth="1.8" />
            <line x1="90" y1="16" x2="90" y2="80" stroke={cyanLight} strokeWidth="1.5" opacity="0.6" />
            <circle cx="48" cy="36" r="3.5" fill={pinkPrimary} />
            <circle cx="132" cy="36" r="3.5" fill={goldPrimary} />
          </svg>
        );

      case 'ach_seasonal_sakura_wave':
        return (
          <svg width="180" height="96" overflow="hidden" viewBox="0 0 180 96" preserveAspectRatio="xMidYMid slice" className="block w-full h-full" aria-hidden="true">
            <path d="M0 70 Q42 52 90 66 T180 60 L180 96 L0 96 Z" fill={unlocked ? '#be185d' : '#334155'} opacity="0.4" />
            <path d="M0 78 Q48 64 96 76 T180 72 L180 96 L0 96 Z" fill={pinkPrimary} opacity="0.45" />
            <circle cx="90" cy="42" r="14" fill={pinkPrimary} opacity="0.9" />
            <circle cx="90" cy="42" r="6" fill={goldLight} />
            <ellipse cx="66" cy="34" rx="8" ry="4" transform="rotate(-25 66 34)" fill={pinkLight} />
            <ellipse cx="116" cy="30" rx="8" ry="4" transform="rotate(25 116 30)" fill={unlocked ? '#f9a8d4' : '#64748b'} />
            <ellipse cx="126" cy="54" rx="6" ry="3.5" transform="rotate(-15 126 54)" fill={pinkLight} />
          </svg>
        );

      default: {
        const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
          play: Play,
          tv: Tv,
          flame: Flame,
          compass: Compass,
          clock: Anchor,
          anchor: Anchor,
          message: MessageCircle,
          book: BookOpen,
          users: Users,
          heart: Heart,
          shield: Shield,
          share: Radio,
          radio: Radio,
          upload: Upload,
          film: Film,
          crown: Crown,
          thumbsup: ThumbsUp,
          star: Star,
          trophy: Trophy,
          calendar: Calendar,
          zap: Zap,
          award: Award,
          gem: Gem,
          check: CheckCircle2,
          target: Target,
          sparkles: Sparkles,
          palette: Palette,
          video: Video,
          msg: MessageSquare,
          flower: Flower2,
          coin: Coins,
        };
        const FallbackIcon = IconMap[iconKey || ''] || Trophy;
        return (
          <div className="w-full h-full flex items-center justify-center">
            <FallbackIcon className={`w-10 h-10 ${unlocked ? 'text-[#38bdf8]' : 'text-slate-500'}`} />
          </div>
        );
      }
    }
  };

  return (
    <div
      className={`w-full flex items-center justify-center ${className}`}
      style={{
        backgroundColor: unlocked ? theme.bgColor : '#08101e',
        contain: 'layout paint',
      }}
    >
      {renderScene()}
    </div>
  );
});
AchievementArtwork.displayName = 'AchievementArtwork';
