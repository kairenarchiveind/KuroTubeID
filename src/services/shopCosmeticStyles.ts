import {
  DanmakuVisualStyle,
  EXPANDED_DANMAKU_STYLES,
  EXPANDED_STICKER_STYLES,
  StickerPackVisualStyle,
} from './shopDanmakuStickersCatalog';
import {
  EXPANDED_FRAME_STYLES,
  EXPANDED_THEME_STYLES,
  FrameVisualStyle,
  ThemeVisualStyle,
} from './shopFramesThemesCatalog';
import {
  ConsumableVisualStyle,
  EXPANDED_CONSUMABLE_STYLES,
} from './shopConsumablesCatalog';

const BASE_FRAME_STYLES: Record<string, FrameVisualStyle> = {
  frame_ocean: {
    seriesSlug: 'base_ocean',
    craftSlug: 'ocean',
    gradientCss: 'linear-gradient(45deg, #22d3ee 0%, #0ea5e9 50%, #3b82f6 100%)',
    glowColor: 'rgba(56,189,248,0.45)',
    bgTintCss: '#071326',
    accentHex: '#38bdf8',
    secondaryHex: '#0ea5e9',
    tertiaryHex: '#3b82f6',
  },
  frame_sakura: {
    seriesSlug: 'base_sakura',
    craftSlug: 'sakura',
    gradientCss: 'linear-gradient(45deg, #f472b6 0%, #fb7185 50%, #a855f7 100%)',
    glowColor: 'rgba(244,114,182,0.45)',
    bgTintCss: '#1e0e22',
    accentHex: '#f472b6',
    secondaryHex: '#fb7185',
    tertiaryHex: '#a855f7',
  },
  frame_cyber_gold: {
    seriesSlug: 'base_cyber_gold',
    craftSlug: 'cyber_gold',
    gradientCss: 'linear-gradient(45deg, #fde047 0%, #eab308 50%, #f97316 100%)',
    glowColor: 'rgba(250,204,21,0.45)',
    bgTintCss: '#1f1709',
    accentHex: '#fde047',
    secondaryHex: '#eab308',
    tertiaryHex: '#f97316',
  },
  frame_aurora: {
    seriesSlug: 'base_aurora',
    craftSlug: 'aurora',
    gradientCss: 'linear-gradient(45deg, #6ee7b7 0%, #22d3ee 50%, #8b5cf6 100%)',
    glowColor: 'rgba(52,211,153,0.45)',
    bgTintCss: '#081b21',
    accentHex: '#34d399',
    secondaryHex: '#22d3ee',
    tertiaryHex: '#8b5cf6',
  },
};

const BASE_THEME_STYLES: Record<string, ThemeVisualStyle> = {
  theme_obsidian: {
    biomeSlug: 'harbor',
    moodSlug: 'midnight',
    isBaseVariant: 'obsidian',
    bgDarkHex: '#050b16',
    bgMidHex: '#0c2342',
    cardBgCss: 'linear-gradient(180deg, #091529 0%, #060c18 65%, #04060c 100%)',
    borderGradientCss: 'linear-gradient(90deg, rgba(6,182,212,0.6), rgba(37,99,235,0.5), rgba(56,189,248,0.6))',
    previewBgCss: 'linear-gradient(135deg, #0c2342 0%, #091830 55%, #050d1a 100%)',
    accentHex: '#38bdf8',
    secondaryHex: '#60a5fa',
    motif: 'wave',
  },
  theme_sakura_night: {
    biomeSlug: 'courtyard',
    moodSlug: 'mirage',
    isBaseVariant: 'sakura_night',
    bgDarkHex: '#0a0816',
    bgMidHex: '#32132e',
    cardBgCss: 'linear-gradient(180deg, #1a0d1f 0%, #0b0816 65%, #05040b 100%)',
    borderGradientCss: 'linear-gradient(90deg, rgba(236,72,153,0.6), rgba(251,113,133,0.45), rgba(168,85,247,0.55))',
    previewBgCss: 'linear-gradient(135deg, #32132e 0%, #1c1230 55%, #0a0f1f 100%)',
    accentHex: '#f472b6',
    secondaryHex: '#c084fc',
    motif: 'leaf',
  },
  theme_abyss_neon: {
    biomeSlug: 'shibuya',
    moodSlug: 'glow',
    isBaseVariant: 'abyss_neon',
    bgDarkHex: '#080d1d',
    bgMidHex: '#0e283b',
    cardBgCss: 'linear-gradient(180deg, #081924 0%, #0a0f21 65%, #04060c 100%)',
    borderGradientCss: 'linear-gradient(90deg, rgba(52,211,153,0.65), rgba(34,211,238,0.6), rgba(139,92,246,0.6))',
    previewBgCss: 'linear-gradient(135deg, #0e283b 0%, #161c42 55%, #080d1d 100%)',
    accentHex: '#22d3ee',
    secondaryHex: '#34d399',
    motif: 'grid',
  },
};

