import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../types';

export type ConsumableIconKey =
  | 'shield'
  | 'zap'
  | 'coins'
  | 'flame'
  | 'sparkles'
  | 'rocket'
  | 'ticket'
  | 'radio'
  | 'scroll'
  | 'award'
  | 'volume'
  | 'key'
  | 'gem';

export interface ConsumableVisualStyle {
  familySlug: string;
  tierSlug: string;
  tierIndex: number;
  bgGradient: string;
  borderColor: string;
  accentColor: string;
  secondaryColor: string;
  iconKey: ConsumableIconKey;
  badgeTag: string;
}

interface ConsumableFamilyDef {
  slug: string;
  nameEn: string;
  nameId: string;
  iconKey: ConsumableIconKey;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
  effectEn: string;
  effectId: string;
  unitTag: string;
}

interface ConsumableTierDef {
  slug: string;
  nameEn: string;
  nameId: string;
  roman: string;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  powerPct: number;
  durationEn: string;
  durationId: string;
}

const CONSUMABLE_FAMILIES: ConsumableFamilyDef[] = [
  {
    slug: 'exp_elixir',
    nameEn: 'EXP Elixir',
    nameId: 'Ramuan EXP',
    iconKey: 'zap',
    bgFrom: '#071d36',
    bgTo: '#0b2d52',
    accent: '#38bdf8',
    secondary: '#60a5fa',
    effectEn: 'Accelerates watch and mission EXP gain',
    effectId: 'Mempercepat perolehan EXP tontonan dan misi',
    unitTag: 'EXP',
  },
  {
    slug: 'coin_magnet',
    nameEn: 'Coin Magnet',
    nameId: 'Magnet Koin',
    iconKey: 'coins',
    bgFrom: '#261b07',
    bgTo: '#3d2a0a',
    accent: '#fbbf24',
    secondary: '#f59e0b',
    effectEn: 'Draws bonus Virtual Coins from daily activities',
    effectId: 'Menarik bonus Koin Virtual dari aktivitas harian',
    unitTag: 'COIN',
  },
  {
    slug: 'streak_charm',
    nameEn: 'Streak Charm',
    nameId: 'Jimat Streak',
    iconKey: 'flame',
    bgFrom: '#291015',
    bgTo: '#421720',
    accent: '#fb7185',
    secondary: '#fb923c',
    effectEn: 'Reinforces check-in momentum with Ember heat',
    effectId: 'Memperkuat momentum check-in dengan nyala semangat',
    unitTag: 'STRK',
  },
  {
    slug: 'danmu_boost',
    nameEn: 'Danmaku Booster',
    nameId: 'Pemacu Danmaku',
    iconKey: 'sparkles',
    bgFrom: '#1c0f33',
    bgTo: '#2c1752',
    accent: '#c084fc',
    secondary: '#f472b6',
    effectEn: 'Energizes live comment visibility along video streams',
    effectId: 'Meningkatkan sorotan komentar danmaku saat pemutaran',
    unitTag: 'DNMU',
  },
  {
    slug: 'upload_turbo',
    nameEn: 'Creator Turbo',
    nameId: 'Turbo Kreator',
    iconKey: 'rocket',
    bgFrom: '#07241e',
    bgTo: '#0b3b31',
    accent: '#34d399',
    secondary: '#22d3ee',
    effectEn: 'Supercharges Studio release rewards on premieres',
    effectId: 'Menggandakan semangat rilis karya kreator di Studio',
    unitTag: 'STDO',
  },
  {
    slug: 'premiere_pass',
    nameEn: 'Premiere Ticket',
    nameId: 'Tiket Perdana',
    iconKey: 'ticket',
    bgFrom: '#290f24',
    bgTo: '#401638',
    accent: '#f472b6',
    secondary: '#fbbf24',
    effectEn: 'Grants front-row premiere excitement in live rooms',
    effectId: 'Memberi akses barisan depan ruang tayang perdana',
    unitTag: 'PASS',
  },
  {
    slug: 'live_beacon',
    nameEn: 'Stage Beacon',
    nameId: 'Suar Panggung',
    iconKey: 'radio',
    bgFrom: '#091836',
    bgTo: '#112a59',
    accent: '#60a5fa',
    secondary: '#22d3ee',
    effectEn: 'Broadcasts energetic live support ripples to hosts',
    effectId: 'Memancarkan gelombang dukungan langsung ke pembawa acara',
    unitTag: 'LIVE',
  },
  {
    slug: 'quest_scroll',
    nameEn: 'Quest Scroll',
    nameId: 'Gulungan Misi',
    iconKey: 'scroll',
    bgFrom: '#0b2224',
    bgTo: '#113638',
    accent: '#2dd4bf',
    secondary: '#a3e635',
    effectEn: 'Unlocks crisp guidance notes for daily tasks',
    effectId: 'Membuka catatan taktis untuk menuntaskan misi harian',
    unitTag: 'QST',
  },
  {
    slug: 'badge_polish',
    nameEn: 'Crest Polish',
    nameId: 'Pemoles Lencana',
    iconKey: 'award',
    bgFrom: '#211c09',
    bgTo: '#362c0d',
    accent: '#fde047',
    secondary: '#38bdf8',
    effectEn: 'Adds ceremonial luster to showcased profile badges',
    effectId: 'Menambah kilau seremonial pada lencana profil Anda',
    unitTag: 'BDGE',
  },
  {
    slug: 'aegis_core',
    nameEn: 'Aegis Core',
    nameId: 'Inti Aegis',
    iconKey: 'shield',
    bgFrom: '#081b2b',
    bgTo: '#0d2b45',
    accent: '#22d3ee',
    secondary: '#93c5fd',
    effectEn: 'Buffers consecutive harbor check-ins against delays',
    effectId: 'Melapis ketahanan riwayat check-in pelabuhan dari jeda',
    unitTag: 'AEGS',
  },
  {
    slug: 'echo_amp',
    nameEn: 'Acoustic Amp',
    nameId: 'Penguat Gema',
    iconKey: 'volume',
    bgFrom: '#101233',
    bgTo: '#1b1f54',
    accent: '#818cf8',
    secondary: '#f472b6',
    effectEn: 'Tunes soundtrack clarity vibes inside listening rooms',
    effectId: 'Menyelaraskan nuansa gema audio di ruang dengar bersama',
    unitTag: 'ECHO',
  },
  {
    slug: 'archive_key',
    nameEn: 'Vault Key',
    nameId: 'Kunci Arsip',
    iconKey: 'key',
    bgFrom: '#241118',
    bgTo: '#3b1925',
    accent: '#fda4af',
    secondary: '#fbbf24',
    effectEn: 'Opens curated collector vaults for seasonal keepsakes',
    effectId: 'Membuka brankas koleksi arsip kenangan musiman',
    unitTag: 'VAULT',
  },
  {
    slug: 'lucky_pearl',
    nameEn: 'Harbor Pearl',
    nameId: 'Mutiara Pelabuhan',
    iconKey: 'gem',
    bgFrom: '#09241c',
    bgTo: '#0f3b2e',
    accent: '#6ee7b7',
    secondary: '#38bdf8',
    effectEn: 'Radiates rare oceanic fortune across reward chests',
    effectId: 'Memancarkan tuah mutiara laut pada peti hadiah harian',
    unitTag: 'GEM',
  },
];

