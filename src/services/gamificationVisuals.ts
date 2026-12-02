import { ShopCategory, ShopItemDoc } from '../types';
import { CostumeThemeGroup, getMascotCostumeDef } from '../components/mascot/costumeCatalog';
import { EXPANDED_FRAME_ITEMS, EXPANDED_THEME_ITEMS } from './shopFramesThemesCatalog';
import { EXPANDED_DANMAKU_ITEMS, EXPANDED_STICKER_ITEMS } from './shopDanmakuStickersCatalog';
import { EXPANDED_CONSUMABLE_ITEMS } from './shopConsumablesCatalog';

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
    captionEn: 'Harbor Dawn • First step of your weekly streak',
  },
  2: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Taman Langit Terbuka • Bonus koin & EXP harian',
    captionEn: 'Open Sky Meadow • Daily coin & EXP boost',
  },
  3: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Gletser Kutub • Hadiah koin & EXP hari ketiga',
    captionEn: 'Arctic Glacier • Day 3 coin & EXP reward',
  },
  4: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Lab Lensa Prisma • Koleksi Koin Virtual bertahap',
    captionEn: 'Prism Lens Lab • Escalating Virtual Coin reward',
  },
  5: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Panggung Simfoni Holo • Bonus EXP kreator & penonton',
    captionEn: 'Holo Symphony Stage • Creator & viewer EXP boost',
  },
  6: {
    imageUrl: './thumbnails/demo_vid_13.jpg',
    captionId: 'Langit Malam Aurora • Selangkah menuju hadiah utama',
    captionEn: 'Aurora Night Horizon • One step from Grand Day',
  },
  7: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Aurora Samudra • Hadiah Utama +90 Koin & +100 EXP',
    captionEn: 'Ocean Aurora • Grand Reward +90 Coins & +100 EXP',
  },
};

export function getCheckInDayVisual(day: number): VisualAssetMeta {
  return CHECKIN_DAY_VISUALS[day] || CHECKIN_DAY_VISUALS[1];
}

const LEVEL_TIER_VISUALS: Record<number, VisualAssetMeta> = {
  0: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Perairan terbuka penuh ombak awal',
    captionEn: 'Open surf waters of the starting horizon',
  },
  1: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Menjelajah langit cerah bersama kru',
    captionEn: 'Exploring bright skies with your crew',
  },
  2: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Struktur karang geometris bercahaya',
    captionEn: 'Luminous geometric reef architecture',
  },
  3: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Menyelam jauh ke palung es kutub yang jernih',
    captionEn: 'Diving deep into crystalline polar trenches',
  },
  4: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Panggung cahaya orkestra abisal',
    captionEn: 'Abyssal hologram symphony chamber',
  },
  5: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Lensa bintang presisi tingkat kurator',
    captionEn: 'Curator precision optical star chamber',
  },
  6: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Penguasa Samudra di bawah naungan Aurora Borealis',
    captionEn: 'Ocean Sovereign beneath the Aurora Borealis',
  },
};

export function getLevelTierVisual(level: number): VisualAssetMeta {
  return LEVEL_TIER_VISUALS[level] || LEVEL_TIER_VISUALS[0];
}

