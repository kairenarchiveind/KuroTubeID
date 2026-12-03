import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../types';
import { formatMessage } from '../i18n';
import { enSeed } from '../i18n/locales/en';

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
  nameId: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondaryAccent: string;
  text: string;
  isMono: boolean;
  phraseId: string;
}

interface DanmuTreatment {
  slug: DanmakuTreatmentSlug;
  nameId: string;
  subTag: string;
  callsign: string;
  angleDeg: number;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  descId: string;
}

const DANMU_FAMILIES: DanmuAuraFamily[] = [
  { slug: 'laser', nameId: 'Laser Sian', bgFrom: '#061a30', bgTo: '#092d4a', accent: '#22d3ee', secondaryAccent: '#38bdf8', text: '#cffafe', isMono: false, phraseId: 'SINKRON KILAT' },
  { slug: 'hologram', nameId: 'Holo Lembayung', bgFrom: '#170d2e', bgTo: '#24144a', accent: '#c084fc', secondaryAccent: '#f472b6', text: '#f3e8ff', isMono: false, phraseId: 'PANGGUNG HOLO' },
  { slug: 'koi', nameId: 'Koi Merah', bgFrom: '#260b12', bgTo: '#3d101b', accent: '#fb7185', secondaryAccent: '#fbbf24', text: '#ffe4e6', isMono: false, phraseId: 'PAWAI MERIAH' },
  { slug: 'starburst', nameId: 'Bintang Emas', bgFrom: '#211907', bgTo: '#33250b', accent: '#fbbf24', secondaryAccent: '#38bdf8', text: '#fef3c7', isMono: false, phraseId: 'ENCORE MAKS' },
  { slug: 'mech', nameId: 'HUD Mecha', bgFrom: '#0a191c', bgTo: '#10292e', accent: '#34d399', secondaryAccent: '#22d3ee', text: '#d1fae5', isMono: true, phraseId: 'UNIT-01 SIAP' },
  { slug: 'frost', nameId: 'Mint Gletser', bgFrom: '#071c26', bgTo: '#0d3142', accent: '#7dd3fc', secondaryAccent: '#6ee7b7', text: '#e0f2fe', isMono: false, phraseId: 'BENING KRISTAL' },
  { slug: 'tempest', nameId: 'Badai Indigo', bgFrom: '#0b102b', bgTo: '#16204f', accent: '#818cf8', secondaryAccent: '#38bdf8', text: '#e0e7ff', isMono: false, phraseId: 'GELOMBANG KUAT' },
  { slug: 'ember', nameId: 'Bara Senja', bgFrom: '#261209', bgTo: '#401d0e', accent: '#fb923c', secondaryAccent: '#fde047', text: '#ffedd5', isMono: false, phraseId: 'ADEGAN MEMBARA' },
  { slug: 'lofi', nameId: 'Kaset Lo-Fi', bgFrom: '#161326', bgTo: '#24203b', accent: '#f9a8d4', secondaryAccent: '#93c5fd', text: '#fce7f3', isMono: true, phraseId: 'SANTAI 60FPS' },
  { slug: 'prism', nameId: 'Prisma Limau', bgFrom: '#0e1f12', bgTo: '#18361f', accent: '#a3e635', secondaryAccent: '#2dd4bf', text: '#ecfccb', isMono: false, phraseId: 'LOOP SEMPURNA' },
  { slug: 'celestial', nameId: 'Mawar Langit', bgFrom: '#230d24', bgTo: '#38163a', accent: '#f472b6', secondaryAccent: '#c084fc', text: '#fdf2f8', isMono: false, phraseId: 'OBROLAN BINTANG' },
];

