import React from 'react';
import {
  Anchor,
  Award,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Film,
  Flame,
  Flower2,
  Gem,
  Heart,
  MessageSquare,
  Palette,
  Play,
  Radio,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  ThumbsUp,
  Trophy,
  Tv,
  Upload,
  Users,
  Zap,
} from 'lucide-react';
import { BadgeRarity, Language } from '../../types';
import { enSeed, getLocaleUi } from '../../i18n';
import { CoinIcon } from '../icons/KuroIcons';

export const RARITY_STYLE_MAP: Record<
  BadgeRarity,
  { ring: string; bg: string; labelId: string; labelEn: string; text: string }
> = {
  common: {
    ring: 'border-slate-500/50',
    bg: 'from-slate-700/40 to-slate-900/80',
    labelId: 'Umum',
    labelEn: enSeed.ui.badgeRarityLabels.common,
    text: 'text-slate-300',
  },
  rare: {
    ring: 'border-[#38bdf8]/60',
    bg: 'from-sky-500/25 to-slate-900/90',
    labelId: 'Langka',
    labelEn: enSeed.ui.badgeRarityLabels.rare,
    text: 'text-[#38bdf8]',
  },
  epic: {
    ring: 'border-purple-400/70',
    bg: 'from-purple-500/30 to-slate-900/90',
    labelId: 'Epik',
    labelEn: enSeed.ui.badgeRarityLabels.epic,
    text: 'text-purple-300',
  },
  legendary: {
    ring: 'border-amber-400/80',
    bg: 'from-amber-400/30 via-orange-500/20 to-slate-900/90',
    labelId: 'Legendaris',
    labelEn: enSeed.ui.badgeRarityLabels.legendary,
    text: 'text-amber-300',
  },
  limited: {
    ring: 'border-pink-400/80',
    bg: 'from-pink-500/30 via-rose-500/20 to-slate-900/90',
    labelId: 'Terbatas',
    labelEn: enSeed.ui.badgeRarityLabels.limited,
    text: 'text-pink-300',
  },
};

export function getBadgeRarityLabel(rarity: BadgeRarity, language: Language): string {
  const style = RARITY_STYLE_MAP[rarity] || RARITY_STYLE_MAP.common;
  return getLocaleUi(language).badgeRarityLabels[rarity] || style.labelEn;
}

export interface BadgeIconProps {
  iconKey: string;
  rarity?: BadgeRarity;
  unlocked?: boolean;
  size?: number;
  className?: string;
}

export const BadgeIcon: React.FC<BadgeIconProps> = React.memo(({
  iconKey,
  rarity = 'common',
  unlocked = true,
  size = 20,
  className = '',
}) => {
  const style = RARITY_STYLE_MAP[rarity] || RARITY_STYLE_MAP.common;
  const iconCls = `${unlocked ? style.text : 'text-slate-500'} shrink-0`;

  const renderGlyph = () => {
    switch (iconKey) {
      case 'play':
        return <Play size={size} className={iconCls} />;
      case 'tv':
        return <Tv size={size} className={iconCls} />;
      case 'flame':
        return <Flame size={size} className={iconCls} />;
      case 'compass':
        return <Compass size={size} className={iconCls} />;
      case 'clock':
        return <Clock size={size} className={iconCls} />;
      case 'anchor':
        return <Anchor size={size} className={iconCls} />;
      case 'message':
        return <MessageSquare size={size} className={iconCls} />;
      case 'book':
        return <BookOpen size={size} className={iconCls} />;
      case 'users':
        return <Users size={size} className={iconCls} />;
      case 'heart':
        return <Heart size={size} className={iconCls} />;
      case 'shield':
        return <ShieldCheck size={size} className={iconCls} />;
      case 'share':
        return <Share2 size={size} className={iconCls} />;
      case 'radio':
        return <Radio size={size} className={iconCls} />;
      case 'upload':
        return <Upload size={size} className={iconCls} />;
      case 'film':
        return <Film size={size} className={iconCls} />;
      case 'crown':
        return <Crown size={size} className={iconCls} />;
      case 'thumbsup':
        return <ThumbsUp size={size} className={iconCls} />;
      case 'star':
        return <Star size={size} className={iconCls} />;
      case 'trophy':
        return <Trophy size={size} className={iconCls} />;
      case 'calendar':
        return <CalendarCheck2 size={size} className={iconCls} />;
      case 'zap':
        return <Zap size={size} className={iconCls} />;
      case 'award':
        return <Award size={size} className={iconCls} />;
      case 'gem':
        return <Gem size={size} className={iconCls} />;
      case 'check':
        return <CheckCircle2 size={size} className={iconCls} />;
      case 'target':
        return <Target size={size} className={iconCls} />;
      case 'coin':
        return <CoinIcon size={size} active={unlocked} />;
      case 'palette':
        return <Palette size={size} className={iconCls} />;
      case 'flower':
        return <Flower2 size={size} className={iconCls} />;
      case 'sparkles':
      default:
        return <Sparkles size={size} className={iconCls} />;
    }
  };

  return (
    <div
      className={`rounded-2xl border flex items-center justify-center ${
        unlocked ? `bg-gradient-to-br ${style.ring} ${style.bg}` : 'border-[#1e293b] bg-[#0a1222]'
      } ${className}`}
      style={{ width: size + 20, height: size + 20 }}
    >
      {renderGlyph()}
    </div>
  );
});
