import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Language, ZoneDefinition } from '../../types';
import { ZoneVectorCover } from './ZoneVectorCover';
import { tx } from '../../i18n';

export interface ZoneStat {
  videoCount: number;
  totalViews: number;
}

export const ZoneDirectoryCard: React.FC<{
  zone: ZoneDefinition;
  stat?: ZoneStat;
  language: Language;
  onOpenZone: (zoneId: string) => void;
}> = ({ zone, stat, language, onOpenZone }) => {
  const title = language === 'id' ? zone.name : zone.nameEn;
  const tagline = (language === 'id' ? zone.tagline : zone.taglineEn) || '';
  const videoCount = stat?.videoCount ?? 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenZone(zone.id);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      data-sfx="navigation"
      onClick={() => onOpenZone(zone.id)}
      onKeyDown={handleKeyDown}
      data-testid={`zone_card_${zone.id}`}
      className="w-full rounded-2xl bg-[#0d1424] hover:bg-[#131d33] border border-[#1f2b44] hover:border-[#38bdf8] p-2.5 sm:p-3 flex flex-col gap-2.5 sm:gap-3 text-left cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
    >
      {/* 4:3 Cover Artwork without nested overflow-hidden clip layer */}
      <div
        className="w-full aspect-[4/3] shrink-0"
        style={{ aspectRatio: '4 / 3' }}
      >
        <ZoneVectorCover
          zoneId={zone.id}
          accentColor={zone.accentColor}
          alt={title}
          className="rounded-xl border border-[#24324d]"
        />
      </div>

      {/* Unclipped Category Metadata Footer */}
      <div className="w-full flex-1 flex flex-col justify-between gap-2 px-0.5 min-w-0">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center justify-between gap-1.5 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: zone.accentColor }}
                aria-hidden="true"
              />
              <h2 className="text-sm sm:text-base font-black text-white leading-snug break-words">
                {title}
              </h2>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </div>

          <p className="text-[11px] sm:text-xs font-medium text-slate-400 leading-snug break-words">
            {tagline}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-1.5 pt-2 border-t border-[#1b263d] text-[10px] sm:text-[11px] font-bold leading-snug">
          <span className="break-words" style={{ color: zone.accentColor }}>
            {zone.subCategories.length} {tx(language, "sub-categories", "sub-kategori")}
          </span>
          <span className="text-slate-400 shrink-0 tabular-nums">
            {videoCount > 0
              ? `${videoCount} ${tx(language, "videos", "video")}`
              : tx(language, "Explore", "Jelajahi")}
          </span>
        </div>
      </div>
    </div>
  );
};
