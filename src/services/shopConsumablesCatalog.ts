import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../types';
import { formatMessage } from '../i18n';
import { enSeed } from '../i18n/locales/en';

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
  nameId: string;
  iconKey: ConsumableIconKey;
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
  effectId: string;
  unitTag: string;
}

interface ConsumableTierDef {
  slug: string;
  nameId: string;
  roman: string;
  rarity: BadgeRarity;
  basePrice: number;
  minLevel: GamificationLevelId;
  powerPct: number;
  durationId: string;
}

const CONSUMABLE_FAMILIES: ConsumableFamilyDef[] = [
  {
    slug: 'exp_elixir',
    nameId: 'Ramuan EXP',
    iconKey: 'zap',
    bgFrom: '#071d36',
    bgTo: '#0b2d52',
    accent: '#38bdf8',
    secondary: '#60a5fa',
    effectId: 'Mempercepat perolehan EXP tontonan dan misi',
    unitTag: 'EXP',
  },
  {
    slug: 'coin_magnet',
    nameId: 'Magnet Koin',
    iconKey: 'coins',
    bgFrom: '#261b07',
    bgTo: '#3d2a0a',
    accent: '#fbbf24',
    secondary: '#f59e0b',
    effectId: 'Menarik bonus Koin Virtual dari aktivitas harian',
    unitTag: 'COIN',
  },
  {
    slug: 'streak_charm',
    nameId: 'Jimat Streak',
    iconKey: 'flame',
    bgFrom: '#291015',
    bgTo: '#421720',
    accent: '#fb7185',
    secondary: '#fb923c',
    effectId: 'Memperkuat momentum check-in dengan nyala semangat',
    unitTag: 'STRK',
  },
  {
    slug: 'danmu_boost',
    nameId: 'Pemacu Danmaku',
    iconKey: 'sparkles',
    bgFrom: '#1c0f33',
    bgTo: '#2c1752',
    accent: '#c084fc',
    secondary: '#f472b6',
    effectId: 'Meningkatkan sorotan komentar danmaku saat pemutaran',
    unitTag: 'DNMU',
  },
  {
    slug: 'upload_turbo',
    nameId: 'Turbo Kreator',
    iconKey: 'rocket',
    bgFrom: '#07241e',
    bgTo: '#0b3b31',
    accent: '#34d399',
    secondary: '#22d3ee',
    effectId: 'Menggandakan semangat rilis karya kreator di Studio',
    unitTag: 'STDO',
  },
  {
    slug: 'premiere_pass',
    nameId: 'Tiket Perdana',
    iconKey: 'ticket',
    bgFrom: '#290f24',
    bgTo: '#401638',
    accent: '#f472b6',
    secondary: '#fbbf24',
    effectId: 'Memberi akses barisan depan ruang tayang perdana',
    unitTag: 'PASS',
  },
  {
    slug: 'live_beacon',
    nameId: 'Suar Panggung',
    iconKey: 'radio',
    bgFrom: '#091836',
    bgTo: '#112a59',
    accent: '#60a5fa',
    secondary: '#22d3ee',
    effectId: 'Memancarkan gelombang dukungan langsung ke pembawa acara',
    unitTag: 'LIVE',
  },
  {
    slug: 'quest_scroll',
    nameId: 'Gulungan Misi',
    iconKey: 'scroll',
    bgFrom: '#0b2224',
    bgTo: '#113638',
    accent: '#2dd4bf',
    secondary: '#a3e635',
    effectId: 'Membuka catatan taktis untuk menuntaskan misi harian',
    unitTag: 'QST',
  },
  {
    slug: 'badge_polish',
    nameId: 'Pemoles Lencana',
    iconKey: 'award',
    bgFrom: '#211c09',
    bgTo: '#362c0d',
    accent: '#fde047',
    secondary: '#38bdf8',
    effectId: 'Menambah kilau seremonial pada lencana profil Anda',
    unitTag: 'BDGE',
  },
  {
    slug: 'aegis_core',
    nameId: 'Inti Aegis',
    iconKey: 'shield',
    bgFrom: '#081b2b',
    bgTo: '#0d2b45',
    accent: '#22d3ee',
    secondary: '#93c5fd',
    effectId: 'Melapis ketahanan riwayat check-in pelabuhan dari jeda',
    unitTag: 'AEGS',
  },
  {
    slug: 'echo_amp',
    nameId: 'Penguat Gema',
    iconKey: 'volume',
    bgFrom: '#101233',
    bgTo: '#1b1f54',
    accent: '#818cf8',
    secondary: '#f472b6',
    effectId: 'Menyelaraskan nuansa gema audio di ruang dengar bersama',
    unitTag: 'ECHO',
  },
  {
    slug: 'archive_key',
    nameId: 'Kunci Arsip',
    iconKey: 'key',
    bgFrom: '#241118',
    bgTo: '#3b1925',
    accent: '#fda4af',
    secondary: '#fbbf24',
    effectId: 'Membuka brankas koleksi arsip kenangan musiman',
    unitTag: 'VAULT',
  },
  {
    slug: 'lucky_pearl',
    nameId: 'Mutiara Pelabuhan',
    iconKey: 'gem',
    bgFrom: '#09241c',
    bgTo: '#0f3b2e',
    accent: '#6ee7b7',
    secondary: '#38bdf8',
    effectId: 'Memancarkan tuah mutiara laut pada peti hadiah harian',
    unitTag: 'GEM',
  },
];

