import { Language, ShopCategory, ShopItemDoc } from '../types';
import {
  CostumeThemeGroup,
  getLocalizedCostumeMeta,
  getMascotCostumeDef,
} from '../components/mascot/costumeCatalog';
import { EXPANDED_FRAME_ITEMS, EXPANDED_THEME_ITEMS } from './shopFramesThemesCatalog';
import { EXPANDED_DANMAKU_ITEMS, EXPANDED_STICKER_ITEMS } from './shopDanmakuStickersCatalog';
import { EXPANDED_CONSUMABLE_ITEMS } from './shopConsumablesCatalog';
import { getLocalizedShopItemMeta } from './gamificationCatalog';
import { getLocaleCatalogs, normalizeLanguage } from '../i18n';
import { enSeed } from '../i18n/locales/en';

const EXPANDED_ITEM_BY_ID = new Map<string, ShopItemDoc>([
  ...EXPANDED_FRAME_ITEMS,
  ...EXPANDED_THEME_ITEMS,
  ...EXPANDED_DANMAKU_ITEMS,
  ...EXPANDED_STICKER_ITEMS,
  ...EXPANDED_CONSUMABLE_ITEMS,
].map((it) => [it.id, it]));

export interface VisualAssetMeta {
  imageUrl: string;
  captionId: string;
  captionEn: string;
  badgeOverlayUrl?: string;
}

const CHECKIN_DAY_VISUALS: Record<number, VisualAssetMeta> = {
  1: {
    imageUrl: './thumbnails/banner_1.jpg',
    captionId: 'Fajar Pelabuhan Kuro • Langkah awal streak mingguan',
    captionEn: enSeed.catalogs.checkinDayVisuals[1],
  },
  2: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Taman Langit Terbuka • Bonus koin & EXP harian',
    captionEn: enSeed.catalogs.checkinDayVisuals[2],
  },
  3: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Gletser Kutub • Hadiah koin & EXP hari ketiga',
    captionEn: enSeed.catalogs.checkinDayVisuals[3],
  },
  4: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Lab Lensa Prisma • Koleksi Koin Virtual bertahap',
    captionEn: enSeed.catalogs.checkinDayVisuals[4],
  },
  5: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Panggung Simfoni Holo • Bonus EXP kreator & penonton',
    captionEn: enSeed.catalogs.checkinDayVisuals[5],
  },
  6: {
    imageUrl: './thumbnails/demo_vid_13.jpg',
    captionId: 'Langit Malam Aurora • Selangkah menuju hadiah utama',
    captionEn: enSeed.catalogs.checkinDayVisuals[6],
  },
  7: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Aurora Samudra • Hadiah Utama +90 Koin & +100 EXP',
    captionEn: enSeed.catalogs.checkinDayVisuals[7],
  },
};

export function getCheckInDayVisual(day: number): VisualAssetMeta {
  return CHECKIN_DAY_VISUALS[day] || CHECKIN_DAY_VISUALS[1];
}

export function getCheckInDayCaption(
  day: number,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const meta = getCheckInDayVisual(day);
  const map = getLocaleCatalogs(norm).checkinDayVisuals as Record<string, string>;
  return map?.[String(day)] || meta.captionEn;
}

const LEVEL_TIER_VISUALS: Record<number, VisualAssetMeta> = {
  0: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Perairan terbuka penuh ombak awal',
    captionEn: enSeed.catalogs.levelTierVisuals[0],
  },
  1: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Menjelajah langit cerah bersama kru',
    captionEn: enSeed.catalogs.levelTierVisuals[1],
  },
  2: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Struktur karang geometris bercahaya',
    captionEn: enSeed.catalogs.levelTierVisuals[2],
  },
  3: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Menyelam jauh ke palung es kutub yang jernih',
    captionEn: enSeed.catalogs.levelTierVisuals[3],
  },
  4: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Panggung cahaya orkestra abisal',
    captionEn: enSeed.catalogs.levelTierVisuals[4],
  },
  5: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Lensa bintang presisi tingkat kurator',
    captionEn: enSeed.catalogs.levelTierVisuals[5],
  },
  6: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Penguasa Samudra di bawah naungan Aurora Borealis',
    captionEn: enSeed.catalogs.levelTierVisuals[6],
  },
};

