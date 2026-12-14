import { Language, ShopCategory } from '../types';
import { getLocaleCatalogs, normalizeLanguage } from '../i18n';
import { enSeed } from '../i18n/locales/en';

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
    titleEn: enSeed.catalogs.shopCarousel.mascot_outfit.title,
    subtitleId: 'Dandani Tako dengan 115 kostum tematik & ekspresi unik.',
    subtitleEn: enSeed.catalogs.shopCarousel.mascot_outfit.subtitle,
    badgeId: 'MASKOT',
    badgeEn: enSeed.catalogs.shopCarousel.mascot_outfit.badge,
    accentHex: '#38bdf8',
    bgGradient: 'linear-gradient(135deg, #0b1c36 0%, #071225 60%, #050a14 100%)',
    borderHex: 'rgba(56, 189, 248, 0.35)',
  },
  {
    category: 'sticker_pack',
    titleId: 'Stiker Komentar',
    titleEn: enSeed.catalogs.shopCarousel.sticker_pack.title,
    subtitleId: '110 paket stiker ekspresif untuk meramaikan kolom komentar.',
    subtitleEn: enSeed.catalogs.shopCarousel.sticker_pack.subtitle,
    badgeId: 'STIKER',
    badgeEn: enSeed.catalogs.shopCarousel.sticker_pack.badge,
    accentHex: '#f472b6',
    bgGradient: 'linear-gradient(135deg, #27102a 0%, #140b24 60%, #070a16 100%)',
    borderHex: 'rgba(244, 114, 182, 0.35)',
  },
  {
    category: 'consumable',
    titleId: 'Item Utilitas',
    titleEn: enSeed.catalogs.shopCarousel.consumable.title,
    subtitleId: '125 pelindung streak, ramuan EXP & item pendukung harian.',
    subtitleEn: enSeed.catalogs.shopCarousel.consumable.subtitle,
    badgeId: 'ITEM',
    badgeEn: enSeed.catalogs.shopCarousel.consumable.badge,
    accentHex: '#22d3ee',
    bgGradient: 'linear-gradient(135deg, #092536 0%, #061624 60%, #050b16 100%)',
    borderHex: 'rgba(34, 211, 238, 0.35)',
  },
  {
    category: 'danmaku_style',
    titleId: 'Gaya Danmaku',
    titleEn: enSeed.catalogs.shopCarousel.danmaku_style.title,
    subtitleId: '105 efek kapsul & neon teks melayang saat menonton video.',
    subtitleEn: enSeed.catalogs.shopCarousel.danmaku_style.subtitle,
    badgeId: 'DANMAKU',
    badgeEn: enSeed.catalogs.shopCarousel.danmaku_style.badge,
    accentHex: '#a855f7',
    bgGradient: 'linear-gradient(135deg, #1b1038 0%, #0e0d24 60%, #060916 100%)',
    borderHex: 'rgba(168, 85, 247, 0.35)',
  },
  {
    category: 'profile_theme',
    titleId: 'Tema Profil',
    titleEn: enSeed.catalogs.shopCarousel.profile_theme.title,
    subtitleId: '120 latar atmosfer kartu profil dari pelabuhan hingga kosmos.',
    subtitleEn: enSeed.catalogs.shopCarousel.profile_theme.subtitle,
    badgeId: 'TEMA',
    badgeEn: enSeed.catalogs.shopCarousel.profile_theme.badge,
    accentHex: '#34d399',
    bgGradient: 'linear-gradient(135deg, #0a2621 0%, #07161a 60%, #050a14 100%)',
    borderHex: 'rgba(52, 211, 153, 0.35)',
  },
  {
    category: 'avatar_frame',
    titleId: 'Bingkai Avatar',
    titleEn: enSeed.catalogs.shopCarousel.avatar_frame.title,
    subtitleId: '105 bingkai cincin bercahaya untuk avatar profil & peringkat.',
    subtitleEn: enSeed.catalogs.shopCarousel.avatar_frame.subtitle,
    badgeId: 'BINGKAI',
    badgeEn: enSeed.catalogs.shopCarousel.avatar_frame.badge,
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

export function getLocalizedShopCarouselSlide(
  slide: ShopCarouselSlideDef,
  language?: Language | string | null
): { title: string; subtitle: string; badge: string } {
  const norm = normalizeLanguage(language);
  const loc = getLocaleCatalogs(norm).shopCarousel?.[slide.category];
  return {
    title: loc?.title || slide.titleEn,
    subtitle: loc?.subtitle || slide.subtitleEn,
    badge: loc?.badge || slide.badgeEn,
  };
}
