import { dataService, storageService } from './index';
import { COLLECTIONS, idbDeleteWhere, idbGetAll, idbPut } from './local/indexedDb';
import { eventBus } from './local/eventBus';
import { logger } from '../utils/logger';
import { lt, ltf } from '../i18n/langHelper';
import { enSeed } from '../i18n/locales/en';
import {
  generateDemoAudioWavBlob,
  generateDemoVttBlob,
  formatSecMMSS,
  yieldToMain,
} from './demoMediaGenerator';
import {
  ChannelDoc,
  ChapterDoc,
  DanmakuDoc,
  DemoSeedProgress,
  FeaturedBannerDoc,
  TrackDoc,
  VideoDoc,
  VideoQuality,
} from '../types';

export const DEMO_DELETED_STORAGE_KEY = 'kurotube_demo_deleted';
export const DEMO_VISUAL_VERSION_KEY = 'kurotube_demo_visual_v';
export const DEMO_VISUAL_VERSION = '8';
export const DEMO_MEDIA_VERSION = 8;

export function buildSearchKeywords(parts: (string | string[] | undefined)[]): string[] {
  const tokens = new Set<string>();
  const addText = (txt: string) => {
    const clean = txt
      .toLowerCase()
      .replace(/[^a-z0-9\s_-]/g, ' ')
      .trim();
    if (!clean) return;
    for (const word of clean.split(/\s+/)) {
      if (word.length >= 2) {
        tokens.add(word);
        if (word.length >= 3) tokens.add(word.slice(0, 3));
        if (word.length >= 4) tokens.add(word.slice(0, 4));
      }
    }
  };

  for (const p of parts) {
    if (!p) continue;
    if (Array.isArray(p)) p.forEach(addText);
    else addText(p);
  }
  return Array.from(tokens).slice(0, 64);
}

interface DemoChannelBlueprint {
  id: string;
  username: string;
  displayName: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  subscribersCount: number;
  verified: boolean;
}

const DEMO_CHANNELS: DemoChannelBlueprint[] = [
  {
    id: 'demo_ch_1',
    username: 'kagero.render',
    displayName: 'Kagero Renderworks',
    tagline: enSeed.services.demoChannelTaglines.demo_ch_1,
    bio: 'Kolektif animasi terbuka yang merilis film 3D, studi pencahayaan sinematik, dan karya Creative Commons berkualitas studio hingga 4K 60 FPS.',
    avatarUrl: './thumbnails/avatar_ch_1.jpg',
    bannerUrl: './thumbnails/ch_banner_1.jpg',
    subscribersCount: 142500,
    verified: true,
  },
  {
    id: 'demo_ch_2',
    username: 'hibiki.sound',
    displayName: 'Hibiki Soundcraft',
    tagline: enSeed.services.demoChannelTaglines.demo_ch_2,
    bio: 'Studio produksi musik visual independen yang menyajikan musik elektronik, synth klasik, dan pertunjukan audio Creative Commons.',
    avatarUrl: './thumbnails/avatar_ch_2.jpg',
    bannerUrl: './thumbnails/ch_banner_2.jpg',
    subscribersCount: 89300,
    verified: true,
  },
  {
    id: 'demo_ch_3',
    username: 'pelagic.polar',
    displayName: 'Pelagic & Polar',
    tagline: enSeed.services.demoChannelTaglines.demo_ch_3,
    bio: 'Ekspedisi sinematografi alam liar dari samudra hingga aurora kutub utara dan eksplorasi antariksa dalam arsip domain publik & CC-BY.',
    avatarUrl: './thumbnails/avatar_ch_3.jpg',
    bannerUrl: './thumbnails/ch_banner_3.jpg',
    subscribersCount: 64100,
    verified: true,
  },
  {
    id: 'demo_ch_4',
    username: 'vektor.optik',
    displayName: 'Vektor Optik Lab',
    tagline: enSeed.services.demoChannelTaglines.demo_ch_4,
    bio: 'Laboratorium uji kejernihan gerak 120–240 FPS, fraktal 4K 50 FPS, serta benchmark streaming multi-resolusi untuk pemutar video modern.',
    avatarUrl: './thumbnails/avatar_ch_4.jpg',
    bannerUrl: './thumbnails/ch_banner_4.jpg',
    subscribersCount: 51800,
    verified: true,
  },
  {
    id: 'demo_ch_5',
    username: 'sinemasenja',
    displayName: 'Sinema Senja Archive',
    tagline: enSeed.services.demoChannelTaglines.demo_ch_5,
    bio: 'Rumah kurasi film fiksi ilmiah terbuka 4K, panorama pegunungan Nusantara, serta perjalanan udara lintas kota di dunia.',
    avatarUrl: './thumbnails/avatar_ch_5.jpg',
    bannerUrl: './thumbnails/ch_banner_5.jpg',
    subscribersCount: 37400,
    verified: false,
  },
];

const DEMO_USERS_SEED = [
  {
    id: 'demo_usr_1',
    username: 'nadia.senpai',
    displayName: 'Nadia Kirana',
    email: 'demo1@demo.kurotube.local',
    avatarUrl: './thumbnails/avatar_u_1.jpg',
  },
  {
    id: 'demo_usr_2',
    username: 'bagas_arc',
    displayName: 'Bagas Prakoso',
    email: 'demo2@demo.kurotube.local',
    avatarUrl: './thumbnails/avatar_u_2.jpg',
  },
  {
    id: 'demo_usr_3',
    username: 'sinta.beats',
    displayName: 'Sinta Amara',
    email: 'demo3@demo.kurotube.local',
    avatarUrl: './thumbnails/avatar_u_3.jpg',
  },
  {
    id: 'demo_usr_4',
    username: 'dimas.render',
    displayName: 'Dimas Pratama',
    email: 'demo4@demo.kurotube.local',
    avatarUrl: './thumbnails/avatar_u_4.jpg',
  },
  {
    id: 'demo_usr_5',
    username: 'rara.matcha',
    displayName: 'Rara Ayumi',
    email: 'demo5@demo.kurotube.local',
    avatarUrl: './thumbnails/avatar_u_5.jpg',
  },
];

interface DemoResTrackSpec {
  quality: VideoQuality;
  label: string;
  srcUrl: string;
  format?: 'mp4' | 'webm';
  fps?: number;
}

interface DemoVideoSpec {
  id: string;
  channelIdx: number;
  title: string;
  description: string;
  zone: string;
  subCategory: string;
  category: string;
  durationSec: number;
  fps: number;
  sourceUrl: string;
  previewSourceUrl?: string;
  thumbPath: string;
  format?: 'mp4' | 'webm';
  primaryQuality: VideoQuality;
  extraResTracks?: DemoResTrackSpec[];
  tags: string[];
  viewsCount: number;
  likesCount: number;
  ageHours: number;
  hasDubbing?: boolean;
  hasSubtitles?: boolean;
  hasHdr?: boolean;
  isKidsSafe?: boolean;
  isMusic?: boolean;
}

