import React from 'react';
import { getLevelConfig, getLocalizedLevelMeta } from '../../services/gamificationCatalog';
import type { Language } from '../../types';

export interface UserLevelBadgeProps {
  level?: number;
  showTitle?: boolean;
  language?: Language;
  size?: 'xs' | 'sm';
  className?: string;
}

const LEVEL_BADGE_STYLES: Record<number, { bg: string; text: string; border: string }> = {
  0: { bg: 'bg-[#1e293b]', text: 'text-slate-200', border: 'border-[#475569]' },
  1: { bg: 'bg-[#263449]', text: 'text-slate-100', border: 'border-[#64748b]' },
  2: { bg: 'bg-[#0f3d3b]', text: 'text-teal-300', border: 'border-[#14b8a6]' },
  3: { bg: 'bg-[#0c314d]', text: 'text-[#38bdf8]', border: 'border-[#38bdf8]' },
  4: { bg: 'bg-[#123952]', text: 'text-[#7dd3fc]', border: 'border-[#2596be]' },
  5: { bg: 'bg-[#232257]', text: 'text-indigo-200', border: 'border-[#818cf8]' },
  6: {
    bg: 'bg-[#33220c]',
    text: 'text-amber-200',
    border: 'border-[#fbbf24]',
  },
};

export const UserLevelBadge: React.FC<UserLevelBadgeProps> = React.memo(({
  level = 0,
  showTitle = false,
  language = 'en',
  size = 'xs',
  className = '',
}) => {
  const safeLevel = Math.min(6, Math.max(0, Math.round(Number(level) || 0)));
  const style = LEVEL_BADGE_STYLES[safeLevel] || LEVEL_BADGE_STYLES[0];
  const cfg = getLevelConfig(safeLevel);
  const titleText = getLocalizedLevelMeta(cfg, language).name;

  return (
    <span
      title={`Lv.${safeLevel} - ${titleText}`}
      aria-label={`Level ${safeLevel} ${titleText}`}
      className={`inline-flex items-center gap-1 rounded border font-black tracking-tight shrink-0 ${
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-1.5 py-[1px] text-[9px]'
      } ${style.bg} ${style.text} ${style.border} ${className}`}
    >
      <span>Lv{safeLevel}</span>
      {showTitle && <span className="font-bold">{titleText}</span>}
    </span>
  );
});