const DANMU_TREATMENTS: DanmuTreatment[] = [
  { slug: 'stream', nameId: 'Arus', subTag: 'LIVE', callsign: 'AIR', angleDeg: 115, rarity: 'common', basePrice: 70, minLevel: 0, descId: 'Luncuran kapsul kontras tinggi untuk' },
  { slug: 'surge', nameId: 'Lonjakan', subTag: 'FAST', callsign: 'BOLT', angleDeg: 130, rarity: 'common', basePrice: 85, minLevel: 0, descId: 'Garis tepi berenergi tajam dengan gaya' },
  { slug: 'wave', nameId: 'Gelombang', subTag: '60FPS', callsign: 'TIDE', angleDeg: 145, rarity: 'rare', basePrice: 110, minLevel: 1, descId: 'Sapuan dua warna halus membawa' },
  { slug: 'dash', nameId: 'Torehan', subTag: 'ZOOM', callsign: 'JET', angleDeg: 160, rarity: 'rare', basePrice: 130, minLevel: 1, descId: 'Jejak garis kecepatan menonjolkan' },
  { slug: 'burst', nameId: 'Ledakan', subTag: 'POP', callsign: 'BANG', angleDeg: 175, rarity: 'rare', basePrice: 155, minLevel: 2, descId: 'Kilau pusat bercahaya memperkuat' },
  { slug: 'spark', nameId: 'Percikan', subTag: 'FX', callsign: 'GLINT', angleDeg: 195, rarity: 'epic', basePrice: 185, minLevel: 2, descId: 'Spanduk komentar berpercik cahaya dalam' },
  { slug: 'ribbon', nameId: 'Pita', subTag: 'SILK', callsign: 'FEST', angleDeg: 215, rarity: 'epic', basePrice: 210, minLevel: 3, descId: 'Pita kaligrafi festival bercahaya dengan' },
  { slug: 'flash', nameId: 'Kilat', subTag: 'PRO', callsign: 'SYS', angleDeg: 235, rarity: 'epic', basePrice: 235, minLevel: 3, descId: 'Kapsul sorotan tayangan perdana bergaya' },
  { slug: 'drift', nameId: 'Hanyut', subTag: 'ZEN', callsign: 'CINE', angleDeg: 255, rarity: 'legendary', basePrice: 270, minLevel: 4, descId: 'Bingkai marquee sinema atmosferik dalam' },
  { slug: 'echo', nameId: 'Gema Agung', subTag: 'VIP', callsign: 'CROWN', angleDeg: 280, rarity: 'legendary', basePrice: 310, minLevel: 5, descId: 'Papan siaran aura ganda prestisius dengan' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const EXPANDED_DANMAKU_STYLES: Record<string, DanmakuVisualStyle> = {};
export const EXPANDED_DANMAKU_ITEMS: ShopItemDoc[] = [];

outerDanmu: for (let fIdx = 0; fIdx < DANMU_FAMILIES.length; fIdx++) {
  const fam = DANMU_FAMILIES[fIdx];
  const enFam =
    enSeed.catalogs.danmuFamilies[
      fam.slug as keyof typeof enSeed.catalogs.danmuFamilies
    ];
  for (let tIdx = 0; tIdx < DANMU_TREATMENTS.length; tIdx++) {
    if (EXPANDED_DANMAKU_ITEMS.length >= 101) break outerDanmu;
    const tr = DANMU_TREATMENTS[tIdx];
    const enTr =
      enSeed.catalogs.danmuTreatments[
        tr.slug as keyof typeof enSeed.catalogs.danmuTreatments
      ];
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
      sample: `${enFam.phrase} • ${tr.subTag}`,
      subSample: `${tr.callsign} • ${enFam.name}`,
    };

    EXPANDED_DANMAKU_STYLES[id] = visual;
    EXPANDED_DANMAKU_STYLES[previewToken] = visual;

    EXPANDED_DANMAKU_ITEMS.push({
      id,
      name: formatMessage(enSeed.catalogs.danmuItemNameTemplate, {
        famName: enFam.name,
        treatmentName: enTr.name,
      }),
      nameId: `Danmaku ${tr.nameId} ${fam.nameId}`,
      description: formatMessage(enSeed.catalogs.danmuItemDescTemplate, {
        treatmentDesc: enTr.desc,
        famNameLower: enFam.name.toLowerCase(),
      }),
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
  nameId: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
}

interface StickerEdition {
  slug: string;
  nameId: string;
  frameShape: StickerFrameShape;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  angleDeg: number;
  descId: string;
}

const STICKER_UNIVERSES: StickerUniverse[] = [
  { slug: 'harbor', nameId: 'Kru Pelabuhan', bgFrom: '#0a203b', bgTo: '#061224', accent: '#38bdf8', secondary: '#7dd3fc' },
  { slug: 'boba', nameId: 'Kafe Boba', bgFrom: '#0e291d', bgTo: '#071710', accent: '#34d399', secondary: '#a7f3d0' },
  { slug: 'console', nameId: 'Arkade Retro', bgFrom: '#1f1509', bgTo: '#0f0b18', accent: '#fbbf24', secondary: '#fde68a' },
  { slug: 'idol', nameId: 'Panggung Idol', bgFrom: '#2d112d', bgTo: '#120a1f', accent: '#f472b6', secondary: '#f9a8d4' },
  { slug: 'cyber', nameId: 'Siber Vektor', bgFrom: '#091f2e', bgTo: '#0b0e20', accent: '#22d3ee', secondary: '#818cf8' },
  { slug: 'kotatsu', nameId: 'Kotatsu Salju', bgFrom: '#132036', bgTo: '#09101d', accent: '#93c5fd', secondary: '#e0f2fe' },
  { slug: 'taiko', nameId: 'Taiko Festival', bgFrom: '#2e0f17', bgTo: '#12080d', accent: '#fb7185', secondary: '#fbbf24' },
  { slug: 'cosmos', nameId: 'Tako Kosmos', bgFrom: '#151238', bgTo: '#08091a', accent: '#c084fc', secondary: '#38bdf8' },
  { slug: 'atelier', nameId: 'Studio Gambar', bgFrom: '#24142b', bgTo: '#0f0a17', accent: '#e879f9', secondary: '#fb923c' },
  { slug: 'dojo', nameId: 'Dojo Shinobi', bgFrom: '#1a1a24', bgTo: '#0a0b12', accent: '#f87171', secondary: '#94a3b8' },
  { slug: 'lofi', nameId: 'Lo-Fi Hujan', bgFrom: '#0e1d2b', bgTo: '#070e18', accent: '#60a5fa', secondary: '#2dd4bf' },
  { slug: 'reef', nameId: 'Terumbu Karang', bgFrom: '#072429', bgTo: '#051117', accent: '#2dd4bf', secondary: '#fde047' },
];

const STICKER_EDITIONS: StickerEdition[] = [
  { slug: 'set', nameId: 'Set Ekspresi', frameShape: 'rounded', rarity: 'common', basePrice: 65, minLevel: 0, angleDeg: 115, descId: 'Membuka stiker komentar ekspresif bertema' },
  { slug: 'moods', nameId: 'Suasana Harian', frameShape: 'circle', rarity: 'common', basePrice: 80, minLevel: 0, angleDeg: 135, descId: 'Reaksi penonton harian bergaya' },
  { slug: 'trio', nameId: 'Trio Chibi', frameShape: 'scallop', rarity: 'rare', basePrice: 95, minLevel: 1, angleDeg: 155, descId: 'Koleksi tiga lencana stiker lucu bertema' },
  { slug: 'party', nameId: 'Nobar Seru', frameShape: 'ticket', rarity: 'rare', basePrice: 115, minLevel: 1, angleDeg: 175, descId: 'Sorakan nonton bareng perdana dengan tema' },
  { slug: 'emotes', nameId: 'Emote Siaran', frameShape: 'hex', rarity: 'rare', basePrice: 135, minLevel: 2, angleDeg: 195, descId: 'Stempel reaksi obrolan langsung bergaya' },
  { slug: 'stamps', nameId: 'Cap Kreator', frameShape: 'shield', rarity: 'epic', basePrice: 165, minLevel: 2, angleDeg: 215, descId: 'Cap apresiasi kreator bergaya khas' },
  { slug: 'cheers', nameId: 'Pasukan Sorak', frameShape: 'cloud', rarity: 'epic', basePrice: 190, minLevel: 3, angleDeg: 235, descId: 'Stiker dukungan penggemar berenergi dari' },
  { slug: 'drops', nameId: 'Koleksi Encore', frameShape: 'diamond', rarity: 'epic', basePrice: 225, minLevel: 4, angleDeg: 255, descId: 'Stiker komentar edisi encore koleksi' },
  { slug: 'deluxe', nameId: 'Kotak Deluxe', frameShape: 'starburst', rarity: 'legendary', basePrice: 265, minLevel: 5, angleDeg: 285, descId: 'Paket stiker deluxe berlapis kilau dari' },
];

export const EXPANDED_STICKER_STYLES: Record<string, StickerPackVisualStyle> = {};
export const EXPANDED_STICKER_ITEMS: ShopItemDoc[] = [];

for (let uIdx = 0; uIdx < STICKER_UNIVERSES.length; uIdx++) {
  const univ = STICKER_UNIVERSES[uIdx];
  const enUniv =
    enSeed.catalogs.stickerUniverses[
      univ.slug as keyof typeof enSeed.catalogs.stickerUniverses
    ];
  for (let eIdx = 0; eIdx < STICKER_EDITIONS.length; eIdx++) {
    const ed = STICKER_EDITIONS[eIdx];
    const enEd =
      enSeed.catalogs.stickerEditions[
        ed.slug as keyof typeof enSeed.catalogs.stickerEditions
      ];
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
        `${enUniv.chips[0].replace(/!$/, '')} ${enEd.editionWords[0]}`,
        `${enEd.editionWords[1]} • ${enUniv.chips[1]}`,
        `${enEd.editionWords[2]} ${enUniv.chips[2]}`,
      ],
      iconNames: ['./KuroCon.png', './KuroCoin.png', './KuroCon_clean.png'],
    };

    EXPANDED_STICKER_STYLES[id] = visual;
    EXPANDED_STICKER_STYLES[previewToken] = visual;

    EXPANDED_STICKER_ITEMS.push({
      id,
      name: formatMessage(enSeed.catalogs.stickerItemNameTemplate, {
        univName: enUniv.name,
        edName: enEd.name,
      }),
      nameId: `Stiker ${ed.nameId} ${univ.nameId}`,
      description: formatMessage(enSeed.catalogs.stickerItemDescTemplate, {
        edDesc: enEd.desc,
        univName: enUniv.name,
      }),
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