const CONSUMABLE_TIERS: ConsumableTierDef[] = [
  { slug: 'drop', nameEn: 'Dew', nameId: 'Embun', roman: 'I', rarity: 'common', basePrice: 20, minLevel: 0, powerPct: 5, durationEn: '30m sprint', durationId: '30 menit' },
  { slug: 'ripple', nameEn: 'Ripple', nameId: 'Riak', roman: 'II', rarity: 'common', basePrice: 30, minLevel: 0, powerPct: 10, durationEn: '1h session', durationId: '1 jam' },
  { slug: 'tide', nameEn: 'Tide', nameId: 'Pasang', roman: 'III', rarity: 'common', basePrice: 40, minLevel: 0, powerPct: 15, durationEn: '2h run', durationId: '2 jam' },
  { slug: 'pulse', nameEn: 'Pulse', nameId: 'Denyut', roman: 'IV', rarity: 'rare', basePrice: 55, minLevel: 1, powerPct: 20, durationEn: '4h block', durationId: '4 jam' },
  { slug: 'crest', nameEn: 'Crest', nameId: 'Puncak', roman: 'V', rarity: 'rare', basePrice: 70, minLevel: 1, powerPct: 25, durationEn: '6h shift', durationId: '6 jam' },
  { slug: 'surge', nameEn: 'Surge', nameId: 'Gelora', roman: 'VI', rarity: 'rare', basePrice: 90, minLevel: 2, powerPct: 35, durationEn: '12h span', durationId: '12 jam' },
  { slug: 'prism', nameEn: 'Prism', nameId: 'Prisma', roman: 'VII', rarity: 'epic', basePrice: 115, minLevel: 2, powerPct: 45, durationEn: '1 full day', durationId: '1 hari penuh' },
  { slug: 'nova', nameEn: 'Nova', nameId: 'Nova', roman: 'VIII', rarity: 'epic', basePrice: 145, minLevel: 3, powerPct: 60, durationEn: '2 days', durationId: '2 hari' },
  { slug: 'aurora', nameEn: 'Aurora', nameId: 'Aurora', roman: 'IX', rarity: 'epic', basePrice: 180, minLevel: 4, powerPct: 80, durationEn: '3 days', durationId: '3 hari' },
  { slug: 'sovereign', nameEn: 'Sovereign', nameId: 'Agung', roman: 'X', rarity: 'legendary', basePrice: 230, minLevel: 5, powerPct: 100, durationEn: '7 days', durationId: '7 hari' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const EXPANDED_CONSUMABLE_STYLES: Record<string, ConsumableVisualStyle> = {};
export const EXPANDED_CONSUMABLE_ITEMS: ShopItemDoc[] = [];

outerConsumables: for (let fIdx = 0; fIdx < CONSUMABLE_FAMILIES.length; fIdx++) {
  const fam = CONSUMABLE_FAMILIES[fIdx];
  for (let tIdx = 0; tIdx < CONSUMABLE_TIERS.length; tIdx++) {
    if (EXPANDED_CONSUMABLE_ITEMS.length >= 124) break outerConsumables;
    const tier = CONSUMABLE_TIERS[tIdx];
    const id = `item_${fam.slug}_${tier.slug}`;
    const previewToken = `kc_${fam.slug}_${tier.slug}`;
    const angle = 115 + ((fIdx * 13 + tIdx * 19) % 180);

    const swapTierTint = tIdx % 2 === 1;
    const accentColor = swapTierTint ? fam.secondary : fam.accent;
    const secondaryColor = swapTierTint ? fam.accent : fam.secondary;
    const visual: ConsumableVisualStyle = {
      familySlug: fam.slug,
      tierSlug: tier.slug,
      tierIndex: tIdx,
      bgGradient: `linear-gradient(${angle}deg, ${fam.bgFrom} 0%, ${fam.bgTo} 58%, #050a14 100%)`,
      borderColor: `${accentColor}99`,
      accentColor,
      secondaryColor,
      iconKey: fam.iconKey,
      badgeTag: `${fam.unitTag} ${tier.roman} • +${tier.powerPct}%`,
    };

    EXPANDED_CONSUMABLE_STYLES[id] = visual;
    EXPANDED_CONSUMABLE_STYLES[previewToken] = visual;

    EXPANDED_CONSUMABLE_ITEMS.push({
      id,
      name: `${fam.nameEn} ${tier.nameEn} (${tier.roman})`,
      nameId: `${fam.nameId} ${tier.nameId} (${tier.roman})`,
      description: `${fam.effectEn} by +${tier.powerPct}% across a ${tier.durationEn}.`,
      descriptionId: `${fam.effectId} sebesar +${tier.powerPct}% selama ${tier.durationId}.`,
      category: 'consumable',
      priceCoins: tier.basePrice + fIdx * 5,
      rarity: tier.rarity,
      previewToken,
      minLevel: tier.minLevel,
      enabled: true,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  }
}
