import React, { useState } from 'react';
import { Trophy, Play, Crown, Sparkles } from 'lucide-react';
import { getLocalizedZoneList } from '../../data/zones';
import { Language, VideoItem } from '../../types';
import { safeMediaUrl, useMediaUrl } from '../../hooks/useMediaUrl';
import { formatViews } from '../../utils';
import { getIntlLocale, tx } from '../../i18n';

const RankThumbImg: React.FC<{
  src: string;
  fallbackSrc?: string;
  alt: string;
  featured?: boolean;
}> = ({ src, fallbackSrc, alt, featured = false }) => {
  const resolvedPrimary = useMediaUrl(src);
  const resolvedFallback = useMediaUrl(fallbackSrc);
  const primary = safeMediaUrl(resolvedPrimary, src) || '';
  const fallback = safeMediaUrl(resolvedFallback, fallbackSrc) || '';
  const [useFallback, setUseFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  const activeSrc = useFallback || !primary ? fallback : primary;
  const sizeClass = featured
    ? 'w-32 sm:w-40 aspect-video rounded-xl'
    : 'w-28 sm:w-32 aspect-video rounded-lg';

  if (!activeSrc || failed) {
    return (
      <div
        className={`${sizeClass} bg-[#141d31] border border-[#253352] shrink-0 flex items-center justify-center text-[#38bdf8]`}
      >
        <Play className="w-5 h-5" />
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      width={320}
      height={180}
      decoding="sync"
      onError={() => {
        if (!useFallback && fallback && fallback !== activeSrc) {
          setUseFallback(true);
        } else {
          setFailed(true);
        }
      }}
      className={`${sizeClass} object-cover bg-[#141d31] border border-[#253352] shrink-0 block`}
    />
  );
};

export const RankingList: React.FC<{
  rankings: { video: VideoItem; rankScore: number }[];
  showDemoBadge: boolean;
  language: Language;
  loading: boolean;
  onSelectVideo: (videoId: string) => void;
  showZoneLabel?: boolean;
}> = ({ rankings, showDemoBadge, language, loading, onSelectVideo, showZoneLabel = false }) => {
  if (loading) {
    return (
      <div className="space-y-3">
        <div className="w-full rounded-2xl overflow-hidden bg-[#0d1424] border border-[#1f2b44] animate-pulse">
          <div className="h-10 w-full bg-[#131e36]" />
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-32 sm:w-40 aspect-video rounded-xl bg-[#162038] shrink-0" />
            <div className="flex-1 space-y-2 min-w-0">
              <div className="h-4 w-3/4 rounded bg-[#162038]" />
              <div className="h-3 w-1/2 rounded bg-[#162038]" />
            </div>
          </div>
        </div>
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="w-full p-3 rounded-2xl bg-[#0d1424] border border-[#1f2b44] flex items-center gap-3 animate-pulse"
          >
            <div className="w-8 h-8 rounded-lg bg-[#162038] shrink-0" />
            <div className="w-28 aspect-video rounded-lg bg-[#162038] shrink-0" />
            <div className="flex-1 space-y-2 min-w-0">
              <div className="h-3.5 w-3/4 rounded bg-[#162038]" />
              <div className="h-3 w-1/2 rounded bg-[#162038]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (rankings.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-[#0d1424] border border-[#1f2b44] text-center text-xs sm:text-sm text-slate-400">
        {tx(language, "No videos available to rank in this category yet.", "Belum ada video untuk dihitung peringkatnya pada kategori ini.")}
      </div>
    );
  }

  const localizedZones = getLocalizedZoneList(language);
  const findZone = (rawId?: string) =>
    rawId ? localizedZones.find((z) => z.id === rawId.toLowerCase()) : undefined;
  const champion = rankings[0];
  const rest = rankings.slice(1);
  const champZone = findZone(champion.video.zone || champion.video.category);

  return (
    <div className="space-y-3">
      {/* #1 Featured Champion Card */}
      <div
        role="button"
        tabIndex={0}
        data-sfx="navigation"
        onClick={() => onSelectVideo(champion.video.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectVideo(champion.video.id);
          }
        }}
        data-testid="ranking_champion_card"
        className="w-full rounded-2xl overflow-hidden border border-[#ca8a04] bg-[#111728] hover:bg-[#151d33] text-left flex flex-col cursor-pointer select-none"
      >
        <div className="w-full px-3.5 py-2.5 bg-[#161e34] border-b border-[#3a2e14] flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400 text-[#00040C] text-[10px] sm:text-[11px] font-black uppercase tracking-wide">
            <Crown className="w-3.5 h-3.5 shrink-0" />
            <span>{tx(language, "#1 Champion", "#1 Juara Zona")}</span>
          </span>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#091020] border border-amber-400/50 text-[11px] font-black text-amber-300 tabular-nums">
            <Trophy className="w-3.5 h-3.5 shrink-0" />
            <span>{champion.rankScore.toLocaleString(getIntlLocale(language))}</span>
          </span>
        </div>

        <div className="p-3.5 sm:p-4 flex items-start gap-3 sm:gap-4">
          <RankThumbImg
            src={champion.video.thumbnailUrl}
            fallbackSrc={champion.video.thumbnailFallbackUrl}
            alt={champion.video.title}
            featured
          />

          <div className="flex-1 min-w-0 space-y-1.5">
            {(champion.video.isDemo && showDemoBadge) || (showZoneLabel && champZone) ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {champion.video.isDemo && showDemoBadge && (
                  <span className="px-1.5 py-0.5 rounded bg-[#2b2110] border border-[#6e5119] text-amber-300 text-[9px] font-black shrink-0">
                    DEMO
                  </span>
                )}
                {showZoneLabel && champZone && (
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#16223b] border border-[#24324d] text-[10px] font-bold shrink-0"
                    style={{ color: champZone.accentColor }}
                  >
                    <Sparkles className="w-2.5 h-2.5 shrink-0" />
                    <span>{champZone.nameEn}</span>
                  </span>
                )}
              </div>
            ) : null}

            <div className="text-sm sm:text-base font-black text-white leading-snug break-words line-clamp-2">
              {champion.video.title}
            </div>

            <div className="text-[11px] sm:text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-slate-200 font-semibold break-words">
                {champion.video.channelName}
              </span>
              <span>•</span>
              <span>{champion.video.duration}</span>
              <span>•</span>
              <span>{formatViews(champion.video.views, language)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ranks #2, #3, #4+ */}
      {rest.map(({ video, rankScore }, offsetIdx) => {
        const idx = offsetIdx + 1;
        const zoneDef = findZone(video.zone || video.category);
        const accent = zoneDef?.accentColor || '#38bdf8';

        const rankTone =
          idx === 1
            ? {
                card: 'bg-[#111829] border-[#64748b] hover:bg-[#162036]',
                badge: 'bg-slate-200 text-[#00040C]',
              }
            : idx === 2
              ? {
                  card: 'bg-[#141726] border-[#92400e] hover:bg-[#191d30]',
                  badge: 'bg-amber-700 text-white',
                }
              : {
                  card: 'bg-[#0c1324] border-[#1f2b44] hover:bg-[#121c33]',
                  badge: 'bg-[#162038] text-slate-200 border border-[#273657]',
                };

        return (
          <div
            key={video.id}
            role="button"
            tabIndex={0}
            data-sfx="navigation"
            onClick={() => onSelectVideo(video.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectVideo(video.id);
              }
            }}
            className={`w-full min-h-[56px] p-3 sm:p-3.5 rounded-2xl overflow-hidden border text-left flex items-start gap-3 sm:gap-3.5 cursor-pointer select-none ${rankTone.card}`}
          >
            <div className="flex flex-col items-center gap-1.5 shrink-0 pt-0.5">
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${rankTone.badge}`}
              >
                #{idx + 1}
              </span>
              {zoneDef && (
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
              )}
            </div>

            <RankThumbImg
              src={video.thumbnailUrl}
              fallbackSrc={video.thumbnailFallbackUrl}
              alt={video.title}
            />

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {video.isDemo && showDemoBadge && (
                  <span className="px-1.5 py-0.5 rounded bg-[#2b2110] border border-[#6e5119] text-amber-300 text-[9px] font-black shrink-0">
                    DEMO
                  </span>
                )}
                {showZoneLabel && zoneDef && (
                  <span
                    className="px-1.5 py-0.5 rounded-md bg-[#141e33] border border-[#253352] text-[10px] font-bold shrink-0"
                    style={{ color: accent }}
                  >
                    {zoneDef.nameEn}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#241c10] border border-[#5e4618] text-[10px] font-bold text-amber-300 shrink-0 tabular-nums">
                  <Trophy className="w-3 h-3 shrink-0" />
                  <span>{rankScore.toLocaleString(getIntlLocale(language))}</span>
                </span>
              </div>

              <div className="text-xs sm:text-sm font-bold text-white leading-snug break-words line-clamp-2">
                {video.title}
              </div>

              <div className="text-[11px] sm:text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="text-slate-200 font-semibold break-words">
                  {video.channelName}
                </span>
                <span>•</span>
                <span>{video.duration}</span>
                <span>•</span>
                <span>{formatViews(video.views, language)}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
