import React, { useId } from 'react';
import { Language, ShopCategory } from '../../types';
import {
  CostumeThemeGroup,
  getLocalizedCostumeThemeLabel,
  getMascotCostumeDef,
} from '../mascot/costumeCatalog';
import { MascotCostumeFaceLayer } from '../mascot/MascotCostumeFaceLayer';
import { MascotCostumeItemLayer } from '../mascot/MascotCostumeItemLayer';
import {
  getAvatarFrameVisual,
  getConsumableVisual,
  getDanmakuVisualStyle,
  getProfileThemeVisual,
  getStickerPackVisual,
} from '../../services/shopCosmeticStyles';
import {
  ConsumableTierEmblem,
  DanmakuTreatmentCapsule,
  FramedAvatarRing,
  ThemeBiomeBackdrop,
} from './CosmeticVisualPrimitives';
import { StickerPackTrioSvg } from './StickerPackArt';
import { useAppStore } from '../../store/useAppStore';
import { getLocaleCatalogs, normalizeLanguage, tx } from '../../i18n';

const clampArtworkTag = (text: string, maxLen: number): string =>
  text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;

const COSTUME_GROUP_BG_MAP: Record<CostumeThemeGroup, string> = {
  sports: '#071828',
  music: '#150d28',
  matsuri: '#210e1a',
  scifi: '#061826',
  fantasy: '#121029',
  culinary: '#1f130a',
  adventure: '#071822',
  cozy: '#171124',
  professions: '#081526',
  classic: '#061224',
};

const STICKER_UNIVERSE_BG_MAP: Record<string, string> = {
  kuro_party: '#07162b',
  sakura_chibi: '#210e20',
  harbor: '#061826',
  boba: '#1d1020',
  console: '#0e1229',
  idol: '#210d22',
  cyber: '#061822',
  kotatsu: '#1f130a',
  taiko: '#210e14',
  cosmos: '#0b0f26',
  atelier: '#121224',
  dojo: '#180f14',
  lofi: '#0e1526',
  reef: '#051a1f',
};

const CONSUMABLE_FAMILY_BG_MAP: Record<string, string> = {
  streak_freeze: '#061a28',
  aegis_core: '#08172a',
  exp_elixir: '#09182b',
  coin_magnet: '#1f1508',
  streak_charm: '#210e16',
  danmu_boost: '#130f29',
  upload_turbo: '#0a1928',
  premiere_pass: '#1e0e24',
  live_beacon: '#180f24',
  quest_scroll: '#081d20',
  badge_polish: '#151526',
  echo_amp: '#101229',
  archive_key: '#1a140a',
  lucky_pearl: '#071a22',
};