export function getLevelTierVisual(level: number): VisualAssetMeta {
  return LEVEL_TIER_VISUALS[level] || LEVEL_TIER_VISUALS[0];
}

export function getLevelTierCaption(
  level: number,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const meta = getLevelTierVisual(level);
  const map = getLocaleCatalogs(norm).levelTierVisuals as Record<string, string>;
  return map?.[String(level)] || meta.captionEn;
}

const SHOP_ITEM_VISUAL_MAP: Record<string, VisualAssetMeta> = {
  frame_ocean: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Kilau ombak biru samudra jernih',
    captionEn: enSeed.catalogs.shopVisualMap.frame_ocean,
  },
  frame_sakura: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Nuansa senja kelopak merah muda',
    captionEn: enSeed.catalogs.shopVisualMap.frame_sakura,
  },
  frame_cyber_gold: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Halo optik emas beresolusi tinggi',
    captionEn: enSeed.catalogs.shopVisualMap.frame_cyber_gold,
  },
  frame_aurora: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Aurora kutub utara hijau zamrud',
    captionEn: enSeed.catalogs.shopVisualMap.frame_aurora,
  },
  theme_obsidian: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Kedalaman es obsidian biru tua',
    captionEn: enSeed.catalogs.shopVisualMap.theme_obsidian,
  },
  theme_sakura_night: {
    imageUrl: './thumbnails/demo_short_03.jpg',
    captionId: 'Langit senja ungu sakura elektrik',
    captionEn: enSeed.catalogs.shopVisualMap.theme_sakura_night,
  },
  theme_abyss_neon: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Matriks neon geometris laut dalam',
    captionEn: enSeed.catalogs.shopVisualMap.theme_abyss_neon,
  },
  danmu_neon_glow: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Cahaya neon panggung hologram live',
    captionEn: enSeed.catalogs.shopVisualMap.danmu_neon_glow,
  },
  danmu_pixel_retro: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Nuansa arkade retro berbingkai tajam',
    captionEn: enSeed.catalogs.shopVisualMap.danmu_pixel_retro,
  },
  danmu_sakura_gradient: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Gradasi lembut merah muda & biru langit',
    captionEn: enSeed.catalogs.shopVisualMap.danmu_sakura_gradient,
  },
  danmu_gold_aurora: {
    imageUrl: './thumbnails/ch_banner_3.jpg',
    captionId: 'Aura emas memancar di atas langit kutub',
    captionEn: enSeed.catalogs.shopVisualMap.danmu_gold_aurora,
  },
  pack_kuro_party: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Ekspresi ceria untuk kolom komentar',
    captionEn: enSeed.catalogs.shopVisualMap.pack_kuro_party,
  },
  pack_sakura_chibi: {
    imageUrl: './thumbnails/demo_vid_06.jpg',
    captionId: 'Set stiker musim gugur & panggung musik',
    captionEn: enSeed.catalogs.shopVisualMap.pack_sakura_chibi,
  },
  outfit_sailor_cap: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Siap berlayar di atas ombak terbuka',
    captionEn: enSeed.catalogs.shopVisualMap.outfit_sailor_cap,
  },
  outfit_sakura_bow: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Pita merah muda khas festival musim gugur',
    captionEn: enSeed.catalogs.shopVisualMap.outfit_sakura_bow,
  },
  outfit_cyber_visor: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Perangkat optik futuristik dari Vektor Lab',
    captionEn: enSeed.catalogs.shopVisualMap.outfit_cyber_visor,
  },
  outfit_oni_mask: {
    imageUrl: './thumbnails/ch_banner_2.jpg',
    captionId: 'Topeng edisi festival Kuro Matsuri',
    captionEn: enSeed.catalogs.shopVisualMap.outfit_oni_mask,
  },
  outfit_crown_aurora: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Mahkota kristal tertinggi di bawah aurora',
    captionEn: enSeed.catalogs.shopVisualMap.outfit_crown_aurora,
  },
  item_streak_freeze: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Es gletser abadi pelindung streak harian',
    captionEn: enSeed.catalogs.shopVisualMap.item_streak_freeze,
  },
};