const DEMO_VIDEOS_14: DemoVideoSpec[] = [
  {
    id: 'demo_vid_01',
    channelIdx: 0,
    title: 'Big Buck Bunny 4K 60fps — Film Animasi Open-Source Blender Foundation [CC-BY 3.0]',
    description:
      'Master asli Big Buck Bunny (4000×2250, 60 FPS) dari Blender Foundation di bawah lisensi Creative Commons Attribution 3.0. Dilengkapi opsi kualitas 360p hemat data serta dukungan subtitle.',
    zone: 'animasi',
    subCategory: 'animasi-3d',
    category: 'Animasi',
    durationSec: 635,
    fps: 60,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Big_Buck_Bunny_4K.webm',
    previewSourceUrl: 'https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4',
    thumbPath: './thumbnails/demo_vid_01.jpg',
    format: 'webm',
    primaryQuality: '4k',
    extraResTracks: [
      {
        quality: '360p',
        label: '360P Hemat Data (Archive.org)',
        srcUrl: 'https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4',
        format: 'mp4',
        fps: 24,
      },
    ],
    tags: ['4k', '60fps', 'big buck bunny', 'blender', 'animasi', 'cc-by'],
    viewsCount: 412800,
    likesCount: 36400,
    ageHours: 3,
    hasDubbing: true,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_02',
    channelIdx: 3,
    title: 'Uji Gerak Cepat 240 FPS & 120 FPS Asli — Ground Flip High-Speed Benchmark [CC-BY-SA]',
    description:
      'Sampel teknis high-frame-rate asli Wikimedia Commons (CC-BY-SA 4.0): tersedia stream 720p @ 240 FPS dan 1080p @ 120 FPS untuk memverifikasi kelancaran frame rate pemutar.',
    zone: 'teknologi',
    subCategory: 'review-gadget',
    category: 'Teknologi',
    durationSec: 9,
    fps: 240,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Ground_flip_%28720p_240fps%29.webm',
    previewSourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Ground_flip_%28720p_240fps%29.webm',
    thumbPath: './thumbnails/vid_fallback_3.jpg',
    format: 'webm',
    primaryQuality: '720p',
    extraResTracks: [
      {
        quality: '1080p',
        label: '1080P 120 FPS Stream',
        srcUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Ground_flip_%281080p_120fps%29.webm',
        format: 'webm',
        fps: 120,
      },
    ],
    tags: ['240fps', '120fps', 'motion test', 'fps test', 'slow motion', 'benchmark'],
    viewsCount: 289500,
    likesCount: 27100,
    ageHours: 5,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_03',
    channelIdx: 4,
    title: 'Hof, Bavaria Jerman — Panorama Udara 4K 60fps UHD [Wikimedia CC-BY 3.0]',
    description:
      'Rekaman udara resolusi 3840×2160 pada 60 FPS yang memperlihatkan lanskap kota bersejarah Hof di Bavaria dan jalur sungainya yang tenang.',
    zone: 'gaya-hidup',
    subCategory: 'travel',
    category: 'Gaya Hidup',
    durationSec: 1075,
    fps: 60,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/61/HOF%2C_Germany_%F0%9F%87%A9%F0%9F%87%AA_-_4K_60fps_%28UHD%29_01.webm',
    thumbPath: './thumbnails/demo_vid_03.jpg',
    format: 'webm',
    primaryQuality: '4k',
    tags: ['4k', '60fps', 'jerman', 'travel', 'udara', 'scenery'],
    viewsCount: 184200,
    likesCount: 15900,
    ageHours: 9,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_04',
    channelIdx: 0,
    title: 'Sintel — Petualangan Gadis & Bayi Naga [Film Penuh 1080p CC-BY Blender]',
    description:
      'Kisah fantasi penuh emosi tentang perjalanan Sintel melintasi dunia bersalju untuk menyelamatkan naga sahabatnya. Master 2048×872 24 FPS berlisensi CC-BY 3.0.',
    zone: 'anime',
    subCategory: 'anime-mv',
    category: 'Anime',
    durationSec: 888,
    fps: 24,
    sourceUrl: 'https://archive.org/download/Sintel/sintel-2048-surround.mp4',
    previewSourceUrl: 'https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4',
    thumbPath: './thumbnails/demo_vid_04.jpg',
    format: 'mp4',
    primaryQuality: '1080p',
    extraResTracks: [
      {
        quality: '360p',
        label: '360P Hemat Data',
        srcUrl: 'https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4',
        format: 'mp4',
        fps: 24,
      },
    ],
    tags: ['sintel', 'naga', 'fantasi', 'animasi', '1080p', 'cc-by'],
    viewsCount: 256400,
    likesCount: 22800,
    ageHours: 13,
    hasDubbing: true,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_05',
    channelIdx: 1,
    title: 'Hyperbubble — A Synthesizer for Christmas [Official MV HD CC-BY]',
    description:
      'Video musik synthpop retro penuh warna dengan instrumen synthesizer analog asli oleh band Hyperbubble (lisensi Creative Commons Attribution 3.0).',
    zone: 'musik',
    subCategory: 'synth-elektronik',
    category: 'Musik',
    durationSec: 119,
    fps: 24,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Hyperbubble_-_A_Synthesizer_for_Christmas.webm',
    thumbPath: './thumbnails/demo_vid_05.jpg',
    format: 'webm',
    primaryQuality: '720p',
    tags: ['musik', 'mv', 'synthesizer', 'elektronik', 'cc-by'],
    viewsCount: 162900,
    likesCount: 14700,
    ageHours: 18,
    hasSubtitles: true,
    isMusic: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_06',
    channelIdx: 0,
    title: 'Spring — Blender Open Movie Sinematik Hutan Kabut [1080p CC-BY 4.0]',
    description:
      'Karya puitis sutradara Andy Goralczyk dari Blender Animation Studio tentang gadis gembala dan anjingnya menghadapi roh kuno musim semi.',
    zone: 'animasi',
    subCategory: 'animasi-3d',
    category: 'Animasi',
    durationSec: 464,
    fps: 24,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Spring_-_Blender_Open_Movie.webm',
    thumbPath: './thumbnails/demo_vid_06.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['spring', 'blender', 'animasi 3d', 'open movie', 'cc-by'],
    viewsCount: 198300,
    likesCount: 18900,
    ageHours: 22,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_07',
    channelIdx: 4,
    title: 'SINGULARITY — Film Sci-Fi 4K UHD Blender Open Movie [CC-BY 4.0]',
    description:
      'Film fiksi ilmiah beresolusi 3840×1608 (4K Cinema) yang mengeksplorasi kesadaran buatan dan pencahayaan futuristik berkualitas tinggi.',
    zone: 'film',
    subCategory: 'film-pendek',
    category: 'Film',
    durationSec: 391,
    fps: 24,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/SINGULARITY_-_Blender_Open_Movie-full_movie.webm',
    thumbPath: './thumbnails/demo_vid_07.jpg',
    format: 'webm',
    primaryQuality: '4k',
    tags: ['4k', 'sci-fi', 'film pendek', 'blender', 'singularity'],
    viewsCount: 174600,
    likesCount: 16200,
    ageHours: 27,
    hasSubtitles: true,
    isKidsSafe: false,
  },
  {
    id: 'demo_vid_08',
    channelIdx: 3,
    title: 'A Sight Into Infinity — Uji Ketajaman Fraktal 4K UHD 50 FPS [Public Domain]',
    description:
      'Visualisasi matematika fraktal Menger sponge resolusi asli 3840×2160 pada 50 FPS untuk menguji kompresi tekstur halus dan rendering layar 4K.',
    zone: 'teknologi',
    subCategory: 'uiux-kreatif',
    category: 'Teknologi',
    durationSec: 140,
    fps: 50,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/%284K_UHD_50_FPS%29_A_sight_into_infinity_-_a_rhomb_Menger_trip.webm',
    thumbPath: './thumbnails/demo_vid_08.jpg',
    format: 'webm',
    primaryQuality: '4k',
    tags: ['4k', '50fps', 'fraktal', 'quality test', 'benchmark', 'public domain'],
    viewsCount: 145200,
    likesCount: 13100,
    ageHours: 34,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_09',
    channelIdx: 2,
    title: 'Satwa Liar Dunia 4K 60fps — Dokumenter Alam Ultra HD [CC-BY 3.0]',
    description:
      'Tayangan satwa liar resolusi 3840×2160 pada 60 FPS sejati menampilkan gerakan detail burung pemangsa, kanguru, dan ekosistem alami.',
    zone: 'hewan',
    subCategory: 'edukasi-satwa',
    category: 'Hewan',
    durationSec: 198,
    fps: 60,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/59/%284k%29_Wild_Animal_-_Ultra_HD_Video_TV_60fps_%282160p%29.webm',
    thumbPath: './thumbnails/demo_vid_09.jpg',
    format: 'webm',
    primaryQuality: '4k',
    tags: ['4k', '60fps', 'hewan', 'alam liar', 'dokumenter', 'cc-by'],
    viewsCount: 228900,
    likesCount: 20400,
    ageHours: 41,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_10',
    channelIdx: 4,
    title: 'Menatap Tebing Pegunungan Dieng — Sinematografi Alam Nusantara [1080p CC-BY 4.0]',
    description:
      'Pemandangan asli dataran tinggi Dieng, Jawa Tengah dengan kabut pegunungan dan panorama tebing dalam resolusi Full HD 1080p.',
    zone: 'gaya-hidup',
    subCategory: 'travel',
    category: 'Gaya Hidup',
    durationSec: 122,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Looking_Over_a_Cliff_in_the_Dieng_Mountains.webm',
    thumbPath: './thumbnails/demo_vid_10.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['dieng', 'indonesia', 'pegunungan', 'travel', '1080p'],
    viewsCount: 131700,
    likesCount: 11800,
    ageHours: 49,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_11',
    channelIdx: 2,
    title: 'Tur Permukaan Bulan NASA — Eksplorasi Kawah & Topografi Lunar [1080p Public Domain]',
    description:
      'Visualisasi ilmiah NASA Goddard Space Flight Center berdasar data satelit Lunar Reconnaissance Orbiter dalam format Full HD 1080p 30 FPS.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 297,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Tour_of_the_Moon_in_4K.webm',
    thumbPath: './thumbnails/demo_vid_11.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['nasa', 'bulan', 'antariksa', 'sains', '1080p', 'public domain'],
    viewsCount: 169400,
    likesCount: 15100,
    ageHours: 58,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_12',
    channelIdx: 2,
    title: 'Pesona Bawah Laut & Paus Samudra — Video Pemandangan Alam Asli [Public Domain]',
    description:
      'Rekaman alam bawah laut asli menampilkan gerombolan paus dan biota samudra dengan audio ombak alami dari arsip publik Video.js.',
    zone: 'hewan',
    subCategory: 'biota-laut',
    category: 'Hewan',
    durationSec: 47,
    fps: 24,
    sourceUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    thumbPath: './thumbnails/demo_vid_12.jpg',
    format: 'mp4',
    primaryQuality: '360p',
    tags: ['laut', 'paus', 'samudra', 'hewan', 'public domain'],
    viewsCount: 204600,
    likesCount: 17900,
    ageHours: 67,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_13',
    channelIdx: 2,
    title: 'Aurora Borealis Time-Lapse — Cahaya Hijau Langit Kutub Utara [1080p CC-BY 3.0]',
    description:
      'Rekaman time-lapse Full HD 1080p menampakkan tarian Aurora Borealis di langit malam Kutub Utara, tersedia bebas di Wikimedia Commons.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 128,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Aurora_borealis_timelapse.webm',
    thumbPath: './thumbnails/demo_vid_13.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['aurora', 'time-lapse', 'langit malam', 'sains', '1080p', 'cc-by'],
    viewsCount: 241800,
    likesCount: 21500,
    ageHours: 76,
    hasSubtitles: true,
    isKidsSafe: true,
  },
  {
    id: 'demo_vid_14',
    channelIdx: 0,
    title: 'Caminandes 3: Llamigos — Animasi Komedi Pendek Blender Institute [1080p CC-BY]',
    description:
      'Petualangan lucu Koro si llama menghadapi penguin menggemaskan di pegunungan bersalju Patagonia. Film animasi pendek resmi 1080p 24 FPS.',
    zone: 'animasi',
    subCategory: 'indie-short',
    category: 'Animasi',
    durationSec: 150,
    fps: 24,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm',
    thumbPath: './thumbnails/demo_vid_14.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['caminandes', 'animasi', 'komedi', 'blender', '1080p', 'cc-by'],
    viewsCount: 154300,
    likesCount: 14200,
    ageHours: 88,
    hasSubtitles: true,
    isKidsSafe: true,
  },
];