const BASE_DANMAKU_STYLES: Record<string, DanmakuVisualStyle> = {
  neon_glow: {
    familySlug: 'base_neon_glow',
    treatmentSlug: 'neon_glow',
    bgFromHex: '#071b33',
    bgToHex: '#092745',
    bgGradient: 'linear-gradient(135deg, #071b33 0%, #092745 55%, #061424 100%)',
    borderColor: 'rgba(56, 189, 248, 0.55)',
    accentColor: '#38bdf8',
    secondaryColor: '#22d3ee',
    textColor: '#a5f3fc',
    shadowCss: '0 0 12px rgba(56,189,248,0.5)',
    isMono: false,
    sample: 'Neon Cyber Shot • 60FPS',
    subSample: 'KuroTube Live! >>>',
  },
  pixel_retro: {
    familySlug: 'base_pixel_retro',
    treatmentSlug: 'pixel_retro',
    bgFromHex: '#1b1409',
    bgToHex: '#241a0b',
    bgGradient: 'linear-gradient(135deg, #1b1409 0%, #241a0b 55%, #0e0e18 100%)',
    borderColor: 'rgba(251, 191, 36, 0.6)',
    accentColor: '#fbbf24',
    secondaryColor: '#fb923c',
    textColor: '#fcd34d',
    shadowCss: '0 0 10px rgba(251,191,36,0.35)',
    isMono: true,
    sample: '8-BIT ARCADE COMBO',
    subSample: '1UP BONUS +999',
  },
  sakura_gradient: {
    familySlug: 'base_sakura_gradient',
    treatmentSlug: 'sakura_gradient',
    bgFromHex: '#2d122b',
    bgToHex: '#1e1432',
    bgGradient: 'linear-gradient(135deg, #2d122b 0%, #1e1432 55%, #0b1021 100%)',
    borderColor: 'rgba(244, 114, 182, 0.55)',
    accentColor: '#f472b6',
    secondaryColor: '#38bdf8',
    textColor: '#fbcfe8',
    shadowCss: '0 0 12px rgba(244,114,182,0.4)',
    isMono: false,
    sample: 'Sakura Wave Horizon',
    subSample: 'Sugoi!! Encore~',
  },
  gold_aurora: {
    familySlug: 'base_gold_aurora',
    treatmentSlug: 'gold_aurora',
    bgFromHex: '#1a2415',
    bgToHex: '#211d0d',
    bgGradient: 'linear-gradient(135deg, #1a2415 0%, #211d0d 55%, #08121f 100%)',
    borderColor: 'rgba(253, 224, 71, 0.6)',
    accentColor: '#fde047',
    secondaryColor: '#34d399',
    textColor: '#fef08a',
    shadowCss: '0 0 14px rgba(253,224,71,0.45)',
    isMono: false,
    sample: 'Aurora Sovereign Stream',
    subSample: 'VVIP GOLDEN CHAT',
  },
};

const BASE_STICKER_STYLES: Record<string, StickerPackVisualStyle> = {
  kuro_party: {
    universeSlug: 'kuro_party',
    editionSlug: 'party',
    editionIndex: 0,
    frameShape: 'starburst',
    bgGradient: 'linear-gradient(135deg, #0d233f 0%, #09192e 55%, #070e1b 100%)',
    borderColor: 'rgba(56,189,248,0.6)',
    accentColor: '#38bdf8',
    secondaryColor: '#fbbf24',
    badges: ['Party!', 'Mantap!', '60FPS!'],
    iconNames: ['./KuroCon.png', './KuroCoin.png', './KuroCon_clean.png'],
  },
  sakura_chibi: {
    universeSlug: 'sakura_chibi',
    editionSlug: 'chibi',
    editionIndex: 1,
    frameShape: 'scallop',
    bgGradient: 'linear-gradient(135deg, #2d132b 0%, #1c112b 55%, #0a0d1a 100%)',
    borderColor: 'rgba(244,114,182,0.6)',
    accentColor: '#f472b6',
    secondaryColor: '#38bdf8',
    badges: ['Sakura!', 'Encore!', 'Kawaii!'],
    iconNames: ['./KuroCon.png', './KuroCon_clean.png', './KuroCoin.png'],
  },
};

