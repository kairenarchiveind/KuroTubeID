import React from 'react';
import { Crown, Flame, Gem, Sparkles, Star, Zap } from 'lucide-react';
import type { FrameCraftSlug, FrameVisualStyle, ThemeVisualStyle } from '../../services/shopFramesThemesCatalog';
import type { DanmakuVisualStyle } from '../../services/shopDanmakuStickersCatalog';
import type { ConsumableVisualStyle } from '../../services/shopConsumablesCatalog';
import { FrameArtworkSvg } from './FrameArtworkSvg';
import { ThemeSceneSvg } from './ThemeSceneSvg';
import { DanmakuArtworkSvg } from './DanmakuArtworkSvg';
import { ConsumableArtifactSvg } from './ConsumableArtifactSvg';
import { getLocaleCatalogs, normalizeLanguage, tx } from '../../i18n';
import { useAppStore } from '../../store/useAppStore';
import type { Language } from '../../types';

const clampVisualLabel = (value: string, maxLen: number): string =>
  value.length > maxLen ? `${value.slice(0, maxLen - 1)}…` : value;

const FRAME_ART_MAP: Record<FrameCraftSlug, string> = {
  cyber_gold: 'cyber',
  crest: 'ocean',
  lattice: 'cyber',
  sakura: 'sakura',
  crown: 'crown',
  filigree: 'solaris',
  aurora: 'aurora',
  halo: 'jade',
  ocean: 'ocean',
  prism: 'prism',
  sigil: 'jade',
  vortex: 'violet',
  orbit: 'violet',
  beacon: 'crimson',
};

const VALID_THEME_BIOMES = new Set([
  'harbor',
  'kagero',
  'polar',
  'courtyard',
  'arcade',
  'trench',
  'loft',
  'bamboo',
  'shibuya',
  'observatory',
  'shrine',
  'vault',
]);

const DANMAKU_BANNER_MAP: Record<string, string> = {
  neon_glow: './shop-art/danmaku/cyan.webp',
  stream: './shop-art/danmaku/cyan.webp',
  dash: './shop-art/danmaku/cyan.webp',
  surge: './shop-art/danmaku/violet.webp',
  echo: './shop-art/danmaku/violet.webp',
  wave: './shop-art/danmaku/aurora.webp',
  gold_aurora: './shop-art/danmaku/emerald.webp',
  sakura_gradient: './shop-art/danmaku/sakura.webp',
  ribbon: './shop-art/danmaku/sakura.webp',
  drift: './shop-art/danmaku/indigo.webp',
  burst: './shop-art/danmaku/crimson.webp',
  pixel_retro: './shop-art/danmaku/crimson.webp',
  spark: './shop-art/danmaku/amber.webp',
  flash: './shop-art/danmaku/amber.webp',
};

const CONSUMABLE_ART_MAP: Record<string, string> = {
  streak_freeze: 'shield',
  aegis_core: 'shield',
  exp_elixir: 'elixir',
  coin_magnet: 'magnet',
  streak_charm: 'flame',
  danmu_boost: 'beacon',
  upload_turbo: 'rocket',
  premiere_pass: 'ticket',
  live_beacon: 'beacon',
  quest_scroll: 'scroll',
  badge_polish: 'gem',
  echo_amp: 'flame',
  archive_key: 'scroll',
  lucky_pearl: 'gem',
};

export const getDanmakuBannerSrc = (treatmentSlug: string): string =>
  DANMAKU_BANNER_MAP[treatmentSlug] || './shop-art/danmaku/cyan.webp';

export const getThemeBannerSrc = (biomeSlug: string): string => {
  const safeSlug = VALID_THEME_BIOMES.has(biomeSlug) ? biomeSlug : 'harbor';
  return `./shop-art/themes/${safeSlug}.webp`;
};

export const getFrameRingSrc = (craftSlug: FrameCraftSlug): string => {
  const artKey = FRAME_ART_MAP[craftSlug] || 'cyber';
  return `./shop-art/frames/${artKey}.webp`;
};

export const getConsumableArtSrc = (familySlug: string): string => {
  const artKey = CONSUMABLE_ART_MAP[familySlug] || 'elixir';
  return `./shop-art/utility/${artKey}.webp`;
};

interface FramedAvatarRingProps {
  frameStyle: FrameVisualStyle;
  avatarUrl: string;
  alt?: string;
  sizePx?: number;
  ringThicknessPx?: number;
  roundedMode?: 'circle' | 'rounded';
}

export const FrameCraftOverlaySvg: React.FC<{ frameStyle: FrameVisualStyle }> = React.memo(({ frameStyle }) => (
  <FrameArtworkSvg frameStyle={frameStyle} hollowCenter />
));
FrameCraftOverlaySvg.displayName = 'FrameCraftOverlaySvg';