const DEMO_SHORTS_12: DemoVideoSpec[] = [
  {
    id: 'demo_short_01',
    channelIdx: 3,
    title: 'Uji Frame Rate Asli 240 FPS — Ground Flip High-Speed',
    description: 'Aliran video WebM asli 720p @ 240 FPS dari Wikimedia Commons (CC-BY-SA 4.0) untuk pengujian motion clarity.',
    zone: 'teknologi',
    subCategory: 'review-gadget',
    category: 'Teknologi',
    durationSec: 9,
    fps: 240,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Ground_flip_%28720p_240fps%29.webm',
    thumbPath: './thumbnails/demo_short_01.jpg',
    format: 'webm',
    primaryQuality: '720p',
    tags: ['shorts', '240fps', 'fps', 'benchmark'],
    viewsCount: 194200,
    likesCount: 23400,
    ageHours: 2,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_02',
    channelIdx: 3,
    title: 'Uji Frame Rate 120 FPS 1080p — Smooth Motion Showcase',
    description: 'Varian Full HD 1080p @ 120 FPS dari uji gerakan cepat Wikimedia Commons (CC-BY-SA 4.0).',
    zone: 'teknologi',
    subCategory: 'review-gadget',
    category: 'Teknologi',
    durationSec: 6,
    fps: 120,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Ground_flip_%281080p_120fps%29.webm',
    thumbPath: './thumbnails/demo_short_02.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', '120fps', '1080p', 'motion'],
    viewsCount: 168400,
    likesCount: 19100,
    ageHours: 4,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_03',
    channelIdx: 2,
    title: 'Sambaran Petir Direkam 240fps Slow-Mo di Finlandia',
    description: 'Rekaman sambaran petir vertikal 1080×1920 hasil tangkapan kamera berkecepatan tinggi 240fps di Muurame, Finlandia.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 8,
    fps: 29,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Lightning_strikes_in_slow_motion_%28240fps%29_in_Muurame%2C_Finland.webm',
    thumbPath: './thumbnails/demo_short_03.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'petir', 'slowmo', 'alam'],
    viewsCount: 245100,
    likesCount: 29800,
    ageHours: 6,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_04',
    channelIdx: 2,
    title: 'NASA Data Sains: Rekor Suhu Bumi 2024 [1080p Portrait Public Domain]',
    description: 'Visualisasi ilmiah NASA Scientific Visualization Studio dalam format vertikal 1080×1920.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 57,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/99/2024_is_the_Warmest_Year_on_Record_%28SVS14743_-_warmestYearEver_2024_Portrait_1080x1920_v1%29.webm',
    thumbPath: './thumbnails/demo_short_04.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'nasa', 'iklim', 'sains'],
    viewsCount: 152300,
    likesCount: 16400,
    ageHours: 9,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_05',
    channelIdx: 3,
    title: 'Integrasi Antena Teleskop Luar Angkasa Roman NASA [1080p Portrait]',
    description: 'Rekaman rekayasa ruang angkasa NASA menunjukkan perakitan antena penguatan tinggi teleskop Roman.',
    zone: 'teknologi',
    subCategory: 'coding-ai',
    category: 'Teknologi',
    durationSec: 53,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Roman_High-Gain_Antenna_Dish_Integration_%28SVS14409_-_HGA_Integration_1080x1920%29.webm',
    thumbPath: './thumbnails/demo_short_05.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'nasa', 'teleskop', 'teknologi'],
    viewsCount: 138700,
    likesCount: 14900,
    ageHours: 12,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_06',
    channelIdx: 2,
    title: 'Misi Udara NASA Memantau Kebakaran Hutan',
    description: 'Cuplikan vertikal resmi NASA menjelaskan riset atmosfer di atas wilayah kebakaran hutan.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 46,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/NASA_Flew_Over_a_Fire_%E2%80%94_to_Better_Understand_Future_Ones_%28SVS14746_-_firex_Vertical_1080x1920_v2%29.webm',
    thumbPath: './thumbnails/demo_short_06.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'nasa', 'ekologi', 'sains'],
    viewsCount: 124900,
    likesCount: 13200,
    ageHours: 16,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_07',
    channelIdx: 2,
    title: 'Peta Emisi Karbon Global 2015–2022 Dalam 13 Detik',
    description: 'Animasi data emisi CO2 atmosfer global berformat vertikal 1080×1920 dari NASA SVS.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 13,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/National_Carbon_Dioxide_%28CO%E2%82%82%29_budgets_1-4%E2%80%89%282015-2022%29_%28SVS5448_-_co2_country_budgets_DARK_1080x1920%29.webm',
    thumbPath: './thumbnails/demo_short_07.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'data', 'nasa', 'bumi'],
    viewsCount: 112600,
    likesCount: 11800,
    ageHours: 20,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_08',
    channelIdx: 3,
    title: 'Simulasi Pantulan & Pembiasan Sinyal Radio',
    description: 'Animasi ilmiah 1080×1920 memperlihatkan perilaku pantulan gelombang radio pada permukaan planet.',
    zone: 'teknologi',
    subCategory: 'coding-ai',
    category: 'Teknologi',
    durationSec: 5,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Radio_Signal_Reflection_%26_Refraction_%28SVS14608_-_reflection_1080x1920_p30%29.webm',
    thumbPath: './thumbnails/demo_short_08.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'radio', 'fisika', 'animasi'],
    viewsCount: 98400,
    likesCount: 10500,
    ageHours: 25,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_09',
    channelIdx: 2,
    title: 'Jenis Spektrum Cahaya Astrofisika — Penjelasan Singkat NASA',
    description: 'Video vertikal 1080×1920 membahas perbedaan spektrum emisi dan absorpsi bintang.',
    zone: 'pengetahuan',
    subCategory: 'sains-antariksa',
    category: 'Pengetahuan',
    durationSec: 59,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Astrophysics_Explainer_Vertical_Video_%28SVS14801_-_Types_of_Spectra_-_Vertical_CAPTIONS%29.webm',
    thumbPath: './thumbnails/demo_short_09.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'astrofisika', 'spektrum', 'nasa'],
    viewsCount: 141200,
    likesCount: 15800,
    ageHours: 30,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_10',
    channelIdx: 3,
    title: 'Turbin Angin Sumbu Vertikal Berputar Stabil',
    description: 'Video vertikal 1080p memperlihatkan desain turbin angin hemat ruang di kampus Hartnell College.',
    zone: 'teknologi',
    subCategory: 'uiux-kreatif',
    category: 'Teknologi',
    durationSec: 8,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Vertical-axis_wind_turbine_at_Hartnell_College_Alisal_Campus.gk.webm',
    thumbPath: './thumbnails/demo_short_10.jpg',
    format: 'webm',
    primaryQuality: '1080p',
    tags: ['shorts', 'energi', 'turbin', 'cc-by-sa'],
    viewsCount: 87300,
    likesCount: 9200,
    ageHours: 36,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_11',
    channelIdx: 4,
    title: 'Menanak Nasi di Atas Kompor Gas — Klip Kuliner Harian',
    description: 'Rekaman memasak nasi tradisional dari arsip terbuka Wikimedia Commons.',
    zone: 'kuliner',
    subCategory: 'resep-rumahan',
    category: 'Kuliner',
    durationSec: 7,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Rice_Cooking_on_a_gas_stove.webm',
    thumbPath: './thumbnails/demo_short_11.jpg',
    format: 'webm',
    primaryQuality: '360p',
    tags: ['shorts', 'kuliner', 'nasi', 'masak'],
    viewsCount: 74600,
    likesCount: 7800,
    ageHours: 42,
    isKidsSafe: true,
  },
  {
    id: 'demo_short_12',
    channelIdx: 2,
    title: 'Tarian Flaminggo Greater di Laguna Spanyol 4K',
    description: 'Tarian kawin koloni burung flamingo dalam resolusi 4K (CC-BY-SA) karya Giles Laurent.',
    zone: 'tari',
    subCategory: 'freestyle',
    category: 'Tari',
    durationSec: 24,
    fps: 30,
    sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/45/045_Greater_flamingos_courtship_display_and_dance_at_the_Fuente_de_Piedra_Lagoon_Natural_Reserve_in_M%C3%A1laga_Spain_Video_by_Giles_Laurent.webm',
    thumbPath: './thumbnails/demo_short_12.jpg',
    format: 'webm',
    primaryQuality: '4k',
    tags: ['shorts', '4k', 'flamingo', 'alam', 'tari'],
    viewsCount: 189400,
    likesCount: 21300,
    ageHours: 48,
    isKidsSafe: true,
  },
];

