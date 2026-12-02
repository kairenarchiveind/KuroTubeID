import { CheckInDayReward } from './gamificationCatalogTypes';
import {
  AchievementDoc,
  GamificationLevelId,
  LevelConfig,
  MissionDefinitionDoc,
  SeasonalEventDoc,
  ShopItemDoc,
} from '../types';
import { MASCOT_SHOP_ITEMS } from '../components/mascot/costumeCatalog';
import { EXPANDED_FRAME_ITEMS, EXPANDED_THEME_ITEMS } from './shopFramesThemesCatalog';
import { EXPANDED_DANMAKU_ITEMS, EXPANDED_STICKER_ITEMS } from './shopDanmakuStickersCatalog';
import { EXPANDED_CONSUMABLE_ITEMS } from './shopConsumablesCatalog';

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
    name: 'Driftling',
    nameId: 'Pemula Samudra',
    minExp: 0,
    dailyCoinCap: 30,
    commentMaxChars: 150,
    unlockedDanmuColors: ['#ffffff', '#38bdf8'],
    unlockedDanmuStyles: ['classic'],
    perks: [
      'Up to 30 Virtual Coins/day earn cap',
      '2 Danmaku colors (White, Sky Blue)',
      '150-char comment limit',
    ],
    perksId: [
      'Batas harian 30 Koin Virtual/hari',
      '2 warna Danmaku (Putih, Biru Langit)',
      'Batas komentar 150 karakter',
    ],
  },
  {
    level: 1,
    name: 'Wavewalker',
    nameId: 'Penjelajah Ombak',
    minExp: 100,
    dailyCoinCap: 50,
    commentMaxChars: 300,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc'],
    unlockedDanmuStyles: ['classic'],
    perks: [
      '50 Virtual Coins/day earn cap',
      '3 Danmaku colors + 300-char comments',
      'Unlocks Avatar Frames in Kuro Shop',
    ],
    perksId: [
      'Batas harian 50 Koin Virtual/hari',
      '3 warna Danmaku + komentar 300 karakter',
      'Buka bingkai avatar di Toko Kuro',
    ],
  },
  {
    level: 2,
    name: 'Reef Scholar',
    nameId: 'Sarjana Karang',
    minExp: 350,
    dailyCoinCap: 80,
    commentMaxChars: 500,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399'],
    unlockedDanmuStyles: ['classic', 'neon_glow'],
    perks: [
      '80 Virtual Coins/day earn cap',
      '4 Danmaku colors + Neon Glow style',
      '500-char comment limit',
    ],
    perksId: [
      'Batas harian 80 Koin Virtual/hari',
      '4 warna Danmaku + gaya Neon Glow',
      'Batas komentar 500 karakter',
    ],
  },
  {
    level: 3,
    name: 'Deep Explorer',
    nameId: 'Penjelajah Palung',
    minExp: 800,
    dailyCoinCap: 120,
    commentMaxChars: 800,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro'],
    perks: [
      '120 Virtual Coins/day earn cap',
      '5 Danmaku colors + Pixel Retro style',
      '800-char comments & extra Mascot outfits',
    ],
    perksId: [
      'Batas harian 120 Koin Virtual/hari',
      '5 warna Danmaku + gaya Pixel Retro',
      'Komentar 800 karakter & kostum Kuro ekstra',
    ],
  },
  {
    level: 4,
    name: 'Abyssal Artisan',
    nameId: 'Maestro Abisal',
    minExp: 1600,
    dailyCoinCap: 175,
    commentMaxChars: 1200,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient'],
    perks: [
      '175 Virtual Coins/day earn cap',
      '6 Danmaku colors + Sakura Gradient style',
      '1,200-char comments + Prestige badge aura',
    ],
    perksId: [
      'Batas harian 175 Koin Virtual/hari',
      '6 warna Danmaku + gaya Sakura Gradient',
      'Komentar 1.200 karakter + aura lencana',
    ],
  },
  {
    level: 5,
    name: 'Luminary Maestro',
    nameId: 'Kurator Bintang',
    minExp: 3000,
    dailyCoinCap: 250,
    commentMaxChars: 1600,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6', '#c084fc'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient', 'gold_aurora'],
    perks: [
      '250 Virtual Coins/day earn cap',
      'All 7 Danmaku colors + Gold Aurora style',
      '1,600-char comments + All Kuro Shop tiers unlocked',
    ],
    perksId: [
      'Batas harian 250 Koin Virtual/hari',
      'Semua 7 warna Danmaku + gaya Gold Aurora',
      'Komentar 1.600 karakter + Semua tier Toko Kuro terbuka',
    ],
  },
  {
    level: 6,
    name: 'Ocean Sovereign',
    nameId: 'Penguasa Samudra',
    minExp: 5000,
    dailyCoinCap: 400,
    commentMaxChars: 2000,
    unlockedDanmuColors: ['#ffffff', '#38bdf8', '#7dd3fc', '#34d399', '#fbbf24', '#f472b6', '#c084fc'],
    unlockedDanmuStyles: ['classic', 'neon_glow', 'pixel_retro', 'sakura_gradient', 'gold_aurora'],
    perks: [
      'Maximum 400 Virtual Coins/day earn cap',
      'Sovereign Lv6 Crown Badge & 2,000-char comments',
      'Exclusive Crown Aurora mascot outfit eligibility',
    ],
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
  { day: 1, coins: 15, exp: 20, label: 'Day 1', labelId: 'Hari 1' },
  { day: 2, coins: 20, exp: 25, label: 'Day 2', labelId: 'Hari 2' },
  { day: 3, coins: 30, exp: 35, bonusItemId: 'item_streak_freeze', bonusQuantity: 1, label: 'Day 3 + Freeze', labelId: 'Hari 3 + Beku Streak' },
  { day: 4, coins: 35, exp: 40, label: 'Day 4', labelId: 'Hari 4' },
  { day: 5, coins: 45, exp: 50, label: 'Day 5', labelId: 'Hari 5' },
  { day: 6, coins: 55, exp: 65, label: 'Day 6', labelId: 'Hari 6' },
  { day: 7, coins: 90, exp: 100, bonusItemId: 'frame_ocean', bonusQuantity: 1, label: 'Day 7 Grand', labelId: 'Hari 7 Hadiah Besar' },
];