const THEME_IMAGE_MAP: Record<CostumeThemeGroup, string> = {
  classic: './thumbnails/demo_vid_12.jpg',
  sports: './thumbnails/banner_1.jpg',
  professions: './thumbnails/ch_banner_4.jpg',
  fantasy: './thumbnails/banner_3.jpg',
  scifi: './thumbnails/demo_vid_08.jpg',
  matsuri: './thumbnails/ch_banner_2.jpg',
  music: './thumbnails/banner_2.jpg',
  culinary: './thumbnails/demo_vid_06.jpg',
  cozy: './thumbnails/demo_short_12.jpg',
  adventure: './thumbnails/demo_vid_glacier.jpg',
};

export function getShopItemVisual(itemId: string, category?: ShopCategory): VisualAssetMeta {
  if (SHOP_ITEM_VISUAL_MAP[itemId]) {
    return SHOP_ITEM_VISUAL_MAP[itemId];
  }
  const costume = getMascotCostumeDef(itemId);
  if (costume) {
    return {
      imageUrl: THEME_IMAGE_MAP[costume.themeGroup] || './thumbnails/demo_vid_12.jpg',
      captionId: costume.captionId,
      captionEn: costume.captionEn,
    };
  }
  const expandedItem = EXPANDED_ITEM_BY_ID.get(itemId);
  if (expandedItem) {
    const thumbByCat: Record<ShopCategory, string> = {
      avatar_frame: './thumbnails/avatar_crest.jpg',
      profile_theme: './thumbnails/banner_1.jpg',
      danmaku_style: './thumbnails/banner_2.jpg',
      sticker_pack: './thumbnails/demo_vid_06.jpg',
      mascot_outfit: './thumbnails/demo_vid_12.jpg',
      consumable: './thumbnails/demo_vid_glacier.jpg',
    };
    return {
      imageUrl: thumbByCat[expandedItem.category] || './thumbnails/demo_vid_12.jpg',
      captionId: expandedItem.descriptionId,
      captionEn: expandedItem.description,
    };
  }
  switch (category) {
    case 'avatar_frame':
      return {
        imageUrl: './thumbnails/avatar_crest.jpg',
        captionId: 'Bingkai avatar bercahaya',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.avatar_frame,
      };
    case 'profile_theme':
      return {
        imageUrl: './thumbnails/banner_1.jpg',
        captionId: 'Latar tema kartu profil',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.profile_theme,
      };
    case 'danmaku_style':
      return {
        imageUrl: './thumbnails/banner_2.jpg',
        captionId: 'Gaya efek teks Danmaku',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.danmaku_style,
      };
    case 'sticker_pack':
      return {
        imageUrl: './thumbnails/demo_vid_06.jpg',
        captionId: 'Paket stiker komentar komunitas',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.sticker_pack,
      };
    case 'mascot_outfit':
      return {
        imageUrl: './thumbnails/demo_vid_12.jpg',
        captionId: 'Aksesori eksklusif maskot Kuro',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.mascot_outfit,
      };
    default:
      return {
        imageUrl: './thumbnails/demo_vid_glacier.jpg',
        captionId: 'Item pendukung progres harian',
        captionEn: enSeed.catalogs.shopCategoryFallbacks.default,
      };
  }
}

export function getShopItemCaption(
  itemId: string,
  category?: ShopCategory,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const cats = getLocaleCatalogs(norm);
  const visualMap = cats.shopVisualMap as Record<string, string>;
  if (visualMap?.[itemId]) {
    return visualMap[itemId];
  }
  const costume = getMascotCostumeDef(itemId);
  if (costume) {
    return getLocalizedCostumeMeta(costume, norm).description;
  }
  const expandedItem = EXPANDED_ITEM_BY_ID.get(itemId);
  if (expandedItem) {
    return getLocalizedShopItemMeta(expandedItem, norm).description;
  }
  const fallbacks = cats.shopCategoryFallbacks as Record<string, string>;
  if (category && fallbacks?.[category]) {
    return fallbacks[category];
  }
  return fallbacks?.default || getShopItemVisual(itemId, category).captionEn;
}
