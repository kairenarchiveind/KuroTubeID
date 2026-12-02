import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../types';

export type DanmakuTreatmentSlug =
  | 'neon_glow'
  | 'pixel_retro'
  | 'sakura_gradient'
  | 'gold_aurora'
  | 'stream'
  | 'surge'
  | 'wave'
  | 'dash'
  | 'burst'
  | 'spark'
  | 'ribbon'
  | 'flash'
  | 'drift'
  | 'echo';

export type StickerFrameShape =
  | 'circle'
  | 'rounded'
  | 'scallop'
  | 'hex'
  | 'ticket'
  | 'shield'
  | 'diamond'
  | 'cloud'
  | 'starburst';

export interface DanmakuVisualStyle {
  familySlug: string;
  treatmentSlug: DanmakuTreatmentSlug;
  bgFromHex: string;
  bgToHex: string;
  bgGradient: string;
  borderColor: string;
  accentColor: string;
  secondaryColor: string;
  textColor: string;
  shadowCss: string;
  isMono: boolean;
  sample: string;
  subSample: string;
}

export interface StickerPackVisualStyle {
  universeSlug: string;
  editionSlug: string;
  editionIndex: number;
  frameShape: StickerFrameShape;
  bgGradient: string;
  borderColor: string;
  accentColor: string;
  secondaryColor: string;
  badges: [string, string, string];
  iconNames: [string, string, string];
}

interface DanmuAuraFamily {
  slug: string;
  nameEn: string;
  nameId: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondaryAccent: string;
  text: string;
  isMono: boolean;
  phraseEn: string;
  phraseId: string;
}

interface DanmuTreatment {
  slug: DanmakuTreatmentSlug;
  nameEn: string;
  nameId: string;
  subTag: string;
  callsign: string;
  angleDeg: number;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  descEn: string;
  descId: string;
}

const DANMU_FAMILIES: DanmuAuraFamily[] = [
  { slug: 'laser', nameEn: 'Laser Cyan', nameId: 'Laser Sian', bgFrom: '#061a30', bgTo: '#092d4a', accent: '#22d3ee', secondaryAccent: '#38bdf8', text: '#cffafe', isMono: false, phraseEn: 'HYPER SYNC', phraseId: 'SINKRON KILAT' },
  { slug: 'hologram', nameEn: 'Holo Violet', nameId: 'Holo Lembayung', bgFrom: '#170d2e', bgTo: '#24144a', accent: '#c084fc', secondaryAccent: '#f472b6', text: '#f3e8ff', isMono: false, phraseEn: 'HOLO STAGE', phraseId: 'PANGGUNG HOLO' },
  { slug: 'koi', nameEn: 'Crimson Koi', nameId: 'Koi Merah', bgFrom: '#260b12', bgTo: '#3d101b', accent: '#fb7185', secondaryAccent: '#fbbf24', text: '#ffe4e6', isMono: false, phraseEn: 'FESTIVAL HIT', phraseId: 'PAWAI MERIAH' },
  { slug: 'starburst', nameEn: 'Starburst Gold', nameId: 'Bintang Emas', bgFrom: '#211907', bgTo: '#33250b', accent: '#fbbf24', secondaryAccent: '#38bdf8', text: '#fef3c7', isMono: false, phraseEn: 'ENCORE MAX', phraseId: 'ENCORE MAKS' },
  { slug: 'mech', nameEn: 'Mecha HUD', nameId: 'HUD Mecha', bgFrom: '#0a191c', bgTo: '#10292e', accent: '#34d399', secondaryAccent: '#22d3ee', text: '#d1fae5', isMono: true, phraseEn: 'UNIT-01 READY', phraseId: 'UNIT-01 SIAP' },
  { slug: 'frost', nameEn: 'Glacier Mint', nameId: 'Mint Gletser', bgFrom: '#071c26', bgTo: '#0d3142', accent: '#7dd3fc', secondaryAccent: '#6ee7b7', text: '#e0f2fe', isMono: false, phraseEn: 'CRYSTAL CLEAR', phraseId: 'BENING KRISTAL' },
  { slug: 'tempest', nameEn: 'Tempest Indigo', nameId: 'Badai Indigo', bgFrom: '#0b102b', bgTo: '#16204f', accent: '#818cf8', secondaryAccent: '#38bdf8', text: '#e0e7ff', isMono: false, phraseEn: 'STORM SURGE', phraseId: 'GELOMBANG KUAT' },
  { slug: 'ember', nameEn: 'Sunset Ember', nameId: 'Bara Senja', bgFrom: '#261209', bgTo: '#401d0e', accent: '#fb923c', secondaryAccent: '#fde047', text: '#ffedd5', isMono: false, phraseEn: 'BLAZING SCENE', phraseId: 'ADEGAN MEMBARA' },
  { slug: 'lofi', nameEn: 'Cassette Lo-Fi', nameId: 'Kaset Lo-Fi', bgFrom: '#161326', bgTo: '#24203b', accent: '#f9a8d4', secondaryAccent: '#93c5fd', text: '#fce7f3', isMono: true, phraseEn: 'CHILL 60FPS', phraseId: 'SANTAI 60FPS' },
  { slug: 'prism', nameEn: 'Prism Lime', nameId: 'Prisma Limau', bgFrom: '#0e1f12', bgTo: '#18361f', accent: '#a3e635', secondaryAccent: '#2dd4bf', text: '#ecfccb', isMono: false, phraseEn: 'PERFECT LOOP', phraseId: 'LOOP SEMPURNA' },
  { slug: 'celestial', nameEn: 'Celestial Rose', nameId: 'Mawar Langit', bgFrom: '#230d24', bgTo: '#38163a', accent: '#f472b6', secondaryAccent: '#c084fc', text: '#fdf2f8', isMono: false, phraseEn: 'STARLIGHT CHAT', phraseId: 'OBROLAN BINTANG' },
];

