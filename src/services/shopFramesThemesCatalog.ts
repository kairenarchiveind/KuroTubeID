import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../types';

export type FrameCraftSlug =
  | 'ocean'
  | 'sakura'
  | 'cyber_gold'
  | 'aurora'
  | 'crest'
  | 'orbit'
  | 'prism'
  | 'halo'
  | 'vortex'
  | 'filigree'
  | 'beacon'
  | 'lattice'
  | 'sigil'
  | 'crown';

export interface FrameVisualStyle {
  seriesSlug: string;
  craftSlug: FrameCraftSlug;
  gradientCss: string;
  glowColor: string;
  bgTintCss: string;
  accentHex: string;
  secondaryHex: string;
  tertiaryHex: string;
}

export interface ThemeVisualStyle {
  biomeSlug: string;
  moodSlug: string;
  isBaseVariant?: 'obsidian' | 'sakura_night' | 'abyss_neon';
  bgDarkHex: string;
  bgMidHex: string;
  cardBgCss: string;
  borderGradientCss: string;
  previewBgCss: string;
  accentHex: string;
  secondaryHex: string;
  motif: 'spark' | 'wave' | 'star' | 'leaf' | 'grid' | 'crystal';
}

interface PaletteSeries {
  slug: string;
  nameEn: string;
  nameId: string;
  c1: string;
  c2: string;
  c3: string;
  glow: string;
  bgTint: string;
  hueEn: string;
  hueId: string;
}

interface CraftSilhouette {
  slug: FrameCraftSlug;
  nameEn: string;
  nameId: string;
  descEn: string;
  descId: string;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  stopOrder: [number, number, number];
  angleDeg: number;
}

const FRAME_SERIES: PaletteSeries[] = [
  { slug: 'arcane', nameEn: 'Arcane Iris', nameId: 'Iris Arkana', c1: '#818cf8', c2: '#a855f7', c3: '#38bdf8', glow: 'rgba(168,85,247,0.45)', bgTint: '#11102a', hueEn: 'violet-cyan shimmer', hueId: 'kilau ungu-sian' },
  { slug: 'solaris', nameEn: 'Solaris Blaze', nameId: 'Kilau Solaris', c1: '#fde047', c2: '#fb923c', c3: '#ef4444', glow: 'rgba(251,146,60,0.45)', bgTint: '#1f120b', hueEn: 'amber-scarlet flare', hueId: 'gradasi jingga-emas' },
  { slug: 'glacier', nameEn: 'Glacier Frost', nameId: 'Es Gletser', c1: '#e0f2fe', c2: '#38bdf8', c3: '#0284c7', glow: 'rgba(56,189,248,0.45)', bgTint: '#071729', hueEn: 'crystalline ice blue', hueId: 'biru kristal kutub' },
  { slug: 'blossom', nameEn: 'Peach Blossom', nameId: 'Mekar Persik', c1: '#fbcfe8', c2: '#f472b6', c3: '#fb7185', glow: 'rgba(244,114,182,0.45)', bgTint: '#230d1d', hueEn: 'petal rose mist', hueId: 'merah muda kelopak' },
  { slug: 'jade', nameEn: 'Jade Lantern', nameId: 'Giok Lentera', c1: '#6ee7b7', c2: '#10b981', c3: '#14b8a6', glow: 'rgba(16,185,129,0.45)', bgTint: '#061f1a', hueEn: 'luminous emerald jade', hueId: 'hijau giok zamrud' },
  { slug: 'nebula', nameEn: 'Nebula Drift', nameId: 'Arus Nebula', c1: '#e879f9', c2: '#6366f1', c3: '#22d3ee', glow: 'rgba(232,121,249,0.45)', bgTint: '#150f2b', hueEn: 'cosmic magenta indigo', hueId: 'magenta kosmik' },
  { slug: 'voltage', nameEn: 'Voltage Lime', nameId: 'Voltase Limau', c1: '#bef264', c2: '#22d3ee', c3: '#3b82f6', glow: 'rgba(190,242,100,0.42)', bgTint: '#0b1b1d', hueEn: 'electric lime-teal', hueId: 'limau elektrik' },
  { slug: 'crimson', nameEn: 'Crimson Oni', nameId: 'Merah Oni', c1: '#f87171', c2: '#dc2626', c3: '#fbbf24', glow: 'rgba(248,113,113,0.45)', bgTint: '#240b10', hueEn: 'ruby & lacquer gold', hueId: 'merah rubi emas' },
  { slug: 'coral', nameEn: 'Coral Lagoon', nameId: 'Koral Laguna', c1: '#fda4af', c2: '#fb923c', c3: '#2dd4bf', glow: 'rgba(253,164,175,0.42)', bgTint: '#191420', hueEn: 'reef peach-teal', hueId: 'koral senja toska' },
  { slug: 'prism', nameEn: 'Prism Spectrum', nameId: 'Spektrum Prisma', c1: '#38bdf8', c2: '#f472b6', c3: '#fde047', glow: 'rgba(125,211,252,0.45)', bgTint: '#0d152a', hueEn: 'tri-band optic rainbow', hueId: 'pelangi prisma tiga pita' },
  { slug: 'midnight', nameEn: 'Moonlit Indigo', nameId: 'Indigo Rembulan', c1: '#93c5fd', c2: '#4f46e5', c3: '#0ea5e9', glow: 'rgba(99,102,241,0.45)', bgTint: '#081026', hueEn: 'midnight sapphire tide', hueId: 'safir malam purnama' },
];