const SHOP_ITEM_VISUAL_MAP: Record<string, VisualAssetMeta> = {
  frame_ocean: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Kilau ombak biru samudra jernih',
    captionEn: 'Crisp deep-sea cyan crest glow',
  },
  frame_sakura: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Nuansa senja kelopak merah muda',
    captionEn: 'Soft twilight blossom ring',
  },
  frame_cyber_gold: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Halo optik emas beresolusi tinggi',
    captionEn: 'Precision golden optical halo',
  },
  frame_aurora: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Aurora kutub utara hijau zamrud',
    captionEn: 'Emerald polar aurora shimmer',
  },
  theme_obsidian: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Kedalaman es obsidian biru tua',
    captionEn: 'Deep obsidian glacial blue card',
  },
  theme_sakura_night: {
    imageUrl: './thumbnails/demo_short_03.jpg',
    captionId: 'Langit senja ungu sakura elektrik',
    captionEn: 'Violet nightfall horizon theme',
  },
  theme_abyss_neon: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Matriks neon geometris laut dalam',
    captionEn: 'Luminous abyssal geometric matrix',
  },
  danmu_neon_glow: {
    imageUrl: './thumbnails/banner_2.jpg',
    captionId: 'Cahaya neon panggung hologram live',
    captionEn: 'Hologram neon danmaku glow',
  },
  danmu_pixel_retro: {
    imageUrl: './thumbnails/demo_vid_08.jpg',
    captionId: 'Nuansa arkade retro berbingkai tajam',
    captionEn: 'Classic arcade bordered danmaku style',
  },
  danmu_sakura_gradient: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Gradasi lembut merah muda & biru langit',
    captionEn: 'Smooth blossom-to-sky danmaku calligraphy',
  },
  danmu_gold_aurora: {
    imageUrl: './thumbnails/ch_banner_3.jpg',
    captionId: 'Aura emas memancar di atas langit kutub',
    captionEn: 'Radiant gold aura over polar skies',
  },
  pack_kuro_party: {
    imageUrl: './thumbnails/demo_vid_01.jpg',
    captionId: 'Ekspresi ceria untuk kolom komentar',
    captionEn: 'Cheerful party stickers for comments',
  },
  pack_sakura_chibi: {
    imageUrl: './thumbnails/demo_vid_06.jpg',
    captionId: 'Set stiker musim gugur & panggung musik',
    captionEn: 'Festival chibi stickers for comments',
  },
  outfit_sailor_cap: {
    imageUrl: './thumbnails/demo_vid_12.jpg',
    captionId: 'Siap berlayar di atas ombak terbuka',
    captionEn: 'Ready to sail across open waters',
  },
  outfit_sakura_bow: {
    imageUrl: './thumbnails/demo_short_12.jpg',
    captionId: 'Pita merah muda khas festival musim gugur',
    captionEn: 'Autumn blossom ribbon styling',
  },
  outfit_cyber_visor: {
    imageUrl: './thumbnails/ch_banner_4.jpg',
    captionId: 'Perangkat optik futuristik dari Vektor Lab',
    captionEn: 'Futuristic AR optics from Vektor Lab',
  },
  outfit_oni_mask: {
    imageUrl: './thumbnails/ch_banner_2.jpg',
    captionId: 'Topeng edisi festival Kuro Matsuri',
    captionEn: 'Limited Kuro Matsuri stage mask',
  },
  outfit_crown_aurora: {
    imageUrl: './thumbnails/banner_3.jpg',
    captionId: 'Mahkota kristal tertinggi di bawah aurora',
    captionEn: 'Royal aurora crystal sovereign crown',
  },
  item_streak_freeze: {
    imageUrl: './thumbnails/demo_vid_glacier.jpg',
    captionId: 'Es gletser abadi pelindung streak harian',
    captionEn: 'Glacial shield protecting your daily streak',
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
        captionEn: 'Glowing avatar border',
      };
    case 'profile_theme':
      return {
        imageUrl: './thumbnails/banner_1.jpg',
        captionId: 'Latar tema kartu profil',
        captionEn: 'Profile card scene theme',
      };
    case 'danmaku_style':
      return {
        imageUrl: './thumbnails/banner_2.jpg',
        captionId: 'Gaya efek teks Danmaku',
        captionEn: 'Live Danmaku text effect',
      };
    case 'sticker_pack':
      return {
        imageUrl: './thumbnails/demo_vid_06.jpg',
        captionId: 'Paket stiker komentar komunitas',
        captionEn: 'Community comment sticker pack',
      };
    case 'mascot_outfit':
      return {
        imageUrl: './thumbnails/demo_vid_12.jpg',
        captionId: 'Aksesori eksklusif maskot Kuro',
        captionEn: 'Exclusive Kuro mascot accessory',
      };
    default:
      return {
        imageUrl: './thumbnails/demo_vid_glacier.jpg',
        captionId: 'Item pendukung progres harian',
        captionEn: 'Daily progression utility item',
      };
  }
}
