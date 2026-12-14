import { CheckInDayReward } from './gamificationCatalogTypes';
import {
  AchievementDoc,
  GamificationLevelId,
  Language,
  LevelConfig,
  MissionDefinitionDoc,
  SeasonalEventDoc,
  ShopItemDoc,
} from '../types';
import { formatMessage, getLocaleCatalogs, normalizeLanguage } from '../i18n';
import { enSeed } from '../i18n/locales/en';
import { MASCOT_SHOP_ITEMS } from '../components/mascot/costumeCatalog';
import {
  EXPANDED_FRAME_ITEMS,
  EXPANDED_FRAME_STYLES,
  EXPANDED_THEME_ITEMS,
  EXPANDED_THEME_STYLES,
} from './shopFramesThemesCatalog';
import {
  EXPANDED_DANMAKU_ITEMS,
  EXPANDED_DANMAKU_STYLES,
  EXPANDED_STICKER_ITEMS,
  EXPANDED_STICKER_STYLES,
} from './shopDanmakuStickersCatalog';
import {
  EXPANDED_CONSUMABLE_ITEMS,
  EXPANDED_CONSUMABLE_STYLES,
} from './shopConsumablesCatalog';

const enLevels = enSeed.catalogs.gamificationLevels;
const enCheckin = enSeed.catalogs.checkinRewards;
const enEvents = enSeed.catalogs.seasonalEvents;
const enMissions = enSeed.catalogs.missions;
const enAchievements = enSeed.catalogs.achievements;
const enShopBase = enSeed.catalogs.shopBaseItems;

export const ECONOMY_RULES = {
  // Earn rates per verified action
  WATCH_MINUTE_EXP: 5,
  WATCH_MINUTE_COINS: 2,
  COMMENT_EXP: 10,
  COMMENT_COINS: 3,
  UPLOAD_EXP: 60,
  UPLOAD_COINS: 25,
  LIKE_RECEIVED_EXP: 8,
  LIKE_RECEIVED_COINS: 4,
  SHARE_VIDEO_EXP: 6,
  SHARE_VIDEO_COINS: 2,
  FOLLOW_CHANNEL_EXP: 8,
  FOLLOW_CHANNEL_COINS: 3,
  CONTRIBUTION_APPROVED_EXP: 50,
  CONTRIBUTION_APPROVED_COINS: 30,

  // Anti-farming daily EXP caps (per UTC/local YYYY-MM-DD)
  DAILY_CAP_WATCH_EXP: 60,
  DAILY_CAP_COMMENT_EXP: 50,
  DAILY_CAP_UPLOAD_EXP: 120,
  DAILY_CAP_LIKE_RECEIVED_EXP: 80,
  DAILY_CAP_TOTAL_EXP: 350,

  // Break reminder threshold for Kuro mascot (45 minutes continuous watch session)
  BREAK_REMINDER_MINUTES: 45,
} as const;

export const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 0,
    name: enLevels['0'].name,
    nameId: 'Pemula Samudra',
    minExp: 0,
    dailyCoinCap: 30,
    commentMaxChars: 150,
    unlockedDanmuColors: ['#ffffff', '#38bdf8'],
    unlockedDanmuStyles: ['classic'],
    perks: [...enLevels['0'].perks],
    perksId: [
      'Batas harian 30 Koin Virtual/hari',
      '2 warna Danmaku (Putih, Biru Langit)',
      'Batas komentar 150 karakter',
    ],
  },
  {
    level: 1,
    name: enLevels['1'].name,
    nameId: 'Penjelajah Ombak',
    minExp: 100,
    dailyCoinCap: 50,
    commentMaxChars: 300,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc'],
    unlockedDanmuStyles: ['classic'],
    perks: [...enLevels['1'].perks],
    perksId: [
      'Batas harian 50 Koin Virtual/hari',
      '3 warna Danmaku + komentar 300 karakter',
      'Buka bingkai avatar di Toko Kuro',
    ],
  },
  {
    level: 2,
    name: enLevels['2'].name,
    nameId: 'Sarjana Karang',
    minExp: 350,
    dailyCoinCap: 80,
    commentMaxChars: 500,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399'],
    unlockedDanmuStyles: ['classic', 'neon_glow'],
    perks: [...enLevels['2'].perks],
    perksId: [
      'Batas harian 80 Koin Virtual/hari',
      '4 warna Danmaku + gaya Neon Glow',
      'Batas komentar 500 karakter',
    ],
  },
  {
    level: 3,
    name: enLevels['3'].name,
    nameId: 'Penjelajah Palung',
    minExp: 800,
    dailyCoinCap: 120,
    commentMaxChars: 800,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro'],
    perks: [...enLevels['3'].perks],
    perksId: [
      'Batas harian 120 Koin Virtual/hari',
      '5 warna Danmaku + gaya Pixel Retro',
      'Komentar 800 karakter & kostum Kuro ekstra',
    ],
  },
  {
    level: 4,
    name: enLevels['4'].name,
    nameId: 'Maestro Abisal',
    minExp: 1600,
    dailyCoinCap: 175,
    commentMaxChars: 1200,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient'],
    perks: [...enLevels['4'].perks],
    perksId: [
      'Batas harian 175 Koin Virtual/hari',
      '6 warna Danmaku + gaya Sakura Gradient',
      'Komentar 1.200 karakter + aura lencana',
    ],
  },
  {
    level: 5,
    name: enLevels['5'].name,
    nameId: 'Kurator Bintang',
    minExp: 3000,
    dailyCoinCap: 250,
    commentMaxChars: 1600,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6', '#c084fc'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient', 'gold_aurora'],
    perks: [...enLevels['5'].perks],
    perksId: [
      'Batas harian 250 Koin Virtual/hari',
      'Semua 7 warna Danmaku + gaya Gold Aurora',
      'Komentar 1.600 karakter + Semua tier Toko Kuro terbuka',
    ],
  },
  {
    level: 6,
    name: enLevels['6'].name,
    nameId: 'Penguasa Samudra',
    minExp: 5000,
    dailyCoinCap: 400,
    commentMaxChars: 2000,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6', '#c084fc'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient', 'gold_aurora'],
    perks: [...enLevels['6'].perks],
    perksId: [
      'Batas maksimum 400 Koin Virtual/hari',
      'Lencana Mahkota Lv6 & komentar 2.000 karakter',
      'Akses penuh mahkota Aurora & semua kosmetik',
    ],
  },
];