const FRAME_CRAFTS: CraftSilhouette[] = [
  { slug: 'crest', nameEn: 'Crest', nameId: 'Lambang', descEn: 'Sculpted emblem ring crafted with', descId: 'Bingkai lambang berukir dengan', rarity: 'common', basePrice: 65, minLevel: 0, stopOrder: [0, 1, 2], angleDeg: 35 },
  { slug: 'orbit', nameEn: 'Orbit', nameId: 'Orbit', descEn: 'Dual-track orbital bezel layered in', descId: 'Lingkar orbit ganda berlapis', rarity: 'common', basePrice: 80, minLevel: 0, stopOrder: [1, 2, 0], angleDeg: 65 },
  { slug: 'prism', nameEn: 'Prism', nameId: 'Prisma', descEn: 'Refractive crystal-cut border radiating', descId: 'Sudut potongan kristal memantulkan', rarity: 'rare', basePrice: 115, minLevel: 1, stopOrder: [2, 0, 1], angleDeg: 95 },
  { slug: 'halo', nameEn: 'Halo', nameId: 'Halo', descEn: 'Soft-diffused luminous halo glazed in', descId: 'Cahaya halo lembut berbalut', rarity: 'rare', basePrice: 135, minLevel: 1, stopOrder: [0, 2, 1], angleDeg: 125 },
  { slug: 'vortex', nameEn: 'Vortex', nameId: 'Pusaran', descEn: 'Swirling deep-current rim spinning with', descId: 'Bingkai pusaran arus berputar dalam', rarity: 'rare', basePrice: 155, minLevel: 2, stopOrder: [1, 0, 2], angleDeg: 155 },
  { slug: 'filigree', nameEn: 'Filigree', nameId: 'Filigri', descEn: 'Fine artisan filigree trim inlaid with', descId: 'Ornamen filigri halus bertatahkan', rarity: 'epic', basePrice: 195, minLevel: 2, stopOrder: [2, 1, 0], angleDeg: 185 },
  { slug: 'beacon', nameEn: 'Beacon', nameId: 'Suar', descEn: 'Harbor lighthouse beacon ring pulsing', descId: 'Cincin suar pelabuhan memancarkan', rarity: 'epic', basePrice: 225, minLevel: 3, stopOrder: [0, 1, 2], angleDeg: 215 },
  { slug: 'lattice', nameEn: 'Lattice', nameId: 'Kisi', descEn: 'Precision geometric lattice band woven from', descId: 'Pita kisi geometris presisi dari', rarity: 'epic', basePrice: 255, minLevel: 3, stopOrder: [1, 2, 0], angleDeg: 245 },
  { slug: 'sigil', nameEn: 'Sigil', nameId: 'Segel', descEn: 'Archivist arcane sigil ring sealed in', descId: 'Segel arsiparis megah bersegel', rarity: 'legendary', basePrice: 315, minLevel: 4, stopOrder: [2, 0, 1], angleDeg: 275 },
  { slug: 'crown', nameEn: 'Diadem', nameId: 'Mahkota', descEn: 'Sovereign tiered diadem frame forged with', descId: 'Bingkai diadem bertingkat ditempa dari', rarity: 'legendary', basePrice: 375, minLevel: 5, stopOrder: [0, 2, 1], angleDeg: 310 },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const EXPANDED_FRAME_STYLES: Record<string, FrameVisualStyle> = {};
export const EXPANDED_FRAME_ITEMS: ShopItemDoc[] = [];

outerFrame: for (let sIdx = 0; sIdx < FRAME_SERIES.length; sIdx++) {
  const series = FRAME_SERIES[sIdx];
  for (let cIdx = 0; cIdx < FRAME_CRAFTS.length; cIdx++) {
    if (EXPANDED_FRAME_ITEMS.length >= 101) break outerFrame;
    const craft = FRAME_CRAFTS[cIdx];
    const id = `frame_${series.slug}_${craft.slug}`;
    const previewToken = `kf_${series.slug}_${craft.slug}`;
    const palette = [series.c1, series.c2, series.c3];
    const stops = craft.stopOrder.map((i) => palette[i]);
    const gradientCss = `linear-gradient(${craft.angleDeg}deg, ${stops[0]} 0%, ${stops[1]} 50%, ${stops[2]} 100%)`;

    EXPANDED_FRAME_STYLES[id] = {
      seriesSlug: series.slug,
      craftSlug: craft.slug,
      gradientCss,
      glowColor: series.glow,
      bgTintCss: series.bgTint,
      accentHex: stops[0],
      secondaryHex: stops[1],
      tertiaryHex: stops[2],
    };
    EXPANDED_FRAME_STYLES[previewToken] = EXPANDED_FRAME_STYLES[id];

    EXPANDED_FRAME_ITEMS.push({
      id,
      name: `${series.nameEn} ${craft.nameEn} Frame`,
      nameId: `Bingkai ${craft.nameId} ${series.nameId}`,
      description: `${craft.descEn} ${series.hueEn}.`,
      descriptionId: `${craft.descId} ${series.hueId}.`,
      category: 'avatar_frame',
      priceCoins: craft.basePrice + ((sIdx * 5) % 25),
      rarity: craft.rarity,
      previewToken,
      minLevel: craft.minLevel,
      enabled: true,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  }
}

interface BiomeDef {
  slug: string;
  nameEn: string;
  nameId: string;
  bgDark: string;
  bgMid: string;
  motif: ThemeVisualStyle['motif'];
  regionEn: string;
  regionId: string;
}

interface MoodDef {
  slug: string;
  nameEn: string;
  nameId: string;
  accent: string;
  secondary: string;
  borderEnd: string;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  moodEn: string;
  moodId: string;
}

const THEME_BIOMES: BiomeDef[] = [
  { slug: 'harbor', nameEn: 'Moonlit Harbor', nameId: 'Pelabuhan Bulan', bgDark: '#040914', bgMid: '#09182e', motif: 'wave', regionEn: 'coastal lantern piers', regionId: 'dermaga lentera pesisir' },
  { slug: 'kagero', nameEn: 'Kagero Stage', nameId: 'Panggung Kagero', bgDark: '#090717', bgMid: '#181036', motif: 'spark', regionEn: 'studio synth spotlights', regionId: 'sorotan panggung studio' },
  { slug: 'polar', nameEn: 'Polar Spire', nameId: 'Puncak Kutub', bgDark: '#040b14', bgMid: '#0a2033', motif: 'crystal', regionEn: 'arctic crystal spires', regionId: 'menara kristal kutub' },
  { slug: 'courtyard', nameEn: 'Blossom Courtyard', nameId: 'Taman Kelopak', bgDark: '#120714', bgMid: '#260f29', motif: 'leaf', regionEn: 'drifting sakura petals', regionId: 'kelopak sakura berguguran' },
  { slug: 'arcade', nameEn: 'Velvet Arcade', nameId: 'Arkade Beludru', bgDark: '#0b0818', bgMid: '#1c1238', motif: 'grid', regionEn: 'retro cabinet scanlines', regionId: 'garis kisi kabinet retro' },
  { slug: 'trench', nameEn: 'Coral Trench', nameId: 'Palung Koral', bgDark: '#041016', bgMid: '#0a262f', motif: 'wave', regionEn: 'bioluminescent reef currents', regionId: 'arus karang bioluminesen' },
  { slug: 'loft', nameEn: 'Starlight Loft', nameId: 'Loteng Bintang', bgDark: '#060916', bgMid: '#121933', motif: 'star', regionEn: 'midnight rooftop constellations', regionId: 'rasi bintang atap malam' },
  { slug: 'bamboo', nameEn: 'Bamboo Mist', nameId: 'Kabut Bambu', bgDark: '#05100c', bgMid: '#0c241b', motif: 'leaf', regionEn: 'tranquil jade forest mist', regionId: 'kabut hutan bambu giok' },
  { slug: 'shibuya', nameEn: 'Neon Crossing', nameId: 'Persimpangan Neon', bgDark: '#09091a', bgMid: '#18143b', motif: 'grid', regionEn: 'rain-slick cyber crossroads', regionId: 'persimpangan siber hujan' },
  { slug: 'observatory', nameEn: 'Comet Dome', nameId: 'Kubah Komet', bgDark: '#070818', bgMid: '#14173a', motif: 'star', regionEn: 'glass astronomical horizon', regionId: 'cakrawala observatorium kaca' },
  { slug: 'shrine', nameEn: 'Crimson Torii', nameId: 'Kuil Senja', bgDark: '#14080c', bgMid: '#2b1018', motif: 'spark', regionEn: 'amber festival shrine steps', regionId: 'tangga kuil lentera senja' },
  { slug: 'vault', nameEn: 'Obsidian Vault', nameId: 'Brankas Obsidian', bgDark: '#06080f', bgMid: '#111827', motif: 'crystal', regionEn: 'faceted dark basalt chambers', regionId: 'ruang basalt obsidian gelap' },
];

const THEME_MOODS: MoodDef[] = [
  { slug: 'dusk', nameEn: 'Dusk', nameId: 'Senja', accent: '#fb923c', secondary: '#f472b6', borderEnd: '#f59e0b', rarity: 'common', basePrice: 75, minLevel: 0, moodEn: 'warm sunset amber glow', moodId: 'kilau senja jingga hangat' },
  { slug: 'midnight', nameEn: 'Midnight', nameId: 'Tengah Malam', accent: '#38bdf8', secondary: '#6366f1', borderEnd: '#0ea5e9', rarity: 'common', basePrice: 90, minLevel: 0, moodEn: 'calm midnight azure sheen', moodId: 'nuansa biru tengah malam tenang' },
  { slug: 'aurora', nameEn: 'Aurora', nameId: 'Aurora', accent: '#34d399', secondary: '#38bdf8', borderEnd: '#a855f7', rarity: 'rare', basePrice: 120, minLevel: 1, moodEn: 'shifting emerald sky ribbons', moodId: 'pita langit zamrud menari' },
  { slug: 'horizon', nameEn: 'Horizon', nameId: 'Cakrawala', accent: '#60a5fa', secondary: '#2dd4bf', borderEnd: '#818cf8', rarity: 'rare', basePrice: 140, minLevel: 1, moodEn: 'crisp wide-screen dawn gradient', moodId: 'gradasi fajar cakrawala luas' },
  { slug: 'mirage', nameEn: 'Mirage', nameId: 'Fatamorgana', accent: '#f472b6', secondary: '#c084fc', borderEnd: '#38bdf8', rarity: 'rare', basePrice: 165, minLevel: 2, moodEn: 'iridescent vaporwave haze', moodId: 'kabut iridesen penuh pesona' },
  { slug: 'glow', nameEn: 'Pulse', nameId: 'Denyut', accent: '#22d3ee', secondary: '#a855f7', borderEnd: '#ec4899', rarity: 'epic', basePrice: 190, minLevel: 2, moodEn: 'rhythmic neon contour aura', moodId: 'aura kontur neon berdenyut' },
  { slug: 'frost', nameEn: 'Rime', nameId: 'Embun Beku', accent: '#bae6fd', secondary: '#38bdf8', borderEnd: '#67e8f9', rarity: 'epic', basePrice: 215, minLevel: 3, moodEn: 'frosted sapphire ice sheen', moodId: 'lapisan es safir berkilau' },
  { slug: 'prism', nameEn: 'Prism', nameId: 'Prisma', accent: '#fde047', secondary: '#38bdf8', borderEnd: '#f472b6', rarity: 'epic', basePrice: 245, minLevel: 3, moodEn: 'spectrum-split light refraction', moodId: 'bias cahaya spektrum prisma' },
  { slug: 'eclipse', nameEn: 'Eclipse', nameId: 'Gerhana', accent: '#f87171', secondary: '#fbbf24', borderEnd: '#c084fc', rarity: 'legendary', basePrice: 295, minLevel: 4, moodEn: 'dramatic solar-corona rim', moodId: 'lingkar korona gerhana dramatis' },
  { slug: 'sovereign', nameEn: 'Celestial', nameId: 'Selestial', accent: '#fcd34d', secondary: '#22d3ee', borderEnd: '#a78bfa', rarity: 'legendary', basePrice: 345, minLevel: 5, moodEn: 'regal gilded starlight ambiance', moodId: 'atmosfer cahaya bintang keemasan' },
];

export const EXPANDED_THEME_STYLES: Record<string, ThemeVisualStyle> = {};
export const EXPANDED_THEME_ITEMS: ShopItemDoc[] = [];

outerTheme: for (let bIdx = 0; bIdx < THEME_BIOMES.length; bIdx++) {
  const biome = THEME_BIOMES[bIdx];
  for (let mIdx = 0; mIdx < THEME_MOODS.length; mIdx++) {
    if (EXPANDED_THEME_ITEMS.length >= 117) break outerTheme;
    const mood = THEME_MOODS[mIdx];
    const id = `theme_${biome.slug}_${mood.slug}`;
    const previewToken = `kt_${biome.slug}_${mood.slug}`;
    const angle = 115 + ((bIdx * 17 + mIdx * 23) % 190);
    const cardBgCss = `linear-gradient(180deg, ${biome.bgMid} 0%, ${biome.bgDark} 65%, #04060c 100%)`;
    const borderGradientCss = `linear-gradient(90deg, ${mood.accent}aa 0%, ${mood.secondary}99 50%, ${mood.borderEnd}aa 100%)`;
    const previewBgCss = `linear-gradient(${angle}deg, ${biome.bgMid} 0%, ${mood.accent}36 52%, ${biome.bgDark} 100%)`;

    EXPANDED_THEME_STYLES[id] = {
      biomeSlug: biome.slug,
      moodSlug: mood.slug,
      bgDarkHex: biome.bgDark,
      bgMidHex: biome.bgMid,
      cardBgCss,
      borderGradientCss,
      previewBgCss,
      accentHex: mood.accent,
      secondaryHex: mood.secondary,
      motif: biome.motif,
    };
    EXPANDED_THEME_STYLES[previewToken] = EXPANDED_THEME_STYLES[id];

    EXPANDED_THEME_ITEMS.push({
      id,
      name: `${biome.nameEn} ${mood.nameEn} Theme`,
      nameId: `Tema ${mood.nameId} ${biome.nameId}`,
      description: `Profile backdrop blending ${biome.regionEn} with ${mood.moodEn}.`,
      descriptionId: `Latar profil memadukan ${biome.regionId} dengan ${mood.moodId}.`,
      category: 'profile_theme',
      priceCoins: mood.basePrice + ((bIdx * 5) % 25),
      rarity: mood.rarity,
      previewToken,
      minLevel: mood.minLevel,
      enabled: true,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  }
}