const CONSUMABLE_TIERS: ConsumableTierDef[] = [
  { slug: 'drop', nameId: 'Embun', roman: 'I', rarity: 'common', basePrice: 20, minLevel: 0, powerPct: 5, durationId: '30 menit' },
  { slug: 'ripple', nameId: 'Riak', roman: 'II', rarity: 'common', basePrice: 30, minLevel: 0, powerPct: 10, durationId: '1 jam' },
  { slug: 'tide', nameId: 'Pasang', roman: 'III', rarity: 'common', basePrice: 40, minLevel: 0, powerPct: 15, durationId: '2 jam' },
  { slug: 'pulse', nameId: 'Denyut', roman: 'IV', rarity: 'rare', basePrice: 55, minLevel: 1, powerPct: 20, durationId: '4 jam' },
  { slug: 'crest', nameId: 'Puncak', roman: 'V', rarity: 'rare', basePrice: 70, minLevel: 1, powerPct: 25, durationId: '6 jam' },
  { slug: 'surge', nameId: 'Gelora', roman: 'VI', rarity: 'rare', basePrice: 90, minLevel: 2, powerPct: 35, durationId: '12 jam' },
  { slug: 'prism', nameId: 'Prisma', roman: 'VII', rarity: 'epic', basePrice: 115, minLevel: 2, powerPct: 45, durationId: '1 hari penuh' },
  { slug: 'nova', nameId: 'Nova', roman: 'VIII', rarity: 'epic', basePrice: 145, minLevel: 3, powerPct: 60, durationId: '2 hari' },
  { slug: 'aurora', nameId: 'Aurora', roman: 'IX', rarity: 'epic', basePrice: 180, minLevel: 4, powerPct: 80, durationId: '3 hari' },
  { slug: 'sovereign', nameId: 'Agung', roman: 'X', rarity: 'legendary', basePrice: 230, minLevel: 5, powerPct: 100, durationId: '7 hari' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const EXPANDED_CONSUMABLE_STYLES: Record<string, ConsumableVisualStyle> = {};
export const EXPANDED_CONSUMABLE_ITEMS: ShopItemDoc[] = [];

outerConsumables: for (let fIdx = 0; fIdx < CONSUMABLE_FAMILIES.length; fIdx++) {
  const fam = CONSUMABLE_FAMILIES[fIdx];
  const enFam =
    enSeed.catalogs.consumableFamilies[
      fam.slug as keyof typeof enSeed.catalogs.consumableFamilies
    ];
  for (let tIdx = 0; tIdx < CONSUMABLE_TIERS.length; tIdx++) {
    if (EXPANDED_CONSUMABLE_ITEMS.length >= 124) break outerConsumables;
    const tier = CONSUMABLE_TIERS[tIdx];
    const enTier =
      enSeed.catalogs.consumableTiers[
        tier.slug as keyof typeof enSeed.catalogs.consumableTiers
      ];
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
      name: formatMessage(enSeed.catalogs.consumableNameTemplate, {
        famName: enFam.name,
        tierName: enTier.name,
        roman: tier.roman,
      }),
      nameId: `${fam.nameId} ${tier.nameId} (${tier.roman})`,
      description: formatMessage(enSeed.catalogs.consumableDescriptionTemplate, {
        effect: enFam.effect,
        powerPct: tier.powerPct,
        duration: enTier.duration,
      }),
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