export const FramedAvatarRing: React.FC<FramedAvatarRingProps> = React.memo(({
  frameStyle,
  avatarUrl,
  alt = 'Avatar Frame',
  sizePx = 68,
  roundedMode = 'circle',
}) => {
  const imgSize = Math.max(22, Math.round(sizePx * 0.64));
  const imgRadiusClass = roundedMode === 'circle' ? 'rounded-full' : 'rounded-[12px]';

  return (
    <div
      style={{ width: sizePx, height: sizePx }}
      className="relative flex items-center justify-center shrink-0"
    >
      <img
        src={avatarUrl}
        alt={alt}
        width={imgSize}
        height={imgSize}
        loading="eager"
        decoding="sync"
        style={{ width: imgSize, height: imgSize }}
        className={`relative z-[1] ${imgRadiusClass} object-cover block`}
      />

      <div className="absolute inset-0 z-[2] w-full h-full pointer-events-none">
        <FrameArtworkSvg frameStyle={frameStyle} sizePx={sizePx} />
      </div>
    </div>
  );
});
FramedAvatarRing.displayName = 'FramedAvatarRing';

interface ThemeBiomeBackdropProps {
  themeVisual: ThemeVisualStyle;
  compact?: boolean;
  roundedClass?: string;
  heightClass?: string;
  language?: Language;
}

export const ThemeBiomeBackdrop: React.FC<ThemeBiomeBackdropProps> = React.memo(({
  themeVisual,
  roundedClass = '',
  heightClass = 'min-h-[112px]',
  language: languageProp,
}) => {
  const storeLanguage = useAppStore((s) => s.language);
  const language = languageProp ?? storeLanguage;
  const cats = getLocaleCatalogs(normalizeLanguage(language));
  const { biomeSlug, moodSlug, accentHex, secondaryHex, isBaseVariant } = themeVisual;
  const biomeLabel =
    (cats.themeBiomes as Record<string, { name?: string }>)?.[biomeSlug]?.name || biomeSlug;
  const moodName =
    (cats.themeMoods as Record<string, { name?: string }>)?.[moodSlug]?.name || moodSlug;
  const moodTag = isBaseVariant ? tx(language, 'Original', 'Orisinal') : moodName;

  return (
    <div
      className={`w-full ${heightClass} relative flex flex-col justify-between p-1.5 ${roundedClass}`}
      style={{
        backgroundColor: themeVisual.bgDarkHex || '#060c1a',
        clipPath: roundedClass ? 'inset(0 round 0.75rem)' : undefined,
      }}
    >
      <ThemeSceneSvg themeVisual={themeVisual} />

      {/* Top corner dual color swatches */}
      <div className="relative flex items-center justify-end px-0.5 pointer-events-none">
        <div
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border"
          style={{
            backgroundColor: 'rgba(5, 10, 20, 0.8)',
            borderColor: `${accentHex}77`,
          }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentHex }} />
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: secondaryHex }} />
        </div>
      </div>

      {/* Compact bottom biome & mood HUD badge leaving upper scenic artwork open */}
      <div
        className="w-full min-w-0 rounded-xl px-2 py-1 flex items-center gap-1.5 relative"
        style={{
          backgroundColor: 'rgba(5, 10, 20, 0.88)',
          border:
            moodSlug === 'eclipse' || moodSlug === 'sovereign'
              ? `1.5px solid ${accentHex}`
              : `1px solid ${accentHex}66`,
        }}
      >
        <div
          className="w-4 h-4 rounded flex items-center justify-center shrink-0"
          style={{
            backgroundColor: '#0c1a33',
            color: accentHex,
          }}
        >
          {moodSlug === 'sovereign' ? (
            <Crown overflow="hidden" className="w-2.5 h-2.5" />
          ) : moodSlug === 'eclipse' ? (
            <Flame overflow="hidden" className="w-2.5 h-2.5" />
          ) : moodSlug === 'prism' || moodSlug === 'frost' ? (
            <Gem overflow="hidden" className="w-2.5 h-2.5" />
          ) : (
            <Sparkles overflow="hidden" className="w-2.5 h-2.5" />
          )}
        </div>
        <span className="text-[8.5px] font-black uppercase tracking-wider truncate flex-1 min-w-0 text-white">
          {clampVisualLabel(biomeLabel, 14)}
        </span>
        <span
          className="px-1.5 py-0.5 rounded text-[7px] font-black uppercase shrink-0 whitespace-nowrap bg-[#0b162c]"
          style={{ color: accentHex }}
        >
          {clampVisualLabel(moodTag, 10)}
        </span>
      </div>
    </div>
  );
});
ThemeBiomeBackdrop.displayName = 'ThemeBiomeBackdrop';