export function getAvatarFrameVisual(itemId?: string | null, previewToken?: string): FrameVisualStyle {
  if (itemId && BASE_FRAME_STYLES[itemId]) return BASE_FRAME_STYLES[itemId];
  if (itemId && EXPANDED_FRAME_STYLES[itemId]) return EXPANDED_FRAME_STYLES[itemId];
  if (previewToken && EXPANDED_FRAME_STYLES[previewToken]) return EXPANDED_FRAME_STYLES[previewToken];
  return BASE_FRAME_STYLES.frame_ocean;
}

export function getProfileThemeVisual(itemId?: string | null, previewToken?: string): ThemeVisualStyle {
  if (itemId && BASE_THEME_STYLES[itemId]) return BASE_THEME_STYLES[itemId];
  if (previewToken && BASE_THEME_STYLES[`theme_${previewToken}`]) return BASE_THEME_STYLES[`theme_${previewToken}`];
  if (itemId && EXPANDED_THEME_STYLES[itemId]) return EXPANDED_THEME_STYLES[itemId];
  if (previewToken && EXPANDED_THEME_STYLES[previewToken]) return EXPANDED_THEME_STYLES[previewToken];
  return BASE_THEME_STYLES.theme_obsidian;
}

export function getDanmakuVisualStyle(tokenOrId?: string | null): DanmakuVisualStyle | null {
  if (!tokenOrId) return null;
  if (BASE_DANMAKU_STYLES[tokenOrId]) return BASE_DANMAKU_STYLES[tokenOrId];
  const stripped = tokenOrId.replace(/^danmu_/, '');
  if (BASE_DANMAKU_STYLES[stripped]) return BASE_DANMAKU_STYLES[stripped];
  if (EXPANDED_DANMAKU_STYLES[tokenOrId]) return EXPANDED_DANMAKU_STYLES[tokenOrId];
  if (EXPANDED_DANMAKU_STYLES[stripped]) return EXPANDED_DANMAKU_STYLES[stripped];
  return null;
}

export function getStickerPackVisual(itemId?: string | null, previewToken?: string): StickerPackVisualStyle {
  if (previewToken && BASE_STICKER_STYLES[previewToken]) return BASE_STICKER_STYLES[previewToken];
  if (itemId && BASE_STICKER_STYLES[itemId.replace(/^pack_/, '')]) {
    return BASE_STICKER_STYLES[itemId.replace(/^pack_/, '')];
  }
  if (itemId && EXPANDED_STICKER_STYLES[itemId]) return EXPANDED_STICKER_STYLES[itemId];
  if (previewToken && EXPANDED_STICKER_STYLES[previewToken]) return EXPANDED_STICKER_STYLES[previewToken];
  return BASE_STICKER_STYLES.kuro_party;
}

const BASE_CONSUMABLE_STYLE: ConsumableVisualStyle = {
  familySlug: 'streak_freeze',
  tierSlug: 'crystal',
  tierIndex: 5,
  bgGradient: 'linear-gradient(135deg, #0a2a42 0%, #071929 55%, #050e19 100%)',
  borderColor: 'rgba(34, 211, 238, 0.65)',
  accentColor: '#22d3ee',
  secondaryColor: '#38bdf8',
  iconKey: 'shield',
  badgeTag: 'SHIELD • 24H',
};

export function getConsumableVisual(
  itemId?: string | null,
  previewToken?: string
): ConsumableVisualStyle {
  if (itemId === 'item_streak_freeze' || previewToken === 'streak_freeze') {
    return BASE_CONSUMABLE_STYLE;
  }
  if (itemId && EXPANDED_CONSUMABLE_STYLES[itemId]) {
    return EXPANDED_CONSUMABLE_STYLES[itemId];
  }
  if (previewToken && EXPANDED_CONSUMABLE_STYLES[previewToken]) {
    return EXPANDED_CONSUMABLE_STYLES[previewToken];
  }
  return BASE_CONSUMABLE_STYLE;
}