const DANMU_TREATMENTS: DanmuTreatment[] = [
  { slug: 'stream', nameEn: 'Stream', nameId: 'Arus', subTag: 'LIVE', callsign: 'AIR', angleDeg: 115, rarity: 'common', basePrice: 70, minLevel: 0, descEn: 'Clean high-contrast pill glide for', descId: 'Luncuran kapsul kontras tinggi untuk' },
  { slug: 'surge', nameEn: 'Surge', nameId: 'Lonjakan', subTag: 'FAST', callsign: 'BOLT', angleDeg: 130, rarity: 'common', basePrice: 85, minLevel: 0, descEn: 'Crisp energized border streak tuned for', descId: 'Garis tepi berenergi tajam dengan gaya' },
  { slug: 'wave', nameEn: 'Wave', nameId: 'Gelombang', subTag: '60FPS', callsign: 'TIDE', angleDeg: 145, rarity: 'rare', basePrice: 110, minLevel: 1, descEn: 'Silky dual-tone ocean sweep carrying', descId: 'Sapuan dua warna halus membawa' },
  { slug: 'dash', nameEn: 'Dash', nameId: 'Torehan', subTag: 'ZOOM', callsign: 'JET', angleDeg: 160, rarity: 'rare', basePrice: 130, minLevel: 1, descEn: 'Aerodynamic speed-line trail highlighting', descId: 'Jejak garis kecepatan menonjolkan' },
  { slug: 'burst', nameEn: 'Burst', nameId: 'Ledakan', subTag: 'POP', callsign: 'BANG', angleDeg: 175, rarity: 'rare', basePrice: 155, minLevel: 2, descEn: 'Radiant center-bloom badge amplifying', descId: 'Kilau pusat bercahaya memperkuat' },
  { slug: 'spark', nameEn: 'Spark', nameId: 'Percikan', subTag: 'FX', callsign: 'GLINT', angleDeg: 195, rarity: 'epic', basePrice: 185, minLevel: 2, descEn: 'Spark-edged live commentary banner in', descId: 'Spanduk komentar berpercik cahaya dalam' },
  { slug: 'ribbon', nameEn: 'Ribbon', nameId: 'Pita', subTag: 'SILK', callsign: 'FEST', angleDeg: 215, rarity: 'epic', basePrice: 210, minLevel: 3, descEn: 'Luminous festival ribbon calligraphy in', descId: 'Pita kaligrafi festival bercahaya dengan' },
  { slug: 'flash', nameEn: 'Flash', nameId: 'Kilat', subTag: 'PRO', callsign: 'SYS', angleDeg: 235, rarity: 'epic', basePrice: 235, minLevel: 3, descEn: 'Strobe-sharp premiere highlight capsule in', descId: 'Kapsul sorotan tayangan perdana bergaya' },
  { slug: 'drift', nameEn: 'Drift', nameId: 'Hanyut', subTag: 'ZEN', callsign: 'CINE', angleDeg: 255, rarity: 'legendary', basePrice: 270, minLevel: 4, descEn: 'Atmospheric cinema marquee frame crafted in', descId: 'Bingkai marquee sinema atmosferik dalam' },
  { slug: 'echo', nameEn: 'Sovereign Echo', nameId: 'Gema Agung', subTag: 'VIP', callsign: 'CROWN', angleDeg: 280, rarity: 'legendary', basePrice: 310, minLevel: 5, descEn: 'Prestige twin-aura broadcast nameplate in', descId: 'Papan siaran aura ganda prestisius dengan' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const EXPANDED_DANMAKU_STYLES: Record<string, DanmakuVisualStyle> = {};
export const EXPANDED_DANMAKU_ITEMS: ShopItemDoc[] = [];

outerDanmu: for (let fIdx = 0; fIdx < DANMU_FAMILIES.length; fIdx++) {
  const fam = DANMU_FAMILIES[fIdx];
  for (let tIdx = 0; tIdx < DANMU_TREATMENTS.length; tIdx++) {
    if (EXPANDED_DANMAKU_ITEMS.length >= 101) break outerDanmu;
    const tr = DANMU_TREATMENTS[tIdx];
    const id = `danmu_${fam.slug}_${tr.slug}`;
    const previewToken = `${fam.slug}_${tr.slug}`;
    const useAltAccent = tIdx % 2 === 1;
    const primaryAccent = useAltAccent ? fam.secondaryAccent : fam.accent;
    const secondaryAccent = useAltAccent ? fam.accent : fam.secondaryAccent;
    const visual: DanmakuVisualStyle = {
      familySlug: fam.slug,
      treatmentSlug: tr.slug,
      bgFromHex: fam.bgFrom,
      bgToHex: fam.bgTo,
      bgGradient: `linear-gradient(${tr.angleDeg}deg, ${fam.bgFrom} 0%, ${fam.bgTo} 60%, #070d19 100%)`,
      borderColor: `${primaryAccent}a8`,
      accentColor: primaryAccent,
      secondaryColor: secondaryAccent,
      textColor: fam.text,
      shadowCss: `0 0 ${10 + tIdx}px ${primaryAccent}4d`,
      isMono: fam.isMono || tr.slug === 'flash',
      sample: `${fam.phraseEn} • ${tr.subTag}`,
      subSample: `${tr.callsign} • ${fam.nameEn}`,
    };

    EXPANDED_DANMAKU_STYLES[id] = visual;
    EXPANDED_DANMAKU_STYLES[previewToken] = visual;

    EXPANDED_DANMAKU_ITEMS.push({
      id,
      name: `${fam.nameEn} ${tr.nameEn} Danmaku`,
      nameId: `Danmaku ${tr.nameId} ${fam.nameId}`,
      description: `${tr.descEn} ${fam.nameEn.toLowerCase()} aura typography.`,
      descriptionId: `${tr.descId} efek teks ${fam.nameId.toLowerCase()}.`,
      category: 'danmaku_style',
      priceCoins: tr.basePrice + ((fIdx * 5) % 25),
      rarity: tr.rarity,
      previewToken,
      minLevel: tr.minLevel,
      enabled: true,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  }
}

interface StickerUniverse {
  slug: string;
  nameEn: string;
  nameId: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
  chips: [string, string, string];
}

interface StickerEdition {
  slug: string;
  nameEn: string;
  nameId: string;
  frameShape: StickerFrameShape;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  editionWords: [string, string, string];
  angleDeg: number;
  descEn: string;
  descId: string;
}

const STICKER_UNIVERSES: StickerUniverse[] = [
  { slug: 'harbor', nameEn: 'Harbor Crew', nameId: 'Kru Pelabuhan', bgFrom: '#0a203b', bgTo: '#061224', accent: '#38bdf8', secondary: '#7dd3fc', chips: ['Ahoy!', 'Sail!', 'Aye!'] },
  { slug: 'boba', nameEn: 'Matcha Boba', nameId: 'Kafe Boba', bgFrom: '#0e291d', bgTo: '#071710', accent: '#34d399', secondary: '#a7f3d0', chips: ['Sip!', 'Matcha!', 'Yum!'] },
  { slug: 'console', nameEn: 'Retro Arcade', nameId: 'Arkade Retro', bgFrom: '#1f1509', bgTo: '#0f0b18', accent: '#fbbf24', secondary: '#fde68a', chips: ['1UP!', 'Combo!', 'GGWP!'] },
  { slug: 'idol', nameEn: 'Encore Stage', nameId: 'Panggung Idol', bgFrom: '#2d112d', bgTo: '#120a1f', accent: '#f472b6', secondary: '#f9a8d4', chips: ['Encore!', 'Spot!', 'Bravo!'] },
  { slug: 'cyber', nameEn: 'Vektor Cyber', nameId: 'Siber Vektor', bgFrom: '#091f2e', bgTo: '#0b0e20', accent: '#22d3ee', secondary: '#818cf8', chips: ['Sync!', 'Ping!', 'Boost!'] },
  { slug: 'kotatsu', nameEn: 'Winter Kotatsu', nameId: 'Kotatsu Salju', bgFrom: '#132036', bgTo: '#09101d', accent: '#93c5fd', secondary: '#e0f2fe', chips: ['Cozy!', 'Snug!', 'Warm!'] },
  { slug: 'taiko', nameEn: 'Matsuri Taiko', nameId: 'Taiko Festival', bgFrom: '#2e0f17', bgTo: '#12080d', accent: '#fb7185', secondary: '#fbbf24', chips: ['Don!', 'Matsuri!', 'Hype!'] },
  { slug: 'cosmos', nameEn: 'Astro Tako', nameId: 'Tako Kosmos', bgFrom: '#151238', bgTo: '#08091a', accent: '#c084fc', secondary: '#38bdf8', chips: ['Orbit!', 'Nova!', 'Warp!'] },
  { slug: 'atelier', nameEn: 'Pixel Atelier', nameId: 'Studio Gambar', bgFrom: '#24142b', bgTo: '#0f0a17', accent: '#e879f9', secondary: '#fb923c', chips: ['Sketch!', 'Muse!', 'Draw!'] },
  { slug: 'dojo', nameEn: 'Shinobi Dojo', nameId: 'Dojo Shinobi', bgFrom: '#1a1a24', bgTo: '#0a0b12', accent: '#f87171', secondary: '#94a3b8', chips: ['Swift!', 'Dash!', 'Focus!'] },
  { slug: 'lofi', nameEn: 'Rainy Lo-Fi', nameId: 'Lo-Fi Hujan', bgFrom: '#0e1d2b', bgTo: '#070e18', accent: '#60a5fa', secondary: '#2dd4bf', chips: ['Chill!', 'Mood!', 'Beat!'] },
  { slug: 'reef', nameEn: 'Abyssal Reef', nameId: 'Terumbu Karang', bgFrom: '#072429', bgTo: '#051117', accent: '#2dd4bf', secondary: '#fde047', chips: ['Splash!', 'Dive!', 'Pearl!'] },
];

const STICKER_EDITIONS: StickerEdition[] = [
  { slug: 'set', nameEn: 'Expressive Set', nameId: 'Set Ekspresi', frameShape: 'rounded', rarity: 'common', basePrice: 65, minLevel: 0, editionWords: ['Joy', 'Wink', 'Hi!'], angleDeg: 115, descEn: 'Unlocks animated comment chips for the', descId: 'Membuka stiker komentar ekspresif bertema' },
  { slug: 'moods', nameEn: 'Daily Moods', nameId: 'Suasana Harian', frameShape: 'circle', rarity: 'common', basePrice: 80, minLevel: 0, editionWords: ['Sip', 'Relax', 'Note'], angleDeg: 135, descEn: 'Everyday viewer reactions inspired by', descId: 'Reaksi penonton harian bergaya' },
  { slug: 'trio', nameEn: 'Chibi Trio', nameId: 'Trio Chibi', frameShape: 'scallop', rarity: 'rare', basePrice: 95, minLevel: 1, editionWords: ['Trio', 'Wave', 'Cutie'], angleDeg: 155, descEn: 'Cute three-badge collector sticker sheet in', descId: 'Koleksi tiga lencana stiker lucu bertema' },
  { slug: 'party', nameEn: 'Watch Party', nameId: 'Nobar Seru', frameShape: 'ticket', rarity: 'rare', basePrice: 115, minLevel: 1, editionWords: ['Popcorn', 'Watch', 'Join!'], angleDeg: 175, descEn: 'Premiere & watch-together cheers featuring', descId: 'Sorakan nonton bareng perdana dengan tema' },
  { slug: 'emotes', nameEn: 'Live Emotes', nameId: 'Emote Siaran', frameShape: 'hex', rarity: 'rare', basePrice: 135, minLevel: 2, editionWords: ['Live!', 'Chat', 'Echo'], angleDeg: 195, descEn: 'Crisp live-chat style reaction stamps for', descId: 'Stempel reaksi obrolan langsung bergaya' },
  { slug: 'stamps', nameEn: 'Artisan Stamps', nameId: 'Cap Kreator', frameShape: 'shield', rarity: 'epic', basePrice: 165, minLevel: 2, editionWords: ['Stamp', 'Seal', 'Ink'], angleDeg: 215, descEn: 'Stylized creator approval badges crafted for', descId: 'Cap apresiasi kreator bergaya khas' },
  { slug: 'cheers', nameEn: 'Cheer Squad', nameId: 'Pasukan Sorak', frameShape: 'cloud', rarity: 'epic', basePrice: 190, minLevel: 3, editionWords: ['Cheer!', 'Wave', 'Raise'], angleDeg: 235, descEn: 'High-energy fandom support stickers from', descId: 'Stiker dukungan penggemar berenergi dari' },
  { slug: 'drops', nameEn: 'Encore Drops', nameId: 'Koleksi Encore', frameShape: 'diamond', rarity: 'epic', basePrice: 225, minLevel: 4, editionWords: ['Drop!', 'Flash', 'Encore'], angleDeg: 255, descEn: 'Collector encore edition comment stickers for', descId: 'Stiker komentar edisi encore koleksi' },
  { slug: 'deluxe', nameEn: 'Deluxe Box', nameId: 'Kotak Deluxe', frameShape: 'starburst', rarity: 'legendary', basePrice: 265, minLevel: 5, editionWords: ['Crown', 'Foil', 'VIP'], angleDeg: 285, descEn: 'Signature foil-trimmed deluxe sticker kit of', descId: 'Paket stiker deluxe berlapis kilau dari' },
];

export const EXPANDED_STICKER_STYLES: Record<string, StickerPackVisualStyle> = {};
export const EXPANDED_STICKER_ITEMS: ShopItemDoc[] = [];

for (let uIdx = 0; uIdx < STICKER_UNIVERSES.length; uIdx++) {
  const univ = STICKER_UNIVERSES[uIdx];
  for (let eIdx = 0; eIdx < STICKER_EDITIONS.length; eIdx++) {
    const ed = STICKER_EDITIONS[eIdx];
    const id = `pack_${univ.slug}_${ed.slug}`;
    const previewToken = `${univ.slug}_${ed.slug}`;
    const swapPalette = eIdx % 2 === 1;
    const accentColor = swapPalette ? univ.secondary : univ.accent;
    const secondaryColor = swapPalette ? univ.accent : univ.secondary;
    const visual: StickerPackVisualStyle = {
      universeSlug: univ.slug,
      editionSlug: ed.slug,
      editionIndex: eIdx,
      frameShape: ed.frameShape,
      bgGradient: `linear-gradient(${ed.angleDeg}deg, ${univ.bgFrom} 0%, ${univ.bgTo} 65%, #060a14 100%)`,
      borderColor: `${accentColor}99`,
      accentColor,
      secondaryColor,
      badges: [
        `${univ.chips[0].replace(/!$/, '')} ${ed.editionWords[0]}`,
        `${ed.editionWords[1]} • ${univ.chips[1]}`,
        `${ed.editionWords[2]} ${univ.chips[2]}`,
      ],
      iconNames: ['./KuroCon.png', './KuroCoin.png', './KuroCon_clean.png'],
    };

    EXPANDED_STICKER_STYLES[id] = visual;
    EXPANDED_STICKER_STYLES[previewToken] = visual;

    EXPANDED_STICKER_ITEMS.push({
      id,
      name: `${univ.nameEn} ${ed.nameEn}`,
      nameId: `Stiker ${ed.nameId} ${univ.nameId}`,
      description: `${ed.descEn} ${univ.nameEn} collection.`,
      descriptionId: `${ed.descId} seri ${univ.nameId}.`,
      category: 'sticker_pack',
      priceCoins: ed.basePrice + ((uIdx * 5) % 20),
      rarity: ed.rarity,
      previewToken,
      minLevel: ed.minLevel,
      enabled: true,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  }
}