export const DanmakuTreatmentCapsule: React.FC<{
  preset: DanmakuVisualStyle;
  compact?: boolean;
  roundedClass?: string;
  language?: Language;
}> = React.memo(({ preset, roundedClass = '', language: languageProp }) => {
  const storeLanguage = useAppStore((s) => s.language);
  const language = languageProp ?? storeLanguage;
  const cats = getLocaleCatalogs(normalizeLanguage(language));
  const tr = preset.treatmentSlug;
  const trLabel =
    (cats.danmuTreatments as Record<string, { name?: string }>)?.[tr]?.name || tr.replace('_', ' ');

  return (
    <div
      className={`w-full min-h-[112px] flex flex-col justify-between gap-1.5 px-2.5 py-2 relative ${roundedClass}`}
      style={{
        backgroundColor: preset.bgFromHex || '#060c1a',
        clipPath: roundedClass ? 'inset(0 round 0.75rem)' : undefined,
      }}
    >
      <DanmakuArtworkSvg preset={preset} />

      {/* Top Row: Family + Treatment Tag + Dual Swatch Indicator */}
      <div className="flex items-center justify-between gap-2 px-0.5 min-w-0 relative">
        <span
          className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase tracking-wide shrink-0 whitespace-nowrap border"
          style={{
            backgroundColor: 'rgba(5, 10, 20, 0.88)',
            color: preset.accentColor,
            borderColor: `${preset.accentColor}77`,
          }}
        >
          {trLabel}
        </span>
        <div
          className="flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded-full"
          style={{ backgroundColor: 'rgba(5, 10, 20, 0.78)' }}
        >
          <span className="w-2.5 h-1.5 rounded-full" style={{ backgroundColor: preset.accentColor }} />
          <span className="w-2.5 h-1.5 rounded-full" style={{ backgroundColor: preset.secondaryColor }} />
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      </div>

      {/* Distinct Danmaku Capsule Silhouette per treatment */}
      <div className="relative min-w-0">
        <div
          className={`px-2.5 py-1.5 flex items-center justify-between gap-1.5 min-w-0 ${
            tr === 'pixel_retro' || tr === 'flash'
              ? 'rounded-none'
              : tr === 'ribbon'
                ? 'rounded-r-full rounded-l-sm'
                : tr === 'surge' || tr === 'dash'
                  ? 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm'
                  : tr === 'drift'
                    ? 'rounded-md'
                    : 'rounded-full'
          }`}
          style={
            tr === 'drift'
              ? {
                  backgroundColor: 'rgba(5, 10, 20, 0.92)',
                  borderTop: `2px solid ${preset.accentColor}`,
                  borderBottom: `2px solid ${preset.accentColor}`,
                  borderLeft: `1px solid ${preset.borderColor}`,
                  borderRight: `1px solid ${preset.borderColor}`,
                }
              : {
                  backgroundColor: 'rgba(5, 10, 20, 0.92)',
                  border:
                    tr === 'echo' || tr === 'gold_aurora'
                      ? `1.5px solid ${preset.accentColor}`
                      : `1px solid ${preset.borderColor}`,
                }
          }
        >
          {(tr === 'burst' || tr === 'spark') && (
            <Zap overflow="hidden" className="w-3 h-3 shrink-0" style={{ color: preset.secondaryColor }} />
          )}
          <span
            className={`text-[10.5px] font-black min-w-0 flex-1 truncate whitespace-nowrap ${preset.isMono ? 'font-mono' : ''}`}
            style={{ color: preset.textColor }}
          >
            {clampVisualLabel(preset.sample, 20)}
          </span>
          {tr === 'echo' || tr === 'gold_aurora' ? (
            <Crown overflow="hidden" className="w-3 h-3 shrink-0" style={{ color: preset.accentColor }} />
          ) : tr === 'burst' ? (
            <Star overflow="hidden" className="w-3 h-3 shrink-0" style={{ color: preset.accentColor, fill: preset.accentColor }} />
          ) : (
            <Sparkles overflow="hidden" className="w-3 h-3 shrink-0" style={{ color: preset.accentColor }} />
          )}
        </div>
      </div>

      {/* Bottom Callsign Line */}
      <div
        className="px-2 py-0.5 rounded-lg min-w-0 relative flex items-center justify-between gap-1"
        style={{ backgroundColor: 'rgba(5, 10, 20, 0.84)' }}
      >
        <span className="text-[8.5px] font-bold text-slate-200 truncate whitespace-nowrap min-w-0">
          {clampVisualLabel(preset.subSample, 24)}
        </span>
        <span className="text-[7.5px] font-black uppercase tracking-wider shrink-0" style={{ color: preset.secondaryColor }}>
          60FPS
        </span>
      </div>
    </div>
  );
});
DanmakuTreatmentCapsule.displayName = 'DanmakuTreatmentCapsule';

export const ConsumableTierEmblem: React.FC<{
  itemVisual: ConsumableVisualStyle;
  wide?: boolean;
  compact?: boolean;
}> = React.memo(({ itemVisual, wide = false, compact = false }) => {
  if (wide) {
    return (
      <div className="relative w-full max-w-[148px] h-[64px] mx-auto flex items-center justify-center shrink-0">
        <ConsumableArtifactSvg itemVisual={itemVisual} wide />
      </div>
    );
  }

  const boxWidth = compact ? 48 : 58;
  const boxHeight = compact ? 44 : 54;

  return (
    <div
      style={{ width: boxWidth, height: boxHeight }}
      className="relative flex items-center justify-center shrink-0"
    >
      <ConsumableArtifactSvg itemVisual={itemVisual} compact={compact} />
    </div>
  );
});
ConsumableTierEmblem.displayName = 'ConsumableTierEmblem';