export interface DemoStatusSummary {
  hasDemoData: boolean;
  demoVideosCount: number;
  demoShortsCount: number;
  demoChannelsCount: number;
  demoUsersCount: number;
  demoStorageFilesCount: number;
  demoStorageBytes: number;
  outdatedDemoVideosCount: number;
}

export async function getDemoStatus(): Promise<DemoStatusSummary> {
  const [videos, channels, users, blobs] = await Promise.all([
    idbGetAll<VideoDoc>('videos'),
    idbGetAll<ChannelDoc>('channels'),
    idbGetAll<any>('users'),
    storageService.listBlobsByPrefix ? storageService.listBlobsByPrefix('/demo/') : Promise.resolve([]),
  ]);

  const demoVids = videos.filter((v) => v?.isDemo === true);
  const demoVideosCount = demoVids.filter((v) => v.type !== 'short').length;
  const demoShortsCount = demoVids.filter((v) => v.type === 'short').length;
  const outdatedDemoVideosCount = demoVids.filter(
    (v) => (v.demoVersion || 1) < DEMO_MEDIA_VERSION
  ).length;
  const demoChannelsCount = channels.filter((c) => c?.isDemo === true).length;
  const demoUsersCount = users.filter((u) => u?.isDemo === true).length;
  const demoStorageBytes = blobs.reduce((acc, b) => acc + (b.size || 0), 0);

  return {
    hasDemoData: demoVids.length > 0 || demoChannelsCount > 0 || blobs.length > 0,
    demoVideosCount,
    demoShortsCount,
    demoChannelsCount,
    demoUsersCount,
    demoStorageFilesCount: blobs.length,
    demoStorageBytes,
    outdatedDemoVideosCount,
  };
}

/**
 * Deletes all demo documents (`isDemo: true`) from every collection and cleans up all `/demo/` files in Storage.
 */
export async function deleteAllDemoData(
  onProgress?: (progress: DemoSeedProgress) => void
): Promise<{ deletedDocs: number; deletedFiles: number }> {
  const excludedStores = new Set<string>([
    'app_config',
    'blobs',
    'upload_chunks',
    'user_settings',
    'mfa_credentials',
    'private_vault',
    'api_keys',
    'webhooks',
    'feedback',
    'sessions',
    'dev_mailbox',
    'security_audit_logs',
  ]);
  const docCollections: string[] = Array.from(
    new Set<string>([
      'videos',
      'channels',
      'users',
      'tracks',
      'chapters',
      'comments',
      'danmaku',
      'reactions',
      'featured_banners',
      'playlists',
      'subscriptions',
      'notifications',
      ...COLLECTIONS.filter((c) => !excludedStores.has(c)),
    ])
  );

  let deletedDocs = 0;
  for (let i = 0; i < docCollections.length; i++) {
    const col = docCollections[i];
    onProgress?.({
      phase: 'deleting',
      current: i + 1,
      total: docCollections.length + 1,
      percent: Math.round(((i + 1) / (docCollections.length + 1)) * 90),
      message: ltf(enSeed.demoSeed.deletingProgress, `Menghapus dokumen demo di ${col}...`, {
        collection: col,
      }),
    });
    const removed = await idbDeleteWhere<any>(col, (d) => d?.isDemo === true, 'id');
    deletedDocs += removed;
    await yieldToMain();
  }

  onProgress?.({
    phase: 'deleting',
    current: docCollections.length + 1,
    total: docCollections.length + 1,
    percent: 95,
    message: lt(enSeed.demoSeed.deletingMediaProgress, 'Menghapus file media di folder Storage /demo/...'),
  });

  const deletedFiles = storageService.deleteBlobsByPrefix
    ? await storageService.deleteBlobsByPrefix('/demo/')
    : 0;

  try {
    localStorage.setItem(DEMO_DELETED_STORAGE_KEY, '1');
    localStorage.removeItem(DEMO_VISUAL_VERSION_KEY);
  } catch {}

  await idbPut('app_config', { id: 'global', showDemoBadge: true, updatedAt: new Date().toISOString() });
  eventBus.emit({ collection: 'videos', action: 'delete', docId: '*', doc: null });
  eventBus.emit({ collection: 'featured_banners', action: 'delete', docId: '*', doc: null });
  eventBus.emit({ collection: 'channels', action: 'delete', docId: '*', doc: null });
  eventBus.emit({ collection: 'app_config', action: 'update', docId: 'global', doc: null });

  onProgress?.({
    phase: 'done',
    current: docCollections.length + 1,
    total: docCollections.length + 1,
    percent: 100,
    message: ltf(
      enSeed.demoSeed.deletingDone,
      `Selesai! ${deletedDocs} dokumen dan ${deletedFiles} file /demo/ dihapus.`,
      { deletedDocs, deletedFiles }
    ),
  });

  return { deletedDocs, deletedFiles };
}

let starterSeedPromise: Promise<void> | null = null;

function buildVideoTrackDocs(
  spec: DemoVideoSpec,
  nowIso: string
): { trackDocs: TrackDoc[]; qualities: VideoQuality[]; maxQuality: VideoQuality; maxFps: number } {
  const primaryQ: VideoQuality = spec.primaryQuality || '720p';
  const primaryFmt: 'mp4' | 'webm' = spec.format || 'webm';

  const trackDocs: TrackDoc[] = [
    {
      id: `${spec.id}_trk_v_${primaryQ}`,
      videoId: spec.id,
      type: 'video',
      language: 'id',
      label: `${primaryQ.toUpperCase()} Original (${spec.fps} FPS)`,
      quality: primaryQ,
      fps: spec.fps,
      srcUrl: spec.sourceUrl,
      isDefault: true,
      format: primaryFmt,
      isDemo: true,
      createdAt: nowIso,
    },
  ];

  const qualitySet = new Set<VideoQuality>([primaryQ]);
  let maxFps = spec.fps;

  if (Array.isArray(spec.extraResTracks)) {
    for (const extra of spec.extraResTracks) {
      qualitySet.add(extra.quality);
      if (extra.fps && extra.fps > maxFps) maxFps = extra.fps;
      trackDocs.push({
        id: `${spec.id}_trk_v_${extra.quality}`,
        videoId: spec.id,
        type: 'video',
        language: 'id',
        label: extra.label,
        quality: extra.quality,
        fps: extra.fps ?? spec.fps,
        srcUrl: extra.srcUrl,
        isDefault: false,
        format: extra.format || 'mp4',
        isDemo: true,
        createdAt: nowIso,
      });
    }
  }

  const order: VideoQuality[] = [
    '144p',
    '240p',
    '360p',
    '480p',
    '540p',
    '720p',
    '768p',
    '1080p',
    '1440p',
    '2160p',
    '4k',
    '4230p',
  ];
  const qualities = order.filter((q) => qualitySet.has(q));
  const descending: VideoQuality[] = [
    '4230p',
    '4k',
    '2160p',
    '1440p',
    '1080p',
    '768p',
    '720p',
    '540p',
    '480p',
    '360p',
    '240p',
    '144p',
  ];
  const maxQuality: VideoQuality = descending.find((q) => qualities.includes(q)) || '360p';

  return { trackDocs, qualities, maxQuality, maxFps };
}

