import { ShopCategory } from '../types';

export const SHOP_CAROUSEL_INTERVAL_MS = 3000;

export interface ShopCarouselSlideDef {
  category: ShopCategory;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  badgeId: string;
  badgeEn: string;
  accentHex: string;
  bgGradient: string;
  borderHex: string;
}

export const SHOP_CAROUSEL_SLIDES: ShopCarouselSlideDef[] = [
  {
    category: 'mascot_outfit',
    titleId: 'Kostum Maskot',
    titleEn: 'Custom Mascots',
    subtitleId: 'Dandani Tako dengan 115 kostum tematik & ekspresi unik.',
    subtitleEn: 'Dress Tako in 115 unique themed outfits & expressions.',
    badgeId: 'MASKOT',
    badgeEn: 'MASCOT',
    accentHex: '#38bdf8',
    bgGradient: 'linear-gradient(135deg, #0b1c36 0%, #071225 60%, #050a14 100%)',
    borderHex: 'rgba(56, 189, 248, 0.35)',
  },
  {
    category: 'sticker_pack',
    titleId: 'Stiker Komentar',
    titleEn: 'Sticker Packs',
    subtitleId: '110 paket stiker ekspresif untuk meramaikan kolom komentar.',
    subtitleEn: '110 expressive sticker packs for video comment threads.',
    badgeId: 'STIKER',
    badgeEn: 'STICKERS',
    accentHex: '#f472b6',
    bgGradient: 'linear-gradient(135deg, #27102a 0%, #140b24 60%, #070a16 100%)',
    borderHex: 'rgba(244, 114, 182, 0.35)',
  },
  {
    category: 'consumable',
    titleId: 'Item Utilitas',
    titleEn: 'Utility Items',
    subtitleId: '125 pelindung streak, ramuan EXP & item pendukung harian.',
    subtitleEn: '125 streak shields, EXP elixirs & daily utility items.',
    badgeId: 'ITEM',
    badgeEn: 'ITEMS',
    accentHex: '#22d3ee',
    bgGradient: 'linear-gradient(135deg, #092536 0%, #061624 60%, #050b16 100%)',
    borderHex: 'rgba(34, 211, 238, 0.35)',
  },
  {
    category: 'danmaku_style',
    titleId: 'Gaya Danmaku',
    titleEn: 'Danmaku Styles',
    subtitleId: '105 efek kapsul & neon teks melayang saat menonton video.',
    subtitleEn: '105 floating neon, retro & aurora danmaku styles.',
    badgeId: 'DANMAKU',
    badgeEn: 'DANMAKU',
    accentHex: '#a855f7',
    bgGradient: 'linear-gradient(135deg, #1b1038 0%, #0e0d24 60%, #060916 100%)',
    borderHex: 'rgba(168, 85, 247, 0.35)',
  },
  {
    category: 'profile_theme',
    titleId: 'Tema Profil',
    titleEn: 'Profile Themes',
    subtitleId: '120 latar atmosfer kartu profil dari pelabuhan hingga kosmos.',
    subtitleEn: '120 atmospheric profile card backdrops & glow palettes.',
    badgeId: 'TEMA',
    badgeEn: 'THEMES',
    accentHex: '#34d399',
    bgGradient: 'linear-gradient(135deg, #0a2621 0%, #07161a 60%, #050a14 100%)',
    borderHex: 'rgba(52, 211, 153, 0.35)',
  },
  {
    category: 'avatar_frame',
    titleId: 'Bingkai Avatar',
    titleEn: 'Avatar Frames',
    subtitleId: '105 bingkai cincin bercahaya untuk avatar profil & peringkat.',
    subtitleEn: '105 radiant ring borders for your profile & leaderboard.',
    badgeId: 'BINGKAI',
    badgeEn: 'FRAMES',
    accentHex: '#fbbf24',
    bgGradient: 'linear-gradient(135deg, #291c09 0%, #17120c 60%, #070a14 100%)',
    borderHex: 'rgba(251, 191, 36, 0.35)',
  },
];

// Track has 7 slots laid out left-to-right [slide[0..5], slide[0] (trailing clone)]
// so incrementing slot index shifts the strip smoothly TO THE LEFT (-X) and wraps slot 6 -> 0 seamlessly.
export const SHOP_CAROUSEL_SLOT_SLIDE_INDEX = [0, 1, 2, 3, 4, 5, 0] as const;

export function getTrackSlotFromSlideIndex(slideIndex: number): number {
  const n = SHOP_CAROUSEL_SLIDES.length;
  return ((slideIndex % n) + n) % n;
}

export function getSlideIndexFromTrackSlot(trackSlot: number): number {
  return SHOP_CAROUSEL_SLOT_SLIDE_INDEX[trackSlot] ?? 0;
}

export function getNextLeftwardTrackSlot(currentSlot: number): number {
  return currentSlot >= SHOP_CAROUSEL_SLIDES.length ? 1 : currentSlot + 1;
}