const hashToken = (token: string): number => {
  let h = 2166136261;
  for (let i = 0; i < token.length; i++) {
    h ^= token.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const renderCostumeThemeBackdropSvg = (
  themeGroup: CostumeThemeGroup | undefined,
  accent: string,
  secondary: string,
  uid: string,
  seed: number
): React.ReactElement => {
  const glowId = `kuro_costume_glow_${uid}`;
  const sky = COSTUME_GROUP_BG_MAP[themeGroup || 'classic'] || '#061224';
  const cxOffset = 72 + (seed % 37);
  const rotDeg = (seed % 7) * 15;

  const renderDetail = () => {
    switch (themeGroup) {
      case 'sports':
        return (
          <g opacity="0.48">
            <circle cx={cxOffset} cy="52" r={30 + (seed % 11)} fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="6 3" />
            <line x1="0" y1="82" x2="180" y2="82" stroke={secondary} strokeWidth="1.8" strokeDasharray="8 5" />
            <line x1="16" y1={18 + (seed % 14)} x2="44" y2={18 + (seed % 14)} stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
            <line x1="136" y1={34 - (seed % 14)} x2="164" y2={34 - (seed % 14)} stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 'music':
        return (
          <g opacity="0.48">
            <polygon points={`${10 + (seed % 16)},0 64,104 0,104`} fill={accent} opacity="0.22" />
            <polygon points={`${170 - (seed % 16)},0 180,104 116,104`} fill={secondary} opacity="0.22" />
            {[14, 24, 34, 142, 152, 162].map((x, idx) => (
              <rect key={x} x={x} y={76 - (((idx + seed) % 4) * 9)} width="5" height={20 + (((idx + seed) % 4) * 9)} rx="2" fill={idx % 2 === 0 ? accent : secondary} />
            ))}
          </g>
        );
      case 'matsuri':
        return (
          <g opacity="0.54">
            <path d={`M 0 ${12 + (seed % 8)} Q 90 34 180 ${12 + (seed % 8)}`} fill="none" stroke={secondary} strokeWidth="1.8" />
            <circle cx={22 + (seed % 14)} cy="24" r="6" fill={accent} />
            <circle cx={158 - (seed % 14)} cy="24" r="6" fill={accent} />
            <circle cx="18" cy={72 + (seed % 10)} r="2.2" fill={secondary} />
            <circle cx="162" cy={80 - (seed % 10)} r="2.2" fill={secondary} />
          </g>
        );
      case 'scifi':
        return (
          <g opacity="0.5">
            <path d="M 10 22 H 46 L 56 32 M 170 22 H 134 L 124 32" fill="none" stroke={accent} strokeWidth="1.7" />
            <path d="M 10 82 H 46 L 56 72 M 170 82 H 134 L 124 72" fill="none" stroke={secondary} strokeWidth="1.7" />
            <circle cx="16" cy={42 + (seed % 20)} r="2.5" fill={accent} />
            <circle cx="164" cy={62 - (seed % 20)} r="2.5" fill={secondary} />
          </g>
        );
      case 'fantasy':
        return (
          <g opacity="0.5">
            <circle cx="90" cy="52" r="40" transform={`rotate(${rotDeg} 90 52)`} fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="6 3" />
            <circle cx="90" cy="52" r="32" fill="none" stroke={secondary} strokeWidth="1" strokeDasharray="2 4" />
            <polygon points="24,20 26,25 31,26 26,27 24,32 22,27 17,26 22,25" fill={secondary} />
            <polygon points="156,22 158,26 162,27 158,28 156,32 154,28 150,27 154,26" fill={accent} />
          </g>
        );
      case 'culinary':
        return (
          <g opacity="0.48">
            {[20, 38, 142, 160].map((x, i) => (
              <circle key={x} cx={x} cy={(i + seed) % 2 === 0 ? 24 : 76} r="4.5" fill="none" stroke={accent} strokeWidth="1.6" />
            ))}
            <path d="M 12 86 Q 90 76 168 86" fill="none" stroke={secondary} strokeWidth="1.5" opacity="0.7" />
          </g>
        );
      case 'adventure':
      case 'cozy':
        return (
          <g opacity="0.48">
            <path d="M 0 82 Q 45 68 90 82 T 180 82" fill="none" stroke={accent} strokeWidth="1.8" />
            <circle cx={24 + (seed % 16)} cy="22" r="2.6" fill={secondary} />
            <circle cx={156 - (seed % 16)} cy="20" r="3" fill={accent} />
            <circle cx="140" cy="34" r="1.8" fill="#ffffff" />
          </g>
        );
      case 'professions':
      case 'classic':
      default:
        return (
          <g opacity="0.45">
            <line x1="16" y1="16" x2="16" y2="88" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="164" y1="16" x2="164" y2="88" stroke={secondary} strokeWidth="1.6" strokeDasharray="4 4" />
            <polygon points="90,12 132,32 132,74 90,94 48,74 48,32" transform={`rotate(${rotDeg % 30} 90 52)`} fill="none" stroke={accent} strokeWidth="1.1" strokeOpacity="0.6" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 180 104" width="180" height="104" preserveAspectRatio="none" overflow="hidden" className="absolute inset-0 w-full h-full pointer-events-none block" aria-hidden="true">
      <defs>
        <radialGradient id={glowId} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
          <stop offset="65%" stopColor={secondary} stopOpacity="0.08" />
          <stop offset="100%" stopColor={sky} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="180" height="104" fill={sky} />
      <circle cx={cxOffset} cy="48" r="56" fill={`url(#${glowId})`} />
      {renderDetail()}
    </svg>
  );
};

const StaticCostumeArtwork: React.FC<{ previewToken: string; language: Language }> = React.memo(({ previewToken, language }) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const costume = getMascotCostumeDef(previewToken);
  const accent = costume?.palette.accent || '#38bdf8';
  const secondary = costume?.palette.secondary || '#7dd3fc';
  const themeGroup = costume?.themeGroup || 'classic';
  const baseBg = COSTUME_GROUP_BG_MAP[themeGroup] || '#061224';
  const seed = hashToken(previewToken);

  return (
    <div
      className="w-full min-h-[104px] py-2 px-2 flex flex-col items-center justify-center gap-1.5 relative"
      style={{ backgroundColor: baseBg }}
    >
      {renderCostumeThemeBackdropSvg(themeGroup, accent, secondary, uid, seed)}

      <div
        className="relative w-[66px] h-[66px] rounded-2xl border select-none pointer-events-none flex items-center justify-center bg-[#061022] shrink-0"
        style={{ borderColor: `${accent}88` }}
      >
        <img
          src="./KuroCon_clean.png"
          alt={tx(language, 'Kuro Costume', 'Kostum Kuro')}
          width={56}
          height={56}
          loading="eager"
          decoding="sync"
          className="w-[56px] h-[56px] object-contain block"
        />
        {costume && (
          <svg
            viewBox="-6.25 -6.25 112.5 112.5"
            width="66"
            height="66"
            overflow="hidden"
            className="absolute inset-0 w-[66px] h-[66px] pointer-events-none block"
            aria-hidden="true"
          >
            <MascotCostumeFaceLayer face={costume.face} palette={costume.palette} isBlinking={false} />
            <MascotCostumeItemLayer costume={costume} />
          </svg>
        )}
      </div>

      {costume && (
        <span
          className="relative px-2 py-0.5 rounded-full text-[7.5px] font-black uppercase tracking-wider bg-[#050a14] border max-w-full truncate text-center"
          style={{ color: accent, borderColor: `${accent}66` }}
        >
          {getLocalizedCostumeThemeLabel(costume.themeGroup, language)}
        </span>
      )}
    </div>
  );
});
StaticCostumeArtwork.displayName = 'StaticCostumeArtwork';

interface ShopItemArtworkProps {
  itemId: string;
  category: ShopCategory;
  previewToken: string;
  creatorAvatarUrl?: string;
  language?: Language;
}

export const ShopItemArtwork: React.FC<ShopItemArtworkProps> = React.memo(({
  itemId,
  category,
  previewToken,
  creatorAvatarUrl,
  language: languageProp,
}) => {
  const storeLanguage = useAppStore((s) => s.language);
  const language = languageProp ?? storeLanguage;
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  if (category === 'mascot_outfit') {
    return <StaticCostumeArtwork previewToken={previewToken} language={language} />;
  }

  if (category === 'avatar_frame') {
    const frameVisual = getAvatarFrameVisual(itemId, previewToken);
    const auraId = `kuro_frame_stage_${uid}`;
    const cats = getLocaleCatalogs(normalizeLanguage(language));
    const rawSeries = frameVisual.seriesSlug.replace(/^base_/, '');
    const seriesLabel =
      (cats.frameSeries as Record<string, { name?: string }>)?.[rawSeries]?.name ||
      rawSeries.replace('_', ' ');
    const craftLabel =
      (cats.frameCrafts as Record<string, { name?: string }>)?.[frameVisual.craftSlug]?.name ||
      frameVisual.craftSlug.replace('_', ' ');
    return (
      <div
        className="w-full min-h-[112px] py-2 px-2 flex flex-col items-center justify-center gap-1.5 relative"
        style={{ backgroundColor: frameVisual.bgTintCss || '#081324' }}
      >
        <svg
          viewBox="0 0 180 112"
          preserveAspectRatio="none"
          overflow="hidden"
          className="absolute inset-0 w-full h-full pointer-events-none block"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={auraId} cx="50%" cy="44%" r="50%">
              <stop offset="0%" stopColor={frameVisual.accentHex} stopOpacity="0.28" />
              <stop offset="70%" stopColor={frameVisual.secondaryHex} stopOpacity="0.08" />
              <stop offset="100%" stopColor={frameVisual.bgTintCss || '#081324'} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="90" cy="46" r="58" fill={`url(#${auraId})`} />
          <line x1="16" y1="22" x2="38" y2="22" stroke={frameVisual.accentHex} strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="142" y1="22" x2="164" y2="22" stroke={frameVisual.tertiaryHex} strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
        <div className="relative flex flex-col items-center justify-center gap-1">
          <FramedAvatarRing
            frameStyle={frameVisual}
            avatarUrl={creatorAvatarUrl || './thumbnails/avatar_crest.jpg'}
            alt={tx(language, 'Frame Preview', 'Pratinjau Bingkai')}
            sizePx={72}
            ringThicknessPx={3}
          />
          <span
            className="px-2 py-0.5 rounded-full text-[7.5px] font-black uppercase tracking-wider bg-[#050a14] border max-w-full truncate text-center"
            style={{ color: frameVisual.accentHex, borderColor: `${frameVisual.accentHex}66` }}
          >
            {clampArtworkTag(`${seriesLabel} · ${craftLabel}`, 22)}
          </span>
        </div>
      </div>
    );
  }

  if (category === 'danmaku_style') {
    const preset =
      getDanmakuVisualStyle(previewToken) ||
      getDanmakuVisualStyle(itemId) ||
      getDanmakuVisualStyle('neon_glow')!;
    return <DanmakuTreatmentCapsule preset={preset} language={language} />;
  }

  if (category === 'profile_theme') {
    const themeVisual = getProfileThemeVisual(itemId, previewToken);
    return <ThemeBiomeBackdrop themeVisual={themeVisual} language={language} />;
  }

  if (category === 'sticker_pack') {
    const packVisual = getStickerPackVisual(itemId, previewToken);
    const stickerBg = STICKER_UNIVERSE_BG_MAP[packVisual.universeSlug] || '#091628';
    return (
      <div
        className="w-full min-h-[112px] py-2 flex flex-col items-center justify-center gap-1.5 px-2 relative"
        style={{ backgroundColor: stickerBg }}
      >
        <StickerPackTrioSvg
          universeSlug={packVisual.universeSlug}
          editionIndex={packVisual.editionIndex}
          frameShape={packVisual.frameShape}
          accentColor={packVisual.accentColor}
          secondaryColor={packVisual.secondaryColor}
          width={156}
          height={62}
        />
        <span
          className="px-2 py-0.5 rounded-full text-[8px] font-black tracking-tight bg-[#060c18] border max-w-full truncate text-center"
          style={{ color: packVisual.accentColor, borderColor: `${packVisual.accentColor}66` }}
        >
          {clampArtworkTag(packVisual.badges.join(' • '), 24)}
        </span>
      </div>
    );
  }

  const itemVisual = getConsumableVisual(itemId, previewToken);
  const consumableBg = CONSUMABLE_FAMILY_BG_MAP[itemVisual.familySlug] || '#071b2c';
  return (
    <div
      className="w-full min-h-[112px] py-2 flex flex-col items-center justify-center gap-1.5 relative px-2"
      style={{ backgroundColor: consumableBg }}
    >
      <ConsumableTierEmblem itemVisual={itemVisual} wide />
      <span
        className="px-2 py-0.5 rounded-full text-[8px] font-black tracking-wide bg-[#050b16] border max-w-full truncate text-center"
        style={{ color: itemVisual.accentColor, borderColor: `${itemVisual.accentColor}66` }}
      >
        {clampArtworkTag(itemVisual.badgeTag, 24)}
      </span>
    </div>
  );
});
ShopItemArtwork.displayName = 'ShopItemArtwork';