function buildFeaturedBanners(nowIso: string): FeaturedBannerDoc[] {
  return [
    {
      id: 'demo_banner_1',
      title: lt(enSeed.demoSeed.banners.b1Title, 'Big Buck Bunny 4K 60fps — Open Movie CC-BY'),
      subtitle: lt(enSeed.demoSeed.banners.b1Subtitle, 'Tonton animasi 3D Blender Foundation dalam resolusi Ultra HD 4K 60 FPS atau 360p hemat data.'),
      imageUrl: './thumbnails/banner_1.jpg',
      badgeText: '4K • 60 FPS',
      targetUrl: '/watch/demo_vid_01',
      videoId: 'demo_vid_01',
      order: 1,
      enabled: true,
      isDemo: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'demo_banner_2',
      title: lt(enSeed.demoSeed.banners.b2Title, 'Zona Musik: Hyperbubble Synth MV & Pertunjukan CC-BY'),
      subtitle: lt(enSeed.demoSeed.banners.b2Subtitle, 'Nikmati video musik synthesizer analog resmi berlisensi Creative Commons dengan audio jernih.'),
      imageUrl: './thumbnails/banner_2.jpg',
      badgeText: 'MUSIC VIDEO (MV)',
      targetUrl: '/watch/demo_vid_05',
      videoId: 'demo_vid_05',
      order: 2,
      enabled: true,
      isDemo: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'demo_banner_3',
      title: lt(enSeed.demoSeed.banners.b3Title, 'Lab Uji 240 FPS & Pemandangan Alam 4K Dunia'),
      subtitle: lt(enSeed.demoSeed.banners.b3Subtitle, 'Uji pemutar dengan stream 240 FPS asli, fraktal 4K 50 FPS, serta Aurora Borealis Full HD.'),
      imageUrl: './thumbnails/banner_3.jpg',
      badgeText: '240 FPS & 4K',
      targetUrl: '/watch/demo_vid_02',
      videoId: 'demo_vid_02',
      order: 3,
      enabled: true,
      isDemo: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
}

async function seedSingleDemoVideo(
  spec: DemoVideoSpec,
  index: number,
  isShort: boolean,
  channelMap: Map<string, ChannelDoc>,
  now: number,
  nowIso: string
): Promise<VideoDoc> {
  const ch = channelMap.get(DEMO_CHANNELS[spec.channelIdx].id)!;
  const actualDur = Math.max(1, spec.durationSec);
  const { trackDocs: resTracks, qualities, maxQuality, maxFps } = buildVideoTrackDocs(spec, nowIso);
  const storagePaths: string[] = [];
  const trackDocs: TrackDoc[] = [...resTracks];

  if (!isShort && spec.hasDubbing && typeof document !== 'undefined') {
    const dubDur = Math.min(8, actualDur);
    const idWav = generateDemoAudioWavBlob(index + 1, 'id', dubDur);
    const enWav = generateDemoAudioWavBlob(index + 5, 'en', dubDur);
    const idPath = `/demo/audio/${spec.id}_id.wav`;
    const enPath = `/demo/audio/${spec.id}_en.wav`;
    const [idUp, enUp] = await Promise.all([
      storageService.uploadBlob(idPath, idWav),
      storageService.uploadBlob(enPath, enWav),
    ]);
    storagePaths.push(idPath, enPath);
    trackDocs.push(
      {
        id: `${spec.id}_trk_a_id`,
        videoId: spec.id,
        type: 'audio',
        language: 'id',
        label: 'Dubbing Indonesia (demo)',
        srcUrl: idUp.downloadUrl,
        isDefault: false,
        format: 'wav',
        isDemo: true,
        storagePath: idPath,
        createdAt: nowIso,
      },
      {
        id: `${spec.id}_trk_a_en`,
        videoId: spec.id,
        type: 'audio',
        language: 'en',
        label: 'English (demo)',
        srcUrl: enUp.downloadUrl,
        isDefault: false,
        format: 'wav',
        isDemo: true,
        storagePath: enPath,
        createdAt: nowIso,
      }
    );
  }

  if (!isShort && spec.hasSubtitles && typeof document !== 'undefined') {
    const vttId = generateDemoVttBlob(spec.title, actualDur, 'id', spec.description);
    const vttEn = generateDemoVttBlob(spec.title, actualDur, 'en', spec.description);
    const vttIdPath = `/demo/subtitles/${spec.id}_id.vtt`;
    const vttEnPath = `/demo/subtitles/${spec.id}_en.vtt`;
    const [vttIdUp, vttEnUp] = await Promise.all([
      storageService.uploadBlob(vttIdPath, vttId),
      storageService.uploadBlob(vttEnPath, vttEn),
    ]);
    storagePaths.push(vttIdPath, vttEnPath);
    trackDocs.push(
      {
        id: `${spec.id}_trk_s_id`,
        videoId: spec.id,
        type: 'subtitle',
        language: 'id',
        label: 'Bahasa Indonesia (Demo)',
        srcUrl: vttIdUp.downloadUrl,
        isDefault: true,
        format: 'vtt',
        isDemo: true,
        storagePath: vttIdPath,
        createdAt: nowIso,
      },
      {
        id: `${spec.id}_trk_s_en`,
        videoId: spec.id,
        type: 'subtitle',
        language: 'en',
        label: 'English (Demo)',
        srcUrl: vttEnUp.downloadUrl,
        isDefault: false,
        format: 'vtt',
        isDemo: true,
        storagePath: vttEnPath,
        createdAt: nowIso,
      }
    );
  }

  for (const trk of trackDocs) {
    await idbPut('tracks', trk);
  }

  if (!isShort && actualDur >= 5) {
    const midSec = Math.max(1, Math.floor(actualDur * 0.4));
    const endSec = Math.max(midSec + 1, Math.floor(actualDur * 0.78));
    const chapters: ChapterDoc[] = [
      { id: `${spec.id}_ch_1`, videoId: spec.id, title: lt(enSeed.demoSeed.chapterIntro, 'Pembukaan & Intro'), startSec: 0, isDemo: true },
      { id: `${spec.id}_ch_2`, videoId: spec.id, title: lt(enSeed.demoSeed.chapterMain, 'Adegan Utama'), startSec: midSec, isDemo: true },
      { id: `${spec.id}_ch_3`, videoId: spec.id, title: lt(enSeed.demoSeed.chapterOutro, 'Ringkasan & Penutup'), startSec: endSec, isDemo: true },
    ];
    for (const chap of chapters) {
      await idbPut('chapters', chap);
    }
  }

  if (!isShort) {
    const danmakuSamples: DanmakuDoc[] = [
      {
        id: `${spec.id}_dmk_1`,
        videoId: spec.id,
        timeSec: 1.5,
        text: ltf(
          enSeed.demoSeed.danmakuSmooth,
          `Stream asli ${maxQuality.toUpperCase()} • ${maxFps} FPS mulus banget!`,
          { quality: maxQuality.toUpperCase(), fps: maxFps }
        ),
        color: '#38bdf8',
        authorUid: DEMO_USERS_SEED[0].id,
        isDemo: true,
        createdAt: nowIso,
      },
      {
        id: `${spec.id}_dmk_2`,
        videoId: spec.id,
        timeSec: Math.min(8, Math.max(3, Math.floor(actualDur * 0.35))),
        text: lt(enSeed.demoSeed.danmakuSync, 'Audio & visualnya sinkron sempurna!'),
        color: '#7dd3fc',
        authorUid: DEMO_USERS_SEED[1].id,
        isDemo: true,
        createdAt: nowIso,
      },
    ];
    for (const dmk of danmakuSamples) {
      await idbPut('danmaku', dmk);
    }
  }

  const author1 = DEMO_USERS_SEED[index % DEMO_USERS_SEED.length];
  await idbPut('comments', {
    id: `${spec.id}_cmt_1`,
    videoId: spec.id,
    channelId: ch.id,
    authorUid: author1.id,
    authorName: author1.displayName,
    authorAvatar: author1.avatarUrl,
    authorHandle: `@${author1.username}`,
    text: ltf(
      enSeed.demoSeed.pinnedComment,
      `Tayangan resmi ${maxQuality.toUpperCase()} (${spec.fps} FPS) berlisensi terbuka, langsung mulus diputar!`,
      { quality: maxQuality.toUpperCase(), fps: spec.fps }
    ),
    parentId: null,
    likesCount: 42 + index * 3,
    replyCount: 0,
    pinned: true,
    isHeartedByCreator: true,
    isDemo: true,
    createdAt: new Date(now - Math.max(1, spec.ageHours - 1) * 3600_000).toISOString(),
    updatedAt: nowIso,
  });

  const createdAtIso = new Date(now - spec.ageHours * 3600_000).toISOString();
  const doc: VideoDoc = {
    id: spec.id,
    channelId: ch.id,
    ownerUid: ch.ownerUid,
    channelName: ch.title,
    channelHandle: ch.handle,
    channelAvatar: ch.avatarUrl,
    isVerified: ch.verified,
    title: spec.title.slice(0, 100),
    description: spec.description,
    thumbnailUrl: spec.thumbPath,
    thumbnailFallbackUrl: spec.thumbPath,
    previewUrl: spec.previewSourceUrl || spec.sourceUrl,
    videoUrl: spec.sourceUrl,
    duration: actualDur,
    durationFormatted: formatSecMMSS(actualDur),
    category: spec.category,
    zone: spec.zone,
    subCategory: spec.subCategory,
    tags: spec.tags,
    keywords: buildSearchKeywords([
      spec.title,
      spec.description,
      spec.tags,
      ch.title,
      spec.category,
      spec.zone,
      isShort ? 'shorts' : undefined,
    ]),
    visibility: 'public',
    moderationStatus: 'approved',
    type: isShort ? 'short' : 'video',
    qualities,
    maxQuality,
    fps: maxFps,
    hasHdr: Boolean(spec.hasHdr),
    hasSubtitles: Boolean(spec.hasSubtitles),
    hasDubbing: Boolean(spec.hasDubbing),
    isMusic: Boolean(spec.isMusic),
    viewsCount: spec.viewsCount,
    likesCount: spec.likesCount,
    dislikesCount: Math.max(1, Math.round(spec.likesCount * 0.02)),
    commentsCount: 1,
    isAgeRestricted: !spec.isKidsSafe,
    isKidsSafe: spec.isKidsSafe !== false,
    status: 'ready',
    isDemo: true,
    demoVersion: DEMO_MEDIA_VERSION,
    storagePaths,
    createdAt: createdAtIso,
    updatedAt: createdAtIso,
  };
  await idbPut('videos', doc);
  return doc;
}

/**
 * Instant demo catalog seeder backed by verified Creative Commons / public domain video URLs
 * and bundled high-resolution thumbnails in `/public/thumbnails/`.
 * Completes rapidly with zero slow canvas synthesis blocking initial render.
 */
export function seedStarterDemoData(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (starterSeedPromise) return starterSeedPromise;

  starterSeedPromise = (async () => {
    try {
      try {
        if (localStorage.getItem(DEMO_DELETED_STORAGE_KEY) === '1') return;
      } catch {}

      const existingVideos = await idbGetAll<VideoDoc>('videos');
      if (existingVideos && existingVideos.length > 0) {
        let currentVisualVer = '';
        try {
          currentVisualVer = localStorage.getItem(DEMO_VISUAL_VERSION_KEY) || '';
        } catch {}
        if (currentVisualVer !== DEMO_VISUAL_VERSION) {
          await refreshExistingDemoVisualAssets(existingVideos);
        }
        return;
      }

      const now = Date.now();
      const nowIso = new Date(now).toISOString();

      const existingConfigs = await idbGetAll<any>('app_config');
      if (!existingConfigs || existingConfigs.length === 0) {
        await idbPut('app_config', {
          id: 'global',
          showDemoBadge: true,
          updatedAt: nowIso,
        });
      }

      // 1. Seed 5 non-loginable demo users
      const existingUsers = await idbGetAll<any>('users');
      const existingUserIds = new Set(existingUsers.map((u) => u.id));
      const demoSalt = 'demo_salt_locked';
      const lockedHash = 'locked_demo_no_login';

      for (const u of DEMO_USERS_SEED) {
        if (existingUserIds.has(u.id)) continue;
        await idbPut('users', {
          id: u.id,
          username: u.username,
          displayName: u.displayName,
          email: u.email,
          emailVerified: true,
          avatarUrl: u.avatarUrl,
          role: 'viewer',
          interests: ['Anime', 'Musik', 'Teknologi', 'Sains'],
          preferences: {
            language: 'id',
            theme: 'dark',
            autoPlay: true,
            kidsMode: false,
            privacy: { subscriptionsPrivate: true, likedVideosPrivate: true, savedPlaylistsPrivate: true },
          },
          profiles: [{ id: `prof_${u.id}`, name: u.displayName, avatarUrl: u.avatarUrl, type: 'main' }],
          activeProfileId: `prof_${u.id}`,
          termsAcceptedVersion: '1.0',
          termsAcceptedAt: nowIso,
          isDemo: true,
          cannotLogin: true,
          security: { passwordHash: lockedHash, passwordSalt: demoSalt, failedLoginAttempts: 99, sessions: [] },
          createdAt: nowIso,
          updatedAt: nowIso,
        });
      }

      // 2. Seed 5 demo channels with bundled studio avatars & banners
      const existingChannels = await idbGetAll<ChannelDoc>('channels');
      const channelMap = new Map<string, ChannelDoc>(existingChannels.map((c) => [c.id, c]));

      for (const bp of DEMO_CHANNELS) {
        if (channelMap.has(bp.id)) continue;
        const chDoc: ChannelDoc = {
          id: bp.id,
          ownerUid: bp.id,
          handle: `@${bp.username}`,
          title: bp.displayName,
          description: bp.bio,
          avatarUrl: bp.avatarUrl,
          bannerUrl: bp.bannerUrl,
          subscribersCount: bp.subscribersCount,
          videosCount: 0,
          viewsCount: 0,
          verified: bp.verified,
          badge: bp.verified ? 'official' : undefined,
          links: [{ title: 'Creative Commons Sample', url: 'https://kurotube.id' }],
          isDemo: true,
          storagePaths: [],
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        await idbPut('channels', chDoc);
        channelMap.set(chDoc.id, chDoc);
      }

      // 3. Seed all 14 verified long-form videos & all 12 verified Shorts immediately
      const seededVideos: VideoDoc[] = [];
      for (let i = 0; i < DEMO_VIDEOS_14.length; i++) {
        const doc = await seedSingleDemoVideo(DEMO_VIDEOS_14[i], i, false, channelMap, now, nowIso);
        seededVideos.push(doc);
      }
      for (let i = 0; i < DEMO_SHORTS_12.length; i++) {
        const doc = await seedSingleDemoVideo(DEMO_SHORTS_12[i], 100 + i, true, channelMap, now, nowIso);
        seededVideos.push(doc);
      }

      // 4. Update channel statistics
      for (const ch of channelMap.values()) {
        if (!ch.isDemo) continue;
        const chVids = seededVideos.filter((v) => v.channelId === ch.id);
        await idbPut('channels', {
          ...ch,
          videosCount: chVids.length,
          viewsCount: chVids.reduce((sum, v) => sum + (v.viewsCount || 0), 0),
          updatedAt: nowIso,
        });
      }

      // 5. Featured banners & starter playlist
      for (const b of buildFeaturedBanners(nowIso)) {
        await idbPut('featured_banners', b);
      }

      await idbPut('playlists', {
        id: 'demo_pl_1',
        ownerUid: 'demo_ch_1',
        title: lt(enSeed.demoSeed.playlistTitle, 'Koleksi Video Bebas Hak Cipta: 4K 60fps, 240fps & Animasi'),
        description: lt(enSeed.demoSeed.playlistDesc, 'Daftar putar pilihan berisi film open-source Blender 4K, uji gerak 240 FPS, MV CC-BY, dan eksplorasi alam.'),
        thumbnailUrl: './thumbnails/demo_vid_01.jpg',
        visibility: 'public',
        videoIds: ['demo_vid_01', 'demo_vid_02', 'demo_vid_05', 'demo_vid_09'],
        itemCount: 4,
        isDemo: true,
        createdAt: nowIso,
        updatedAt: nowIso,
      });

      const activeUid = localStorage.getItem('kurotube_active_uid') || 'usr_creator';
      const ch1 = channelMap.get('demo_ch_1');
      if (activeUid && ch1) {
        const subId = `${activeUid}_${ch1.id}`;
        const existingSubs = await idbGetAll<any>('subscriptions');
        if (!existingSubs.some((s) => s.id === subId)) {
          await idbPut('subscriptions', {
            id: subId,
            subscriberId: activeUid,
            channelId: ch1.id,
            channelTitle: ch1.title,
            channelAvatar: ch1.avatarUrl,
            notificationLevel: 'all',
            isDemo: true,
            createdAt: nowIso,
          });
        }
      }

      try {
        localStorage.setItem(DEMO_VISUAL_VERSION_KEY, DEMO_VISUAL_VERSION);
      } catch {}

      eventBus.emit({ collection: 'channels', action: 'create', docId: '*', doc: null });
      eventBus.emit({ collection: 'videos', action: 'create', docId: '*', doc: null });
      eventBus.emit({ collection: 'featured_banners', action: 'create', docId: '*', doc: null });
      eventBus.emit({ collection: 'subscriptions', action: 'create', docId: '*', doc: null });
      eventBus.emit({ collection: 'app_config', action: 'update', docId: 'global', doc: null });
    } catch (err) {
      logger.warn('demoSeed', 'Gagal menyiapkan starter demo data', { err });
    } finally {
      starterSeedPromise = null;
    }
  })();

  return starterSeedPromise;
}

/**
 * Upgrades any previously-seeded v1..v6 demo records cleanly in place:
 * - Replaces dead external/Unsplash URLs and old procedural idb thumbnails with crisp bundled JPEGs
 * - Replaces old demo videos with the expanded verified 14-video + 12-short collection
 * - Records accurate resolution tiers & true encoded FPS values
 */
async function refreshExistingDemoVisualAssets(existingVideos: VideoDoc[]): Promise<void> {
  try {
    const demoVideos = existingVideos.filter((v) => v?.isDemo === true);
    const existingChannels = await idbGetAll<ChannelDoc>('channels');
    const demoChannels = existingChannels.filter((c) => c?.isDemo === true);
    const existingUsers = await idbGetAll<any>('users');
    const demoUsers = existingUsers.filter((u) => u?.isDemo === true);

    if (demoVideos.length === 0 && demoChannels.length === 0) {
      try {
        localStorage.setItem(DEMO_VISUAL_VERSION_KEY, DEMO_VISUAL_VERSION);
      } catch {}
      return;
    }

    const now = Date.now();
    const nowIso = new Date(now).toISOString();

    // 1. Refresh demo users with bundled avatars
    const demoUserMap = new Map(DEMO_USERS_SEED.map((u) => [u.id, u]));
    for (const u of demoUsers) {
      const seedUser = demoUserMap.get(u.id);
      if (!seedUser) continue;
      const profiles = Array.isArray(u.profiles)
        ? u.profiles.map((p: any) => ({ ...p, name: seedUser.displayName, avatarUrl: seedUser.avatarUrl }))
        : u.profiles;
      await idbPut('users', {
        ...u,
        username: seedUser.username,
        displayName: seedUser.displayName,
        avatarUrl: seedUser.avatarUrl,
        profiles,
        updatedAt: nowIso,
      });
    }

    // Migrate seeded default non-demo accounts off old dead Unsplash URLs
    const bundledAccountAvatarById: Record<string, { avatarUrl: string; bannerUrl: string }> = {
      usr_admin: { avatarUrl: './thumbnails/avatar_crest.jpg', bannerUrl: './thumbnails/banner_3.jpg' },
      usr_creator: { avatarUrl: './thumbnails/avatar_crest.jpg', bannerUrl: './thumbnails/banner_1.jpg' },
      usr_mod: { avatarUrl: './thumbnails/avatar_u_2.jpg', bannerUrl: './thumbnails/ch_banner_4.jpg' },
      usr_viewer: { avatarUrl: './thumbnails/avatar_viewer.jpg', bannerUrl: './thumbnails/banner_2.jpg' },
    };
    for (const u of existingUsers) {
      const patch = bundledAccountAvatarById[u?.id];
      if (!patch) continue;
      const needsFix =
        typeof u.avatarUrl === 'string' && u.avatarUrl.includes('images.unsplash.com');
      if (needsFix) {
        const profiles = Array.isArray(u.profiles)
          ? u.profiles.map((p: any) => ({
              ...p,
              avatarUrl: String(p.avatarUrl || '').includes('images.unsplash.com')
                ? patch.avatarUrl
                : p.avatarUrl,
            }))
          : u.profiles;
        await idbPut('users', {
          ...u,
          avatarUrl: patch.avatarUrl,
          bannerUrl: String(u.bannerUrl || '').includes('images.unsplash.com') ? patch.bannerUrl : u.bannerUrl,
          profiles,
          updatedAt: nowIso,
        });
      }
    }

    // 2. Refresh demo channels + non-demo creator channel off Unsplash
    const channelMap = new Map<string, ChannelDoc>();
    for (const ch of existingChannels) {
      if (ch?.id === 'usr_creator' && String(ch.avatarUrl || '').includes('images.unsplash.com')) {
        await idbPut('channels', {
          ...ch,
          avatarUrl: './thumbnails/avatar_crest.jpg',
          bannerUrl: './thumbnails/banner_1.jpg',
          updatedAt: nowIso,
        });
      }
      if (ch?.isDemo) {
        const bp = DEMO_CHANNELS.find((b) => b.id === ch.id);
        if (bp) {
          const updatedCh: ChannelDoc = {
            ...ch,
            handle: `@${bp.username}`,
            title: bp.displayName,
            description: bp.bio,
            avatarUrl: bp.avatarUrl,
            bannerUrl: bp.bannerUrl,
            storagePaths: [],
            updatedAt: nowIso,
          };
          await idbPut('channels', updatedCh);
          channelMap.set(bp.id, updatedCh);
        }
      }
    }
    for (const bp of DEMO_CHANNELS) {
      if (!channelMap.has(bp.id)) {
        const chDoc: ChannelDoc = {
          id: bp.id,
          ownerUid: bp.id,
          handle: `@${bp.username}`,
          title: bp.displayName,
          description: bp.bio,
          avatarUrl: bp.avatarUrl,
          bannerUrl: bp.bannerUrl,
          subscribersCount: bp.subscribersCount,
          videosCount: 0,
          viewsCount: 0,
          verified: bp.verified,
          badge: bp.verified ? 'official' : undefined,
          links: [{ title: 'Creative Commons Sample', url: 'https://kurotube.id' }],
          isDemo: true,
          storagePaths: [],
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        await idbPut('channels', chDoc);
        channelMap.set(bp.id, chDoc);
      }
    }

    // 3. Remove stale legacy demo videos beyond the new curated IDs (e.g. demo_vid_15..24)
    const validIds = new Set([
      ...DEMO_VIDEOS_14.map((s) => s.id),
      ...DEMO_SHORTS_12.map((s) => s.id),
    ]);
    await idbDeleteWhere<VideoDoc>(
      'videos',
      (v) => v?.isDemo === true && !validIds.has(v.id),
      'id'
    );
    await idbDeleteWhere<TrackDoc>(
      'tracks',
      (t) => t?.isDemo === true,
      'id'
    );

    // 4. Upsert all 14 verified long-form videos & all 12 Shorts with bundled thumbnails & accurate specs
    const upgradedVideos: VideoDoc[] = [];
    for (let i = 0; i < DEMO_VIDEOS_14.length; i++) {
      upgradedVideos.push(await seedSingleDemoVideo(DEMO_VIDEOS_14[i], i, false, channelMap, now, nowIso));
    }
    for (let i = 0; i < DEMO_SHORTS_12.length; i++) {
      upgradedVideos.push(await seedSingleDemoVideo(DEMO_SHORTS_12[i], 100 + i, true, channelMap, now, nowIso));
    }

    for (const ch of channelMap.values()) {
      const chVids = upgradedVideos.filter((v) => v.channelId === ch.id);
      await idbPut('channels', {
        ...ch,
        videosCount: chVids.length,
        viewsCount: chVids.reduce((sum, v) => sum + (v.viewsCount || 0), 0),
        updatedAt: nowIso,
      });
    }

    // 5. Refresh subscriptions cache & featured banners
    const subs = await idbGetAll<any>('subscriptions');
    for (const s of subs) {
      const nextCh = channelMap.get(s.channelId);
      if (nextCh && (s.channelAvatar !== nextCh.avatarUrl || s.channelTitle !== nextCh.title)) {
        await idbPut('subscriptions', { ...s, channelTitle: nextCh.title, channelAvatar: nextCh.avatarUrl });
      } else if (s.channelId === 'usr_creator' && String(s.channelAvatar || '').includes('images.unsplash.com')) {
        await idbPut('subscriptions', { ...s, channelAvatar: './thumbnails/avatar_crest.jpg' });
      }
    }

    for (const b of buildFeaturedBanners(nowIso)) {
      await idbPut('featured_banners', b);
    }

    try {
      localStorage.setItem(DEMO_VISUAL_VERSION_KEY, DEMO_VISUAL_VERSION);
    } catch {}

    eventBus.emit({ collection: 'channels', action: 'update', docId: '*', doc: null });
    eventBus.emit({ collection: 'videos', action: 'update', docId: '*', doc: null });
    eventBus.emit({ collection: 'featured_banners', action: 'update', docId: '*', doc: null });
    eventBus.emit({ collection: 'subscriptions', action: 'update', docId: '*', doc: null });
  } catch (err) {
    logger.warn('demoSeed', 'Gagal memperbarui aset visual demo', { err });
  }
}

/**
 * Generates & seeds full demo catalog idempotently from Admin Panel.
 */
export async function fillDemoData(
  onProgress?: (progress: DemoSeedProgress) => void,
  signal?: AbortSignal
): Promise<{ createdVideos: number; createdShorts: number }> {
  try {
    localStorage.removeItem(DEMO_DELETED_STORAGE_KEY);
  } catch {}
  const totalSteps =
    DEMO_USERS_SEED.length +
    DEMO_CHANNELS.length +
    DEMO_VIDEOS_14.length +
    DEMO_SHORTS_12.length +
    1;
  let step = 0;
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  const report = (phase: DemoSeedProgress['phase'], message: string) => {
    onProgress?.({
      phase,
      current: step,
      total: totalSteps,
      percent: Math.min(99, Math.round((step / totalSteps) * 100)),
      message,
    });
  };

  const checkAborted = () => {
    if (signal?.aborted) {
      throw new DOMException(
        lt(enSeed.demoSeed.demoGenerationAborted, 'Proses pembuatan data demo dibatalkan.'),
        'AbortError'
      );
    }
  };

  const existingCfg = await dataService.getDocument('app_config', 'global');
  if (!existingCfg) {
    await dataService.setDocument('app_config', 'global', {
      showDemoBadge: true,
      updatedAt: nowIso,
    });
  }

  // 1. Users
  const existingUsers = await idbGetAll<any>('users');
  const existingUserIds = new Set(existingUsers.map((u) => u.id));
  const demoSalt = 'demo_salt_locked';
  const lockedHash = 'locked_demo_no_login';

  for (let i = 0; i < DEMO_USERS_SEED.length; i++) {
    checkAborted();
    const u = DEMO_USERS_SEED[i];
    step++;
    report(
      'users',
      ltf(
        enSeed.demoSeed.preparingUsers,
        `Menyiapkan akun penonton demo ${i + 1}/${DEMO_USERS_SEED.length}: ${u.displayName}`,
        { index: i + 1, total: DEMO_USERS_SEED.length, name: u.displayName }
      )
    );
    if (!existingUserIds.has(u.id)) {
      await idbPut('users', {
        id: u.id,
        username: u.username,
        displayName: u.displayName,
        email: u.email,
        emailVerified: true,
        avatarUrl: u.avatarUrl,
        role: 'viewer',
        interests: ['Anime', 'Musik', 'Teknologi', 'Sains'],
        preferences: {
          language: 'en',
          theme: 'dark',
          autoPlay: true,
          kidsMode: false,
          privacy: { subscriptionsPrivate: true, likedVideosPrivate: true, savedPlaylistsPrivate: true },
        },
        profiles: [{ id: `prof_${u.id}`, name: u.displayName, avatarUrl: u.avatarUrl, type: 'main' }],
        activeProfileId: `prof_${u.id}`,
        termsAcceptedVersion: '1.0',
        termsAcceptedAt: nowIso,
        isDemo: true,
        cannotLogin: true,
        security: { passwordHash: lockedHash, passwordSalt: demoSalt, failedLoginAttempts: 99, sessions: [] },
        createdAt: nowIso,
        updatedAt: nowIso,
      });
    }
    await yieldToMain();
  }

  // 2. Channels
  const existingChannels = await idbGetAll<ChannelDoc>('channels');
  const channelMap = new Map<string, ChannelDoc>(existingChannels.map((c) => [c.id, c]));

  for (let i = 0; i < DEMO_CHANNELS.length; i++) {
    checkAborted();
    const bp = DEMO_CHANNELS[i];
    step++;
    report(
      'channels',
      ltf(
        enSeed.demoSeed.preparingChannels,
        `Menyiapkan channel demo ${i + 1}/${DEMO_CHANNELS.length}: ${bp.displayName}`,
        { index: i + 1, total: DEMO_CHANNELS.length, name: bp.displayName }
      )
    );
    if (!channelMap.has(bp.id)) {
      const chDoc: ChannelDoc = {
        id: bp.id,
        ownerUid: bp.id,
        handle: `@${bp.username}`,
        title: bp.displayName,
        description: bp.bio,
        avatarUrl: bp.avatarUrl,
        bannerUrl: bp.bannerUrl,
        subscribersCount: bp.subscribersCount,
        videosCount: 0,
        viewsCount: 0,
        verified: bp.verified,
        badge: bp.verified ? 'official' : undefined,
        links: [{ title: 'Creative Commons Sample', url: 'https://kurotube.id' }],
        isDemo: true,
        storagePaths: [],
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      await dataService.setDocument('channels', chDoc.id, chDoc);
      channelMap.set(chDoc.id, chDoc);
    }
    await yieldToMain();
  }

  // 3. 14 Long-form videos
  const existingVideos = await idbGetAll<VideoDoc>('videos');
  const existingVideoMap = new Map<string, VideoDoc>(existingVideos.map((v) => [v.id, v]));
  let createdVideos = 0;

  for (let i = 0; i < DEMO_VIDEOS_14.length; i++) {
    checkAborted();
    const spec = DEMO_VIDEOS_14[i];
    step++;
    report(
      'videos',
      ltf(
        enSeed.demoSeed.preparingVideos,
        `Menyiapkan video ${i + 1}/${DEMO_VIDEOS_14.length}: ${spec.title.slice(0, 40)}...`,
        { index: i + 1, total: DEMO_VIDEOS_14.length, title: spec.title.slice(0, 40) }
      )
    );
    const existingDoc = existingVideoMap.get(spec.id);
    if (existingDoc && (existingDoc.demoVersion || 1) >= DEMO_MEDIA_VERSION) {
      await yieldToMain();
      continue;
    }
    await seedSingleDemoVideo(spec, i, false, channelMap, now, nowIso);
    createdVideos++;
    await yieldToMain();
  }

  // 4. 12 Shorts
  let createdShorts = 0;
  for (let i = 0; i < DEMO_SHORTS_12.length; i++) {
    checkAborted();
    const spec = DEMO_SHORTS_12[i];
    step++;
    report(
      'shorts',
      ltf(
        enSeed.demoSeed.preparingShorts,
        `Menyiapkan Short ${i + 1}/${DEMO_SHORTS_12.length}: ${spec.title.slice(0, 38)}...`,
        { index: i + 1, total: DEMO_SHORTS_12.length, title: spec.title.slice(0, 38) }
      )
    );
    const existingShort = existingVideoMap.get(spec.id);
    if (existingShort && (existingShort.demoVersion || 1) >= DEMO_MEDIA_VERSION) {
      await yieldToMain();
      continue;
    }
    await seedSingleDemoVideo(spec, 100 + i, true, channelMap, now, nowIso);
    createdShorts++;
    await yieldToMain();
  }

  // 5. Banners, channel counts, playlist
  step++;
  report('banners', lt(enSeed.demoSeed.preparingBanners, 'Menyiapkan banner unggulan & playlist demo...'));
  const allDemoVideos = (await idbGetAll<VideoDoc>('videos')).filter((v) => v.isDemo);
  for (const ch of channelMap.values()) {
    if (!ch.isDemo) continue;
    const chVids = allDemoVideos.filter((v) => v.channelId === ch.id);
    await dataService.setDocument('channels', ch.id, {
      videosCount: chVids.length,
      viewsCount: chVids.reduce((sum, v) => sum + (v.viewsCount || 0), 0),
      updatedAt: nowIso,
    });
  }

  for (const b of buildFeaturedBanners(nowIso)) {
    await dataService.setDocument('featured_banners', b.id, b);
  }

  await dataService.setDocument('playlists', 'demo_pl_1', {
    ownerUid: 'demo_ch_1',
    title: lt(enSeed.demoSeed.playlistTitle, 'Koleksi Video Bebas Hak Cipta: 4K 60fps, 240fps & Animasi'),
    description: lt(enSeed.demoSeed.playlistDesc, 'Daftar putar pilihan berisi film open-source Blender 4K, uji gerak 240 FPS, MV CC-BY, dan eksplorasi alam.'),
    thumbnailUrl: './thumbnails/demo_vid_01.jpg',
    visibility: 'public',
    videoIds: ['demo_vid_01', 'demo_vid_02', 'demo_vid_05', 'demo_vid_09'],
    itemCount: 4,
    isDemo: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  try {
    localStorage.setItem(DEMO_VISUAL_VERSION_KEY, DEMO_VISUAL_VERSION);
  } catch {}

  eventBus.emit({ collection: 'videos', action: 'create', docId: '*', doc: null });
  eventBus.emit({ collection: 'featured_banners', action: 'create', docId: '*', doc: null });

  step = totalSteps;
  onProgress?.({
    phase: 'done',
    current: totalSteps,
    total: totalSteps,
    percent: 100,
    message: ltf(
      enSeed.demoSeed.fillDone,
      `Berhasil! ${createdVideos} video 16:9 & ${createdShorts} Short sumber terbuka siap ditonton.`,
      { videos: createdVideos, shorts: createdShorts }
    ),
  });

  return { createdVideos, createdShorts };
}