export function computeLevelFromExp(exp: number): GamificationLevelId {
  let lvl: GamificationLevelId = 0;
  for (const cfg of LEVEL_CONFIGS) {
    if (exp >= cfg.minExp) {
      lvl = cfg.level;
    }
  }
  return lvl;
}

export function getLevelConfig(level: number): LevelConfig {
  const clamped = Math.min(6, Math.max(0, Math.round(level || 0)));
  return LEVEL_CONFIGS[clamped] || LEVEL_CONFIGS[0];
}

export const CHECKIN_REWARDS: CheckInDayReward[] = [
  { day: 1, coins: 15, exp: 20, label: enCheckin['1'], labelId: 'Hari 1' },
  { day: 2, coins: 20, exp: 25, label: enCheckin['2'], labelId: 'Hari 2' },
  { day: 3, coins: 30, exp: 35, bonusItemId: 'item_streak_freeze', bonusQuantity: 1, label: enCheckin['3'], labelId: 'Hari 3 + Beku Streak' },
  { day: 4, coins: 35, exp: 40, label: enCheckin['4'], labelId: 'Hari 4' },
  { day: 5, coins: 45, exp: 50, label: enCheckin['5'], labelId: 'Hari 5' },
  { day: 6, coins: 55, exp: 65, label: enCheckin['6'], labelId: 'Hari 6' },
  { day: 7, coins: 90, exp: 100, bonusItemId: 'frame_ocean', bonusQuantity: 1, label: enCheckin['7'], labelId: 'Hari 7 Hadiah Besar' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const DEFAULT_SEASONAL_EVENTS: SeasonalEventDoc[] = [
  {
    id: 'evt_sakura_wave_2026',
    title: enEvents.evt_sakura_wave_2026.title,
    titleId: 'Kuro Matsuri: Gelombang Sakura',
    description: enEvents.evt_sakura_wave_2026.description,
    descriptionId: 'Rayakan festival anime musim gugur dengan misi spesial dan lencana terbatas Gelombang Sakura!',
    badgeText: enEvents.evt_sakura_wave_2026.badgeText,
    accentColor: '#f472b6',
    startAt: '2026-01-01T00:00:00.000Z',
    endAt: '2027-12-31T23:59:59.000Z',
    enabled: true,
    featuredBadgeId: 'ach_seasonal_sakura_wave',
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

export const DEFAULT_MISSIONS: MissionDefinitionDoc[] = [
  {
    id: 'mis_daily_checkin',
    title: enMissions.mis_daily_checkin.title,
    titleId: 'Check-In Pelabuhan Harian',
    description: enMissions.mis_daily_checkin.description,
    descriptionId: 'Selesaikan check-in harian Anda hari ini.',
    period: 'daily',
    actionType: 'daily_checkin',
    targetCount: 1,
    rewardExp: 15,
    rewardCoins: 10,
    enabled: true,
    order: 1,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_daily_watch3',
    title: enMissions.mis_daily_watch3.title,
    titleId: 'Tonton 3 Video Berbeda',
    description: enMissions.mis_daily_watch3.description,
    descriptionId: 'Tonton 3 video atau Shorts unik hari ini.',
    period: 'daily',
    actionType: 'watch_videos',
    targetCount: 3,
    rewardExp: 35,
    rewardCoins: 25,
    enabled: true,
    order: 2,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_daily_comment1',
    title: enMissions.mis_daily_comment1.title,
    titleId: 'Tulis Komentar Komunitas',
    description: enMissions.mis_daily_comment1.description,
    descriptionId: 'Kirim minimal 1 komentar di video mana saja hari ini.',
    period: 'daily',
    actionType: 'post_comment',
    targetCount: 1,
    rewardExp: 20,
    rewardCoins: 15,
    enabled: true,
    order: 3,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_daily_share1',
    title: enMissions.mis_daily_share1.title,
    titleId: 'Bagikan Video ke Teman',
    description: enMissions.mis_daily_share1.description,
    descriptionId: 'Bagikan 1 video melalui pesan atau tautan hari ini.',
    period: 'daily',
    actionType: 'share_video',
    targetCount: 1,
    rewardExp: 20,
    rewardCoins: 15,
    enabled: true,
    order: 4,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_weekly_watch10',
    title: enMissions.mis_weekly_watch10.title,
    titleId: 'Maraton Mingguan 10 Video',
    description: enMissions.mis_weekly_watch10.description,
    descriptionId: 'Tonton 10 video selama minggu berjalan.',
    period: 'weekly',
    actionType: 'watch_videos',
    targetCount: 10,
    rewardExp: 120,
    rewardCoins: 85,
    enabled: true,
    order: 5,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_weekly_comments5',
    title: enMissions.mis_weekly_comments5.title,
    titleId: 'Suara Komunitas Mingguan',
    description: enMissions.mis_weekly_comments5.description,
    descriptionId: 'Tulis 5 komentar di KuroTube minggu ini.',
    period: 'weekly',
    actionType: 'post_comment',
    targetCount: 5,
    rewardExp: 90,
    rewardCoins: 60,
    enabled: true,
    order: 6,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_weekly_follow2',
    title: enMissions.mis_weekly_follow2.title,
    titleId: 'Temukan 2 Kreator Baru',
    description: enMissions.mis_weekly_follow2.description,
    descriptionId: 'Ikuti 2 kanal kreator minggu ini.',
    period: 'weekly',
    actionType: 'follow_channel',
    targetCount: 2,
    rewardExp: 60,
    rewardCoins: 45,
    enabled: true,
    order: 7,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_once_first_follow',
    title: enMissions.mis_once_first_follow.title,
    titleId: 'Sekutu Pertama',
    description: enMissions.mis_once_first_follow.description,
    descriptionId: 'Ikuti kanal kreator KuroTube pertama Anda.',
    period: 'one_time',
    actionType: 'follow_channel',
    targetCount: 1,
    rewardExp: 40,
    rewardCoins: 30,
    enabled: true,
    order: 8,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_once_first_upload',
    title: enMissions.mis_once_first_upload.title,
    titleId: 'Debut Kreator',
    description: enMissions.mis_once_first_upload.description,
    descriptionId: 'Unggah video atau Short pertama Anda di Studio.',
    period: 'one_time',
    actionType: 'upload_video',
    targetCount: 1,
    rewardExp: 150,
    rewardCoins: 100,
    enabled: true,
    order: 9,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'mis_seasonal_matsuri_watch',
    title: enMissions.mis_seasonal_matsuri_watch.title,
    titleId: 'Maraton Festival Sakura Wave',
    description: enMissions.mis_seasonal_matsuri_watch.description,
    descriptionId: 'Tonton 5 video selama acara musiman Gelombang Sakura.',
    period: 'seasonal',
    actionType: 'watch_videos',
    targetCount: 5,
    rewardExp: 140,
    rewardCoins: 110,
    seasonalEventId: 'evt_sakura_wave_2026',
    enabled: true,
    order: 10,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

// 34 Achievements & Badges (requirement: 30+)
export const DEFAULT_ACHIEVEMENTS: AchievementDoc[] = [
  // Watching (6)
  { id: 'ach_watch_1', code: 'watch_1', title: enAchievements.ach_watch_1.title, titleId: 'Cipratan Pertama', description: enAchievements.ach_watch_1.description, descriptionId: 'Tonton video pertama Anda.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'play', conditionType: 'videos_watched', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_watch_10', code: 'watch_10', title: enAchievements.ach_watch_10.title, titleId: 'Penikmat Anime', description: enAchievements.ach_watch_10.description, descriptionId: 'Tonton total 10 video.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'tv', conditionType: 'videos_watched', targetValue: 10, rewardExp: 35, rewardCoins: 25, enabled: true },
  { id: 'ach_watch_25', code: 'watch_25', title: enAchievements.ach_watch_25.title, titleId: 'Maraton Serial', description: enAchievements.ach_watch_25.description, descriptionId: 'Tonton total 25 video.', category: 'watching', rarity: 'rare', difficulty: 'medium', iconKey: 'flame', conditionType: 'videos_watched', targetValue: 25, rewardExp: 70, rewardCoins: 50, enabled: true },
  { id: 'ach_watch_50', code: 'watch_50', title: enAchievements.ach_watch_50.title, titleId: 'Arsiparis Otaku', description: enAchievements.ach_watch_50.description, descriptionId: 'Tonton total 50 video.', category: 'watching', rarity: 'epic', difficulty: 'hard', iconKey: 'compass', conditionType: 'videos_watched', targetValue: 50, rewardExp: 140, rewardCoins: 90, enabled: true },
  { id: 'ach_min_30', code: 'min_30', title: enAchievements.ach_min_30.title, titleId: 'Penyelam 30 Menit', description: enAchievements.ach_min_30.description, descriptionId: 'Kumpulkan 30 menit waktu tonton.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'clock', conditionType: 'watch_minutes', targetValue: 30, rewardExp: 30, rewardCoins: 20, enabled: true },
  { id: 'ach_min_120', code: 'min_120', title: enAchievements.ach_min_120.title, titleId: 'Pelayar Samudra Dalam', description: enAchievements.ach_min_120.description, descriptionId: 'Kumpulkan 120 menit waktu tonton.', category: 'watching', rarity: 'epic', difficulty: 'hard', iconKey: 'anchor', conditionType: 'watch_minutes', targetValue: 120, rewardExp: 120, rewardCoins: 80, enabled: true },

  // Community (8)
  { id: 'ach_cmt_1', code: 'cmt_1', title: enAchievements.ach_cmt_1.title, titleId: 'Riak Pertama', description: enAchievements.ach_cmt_1.description, descriptionId: 'Kirim komentar pertama Anda.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'message', conditionType: 'comments_posted', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_cmt_10', code: 'cmt_10', title: enAchievements.ach_cmt_10.title, titleId: 'Komentator Aktif', description: enAchievements.ach_cmt_10.description, descriptionId: 'Kirim 10 komentar.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'message', conditionType: 'comments_posted', targetValue: 10, rewardExp: 50, rewardCoins: 35, enabled: true },
  { id: 'ach_cmt_30', code: 'cmt_30', title: enAchievements.ach_cmt_30.title, titleId: 'Penjaga Lore', description: enAchievements.ach_cmt_30.description, descriptionId: 'Kirim 30 komentar.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'book', conditionType: 'comments_posted', targetValue: 30, rewardExp: 110, rewardCoins: 75, enabled: true },
  { id: 'ach_follow_1', code: 'follow_1', title: enAchievements.ach_follow_1.title, titleId: 'Rekrutan Kru', description: enAchievements.ach_follow_1.description, descriptionId: 'Ikuti 1 kanal kreator.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'users', conditionType: 'channels_followed', targetValue: 1, rewardExp: 20, rewardCoins: 15, enabled: true },
  { id: 'ach_follow_5', code: 'follow_5', title: enAchievements.ach_follow_5.title, titleId: 'Pendukung Komunitas', description: enAchievements.ach_follow_5.description, descriptionId: 'Ikuti 5 kanal kreator.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'heart', conditionType: 'channels_followed', targetValue: 5, rewardExp: 55, rewardCoins: 40, enabled: true },
  { id: 'ach_follow_12', code: 'follow_12', title: enAchievements.ach_follow_12.title, titleId: 'Pelindung Kreator', description: enAchievements.ach_follow_12.description, descriptionId: 'Ikuti 12 kanal kreator.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'shield', conditionType: 'channels_followed', targetValue: 12, rewardExp: 120, rewardCoins: 80, enabled: true },
  { id: 'ach_share_1', code: 'share_1', title: enAchievements.ach_share_1.title, titleId: 'Suar Sinyal', description: enAchievements.ach_share_1.description, descriptionId: 'Bagikan 1 video.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'share', conditionType: 'videos_shared', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_share_10', code: 'share_10', title: enAchievements.ach_share_10.title, titleId: 'Penyiar Gelombang', description: enAchievements.ach_share_10.description, descriptionId: 'Bagikan 10 video.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'radio', conditionType: 'videos_shared', targetValue: 10, rewardExp: 65, rewardCoins: 45, enabled: true },
  { id: 'ach_contrib_1', code: 'contrib_1', title: enAchievements.ach_contrib_1.title, titleId: 'Kontributor Sub/Dub Pertama', description: enAchievements.ach_contrib_1.description, descriptionId: 'Miliki 1 kontribusi subtitle atau dubbing yang disetujui kreator.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'sparkles', conditionType: 'contributions_approved', targetValue: 1, rewardExp: 50, rewardCoins: 40, enabled: true },
  { id: 'ach_contrib_5', code: 'contrib_5', title: enAchievements.ach_contrib_5.title, titleId: 'Serikat Lokalisasi Utama', description: enAchievements.ach_contrib_5.description, descriptionId: 'Miliki 5 kontribusi subtitle atau dubbing yang disetujui.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'award', conditionType: 'contributions_approved', targetValue: 5, rewardExp: 180, rewardCoins: 140, enabled: true },

  // Creator (6)
  { id: 'ach_up_1', code: 'up_1', title: enAchievements.ach_up_1.title, titleId: 'Tayang Perdana', description: enAchievements.ach_up_1.description, descriptionId: 'Unggah 1 video ke Studio.', category: 'creator', rarity: 'rare', difficulty: 'medium', iconKey: 'upload', conditionType: 'videos_uploaded', targetValue: 1, rewardExp: 80, rewardCoins: 50, enabled: true },
  { id: 'ach_up_5', code: 'up_5', title: enAchievements.ach_up_5.title, titleId: 'Sutradara Muda', description: enAchievements.ach_up_5.description, descriptionId: 'Unggah 5 video.', category: 'creator', rarity: 'epic', difficulty: 'hard', iconKey: 'film', conditionType: 'videos_uploaded', targetValue: 5, rewardExp: 180, rewardCoins: 120, enabled: true },
  { id: 'ach_up_15', code: 'up_15', title: enAchievements.ach_up_15.title, titleId: 'Legenda Studio', description: enAchievements.ach_up_15.description, descriptionId: 'Unggah 15 video.', category: 'creator', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'videos_uploaded', targetValue: 15, rewardExp: 320, rewardCoins: 220, enabled: true },
  { id: 'ach_like_5', code: 'like_5', title: enAchievements.ach_like_5.title, titleId: 'Tepuk Tangan Awal', description: enAchievements.ach_like_5.description, descriptionId: 'Terima 5 suka pada video Anda.', category: 'creator', rarity: 'common', difficulty: 'easy', iconKey: 'thumbsup', conditionType: 'likes_received', targetValue: 5, rewardExp: 35, rewardCoins: 25, enabled: true },
  { id: 'ach_like_25', code: 'like_25', title: enAchievements.ach_like_25.title, titleId: 'Favorit Penonton', description: enAchievements.ach_like_25.description, descriptionId: 'Terima 25 suka pada video Anda.', category: 'creator', rarity: 'rare', difficulty: 'medium', iconKey: 'star', conditionType: 'likes_received', targetValue: 25, rewardExp: 90, rewardCoins: 65, enabled: true },
  { id: 'ach_like_100', code: 'like_100', title: enAchievements.ach_like_100.title, titleId: 'Kreator Terpuji', description: enAchievements.ach_like_100.description, descriptionId: 'Terima 100 suka pada video Anda.', category: 'creator', rarity: 'legendary', difficulty: 'legendary', iconKey: 'trophy', conditionType: 'likes_received', targetValue: 100, rewardExp: 250, rewardCoins: 180, enabled: true },

  // Streak & Levels (7)
  { id: 'ach_str_3', code: 'str_3', title: enAchievements.ach_str_3.title, titleId: 'Pasang Teratur', description: enAchievements.ach_str_3.description, descriptionId: 'Capai streak check-in 3 hari.', category: 'streak', rarity: 'common', difficulty: 'easy', iconKey: 'calendar', conditionType: 'streak_days', targetValue: 3, rewardExp: 30, rewardCoins: 20, enabled: true },
  { id: 'ach_str_7', code: 'str_7', title: enAchievements.ach_str_7.title, titleId: 'Jangkar Mingguan', description: enAchievements.ach_str_7.description, descriptionId: 'Capai streak check-in 7 hari.', category: 'streak', rarity: 'rare', difficulty: 'medium', iconKey: 'flame', conditionType: 'streak_days', targetValue: 7, rewardExp: 80, rewardCoins: 60, enabled: true },
  { id: 'ach_str_14', code: 'str_14', title: enAchievements.ach_str_14.title, titleId: 'Arus Tak Terputus', description: enAchievements.ach_str_14.description, descriptionId: 'Capai streak check-in 14 hari.', category: 'streak', rarity: 'epic', difficulty: 'veryHard', iconKey: 'zap', conditionType: 'streak_days', targetValue: 14, rewardExp: 160, rewardCoins: 110, enabled: true },
  { id: 'ach_str_30', code: 'str_30', title: enAchievements.ach_str_30.title, titleId: 'Pelayar Abadi', description: enAchievements.ach_str_30.description, descriptionId: 'Capai streak check-in 30 hari.', category: 'streak', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'streak_days', targetValue: 30, rewardExp: 350, rewardCoins: 250, enabled: true },
  { id: 'ach_lvl_2', code: 'lvl_2', title: enAchievements.ach_lvl_2.title, titleId: 'Promosi Karang', description: enAchievements.ach_lvl_2.description, descriptionId: 'Capai Level 2 (Sarjana Karang).', category: 'streak', rarity: 'common', difficulty: 'easy', iconKey: 'award', conditionType: 'level', targetValue: 2, rewardExp: 0, rewardCoins: 30, enabled: true },
  { id: 'ach_lvl_4', code: 'lvl_4', title: enAchievements.ach_lvl_4.title, titleId: 'Kenaikan Abisal', description: enAchievements.ach_lvl_4.description, descriptionId: 'Capai Level 4 (Maestro Abisal).', category: 'streak', rarity: 'epic', difficulty: 'veryHard', iconKey: 'gem', conditionType: 'level', targetValue: 4, rewardExp: 0, rewardCoins: 75, enabled: true },
  { id: 'ach_lvl_6', code: 'lvl_6', title: enAchievements.ach_lvl_6.title, titleId: 'Penguasa Samudra', description: enAchievements.ach_lvl_6.description, descriptionId: 'Capai Level Maksimum 6.', category: 'streak', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'level', targetValue: 6, rewardExp: 0, rewardCoins: 200, enabled: true },

  // Collector & Missions (6)
  { id: 'ach_mis_1', code: 'mis_1', title: enAchievements.ach_mis_1.title, titleId: 'Pemburu Misi Pemula', description: enAchievements.ach_mis_1.description, descriptionId: 'Klaim 1 hadiah misi.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'check', conditionType: 'missions_claimed', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_mis_10', code: 'mis_10', title: enAchievements.ach_mis_10.title, titleId: 'Ahli Misi', description: enAchievements.ach_mis_10.description, descriptionId: 'Klaim 10 hadiah misi.', category: 'collector', rarity: 'rare', difficulty: 'medium', iconKey: 'target', conditionType: 'missions_claimed', targetValue: 10, rewardExp: 75, rewardCoins: 55, enabled: true },
  { id: 'ach_coins_200', code: 'coins_200', title: enAchievements.ach_coins_200.title, titleId: 'Pengumpul Koin', description: enAchievements.ach_coins_200.description, descriptionId: 'Kumpulkan 200 Koin Virtual sepanjang masa.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'coin', conditionType: 'coins_earned', targetValue: 200, rewardExp: 40, rewardCoins: 25, enabled: true },
  { id: 'ach_coins_1000', code: 'coins_1000', title: enAchievements.ach_coins_1000.title, titleId: 'Brankas Samudra', description: enAchievements.ach_coins_1000.description, descriptionId: 'Kumpulkan 1.000 Koin Virtual sepanjang masa.', category: 'collector', rarity: 'epic', difficulty: 'veryHard', iconKey: 'coin', conditionType: 'coins_earned', targetValue: 1000, rewardExp: 140, rewardCoins: 100, enabled: true },
  { id: 'ach_cos_1', code: 'cos_1', title: enAchievements.ach_cos_1.title, titleId: 'Gaya Pertama', description: enAchievements.ach_cos_1.description, descriptionId: 'Miliki 1 kosmetik dari Toko Kuro.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'sparkles', conditionType: 'cosmetics_owned', targetValue: 1, rewardExp: 20, rewardCoins: 15, enabled: true },
  { id: 'ach_cos_5', code: 'cos_5', title: enAchievements.ach_cos_5.title, titleId: 'Kolektor Gaya Kuro', description: enAchievements.ach_cos_5.description, descriptionId: 'Miliki 5 item kosmetik.', category: 'collector', rarity: 'rare', difficulty: 'medium', iconKey: 'palette', conditionType: 'cosmetics_owned', targetValue: 5, rewardExp: 85, rewardCoins: 60, enabled: true },

  // Seasonal (1+ limited)
  { id: 'ach_seasonal_sakura_wave', code: 'seasonal_sakura_wave', title: enAchievements.ach_seasonal_sakura_wave.title, titleId: 'Pembawa Gelombang Sakura', description: enAchievements.ach_seasonal_sakura_wave.description, descriptionId: 'Lencana terbatas acara Kuro Matsuri: Gelombang Sakura.', category: 'seasonal', rarity: 'limited', difficulty: 'veryHard', iconKey: 'flower', conditionType: 'seasonal_event', targetValue: 1, rewardExp: 100, rewardCoins: 80, seasonalEventId: 'evt_sakura_wave_2026', enabled: true },
];

export const DEFAULT_SHOP_ITEMS: ShopItemDoc[] = [
  // Avatar Frames (4 base + 101 expanded = 105)
  { id: 'frame_ocean', name: enShopBase.frame_ocean.name, nameId: 'Bingkai Ombak Cyan', description: enShopBase.frame_ocean.description, descriptionId: 'Bingkai avatar bercahaya biru samudra.', category: 'avatar_frame', priceCoins: 60, rarity: 'common', previewToken: 'from-cyan-400 via-sky-500 to-blue-500', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_sakura', name: enShopBase.frame_sakura.name, nameId: 'Bingkai Kelopak Sakura', description: enShopBase.frame_sakura.description, descriptionId: 'Bingkai gradasi merah muda sakura dan indigo.', category: 'avatar_frame', priceCoins: 120, rarity: 'rare', previewToken: 'from-pink-400 via-rose-400 to-purple-500', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_cyber_gold', name: enShopBase.frame_cyber_gold.name, nameId: 'Bingkai Emas Surya', description: enShopBase.frame_cyber_gold.description, descriptionId: 'Bingkai halo emas siber prestisius.', category: 'avatar_frame', priceCoins: 240, rarity: 'epic', previewToken: 'from-amber-300 via-yellow-500 to-orange-500', minLevel: 3, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_aurora', name: enShopBase.frame_aurora.name, nameId: 'Bingkai Matriks Aurora', description: enShopBase.frame_aurora.description, descriptionId: 'Kilau aurora zamrud dan sian elektrik.', category: 'avatar_frame', priceCoins: 360, rarity: 'legendary', previewToken: 'from-emerald-300 via-cyan-400 to-violet-500', minLevel: 5, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_FRAME_ITEMS,

  // Profile Themes (3 base + 117 expanded = 120)
  { id: 'theme_obsidian', name: enShopBase.theme_obsidian.name, nameId: 'Tema Gelombang Obsidian', description: enShopBase.theme_obsidian.description, descriptionId: 'Latar aksen biru laut dalam di kartu profil.', category: 'profile_theme', priceCoins: 80, rarity: 'common', previewToken: 'obsidian', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'theme_sakura_night', name: enShopBase.theme_sakura_night.name, nameId: 'Tema Malam Sakura', description: enShopBase.theme_sakura_night.description, descriptionId: 'Aksen kartu malam kelopak sakura.', category: 'profile_theme', priceCoins: 160, rarity: 'rare', previewToken: 'sakura_night', minLevel: 2, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'theme_abyss_neon', name: enShopBase.theme_abyss_neon.name, nameId: 'Tema Grid Neon Abisal', description: enShopBase.theme_abyss_neon.description, descriptionId: 'Kilau horizon neon aqua dan ungu.', category: 'profile_theme', priceCoins: 260, rarity: 'epic', previewToken: 'abyss_neon', minLevel: 4, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_THEME_ITEMS,

  // Danmaku Styles (4 base + 101 expanded = 105)
  { id: 'danmu_neon_glow', name: enShopBase.danmu_neon_glow.name, nameId: 'Danmaku Cahaya Neon', description: enShopBase.danmu_neon_glow.description, descriptionId: 'Tambahkan cahaya neon siber pada danmaku Anda.', category: 'danmaku_style', priceCoins: 75, rarity: 'common', previewToken: 'neon_glow', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_pixel_retro', name: enShopBase.danmu_pixel_retro.name, nameId: 'Danmaku Arkade Piksel', description: enShopBase.danmu_pixel_retro.description, descriptionId: 'Gaya danmaku berbingkai arkade retro.', category: 'danmaku_style', priceCoins: 110, rarity: 'rare', previewToken: 'pixel_retro', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_sakura_gradient', name: enShopBase.danmu_sakura_gradient.name, nameId: 'Danmaku Gradasi Sakura', description: enShopBase.danmu_sakura_gradient.description, descriptionId: 'Teks danmaku gradasi sakura-langit.', category: 'danmaku_style', priceCoins: 180, rarity: 'epic', previewToken: 'sakura_gradient', minLevel: 2, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_gold_aurora', name: enShopBase.danmu_gold_aurora.name, nameId: 'Danmaku Aurora Emas', description: enShopBase.danmu_gold_aurora.description, descriptionId: 'Gaya danmaku emas bersinar eksklusif.', category: 'danmaku_style', priceCoins: 280, rarity: 'legendary', previewToken: 'gold_aurora', minLevel: 4, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_DANMAKU_ITEMS,

  // Sticker Packs (2 base + 108 expanded = 110)
  { id: 'pack_kuro_party', name: enShopBase.pack_kuro_party.name, nameId: 'Paket Stiker Pesta Kuro', description: enShopBase.pack_kuro_party.description, descriptionId: 'Membuka stiker komentar Pesta & Cahaya Bintang.', category: 'sticker_pack', priceCoins: 90, rarity: 'rare', previewToken: 'kuro_party', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'pack_sakura_chibi', name: enShopBase.pack_sakura_chibi.name, nameId: 'Paket Stiker Chibi Sakura', description: enShopBase.pack_sakura_chibi.description, descriptionId: 'Membuka stiker komentar Blossom & Encore.', category: 'sticker_pack', priceCoins: 130, rarity: 'epic', previewToken: 'sakura_chibi', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_STICKER_ITEMS,

  // Mascot Outfits for Kuro (Tako) - 115 Unique Costumes & Expressions
  ...MASCOT_SHOP_ITEMS,

  // Consumable Utility Items (1 base + 124 expanded = 125)
  { id: 'item_streak_freeze', name: enShopBase.item_streak_freeze.name, nameId: 'Kristal Pembeku Streak', description: enShopBase.item_streak_freeze.description, descriptionId: 'Melindungi streak check-in harian Anda jika terlewat 1 hari.', category: 'consumable', priceCoins: 45, rarity: 'rare', previewToken: 'streak_freeze', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_CONSUMABLE_ITEMS,
];

const CONSUMABLE_TIER_ROMANS: Record<string, { roman: string; powerPct: number }> = {
  drop: { roman: 'I', powerPct: 5 },
  ripple: { roman: 'II', powerPct: 10 },
  tide: { roman: 'III', powerPct: 15 },
  pulse: { roman: 'IV', powerPct: 20 },
  crest: { roman: 'V', powerPct: 25 },
  surge: { roman: 'VI', powerPct: 35 },
  prism: { roman: 'VII', powerPct: 45 },
  nova: { roman: 'VIII', powerPct: 60 },
  aurora: { roman: 'IX', powerPct: 80 },
  sovereign: { roman: 'X', powerPct: 100 },
};

export function getLocalizedLevelMeta(
  cfg: Pick<LevelConfig, 'level' | 'name' | 'nameId' | 'perks' | 'perksId'>,
  language?: Language | string | null
): { name: string; perks: string[] } {
  const norm = normalizeLanguage(language);
  const levels = getLocaleCatalogs(norm).gamificationLevels as Record<
    string,
    { name?: string; perks?: readonly string[] }
  >;
  const entry = levels?.[String(cfg.level)];
  return {
    name: entry?.name || cfg.name,
    perks: entry?.perks ? [...entry.perks] : [...cfg.perks],
  };
}

export function getLocalizedCheckinRewardLabel(
  reward: Pick<CheckInDayReward, 'day' | 'label' | 'labelId'>,
  language?: Language | string | null
): string {
  const norm = normalizeLanguage(language);
  const rewards = getLocaleCatalogs(norm).checkinRewards as Record<string, string>;
  return rewards?.[String(reward.day)] || reward.label;
}

export function getLocalizedSeasonalEventMeta(
  ev: Pick<SeasonalEventDoc, 'id' | 'title' | 'titleId' | 'description' | 'descriptionId' | 'badgeText'>,
  language?: Language | string | null
): { title: string; description: string; badgeText: string } {
  const norm = normalizeLanguage(language);
  const events = getLocaleCatalogs(norm).seasonalEvents as Record<
    string,
    { title?: string; description?: string; badgeText?: string }
  >;
  const entry = events?.[ev.id];
  return {
    title: entry?.title || ev.title,
    description: entry?.description || ev.description,
    badgeText: entry?.badgeText || ev.badgeText,
  };
}

export function getLocalizedMissionMeta(
  m: Pick<MissionDefinitionDoc, 'id' | 'title' | 'titleId' | 'description' | 'descriptionId'>,
  language?: Language | string | null
): { title: string; description: string } {
  const norm = normalizeLanguage(language);
  const missions = getLocaleCatalogs(norm).missions as Record<
    string,
    { title?: string; description?: string }
  >;
  const entry = missions?.[m.id];
  return {
    title: entry?.title || m.title,
    description: entry?.description || m.description,
  };
}

export function getLocalizedAchievementMeta(
  a: Pick<AchievementDoc, 'id' | 'title' | 'titleId' | 'description' | 'descriptionId'>,
  language?: Language | string | null
): { title: string; description: string } {
  const norm = normalizeLanguage(language);
  const achievements = getLocaleCatalogs(norm).achievements as Record<
    string,
    { title?: string; description?: string }
  >;
  const entry = achievements?.[a.id];
  return {
    title: entry?.title || a.title,
    description: entry?.description || a.description,
  };
}

export function getLocalizedShopItemMeta(
  item: Pick<ShopItemDoc, 'id' | 'name' | 'nameId' | 'description' | 'descriptionId' | 'category' | 'previewToken'>,
  language?: Language | string | null
): { name: string; description: string } {
  const norm = normalizeLanguage(language);

  const cats = getLocaleCatalogs(norm);
  const baseItems = cats.shopBaseItems as Record<
    string,
    { name?: string; description?: string }
  >;
  const baseEntry = baseItems?.[item.id];
  if (baseEntry?.name) {
    return {
      name: baseEntry.name,
      description: baseEntry.description || item.description,
    };
  }

  if (item.category === 'mascot_outfit' || item.id.startsWith('outfit_')) {
    const token = item.previewToken || item.id.replace(/^outfit_/, '');
    const costumes = cats.costumes as Record<string, { name?: string; description?: string }>;
    const costumeEntry = costumes?.[token];
    if (costumeEntry?.name) {
      return {
        name: costumeEntry.name,
        description: costumeEntry.description || item.description,
      };
    }
  }

  const frameStyle = EXPANDED_FRAME_STYLES[item.id];
  if (frameStyle) {
    const seriesMap = cats.frameSeries as Record<string, { name?: string; hue?: string }>;
    const craftMap = cats.frameCrafts as Record<string, { name?: string; desc?: string }>;
    const s = seriesMap?.[frameStyle.seriesSlug];
    const c = craftMap?.[frameStyle.craftSlug];
    if (s?.name && c?.name) {
      return {
        name: formatMessage(cats.frameItemNameTemplate, {
          seriesName: s.name,
          craftName: c.name,
        }),
        description: formatMessage(cats.frameItemDescTemplate, {
          craftDesc: c.desc || '',
          hue: s.hue || '',
        }),
      };
    }
  }

  const themeStyle = EXPANDED_THEME_STYLES[item.id];
  if (themeStyle) {
    const biomeMap = cats.themeBiomes as Record<string, { name?: string; region?: string }>;
    const moodMap = cats.themeMoods as Record<string, { name?: string; mood?: string }>;
    const b = biomeMap?.[themeStyle.biomeSlug];
    const m = moodMap?.[themeStyle.moodSlug];
    if (b?.name && m?.name) {
      return {
        name: formatMessage(cats.themeItemNameTemplate, {
          biomeName: b.name,
          moodName: m.name,
        }),
        description: formatMessage(cats.themeItemDescTemplate, {
          region: b.region || '',
          mood: m.mood || '',
        }),
      };
    }
  }

  const danmuStyle = EXPANDED_DANMAKU_STYLES[item.id];
  if (danmuStyle) {
    const famMap = cats.danmuFamilies as Record<string, { name?: string; phrase?: string }>;
    const trMap = cats.danmuTreatments as Record<string, { name?: string; desc?: string }>;
    const f = famMap?.[danmuStyle.familySlug];
    const tr = trMap?.[danmuStyle.treatmentSlug];
    if (f?.name && tr?.name) {
      return {
        name: formatMessage(cats.danmuItemNameTemplate, {
          famName: f.name,
          treatmentName: tr.name,
        }),
        description: formatMessage(cats.danmuItemDescTemplate, {
          treatmentDesc: tr.desc || '',
          famNameLower: f.name.toLowerCase(),
        }),
      };
    }
  }

  const stickerStyle = EXPANDED_STICKER_STYLES[item.id];
  if (stickerStyle) {
    const univMap = cats.stickerUniverses as Record<string, { name?: string }>;
    const edMap = cats.stickerEditions as Record<string, { name?: string; desc?: string }>;
    const u = univMap?.[stickerStyle.universeSlug];
    const ed = edMap?.[stickerStyle.editionSlug];
    if (u?.name && ed?.name) {
      return {
        name: formatMessage(cats.stickerItemNameTemplate, {
          univName: u.name,
          edName: ed.name,
        }),
        description: formatMessage(cats.stickerItemDescTemplate, {
          edDesc: ed.desc || '',
          univName: u.name,
        }),
      };
    }
  }

  const consStyle = EXPANDED_CONSUMABLE_STYLES[item.id];
  if (consStyle) {
    const famMap = cats.consumableFamilies as Record<string, { name?: string; effect?: string }>;
    const tierMap = cats.consumableTiers as Record<string, { name?: string; duration?: string }>;
    const f = famMap?.[consStyle.familySlug];
    const t = tierMap?.[consStyle.tierSlug];
    const meta = CONSUMABLE_TIER_ROMANS[consStyle.tierSlug];
    if (f?.name && t?.name && meta) {
      return {
        name: formatMessage(cats.consumableNameTemplate, {
          famName: f.name,
          tierName: t.name,
          roman: meta.roman,
        }),
        description: formatMessage(cats.consumableDescriptionTemplate, {
          effect: f.effect || '',
          powerPct: meta.powerPct,
          duration: t.duration || '',
        }),
      };
    }
  }

  return {
    name: item.name,
    description: item.description,
  };
}