const NOW_ISO = '2026-11-01T00:00:00.000Z';

export const DEFAULT_SEASONAL_EVENTS: SeasonalEventDoc[] = [
  {
    id: 'evt_sakura_wave_2026',
    title: 'Kuro Matsuri: Sakura Wave',
    titleId: 'Kuro Matsuri: Gelombang Sakura',
    description: 'Celebrate the autumn anime premiere festival with seasonal missions and a limited Sakura Wave badge!',
    descriptionId: 'Rayakan festival anime musim gugur dengan misi spesial dan lencana terbatas Gelombang Sakura!',
    badgeText: 'LIMITED EVENT',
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
    title: 'Daily Harbor Check-In',
    titleId: 'Check-In Pelabuhan Harian',
    description: 'Complete your daily check-in streak once today.',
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
    title: 'Watch 3 Videos',
    titleId: 'Tonton 3 Video Berbeda',
    description: 'Watch 3 unique videos or Shorts today.',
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
    title: 'Leave a Thoughtful Comment',
    titleId: 'Tulis Komentar Komunitas',
    description: 'Post at least 1 comment on any video today.',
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
    title: 'Share a Video',
    titleId: 'Bagikan Video ke Teman',
    description: 'Share 1 video via chat or link today.',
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
    title: 'Weekly Binge Explorer',
    titleId: 'Maraton Mingguan 10 Video',
    description: 'Watch 10 videos during the current week.',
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
    title: 'Weekly Community Voice',
    titleId: 'Suara Komunitas Mingguan',
    description: 'Leave 5 comments across KuroTube this week.',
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
    title: 'Discover New Creators',
    titleId: 'Temukan 2 Kreator Baru',
    description: 'Follow 2 channels this week.',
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
    title: 'First Crew Ally',
    titleId: 'Sekutu Pertama',
    description: 'Follow your first KuroTube creator channel.',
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
    title: 'Creator Debut',
    titleId: 'Debut Kreator',
    description: 'Upload your first video or Short in Studio.',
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
    title: 'Matsuri Viewing Marathon',
    titleId: 'Maraton Festival Sakura Wave',
    description: 'Watch 5 videos during the Kuro Matsuri seasonal festival.',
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
  { id: 'ach_watch_1', code: 'watch_1', title: 'First Splash', titleId: 'Cipratan Pertama', description: 'Watch your first video.', descriptionId: 'Tonton video pertama Anda.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'play', conditionType: 'videos_watched', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_watch_10', code: 'watch_10', title: 'Anime Enthusiast', titleId: 'Penikmat Anime', description: 'Watch 10 videos total.', descriptionId: 'Tonton total 10 video.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'tv', conditionType: 'videos_watched', targetValue: 10, rewardExp: 35, rewardCoins: 25, enabled: true },
  { id: 'ach_watch_25', code: 'watch_25', title: 'Series Marathoner', titleId: 'Maraton Serial', description: 'Watch 25 videos total.', descriptionId: 'Tonton total 25 video.', category: 'watching', rarity: 'rare', difficulty: 'medium', iconKey: 'flame', conditionType: 'videos_watched', targetValue: 25, rewardExp: 70, rewardCoins: 50, enabled: true },
  { id: 'ach_watch_50', code: 'watch_50', title: 'Otaku Archivist', titleId: 'Arsiparis Otaku', description: 'Watch 50 videos total.', descriptionId: 'Tonton total 50 video.', category: 'watching', rarity: 'epic', difficulty: 'hard', iconKey: 'compass', conditionType: 'videos_watched', targetValue: 50, rewardExp: 140, rewardCoins: 90, enabled: true },
  { id: 'ach_min_30', code: 'min_30', title: 'Half-Hour Diver', titleId: 'Penyelam 30 Menit', description: 'Accumulate 30 minutes watched.', descriptionId: 'Kumpulkan 30 menit waktu tonton.', category: 'watching', rarity: 'common', difficulty: 'easy', iconKey: 'clock', conditionType: 'watch_minutes', targetValue: 30, rewardExp: 30, rewardCoins: 20, enabled: true },
  { id: 'ach_min_120', code: 'min_120', title: 'Deep Stream Voyager', titleId: 'Pelayar Samudra Dalam', description: 'Accumulate 120 minutes watched.', descriptionId: 'Kumpulkan 120 menit waktu tonton.', category: 'watching', rarity: 'epic', difficulty: 'hard', iconKey: 'anchor', conditionType: 'watch_minutes', targetValue: 120, rewardExp: 120, rewardCoins: 80, enabled: true },

  // Community (8)
  { id: 'ach_cmt_1', code: 'cmt_1', title: 'First Ripple', titleId: 'Riak Pertama', description: 'Post your first comment.', descriptionId: 'Kirim komentar pertama Anda.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'message', conditionType: 'comments_posted', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_cmt_10', code: 'cmt_10', title: 'Active Commentator', titleId: 'Komentator Aktif', description: 'Post 10 comments.', descriptionId: 'Kirim 10 komentar.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'message', conditionType: 'comments_posted', targetValue: 10, rewardExp: 50, rewardCoins: 35, enabled: true },
  { id: 'ach_cmt_30', code: 'cmt_30', title: 'Lorekeeper', titleId: 'Penjaga Lore', description: 'Post 30 comments.', descriptionId: 'Kirim 30 komentar.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'book', conditionType: 'comments_posted', targetValue: 30, rewardExp: 110, rewardCoins: 75, enabled: true },
  { id: 'ach_follow_1', code: 'follow_1', title: 'Crew Recruit', titleId: 'Rekrutan Kru', description: 'Follow 1 channel.', descriptionId: 'Ikuti 1 kanal kreator.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'users', conditionType: 'channels_followed', targetValue: 1, rewardExp: 20, rewardCoins: 15, enabled: true },
  { id: 'ach_follow_5', code: 'follow_5', title: 'Circle Supporter', titleId: 'Pendukung Komunitas', description: 'Follow 5 channels.', descriptionId: 'Ikuti 5 kanal kreator.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'heart', conditionType: 'channels_followed', targetValue: 5, rewardExp: 55, rewardCoins: 40, enabled: true },
  { id: 'ach_follow_12', code: 'follow_12', title: 'Patron of Creators', titleId: 'Pelindung Kreator', description: 'Follow 12 channels.', descriptionId: 'Ikuti 12 kanal kreator.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'shield', conditionType: 'channels_followed', targetValue: 12, rewardExp: 120, rewardCoins: 80, enabled: true },
  { id: 'ach_share_1', code: 'share_1', title: 'Signal Flare', titleId: 'Suar Sinyal', description: 'Share 1 video.', descriptionId: 'Bagikan 1 video.', category: 'community', rarity: 'common', difficulty: 'easy', iconKey: 'share', conditionType: 'videos_shared', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_share_10', code: 'share_10', title: 'Wave Broadcaster', titleId: 'Penyiar Gelombang', description: 'Share 10 videos.', descriptionId: 'Bagikan 10 video.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'radio', conditionType: 'videos_shared', targetValue: 10, rewardExp: 65, rewardCoins: 45, enabled: true },
  { id: 'ach_contrib_1', code: 'contrib_1', title: 'Voice & Verse Ally', titleId: 'Kontributor Sub/Dub Pertama', description: 'Have 1 community subtitle or dub approved.', descriptionId: 'Miliki 1 kontribusi subtitle atau dubbing yang disetujui kreator.', category: 'community', rarity: 'rare', difficulty: 'medium', iconKey: 'sparkles', conditionType: 'contributions_approved', targetValue: 1, rewardExp: 50, rewardCoins: 40, enabled: true },
  { id: 'ach_contrib_5', code: 'contrib_5', title: 'Master Localization Guild', titleId: 'Serikat Lokalisasi Utama', description: 'Have 5 community subtitles or dubs approved.', descriptionId: 'Miliki 5 kontribusi subtitle atau dubbing yang disetujui.', category: 'community', rarity: 'epic', difficulty: 'hard', iconKey: 'award', conditionType: 'contributions_approved', targetValue: 5, rewardExp: 180, rewardCoins: 140, enabled: true },

  // Creator (6)
  { id: 'ach_up_1', code: 'up_1', title: 'First Premiere', titleId: 'Tayang Perdana', description: 'Upload 1 video to Studio.', descriptionId: 'Unggah 1 video ke Studio.', category: 'creator', rarity: 'rare', difficulty: 'medium', iconKey: 'upload', conditionType: 'videos_uploaded', targetValue: 1, rewardExp: 80, rewardCoins: 50, enabled: true },
  { id: 'ach_up_5', code: 'up_5', title: 'Rising Director', titleId: 'Sutradara Muda', description: 'Upload 5 videos.', descriptionId: 'Unggah 5 video.', category: 'creator', rarity: 'epic', difficulty: 'hard', iconKey: 'film', conditionType: 'videos_uploaded', targetValue: 5, rewardExp: 180, rewardCoins: 120, enabled: true },
  { id: 'ach_up_15', code: 'up_15', title: 'Studio Legend', titleId: 'Legenda Studio', description: 'Upload 15 videos.', descriptionId: 'Unggah 15 video.', category: 'creator', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'videos_uploaded', targetValue: 15, rewardExp: 320, rewardCoins: 220, enabled: true },
  { id: 'ach_like_5', code: 'like_5', title: 'Spark of Applause', titleId: 'Tepuk Tangan Awal', description: 'Receive 5 likes on your videos.', descriptionId: 'Terima 5 suka pada video Anda.', category: 'creator', rarity: 'common', difficulty: 'easy', iconKey: 'thumbsup', conditionType: 'likes_received', targetValue: 5, rewardExp: 35, rewardCoins: 25, enabled: true },
  { id: 'ach_like_25', code: 'like_25', title: 'Crowd Favorite', titleId: 'Favorit Penonton', description: 'Receive 25 likes on your videos.', descriptionId: 'Terima 25 suka pada video Anda.', category: 'creator', rarity: 'rare', difficulty: 'medium', iconKey: 'star', conditionType: 'likes_received', targetValue: 25, rewardExp: 90, rewardCoins: 65, enabled: true },
  { id: 'ach_like_100', code: 'like_100', title: 'Acclaimed Auteur', titleId: 'Kreator Terpuji', description: 'Receive 100 likes on your videos.', descriptionId: 'Terima 100 suka pada video Anda.', category: 'creator', rarity: 'legendary', difficulty: 'legendary', iconKey: 'trophy', conditionType: 'likes_received', targetValue: 100, rewardExp: 250, rewardCoins: 180, enabled: true },

  // Streak & Levels (7)
  { id: 'ach_str_3', code: 'str_3', title: 'Steady Tide', titleId: 'Pasang Teratur', description: 'Reach a 3-day check-in streak.', descriptionId: 'Capai streak check-in 3 hari.', category: 'streak', rarity: 'common', difficulty: 'easy', iconKey: 'calendar', conditionType: 'streak_days', targetValue: 3, rewardExp: 30, rewardCoins: 20, enabled: true },
  { id: 'ach_str_7', code: 'str_7', title: 'Weekly Anchor', titleId: 'Jangkar Mingguan', description: 'Reach a 7-day check-in streak.', descriptionId: 'Capai streak check-in 7 hari.', category: 'streak', rarity: 'rare', difficulty: 'medium', iconKey: 'flame', conditionType: 'streak_days', targetValue: 7, rewardExp: 80, rewardCoins: 60, enabled: true },
  { id: 'ach_str_14', code: 'str_14', title: 'Unbroken Current', titleId: 'Arus Tak Terputus', description: 'Reach a 14-day check-in streak.', descriptionId: 'Capai streak check-in 14 hari.', category: 'streak', rarity: 'epic', difficulty: 'veryHard', iconKey: 'zap', conditionType: 'streak_days', targetValue: 14, rewardExp: 160, rewardCoins: 110, enabled: true },
  { id: 'ach_str_30', code: 'str_30', title: 'Eternal Voyager', titleId: 'Pelayar Abadi', description: 'Reach a 30-day check-in streak.', descriptionId: 'Capai streak check-in 30 hari.', category: 'streak', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'streak_days', targetValue: 30, rewardExp: 350, rewardCoins: 250, enabled: true },
  { id: 'ach_lvl_2', code: 'lvl_2', title: 'Reef Promotion', titleId: 'Promosi Karang', description: 'Reach Level 2 (Reef Scholar).', descriptionId: 'Capai Level 2 (Sarjana Karang).', category: 'streak', rarity: 'common', difficulty: 'easy', iconKey: 'award', conditionType: 'level', targetValue: 2, rewardExp: 0, rewardCoins: 30, enabled: true },
  { id: 'ach_lvl_4', code: 'lvl_4', title: 'Abyssal Ascension', titleId: 'Kenaikan Abisal', description: 'Reach Level 4 (Abyssal Artisan).', descriptionId: 'Capai Level 4 (Maestro Abisal).', category: 'streak', rarity: 'epic', difficulty: 'veryHard', iconKey: 'gem', conditionType: 'level', targetValue: 4, rewardExp: 0, rewardCoins: 75, enabled: true },
  { id: 'ach_lvl_6', code: 'lvl_6', title: 'Ocean Sovereign', titleId: 'Penguasa Samudra', description: 'Reach Maximum Level 6.', descriptionId: 'Capai Level Maksimum 6.', category: 'streak', rarity: 'legendary', difficulty: 'legendary', iconKey: 'crown', conditionType: 'level', targetValue: 6, rewardExp: 0, rewardCoins: 200, enabled: true },

  // Collector & Missions (6)
  { id: 'ach_mis_1', code: 'mis_1', title: 'Bounty Beginner', titleId: 'Pemburu Misi Pemula', description: 'Claim 1 mission reward.', descriptionId: 'Klaim 1 hadiah misi.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'check', conditionType: 'missions_claimed', targetValue: 1, rewardExp: 15, rewardCoins: 10, enabled: true },
  { id: 'ach_mis_10', code: 'mis_10', title: 'Taskmaster', titleId: 'Ahli Misi', description: 'Claim 10 mission rewards.', descriptionId: 'Klaim 10 hadiah misi.', category: 'collector', rarity: 'rare', difficulty: 'medium', iconKey: 'target', conditionType: 'missions_claimed', targetValue: 10, rewardExp: 75, rewardCoins: 55, enabled: true },
  { id: 'ach_coins_200', code: 'coins_200', title: 'Pearl Gatherer', titleId: 'Pengumpul Koin', description: 'Earn 200 lifetime Virtual Coins.', descriptionId: 'Kumpulkan 200 Koin Virtual sepanjang masa.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'coin', conditionType: 'coins_earned', targetValue: 200, rewardExp: 40, rewardCoins: 25, enabled: true },
  { id: 'ach_coins_1000', code: 'coins_1000', title: 'Sunken Vault', titleId: 'Brankas Samudra', description: 'Earn 1,000 lifetime Virtual Coins.', descriptionId: 'Kumpulkan 1.000 Koin Virtual sepanjang masa.', category: 'collector', rarity: 'epic', difficulty: 'veryHard', iconKey: 'coin', conditionType: 'coins_earned', targetValue: 1000, rewardExp: 140, rewardCoins: 100, enabled: true },
  { id: 'ach_cos_1', code: 'cos_1', title: 'First Cosmetic', titleId: 'Gaya Pertama', description: 'Own 1 cosmetic item from Kuro Shop.', descriptionId: 'Miliki 1 kosmetik dari Toko Kuro.', category: 'collector', rarity: 'common', difficulty: 'easy', iconKey: 'sparkles', conditionType: 'cosmetics_owned', targetValue: 1, rewardExp: 20, rewardCoins: 15, enabled: true },
  { id: 'ach_cos_5', code: 'cos_5', title: 'Kuro Fashionista', titleId: 'Kolektor Gaya Kuro', description: 'Own 5 cosmetic items.', descriptionId: 'Miliki 5 item kosmetik.', category: 'collector', rarity: 'rare', difficulty: 'medium', iconKey: 'palette', conditionType: 'cosmetics_owned', targetValue: 5, rewardExp: 85, rewardCoins: 60, enabled: true },

  // Seasonal (1+ limited)
  { id: 'ach_seasonal_sakura_wave', code: 'seasonal_sakura_wave', title: 'Sakura Wave Herald', titleId: 'Pembawa Gelombang Sakura', description: 'Limited badge earned during Kuro Matsuri: Sakura Wave.', descriptionId: 'Lencana terbatas acara Kuro Matsuri: Gelombang Sakura.', category: 'seasonal', rarity: 'limited', difficulty: 'veryHard', iconKey: 'flower', conditionType: 'seasonal_event', targetValue: 1, rewardExp: 100, rewardCoins: 80, seasonalEventId: 'evt_sakura_wave_2026', enabled: true },
];

export const DEFAULT_SHOP_ITEMS: ShopItemDoc[] = [
  // Avatar Frames (4 base + 101 expanded = 105)
  { id: 'frame_ocean', name: 'Tidal Cyan Frame', nameId: 'Bingkai Ombak Cyan', description: 'Glowing deep-sea cyan border for your avatar.', descriptionId: 'Bingkai avatar bercahaya biru samudra.', category: 'avatar_frame', priceCoins: 60, rarity: 'common', previewToken: 'from-cyan-400 via-sky-500 to-blue-500', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_sakura', name: 'Sakura Blossom Frame', nameId: 'Bingkai Kelopak Sakura', description: 'Soft sakura pink-indigo gradient avatar ring.', descriptionId: 'Bingkai gradasi merah muda sakura dan indigo.', category: 'avatar_frame', priceCoins: 120, rarity: 'rare', previewToken: 'from-pink-400 via-rose-400 to-purple-500', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_cyber_gold', name: 'Solar Sovereign Frame', nameId: 'Bingkai Emas Surya', description: 'Prestige golden cyber halo frame.', descriptionId: 'Bingkai halo emas siber prestisius.', category: 'avatar_frame', priceCoins: 240, rarity: 'epic', previewToken: 'from-amber-300 via-yellow-500 to-orange-500', minLevel: 3, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'frame_aurora', name: 'Aurora Matrix Frame', nameId: 'Bingkai Matriks Aurora', description: 'Emerald and electric cyan aurora shimmer.', descriptionId: 'Kilau aurora zamrud dan sian elektrik.', category: 'avatar_frame', priceCoins: 360, rarity: 'legendary', previewToken: 'from-emerald-300 via-cyan-400 to-violet-500', minLevel: 5, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_FRAME_ITEMS,

  // Profile Themes (3 base + 117 expanded = 120)
  { id: 'theme_obsidian', name: 'Obsidian Wave Theme', nameId: 'Tema Gelombang Obsidian', description: 'Crisp deep-blue accent backdrop on your profile.', descriptionId: 'Latar aksen biru laut dalam di kartu profil.', category: 'profile_theme', priceCoins: 80, rarity: 'common', previewToken: 'obsidian', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'theme_sakura_night', name: 'Sakura Nightfall Theme', nameId: 'Tema Malam Sakura', description: 'Cherry-blossom twilight card accent.', descriptionId: 'Aksen kartu malam kelopak sakura.', category: 'profile_theme', priceCoins: 160, rarity: 'rare', previewToken: 'sakura_night', minLevel: 2, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'theme_abyss_neon', name: 'Abyssal Neon Grid', nameId: 'Tema Grid Neon Abisal', description: 'Electric aqua-violet horizon glow.', descriptionId: 'Kilau horizon neon aqua dan ungu.', category: 'profile_theme', priceCoins: 260, rarity: 'epic', previewToken: 'abyss_neon', minLevel: 4, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_THEME_ITEMS,

  // Danmaku Styles (4 base + 101 expanded = 105)
  { id: 'danmu_neon_glow', name: 'Neon Glow Danmaku', nameId: 'Danmaku Cahaya Neon', description: 'Adds crisp cyber glow around your flying danmaku.', descriptionId: 'Tambahkan cahaya neon siber pada danmaku Anda.', category: 'danmaku_style', priceCoins: 75, rarity: 'common', previewToken: 'neon_glow', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_pixel_retro', name: 'Pixel Arcade Danmaku', nameId: 'Danmaku Arkade Piksel', description: 'Sharp retro arcade bordered danmaku style.', descriptionId: 'Gaya danmaku berbingkai arkade retro.', category: 'danmaku_style', priceCoins: 110, rarity: 'rare', previewToken: 'pixel_retro', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_sakura_gradient', name: 'Sakura Gradient Danmaku', nameId: 'Danmaku Gradasi Sakura', description: 'Two-tone pink-sky danmaku calligraphy.', descriptionId: 'Teks danmaku gradasi sakura-langit.', category: 'danmaku_style', priceCoins: 180, rarity: 'epic', previewToken: 'sakura_gradient', minLevel: 2, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'danmu_gold_aurora', name: 'Gold Aurora Danmaku', nameId: 'Danmaku Aurora Emas', description: 'Prestigious radiant gold danmaku style.', descriptionId: 'Gaya danmaku emas bersinar eksklusif.', category: 'danmaku_style', priceCoins: 280, rarity: 'legendary', previewToken: 'gold_aurora', minLevel: 4, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_DANMAKU_ITEMS,

  // Sticker Packs (2 base + 108 expanded = 110)
  { id: 'pack_kuro_party', name: 'Kuro Party Sticker Pack', nameId: 'Paket Stiker Pesta Kuro', description: 'Unlocks Party & Starlight comment stickers.', descriptionId: 'Membuka stiker komentar Pesta & Cahaya Bintang.', category: 'sticker_pack', priceCoins: 90, rarity: 'rare', previewToken: 'kuro_party', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: 'pack_sakura_chibi', name: 'Sakura Chibi Stickers', nameId: 'Paket Stiker Chibi Sakura', description: 'Unlocks Blossom & Encore comment stickers.', descriptionId: 'Membuka stiker komentar Blossom & Encore.', category: 'sticker_pack', priceCoins: 130, rarity: 'epic', previewToken: 'sakura_chibi', minLevel: 1, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_STICKER_ITEMS,

  // Mascot Outfits for Kuro (Tako) - 115 Unique Costumes & Expressions
  ...MASCOT_SHOP_ITEMS,

  // Consumable Utility Items (1 base + 124 expanded = 125)
  { id: 'item_streak_freeze', name: 'Streak Freeze Crystal', nameId: 'Kristal Pembeku Streak', description: 'Protects your daily check-in streak if you miss 1 day.', descriptionId: 'Melindungi streak check-in harian Anda jika terlewat 1 hari.', category: 'consumable', priceCoins: 45, rarity: 'rare', previewToken: 'streak_freeze', minLevel: 0, enabled: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  ...EXPANDED_CONSUMABLE_ITEMS,
];
