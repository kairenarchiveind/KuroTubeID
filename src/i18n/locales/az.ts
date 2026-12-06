import type { en } from './en';

export const az: typeof en = {
  common: {
    appName: 'KuroTub',
    tagline: 'Müasir Video Yayım Platforması',
    searchPlaceholder: "KuroTubda axtar",
    upload: 'Yüklə',
    notifications: 'Bildirişlər',
    profile: 'Profil',
    login: 'Daxil ol',
    logout: 'Çıxış',
    guest: 'Qonaq',
    settings: 'Parametrlər',
    language: 'Dil',
    theme: 'Mövzu',
    dark: 'Tünd',
    light: 'Açıq',
    close: 'Bağla',
    cancel: 'Ləğv et',
    confirm: 'Təsdiqlə',
    retry: 'Yenidən cəhd et',
    loading: 'Yüklənir...',
    empty: 'Hələ məzmun yoxdur',
    errorTitle: 'Bir şey səhv getdi',
    errorDesc: 'Bağışlayın, sistem xətası baş verdi. Zəhmət olmasa, sonra yenidən cəhd edin.',
    backToHome: 'Ana səhifəyə qayıt',
    pageNotFound: 'Səhifə tapılmadı',
    pageNotFoundDesc: 'Kuro bütün okean dərinliklərini axtardı, amma bu səhifəni tapa bilmədi :(',
    viewAll: 'Hamısına bax',
  },
  nav: {
    home: 'Ana səhifə',
    shorts: 'Qısalar',
    subscriptions: 'İzlə',
    profile: 'Sən',
    history: 'Tarixçə',
    playlists: 'Pleylistlər',
    watchLater: 'Sonra izlə',
    likedVideos: 'Bəyənilən videolar',
    wallet: 'Virtual Sikkə Cüzdanı',
    rewards: 'Kuro Mükafatı',
    shop: 'KuroŞop',
    kurotubestudio: 'KuroTub Studiya',
    helpCenter: 'Yardım Mərkəzi',
    styleGuide: 'Üslub Bələdçisi (Dev)',
  },
  kuroCoin: {
    title: 'KuroTub Virtual Sikkələri',
    totalCoins: 'Virtual Sikkə Balansı',
    coinRate: 'Yalnız virtual • Real pul dəyəri yoxdur',
    withdrawal: 'KuroŞop',
    withdrawableBalance: 'Ümumi qazanılan',
    balanceUnderReview: 'Ümumi xərclənən',
    monthlyDetails: 'Aylıq Sikkə və EXP Hesabatı',
    income: 'Qazanılan',
    expenditure: 'Xərclənən',
    viewAllMonths: 'Bütün aylara bax',
    noRecords: 'Bu dövr üçün hələ sikkə və ya EXP fəaliyyəti qeydə alınmayıb.',
    buyCoins: 'Gündəlik Giriş və Tapşırıqlar',
    topUp: 'Sikkə qazan',
    exchangeRateNote: 'KuroCoins 100% virtualdır. Onları izləmə vaxtı, şərhlər, gündəlik girişlər, tapşırıqlar və yaradıcılarla qarşılıqlı əlaqə ilə qazanın — real pul ödənişi və ya nağdlaşdırma yoxdur.',
    withdrawalNotice: "Virtual Sikkələri KuroŞopda avatar çərçivələrinə, danmaku üslublarına, stiker paketlərinə və Kuro maskot geyimlərinə xərcləyin.",
  },
  header: {
    searchAria: 'Axtarış paneli',
    uploadTooltip: 'Yeni video yüklə',
    notificationsTooltip: 'Fəaliyyət bildirişləri',
    mascotTooltip: "Salam! Mən Kuro, KuroTubnin rəsmi maskotuyam!",
    mascotAnimationToggle: 'Maskot Animasiyası',
    voiceListening: 'Dinlənilir...',
    voiceListeningPlaceholder: 'Dinlənilir... indi danış',
    voiceSearchStart: 'Səsli axtarışı başlat',
    voiceSearchStop: 'Bütün {helpTopicsCount} KuroTube Yardım Bələdçisinə Bax',
    voiceSearchNoMatch: 'Nitq tanınmadı. Zəhmət olmasa, yenidən cəhd edin.',
    voiceSearchPermissionDenied: 'Səsli axtarış üçün mikrofon icazəsi tələb olunur.',
    voiceSearchUnavailable: 'Bu cihazda səsli axtarış əlçatan deyil.',
  },
  home: {
    heroTitle: "KuroTubya xoş gəldiniz!",
    heroSubtitle: 'Pulsuz Video Yükləmə Platforması, 240 FPS-ə qədər heyrətamiz keyfiyyətdə orijinal videolara müasir vizual mövzu ilə baxın.',
    exploreBtn: 'Məzmunu kəşf et',
    featuredTitle: 'Seçilən Videolar',
    latestUploads: 'Son Yükləmələr',
    categoryAll: 'Hamısı',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Oyun və Keçid',
    categoryMusic: 'Kaver və Remiks',
    categoryTutorial: 'Animasiya Dərsliyi',
    categoryVlog: 'Otaku Vloqu',
  },
  stages: {
    stage1: 'Mərhələ 1: Təməl və Dizayn Sistemi (Aktiv)',
    stage2: 'Mərhələ 2: Video Pleyer və İzləmə Səhifəsi',
    stage3: 'Mərhələ 3: Qabaqcıl Axtarış və Filtrləmə',
    stage4: 'Mərhələ 4: Şaquli 60FPS KuroŞorts',
    stage5: 'Mərhələ 5: Tarixçə, Pleylistlər və Kolleksiyalar',
    stage6: 'Mərhələ 6: İzləmə və Kanallar',
    stage7: 'Mərhələ 7: Doğrulama və İstifadəçi Hesabları',
    stage8: 'Mərhələ 8: Yaradıcı Studiyası və Video İdarəetməsi',
    stage9: 'Mərhələ 9: Video Yükləmə və Emal Zənciri',
    stage10: 'Mərhələ 10: Şərhlər, Uçan şərhlər və Qarşılıqlı Əlaqə',
    stage11: 'Mərhələ 11: Avtomatlaşdırılmış Sİ Ağıllı Altyazılar',
    stage12: 'Mərhələ 12: Yaradıcı Sikkələri və Bahşiş',
    stage13: 'Mərhələ 13: Oflayn Keş və Sinxronizasiya Rejimi',
  },
  styleguide: {
    title: 'KuroTube Dizayn Sistemi və Token Nümayişi',
    subtitle: 'Kuro Fasilə Xatırlatması ({breakIntervalMinutes} dəq)',
    colorsSection: '1. Rəng Palitrası və Mövzu Tokenləri',
    typographySection: '2. Tipoqrafiya və KuroFont',
    mascotSection: '3. Kuro Maskotu (Çibi Mavi Tako) 6 İfadə',
    iconsSection: '4. Fərdi SVG İkon Dəsti (Mikroanimasiyalı 26 İkon)',
    componentsSection: '5. Təkrar İstifadə Olunan Əsas UI Komponentləri',
  },
};

export const enNative = {
  appName: "KuroTub",
  mascotLogoDesc: "KuroTub Loqosu",
  errorLoadTitle: "Səhifə Yüklənmədi",
  errorLoadFallback: "KuroTub interfeysi yükləyərkən xəta ilə qarşılaşdı. Yenidən cəhd etmək üçün aşağıdakı düyməyə toxunun.",
  actionRetry: "Yenidən yüklə",
  bootFailedTitle: "KuroTub Başladılmadı",
  bootReload: "Yenidən yüklə",
  shareTitle: "Paylaş",
  voicePermissionDenied: "Mikrofon icazəsi rədd edildi",
  voiceNoMatch: "Nitq uyğunluğu yoxdur",
  voiceTimeout: "Nitq vaxtı bitdi",
  voiceAudioError: "Audio yazma xətası",
  voiceNetworkError: "Şəbəkə xətası",
  voiceUnknownError: "{seriesTitle} Bölüm {episodeNumber} üçün KuroTube buraxılış cədvəli",
  voiceRecognizerUnavailable: "Nitq tanıma əlçatan deyil",
  voiceStartFailed: "Nitq tanıyıcısı başladılmadı",
  chooserAll: "Fayl Seçin (Video, Foto, Audio, Sənəd)",
  chooserVideoOrImage: "Video və ya Şəkil Seçin",
  chooserVideo: "Video Seçin",
  chooserAudio: "Audio Faylı Seçin",
  chooserSubtitle: "Altyazı Faylı Seç",
  chooserImage: "Şəkil / GIF Seç",
  chooserFile: "Fayl Seç",
  assetMissingError: "Aktivlərdə paketlənmiş index.html tapılmadı.",
  appLoadErrorPrefix: "Tətbiq yüklənmədi: {detail}",
  appUnresponsiveError: "Tətbiq məzmunu cavab vermir.",
  rendererStoppedError: "WebView rendereri gözlənilmədən dayandı.",
} as const;


export interface EnHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface EnHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: EnHelpStepSeed[];
}

export const enVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]",
      "timestamp": "2 hours ago"
    },
    "v2": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Clarity Test",
      "timestamp": "5 hours ago"
    },
    "v3": {
      "title": "Sintel 4K Master — Open Fantasy Short Film [60FPS]",
      "timestamp": "1 day ago"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "2 days ago"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "3 days ago"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "4 days ago"
    },
    "v7": {
      "title": "Spring — Mountain Fantasy Animated Short Film [4K]",
      "timestamp": "5 days ago"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 week ago"
    },
    "v9": {
      "title": "Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1 week ago"
    },
    "h1": {
      "title": "Sintel 4K Master — Open Animation Feature & Key Scenes",
      "timestamp": "2 days ago",
      "description": "Official open-source fantasy animated film presented in 4K with multilingual subtitle support.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "Yesterday",
      "description": "Open-source animated short film in 4K 60FPS for KuroTube playback benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4 days ago",
      "description": "Poetic animated short set in misty mountains with cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "2 hours ago",
      "description": "Native 240 FPS technical motion test for checking frame smoothness and player responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "22 hours ago",
      "description": "Open-source 4K 60FPS animated showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "7 days ago",
      "description": "Orchestral music performance with crystal-clear studio audio.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Behind The Scenes: Caminandes Rigging & Animation Workflow",
      "timestamp": "10-28",
      "description": "Open 3D character rigging, lighting, and compositing breakdown.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Studio Chill Session",
      "timestamp": "10-20",
      "description": "Relaxing acoustic music for studying and working with crisp audio.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Open sci-fi VFX film production showcase in 4K resolution.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Open Film Archive: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Foundation open-source film project in HD resolution.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official NASA 4K 50FPS documentary footage from Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "Yesterday",
      "description": "Marine wildlife footage in crisp HD quality.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Documentary of glacial landscapes and polar climate dynamics.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Ocean waves and serene coastal scenery in HD resolution.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 yr ago",
      "description": "Archive of open-licensed 4K 60FPS animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 yr ago",
      "description": "Indonesian and Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 mos ago",
      "description": "Lighthearted comedy animation suitable for all ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 mos ago",
      "description": "Story of a shepherd and forest spirits in misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "1 day ago",
      "description": "High frame rate 240 FPS test in vertical Shorts format.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3 days ago",
      "description": "Native 120 FPS fast-action clip for vertical clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 days ago",
      "description": "Open-licensed high-resolution vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Presented in high quality on KuroTube. Your last playback position is saved automatically so you can resume anytime.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Latest KuroTube Video Release [Studio Showcase]",
    "streamTitle": "KuroTube Stream — Video #{id}",
    "justNowTimestamp": "Just now",
    "defaultDescription": "Official KuroTube broadcast with automatic local-storage playback position tracking.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const enLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Terms of Service",
    "subtitle": "Governing rules for using the KuroTube streaming platform, virtual rewards, and creator tools.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "By accessing or using KuroTube, you agree to comply with these Terms of Service and all applicable local laws.",
          "You must be at least 13 years old (or the minimum digital consent age in your jurisdiction) or use a supervised Kids Profile managed by a parent or guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Creators retain ownership of original anime animations, covers, vlogs, subtitles, and comments they upload to KuroTube.",
          "You grant KuroTube a non-exclusive license to host, transcode, caption, watermark (when enabled by you), and distribute your published videos across feeds and embeds.",
          "Do not upload unauthorized copyrighted episodes, malware, or misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins and Watch-Time EXP are 100% virtual points earned through community participation and watch activity. They carry zero real-money monetary value and cannot be bought, sold, transferred externally, or redeemed for cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Accounts violating our Community Guidelines or bypassing recipient Anti-Harassment preferences may face content removal, comment restriction, temporary suspension, or permanent ban, subject to our in-app Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "For terms inquiries or notices, contact support@kurotube.app or submit an in-app report via Settings -> Help and Policy -> Send Feedback."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privacy Policy",
    "subtitle": "Transparent disclosure of how KuroTube handles account profiles, preferences, local storage, and security data.",
    "sections": {
      "data-collected": {
        "heading": "1. Information You Provide & Local-First Storage",
        "paragraphs": [
          "KuroTube stores your account profile (nickname, avatar, gender, date of birth, bio, UID), settings across all 12 core categories and Advanced tabs, watch history, playlists, and offline downloads locally on your device using IndexedDB and localStorage.",
          "Device-bound settings (SD card selection and local cache cleanup timestamps) remain strictly on this device and never overwrite other devices."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "You control visibility of subscriptions, liked videos, and playlists, Incognito browsing mode, History Auto-Delete windows (7/30/90 days), Private Vault PIN locking, DM smart filters, keyword blocklists, and Anti-Harassment restrictions.",
          "Account Security Notifications remain enabled by default and can still alert you during Do Not Disturb so unauthorized activity is never hidden."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "You may export a complete JSON backup or OPML subscriptions file anytime in Settings -> Advanced -> Data and storage, or clear app cache space without affecting offline videos.",
          "Privacy and Data Protection questions may be sent to privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Community Guidelines",
    "subtitle": "Keeping KuroTube welcoming, spoiler-safe, and respectful for anime fans and creators.",
    "sections": {
      "respect": {
        "heading": "1. Be Respectful & Zero Harassment",
        "paragraphs": [
          "No hate speech, doxxing, targeted harassment, or unwanted explicit DMs. Creators can restrict comments, opinions, and private messages to Followed accounts or block abusive users."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Always toggle the Spoiler tag on comments, danmaku, or community posts containing recent episode plot twists so Spoiler Guard can protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Report violations directly from any video, comment, or chat, or contact safety@kurotube.app. Enforcement warnings and removals can be appealed cleanly inside Creator Studio."
        ]
      }
    }
  }
};

export const enZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime series, AMVs, sakuga breakdowns, and latest episode reviews.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Series",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Recommendations"
      }
    },
    "animation": {
      "name": "Animation",
      "description": "Original 2D/3D animation, CGI, character rigging, and independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animation",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Shorts"
      }
    },
    "music": {
      "name": "Music",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, and original arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Cover & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Dance",
      "description": "Idol dance covers, traditional Nusantara dances, and modern street freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Dance Cover",
        "traditional-dance": "Traditional Dance",
        "freestyle": "Freestyle & Street"
      }
    },
    "games": {
      "name": "Games",
      "description": "Exciting gameplay, boss fight guides, lore deep-dives, and esports highlights.",
      "tagline": "Esports, Lore & Play",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Popular science, astronomy, cultural history, Japanese language, and logic.",
      "tagline": "Science, History & Lang",
      "subCategories": {
        "science-space": "Science & Space",
        "history-culture": "History & Culture",
        "language": "Language Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget reviews, and practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Design & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Daily vlogs, aesthetic desk setups, productivity routines, and travel.",
      "tagline": "Vlog, Setup & Travel",
      "subCategories": {
        "daily-vlog": "Daily Vlog",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen recipes, street food, Japanese desserts, and matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Home Recipes",
        "japanese-asian-food": "Japanese & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat moments, ocean & octopus aquariums, and wildlife education.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Fitness workouts, badminton, morning runs, and match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie short films, cinematography breakdowns, and cinema color grading.",
      "tagline": "Cinema, Studio & Indie",
      "subCategories": {
        "short-film": "Short Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "All",
    "anime": "Anime",
    "animation": "Animation",
    "music": "Music",
    "games": "Games",
    "knowledge": "Science",
    "technology": "Tech",
    "food": "Food",
    "film": "Film",
    "new_creators": "New Creators"
  }
};

export const enSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Account Profile",
    "time-management": "Time Management",
    "notification": "Notification",
    "message-settings": "Message Settings",
    "other-settings": "Other Settings",
    "quality": "Quality",
    "playback": "Playback",
    "data-saving": "Data Saving",
    "downloads": "Downloads",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Help and Policy"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Upload, square-crop, or remove profile image (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nickname",
      "description": "2–24 characters, profanity-filtered, 7-day cooldown between changes."
    },
    "S01-03": {
      "label": "Gender",
      "description": "Choose Male, Female, Non-binary, or Prefer not to say."
    },
    "S01-04": {
      "label": "Date of Birth",
      "description": "Accessible date picker; no future dates; asks confirmation on change."
    },
    "S01-05": {
      "label": "Personal Signature",
      "description": "Multiline bio up to 120 characters with live counter."
    },
    "S01-06": {
      "label": "UID (Unique Identification)",
      "description": "Read-only account identifier with one-tap copy button."
    },
    "S01-07": {
      "label": "QR Code Profile",
      "description": "Offline-capable profile QR code with save, share, and copy link."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Daily, weekly, and monthly watch-time chart with per-category split and accessible data table."
    },
    "S02-02": {
      "label": "Remind me when it's bedtime",
      "description": "Soft wind-down prompt during your sleep window with 10-min snooze and dismiss."
    },
    "S02-03": {
      "label": "Remind me to take a break",
      "description": "Pauses active playback at chosen interval (15–90 min) with Resume or Dismiss."
    },
    "S02-04": {
      "label": "Shorts Feed Limit",
      "description": "Shows Tako stop card when daily Shorts watch time reaches limit."
    },
    "S03-01": {
      "label": "Master Switch",
      "description": "Opens device OS or browser notification permission settings."
    },
    "S03-02": {
      "label": "Do Not Disturb",
      "description": "Silences non-critical notifications while keeping Account Security alerts active."
    },
    "S03-03": {
      "label": "Interaction Notification [like, comment, @]",
      "description": "Receive notifications when users like, comment, or @mention your content."
    },
    "S03-04": {
      "label": "Scheduled Digest",
      "description": "Bundle updates into a scheduled notification digest."
    },
    "S03-05": {
      "label": "Subscriptions",
      "description": "Notify when subscribed creators upload new videos or premieres."
    },
    "S03-06": {
      "label": "Anime/Drama Update Reminders",
      "description": "Notify when tracked anime or drama releases drop."
    },
    "S03-07": {
      "label": "Series Update Reminders",
      "description": "Notify on new episodes or seasons for followed series."
    },
    "S03-08": {
      "label": "Search Content Update Reminders",
      "description": "Alerts for saved search topics and new matching uploads."
    },
    "S03-09": {
      "label": "Other Subscription/Scheduled Reminders",
      "description": "Additional reminders from followed channels and premieres."
    },
    "S03-10": {
      "label": "Recommended Videos",
      "description": "Curated video recommendations matching your interests."
    },
    "S03-11": {
      "label": "Recommended Ways to Create",
      "description": "Creator inspiration, trending templates, and remix challenges."
    },
    "S03-12": {
      "label": "Activity on My Channel",
      "description": "Subscriber milestones, community engagement, and channel mentions."
    },
    "S03-13": {
      "label": "Activity on My Comments",
      "description": "Replies, creator hearts, and likes on comments you posted."
    },
    "S03-14": {
      "label": "Promotional Content and Offers",
      "description": "Opt-in only announcements for seasonal events and featured campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify when another creator or user @mentions your handle."
    },
    "S03-16": {
      "label": "Product Updates",
      "description": "Feature releases, improvements, and platform announcements."
    },
    "S03-17": {
      "label": "Watch on TV",
      "description": "Notifications when casting or pairing with Smart TV devices."
    },
    "S03-18": {
      "label": "Disable Sounds & Vibrations",
      "description": "Show silent notifications without notification chimes or haptic vibration."
    },
    "S03-19": {
      "label": "Now Playing",
      "description": "Show persistent media control notification during background playback."
    },
    "S03-20": {
      "label": "Others Reusing My Content",
      "description": "Notify when viewers create clips, reactions, or duets from your videos."
    },
    "S03-21": {
      "label": "Upload Service Notifications",
      "description": "Alerts for upload completion, encoding readiness, and preflight QA results."
    },
    "S03-22": {
      "label": "Value-Added Service Notifications",
      "description": "Creator badges, seasonal mission rewards, and virtual coin updates."
    },
    "S03-23": {
      "label": "Account Security Notification",
      "description": "Critical alerts for new device logins, password/PIN changes, and MFA."
    },
    "S03-24": {
      "label": "In-App Top Banner Reminder",
      "description": "Display non-blocking top notification banners while browsing inside KuroTube."
    },
    "S04-01": {
      "label": "Notification",
      "description": "Enable or mute incoming direct message and chat room notifications."
    },
    "S04-02": {
      "label": "Direct Messages Smart Filter",
      "description": "Automatically filter spam, suspicious links, and unknown sender bursts."
    },
    "S04-03": {
      "label": "Manage Default Message Blocklist Keywords",
      "description": "Add, toggle, remove, or reset keywords that automatically hide matching messages."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Choose who can notify or reach you via replies and @mentions."
    },
    "S04-05": {
      "label": "Likes",
      "description": "Choose whose likes trigger notifications on your videos and comments."
    },
    "S04-06": {
      "label": "New Followers",
      "description": "Recent Notification, Never, or Remind Me summary for new followers."
    },
    "S04-07": {
      "label": "Collapse Mentioned User Messages",
      "description": "Collapse multi-mention thread messages into compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Management",
      "description": "View and unblock blocked users; synced directly with Privacy blocked users."
    },
    "S04-09": {
      "label": "Anti-Harassment Notification",
      "description": "Separately restrict who can post comments, opinions, or send private messages."
    },
    "S05-01": {
      "label": "Clear Storage Space",
      "description": "Reclaim cached thumbnails and temp data without deleting downloads or account."
    },
    "S05-02": {
      "label": "Image Watermark Settings",
      "description": "Choose Disabled, Center of Image, or Right Bottom for exported/shared images."
    },
    "S05-03": {
      "label": "Auto-Prepare Installation Packages on Wi-Fi",
      "description": "Pre-stage app shell updates only when connected to unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Auto-Jump",
      "description": "Offer an explicit banner prompt when you paste/focus with a KuroTube link."
    },
    "S05-05": {
      "label": "Screenshot Quick Sharing",
      "description": "Quick share button after player frame capture (respects Vault/Incognito rules)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Auto-pause playback after Disabled, 15, 30, 60, 120 min, or Custom duration."
    },
    "S06-01": {
      "label": "Video Quality on Mobile Networks",
      "description": "Auto (Recommended), Higher Picture Quality, or Data Saver on cellular data."
    },
    "S06-02": {
      "label": "Video Quality on Wi-Fi",
      "description": "Submenu radio: Auto (Recommended), Higher Picture Quality, or Data Saver."
    },
    "S06-03": {
      "label": "Audio Quality",
      "description": "Select Higher Audio Quality or Normal audio stream preference."
    },
    "S07-01": {
      "label": "Autoplay Next Video",
      "description": "Automatically advance to the next video or episode when playback finishes."
    },
    "S07-02": {
      "label": "Double-Tap to Seek",
      "description": "Seek interval from 5 to 60 seconds (step 5s), used for double-tap and arrow keys."
    },
    "S07-03": {
      "label": "Zoom to Fit Screen",
      "description": "Default video aspect mode fills the viewport without black letterbox bars."
    },
    "S07-04": {
      "label": "Picture-in-Picture",
      "description": "Allow floating Picture-in-Picture playback where supported by your browser/device."
    },
    "S08-01": {
      "label": "Data Saving Mode",
      "description": "Master switch applying data-conscious caps across streaming and downloads."
    },
    "S08-02": {
      "label": "Reduce Smart Download Quality",
      "description": "Cap recommended background smart downloads to 360p."
    },
    "S08-03": {
      "label": "Reduce Download Quality",
      "description": "Automatically cap offline downloads to 480p or lower."
    },
    "S08-04": {
      "label": "Only Download over Wi-Fi or Unrestricted Data",
      "description": "Pause downloads on metered cellular networks unless explicitly overridden."
    },
    "S08-05": {
      "label": "Upload over Wi-Fi Only",
      "description": "Queue creator video uploads on cellular networks until Wi-Fi is available."
    },
    "S08-06": {
      "label": "Muted Playback if Feeds over Wi-Fi Only",
      "description": "Disable mobile-data animated hover/inline previews; load on Wi-Fi only."
    },
    "S08-07": {
      "label": "Select Quality for Every Video",
      "description": "Prompt quality choice on cellular playback instead of using default auto."
    },
    "S08-08": {
      "label": "Mobile Data Usage Reminder",
      "description": "Notify when high-bitrate streaming uses significant cellular data."
    },
    "S08-09": {
      "label": "Reduce Video Quality",
      "description": "Cap playback bitrate/resolution dynamically to conserve bandwidth."
    },
    "S09-01": {
      "label": "Download Quality",
      "description": "Default offline resolution: 144p, 240p, 360p, 480p, 720p, 1080p, or 1440p."
    },
    "S09-02": {
      "label": "Download over Wi-Fi Only",
      "description": "Require Wi-Fi connection before starting new video downloads."
    },
    "S09-03": {
      "label": "Recommended Downloads",
      "description": "Allow KuroTube to suggest or queue smart offline picks on Wi-Fi."
    },
    "S09-04": {
      "label": "Use SD Card",
      "description": "Save offline videos to removable SD storage when available on Android."
    },
    "S09-05": {
      "label": "Delete All Downloads",
      "description": "Remove all offline videos with confirmation prompt showing count and freed size."
    },
    "S09-06": {
      "label": "Available Storage",
      "description": "Visual bar of Internal Storage (and SD Card if present) using real storage quota."
    },
    "S10-01": {
      "label": "Hold for Review",
      "description": "Automatically hold flagged or potentially inappropriate live chat messages."
    },
    "S10-02": {
      "label": "Top Fans (Leaderboard)",
      "description": "Display Top Fans leaderboard during live streams and channel premieres."
    },
    "S10-03": {
      "label": "Watch Time XP",
      "description": "Earn and award live watch-time EXP toward seasonal badges."
    },
    "S10-04": {
      "label": "Superchat & Sticker Celebrations",
      "description": "Show celebratory animations for virtual superchat stickers in live chat."
    },
    "S11-01": {
      "label": "Accessibility Player",
      "description": "Keep player controls visible longer with clear focusable skip/caption controls."
    },
    "S12-01": {
      "label": "Help",
      "description": "Open Help Center FAQ with instant search and topic guides."
    },
    "S12-02": {
      "label": "KuroTube Privacy Policy",
      "description": "Read how KuroTube protects your account, local data, and privacy controls.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-03": {
      "label": "KuroTube Terms of Service",
      "description": "Review usage rules, creator ownership, and virtual coin guidelines.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-04": {
      "label": "Send Feedback",
      "description": "Send bug reports or suggestions directly to the database for Admin review.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-05": {
      "label": "About KuroTube",
      "description": "App version, build hash, open-source licenses, PWA install, and Community Guidelines.",
      "submenuGroupLabel": "Information Center"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Account",
      "description": "Sub-profiles, connected identity, and deletion status"
    },
    "adv-appearance": {
      "title": "Appearance",
      "description": "Dark, Light, AMOLED, High Contrast, Theme Studio & motion"
    },
    "adv-language-region": {
      "title": "Language",
      "description": "App language and AI post translation"
    },
    "adv-player": {
      "title": "Player",
      "description": "Speed, loop, remappable keyboard shortcuts, and gestures"
    },
    "adv-audio": {
      "title": "Audio",
      "description": "SFX, equalizer presets, volume normalization, and audio tracks"
    },
    "adv-subtitles": {
      "title": "Subtitles",
      "description": "Caption sizing, background opacity, bilingual, SDH, AD & Sign Language"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, speed, and Spoiler Guard link"
    },
    "adv-background-playback": {
      "title": "Background playback",
      "description": "Audio-only mode and background play controls"
    },
    "adv-data-storage": {
      "title": "Data and storage",
      "description": "History auto-delete, cache clearing, performance tier, export/import"
    },
    "adv-notifications": {
      "title": "Notifications",
      "description": "Quiet hours, timezone, frequency caps, and Smart Digest"
    },
    "adv-privacy": {
      "title": "Privacy",
      "description": "Incognito, Private Vault, subscriptions, likes, and blocklist"
    },
    "adv-security": {
      "title": "Security",
      "description": "Password, 2FA/TOTP, Passkeys, App Lock PIN, active sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Kids Mode, weekly kids report, and Shorts/time PIN lock"
    },
    "adv-about": {
      "title": "About",
      "description": "Terms, Privacy Policy, Community Guidelines, Feedback, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Nickname must be 2 to 24 characters",
    "nicknameProhibited": "Nickname contains a reserved or prohibited word",
    "payloadObject": "Settings payload must be an object",
    "invalidGender": "Invalid gender selection",
    "futureDob": "Date of birth cannot be in the future",
    "signatureMax": "Personal signature max length is 120 characters",
    "invalidCertification": "Invalid certification status",
    "breakIntervalRange": "Break interval must be between 5 and 240 minutes",
    "shortsLimitRange": "Shorts limit must be between 5 and 360 minutes",
    "invalidRepliesAudience": "Invalid Replies & @ audience option",
    "invalidLikesAudience": "Invalid Likes audience option",
    "invalidFollowersOption": "Invalid New Followers option",
    "invalidFieldAudience": "Invalid {field} audience value",
    "invalidBlocklistArray": "Invalid blocklist keywords array",
    "invalidWatermark": "Invalid watermark placement",
    "invalidDefaultImageQuality": "Invalid default image quality",
    "invalidTimerOption": "Invalid timer option",
    "customTimerRange": "Custom timer minutes must be between 1 and 600",
    "invalidSleepReminder": "Invalid sleep reminder option",
    "invalidMobileQuality": "Invalid mobile network quality",
    "invalidWifiQuality": "Invalid Wi-Fi quality",
    "invalidAudioQuality": "Invalid audio quality",
    "doubleTapRange": "Double-tap seek must be 5 to 60 seconds (step 5)",
    "invalidSingleColAutoplay": "Invalid single-column autoplay option",
    "invalidHomepageAutoplay": "Invalid homepage autoplay option",
    "invalidPipSize": "Invalid PiP size option",
    "invalidAudioDynamic": "Invalid audio dynamic mode",
    "invalidColorFilter": "Invalid color filter mode",
    "invalidDownloadRes": "Invalid download resolution",
    "invalidHideControlsDelay": "Invalid hide player controls delay",
    "invalidThemeMode": "Invalid theme mode",
    "invalidMotionMode": "Invalid motion mode",
    "invalidLanguage": "Invalid language selection",
    "invalidAiTranslation": "Invalid AI translation setting",
    "fontScaleRange": "Font scale must be between 85% and 200%",
    "unknownGroup": "Unknown settings group: {groupId}"
  }
};

export const enHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "How to Register a New Account and Authenticate on KuroTube",
    "summary": "KuroTube offers flexible onboarding for new viewers. You can register an official account using verified Google sign-in integration or browse content immediately via Guest Mode without registering up front.",
    "prerequisites": "An active internet connection and an active Google account if you want to sync data across devices.",
    "notes": "For Guest Mode users, all data is stored locally on your device. You can link an official Google account anytime in Account Settings without losing local watch history.",
    "steps": [
      {
        "title": "Open the User Navigation Menu",
        "description": "On the KuroTube home page, tap the User Profile icon in the top-right corner or swipe from the left edge to open the navigation drawer.",
        "keywords": [
          "User Profile",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Sign in with Google",
          "Credential Manager",
          "Guest Mode"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "One-Tap Sign In",
          "Account Authorization",
          "User Profile"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Guide to Updating Display Name, User Handle, and Channel Avatar Photo",
    "summary": "Every creator and anime fan on KuroTube can customize their channel identity to build a distinct and recognizable presence in the community.",
    "prerequisites": "Signed-in user account with a 1:1 JPG, PNG, or WebP image for the avatar.",
    "notes": "Channel handle changes are limited to twice every 14 days to keep your channel links consistent.",
    "steps": [
      {
        "title": "Open Your Channel Page",
        "description": "Tap the Profile tab in the bottom navigation bar, then select Your Channel.",
        "keywords": [
          "Profile",
          "Your Channel",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Edit Profile",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Display Name",
          "Channel Handle",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Save Changes",
          "KuroTube Network"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Password Recovery Procedure and Handling Locked Accounts",
    "summary": "If you forget your password or your account is temporarily locked for safety, KuroTube provides encrypted email-based self-service recovery.",
    "prerequisites": "Access to the inbox of the email address registered on your KuroTube account.",
    "notes": "If the recovery email is not in your primary inbox, check your Spam or Promotions folder.",
    "steps": [
      {
        "title": "Open Account Recovery",
        "description": "On the sign-in dialog, tap the Forgot Password? link beneath the input field.",
        "keywords": [
          "Forgot Password?",
          "Account Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered Email",
          "Send Recovery Link"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam Security",
          "Verification Link",
          "15-Minute Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Strong Password",
          "8 Characters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Accounts and Switching Creator Channel Profiles",
    "summary": "Users managing multiple anime channels (such as music curation and gaming channels) can switch profiles seamlessly without repeatedly signing out and back in.",
    "notes": "Notification preferences are managed independently for each channel profile.",
    "steps": [
      {
        "title": "Open the Account Switcher",
        "description": "Open the navigation drawer, then tap the small arrow next to your primary profile name.",
        "keywords": [
          "Drawer",
          "Account Switcher",
          "Primary Profile"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Add Account",
          "Channel List"
        ]
      },
      {
        "title": "Confirm Session Switch",
        "description": "KuroTube immediately loads the configuration, history, and permissions of the chosen channel.",
        "keywords": [
          "Session Switch",
          "Permissions"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "How to Verify a New Email Address After Registration",
    "summary": "Verifying your email lets you recover your account, receive security alerts, and unlock full upload and comment features on KuroTube.",
    "notes": "Verification links remain valid for 24 hours and can be resent from Account Settings.",
    "steps": [
      {
        "title": "Check Your Registered Email Inbox",
        "description": "Open the inbox of your registered email and look for the official KuroTube Email Confirmation message.",
        "keywords": [
          "Email Verification",
          "Inbox"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Confirmation Code",
          "Verify Now"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Rules for Choosing a Unique @username Handle and Custom Channel Link",
    "summary": "Channel handles let viewers find your channel directly with an @ prefix and give you a clean custom short URL.",
    "notes": "Previously used handles are released after a 14-day cooldown period.",
    "steps": [
      {
        "title": "Open Handle Settings in Edit Profile",
        "description": "Go to Profile > Edit Profile and locate the Channel Handle field.",
        "keywords": [
          "Channel Handle",
          "Short URL"
        ]
      },
      {
        "title": "Use System-Allowed Characters",
        "description": "Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.",
        "keywords": [
          "Allowed Characters",
          "Unique Username"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Uploading and Customizing Your Creator Channel Header Banner",
    "summary": "A channel banner provides wide visual branding at the top of your channel page across phones and tablets.",
    "prerequisites": "Prepare an image at least 2048x1152 pixels with important text centered in the safe area.",
    "steps": [
      {
        "title": "Open Manage Channel",
        "description": "Go to Your Channel and tap Edit Profile or the pencil icon on the banner area.",
        "keywords": [
          "Channel Banner",
          "Edit Profile"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop Banner",
          "Safe Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Descriptions, Release Schedules, and Social Media Links",
    "summary": "Filling out the About section helps new viewers understand your anime content focus and find your official community links.",
    "steps": [
      {
        "title": "Open the About Field in Edit Profile",
        "description": "Go to Profile > Edit Profile and scroll to Channel Description.",
        "keywords": [
          "Channel Bio",
          "About Channel"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social Links",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility and Applying for the Channel Verified Badge",
    "summary": "The verified checkmark confirms the authenticity of official studios, VTubers, anisong musicians, or popular creators on KuroTube.",
    "prerequisites": "At least 10,000 active subscribers, a complete profile, and consistent original uploads.",
    "steps": [
      {
        "title": "Check Eligibility in Creator Studio",
        "description": "Open Profile > Creator Studio > Verification Status to check automatic eligibility criteria.",
        "keywords": [
          "Verified Badge",
          "Verification Status"
        ]
      },
      {
        "title": "Submit the Authenticity Review Form",
        "description": "Attach brand identity proof or official portfolio links, and wait 5–7 business days for KuroTeam review.",
        "keywords": [
          "Authenticity Review",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Feature Differences Between Guest Mode and Registered Accounts",
    "summary": "Understand the differences between browsing as a Guest and signing in with an official account so you can choose what suits your needs.",
    "steps": [
      {
        "title": "Check Guest Mode Capabilities",
        "description": "In Guest Mode, you can freely watch 60FPS videos, search content, and keep local history on one device.",
        "keywords": [
          "Guest Mode",
          "Local History"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official Account",
          "Cloud Sync"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Guest Mode History and Saved Lists to a New Account",
    "summary": "When you upgrade from Guest Mode to an official account, your recent local watch history and saved lists merge cleanly.",
    "steps": [
      {
        "title": "Sign In from an Active Guest Session",
        "description": "Open the Drawer or Profile while in a Guest session, then tap Sign In or Register.",
        "keywords": [
          "Data Migration",
          "Guest Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge History",
          "Watch Later"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching App Interface Language Between Indonesian and English",
    "summary": "KuroTube supports instant live language switching across the interface without restarting the app.",
    "steps": [
      {
        "title": "Open Display Settings",
        "description": "Open Settings from the sidebar or profile menu, then select Display & App.",
        "keywords": [
          "Language Settings",
          "Display & App"
        ]
      },
      {
        "title": "Select Your Preferred Language",
        "description": "Choose English or Bahasa Indonesia in the language selector. All navigation labels and menus update immediately.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "How to Request Permanent Account Deletion and the 14-Day Grace Period",
    "summary": "Users can permanently delete their account and personal data with a 14-day grace period protecting against accidental deletion.",
    "notes": "During the 14-day grace period, you can cancel deletion anytime by signing back in.",
    "steps": [
      {
        "title": "Access Deletion Options in Settings",
        "description": "Go to Settings > Account & Security and scroll to the Danger Zone at the bottom.",
        "keywords": [
          "Delete Account",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Day Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling an Account Deletion Request Before the Deadline",
    "summary": "If you change your mind after scheduling account closure, you can restore your account in one tap.",
    "steps": [
      {
        "title": "Sign Back Into the Scheduled Account",
        "description": "Sign in using your email and password before the scheduled deletion date.",
        "keywords": [
          "Cancel Account Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Account Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Downloading a Copy of Your Personal Data and Activity Archive",
    "summary": "Data export lets you back up watch history, comments, and video metadata in JSON or CSV format.",
    "steps": [
      {
        "title": "Open Privacy & Data Settings",
        "description": "Navigate to Settings > Privacy & Data and choose Export My Data.",
        "keywords": [
          "Export Data",
          "Personal Archive"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Download Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking and Changing the Primary Email Address on KuroTube",
    "summary": "Updating your primary email ensures security alerts and notifications keep arriving if your old inbox is retired.",
    "steps": [
      {
        "title": "Go to Account & Security Settings",
        "description": "Open Settings and select Registered Email at the top of the Account & Security tab.",
        "keywords": [
          "Change Email",
          "Primary Email"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verify New Email",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profile Online Status and Community Availability",
    "summary": "You can control whether the green online indicator dot on your avatar is visible to creators and friends.",
    "steps": [
      {
        "title": "Open Profile Privacy Settings",
        "description": "Go to Profile > Settings > Privacy & Data.",
        "keywords": [
          "Online Status",
          "Profile Privacy"
        ]
      },
      {
        "title": "Toggle Presence Indicator On or Off",
        "description": "Switch Show Online Status on or off based on your privacy preference.",
        "keywords": [
          "Green Dot",
          "Privacy"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Profile and Preferences Across Phone and Tablet",
    "summary": "Playlists, playback progress, and display preferences automatically sync when you sign in on another device.",
    "steps": [
      {
        "title": "Use the Same Google or Email Account",
        "description": "Verify both devices are signed into the identical KuroTube account ID.",
        "keywords": [
          "Sync",
          "Multi-Device"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull to Refresh",
          "Watch Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Your Account Password Periodically in Security Settings",
    "summary": "Updating your password regularly helps protect creator accounts against credential leaks on third-party services.",
    "steps": [
      {
        "title": "Open the Change Password Form",
        "description": "Go to Settings > Account & Security and find the Change Password panel.",
        "keywords": [
          "Change Password",
          "Account Security"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Password",
          "New Password"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Public Profile Cards on Your Channel Page",
    "summary": "Your public profile card displays subscriber count, total videos, and a short summary visible to visitors.",
    "steps": [
      {
        "title": "Preview Your Public Channel",
        "description": "Open Profile and tap View Channel to inspect how visitors see your channel.",
        "keywords": [
          "View Channel",
          "Profile Card"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "Public Tabs",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding a Backup Phone Number for Emergency Recovery",
    "summary": "An active mobile phone number serves as a fast fallback if you lose access to your primary email inbox.",
    "steps": [
      {
        "title": "Open Account Security Settings",
        "description": "Navigate to Settings > Account & Security and choose Recovery Phone.",
        "keywords": [
          "Phone Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Verify the 6-Digit SMS Code",
        "description": "Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.",
        "keywords": [
          "SMS Code",
          "Country Code"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Account Suspension Notices",
    "summary": "Understand temporary suspension reasons and how to submit an official appeal if a restriction was triggered mistakenly.",
    "steps": [
      {
        "title": "Read the Notice Reason",
        "description": "Review the restriction details sent to your registered email or displayed in the sign-in banner.",
        "keywords": [
          "Account Suspended",
          "Policy Violation"
        ]
      },
      {
        "title": "Submit an Appeal via Support Form",
        "description": "Tap Submit Appeal and clearly explain the context so moderators can review your account status.",
        "keywords": [
          "Submit Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Setting Time Zone Preferences and Premiere Date Formats",
    "summary": "Time zone settings ensure anime Premiere countdowns and new episode release schedules reflect your local time accurately.",
    "steps": [
      {
        "title": "Open Display & App Settings",
        "description": "Go to Settings > Display & App and locate Time Zone.",
        "keywords": [
          "Time Zone",
          "Local Time"
        ]
      },
      {
        "title": "Enable Automatic Device Detection",
        "description": "Choose Follow System Time Zone or manually select a zone such as Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Business, VTuber Agency, and Music Label Brand Accounts",
    "summary": "Brand accounts allow multiple managers to operate an official channel without sharing the primary owner password.",
    "steps": [
      {
        "title": "Convert to a Brand Channel in Studio",
        "description": "Open Creator Studio > Channel Settings > Team Permissions.",
        "keywords": [
          "Brand Account",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Channel Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google One-Tap Sign-In Failures on Android",
    "summary": "If the Google sign-in prompt fails to appear or load your account, follow these Credential Manager troubleshooting steps.",
    "steps": [
      {
        "title": "Ensure Google Play Services Are Installed and Active",
        "description": "Check for Google Play Services updates on your Android device and verify at least one Google account is signed in.",
        "keywords": [
          "Google Play Services",
          "One-Tap"
        ]
      },
      {
        "title": "Use Alternative Email Sign-In",
        "description": "If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.",
        "keywords": [
          "Alternative Login",
          "Email Password"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Out Safely on Shared Devices",
    "summary": "Always sign out after using a borrowed phone or tablet so your watch history and KuroCoin balance remain protected.",
    "steps": [
      {
        "title": "Open the Account Menu in the Top-Right Corner",
        "description": "Tap your profile avatar in the header or open the Profile tab in the bottom navigation bar.",
        "keywords": [
          "Sign Out",
          "Shared Device"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Sign Out",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Guide to Watching 60FPS Ultra HD Anime and Resolution Settings",
    "summary": "KuroTube is built to play anime and action animation at native 60FPS high frame rates, delivering noticeably smoother fight choreography and visual effects than standard players.",
    "prerequisites": "Minimum internet connection speed of 10 Mbps for 1080p 60FPS and 25 Mbps for 4K UHD.",
    "notes": "If your internet speed fluctuates, KuroTube intelligently enables adaptive bitrate streaming to keep playback smooth.",
    "steps": [
      {
        "title": "Open Video Player Settings",
        "description": "While a video is playing, tap the screen to reveal the player controls, then tap the Gear (Settings) icon in the top-right corner.",
        "keywords": [
          "Player Controls",
          "Gear Icon",
          "Settings"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Video Quality",
          "60FPS Resolution",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Resolution",
        "description": "Select 1080p 60FPS or 4K 60FPS. The player transitions seamlessly without interrupting audio playback.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "How to Use Picture-in-Picture (PiP) and Mini Player",
    "summary": "Picture-in-Picture (PiP) lets you watch anime episodes in a floating mini window while using other apps or browsing KuroTube.",
    "prerequisites": "Picture-in-Picture (PiP) permission is enabled in your Android device system settings.",
    "notes": "To close the PiP window, simply drag it onto the dismiss X at the bottom of your screen.",
    "steps": [
      {
        "title": "Play Video in Standard or Fullscreen View",
        "description": "Start playing your chosen anime video, then tap the screen to display the player control bar.",
        "keywords": [
          "Control Bar",
          "Anime Video"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP Icon",
          "Dual Screen",
          "Home Button"
        ]
      },
      {
        "title": "Move and Resize the Mini Window",
        "description": "Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.",
        "keywords": [
          "Floating Window",
          "Pinch-to-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Mode and Screen Auto-Rotation Settings",
    "summary": "Theater Mode provides a cinematic viewing frame by widening the player across the viewport without hiding comments or descriptions.",
    "notes": "You can lock screen orientation to prevent accidental rotation using the Rotation Lock toggle in the quick player menu.",
    "steps": [
      {
        "title": "Open Video Display Controls",
        "description": "Tap the playing video screen and locate the Theater Mode icon on the right side of the control bar.",
        "keywords": [
          "Theater Mode",
          "Video Controls"
        ]
      },
      {
        "title": "Switch to Cinematic Fullscreen Orientation",
        "description": "Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.",
        "keywords": [
          "Fullscreen",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Subtitles, Timing Sync, and Text Styling",
    "summary": "KuroTube supports official and community multi-language subtitles with crisp, customizable typography tailored for smartphone screens.",
    "notes": "If subtitles lag behind character dialogue by a few milliseconds, use the Subtitle Sync slider in the advanced menu.",
    "steps": [
      {
        "title": "Turn On Closed Captions",
        "description": "Tap the CC icon on the player bar to enable subtitles immediately.",
        "keywords": [
          "CC Icon",
          "Closed Captions",
          "Subtitles"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "English",
          "Official Subtitles"
        ]
      },
      {
        "title": "Adjust Text Size and Background Contrast",
        "description": "Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.",
        "keywords": [
          "Subtitle Style",
          "Font Size",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Audio Tracks (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Selected anime titles on KuroTube include multi-track audio, allowing you to switch between original Japanese voice acting and official Indonesian dubbing.",
    "notes": "Dual audio availability depends on the licensing terms of each anime distributor on the platform.",
    "steps": [
      {
        "title": "Open Audio Track Menu",
        "description": "Tap the Gear icon on the player controls and choose Audio Track.",
        "keywords": [
          "Gear Icon",
          "Audio Track"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese Audio",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Saving Mobile Data and Optimizing Network Usage",
    "summary": "To reduce mobile data usage while traveling or on metered networks, KuroTube offers a smart Data Saver mode.",
    "notes": "Once your device reconnects to Wi-Fi, video quality automatically returns to your highest preference.",
    "steps": [
      {
        "title": "Open App Settings",
        "description": "Open Settings from the navigation sidebar or your profile icon.",
        "keywords": [
          "Settings",
          "Data Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "Data Saver",
          "480p Cap",
          "Cellular Network"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "How to Download Videos and Watch Offline",
    "summary": "You can save anime videos into local app storage to watch anytime on flights or in areas without mobile reception.",
    "prerequisites": "At least 500 MB of free internal storage space on your device.",
    "notes": "Downloaded videos are system-encrypted and stored securely inside KuroTube's internal app directory.",
    "steps": [
      {
        "title": "Select a Video to Download",
        "description": "Open the watch page of the anime video you want to save locally.",
        "keywords": [
          "Local Storage",
          "Download Video"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Download",
          "Offline Save",
          "Download Quality"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Offline Downloads",
          "Zero Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Video Playback Speed from 0.25x to 2.0x",
    "summary": "Adjust playback speed to break down sakuga animation frames in slow motion or speed through episode recaps.",
    "steps": [
      {
        "title": "Open Playback Speed Menu",
        "description": "Tap the Gear icon in the player and select Playback Speed.",
        "keywords": [
          "Playback Speed",
          "Slow Motion"
        ]
      },
      {
        "title": "Select Desired Speed Multiplier",
        "description": "Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, or 2.0x. Audio pitch is automatically preserved so voices stay natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Using Double-Tap Gestures to Fast-Forward and Rewind",
    "summary": "Skip scenes or replay key dialogue lines instantly without manually dragging the progress bar.",
    "steps": [
      {
        "title": "Double-Tap the Right or Left Side",
        "description": "Double-tap the right side of the player to skip forward 10 seconds, or the left side to rewind 10 seconds.",
        "keywords": [
          "Double Tap",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.",
        "keywords": [
          "Seek Interval",
          "Player Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Screen Brightness and Volume with Swipe Gestures",
    "summary": "In fullscreen mode, vertical swipes on either side adjust brightness and audio volume without opening system panels.",
    "steps": [
      {
        "title": "Swipe Left Side for Brightness",
        "description": "In fullscreen mode, swipe up or down on the left half of the screen to adjust display brightness.",
        "keywords": [
          "Screen Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Volume",
          "Audio Sync"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Skip Intro and Skip Outro Buttons",
    "summary": "During multi-episode marathons, the automatic Skip Intro button jumps you straight into the main story.",
    "steps": [
      {
        "title": "Enable Intro Markers in Player Settings",
        "description": "Go to Settings > Playback and enable Show Skip Intro & Outro Buttons.",
        "keywords": [
          "Skip Intro",
          "Outro",
          "Binge Watch"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Skip Button",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Chapters and Segment Timestamps",
    "summary": "Long-form videos such as anime reviews or OST compilations feature chapter markers so you can jump straight to specific segments.",
    "steps": [
      {
        "title": "View Segments on the Progress Bar",
        "description": "Notice the divider ticks along the progress bar beneath the player marking boundaries between chapters.",
        "keywords": [
          "Video Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Open Full Chapter List",
        "description": "Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.",
        "keywords": [
          "Chapter List",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Auto Loop Mode for Music Videos",
    "summary": "Listen to your favorite anime opening, OST, or remix on continuous repeat by enabling Loop mode.",
    "steps": [
      {
        "title": "Open Player Additional Options",
        "description": "Tap the Gear icon while playing a music video or any clip.",
        "keywords": [
          "Loop Video",
          "Repeat Playback"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Anime Music",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Next-Episode Autoplay",
    "summary": "Autoplay automatically queues and plays the next episode or related video after a 5-second countdown at the end.",
    "steps": [
      {
        "title": "Locate the Autoplay Toggle Above the Player",
        "description": "In the top player overlay or above the Up Next list, locate the Autoplay toggle switch.",
        "keywords": [
          "Autoplay",
          "Next Episode"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Autoplay Switch",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Using Screen Lock to Prevent Accidental Touches",
    "summary": "Touch lock disables all player buttons and gestures while you hold your phone comfortably.",
    "steps": [
      {
        "title": "Tap the Lock Icon in Fullscreen",
        "description": "Enter fullscreen mode and tap the Padlock (Screen Lock) icon on the bottom control bar.",
        "keywords": [
          "Screen Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Unlock with Tap and Hold",
        "description": "To restore player controls, tap the screen once and press and hold the Unlock button for 1 second.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Playing Video Audio in the Background with Screen Off",
    "summary": "Keep listening to otaku podcasts, anisong tracks, and anime discussions in the background even when switching apps or locking your screen.",
    "steps": [
      {
        "title": "Enable Background Play",
        "description": "Go to Settings > Playback and enable Play Audio in Background.",
        "keywords": [
          "Background Play",
          "Screen Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Notification",
          "Anisong Audio"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing the Up Next Queue Without Interrupting Playback",
    "summary": "Build a sequential queue of videos for your viewing session while the current video keeps playing smoothly.",
    "steps": [
      {
        "title": "Tap the Three-Dot Menu on a Recommended Video",
        "description": "While browsing suggested videos below the player, tap the three-dot menu on any video card.",
        "keywords": [
          "Play Queue",
          "Up Next"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Play Next",
          "Manage Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video to Fill the Entire Phone Screen (Zoom-to-Fill)",
    "summary": "Eliminate black pillarbox bars on tall smartphone displays (20:9 or 21:9) with an outward pinch gesture.",
    "steps": [
      {
        "title": "Enter Full Landscape Mode",
        "description": "Enter fullscreen mode first so the full display canvas is active.",
        "keywords": [
          "Zoom to Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform a Two-Finger Pinch Out",
        "description": "Spread two fingers across the video to expand to the bezel edges, and pinch inward to revert to native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Watching HDR Videos and High Dynamic Range Settings",
    "summary": "On modern OLED screens, HDR-tagged videos deliver richer colors and luminous contrast during anime battle effects.",
    "prerequisites": "Device features an HDR10-capable or OLED display panel.",
    "steps": [
      {
        "title": "Check the HDR Badge in Quality Menu",
        "description": "Tap Gear Icon > Video Quality and pick a resolution displaying the HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Display"
        ]
      },
      {
        "title": "Allow Automatic Peak Brightness",
        "description": "The player automatically boosts temporary peak brightness so dark-scene details remain clear.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videos to TV via Chromecast & Cast",
    "summary": "Enjoy anime on your Smart TV with family using wireless casting over the same Wi-Fi network.",
    "prerequisites": "Both your phone and Smart TV are connected to the same Wi-Fi network.",
    "steps": [
      {
        "title": "Tap the Cast Icon in the Player Corner",
        "description": "Tap the video player and press the screen-with-Wi-Fi (Cast) icon at the top.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Choose Target Device",
        "description": "Select your Smart TV or Chromecast from the list. Your phone then acts as a playback remote.",
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Player Diagnostics (Stats for Nerds)",
    "summary": "Monitor real-time telemetry such as active resolution, dropped frames, video codec, and network buffer health.",
    "steps": [
      {
        "title": "Enable Diagnostics in Settings",
        "description": "Go to Settings > Playback > Stats for Nerds and turn the toggle on.",
        "keywords": [
          "Stats for Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "Network Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Mode Around the Player",
    "summary": "Ambient Mode casts a subtle glow beneath the video frame that dynamically matches the anime scene's color palette.",
    "steps": [
      {
        "title": "Open Player Display Settings",
        "description": "While watching in standard portrait view, tap the Gear icon on the player controls.",
        "keywords": [
          "Ambient Mode",
          "Color Palette"
        ]
      },
      {
        "title": "Turn On Ambient Mode",
        "description": "Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.",
        "keywords": [
          "Dark Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Using Thumbnail Previews When Scrubbing the Timeline",
    "summary": "See live frame thumbnails right above your finger while dragging the timeline to locate the exact scene you want.",
    "steps": [
      {
        "title": "Touch and Hold the Scrubber Thumb",
        "description": "Place your finger on the playback scrubber dot and slide gently left or right.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward for Fine Precision Seeking",
        "description": "Drag your finger slightly upward while scrubbing to zoom into single-second seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Playing High-Resolution Audio for Concerts & Music Videos",
    "summary": "Videos tagged Music / MV deliver high-bitrate audio streams to preserve instrument clarity and vocal nuance.",
    "steps": [
      {
        "title": "Select HD Video Quality or Higher",
        "description": "Make sure Data Saver mode or low 240p resolution is not active.",
        "keywords": [
          "Hi-Res Audio",
          "Anime MV"
        ]
      },
      {
        "title": "Enable High-Quality Audio Priority in Settings",
        "description": "Under Settings > Playback, enable High-Quality Audio Priority for full-bitrate Opus/AAC streaming.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Stable Volume to Prevent Sudden Loudness Jumps",
    "summary": "Balances volume levels between quiet dialogue scenes and explosive action sequences for comfortable earphone listening.",
    "steps": [
      {
        "title": "Open Video Player Settings",
        "description": "Tap the Gear icon on the playing video and locate Additional Settings.",
        "keywords": [
          "Stable Volume",
          "Audio Normalization"
        ]
      },
      {
        "title": "Turn On Stable Volume",
        "description": "Turn on Stable Volume so dynamic range differences are leveled automatically in real time.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Setting a Sleep Timer for Late-Night Viewing",
    "summary": "Schedule automatic playback pause so videos don't keep running overnight if you fall asleep.",
    "steps": [
      {
        "title": "Open Sleep Timer Menu",
        "description": "Tap the Gear icon in the player and choose Sleep Timer.",
        "keywords": [
          "Sleep Timer",
          "Auto Pause"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End of Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Home Feed Video Previews (Inline Preview)",
    "summary": "As you scroll through the Home feed, cards can silently play a moving preview with captions so you can sample content before opening.",
    "steps": [
      {
        "title": "Open Home Feed Playback Settings",
        "description": "Go to Settings > Appearance & App > Playback in Feeds.",
        "keywords": [
          "Inline Preview",
          "Home Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Only",
          "Save Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Scheduled Premieres in Real Time",
    "summary": "Premieres let fans watch a brand-new episode or music video together at the exact same second alongside the creator.",
    "steps": [
      {
        "title": "Tap Notify Me on the Premiere Card",
        "description": "On a countdown Premiere card, tap Notify Me to receive an alert 5 minutes before broadcast begins.",
        "keywords": [
          "Premiere",
          "Notify Me"
        ]
      },
      {
        "title": "Join the Waiting Room and Live Chat",
        "description": "Open the watch page before the countdown ends to chat live with other fans and the creator.",
        "keywords": [
          "Waiting Room",
          "Live Chat"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Auto-Translated Subtitles When Your Language Is Missing",
    "summary": "Use smart AI subtitle translation to convert Japanese or English captions into your preferred language on the fly.",
    "steps": [
      {
        "title": "Turn On Subtitles First",
        "description": "Tap the CC icon and open Player Settings > Subtitles.",
        "keywords": [
          "Auto-Translate",
          "AI Captions"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target Language",
          "AI Translation"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Setting Separate Default Video Quality for Wi-Fi and Mobile Data",
    "summary": "Configure automatic quality profiles so the player defaults to 1080p60 on Wi-Fi and data-saving resolution on cellular networks.",
    "steps": [
      {
        "title": "Open Video Quality Preferences",
        "description": "Navigate to Settings > Playback > Quality Preferences.",
        "keywords": [
          "Quality Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Network Profile",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "How to Browse the 60FPS Vertical Feed in KuroShorts",
    "summary": "KuroShorts delivers snappy 60FPS vertical clips you can swipe through smoothly up or down.",
    "steps": [
      {
        "title": "Open the Shorts Tab in Navigation",
        "description": "Tap the KuroShorts icon on the bottom navigation bar on phones or the left sidebar on tablets.",
        "keywords": [
          "Shorts Tab",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Between Clips",
        "description": "Swipe up to advance to the next clip or swipe down to return to the previous one.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Trending Audio and Music From Another KuroShort",
    "summary": "Sample viral anisong tracks or sound clips from existing Shorts directly into your own vertical creation.",
    "steps": [
      {
        "title": "Tap the Spinning Audio Disc at Bottom Right",
        "description": "While watching a Short, tap the rotating music disc icon in the bottom-right corner.",
        "keywords": [
          "Audio Disc",
          "Trending Sound"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Use This Sound",
          "Shorts Camera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays in the KuroShorts Editor",
    "summary": "Add dialogue captions or punchline overlays that appear and disappear at exact moments in your Short.",
    "steps": [
      {
        "title": "Open the Shorts Editing Screen",
        "description": "After selecting or recording your vertical clip, tap the Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Shorts Editor"
        ]
      },
      {
        "title": "Adjust Text Display Duration",
        "description": "Type your text, tap the text bubble, and choose Timing to drag start and end points along the timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking a Long-Form Related Video Inside a KuroShort",
    "summary": "Send Shorts viewers straight to your full episode or long-form Anime MV using a clickable Related Video link.",
    "steps": [
      {
        "title": "Open Shorts Upload Details",
        "description": "On the upload details screen before publishing your Short, tap Related Video.",
        "keywords": [
          "Related Video",
          "Shorts Link"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Shorts Link",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Color Filters and Anime Effects in the Shorts Recorder",
    "summary": "Enhance your footage with color grading presets like cyberpunk neon, sakura pastel, or cinematic anime contrast.",
    "steps": [
      {
        "title": "Open the Filter Panel in Shorts Camera",
        "description": "Tap the Filters icon on the right toolbar of the Shorts camera interface.",
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview and Select Your Preset",
        "description": "Swipe through presets live and tap your favorite look before recording.",
        "keywords": [
          "Sakura Pastel",
          "Color Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Using Green Screen With Custom Anime Backgrounds",
    "summary": "Replace your physical background with photos or clips from your gallery while filming anime reactions.",
    "steps": [
      {
        "title": "Choose Green Screen in the Shorts Camera",
        "description": "Tap the Green Screen icon on the side toolbar of the Shorts camera.",
        "keywords": [
          "Green Screen",
          "Background"
        ]
      },
      {
        "title": "Pick Background Media and Adjust Position",
        "description": "Select a backdrop from your device, then pinch and drag to resize or reposition yourself.",
        "keywords": [
          "Anime Reaction",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Audio and Background Music Volume in Shorts",
    "summary": "Ensure your commentary voice stays crisp and intelligible over energetic anisong background tracks.",
    "steps": [
      {
        "title": "Open Volume Mixer in the Shorts Editor",
        "description": "While editing your clip, tap the Audio Mixer slider icon.",
        "keywords": [
          "Audio Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Music Track",
          "Original Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Long KuroTube Videos Into Shorts Clips",
    "summary": "Turn iconic long-form moments into KuroShorts clips with automatic attribution back to the original creator.",
    "steps": [
      {
        "title": "Tap Remix Below the Source Video",
        "description": "When watching a remix-enabled video, tap Remix and select Cut into a Short.",
        "keywords": [
          "Remix Shorts",
          "Auto Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting a Custom Cover Frame for Your KuroShort",
    "summary": "Pick the sharpest frame from your vertical video to represent it on your channel grid and search.",
    "steps": [
      {
        "title": "Tap the Pencil Icon on Cover Preview",
        "description": "On the Shorts upload details screen, tap the pencil icon over the cover thumbnail preview.",
        "keywords": [
          "Cover Frame",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Frame Picker",
          "Channel Profile"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, and Viewing Comments in the Shorts Player",
    "summary": "Learn quick controls in the vertical Shorts player, including reading replies and scrubbing to moments.",
    "steps": [
      {
        "title": "Tap Once to Pause and Resume",
        "description": "Tap the center of the screen to pause playback and reveal the bottom timeline scrubber.",
        "keywords": [
          "Pause Shorts",
          "Seek Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Shorts Comments",
          "Comment Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Saving Favorite Sounds for Upcoming Shorts Projects",
    "summary": "Bookmark popular music or dialogue clips to your personal collection so they are ready whenever you film.",
    "steps": [
      {
        "title": "Open the Shorts Audio Detail Page",
        "description": "Tap the song title or sound name at the bottom of the Shorts player.",
        "keywords": [
          "Save Sound",
          "Music Collection"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark Audio",
          "Saved Tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Using Hands-Free Countdown Recording Timers",
    "summary": "The 3s or 10s countdown timer lets cosplayers and dance cover creators get into position hands-free.",
    "steps": [
      {
        "title": "Tap the Stopwatch Icon in the Shorts Camera",
        "description": "On the right camera toolbar, tap Timer before starting your take.",
        "keywords": [
          "Camera Timer",
          "Cosplay Cover"
        ]
      },
      {
        "title": "Choose Countdown Delay and Stop Point",
        "description": "Pick a 3s or 10s delay and drag the marker to set where recording automatically stops.",
        "keywords": [
          "Countdown",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Recording Multi-Segment Shorts and Undoing the Last Clip",
    "summary": "Film multiple takes into one Short and undo your last take without losing earlier clips.",
    "steps": [
      {
        "title": "Tap or Hold Record for Each Segment",
        "description": "Record the first segment, pause, change camera angle, and record your next segment.",
        "keywords": [
          "Multi-Segment",
          "Clip Transition"
        ]
      },
      {
        "title": "Use Undo If a Take Goes Wrong",
        "description": "Tap the curved Undo arrow next to the record button to discard only the most recent segment.",
        "keywords": [
          "Undo Clip",
          "Previous Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Using the Align Tool for Seamless Cosplay Transitions",
    "summary": "The Align overlay displays a faint ghost of your previous clip’s last frame so outfit swaps line up seamlessly.",
    "steps": [
      {
        "title": "Record Your Opening Take First",
        "description": "Film your initial take in position, then pause recording.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Toggle On the Align Ghost Overlay",
        "description": "Tap the Align icon on the camera toolbar to match your pose to the previous frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding a Voiceover After Editing Your Shorts Clips",
    "summary": "Record commentary or narration over sakuga cuts once your visual timeline is assembled.",
    "steps": [
      {
        "title": "Open the Post-Capture Edit Screen",
        "description": "Confirm capture on the camera screen and tap the Microphone (Voiceover) icon at the bottom.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Record Voiceover Along the Timeline",
        "description": "Move the playhead where you want to speak and hold the microphone button to record.",
        "keywords": [
          "Timeline",
          "Voice Recording"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Reading Performance & Retention Analytics for KuroShorts",
    "summary": "Track Viewed vs. Swiped Away metrics in Studio to measure how effectively your first 3 seconds hook viewers.",
    "steps": [
      {
        "title": "Open the Shorts Content Tab in Creator Studio",
        "description": "Go to Creator Studio > Content > Shorts and select a clip.",
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Audience Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Feedback When Shorts Recommendations Do Not Fit Your Interests",
    "summary": "Help the KuroShorts feed filter out off-topic clips so recommendations focus on your favorite anime genres.",
    "steps": [
      {
        "title": "Open Three Dots on the Short",
        "description": "Tap the three-dot menu icon while viewing the Short.",
        "keywords": [
          "Not Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Do Not Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning On Auto Captions for KuroShorts Playback",
    "summary": "Follow spoken Shorts with automatic captions even while watching muted in public.",
    "steps": [
      {
        "title": "Tap Three Dots on the Shorts Screen",
        "description": "Inside the Shorts player, tap three dots and select Captions.",
        "keywords": [
          "Shorts Captions",
          "Muted Mode"
        ]
      },
      {
        "title": "Select an Available Caption Language",
        "description": "Select English or Bahasa Indonesia to show synchronized captions above the title area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Stickers Inside KuroShorts",
    "summary": "Ask viewers to vote on favorite characters or next episode ideas directly via interactive Shorts poll stickers.",
    "steps": [
      {
        "title": "Choose Poll or Q&A Sticker in Editor",
        "description": "Tap the Stickers icon on the Shorts edit screen after recording.",
        "keywords": [
          "Poll Sticker",
          "Viewer Interaction"
        ]
      },
      {
        "title": "Fill in Your Question and Answer Choices",
        "description": "Enter a short prompt with 2 to 4 choices and position it inside the safe screen area.",
        "keywords": [
          "Quick Poll",
          "Safe Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroShorts Clips to Messaging Apps or Social Media",
    "summary": "Share direct links or export vertical clips with your channel watermark for cross-platform promotion.",
    "steps": [
      {
        "title": "Tap the Share Arrow on the Shorts Screen",
        "description": "Tap the Share arrow on the right-hand action column.",
        "keywords": [
          "Share Shorts",
          "Copy Link"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "Short URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Clip Cuts Automatically to Music Beats",
    "summary": "Auto-Beat Sync trims a sequence of photos or anime cuts automatically to match the tempo of your chosen track.",
    "steps": [
      {
        "title": "Select Multiple Gallery Clips for Shorts",
        "description": "Tap Gallery in the Shorts camera and pick 3 to 10 clips or photos.",
        "keywords": [
          "Auto-Beat Sync",
          "AMV Shorts"
        ]
      },
      {
        "title": "Enable Auto Beat Sync",
        "description": "Pick your music track first, then toggle Sync to Beat so cuts snap cleanly to the rhythm.",
        "keywords": [
          "Song Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts Quality After Upload",
    "summary": "Avoid excessive recompression and wait for server-side HD/60FPS encoding to finish cleanly.",
    "steps": [
      {
        "title": "Export at 1080x1920 With Sufficient Bitrate",
        "description": "Export at 12–18 Mbps at 60FPS using MP4 H.264 before uploading to Shorts.",
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait for HD Processing Before Publishing",
        "description": "Keep your upload Unlisted for 5–10 minutes until HD 60FPS transcoding finishes before switching to Public.",
        "keywords": [
          "HD Processing",
          "Public Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Video File Formats and Specification Standards in KuroTube Studio",
    "summary": "KuroTube Studio supports a variety of modern video file formats with high compression efficiency to deliver the best visual quality for the community.",
    "notes": "The maximum file size per video uploaded via KuroCreator Studio is 10 GB per video.",
    "steps": [
      {
        "title": "Ensure Compatible Container Format",
        "description": "The system supports MP4, WebM, and MKV file containers. We strongly recommend using H.264, H.265 (HEVC), or AV1 video codecs for maximum streaming efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Check Aspect Ratio and Resolution",
        "description": "Use a 16:9 (horizontal) aspect ratio for standard videos with a minimum resolution of 1280x720 (720p) up to 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Resolution",
          "4K Resolution"
        ]
      },
      {
        "title": "Adjust Frame Rate and Audio Settings",
        "description": "KuroTube supports constant frame rates up to 60 FPS. For audio tracks, use AAC Stereo or Opus codecs with a minimum bitrate of 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guide to Producing and Uploading Vertical KuroShorts Videos",
    "summary": "KuroShorts is a powerful way for creators to share anime sakuga clips, meme compilations, or music snippets up to 60 seconds long in vertical format.",
    "notes": "KuroShorts automatically supports seamless looping playback with gapless music synchronization.",
    "steps": [
      {
        "title": "Prepare a Vertical Video",
        "description": "Make sure your video has a 9:16 vertical aspect ratio (1080x1920 resolution) and a duration not exceeding 60 seconds.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Second Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Add (+) Button",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Shorts Feed",
          "Anime Category"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guide to Creating and Setting Eye-Catching Anime Thumbnails",
    "summary": "The thumbnail is the first element prospective viewers see on the home feed. High-quality thumbnails are proven to boost your video's click-through rate (CTR).",
    "notes": "Avoid low-resolution images or overly small text so thumbnails remain crisp and legible on smartphone screens.",
    "steps": [
      {
        "title": "Prepare a High-Quality Image File",
        "description": "Create a 1280x720 pixel image (16:9 aspect ratio) under 5 MB in PNG or WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Upload the Image in the Studio Form",
        "description": "In the video upload details step, tap the Upload Custom Thumbnail area and pick the image from your device storage.",
        "keywords": [
          "Custom Thumbnail",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy for Anime Video Titles, Category Tags, and Descriptions",
    "summary": "Using accurate anime keywords in titles and tags helps the KuroTube algorithm recommend your work to the right audience.",
    "notes": "Use the description to list creator social links, background music credits, and chapter timestamps.",
    "steps": [
      {
        "title": "Write an Informative Title",
        "description": "Include the anime title, episode number or video theme, and visual quality tags such as [60FPS] or [Anime MV].",
        "keywords": [
          "Informative Title",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary Category",
          "Anime MV",
          "Music"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Rules, Background Music Licensing, and the ContentID System",
    "summary": "KuroTube upholds intellectual property protection for anime studio licensors and music composers worldwide.",
    "notes": "A ContentID copyright claim will not restrict playback of your video unless the rights holder submits a specific takedown request.",
    "steps": [
      {
        "title": "Understand Fair Use Policy",
        "description": "AMVs (Anime Music Videos), reviews, and visual analyses are allowed as long as they contain creative transformation and do not re-upload full anime episodes without permission.",
        "keywords": [
          "Fair Use",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "When a video is uploaded, KuroTube's ContentID scanner matches audio against our licensing database. If officially licensed music is detected, an automatic copyright claim is shared with the rights holder.",
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Music License"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automatically Scheduling Video Publish Dates and Times",
    "summary": "Upload multiple videos over the weekend and set automated release schedules so your channel stays consistent every day.",
    "steps": [
      {
        "title": "Open the Visibility Step While Uploading",
        "description": "In the Studio Upload Video form, proceed to the final Visibility stage.",
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": "Set Date, Time, and Time Zone",
        "description": "Choose the Schedule option, set the date and optimal release hour for your audience, then tap Save Schedule.",
        "keywords": [
          "Auto Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Setting Up a Premiere for Music Video Releases or Special Episodes",
    "summary": "Premiere pairs a new video launch with live chat and a cinematic countdown, turning the release into a shared theater event with your community.",
    "steps": [
      {
        "title": "Schedule the Video and Check Set as Premiere",
        "description": "In the upload Visibility menu, select Schedule and check the Set as Premiere box.",
        "keywords": [
          "Set Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Choose a Countdown Theme and Share the Link",
        "description": "Pick a 2-minute visual countdown theme and share the watch page link before the event begins.",
        "keywords": [
          "Countdown Theme",
          "Watch Page"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Uploading Multi-Language Subtitle Files in SRT, VTT, or ASS Format",
    "summary": "Support international audiences by attaching multiple subtitle files translated into different languages.",
    "steps": [
      {
        "title": "Open the Subtitles Menu in Studio Video Details",
        "description": "Go to Creator Studio > Content, select the desired video, and tap the Subtitles tab.",
        "keywords": [
          "Upload SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Language",
          "Time Sync"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Video Chapters (Timestamps) in Descriptions for Easy Navigation",
    "summary": "Adding sequential timestamps in the video description automatically splits the player scrubber into clean chapter segments.",
    "steps": [
      {
        "title": "Start the Timestamp List at 00:00",
        "description": "In the Studio video description box, start the first list line with 00:00 followed by the opening chapter title.",
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "Video Description"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring End Screens to Recommend Next Videos",
    "summary": "Use the final 5 to 20 seconds of a video to display a Subscribe button along with links to your other playlists or videos.",
    "steps": [
      {
        "title": "Open the End Screen Editor in Studio",
        "description": "Select a video at least 25 seconds long in Creator Studio, then open Editor > End Screen.",
        "keywords": [
          "End Screen",
          "Outro Cards"
        ]
      },
      {
        "title": "Add Video, Playlist, or Subscribe Elements",
        "description": "Pick an available template layout, adjust the card positions, and tap Save.",
        "keywords": [
          "Subscribe Element",
          "Card Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Setting a Channel Trailer for New Visitors",
    "summary": "Automatically showcase an introduction video or your best work at the very top of your channel page.",
    "steps": [
      {
        "title": "Open Channel Customization in Studio",
        "description": "Go to Creator Studio > Customization > Layout.",
        "keywords": [
          "Channel Trailer",
          "Channel Layout"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "New Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Pending or Incomplete Video Upload Drafts",
    "summary": "Videos still uploading or missing required metadata are automatically saved as Drafts until you are ready to publish them.",
    "steps": [
      {
        "title": "Access the Drafts Filter in Content",
        "description": "Open Creator Studio > Content and filter the visibility status to Drafts.",
        "keywords": [
          "Upload Drafts",
          "Content Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Complete Metadata",
          "Delete Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Titles, Descriptions, and Thumbnails After Publishing",
    "summary": "Optimize metadata or test updated thumbnails whenever a published video's click-through rate has room to grow.",
    "steps": [
      {
        "title": "Select the Video from Studio Content List",
        "description": "Open Creator Studio > Content and tap the Edit (pencil) icon on the target video.",
        "keywords": [
          "Edit Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Change Thumbnail",
          "Save Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Start, Middle, or End Video Segments via Studio Editor",
    "summary": "Remove overly long waiting screens or post-livestream mistakes without having to delete and re-upload your video.",
    "steps": [
      {
        "title": "Open Trim & Cut Tool in Studio",
        "description": "Go to video details in Creator Studio and choose Editor > Trim & Cut.",
        "keywords": [
          "Trim & Cut",
          "Video Editor"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "Middle Cut",
          "Server Processing"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Age Restrictions (18+) and Audience Labeling",
    "summary": "Ensure mature-themed anime, intense horror, or graphic action scenes are labeled accurately for community compliance.",
    "steps": [
      {
        "title": "Open the Audience Section in Upload Details",
        "description": "In the Studio upload/edit form, scroll down to the Audience & Age Restriction section.",
        "keywords": [
          "Age Restriction",
          "18+ Content"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Community Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Paid Promotion and Sponsorship Disclosure Labels",
    "summary": "Viewer transparency is required whenever your video includes paid product reviews, game sponsorships, or endorsements.",
    "steps": [
      {
        "title": "Open Advanced Options in Video Details",
        "description": "Open the Edit Video page in Studio and tap Show More.",
        "keywords": [
          "Paid Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Check My Video Contains Paid Promotion",
        "description": "Enable the disclosure checkbox so a brief notice banner appears at the start of playback.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding the Views, Watch Time, and Subscriber Growth Analytics Dashboard",
    "summary": "Track your channel growth in real time through key metric charts in the Creator Studio dashboard.",
    "steps": [
      {
        "title": "Open the Analytics Tab in Creator Studio",
        "description": "Tap the Analytics menu on your channel to view a 28-day performance overview.",
        "keywords": [
          "Channel Analytics",
          "Watch Hours"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Audience Retention Graphs and Drop-off Points",
    "summary": "The retention curve highlights the exact seconds where viewers skip ahead, replay, or leave your video.",
    "steps": [
      {
        "title": "Select a Specific Video in Analytics",
        "description": "Open Analytics > Content and choose a full-length video to inspect retention details.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks and Valleys on the Chart",
        "description": "Tap spike points to spot the most replayed scenes and improve sections where viewers commonly drop off.",
        "keywords": [
          "Peak Moments",
          "Content Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Audience Demographics and Active Viewer Hours",
    "summary": "Learn age brackets, geographic regions, and the peak hours when your subscribers are most active on KuroTube.",
    "steps": [
      {
        "title": "Open the Audience Sub-tab in Analytics",
        "description": "On the Creator Studio Analytics page, switch the top tab to Audience.",
        "keywords": [
          "Audience Demographics",
          "Active Hours"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Upload Schedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Channel Analytics Reports as CSV and Spreadsheets",
    "summary": "Download complete video performance tables for sponsor decks or production team archives.",
    "steps": [
      {
        "title": "Enter Studio Analytics Advanced Mode",
        "description": "Open Analytics in Creator Studio and select View More / Advanced Mode.",
        "keywords": [
          "CSV Export",
          "Sponsor Report"
        ]
      },
      {
        "title": "Tap the Export Icon in the Top Right",
        "description": "Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.",
        "keywords": [
          "Video Metrics",
          "Download Report"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting a Live Stream for Gameplay or Drawing Sessions",
    "summary": "Interact live with the anime fan community through live streams up to 1080p 60FPS.",
    "prerequisites": "Verified account with no active guideline strikes in the past 90 days.",
    "steps": [
      {
        "title": "Open Go Live from the Create (+) Button",
        "description": "Tap the Add (+) button and pick Go Live, or configure your Stream Key from the Studio dashboard.",
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Live"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Low Latency for Live Streaming",
    "summary": "Minimize the delay between your mic audio and viewer responses in Live Chat to under 2 seconds.",
    "steps": [
      {
        "title": "Open the Live Control Room in Studio",
        "description": "Before pressing Go Live, scroll to Stream Settings in the Live Control Room.",
        "keywords": [
          "Ultra-Low Latency",
          "Live Control Room"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Live Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives After a Live Stream Ends",
    "summary": "Save live stream recordings as VOD videos so viewers who missed the broadcast can watch on demand.",
    "steps": [
      {
        "title": "Set Post-Stream Archive to Public or Unlisted",
        "description": "In the Live Control Room, set post-stream visibility to Unlisted if you plan to trim the intro before making it public.",
        "keywords": [
          "VOD Archive",
          "Post-Live"
        ]
      },
      {
        "title": "Wait for Chat Replay Processing",
        "description": "Live chat logs automatically sync with the VOD replay within a few minutes after the broadcast ends.",
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing an Erroneous ContentID Copyright Claim",
    "summary": "If your video uses royalty-free or properly licensed audio yet receives an inaccurate claim, submit a dispute directly in Studio.",
    "steps": [
      {
        "title": "Open Claim Details on the Affected Video",
        "description": "In Creator Studio > Content, tap the Copyright Claim badge in the Restrictions column and choose View Details.",
        "keywords": [
          "ContentID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": "Choose Dispute Reason and Attach License",
        "description": "Select \"I hold an official license\" or \"Original work\", attach your license proof code, and submit.",
        "keywords": [
          "License Proof",
          "Royalty-Free"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Copyright Strikes vs. Standard Claims",
    "summary": "Understand the legal implications and recovery steps if your channel receives a formal copyright takedown strike.",
    "steps": [
      {
        "title": "Check the Strikes Panel in Studio Dashboard",
        "description": "Open the Creator Studio Dashboard to check for any active strikes and their expiration dates.",
        "keywords": [
          "Copyright Strike",
          "Active Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Days",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Using the KuroTube Royalty-Free Audio Library (KuroAudio Library)",
    "summary": "Download hundreds of free lo-fi instrumentals, anime orchestral tracks, and sound effects with zero copyright claim worries.",
    "steps": [
      {
        "title": "Open Audio Library in Creator Studio",
        "description": "Open Creator Studio and select the music note icon (Audio Library) from the navigation menu.",
        "keywords": [
          "KuroAudio Library",
          "Royalty-Free"
        ]
      },
      {
        "title": "Filter by Mood and Download Tracks",
        "description": "Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.",
        "keywords": [
          "Anime Lo-fi",
          "Sound Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Using Default Description Templates to Speed Up Uploads",
    "summary": "Set default text such as donation links, gear credits, and standard hashtags to pre-fill on every new video upload.",
    "steps": [
      {
        "title": "Go to Studio Settings > Upload Defaults",
        "description": "Open Creator Studio > Settings (gear icon) and choose the Upload Defaults tab.",
        "keywords": [
          "Upload Defaults",
          "Description Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Default Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Info Cards During Video Playback",
    "summary": "Show a subtle floating link in the top-right corner of the video whenever you reference a previous episode or related playlist.",
    "steps": [
      {
        "title": "Select Cards in the Studio Video Editor",
        "description": "Open video details > Editor > Info Cards.",
        "keywords": [
          "Info Cards",
          "Floating Links"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Timestamp",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Channel Sections to Organize Your Channel Home",
    "summary": "Keep your channel homepage neatly organized with dedicated shelves for Anime MVs, KuroShorts, Popular Series, and Latest Uploads.",
    "steps": [
      {
        "title": "Open Layout Customization in Studio",
        "description": "Navigate to Creator Studio > Customization > Layout > Featured Sections.",
        "keywords": [
          "Sections",
          "Channel Home"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Featured Playlists"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Visibility: Public, Unlisted, and Private",
    "summary": "Know when to use Unlisted for link-only previews versus Private for internal channel archives.",
    "steps": [
      {
        "title": "Choose Visibility Status When Uploading or Editing",
        "description": "Open the Visibility dropdown on the video details page inside Creator Studio.",
        "keywords": [
          "Public",
          "Unlisted",
          "Private"
        ]
      },
      {
        "title": "Apply the Visibility That Fits Your Needs",
        "description": "Choose Public for search discovery, Unlisted for link-shared client previews, or Private so only your account can view it.",
        "keywords": [
          "Unlisted",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Guide to Using Danmaku (Real-Time Floating Screen Comments)",
    "summary": "Danmaku lets viewer comments glide directly across the video frame at exact timestamps, creating an exciting shared watch-party atmosphere.",
    "notes": "Danmaku comments are moderated automatically to prevent profanity or spam from obstructing the video.",
    "steps": [
      {
        "title": "Turn On Danmaku Screen Overlay",
        "description": "Tap the Danmaku speech-bubble icon on the bottom player bar to show or hide floating comments.",
        "keywords": [
          "Danmaku Toggle",
          "Floating Comments",
          "Player Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Time Reaction",
          "Video Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Speed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Comment Moderation, Spoiler Tags, and Profanity Filtering",
    "summary": "Creators have full control to keep comment sections clean, welcoming, and free from unwanted anime spoilers.",
    "notes": "Viewers can also hide [SPOILER]-tagged comments by enabling anti-spoiler protection in their profile settings.",
    "steps": [
      {
        "title": "Open Creator Community Settings",
        "description": "Go to KuroCreator Studio > Settings > Community Filters.",
        "keywords": [
          "KuroCreator Studio",
          "Community Filters"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "Blocked Words",
          "Spoiler Filter",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Comments, Hate Speech, and Spam",
    "summary": "KuroTube is built on mutual respect. Users can report harassment, scams, or hate speech for prompt moderation.",
    "notes": "Reporter identities remain strictly confidential and are never disclosed to the reported account.",
    "steps": [
      {
        "title": "Open the Menu on the Target Comment",
        "description": "Tap the vertical three-dot icon beside the comment you want to report.",
        "keywords": [
          "Three Dots",
          "Comment Menu"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Report Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Report",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning a Top Comment on Your Channel Video",
    "summary": "Creators can pin an important comment at the top of the thread for corrections, credit links, or announcements.",
    "steps": [
      {
        "title": "Locate the Comment to Pin",
        "description": "Open the comment thread on your channel video and tap the three-dot icon beside the comment.",
        "keywords": [
          "Pin Comment",
          "Top Comment"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Top Comment",
          "Confirm"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving a Creator Heart and Replying to Viewers",
    "summary": "Highlight great viewer comments using the Creator Heart badge featuring your channel avatar.",
    "steps": [
      {
        "title": "Tap the Heart Icon Under a Viewer Comment",
        "description": "While signed in as the channel owner, tap the heart icon next to the thumbs-up button.",
        "keywords": [
          "Creator Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Notification",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Text, Image, and GIF Posts in Your Channel Community Tab",
    "summary": "Share behind-the-scenes updates, artwork sketches, or memes with subscribers without uploading a full video.",
    "steps": [
      {
        "title": "Open the Community Tab on Your Channel",
        "description": "Open Your Channel, switch to the Community tab, and tap Create Post.",
        "keywords": [
          "Community Tab",
          "GIF Posts"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "Community Images",
          "Channel Updates"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Text and Image Polls in the Community Tab",
    "summary": "Let your audience vote on which anime title you should review next with instant polls.",
    "steps": [
      {
        "title": "Choose Poll Mode in Community Composer",
        "description": "On your channel Community tab, tap the Poll icon in the bottom toolbar.",
        "keywords": [
          "Community Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "Image Poll",
          "Answer Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Slow Mode in Live Chat",
    "summary": "Prevent chat flooding when thousands of viewers talk simultaneously by adding a cooldown between messages.",
    "steps": [
      {
        "title": "Open Chat Settings in Live Control Room",
        "description": "In Live Streaming or Premiere controls, tap the gear icon inside the Live Chat panel.",
        "keywords": [
          "Slow Mode",
          "Live Chat"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Message Interval",
          "Live Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Subscribers-Only Live Chat",
    "summary": "Keep live conversations focused and protected from spam bots by restricting chat to channel subscribers.",
    "steps": [
      {
        "title": "Open Live Chat Participant Settings",
        "description": "Tap the three-dot menu at the top of the live chat box during a stream.",
        "keywords": [
          "Subscribers Only",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "Subscription Requirement",
          "Managed Chat"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Community Moderators to Supervise Live Chat",
    "summary": "Grant trusted community members permission to remove rule-breaking messages or timeout spammers.",
    "steps": [
      {
        "title": "Add a User Handle to the Moderator List",
        "description": "Go to Creator Studio > Settings > Community > Moderators.",
        "keywords": [
          "Chat Moderator",
          "Wrench Icon"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Using [SPOILER] Tags and Episode Discussion Etiquette",
    "summary": "Protect viewers who have not watched the latest episode yet by marking plot details with spoiler tags.",
    "steps": [
      {
        "title": "Start Comments with the [SPOILER] Tag",
        "description": "Type [SPOILER] at the beginning of your comment before writing recent anime or manga plot details.",
        "keywords": [
          "Spoiler Tag",
          "Community Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tap to Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Personal Anti-Spoiler Protection in Comments & Danmaku",
    "summary": "Automatically hide spoiler-tagged comments and blocked keywords while catching up on ongoing anime series.",
    "steps": [
      {
        "title": "Open Privacy & Community Settings",
        "description": "Go to Settings > Privacy & Data > Anti-Spoiler Filter.",
        "keywords": [
          "Anti-Spoiler",
          "Viewer Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Hide Spoilers",
          "Collapsed Comments"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Inside Comments",
    "summary": "Link exact scene times in your comments so readers can jump straight to that moment in one tap.",
    "steps": [
      {
        "title": "Type MM:SS Time Format in Your Comment",
        "description": "Write timestamps like 03:45 or 12:08 inside your comment text.",
        "keywords": [
          "Comment Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Post to Convert into Clickable Blue Links",
        "description": "KuroTube turns timestamps into clickable blue seek links for the video player.",
        "keywords": [
          "Blue Link",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, and Strikethrough Text in Comments",
    "summary": "Highlight key points in anime reviews or dialogue quotes using simple text formatting syntax.",
    "steps": [
      {
        "title": "Wrap Words with Formatting Symbols",
        "description": "Wrap text with asterisks (*bold*), underscores (_italic_), or hyphens (-strikethrough-).",
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Post and Verify Rendered Style",
        "description": "Once posted, your comment displays with the applied formatting.",
        "keywords": [
          "Comment Style",
          "Review"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out and Hiding Users From Your Channel",
    "summary": "Keep discussions peaceful by hiding disruptive users so their comments no longer appear on your videos.",
    "steps": [
      {
        "title": "Tap Three Dots on the Disruptive Comment",
        "description": "Open the options next to the user sending spam or insults.",
        "keywords": [
          "Block User",
          "Hide User"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Channel Hide",
          "Community Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sending Tako Mascot Expression Stickers in Live Chat & Comments",
    "summary": "Show your enthusiasm using official animated stickers of Tako, the cute blue mascot, with 12 expressions.",
    "steps": [
      {
        "title": "Tap the Sticker Icon in the Message Input Box",
        "description": "Inside the comment or Live Chat bar, tap the sticker icon on the right side.",
        "keywords": [
          "Tako Stickers",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Pick a Tako Sticker and Send",
        "description": "Choose expressions such as Love, Excited, Thumbs-Up, or Surprised to drop them into chat.",
        "keywords": [
          "Tako Chibi",
          "Live Chat"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Creators or Users with @handle Tags",
    "summary": "Tag friends or creators in discussions so they receive direct reply notifications.",
    "steps": [
      {
        "title": "Type @ Followed by the Handle Name",
        "description": "While composing a comment or reply, type @ followed by the first letters of the username.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Select the Account from Autocomplete",
        "description": "Tap the matching account in the popup list to link the mention notification properly.",
        "keywords": [
          "Autocomplete",
          "Tag Notification"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Colors and Screen Position (Top/Bottom)",
    "summary": "Style your Danmaku message as pinned top/bottom captions for translation notes or special reactions.",
    "steps": [
      {
        "title": "Tap the Palette Icon Beside Danmaku Input",
        "description": "When typing a Danmaku comment below the player, tap the color palette icon.",
        "keywords": [
          "Danmaku Colors",
          "Text Position"
        ]
      },
      {
        "title": "Choose Color and Display Mode",
        "description": "Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Display Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Comments Held for Review in Creator Studio",
    "summary": "Comments containing suspicious links or sensitive terms are held until you approve or remove them.",
    "steps": [
      {
        "title": "Open Comments in Creator Studio",
        "description": "Go to Creator Studio > Community > Held for Review tab.",
        "keywords": [
          "Held for Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Comment",
          "Delete Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling or Disabling Comments on Specific Videos",
    "summary": "Creators can pause comments on an individual video or require approval before publishing.",
    "steps": [
      {
        "title": "Open Video Details in Studio",
        "description": "Select the target video in Creator Studio > Content and open Comments & Ratings.",
        "keywords": [
          "Disable Comments",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold All",
          "Video Settings"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Comments by Top or Newest First",
    "summary": "Switch comment sorting to read top-voted discussions or monitor the freshest live reactions chronologically.",
    "steps": [
      {
        "title": "Tap Sort By in the Comment Header",
        "description": "Below the video player, tap the Sort icon beside the Comments heading.",
        "keywords": [
          "Sort Comments",
          "Top vs Newest"
        ]
      },
      {
        "title": "Choose Top Comments or Newest First",
        "description": "Select Newest First to view incoming comments in reverse chronological order.",
        "keywords": [
          "Chronological",
          "Top Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating and Sharing 5–60 Second Video Clips",
    "summary": "Turn funny moments or epic anime scenes into loopable 5–60 second shareable clips.",
    "steps": [
      {
        "title": "Tap the Scissors (Clip) Button Below the Player",
        "description": "While watching a video, scroll the action row beneath the title and tap Create Clip.",
        "keywords": [
          "Create Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Link",
          "60-Second Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "How Like and Dislike Affect Recommendations",
    "summary": "Like and Dislike signals tune your Home recommendations while providing private creator feedback.",
    "steps": [
      {
        "title": "Tap Thumbs Up to Save to Liked Videos",
        "description": "Videos you like are automatically saved to your Liked Videos playlist in Library.",
        "keywords": [
          "Liked Videos",
          "Like Button"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "Private Feedback",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Comment Reply and Community Activity Notifications",
    "summary": "Choose whether to receive alerts for replies, mentions, or community polls from subscribed channels.",
    "steps": [
      {
        "title": "Open App Notification Settings",
        "description": "Tap the bell icon, then tap the gear icon on the Notifications page.",
        "keywords": [
          "Reply Alerts",
          "Notification Bell"
        ]
      },
      {
        "title": "Toggle Notification Categories",
        "description": "Toggle Replies to my comments, Mentions, and Community Posts as desired.",
        "keywords": [
          "Mentions",
          "Community Posts"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Custom Blocked Words for Live Chat Moderation",
    "summary": "Automatically filter external links, gambling spam, and profanity using channel-wide blocklists.",
    "steps": [
      {
        "title": "Open Blocked Words in Community Settings",
        "description": "Go to Creator Studio > Settings > Community > Automated Filters.",
        "keywords": [
          "Blocked Words",
          "Automated Filters"
        ]
      },
      {
        "title": "Separate Keywords by Commas and Enable Block Links",
        "description": "Enter comma-separated blocked terms and enable Block URLs in new comments.",
        "keywords": [
          "Block URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting a Review If Your Comment Was Mistakenly Removed",
    "summary": "If a respectful anime comment was held due to false-positive keyword matching, you can submit it for review.",
    "steps": [
      {
        "title": "Check the Comment Removal Notice",
        "description": "Open the system notice regarding the held or removed comment and review the flagged part.",
        "keywords": [
          "Comment Review",
          "AI Filter"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Comment Appeal",
          "Help Center"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding My KuroCoin Digital Currency and Exchange Rate",
    "summary": "KuroCoin is KuroTube's official digital currency, fixed at 1 KuroCoin = Rp 1,000 (or $0.10) for creator support transactions.",
    "steps": [
      {
        "title": "Open My KuroCoin Wallet",
        "description": "Open the navigation Drawer or Sidebar and select My KuroCoin.",
        "keywords": [
          "My KuroCoin",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Balance"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "How to Top Up KuroCoin Bundles from the Wallet Page",
    "summary": "Top up your KuroCoin balance with tiered bundles that include bonus coins for sending gifts and subscribing to VIP channels.",
    "steps": [
      {
        "title": "Tap Buy Coins in the Wallet",
        "description": "Open the My KuroCoin page and tap the Buy Coins button.",
        "keywords": [
          "Top Up",
          "Buy Coins"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "Coin Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guide to Top-Up Payments Using Dynamic QRIS Codes",
    "summary": "KuroTube's Dynamic QRIS system generates a unique QR code per transaction compatible with Indonesian banking apps and e-wallets.",
    "steps": [
      {
        "title": "Choose QRIS at Checkout",
        "description": "In the Top Up payment modal, select QRIS to generate a dynamic QR code with the exact payable amount.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan or Save the QR Image Before Expiration",
        "description": "Scan the QR code using your mobile banking or e-wallet app within the displayed payment countdown.",
        "keywords": [
          "Mobile Banking",
          "Payment Window"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "How to Top Up Using GoPay Digital Wallet",
    "summary": "Complete KuroCoin top-ups quickly using the GoPay account linked on your Android phone.",
    "steps": [
      {
        "title": "Select GoPay from Payment Methods",
        "description": "On the KuroCoin checkout screen, choose GoPay and tap Continue to Payment.",
        "keywords": [
          "GoPay",
          "Instant Payment"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "GoPay PIN",
          "Confirm Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "How to Top Up Using DANA Digital Wallet",
    "summary": "Use your DANA balance or linked bank card inside DANA to buy KuroCoin bundles with zero hidden fees.",
    "steps": [
      {
        "title": "Choose DANA Payment Method",
        "description": "Tap DANA in the My KuroCoin payment selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Verify Phone Number and DANA PIN",
        "description": "Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Coins"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "How to Top Up Using OVO Digital Wallet",
    "summary": "Pay for KuroCoin bundles using your OVO-registered phone number via OVO push notification approval.",
    "steps": [
      {
        "title": "Select OVO and Enter Registered Phone Number",
        "description": "Select OVO on the payment screen and enter the mobile number linked to your OVO account.",
        "keywords": [
          "OVO",
          "Push Notification"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Confirm OVO",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "How to Top Up Using ShopeePay and LinkAja",
    "summary": "Support your favorite anime creators seamlessly using your ShopeePay or LinkAja balance directly from the wallet.",
    "steps": [
      {
        "title": "Select ShopeePay or LinkAja Logo",
        "description": "In the KuroCoin Top Up form, tap ShopeePay or LinkAja and press Pay Now.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Complete Payment in the Linked Wallet App",
        "description": "Enter your e-wallet security PIN and return to KuroTube to see your updated balance.",
        "keywords": [
          "Security PIN",
          "Balance Update"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Sending Animated Gifts and Support Stickers During Live Streams",
    "summary": "Show direct appreciation to streamers and anime creators during live broadcasts with animated KuroCoin gifts.",
    "steps": [
      {
        "title": "Tap the Gift Box Icon in Live Chat",
        "description": "While watching a Live Stream or Premiere, tap the gift icon beside the live chat input.",
        "keywords": [
          "Animated Gift",
          "Live Chat"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Send Gift",
          "Creator Support"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sending Highlighted Super Danmaku Messages in Videos & Live",
    "summary": "Super Danmaku pins your question or shout-out to the top of chat with a vibrant highlighted background.",
    "steps": [
      {
        "title": "Choose Highlight Message in Support Menu",
        "description": "Tap the KuroCoin icon in the Live Chat bar and select Super Danmaku / Highlight Message.",
        "keywords": [
          "Super Danmaku",
          "Highlight Message"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Color Tier",
          "Pin Message"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing to VIP Channel Memberships",
    "summary": "Unlock members-only videos, loyalty badges beside your name, and exclusive creator sticker packs through monthly memberships.",
    "steps": [
      {
        "title": "Tap the Join Button on a Channel Page",
        "description": "Visit your favorite creator's channel and tap Join next to the Subscribe button.",
        "keywords": [
          "VIP Membership",
          "Join Button"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Members-Only Videos"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements for KuroTube Creators",
    "summary": "Learn the subscriber thresholds, watch-hour targets, and policy requirements needed to enable KuroCoin monetization.",
    "steps": [
      {
        "title": "Meet the 1,000 Subscriber and Watch-Hour Threshold",
        "description": "Reach at least 1,000 subscribers along with 4,000 regular watch hours or 3 million KuroShorts views in 90 days.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Watch Hours"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Creator Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Balance vs. Balance Under Review Explained",
    "summary": "Understand why newly received gifts or royalties temporarily show as Under Review before moving to Withdrawable Balance.",
    "steps": [
      {
        "title": "Check Balance Breakdown in My KuroCoin",
        "description": "Check the two main balance cards: Withdrawable KuroCoin and KuroCoin Under Review.",
        "keywords": [
          "Under Review",
          "Security Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verification",
          "Ready to Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Balance to a Local Bank Account",
    "summary": "Cash out your KuroCoin creator earnings directly into your bank account within 1 business day.",
    "prerequisites": "Withdrawable Balance meets the minimum payout threshold and KYC identity verification is complete.",
    "steps": [
      {
        "title": "Tap Withdraw in My KuroCoin",
        "description": "Open My KuroCoin and tap the Withdraw button.",
        "keywords": [
          "Withdrawal",
          "Cash Out"
        ]
      },
      {
        "title": "Enter Coin Amount and Destination Bank Account",
        "description": "Select your bank (BCA, Mandiri, BRI, BNI, etc.), enter an account registered under your own name, and confirm.",
        "keywords": [
          "Bank Account",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Balance to a Verified E-Wallet",
    "summary": "In addition to bank transfers, creators can cash out earnings directly to GoPay, DANA, or OVO.",
    "steps": [
      {
        "title": "Choose E-Wallet in the Withdrawal Form",
        "description": "On the My KuroCoin withdrawal screen, switch the payout method to E-Wallet.",
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Account Holder Phone Number",
        "description": "Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.",
        "keywords": [
          "Verified Wallet",
          "Phone Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Creator Identity Verification (KYC) Before First Payout",
    "summary": "Identity verification protects creator earnings against unauthorized withdrawals and complies with financial regulations.",
    "steps": [
      {
        "title": "Open the KYC Form in Wallet Settings",
        "description": "Go to My KuroCoin > Creator Identity Verification.",
        "keywords": [
          "Creator KYC",
          "Funds Security"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verification",
          "Selfie Check"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Monthly Transaction History and Official Invoices",
    "summary": "Track all incoming and outgoing KuroCoin activity by month and open digital invoices complete with order numbers.",
    "steps": [
      {
        "title": "Select a Month Under Monthly KuroCoin Summary",
        "description": "On the My KuroCoin page, tap the month selector or View All Months to inspect your complete ledger.",
        "keywords": [
          "Monthly History",
          "Income Filter"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Official Invoice",
          "Order Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Pending KuroCoin Purchases or Missing Balance",
    "summary": "If your bank or e-wallet was debited but your KuroCoin balance hasn't updated yet, follow these sync checks.",
    "steps": [
      {
        "title": "Wait 5 Minutes and Refresh the Wallet Page",
        "description": "Reopen My KuroCoin and check whether the order number appears in your transaction history.",
        "keywords": [
          "Missing Balance",
          "Pending Order"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "Payment Receipt",
          "Billing Support"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Policy and Unauthorized Transaction Disputes",
    "summary": "Learn which coin purchases qualify for refunds and how to report unauthorized account charges.",
    "steps": [
      {
        "title": "Confirm Coins Remain Unused",
        "description": "Refund requests may be filed within 48 hours of purchase provided the coin balance remains untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48 Hours"
        ]
      },
      {
        "title": "Submit a Refund Ticket in Help Center",
        "description": "Include the Transaction ID and reason so our billing team can review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Team"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimum Payouts, Clearing Fees, and Withdrawal Taxes",
    "summary": "Review minimum withdrawal amounts and transparent clearing or bank fee breakdowns before initiating a payout.",
    "steps": [
      {
        "title": "Inspect the Summary Before Confirming Withdrawal",
        "description": "The Withdraw form clearly breaks down gross amount, clearing fee, and net payout before confirmation.",
        "keywords": [
          "Minimum Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Meet the 50 KuroCoin Minimum Threshold",
        "description": "Ensure your Withdrawable Balance is at least 50 KuroCoin (Rp 50,000 / $5.00) to enable payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling a Dedicated Transaction Security PIN for My KuroCoin",
    "summary": "Add a 6-digit PIN requirement before sending high-value gifts, buying coins, or withdrawing creator payouts.",
    "steps": [
      {
        "title": "Open Wallet Security Settings",
        "description": "Tap the gear icon in My KuroCoin and select Set Wallet PIN.",
        "keywords": [
          "Wallet PIN",
          "Transaction Security"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "Balance Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Share and Fan Support Splits",
    "summary": "KuroTube offers creators a competitive revenue share across video ads, VIP memberships, and KuroCoin gifts.",
    "steps": [
      {
        "title": "Review Revenue Split Percentages in Studio",
        "description": "Open Creator Studio > Earn to inspect exact net revenue split ratios for each monetization stream.",
        "keywords": [
          "Revenue Share",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.",
        "keywords": [
          "Monthly Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying and Sending Exclusive Anime Sticker Packs from the Community Store",
    "summary": "Spend KuroCoin to unlock limited-edition anime sticker bundles usable across comment threads and live chats on KuroTube.",
    "steps": [
      {
        "title": "Open Sticker Catalog from the Sticker Picker",
        "description": "Tap the sticker icon in comments and press the cart (+) button to browse premium packs.",
        "keywords": [
          "Exclusive Stickers",
          "Community Store"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem Coins"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Active VIP Memberships and Canceling Auto-Renewal",
    "summary": "Review all active channel memberships and turn off next-month auto-renewal anytime without penalty.",
    "steps": [
      {
        "title": "Open VIP Memberships in Your Wallet",
        "description": "Go to My KuroCoin > Active Memberships or open the Memberships tab on your Profile.",
        "keywords": [
          "Manage Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Select Cancel Renewal",
        "description": "Tap the channel and choose Disable Auto-Renewal. Your VIP perks remain active through the end of the current billing cycle.",
        "keywords": [
          "Cancel VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Wallet Display Currency Between IDR and USD",
    "summary": "Estimated KuroCoin fiat equivalents automatically adapt to your app language and currency preference.",
    "steps": [
      {
        "title": "Check Rate Info in My KuroCoin",
        "description": "Tap the info (i) icon in the My KuroCoin header to view fixed equivalents of Rp 1,000 and $0.10 per coin.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Change Language or Currency Preference in Settings",
        "description": "Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.",
        "keywords": [
          "Currency Format",
          "Region Settings"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Event Rewards and KuroCoin Bonus Vouchers",
    "summary": "Redeem official promo codes from KuroCon community events or creator giveaways to claim bonus KuroCoin.",
    "steps": [
      {
        "title": "Open Redeem Code in My KuroCoin",
        "description": "Scroll down My KuroCoin and tap Redeem Voucher Code.",
        "keywords": [
          "Voucher Code",
          "Event Bonus"
        ]
      },
      {
        "title": "Enter Official Promo Code and Claim",
        "description": "Enter the uppercase promo code accurately before the seasonal event window closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Free KuroCoin Generator Scams and Phishing Links",
    "summary": "Protect your account by never entering passwords or OTP codes on third-party sites promising free KuroCoin.",
    "steps": [
      {
        "title": "Beware of Generator Sites and Suspicious DMs",
        "description": "KuroTeam never distributes KuroCoin through external websites asking for your login credentials or verification deposits.",
        "keywords": [
          "Anti-Phishing",
          "Coin Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Report",
          "Wallet Security"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "How to Create a New Anime Playlist and Add Videos",
    "summary": "Organize opening themes, favorite episodes, or animation tutorials into neat themed playlists.",
    "steps": [
      {
        "title": "Tap Save on the Player or Video Card",
        "description": "Choose the Save / Add to Playlist icon below the player or inside a video card three-dot menu.",
        "keywords": [
          "Create Playlist",
          "Save Video"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "New Playlist",
          "Playlist Privacy"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Playlist Videos and Setting a Custom Cover Thumbnail",
    "summary": "Order episodes sequentially or set your best video frame as the playlist cover thumbnail.",
    "steps": [
      {
        "title": "Open Playlist Details in Library",
        "description": "Go to Playlists from the sidebar and open the playlist you wish to edit.",
        "keywords": [
          "Video Order",
          "Playlist Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag and Drop",
          "Playlist Thumbnail"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Friends to Co-Manage a Collaborative Playlist",
    "summary": "Collaborative playlists allow multiple users to add music videos or anime recommendations to the same shared list.",
    "steps": [
      {
        "title": "Open Edit Playlist Settings and Enable Collaboration",
        "description": "Tap the pencil icon on your playlist and open Collaborators.",
        "keywords": [
          "Collaborative Playlist",
          "Invite Friends"
        ]
      },
      {
        "title": "Share the Collaborator Invite Link",
        "description": "Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.",
        "keywords": [
          "Invite Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Using Watch Later to Save Videos for Your Queue",
    "summary": "Quickly bookmark interesting videos on Home to Watch Later so you do not lose track of them when busy.",
    "steps": [
      {
        "title": "Tap the Clock Icon or Three-Dot Menu",
        "description": "Open the three-dot menu on any video card and choose Save to Watch Later.",
        "keywords": [
          "Watch Later",
          "Save Queue"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Remove Watched",
          "Watch Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Playback Automatically From Where You Left Off",
    "summary": "KuroTube remembers your last playback timestamp so videos resume right where you left off when reopened.",
    "steps": [
      {
        "title": "Check the Progress Bar on Video Thumbnails",
        "description": "Partially watched videos display a cyan progress bar along the bottom edge of the thumbnail.",
        "keywords": [
          "Resume Playback",
          "Last Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress Bar",
          "Resume"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Your Liked Videos List and Filtering by Category",
    "summary": "Revisit every anime MV, OST, or review you liked in one organized library page.",
    "steps": [
      {
        "title": "Open Liked Videos in Library",
        "description": "Tap Liked Videos in the Sidebar or Navigation Drawer.",
        "keywords": [
          "Liked Videos",
          "Library"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Play All",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Downloading an Entire Playlist Offline for Long Trips",
    "summary": "Save time before flights or train rides by downloading an entire playlist of episodes in a single tap.",
    "steps": [
      {
        "title": "Open the Playlist to Download",
        "description": "Open any playlist detail page containing offline-eligible videos.",
        "keywords": [
          "Download Playlist",
          "Travel"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Offline Resolution",
          "Batch Download"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Offline Downloads to Wi-Fi Only",
    "summary": "Prevent large episode downloads from draining cellular data by limiting downloads to Wi-Fi networks.",
    "steps": [
      {
        "title": "Open App Download Settings",
        "description": "Go to Profile > Downloads and tap the Gear icon in the top right.",
        "keywords": [
          "Wi-Fi Only",
          "Download Settings"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Auto Pause",
          "Save Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Using Smart Downloads Tailored to Your Interests",
    "summary": "Smart Downloads automatically saves upcoming episodes or curated picks while charging on Wi-Fi.",
    "steps": [
      {
        "title": "Enable Smart Downloads in Downloads",
        "description": "Open Downloads > Settings and turn on Smart Downloads.",
        "keywords": [
          "Smart Downloads",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Storage Cap",
          "Device Storage"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Offline Video Licenses After 30 Days",
    "summary": "Offline saved videos require a brief internet check every 30 days to verify license validity.",
    "steps": [
      {
        "title": "Connect to an Active Internet Connection",
        "description": "Connect your phone to Wi-Fi or mobile data for a few seconds and launch KuroTube.",
        "keywords": [
          "Offline License",
          "30 Days"
        ]
      },
      {
        "title": "Open Downloads for Automatic Renewal",
        "description": "Your downloads list automatically refreshes offline playback certificates for another 30 days.",
        "keywords": [
          "Renew Certificate",
          "Downloads"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Specific Downloaded Videos or Freeing Offline Storage",
    "summary": "Free up Android storage space by removing downloaded videos you have already finished watching.",
    "steps": [
      {
        "title": "Open the Downloads Page",
        "description": "Go to Profile > Downloads to view the file size of each saved video.",
        "keywords": [
          "Delete Download",
          "Free Storage"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "File Size",
          "Delete All"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Standard vs. HD Quality for Offline Downloads",
    "summary": "Balance download file size against available device storage before saving videos offline.",
    "steps": [
      {
        "title": "Open Download Quality Settings",
        "description": "Go to Downloads > Settings > Download Quality.",
        "keywords": [
          "Download Quality",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Size",
          "Ask Each Time"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Subscribed Channels and Release Bell Notifications",
    "summary": "Manage the anime channels you follow and pick which ones send instant bell alerts on new uploads.",
    "steps": [
      {
        "title": "Open Subscriptions and Tap All",
        "description": "Open Subscriptions and tap All or Manage at the top right of your channel row.",
        "keywords": [
          "Subscriptions",
          "Bell Notification"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "All Notifications",
          "Manage Channels"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering the Subscriptions Feed by Long Videos, Shorts, or Live",
    "summary": "Use filter chips on Subscriptions to focus on full episodes without mixing in short clips.",
    "steps": [
      {
        "title": "Open the Subscriptions Page",
        "description": "Tap Subscriptions in main navigation.",
        "keywords": [
          "Subscriptions Filter",
          "Long Videos"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing a Single Video from Watch History Without Clearing Everything",
    "summary": "Remove accidentally clicked videos so they do not influence your Home anime recommendations.",
    "steps": [
      {
        "title": "Open Watch History",
        "description": "Open Profile or the sidebar and select History.",
        "keywords": [
          "Remove History",
          "Single Item"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Clean Recommendations",
          "Three-Dot Menu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Watch Break Reminders",
    "summary": "Protect your eyes during late-night anime marathons with automatic break prompts at chosen intervals.",
    "steps": [
      {
        "title": "Open Time Watched Settings in Profile",
        "description": "Go to Settings > Display & App > Remind Me to Take a Break.",
        "keywords": [
          "Watch Break",
          "Eye Health"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling a Bedtime Reminder",
    "summary": "Set bedtime start and end times so KuroTube reminds you to wrap up late-night viewing.",
    "steps": [
      {
        "title": "Open Bedtime Reminder Settings",
        "description": "Go to Settings > Display & App > Remind Me When It Is Bedtime.",
        "keywords": [
          "Bedtime Reminder",
          "Sleep Schedule"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Wait Until Finish",
          "Bedtime Hours"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding a Single Video to Multiple Playlists at Once",
    "summary": "Assign one video to Favorite Music and Animation References simultaneously from a single dialog.",
    "steps": [
      {
        "title": "Open Save to Playlist Dialog",
        "description": "Tap Save below the player or in a video card menu.",
        "keywords": [
          "Multi-Playlist",
          "Checkboxes"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Select Playlists",
          "Quick Save"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching for a Specific Video Inside a Long Watch History",
    "summary": "Find videos you watched weeks ago without manually scrolling through hundreds of entries.",
    "steps": [
      {
        "title": "Open History and Tap the Search History Bar",
        "description": "Go to History and tap Search watch history at the top.",
        "keywords": [
          "Search History",
          "Date Filter"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "History Keywords",
          "Find Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Public Playlists to Communities and Social Media",
    "summary": "Share your curated list of best anime opening themes with friends via a single clean playlist link.",
    "steps": [
      {
        "title": "Set Playlist Privacy to Public or Unlisted",
        "description": "Open your playlist and verify it is not set to Private so others can view it.",
        "keywords": [
          "Share Playlist",
          "Public"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Copy Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Saving Another Creator’s Playlist to Your Library",
    "summary": "Follow curated playlists from other channels so new episodes appear automatically in your Library.",
    "steps": [
      {
        "title": "Open the Playlist on the Creator’s Channel",
        "description": "Select the Playlists tab on any channel page and open the playlist you want.",
        "keywords": [
          "Save External Playlist",
          "Library"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Library",
          "Auto Update"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Offline Downloads Stuck at 0% or Paused",
    "summary": "If download queues stall despite an active connection, refresh the queue and check device storage and Wi-Fi settings.",
    "steps": [
      {
        "title": "Check Wi-Fi Only Settings and Free Storage",
        "description": "Make sure Wi-Fi Only is not blocking cellular downloads and verify at least 500 MB free space.",
        "keywords": [
          "Stalled Queue",
          "Download 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Pause and Resume",
          "Re-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Using the Time Watched Card to Track Viewing Activity",
    "summary": "View daily and weekly total watch duration metrics directly from your Profile menu.",
    "steps": [
      {
        "title": "Open Time Watched in the Profile Tab",
        "description": "Open the Profile tab and select Time Watched.",
        "keywords": [
          "Time Watched",
          "Daily Stats"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Weekly Chart",
          "Time Control"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Local Downloads Quickly While Completely Offline",
    "summary": "Use quick shortcuts to reach your Downloads page even when your device has zero network connectivity.",
    "steps": [
      {
        "title": "Open KuroTube While Offline",
        "description": "When disconnected, the app shows an Offline banner with a direct shortcut button to Downloads.",
        "keywords": [
          "Airplane Mode",
          "Offline Shortcut"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Play Offline",
          "Local Subtitles"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "How to Enable Two-Step Verification (2FA) with OTP",
    "summary": "Two-step verification protects your KuroTube account from unauthorized access by requiring an OTP code whenever signing in from a new device.",
    "prerequisites": "An authenticator app (Google Authenticator / Microsoft Authenticator) or an active mobile phone number.",
    "notes": "Store your emergency Backup Codes in a safe place in case you ever lose access to your device.",
    "steps": [
      {
        "title": "Open Privacy & Security Menu",
        "description": "Go to Settings > Account Security > Two-Step Verification.",
        "keywords": [
          "Settings",
          "Account Security",
          "2-Step Verification"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Secret QR Code",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-Digit OTP",
          "Confirm Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Watch History, Search History, and Playlist Privacy",
    "summary": "KuroTube gives you complete control over your browsing history data to keep your personal anime watch activity private.",
    "notes": "Clearing your watch history resets personalized video recommendations on your Home feed.",
    "steps": [
      {
        "title": "Open History Settings",
        "description": "Open Watch History from your profile, then tap the Options button in the top-right corner.",
        "keywords": [
          "Watch History",
          "Options"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Pause History",
          "Clear All History"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Device Permissions (Camera, Microphone, and Storage)",
    "summary": "KuroTube adheres to the Least Privilege principle, requesting only permissions strictly required for specific user features.",
    "notes": "You can revoke optional permissions anytime without affecting core anime video playback in KuroTube.",
    "steps": [
      {
        "title": "Open App Permissions Settings",
        "description": "Go to Settings > App Permissions inside KuroTube, or open Android System Settings > Apps > KuroTube > Permissions.",
        "keywords": [
          "App Permissions",
          "System Settings"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Camera Permission",
          "Microphone Permission",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Storage Permission",
          "Offline Downloads"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring and Ending Active Login Sessions on Other Devices",
    "summary": "Inspect every phone, tablet, or browser currently signed in to your account and revoke unfamiliar devices immediately.",
    "steps": [
      {
        "title": "Open Active Sessions List in Settings",
        "description": "Go to Settings > Account & Security and scroll to the Devices & Active Sessions panel.",
        "keywords": [
          "Active Sessions",
          "Unfamiliar Device"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "End Session",
          "Change Password"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Using 2FA Backup Codes If You Lose Your Phone",
    "summary": "Sign in to your account even if your authenticator device is lost or broken by entering a single-use 8-digit backup recovery code.",
    "steps": [
      {
        "title": "Select Try Another Way on the OTP Screen",
        "description": "When prompted for a 6-digit 2FA code, tap the Use Emergency Backup Code link.",
        "keywords": [
          "Backup Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Emergency Code",
          "Generate New Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning On Incognito Mode While Watching",
    "summary": "Browse and watch videos without leaving traces in your watch history, search history, or recommendation profile.",
    "steps": [
      {
        "title": "Open Account Menu or Profile Tab",
        "description": "Tap your profile avatar and select Turn On Incognito Mode.",
        "keywords": [
          "Incognito Mode",
          "Private Browsing"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "No History Trace",
          "Private Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Setting Privacy for Subscriptions, Liked Videos, and Saved Playlists",
    "summary": "Hide your subscribed channels and favorite playlists so only you can view them.",
    "steps": [
      {
        "title": "Open Privacy & Data in Settings",
        "description": "Go to Settings > Privacy & Data and find the Public Visibility toggles.",
        "keywords": [
          "Subscription Privacy",
          "Private Playlists"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Privacy Toggles",
          "Hide Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Restricted Mode for Family Viewing",
    "summary": "Filter out mature themes, intense violence, and sensitive comments when sharing your device with kids or family.",
    "steps": [
      {
        "title": "Go to Settings > Privacy & Data",
        "description": "Open Settings and look for the Restricted Mode option.",
        "keywords": [
          "Restricted Mode",
          "Family Safe"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Content Filter",
          "PIN Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Microphone Permission Exclusively for Voice Search",
    "summary": "KuroTube activates the microphone only when you press the Voice Search mic button and never records audio in the background.",
    "steps": [
      {
        "title": "Grant Microphone Permission When Prompted",
        "description": "The first time you tap the mic icon in the search bar, choose \"While using the app\" on the Android permission prompt.",
        "keywords": [
          "Microphone Permission",
          "Voice Search"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Revoke Permission",
          "Android Permission"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Using Android Photo Picker Without Broad Storage Permissions",
    "summary": "When picking profile avatars or screenshot attachments, KuroTube uses Android's built-in Photo Picker so the app only accesses the image you select.",
    "steps": [
      {
        "title": "Tap Image Upload in Profile or Help Center",
        "description": "Tap your profile avatar while editing or the screenshot upload box in a support ticket.",
        "keywords": [
          "Photo Picker",
          "Media Privacy"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Least Privilege",
          "Gallery Security"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Sign-In Alerts from Unknown Locations or Devices",
    "summary": "Emergency steps to take right away if you receive a security alert about a sign-in from a device you don't recognize.",
    "steps": [
      {
        "title": "Click Not Me in the Security Alert Email",
        "description": "Open the KuroTeam Security alert email and tap Secure My Account.",
        "keywords": [
          "Suspicious Login",
          "Secure Account"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Revoke Sessions",
          "Verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Channel Impersonation or Creator Identity Theft",
    "summary": "Report fake accounts pretending to use your channel name, avatar, and uploads to mislead viewers.",
    "steps": [
      {
        "title": "Open the Impersonator Channel and Tap Three Dots",
        "description": "Navigate to the impersonator's channel profile and choose Report User.",
        "keywords": [
          "Impersonation",
          "Fake Account"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Verify Ownership",
          "Impersonation Report"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal for Privacy Violations or Doxxing",
    "summary": "If someone's video exposes your sensitive personal details without consent (home address, phone number, or face), file a privacy removal request.",
    "steps": [
      {
        "title": "Note Video URL and Violation Timestamps",
        "description": "Copy the video link and the exact timestamp range where your private information appears.",
        "keywords": [
          "Anti-Doxxing",
          "Privacy Violation"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Remove Personal Info",
          "Privacy Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Official Emails from KuroTeam Security",
    "summary": "Confirm that password reset messages or account notices truly originate from KuroTube's official domain before clicking any link.",
    "steps": [
      {
        "title": "Check Full Sender Address and SPF/DKIM Verification",
        "description": "Official KuroTube emails are always sent from verified domains and will never ask for your password.",
        "keywords": [
          "Email Authenticity",
          "Official Domain"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-Phishing",
          "Account Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Optional Regional Location Preferences",
    "summary": "Location permission is strictly optional and only used if you enable regional trend discovery and localized payment methods.",
    "steps": [
      {
        "title": "Review Location Request in Permission Settings",
        "description": "Go to Settings > Privacy & Data > App Permissions and inspect Location status.",
        "keywords": [
          "Location Permission",
          "Regional Trends"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Manual Region",
          "No GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Local Device Storage (LocalStorage & IndexedDB)",
    "summary": "Learn what data is stored locally on your device and how to clear it anytime for complete privacy.",
    "steps": [
      {
        "title": "Understand What Data Is Stored Locally",
        "description": "Local storage holds theme preferences, playback resume timestamps, and profile caches so the app opens fast offline.",
        "keywords": [
          "IndexedDB",
          "Local Data"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Clear Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Kids with Parental Controls",
    "summary": "Combine Restricted Mode, history pause, and PIN locks to keep kid-friendly anime viewing safe.",
    "steps": [
      {
        "title": "Enable Restricted Mode and Device Lock",
        "description": "Go to Settings > Privacy & Data, enable Restricted Mode, and lock it with device verification.",
        "keywords": [
          "Parental Control",
          "Kid Friendly"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Screen Time",
          "Daily Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Based on Watch History",
    "summary": "Configure your privacy settings so promotional recommendations never rely on your personal search or watch history.",
    "steps": [
      {
        "title": "Open Settings > Privacy & Data",
        "description": "Scroll to the Personalization & Analytics section on the Privacy & Data page.",
        "keywords": [
          "Ad Personalization",
          "Data Privacy"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Disable Tracking",
          "Privacy"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Safety of External Links in Creator Video Descriptions",
    "summary": "KuroTube shows an interstitial warning screen whenever you tap potentially risky external links in descriptions or comments.",
    "steps": [
      {
        "title": "Inspect Target Domain on the Link Confirmation Screen",
        "description": "When tapping an external URL, check the full destination domain shown in KuroTube's redirect prompt.",
        "keywords": [
          "External Link",
          "Warning Dialog"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Account Security Activity Logs for the Last 30 Days",
    "summary": "Audit password changes, email link updates, and sensitive sign-in events over the past month.",
    "steps": [
      {
        "title": "Go to Settings > Account & Security",
        "description": "Open Recent Security Activity under the Account & Security tab.",
        "keywords": [
          "Security Log",
          "Account Audit"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Security Events",
          "Login History"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting an Official Copyright Removal Notice (DMCA Takedown)",
    "summary": "Rights holders can submit a formal takedown notice if their original video work was re-uploaded in full without authorization.",
    "steps": [
      {
        "title": "Prepare Proof of Original Ownership",
        "description": "Record your original video URL, the infringing re-upload URL, and supporting copyright documentation.",
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Legal Team",
          "Re-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Creator Accounts Against Hijacking",
    "summary": "Follow this advanced security checklist for channels with large subscriber bases and active KuroCoin balances.",
    "steps": [
      {
        "title": "Require App-Based 2FA Instead of SMS",
        "description": "Authenticator apps are far more resilient against SIM-swapping attacks than SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Business Email",
          "Creator Security"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Search History Automatically and Manually",
    "summary": "Remove past keyword suggestions you typed into the KuroTube search bar.",
    "steps": [
      {
        "title": "Tap the Search Bar to View Recent Queries",
        "description": "Tap the Search box at the top of the screen and long-press any recent keyword to remove it individually.",
        "keywords": [
          "Search History",
          "Remove Keyword"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Clear Search",
          "Search Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Data Encryption and Connection Security in KuroTube",
    "summary": "All authentication traffic, KuroCoin transactions, and support messages are encrypted using modern TLS protocols.",
    "steps": [
      {
        "title": "Encrypted Login & Payment Sessions",
        "description": "Password credentials are never stored in plain text and all token exchanges occur over encrypted channels.",
        "keywords": [
          "TLS Encryption",
          "Password Hashing"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Security Patch",
          "Latest Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android App Notifications and System Alert Channels",
    "summary": "Configure POST_NOTIFICATIONS on Android 13+ so you only receive the notification channels that matter to you.",
    "steps": [
      {
        "title": "Open Android Notification Settings for KuroTube",
        "description": "Open Device Settings > Apps > KuroTube > Notifications.",
        "keywords": [
          "Android Notifications",
          "Notification Channels"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Notification Categories",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Security Vulnerabilities (Responsible Disclosure)",
    "summary": "Security researchers or users who discover a privacy gap or security bug can report it responsibly to KuroTeam.",
    "steps": [
      {
        "title": "Document Reproduction Steps Safely",
        "description": "Record technical findings without accessing or altering other users' data or running aggressive load tests.",
        "keywords": [
          "Bug Bounty",
          "Security Vulnerability"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Security Team",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips for Finding Anime Titles, OSTs, and Creators With Specific Keywords",
    "summary": "Use KuroTube’s smart search bar to locate videos by song title, character name, voice actor, or creator channel.",
    "steps": [
      {
        "title": "Tap the Magnifying Glass in the Top Header",
        "description": "Enter an anime title or creator name in the KuroTube Search bar and pick from instant suggestions.",
        "keywords": [
          "Search KuroTube",
          "Keywords"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Exact Phrase",
          "Search Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Using Voice Search in English and Indonesian",
    "summary": "Find favorite anime videos hands-free by speaking titles through built-in Android speech recognition.",
    "prerequisites": "Microphone permission granted and Google speech recognition enabled.",
    "steps": [
      {
        "title": "Tap the Microphone Icon Beside the Search Bar",
        "description": "Tap the microphone icon to launch Tako’s listening indicator.",
        "keywords": [
          "Voice Search",
          "Microphone Icon"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Voice Transcription",
          "Real-Time"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Search Results by Category, Duration, and 60FPS Quality",
    "summary": "Narrow search results to full-length videos, Shorts clips, or verified 60FPS and 4K uploads.",
    "steps": [
      {
        "title": "Open the Filter Panel on Search Results",
        "description": "After running a search, tap Filter below the search bar.",
        "keywords": [
          "Search Filters",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Upload Date",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Channels Directly With @handle Search",
    "summary": "Typing @ followed by a creator handle surfaces their official channel card right at the top.",
    "steps": [
      {
        "title": "Start Your Search With @",
        "description": "Type for example @kuroteam or @creator_name into the search bar.",
        "keywords": [
          "@handle Search",
          "Official Channel"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Channel Card",
          "Top Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Content by Community Trending #Hashtags",
    "summary": "Tap blue hashtags above titles or inside descriptions to browse curated feeds of matching anime topics.",
    "steps": [
      {
        "title": "Tap a Hashtag on Watch or Search Pages",
        "description": "Tap tags like #AnimeMV, #Sakuga, or #KuroShorts beneath the video player.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Explore the Curated Hashtag Page",
        "description": "The hashtag page showcases the most popular and newest uploads using that tag.",
        "keywords": [
          "Tag Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako the Interactive Mascot in App Menus",
    "summary": "Tako the cute chibi blue octopus is KuroTube’s official mascot featuring 12 animated expressions and sound effects.",
    "steps": [
      {
        "title": "Tap Tako in the Header or Navigation Drawer",
        "description": "Tap Tako at the top bar or inside the mascot stage in the Navigation Drawer.",
        "keywords": [
          "Tako Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Tako Animation",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Mascot Animations to Save Battery",
    "summary": "If you prefer a static interface without mascot motion in menus, turn Tako animations off in one tap.",
    "steps": [
      {
        "title": "Open Settings > Display & App",
        "description": "Open Settings and go to Display & App.",
        "keywords": [
          "Mascot Animation",
          "Save Battery"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Animation Toggle",
          "Display Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Using Home Category Chips to Switch Topics Quickly",
    "summary": "The category bar at the top of Home lets you filter your feed into Anime MV, Gaming, Music Covers, or Vlogs instantly.",
    "steps": [
      {
        "title": "Scroll the Category Bar at the Top of Home",
        "description": "On Home, swipe horizontally across chips like All, Anime MV, Gaming, Music Covers, and Tutorials.",
        "keywords": [
          "Category Chips",
          "Home Feed"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Home Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Videos With Not Interested",
    "summary": "Tell Home recommendations when you dislike a suggested topic so future suggestions become sharper.",
    "steps": [
      {
        "title": "Tap Three Dots on a Home Video Card",
        "description": "Open the three-dot menu on any video card you want to remove from Home.",
        "keywords": [
          "Not Interested",
          "Home Feed"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Recommendations From a Specific Channel",
    "summary": "If an unfollowed channel keeps appearing in your suggestions, mute its recommendations easily.",
    "steps": [
      {
        "title": "Open Three Dots on Any Video From That Channel",
        "description": "Tap the three-dot icon on the card in Home or Up Next.",
        "keywords": [
          "Do Not Recommend",
          "Mute Channel"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Clean Feed",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "How KuroTube Home Recommendations Work and How to Reset Them",
    "summary": "Learn what signals shape your Home feed and how to reset your recommendation profile from scratch.",
    "steps": [
      {
        "title": "Understand Key Recommendation Signals",
        "description": "Suggestions reflect watch history, subscribed channels, watch completion rate, and liked videos.",
        "keywords": [
          "Home Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Reset Algorithm",
          "Refresh Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling and Customizing the OLED Dark Theme (#00040C)",
    "summary": "KuroTube features a deep OLED dark theme with cyan accents (#2596be) for comfortable night viewing and AMOLED power savings.",
    "steps": [
      {
        "title": "Open Theme in Display Settings",
        "description": "Go to Settings > Display & App > App Theme.",
        "keywords": [
          "OLED Dark Theme",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Dark Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Using KuroTube With Android TalkBack Screen Reader",
    "summary": "All navigation items, action icons, and video cards include descriptive labels for Android screen-reader users.",
    "steps": [
      {
        "title": "Enable TalkBack in Android Accessibility Settings",
        "description": "Turn on Android’s screen reader in your device system accessibility settings.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Screen Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting System & In-App Font Scale for Easier Reading",
    "summary": "KuroTube respects system font scaling and provides dedicated caption sizing for effortless readability.",
    "steps": [
      {
        "title": "Adjust Font Size in Device Display Settings",
        "description": "Open Android Settings > Display > Font Size & Style to scale UI text.",
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Subtitle Size",
          "Large Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Playing Cover Songs & Anime OSTs With Music Mode",
    "summary": "Music & Cover videos carry a note badge and support continuous playlist and background listening.",
    "steps": [
      {
        "title": "Select Music / Cover & Remix on Home",
        "description": "Tap the Cover & Remix chip at the top of Home or search for your favorite anisong.",
        "keywords": [
          "Music Mode",
          "Cover & Remix"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Music Playlist"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering New Anime Releases via Featured & Trending",
    "summary": "Keep up with fresh sakuga cuts, weekly top AMVs, and trending discussions across the community.",
    "steps": [
      {
        "title": "Check Featured Videos at the Top of Home",
        "description": "Open Home to browse Featured Videos curated by visual quality and rising engagement.",
        "keywords": [
          "Featured Videos",
          "Trending Anime"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Trending Charts",
          "Explore"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Using Adaptive Navigation Layouts on Tablets and Foldables",
    "summary": "On wide screens, tablets, and foldables, KuroTube automatically adapts bottom navigation into a side Navigation Rail.",
    "steps": [
      {
        "title": "Rotate Tablet or Unfold Your Foldable Device",
        "description": "Once screen width crosses the tablet breakpoint, primary navigation moves cleanly to the left edge.",
        "keywords": [
          "Tablet Layout",
          "Foldable"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Compact Sidebar",
          "Large Screen"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Content Language and Regional Recommendation Preferences",
    "summary": "Adjust your content region when you want trending feeds tailored to Indonesia, Japan, or Global creators.",
    "steps": [
      {
        "title": "Open Settings > Display & App",
        "description": "Scroll to Location & Content Language inside Display & App settings.",
        "keywords": [
          "Content Region",
          "Japanese Creators"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Using Fast Search Suggestions and Popular Keywords",
    "summary": "As you type just a word or two, autocomplete suggests matching anime series and trending topics.",
    "steps": [
      {
        "title": "Start Typing in the KuroTube Search Bar",
        "description": "Type the first few letters of an anime title before hitting Search.",
        "keywords": [
          "Search Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Refine Query",
          "Fast Search"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Search Suggestions Based on Past History",
    "summary": "Keep your search bar clean on shared screens by pausing past keyword history storage.",
    "steps": [
      {
        "title": "Go to Settings > Privacy & Data",
        "description": "Open Privacy & Data and scroll to Search History settings.",
        "keywords": [
          "Pause Search History",
          "Clean Search Bar"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Search Privacy",
          "Pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Free Focus Mode on the Watch Page",
    "summary": "Hide side recommendations and comments temporarily while immersing yourself in dramatic episodes.",
    "steps": [
      {
        "title": "Select Theater Mode or Fullscreen in the Player",
        "description": "Tap Theater Mode to spotlight the wide video viewport.",
        "keywords": [
          "Focus Mode",
          "Distraction-Free"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Hide Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Verified Badges and Music Labels on Video Cards",
    "summary": "Learn what verified checkmarks, music-note badges, and 60FPS/LIVE tags mean across video cards.",
    "steps": [
      {
        "title": "Identify Blue Checkmarks and Music Note Badges",
        "description": "A blue checkmark marks an official verified channel, while a music note marks official artist releases.",
        "keywords": [
          "Verified Badge",
          "Music Label"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "LIVE Badge",
          "Video Duration"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Using Long-Press Quick Actions on Video Cards",
    "summary": "Save to Watch Later or copy links faster by pressing and holding any video card on Home.",
    "steps": [
      {
        "title": "Press and Hold Any Video Card for 1 Second",
        "description": "On Home or search feeds, press and hold the title or thumbnail.",
        "keywords": [
          "Long Press",
          "Context Menu"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Quick Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Search Results or Autocomplete Predictions",
    "summary": "Help keep search clean by reporting misleading or policy-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Long-Press the Problematic Search Suggestion",
        "description": "Inside autocomplete suggestions, press and hold the inappropriate prediction row.",
        "keywords": [
          "Report Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Search Quality",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, or Slow Playback",
    "summary": "Stuttering or buffering is usually caused by fluctuating network bandwidth, accumulated app cache, or a video resolution that exceeds your connection speed.",
    "notes": "If buffering persists across all videos, check whether your device Battery Saver mode is throttling GPU performance.",
    "steps": [
      {
        "title": "Check Network Signal Stability",
        "description": "Ensure your Wi-Fi or 4G/5G signal is steady. You can test by opening another page to confirm active data availability.",
        "keywords": [
          "Network Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Gear Icon",
          "720p Resolution",
          "480p Resolution"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Refresh Page",
          "Reload"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Missing Sound or Out-of-Sync Audio and Video",
    "summary": "Silent playback or audio lagging a few seconds behind character lip-sync can be resolved with a few quick audio calibration steps.",
    "notes": "KuroTube's opening sequence uses high-definition stereo audio directly integrated with your device audio hardware.",
    "steps": [
      {
        "title": "Check Physical Media Volume Level",
        "description": "Press your phone's physical Volume Up button. Ensure the media slider is above 50% and not muted or silenced by Do Not Disturb.",
        "keywords": [
          "Volume Up",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Rewind 5 Seconds",
          "Audio Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "How to Clear App Cache and Update Your KuroTube Version",
    "summary": "Periodically clearing temporary cache files keeps KuroTube lightweight, snappy, and free of interface glitches.",
    "notes": "Clearing cache never deletes your account or Watch Later queue.",
    "steps": [
      {
        "title": "Open KuroTube Settings",
        "description": "Open Settings from the application navigation sidebar.",
        "keywords": [
          "Settings",
          "App Cache"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Clear Cache",
          "Storage & Data",
          "Temporary Files"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "About KuroTube",
          "Check Updates",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Black Video Screen While Audio Keeps Playing",
    "summary": "A black picture with working audio is typically caused by a hardware video decoder initialization hiccup or a PiP window transition.",
    "steps": [
      {
        "title": "Switch Resolution One Step to Reset Decoder",
        "description": "Tap Gear Icon > Video Quality, select a different resolution (e.g., 1080p to 720p), then switch back.",
        "keywords": [
          "Black Screen",
          "Decoder Reset"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "System WebView",
          "Restart App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected App Crashes (Force Close)",
    "summary": "Prevent sudden crashes by freeing up background RAM and clearing corrupted WebView cache files.",
    "steps": [
      {
        "title": "Close Heavy Background Apps",
        "description": "Leave adequate free RAM and at least 1 GB of free internal storage before playing 4K 60FPS streams.",
        "keywords": [
          "Force Close",
          "Device RAM"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Android Clear Cache",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Fullscreen Not Rotating Automatically to Landscape",
    "summary": "If pressing fullscreen or tilting your phone fails to switch orientation, check your Android system rotation lock.",
    "steps": [
      {
        "title": "Check Auto-Rotate Toggle in Android Quick Settings",
        "description": "Swipe down your status bar and verify that Auto-Rotate is turned on.",
        "keywords": [
          "Auto-Rotate",
          "Fullscreen"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Physical Phone Volume Buttons with KuroTube Player Slider",
    "summary": "KuroTube integrates hardware AudioManager events so pressing your phone's side volume keys stays in sync with the in-player volume bar.",
    "steps": [
      {
        "title": "Ensure Volume Keys Control Media Stream",
        "description": "Inside the KuroTube player, Volume Up/Down keys automatically control the Android media audio stream.",
        "keywords": [
          "Physical Volume",
          "Media Stream"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Volume Limit",
          "Sync"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled or Slow App Opening Intro Animation",
    "summary": "The KuropeningH/KuropeningV launch intro adapts automatically to screen orientation with a 7.5-second safety timeout.",
    "steps": [
      {
        "title": "Wait for Automatic Transition to Home",
        "description": "If CPU load is high at startup, the app automatically skips past the intro after a few seconds into Home.",
        "keywords": [
          "App Intro",
          "Home Transition"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Uploads Stuck at a Certain Percentage",
    "summary": "Resume large video uploads interrupted by network switches or device sleep mode.",
    "steps": [
      {
        "title": "Temporarily Keep Screen On / Unrestrict Battery While Uploading",
        "description": "Keep the screen active or exempt KuroTube from background battery throttling when uploading files over 1 GB.",
        "keywords": [
          "Upload Stuck",
          "Battery"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Resume Upload",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails and Channel Avatars Failing to Load on Home",
    "summary": "Fix gray placeholder boxes or broken image icons by checking DNS filters and refreshing the image cache.",
    "steps": [
      {
        "title": "Check Whether Private DNS or Ad-Blockers Block Assets",
        "description": "Aggressive DNS rules can block external image CDNs. Try temporarily switching off custom Private DNS.",
        "keywords": [
          "Missing Thumbnails",
          "Private DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Pull to Refresh",
          "Image Cache"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain While Watching 60FPS Anime",
    "summary": "60FPS and 4K decoding demand higher GPU throughput; follow these tips to preserve battery during long viewing sessions.",
    "steps": [
      {
        "title": "Use 720p or Standard 1080p Below 25% Battery",
        "description": "Stepping down from 4K to 1080p or 720p cuts hardware video decoding power usage substantially.",
        "keywords": [
          "Save Battery",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "OLED Display",
          "Device Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Phone Overheating During Live Streams or 4K Playback",
    "summary": "Prevent thermal throttling and frame drops caused by device heat buildup during extended viewing sessions.",
    "steps": [
      {
        "title": "Remove Thick Cases and Avoid Fast Charging While Watching",
        "description": "Fast charging simultaneously with 60FPS streaming dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Load",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Audio Delay on TWS Earbuds and Headphones",
    "summary": "If audio lags a fraction of a second behind video on wireless headphones, enable low-latency mode on your audio gear.",
    "steps": [
      {
        "title": "Turn On Game / Low Latency Mode in Your Earbuds App",
        "description": "Most modern TWS earbuds include a Game Mode that drops Bluetooth latency from ~250ms to under 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Game Mode"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Display Fit for Notches, Punch-Holes & Edge-to-Edge Screens",
    "summary": "KuroTube fully supports Android Edge-to-Edge insets so status bars and navigation gestures never obscure interactive controls.",
    "steps": [
      {
        "title": "Use Native 16:9 Fit If a Camera Cutout Covers Subtitles",
        "description": "Pinch inward during fullscreen playback to return the video inside safe margins away from the front camera cutout.",
        "keywords": [
          "Camera Cutout",
          "Edge-to-Edge"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Using KuroTube in Split-Screen and Multi-Window Mode",
    "summary": "Watch anime in the top half of your screen while taking notes or replying to messages in the bottom half on Android.",
    "steps": [
      {
        "title": "Open Recent Apps and Tap the KuroTube App Icon",
        "description": "Tap the KuroTube icon above its preview card in the Android Recent Apps switcher.",
        "keywords": [
          "Split Screen",
          "Multi-Window"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Responsive Layout",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtual Keyboard Covering Comment or Danmaku Input Fields",
    "summary": "If the on-screen keyboard obscures the comment input box while typing, adjust scroll focus or switch orientation temporarily.",
    "steps": [
      {
        "title": "Scroll the Comment Drawer Up Slightly Before Typing",
        "description": "Tap the comment box so the viewport scrolls the input cleanly above the soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Comment Box"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Player Error Messages or Unsupported Format Warnings",
    "summary": "Resolve playback errors caused by expired media stream tokens or sudden connection drops.",
    "steps": [
      {
        "title": "Tap Retry on the Player Error Overlay",
        "description": "Tap Reload in the center of the player to request a fresh, valid stream URL.",
        "keywords": [
          "Player Error",
          "Reload"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Automatic Time",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Notifications for New Uploads",
    "summary": "Ensure Android battery optimization is not putting KuroTube's background notification listener to sleep.",
    "steps": [
      {
        "title": "Set KuroTube Battery Usage to Unrestricted",
        "description": "Open Device Settings > Apps > KuroTube > Battery and select Unrestricted.",
        "keywords": [
          "Delayed Notifications",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Background Data",
          "Push Notification"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, and Private DNS Compatibility While Streaming",
    "summary": "Distant VPN tunnels can bottleneck 60FPS streaming throughput or trigger extra security challenges.",
    "steps": [
      {
        "title": "Pause VPN Temporarily During Heavy Buffering",
        "description": "Connect directly through your local ISP to reach the nearest low-latency CDN edge server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Split Tunneling",
          "Full Speed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches or UI Stutter on Older GPUs",
    "summary": "Optimize scrolling and animation smoothness on budget or older Android hardware.",
    "steps": [
      {
        "title": "Turn Off Mascot Animations and Reduce Motion",
        "description": "Open Settings > Appearance & App and disable Tako Mascot Animations / Reduce Motion to ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Update WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering the App If a Blank Screen Appears on Navigation",
    "summary": "Use the built-in Reload button or Error Boundary recovery whenever a page module fails to load.",
    "steps": [
      {
        "title": "Tap Reload on the Recovery Overlay",
        "description": "Every view is protected by an ErrorBoundary offering Retry and Back to Home recovery actions.",
        "keywords": [
          "Blank Screen",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Recent Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimum Android OS Requirements and Device Specifications",
    "summary": "Check that your phone or tablet meets baseline requirements for smooth 60FPS playback, Voice Search, and KuroShorts.",
    "steps": [
      {
        "title": "Verify Minimum Android Version (Android 7.0 / API 24)",
        "description": "KuroTube supports Android 7.0 Nougat and newer, with peak performance on Android 10 through Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM and Free Storage",
        "description": "At least 3 GB of RAM and 500 MB of free storage are recommended for caching and offline downloads.",
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Uploads in Help Center",
    "summary": "If a screenshot fails to attach on the Contact Us form, verify the image format and the 5 MB file size limit.",
    "steps": [
      {
        "title": "Use PNG, JPG, or WebP Image Formats",
        "description": "Avoid selecting RAW camera files or PDFs in the Help Center screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Compress Image",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Using the Android Back Button to Dismiss Modals and Drawers",
    "summary": "Pressing the Android Back button or edge gesture cleanly exits fullscreen mode, closes open drawers, or navigates back to Home.",
    "steps": [
      {
        "title": "Press Back Once to Exit Fullscreen Video",
        "description": "While watching in landscape fullscreen, a back gesture exits smoothly back to the standard watch page.",
        "keywords": [
          "Back Button",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Back Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Complete Diagnostic Info When Contacting Support",
    "summary": "Help KuroTeam engineers resolve bugs faster by including your app version, device model, and reproduction steps.",
    "steps": [
      {
        "title": "Check App Version in Settings > About",
        "description": "Note the KuroTube build number (e.g., v1.1.8+Stable.202611292200) and your Android phone model.",
        "keywords": [
          "Diagnostic Info",
          "App Version"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Contact Us",
          "Bug Report"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Local Storage Database (IndexedDB)",
    "summary": "If local watch history or guest session data fails to save due to storage corruption, safely re-initialize the local database.",
    "steps": [
      {
        "title": "Sync or Note Important Items First",
        "description": "If signed in to an account, your synced data remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Local Reset"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Reset Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "How to Get Started and Navigate the KuroTube Home Page",
    "summary": "A quick guide to using the navigation bar, instant search, and the Shorts, Subscriptions, and Library tabs.",
    "steps": [
      {
        "title": "Select a Content Zone on Home",
        "description": "Use category tabs such as Anime, Donghua, Music, or Gaming at the top of Home to filter the feed in real time.",
        "keywords": [
          "home",
          "navigation",
          "getting started",
          "zones"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube as a Home Screen App (PWA)",
    "summary": "Install KuroTube to your Android or desktop home screen for a fullscreen experience and offline downloads access.",
    "steps": [
      {
        "title": "Go to Settings -> Help & Policy -> About KuroTube",
        "description": "Tap the Install KuroTube App button or use the Install icon in your browser address bar.",
        "keywords": [
          "pwa",
          "install",
          "app",
          "offline"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Channel Subscriptions and Latest Feed Filters",
    "summary": "Organize your favorite channels, sort the latest uploads, and import/export OPML subscription lists.",
    "steps": [
      {
        "title": "Open the Subscriptions Menu",
        "description": "Tap the Subscriptions icon in navigation to view the newest releases exclusively from channels you follow.",
        "keywords": [
          "subscriptions",
          "subscribe",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "export",
          "import",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Subscribing to Public Channel RSS 2.0 and Atom 1.0 Feeds",
    "summary": "Every creator channel provides an official RSS/Atom feed link that automatically excludes private and Vault videos.",
    "steps": [
      {
        "title": "Copy the RSS Link from the Channel Profile",
        "description": "Open a creator channel page and select the RSS / Atom Feed option to copy it into an external feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Watch Time Statistics Charts (Daily, Weekly, Monthly)",
    "summary": "Track total minutes watched, daily averages, and category breakdowns via Settings -> Time Management.",
    "steps": [
      {
        "title": "Choose Day, Week, or Month Range",
        "description": "Go to Settings -> 2) Time Management and tap Day, Week, or Month on the Statistics Chart card.",
        "keywords": [
          "watch time",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Reminders, Break Alerts, and Daily Shorts Limits",
    "summary": "Set a bedtime reminder schedule (HH:MM), periodic break reminders, and a daily Shorts feed limit with unlock PIN.",
    "steps": [
      {
        "title": "Configure Bedtime Hours and Break Interval",
        "description": "Toggle on Bedtime Reminder and choose start/end times. If the Shorts limit is reached, unlock it with your Parental Control PIN when enabled.",
        "keywords": [
          "bedtime",
          "break",
          "shorts limit",
          "pin"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Between Device Master Toggle, Do Not Disturb (DND), and Account Security",
    "summary": "The Master Toggle manages device OS notification permission, while Account Security Alerts remain active even when DND is on.",
    "steps": [
      {
        "title": "Open Settings -> 3) Notifications",
        "description": "Tap the top row to manage OS permissions. Use DND to silence regular notifications without blocking critical account security alerts.",
        "keywords": [
          "notifications",
          "dnd",
          "security",
          "permissions"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Scheduled Digests and Quiet Hours",
    "summary": "Bundle daily or weekly channel alerts into one smart digest and enable automatic Quiet Hours.",
    "steps": [
      {
        "title": "Enable Scheduled Digest & Channel Rules",
        "description": "Go to Settings -> Notifications -> Scheduled Digest or configure Quiet Hours in Advanced Settings -> Notifications.",
        "keywords": [
          "digest",
          "summary",
          "quiet hours"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Who Can Comment, Reply, and Send Direct Messages",
    "summary": "Restrict interactions to Everyone or Followed Users Only independently through Message Settings.",
    "steps": [
      {
        "title": "Open the Anti-Harassment Controls Submenu",
        "description": "Go to Settings -> 4) Message Settings -> Anti-Harassment Alerts and configure each interaction group independently.",
        "keywords": [
          "anti-harassment",
          "comments",
          "dm",
          "block"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Blocked Keywords and Account Blocklists",
    "summary": "Filter spam phrases automatically, add custom blocked words, or search and unblock accounts from your blocklist.",
    "steps": [
      {
        "title": "Manage Keywords & Blocklist",
        "description": "In Message Settings, open Manage Default Blocklist Keywords to edit filters or Blocklist Management to unblock accounts.",
        "keywords": [
          "keywords",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Player, AAA High Contrast, and AMOLED Mode",
    "summary": "Customize High Contrast themes, font scaling up to 150%, 56px touch targets, and reduced motion.",
    "steps": [
      {
        "title": "Enable Accessibility Player & Theme Studio",
        "description": "Go to Settings -> 11) Accessibility or Advanced Settings -> Display & Theme to customize contrast, font scale, and motion mode.",
        "keywords": [
          "accessibility",
          "high contrast",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Using Audio Description (AD), SDH Captions, and Sign Language Overlays",
    "summary": "The player supports background audio ducking when AD is active, caption scaling, and a sign language overlay window.",
    "steps": [
      {
        "title": "Configure Accessibility Track Preferences",
        "description": "Go to Settings -> Advanced -> Subtitles & Accessibility Tracks to prioritize SDH, Audio Description, and caption font size.",
        "keywords": [
          "audio description",
          "sdh",
          "sign language",
          "subtitles"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Video Frames, Video Loops, and Image Watermarks",
    "summary": "Capture PNG/WebP frames or up to 5-second video loops with optional watermarks and quick share support.",
    "steps": [
      {
        "title": "Configure Watermarks & Quick Share",
        "description": "In Settings -> 5) Other Settings, choose your Image Watermark position (Off, Center, Bottom Right) before capturing frames in the player.",
        "keywords": [
          "watermark",
          "capture",
          "screenshot",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Notes, X-Ray Cards, and Time Capsules",
    "summary": "Bookmark key video moments with personal notes, browse character trivia via X-Ray, or schedule a Time Capsule.",
    "steps": [
      {
        "title": "Open the Notes or X-Ray Tab on the Watch Page",
        "description": "While watching a video, use the X-Ray & Notes panel to save timestamps or inspect episode trivia.",
        "keywords": [
          "xray",
          "notes",
          "timestamp",
          "capsule"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Learning Japanese & Anime Terms with Study Mode",
    "summary": "Display dual bilingual subtitles, repeat segments with A-B looping, and save new vocabulary to your study deck.",
    "steps": [
      {
        "title": "Open the Study Mode Page (/study)",
        "description": "Choose a subtitled video and enable dual subtitle display and sentence looping.",
        "keywords": [
          "study",
          "learning",
          "dual subtitles",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Series Release Schedules and Joining Circle Communities",
    "summary": "View the weekly episode release calendar and discuss the latest episode theories with fan Circles.",
    "steps": [
      {
        "title": "Open Release Calendar & Circles Pages",
        "description": "Use the Release Calendar menu to enable anime/series update reminders and the Circles page for discussion rooms.",
        "keywords": [
          "calendar",
          "series",
          "circle",
          "community"
        ]
      }
    ]
  }
};

export const enCatalogs = {
  "costumeThemeLabels": {
    "all": "All Themes",
    "classic": "Classic & Iconic",
    "sports": "Sports Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Music & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-white sailor cap with joyful sea-breeze expression and kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon with blushing idol gaze and blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor with pixel-optic stare and cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal festival mask with mischievous grin and lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted for Ocean Sovereigns with regal serene eyes."
    },
    "kuro_director": {
      "name": "Kuro Studio Director",
      "description": "Studio beret, clapperboard prop, and sharp creative director focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, and bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret with glowing star glasses and magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing with fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, and soccer ball ready for kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, and outstretched ball save."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes with whistle blown and yellow/red card ready."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin with court headband and spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath a crisp sun visor while swinging a tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton focus with sweatdrop and feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Home Run Slugger",
      "description": "Cheeky slugger wink with batting cap and wooden home-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts focus, white-red hachimaki, and championship gold medal."
    },
    "swimmer_splash": {
      "name": "Ocean Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted swim goggles and swim cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, and energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet with tinted visor and checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-back shades, tropical lei collar, and bright surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, and street skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp single-eye aim with quiver collar and wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting a heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze with crisp fencing foil and victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Happy rosy smile under a tall white chef toque while whisking up soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, and magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Wide starry eyes inside a gleaming space helmet holding a laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring smile with head-mirror reflector, stethoscope, and care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare under yellow rescue helmet with water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes behind cool aviators, peaked cap, and whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles on flight cap with golden wing badge and compass."
    },
    "scholar_grad": {
      "name": "Top Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, and stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, and colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin with welding goggles, safety helmet, and wrench."
    },
    "photo_journalist": {
      "name": "Scoop Camera Reporter",
      "description": "Alert camera-flash smile with press cap and DSLR camera ready."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin with thick mustache and trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical eyes under a starry pointed hat holding an arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes behind steel helm crest with sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet and wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes beneath a floating golden halo with healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin with cute crimson horns and glowing potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-like wink under wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning an open ancient spellbook of glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed by a golden circlet and floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, and twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes with fiery scarf and crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath a pearlescent unicorn horn and flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin with tricorne hat, gold trim, and shiny treasure coin!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer eyes with RGB neon headset and wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing a V-fin mecha crest and tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink with amazed open mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, and floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, and retro console controller ready for high score."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious night-vision optics cracking firewalls on holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, and plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, and space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching a gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber headphones with sparkling star idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze watching time bend through a golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze under golden crescent kabuto and katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Shadow Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector and spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes with white-red fox ears and lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded by a wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype with twisted matsuri headband and twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, and painted folding fan."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-out sleepy smile with folded white towel on head and matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing an adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing good fortune with festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit with red oni mask charm and sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, and fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Center Star Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, and glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink with star shades and blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing studio DJ cans and holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise with conductor hat, bow tie, and baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful closed-eye expression playing a polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove with dark shades, beret, and golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly with glowing dual-color lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing heart out with heart-shaped glasses and wireless microphone!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe under cozy headphones with steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked clip, and drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tea beneath an adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, and crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café wink with green barista visor, apron, and latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries with cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed happy blep licking a towering double-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Night",
      "description": "Excited cheesy grin holding a hot melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm traditional hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Morning Picnic Onigiri",
      "description": "Rushing morning toast-style cute mouth chomping a seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling happy sparkle eyes holding a warm golden fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint with frying pan flipping hot octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bell collar, and yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, and strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes inside a round panda hoodie hugging a cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Day Froggy",
      "description": "Cheerful round frog hoodie keeping dry with a giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy eyes inside a fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, and a dripping jar of honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood with winter scarf and squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce yet cute toothy dino rawr inside a spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, and sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Star Pajamas",
      "description": "Cozy half-asleep smile with cloud sleep mask pushed up & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene closed smile with a fresh little green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles on a fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes under pith helmet peeking through binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare with wide cowboy hat and golden star badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder with scuba mask and treasure coin!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin with straw sun hat and fishing rod cast to sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile with fluffy beard-mustache & gift box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying a trick-or-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile under braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink in a knitted beanie clutching a steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin on high mountain summit with expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Night Camper",
      "description": "Awestruck eyes watching fireflies with warm beanie and glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding a radiant northern crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Up to 30 Virtual Coins/day earn cap",
        "2 Danmaku colors (White, Sky Blue)",
        "150-char comment limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Coins/day earn cap",
        "3 Danmaku colors + 300-char comments",
        "Unlocks Avatar Frames in Kuro Shop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Coins/day earn cap",
        "4 Danmaku colors + Neon Glow style",
        "500-char comment limit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtual Coins/day earn cap",
        "5 Danmaku colors + Pixel Retro style",
        "800-char comments & extra Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Coins/day earn cap",
        "6 Danmaku colors + Sakura Gradient style",
        "1,200-char comments + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Coins/day earn cap",
        "All 7 Danmaku colors + Gold Aurora style",
        "1,600-char comments + All Kuro Shop tiers unlocked"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Maximum 400 Virtual Coins/day earn cap",
        "Sovereign Lv6 Crown Badge & 2,000-char comments",
        "Exclusive Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Day 1",
    "2": "Day 2",
    "3": "Day 3 + Freeze",
    "4": "Day 4",
    "5": "Day 5",
    "6": "Day 6",
    "7": "Day 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Celebrate the autumn anime premiere festival with seasonal missions and a limited Sakura Wave badge!",
      "badgeText": "LIMITED EVENT"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Daily Harbor Check-In",
      "description": "Complete your daily check-in streak once today."
    },
    "mis_daily_watch3": {
      "title": "Watch 3 Videos",
      "description": "Watch 3 unique videos or Shorts today."
    },
    "mis_daily_comment1": {
      "title": "Leave a Thoughtful Comment",
      "description": "Post at least 1 comment on any video today."
    },
    "mis_daily_share1": {
      "title": "Share a Video",
      "description": "Share 1 video via chat or link today."
    },
    "mis_weekly_watch10": {
      "title": "Weekly Binge Explorer",
      "description": "Watch 10 videos during the current week."
    },
    "mis_weekly_comments5": {
      "title": "Weekly Community Voice",
      "description": "Leave 5 comments across KuroTube this week."
    },
    "mis_weekly_follow2": {
      "title": "Discover New Creators",
      "description": "Follow 2 channels this week."
    },
    "mis_once_first_follow": {
      "title": "First Crew Ally",
      "description": "Follow your first KuroTube creator channel."
    },
    "mis_once_first_upload": {
      "title": "Creator Debut",
      "description": "Upload your first video or Short in Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Watch 5 videos during the Kuro Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "First Splash",
      "description": "Watch your first video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Watch 10 videos total."
    },
    "ach_watch_25": {
      "title": "Series Marathoner",
      "description": "Watch 25 videos total."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Watch 50 videos total."
    },
    "ach_min_30": {
      "title": "Half-Hour Diver",
      "description": "Accumulate 30 minutes watched."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "Accumulate 120 minutes watched."
    },
    "ach_cmt_1": {
      "title": "First Ripple",
      "description": "Post your first comment."
    },
    "ach_cmt_10": {
      "title": "Active Commentator",
      "description": "Post 10 comments."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Post 30 comments."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Follow 1 channel."
    },
    "ach_follow_5": {
      "title": "Circle Supporter",
      "description": "Follow 5 channels."
    },
    "ach_follow_12": {
      "title": "Patron of Creators",
      "description": "Follow 12 channels."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Share 1 video."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Share 10 videos."
    },
    "ach_contrib_1": {
      "title": "Voice & Verse Ally",
      "description": "Have 1 community subtitle or dub approved."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Have 5 community subtitles or dubs approved."
    },
    "ach_up_1": {
      "title": "First Premiere",
      "description": "Upload 1 video to Studio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Upload 5 videos."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Upload 15 videos."
    },
    "ach_like_5": {
      "title": "Spark of Applause",
      "description": "Receive 5 likes on your videos."
    },
    "ach_like_25": {
      "title": "Crowd Favorite",
      "description": "Receive 25 likes on your videos."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Receive 100 likes on your videos."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach a 3-day check-in streak."
    },
    "ach_str_7": {
      "title": "Weekly Anchor",
      "description": "Reach a 7-day check-in streak."
    },
    "ach_str_14": {
      "title": "Unbroken Current",
      "description": "Reach a 14-day check-in streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach a 30-day check-in streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Reach Level 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Reach Level 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Ocean Sovereign",
      "description": "Reach Maximum Level 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 mission reward."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 mission rewards."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Earn 200 lifetime Virtual Coins."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Earn 1,000 lifetime Virtual Coins."
    },
    "ach_cos_1": {
      "title": "First Cosmetic",
      "description": "Own 1 cosmetic item from Kuro Shop."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Own 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited badge earned during Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Frame",
      "description": "Glowing deep-sea cyan border for your avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Frame",
      "description": "Soft sakura pink-indigo gradient avatar ring."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Frame",
      "description": "Prestige golden cyber halo frame."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Frame",
      "description": "Emerald and electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Theme",
      "description": "Crisp deep-blue accent backdrop on your profile."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Theme",
      "description": "Cherry-blossom twilight card accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow around your flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku style."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Two-tone pink-sky danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Gold Aurora Danmaku",
      "description": "Prestigious radiant gold danmaku style."
    },
    "pack_kuro_party": {
      "name": "Kuro Party Sticker Pack",
      "description": "Unlocks Party & Starlight comment stickers."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Stickers",
      "description": "Unlocks Blossom & Encore comment stickers."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects your daily check-in streak if you miss 1 day."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Custom Mascots",
      "subtitle": "Dress Tako in 115 unique themed outfits & expressions.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Sticker Packs",
      "subtitle": "110 expressive sticker packs for video comment threads.",
      "badge": "STICKERS"
    },
    "consumable": {
      "title": "Utility Items",
      "subtitle": "125 streak shields, EXP elixirs & daily utility items.",
      "badge": "ITEMS"
    },
    "danmaku_style": {
      "title": "Danmaku Styles",
      "subtitle": "105 floating neon, retro & aurora danmaku styles.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Profile Themes",
      "subtitle": "120 atmospheric profile card backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Frames",
      "subtitle": "105 radiant ring borders for your profile & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates watch and mission EXP gain"
    },
    "coin_magnet": {
      "name": "Coin Magnet",
      "effect": "Draws bonus Virtual Coins from daily activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces check-in momentum with Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes live comment visibility along video streams"
    },
    "upload_turbo": {
      "name": "Creator Turbo",
      "effect": "Supercharges Studio release rewards on premieres"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants front-row premiere excitement in live rooms"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic live support ripples to hosts"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks crisp guidance notes for daily tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster to showcased profile badges"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor check-ins against delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes inside listening rooms"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Opens curated collector vaults for seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune across reward chests"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Dew",
      "duration": "30m sprint"
    },
    "ripple": {
      "name": "Ripple",
      "duration": "1h session"
    },
    "tide": {
      "name": "Tide",
      "duration": "2h run"
    },
    "pulse": {
      "name": "Pulse",
      "duration": "4h block"
    },
    "crest": {
      "name": "Crest",
      "duration": "6h shift"
    },
    "surge": {
      "name": "Surge",
      "duration": "12h span"
    },
    "prism": {
      "name": "Prism",
      "duration": "1 full day"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 days"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 days"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 days"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} by +{powerPct}% across a {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER SYNC"
    },
    "hologram": {
      "name": "Holo Violet",
      "phrase": "HOLO STAGE"
    },
    "koi": {
      "name": "Crimson Koi",
      "phrase": "FESTIVAL HIT"
    },
    "starburst": {
      "name": "Starburst Gold",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 READY"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "CRYSTAL CLEAR"
    },
    "tempest": {
      "name": "Tempest Indigo",
      "phrase": "STORM SURGE"
    },
    "ember": {
      "name": "Sunset Ember",
      "phrase": "BLAZING SCENE"
    },
    "lofi": {
      "name": "Cassette Lo-Fi",
      "phrase": "CHILL 60FPS"
    },
    "prism": {
      "name": "Prism Lime",
      "phrase": "PERFECT LOOP"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT CHAT"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Stream",
      "desc": "Clean high-contrast pill glide for"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned for"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone ocean sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic speed-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant center-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged live commentary banner in"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy in"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp premiere highlight capsule in"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee frame crafted in"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura broadcast nameplate in"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} aura typography.",
  "stickerUniverses": {
    "harbor": {
      "name": "Harbor Crew",
      "chips": [
        "Ahoy!",
        "Sail!",
        "Aye!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Sip!",
        "Matcha!",
        "Yum!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1UP!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Stage",
      "chips": [
        "Encore!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sync!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Cozy!",
        "Snug!",
        "Warm!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Don!",
        "Matsuri!",
        "Hype!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "Orbit!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Sketch!",
        "Muse!",
        "Draw!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Swift!",
        "Dash!",
        "Focus!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Chill!",
        "Mood!",
        "Beat!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Splash!",
        "Dive!",
        "Pearl!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Popcorn",
        "Watch",
        "Join!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Live!",
        "Chat",
        "Echo"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe sticker kit of"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} collection.",
  "frameSeries": {
    "arcane": {
      "name": "Arcane Iris",
      "hue": "violet-cyan shimmer"
    },
    "solaris": {
      "name": "Solaris Blaze",
      "hue": "amber-scarlet flare"
    },
    "glacier": {
      "name": "Glacier Frost",
      "hue": "crystalline ice blue"
    },
    "blossom": {
      "name": "Peach Blossom",
      "hue": "petal rose mist"
    },
    "jade": {
      "name": "Jade Lantern",
      "hue": "luminous emerald jade"
    },
    "nebula": {
      "name": "Nebula Drift",
      "hue": "cosmic magenta indigo"
    },
    "voltage": {
      "name": "Voltage Lime",
      "hue": "electric lime-teal"
    },
    "crimson": {
      "name": "Crimson Oni",
      "hue": "ruby & lacquer gold"
    },
    "coral": {
      "name": "Coral Lagoon",
      "hue": "reef peach-teal"
    },
    "prism": {
      "name": "Prism Spectrum",
      "hue": "tri-band optic rainbow"
    },
    "midnight": {
      "name": "Moonlit Indigo",
      "hue": "midnight sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem ring crafted with"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-track orbital bezel layered in"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-cut border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Soft-diffused luminous halo glazed in"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-current rim spinning with"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid with"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven from"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed in"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem frame forged with"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Frame",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Moonlit Harbor",
      "region": "coastal lantern piers"
    },
    "kagero": {
      "name": "Kagero Stage",
      "region": "studio synth spotlights"
    },
    "polar": {
      "name": "Polar Spire",
      "region": "arctic crystal spires"
    },
    "courtyard": {
      "name": "Blossom Courtyard",
      "region": "drifting sakura petals"
    },
    "arcade": {
      "name": "Velvet Arcade",
      "region": "retro cabinet scanlines"
    },
    "trench": {
      "name": "Coral Trench",
      "region": "bioluminescent reef currents"
    },
    "loft": {
      "name": "Starlight Loft",
      "region": "midnight rooftop constellations"
    },
    "bamboo": {
      "name": "Bamboo Mist",
      "region": "tranquil jade forest mist"
    },
    "shibuya": {
      "name": "Neon Crossing",
      "region": "rain-slick cyber crossroads"
    },
    "observatory": {
      "name": "Comet Dome",
      "region": "glass astronomical horizon"
    },
    "shrine": {
      "name": "Crimson Torii",
      "region": "amber festival shrine steps"
    },
    "vault": {
      "name": "Obsidian Vault",
      "region": "faceted dark basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "warm sunset amber glow"
    },
    "midnight": {
      "name": "Midnight",
      "mood": "calm midnight azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald sky ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp wide-screen dawn gradient"
    },
    "mirage": {
      "name": "Mirage",
      "mood": "iridescent vaporwave haze"
    },
    "glow": {
      "name": "Pulse",
      "mood": "rhythmic neon contour aura"
    },
    "frost": {
      "name": "Rime",
      "mood": "frosted sapphire ice sheen"
    },
    "prism": {
      "name": "Prism",
      "mood": "spectrum-split light refraction"
    },
    "eclipse": {
      "name": "Eclipse",
      "mood": "dramatic solar-corona rim"
    },
    "sovereign": {
      "name": "Celestial",
      "mood": "regal gilded starlight ambiance"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} Theme",
  "themeItemDescTemplate": "Profile backdrop blending {region} with {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • First step of your weekly streak",
    "2": "Open Sky Meadow • Daily coin & EXP boost",
    "3": "Arctic Glacier • Day 3 coin & EXP reward",
    "4": "Prism Lens Lab • Escalating Virtual Coin reward",
    "5": "Holo Symphony Stage • Creator & viewer EXP boost",
    "6": "Aurora Night Horizon • One step from Grand Day",
    "7": "Ocean Aurora • Grand Reward +90 Coins & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Open surf waters of the starting horizon",
    "1": "Exploring bright skies with your crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep into crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical star chamber",
    "6": "Ocean Sovereign beneath the Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-sea cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial blue card",
    "theme_sakura_night": "Violet nightfall horizon theme",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-to-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant gold aura over polar skies",
    "pack_kuro_party": "Cheerful party stickers for comments",
    "pack_sakura_chibi": "Festival chibi stickers for comments",
    "outfit_sailor_cap": "Ready to sail across open waters",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics from Vektor Lab",
    "outfit_oni_mask": "Limited Kuro Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting your daily streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Profile card scene theme",
    "danmaku_style": "Live Danmaku text effect",
    "sticker_pack": "Community comment sticker pack",
    "mascot_outfit": "Exclusive Kuro mascot accessory",
    "default": "Daily progression utility item"
  }
};

export const enServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace to unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "High-energy action and momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep work and steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Warm, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt stories and moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted comedy and laughs"
    },
    "dark": {
      "label": "Dark",
      "tagline": "Mystery, thriller, and late-night intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, science, and deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Morning",
    "midday": "Midday Discovery",
    "evening": "Evening Unwind",
    "night": "Late Night"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Voice Actor",
    "music_track": "Music Track",
    "location": "Location",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "High Contrast Dark",
    "high_contrast_yellow": "High Contrast Yellow",
    "light_box": "Light Box",
    "default": "Default"
  },
  "duetSupport": {
    "noMediaDevices": "This browser does not expose camera/microphone capture (getUserMedia).",
    "noMediaRecorder": "This browser does not support MediaRecorder for duet recording.",
    "noCaptureStream": "This browser does not support canvas.captureStream for duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "You cannot interact with this creator because your account is on their blocklist.",
    "mentionDisabled": "This user has enabled One-click Anti-Harassment and is not receiving @ mentions.",
    "oneClickFollowedOnly": "Protected by One-click Anti-Harassment (followed accounts only).",
    "disabledAll": "This user has disabled this interaction in their Message Settings.",
    "followedOnly": "Restricted to accounts followed by this user (Anti-Harassment setting)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require a secure HTTPS or localhost origin.",
      "unsupported": "WebAuthn is not available in this WebView or browser.",
      "supported": "WebAuthn Passkeys are supported on this device."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Key Present (Local Client Runtime)",
      "localLabel": "Local-Only IndexedDB Mode; No Server App Check Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY is configured, while active persistence runs in local IndexedDB without a remote Firebase server enforcement endpoint.",
      "localDetail": "KuroTube runs in local IndexedDB / WebView mode; Firebase App Check tokens are not server-enforced here."
    },
    "checkup": {
      "passwordTitle": "Password Credential",
      "passwordDescHasPwd": "Account password is protected with PBKDF2 SHA-256.",
      "passwordDescGoogle": "Account signs in via Google without a local password.",
      "passwordVerified": "Verified",
      "passwordReview": "Review",
      "mfaTitle": "Two-Step Verification (TOTP / Passkey)",
      "mfaDesc": "Protects sign-in and sensitive actions with 6-digit codes or a device Passkey.",
      "statusEnabled": "Enabled",
      "statusDisabled": "Disabled",
      "recoveryTitle": "Backup Recovery Codes",
      "recoveryDesc": "Keep single-use backup codes in case your authenticator is lost.",
      "recoveryRemaining": "{count} Remaining",
      "sessionsTitle": "Active Session Hygiene",
      "sessionsDesc": "Revoke stale or unfamiliar devices not used in over 30 days.",
      "sessionsClean": "Clean",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Local App Lock (PIN)",
      "appLockDesc": "Locks the app screen when backgrounded or after inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Open 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Slow-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & World Docs"
  }
};

export const enAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Share of viewers by region",
      "expandLabel": "View all countries",
      "collapseLabel": "Show fewer countries",
      "rows": {
        "id": {
          "label": "Indonesia"
        },
        "us": {
          "label": "United States"
        },
        "jp": {
          "label": "Japan"
        },
        "in": {
          "label": "India"
        },
        "br": {
          "label": "Brazil"
        },
        "de": {
          "label": "Germany"
        },
        "other": {
          "label": "Other countries"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Philippines",
        "gb": "United Kingdom",
        "kr": "South Korea"
      }
    },
    "gender": {
      "title": "Gender",
      "subtitle": "Viewer gender distribution",
      "rows": {
        "male": {
          "label": "Male"
        },
        "female": {
          "label": "Female"
        },
        "user_specified": {
          "label": "User-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "How Viewers Find This Channel",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Search"
        },
        "suggested": {
          "label": "Suggested Videos"
        },
        "browse": {
          "label": "Browse Features"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Channel Pages"
        },
        "playlists": {
          "label": "Playlists"
        },
        "notifications": {
          "label": "Notifications"
        },
        "other_sources": {
          "label": "Other Sources"
        }
      }
    },
    "device_type": {
      "title": "Device Type",
      "subtitle": "Devices used to watch your channel",
      "rows": {
        "phone": {
          "label": "Phone"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Desktop"
        },
        "television": {
          "label": "Television"
        },
        "tablet": {
          "label": "Tablet"
        }
      }
    },
    "age": {
      "title": "Age",
      "subtitle": "Audience age group breakdown",
      "rows": {
        "13_17": {
          "label": "13–17"
        },
        "18_24": {
          "label": "18–24"
        },
        "25_34": {
          "label": "25–34"
        },
        "35_44": {
          "label": "35–44"
        },
        "45_54": {
          "label": "45–54"
        },
        "55_64": {
          "label": "55–64"
        },
        "65_plus": {
          "label": "65+"
        }
      }
    },
    "subtitle_languages": {
      "title": "Top Subtitle/CC Languages",
      "subtitle": "Most frequently enabled caption tracks",
      "rows": {
        "cc_en": {
          "label": "English"
        },
        "cc_id": {
          "label": "Indonesian"
        },
        "cc_jp": {
          "label": "Japanese"
        },
        "cc_es": {
          "label": "Spanish"
        },
        "cc_ko": {
          "label": "Korean"
        },
        "cc_pt": {
          "label": "Portuguese"
        },
        "cc_cn": {
          "label": "Chinese"
        },
        "cc_th": {
          "label": "Thai"
        },
        "cc_sa": {
          "label": "Arabic"
        },
        "cc_other": {
          "label": "Other Languages"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Follower Watch Time",
      "subtitle": "Watch time split by follow status",
      "rows": {
        "subscribed": {
          "label": "Following"
        },
        "not_subscribed": {
          "label": "Not following"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. New Viewers",
      "subtitle": "Loyal audience retention vs. new reach",
      "rows": {
        "returning": {
          "label": "Returning Viewers"
        },
        "new": {
          "label": "New Viewers"
        }
      }
    },
    "viewer_activity": {
      "title": "Viewer Activity",
      "subtitle": "Relative daily activity index (0–100 scale)",
      "peakBadge": "Peak: Saturday (96)",
      "rows": {
        "mon": {
          "label": "Monday",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Tuesday",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Wednesday",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Thursday",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Friday",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Saturday",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Sunday",
          "shortLabel": "Sun"
        }
      }
    },
    "active_hours": {
      "title": "Most Active Viewing Hours",
      "subtitle": "Relative viewing density index per 4-hour block",
      "peakBadge": "Peak: 20:00–24:00",
      "rows": {
        "h00_04": {
          "label": "00:00–04:00",
          "shortLabel": "00-04"
        },
        "h04_08": {
          "label": "04:00–08:00",
          "shortLabel": "04-08"
        },
        "h08_12": {
          "label": "08:00–12:00",
          "shortLabel": "08-12"
        },
        "h12_16": {
          "label": "12:00–16:00",
          "shortLabel": "12-16"
        },
        "h16_20": {
          "label": "16:00–20:00",
          "shortLabel": "16-20"
        },
        "h20_24": {
          "label": "20:00–24:00",
          "shortLabel": "20-24"
        }
      }
    },
    "viewer_interests": {
      "title": "Viewer Interests",
      "subtitle": "Most popular content categories among viewers",
      "rows": {
        "gaming": {
          "label": "Gaming"
        },
        "technology": {
          "label": "Technology"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animation"
        },
        "music": {
          "label": "Music"
        },
        "education": {
          "label": "Education"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms used across viewer sessions",
      "rows": {
        "android": {
          "label": "Android"
        },
        "windows": {
          "label": "Windows"
        },
        "ios": {
          "label": "iOS"
        },
        "macos": {
          "label": "macOS"
        },
        "linux": {
          "label": "Linux"
        },
        "os_other": {
          "label": "Other"
        }
      }
    },
    "average_duration": {
      "title": "Average Viewing Duration",
      "subtitle": "Distribution of audience session lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Under 1 minute",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 minutes",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 minutes",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 minutes",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 minutes",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Over 20 minutes",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "How often viewers return to watch",
      "rows": {
        "daily": {
          "label": "Daily"
        },
        "several_week": {
          "label": "Several times a week"
        },
        "weekly": {
          "label": "Weekly"
        },
        "several_month": {
          "label": "Several times a month"
        },
        "rarely": {
          "label": "Rarely"
        }
      }
    },
    "content_discovery": {
      "title": "Content Discovery",
      "subtitle": "How viewers discover individual videos",
      "rows": {
        "search_results": {
          "label": "Search Results"
        },
        "recommendations": {
          "label": "Recommendations"
        },
        "home_feed": {
          "label": "Home Feed"
        },
        "shared_links": {
          "label": "Shared Links"
        },
        "disc_playlists": {
          "label": "Playlists"
        },
        "channel_profile": {
          "label": "Channel Profile"
        }
      }
    },
    "audience_engagement": {
      "title": "Audience Engagement",
      "subtitle": "Breakdown of viewer interaction actions",
      "rows": {
        "likes": {
          "label": "Likes"
        },
        "comments": {
          "label": "Comments"
        },
        "shares": {
          "label": "Shares"
        },
        "playlist_saves": {
          "label": "Playlist Saves"
        },
        "other_interactions": {
          "label": "Other Interactions"
        }
      }
    },
    "location_type": {
      "title": "Viewer Location Type",
      "subtitle": "Geographical environment of viewers",
      "rows": {
        "urban": {
          "label": "Urban"
        },
        "suburban": {
          "label": "Suburban"
        },
        "rural": {
          "label": "Rural"
        }
      }
    },
    "audience_language": {
      "title": "Audience Language",
      "subtitle": "Primary spoken/selected language (independent of captions)",
      "rows": {
        "lang_en": {
          "label": "English"
        },
        "lang_id": {
          "label": "Indonesian"
        },
        "lang_jp": {
          "label": "Japanese"
        },
        "lang_es": {
          "label": "Spanish"
        },
        "lang_ko": {
          "label": "Korean"
        },
        "lang_pt": {
          "label": "Portuguese"
        },
        "lang_cn": {
          "label": "Chinese"
        },
        "lang_th": {
          "label": "Thai"
        },
        "lang_sa": {
          "label": "Arabic"
        },
        "lang_other": {
          "label": "Other"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const enUi = {
  onboardingInterests: {
    Anime: "Mövsümi Anime",
    Gaming: "Oyun və Kibersport",
    Music: "Musiqi və C-Pop",
    VTuber: "Virtual Yutuber",
    Tech: "Texnologiya və Kodlaşdırma",
    Art: "İllüstrasiya və Dizayn",
    Cosplay: "Kospley və Tədbirlər",
    Tutorial: "Məsləhətlər və Dərsliklər",
  },
  channelVideoFilters: {
    latest: "Ən Yeni",
    popular: "Populyar",
    oldest: "Ən köhnə",
    public: "Açıq",
    private: "Şəxsi",
  },
  badgeRarityLabels: {
    common: "Adi",
    rare: "Nadir",
    epic: "Epik",
    legendary: "Əfsanəvi",
    limited: "Məhdud",
  },
  profileMascotAvatars: {
    cheerful: "Şən Tako",
    gamer: "Oyunçu Tako",
    music: "Musiqi Tako",
    artist: "Rəssam Tako",
    idol: "İdol Tako",
    mecha: "Mexa Tako",
  },
  settingsFeedbackCategories: {
    other: "Ümumi",
    playback: "Pleyer və Danmaku",
    accessibility: "Altyazılar və İnterfeys",
    bug: "Xəta və Çökmə",
    feature: "Funksiya Təklifi",
    safety: "Təhlükəsizlik və Məxfilik",
  },
  postComposer: {
    vibes: {
      update: "Yeniləmə",
      sakuga: "Sakuqa",
      music: "Musiqi",
      discussion: "Müzakirə",
      bts: "Səhnəarxası",
    },
    templates: {
      release: {
        label: "Buraxılış Elanı",
        text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      },
      tanya: {
        label: "Pərəstişkarlardan Soruş",
        text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      },
      sakuga: {
        label: "Sakuqa Diqqət Mərkəzində",
        text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      },
      bts: {
        label: "Kadrarxası",
        text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Təsdiqləndi",
      estimated: "Təxmini",
      unsupported: "Dəstəklənmir",
    },
    severity: {
      critical: "Kritik (Yayımı Bloklayır)",
      warning: "Xəbərdarlıq (Bağlana bilər)",
      informational: "Məlumat xarakterli",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTub Üfüqi Kinematik Açılış",
    clip_synth_session: "Sint və Canlı Studiya Səs Sessiyası",
    clip_elephants_reel: "Mexa Animasiya və 3D Render Rolu",
    clip_sakura_concert: "Kuro Matsuri Gecə Festivalı Seçməsi",
    clip_glacier_expedition: "Okean və Arktika Qütb Sənədli Filmi",
    clip_vertical_short: "KuroTub Şaquli Şorts Klipi",
    clip_moon_tycho: "Tixo Ay Krateri HD Taymlaps",
    clip_fractal_cube: "60FPS Fraktal Kub Şeyder Simulyasiyası",
    clip_ocean_splash: "120FPS Okean Dalğaları Yavaş Hərəkət",
    clip_short_cosplay: "KuroTub Personaj Kostyum Tizeri",
    clip_bbb_nest: "Klassik Səhər Animasiya Kadrı",
    clip_kangaroo_wild: "Avstraliya Vəhşi Təbiəti və Təbiət Klipi",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festivalı",
    pick_2: "Studiya Animasiya Klipi",
    pick_3: "Sakura Şort Diqqət Mərkəzi",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Dalğası Lo-Fi",
    backdrops: {
      none: "Fon Yoxdur",
      stage_sakura: "Festival Səhnəsi",
      stage_glacier: "Şimal Buzlağı",
      stage_aurora: "Şimal Parıltısı",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Sonsuz yüklənmə",
    playback_stuttering: "Oxutma kəkələməsi",
    page_hijacking: "Səhifə oğurlanması",
    progress_not_working: "İrəliləyiş zolağı işləmir",
    black_screen: "Qara ekran",
    av_out_of_sync: "Səs/video sinxron deyil",
    danmu_not_displayed: "Danmu göstərilmir",
    poor_quality: "Zəif video keyfiyyəti",
  },
  reportReasons: {
    spam: "Spam və ya yanıltıcı məzmun",
    copyright: "Müəllif hüququ pozuntusu / təkrar yükləmə",
    harassment: "Nifrət nitqi və ya təqib",
    inappropriate: "Yetkinlər üçün məzmun / açıq zorakılıq",
    other: "Digər",
  },
  timelineReactions: {
    hype: "Həyəcan",
    funny: "Gülməli",
    amazed: "Heyran",
    moved: "Təsirləndi",
    love: "Sevgi",
    awesome: "Möhtəşəm",
  },
  channelTabs: {
    home: "Ana Səhifə",
    video: "Videolar",
    short: "Şorts",
    live: "Canlı",
    playlist: "Pleylistlər",
    posts: "Paylaşımlar",
  },
  downloadFilterTabs: {
    all: "Hamısı",
    anime: "Anime",
    original: "Orijinallar",
    mv: "MV və Musiqi",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Uçan şərh",
      Subtitle: "Altyazı",
      "60FPS": "60FPS",
      Download: "Yükləmə",
      PiP: "PiP",
      Account: "Hesab",
    },
    categories: {
      "Hesab" : "Account & Profile",
      "Watching videos": "Playback & 60FPS",
      "Uploading videos": "Creator Studio",
      "Comments" : "Comments & Danmaku",
      "Security & privacy": "Security & Privacy",
      "Technical issues": "Bugs & Technical",
      " Other" : "Other",
    },
    topicSettingsMap: {
      "Video Playback": "Playback Settings",
      "Accessibility & Display": "Accessibility Settings",
      "Library & Offline": "Download Settings",
      "Notifications & Digest": "Notification Settings",
      "Security & Privacy": "Security & Privacy",
      "Anti-Harassment & Safety": "Comment Safety",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Settings",
      "Account & Profile": "Account Settings",
      "Subscriptions & Feed": "Feed Settings",
      "Creator Studio": "Open Creator Studio",
      "KuroShorts" : "Open KuroShorts",
      "Technical Support": "Help & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Tövsiyə olunur",
    popular: "Populyar",
    latest: "Ən Yeni",
    following: "İzlənilənlər",
  },
  memoriesTimezones: {
    "Asia/Jakarta": "Jakarta (WIB)",
    "Asia/Makassar": "Makassar (WITA)",
    "Asia/Jayapura": "Jayapura (WIT)",
    "Asia/Singapore": "Singapore (SGT)",
    "Asia/Tokyo": "Tokyo (JST)",
    "America/Los_Angeles": "Los Angeles (PT)",
    "America/New_York": "New York (ET)",
    "Europe/London": "London (UK)",
    UTC: "UTC",
  },
  notificationFilters: {
    all: "Hamısı",
    comments: "Şərhlər",
    mentions: "Qeyd Olunanlar",
    subscriptions: "İzlənilənlər",
  },
  rewardsTabs: {
    overview: "Giriş",
    missions: "Tapşırıqlar",
    badges: "Nişanlar",
  },
  seriesWatchlistLabels: {
    watching: "İzlənilir",
    plan_to_watch: "İzləməyi Planlaşdır",
    completed: "Tamamlandı",
    dropped: "Buraxıldı",
  },
  settingsRootSections: {
    account: "Hesab və Rifah",
    alerts: "Bildirişlər və Mesajlaşma",
    preferences: "Üstünlüklər və Oxutma",
    support: "Dəstək və Qaydalar",
  },
  shopPage: {
    categories: {
      all: "Hamısı",
      mascot_outfit: "Geyimlər",
      avatar_frame: "Çərçivələr",
      profile_theme: "Mövzular",
      danmaku_style: "Danmaku",
      sticker_pack: "Stikerlər",
      consumable: "Utilit Əşyalar",
    },
    sortOptions: {
      featured: "Seçilənlər",
      price_asc: "Aşağı Qiymət",
      price_desc: "Yüksək Qiymət",
      rarity: "Ən Yüksək Nadirlik",
    },
    mascotExpressions: {
      happy: "Xoşbəxt",
      excited: "Həyəcanlı",
      angry: "Əsəbi",
      sad: "Kədərli",
      love: "Sevgi",
      winking: "Göz qırpma",
      surprised: "Təəccüblənmiş",
      scared: "Qorxmuş",
      sleeping: "Yuxulu",
      "thumbs-up": "Nice",
      costume: "Standart",
    },
    frameBackdrops: {
      void: "Qaranlıq",
      ocean: "Okean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video kəkələməsi / yüklənmə",
    audioSync: "Səs sinxron deyil",
    blurry: "Bulanıq video keyfiyyəti",
    subtitles: "Uyğun olmayan altyazılar",
    buttons: "Düymələr cavab vermir",
    layout: "Ekran düzülüşü problemi",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderuorks",
      title: "Kaqero Renderworks",
      message: "Yükləndi: Big Buck Bunny 4K 60fps — Blender Açıq Mənbəli Animasiya Filmi.",
      timeAgo: "16 saat əvvəl",
    },
    n2: {
      author: "Kagero Renderuorks",
      title: "Vektor Optik Laboratoriyası",
      message: "Yükləndi: Sürətli Hərəkət Testi 240 FPS və Doğma 120 FPS Bençmark.",
      timeAgo: "16 saat əvvəl",
    },
    n3: {
      author: "Kagero Renderuorks",
      title: "Sizin Üçün",
      message: "Aurora Borealis Taym-laps — Şimal İşıqları Yaşıl Səma 1080p",
      timeAgo: "16 saat əvvəl",
    },
    n4: {
      author: "Kagero Renderuorks",
      title: "Sizin Üçün",
      message: "Hyperbubble — Milad üçün Sintezator [Rəsmi MV HD]",
      timeAgo: "16 saat əvvəl",
    },
    n5: {
      author: "Kagero Renderuorks",
      title: "6 bəyənmə aldınız",
      message: "\"60 FPS animasiya detalları çox kəskindir!\" — Big Buck Bunny 4K videosunda",
      timeAgo: "16 saat əvvəl",
    },
    n6: {
      author: "Kagero Renderuorks",
      title: "KuroTub Yeniləməsi v1.1.7",
      message: "4K və 240 FPS video kataloqu və çoxpəncərəli dəstək indi aktivdir!",
      timeAgo: "16 saat əvvəl",
    },
    n7: {
      author: "Kagero Renderuorks",
      title: "Nadia Kirana",
      message: "Şərhinizə cavab verdi: \"Tamamilə razıyam, yaz meşəsi səhnəsi heyrətamizdir!\"",
      timeAgo: "16 saat əvvəl",
    },
    n8: {
      author: "Kagero Renderuorks",
      title: "Bagas Prakoso",
      message: "Sizi şərhdə qeyd etdi: \"@takokuro bu 240 FPS demoya bax\"",
      timeAgo: "16 saat əvvəl",
    },
    welcome: {
      senderName: "KuroTub Sistemi",
      title: "KuroTuba Xoş Gəldiniz!",
      message: "Yaradıcı hesabınız hazırdır. Profil funksiyalarını, analitikanı araşdırın və ən yaxşı işinizi yükləyin.",
    },
  },
  simulatedNotifications: {
    justNow: "İndicə",
    uploadSintel: "Yükləndi: Sintel 1080p Blendər Açıq Film İcmalı!",
    mentionFractal: "Şərhdə sizi qeyd etdi: \"@takokuro bu yeni 4K 50fps fraktala bax!\"",
    premiereWildlife: "4K 60FPS Premyera başladı: Dünya Vəhşi Təbiəti Sənədli Filmi",
    likedSynth: "Şərhinizi bəyəndi: \"Hyperbubble analoq sint səsləri heyrətamizdir\"",
  },
  relativeTime: {
    justNow: "İndicə",
    yesterday: "Dünən",
    lastWeek: "Keçən həftə",
    lastMonth: "Keçən ay",
    today: "Bu gün",
    secondsAgo: "{count}s əvvəl",
    minutesAgo: "{count} dəq əvvəl",
    hoursAgo: "{count} saat əvvəl",
    daysAgo: "{count} gün əvvəl",
    weeksAgo: "{count} həftə əvvəl",
    monthsAgo: "{count} ay əvvəl",
    yearsAgo: "{count} il əvvəl",
  },
  notificationDigest: {
    forYou: "Sizin Üçün",
    receivedLikes: "{count} bəyənmə aldınız",
    dailyDigest: "Gündəlik Xülasə",
    weeklyDigest: "Həftəlik Xülasə",
    digestSummary: "Xülasə",
    digestSuffix: "Xülasə",
    digestCount: "{cadence} Xülasə: {count} yeniləmə",
    updatesFromChannels: "{count} yeniləmə {channels} kanaldan ({cadence}).",
    noNewUpdates: "{cadence} xülasəsi üçün yeni yeniləmə yoxdur ({period}).",
    uploadedPrefix: "Yükləndi: ",
    mentionedPrefix: "Şərhdə sizi qeyd etdi: ",
    repliedPrefix: "Şərhinizə cavab verdi: ",
    likedPrefix: "Şərhinizi bəyəndi: ",
    premierePrefix: "4K 60FPS Premyera başladı: ",
    summaryUpdates: "Bu xülasədə {count} yeniləməniz var.",
  },
  eqPresets: {
    flat: "Düz",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vokalları",
    voice: "Səs Gücləndirmə",
    bass_boost: "Bas Gücləndirmə",
    concert: "Konsert",
    night: "Gecə Rejimi",
  },
  shortcutActions: {
    play_pause: "Oxut / Pauza",
    seek_back: "Geriyə Sar",
    seek_forward: "İrəliyə Sar",
    mute: "Səsi Bağla",
    fullscreen: "Tam Ekran",
    theater: "Teatr Rejimi",
    captions: "Altyazılar / Subtitrlər",
    danmaku: "Uçan şərhni Aç/Söndür",
    pip: "Şəkil-içində-Şəkil",
    volume_up: "Səsi Artır",
    volume_down: "Səsi Azalt",
    help: "Klaviatura Qısayolları",
  },
  helpCategories: {
    All: "Hamısı",
    "Accessibility & Display": "Accessibility & Display",
    "Account & Profile": "Account & Profile",
    "Anti-Harassment & Safety": "Anti-Harassment & Safety",
    "Technical Support": "Technical Support",
    "Interaction & Community": "Interaction & Community",
    "Security & Privacy": "Security & Privacy",
    "Clips" : "Clips",
    "Clips, Notes & X-Ray": "Clips, Notes & X-Ray",
    "Library & Offline": "Library & Offline",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Subscriptions & Feed",
    "Time Management & Wellbeing": "Time Management & Wellbeing",
    "Getting Started & Navigation": "Getting Started & Navigation",
    "Study Mode": "Study Mode",
    "Study Mode, Series & Circles": "Study Mode, Series & Circles",
    "My KuroCoin & Monetization": "My KuroCoin & Monetization",
    "Notifications & Digest": "Notifications & Digest",
    "Video Playback": "Video Playback",
    "Search & Personalization": "Search & Personalization",
    "Creator Studio": "Creator Studio",
  },
  seedUsers: {
    adminBio: "Rəsmi KuroTub Platforma administratoru. İcma təhlükəsizliyinə və sabitliyinə nəzarət edir.",
    creatorBio: "Rəsmi KuroTub Yaradıcı kanalı. Hər şənbə keyfiyyətli məzmun yayımlayır!",
    modBio: "KuroTub icma moderatoru.",
    viewerBio: "Sadiq anime həvəskarı və sadiq KuroTub izləyicisi.",
  },
  demoSeed: {
    deletingProgress: "{collection}-də demo sənədlər silinir...",
    deletingMediaProgress: "Yaddaş /demo/ qovluğunda media faylları təmizlənir...",
    deletingDone: "Hazırdır! {deletedDocs} sənəd və {deletedFiles} /demo/ faylı silindi.",
    chapterIntro: "Açılış və Giriş",
    chapterMain: "Əsas Səhnə",
    chapterOutro: "Xülasə və Sonluq",
    danmakuSmooth: "Yerli {quality} • {fps} FPS yayımı ipək kimi hamardır!",
    danmakuSync: "Səs və görüntü mükəmməl sinxronlaşdırılıb!",
    pinnedComment: "Rəsmi açıq lisenziyalı {quality} ({fps} FPS) yayım — dərhal hamar oynayır!",
    demoGenerationAborted: "Demo məlumatların yaradılması ləğv edildi.",
    preparingUsers: "Demo izləyici hesabı hazırlanır {index}/{total}: {name}",
    preparingChannels: "Demo kanalı hazırlanır {index}/{total}: {name}",
    preparingVideos: "Video hazırlanır {index}/{total}: {title}...",
    preparingShorts: "Şort hazırlanır {index}/{total}: {title}...",
    preparingBanners: "Seçilmiş bannerlər və demo pleylist hazırlanır...",
    fillDone: "Hazırdır! {videos} ədəd 16:9 açıq mənbəli video və {shorts} ədəd Şorts izləməyə hazırdır.",
    playlistTitle: "Copyright-Free Video Collection: 4K 60fps, 240fps & Animation",
    playlistDesc: "Açıq mənbəli Blender 4K filmlərinin, 240 FPS hərəkət testlərinin, CC-BY kliplərinin və təbiət araşdırmalarının seçilmiş pleylisti.",
    banners: {
      b1Title: "Böyük Bak Banni 4K 60fps — CC-BY Açıq Film",
      b1Subtitle: "Blendər Fondu 3D animasiyasını Ultra HD 4K 60 FPS və ya qənaətli 360p keyfiyyətdə izləyin.",
      b2Title: "Musiqi Zonası: Hyperbubble Sint MV və CC-BY Performansları",
      b2Subtitle: "Rəsmi Creative Commons analoq sintezator musiqi videolarından təmiz səslə həzz alın.",
      b3Title: "240 FPS Hərəkət Laboratoriyası və 4K Dünya Mənzərələri",
      b3Subtitle: "Oyunçunu doğma 240 FPS yayımlarla, 4K 50 FPS fraktallarla və Full HD Şimal Parıltısı ilə sınaqdan keçirin.",
    },
  },
  demoVtt: {
    welcome: "Welcome to KuroTube: {title}",
    opening: "Dəqiq vizual çərçivə və balanslı səs ilə açılış ardıcıllığı.",
    mainScene: "Əsas səhnə oxutma ilə dəqiq sinxron şəkildə təqdim olunur.",
    motionClarity: "Hərəkət aydınlığına, rəng korreksiyasına və hamar səhnə keçidlərinə diqqət yetirin.",
    adaptivePlayback: "Adaptiv oxutma altyazıların hər zaman nişanı ilə sıx uyğun qalmasını təmin edir.",
    switchTracks: "Altyazı menyusundan Demo trekləri və ya süni intellekt tərcümələri arasında istənilən vaxt keçid edin.",
    closing: "Bağlanış seqmentinə və xülasə məqamlarına yaxınlaşır.",
    thanks: "{title} filmini KuroTubdə izlədiyiniz üçün təşəkkür edirik.",
  },
  stage11Seed: {
    serAzureSynopsis: "Dünya yaddaşının itmiş fraqmentlərini bərpa etmək üçün batmış qüllə xarabalıqlarından keçən kibertəkan okean tədqiqatçısının ekspedisiyası.",
    serSakuraSynopsis: "Ənənəvi melodiyaları müasir ritmlərlə birləşdirən elektron sint prodüser dueti haqqında musiqili anime seriyası.",
    ssnAzure1Synopsis: "İlk dərinlik zonasına enişin başlanğıcı.",
    ssnAzure2Synopsis: "8000 metr dərinlikdə qüllə nüvəsində qarşıdurma.",
    epAz101Title: "Mavi Okeanın Qapısı",
    epAz101Synopsis: "Kuro ilk okean qülləsinin möhürünü açır və sirli vokal siqnalı kəşf edir.",
    epAz102Title: "Şüşə Dəhlizdə Əks-sədalar",
    epAz102Synopsis: "Sualtı dəhlizin keşikçisi ilə ilk qarşılaşma.",
    epAz201Title: "Neon Reaktorunun Oyanışı",
    epAz201Synopsis: "Yeni naviqasiya sistemi və əkiz çətinliklərlə ikinci mövsümə giriş.",
    epSk101Title: "Şibuyada İlk Nota",
    epSk101Synopsis: "Alatoranlıqda damda debüt səhnə çıxışı.",
    relAzEp3Title: "Dərin Cərəyan Simfoniyası",
    relSkEp2Title: "Bahar Gecəsi Rezonansı",
    relAzEp4Title: "Xəndəyin Sonundakı İşıq",
    reqJaNote: "Açılış dialoqunun vaxtı ilə tam yapon altyazıları lazımdır.",
    reqIdNote: "2-ci seriyanın lore hekayəsi üçün İndoneziya səsli dublajı.",
    ievDecisionTitle: "Azure Qülləsi Yolayrıcı",
    ievDecisionPrompt: "Növbəti səhnə üçün dalış marşrutunu seçin:",
    ievChoiceCorridor: "Şüşə Dəhlizə Gir (0:14)",
    ievChoiceReactor: "Neon Reaktoruna Dal (0:02)",
    ievQuizTitle: "Okean Lore Viktorinasi",
    ievQuizPrompt: "Dərin Azure Qülləsinin içindəki əsas enerji mənbəyi nədir?",
    ievQuizExplanation: "Mavi Rezonans Nüvəsi dərin dəniz təzyiq sabitliyini qoruyur.",
    ievQuizChoiceA: "Mavi Rezonans Nüvəsi",
    ievQuizChoiceB: "Qırmızı Vulkanik Kristal",
    ievQuizChoiceC: "Cənub Bulud Turbini",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      createdAt: "2 saat əvvəl",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "1 saat əvvəl",
        },
        {
          id: "r2",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "42 dəq əvvəl",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      createdAt: "2 saat əvvəl",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Live Q&A With the Animation Team", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "18 saat əvvəl",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      createdAt: "2 saat əvvəl",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "3 gün əvvəl",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      createdAt: "2 saat əvvəl",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "5 gün əvvəl",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
      createdAt: "2 saat əvvəl",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Kagero Renderuorks",
          text: "Ən yeni seriya artıq yayımlandı! Hansı səhnə sizi ən çox həyəcanlandırdı? #newrelease #anime",
          time: "1 həftə əvvəl",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ that tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves you! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Thank you for petting me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Xoşbəxtəm! (≧▽≦)♡",
      sad: "Kədərliyəm... (╥﹏╥)",
      scared: "Qorxdum! (⊙д⊙)",
      angry: "Hirsliyəm! (ง •̀_•́)ง",
      jealous: "Qısqanıram! (¬_¬')",
      love: "Sevgi doluyam! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Çox həyəcanlıyam! ヽ(>∀<☆)ノ",
      winking: "Göz qırpma",
      thinking: "Anime haqqında düşünürəm... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: enVideos,
  legal: enLegal,
  zones: enZones,
  settingsSchema: enSettingsSchema,
  helpTopics: enHelpTopics,
  catalogs: enCatalogs,
  services: enServices,
  analytics: enAnalytics,
  ui: enUi,
} as const;

export const enDynamic: Record<string, string> = {
  welcomeUser: "Xoş gəldiniz, {username}",
  videosAvailable: "{count} video mövcuddur",
  downloadedFile: "{fileName} yükləndi",
  externalLinkWarning: "{brand} saytından üçüncü tərəf saytına keçirsiniz. Şəxsi məlumat və ya şifrə daxil etməzdən əvvəl bu domene etibar etdiyinizdən əmin olun.",
  channelNoVideosInCategory: "\"{category}\" kateqoriyasında video tapılmadı.",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo} il əvvəl izlənib",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo} il əvvəl izlənib",
  memoriesYearsAgoGroupOne: "{yearsAgo} İl Əvvəl ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} İl Əvvəl ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} İl Əvvəl • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} İl Əvvəl • {year}",
  memoriesItemCountOne: "{count} xatirə",
  memoriesItemCountOther: "{count} xatirə",
  wantTo: "{resolvedAction} istəyirsiniz?",
  stepOf3AccountPersonalization: "Addım {step} / 3: Hesabın Fərdiləşdirilməsi",
  copiedToClipboard: "{label} mübadilə buferinə kopyalandı",
  views: "{formattedViews} baxış",
  followers: "{formattedSubs} izləyici",
  posts: "{channelTitle} Paylaşımları",
  postsBy: "{channelTitle} tərəfindən yazılar",
  voted: "Səs verildi: {label}",
  inviteCodeCopied: "Dəvət kodu {inviteCode} kopyalandı!",
  approved: "{displayName} təsdiqləndi.",
  roleChangedTo: "Rol {nextRole} olaraq dəyişdirildi.",
  feedUrlCopied: "{format} lent URL-i kopyalandı",
  xmlFileDownloaded: "{format} XML faylı yükləndi",
  subscribeRssOrAtomFor: "{targetTitle} üçün RSS və ya Atom-a abunə olun",
  rssAtomFeed: "RSS və Atom Lenti {targetTitle}",
  totalPublicItems: "Ümumi açıq elementlər: {totalItems}",
  xmlPreview: "XML Önizləmə ({format})",
  downloadXml: ".{format}.xml yükləyin",
  opmlImportFollowedDuplicateFailed: "OPML İdxalı: +{subscribedCount} izlənildi, {duplicateCount} dublikat, {failedCount} uğursuz",
  xxeAntiSsrfValidationActiveMax: "XXE və anti-SSRF yoxlaması aktivdir • Hər idxal üçün maks {value1} kontur",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} əlavə kontur {maxLimit} limitini aşdı və atlandı.",
  confirmImportChannels: "İdxalı Təsdiqlə ({readyCount} Kanal)",
  importResultSucceededDuplicateFailed: "İdxal Nəticəsi: {subscribedCount} uğurlu • {duplicateCount} dublikat • {failedCount} uğursuz",
  retryFailedItems: "{retryableFailedItemsCount} Uğursuz Elementi Yenidən Cəhd Et",
  guides: "{helpTopicsCount} Bələdçi",
  searchFromHelpGuidesEG: "{helpTopicsCount} yardım bələdçisindən axtarın (məs. 4K, altyazı, hesab, yükləmə)...",
  tryChangingYourSearchKeywordOr: "Axtarış açar sözünüzü dəyişdirməyə çalışın və ya {helpTopicsCount} mövcud mövzudan başqasını seçin.",
  showAll: "Hamısını Göstər ({helpTopicsCount})",
  steps: "{stepsCount} addım",
  loadMoreRemaining: "Daha Çox Yüklə ({visibleCount} qaldı)",
  kidsProfileCreated: "Uşaq profili \"{kidsName}\" yaradıldı!",
  uploading: "{bannerProgress}% yüklənir",
  links: "{linksCount} keçid",
  swappedWith: "\"{keyName}\" \"{conflictLabel}\" ilə dəyişdirildi.",
  shortcutUpdatedTo: "Qısayol \"{keyName}\" olaraq yeniləndi",
  lowContrast1451: "Aşağı kontrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Təhlükəsizlik Xalı: {score}/100",
  activeSessions: "Aktiv Sessiyalar ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Ləqəbinizi {cooldownDaysLeft} gün sonra yenidən dəyişə bilərsiniz.",
  cooldownNoteD: "Gözləmə qeydi: {cooldownDaysLeft}g",
  saveDateOfBirthAs: "Doğum tarixini \"{value1}\" kimi yadda saxlasın?",
  avgMinDaily: "Orta hesabla gündə {avgMinutes} dəq",
  everyMin: "Hər {breakIntervalMinutes} dəq",
  getAllYourNotificationsAsA: "Bütün bildirişlərinizi {value1}-də gündəlik xülasə kimi alın. Çatdırılma vaxtını fərdiləşdirmək üçün toxunun.",
  silenceNotificationsDuringTapToCustomize: "{value1} – {value2} aralığında bildirişləri səssizə alın. Vaxtı fərdiləşdirmək üçün toxunun.",
  currentBrowserPermission: "Cari Brauzer İcazəsi: {notifPerm}",
  browserNotificationPermission: "Brauzer bildiriş icazəsi: {res}",
  cleared: "{value1} təmizləndi",
  thisClearsTemporaryThumbnailsSearchCache: "Bu, müvəqqəti eskizləri, axtarış keşini və iş vaxtı keşlərini (~{value1}) təmizləyir. Saxlanılan oflayn yükləmələriniz və hesab girişiniz toxunulmaz qalır.",
  effectiveCapP: "Effektiv limit: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Bu cihazdan {count} yüklənmiş video ({value2}) silinsin? Onlayn əlfəcinlər və pleylistlər toxunulmaz qalır.",
  feedbackReceivedRefThankYouFor: "Rəy alındı (İstinad: {feedbackSubmittedRef}). KuroTubni təkmilləşdirməyə kömək etdiyiniz üçün təşəkkür edirik!",
  updated: "{name} yeniləndi",
  muted: "{authorName} səssizə alındı.",
  blocked: "{authorName} bloklandı.",
  postIn: "{circleName}-də yazı paylaş",
  imageAttachments9: "Şəkil Qoşmaları ({totalImages}/9)",
  pollOptions5: "Səsvermə Seçimləri ({pollOptionsCount}/5)",
  option: "Seçim {value1}",
  attachScene: "{value1} səhnəsini qoş",
  scene: "Səhnə {value1}",
  startAt: "{formattedTs}-dən başla",
  experimentStatusUpdated: "Eksperiment statusu yeniləndi ({action}).",
  passedWithNoCriticalIssuesWarning: "Kritik problem olmadan keçdi ({warning} xəbərdarlıq)",
  aspectResolutionContrastHeuristicsOverlapCps: "Nisbət/qətnamə/kontrast evristikası + üst-üstə düşmə və {subtitleMaxCpsWarn} CPS limiti",
  contributionApprovedAddedAsAnOfficial: "\"{label}\" töhfəsi təsdiqləndi və rəsmi trek kimi əlavə edildi! ({contributorName} üçün +50 EXP)",
  xRayCardApprovedPublished: "İks-Rey Kartı \"{title}\" təsdiqləndi və yayımlandı.",
  editDetails: "{title} təfərrüatlarını redaktə et",
  play: "{title} Oynat",
  searchLanguagesEnglishIndonesian: "{WORLD_LANGUAGESCount}+ dildə axtarın (İngilis, İndoneziya, 日本語, العربية...)",
  close: "{title} Bağla",
  videos: "{value1} video",
  originalVideoLanguageLanguages: "Orijinal Video Dili ({WORLD_LANGUAGESCount}+ Dil)",
  lyrics: "Mahnı Sözləri ({value1})",
  dubbing: "{value1} Dublaj",
  version: "{value1} Versiya",
  supports1UpToGlobalLanguages: "1-dən {WORLD_LANGUAGESCount}+ qlobal dilə qədər dəstəkləyir",
  lyrics_2: "Sözlər ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ dil",
  captionValidationCuesMaxChSec: "Altyazı Yoxlaması: {cuesCount} işarə • Maks {maxCps} simvol/san",
  orAutoGenerateAiSubtitlesIn: "Və ya {WORLD_LANGUAGESCount}+ dildən hər hansı birində süni intellekt altyazıları avtomatik yaradın:",
  generateAiSubtitles: "Süni İntellekt Altyazıları Yarat ({value1})",
  lines: "{linesCount} sətir",
  previewS: "@ {value1}s-də önizləmə",
  tipUploadRepeatedlyToAddUp: "İpucu: {WORLD_LANGUAGESCount}+ dilə qədər əlavə etmək üçün təkrar-təkrar yükləyin və ya bir neçə faylı birdən seçin (şəkilçilər kimi ",
  tipAddVideoVersionsInUp: "İpucu: {WORLD_LANGUAGESCount}+ dilə qədər video versiyaları əlavə edin və ya bir neçə faylı birdən yükləyin.",
  attachedTracks: "Qoşulmuş Treklər ({tracksCount})",
  deleteTrack: "{label} trekini sil",
  uploadThumbnailsForUpToViewer: "{WORLD_LANGUAGESCount}+ izləyici dili üçün eskizlər yükləyin (İstəyə bağlı)",
  uploadYourOwnCustomThumbnailImages: "Hər dil üçün öz fərdi eskiz şəkillərinizi yükləyin ({WORLD_LANGUAGESCount}+ qlobal dilə qədər). Lentdə və oyunçuda eskizlər avtomatik olaraq izləyicinin tətbiq və ya cihaz dilinə uyğunlaşır.",
  addLanguageThumbnailAttached: "Dil Eskizi Əlavə Et ({entriesCount} qoşulub)",
  replaceThumbnailImage: "Eskiz Şəklini Dəyişdir ({selectedLang})",
  thumbnailTranslations: "Miniatür Tərcümələri ({entriesCount})",
  replaceImage: "{langCode} şəklini dəyişdir",
  deleteThumbnailTranslation: "{langCode} eskiz tərcüməsini sil",
  noActiveWebhookIsSubscribedTo: "{eventType}-ə abunə olan aktiv vebhuk yoxdur.",
  webhookSDelivered: "{delivered} vebhuk çatdırıldı.",
  uploading_2: "{value1}% yüklənir...",
  isLiveNow: "{hostName} indi canlıdadır!",
  visibilityUpdatedForVideos: "{selectedIdsCount} video üçün görünürlük yeniləndi",
  zoneUpdatedForVideos: "{selectedIdsCount} video üçün zona yeniləndi",
  videosDeleted: "{selectedIdsCount} video silindi",
  select: "{title} seçin",
  deleteText: "{title} Sil",
  commentsOnYourVideos: "Videolarınızdakı Şərhlər ({commentsCount})",
  danmakuOnYourVideos: "Videolarınızdakı Uçan şərh ({danmakuListCount})",
  yourPlaylists: "Sənin Pleylistlərin ({playlistsCount})",
  deletePlaylist: "Pleylisti sil {title}",
  communityPosts: "İcma Yazıları ({postsCount})",
  seriesCreated: "\"{title}\" seriyası yaradıldı!",
  seasonAdded: "Mövsüm {nextNum} əlavə edildi!",
  seasonTitle: "Mövsüm {value1} başlığı",
  remixFrom: "{value1}{title}{value3}-dən remiks",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Sürət {speedMultiplier}x",
  remixOf: "{title} remiksi",
  shortsDurationSeconds15To180: "Şorts müddəti {durationLimitSec} saniyə (15-dən 180 saniyəyə qədər)",
  uploadIsReadyToEditDetails: "\"{title}\" yükləməsi detalları redaktə etməyə hazırdır",
  uploadSPausedTapResumeTo: "{interruptedCount} yükləmə dayandırıldı. Saxlanılmış hissələri davam etdirmək üçün Davam et düyməsinə toxun.",
  languageThumbnailReadyToSave: "Dil eskizi ({langCode}) yadda saxlamağa hazırdır",
  languageThumbnailsReadyToSave: "{addedCount} dil eskizi yadda saxlamağa hazırdır",
  thumbnailTranslationRemoved: "Eskiz tərcüməsi ({langCode}) silindi",
  playlistCreated: "\"{title}\" pleylisti yaradıldı",
  trackAdded: "{type} treki \"{label}\" əlavə edildi",
  lyricsTrackSaved: "\"{label}\" söz treki yadda saxlanıldı!",
  audioDescription: "Audio Təsvir {langDisplay}",
  signLanguage: "Jest Dili {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} çoxdilli {type} treki əlavə edildi",
  aiSubtitlesGenerated: "Sİ altyazıları ({label}) yaradıldı",
  more: "{value1} (+{value2} daha)",
  tags: "Teqlər ({parsedTagCount})",
  mentioning: "{value1} qeyd edilir",
  sponsoredBy: "Sponsor: {paidPromotionBrand}",
  multiLanguage: "Çoxdilli ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} altyazı ({value2})",
  tracks: "{audioTracksListCount} trek ({value2})",
  videos_2: "{videoTracksListCount} video ({value2})",
  languages_2: "{localizedLangCodesCount} dil ({value2})",
  chapters: "{chaptersCount} fəsil • {title}",
  cardsEndScreens: "{videoCardsCount} kart • {endScreensCount} son ekran",
  criticalIssuesBlockingPublish: "Dərci bloklayan {criticalCount} kritik problem",
  warnings: "{warningCount} xəbərdarlıq {value2}",
  cardPublishedToXRay: "\"{title}\" kartı İks-Reyə dərc edildi!",
  endSecondsMaxS: "Son (saniyə, maks. {value1}s)",
  activeChapters: "Aktiv Fəsillər ({mergedChaptersCount})",
  communitySuggestions: "İcma Təklifləri ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "\"{title}\" pleylisti yaradıldı və video yadda saxlanıldı!",
  scanWithAPhoneCameraTo: "Videonu birbaşa açmaq üçün telefon kamerası ilə skan edin{value1}.",
  sendReaction: "{label} reaksiyası göndər",
  capacityParticipantsMinToTalk: "Tutum {previewCount}/{VOICE_ROOM_MAX_PEERS} iştirakçı (danışmaq üçün min. {VOICE_ROOM_MIN_PEERS})",
  microphone: "Mikrofon {value1}",
  waitingForOtherParticipantsToJoin: "Digər iştirakçıların qoşulması gözlənilir (aktiv zəng üçün min. {VOICE_ROOM_MIN_PEERS} iştirakçı).",
  doneDemoVideosShortsCreated: "Hazırdır! {createdVideos} demo video və {createdShorts} Şorts yaradıldı.",
  demoDocsFilesDeleted: "{deletedDocs} demo sənəd və {deletedFiles} fayl silindi.",
  feedbackStatusUpdatedTo: "Rəy statusu \"{nextStatus}\" olaraq yeniləndi.",
  videoPublished: "\"{title}\" videosu dərc edildi!",
  olderDemoVideosDetectedPress: "{demoStatus} köhnə demo video aşkarlandı. Basın ",
  filterShopItems: "{gShopItemsCount} mağaza məhsulunu filtrlə...",
  unfollowed: "{channelTitleText} izləmədən çıxarıldı",
  following: "{channelTitleText} izlənilir",
  playing: "Oynayır: {title}",
  playingShort: "Şort oxudulur: {title}",
  videoDownloadedPToOfflineLibrary: "Video ({effectivePx}p) Oflayn kitabxanaya endirildi!",
  membersOwner: "{membersCount} üzv • #{topicTag} • Sahib: {ownerName}",
  shareAPostIn: "{name}-də yazı paylaş...",
  writeAMessageSlowModeS: "Mesaj yaz (yavaş rejim {slowModeSec}s)...",
  roomCreated: "#{name} otağı yaradıldı!",
  circleCreated: "\"{name}\" dairəsi yaradıldı!",
  membersPosts: "{membersCount} üzv • {postsCount} yazı • #{topicTag}",
  likeClip: "{title} klipini bəyən",
  shareClip: "{title} klipini paylaş",
  deleteClip: "{title} klipini sil",
  removedFromOfflineStorage: "\"{title}\" oflayn yaddaşdan silindi",
  playingAllOfflineVideosVideos: "Bütün oflayn videolar oxudulur ({filteredVideosCount} video)",
  offlineSuggestionsMatchingYourQualityPreference: "Keyfiyyət seçiminizə uyğun oflayn təkliflər ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Bütün {videosCount} oflayn video ({totalUsedFormatted}) bu cihazın yerli yaddaşından silinəcək.",
  noTopicsMatchedTryAnotherKeyword: "\"{searchQuery}\" ilə uyğun mövzu tapılmadı. Başqa açar söz cəhd edin, bütün bələdçilərə baxın və ya aşağıdakı əlaqə formasından istifadə edin.",
  browseAllTopics: "Bütün Mövzulara Bax ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Bütün {helpTopicsCount} KuroTub Yardım Bələdçisinə Bax",
  exploreFullscreenDirectoryWithCategoryFilters: "{helpCategoriesCount} kateqoriya filtri və ani axtarış ilə tam ekranlı kataloqu kəşf edin",
  reportSavedRefThankYou: "Hesabat yadda saxlanıldı (İstinad: {submittedTicketRef}). Təşəkkürlər!",
  guideSteps: "{stepsCount} bələdçi addımı",
  step: "Addım {step}: {title}",
  relatedTopicsIn: "{value1} bölməsində əlaqəli mövzular",
  noNonDemoActivityHistoryYet: "{year} ilində hələ demo olmayan fəaliyyət tarixçəsi yoxdur. KuroWrapped-i avtomatik doldurmaq üçün orijinal yüklənmiş videolara baxın, kliplər yaradın və ya qeydlər yadda saxlayın.",
  versionUpdated: "Versiya {value1} · Yenilənib {value2}",
  memoriesFromPastYearS: "Son {groupsCount} ildən {totalItems} xatirə",
  noMemoriesForYet: "{monthDayLabel} üçün hələ xatirə yoxdur",
  noMemoriesInThisCategoryFor: "Bu kateqoriyada {monthDayLabel} üçün xatirə yoxdur.",
  memoryCardPreview: "Xatirə Kartı Önizləməsi {year}",
  blocked_2: "{name} bloklandı.",
  notificationsFromMuted: "\"{author}\" tərəfindən bildirişlər səssizə alındı",
  channelRuleForUpdated: "{author} üçün kanal qaydası yeniləndi.",
  noNotificationsFoundFor: "\"{searchKeyword}\" üçün bildiriş tapılmadı.",
  muteNotifications: "{author} bildirişlərini səssizə al",
  hiddenVideos: "Gizli Videolar ({vaultVideoIdsCount})",
  hiddenPlaylists: "Gizli Pleylistlər ({vaultPlaylistIdsCount})",
  backTo: "{backLabel}-ə qayıt",
  duetFrom: "{originalChannelName}-dən duet",
  comments: "Şərhlər ({commentsCount})",
  maximumSourceResolution: "Maksimum mənbə keyfiyyəti ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "{label} üçün video seç",
  pause: "{label} dayandır",
  unmute: "{label} səsini aç",
  speed: "Sürət {label}",
  mascotAnimation: "Maskot Animasiyası {value1}",
  expressionSelected: "İfadə seçildi: {expr}",
  postsDiscussingThisTopic: "Bu mövzunu müzakirə edən {postsCount} yazı",
  noPostsYetFor: "#{cleanTag} üçün hələ yazı yoxdur",
  beTheFirstToStartA: "#{cleanTag} ilə müzakirəyə başlayan ilk siz olun.",
  limitM: "Limit {dailyLimitMinutes}d",
  dailyLimitOfMinutesReachedToday: "Bu gün {dailyLimitMinutes} dəqiqəlik gündəlik limitə çatıldı. Qısa fasilə verməyi düşünün.",
  gentleReminderAfterExceedingDailyDuration: "Gündəlik müddəti ({dailyLimitMinutes} dəq) aşdıqdan sonra yumşaq xatırlatma",
  kuroBreakReminderMin: "Kuro Fasilə Xatırlatması ({breakIntervalMinutes} dəq)",
  switchedTo: "@{username} ({role}) hesabına keçildi",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "{path} sənədi silinsin?",
  collectionIsEmpty: "\"{activeCollection}\" kolleksiyası boşdur.",
  inbox: "Gələn qutu ({emailsCount})",
  invalidTimestampOnLine: "\"{line}\" sətrində yanlış vaxt damğası.",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} sətr oxuma sürəti həddini ({maxCpsThreshold} simvol/san, maks. {maxCps} simvol/san) aşır.",
  aRequestForThisVideoAlready: "Bu video üçün {type} sorğusu ({cleanLang}) artıq lövhədə mövcuddur.",
  thisRequestIsCurrentlyBeingWorked: "Bu sorğu hazırda {value1} tərəfindən işlənir.",
  requestTimedOutAfterMs: "Sorğu {timeoutMs}ms sonra vaxtı keçdi",
  attemptLimitReachedDeliveryMovedTo: "Cəhd limiti ({maxAttempts}/{maxAttempts2}) çatıldı — çatdırılma Ölü Məktub statusuna keçirildi.",
  requiresAtLeastLevelToUnlock: "Bu elementi açmaq üçün ən azı {minLevel} Səviyyə tələb olunur.",
  accountTemporarilyLockedDueToToo: "Çox sayda uğursuz cəhd səbəbilə hesab müvəqqəti bloklandı. Zəhmət olmasa, {remainingMinutes} dəqiqə sonra yenidən cəhd edin.",
  tooManyFailedAttemptsAccountLocked: "Çox sayda uğursuz cəhd. Hesab {LOCKOUT_MINUTES} dəqiqəliyə kilidləndi.",
  incorrectPasswordRemainingAttempts: "Yanlış şifrə. Qalan cəhdlər: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "@{username} istifadəçi adı artıq götürülüb. Zəhmət olmasa başqa istifadəçi adı seçin.",
  emailIsAlreadyRegisteredPleaseSign: "{email} e-poçtu artıq qeydiyyatdan keçib. Zəhmət olmasa daxil olun və ya başqa e-poçt istifadə edin.",
  usernameIsAlreadyTaken: "@{cleanUsername} istifadəçi adı artıq götürülüb.",
  securityPolicyAccessDeniedOn: "[Təhlükəsizlik Siyasəti] {collection}:{action} üzrə giriş rədd edildi - {message}",
  documentSizeKbExceedsTheKb: "Sənəd ölçüsü ({value1} KB) {maxDocumentSizeKb} KB limitini aşır",
  roleDoesNotHavePermissionFor: "'{currentRole}' rolunun '{action}' əməliyyatı üçün icazəsi yoxdur",
  totpVerificationTemporarilyLockedMinUse: "TOTP doğrulaması müvəqqəti kilidləndi ({mins} dəq). Passkey və ya Bərpa Kodu istifadə edin.",
  kurotubeReleaseScheduleForEpisode: "{seriesTitle} Bölüm {episodeNumber} üçün KuroTub buraxılış cədvəli",
  repostedSPost: "@{authorName} yazısını yenidən paylaşdı",
  officialCommunityForFans: "{cleanName} pərəstişkarları üçün rəsmi icma.",
  youAreMutedInThisCircle: "Bu Dairədə səssizə alındınız ({mins} dəq qaldı).",
  messageContainsABlockedWordIn: "Mesajda bu Dairədə bloklanmış söz var ({value1}).",
  slowModeEnabledSWaitS: "Yavaş rejim aktivdir ({slowModeSec}s). {waitSec}s daha gözlə.",
  yourAppealWasApproved: "Apellyasiyanız təsdiqləndi ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Hesabınız hazırda dayandırılıb ({value1}). Apellyasiyalar nişanında apellyasiya göndərin.",
  pleaseSelectAValidFile: "Zəhmət olmasa etibarlı {value1} faylı seçin.",
  invalidTimezone: "Yanlış saat qurşağı: {timezone}",
  uploadedBy: "{cleanTitle} — {title} tərəfindən yükləndi.",
  commentExceedsTheLevelCharacterLimit: "Şərh {realLevel} Səviyyə simvol limitini aşır ({cleanCount}/{maxChars} simvol). Daha uzun şərhlər üçün EXP Səviyyənizi artırın.",
  multiPartSeriesParts: "Çoxhissəli Seriya ({partDocsCount} Hissə)",
  endTimeSExceedsVideoDuration: "Bitmə vaxtı ({value1}s) video müddətini ({value2}s) aşır.",
  timeRangeOverlapsWithOtherCard: "Vaxt aralığı digər {overlappingCount} kart ilə üst-üstə düşür ({value2}).",
  viewAllDetails: "Bütün {totalCount} detala bax",
  playingAllVideos: "Hamısı oxudulur ({displayedVideosCount} video)",
  videoDownloadedPToOfflineCollection: "Video ({effectivePx}p) Oflayn kolleksiyaya endirildi!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} saat",
  mAgo: "{mins}d əvvəl",
  hAgo: "{hrs}s əvvəl",
  dAgo: "{days}g əvvəl",
  wAgo: "{weeks}h əvvəl",
  moAgo: "{months}ay əvvəl",
  helloEveryoneWelcomeToTheOfficial: "Hər kəsə salam! Rəsmi {channelTitle} icma məkanına xoş gəldiniz. Bölüm ideyalarınızı və ya sevimli mövzularınızı burada paylaşın!",
  seekS: "Axtar -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Açıldı",
  all: "Hamısı ({achievementsCount})",
  unlocked_2: "Açıldı ({unlockedCount})",
  unlockedOn: "{unlockedDateText} tarixində açıldı",
  pinToProfileShowcase3: "Profil Vitrinə Bərkit ({showcasedIdsCount}/3)",
  day: "GÜN {day}",
  d: "G{day}",
  claimDayReward: "{activeDayNumber} Gün Mükafatını Al",
  lvDanmaku: "Sv.{level} Uçan şərh!",
  previewColor: "Önizləmə rəngi {hex}",
  missions: "{filteredMissionsCount} Tapşırıq",
  switchedTo_2: "{displayName} hesabına keçildi!",
  switchedToProfile: "Profilə keçildi: {value1}",
  profilesInThisAccount: "Bu Hesabdakı Profillər ({displayName})",
  kuroRecommends: "Kuro tövsiyə edir: \"{title}\"!",
  kuroMood: "Kuro əhvalı: {next}",
  activeWatchSessionM: "Aktiv izləmə sessiyası: {value1}d",
  pet: "Ev Heyvanı ({petCount})",
  levelExp: "Səviyyə {level} EXP",
  enterPinForToUnlock: "Açmaq üçün {displayName} üçün PIN daxil edin",
  sLoopReadyToSave: "{durationSec}s dövrə ({extension}) yadda saxlamağa hazırdır!",
  sMax5s: "{loopDuration}s (maks 5s)",
  recordingLoop: "Dövrə Yazılır... {value1}%",
  recordSLoop: "{loopDuration}s Dövrə Yaz",
  save: "{extension} Yadda Saxla",
  sClipIsReadyToShare: "{spanSec}s klip ({value2} - {value3}) paylaşmağa hazırdır!",
  imageAttached: "{extBadge} Şəkil Əlavə Edildi",
  revealAll: "Hamısını Göstər ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Planlaşdırılmış Vaxt Kapsulları ({timeCapsulesCount})",
  totalReplies: "Cəmi {totalReplyCount} Cavab",
  contributionSubmittedForCreatorReview: "{trackType} töhfəsi ({language}) yaradıcı yoxlanışına göndərildi!",
  votedFor: "\"{title}\" üçün səs verildi",
  playReel: "Çarxı Oxut ({playableClipsCount})",
  clipByLikes: "{creatorName} tərəfindən klip • {value2} bəyənmə",
  step_2: "Addım {value1}",
  switchedToInstrumentalTrack: "İnstrumental trekə keçildi: {label}",
  totalEpisodes: "Cəmi {episodesCount} bölüm",
  bookmarkLabelAt: "{value1}-də əlfəcin etiketi",
  selectColor: "{hex} rəngini seç",
  writeMarkdownNoteAtBoldCode: "{value1}-də Markdaun qeydi yaz... (**qalın**, `kod`, - siyahı)",
  qrCodeFor: "{title} üçün QR Kod",
  by: "{creatorName} tərəfindən",
  showingInfoAt: "{value1}-də məlumat göstərilir",
  infoCardsAcrossThisVideo: "Bu videoda {publishedCardsCount} məlumat kartı",
  all_2: "Hamısı ({publishedCardsCount})",
  kFollowers: "{value1}K izləyici",
  resume: "Davam et {resumeLabel}",
  watched: "{progressPct}% izlənildi",
  importCompletePlaylistsChannels: "İdxal tamamlandı: +{importedPlaylists} pleylist, +{res} kanal",
  playlistCreated_2: "\"{clean}\" pleylisti yaradıldı!",
  releases: "{dayItemsCount} Buraxılış • {value2}",
  noScheduledEpisodesFor: "{value1} üçün planlaşdırılmış bölüm yoxdur.",
  frameOwnedBonusCoins: " (Çərçivə sahibidir: +{value1} bonus Sikkə)",
  dayCheckInCoinsExp: "{streakDays} Gün Giriş! +{rewardCoins} Sikkə, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Tapşırıq alındı! +{rewardCoins} Sikkə və +{rewardExp} EXP",
  showcaseUpdated3: "Vitrin yeniləndi ({nextCount}/3)",
  searchResults: "Axtarış nəticələri: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} nəticə tapıldı (başlıq, təsvir, teqlər və kanal adı üzrə)",
  rated10: "Qiymət {score}/10!",
  watchEp: "Bölüm {episodeNumber}-ə bax",
  yourCurrentRating10: "Cari qiymətiniz: {score}/10",
  purchasedWithVirtualCoins: "\"{name}\" Virtual Sikkələrlə alındı!",
  activated: "\"{itemTitle}\" aktivləşdirildi!{bonusSuffix}",
  collectionItems: "Kolleksiya: {size} / {all} element",
  streakShieldXArmed: "Seriya Qalxanı: {freezeReserveCount}x Hazır",
  activeX: "Aktiv x{consumableQty}",
  armedX: "Hazır x{consumableQty}",
  buyMoreX: "Daha çox al ({consumableQty}x)",
  loadMoreRemaining_2: "Daha Çox Yüklə ({displayedItemsCount} qaldı)",
  sentStickerX: "\"{selectedLabel}\" stikeri göndərildi ({value2}x)",
  ownedX: "Sahibdir: {itemQty}x",
  active: "Aktiv ({badgeTag})",
  useX: "İstifadə et ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Bu gün {value1} dəqiqə Şorts izlədiniz (limit: {tmSettings} dəq).",
  mobileDataActiveCappedAtP: "Mobil internet aktivdir · Limit {maxResolutionPx}p",
  intervalDEf: "İnterval {value1}g • EF {value2}",
  mViews: "{val}M baxış",
  kViews: "{val}K baxış",
  views_2: "{n} baxış",
  following_2: "{title} izlənilir!",
  unfollowed_2: "{title} izləmədən çıxarıldı",
  manage: "{title} idarə et",
  dailyLimitOfMinReachedMin: "Gündəlik {dailyLimitMinutes} dəq limiti doldu (bu gün {todayMinutes} dəq). Qısa fasilə verməyi düşün.",
  playbackPreferencesRememberedFor: "{channelName} üçün oxutma seçimləri yadda saxlanıldı",
  remotePlaybackReadyTapBelowTo: "Uzaqdan Oxutma hazırdır ({value1}). Hədəf ekranı seçmək üçün aşağıya toxunun.",
  savedOffline: "Oflayn yadda saxlanıldı ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoyler Uçan şərh gizlədildi • Göstər",
  fastReadCps: "Sürətli oxuma • {cueCps} simv/san",
  skipped: "{label} ötürüldü",
  resumedFrom: "{value1}-dən davam etdirildi",
  sleepTimerSetForMin: "Yuxu taymeri {val} dəq üçün quruldu",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profil yadda saxlanıldı; Veb Audio EQ yerli axınlarda aktivdir)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Altyazılar: {value1}",
  aiSubtitles: "Sİ Altyazılar: {code}",
  pathMap: "Yol Xəritəsi ({stepsCount})",
  sendDanmuAt: "{value1}-də danmu göndər...",
  blocked_3: "{authorName} bloklandı",
  muted_2: "{authorName} səssizə alındı",
  clippedByFromOriginalVideo: "{creatorName} tərəfindən orijinal videodan kəsildi",
  following_3: "{title} izlənilir",
  streamingOverCellularPEnableData: "Mobil şəbəkə üzərindən axın ({maxResolutionPx}p). Mobil internetə qənaət etmək üçün Parametrlərdə Data Qənaətini aktivləşdirin.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} mesaj moderator yoxlanışı üçün saxlanıldı (S10-01).",
  by_2: "{contributorName} tərəfindən",
  reportTrack: "{label} trekini şikayət et",
  allZones: "Bütün Zonalar ({ZONESCount})",
  topZone: "Ən Yaxşı {nameEn} Zonası",
  zone: "{nameEn} Zonası",
  seriesInZone: "{nameEn} Zonasında seriyalar",
  circlesInZone: "{nameEn} Zonasında dairələr",
  twoStepVerificationPassedWelcomeBack: "İki mərhələli doğrulama keçildi. Yenidən xoş gəldiniz, {displayName}!",
  signedInWithGoogleAs: "Quql ilə {displayName} kimi daxil olundu!",
  welcomeBackToKurotube: "KuroTub-a yenidən xoş gəldiniz, {displayName}!",
  clipYouMadeFrom: "{videoTitle}-dən yaratdığınız klip",
  favoriteClipFrom: "{videoTitle}-dən sevimli klip",
  badgeExp: "Nişan +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "KuroTubda yadda saxlanılmış cəmi {itemsCount} xatirə",
  invalidIanaTimeZoneValidExample: "Yanlış IANA saat qurşağı: \"{nextTz}\". Düzgün nümunə: Asia/Jakarta.",
  from: "{author}-dən {uniqueItemsCount} {noun}",
  noNewUpdatesForDigest: "{value1} icmalı ({periodKey}) üçün yeni yeniləmə yoxdur.",
  updatesFromChannels: "{size} kanaldan {entriesCount} yeniləmə ({value3}).",
  digestUpdates: "{value1} İcmalı: {entriesCount} yeniləmə",
  dHM: "{days}g {hours}s {mins}d",
  hMS: "{hours}s {mins}d {secs}san",
  mS: "{mins}d {secs}san",
  mAgo_2: "{diffMin}d əvvəl",
  hAgo_2: "{diffHour}s əvvəl",
  dAgo_2: "{diffDay}g əvvəl",
  wAgo_2: "{diffWeek}h əvvəl",
  moAgo_2: "{diffMonth}ay əvvəl",
  yAgo: "{diffYear}il əvvəl",
  minsHrs: "{totalMinutes} dəq ({totalHours} saat)",
  daysVideos: "{activeDays} gün • {videosCount} video",
  clipsNotes: "{clipsCreatedCount} klip • {notesSavedCount} qeyd",
  views_3: "{views} baxış",
  mSubscribers: "{val}M abunəçi",
  kSubscribers: "{val}K abunəçi",
  subscribers: "{count} abunəçi",
  formatNotSupportedMedia: "\"{name}\" formatı dəstəklənmir. MP4, WebM, MOV, MKV və ya M4V istifadə edin.",
  fileZeroBytesMedia: "\"{name}\" faylı 0 baytdır və ya zədəlidir.",
  fileSizeExceedsLimitMedia: "\"{name}\" ölçüsü ({size}) {maxSize} yükləmə limitini aşır.",
  fileAlreadyInQueueMedia: "Eyni ölçülü \"{name}\" faylı artıq növbədədir.",
  etaSecondsLeft: "{secs}san qaldı",
  etaMinsSecs: "{mins}d {secs}san",
  etaHoursMins: "{hours}s {mins}d",
  studyVocabAlreadyExists: "\"{word}\" artıq mövcuddur — qeydlər və kontekst yeniləndi!",
  studyVocabSaved: "\"{word}\" Lüğət və Fleş-kartlara yadda saxlanıldı!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1 Çempion",
    msg_12ZoneCategories: "12 Zona Kateqoriyası",
    adminDashboard: "Admin İdarə Paneli",
    adminPanel: "Admin Paneli",
    adminPanelUpload: "Admin Paneli və Yükləmə",
    allCircles: "Bütün Dairələr →",
    allSeries: "Bütün Seriyalar →",
    allZones: "Bütün Zonalar",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-fırıldaq doğrulandı və məxfilikdən imtina parametrlərinə hörmət edir.",
    backFromSearch: "Axtarışdan geri",
    bedtimeMode: "Yatmazdan əvvəl Rejimi",
    bottomNavigationError: "Alt Naviqasiya Xətası",
    channelProfile: "Kanal və Profil",
    closeIncognitoInfo: "İnkoqnito məlumatını bağla",
    creatorStudio: "Yaradıcı Studiyası",
    creatorsLikes: "Yaradıcılar (Bəyənmələr)",
    creatorsViews: "Yaradıcılar (Baxışlar)",
    demoSeederModerationBanners: "Demo Seeder, Moderasiya və Bannerlər",
    drawerMenuError: "Yan Menyuda Xəta",
    exitIncognitoMode: "Gizli Rejimindən Çıx",
    exitedIncognitoMode: "Gizli Rejimindən Çıxıldı",
    explore: "Kəşf et",
    explore12CuratedContentCategoriesTop: "12 seçilmiş məzmun kateqoriyasını və ən yaxşı liderlər cədvəlini kəşf edin.",
    failedToLoadPage: "Səhifə Yüklənmədi",
    gamificationOverlayError: "Qamifikasiya Örtüyü Xətası",
    guest: "Qonaq",
    guestMode: "Qonaq Rejimi",
    headerError: "Başlıq Xətası",
    incognito: "İnkoqnito",
    incognitoModeActive: "İnkoqnito Rejimi Aktivdir",
    incognitoModeStatus: "İnkoqnito Rejimi Statusu",
    introSplashError: "Giriş Ekranı Xətası",
    kurotubeAnimeMusicCreativeVideo: "KuroTub — Anime, Musiqi və Yaradıcı Video",
    kurotubeHome: "KuroTub Ana Səhifəsi",
    leaderboard: "Liderlər Cədvəli",
    localDataEmailInspector: "Yerli məlumat və e-poçt yoxlayıcısı",
    mainNavigation: "Əsas Naviqasiya",
    manageVideosBranding: "Videoları və brendi idarə et",
    memories: "Xatirələr",
    messages: "Mesajlar",
    miniplayerError: "Miniplayer Xətası",
    monthly: "Aylıq",
    mostCommented: "Ən Çox Şərh Edilən",
    multiAccountKidsProfile: "Çoxhesablı və Uşaq Profili",
    myNotes: "Qeydlərim",
    navigationDrawer: "Naviqasiya Çekmecesi",
    noVerifiedLeaderboardEntriesForThis: "Bu filtr üçün hələ təsdiqlənmiş liderlər cədvəli qeydi yoxdur.",
    noVideosAvailableToRankIn: "Bu kateqoriyada sıralamaq üçün hələ video yoxdur.",
    noVideosFoundInThisSub: "Bu alt kateqoriyada hələ video tapılmadı.",
    openMessages: "Mesajları Aç",
    openNavigationDrawer: "Naviqasiya Çekmecesini Aç",
    openNotifications: "Bildirişləri Aç",
    openZone: "Zonanı Aç",
    privacySettings: "Məxfilik Parametrləri",
    profile: "Profil",
    rankings: "Reytinqlər",
    releaseSchedule: "Buraxılış Cədvəli",
    removeHistory: "Tarixçəni sil",
    searchHistory: "Axtarış Tarixçəsi",
    searchSuggestions: "Axtarış Təklifləri",
    skipToMainContent: "Əsas məzmuna keç",
    subCategories: "alt kateqoriyalar",
    switchText: "Keçid",
    system: "Sistem",
    timeManagement: "Vaxt İdarəetməsi",
    topVideos: "Ən Yaxşı Videolar",
    topZoneSeries: "Ən Yaxşı Zona Seriyaları",
    trackContributions: "Töhfələri İzlə",
    trackTopScoringVideosAcrossAll: "Bütün 12 zonada ən çox xal toplayan videoları izləyin",
    trendingSearches: "Trend Axtarışlar",
    uploadAiSubtitlesAnalytics: "Yükləmə, Sİ altyazılar və analitika",
    userProfileMenu: "İstifadəçi Profil Menyusu",
    videosFound: "video tapıldı",
    viewHub: "Baxış Mərkəzi",
    viewWeeklyTopRankings: "Həftəlik Ən Yaxşı Reytinqlərə Bax",
    viewersExp: "İzləyicilər (EXP)",
    youHaveSignedOutOfYour: "Hesabınızdan çıxış etdiniz.",
    yourCollection: "Kolleksiyanız",
    zonesRankings: "Zonalar və Reytinqlər",
  },
  settings: {
    current: "(Cari)",
    msg_2faSessionsPin: "2FA, sessiyalar, PIN",
    msg_48DigitPin: "4–8 rəqəmli PIN",
    msg_5BandCustomEqualizerDb: "5 Zolaqlı Fərdi Ekvalayzer (dB)",
    msg_6DigitCode: "6 rəqəmli kod",
    msg_7Days: "7 Gün",
    msg_7DayWatchActivity: "7 Günlük İzləmə Fəaliyyəti",
    aboutAiDubbing: "Sİ Dublyaj haqqında",
    aboutAiTranslation: "Sİ Tərcümə haqqında",
    aboutKurotube: "KuroTub haqqında",
    accentColor: "Vurğu Rəngi",
    accessibility: "Əlçatanlıq",
    accessibilityPlayer: "Əlçatanlıq oxuducusu",
    accountSubProfiles: "Hesab və Alt Profillər",
    accountWellbeing: "Hesab və Rifah",
    accountDataExported: "Hesab məlumatları ixrac edildi",
    accountSecurity: "Hesab Təhlükəsizliyi",
    accountSecurityNotification: "Hesab təhlükəsizlik bildirişi",
    accountUnblocked: "Hesab blokdan çıxarıldı",
    activeDaysVideos: "AKTİV GÜNLƏR VƏ VİDEOLAR",
    activeMode: "Aktiv rejim:",
    activityOnMyChannel: "Kanalımdakı fəaliyyət",
    activityOnMyComments: "Şərhlərimdəki fəaliyyət",
    add: "Əlavə et",
    addAShortBio: "Qısa bio əlavə edin...",
    addBlockedKeyword: "Bloklanmış açar söz əlavə edin...",
    addPasskey: "Passkey Əlavə Et",
    addToVault: "Seyfə Əlavə Et",
    admin: "Admin",
    advancedSettings: "Qabaqcıl Parametrlər",
    advancedSettingsHdrFps: "Qabaqcıl Parametrlər (HDR və FPS)",
    after10Seconds: "10 saniyə sonra",
    after30Seconds: "30 saniyə sonra",
    after5Seconds: "5 saniyə sonra",
    afterAddingMessagesContainingBlockedWords: "Əlavə etdikdən sonra bloklanmış sözlər olan mesajlar artıq qəbul edilməyəcək",
    afterEnablingMessagesFromNonFollowers: "Aktivləşdirdikdən sonra izləməyənlərdən gələn mesajlar izləməyən mesajlar qovluğuna yığılacaq",
    afterEnablingOnlyReceivePrivateMessages: "Aktivləşdirdikdən sonra yalnız izlənilən istifadəçilərdən şəxsi mesajlar, danmu və şərhlər alınacaq və @ qeydləri artıq alınmayacaq.",
    afterTurningOffTheAppHomepage: "Söndürdükdən sonra TƏTBİQ ana səhifəsi artıq rəqəmli xatırlatmalar göstərməyəcək.",
    aiTranslation: "Sİ Tərcümə",
    all: "Hamısı",
    allBlockedAccountsUnblocked: "Bütün bloklanmış hesablar blokdan çıxarıldı",
    allNotes: "Bütün Qeydlər",
    allOfflineDownloadsDeleted: "Bütün oflayn endirmələr silindi.",
    allResolutions: "Bütün Keyfiyyətlər",
    allVideosAreAlreadyInThe: "Bütün videolar artıq Seyfdədir.",
    allowTimelineReactionsAndStickerResponses: "Şərhlərinizdə zaman xətti reaksiyalarına və stiker cavablarına icazə ver",
    alwaysAutoPlay: "Həmişə Avtomatik Oxut",
    alwaysShowCaptionsWhenAvailable: "Mövcud olduqda həmişə altyazıları göstər",
    alwaysTranslatePosts: "Yazıları həmişə tərcümə et",
    alwaysZoomSoThatVideosFill: "Tam ekranda videolar ekranı doldurması üçün həmişə böyüt",
    animeDramaUpdateReminders: "Anime/drama yeniləmə xatırlatmaları",
    antiHarassmentInteraction: "Təcavüzə Qarşı və Qarşılıqlı Əlaqə",
    appSharingPreferences: "Tətbiq və Paylaşım Seçimləri",
    appLanguage: "Tətbiq Dili",
    appLockPin: "Tətbiq Kilidi PIN-i",
    appLockPinSaved: "Tətbiq Kilidi PIN-i yadda saxlanıldı",
    appearanceThemeStudio: "Görünüş və Mövzu Studiyası",
    appliesToDoubleTapLeftRight: "İki dəfə toxunma sol/sağ jestlərinə və klaviatura axtarış oxlarına tətbiq olunur (5–60 saniyə).",
    applyForCertification: "Sertifikatlaşdırma üçün Müraciət Et",
    asc: "Artan",
    aspectRatio: "Tərəflər Nisbəti",
    attachDiagnosticLogSummary: "Diaqnostik jurnal xülasəsini əlavə et",
    attachScreenshot: "Ekran görüntüsü əlavə et",
    attachedScreenshotPreview: "Əlavə edilmiş ekran görüntüsü önizləməsi",
    audioSoundEffects: "Audio və Səs Effektləri",
    audioDescription: "Audio Təsvir",
    audioMode: "Audio Rejimi",
    audioQuality: "Audio keyfiyyəti",
    audioOnlyBandwidthMode: "Yalnız Audio Bant Genişliyi Rejimi",
    auditEntries: "Audit qeydləri",
    autoHighQualityOnWiFi: "Avto (Wi-Fi-də yüksək keyfiyyət, mobil internetdə normal)",
    autoFpsWatchdogGuard: "Avto FPS Gözətçi Qoruyucusu",
    autoFixContrast: "Kontrastı avtomatik düzəlt",
    autoFullscreenOnVideoPage: "Video səhifəsində avtomatik tam ekran",
    autoFullscreenPlaybackOnVideoPage: "Video səhifəsində avtomatik tam ekran oxutma",
    autoPlayNext: "Növbətini Avtomatik Oxut",
    autoPlayOnVideoPage: "Video səhifəsində avtomatik oxutma",
    autoPlaySingleColumnVideosIn: "Dinamik/fəaliyyət səhifələrində tək sütunlu videoları avtomatik oxut",
    autoPlayUnderMobileData: "Mobil internetdə Avtomatik Oxutma",
    autoPrepareInstallationPackagesOnWi: "Wi-Fi-də Quraşdırma Paketlərini Avtomatik Hazırla",
    automaticallyAdjustsSettingsToSaveMobile: "Mobil internetə qənaət üçün parametrləri avtomatik tənzimləyir",
    automaticallyOpensAMiniWindowWhen: "Tətbiqdən çıxanda videoları/canlı yayımları davam etdirmək üçün avtomatik mini pəncərə açır",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Dəstəkləndikdə video başlıqlarını, təsvirləri və yazıları seçdiyiniz Tətbiq Dilinə avtomatik tərcümə edir.",
    autoplayNextVideo: "Növbəti videonu avtomatik oxut",
    autoplaySettings: "Avtomatik Oxutma Parametrləri",
    availableStorage: "Mövcud yaddaş",
    availableStorageUsed: "İstifadə olunan mövcud yaddaş",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar kəsildi və yeniləndi",
    avatarRemoved: "Avatar silindi",
    back: "Geri",
    backToHelpPolicy: "Yardım və Siyasətə qayıt",
    backToResolution: "Keyfiyyətə qayıt",
    backToSettings: "Parametrlərə qayıt",
    backToSettings_2: "Parametrlərə Qayıt",
    backgroundPlay: "Fon Oxutması",
    backgroundPlayback: "Fon Oxutması",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Yatmazdan əvvəl Rejimi (İnterfeysi qaralt və Avtomatik Oxutmanı dayandır)",
    bedtimeScheduleSaved: "Yatmazdan əvvəl cədvəli yadda saxlanıldı",
    bedtimeSnoozedFor10Minutes: "Yatmazdan əvvəl rejimi 10 dəqiqəliyə təxirə salındı",
    bilingualSubtitles: "İkidilli Altyazılar",
    bio: "Bio",
    bioSaved: "Bio yadda saxlanıldı",
    blocked: "Bloklandı",
    blocklist: "Blok siyahısı",
    blueYellowFilter: "Mavi/Sarı filtr",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Bölüm spoylerlərini və danmaku süjet sızmalarını avtomatik bulanıqlaşdır.",
    breakTimeLimits: "Fasilə və vaxt limitləri",
    breakReminderInterval: "Fasilə xatırlatma intervalı",
    breakReminderUpdated: "Fasilə xatırlatması yeniləndi",
    buildLoyaltyPointsDuringBroadcastsTo: "Yayımlar zamanı sadiqlik xalları toplayaraq kanal dəstəkçiləri lövhəsində yüksəlin və səviyyə nişanlarını göstərin. Bunu söndürmək rütbənizi və açılmış nişanlarınızı gizlədir.",
    bypassesDnd: "Narahat Etməyin rejimini keçir",
    cacheDownloads: "Keş və endirmələr",
    cancel: "Ləğv et",
    canvasIsUnavailable: "Canvas əlçatan deyil.",
    captionFileContentIsEmpty: "Altyazı faylının məzmunu boşdur.",
    captionFontSize: "Altyazı Şrift Ölçüsü",
    capture: "Çək",
    castExternalPlayback: "Yayım və Xarici Oxutma",
    castToTvExternalDisplay: "TV-yə / Xarici Ekrana Yayım",
    category: "Kateqoriya",
    centerOfImage: "Şəklin mərkəzi",
    certificationRequestSubmittedForReview: "Sertifikatlaşdırma sorğusu yoxlanışa göndərildi.",
    changePassword: "Şifrəni Dəyiş",
    channel: "Kanal",
    channelSettings: "Kanal parametrləri",
    charging: "Şarj olunur",
    chartRange: "Qrafik aralığı",
    chatMessages: "Çat mesajları",
    checkForUpdates: "Yeniləmələri Yoxla",
    checkingAppLockStatus: "Tətbiq Kilidi statusu yoxlanılır...",
    chooseDemoDubbingEmbeddedAudioTrack: "Demo dublyajı (quraşdırılmış audio trek) və ya Sİ Dublyajı (canlı tərcümə edilmiş səs) seçin. Dublyaj seçimləri altyazı parametrlərini heç vaxt dəyişmir.",
    choosePhoto: "Foto Seç",
    clearCache: "Keşi Təmizlə",
    clearStorageSpace: "Yaddaş Yerini Təmizlə",
    clip: "Klip",
    clipboardAutoJump: "Buferdən Avtomatik Keçid",
    clipsNotes: "KLİPLƏR VƏ QEYDLƏR",
    close: "Bağla",
    closeOpenModalOrMenu: "Açıq pəncərəni və ya menyunu bağla",
    collapseUnfollowedUserMessages: "İzlənilməyən istifadəçilərin mesajlarını yığcamlaşdır",
    collectSteadyAccountExpBonusesWhile: "Aktiv KuroTub yayımları izləyərkən sabit hesab EXP bonusları toplayın.",
    colorBookmarks: "Rəngli Əlfəcinlər",
    colorFilters: "Rəng Filtrləri",
    colorTheme: "Rəng Mövzusu",
    comment: "Şərh",
    communityChaptersSkip: "İcma Fəsilləri və Keçid",
    communityGuidelines: "İcma Qaydaları",
    compact: "Yığcam",
    completedKurotubeProfileNickname: "KuroTub profili və ləqəbi tamamlandı",
    confirm: "Təsdiqlə",
    confirmDateOfBirth: "Doğum Tarixini Təsdiqlə",
    contactEmailOptional: "Əlaqə E-poçtu (istəyə bağlı)",
    contacts: "Əlaqələr",
    contentRecommendation: "Məzmun Tövsiyəsi",
    continueAudioWhenSwitchingTabsMinimizing: "Nişanları dəyişəndə / kiçildəndə audionu davam etdir",
    continuePlayingVideoAudioWhenThe: "Ekran kilidli olanda və ya tətbiq arxa fonda olanda video audiosunu oxutmağa davam et",
    continuousCare: "Davamlı Qayğı",
    copied: "Kopyalandı",
    copyLink: "Linki Kopyala",
    copyLinkForExternalPlayer: "Xarici Oxuducu üçün Linki Kopyala",
    copyVideoLink: "Video Linkini Kopyala",
    cornerCompanionBuddy: "Künc Yoldaşı",
    couldNotAccessClipboard: "Buferə giriş mümkün olmadı.",
    couldNotCheckUpdatesRightNow: "Yeniləmələr indi yoxlanıla bilmədi.",
    creator: "Yaradıcı",
    creatorAssistant: "Yaradıcı Köməkçisi",
    cropProfileAvatar: "Profil Avatarını Kəs",
    currentPassword: "Cari şifrə",
    currentlyActive: "Hazırda Aktivdir",
    custom: "Fərdi",
    customMinutes: "fərdi dəqiqələr",
    customMinutes1600: "Fərdi dəqiqələr (1–600):",
    customSpeed: "Fərdi Sürət",
    custom_2: "Fərdi:",
    customizePlaybackKeysAnytimeUnderSettings: "Oxutma düymələrini istənilən vaxt Parametrlər → Oxutma → Oxuducu bölməsində fərdiləşdirin.",
    customizeQuietSoundsWindow: "Sakit Səslər Pəncərəsini Fərdiləşdir",
    customizeScheduledDigestTime: "Planlaşdırılmış İcmal Vaxtını Fərdiləşdir",
    dailyDeliveryTime: "Gündəlik Çatdırılma Vaxtı",
    dailyLimit: "Gündəlik limit",
    dailyLimitDuration: "Gündəlik limit müddəti",
    dailyLimitSettingsSaved: "Gündəlik limit parametrləri yadda saxlanıldı",
    dailyWatchLimit: "Gündəlik İzləmə Limiti",
    danmakuOpacity: "Uçan şərh Şəffaflığı",
    danmuQuickSelectFeature: "Danmu Sürətli Seçim Xüsusiyyəti",
    danmuSettings: "Danmu Parametrləri",
    danmuToggleStatusChangesWillSync: "Danmu keçid statusu dəyişiklikləri bu cihazda bütün videolara sinxronlaşdırılacaq",
    dataMonitoringControl: "Məlumat monitorinqi və nəzarəti",
    dataSavingMode: "Data qənaət rejimi",
    dateOfBirth: "Doğum Tarixi",
    dateOfBirthUpdated: "Doğum tarixi yeniləndi",
    day: "Gün",
    defaultImageQuality: "Varsayılan Şəkil Keyfiyyəti",
    defaultKidsProfileRatingLimit: "Varsayılan Uşaq Profili Reytinq Limiti",
    defaultPipSize: "Varsayılan PiP ölçüsü",
    defaultPlaybackSpeed: "Varsayılan Oxutma Sürəti",
    defaultSettings: "Varsayılan parametrlər",
    deleteAllDownloads: "Bütün endirmələri sil",
    deleteAllDownloads_2: "Bütün Endirmələr Silinsin?",
    deleteNote: "Qeydi sil",
    desc: "Azalan",
    describeWhatHappenedOrWhatYou: "Nə baş verdiyini və ya nə təklif etdiyini təsvir et...",
    details: "Detallar",
    deuteranopiaGreenWeak: "Deuteranopiya (Yaşıl Zəiflik)",
    deviceLabel: "Cihaz etiketi",
    deviceNotificationSettings: "Cihaz Bildiriş Parametrləri",
    diagnosticSnapshotCopiedToClipboard: "Diaqnostik şəkil buferə kopyalandı.",
    digest: "İcmal",
    digestGenerated: "İcmal yaradıldı",
    digitalWellbeing: "Rəqəmsal Rifah",
    directMessageReadReceipts: "Birbaşa Mesaj Oxunma Qəbzləri",
    directMessageSmartFilter: "Birbaşa Mesaj Ağıllı Filtri",
    disable: "Söndür",
    disableSoundsVibrations: "Səsləri və vibrasiyaları söndür",
    disableTotp: "TOTP-u söndür",
    disabled: "Söndürülüb",
    dismiss: "Bağla",
    dismissNotification: "Bildirişi bağla",
    display: "Ekran",
    displayAccessibilityControlsInThePlayer: "Oxuducuda əlçatanlıq idarəetmələrini göstər",
    displayArea: "Göstərmə Sahəsi",
    displayQuickMediaPlaybackStatusIn: "Bildiriş panelində sürətli media oxutma statusunu göstər.",
    doNotDisturb: "Narahat Etmə",
    doNotRemind: "Xatırlatma",
    done: "Hazırdır",
    doubleClickThePipToAdjust: "Ölçüsünü tənzimləmək üçün PiP-yə iki dəfə klikləyin",
    doubleTapToSeek: "Axtarmaq üçün iki dəfə toxun",
    download: "Endir",
    downloadHelp: "Endirmə yardımı",
    downloadOverWiFiOnly: "Yalnız Wi-Fi üzərindən endir",
    downloadQuality: "Endirmə keyfiyyəti",
    downloadVideosToSdCard: "Videoları SD karta endir",
    dynamicRangeSdrHdr: "Dinamik Aralıq (SDR / HDR)",
    editPlayer: "Oxuducunu Redaktə Et",
    editShortcuts: "Qısayolları redaktə et",
    eligibilityChecklist: "Uyğunluq Yoxlama Siyahısı",
    enableAppLockPinFirst: "Əvvəlcə Tətbiq Kilidi PIN-ini Aktivləşdirin",
    enableBedtimeSchedule: "Yatmazdan əvvəl cədvəlini aktivləşdir",
    enableBreakReminder: "Fasilə xatırlatmasını aktivləşdir",
    enableClickableSubtitlesForFeedback: "Rəy üçün kliklənən altyazıları aktivləşdir",
    enableDailyLimit: "Gündəlik limiti aktivləşdir",
    enableDanmu: "Danmu-nu Aktivləşdir",
    enableEnhancedSecurity: "Təkmilləşdirilmiş Təhlükəsizliyi Aktivləşdir",
    enableGyroscopeRotation: "Giroskop fırlanmasını aktivləşdir",
    enableHttpsPlayback: "HTTPS Oxutmanı Aktivləşdir",
    enableKeywordFilter: "Açar söz filtrini aktivləşdir",
    enableLiveDanmakuByDefault: "Canlı Uçan şərhni varsayılan olaraq aktivləşdir",
    enableToMoveSubtitles: "Altyazıları daşımağı aktivləşdir",
    enableWebPush: "Veb Push-u Aktivləşdir",
    enabled: "Aktivdir",
    endOfEpisode: "Bölümün sonu",
    endOfEps: "Bölümlərin sonu",
    endTime: "Bitmə Vaxtı",
    endTimeHhMm: "Bitmə Vaxtı (SS:DD)",
    enhancedStageWidthClarity: "Təkmilləşdirilmiş səhnə eni və aydınlıq",
    enterAppLockPin: "Tətbiq Kilidi PIN-ini Daxil Et",
    enterParentalAppLockPin: "Valideyn / Tətbiq Kilidi PIN-ini Daxil Et",
    enterYourAppLockPin: "Tətbiq Kilidi PIN-inizi daxil edin...",
    episodes: "Bölümlər",
    equalizerPreset: "Ekvalayzer Hazır Parametri",
    error: "Xəta",
    everyone: "Hər kəs",
    exportJson: "JSON İxrac Et",
    exportOpml: "OPML İxrac Et",
    externalAutoPip: "Xarici Avto PiP",
    eyeProtectionMode: "Göz Qoruma Rejimi",
    failedProcessingAvatarImage: "Avatar şəkli emal edilmədi.",
    failedSubmittingFeedback: "Rəy göndərilmədi.",
    failedToGenerateKurowrappedCard: "KuroWrapped kartı yaradılmadı.",
    failedToVerifyPin: "PIN təsdiqlənmədi.",
    fast: "Sürətli",
    favoriteCreators: "SEVİMLİ YARADICILAR",
    feedbackCategory: "Rəy kateqoriyası",
    feedbackSavedAdminsCanReviewIt: "Rəy yadda saxlanıldı! Adminlər onu Admin Panelində nəzərdən keçirə bilər.",
    female: "Qadın",
    fill: "Doldur",
    filterHoldSuspiciousMessages: "Şübhəli mesajları filtrlə və saxla",
    filterBlockedUsers: "Bloklanmış istifadəçiləri filtrlə",
    filterBlockedUsers_2: "Bloklanmış istifadəçiləri filtrlə...",
    filterOpenSourceLicenses: "Açıq mənbə lisenziyalarını filtrlə",
    filterPackages: "Paketləri filtrlə...",
    findAnswersToYourQuestionsAbout: "Video endirmə ilə bağlı suallarınıza cavab tapın",
    fineTuneSpeed01x80x: "Dəqiq Sürət Tənzimləməsi (0.1x–8.0x)",
    fit: "Uyğunlaşdır",
    focusedMidRangeDialogueClarity: "Fokuslanmış orta diapazon dialoq aydınlığı",
    followed: "İzlənilir",
    followedUsers: "İzlənilən İstifadəçilər",
    followingNotifications: "İzləmə bildirişləri",
    fontSize: "Şrift Ölçüsü",
    forColorBlindness: "Rəng korluğu üçün",
    forConsistentSecurityPrivateVaultShares: "Ardıcıllıq təhlükəsizliyi üçün Şəxsi Seyf Tətbiq Kilidi PIN-inizi paylaşır — ayrıca PIN yoxdur. Seyfi açmazdan əvvəl Hesab və Təhlükəsizlik Parametrlərində Tətbiq Kilidi PIN-ini aktivləşdirin.",
    frameRateFps: "Kadr Tezliyi (FPS)",
    free: "pulsuz",
    full: "Tam",
    fullShareTimestampQrEmbed: "Tam Paylaşım, Vaxt Damğası QR və Quraşdırma",
    gender: "Cins",
    generateDigestNow: "İcmalı İndi Yarat",
    gotIt: "Anlaşıldı",
    grayscale: "Boz tonlar",
    greenRedFilter: "Yaşıl/Qırmızı filtr",
    half: "Yarım",
    helpCenterFaq: "Yardım Mərkəzi (FAQ)",
    hideGuide: "\"?\" Bələdçisini gizlət",
    hideFineTune01x80x: "Dəqiq tənzimləməni gizlət (0.1x–8.0x)",
    hidePlayerControls: "Oynadıcının idarəetmələrini gizlət",
    high: "Yüksək",
    historyAutoDelete: "Tarixçəni Avtomatik Sil",
    homepageAutoPlay: "Ana səhifədə Avtomatik Oxutma",
    horizontal: "Üfüqi",
    ignore: "Yox say",
    imageWatermarkSettings: "Şəkil su nişanı parametrləri",
    importOpml: "OPML İdxal Et",
    inReview: "Yoxlanılır",
    inAppMini: "Tətbiqdaxili Mini",
    inAppNotificationBanner: "Tətbiqdaxili bildiriş banneri",
    inAppTopBannerReminders: "Tətbiqdaxili yuxarı banner xatırlatmaları",
    inPlayerShortcutCheatSheet: "Oxuducudaxili Qısayol Yaddaş Vərəqi",
    incognitoActive: "Gizli rejim aktivdir",
    incognitoBrowsingMode: "İnkoqnito Baxış Rejimi",
    incorrectAppLockPin: "Yanlış Tətbiq Kilidi PIN-i.",
    incorrectPinOrDoesNotMatch: "PIN yanlışdır və ya Tətbiq Kilidi ilə uyğun gəlmir.",
    incorrectPin: "PIN yanlışdır.",
    informationCenter: "Məlumat Mərkəzi",
    installKurotubeApp: "KuroTub Tətbiqini Quraşdır",
    interactionNotification: "Qarşılıqlı Əlaqə Bildirişi",
    interactionNotifications: "Qarşılıqlı Əlaqə Bildirişləri",
    internalAutoPip: "Daxili Avto PiP",
    invalidCode: "Yanlış kod",
    invalidDate: "Yanlış tarix",
    ipLocationDisplay: "IP Məkan Göstəricisi",
    issueDescription: "Problem Təsviri",
    keepEnabled: "Aktiv Saxla",
    keepLikedVideosPrivate: "Bəyənilən videoları gizli saxla",
    keepSavedPlaylistsPrivate: "Yadda saxlanılmış pleylistləri məxfi saxla",
    keepSubscriptionsPrivate: "Abunəlikləri məxfi saxla",
    keyboardShortcuts: "Klaviatura Qısayolları",
    kidsProfileWeeklyReport: "Uşaq Profili Həftəlik Hesabatı",
    kurotubeRealStatsNoDemoData: "KuroTub • Real Statistika (Demo Məlumatı Yoxdur)",
    kurotubeCertification: "KuroTub Sertifikatı",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTub Sertifikatı orijinal yaradıcıları, orijinal kanalları və etibarlı tərəfdaşları təsdiqləyir.",
    kurotubeLinkDetected: "KuroTub linki aşkarlandı",
    kurotubeLocked: "KuroTub Kilidlidir",
    kurotubeViewer: "KuroTub İzləyicisi",
    language: "Dil",
    large: "Böyük",
    largeSubtitles: "Böyük Altyazılar",
    last7Days: "Son 7 gün",
    layoutDensity: "Düzən Sıxlığı",
    legalHelpAppInfo: "Hüquqi, Yardım və Tətbiq Məlumatı",
    like: "Bəyən",
    likes: "Bəyənmələr",
    listLoop: "Siyahı dövrü",
    liveChat: "Canlı çat",
    liveGiftStickerHighlights: "Canlı hədiyyə və stiker vurğuları",
    liveSensorActive: "Canlı Sensor Aktivdir",
    liveWatchExpBonus: "Canlı izləmə EXP bonusu",
    loadingYourSavedPreferences: "Yadda saxlanılmış seçimləriniz yüklənir...",
    lock: "Kilid",
    lockNow: "İndi Kilidlə",
    longPressToSpeedUp: "Sürətləndirmək üçün uzun basın",
    loopPlayback: "Dövrə oxutma",
    low: "Aşağı",
    male: "Kişi",
    manageNotificationDeliveryForEachSubscribed: "Hər abunə olunmuş kanal üçün bildiriş çatdırılmasını idarə edin.",
    manageSubProfilesAccount: "Alt Profilləri və Hesabı İdarə Et",
    manualBedtimeModeTurnedOff: "Əl ilə Yatmazdan əvvəl Rejimi söndürüldü",
    markerColor: "Marker rəngi:",
    masterSwitchForReceivingNotifications: "Bildirişlər almaq üçün əsas keçid",
    maxAvatarSizeIs5Mb: "Maksimum avatar ölçüsü 5 MB-dir.",
    medium: "Orta",
    mentions: "Qeydlər",
    messageBlocklistKeywords: "Mesaj Blok Siyahısı Açar Sözləri",
    messageReceptionSettings: "Mesaj Qəbulu Parametrləri",
    min: "dəq",
    minDay: "dəq/gün",
    minutes: "dəqiqə",
    minutes_2: "Dəqiqələr",
    mirrorFlip: "Güzgü Çevirməsi",
    mobileDataUsageReminder: "Mobil internet istifadəsi xatırlatması",
    morePlaybackSettings: "Daha çox oxutma parametrləri",
    motionAnimations: "Hərəkət və Animasiyalar",
    motionActive: "Hərəkət Aktivdir",
    mutedPlaybackInFeedsOverWi: "Lentlərdə Wi-Fi üzərindən səssiz oxutma",
    never: "Heç vaxt",
    neverMind: "Boş ver",
    newBadges: "Yeni nişanlar",
    newFollowers: "Yeni İzləyicilər",
    newPasswordMin8Chars: "Yeni şifrə (min 8 simvol)",
    newVersionAvailable: "Yeni versiya mövcuddur",
    nickname: "Ləqəb",
    nicknameMustBe224Characters: "Ləqəb 2–24 simvol olmalıdır.",
    nicknameSaved: "Ləqəb yadda saxlanıldı",
    no: "Xeyr",
    noAdditionalPlaylistsAvailable: "Əlavə pleylist mövcud deyil.",
    noBlockedAccountsYet: "Hələ bloklanmış hesab yoxdur.",
    noKidsProfileConfiguredYetCreate: "Hələ Uşaq profili qurulmayıb. Uşağa aid həftəlik hesabatları izləmək üçün Profil səhifəsində Uşaq alt profili yaradın.",
    noLoop: "Dövrə yoxdur",
    noMatchingSettingsFound: "Uyğun parametr tapılmadı.",
    noNotesOrBookmarksSavedYet: "Hələ qeyd və ya əlfəcin yadda saxlanılmayıb.",
    noPlaylistsInsidePrivateVaultYet: "Şəxsi Seyfdə hələ pleylist yoxdur.",
    noRealActivityYet: "Hələ real fəaliyyət yoxdur",
    noValidWebvttSrtTimestampCues: "Etibarlı WebVTT/SRT vaxt damğası işarəsi tapılmadı (format: SS:DD:SS.mmm --> SS:DD:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Şəxsi Seyfdə hələ video yoxdur.",
    nonBinary: "Qeyri-binar",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Daha az data, daha sürətli yükləmə)",
    notInterested: "Maraqlı deyil",
    notesMarkdown: "Qeydlər (Markdaun)",
    notesBookmarks: "Qeydlər və Əlfəcinlər",
    notifications: "Bildirişlər",
    notifyMeAboutActivityFromThe: "Abunə olduğum kanallardan fəaliyyət barədə mənə bildir",
    notifyMeAboutCommentsAndOther: "Kanalımdakı və ya videolarımdakı şərhlər və digər fəaliyyətlər barədə mənə bildir",
    notifyMeAboutRepliesLikesAnd: "Şərhlərimə cavablar, bəyənmələr və digər fəaliyyətlər, habelə digər kanallardakı yazılarımdakı fəaliyyət barədə mənə bildir",
    notifyMeOfNewProductUpdates: "Yeni məhsul yeniləmələri və elanları barədə mənə bildir",
    notifyMeOfPromotionalContentAnd: "Promosyon məzmunu və təkliflər, məsələn yalnız üzvlər üçün üstünlüklər barədə mənə bildir",
    notifyMeOfSuggestedPostsFor: "Kanalım üçün təklif olunan yazılar barədə mənə bildir",
    notifyMeOfVideosIMight: "İzlədiklərim əsasında bəyənə biləcəyim videolar barədə mənə bildir",
    notifyMeWhenIReceiveA: "Yeni nişan alanda mənə bildir",
    notifyMeWhenOthersMentionMy: "Digərləri kanalımı qeyd edəndə mənə bildir",
    notifyMeWhenOthersShareRemix: "Digərləri məzmunumu öz kanallarında paylaşanda, remiks edəndə və ya cavab verəndə mənə bildir",
    notifyMeWithRecommendedTrendsAnd: "Tövsiyə olunan trendlər və yaratma yolları ilə mənə bildir",
    nowPlaying: "İndi oynayır",
    off: "Söndürülüb",
    offerAQuickPromptToOpen: "Buferinizdə aşkarlanan KuroTub video linklərini açmaq üçün sürətli sorğu təklif et.",
    offlineStorage: "Oflayn Yaddaş",
    onAndroidThisActionLaunchesOs: "Androyddə bu əməliyyat ƏS Tətbiq Bildiriş Parametrlərini birbaşa açır. Veb brauzerdə aşağıda icazə istəyin və ya sayt parametrlərindən istifadə edin.",
    onVaultItemsAreHiddenFrom: "Aktivdir: Seyf elementləri Ana Səhifə, Axtarış, Tarixçə, Pleylistlər, Altyazı İndeksi və Miniplayer-dən gizlədilir.",
    onceEnabledYourCommentsAndReplies: "Aktivləşdirildikdən sonra şərh bölməsində şərhləriniz və cavablarınız IP məkanınızı göstərəcək",
    oneClickAntiHarassment: "Bir Kliklə Təcavüzə Qarşı",
    ongoingSafeguarding: "Davam Edən Qoruma",
    onlyDownloadOverWiFiAnd: "Yalnız Wi-Fi və limitsiz mobil internet üzərindən endir",
    opacity: "Şəffaflıq",
    open: "Aç",
    openCreatorStudio: "Yaradıcı Studiyasını Aç",
    openKeyboardShortcuts: "Klaviatura Qısayollarını Aç",
    openKidsWeeklyReportWellbeing: "Uşaq Həftəlik Hesabatı və Rifahı Aç",
    openPrivateVault: "Şəxsi Seyfi Aç",
    openStudyModeBilingualAudioSubs: "Tədris Rejimini Aç (İkidilli Audio/Altyazı)",
    openSourceLicenses: "Açıq Mənbə Lisenziyaları",
    opensAMiniWindowWhenNavigating: "Video oxutmanı davam etdirmək üçün digər tətbiqdaxili səhifələrə keçəndə mini pəncərə açır",
    opmlImported: "OPML idxal edildi",
    optOutOfPublicLeaderboards: "İctimai liderlər cədvəlindən imtina et",
    originalBalancedAudioOutput: "Orijinal balanslı audio çıxışı",
    other: "Digər",
    otherNotifications: "Digər Bildirişlər",
    otherSettings: "Digər Parametrlər",
    otherSubscriptionScheduledReminders: "Digər abunəlik / planlaşdırılmış xatırlatmalar",
    othersReusingMyContent: "Məzmunumu təkrar istifadə edənlər",
    parentalControlsKidsMode: "Valideyn Nəzarəti və Uşaq Rejimi",
    parentalPinProtectionIsEnabledEnter: "Valideyn PIN qoruması aktivdir. Vaxt limitlərini azaltmaq və ya deaktiv etmək üçün PIN-i daxil et.",
    parentalPinRequirementDisabled: "Valideyn PIN tələbi deaktiv edildi.",
    passkeyAdded: "Passkey əlavə edildi",
    passkeyUnavailable: "Passkey əlçatan deyil.",
    passkeyVerificationCancelled: "Passkey yoxlaması ləğv edildi.",
    passkeys: "Passkey-lər",
    passwordChanged: "Şifrə dəyişdirildi",
    pauseLocalWatchSearchHistoryWhile: "Gəzinti zamanı yerli izləmə və axtarış tarixçəsini dayandır",
    performanceEngineDataExportImport: "Performans Mühərriki və Məlumatların İxracı/İdxalı",
    pictureInPicture: "Şəkil içində şəkil",
    pictureInPicture_2: "Şəkil-içi-Şəkil",
    pinProtectionKidsWeeklySummaryAnd: "PIN qoruması, Uşaq həftəlik xülasəsi və yatmazdan əvvəl məcburiyyəti",
    pinToDisable: "Söndürmək üçün PIN",
    pinchToRotateOrZoom: "Fırlatmaq və ya böyütmək üçün çimdiklə",
    pipPlayback: "PiP Oxutma",
    pipSubtitlesAudio: "PiP, altyazılar, audio",
    playPauseVideo: "Videonu Oxut / Dayandır",
    playbackFeedback: "Oxutma Rəyi",
    playbackSettings: "Oxutma Parametrləri",
    playbackSpeed: "Oxutma Sürəti",
    playerDanmaku: "Oxuducu və Uçan şərh",
    playerRemappableKeyboardShortcuts: "Oxuducu və Yenidən Təyin Edilən Klaviatura Qısayolları",
    playlistAddedToPrivateVault: "Pleylist Şəxsi Seyfə əlavə edildi.",
    playlistRemovedFromVault: "Pleylist Seyfdən silindi.",
    playlists: "Pleylistlər",
    pleaseEnterADetailedMessageMin: "Zəhmət olmasa ətraflı mesaj daxil edin (min 8 simvol).",
    pleaseEnterASubjectMin3: "Zəhmət olmasa mövzu daxil edin (min 3 simvol).",
    pleaseModifyNotificationSettingsForKurotube: "Zəhmət olmasa KuroTub üçün bildiriş parametrlərini cihazınızın Parametrlər - Bildirişlər bölməsində dəyişin",
    pleaseSelectAJpegPngOr: "Zəhmət olmasa JPEG, PNG və ya WebP şəkli seçin.",
    postSuggestions: "Yazı təklifləri",
    postsWillBeTranslatedIntoYour: "Yazılar mümkün olduqda seçdiyiniz dilə tərcümə ediləcək.",
    preCacheAppUpdatesAndOffline: "Tətbiq yeniləmələrini və oflayn işçi paketlərini yalnız ölçüsüz Wi-Fi-də əvvəlcədən keşlə.",
    predictiveFeedPrefetch: "Proqnozlaşdırıcı Lent Əvvəlcədən Yükləməsi",
    preferAudioDescriptionTrack: "Audio Təsvir Trekinə üstünlük ver",
    preferSdhCaptionsDeafHardOf: "SDH Altyazılarına üstünlük ver (Kar / Eşitmə Çətinliyi)",
    pressAnytimeInTheVideoPlayer: "Bütün qısayolları açmaq üçün video oxuducuda istənilən vaxt \"?\" düyməsini basın. Aşağıdakı istənilən sətirə klikləyin və yenidən təyin etmək üçün yeni düymə basın (toqquşmalar avtomatik dəyişir).",
    pressKey: "Düymə basın...",
    privacyVault: "Məxfilik və Seyf",
    privacyPolicy: "Məxfilik Siyasəti",
    privateMessageNotifications: "Şəxsi mesaj bildirişləri",
    privateVault: "Şəxsi Seyf",
    privateVaultIsTiedToYour: "Şəxsi Seyf hesabınıza bağlıdır və Tətbiq Kilidi PIN-inizlə qorunur.",
    privateVaultLocked: "Şəxsi Seyf kilidlidir.",
    productUpdates: "Məhsul yeniləmələri",
    profileAvatar: "Profil avatarı",
    profileLinkCopied: "Profil linki kopyalandı",
    profilePhoto: "Profil Fotosu",
    profileQrCode: "Profil QR Kodu",
    promotionalContentAndOfferings: "Promosyon məzmunu və təkliflər",
    promotions: "Promosyonlar",
    promptRemotePlaybackDevice: "Uzaq Oxutma Cihazını Soruş",
    protanopiaRedWeak: "Protanopiya (Qırmızı Zəiflik)",
    protectAndHideYourSelectedVideos: "Seçdiyiniz videoları və pleylistləri qoruyun və gizlədin",
    qrCodeProfile: "QR Kod Profili",
    queueFlaggedOrSpammyLiveChat: "İşarələnmiş və ya spam canlı çat mesajlarını yayımdə görünməzdən əvvəl aparıcının təsdiqi üçün növbəyə qoy",
    quickHideFromAllFeeds: "Bütün Lentlərdən Sürətli Gizlət",
    quietHoursOn: "Sakit Saatlar: AKTİVDİR",
    reactionManagement: "Reaksiya İdarəetməsi",
    ready: "Hazırdır",
    realTimeActivityPulse1sInterval: "Real Vaxt Fəaliyyət Nəbzi (1s İnterval)",
    realTimeDeviceScreenSensors: "Real Vaxt Cihaz və Ekran Sensorları",
    receiveNotifications: "Bildirişləri Al",
    receiveNotificationsForNewFollowers: "Yeni izləyicilər üçün bildirişlər alınsın?",
    recommendPotentiallyInterestingContent: "Potensial maraqlı məzmunu tövsiyə et",
    recommendationsForYou: "Sizin üçün tövsiyələr",
    recommendedDownloads: "Tövsiyə olunan endirmələr",
    recommendedVideos: "Tövsiyə olunan videolar",
    recommendedWaysToCreate: "Yaratmaq üçün tövsiyə olunan yollar",
    redGreenFilter: "Qırmızı/Yaşıl filtr",
    reduceDownloadQuality: "Endirmə keyfiyyətini azalt",
    reduceSmartDownloadsQuality: "Ağıllı endirmələrin keyfiyyətini azalt",
    reduceVideoQuality: "Video keyfiyyətini azalt",
    refresh: "Yenilə",
    regenerateRecoveryCodes: "Bərpa Kodlarını Yenidən Yarat",
    remappablePlayerShortcuts: "Yenidən Təyin Edilən Oxuducu Qısayolları",
    rememberDanmuToggleStatus: "Danmu keçid statusunu yadda saxla",
    rememberPrefsForChannel: "Kanal üçün Seçimləri Yadda Saxla",
    remindMeToTakeABreak: "Fasilə verməyimi xatırlat",
    remindMeWhenItSTime: "Yatmaq vaxtı çatanda xatırlat",
    reminders: "Xatırlatmalar",
    remindersBedtimeMode: "Xatırlatmalar və Yatmazdan əvvəl Rejimi",
    remove: "Sil",
    replies: "Cavablar və @",
    report: "Şikayət et",
    reportCommunityAudioTrack: "İcma audio trekini şikayət et",
    reportCommunitySubtitleTrack: "İcma altyazı trekini şikayət et",
    reportThisCommunitySubtitle: "Bu icma altyazısını şikayət et",
    reportThisCommunityTrack: "Bu icma trekini şikayət et",
    requestBrowserNotificationPermission: "Brauzer Bildiriş İcazəsi İstəyin",
    requireAppPinForTimeContent: "Vaxt/məzmun dəyişiklikləri üçün Tətbiq PIN-i tələb et",
    reset: "Sıfırla",
    resolution: "Keyfiyyət",
    restoreDefaultKeywords: "Varsayılan Açar Sözləri Bərpa Et",
    revoke: "Ləğv et",
    revokeOthers: "Digərlərini Ləğv Et",
    rightBottomOfImage: "Şəklin sağ altı",
    role: "Rol",
    sample: "Nümunə",
    save: "Yadda saxla",
    saveQr: "QR-ı Yadda Saxla",
    saved: "Yadda saxlanıldı",
    saving: "Yadda saxlanılır...",
    schedule: "Cədvəl",
    scheduledDigest: "Planlaşdırılmış icmal",
    screen: "Ekran",
    screenshotAttached: "Ekran görüntüsü əlavə edildi",
    screenshotMustBe5MbOr: "Ekran görüntüsü 5 MB və ya daha kiçik olmalıdır.",
    screenshotQuickSharing: "Ekran Görüntüsünü Sürətli Paylaşma",
    scrollSpeed: "Sürüşdürmə Sürəti",
    sdCard: "SD Kart",
    sdCardStorageUsed: "İstifadə olunan SD kart yaddaşı",
    sdhTracksShouldIncludeSoundEffect: "SDH treklərinə səs effekti teqləri [belə] və ya danışan adları (AD:) daxil olmalıdır.",
    searchContentUpdateReminder: "Məzmun yeniləməsi xatırlatması axtar",
    searchSettings: "Parametrləri axtar",
    searchSettings_2: "Parametrləri axtar...",
    seconds: "saniyələr",
    secret: "Gizli",
    securityAlertsWarnYouAboutUnrecognized: "Təhlükəsizlik xəbərdarlıqları Narahat Etmə rejimi aktiv olanda belə tanınmayan girişlər, şifrə dəyişiklikləri və 2FA dəyişiklikləri barədə sizi xəbərdar edir. Əminsiniz?",
    securityCenter: "Təhlükəsizlik Mərkəzi",
    seeOriginal: "Orijinalına bax",
    seekDuration: "Axtarış müddəti",
    selectFilter: "Filtr seç",
    selectQualityForEveryVideo: "Hər video üçün keyfiyyət seç",
    selfServiceTools: "Özünəxidmət Alətləri",
    sendDanmu: "Danmu göndər",
    sending: "Göndərilir...",
    sensorsWatch: "Sensorlar və İzləmə",
    sent: "Göndərildi",
    series: "Seriya",
    seriesUpdateReminders: "Seriya yeniləmə xatırlatmaları",
    serviceNotifications: "Xidmət bildirişləri",
    session: "Sessiya",
    set: "Qur",
    setAppLockPinInSettings: "Parametrlərdə Tətbiq Kilidi PIN-i qur",
    setHowLongYouCanScroll: "Hər gün Şorts video lentini nə qədər sürüşdürə biləcəyinizi təyin edin",
    setPin: "PIN qur",
    setUpTotp2fa: "TOTP 2FA Qur",
    settings: "Parametrlər",
    settingsCategories: "Parametr kateqoriyaları",
    settingsCategoryNotFound: "Parametr Kateqoriyası Tapılmadı",
    sfxMasterVolume: "SFX Əsas Səsi",
    share: "Paylaş",
    shortBookmarkDescriptionOptional: "Qısa əlfəcin təsviri (istəyə bağlı)...",
    shortSummaryOfYourFeedback: "Rəyinizin qısa xülasəsi",
    shortTermProtection: "Qısamüddətli Qoruma",
    shortsFeedLimit: "Şorts lenti limiti",
    showAQuickShareBarAfter: "Oxuducudaxili video kadrı çəkdikdən sonra sürətli paylaşım paneli göstər.",
    showHighlightedChatNoticesWhenViewers: "İzləyicilər KuroKoyn hədiyyə və ya animasiyalı stiker mərhələlərinə çatanda vurğulanmış çat bildirişlərini göstər.",
    showSignLanguagePipOverlayWhen: "Mövcud olduqda Jest Dili PiP Örtüyünü göstər",
    signIn: "Daxil ol",
    signInRequired: "Daxil Olmaq Tələb Olunur",
    signInToAccount: "Hesaba Daxil Ol",
    signInToCustomizePerChannel: "Hər kanal üçün bildiriş xəbərdarlıqlarını fərdiləşdirmək üçün daxil olun.",
    signInToImportSubscriptionsOr: "Abunəlikləri və ya pleylistləri idxal etmək üçün daxil olun.",
    signInToManage2faPasskeys: "2FA, passkeylər və aktiv cihaz sessiyalarını idarə etmək üçün daxil olun.",
    signInToManageLinkedIdentities: "Bağlı kimlikləri və alt profilləri idarə etmək üçün daxil olun.",
    signInToOpenPrivateVault: "Şəxsi Seyfi açmaq üçün daxil olun.",
    signLanguage: "Jest Dili",
    signOut: "Çıxış",
    signOutAccount: "Hesabdan çıx",
    signedInKurotubeAccountInGood: "Daxil olunmuş KuroTub hesabı yaxşı vəziyyətdədir",
    singleEpisode: "Tək Bölüm",
    singleColumnVideoAutoplay: "Tək sütunlu Video Avtomatik Oxutma",
    singleTapDanmuToLikeOr: "Bəyənmək və ya şikayət etmək üçün danmu-ya bir dəfə toxun",
    sleepReminder: "Yuxu Xatırlatması",
    sleepTimer: "Yuxu Taymeri",
    sleepTimerEndedPlaybackPaused: "Yuxu taymeri bitdi — oxutma dayandırıldı.",
    slow: "Yavaş",
    small: "Kiçik",
    smartDigestQuietHoursWebPush: "Ağıllı İcmal, Sakit Saatlar və Veb Push",
    snooze10m: "10 dəq təxirə sal",
    social: "Sosial",
    someFeaturesMayNotDisplayOn: "Müxtəlif video xüsusiyyətlərinə görə bəzi funksiyalar ekranda göstərilməyə bilər",
    source: "Mənbə",
    speed: "Sürət",
    spoilerGuard: "Spoyler Qoruyucusu",
    startPlaybackWhenEnteringVideoDetails: "Video detallarına girəndə oxutmanı başlat",
    startTime: "Başlama Vaxtı",
    startTimeHhMm: "Başlama Vaxtı (SS:DD)",
    stretch: "Uzat",
    subject: "Mövzu",
    submit: "Göndər",
    submitEncounteredPlaybackIssuesWeLl: "Qarşılaşdığınız oxutma problemlərini göndərin, tezliklə düzəldəcəyik, miyav~",
    subscriptionReservationNotifications: "Abunəlik/rezervasiya bildirişləri",
    subscriptions: "Abunəliklər",
    subscriptionsExportedAsOpml: "Abunəliklər OPML kimi ixrac edildi",
    subtitleAiDubbing: "Altyazı və Sİ Dublyaj",
    subtitleFeedbackMode: "Altyazı Rəy Rejimi",
    subtitleRepositioning: "Altyazının yenidən yerləşdirilməsi",
    subtitleSettings: "Altyazı Parametrləri",
    subtitles: "Altyazılar",
    subtitlesSdhAccessibilityTracks: "Altyazılar, SDH və Əlçatanlıq Trekləri",
    suggestVideosIMightLikeTo: "TV-də izləmək üçün bəyənə biləcəyim videoları təklif et.",
    supporterRanksLevelBadges: "Dəstəkçi rütbələri və səviyyə nişanları",
    surfaceColor: "Səth Rəngi",
    switchBetweenHalfFullScreenPlayer: "Giroskop vasitəsilə yarım/tam ekran oxuducu arasında keç",
    switchProfileVerifyIdentityOrManage: "Profil dəyiş, kimliyi təsdiqlə və ya hesab statusunu idarə et",
    takoMascotAnimations: "Tako Maskot Animasiyaları",
    tapDanmuToLikeCopyEtc: "Bəyənmək, kopyalamaq və s. üçün danmu-ya toxun.",
    tapHereToManageNotificationSettings: "Hər abunə olunmuş kanal üçün bildiriş parametrlərini idarə etmək üçün bura toxunun",
    tappingHomeButtonWhileWatchingContinues: "İzləyərkən Ana Səhifə düyməsinə toxunmaq oxutmanı digər tətbiqlərin üzərində miniatür oxuducuda davam etdirir",
    termsOfService: "Xidmət Şərtləri",
    textSizeScaling: "Mətn Ölçüsü Ölçüləndirilməsi",
    thatNicknameIsAlreadyTaken: "Bu ləqəb artıq götürülüb.",
    themeStudioAa451: "Mövzu Studiyası (AA 4.5:1 Kontrast Qoruyucusu)",
    timer: "Taymer",
    today: "Bu gün",
    todaySScreenWatchTime24: "Bu Günün Ekran və İzləmə Vaxtı (24 Saat)",
    toggleCaptions: "Altyazıları Keçir",
    toggleDanmaku: "Uçan şərhni Keçir",
    toggleDanmu: "Danmu-nu Keçir",
    toggleFullscreen: "Tam Ekranı Keçir",
    toggleMute: "Səsi Keçir",
    toggleTheaterMode: "Teatr Rejimini Keçir",
    top: "Yuxarı",
    topSafeZones: "Yuxarı təhlükəsiz zonalar",
    topZones: "ƏN YAXŞI ZONALAR",
    totalWatchTimeReal: "ÜMUMİ İZLƏMƏ VAXTI (REAL)",
    totpCodeToDisable: "Söndürmək üçün TOTP kodu",
    totpDisabled: "TOTP söndürüldü.",
    totpEnabled: "TOTP aktivləşdirildi!",
    touchTargetSize: "Toxunma Hədəfi Ölçüsü",
    translationSubtitles: "Tərcümə və Altyazılar",
    triggersKuroMascotBreakSuggestionsDuring: "Davamlı izləmə zamanı Kuro maskot fasilə təkliflərini işə salır",
    tritanopiaBlueWeak: "Tritanopiya (Mavi Zəiflik)",
    turnOff: "Söndür",
    turnOffAccountSecurityNotification: "Hesab Təhlükəsizlik Bildirişi söndürülsün?",
    turnOffBedtimeModeNow: "Yatmazdan əvvəl Rejimini İndi Söndür",
    twoFingerDoubleTapToToggle: "Danmu-nu keçirmək üçün iki barmaqla iki dəfə toxun",
    uiSoundEffectsKawaiiSfx: "İnterfeys Səs Effektləri (Kawaii SFX)",
    uidCopied: "UID kopyalandı",
    ultraHd: "Ultra HD",
    unblock: "Blokdan çıxar",
    unblockAll: "Hamısını Blokdan Çıxar",
    unfollowedUserMessageAlerts: "İzlənilməyən İstifadəçi Mesaj Xəbərdarlıqları",
    unlockWithPasskey: "Passkey ilə Aç",
    unset: "Təyin edilməyib",
    untitledPlaylist: "Adsız Pleylist",
    updatePassword: "Şifrəni Yenilə",
    updateReadyReloadToApply: "Yeniləmə hazırdır — tətbiq etmək üçün yenidən yükləyin!",
    updateRemindersForFollowedCreators: "İzlənilən yaradıcılar üçün yeniləmə xatırlatmaları",
    updates: "Yeniləmələr",
    uploadAJpegPngOrWebp: "JPEG, PNG və ya WebP foto yükləyin (maks. 5 MB). Yadda saxlamazdan əvvəl kəsə bilərsiniz.",
    uploadOverWiFiOnly: "Yalnız Wi-Fi üzərindən yüklə",
    uploadServiceNotification: "Yükləmə Xidməti Bildirişi",
    useJpegPngOrWebpScreenshot: "JPEG, PNG və ya WebP ekran görüntüsü istifadə edin.",
    useSdCard: "SD kartdan istifadə et",
    used: "istifadə olunub",
    usedForAgeRestrictedContentVerification: "Yaş məhdudiyyətli məzmun yoxlanışı üçün istifadə olunur.",
    valueAddedServiceNotifications: "Əlavə dəyər xidməti bildirişləri",
    vaultQuickHideEnabled: "Seyf Sürətli Gizlətmə aktivdir",
    vaultWillAutomaticallyRelockWhenYou: "Bu səhifədən çıxanda və ya tətbiqləri dəyişəndə Seyf avtomatik yenidən kilidlənəcək.",
    verificationUnderReview: "Doğrulama Yoxlanılır",
    verified: "Təsdiqləndi",
    verifiedCreatorAccount: "Təsdiqlənmiş Yaradıcı Hesabı",
    verify: "Təsdiqlə",
    verifyParentalAppLockPin: "Valideyn / Tətbiq Kilidi PIN-ini Təsdiqlə",
    verifying: "Təsdiqlənir...",
    vertical: "Şaquli",
    videoAddedToPrivateVault: "Video Şəxsi Seyfə əlavə edildi.",
    videoNotes: "Video Qeydləri",
    videoQualityOnMobileNetworks: "Mobil şəbəkələrdə video keyfiyyəti",
    videoQualityOnWiFi: "Wi-Fi-də video keyfiyyəti",
    videoRemovedFromVault: "Video Seyfdən silindi.",
    videoShareCode: "Video Paylaşım Kodu",
    videoSourceDisplaySupportCheck: "Video Mənbəyi və Ekran Dəstəyi Yoxlanışı",
    videos: "videolar",
    videos_2: "Videolar",
    volumeNormalization: "Səs Normallaşdırılması",
    warmLowFrequencyPunch: "İsti aşağı tezlikli zərbə",
    watch: "İzlə",
    watchLater: "Sonra İzlə",
    watchOnTv: "TV-də İzlə",
    watchOnTvAlerts: "TV-də İzlə Xəbərdarlıqları",
    watchTimeStatistics: "İzləmə vaxtı statistikası",
    watched: "İzlənildi",
    watchedThisWeek: "Bu həftə izlənildi",
    watchedToday: "Bu gün izlənildi",
    watermarkLivePreview: "Su Nişanı Canlı Önizləməsi",
    week: "Həftə",
    weeklyTotal: "Həftəlik cəm",
    whenAutoplayIsEnabledASuggested: "Avtomatik oxutma aktiv olduqda təklif olunan video avtomatik olaraq növbəti oxudulacaq.",
    whenEnabledNoPushNotificationsWill: "Aktiv olduqda Narahat Etmə saatlarında push bildirişləri alınmayacaq",
    whenEnabledSuspectedHarassmentAndInappropriate: "Aktiv olduqda şübhəli təcavüz və uyğunsuz söhbətlər avtomatik bloklanacaq",
    whenEnabledWatermarksWillBeAdded: "Aktiv olduqda dinamikalarda və şərhlərdə yerləşdirilən şəkillərə su nişanları əlavə olunacaq",
    whenEnabledYouWillReceivePush: "Aktiv olduqda tətbiqdən istifadə edərkən push bildirişləri alacaqsınız",
    whetherToReceiveNotificationsForLikes: "Bəyənmələr və oxşar hərəkətlər üçün bildirişlər alınıb-alınmayacağı",
    whoCanPostComments: "Kim şərh yaza bilər",
    whoCanPostDanmu: "Kim danmu yaza bilər",
    whoCanSendPrivateMessages: "Kim şəxsi mesaj göndərə bilər",
    wiFiOnly: "Yalnız Wi-Fi",
    writeAShortBioOrAnime: "Qısa bio və ya anime sitatı yazın...",
    yes: "Bəli",
    youAppearOfflineChangesAreSaved: "Oflayn görünürsünüz. Dəyişikliklər yerli olaraq yadda saxlanılır və yenidən qoşulanda sinxronlaşdırma üçün növbəyə qoyulur.",
    youAreOnTheLatestVersion: "Ən son versiyadasınız (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Hələ heç bir kanala abunə olmamısınız.",
    youWillReceiveNotificationsForComments: "Bu insanlardan şərhlər, danmu (uçan şərh) və s. üçün bildirişlər alacaqsan",
    yourChannel: "Kanalınız",
    yourScheduledDailyDigestIsReady: "Planlaşdırılmış gündəlik icmalınız Bildirişlərdə hazırdır.",
    zoom: "Böyüt",
    zoomToFillScreen: "Ekranı doldurmaq üçün böyüt",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Əməliyyat təsdiqləndi!",
    audioEchoWarning: "Audio Əks-Səda Xəbərdarlığı",
    closeContributionModal: "Töhfə pəncərəsini bağla",
    closeFeedDialog: "Lent dialoqunu bağla",
    closeModal: "Pəncərəni bağla",
    closeOpmlImportModal: "OPML idxal pəncərəsini bağla",
    closeShareDialog: "Paylaşım dialoqunu bağla",
    confirmKurotubeAction: "KuroTub Əməliyyatını Təsdiqlə",
    deleteDocument: "Sənədi sil",
    deleteEmail: "E-poçtu sil",
    deleteVocabulary: "Lüğəti sil",
    deviceStorageQuotaIsFullDelete: "Cihaz yaddaş kvotası doludur. Yerli videoları və ya köhnə endirmələri silib yenidən cəhd edin.",
    dialog: "Dialoq",
    documentDeleted: "Sənəd silindi",
    emailDeleted: "E-poçt silindi",
    externalLinkWarning: "Xarici Keçid Xəbərdarlığı",
    failedToRemoveVideo: "Video silinmədi.",
    highlightVoteRemoved: "Vurğu səsi silindi.",
    noteDeleted: "Qeyd silindi",
    openDemoModal: "Demo Pəncərəsini Aç",
    overlaysModalDrawerToastSystem: "Örtüklər, Pəncərə, Çekmece və Tost Sistemi:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey qeydiyyatı ləğv edildi və ya uğursuz oldu.",
    removeFromPlaylist: "Pleylistdən sil",
    removedFromSaved: "Yadda saxlanılanlardan silindi",
    signInToCancelATime: "Vaxt kapsulunu ləğv etmək üçün daxil olun.",
    signInToDeleteClips: "Klipləri silmək üçün daxil olun.",
    signInToDeleteComments: "Şərhləri silmək üçün daxil olun.",
    signInToRemoveYourVote: "Səsinizi silmək üçün daxil olun.",
    takoAlwaysMakesSureDialogsLook: "Tako dialoqların mobil və planşet cihazlarda həmişə səliqəli görünməsini təmin edir!",
    takoNoticedAnUnexpectedIssueLoading: "Tako bu görünüşü yükləyərkən gözlənilməz problem fərq etdi. Bərpa etmək üçün aşağıdakı əməliyyatlardan istifadə edin.",
    thisIsAKurotubeModalDialog: "Bu, hamar 60FPS yay animasiyası, sürüşdürmə kilidi və ardıcıl düymə düzümü ilə KuroTub modal dialoqudur.",
    videoRemovedFromPlaylist: "Video pleylistdən silindi.",
    vocabularyDeleted: "Lüğət silindi.",
    warningQualityLoweredDueToNetwork: "Xəbərdarlıq: Şəbəkəyə görə keyfiyyət azaldıldı!",
    youDoNotHavePermissionTo: "Bu vaxt kapsulunu ləğv etmək icazəniz yoxdur.",
    youDoNotHavePermissionTo_2: "Bu şərhi silmək icazəniz yoxdur.",
  },
  notifications: {
    simulate: "+ Simulyasiya et",
    allNotificationsCleared: "Bütün bildirişlər təmizləndi",
    allNotificationsMarkedAsRead: "Bütün bildirişlər oxunmuş kimi işarələndi",
    allWatchActivityAndCreatorUpdates: "Bütün izləmə fəaliyyəti və yaradıcı yeniləmələri burada görünəcək.",
    browserNotificationPermissionIsDeniedEnable: "Brauzer bildiriş icazəsi rədd edilib. Onu brauzerinizin sayt parametrlərində aktivləşdirin.",
    building: "Qurulur...",
    bundleIntoDigest: "İcmala Birləşdir",
    clearAll: "Hamısını Təmizlə",
    clearNotifications: "Bildirişləri təmizlə",
    clearSearch: "Axtarışı təmizlə",
    digestIsCurrentlyPausedOrSnoozed: "İcmal hazırda dayandırılıb və ya təxirə salınıb.",
    digestSnoozedFor2Hours: "İcmal 2 saatlığa təxirə salındı.",
    hideThisNotification: "Bu bildirişi gizlət",
    items: "elementlər",
    justNow: "İndi",
    loadingMoreNotifications: "Daha çox bildiriş yüklənir...",
    localNotificationPermissionIsAvailableBut: "Yerli bildiriş icazəsi mövcuddur, lakin bu yerli iş mühitində VAPID / FCM arxa fon push-u qurulmayıb — bağlananda uzaqdan arxa fon push-u server yerləşdirməsi tələb edir.",
    markAllAsRead: "Hamısını oxunmuş kimi işarələ",
    markAsUnread: "Oxunmamış kimi işarələ",
    moveToDigest: "İcmala Köçür",
    muteChannel: "Kanalı Səssizə Al",
    newText: "yeni",
    newEpisodes: "yeni bölümlər",
    newNotificationReceived: "Yeni bildiriş alındı!",
    newVideos: "yeni videolar",
    noMatchingResults: "Uyğun nəticə yoxdur",
    noUnreadNotifications: "Oxunmamış bildiriş yoxdur",
    notificationHidden: "Bildiriş gizlədildi",
    notificationOptions: "Bildiriş Seçimləri",
    notificationRemoved: "Bildiriş silindi",
    notificationSettings: "Bildiriş parametrləri",
    notificationsCleared: "Bildirişlər təmizləndi",
    openFull: "Tam Aç →",
    optionsMenu: "Seçimlər Menyusu",
    priority: "Prioritet",
    priority_2: "Prioritet: ",
    quietHoursActive: "Sakit Saatlar Aktivdir",
    quietHoursFormatMustBeHh: "Sakit saatlar formatı SS:dd olmalıdır (00:00 - 23:59).",
    readAll: "Hamısını Oxu",
    removeChannelPriority: "Kanal Prioritetini Sil",
    removePriority: "Prioriteti Sil",
    searchNotifications: "Bildirişləri Axtar",
    searchNotifications_2: "Bildirişləri axtar...",
    signInToSaveChannelRules: "Kanal qaydalarını yadda saxlamaq üçün daxil olun.",
    signInToYourAccountTo: "Bildiriş seçimlərini yadda saxlamaq üçün hesabınıza daxil olun.",
    simulateIncomingNotification: "Gələn bildirişi simulyasiya et",
    smartDigest: "Ağıllı İcmal",
    snooze2h: "2s təxirə sal",
    tapToCollapse: "Yığcamlaşdırmaq üçün toxun",
    thisBrowserAndroidWebviewDoesNot: "Bu brauzer / Androyd WebView Veb Bildiriş API-ni dəstəkləmir. Xəbərdarlıqlar yenə də tətbiqdaxili bildirişlərinizə çatdırılacaq.",
    unread: "Oxunmamış",
    viewAllNotifications: "Bütün Bildirişlərə Bax",
    watchNow: "İndi İzlə",
    webPushIsReadyToReceive: "Veb Push icazə veriləndə bildirişlər almağa hazırdır.",
  },
  states: {
    aBExperimentNotFound: "A/B təcrübəsi tapılmadı.",
    aBVariantNotFound: "A/B variantı tapılmadı.",
    clipNotFoundOrHiddenBy: "Klip tapılmadı və ya moderasiya ilə gizlədildi.",
    commentOrPhotoCannotBeEmpty: "Şərh və ya foto boş ola bilməz.",
    componentFailedToLoad: "Komponent yüklənmədi",
    danmakuTextCannotBeEmpty: "Uçan şərh mətni boş ola bilməz.",
    deviceIsStillOfflineCheckWi: "Cihaz hələ oflayndır. Wi-Fi və ya təyyarə rejimini yoxlayın.",
    duetRecordingFileIsEmptyOr: "Duet qeyd faylı boşdur və ya hələ yazılmayıb.",
    emptyFile0BytesPleaseChoose: "Boş fayl (0 bayt). Zəhmət olmasa etibarlı video faylı seçin.",
    failedToChangeRole: "Rol dəyişdirilmədi",
    failedToCopyJson: "JSON kopyalanmadı",
    failedToDownloadFeed: "Lent endirilmədi.",
    failedToExportData: "Məlumat ixrac edilmədi: ",
    failedToJoinVoiceChat: "Səsli çata qoşulmaq mümkün olmadı.",
    failedToLoadBundledDemoVideo: "Daxil edilmiş demo video resursu yüklənmədi",
    failedToLoadImageForCompression: "Sıxılma üçün şəkil yüklənmədi",
    failedToLoadVideoSegment: "Video seqmenti yüklənmədi!",
    failedToLoadXmlFeed: "XML lenti yüklənmədi.",
    failedToOpenMicrophone: "Mikrofon açıla bilmədi.",
    failedToPublishReactionDuet: "Reaksiya Dueti dərc edilmədi.",
    failedToReadOpmlFile: "OPML faylı oxunmadı.",
    failedToRecordCardReview: "Kart rəyi yazılmadı.",
    failedToRunOpmlImport: "OPML idxalı işə salınmadı.",
    failedToSubmitContribution: "Töhfə göndərilmədi.",
    failedToSubmitHighlightVote: "Vurğu səsi göndərilmədi.",
    failedToSubmitReportPleaseSign: "Hesabat göndərilmədi. Əvvəlcə daxil olun.",
    failedToSubmitSuggestion: "Təklif göndərilmədi.",
    failedToUpdatePlaylist: "Pleylist yenilənmədi",
    failedToVote: "Səs verilmədi.",
    inboxEmpty: "Gələn qutu Boşdur",
    inputWithError: "Xətalı Giriş",
    interactiveEventNotFoundForThis: "Bu video üçün interaktiv tədbir tapılmadı.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTub telefonlar, planşetlər, masaüstləri və ultra geniş ekranlarda 60FPS performans, ErrorBoundary izolyasiyası, çoxdilli dəstək və cavab verən düzənlərlə hazırlanıb.",
    loadingOembed: "oEmbed yüklənir...",
    loadingPlaylists: "Pleylistlər yüklənir...",
    loadingTopicPosts: "Mövzu yazıları yüklənir...",
    loadingXmlFeed: "XML lenti yüklənir...",
    loadingYourStudyDeck: "Tədris dəstiniz yüklənir...",
    loading: "Yüklənir...",
    noCommunityMarkerSuggestionsForThis: "Bu video üçün hələ icma marker təklifi yoxdur.",
    noMomentClipsForThisEpisode: "Bu bölüm üçün hələ an klipləri yoxdur",
    noNotesOrBookmarksYet: "Hələ qeyd və ya əlfəcin yoxdur",
    noPasskeysRegisteredOnThisAccount: "Bu hesabda hələ Passkey qeydiyyatdan keçməyib.",
    noPublicItemsAvailableForThis: "Bu lent üçün hələ ictimai element yoxdur.",
    noSavedPlaylistsYetCreateYour: "Hələ yadda saxlanılmış pleylist yoxdur. Aşağıda ilk pleylistinizi yaradın.",
    noSavedVocabularyYet: "Hələ Yadda Saxlanılmış Lüğət Yoxdur",
    noVideosFromFollowedChannelsYet: "İzlənilən Kanallardan Hələ Video Yoxdur",
    noVideosInDatabaseYet: "Verilənlər Bazasında Hələ Video Yoxdur",
    noteContentOrBookmarkLabelCannot: "Qeyd məzmunu və ya əlfəcin etiketi boş ola bilməz.",
    offlineModeNoInternetConnectionShowing: "Oflayn Rejim — İnternet bağlantısı yoxdur. Saxlanılmış yerli məlumatlar göstərilir.",
    originalSourceVideoNotFound: "Orijinal mənbə videosu tapılmadı.",
    playlistNameCannotBeEmpty: "Pleylist adı boş ola bilməz.",
    playlistNotFound: "Pleylist tapılmadı.",
    schemaValidationFailed: "Sxem yoxlanışı uğursuz oldu",
    sourceVideoNotFound: "Mənbə videosu tapılmadı.",
    studyCardNotFound: "Tədris kartı tapılmadı.",
    suggestionNotFound: "Təklif tapılmadı.",
    thisPlaylistHasNoVideosYet: "Bu pleylistdə hələ video yoxdur.",
    timeCapsuleCommentCannotBeEmpty: "Vaxt kapsulu şərhi boş ola bilməz.",
    timeCapsuleNotFound: "Vaxt kapsulu tapılmadı.",
    uploadingContribution: "Töhfə yüklənir...",
    useVideoOptionsToDownloadOffline: "Oflayn endirmək üçün video seçimlərindən istifadə edin.",
    userSessionNotFound: "İstifadəçi sessiyası tapılmadı.",
    vocabularyEntryNotFound: "Lüğət girişi tapılmadı.",
    wordOrPhraseCannotBeEmpty: "Söz və ya ifadə boş ola bilməz.",
  },
  player: {
    follow: "+ İzlə",
    msg_1DayAgo: "1 gün əvvəl",
    about: "Haqqında",
    active: "aktiv",
    adaptsToVideoSourceResolutionScreen: "Video mənbə keyfiyyətinə və ekrana uyğunlaşır",
    advanceLyrics025Seconds: "Mahnı sözlərini 0,25 saniyə irəli çək",
    audioDubbingTrack: "Audio Dublyaj Treki",
    audioModeActive: "Audio Rejimi Aktivdir",
    audioTrackChanged: "Audio treki dəyişdirildi.",
    authenticationRequired: "Doğrulama tələb olunur.",
    backToHome: "Ana Səhifəyə Qayıt",
    backToMenu: "Menyuya qayıt",
    backgroundPlay: "Fon oxutması",
    backgroundPlayDisabled: "Fon oxutması söndürüldü",
    backgroundPlayEnabled: "Fon oxutması aktivdir",
    beTheFirstToComment: "İlk şərh yazan siz olun!",
    beTheFirstToSuggest: "İlk təklif edən siz olun",
    bedtimeModeActiveAutoplayPaused: "Yatmazdan əvvəl rejimi aktivdir — avtomatik oxutma dayandırıldı.",
    best560SecondHighlightMomentsStraight: "Doğrudan yerli oxuducudan ən yaxşı 5–60 saniyəlik vurğu anları",
    bookmarkSaved: "Əlfəcin yadda saxlanıldı!",
    brightness: "Parlaqlıq",
    browserWirelessDisplayPickerAvailable: "Brauzer simsiz ekran seçicisi mövcuddur.",
    bufferingVideo: "Video buferlənir",
    by: "tərəfindən",
    canvasStreamIsNotSupportedOn: "Canvas axını bu cihazda dəstəklənmir.",
    captionFileIsInvalidAndCould: "Altyazı faylı yanlışdır və tam təhlil edilə bilmədi.",
    cardTitleEGCharacterName: "Kart başlığı (məs. Personaj adı, OST başlığı...)",
    castTargetPromptCompleted: "Yayım hədəf sorğusu tamamlandı.",
    cellularNetworkDetectedChoosePlaybackQuality: "Mobil şəbəkə aşkarlandı — oxutma keyfiyyətini seçin.",
    character: "Personaj",
    checkingAudioDubbingTracks: "Audio dublyaj trekləri yoxlanılır...",
    clearScreen: "Ekranı Təmizlə",
    clearSearch: "Axtarışı təmizlə",
    clearXRaySearch: "İks-Rey axtarışını təmizlə",
    clipContainsSpoilers: "Klipdə Spoylerlər Var",
    clipDeleted: "Klip silindi.",
    clipLinkCopiedToClipboard: "Klip linki buferə kopyalandı!",
    clip: "Klip:",
    clippedBy: "Kəsən",
    closeCard: "Kartı bağla",
    closeComments: "Şərhləri bağla",
    closeDescription: "Təsviri bağla",
    closeDetails: "Detalları bağla",
    closeEndScreen: "Son Ekranı bağla",
    closeFeedback: "Rəyi bağla",
    closeLyricsPanel: "Söz panelini bağla",
    closeMenu: "Menyunu bağla",
    closeMiniplayer: "Miniplayer-i bağla",
    closeSignLanguageWindow: "Jest dili pəncərəsini bağla",
    closeXRay: "İks-Reyi bağla",
    commentDeleted: "Şərh silindi",
    commentPosted: "Şərh göndərildi!",
    commentReported: "Şərh şikayət edildi",
    communityClips: "İcma Klipləri",
    communityTrackContributors: "İcma Mahnı Töhfəçiləri",
    containsSpoiler: "Spoyler Var",
    containsSpoilers: "Spoylerlər Var",
    contributionsHub: "Töhfələr Mərkəzi →",
    copyFailed: "Kopyalama uğursuz oldu",
    createShortNow: "İndi Şort Yarat",
    creatorAuthenticationRequired: "Yaradıcı doğrulaması tələb olunur.",
    creatorsCanUploadLrcEnhancedLrc: "Yaradıcılar Studiya Trek Meneceri vasitəsilə .LRC, Təkmilləşdirilmiş LRC (<mm:ss.xx>) və ya .VTT faylları yükləyə bilər.",
    dailyShortsLimitReached: "Gündəlik Şorts Limiti Çatıldı",
    danmakuIsDisabledByTheCreator: "Uçan şərh yaradıcı tərəfindən söndürülüb.",
    danmuColor: "Danmu Rəngi:",
    danmuCopied: "Danmu kopyalandı",
    danmuDisabled: "Danmu Söndürüldü",
    danmuLiked: "Danmu bəyənildi",
    danmuPosted: "Danmu göndərildi!",
    danmuReported: "Danmu şikayət edildi",
    danmuSent: "Danmu göndərildi!",
    danmuUnliked: "Danmu bəyənilmədən çıxarıldı",
    defaultView: "Varsayılan Görünüş",
    delayLyrics025Seconds: "Sözləri 0.25 saniyə gecikdir",
    describeTypoTranslationFixOrTiming: "Yazım səhvi, tərcümə düzəlişi və ya vaxt fərqini təsvir edin...",
    describeYourFeedbackOrIssue: "Rəyinizi və ya probleminizi təsvir edin...",
    dislike: "Bəyənmə",
    dismissReminder: "Xatırlatmanı bağla",
    donTRecommendThisChannel: "Bu kanalı tövsiyə etmə",
    downloadBlockedWiFiOnlyDownload: "Endirmə bloklandı: Mobil şəbəkədə yalnız Wi-Fi endirmə siyasəti aktivdir.",
    editedApprovedByOwner: "Sahib tərəfindən redaktə edilib və təsdiqlənib.",
    embedUnavailable: "Quraşdırma Əlçatan Deyil",
    embeddingIsNotAllowedForThis: "Bu video üçün quraşdırma icazəli deyil.",
    endS: "Son (s)",
    endSeconds: "Son (saniyələr)",
    endScreenRecommendations: "Son Ekran Tövsiyələri",
    endTimeMustBeGreaterThan: "Bitmə vaxtı başlama vaxtından böyük olmalıdır.",
    enterParentalPin: "Valideyn PIN-ini Daxil Et",
    errorLoadingMedia: "Media yüklənərkən xəta.",
    exitFullscreen: "Tam ekrandan çıx",
    exitFullscreenKaraokeView: "Tam ekran karaoke görünüşündən çıx",
    expandPlayer: "Oxuducunu genişləndir",
    factDescriptionOrContextForThis: "Bu vaxt damğası üçün fakt təsviri və ya kontekst...",
    failedSendingFeedback: "Rəy göndərilmədi",
    failedToCancelTimeCapsule: "Vaxt kapsulu ləğv edilmədi.",
    failedToCaptureVideoFrame: "Video kadrı çəkilə bilmədi.",
    failedToCreateScreenshotImageFile: "Ekran görüntüsü şəkil faylı yaradılmadı.",
    failedToDeleteClip: "Klip silinmədi.",
    failedToLoadEmbedPlayer: "Quraşdırılmış oxuducu yüklənmədi.",
    failedToLoadLyricsFile: "Söz faylı yüklənmədi.",
    failedToLoadLyricsTrack: "Söz treki yüklənmədi.",
    failedToLoadShortVideo: "Şort videosu yüklənmədi",
    failedToPostComment: "Şərh göndərilmədi",
    failedToRecordVideoLoop: "Video dövrəsi yazılmadı.",
    failedToRestartInteractiveStoryPath: "İnteraktiv hekayə yolu yenidən başladılmadı.",
    failedToSaveNote: "Qeyd yadda saxlanılmadı.",
    failedToSaveOffline: "Oflayn yadda saxlanılmadı",
    failedToScheduleTimeCapsule: "Vaxt kapsulu planlaşdırılmadı.",
    failedToSendXRaySuggestion: "İks-Rey təklifi göndərilmədi.",
    failedToUpdateTimeCapsule: "Vaxt kapsulu yenilənmədi.",
    featuredClip: "Seçilmiş Klip",
    follow_2: "İzlə",
    followYourFavoriteCreatorsSoTheir: "Sevimli yaradıcılarınızı izləyin ki, onların qısa videoları bu nişanda görünsün.",
    followers: "İzləyicilər",
    following: "İzlənilir",
    frameSavedToDevice: "Kadr cihaza yadda saxlanıldı.",
    fullscreen: "Tam ekran",
    fullscreenKaraokeMode: "Tam ekran karaoke rejimi",
    fullscreenKaraokeMode_2: "Tam Ekran Karaoke Rejimi",
    hiddenFromRecommendations: "Tövsiyələrdən gizlədildi",
    highlights: "Vurğular",
    highlightsReelFinishedPlaying: "Vurğular çarxı oxudulub bitdi.",
    includeActiveSubtitleOverlay: "Aktiv altyazı örtüyünü daxil et",
    instrumentalMode: "İnstrumental Rejim",
    instrumentalUnavailable: "İnstrumental Əlçatan Deyil",
    invalidCaptionFile: "Yanlış altyazı faylı:",
    invalidVideoId: "Yanlış video ID-si.",
    invalidXRayCardCategory: "Yanlış İks-Rey kart kateqoriyası.",
    invalidXRayCardImageUrl: "Yanlış İks-Rey kart şəkil URL-i.",
    jumpTo: "Keç",
    kurotubeClip: "KuroTub Klipi",
    likeClip: "Klipi bəyən",
    likeShort: "Şortu bəyən",
    linkCopiedToClipboard: "Keçid buferə kopyalandı",
    linkMustBeAValidHttp: "Keçid etibarlı http(s) URL-i və ya daxili marşrut (/watch/...) olmalıdır.",
    loadingAndParsingLyrics: "Sözlər yüklənir və təhlil edilir...",
    loadingKurotubeEmbedPlayer: "KuroTub quraşdırılmış oxuducusu yüklənir...",
    loadingKurotubeShorts916: "KuroTub Şorts 9:16 yüklənir...",
    loadingSubtitleLanguages: "Altyazı dilləri yüklənir...",
    loadingVideo: "Video yüklənir...",
    locationSetting: "Məkan / Parametr",
    lockScreen: "Ekranı kilidlə",
    lockedTapLock: "Kilidlidir • Kilidə toxun",
    loopMax5s: "Dövrə (Maks 5s)",
    loopDuration: "Dövrə Müddəti",
    loopThisLine: "Bu Sətri Dövrəyə Al:",
    lyrics: "Mahnı sözləri",
    lyricsFileContentIsEmptyOr: "Söz faylının məzmunu boşdur və ya oxunmur.",
    lyricsFormatWarnings: "Söz Formatı Xəbərdarlıqları",
    manageTimeSettings: "Vaxt Parametrlərini İdarə Et",
    markDanmuAsSpoiler: "Danmu-nu Spoyler Kimi İşarələ",
    markdownNoteSaved: "Markdaun qeydi yadda saxlanıldı!",
    markedAsNotInterested: "Maraqlı Deyil kimi işarələndi",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder yazılışı bu brauzerdə dəstəklənmir.",
    minimizeToMiniplayer: "Miniplayer-ə Kiçilt",
    musicOst: "Musiqi / OST",
    newText: "Yeni",
    nextEpisode: "Növbəti bölüm",
    noCastDevicesFoundOnCurrent: "Cari şəbəkədə Yayım cihazı tapılmadı.",
    noClipsPublishedYet: "Hələ klip dərc edilməyib",
    noInstrumentalAudioTrackProvidedBy: "Yaradıcı tərəfindən instrumental audio treki təqdim edilməyib.",
    noLiveShortsRightNow: "İndi Canlı Şorts Yoxdur",
    noLyricsTrackYet: "Hələ söz treki yoxdur",
    noMessagesInTheWaitingRoom: "Gözləmə otağında hələ mesaj yoxdur. Yaradıcıya və digər izləyicilərə salam de!",
    noNativeCastReceiverAvailableIn: "Bu WebView-də yerli Yayım qəbuledicisi yoxdur.",
    noShortsFromFollowedChannelsYet: "İzlənilən Kanallardan Hələ Şorts Yoxdur",
    noSyncedLyricsHaveBeenAdded: "Bu videoya hələ sinxronlaşdırılmış sözlər əlavə edilməyib.",
    noValidTimestampedLyricLinesFound: "Bu trekdə etibarlı vaxt damğalı söz sətri tapılmadı.",
    noXRayCardsMatchYour: "Filtrinizə uyğun İks-Rey kartı yoxdur.",
    notInterested: "Maraqlı deyil",
    noteTheCreatorHasNotUploaded: "Qeyd: Yaradıcı bu video üçün hələ xüsusi instrumental audio treki yükləməyib.",
    nowShowing: "İNDİ GÖSTƏRİLİR",
    onlyTheVideoOwnerCanEdit: "Rəsmi İks-Rey kartlarını yalnız video sahibi redaktə edə bilər.",
    onlyTheVideoOwnerCanModerate: "İks-Rey kart təkliflərini yalnız video sahibi moderasiya edə bilər.",
    openAnyVideoAndPressThe: "İstənilən videonu açın və oxuducuda Klip düyməsinə basaraq 5–60 saniyəlik seqment kəsin.",
    openSourceVideo: "Mənbə Videonu Aç",
    original: "Orijinal",
    originalAudio: "Orijinal audio",
    originalAudio_2: "Orijinal Audio",
    originalBy: "Orijinalı ",
    originalVideo: "Orijinal Video",
    originalVideoResolutionStream: "Orijinal video keyfiyyət axını",
    ownerDisabledCapturesForThisVideo: "Sahib bu video üçün çəkilişləri söndürüb.",
    pauseVideo: "Videonu dayandır",
    pictureInPictureIsDisabledIn: "Şəkil-içi-Şəkil Oxutma Parametrlərində söndürülüb.",
    pictureInPictureUnavailable: "Şəkil-içi-Şəkil əlçatan deyil",
    playClipSegment: "Klip Seqmentini Oxut",
    playShort: "Şortu Oxut",
    playVideo: "Videonu oxut",
    playbackEnded: "Oxutma bitdi.",
    playbackFeedbackSubmitted: "Oxutma rəyi göndərildi!",
    playbackPosition: "Oxutma mövqeyi",
    playerSettings: "Oxuducu parametrləri",
    playingVideo: "Video oxudulur.",
    position: "Mövqe",
    premiereLive: "Premyera Canlı",
    premiereWaitingRoom: "PREMYERA GÖZLƏMƏ OTAĞI",
    preparingMedia: "Media hazırlanır...",
    quickShare: "Sürətli Paylaşım",
    readyToScanForRemotePlayback: "Uzaqdan Oxutma / xarici ekran üçün skan etməyə hazırdır.",
    recordedLoopOutputIsEmptyEnsure: "Yazılmış dövrə çıxışı boşdur. Videonun oxudulduğundan və CORS-u dəstəklədiyindən əmin olun.",
    reference: "İstinad",
    rejectedByVideoOwner: "Video sahibi tərəfindən rədd edildi.",
    releaseToMinimize: "Kiçiltmək üçün burax",
    resetLyricsOffset: "Söz fərqini sıfırla",
    resizeSignLanguageWindow: "Jest dili pəncərəsini ölçüləndir",
    restart: "Yenidən başlat",
    retakeFrame: "Kadrı Yenidən Çək",
    revealClip: "Klipi Göstər",
    revealVideo: "Videonu Göstər",
    sceneXRay: "Səhnə İks-Rey",
    scheduledPremiere: "Planlaşdırılmış premyera:",
    screenLockedTapLockToUnlock: "Ekran kilidlidir. Açmaq üçün kilidə toxunun.",
    screenshotFrame: "Ekran görüntüsü kadrı",
    screenshotQuickSharingIsActive: "Ekran Görüntüsünü Sürətli Paylaşma aktivdir",
    searchCharactersVoiceActorsMusicOr: "Personajlar, səs aktyorları, musiqi və ya maraqlı faktlar axtar...",
    searchClipTitleSourceVideoOr: "Klip başlığı, mənbə videosu və ya yaradıcı axtar...",
    searchClips: "Klipləri axtar",
    searchShorts: "Şorts axtar",
    searchTitleCreatorOrTag: "Başlıq, yaradıcı və ya #teq axtar...",
    segments: "Seqmentlər",
    selectAudioTrack: "Audio Treki Seç",
    selectLyricsTrack: "Söz treki seç",
    selectSubtitles: "Altyazıları Seç",
    send: "Göndər",
    sendComment: "Şərh göndər",
    sendFeedback: "Rəy göndər",
    sendShortsFeedback: "Şorts Rəyi Göndər",
    sent: "Göndərildi!",
    settingsMenu: "Parametrlər menyusu",
    shareClip: "Klipi paylaş",
    shortDescription: "Qısa Təsvir",
    shortNotFound: "Şort Tapılmadı",
    shortSubtitleOptionalEGCv: "Qısa altyazı (istəyə bağlı, məs. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Qısa İks-Rey kart təsviri tələb olunur.",
    shortsOptions: "Şorts seçimləri",
    shortsVideoOptions: "Şorts Video Seçimləri",
    showAllShorts: "Bütün Şortsu Göstər",
    showScreenUi: "Ekran İnterfeysini Göstər",
    showShort: "Şortu Göstər",
    showUi: "İnterfeysi Göstər",
    sign: "Jest",
    signInToBlock: "Bloklamaq üçün daxil ol",
    signInToFollow: "İzləmək üçün daxil ol",
    signInToLikeClips: "Klipləri bəyənmək üçün daxil ol.",
    signInToReact: "Reaksiya vermək üçün daxil ol",
    signInToReport: "Şikayət etmək üçün daxil ol",
    signInToSaveStoryChoices: "Hekayə seçimlərini saxlamaq üçün daxil ol.",
    signInToSendPremiereChat: "Premyera çatına yazmaq üçün daxil ol.",
    signInWithAnActiveAccount: "İks-Rey kartlarını idarə etmək üçün aktiv hesabla daxil olun.",
    signInWithAnActiveAccount_2: "İks-Rey kart təklifi göndərmək üçün aktiv hesabla daxil olun.",
    signLanguageInterpreter: "Jest Dili Tərcüməçisi",
    signLanguageWindowUseArrowKeys: "Jest dili pəncərəsi (daşımaq üçün ox düymələrindən istifadə edin)",
    skip: "Ötür",
    sleepModeActiveAutoPlayPaused: "Yuxu Rejimi aktivdir — avtomatik oxutma dayandırıldı.",
    sleepTimerFinishedPlaybackPaused: "Yuxu taymeri bitdi, oxutma dayandırıldı.",
    spoilerGuardActiveTapToReveal: "Spoyler Qoruyucusu aktivdir — göstərmək üçün videoya toxunun",
    spoilerGuardIsHidingThisShort: "Spoyler Qoruyucusu baxış təcrübənizi qorumaq üçün bu Şortu gizlədir.",
    spoilerHeavyVideo: "Spoilerlərlə Dolu Video",
    startS: "Başla (s)",
    startAndEndTimesMustBe: "Başlama və bitmə vaxtları mənfi olmayan rəqəmlər olmalıdır.",
    stopLoop: "Dövrəni Dayandır",
    style: "Üslub:",
    subOff: "Altyazı Söndürülüb",
    submitToModerationQueue: "Moderasiya Növbəsinə Göndər",
    submittingSuggestion: "Təklif Göndərilir...",
    subtitleFeedback: "Altyazı Rəyi",
    subtitleFeedbackSent: "Altyazı rəyi göndərildi!",
    subtitlesChanged: "Altyazılar dəyişdirildi.",
    subtitlesOff: "Altyazılar söndürülüb",
    suggestCard: "Kart Təklif Et",
    suggestXRayCardToCreator: "Yaradıcıya İks-Rey Kartı Təklif Et",
    switchToVideo: "Videoya Keç",
    switchedBackToOriginalVocals: "Orijinal vokala qayıdıldı",
    switchedToOriginalAudioText: "Orijinal audio və mətnə keçildi",
    syncAdjustment: "Sinxronlaşdırma Tənzimləməsi",
    syncedLyricsKaraoke: "Sinxronlaşdırılmış Sözlər və Karaoke",
    syncedLyricsKaraokeMode: "Sinxronlaşdırılmış Sözlər və Karaoke Rejimi",
    tapPlayToStartPlayback: "Oxutmanı başlatmaq üçün Oxut düyməsinə toxunun",
    tapToReveal: "Göstərmək üçün toxun",
    tapToRevealClip: "Klipi Göstərmək üçün Toxun",
    tapToRevealThisXRay: "Bu İks-Rey məlumatını göstərmək üçün toxun",
    theVideoOwnerDisabledFrameLoop: "Video sahibi bu video üçün kadr və dövrə çəkilişini söndürüb.",
    theaterMode: "Teatr Rejimi",
    thisSdhSubtitleTrackHasA: "Bu SDH altyazı trekində zədələnmiş və ya yanlış vaxt damğası formatı var.",
    thisVideoDoesNotHaveAny: "Bu videonun hələ heç bir altyazı dili treki yoxdur.",
    thisVideoIsMarkedAsSpoiler: "Bu video yaradıcısı tərəfindən spoylerlə dolu kimi işarələnib.",
    thisVideoOnlyProvidesOriginalAudio: "Bu video əlavə dublyaj audio trekləri olmadan yalnız orijinal audio təqdim edir.",
    thisWebviewDoesNotExposeNative: "Bu WebView yerli Uzaqdan Oxutma API-ni göstərmir. TV-də və ya xarici oxuducuda açmaq üçün aşağıdakı linki kopyalayın.",
    timeCapsuleCancelled: "Vaxt kapsulu ləğv edildi.",
    timeCapsuleScheduled: "Vaxt kapsulu planlaşdırıldı!",
    timeCapsuleUpdated: "Vaxt kapsulu yeniləndi.",
    toChat: "Çata",
    toggleSignLanguagePip: "Jest Dili PiP-ni Keçir",
    toggleSubtitles: "Altyazıları Keçir",
    translation: "Tərcümə",
    trending: "Trend",
    tryAgain: "Yenidən Cəhd Et",
    unavailable: "Əlçatan deyil",
    unlockScreen: "Ekranı Aç",
    unlockViaLevelOrCoinShop: "Səviyyə və ya Sikkə Mağazası ilə Aç",
    unlockWithPin: "PIN ilə Aç",
    unmute: "Səsi Aç",
    upNext: "Növbəti",
    uploaded: "Yükləndi",
    verifiedCreator: "Təsdiqlənmiş Yaradıcı",
    verifyPinExtend: "PIN-i Təsdiqlə və Uzat",
    videoEnded: "Video bitdi",
    videoFailedToLoadCheckConnection: "Video yüklənmədi. Bağlantını yoxlayın və ya yenidən yükləyin.",
    videoFramePreview: "Video kadr önizləməsi",
    videoIsNotReadyToCapture: "Video çəkilişə hazır deyil.",
    videoLoopSaved: "Video dövrəsi yadda saxlanıldı.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video dayandırıldı",
    videoPaused_2: "Video dayandırıldı.",
    videoPlaying: "Video oynayır",
    videoQuality: "Video keyfiyyəti",
    videoSceneXRay: "Video Səhnə İks-Rey",
    videoSourceDoesNotAllowCanvas: "Video mənbəyi canvas qeydinə icazə vermir (CORS).",
    videoSourceIsRestrictedByCors: "Video mənbəyi CORS ilə məhdudlaşdırılıb, ona görə kadr ixrac edilə bilməz.",
    viewOriginal: "Orijinalına Bax",
    viewReset: "Görünüş Sıfırlandı",
    vocalsOffInstrumental: "Vokal: Söndürülüb (İnstrumental)",
    voiceActor: "Səs Aktyoru",
    volume: "Səs",
    waitingRoomActive: "Gözləmə Otağı Aktivdir",
    watchFull: "Tam İzlə",
    watchLater: "Sonra izlə",
    watchOnKurotube: "KuroTubda İzlə",
    watchPartyRoom: "Birgə İzləmə Otağı",
    watching: "izləyir",
    webpCompact: "WebP (Yığcam)",
    willPauseAtEndOfEpisode: "Bölümün sonunda dayandırılacaq",
    writeAComment: "Şərh yazın...",
    writeALiveChatMessage: "Canlı çat mesajı yazın...",
    xRayCardSuggestionNotFound: "İks-Rey kart təklifi tapılmadı.",
    xRayCardSuggestionSentTo: "İks-Rey kart təklifi yaradıcı yoxlanış növbəsinə göndərildi.",
    xRayCardTitleIsRequired: "İks-Rey kart başlığı tələb olunur.",
    xRayCardTitleMustBe: "X-Ray kartının başlığı 80 simvoldan çox olmamalıdır.",
    xRayVideoInfo: "İks-Rey Video Məlumatı",
  },
  downloads: {
    allOfflineVideosRemoved: "Bütün oflayn videolar silindi",
    allOfflineVideosWereRemovedDownload: "Bütün oflayn videolar silindi. Sevimli videolarınızı mobil internetsiz izləmək üçün endirin.",
    deleteAllDownloadedVideos: "Bütün endirilmiş videolar silinsin?",
    downloadPausedBecauseDownloadOverWi: "Endirmə dayandırıldı, çünki mobil şəbəkədə \"Yalnız Wi-Fi üzərindən endir\" aktivdir.",
    downloaded: "Endirildi",
    downloads: "Endirmələr",
    fileSize: "Fayl Ölçüsü",
    formatCodec: "Format və Kodek",
    free: "Pulsuz",
    internalAppStorage: "Daxili Tətbiq Yaddaşı",
    loadingMoreDownloadedVideos: "Daha çox endirilmiş video yüklənir...",
    manage: "İdarə et",
    noDownloadedVideosYet: "Hələ Endirilmiş Video Yoxdur",
    noOfflineVideosToPlay: "Oxutmaq üçün oflayn video yoxdur",
    offlineDemoDownloadsRestored: "Oflayn demo yükləmələri bərpa edildi",
    offlineFileDetails: "Oflayn Fayl Detalları",
    offlineVideoOptions: "Oflayn video seçimləri",
    playAll: "Hamısını Oxut",
    playOfflineVideo: "Oflayn Video Oxut",
    playingOffline: "Oflayn oxudulur",
    removeFromOfflineStorage: "Oflayn Yaddaşdan Sil",
    restoreOfflineDemoCollection: "Oflayn Demo Kolleksiyasını Bərpa Et",
    smartRecommendedDownloads: "Ağıllı Tövsiyə Olunan Endirmələr",
    storage: "Yaddaş",
    targetQuality: "Hədəf Keyfiyyəti",
    title: "Başlıq",
    videosBelowCanBePlayedAnytime: "Aşağıdakı videolar internet bağlantısı və ya mobil internet olmadan istənilən vaxt oxudula bilər.",
    wiFiOnlyOn: "Yalnız Wi-Fi Aktivdir",
    yesDeleteAll: "Bəli, Hamısını Sil",
  },
  community: {
    attachment: "[Qoşma]",
    add: "+ Əlavə et",
    addWatchlist: "+ İzləmə Siyahısı Əlavə Et",
    msg_1Hour: "+1 Saat",
    msg_30Coins: "+30 Sikkə",
    msg_1TapFill: "1 Toxunuşla Doldur",
    msg_100Completed: "100% tamamlandı",
    msg_15Seconds: "15 saniyə",
    msg_2DaysAgo: "2 gün əvvəl",
    msg_25VotingOptions: "2–5 səsvermə seçimi",
    msg_30Seconds: "30 saniyə",
    msg_5DaysAgo: "5 gün əvvəl",
    msg_5Seconds: "5 saniyə",
    msg_60Seconds: "60 saniyə",
    accept: "Qəbul et",
    acceptRequest: "Sorğunu qəbul et",
    accountIsRestricted: "Hesab məhdudlaşdırılıb.",
    activeTitles: "Aktiv Başlıqlar",
    addAShortNoteOptional: "Qısa qeyd əlavə edin (istəyə bağlı)...",
    addChannels: "Kanallar Əlavə Et",
    addPoll: "Sorğu əlavə et",
    addToCategory: "Kateqoriyaya əlavə et",
    addToPlaylist: "Pleylistə Əlavə Et",
    addYourQuoteComment: "Sitat şərhinizi əlavə edin...",
    addedToWatchLater: "Sonra İzləyə əlavə edildi",
    airing: "EFİRDƏDİR",
    airingNow: "İndi Efirdədir",
    allHours: "Bütün Saatlar",
    allSubscriptions: "Bütün abunəliklər",
    allowFollowersToParticipateBySending: "İzləyicilərin yazı və cavab göndərərək iştirakına icazə ver",
    allowFollowersToSubmitPostsIn: "İzləyicilərin Yazılar sekmesinde yazı göndərməsinə icazə ver",
    analytics: "Analitika",
    animatedGifBannerUploaded: "Animasiyalı GIF banner yükləndi!",
    animationAndSeriesCollectionsCuratedBy: "Yaradıcı tərəfindən seçilmiş animasiya və seriya kolleksiyaları.",
    animeSeries: "Anime / Seriya",
    animeFanClubsCuratedTopicsChat: "Anime fan klubları, seçilmiş mövzular, çat otaqları və birgə izləmə tədbirləri.",
    appearanceIdentityStudioLinks: "Görünüş, kimlik və studiya linkləri",
    approved50Exp: "Təsdiqləndi (+50 EXP)",
    archiveChat: "Çatı arxivlə",
    attachImage: "Şəkil əlavə et",
    attachKurotubeVideo: "KuroTub videosu əlavə et",
    attachPhoto: "Foto əlavə et",
    attachVideo: "Video əlavə et",
    attachedVideo: "Əlavə edilmiş video",
    attachment_2: "Qoşma",
    audioDubbing: "Audio Dublyaj",
    autoPublish: "Avtomatik dərc",
    autoPublishSchedule: "Avtomatik Dərc Cədvəli",
    automaticallySyncedForEveryVideoAnd: "İzlədiyiniz hər video və Şort üçün avtomatik sinxronlaşdırılır.",
    avatarUpdated: "Avatar yeniləndi!",
    backToCircleDirectory: "Dairə Kataloquna qayıt",
    backToMessagesList: "Mesaj siyahısına qayıt",
    backToProfileMenu: "Profil Menyusuna qayıt",
    backToSeriesHub: "Seriya Mərkəzinə qayıt",
    backToToday: "Bu Günə Qayıt",
    banFromCircle: "Dairədən Qadağan Et",
    bannedMembers: "Qadağan Edilmiş Üzvlər",
    bannerSafeArea: "Banner Təhlükəsiz Sahəsi",
    beFriendlyRespectFellowMembersNo: "Mehriban olun və digər üzvlərə hörmət edin\nTeqsiz spoylerlər yoxdur",
    beFriendlyAndRespectFellowMembers: "Mehriban olun və digər üzvlərə hörmət edin.",
    blockUser: "İstifadəçini blokla",
    bookmarkFavoriteTimestamp: "Sevimli vaxt damğasını əlfəcinlə",
    bookmarkMomentStartSec: "An Əlfəcini Başlanğıcı (san)",
    braveSoulGoForgeThoseTrending: "Cəsur ruh! Get trend şərhləri yarat!",
    broadcasts: "yayımlar",
    byPopularity: "Populyarlığa görə",
    calendar: "Təqvim",
    cannotSanctionTheCircleOwner: "Dairə sahibinə sanksiya tətbiq etmək olmaz.",
    cannotSendMessageDueToAn: "Aktiv blok səbəbilə mesaj göndərmək mümkün deyil.",
    cannotStartAConversationBecauseOne: "Bir tərəf digərini blokladığı üçün söhbət başlamaq mümkün deyil.",
    canvasIsUnavailableInNonBrowser: "Canvas brauzer olmayan mühitdə əlçatan deyil.",
    capsuleTimezone: "Kapsul saat qurşağı",
    categories: "Kateqoriyalar",
    categoriesMenu: "Kateqoriyalar menyusu",
    categoriesOfChannels: "Kanal kateqoriyaları",
    categorizeThisChannelForEasierAccess: "Asan giriş üçün bu kanalı kateqoriyalaşdırın",
    categoryDeleted: "Kateqoriya silindi.",
    categoryFilter: "Kateqoriya filtri:",
    categoryNameCannotBeEmpty: "Kateqoriya adı boş ola bilməz.",
    categoryOptions: "Kateqoriya seçimləri",
    categoryTitle: "Kateqoriya başlığı...",
    categoryUpdated: "Kateqoriya yeniləndi!",
    ch: "kan",
    changeBanner: "Banneri Dəyiş",
    changeWatchlistStatus: "İzləmə siyahısı statusunu dəyiş",
    channelBannerUpdated: "Kanal banneri yeniləndi!",
    channelBio: "Kanal Bio",
    channelBioMax3000Words: "Kanal bio maks. 3000 söz",
    channelCategoriesUpdated: "Kanal kateqoriyaları yeniləndi!",
    channelClub: "Kanal Klubu",
    channelCommunityLinkCopiedToClipboard: "Kanal icma linki buferə kopyalandı!",
    channelDisplayName: "Kanal göstərmə adı",
    channelIdentity: "Kanal Kimliyi",
    channelLinkCopiedToClipboard: "Kanal linki buferə kopyalandı!",
    channelName: "Kanal Adı",
    channelNameCannotBeEmpty: "Kanal adı boş ola bilməz",
    channelNotFound: "Kanal Tapılmadı",
    channelSavedToCategory: "Kanal kateqoriyaya yadda saxlanıldı!",
    channelUrl: "Kanal URL-i",
    channels: "kanallar",
    channelsSelected: "kanal seçildi",
    channelsYouFollowAreHiddenFrom: "İzlədiyiniz kanallar ziyarətçilərdən gizlidir",
    chatAttachment: "Çat qoşması",
    chatRoomIsQuietSayHello: "Çat otağı sakitdir. Üzvlərə salam deyin!",
    chatRoomModerationRules: "Çat Otağı Moderasiyası və Qaydaları",
    chatRooms: "Çat Otaqları",
    choosePhotoFromDevice: "Cihazdan foto seç",
    chooseVideoToSend: "Göndərmək üçün Video Seç",
    circleBanRemoved: "Dairə qadağası silindi.",
    circleCategory: "Dairə Kateqoriyası",
    circleInviteCode: "Dairə Dəvət Kodu",
    circleModerationSettingsSaved: "Dairə moderasiya parametrləri yadda saxlanıldı!",
    circleName: "Dairə Adı",
    circleNameIsRequired: "Dairə adı tələb olunur.",
    circleNotFound: "Dairə tapılmadı.",
    circleOwnerCannotLeaveBeforeDeleting: "Dairə sahibi silməzdən və ya sahibliyi ötürməzdən əvvəl çıxa bilməz.",
    circleRules: "Dairə Qaydaları",
    circleRules1PerLine: "Dairə Qaydaları (hər sətirdə 1)",
    circlesCommunities: "Dairələr və İcmalar",
    claimEpisodeTranslationOrVoiceDubbing: "Bölüm tərcüməsi və ya səsli dublyaj tapşırıqlarını götürün, trekinizi yükləyin və yaradıcı təsdiqindən sonra gildiya mükafatları qazanın.",
    claimedBy: "Götürən",
    classicBroadcastAlmanac: "Klassik Yayım Almanaxı",
    clipsMoments: "Kliplər və Anlar",
    closeComposer: "Yazıçı bağla",
    closeForm: "Formu bağla",
    closeImage: "Şəkli bağla",
    closeOptions: "Seçimləri bağla",
    closePreview: "Önizləməni bağla",
    collapseReplies: "Cavabları yığcamlaşdır",
    collectionOfVideosYouHaveLiked: "Bəyəndiyiniz videoların kolleksiyası.",
    commentCannotBeEmpty: "Şərh boş ola bilməz.",
    commentOptions: "Şərh seçimləri",
    commentsDanmaku: "Şərhlər / Uçan şərh",
    commentsAreTurnedOffByThe: "Bu video üçün şərhlər yaradıcı tərəfindən söndürülüb.",
    communityRequested: "İcma istədi",
    communityScoreDistribution: "İcma Xal Paylanması",
    communitySettings: "İcma parametrləri",
    completed: "Tamamlandı",
    connectedLinks: "Bağlı Linklər",
    contextNoteOrTranslationStyle: "Kontekst qeydi və ya tərcümə üslubu...",
    contributionNotFound: "Töhfə tapılmadı.",
    contributionsAreDisabledByTheVideo: "Töhfələr video sahibi tərəfindən söndürülüb.",
    conversationArchived: "Söhbət arxivləndi.",
    conversationNotFound: "Söhbət tapılmadı.",
    conversations: "Söhbətlər",
    copyInviteCode: "Dəvət kodunu kopyala",
    create: "Yarat",
    createCategory: "Kateqoriya yarat",
    createCircle: "Dairə Yarat",
    createGroup: "Qrup Yarat",
    createGroupChat: "Qrup Çatı Yarat",
    createGroupChatMax50: "Qrup Çatı Yarat (Maks 50)",
    createNewChatRoom: "Yeni Çat Otağı Yarat",
    createNewCommunityCircle: "Yeni İcma Dairəsi Yarat",
    createNewPlaylist: "Yeni pleylist yarat",
    createPoll: "Sorğu yarat",
    createPoll_2: "Sorğu Yarat",
    createPost: "Yazı yarat",
    createTrackQuest: "Trek Tapşırığı Yarat",
    createYourFirstCircleForAnime: "Anime, müzakirə mövzuları və ya kanal fan klubları üçün ilk Dairənizi yaradın!",
    creatorViewerOnKurotube: "KuroTubda yaradıcı və izləyici.",
    creatorLiveStreamsWillAppearHere: "Yaradıcı canlı yayımları burada avtomatik görünəcək.",
    creatorQuickTemplates: "Yaradıcı Sürətli Şablonları",
    curatedMultiSeasonEpisodesAutoTracked: "Seçilmiş çoxmövsümlü bölümlər, avtomatik izlənilən irəliləyiş və izləmə siyahısı idarəetməsi.",
    curatedVideoAndAnimationCreatorOn: "KuroTubda seçilmiş video və animasiya yaradıcısı.",
    daytime: "Gündüz",
    decline: "Rədd et",
    declineRequest: "Sorğunu rədd et",
    deleteCategory: "Kateqoriyanı sil",
    deleteComment: "Şərhi sil",
    deleteMessage: "Mesajı sil",
    deletePost: "Yazını Sil",
    demoteToMember: "Üzvə endir",
    describeTheFocusOfThisCircle: "Bu dairənin fokusunu təsvir edin...",
    directMessages: "Birbaşa Mesajlar",
    discoverSeries: "Seriyaları Kəşf Et",
    discussion: "Müzakirə",
    discussionPosted: "Müzakirə göndərildi!",
    dislikeComment: "Şərhi bəyənmə",
    dismissCard: "Kartı bağla",
    doesNotMeetSyncOrAudio: "Hələ sinxronlaşdırma və ya audio keyfiyyət standartlarına cavab vermir.",
    downloadPausedBecauseDownloadOverWi: "Endirmə dayandırıldı, çünki mobil şəbəkədə \"Yalnız Wi-Fi üzərindən endir\" aktivdir.",
    downloadPausedBecauseDownloadOverWi_2: "Endirmə dayandırıldı, çünki mobil şəbəkədə \"Yalnız Wi-Fi üzərindən endir\" rejimi aktivdir.",
    downloadPngMemoryCard: "PNG yaddaş kartını yüklə",
    downloadVideoSaveOffline: "Videonu Endir (Oflayn Yadda Saxla)",
    dropped: "Dayandırıldı",
    dubbingAudioFormatMustBeMp3: "Dublyaj audio formatı .mp3, .wav, .ogg, .webm, .m4a və ya .mp4 olmalıdır.",
    dynamicPost: "Dinamik Yazı",
    earlier: "Əvvəl",
    editCategory: "Kateqoriyanı redaktə et",
    editCategory_2: "Kateqoriyanı Redaktə Et",
    editChannel: "Kanalı Redaktə Et",
    editMessage: "Mesajı redaktə et",
    editPost: "Yazını redaktə et",
    editPost_2: "Yazını Redaktə Et",
    editTimeCapsule: "Vaxt Kapsulunu Redaktə Et",
    edited: "redaktə edildi",
    editingMessage: "Mesaj redaktə edilir...",
    emojiReaction: "Emoji reaksiyası",
    enterACircleInviteCode: "Dairə dəvət kodunu daxil edin.",
    episodeTitleAndReferenceVideoAre: "Bölüm başlığı və istinad videosu tələb olunur.",
    episodes: "bölümlər",
    episodesWatched: "izlənilən bölümlər",
    eventNotFound: "Tədbir tapılmadı.",
    eventTitle: "Tədbir Başlığı",
    exampleMangaSpoilers: "nümunə: manga-spoylerlər",
    exampleMechaAnimeFanClub: "Nümunə: Mexa Anime Fan Klubu",
    exampleSpecialEpisodeWatchParty: "Nümunə: Xüsusi Bölüm Birgə İzləmə",
    exploreCircles: "Dairələri Kəşf Et",
    exploreVideos: "Videoları Kəşf Et",
    failedToCreateCircle: "Dairə yaradılmadı.",
    failedToCreateEvent: "Tədbir yaradılmadı.",
    failedToCreateGroup: "Qrup yaradılmadı.",
    failedToCreateQuestRequest: "Tapşırıq sorğusu yaradılmadı.",
    failedToCreateRoom: "Otaq yaradılmadı.",
    failedToExportMemoryCard: "Xatirə kartı ixrac edilmədi.",
    failedToGenerateMemoryPng: "Xatirə PNG-i yaradılmadı.",
    failedToImportPlaylistsJson: "Pleylistlər JSON-u idxal edilmədi.",
    failedToInitialize2dCanvasContext: "2D Canvas konteksti işə salınmadı.",
    failedToPostSeriesDiscussion: "Seriya müzakirəsi göndərilmədi.",
    failedToProcessAvatar: "Avatar emal edilmədi: ",
    failedToProcessBanner: "Banner emal edilmədi: ",
    failedToProcessQuestClaim: "Tapşırıq götürmə emal edilmədi.",
    failedToQuoteRepost: "Sitatla yenidən paylaşma uğursuz oldu.",
    failedToRenderMemoryCardPreview: "Xatirə kartı önizləməsi göstərilmədi.",
    failedToRepost: "Yenidən paylaşılmadı.",
    failedToSavePost: "Yazı yadda saxlanılmadı.",
    failedToSaveProfile: "Profili yadda saxlamaq mümkün olmadı",
    failedToSaveSettings: "Parametrlər yadda saxlanılmadı.",
    failedToSendChatRoomMessage: "Çat otağı mesajı göndərilmədi.",
    failedToSendComment: "Şərh göndərilmədi.",
    failedToSendMessage: "Mesaj göndərilmədi.",
    failedToSendToThisUser: "Bu istifadəçiyə göndərilmədi.",
    failedToShareVideoToChat: "Videonu çata paylaşmaq mümkün olmadı.",
    failedToUnfollow: "İzləmədən çıxarılmadı",
    failedToUpdateFollowStatus: "İzləmə statusu yenilənmədi",
    failedToUpdateMembership: "Üzvlük yenilənmədi.",
    failedToUpdateWatchlist: "İzləmə siyahısı yenilənmədi.",
    fanForum: "Fan Forumu",
    fanForumOpenFollowersCanAlso: "Fan Forumu Açıqdır — izləyicilər də yazı yarada bilər.",
    featuredAnimatedSeriesOnKurotube: "KuroTubda seçilmiş animasiya seriyası.",
    featuredPostPinnedToTop: "Seçilmiş yazı yuxarıya bərkidildi",
    flashbackOfWatchedVideosMomentClips: "Əvvəlki illərdən izlənilən videolar, an klipləri və nişanların xatirəsi",
    followAtLeast1SeriesFirst: "Təqviminizə cədvəlləri ixrac etmək üçün əvvəlcə ən azı 1 seriyanı izləyin (.ics).",
    followCreatorsFirstToAddThem: "Onları kateqoriyaya əlavə etmək üçün əvvəlcə yaradıcıları izləyin.",
    followThisChannel: "bu kanalı izlə",
    followYourFavoriteCreatorsBelowSo: "Sevimli yaradıcılarınızı aşağıda izləyin ki, onlar abunəlik siyahınızda və kateqoriyalarda görünsün.",
    followedChannelsHaveNoVideoUploads: "İzlənilən kanallarda hələ video yükləməsi yoxdur.",
    followerDiscussionForum: "İzləyici Müzakirə Forumu",
    followerPostsEnabled: "İzləyici yazıları aktivdir",
    followersFollowingListIsPrivatePer: "İzləyici və izlənilən siyahısı məxfilik parametrlərinə görə məxfidir.",
    followingSeries: "Seriya izlənilir!",
    fullSchedule: "Tam Cədvəl",
    gallery: "Qalereya",
    generalTopic: "Ümumi Mövzu",
    generateNewCode: "Yeni kod yarat",
    group: "Qrup",
    groupChat: "Qrup Çatı",
    groupChatNameIsRequired: "Qrup çat adı tələb olunur.",
    groupChatName: "Qrup çat adı...",
    groupChatsSupportUpTo50: "Qrup çatları 50-ə qədər üzvü dəstəkləyir.",
    haveAnInviteCodeEnterCode: "Dəvət kodunuz var? Kodu daxil edin...",
    hideFollowingList: "İzləmə Siyahısını Gizlət",
    hideSceneStrip: "Səhnə Zolağını Gizlət",
    hideSpoilers: "Spoylerləri Gizlət",
    highQualityAnimationMusicVideoAnd: "Yüksək keyfiyyətli animasiya, musiqi videosu və müstəqil sənədli film kanalı.",
    history: "Tarixçə",
    historyOptions: "Tarixçə seçimləri",
    image: "Şəkil",
    imagePreview: "Şəkil önizləməsi",
    importJson: "JSON İdxal Et",
    inProgress: "Davam edir",
    incognitoModeIsActiveCurrentWatches: "İnkoqnito Rejimi aktivdir: cari izləmələr və Şəxsi Seyf elementləri heç vaxt Xatirələrə əlavə edilmir.",
    incomingMessageRequests: "Gələn Mesaj Sorğuları",
    independentCreativeChannelOnKurotubeShowcasing: "Orijinal animasiya, Cey-pop musiqi videoları, pərdəarxası sənədli filmlər və eksklüziv vizual işlər təqdim edən KuroTubda müstəqil yaradıcı kanal.",
    interactionVisibility: "Qarşılıqlı Əlaqə və Görünürlük",
    invalidChatRoomName: "Yanlış çat otağı adı.",
    invalidReleaseTime: "Yanlış buraxılış vaxtı.",
    invalidSeasonForThisSeries: "Bu seriya üçün yanlış mövsüm.",
    inviteCodeIsInvalidOrExpired: "Dəvət kodu yanlışdır və ya müddəti keçib.",
    inviteCodeUpdated: "Dəvət kodu yeniləndi.",
    isNotSomeoneYouFollowAccept: "izlədiyiniz biri deyil. Mesaj sorğusunu qəbul edirsiniz?",
    isTyping: "yazır...",
    join: "Qoşul",
    joinRequestSentToModerators: "Qoşulma sorğusu moderatorlara göndərildi!",
    joinRequests: "Qoşulma Sorğuları",
    joinRoom: "Otağa Qoşul",
    joinThisCircleFirstToSend: "Mesaj göndərmək üçün əvvəlcə bu Dairəyə qoşulun.",
    joinedOnOct142025: "14 Okt 2025-də qoşuldu",
    k: "K",
    kickMember: "Üzvü çıxar",
    kidsProfileName: "Uşaq profili adı...",
    kurotubeStickers: "KuroTub Stikerləri",
    kurotubeUser: "KuroTub İstifadəçisi",
    languageAndSubtitleSupportIsAvailable: "Dil və altyazı dəstəyi İndoneziya, İngilis (ABŞ), İngilis (Böyük Britaniya), Yapon, Koreya, Mandarin, İspan, Fransız, Alman, Portuqal, Ərəb, Tay, Vyetnam və Rus dillərində mövcuddur.",
    languageAndTrackLabelAreRequired: "Dil və trek etiketi tələb olunur.",
    languageCodeIsRequired: "Dil kodu tələb olunur.",
    latest: "Ən Son",
    latestAnimation: "Ən Son Animasiya",
    levelTier: "Səviyyə Mərhələsi",
    library: "Kitabxana",
    liked: "Bəyənildi",
    likedClip: "Bəyənilən Klip",
    likedVideos: "Bəyənilən videolar",
    likedVideos_2: "Bəyənilən Videolar",
    linkCopied: "Keçid kopyalandı!",
    linkVideo: "Videonu bağla",
    links: "Linklər",
    loadingChannel: "Kanal yüklənir...",
    loadingCircle: "Dairə yüklənir...",
    loadingCircles: "Dairələr yüklənir...",
    loadingComments: "Şərhlər yüklənir...",
    loadingMemoriesArchive: "Xatirələr arxivi yüklənir...",
    loadingQuestBoard: "Tapşırıq lövhəsi yüklənir...",
    loadingSchedule: "Cədvəl yüklənir...",
    loadingSeries: "Seriya yüklənir...",
    m: "M",
    managePlaylistsInStudio: "Pleylistləri Studiyada İdarə Et",
    markAsSpoiler: "Spoyler kimi işarələ",
    markCommentAsSpoiler: "Şərhi spoyler kimi işarələ",
    markWatched: "İzlənildi kimi işarələ",
    maximum9ImagesPerPost: "Hər yazıda maks. 9 şəkil.",
    maximumGifFileSizeIs15: "Maksimum GIF fayl ölçüsü 15 MB-dir",
    member: "Üzv",
    memberBannedFromCircle: "Üzv Dairədən qadağan edildi.",
    memberKicked: "Üzv çıxarıldı.",
    members: "Üzvlər",
    membersList: "Üzvlər Siyahısı",
    memoriesCategoryFilter: "Xatirələr kateqoriya filtri",
    memoriesTimezone: "Xatirələr saat qurşağı",
    memoryCardIsReadyToShare: "Xatirə kartı paylaşmağa hazırdır!",
    memoryCardSharingCancelled: "Xatirə kartı paylaşımı ləğv edildi.",
    message: "Mesaj",
    messageFilteredSmartFilterBlockedWords: "Mesaj filtrələndi (Ağıllı Filtr / Bloklanmış Sözlər) — Göstərmək üçün toxun",
    messageRequestAccepted: "Mesaj sorğusu qəbul edildi!",
    messageRequestDeclined: "Mesaj sorğusu rədd edildi.",
    messageUpdated: "Mesaj yeniləndi.",
    more: "daha",
    moreInfo: "Daha Ətraflı",
    moreOptions: "Daha çox seçim",
    mostRelevant: "Ən uyğun",
    mostVideos: "Ən çox video",
    mostViewed: "Ən çox izlənilən",
    music: "Musiqi",
    muteChatNotifications: "Çat bildirişlərini səssizə al",
    muteRemoved: "Səssiz rejim silindi.",
    muteUser: "İstifadəçini Səssizə Al",
    myCircles: "Dairələrim",
    myClip: "Klipim",
    mySubmissions: "Göndərişlərim",
    new1On1Chat: "Yeni 1-ə-1 çat",
    newCategory: "Yeni kateqoriya",
    newCategory_2: "Yeni Kateqoriya",
    newCategoryCreated: "Yeni kateqoriya yaradıldı!",
    newPlaylist: "Yeni Pleylist",
    newPost: "Yeni Yazı",
    newRoom: "Yeni Otaq",
    newestReleases: "Ən yeni buraxılışlar",
    next: "Növbəti",
    nextDate: "Növbəti tarix",
    nextDay: "Növbəti gün",
    nextMonth: "Növbəti ay",
    next_2: "Növbəti:",
    night: "Gecə",
    noCategoriesYetTapNewCategory: "Hələ kateqoriya yoxdur. Yaratmaq üçün \"+ Yeni kateqoriya\" düyməsinə toxunun.",
    noChannelCategoriesYet: "Hələ kanal kateqoriyası yoxdur.",
    noChannelsInThisCategoryYet: "Bu kateqoriyada hələ kanal yoxdur.",
    noCirclesFoundYet: "Hələ Dairə tapılmadı",
    noCommentsYetBeTheFirst: "Hələ şərh yoxdur. İlk şərh yazan siz olun!",
    noCommentsYetBeTheFirst_2: "Hələ şərh yoxdur. İlk siz olun!",
    noConversationsInThisTabYet: "Bu nişanda hələ söhbət yoxdur.",
    noDiscussionsYet: "Hələ müzakirə yoxdur.",
    noEpisodesAddedToThisSeason: "Bu mövsümə hələ bölüm əlavə edilməyib.",
    noFollowedChannelsYet: "Hələ İzlənilən Kanal Yoxdur",
    noHistoryMatchesYourFilters: "Filtrlərinizə uyğun tarixçə yoxdur.",
    noLiveStreamsRightNow: "İndi Canlı Yayım Yoxdur",
    noMatchingCategories: "Uyğun kateqoriya yoxdur.",
    noMatchingSeriesFound: "Uyğun seriya tapılmadı.",
    noMessagesYet: "Hələ mesaj yoxdur",
    noMessagesYetStartAConversation: "Hələ mesaj yoxdur. Söhbət başlayın və ya sevimli videonuzu paylaşın!",
    noPostsInThisCategoryYet: "Bu kateqoriyada hələ yazı yoxdur.",
    noPostsInThisCircleYet: "Bu Dairədə hələ yazı yoxdur.",
    noRequestsMatchingThisFilter: "Bu filtrə uyğun sorğu yoxdur.",
    noScheduledEpisodesMatchThisFilter: "Bu filtrə uyğun planlaşdırılmış bölüm yoxdur.",
    noSpamHarmfulLinksOrUnmarked: "Spam, zərərli linklər və ya işarələnməmiş spoylerlər yoxdur.",
    noVideos: "Video Yoxdur",
    noVideosInThisCollectionYet: "Bu kolleksiyada hələ video yoxdur.",
    noVideosToPlay: "Oxutmaq üçün video yoxdur",
    noWatchActivityYet: "Hələ izləmə fəaliyyəti yoxdur.",
    noWatchPartyEventsScheduledYet: "Hələ Birgə İzləmə tədbiri planlaşdırılmayıb.",
    noWatchlistItemsInThisStatus: "Bu statusda izləmə siyahısı elementi yoxdur.",
    none: "Heç biri",
    notAuthorizedToDeleteThisMessage: "Bu mesajı silməyə icazəniz yoxdur.",
    notAuthorizedToEditThisPost: "Bu yazını redaktə etmək icazən yoxdur.",
    notificationPreferenceUpdated: "Bildiriş seçimi yeniləndi.",
    off0s: "Söndürülüb (0s)",
    offAir: "Yayımdan Kənar",
    oldestReleases: "Ən köhnə buraxılışlar",
    onKurotube: "KuroTubda",
    onAir: "Məzmun və ya Redaktə və Treklər nişanında istənilən videonu açın, sonra Görünürlüyü Planlaşdırılmış / Premyera olaraq təyin edin.",
    ongoing: "Davam edir",
    onlyCreatorsOrAdminsCanManage: "Seriyaları yalnız yaradıcılar və ya adminlər idarə edə bilər.",
    onlyTheCircleOwnerCanChange: "Moderator rollarını yalnız Dairə sahibi dəyişə bilər.",
    onlyTheCircleOwnerOrModerators: "Bu əməliyyatı yalnız Dairə sahibi və ya moderatorlar yerinə yetirə bilər.",
    onlyTheClaimerOrAnAdmin: "Bu götürməni yalnız götürən və ya admin buraxa bilər.",
    onlyTheVideoOwnerCanChange: "Töhfə icazələrini yalnız video sahibi dəyişə bilər.",
    onlyTheVideoOwnerOrAn: "Bu töhfəni yalnız video sahibi və ya admin təsdiqləyə/rədd edə bilər.",
    openHistory: "Tarixçəni Aç",
    openVideoDetails: "Video Detallarını Aç",
    originalPostNotFound: "Orijinal yazı tapılmadı.",
    pauseHistory: "Tarixçəni Dayandır",
    pendingApproval: "Təsdiq Gözləyir",
    personalized: "Fərdiləşdirilmiş",
    photo: "Foto",
    photoGallery: "Foto Qalereyası",
    pin: "Bərkit",
    pinChat: "Çatı bərkit",
    pinPost: "Yazını bərkit",
    planToWatch: "İzləməyi Planlaşdır",
    playAll: "Hamısını oxut",
    playInShorts: "Şortsda Oxut",
    playNow: "İndi oynat",
    playlistMenu: "Pleylist menyusu",
    playlistName: "Pleylist adı...",
    playlistOptions: "Pleylist seçimləri",
    playlistTitle: "Pleylist Başlığı",
    playlistsExportedToJson: "Pleylistlər JSON-a ixrac edildi!",
    pleaseSignInFirstToSave: "İzləmə siyahısına yadda saxlamaq üçün əvvəlcə daxil olun.",
    pleaseSignInFirstToSubmit: "Töhfə göndərmək üçün əvvəlcə daxil olun.",
    pleaseSignInFirst: "Əvvəlcə daxil olun.",
    pleaseSignInToFollowThis: "Bu seriyanı izləmək üçün daxil olun.",
    pleaseSignInToMarkEpisodes: "Bölümləri işarələmək üçün daxil olun.",
    pleaseSignInToSubmitA: "Qiymət göndərmək üçün daxil olun.",
    pollNotFound: "Sorğu tapılmadı.",
    postContainsSpoilers: "Yazıda Spoiler Var",
    postContentCannotBeEmpty: "Yazı məzmunu boş ola bilməz.",
    postDeleted: "Yazı silindi.",
    postLinkCopiedToClipboard: "Yazı linki buferə kopyalandı",
    postLinkCopied: "Yazı linki kopyalandı!",
    postNewQuest: "Yeni Tapşırıq Göndər",
    postNotFound: "Yazı tapılmadı.",
    postOptions: "Yazı seçimləri",
    postPinnedToTopOfFeed: "Yazı lentin yuxarısına bərkidildi",
    postPinned: "Yazı bərkidildi.",
    postScheduledForAutomaticPublishing: "Yazı avtomatik dərc üçün planlaşdırıldı.",
    postUpdated: "Yazı yeniləndi.",
    posting: "Göndərilir...",
    posts: "Yazılar",
    prev: "Əvvəlki",
    previousDate: "Əvvəlki tarix",
    previousDay: "Əvvəlki gün",
    previousMonth: "Əvvəlki ay",
    privateApprovalCode: "Şəxsi (Təsdiq / Kod)",
    privateFollowingList: "Şəxsi İzləmə Siyahısı",
    privateVideos: "Şəxsi videolar",
    profileAndChannelUpdated: "Profil və kanal yeniləndi!",
    publicInstantJoin: "İctimai (Ani Qoşulma)",
    publicOpenForum: "İctimai • Açıq Forum",
    publicVideos: "İctimai videolar",
    publish: "Dərc et",
    publishEvent: "Tədbiri Dərc Et",
    publishFailed: "Dərc Uğursuz Oldu",
    publishRequest: "Dərc Sorğusu",
    questBoard: "Tapşırıq Lövhəsi",
    questClaimReleased: "Tapşırıq götürmə buraxıldı.",
    questClaimedSubmitYourTrack: "Tapşırıq götürüldü! Trekinizi göndərin.",
    questRequestPublished: "Tapşırıq sorğusu dərc edildi!",
    quoteRepostPublished: "Sitatla yenidən paylaşma dərc edildi!",
    ratingScoreMustBeBetween1: "Yüklə/Yadda Saxla zamanı saxlanmağa hazırdır",
    ratings: "qiymətlər",
    recentConversations: "Son Söhbətlər",
    recentlyAdded: "Yaxınlarda əlavə edildi",
    recentlyFollowed: "Yaxınlarda izlənildi",
    recentlySubscribed: "Yaxınlarda abunə olundu",
    referenceVideoNotFoundInDatabase: "İstinad videosu verilənlər bazasında tapılmadı.",
    refreshMemories: "Xatirələri Yenilə",
    rejectionNote: "Rədd qeydi:",
    relatedZone: "Əlaqəli Zona",
    releaseCalendar: "Buraxılış Təqvimi",
    releaseScheduleNotFound: "Buraxılış cədvəli tapılmadı.",
    release: "Buraxılış:",
    released: "Buraxıldı",
    remind: "Xatırlat",
    remindMe: "Mənə Xatırlat",
    reminded: "Xatırladıldı",
    reminderEnabledYouWillBeNotified: "Xatırlatma aktivdir! Buraxılanda sizə bildiriləcək.",
    reminderRemoved: "Xatırlatma silindi.",
    reminderTurnedOff: "Xatırlatma söndürüldü.",
    removeAttachedVideo: "Əlavə edilmiş videonu sil",
    removeFromHistory: "Tarixçədən sil",
    removeFromHistory_2: "Tarixçədən Sil",
    removeLink: "Linki sil",
    removeNewImage: "Yeni şəkli sil",
    removeOption: "Seçimi sil",
    removedFromWatchHistory: "İzləmə tarixçəsindən silindi",
    removedFromWatchLater: "Sonra İzlədən silindi",
    reply: "Cavab",
    replyAdded: "Cavab əlavə edildi",
    replyToMessage: "Mesaja cavab ver",
    replyingTo: "Cavab verilir",
    reportCircle: "Dairəni Şikayət Et",
    reportMessage: "Mesajı şikayət et",
    reportPost: "Yazını Şikayət Et",
    repost: "Yenidən paylaş",
    repostPreview: "Yenidən paylaşma önizləməsi",
    repostedToFeed: "Lentə yenidən paylaşıldı!",
    requestDeclined: "Sorğu rədd edildi.",
    requestNotFound: "Sorğu tapılmadı.",
    requestToJoin: "Qoşulma Sorğusu",
    resetDraft: "Qaralamanı sıfırla",
    resetDraft_2: "Qaralamanı Sıfırla",
    resumeHistory: "Tarixçəni Davam Etdir",
    rsvpCancelled: "RSVP ləğv edildi.",
    rules1PerLine: "Qaydalar (hər sətirdə 1)",
    saveChanges: "Dəyişiklikləri Yadda Saxla",
    saveChannelToCategory: "Kanalı kateqoriyaya yadda saxla",
    saveChannelTo: "Kanalı yadda saxla...",
    saveToWatchLater: "Sonra İzləyə Yadda Saxla",
    savedOffline: "Oflayn yadda saxlanıldı",
    savedPlaylistsArePrivate: "Yadda Saxlanılmış Pleylistlər Məxfidir",
    savedTitles: "Yadda Saxlanılmış Başlıqlar",
    savedToWatchLater: "Sonra İzləyə yadda saxlanıldı",
    scheduleAsTimeCapsuleConfidentialUntil: "Vaxt Kapsulu kimi Planlaşdır (Açılana qədər Məxfi)",
    schedulePost: "Yazını Planlaşdır",
    scheduleRelease: "Buraxılışı Planlaşdır",
    scheduleWatchParty: "Birgə İzləməni Planlaşdır",
    searchCategories: "Kateqoriyaları axtar",
    searchCategories_2: "Kateqoriyaları axtar...",
    searchCategory: "Kateqoriya axtar",
    searchCircleNameOrTopic: "Dairə adı və ya #mövzu axtar...",
    searchConversations: "Söhbətləri axtar",
    searchConversations_2: "Söhbətləri axtar...",
    searchInChat: "Çatda axtar",
    searchKurotubeVideosToAttach: "Qoşmaq üçün KuroTub videolarını axtar...",
    searchMessagesOrVideoTitles: "Mesajlar və ya video başlıqları axtar...",
    searchNameOrUsername: "Ad və ya @istifadəçi adı axtar...",
    searchPosts: "Yazıları axtar",
    searchPostsOrTopics: "Yazılar və ya mövzular axtar...",
    searchSeriesOrTag: "Seriya və ya #teq axtar...",
    searchUsersToDm: "DM üçün istifadəçiləri axtar...",
    searchVideoOrLanguage: "Video və ya dil axtar...",
    searchVideoTitle: "Video başlığı axtar...",
    searchVideoTitlesOrCreatorsIn: "Tarixçədə video başlıqları və ya yaradıcılar axtar...",
    seasonNotFound: "Mövsüm tapılmadı.",
    seasonTitleIsRequired: "Mövsüm başlığı tələb olunur.",
    seasonsArchiveWatchlist: "Mövsümlər Arxivi və İzləmə Siyahısı",
    selectAVideoForWatchParty: "Birgə İzləmə üçün video seçin.",
    selectAtLeast1OtherMember: "Qrup çatı yaratmaq üçün ən azı 1 digər üzv seçin.",
    selectOrStartAChat: "Çat Seçin və ya Başlayın",
    selectVideo: "Video Seç",
    sendMessage: "Mesaj göndər",
    sendRealTime1On1: "KuroTub video paylaşımı ilə real vaxt 1-ə-1 mesajlar göndərin və ya 50-ə qədər üzvlük qruplar yaradın.",
    sendRoomMessage: "Otaq mesajı göndər",
    seriesCatalog: "Seriya Kataloqu",
    seriesNotFound: "Serial tapılmadı.",
    seriesSpotlight: "SERİYA DİQQƏT MƏRKƏZİ",
    seriesTitleIsRequired: "Seriya başlığı tələb olunur.",
    seriesLevelDiscussionIsSeparateFrom: "Seriya səviyyəli müzakirə fərdi bölüm şərhlərindən və danmaku-dan ayrıdır.",
    shareAClipAnimeTheoryOr: "Klip, anime nəzəriyyəsi və ya növbəti yeniləmənizi paylaşın...",
    shareAPreviewTheoryOrNext: "Önizləmə, nəzəriyyə və ya növbəti yeniləməni paylaşın...",
    shareAnnouncementsProductionClipsOrQuestions: "Elanlar, istehsal klipləri və ya suallar paylaşın...",
    shareLink: "Linki Paylaş",
    shareMemoryCard: "Xatirə kartını paylaş",
    sharePost: "Yazını paylaş",
    shareTheoriesOrSeriesLevelReview: "Nəzəriyyələr və ya seriya səviyyəli rəy paylaşın...",
    shareToDynamicPostsFeed: "Dinamik Yazılar Lentində Paylaş",
    shareVideoLink: "Video Linkini Paylaş",
    shareVideoToChatPost: "Videonu Çata / Yazıya Paylaş",
    showAllCategories: "Bütün Kateqoriyaları Göstər",
    showOrHideSceneStrip: "Səhnə zolağını göstər və ya gizlət",
    shows: "Şoular",
    signInToClaimRequests: "Sorğuları götürmək üçün daxil olun.",
    signInToCreateAPlaylist: "Pleylist yaratmaq üçün daxil ol.",
    signInToCreateASubtitle: "Altyazı/dublyaj sorğusu yaratmaq üçün daxil olun.",
    signInToDiscussThisSeries: "Bu seriyanı müzakirə etmək üçün daxil olun.",
    signInToEnableReleaseReminders: "Buraxılış xatırlatmalarını aktivləşdirmək üçün daxil olun.",
    signInToExportFollowedSeries: "İzlənilən seriya təqvimini ixrac etmək üçün daxil olun.",
    signInToFollowThisSeries: "Bu seriyanı izləmək üçün daxil olun.",
    signInToLikePosts: "Yazıları bəyənmək üçün daxil olun.",
    signInToManageYourWatchlist: "İzləmə siyahınızı idarə etmək üçün daxil olun",
    signInToMarkEpisodeProgress: "Bölüm irəliləyişini işarələmək üçün daxil olun.",
    signInToRateThisSeries: "Bu seriyanı qiymətləndirmək üçün daxil olun.",
    signInToReviewContributions: "Töhfələri nəzərdən keçirmək üçün daxil olun.",
    signInToSave: "Yadda saxlamaq üçün daxil olun",
    signInToSaveToWatch: "Sonra İzləyə yadda saxlamaq üçün daxil olun",
    signInToSaveToYour: "İzləmə siyahınıza yadda saxlamaq üçün daxil olun.",
    signInToSendVideosTo: "Videoları birbaşa və ya qrup çatlarına göndərmək üçün daxil olun.",
    signInToSharePosts: "Yazıları paylaşmaq üçün daxil ol.",
    signInToUpvoteRequests: "Sorğulara səs vermək üçün daxil olun.",
    signInToUpvote: "Səs vermək üçün daxil olun.",
    signInToViewFollowedChannels: "İzlənilən Kanallara Baxmaq üçün Daxil Olun",
    signInToVoteInPolls: "Sorğularda səs vermək üçün daxil olun.",
    signInToYourKurotubeAccount: "Birbaşa mesajlar göndərmək və real vaxt qrup çatlarına qoşulmaq üçün KuroTub hesabınıza daxil olun.",
    simulcastReleaseCalendar: "Simulcast Buraxılış Təqvimi",
    slowModeSeconds: "Yavaş Rejim (saniyələr)",
    sortBy: "Sırala",
    start1On1Chat: "1-ə-1 Çat Başlat",
    startWatchingAnyVideoOrShort: "İstənilən video və ya Şort-u izləməyə başla — fəaliyyətin elə burada görünəcək.",
    startsAt: "Başlayır",
    subProfileWithKidFriendlyContent: "Uşaq dostu məzmun filtri ilə alt profil",
    submitTrack: "Treki Göndər",
    subscriptionOptions: "Abunəlik seçimləri",
    subscriptionsExportedToOpml: "Abunəliklər OPML-ə ixrac edildi",
    subscriptionsFeed: "Abunəliklər Lenti",
    subtitleDubbingQuestBoard: "Altyazı və Dublyaj Tapşırıq Lövhəsi",
    subtitleFileHasNoValidDialogue: "Altyazı faylında etibarlı dialoq işarəsi yoxdur.",
    subtitleFormatMustBeVttSrt: "Altyazı formatı .vtt, .srt və ya .ass/.ssa olmalıdır.",
    tapAnyHighlightedDateToInspect: "Buraxılışları yoxlamaq üçün istənilən vurğulanmış tarixə toxunun",
    tapCardForProfileFullCatalog: "Profil və tam kataloq üçün karta toxun",
    targetEpisode: "Hədəf Bölüm",
    targetUserNotFound: "Hədəf istifadəçi tapılmadı.",
    targetVideo: "Hədəf Video",
    targetVideoNotFound: "Hədəf video tapılmadı.",
    tellViewersAboutYourChannelAnd: "İzləyicilərə kanalınız və yükləmə cədvəliniz haqqında danışın...",
    the15MinutePostEditWindow: "15 dəqiqəlik yazı redaktə pəncərəsi keçib.",
    theAccountOwnerHasHiddenSaved: "Hesab sahibi məxfilik seçimlərinə görə yadda saxlanılmış pleylistləri gizlədib.",
    theChannelOwnerHasTemporarilyDisabled: "Kanal sahibi izləyicilərin yazılarını müvəqqəti söndürüb.",
    theCreatorDisabledCommunityContributionsFor: "Yaradıcı bu video üçün icma töhfələrini söndürüb.",
    thisRequestHasAlreadyBeenFulfilled: "Bu sorğu artıq yerinə yetirilib.",
    thisUserDoesNotAcceptIncoming: "Bu istifadəçi gələn mesajları qəbul etmir.",
    timeCapsule: "Vaxt Kapsulu",
    timeCapsuleMode: "Vaxt Kapsulu Rejimi",
    timeCapsuleUnlockTime: "Vaxt kapsulunun açılma vaxtı",
    timeCapsuleCommentContentIsLocked: "Vaxt kapsulu şərh məzmunu açılma vaxtına qədər kilidlidir.",
    today: "BU GÜN",
    toggleWatchlist: "İzləmə Siyahısını Keçir",
    tomorrow1200: "Sabah 12:00",
    tonight1900: "Bu axşam 19:00",
    topComments: "Ən Yaxşı Şərhlər",
    topRated: "Ən Yüksək Qiymətləndirilən",
    topic: "Mövzu",
    topicTag: "Mövzu Teqi",
    totalEpisodes: "Cəmi Bölümlər",
    trackType: "Trek Növü",
    translateComment: "Şərhi tərcümə et",
    tryChangingYourSearchKeywordsOr: "Axtarış açar sözlərinizi dəyişdirməyə və ya \"Hamısı\" filtrini seçməyə cəhd edin.",
    unableToOpenConversation: "Söhbət açıla bilmədi.",
    unableToOpenDmConversation: "DM söhbəti açıla bilmədi.",
    unclaim: "Götürməni ləğv et",
    unfollow: "İzləmədən çıx",
    unfollowedSeries: "Seriya izləmədən çıxarıldı.",
    unsupportedFormatChoosePngJpgJpeg: "Dəstəklənməyən format. .png, .jpg, .jpeg, .heic və ya .gif seçin",
    upTo9Images: "9 şəklə qədər",
    uploadImage: "Şəkil yüklə",
    user: "İstifadəçi",
    videoFeed: "Video Lenti",
    videoLinkCopied: "Video linki kopyalandı!",
    videoOptions: "Video seçimləri",
    videoRemovedFromWatchHistory: "Video izləmə tarixçəsindən silindi.",
    videoSentToNewChat: "Video yeni çata göndərildi!",
    videoSharedToConversation: "Video söhbətə paylaşıldı!",
    videoSharedToDynamicPostsFeed: "Video Dinamik Yazılar lentində paylaşıldı!",
    videosYouSavedToWatchLater: "Sonra izləmək üçün yadda saxladığınız videolar.",
    videosYouWatchWillAutomaticallyAppear: "İzlədiyiniz videolar burada avtomatik görünəcək.",
    viewChannel: "Kanala Bax →",
    viewFullWeeklySchedule: "Tam Həftəlik Cədvələ Bax",
    viewKurowrapped: "KuroWrapped-ə Bax",
    viewPlaylist: "Pleylistə bax",
    viewPlaylistDetails: "Pleylist detallarına bax",
    viewSeries: "Seriyaya Bax",
    viewVideo: "Videoya Bax",
    viewVideoFeed: "Video Lentini Göstər",
    viewer: "izləyici",
    viewingFollowersList: "İzləyici siyahısına baxılır",
    visual: "Vizual:",
    vote: "Səs ver",
    votes: "səslər",
    votes_2: "Səslər",
    watchHistory: "İzləmə Tarixçəsi",
    watchHistoryIsEmpty: "İzləmə tarixçəsi boşdur",
    watchHistoryRecordingPaused: "İzləmə tarixçəsinin qeydi dayandırıldı.",
    watchHistoryRecordingResumed: "İzləmə tarixçəsinin qeydi davam etdirildi.",
    watchParty: "Birlikdə İzləmə",
    watchPartyEventTitleIsRequired: "Birlikdə İzləmə tədbirinin başlığı tələb olunur.",
    watchPartyScheduleCreated: "Birlikdə İzləmə cədvəli yaradıldı!",
    watchSeries: "Serialı İzlə",
    watching: "İzləyir",
    watchlist: "İzləmə Siyahısı",
    watchlistCompletion: "İzləmə Siyahısının Tamamlanması",
    watchlistStatus: "İzləmə siyahısı statusu",
    watchlistStatus_2: "İzləmə Siyahısı Statusu",
    watchlistUpdated: "İzləmə siyahısı yeniləndi",
    whenYouWatchAnimeCreateHighlight: "Bu gün anime izləsən, vurğu klipləri yaratsan və ya nişanlar qazansan, həmin anlar gələn il bu tarixdə yenidən görünəcək.",
    wordFilterCommaSeparated: "Söz Filtri (vergüllə ayrılmış)",
    words: "sözlər",
    writeAConfidentialMessageForThe: "Gələcək üçün məxfi mesaj yazın...",
    writeAMessageOrAttachMedia: "Əvvəlcə mesaj yaz və ya media qoş.",
    writeAMessageAttachAnImage: "Mesaj yaz, şəkil qoş və ya göndərmək üçün video seç.",
    writeAMessage: "Mesaj yaz...",
    writeAReply: "Cavab yaz...",
    writeYourPostContentFirst: "Əvvəlcə yazının məzmununu yaz",
    yesterday: "Dünən",
    you: "Siz",
    youAreBannedFromThisCircle: "Bu Dairədən qadağan edilmisiniz.",
    youAreNotAMemberOf: "Bu söhbətin üzvü deyilsiniz.",
    youCannotBlockOrMuteYour: "Öz hesabınızı bloklaya və ya səssizə ala bilməzsiniz.",
    youCannotEditThisMessage: "Bu mesajı redaktə edə bilməzsiniz.",
    youCannotMessageYourOwnAccount: "Öz hesabınıza mesaj göndərə bilməzsiniz.",
    youDoNotHavePermissionTo: "Başqa yaradıcıya məxsus seriyaları redaktə etmək icazəniz yoxdur.",
    youHaveNotSubmittedAnyContributions: "Hələ heç bir töhfə göndərməmisiniz.",
    youLeftTheCircle: "Dairədən çıxdınız.",
    yourAccountIsCurrentlyRestricted: "Hesabınız hazırda məhdudlaşdırılıb.",
    yourAccountIsSuspendedAndCannot: "Hesabınız dayandırılıb və sosial qarşılıqlı əlaqə yerinə yetirə bilməz.",
    yourCategory: "Kateqoriyanız",
    yourCustomPlaylistsAndWatchLater: "Fərdi pleylistləriniz və Sonra İzlə kolleksiyanız.",
    yourRating110: "Qiymətiniz (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] aşkarlandı",
    speakerLabelsDetected: " • Danışan etiketləri aşkarlandı",
    areAutoDetected: " avtomatik aşkarlanır).",
    atOnce: " bir anda.",
    selectChannelVideo: "-- Kanal Videosu Seçin --",
    optional: "(İstəyə bağlı)",
    addEpisodeToSeason: "+ Mövsümə Bölüm Əlavə Et",
    addOption: "+ Seçim Əlavə Et",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: yaradıcı başına otaq nişanları ilə birbaşa kameradan aşağı gecikməli canlı yayım.",
    msg_100Standard: "100 (Standart)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live və ya Livepeer Studiya: OBS/mobil tətbiqlərdən RTMP axınlarını qəbul edir və HLS (.m3u8) URL-lərini KuroTub oxuducusuna paylayır.",
    msg_250Strict: "250 (Sərt)",
    msg_3MeanwhileUseThePremiereFeature: "3. Bu arada gözləmə otağı və real canlı çat ilə sinxronlaşdırılmış birgə izləmələr üçün yuxarıdakı Premyera funksiyasından istifadə edin.",
    msg_30QuickTest: "30 (Sürətli Test)",
    aRevokedApiKeyCannotBe: "Ləğv edilmiş API açarı fırladıla bilməz. Yeni açar yaradın.",
    aRevokedWebhookCannotBeRe: "Ləğv edilmiş webhook yenidən aktivləşdirilə bilməz.",
    aBExperimentStarted: "A/B təcrübəsi başlandı!",
    aBExperiments: "A/B Təcrübələri",
    aBExperimentsTitleThumbnail: "A/B Təcrübələri (Başlıq və Eskiz)",
    aVDurationDelta: "A/V Müddət Fərqi",
    accountSuspensionBan: "Hesabın Dayandırılması (Qadağa)",
    activeEventsOnVideo: "Videoda Aktiv Tədbirlər",
    activeThumbnailPreview: "Aktiv eskiz önizləməsi",
    addCard: "Kart Əlavə Et",
    addChapter: "Fəsil Əlavə Et",
    addCharacterVoiceActorMusicLocation: "Zaman xəttində personaj, səs aktyoru, musiqi, məkan və maraqlı fakt detalları əlavə edin",
    addDescription: "Təsvir əlavə et",
    addDetails: "Detallar əlavə et",
    addEndScreen: "Son Ekran Əlavə Et",
    addEventToTimeline: "Zaman Xəttinə Tədbir Əlavə Et",
    addFromGallery: "Qalereyadan əlavə et",
    addOption_2: "Seçim Əlavə Et",
    addRecordingLocationAndChooseA: "Qeyd məkanını əlavə edin və KuroTub kateqoriya zonası seçin",
    addShortsAudio: "Şorts Audiosu Əlavə Et",
    addToPlaylist: "Pleylistə əlavə et",
    addVideoInfoTrivia: "Video məlumatı və maraqlı faktlar əlavə et",
    addVideoInteractions: "Video qarşılıqlı əlaqələri əlavə et",
    addWebhookSubscription: "Webhook Abunəliyi Əlavə Et",
    additionalEvidenceNoteOptional: "Əlavə Sübut Qeydi (İstəyə bağlı)",
    adminOnly: "Yalnız admin.",
    ageRestriction18Only: "Yaş məhdudiyyəti (yalnız 18+)",
    aiContentDisclosed: "Sİ məzmunu açıqlanıb",
    allAlbums: "Bütün albomlar",
    allChannelVideos: "Bütün Kanal Videoları",
    allInteractionsDisabled: "Bütün qarşılıqlı əlaqələr söndürülüb",
    allTime: "Bütün Vaxt",
    allVisibility: "Bütün Görünürlük",
    allowCamera: "Kameraya İcazə Ver",
    allowCameraAndMicrophoneAccessTo: "Şorts qeydinə başlamaq üçün kamera və mikrofon girişinə icazə verin.",
    allowCameraAndMicrophoneSoLive: "Canlı önizləmənin aktiv qalması üçün kamera və mikrofona icazə verin.",
    allowEmbeddingEmbedOembed: "Quraşdırmaya İcazə Ver (Quraşdırma və oEmbed)",
    allowOtherCreatorsToUseAudio: "Digər yaradıcıların Şorts remiksləri üçün audio və ya kliplərdən istifadəsinə icazə ver.",
    allowPartnerCreatorsToCollaborateAnd: "Tərəfdaş yaradıcıların əməkdaşlıq etməsinə və bu videonu bağlamasına icazə ver.",
    allowReactionBarAndFloatingReactions: "Video zaman xətti boyunca reaksiya panelinə və üzən reaksiyalara icazə ver.",
    allowReactionDuets: "Reaksiya Duetlərinə İcazə Ver",
    allowTheDislikeFeedbackButtonTo: "Nişan (məs. YENİ)",
    allowThisVideoToBeEmbedded: "Bu videonun xromsuz quraşdırma, oEmbed və RSS vasitəsilə xarici saytlarda quraşdırılmasına icazə ver.",
    allowViewersToCapturePngWebp: "İzləyicilərin bu videodan PNG/WebP kadrlar çəkməsinə və ya qısa dövrələr yazmasına icazə ver.",
    allowViewersToClip560s: "İzləyicilərin Klip səhifəsində paylaşmaq üçün 5-60s seqmentlər kəsməsinə icazə ver.",
    allowViewersToRecordSideBy: "İzləyicilərin orijinal mənbə krediti ilə yan-yana və ya Şəkil-içi-Şəkil reaksiya videoları yazmasına icazə ver.",
    allowViewersToSubmitCommunitySubtitles: "İzləyicilərin bu video üçün icma altyazıları və ya dublyaj trekləri göndərməsinə icazə ver.",
    allowViewersToWriteAndDiscuss: "İzləyicilərin şərh bölməsində yazmasına və müzakirə etməsinə icazə ver.",
    alreadyLiveAiredNow: "Artıq Canlı / İndi Yayımlandı",
    alteredOrSyntheticAiContent: "Dəyişdirilmiş və ya sintetik Sİ məzmunu",
    alternativeVideoResolution: "Alternativ video keyfiyyəti",
    alternativeVideoTrackLabel: "Alternativ video trek etiketi",
    anAiUsageDisclosureLabelWill: "Video detallarına Sİ İstifadəsi açıqlama etiketi əlavə olunacaq.",
    anIssueOccurredWhileLoadingThe: "KuroTub Studiya paneli yüklənərkən problem yarandı.",
    analyticsTimeRange: "Analitika vaxt aralığı",
    analyzingVideo: "Video təhlil edilir...",
    anyoneCanDiscover: "Hər kəs kəşf edə bilər",
    apiWebhookUsageMetricsLiveData: "API və Webhook İstifadə Metrikaları (Canlı Məlumat)",
    apiKeyCreatedSaveItNow: "API açarı yaradıldı. Yalnız bir dəfə göstərildiyi üçün indi yadda saxlayın.",
    apiKeyName: "API Açar Adı",
    apiKeyNameCannotBeEmpty: "API açar adı boş ola bilməz.",
    apiKeyNotFoundOrDoes: "API açarı tapılmadı və ya sizə məxsus deyil.",
    apiKeyPermanentlyRevoked: "API açarı həmişəlik ləğv edildi.",
    apiKeyRotatedThePreviousKey: "API açarı fırladıldı. Əvvəlki açar dərhal deaktiv edildi.",
    appealApproved: "Apellyasiya Təsdiqləndi",
    appealReason: "Apellyasiya Səbəbi",
    appealReasonIsRequired: "Apellyasiya səbəbi tələb olunur.",
    appealRecordNotFound: "Apellyasiya qeydi tapılmadı.",
    appealSentToAdminModerationTeam: "Apellyasiya Admin moderasiya komandasına göndərildi",
    appears: "Görünür",
    applyVisibility: "Görünürlüyü Tətbiq Et",
    applyWinner: "Qalibi Tətbiq Et",
    approvePublishCard: "Kartı Təsdiqlə və Dərc Et",
    approveShow: "Təsdiqlə və göstər",
    asset: "Resurs:",
    attachYourChannelVideoOptional: "Kanal Videonuzu Əlavə Edin (istəyə bağlı)",
    attributes: "Atributlar",
    audience: "Auditoriya",
    audienceRetentionCurvePerSecond: "Auditoriya Saxlanma Əyrisi (Hər Saniyə)",
    audioDescriptionAd: "Audio Təsvir (AD)",
    audioDescriptionAdTracksMustBe: "Audio Təsvir (AD) trekləri audio növündə olmalıdır.",
    audioDubbingInstrumentalTrack: "Audio Dublyaj / İnstrumental Trek",
    audioDubbingLanguage: "Audio dublyaj dili",
    audioDubbingTracks: "Audio Dublyaj Trekləri",
    audioSyncOffsetMilliseconds: "Audio sinxronlaşdırma fərqi millisaniyələr",
    audioTrackLabel: "Audio trek etiketi",
    audioTrackLabelEGEnglish: "Audio trek etiketi (məs., İngilis Dub / Audio Təsvir)",
    audio: "Audio:",
    auditHistory: "Audit Tarixçəsi",
    authenticationScopes: "Doğrulama və İcazələr",
    authenticationIsRequiredToManageThe: "Yaradıcı API-ni idarə etmək üçün doğrulama tələb olunur.",
    autoSelectTimerSeconds: "Avtomatik Seçim Taymeri (Saniyələr)",
    avgLatency: "Ort. Gecikmə",
    avgViews: "ort. baxış",
    avgWatch: "Ort. İzləmə:",
    back1Second: "1 saniyə geri",
    backFromDescription: "Təsvirdən geri",
    backToStudioCameraGallery: "Studiya Kamera və Qalereyaya qayıt",
    backdrop: "Fon",
    bearerApiKeyForEndpointTest: "Endpoint testi üçün Bearer API Açarı",
    bestPublishingHours: "Ən yaxşı yayım saatları",
    blockDanmakuSender: "Uçan şərh göndərəni blokla",
    blockUser: "İstifadəçini blokla",
    brandSponsorPartnerNameOptional: "Brend / Sponsor tərəfdaş adı (İstəyə bağlı)",
    broadcastPremiereDetails: "Yayım və Premyera təfərrüatları",
    broadcastTitle: "Yayım başlığı",
    broadcastTitleCannotBeEmpty: "Yayım başlığı boş ola bilməz.",
    broadcastVisibility: "Yayım görünürlüyü",
    browserWebviewWebrtcSupport: "Brauzer/WebView WebRTC dəstəyi:",
    bulkChangeVisibility: "Görünürlüyü toplu dəyişdir",
    bulkChangeZone: "Zonanı toplu dəyişdir",
    by: "Müəllif",
    calloutText: "Çağırış mətni",
    calls: "zənglər",
    cameraHidden: "Kamera gizlidir",
    cameraIsNotReadyEnableCamera: "Kamera hazır deyil. Yazmaq üçün kamera icazəsini aktiv edin.",
    camera: "Kamera:",
    cancelCheck: "Yoxlamanı ləğv et",
    cancelEdit: "Redaktəni ləğv et",
    cancelTimer: "Taymeri ləğv et",
    cannotRotateTheSecretOnA: "Ləğv edilmiş webhook-da sirri dəyişmək mümkün deyil.",
    cardTargetVideo: "Kartın hədəf videosu",
    cardsEndScreens: "Kartlar və Son ekranlar",
    changeSchedule: "Cədvəli dəyişdir",
    channelAnalytics: "Kanal analitikası",
    chapter: "Fəsil",
    chapterEditorTimeline: "Fəsil redaktoru (Vaxt xətti)",
    chapterMarker: "Fəsil işarəsi",
    chapterName: "Fəsil adı",
    chapterTitle: "Fəsil başlığı",
    checkCancelledYouCanRetryAnytime: "Yoxlama ləğv edildi. Qaralama dəyişikliklərini itirmədən istənilən vaxt yenidən cəhd edə bilərsiniz.",
    checkVideoQualityBeforePublishing: "Yayımlamadan əvvəl video keyfiyyətini yoxlayın",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Yayımlamadan əvvəl cihazda metadata, miniatür, altyazı üst-üstə düşməsi/sürəti, qaranlıq video kadrları və səs səviyyələrini yoxlayır. Yalnız kritik problemlər yayımı bloklayır; şəxsi qaralamalar həmişə saxlanıla bilər.",
    choiceOptions24Options: "Seçim variantları (2–4 variant)",
    chooseARecordingLimitFrom15: "15-dən 180 saniyəyə qədər yazma limiti seçin",
    chooseAVideoFrameOrUpload: "Video kadrı seç və ya xüsusi şəkil yüklə",
    chooseFileFromDevice: "Cihazdan fayl seçin...",
    chooseMp3AudioFromDevice: "Cihazdan MP3 / Audio seçin",
    chunkedUploadQueue: "Hissə-hissə yükləmə növbəsi",
    cleanChannelStatus: "Təmiz kanal statusu",
    clearLanguageSearch: "Dil axtarışını təmizlə",
    clearLocation: "Məkanı təmizlə",
    clicks: "Kliklər:",
    clipLinkCopied: "Klip linki kopyalandı!",
    clipPublished: "Klip yayımlandı!",
    clipTitle: "Klip başlığı",
    closeAudioPicker: "Audio seçicini bağla",
    closeBroadcastDetails: "Yayım təfərrüatlarını bağla",
    closeDurationModal: "Müddət pəncərəsini bağla",
    closeKurotubeStudio: "KuroTub Studiyanı bağla",
    closeLiveBroadcast: "Canlı yayımı bağla",
    closeLiveModal: "Canlı pəncərəni bağla",
    closePost: "Paylaşımı bağla",
    closeShortsCamera: "Şorts kamerasını bağla",
    collaboration: "Əməkdaşlıq",
    collaborationCommentsClipsReactionDuetRemix: "Əməkdaşlıq, Şərhlər, Kliplər, Reaksiya Dueti, Remiks və Uçan şərh",
    commaSeparatedTagsAnimeAction: "Vergüllə ayrılmış teqlər (Anime, Action...)",
    commentModerationUpdated: "Şərh moderasiyası yeniləndi",
    comments: "şərhlər",
    comments_2: "Şərhlər",
    community: "İcma",
    communityViewerPermissions: "İcma və izləyici icazələri",
    communityContributionReviewQueue: "İcma töhfələrinin yoxlanış növbəsi",
    communityContributionsSubDub: "İcma töhfələri (Sub və Dub)",
    communityGuidelinesViolation: "İcma qaydalarının pozulması",
    communityPostPublished: "İcma paylaşımı yayımlandı",
    communityPostPublished_2: "İcma paylaşımı yayımlandı!",
    confirmReject: "Rəddi təsdiqlə",
    connectingDeviceCamera: "Cihaz kamerası qoşulur...",
    connectingLiveCamera: "Canlı kamera qoşulur...",
    contentIsIntendedForGeneralAudiences: "Məzmun geniş auditoriya, yeniyetmələr və ya böyüklər üçün nəzərdə tutulub.",
    contributionRejectedWithReasonSentTo: "Töhfə səbəbi ilə birlikdə rədd edildi və göndərənə göndərildi.",
    contributor: "Töhfəçi:",
    controlWhoCanSeeThisVideo: "Bu videoya kimin baxa biləcəyinə nəzarət edin",
    copiedToClipboard: "Buferə kopyalandı",
    copy: "Kopyala",
    copyClipLink: "Klip linkini kopyala",
    copyCurl: "cURL-u kopyala",
    copyTheLinkAboveManually: "Yuxarıdakı linki əl ilə kopyalayın.",
    correct: "Düzgün",
    couldNotDecodeInThisBrowser: "Bu brauzerdə dekod etmək mümkün olmadı",
    coverImageUrl: "Üz qabığı şəkil URL-i",
    createATitleTypeToMention: "Başlıq yaradın (kanalı qeyd etmək üçün @ yazın)",
    createAVertical916Upload: "Şaquli 9:16 yükləmə yaradın",
    createClip: "Klip yaradın",
    createClip560s: "Klip yaradın (5–60 s)",
    createCommunityPost: "İcma paylaşımı yaradın",
    createNewApiKey: "Yeni API açarı yaradın",
    createNewPlaylist: "Yeni pleylist yaradın",
    createNewSeries: "Yeni seriya yaradın",
    createPost: "Paylaşım yaradın",
    creating: "Yaradılır...",
    creatorApiRestEndpointTester: "Yaradıcı API REST son nöqtə testçisi",
    creatorApiWebhooksIntegrationAnalytics: "Yaradıcı API, Webhook-lar və inteqrasiya analitikası",
    creatorChannelNotFoundForThis: "Bu hesab üçün yaradıcı kanalı tapılmadı.",
    creatorOriginalWork: "Yaradıcının orijinal işi",
    creatorStudioMenu: "Yaradıcı Studiyası menyusu",
    critical: "Kritik",
    criticalIssuesFoundDuringPreFlight: "Uçuşdan əvvəlki QA yoxlaması zamanı kritik problemlər tapıldı.",
    customThumbnailPngJpgWebp: "Xüsusi miniatür (PNG / JPG / WebP)",
    d: "g",
    danmakuModerationUpdated: "Uçan şərh moderasiyası yeniləndi",
    decisionPointBranch: "Qərar nöqtəsi (Budaq)",
    decisionTypeToAppeal: "Apellyasiya ediləcək qərar növü",
    declarePaidSponsorshipsOrBrandPartnerships: "Ödənişli sponsorluqları və ya brend tərəfdaşlıqlarını bəyan edin",
    defaultPublicationZone: "Varsayılan yayım zonası",
    deleteCard: "Kartı sil",
    deleteChapter: "Təsdiqləmək üçün DEMO SİLİN yazın.",
    deleteCommunityPost: "İcma paylaşımını sil",
    deleteEndScreen: "Son ekranı sil",
    deletePlaylist: "Pleylisti sil",
    deletePost: "Paylaşımı sil",
    deleteSelected: "Seçilmişləri sil",
    deleteSeries: "Serialı Sil",
    deleteVideo: "Videonu sil",
    delta: "Delta",
    devicePhoto: "Cihaz Fotosu",
    directViewersToOtherEpisodesOr: "İzləyiciləri kanalındakı digər bölümlərə və ya videolara yönləndir",
    disableC: "C-ni deaktiv et",
    displayFloatingLiveCommentsDirectlyOver: "Üzən canlı şərhləri birbaşa video oynadıcının üzərində göstər.",
    doNotAttachAVideo: "Video əlavə etməyin",
    doesNotMeetTrackQualityStandards: "Trek keyfiyyət standartlarına uyğun gəlmir.",
    donTShowThisVideoTo: "Bu videonu 18 yaşdan kiçik izləyicilərə göstərməyin.",
    draft: "QARALAMA",
    draftHidden: "Qaralama (Gizli)",
    draftSaved: "Qaralama saxlanıldı",
    dragClipEnd: "Klipin sonunu sürükləyin",
    dragClipStart: "Klipin başlanğıcını sürükləyin",
    dragTheScrubberToPreviewLyrics: "Mahnı sözlərinin vaxtını önizləmək üçün sürüşdürücünü dartın...",
    dubbedAlternativeVersion: "Səsləndirilmiş / Alternativ versiya",
    eGOriginalWorkLicensePermission: "məs. orijinal işin lisenziya icazəsi və ya klip konteksti",
    edit: "Redaktə et",
    editApprove: "Redaktə et və təsdiqlə",
    editApproveXRaySuggestion: "İks-Rey təklifini redaktə et və təsdiqlə",
    editTracks: "Redaktə et və Treklər",
    editStreamDetails: "Yayım təfərrüatlarını redaktə et",
    editThumbnail: "Miniatürü redaktə et",
    editVideoThumbnail: "Video miniatürünü redaktə et",
    editXRayCard: "İks-Rey kartını redaktə et",
    effects: "Effektlər",
    enableADisclosureLabelIfVisuals: "Vizual görüntülər, səslər və ya realistik səhnələr Sİ ilə yaradılıbsa, açıqlama etiketini aktiv edin.",
    enableCameraMicrophone: "Kamera və mikrofonu aktiv edin",
    enableIfTheVideoCoversPlot: "Video süjetin sonunu əhatə edirsə aktiv edin; Spoyler Qoruyucusu aktiv olan izləyicilər önizləmələri/şərhləri görməzdən əvvəl xəbərdarlıq alacaqlar.",
    end: "Son",
    endScreenTargetVideo: "Son ekranın hədəf videosu",
    endScreens: "Son ekranlar",
    endpointsCopyExamples: "Son nöqtələr və kopyalama nümunələri",
    enterAtLeast2PollOptions: "Ən azı 2 sorğu variantı daxil edin.",
    enterBroadcastOrPremiereTitle: "Yayım və ya Premyera başlığını daxil edin...",
    episodeAddedToSeason: "Epizod mövsümə əlavə edildi!",
    episodeTitle: "Epizod başlığı",
    errorsRateLimit: "Xətalar / Sürət limiti",
    eventType: "Hadisə növü",
    events: "Hadisələr:",
    exampleEpicClimaxBattleMoment: "Nümunə: Epik kulminasiya döyüş anı!",
    exampleNewEpisodeQACasual: "Yükləndi: Sintel 1080p Blender Açıq Film İcmalı!",
    exampleStudioAnimediaId: "Nümunə: Studiya Animediya ID-si",
    experiments: "təcrübələr",
    explainWhyThisModerationDecisionShould: "Bu moderasiya qərarının niyə yenidən baxılmalı olduğunu izah edin...",
    failedToAddEpisode: "Epizod əlavə etmək mümkün olmadı.",
    failedToAddSeason: "Mövsüm əlavə etmək mümkün olmadı.",
    failedToApplyBulkAction: "Toplu əməliyyatı tətbiq etmək mümkün olmadı.",
    failedToApplyWinner: "Qalibi tətbiq etmək mümkün olmadı.",
    failedToApproveContribution: "Töhfəni təsdiqləmək mümkün olmadı.",
    failedToCopyText: "Mətni kopyalamaq mümkün olmadı.",
    failedToCreateApiKey: "API açarı yaratmaq mümkün olmadı.",
    failedToCreateClip: "Klip yaratmaq mümkün olmadı.",
    failedToCreatePlaylist: "Pleylist yaratmaq mümkün olmadı.",
    failedToCreateSeries: "Seriya yaratmaq mümkün olmadı.",
    failedToCreateWebhook: "Webhook yaratmaq mümkün olmadı.",
    failedToDeletePlaylist: "Pleylisti silmək mümkün olmadı.",
    failedToDeletePost: "Paylaşımı silmək mümkün olmadı.",
    failedToDeleteSeries: "Seriyanı silmək mümkün olmadı.",
    failedToDeleteTrack: "Treki silmək mümkün olmadı.",
    failedToDeleteXRayCard: "İks-Rey kartını silmək mümkün olmadı.",
    failedToGenerateAiSubtitles: "Sİ altyazılarını yaratmaq mümkün olmadı.",
    failedToImportShortVideo: "Şort videosunu idxal etmək mümkün olmadı.",
    failedToLoadStudioApiData: "Studiya API məlumatlarını yükləmək mümkün olmadı.",
    failedToLoadStudioManagementData: "Studiya idarəetmə məlumatlarını yükləmək mümkün olmadı.",
    failedToModerateComment: "Şərhi moderasiya etmək mümkün olmadı.",
    failedToModerateDanmaku: "Danmakunu moderasiya etmək mümkün olmadı.",
    failedToPrepareVideoDraft: "Video qaralamasını hazırlamaq mümkün olmadı.",
    failedToProcessGalleryVideo: "Qalereya videosunu emal etmək mümkün olmadı.",
    failedToProcessSuggestion: "Təklifi emal etmək mümkün olmadı.",
    failedToProcessXRaySuggestion: "İks-Rey təklifini emal etmək mümkün olmadı.",
    failedToPublishPost: "Paylaşımı yayımlamaq mümkün olmadı.",
    failedToReachWebhookEndpointCheck: "Webhook son nöqtəsinə çatmaq mümkün olmadı (CORS / server bağlantısını yoxlayın).",
    failedToReadVideoFileMetadata: "Video faylının metadatasını oxumaq mümkün olmadı.",
    failedToRejectContribution: "Töhfəni rədd etmək mümkün olmadı.",
    failedToReorderCards: "Kartları yenidən sıralamaq mümkün olmadı.",
    failedToRevokeApiKey: "API açarını ləğv etmək mümkün olmadı.",
    failedToRevokeWebhook: "Webhook-u ləğv etmək mümkün olmadı.",
    failedToRollbackToBaseline: "Bazaya geri qayıtmaq mümkün olmadı.",
    failedToRotateApiKey: "API açarını dəyişmək mümkün olmadı.",
    failedToRotateWebhookSecret: "Webhook sirrini dəyişmək mümkün olmadı.",
    failedToRunPreFlightQa: "Uçuşdan əvvəlki QA media təhlilini işə salmaq mümkün olmadı.",
    failedToSaveABExperiment: "A/B təcrübəsini saxlamaq mümkün olmadı.",
    failedToSaveInteractiveEvent: "İnteraktiv hadisəni saxlamaq mümkün olmadı.",
    failedToSaveLyrics: "Mahnı sözlərini saxlamaq mümkün olmadı.",
    failedToSaveReleaseSchedule: "Buraxılış cədvəlini saxlamaq mümkün olmadı.",
    failedToSaveShortRecording: "Şort yazısını saxlamaq mümkün olmadı.",
    failedToSaveVideoChanges: "Video dəyişikliklərini saxlamaq mümkün olmadı.",
    failedToSaveXRayCard: "İks-Rey kartını saxlamaq mümkün olmadı.",
    failedToSaveXRayEdit: "İks-Rey redaktəsini saxlamaq mümkün olmadı.",
    failedToSubmitAppeal: "Apellyasiyanı göndərmək mümkün olmadı.",
    failedToTriggerWebhookEvent: "Webhook hadisəsini işə salmaq mümkün olmadı.",
    failedToUpdateExperimentStatus: "Eksperiment statusunu yeniləmək mümkün olmadı.",
    failedToUpdateStatus: "Statusu yeniləmək mümkün olmadı.",
    failedToUpdateWebhookStatus: "Webhook statusunu yeniləmək mümkün olmadı.",
    failedToUploadTrack: "Treki yükləmək mümkün olmadı.",
    failedToUploadVideoFile: "Video faylını yükləmək mümkün olmadı.",
    filterAnalyticsVideo: "Analitika videosunu süzgəcdən keçir",
    filterAttachedTracksList: "Əlavə edilmiş treklər siyahısını süzgəcdən keçir",
    filterLanguages: "Dilləri süzgəcdən keçir...",
    filterThumbnailTranslationsList: "Miniatür tərcümələri siyahısını süzgəcdən keçir",
    filterTracks: "Trekləri süzgəcdən keçir...",
    filterVideoType: "Video növünü süzgəcdən keçir",
    filterVisibility: "Görünürlüyü süzgəcdən keçir",
    filters: "Süzgəclər",
    fixSuggestion: "Düzəliş təklifi:",
    flip: "Çevir",
    forward1Second: "1 saniyə irəli",
    frameLoopCapture: "Kadr və dövrə çəkilişi",
    frameSamplingUnsupportedCorsBlocked: "Kadr nümunələməsi dəstəklənmir / CORS bloklanıb",
    generatingThumbnailSprite: "Miniatür və sprite yaradılır...",
    goLive: "Canlıya keç",
    h: "s",
    heart: "Ürək",
    hidden: "Gizli",
    hideDraft: "Qaralamanı gizlət",
    homeCardPreview: "Ana səhifə kartı önizləməsi",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Aşağıdakı kritik olmayan xəbərdarlıqları nəzərdən keçirdim və yenə də bu videonun yayımlanmasına icazə vermək istəyirəm.",
    importLrcVttFileToPreview: ".LRC / .VTT faylını önizləmə üçün idxal et",
    impressions: "Göstərimlər:",
    inClientWebviewSpaModeHttp: "Müştəri WebView/SPA rejimində xarici son nöqtələrə HTTP POST göndərişləri birbaşa fetch istifadə edir və təyinat son nöqtəsinin CORS siyasətinə tabedir. Cloud Functions yerləşdirmələrində göndərişlər serverdən serverə CORS limitləri olmadan işləyir.",
    inVideoCards: "Video daxili kartlar",
    indonesianDubbing: "İndoneziya səsləndirməsi",
    integrationNameEGObsAutomation: "İnteqrasiya adı (məs. OBS Automation)",
    interactiveEventSaved: "İnteraktiv hadisə saxlanıldı!",
    interactiveTimelineEditor: "İnteraktiv vaxt xətti redaktoru",
    interactiveVideoBranchingQuizPoll: "İnteraktiv video (Budaqlanma, Viktorina, Sorğu)",
    interactiveVideoAnalytics: "İnteraktiv video analitikası",
    intro: "Giriş",
    invalidFile: "Yanlış fayl.",
    invalidShortVideoFormat: "Yanlış Şort video formatı.",
    isThisVideoMadeForKids: "Bu video uşaqlar üçün hazırlanıb? (Tələb olunur)",
    issueApiKey: "API açarı ver",
    jumpSec: "Atla (san)",
    kuroAnalytics: "Kuro Analytics",
    kurotubeCreator: "KuroTub Yaradıcısı",
    kurotubeCreatorChannel: "KuroTub yaradıcı kanalı.",
    kurotubeGuest: "KuroTub Qonağı",
    kurotubeStudioEncounteredAnError: "KuroTub Studiya xəta ilə qarşılaşdı",
    kurotubeStudioManagementTools: "KuroTub Studiya idarəetmə alətləri",
    kurotubeStudioModes: "KuroTub Studiya rejimləri",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTub Studiya yalnız baxışlarınız, izləmə vaxtınız, şərhləriniz və abunəliklərinizdən gələn real metrikləri göstərir. Telemetriyanın qeydiyyatına başlamaq üçün videolarınızı yükləyin və izləyin.",
    kurotubeZoneCategory: "KuroTub zonası / kateqoriyası",
    last30Days: "Son 30 gün",
    last7Days: "Son 7 gün",
    last90Days: "Son 90 gün",
    lastUsed: "Son istifadə:",
    licenseDistributionRights: "Lisenziya və yayım hüquqları",
    lighting: "İşıqlandırma",
    likes: "bəyənmələr",
    limit: "Limit",
    liveAudio: "Canlı audio",
    liveInteractionModerationSyncedSettings: "Canlı qarşılıqlı əlaqə və moderasiya (sinxronlaşdırılmış parametrlər)",
    liveReadinessPremiereSchedule: "Canlı hazırlıq və premyera cədvəli",
    liveStreamingStatus: "Canlı yayım statusu",
    liveTelemetryStatisticalVerdict: "Canlı telemetriya və statistik hökm",
    location: "Məkan",
    locationContentZone: "Məkan və məzmun zonası",
    locationZone: "Məkan • Zona",
    lyricsJapanese: "Mahnı sözləri (Yaponca)",
    lyricsContentOrFileIsEmpty: "Mahnı sözləri məzmunu və ya faylı boşdur.",
    lyricsLabelEGRomajiEnglish: "Mahnı sözləri etiketi (məs. Romaji + İngilis tərcüməsi)",
    lyricsLanguage: "Mahnı sözlərinin dili",
    lyricsTrackLabel: "Mahnı sözləri trekinin etiketi",
    madeForKids: "Uşaqlar üçün hazırlanıb",
    madeSpecificallyForKids: "Xüsusi olaraq uşaqlar üçün hazırlanıb",
    mainThumbnail: "Əsas miniatür",
    manageContentPlaylists: "Məzmunu və pleylistləri idarə et",
    manageInteractionsCollaboration: "Qarşılıqlı əlaqələri və əməkdaşlığı idarə et",
    manageSha256HashedApiKeys: "SHA-256 ilə həşlənmiş API açarlarını, sürəti məhdudlaşdırılmış REST son nöqtələrini və HMAC-SHA256 ilə imzalanmış webhook-ları idarə edin.",
    manageStudio: "Studiyanı idarə et",
    markAsInstrumentalTrackFor1: "1 toxunuşlu Karaoke rejimi üçün instrumental trek kimi işarələ",
    markAsSpoilerFollowsSpoilerGuard: "Spoyler kimi işarələ (Spoyler Qoruyucusu qaydalarına uyğun)",
    markClipAsSpoiler: "Klipi spoiler kimi işarələ",
    markThisVideoAsGreatFor: "Bu videonu Tədris Rejimi, altyazı söz ehtiyatı yığımı və sətir təkrarı ilə dil təcrübəsi üçün əla kimi işarələyin.",
    markVideoAsSpoilerHeavy: "Videonu spoilerlə zəngin kimi işarələ",
    max3ThumbnailVariants2Title: "Maks. 3 miniatür variantı və 2 başlıq variantı • 95% Z-test əhəmiyyəti + saxlama qoruyucusu",
    maxRetries: "Maks. yenidən cəhd:",
    mediaMetadataCheckBeforePublishing: "Yayımlamadan əvvəl media və metadata yoxlaması",
    mentionChannel: "Kanalı qeyd et",
    messageCannotBeEmpty: "Mesaj boş ola bilməz.",
    mic: "Mikrofon",
    microphoneMuted: "Mikrofon səssizdir",
    minSamplesVariant: "Min. nümunə / Variant:",
    moderationWarning: "Moderasiya xəbərdarlığı",
    more: "Daha çox",
    moveDown: "Aşağı köçür",
    moveUp: "Yuxarı köçür",
    moveZone: "Zonanı köçür",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV və ya MKV • Təfərrüat əlavə et ekranını avtomatik açır",
    multiPartSeries: "Çoxhissəli seriya",
    mute: "Səssiz et",
    muted: "Səssizdir",
    myVideoContainsPaidPromotion: "Videomda ödənişli təşviqat var",
    newApiKeyShownOnceOnly: "Yeni API açarı (Yalnız bir dəfə göstərilir)",
    newEpisodeDraftViaApi: "API vasitəsilə yeni epizod qaralaması",
    newPlaylistName: "Yeni pleylist adı",
    newPlaylistVisibility: "Yeni pleylist görünürlüyü",
    newSeries: "Yeni seriya",
    newShort: "Yeni Şort",
    newUpdateFromKurotubeStudio: "KuroTub Studiyadan yeni yeniləmə!",
    newUpload: "Yeni yükləmə",
    newUploadsAndInteractionsAreDisabled: "Admin apellyasiyanızı təsdiqləyənə qədər yeni yükləmələr və qarşılıqlı əlaqələr deaktivdir.",
    newVideo: "Yeni video",
    noActiveABExperimentsYet: "Hələ aktiv A/B təcrübəsi yoxdur. Variant sınağına başlamaq üçün My Videos-da video redaktorunu açın.",
    noApiKeysYetCreateYour: "Hələ API açarı yoxdur. Yaradıcı REST son nöqtələrinə daxil olmaq üçün yuxarıda ilk açarınızı yaradın.",
    noChaptersYetClickAddChapter: "Hələ fəsil yoxdur. Video seqmentlərini bölmək üçün Fəsil əlavə et düyməsini klikləyin.",
    noCommentsOnYourVideosYet: "Videolarınızda hələ şərh yoxdur.",
    noCommunityPostsForYourChannel: "Kanalınız üçün hələ icma paylaşımı yoxdur.",
    noCommunityXRaySuggestionsAwaiting: "Yoxlanışı gözləyən icma İks-Rey təklifi yoxdur.",
    noCompletePlaybackSessionsYetTo: "Saxlama əyrisini qurmaq üçün hələ tam oxutma sessiyası yoxdur. Real nümunələr qeyd etmək üçün videolarınızdan birini İzlə səhifəsində bir neçə saniyə izləyin.",
    noDanmakuOnYourVideosYet: "Videolarınızda hələ danmaku yoxdur.",
    noEndScreenVideoRecommendationsYet: "Hələ son ekran video tövsiyəsi yoxdur.",
    noIncomingContributionsForYourVideos: "Videolarınız üçün hələ gələn töhfə yoxdur.",
    noInteractiveCardsScheduledAtAny: "Hələ heç bir vaxt işarəsində interaktiv kart planlaşdırılmayıb.",
    noInteractiveEventsDecisionQuizPoll: "Hələ interaktiv hadisə (Qərar/Viktorina/Sorğu) və ya izləyici cavabı qeydə alınmayıb.",
    noInteractiveEventsYet: "Hələ interaktiv hadisə yoxdur.",
    noMatchingChannelsFound: "Uyğun kanal tapılmadı.",
    noPlaylistsYetCreateYourFirst: "Hələ pleylist yoxdur. Aşağıda ilk pleylistinizi yaradın.",
    noPremiereSchedulesYet: "Hələ premyera cədvəli yoxdur",
    noRealAnalyticsDataYet: "Hələ real analitika məlumatı yoxdur",
    noSavedPlaylistsYet: "Hələ saxlanılmış pleylist yoxdur.",
    noSessionRecordsInThisCategory: "Bu kateqoriyada hələ sessiya qeydi yoxdur.",
    noValidLyricsTimestampsFoundUse: "Etibarlı mahnı sözləri vaxt işarəsi tapılmadı (LRC [mm:ss.xx] və ya VTT formatından istifadə edin).",
    noValidSubtitleTimeCuesFound: "Etibarlı altyazı vaxt işarəsi tapılmadı (VTT, SRT, ASS dəstəklənir).",
    noVideosInThisFilter: "Bu süzgəcdə video yoxdur",
    noVideosOnThisChannelYet: "Bu kanalda hələ video yoxdur",
    noWebhookEventDeliveriesYet: "Hələ webhook hadisə göndərişi yoxdur.",
    noXRayCardSuggestionsSubmitted: "Videolarınız üçün hələ İks-Rey kartı təklifi göndərilməyib.",
    noXRayCardsForThis: "Bu video üçün hələ İks-Rey kartı yoxdur.",
    noItIsNotMadeFor: "Xeyr, uşaqlar üçün hazırlanmayıb",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 doğrulaması",
    nonCriticalWarningsAcknowledgedVideoIs: "Kritik olmayan xəbərdarlıqlar təsdiqləndi. Video yayımlanmağa hazırdır.",
    officialAnimatedSeries: "Rəsmi cizgi seriyası.",
    on: "AÇIQ",
    onlyAdminsOrModeratorsCanExecute: "Moderasiya əməliyyatlarını yalnız Adminlər və ya Moderatorlar icra edə bilər.",
    onlyAdminsOrModeratorsCanProcess: "Apellyasiyaları yalnız Adminlər və ya Moderatorlar emal edə bilər.",
    onlyTheSha256HashIs: "Verilənlər bazasında yalnız SHA-256 həşi saxlanılır. İtirsəniz açarı dəyişdirin.",
    openAnyVideoInTheContent: "Məzmun və ya Redaktə və Treklər nişanında istənilən videonu açın, sonra Görünürlüyü Planlaşdırılmış / Premyera olaraq təyin edin.",
    openQa: "QA-nı aç",
    openWaitingRoom: "Gözləmə otağını aç",
    option: "Variant",
    optionalImageUrlHttpsOr: "İstəyə bağlı şəkil URL-i (https://... və ya ./...)",
    optionalLinkHttpsOrWatch: "İstəyə bağlı keçid (https://... və ya /watch/...)",
    orient: "Yönləndir",
    originalVideoLanguage: "Orijinal video dili",
    paidPromotionBrand: "Ödənişli təşviqat və brend",
    pasteYourBearerApiKeyKrt: "Bearer API açarınızı yapışdırın (krt_live_...)",
    pathsCompleted: "yol tamamlandı",
    pause: "Dayandır",
    paused: "Dayandırıldı",
    percentageOfViewersRetainedUpTo: "Real oxutma nümunələrinə əsasən hər vaxt işarəsinə qədər saxlanılan izləyicilərin faizi.",
    personalizedAdsCertainFeaturesWillBe: "Uşaq təhlükəsizliyi üçün fərdiləşdirilmiş reklamlar və bəzi funksiyalar məhdudlaşdırılacaq.",
    pick: "Seç",
    pickAQuickPhotoOrUpload: "Tez şəkil seçin və ya qalereyadan yükləyin:",
    pickDeviceVideo: "Cihaz videosu seç",
    pickVideoFromGalleryDeviceStorage: "Qalereya / cihaz yaddaşından video seçin",
    playlistCreated: "Pleylist yaradıldı",
    playlistDeleted: "Pleylist silindi",
    playlistNameEGEpisodes1: "Pleylist adı (məs. Episodes 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Pleylist adı (məs. Favorite Anime 2026)",
    playlistTitleCannotBeEmpty: "Pleylist başlığı boş ola bilməz.",
    playlistVisibility: "Pleylist görünürlüyü",
    pleaseSignInFirstToAccess: "KuroTub Studiyaya daxil olmaq üçün əvvəlcə daxil olun.",
    pleaseWriteYourAppealReasonFirst: "Əvvəlcə apellyasiya səbəbinizi yazın.",
    poll: "Sorğu",
    pollOptions: "Sorğu variantları",
    popularChoicePaths: "Populyar seçim yolları:",
    post: "Paylaşım",
    postAttachment: "Paylaşım əlavəsi",
    postDeleted: "Paylaşım silindi",
    practice: "Məşq",
    practiceMode: "MƏŞQ REJİMİ",
    preFlightQaAnalysisCancelledVideo: "Uçuşdan əvvəlki QA təhlili ləğv edildi. Video qaralaması təhlükəsizdir.",
    preFlightQaCompletedWithSome: "Uçuşdan əvvəlki QA bəzi kritik olmayan xəbərdarlıqlarla tamamlandı.",
    preFlightQaReady: "Uçuşdan əvvəlki QA hazırdır",
    prePublishPreFlightQa: "Yayımdan əvvəl uçuşdan əvvəlki QA",
    premiereVideosFeatureACountdownWaiting: "Premyera videolarında oxutma başlamazdan əvvəl geri sayım gözləmə otağı və real vaxt canlı çat var.",
    premieresScheduledReleases: "Premyeralar və planlaşdırılmış buraxılışlar",
    preparingAddDetailsScreen: "Təfərrüat əlavə et ekranı hazırlanır...",
    preparingThumbnails: "Miniatürlər hazırlanır...",
    preview: "Önizləmə",
    previewFrom: "Önizləmə:",
    primaryThumbnailDefault: "Əsas miniatür (Varsayılan)",
    private: "Gizli",
    privateVideoDraftTitle: "Şəxsi video qaralaması başlığı",
    privateDraft: "şəxsi/qaralama",
    proposer: "Təklifçi:",
    public: "ictimai",
    public_2: "İctimai",
    publicCommunityCircleFeed: "İctimai • İcma və Circle lenti",
    publishClip: "Klipi yayımla",
    publishPost: "Paylaşımı yayımla",
    publishVideosToCompareReleaseHour: "Buraxılış saatı performansını müqayisə etmək üçün videolar yayımlayın.",
    published: "Yayımlanıb",
    publishing: "Yayımlanır...",
    qaReportIsStaleReRun: "QA hesabatı köhnəlib • Yayımlamadan əvvəl yenidən işə salın",
    questionOrInteractiveChoicePrompt: "Sual və ya interaktiv seçim sorğusu...",
    queueHistory: "Növbə və tarixçə",
    quizAccuracy: "Viktorina dəqiqliyi:",
    quizAnswerExplanationShownAfterViewer: "Viktorina cavabının izahı izləyici cavab verdikdən sonra göstərilir...",
    quotaOnDeviceProcessing: "Kvota və cihazda emal",
    range: "diapazon",
    range15180Seconds: "diapazon 15–180 saniyə",
    rateLimitErrorSchemaWebhookHmac: "Sürət limiti, xəta sxemi və Webhook HMAC doğrulaması",
    reRunQa: "QA-nı yenidən işə sal",
    readyToEditDetails: "Təfərrüatları redaktə etməyə hazırdır",
    readyToSaveOnUploadSave: "Yükləmə/Yadda Saxlama zamanı saxlanmağa hazırdır",
    realMultiViewerLiveStreamingIs: "Real çox izləyicili canlı yayım bu yerli WebView mühitində simulyasiya edilmir və ya saxtalaşdırılmır, çünki RTMP/HLS və ya WebRTC yayımı xarici ingest serveri və SFU/CDN tələb edir.",
    realTimeAnalytics: "Real vaxt analitikası",
    realTimeDanmaku: "Real vaxt danmaku",
    realTimeTimelineReactions: "Real vaxt vaxt xətti reaksiyaları",
    reason: "Səbəb:",
    recentContent: "Son məzmun",
    recommendedProductionIntegrationOptions: "Tövsiyə olunan istehsal inteqrasiya variantları:",
    recordingOutputIsEmptyMakeSure: "Yazma nəticəsi boşdur. Kameranın aktiv olduğundan əmin olun və ya qalereyadan video idxal edin.",
    redeliverySucceeded: "Yenidən göndəriş uğurlu oldu!",
    refreshAnalytics: "Analitikanı yenilə",
    regardlessOfYourLocationYouAre: "Məkanınızdan asılı olmayaraq, Uşaqların Onlayn Məxfiliyinin Qorunması Qanununa (COPPA) və KuroTub İcma Qaydalarına əməl etməyiniz qanunla tələb olunur.",
    regardlessOfYourLocationYouRe: "Məkanınızdan asılı olmayaraq, Uşaqların Onlayn Məxfiliyinin Qorunması Qanununa (COPPA) əməl etməyiniz qanunla tələb olunur. Məzmununuzun uşaqlar üçün hazırlanıb-hazırlanmadığını bizə deyin.",
    regularVideo: "Adi video",
    releaseScheduleAddedToCalendar: "Buraxılış cədvəli Təqvimə əlavə edildi!",
    reload: "Yenidən yüklə",
    reloadStudio: "Studiyanı yenidən yüklə",
    remixCreation: "Remiks yaradılması",
    removeAudio: "Audionu sil",
    removeFromQueue: "Növbədən sil",
    removeImage: "Şəkli sil",
    removePoll: "Sorğunu sil",
    replace: "Əvəz et",
    reportNotFound: "Hesabat tapılmadı.",
    reselectFile: "Faylı yenidən seç",
    responses: "cavablar",
    restrictCertainChatFeaturesPerCoppa: "COPPA siyasətinə uyğun olaraq bəzi çat funksiyalarını məhdudlaşdırın",
    resume: "Davam et",
    retouch: "Retuş",
    retry: "Yenidən cəhd et",
    retryFailed: "Yenidən cəhd uğursuz oldu.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: HTTP 429 RATE_LIMITED qaytarıldıqda saniyə gözləyin",
    reviewCommunitySubtitlesDubbingAndX: "İzlə səhifəsinə yayımlamadan əvvəl icma altyazılarını, səsləndirməni və İks-Rey məlumat kartı təkliflərini nəzərdən keçirin.",
    reviewerNote: "Rəyçinin qeydi:",
    revoked: "Ləğv edilib",
    rollbackBaseline: "Bazaya geri qayıt",
    rotate: "Fırlat",
    rotateSecret: "Sirri dəyişdir",
    rtcpeerconnectionAvailable: "RTCPeerConnection mövcuddur",
    runABTest: "A/B testi işə sal",
    running: "İcra olunur...",
    s: "s",
    savePublishCard: "Kartı saxla və yayımla",
    savePublishLyricsTrack: "Mahnı sözləri trekini saxla və yayımla",
    saveCardChanges: "Kart dəyişikliklərini saxla",
    saveDraft: "Qaralamanı saxla",
    saveNewSeries: "Yeni seriyanı saxla",
    savePlaylist: "Pleylisti saxla",
    savePrivateDraft: "Şəxsi qaralamanı saxla",
    saveSchedule: "Cədvəli saxla",
    saveSettings: "Parametrləri saxla",
    saveThisVideoToYourChannel: "Bu videonu kanalınızın pleylist kolleksiyasına və ya seriyasına saxlayın",
    saveWebhook: "Webhook-u saxla",
    sceneContextDescription: "Səhnə kontekstinin təsviri...",
    schedulePremiere: "Cədvəl və premyera",
    scheduleEpisodeRelease: "Epizod buraxılışını planlaşdır",
    scheduleLatestVideoAsPremiere: "Ən Son Videonu Premyera kimi Planlaşdır",
    scheduleNotSet: "Cədvəl təyin edilməyib",
    scheduled: "Planlaşdırılıb",
    scheduledReleaseTime: "Planlaşdırılmış buraxılış vaxtı",
    scheduledReleaseTime_2: "Planlaşdırılmış Buraxılış Vaxtı",
    sdhDeafHohSfxSpeakers: "SDH (Kar/HoH: [SFX] və danışanlar)",
    sdhTracksMustBeOfType: "SDH trekləri altyazı növündən olmalıdır.",
    searchAiCaptionTargetLanguage: "Sİ başlıq hədəf dilini axtar...",
    searchOrTypeCityCountryE: "Şəhər / ölkə axtarın və ya yazın (məs. Tokyo, Japan)",
    searchVideoTitleOrZone: "Video başlığı və ya zonası axtar...",
    searchingChannels: "Kanallar axtarılır...",
    seasonsFor: "Mövsümlər:",
    sec: "san",
    second: "İkinci",
    secondsBeforeEnd: "Bitməzdən əvvəl saniyələr",
    select916ShortsVideo: "9:16 Şorts Videosu Seç",
    selectASeasonAndVideoFirst: "Əvvəlcə mövsüm və video seçin.",
    selectAValidScheduledBroadcastTime: "Etibarlı planlaşdırılmış yayım vaxtı seçin.",
    selectAnImageFilePngJpg: "Miniatür üçün şəkil faylı seçin (PNG/JPG/WebP).",
    selectAnImageFilePngJpg_2: "Miniatür tərcüməsi üçün şəkil faylı seçin (PNG/JPG/WebP).",
    selectAtLeastOneValidApi: "Ən azı bir etibarlı API icazə əhatəsini seçin.",
    selectAtLeastOneWebhookEvent: "Ən azı bir webhook hadisə növünü seçin.",
    selectAudience: "Auditoriyanı seçin",
    selectFiles: "Faylları seçin",
    selectHd169VideoFile: "Cihazdan HD / 16:9 video faylı seçin",
    selectLanguageForThumbnailTranslation: "Miniatür tərcüməsi üçün dil seçin",
    selectManually: "Əl ilə seçin",
    selectMultiPartEpisodes: "Çoxhissəli epizodları seçin",
    selectRemovedVideo: "Silinmiş videonu seçin",
    selectRestEndpoint: "REST son nöqtəsini seçin",
    selectVideoFile: "Video faylı seçin",
    selectVideoFilesToUpload: "Yükləmək üçün video faylları seçin",
    selected: "seçildi",
    seriesDeleted: "Seriya silindi.",
    seriesId: "Seriya ID-si",
    seriesTitleEGAzureHorizon: "Seriya başlığı (məs. Azure Horizon)",
    sessions: "sessiyalar",
    setAsPremiere: "Premyera kimi təyin et",
    setTitleVisibilityAndAudienceCompliance: "Başlığı, görünürlüyü və auditoriya uyğunluğunu təyin edin",
    setUpPremiereCountdown: "Premyera geri sayımını quraşdırın",
    shareLatestEpisodeAnnouncementsOrGreet: "Ən son epizod elanlarını paylaşın və ya fanatlarınızı salamlayın...",
    shareStreamLink: "Yayım linkini paylaş",
    shortSeriesSynopsis: "Qısa seriya sinopsisi...",
    shortsVertical916: "Şorts (Şaquli 9:16)",
    shortsVideoDuration: "Şorts video müddəti",
    shortsVideoDurationSlider15To: "Şorts video müddəti sürüşdürücüsü 15-dən 180 saniyəyə qədər",
    show: "Göstər",
    showComment: "Şərhi göstər",
    showCountdownLiveChatRoomBefore: "Video başlamazdan əvvəl geri sayım və canlı çat otağını göstərin.",
    showDanmaku: "Danmakunu göstər",
    showDislikeCount: "Bəyənməmə sayını göstər",
    showLess: "Daha az göstər",
    shownWhenAViewerSLanguage: "İzləyicinin dilində lokallaşdırılmış miniatür olmadıqda göstərilir.",
    sign: "İMZA",
    signInNow: "İndi daxil olun",
    signInToDeleteVideos: "Videoları silmək üçün daxil olun.",
    signInToKurotubeStudio: "KuroTub Studiyaya daxil olun",
    signInToManageUploadQueues: "Yükləmə növbələrini, video məzmununu, saxlama analitikasını və kanal premyeralarını idarə etmək üçün daxil olun.",
    signInToSubmitAnAppeal: "Apellyasiya göndərmək üçün daxil olun.",
    signLanguageInterpreterPip: "İşarə dili tərcüməçisi (PiP)",
    signLanguageTracksMustBeOf: "İşarə dili trekləri video növündən olmalıdır.",
    someTracksFailedToUpload: "Bəzi trekləri yükləmək mümkün olmadı.",
    splitEpisodeSegmentsSoViewersCan: "İzləyicilər əsas anlara keçə bilsin deyə epizod seqmentlərini bölün",
    standardDubbingAudio: "Standart səsləndirmə / Audio",
    standardKurotubeLicense: "Standart KuroTub lisenziyası",
    standardSubtitles: "Standart altyazılar",
    standardVideoVersion: "Standart video versiyası",
    start: "Başla",
    startSeconds: "Başlanğıc (saniyə)",
    startPart: "Başlanğıc hissəsi",
    startTimeForChapter: "Fəsil üçün başlanğıc vaxtı",
    stop: "Dayandır",
    stopPracticeMode: "Məşq rejimini dayandır",
    stopShortsRecording: "Şorts yazısını dayandır",
    storageUsed: "İstifadə olunan yaddaş:",
    studioComplianceQuality: "Studiya uyğunluğu və keyfiyyəti",
    studyFriendly: "Tədris üçün əlverişli",
    studyFriendly_2: "Tədris üçün əlverişli",
    submitModerationAppeal: "Moderasiya apellyasiyası göndər",
    subtitleFileIsEmpty: "Altyazı faylı boşdur.",
    subtitleLabel: "Altyazı etiketi",
    subtitleLabelAutoFilledByLanguage: "Altyazı etiketi (dilə görə avtomatik doldurulur)",
    subtitleLanguage: "Altyazı dili",
    subtitlesVttSrtAssAiCaptions: "Altyazılar (VTT / SRT / ASS) və Sİ başlıqlar",
    subtitlesAudio: "Altyazılar və Audio",
    subtitlesLyricsAudioVideo: "Altyazılar, Mahnı sözləri, Audio və Video",
    suchAsPaidProductPlacementSponsorships: "Məsələn, ödənişli məhsul yerləşdirmə, sponsorluqlar və ya təsdiqlər.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Sinxronlaşdırılmış mahnı sözləri və Karaoke (LRC / Genişləndirilmiş LRC / VTT)",
    tapUploadAboveToSelectA: "Video seçmək və yayım təfərrüatlarını tamamlamaq üçün yuxarıdakı Yüklə düyməsinə toxunun.",
    targetAiSubtitleLanguage: "Hədəf Sİ altyazı dili",
    tellViewersAboutYourVideoTimestamps: "İzləyicilərə videonuz, vaxt işarələri, kreditlər və ya #teqlər barədə danışın",
    testNewUploadEvent: "Yeni yükləmə hadisəsini sınaqdan keçir",
    testThumbnailsTitlesWithStatisticalSignificance: "Miniatürləri və başlıqları statistik əhəmiyyətlə sınaqdan keçirin",
    testTitlesAndThumbnails: "Başlıqları və miniatürləri sınaqdan keçirin",
    theVideoOwnerDisabledClipCreation: "Video sahibi bu video üçün klip yaratmağı söndürüb.",
    thereAreNoActiveWarningsOr: "Hesabınızda aktiv xəbərdarlıq və ya moderasiya sanksiyası yoxdur.",
    thumbnailSubtitles: "Miniatür və altyazılar",
    thumbnailBUrlData: "Miniatür B URL / məlumat",
    thumbnailCUrlData: "Miniatür C URL / məlumat",
    thumbnailTranslations: "Miniatür tərcümələri",
    thumbnailVariantC: "Miniatür variantı C",
    time: "Vaxt:",
    timestampSeconds: "Vaxt möhürü (Saniyə)",
    titleEGFrierenSawanoHiroyuki: "Başlıq (məs. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Başlıq və miniatür A/B təcrübəsi",
    titleThumbnailABExperiments: "Başlıq və miniatür A/B təcrübələri",
    titleThumbnailRolledBackToBaseline: "Başlıq və miniatür bazaya geri qaytarıldı.",
    titleThumbnailOrTrackListChanged: "Son QA hesabatından bəri başlıq, miniatür və ya trek siyahısı dəyişib. Nəticələrin dəqiq qalması üçün yayımlamadan əvvəl QA-nı yenidən işə salın.",
    to: "kimi",
    toHelpViewersDiscoverYourVideo: "izləyicilərə videonuzu tapmaqda kömək etmək üçün.",
    topicBroadcastNote: "Mövzu / Yayım qeydi",
    totalCalls: "Ümumi zənglər",
    totalDuration: "Ümumi müddət:",
    totalViews: "ümumi baxışlar",
    trackRemoved: "Trek silindi",
    trackVersionHistory: "Trek versiya tarixçəsi",
    unlisted: "siyahıya alınmamış",
    unlisted_2: "Siyahıya alınmamış",
    unpin: "Sabiti ləğv et",
    unsupportedVideoFormat: "Dəstəklənməyən video formatı.",
    upcomingEpisodeTitle: "Gələcək epizod başlığı",
    upload: "Yüklə",
    upload1OrMultipleAudioDubs: "1 və ya bir neçə audio səsləndirmə yükləyin",
    upload1OrMultipleVideoDub: "1 və ya bir neçə video səsləndirmə treki yükləyin",
    upload1OrMultipleVttSrt: "1 və ya bir neçə VTT / SRT / ASS faylı yükləyin",
    uploadFailed: "Yükləmə uğursuz oldu",
    uploadFormat: "Yükləmə formatı",
    uploadFromGallery: "Qalereyadan yüklə",
    uploadNow: "İndi yüklə",
    uploadSequentialAnimeTutorialEpisodes: "Ardıcıl anime / təlim epizodları yükləyin",
    uploadVideosViaTheUploadTab: "Təfərrüatları, altyazıları və buraxılış cədvəllərini burada idarə etmək üçün Yüklə tabı vasitəsilə videolar yükləyin.",
    uploadingDetails: "Təfərrüatlar yüklənir...",
    uploadingVideo: "Video yüklənir...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Yükləmələr avtomatik dayandırılır, çünki \"Yalnız Wi-Fi üzərindən yüklə\" rejimi aktivdir.",
    uploadsAreSplitInto256Kb: "Yükləmələr 256 KB hissələrə bölünür ki, əlaqə kəsilsə təhlükəsiz davam etdirilə bilsin. Miniatür namizədləri və axtarış sprite-ları Təfərrüat əlavə et ekranı açılmadan əvvəl birbaşa cihazda çıxarılır.",
    usage: "İstifadə:",
    useTheEditButtonOnEach: "Görünürlüyü, Auditoriya COPPA-nı, başlıq @kanal qeydlərini, Ödənişli təşviqatları, Vaxt xətti fəsillərini, Sİ altyazılarını və Son ekranları idarə etmək üçün hər videodakı redaktə düyməsindən istifadə edin.",
    useTheSliderOrLeftRight: "Saniyələri dəyişmək üçün işarədəki sürüşdürücüdən və ya sol/sağ ox düymələrindən istifadə edin.",
    userIsNotAuthenticated: "İstifadəçi autentifikasiya olunmayıb.",
    userNotFound: "İstifadəçi tapılmadı.",
    variantBThumbnail: "Variant B miniatürü",
    variantBTitleMax2Title: "Variant B başlığı (Cəmi maks. 2 başlıq variantı)",
    versionHistory: "Versiya tarixçəsi",
    viaInviteLinkOnly: "Yalnız dəvət linki ilə",
    videoCards: "Video kartları",
    videoChapters: "Video fəsilləri",
    videoDeleted: "Video silindi",
    videoDescriptionUpTo10000Characters: "Video təsviri 10000 simvola qədər",
    videoDetailsUploadedSaved: "Video təfərrüatları yükləndi və saxlanıldı",
    videoDubbingTrackLanguageVersion: "Video səsləndirmə treki / Dil versiyası",
    videoDubbingTrackLanguage: "Video səsləndirmə trekinin dili",
    videoDubbingTracks: "Video səsləndirmə trekləri",
    videoFrameOptions: "Video kadrı variantları",
    videoFrameSampling: "Video kadrı nümunələməsi",
    videoLocation: "Video məkanı",
    videoMoodVibeMoodDiscovery: "Video əhvalı / Vibe (Əhval kəşfi)",
    videoMoodSpoilerProtectionAiLanguage: "Video əhvalı, Spoyler qorunması, Sİ, Dil və Teqlər",
    videoNotFound: "Video tapılmadı.",
    videoPassedAllPreFlightQa: "Video bütün uçuşdan əvvəlki QA yoxlamalarından keçdi!",
    videoPreview: "Video önizləməsi",
    videoReadyCompleteDetailsBeforePublishing: "Video hazırdır! Yayımlamadan əvvəl təfərrüatları tamamlayın.",
    videoRemoval: "Videonun silinməsi",
    videoSyncOffsetMilliseconds: "Video sinxronlaşdırma ofseti millisaniyələr",
    videoTagsCommaSeparatedMax20: "Video teqləri (Vergüllə ayrılmış, maks. 20)",
    videoTitleIsRequired: "Video başlığı tələb olunur.",
    videoTitleMustBe100Characters: "Video başlığı 100 simvoldan və ya daha az olmalıdır.",
    videoTrackLabel: "Video trek etiketi",
    videosCommentsCommunityPosts: "videolar, şərhlər və icma paylaşmları",
    viewAll: "Hamısına bax",
    viewerClipping: "İzləyici klip yaratması",
    viewerSuggestions: "İzləyici təklifləri",
    viewers: "izləyicilər",
    views: "baxışlar",
    visibility: "Görünürlülük",
    warningHistoryAppealStatus: "Xəbərdarlıq tarixçəsi və apellyasiya statusu",
    warnings: "Xəbərdarlıqlar",
    webhookCreatedCopyYourHmacSigning: "Webhook yaradıldı. HMAC imzalama sirrinizi indi kopyalayın.",
    webhookDeliveryLogNotFound: "Webhook göndəriş jurnalı tapılmadı.",
    webhookDeliveryLogsMax5Retries: "Webhook göndəriş jurnalları (Maks. 5 yenidən cəhd + Dead Letter)",
    webhookEnabled: "Webhook aktivdir.",
    webhookEndpointUrl: "Webhook son nöqtə URL-i",
    webhookEndpointUrlIsInvalidOr: "Webhook son nöqtə URL-i yanlışdır və ya bloklanıb.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC imzalama sirri (Yalnız bir dəfə göstərilir)",
    webhookName: "Webhook adı",
    webhookNameEGDiscordRelay: "Webhook adı (məs. Diskord Reley)",
    webhookNameCannotBeEmpty: "Webhook adı boş ola bilməz.",
    webhookNotFound: "Webhook tapılmadı.",
    webhookRevoked: "Webhook ləğv edildi.",
    webhookSigningSecretRotated: "Webhook imzalama sirri dəyişdirildi.",
    webhooksOkDlq: "Webhook-lar (OK / DLQ)",
    webvttStoredInBlob: "WebVTT blob-da saxlanılır.",
    whatAreYouWorkingOnShare: "Nə üzərində işləyirsiniz? Kliplər, sorğular və ya ən son buraxılışınızı paylaşın...",
    winningVariantAppliedToVideo: "Qalib variant videoya tətbiq edildi!",
    writeAClearRejectionReasonFor: "Töhfəçi üçün aydın rədd səbəbi yazın...",
    writeAMessageOrAttachA: "Əvvəlcə mesaj yazın və ya şəkil/video əlavə edin.",
    writeFullEpisodeSynopsisKeyChapter: "Tam epizod sinopsisi, əsas fəsil vaxt işarələri, musiqi kreditləri, istinad linkləri və ya @mention əməkdaş kanalını yazın...",
    xKurotubeDeliveryEventIdUse: "X-KuroTub-Delivery: <event_id> (idempotentlik açarı kimi istifadə edin)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: API açarı üçün dəqiqədə maksimum sorğu sayı",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Aktiv pəncərədə qalan kvota",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Kvotanın sıfırlandığı epoch saniyələri",
    xRayCardCategory: "İks-Rey kartı kateqoriyası",
    xRayCardEditedPublished: "İks-Rey kartı redaktə edildi və yayımlandı.",
    xRayCardUpdated: "İks-Rey kartı yeniləndi.",
    xRayInfoCards: "İks-Rey məlumat kartları",
    xRayInfoCardsCommunitySuggestions: "İks-Rey məlumat kartları və icma təklifləri",
    xRayPublishStatus: "İks-Rey yayım statusu",
    xRaySuggestionEditedPublished: "İks-Rey təklifi redaktə edildi və yayımlandı.",
    xRaySuggestions: "İks-Rey təklifləri",
    yesItIsMadeForKids: "Bəli, uşaqlar üçün hazırlanıb",
    youCanChoose1ImageFor: "Seçilmiş dil üçün 1 şəkil seçə bilərsiniz və ya belə adlandırılmış bir neçə fayl seçə bilərsiniz ",
    youDoNotHaveAnySeries: "Hələ seriyanız yoxdur. Yuxarıda ilk seriyanızı yaradın!",
    youDoNotHavePermissionTo: "Bu videonu silmək üçün icazəniz yoxdur.",
    youDoNotHavePermissionTo_2: "Bu videonu redaktə etmək üçün icazəniz yoxdur.",
    yourAccountIsSuspendedBanned: "Hesabınız dayandırılıb (Qadağan edilib)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " demo seeder, moderasiya, istifadəçi rəyi və təhlükəsizliyi idarə etmək üçün hesab.",
    demoBadgeOnCards: "\"DEMO\" nişanı kartlarda",
    demoBadgeShown: "\"DEMO\" nişanı göstərilir.",
    demoFiles: "/demo/ faylları",
    accessDeniedAdminOnly: "Giriş rədd edildi • Yalnız Admin",
    accountAppeal: "Hesab apellyasiyası",
    accountBanLifted: "Hesab qadağası qaldırıldı.",
    actionReasonNoteForWarningBan: "Əməliyyat səbəbi qeydi (xəbərdarlıq / qadağa üçün)...",
    active: "Aktiv",
    actor: "Aktyor:",
    addHomeBanner: "Ana səhifə banneri əlavə et",
    addShopItemVirtualCoins: "Mağaza elementi əlavə et (Virtual sikkələr)",
    adminConsole: "Admin konsolu",
    adminPermissionRequired: "Admin icazəsi tələb olunur",
    allDemoDocuments: "Bütün demo sənədlər",
    andThe: "və",
    appealApprovedAccountContentRestored: "Apellyasiya təsdiqləndi və hesab/məzmun bərpa edildi.",
    appealRejected: "Apellyasiya rədd edildi.",
    approve: "Təsdiqlə",
    approvedByAdmin: "Admin tərəfindən təsdiqlənib",
    auto: "Avto",
    avatarFrame: "Avatar çərçivəsi",
    badgeEGNew: "Nişan (məs. NEW)",
    badgeLabel: "Nişan etiketi",
    banAccount: "Hesabı qadağan et",
    banned: "QADAĞAN EDİLİB",
    bannerDeleted: "Banner silindi.",
    banners: "Bannerlər",
    bannersList: "Bannerlər siyahısı",
    browser: "Brauzer:",
    coinPrice: "Sikkə qiyməti",
    coinReward: "Sikkə mükafatı",
    coinShopItemAdded: "Sikkə mağaza elementi əlavə edildi!",
    coins: "Sikkələr",
    consumableItem: "İstehlak edilə bilən element",
    cosmeticItemName: "Kosmetik element adı...",
    create5FeaturedCreatorChannelsKagero: "5 seçilmiş yaradıcı kanalı yaradın (Kagero Renderuorks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 orijinal video (360p–4K, 24–240 FPS), 12 Şorts, istəyə bağlı səsləndirmə, VTT altyazılar, fəsillər və danmaku.",
    createSeasonalEvent: "Mövsümi hadisə yaradın",
    daily: "Gündəlik",
    dailyCheckIn: "Gündəlik giriş",
    danmakuStyle: "Uçan şərh üslubu",
    deleteText: "Sil",
    deleteAll: "Hamısını sil",
    deleteAllDemo: "Bütün demonu sil",
    deleteAllDemoData: "Bütün demo məlumatları silinsin?",
    deleteDemo: "DEMO-NU SİL",
    demoChannels: "Demo kanalları",
    demoDataGenerationCancelled: "Demo məlumatların yaradılması ləğv edildi.",
    demoDataStatus: "Demo məlumat statusu",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, tez yükləmə, moderasiya, rəy və təhlükəsizlik.",
    demoVideos: "demo videoları",
    description: "Təsvir",
    device: "Cihaz:",
    durationDays: "Müddət (gün)",
    eventAccentColor: "Hadisə vurğu rəngi",
    eventDeleted: "Hadisə silindi.",
    event: "Hadisə:",
    evidence: "Sübut:",
    exampleKurotubeEpisode1Teaser: "Nümunə: KuroTub Episode 1 Teaser",
    excluded: "istisna edilib.",
    expReward: "EXP mükafatı",
    failedToAddShopItem: "Mağaza elementi əlavə etmək mümkün olmadı.",
    failedToApproveAppeal: "Apellyasiyanı təsdiqləmək mümkün olmadı.",
    failedToApproveVideo: "Videonu təsdiqləmək mümkün olmadı.",
    failedToBanTargetAccount: "Hədəf hesabı qadağan etmək mümkün olmadı.",
    failedToDeleteBanner: "Banneri silmək mümkün olmadı.",
    failedToDeleteDemoData: "Demo məlumatlarını silmək mümkün olmadı.",
    failedToDeleteEvent: "Hadisəni silmək mümkün olmadı.",
    failedToDeleteMission: "Tapşırığı silmək mümkün olmadı.",
    failedToDeleteReportTarget: "Şikayət hədəfini silmək mümkün olmadı.",
    failedToDeleteShopItem: "Mağaza elementini silmək mümkün olmadı.",
    failedToDeleteVideo: "Videonu silmək mümkün olmadı.",
    failedToDismissReport: "Şikayəti rədd etmək mümkün olmadı.",
    failedToHideVideo: "Videonu gizlətmək mümkün olmadı.",
    failedToPopulateDemoData: "Demo məlumatlarını doldurmaq mümkün olmadı.",
    failedToRejectAppeal: "Apellyasiyanı rədd etmək mümkün olmadı.",
    failedToSaveBanner: "Banneri saxlamaq mümkün olmadı.",
    failedToSaveEvent: "Hadisəni saxlamaq mümkün olmadı.",
    failedToSaveMission: "Tapşırığı saxlamaq mümkün olmadı.",
    failedToSendWarning: "Xəbərdarlıq göndərmək mümkün olmadı.",
    failedToUpdateBadgeSetting: "Nişan parametrini yeniləmək mümkün olmadı.",
    failedToUpdateBannerStatus: "Banner statusunu yeniləmək mümkün olmadı.",
    failedToUpdateEventStatus: "Hadisə statusunu yeniləmək mümkün olmadı.",
    failedToUpdateFeedbackStatus: "Rəy statusunu yeniləmək mümkün olmadı.",
    failedToUpdateItemStatus: "Element statusunu yeniləmək mümkün olmadı.",
    failedToUpdateMissionStatus: "Tapşırıq statusunu yeniləmək mümkün olmadı.",
    failedToUpdateUserBanStatus: "İstifadəçi qadağa statusunu yeniləmək mümkün olmadı.",
    failedToUploadVideo: "Video yükləmək mümkün olmadı.",
    featured: "SEÇİLMİŞ",
    featuredContentCuratedByKurotubeAdmins: "KuroTub adminləri tərəfindən seçilmiş məzmun.",
    feedback: "Rəy",
    feedbackBugReportsInbox: "Rəy və xəta hesabatları qutusu",
    feedbackScreenshotAttachment: "Rəy skrinşot əlavəsi",
    fillDemoData: "Demo məlumatlarını doldur",
    folderWillBeDeletedYourReal: "qovluğu silinəcək. Real videolarınız təhlükəsiz qalacaq.",
    followChannel: "Kanalı izlə",
    hide: "Gizlət",
    highlightTitle: "Vurğulanan başlıq...",
    home: "Ana səhifə",
    homeBannerAdded: "Ana səhifə banneri əlavə edildi.",
    ifEmptyAFrameIsAutomatically: "Boşdursa, videodan avtomatik kadr çəkilir.",
    imageUrlOptional: "Şəkil URL-i (istəyə bağlı)",
    items: "Elementlər",
    kuroOutfit: "Kuro geyimi",
    kurotubeAdminPanel: "KuroTub Admin Paneli",
    limitedSeasonalEvents: "Məhdud mövsümi hadisələr",
    loadingAnalyticsSummary: "Analitika xülasəsi yüklənir...",
    manageMissions: "Tapşırıqları idarə et",
    markAsShort916: "Şort kimi işarələ (9:16)",
    markAsSpoilerHeavy: "Spoilerlə zəngin kimi işarələ",
    markDemoVideosOnTheFeed: "Lentdə demo videoları işarələyin.",
    markResolved: "Həll edilmiş kimi işarələ",
    markReviewed: "Yoxlanılmış kimi işarələ",
    mediaSize: "Media ölçüsü",
    minLevel: "Min. səviyyə",
    missionDeleted: "Tapşırıq silindi.",
    missionTitleEGWatch5: "Tapşırıq başlığı (məs. 5 Anime videosu izlə)...",
    moderation: "Moderasiya",
    newMissionAdded: "Yeni tapşırıq əlavə edildi!",
    noAppealsSubmittedYet: "Hələ apellyasiya göndərilməyib.",
    noBannersSavedYet: "Hələ banner saxlanılmayıb.",
    noMatchingAuditLogEntriesYet: "Hələ uyğun audit jurnalı girişi yoxdur.",
    noNonDemoAccountsRegisteredYet: "Hələ demo olmayan hesab qeydiyyatdan keçməyib.",
    noReportsMatchThisFilter: "Bu süzgəcə uyğun şikayət yoxdur.",
    noSeasonalEventLinkGeneral: "Mövsümi tədbir linki yoxdur (Ümumi)",
    noUserFeedbackMatchesTheFilter: "Süzgəcə uyğun istifadəçi rəyi yoxdur.",
    noVideosInDatabaseYet: "Verilənlər bazasında hələ video yoxdur.",
    oneTime: "Birdəfəlik",
    openOnly: "Yalnız açıq",
    openReports: "Açıq şikayətlər",
    or: "və ya",
    originalVideoSourcesOfflineFallback: "Orijinal video mənbələri və oflayn ehtiyat",
    password: "Şifrə:",
    pending: "gözləyir",
    phase: "Mərhələ:",
    play: "Oynat",
    postComment: "Şərh paylaş",
    previewToken: "Önizləmə tokeni",
    profileTheme: "Profil mövzusu",
    publishVideo: "Videonu yayımla",
    quickInitial1VideoTitleUpload: "Studiya Mərhələ 7-dən əvvəl tez ilkin 1 video + başlıq yükləməsi.",
    quickUploadAdmin: "Tez yükləmə (Admin)",
    readOnlyChronologicalTrailForSign: "Şərhdə sizi qeyd etdi: \"@takokuro bu yeni 4K 50fps fraktala baxın!\"",
    realAnalyticsNonDemo: "Real analitika (Demo deyil)",
    realChannels: "Real kanallar",
    realVideos: "Real videolar",
    reject: "Rədd et",
    rejectedByAdmin: "Admin tərəfindən rədd edilib",
    reloadAnalytics: "Analitikanı yenidən yüklə",
    reportDismissed: "Şikayət rədd edildi.",
    reportsQueue: "Şikayətlər növbəsi",
    reviewAppeals: "Apellyasiyalara bax",
    reviewerNote: "Rəyçinin qeydi...",
    role: "Rol:",
    routeZonesAnime: "Marşrut (/zones/anime)",
    route: "Marşrut:",
    royaltyFreeVideoCatalog: "Royalty-free video kataloqu",
    safeToReRunWithoutDuplicates: "Təkrarlanmadan yenidən işə salmaq təhlükəsizdir. Real videolar Studiyada (Mərhələ 7) yükləndikdən sonra demo məlumatlarını silin.",
    saveBanner: "Banneri saxla",
    saveMission: "Tapşırığı saxla",
    searchActionUidUsernameOrSummary: "Əməliyyat, UID, istifadəçi adı və ya xülasə axtar...",
    seasonal: "Mövsümi",
    seasonalEventNameEGWinter: "Mövsümi hadisə adı (məs. Winter Reef Gala)...",
    seasonalEventSaved: "Mövsümi hadisə saxlanıldı!",
    security: "Təhlükəsizlik",
    securityAuditLogImmutable: "Təhlükəsizlik audit jurnalı (Dəyişməz)",
    selectAVideoAndEnterA: "Əvvəlcə video seçin və başlıq daxil edin.",
    sender: "Göndərən:",
    shareVideo: "Videonu paylaş",
    shopItemDeleted: "Mağaza elementi silindi.",
    shortEventDescription: "Qısa hadisə təsviri...",
    shortSubtitle: "Qısa altyazı...",
    shortVideoSummary: "Qısa video xülasəsi...",
    showingUserFeedbackSubmittedFromSettings: "Parametrlərdən (S12-04) və Yardım Mərkəzindən göndərilmiş istifadəçi rəyləri göstərilir.",
    stickerPack: "Stiker paketi",
    subCategory: "Alt kateqoriya",
    switchAccount: "Hesabı dəyişdir",
    tagsCommaSeparated: "Teqlər (vergüllə ayrılmış)",
    target: "Hədəf",
    targetAccountBanned: "Hədəf hesab qadağan edildi.",
    targetDeletedTakenDown: "Hədəf silindi / endirildi.",
    testAccount: "Sınaq hesabı:",
    thisPageIsOnlyAvailableFor: "Bu səhifə yalnız aşağıdakılar üçün mövcuddur ",
    thumbnailOptional: "Miniatür (İstəyə bağlı)",
    toContinue: "davam etmək üçün:",
    toUpdateToTheLatestSeekable: "ən son axtarıla bilən formata yeniləmək üçün.",
    total: "cəmi",
    type: "Növ",
    typeDeleteDemoToConfirm: "Təsdiqləmək üçün DELETE DEMO yazın.",
    unban: "Qadağanı qaldır",
    until: "kimi",
    uploadVideo: "Video yüklə",
    userModeration: "İstifadəçi moderasiyası",
    usesOfficialRoyaltyFreeHttpsStreaming: "Oflayn olduqda yerli kliplərə avtomatik keçid ilə rəsmi royalty-free HTTPS yayım mənbələrindən (Wikimedia Commons, İnternet Arxivi, Blendər Foundation, Video.js) istifadə edir.",
    videoApproved: "Video təsdiqləndi.",
    videoDeleted: "Video silindi.",
    videoFileMp4Webm: "Video faylı (MP4/WebM) *",
    videoHidden: "Video gizlədildi.",
    videoMoodOptional: "Video əhvalı (İstəyə bağlı)",
    videoTitle: "Video başlığı *",
    videosShorts: "Videolar və Şorts",
    videosList: "Videolar siyahısı",
    views: "Baxışlar",
    virtualCoinShop: "Virtual sikkə mağazası",
    warn: "Xəbərdar et",
    warningSentToUser: "İstifadəçiyə xəbərdarlıq göndərildi.",
    warnings: "Xəbərdarlıqlar:",
    watchMinutes: "İzləmə dəqiqələri",
    watchVideos: "Videoları izlə",
    weekly: "Həftəlik",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Poz / İfadə variantları)",
    aBExperimentsRequire2To: "A/B təcrübələri 2-dən 3-ə qədər variant tələb edir.",
    buttonsButtonRippleEffect: "Düymələr (Düymə və Dalğa effekti):",
    closeDrawer: "Çekmecəni bağla",
    closeDrawer_2: "Çekmecəni bağla",
    closeReactionDuet: "Reaksiya Duetini bağla",
    closeVoting: "Səsverməni bağla",
    dangerButtonClicked: "Təhlükə düyməsi klikləndi!",
    ghostButtonClicked: "Ghost düyməsi klikləndi!",
    iconbuttonClicked: "IconButton klikləndi",
    localAccountVerificationEmailUseThe: "Yerli hesab doğrulama e-poçtu. Davam etmək üçün aşağıdakı token və ya düymədən istifadə edin.",
    maximum2TitleVariants: "Maksimum 2 başlıq variantı.",
    maximum3ThumbnailVariants: "Maksimum 3 miniatür variantı.",
    openAdminPanel: "Admin panelini aç",
    openAnyVideoAndTapThe: "Altyazılardan sözləri yığmaq üçün istənilən videonu açın və pleyerin altındakı Tədris düyməsinə toxunun.",
    openAnyVideoPlayerToCreate: "Markdaun vaxt işarəsi qeydləri yaratmaq və ya axtarış zolağında rəngli əlfəcinlər qoymaq üçün istənilən video pleyeri açın.",
    openSlideDrawerDemo: "Sürüşən çekmece demosunu aç",
    openVoting: "Səsverməni aç",
    outlineButtonClicked: "Kontur düyməsi klikləndi!",
    primaryButtonClicked: "Əsas düymə klikləndi!",
    secondaryButtonClicked: "İkinci dərəcəli düymə klikləndi!",
    toggle: "Keçid",
    toggleAllIcons: "Bütün nişanları keçir",
    uploadedSintel1080pBlenderOpenMovie: "Yükləndi: Sintel 1080p Blendər Açıq Film İcmalı!",
  },
  routes: {
    applicationError: "Tətbiq xətası",
    failedToLoadAdminPanel: "Admin panelini yükləmək mümkün olmadı",
    failedToLoadChannel: "Kanalı yükləmək mümkün olmadı",
    failedToLoadCircleDetails: "Circle təfərrüatlarını yükləmək mümkün olmadı",
    failedToLoadClipDetails: "Klip təfərrüatlarını yükləmək mümkün olmadı",
    failedToLoadClips: "Klipləri yükləmək mümkün olmadı",
    failedToLoadCommunityCircles: "İcma Circle-larını yükləmək mümkün olmadı",
    failedToLoadCommunityGuidelines: "İcma Qaydalarını yükləmək mümkün olmadı",
    failedToLoadContributionsHub: "Töhfələr Mərkəzini yükləmək mümkün olmadı",
    failedToLoadConversation: "Söhbəti yükləmək mümkün olmadı",
    failedToLoadDataInspector: "Məlumat Müfəttişini Yükləmək Mümkün Olmadı",
    failedToLoadDevMailbox: "Dev Mailbox-u yükləmək mümkün olmadı",
    failedToLoadDigitalWellbeing: "Rəqəmsal rifahı yükləmək mümkün olmadı",
    failedToLoadDownloads: "Yükləmələri yükləmək mümkün olmadı",
    failedToLoadEmbedPlayer: "Embed pleyeri yükləmək mümkün olmadı",
    failedToLoadFollowing: "İzlənənləri yükləmək mümkün olmadı",
    failedToLoadHelpCenter: "Yardım Mərkəzini yükləmək mümkün olmadı",
    failedToLoadHelpTopic: "Yardım mövzusunu yükləmək mümkün olmadı",
    failedToLoadHistory: "Tarixçəni yükləmək mümkün olmadı",
    failedToLoadHome: "Ana səhifəni yükləmək mümkün olmadı",
    failedToLoadKuroReward: "Kuro Reward-u yükləmək mümkün olmadı",
    failedToLoadKuroShop: "KuroŞop-u yükləmək mümkün olmadı",
    failedToLoadKurotubeStudio: "KuroTub Studiyanı yükləmək mümkün olmadı",
    failedToLoadKurowrapped: "KuroWrapped-i yükləmək mümkün olmadı",
    failedToLoadLikedVideos: "Bəyənilən videoları yükləmək mümkün olmadı",
    failedToLoadMessages: "Mesajları yükləmək mümkün olmadı",
    failedToLoadMyNotes: "Qeydlərimi yükləmək mümkün olmadı",
    failedToLoadNotifications: "Bildirişləri yükləmək mümkün olmadı",
    failedToLoadOnThisDay: "Bu Gün xatirələrini yükləmək mümkün olmadı",
    failedToLoadPasswordRecovery: "Şifrə bərpasını yükləmək mümkün olmadı",
    failedToLoadPasswordReset: "Şifrə sıfırlamanı yükləmək mümkün olmadı",
    failedToLoadPlaylists: "Pleylistləri yükləmək mümkün olmadı",
    failedToLoadPrivacyPolicy: "Məxfilik siyasətini yükləmək mümkün olmadı",
    failedToLoadPrivateVault: "Şəxsi Seyfi yükləmək mümkün olmadı",
    failedToLoadProfile: "Profili yükləmək mümkün olmadı",
    failedToLoadRegistrationPage: "Qeydiyyat səhifəsini yükləmək mümkün olmadı",
    failedToLoadReleaseSchedule: "Buraxılış cədvəlini yükləmək mümkün olmadı",
    failedToLoadSearchResults: "Axtarış nəticələrini yükləmək mümkün olmadı",
    failedToLoadSeriesDetails: "Seriya təfərrüatlarını yükləmək mümkün olmadı",
    failedToLoadSeriesHub: "Serial Mərkəzini Yükləmək Mümkün Olmadı",
    failedToLoadSettings: "Parametrləri yükləmək mümkün olmadı",
    failedToLoadShorts: "Şortsu yükləmək mümkün olmadı",
    failedToLoadSignInPage: "Daxil olma səhifəsini yükləmək mümkün olmadı",
    failedToLoadSplitView: "Bölünmüş görünüşü yükləmək mümkün olmadı",
    failedToLoadStudyMode: "Tədris Rejimi-u yükləmək mümkün olmadı",
    failedToLoadStyleGuide: "Üslub Bələdçisini Yükləmək Mümkün Olmadı",
    failedToLoadTermsOfService: "Xidmət şərtlərini yükləmək mümkün olmadı",
    failedToLoadTopic: "Mövzunu Yükləmək Mümkün Olmadı",
    failedToLoadVideoPlayer: "Video pleyeri yükləmək mümkün olmadı",
    failedToLoadVirtualCoinAccount: "Virtual sikkə hesabını yükləmək mümkün olmadı",
    failedToLoadWatchLater: "Sonra izləni yükləmək mümkün olmadı",
    failedToLoadZones: "Zonaları yükləmək mümkün olmadı",
    pageNotFound: "Səhifə tapılmadı",
  },
  gamification: {
    msg_1StreakShield: " (+1 Seriya Qalxanı)",
    streakFreezeActive: " (Seriya Dondurması aktivdir!)",
    buy: "+ Al",
    buyMore: "+ Daha çox al",
    msg_1StreakFreezeCrystal: "+1 Seriya Dondurma Kristalı",
    avatarFrame: "+Avatar çərçivəsi",
    msg_1DayMissed1StreakFreeze: "1 gün buraxıldı — 1 Seriya Dondurması bu gün seriyanızı avtomatik qoruyacaq.",
    accountIsInactiveOrRestricted: "Hesab qeyri-aktivdir və ya məhdudlaşdırılıb.",
    activeBoostsNone: "Aktiv gücləndirmələr: Yoxdur",
    activity: "Fəaliyyət",
    allLevels: "Bütün səviyyələr",
    alreadyCheckedInToday: "Bu gün artıq giriş edilib.",
    angry: "Qəzəbli",
    autoArmed: "Avtomatik Hazır",
    avatarPreview: "Avatar önizləməsi",
    awesome: "Əla!",
    badgeUnlocked: "NİŞAN AÇILDI!",
    best: "Ən yaxşı",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan çərçivəsi",
    buy_2: "Al",
    buyNow: "İndi al",
    cancelChangeMethod: "Ləğv et və üsulu dəyişdir",
    categorySpotlight: "Kateqoriya diqqət mərkəzi",
    checkStatusSimulatePaymentSuccess: "Statusu yoxla / Ödəniş uğurunu simulyasiya et",
    checkInFailed: "Giriş uğursuz oldu",
    checkedInToday: "Bu Gün Qeydiyyatdan Keçdi",
    claim: "Al",
    claimed: "Alınıb",
    claiming: "Alınır...",
    closeBadgeDetails: "Nişan təfərrüatlarını bağla",
    closeCelebration: "Qeyd etməni bağla",
    closeDialog: "Dialoqu bağla",
    closePreview: "Önizləməni bağla",
    coinsDayCap: "Sikkə/Gün limiti",
    common: "Adi",
    completeTargetToUnlock: "Açmaq üçün hədəfi tamamlayın",
    copied: "Kopyalandı!",
    current: "Cari",
    d7Grand: "D7 • Qrand",
    dailyCheckIn: "Gündəlik giriş",
    dailyCoinCap: "Gündəlik sikkə limiti",
    date: "Tarix",
    detail: "Təfərrüat",
    downloadQr: "QR-u yüklə",
    epic: "Epik",
    equip: "Geyin",
    equipNow: "İndi geyin",
    equipped: "Geyinilib",
    equippedCosmeticUpdated: "Geyinilən kosmetik yeniləndi!",
    excited: "Həyəcanlı",
    failedToClaimMission: "Tapşırığı almaq mümkün olmadı",
    failedToEquipItem: "Elementi geyinmək mümkün olmadı",
    failedToUpdateProfileShowcase: "Profil vitrinini yeniləmək mümkün olmadı",
    failedToUseItem: "Elementdən istifadə etmək mümkün olmadı",
    filterMonth: "Ayı filtrlə",
    fireShot: "Atəş Zərbəsi",
    frame: "Çərçivə",
    framePreview: "Çərçivə Önizləməsi",
    happy: "Xoşbəxt",
    instantQrisAllEWallets: "Ani QRIS (Bütün E-pul kisələri)",
    insufficientVirtualCoinsBalance: "Virtual sikkə balansı kifayət deyil.",
    itemIsNotAvailableInThe: "Element mağazada mövcud deyil.",
    itemNotOwnedInInventory: "Element inventarda sahib olunmayıb.",
    jealous: "Qısqanc",
    kuroInteractive: "Kuro (İnteraktiv)",
    kuroCostume: "Kuro kostyumu",
    kuroMascot: "Kuro maskotu",
    kuroRewardNavigation: "Kuro Reward naviqasiyası",
    kuroShop: "Kuro Mağazası",
    kuroShopCategories: "KuroŞop kateqoriyaları",
    kuroShopCategoryCarousel: "KuroŞop kateqoriya karuseli",
    kyuuuTapKuroToChat: "Kyuuu~! Söhbət etmək üçün Kuro-ya toxun!",
    ledger: "Hesab kitabı",
    ledgerEntryDetails: "Hesab kitabı girişi təfərrüatları",
    legendary: "Əfsanəvi",
    levelUp: "SƏVİYYƏ YÜKSƏLDİ!",
    levels06Roadmap: "Səviyyə 0–6 yol xəritəsi",
    limited: "Məhdud",
    limitedEvent: "MƏHDUD HADİSƏ",
    list: "Siyahı",
    locked: "Kilidli",
    love: "Sevgi",
    maxLevel: "Maks. səviyyə",
    minimize: "Kiçilt",
    missed2DaysCheckInRestarts: "2+ gün buraxıldı — giriş 1-ci gündən yenidən başlayır.",
    missionNotFound: "Tapşırıq tapılmadı.",
    missionProgressHasNotReachedThe: "Tapşırıq irəliləyişi hələ hədəfə çatmayıb.",
    missionRewardHasAlreadyBeenClaimed: "Tapşırıq mükafatı bu dövr üçün artıq alınıb.",
    mood: "Əhval",
    needCoins: "Sikkə lazımdır",
    newPerksUnlocked: "Yeni üstünlüklər açıldı:",
    nextItem: "Növbəti element",
    noActiveMissions: "Aktiv tapşırıq yoxdur",
    noBadgesInThisCategory: "Bu kateqoriyada nişan yoxdur",
    noMatchingOutfitsOrItemsFound: "Uyğun geyim və ya element tapılmadı.",
    noPublicCatalogVideosFoundYet: "Hələ ictimai kataloq videosu tapılmadı.",
    noUnlockedBadgesYet: "Hələ açılmış nişan yoxdur",
    notOwned0x: "Sahib olunmayıb (0x)",
    on: "Açıq",
    onlyAdminsCanDeleteCatalogItems: "Kataloq elementlərini yalnız Adminlər silə bilər.",
    onlyAdminsCanManageSeasonalEvents: "Mövsümi hadisələri yalnız Adminlər idarə edə bilər.",
    onlyAdminsCanModifyMissions: "Tapşırıqları yalnız Adminlər dəyişdirə bilər.",
    onlyAdminsCanModifyShopItems: "Mağaza elementlərini yalnız Adminlər dəyişdirə bilər.",
    openKuroBuddy: "Kuro Buddy-ni aç",
    outOfStockPurchaseOneFirst: "Stokda yoxdur. Əvvəlcə KuroŞopdan birini alın.",
    owned: "Sahib olunub",
    pet: "Sığalla",
    pinned: "Sabitelənib",
    pressFireShotToPreviewLive: "Canlı uçan danmakunu önizləmək üçün \"Atəş aç\" düyməsini basın",
    previewOnProfileCardBackdrop: "Profil kartı fonunda önizlə",
    previousItem: "Əvvəlki element",
    progress: "İrəliləyiş",
    purchaseFailed: "Alış uğursuz oldu",
    rare: "Nadir",
    readyToday: "Bu gün hazırdır",
    recommend: "Tövsiyə et",
    removeFromShowcase: "Vitrindən sil",
    rest: "İstirahət",
    rewardsOutfits: "Mükafatlar və geyimlər",
    sad: "Kədərli",
    scared: "Qorxmuş",
    searchLedger: "Hesab kitabında axtar...",
    searchOutfitsFramesDanmakuStickers: "Geyimlər, çərçivələr, danmaku, stikerlər axtar...",
    selectKuroMood: "Kuro əhvalını seçin:",
    serverVerified: "Server tərəfindən doğrulandı",
    shopItemNotFound: "Mağaza elementi tapılmadı.",
    showAll: "Hamısını göstər",
    showAllBadges: "Bütün nişanları göstər",
    signInIsRequired: "Daxil olmaq tələb olunur.",
    signInToEarnLevel06: "Səviyyə 0–6 EXP, Gündəlik giriş seriyaları, tapşırıqlar və 34 illüstrasiyalı nişan qazanmaq üçün daxil olun.",
    signInToEquipItems: "Elementləri geyinmək üçün daxil olun.",
    signInToPreviewAndUnlock: "Virtual sikkələrlə Kuro geyimlərini, avatar çərçivələrini, profil mövzularını və köməkçi elementləri önizləmək və açmaq üçün daxil olun.",
    signInToTrackYourVirtual: "Virtual sikkə və EXP balansınızı izləmək üçün daxil olun.",
    signInWithAnActiveAccount: "Tapşırıqları almaq üçün aktiv hesabla daxil olun.",
    signInWithAnActiveAccount_2: "Gündəlik giriş etmək üçün aktiv hesabla daxil olun.",
    signInWithAnActiveAccount_3: "Alış-veriş etmək üçün aktiv hesabla daxil olun.",
    signInWithAnActiveAccount_4: "Köməkçi elementlərdən istifadə etmək üçün aktiv hesabla daxil olun.",
    sort: "Sırala:",
    statusUnlocked: "Status: Açıldı!",
    streakFreezeCrystalWorksAutomaticallyTo: "Seriya Dondurma Kristalı 1 gün buraxsanız seriyanızı qorumaq üçün avtomatik işləyir.",
    streakFreezeCrystals: "Seriya Dondurma Kristalları",
    supportedByAllEWalletsMobile: "Bütün E-pul kisələri və mobil bankçılıq tərəfindən dəstəklənir",
    table: "Cədvəl",
    tapKuroToSeeReactions: "Reaksiyaları görmək üçün Kuro-ya toxunun!",
    tapKuro: "Kuro-ya toxun!",
    tapLevel: "Səviyyəyə toxun",
    tapTakoOrPickAnExpression: "Tako-ya toxunun və ya aşağıda ifadə seçin!",
    theme: "MÖVZU",
    thisSeasonalEditionItemIsNo: "Bu mövsümi nəşr elementi artıq aktiv deyil.",
    tickle: "Qıdıqla",
    timestamp: "Vaxt işarəsi",
    toggleKuroBuddyPanel: "Kuro Buddy panelini keçir",
    totalPayment: "Ümumi ödəniş",
    tryText: "Sına",
    trySelectingAnotherMissionFilter: "Başqa tapşırıq süzgəci seçməyə çalışın.",
    unlockThisBadgeFirstToShowcase: "Vitrinə qoymaq üçün əvvəlcə bu nişanı açın.",
    unlocked: "Açılıb",
    upcoming: "Gələcək",
    use: "İstifadə et",
    utilityItemNotFound: "Köməkçi element tapılmadı.",
    validFor: "Etibarlıdır:",
    verifiedLedgerEntries: "doğrulanmış hesab kitabı girişləri",
    verifyingBankIndonesiaQris: "Bank Indonesia QRIS doğrulanır...",
    viewEventMissions: "Hadisə tapşırıqlarına bax",
    virtualCoins: "Virtual sikkələr",
    watchVideosPostCommentsOrCheck: "İlk nişanlarınızı açmaq üçün videolar izləyin, şərhlər yazın və ya gündəlik giriş edin.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro 5 dəqiqəlik yuxuya gedir... Zzz",
    youAlreadyOwnThisCosmeticItem: "Bu kosmetik elementə artıq sahibsiniz.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Yerli)",
    accountCreatedPleasePersonalizeYourProfile: "Hesab yaradıldı! Zəhmət olmasa profilinizi fərdiləşdirin.",
    accountEmailAddress: "Hesab e-poçt ünvanı",
    accountNotFoundToComplete2fa: "2FA doğrulamasını tamamlamaq üçün hesab tapılmadı.",
    addAnotherAccount: "Başqa hesab əlavə et",
    alreadyHaveAnAccount: "Artıq hesabınız var?",
    anErrorOccurredWhileProcessingThe: "Sorğu emal edilərkən xəta baş verdi.",
    and: "və",
    animeFanContentCreatorOnKurotube: "KuroTubda anime fanatı və məzmun yaradıcısı!",
    appTheme: "Tətbiq mövzusu",
    appearanceLanguage: "Görünüş və dil",
    available: "Mövcuddur",
    backToSignIn: "Daxil Olmağa Qayıt",
    becauseKurotubeRunsOnALocal: "KuroTub yerli Stage 2 backend-də işlədiyi üçün simulyasiya edilmiş e-poçt göndərilib ",
    checkingAvailability: "Mövcudluq yoxlanılır...",
    chooseAGoogleAccount: "Quql hesabı seçin",
    chooseAnActiveKurotubeAccount: "Aktiv KuroTub hesabı seçin",
    chooseYourProfileAvatar: "Profil avatarınızı seçin",
    chooseYourVisualThemeAndApp: "Vizual mövzunuzu və tətbiq dilini seçin",
    closeAccountSwitcher: "Hesab dəyişdiricini bağla",
    closeSignIn: "Daxil olmanı bağla",
    confirmNewPassword: "Yeni şifrəni təsdiqləyin",
    connecting: "Qoşulur...",
    continue: "Davam et",
    continueThisAction: "bu əməliyyatı davam etdirin",
    continueToKurotubeWithOneTap: "Bir toxunuşla KuroTub-a davam edin:",
    continueWatchingAsGuest: "Qonaq kimi izləməyə davam et",
    continueWithThisEmail: "Bu e-poçtla davam et",
    createAStrongNewPasswordFor: "KuroTub hesabınız üçün güclü yeni şifrə yaradın",
    createKurotubeAccount: "KuroTub hesabı yaradın",
    createNewAccount: "Yeni hesab yaradın",
    creatingAccount: "Hesab yaradılır...",
    currentPasswordIsIncorrect: "Cari şifrə yanlışdır",
    darkTheme: "Tünd mövzu",
    dateOfBirthMin13Years: "Doğum tarixi (Min. 13 yaş)",
    demoAccountsAreForInteractionSimulation: "Demo hesablar yalnız qarşılıqlı əlaqə simulyasiyası üçündür və daxil olmaq üçün istifadə edilə bilməz.",
    demoAccountsCannotBeUsedTo: "Demo hesablardan daxil olmaq üçün istifadə edilə bilməz.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Görünən ad",
    emailAddress: "E-poçt ünvanı",
    emailOrUsername: "E-poçt və ya istifadəçi adı",
    emailOrUsernameNotFound: "E-poçt və ya istifadəçi adı tapılmadı",
    enterOneOfYourUnusedSingle: "İstifadə olunmamış birdəfəlik bərpa kodlarınızdan birini daxil edin (məs. ABCD-1234).",
    enterThe6DigitCodeFrom: "Autentifikator tətbiqinizdən 6 rəqəmli kodu daxil edin.",
    enterYourEmailOrUsername: "E-poçtunuzu və ya istifadəçi adınızı daxil edin...",
    enterYourPassword: "Şifrənizi daxil edin...",
    enterYourRegisteredEmailToReceive: "Bərpa linki almaq üçün qeydiyyatlı e-poçtunuzu daxil edin",
    exampleSakuraHaruka: "Nümunə: Sakura Haruka",
    failedToResetPassword: "Şifrəni sıfırlamaq mümkün olmadı",
    failedToSwitchAccount: "Hesabı dəyişdirmək mümkün olmadı",
    failedToSwitchProfile: "Profili dəyişdirmək mümkün olmadı",
    fair: "Ədalətli",
    finishEnterHome: "Bitir və Ana səhifəyə keç",
    forgotPassword: "Şifrənizi unutdunuz?",
    forgotPassword_2: "Şifrənizi unutdunuz?",
    googleSignInFailedPleaseTry: "Quql ilə daxil olmaq uğursuz oldu. Zəhmət olmasa yenidən cəhd edin.",
    hidePassword: "Şifrəni gizlət",
    iAgreeToKurotube: "KuroTub ilə razıyam",
    invalidAuthenticatorCode: "Yanlış autentifikator kodu.",
    invalidEmailAddressFormat: "Yanlış e-poçt ünvanı formatı",
    invalidOrAlreadyUsedRecoveryCode: "Yanlış və ya artıq istifadə olunmuş bərpa kodu.",
    joinTheLargestCommunityOfAnime: "Anime yaradıcıları və izləyicilərinin ən böyük icmasına qoşulun",
    kidsProfile: "Uşaq Profili",
    kurotubeUsersMustBeAtLeast: "KuroTub istifadəçiləri ən azı 13 yaşında olmalıdır.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTub ana səhifə lentinizdə video tövsiyələrini fərdiləşdirəcək",
    lightTheme: "Açıq mövzu",
    minimum8Characters: "Minimum 8 simvol...",
    mustBeSignedIn: "Daxil olmalısan",
    mustBeSignedInToChange: "Şifrəni dəyişmək üçün daxil olunmalıdır",
    mustBeSignedInToUpdate: "Profili yeniləmək üçün daxil olunmalıdır",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Yeni şifrə",
    newPasswordMustBeAtLeast: "Yeni şifrə ən azı 8 simvol olmalıdır",
    newToKurotubeCommunity: "KuroTub icmasında yenisiniz?",
    noSavedAccountsYetSignIn: "Hələ saxlanılmış hesab yoxdur. Hesab əlavə etmək üçün daxil ol.",
    openDevMailbox: "Dev Mailbox-u aç",
    or: "VƏ YA",
    password: "Şifrə",
    passwordConfirmationDoesNotMatch: "Şifrə təsdiqi uyğun gəlmir",
    passwordMustBeAtLeast8: "Şifrə ən azı 8 simvol olmalıdır",
    passwordResetLinkSentToDev: "Şifrə sıfırlama linki /dev/mailbox-a göndərildi!",
    passwordResetTokenIsInvalidOr: "Şifrə sıfırlama tokeni yanlışdır və ya vaxtı keçib.",
    passwordStrength: "Şifrə gücü:",
    passwordUpdatedPleaseSignIn: "Şifrə yeniləndi! Zəhmət olmasa daxil olun.",
    pickAFavoritePresetCharacterOr: "Sevimli hazır personaj seçin və ya öz şəklinizi yükləyin",
    pleaseEnterAValidEmailAddress: "Zəhmət olmasa etibarlı e-poçt ünvanı daxil edin",
    pleaseEnterYourDateOfBirth: "Zəhmət olmasa doğum tarixinizi daxil edin (Yaş siyasəti)",
    pleaseEnterYourDisplayName: "Zəhmət olmasa görünən adınızı daxil edin",
    pleaseEnterYourKurotubeAccountDetails: "Zəhmət olmasa KuroTub hesab təfərrüatlarınızı daxil edin.",
    pleaseEnterYourKurotubeEmailOr: "Zəhmət olmasa KuroTub e-poçtunuzu və ya istifadəçi adınızı daxil edin",
    pleaseEnterYourPassword: "Zəhmət olmasa şifrənizi daxil edin",
    primaryLanguage: "Əsas dil",
    profileNotFound: "Profil tapılmadı",
    quickSignInAsNakamaGoogle: "Nakama Quql kimi tez daxil olun",
    recovery: "Bərpa",
    recoveryLinkSent: "Bərpa linki göndərildi!",
    registrationFailedPleaseTryAgain: "Qeydiyyat uğursuz oldu. Zəhmət olmasa yenidən cəhd edin.",
    rememberMe: "Məni xatırla",
    repeatNewPassword: "Yeni şifrəni təkrarlayın...",
    resetPassword: "Şifrəni sıfırla",
    resetTokenNotFoundPleaseCheck: "Sıfırlama tokeni tapılmadı. Zəhmət olmasa linkinizi yenidən yoxlayın.",
    savedAccounts: "Saxlanılmış hesablar",
    selectedAccountWasNotFound: "Seçilmiş hesab tapılmadı",
    showPassword: "Şifrəni göstər",
    signIn: "Daxil ol",
    signInFailedPleaseVerifyYour: "/study Aç",
    signInHere: "Burada daxil olun",
    signInToKurotube: "KuroTub-a daxil olun",
    signInWithGoogle: "Google ilə Daxil Ol",
    signInWithYourKurotubeAccount: "Qarşılıqlı əlaqə qurmaq, izləmə tarixçənizi saxlamaq və sevimli yaradıcılarınızı dəstəkləmək üçün KuroTub hesabınızla daxil olun!",
    signOutOfAllAccounts: "Bütün Hesablardan Çıx",
    signUp: "Qeydiyyat",
    signUpNow: "İndi qeydiyyatdan keçin",
    signedOutOfAllAccounts: "Bütün hesablardan çıxış edildi",
    signingIn: "Daxil olunur...",
    strong: "Güclü",
    switchAccountProfile: "Hesab və profili dəyişdir",
    termsOfServiceV10: "Xidmət şərtləri v1.0",
    twoStepVerification: "İkimərhələli doğrulama",
    twoStepVerification2faIsRequired: "Bu hesab üçün ikimərhələli doğrulama (2FA) tələb olunur.",
    uniqueUsername: "Unikal istifadəçi adı",
    updating: "Yenilənir...",
    uploadCustomPhoto: "Xüsusi şəkil yükləyin",
    userNotFound: "İstifadəçi tapılmadı",
    usernameIsInvalidOrAlreadyTaken: "İstifadəçi adı yanlışdır və ya artıq tutulub",
    verificationFailedPleaseCheckYourCode: "Doğrulama uğursuz oldu. Zəhmət olmasa kodunuzu yoxlayın.",
    verificationToken: "Doğrulama tokeni",
    verificationTokenIsInvalidOrExpired: "Doğrulama tokeni yanlışdır və ya vaxtı keçib.",
    verifySignIn: "Yoxla və Daxil Ol",
    verifyUsingYourRegisteredWebauthnPasskey: "Qeydiyyatlı WebAuthn passkey-iniz və ya cihaz biometrikanızla doğrulayın.",
    verifyWithPasskey: "Passkey ilə doğrula",
    verifyingPasskey: "Passkey doğrulanır...",
    veryStrongSecure: "Çox güclü (Təhlükəsiz)",
    veryWeak: "Çox Zəif",
    welcomeToKurotube: "KuroTub-a xoş gəldiniz!",
    whatAreYourInterests: "Maraqlarınız nələrdir?",
    youMustAgreeToTheKurotube: "KuroTub Xidmət Şərtləri ilə razılaşmalısınız.",
    yourEmailHasBeenVerifiedPlease: "E-poçtunuz doğrulandı! Zəhmət olmasa daxil olun.",
  },
  analytics: {
    activeDays: "aktiv günlər",
    activityIndex0100: "Fəaliyyət indeksi (0–100)",
    additionalCountriesBreakdown: "Əlavə ölkələr bölgüsü",
    audienceAnalyticsCards: "Auditoriya analitika kartları",
    backToYourAudience: "Auditoriyanıza qayıt",
    clipsCreated: "Yaradılmış kliplər",
    completeBreakdown: "Tam bölgü",
    downloadPngCard: "PNG kartını yüklə",
    failedToRenderKurowrappedCard: "KuroWrapped kartını göstərmək mümkün olmadı.",
    favoriteChannels: "Sevimli kanallar",
    hourlyViewingDensity: "Saatlıq izləmə sıxlığı",
    hrs: "saat",
    index0100: "İndeks 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kartı paylaşmağa hazırdır!",
    latestCreation: "Ən son yaradılma",
    latestRelease: "Ən son buraxılış",
    nextAudienceCard: "Növbəti auditoriya kartı",
    notesSaved: "Qeydlər saxlanıldı",
    onThisDayMemories: "Bu gün xatirələr",
    openFullBreakdown: "Tam bölgünü aç",
    peak: "Pik",
    previousAudienceCard: "Əvvəlki auditoriya kartı",
    recentActivity: "Son fəaliyyət",
    selectKurowrappedYear: "KuroWrapped ilini seçin",
    selected: "Seçildi",
    sessionDurationDistribution: "Sessiya müddəti bölgüsü",
    shareCard: "Kartı paylaş",
    shares: "Paylaşımlar",
    swipeTapAnyCardForFull: "Tam təfərrüatlar üçün istənilən kartı sürüşdürün və toxunun",
    topVideosLiveStreams: "Ən yaxşı videolar və canlı yayımlar",
    topZones: "Ən yaxşı zonalar",
    totalFollowers: "Ümumi izləyicilər",
    videosDays: "Videolar və günlər",
    viewCategoryDetails: "Kateqoriya təfərrüatlarına bax",
    viewWatchesClipsAchievementsFromThis: "Keçən illərdə bu gündən izləmələrə, kliplərə və nailiyyətlərə baxın",
    watchTime: "İzləmə vaxtı",
    watchTime_2: "İzləmə vaxtı",
    weeklyActivityDistribution: "Həftəlik fəaliyyət bölgüsü",
    window: "Pəncərə",
    yourAudience: "Auditoriyanız",
  },
  search: {
    allDurations: "Bütün müddətlər",
    allQualities: "Bütün keyfiyyətlər",
    allTypes: "Bütün növlər",
    anytime: "İstənilən vaxt",
    channels: "Kanallar",
    communityCircles: "İcma Circle-ları",
    contentChannels: "Məzmun və kanallar",
    duration: "Müddət",
    episode: "Epizod",
    exploreSearchContent: "Məzmunu kəşf et və axtar",
    followers: "izləyicilər",
    hasSubtitlesVtt: "Altyazıları var (VTT)",
    highestRated: "Ən yüksək reytinqli",
    insideVideoSubtitles: "Video daxilində (Altyazılar)",
    long10Min: "Uzun (> 10 dəq)",
    medium110Min: "Orta (1 - 10 dəq)",
    members: "üzvlər",
    mostPopular: "Ən populyar",
    mostRelevant: "Ən uyğun",
    multiAudioDubbed: "Çox audio / Səsləndirilmiş",
    newest: "Ən yeni",
    noMatchingResults: "Uyğun nəticə yoxdur",
    quality: "Keyfiyyət",
    resetFilters: "Süzgəcləri sıfırla",
    season: "Mövsüm",
    seasons: "Mövsümlər",
    seriesSeasons: "Seriyalar və mövsümlər",
    short1Min: "Qısa (< 1 dəq)",
    showAllContent: "Bütün məzmunu göstər",
    sortResults: "Nəticələri sırala",
    thisMonth: "Bu Ay",
    thisWeek: "Bu həftə",
    thisYear: "Bu il",
    tryDifferentKeywordsOrAdjustDuration: "Fərqli açar sözlər sınaqdan keçirin və ya müddət, keyfiyyət və yükləmə tarixi süzgəclərini tənzimləyin.",
    typeWordsOrDialogueSpokenInside: "Birbaşa həmin ana keçmək üçün videoların daxilində deyilən sözləri və ya dialoqları yuxarıdakı axtarış çubuğuna yazın.",
    uploadDate: "Yükləmə tarixi",
    videoMood: "Video əhvalı",
    videos: "VİDEOLAR",
    visitChannel: "Kanala keç",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktiv sessiyalar, 2FA və məxfilik",
    allTopics: "Bütün mövzular",
    backToHelpCenter: "Yardım Mərkəzinə qayıt",
    clickToUploadScreenshot: "Skrinşot yükləmək üçün klikləyin",
    closeTopicExplorer: "Mövzu kəşfiyyatçısını bağla",
    configurePipCaptionsDanmaku: "PiP, başlıqlar və danmakunu konfiqurasiya et",
    contactUs: "Bizimlə əlaqə",
    describeYourIssueInDetailIncluding: "Probleminizi ətraflı təsvir edin, o cümlədən nə vaxt baş verdiyini və ya hər hansı xəta mesajını...",
    didThisOfficialGuideHelpResolve: "Bu rəsmi bələdçi probleminizi həll etməyə kömək etdimi?",
    documentTableOfContents: "Sənəd məzmunu",
    expandAllSteps: "Bütün addımları genişləndir",
    failedToSendSupportMessage: "Dəstək mesajını göndərmək mümkün olmadı.",
    findGuidesFor60fpsPlaybackDanmaku: "60FPS oxutma, danmaku, başlıqlar, hesab parametrləri və oflayn yaddaş üçün bələdçilər tapın.",
    guideCategories: "Bələdçi Kateqoriyaları",
    guideStepsCopiedToClipboard: "Bələdçi addımları mübadilə buferinə kopyalandı.",
    guideSummary: "Bələdçi xülasəsi",
    guidelines: "Təlimatlar",
    help: "Yardım",
    helpPolicySettings: "Yardım və siyasət parametrləri",
    helpCategories: "Yardım kateqoriyaları",
    helpCenter: "Yardım Mərkəzi",
    helpSettings: "Yardım parametrləri",
    helpTopicExplorer: "Yardım mövzusu kəşfiyyatçısı",
    helpTopicSearchResults: "Yardım mövzusu axtarış nəticələri",
    howCanWeHelp: "Necə kömək edə bilərik?",
    issueCategory: "Problem kateqoriyası:",
    issueDescription: "Problem təsviri:",
    kurotubeHelpCenter: "KuroTub Yardım Mərkəzi",
    kurotubeHelpTopicExplorer: "KuroTub Yardım Mövzusu Kəşfiyyatçısı",
    loadingMoreTopics: "Daha çox mövzu yüklənir...",
    manageCacheResolution: "Keşi və qətnaməni idarə et",
    maximumScreenshotSizeIs5mb: "Maksimum skrinşot ölçüsü 5MB-dır",
    noMatchingTopicsFound: "Uyğun mövzu tapılmadı",
    notHelpful: "Faydalı deyil",
    of: "-dən",
    officialGuide: "Rəsmi bələdçi",
    officialNotesKuroteamTips: "Rəsmi qeydlər və KuroTeam məsləhətləri",
    officialPolicyLegalDocuments: "Rəsmi siyasət və hüquqi sənədlər",
    offlineDownloads: "Oflayn yükləmələr",
    openHelpTopicExplorer: "Yardım mövzusu kəşfiyyatçısını aç",
    openTopicExplorer: "Mövzu kəşfiyyatçısını aç",
    playerAudio: "Pleyer və Audio",
    pleaseDescribeYourIssueMin8: "Zəhmət olmasa probleminizi təsvir edin (min. 8 simvol)",
    pngJpgUpTo5mb: "PNG, JPG 5MB-a qədər",
    popular: "Populyar",
    popularSearches: "Populyar axtarışlar:",
    prerequisitesRequirements: "İlkin şərtlər və tələblər",
    print: "Çap et",
    privacy: "Məxfilik",
    questionsAboutThisPolicyContactKurotube: "Bu siyasət barədə suallarınız var? KuroTub Dəstəyi ilə əlaqə saxlayın.",
    quickJump: "Tez keçid",
    quickSelfService: "Tez özünə xidmət",
    readGuide: "Bələdçini oxu",
    removeScreenshot: "Skrinşotu sil",
    reportAnIssue: "Problemi bildir",
    screenshotAttachmentOptional: "Skrinşot əlavəsi (İstəyə bağlı):",
    screenshotPreview: "Skrinşot önizləməsi",
    searchHelpTopics: "Yardım mövzularını axtar",
    searchTopicsDanmakuSubtitlesPip: "Mövzuları axtar (danmaku, altyazılar, PiP)...",
    selectACategoryOrSearchStep: "Kateqoriya seçin və ya addım-addım bələdçiləri axtarın",
    sendHelpMessage: "Yardım mesajı göndər",
    sendTicketScreenshots: "Bilet və skrinşotlar göndər",
    sendingReport: "Hesabat göndərilir...",
    show8PopularTopics: "8 populyar mövzunu göstər",
    showing: "Göstərilir",
    stepByStepProcedure: "Addım-addım prosedur",
    stillNeedHelpSendAnIssue: "Hələ kömək lazımdır? Rəsmi KuroTub dəstək komandasına problem hesabatı göndərin.",
    supportMessageSavedTheKurotubeSupport: "Dəstək mesajı saxlanıldı! KuroTub dəstək və Admin komandası onu nəzərdən keçirə bilər.",
    terms: "Şərtlər",
    thankYouForYourFeedback: "Rəyiniz üçün təşəkkür edirik!",
    thankYouForYourFeedbackOur: "Rəyiniz üçün təşəkkür edirik! Komandamız bələdçilərimizi təkmilləşdirməyə davam edir.",
    theHelpTopicYouAreLooking: "Axtardığınız yardım mövzusu yenilənmiş və ya köçürülmüş ola bilər.",
    topicNotFound: "Mövzu tapılmadı",
    topics: "mövzular",
    topics_2: "Mövzular",
    unableToCopyGuideRightNow: "[Şəkil]",
    viewGuide: "Bələdçiyə bax",
    yesHelpful: "Bəli, faydalıdır",
  },
  misc: {
    more: "...daha çox",
    clickToTestActiveStateMicro: "(Aktiv vəziyyəti və mikro-animasiyanı sınaqdan keçirmək üçün klikləyin)",
    noManualMeaningAdded: "(Əl ilə məna əlavə edilməyib)",
    you: "(Siz)",
    importFontsCssActive: "@import fonts.css aktivdir",
    msg_1ColorPaletteDesignTokens: "1. Rəng palitrası və dizayn tokenləri",
    msg_2TypographyKurofontShowcase: "2. Tipoqrafiya və KuroFont nümayişi",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako maskotu (Chibi Mavi Ahtapot)",
    msg_4CustomSvgIconSet26: "4. Xüsusi SVG nişan dəsti (26 vahid nişan)",
    msg_5ReusableBaseUiComponents: "5. Yenidən istifadə oluna bilən əsas UI komponentləri",
    msg_6DigitCodeDoesNotMatch: "6 rəqəmli kod uyğun gəlmir. Cihaz saatının dəqiq olduğundan əmin olun və yenidən cəhd edin.",
    accountIsRestrictedFromCreatingTime: "Hesab vaxt kapsulları yaratmaqdan məhdudlaşdırılıb.",
    addedToPlaylist: "Pleylistə əlavə edildi!",
    additionalDetailsOptional: "Əlavə təfərrüatlar (İstəyə bağlı)",
    allAnimeModernColorTokensKurofont: "Bütün anime-müasir rəng tokenləri, KuroFont tipoqrafiyası, Tako maskotu (6 poz), mikro-animasiyalı 26 vahid SVG nişanı və gələcək mərhələlər üçün yenidən istifadə oluna bilən əsas komponentlər.",
    animation: "Animasiya",
    animeVideoTitle: "Anime video başlığı",
    appLockPinMustBe4: "App Lock PIN-i 4-dən 8-ə qədər rəqəm olmalıdır.",
    approveSuggestion: "Təklifi təsdiqlə",
    approved: "Təsdiqlənib",
    approvedSkipSegments: "Təsdiqlənmiş Keçid Seqmentləri",
    audioSyncCalibration: "Audio sinxron kalibrləməsi",
    audioVolumeLevel: "Səs Səsi Səviyyəsi",
    authenticationIsRequiredForThisAction: "Bu əməliyyat üçün autentifikasiya tələb olunur.",
    autoCommunity: "Avtomatik icma",
    autoSync: "Avtomatik sinxronlaşdırma",
    autoplayMustBeMutedMuted1: "Avtomatik oynatma (səssiz olmalıdır / muted=1)",
    autoplayNextVideo: "Növbəti videonu avtomatik oynat",
    avatarsBadgesChipsVideoCard: "Avatarlar, nişanlar, çiplər və video kartı:",
    backToFullEpisode: "Tam epizoda qayıt",
    blockedUrl: "Bloklanmış URL",
    browserDoesNotSupportDuetRecording: "Brauzer Duet yazısını dəstəkləmir",
    canvas2dContextIsUnavailable: "Canvas 2D konteksti mövcud deyil",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream bu WebView-də dəstəklənmir",
    cardRescheduledForTomorrow1Day: "Kart sabaha yenidən planlaşdırıldı (1 günlük interval).",
    changesSavedSuccessfully: "Dəyişikliklər uğurla saxlanıldı!",
    chapterOrSkipMarkerLabelIs: "Fəsil və ya keçid işarəsi etiketi tələb olunur.",
    chapterTitleEGMainDiscussion: "Fəsil başlığı (məs. Main Discussion)",
    checkbox: "Qutucuq",
    chooseOpmlXmlFile: ".opml / .xml faylı seçin",
    clear: "Təmizlə",
    clearMailbox: "Poçt qutusunu təmizlə",
    clipTitleIsRequired: "Klip başlığı tələb olunur.",
    clipsHighlightsAreDisabledByThe: "Kliplər və Highlights bu videoda yaradıcı tərəfindən söndürülüb.",
    commentsAreDisabledOnThisVideo: "Bu videoda şərhlər söndürülüb.",
    communityChaptersSkipMarkers: "İcma fəsilləri və keçid işarələri",
    communityCircle: "İcma Circle-ı",
    communityContribution: "İcma töhfəsi",
    communityHighlights: "İcma Highlights-ları",
    communityHighlightsAreTurnedOffBy: "İcma Highlights-ları bu video üçün yaradıcı tərəfindən söndürülüb.",
    communityTrack: "İcma treki",
    compareTwoVideosSideBySide: "İki videonu yan-yana müqayisə edin, istəyə bağlı Master Clock sinxronlaşdırması ilə",
    configureIceStunTurn: "ICE STUN TURN-u konfiqurasiya et",
    contentCategory: "Məzmun kateqoriyası",
    contentIsLoadedDirectlyFromThe: "Məzmun birbaşa yerli verilənlər bazasından yüklənir. Video yükləmək və ya demo məlumatları əlavə etmək üçün Admin kimi daxil olun.",
    continueOpening: "Açmağa davam et",
    continuePlayback: "Oxutmanı davam etdir",
    continueWatchingSeries: "Seriyanı izləməyə davam et",
    contribute: "Töhfə ver",
    contributeSubtitleAudioDub: "Altyazı / Audio səsləndirmə töhfəsi ver",
    contributionsAreDisabledForThisVideo: "Bu video üçün töhfələr söndürülüb.",
    controlOriginal: "Nəzarət (Orijinal)",
    copyHtmlTags: "HTML teqlərini kopyala",
    copyIframe: "Iframe-i kopyala",
    copyJson: "JSON-u kopyala",
    copyUrlManuallyFromTheField: "URL-i sahədən əl ilə kopyalayın.",
    createFirstClip: "İlk klipi yaradın",
    createYourFavoriteMomentClipFirst: "Əvvəlcə sevimli an klipinizi yaradın ki, icma səs verə və Highlights Reel qura bilsin.",
    creatorCurated: "Yaradıcı tərəfindən seçilmiş",
    dataExportedToJson: "Məlumatlar JSON-a ixrac edildi",
    databaseResetToDemoData: "Verilənlər bazası demo məlumatlarına sıfırlandı",
    decisionPoint: "Qərar nöqtəsi",
    defaultAudio: "Varsayılan audio",
    defaultEmbedAudioTrack: "Varsayılan embed audio treki",
    defaultEmbedSubtitle: "Varsayılan embed altyazısı",
    defaultMicrophone: "Varsayılan mikrofon",
    describeTheContextOrTimestampOf: "Problemin kontekstini və ya vaxt işarəsini təsvir edin...",
    describeThisEpisodeOrSongLyrics: "Bu epizodu və ya mahnı sözlərini təsvir edin...",
    destinationDomain: "Təyinat domeni",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Highlights tabını söndür",
    documentId: "Sənəd ID-si",
    documents: "Sənədlər",
    downloadQrSvg: "QR SVG-ni yüklə",
    dueDate: "Son tarix",
    dueNow: "İndi vaxtıdır",
    duplicate: "Dublikat",
    editPlaylist: "Pleylisti redaktə et",
    editVocabulary: "Söz ehtiyatını redaktə et",
    embedDisabledRestricted: "Embed söndürülü / məhdudlaşdırılıb",
    embedUrl: "Embed URL-i",
    enableDefaultSubtitles: "Varsayılan altyazıları aktiv et",
    endSec: "Son (san)",
    enterAValidPinToDisable: "App Lock-u söndürmək üçün etibarlı PIN daxil edin.",
    exampleCyberSakuraEpisode01: "Nümunə: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Nümunə: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Təcrübə konfiqurasiyası saxlanıldı və başlandı.",
    exploreRecommended: "Tövsiyə olunanları kəşf et",
    exported: "İxrac edildi:",
    feedIsUnavailable: "Lent mövcud deyil.",
    feedUrl: "Lent URL-i",
    followYourFavoriteCreatorsSoTheir: "Ən son yükləmələri Following tabında görünsün deyə sevimli yaradıcılarınızı izləyin.",
    formInputsTextControls: "Forma girişləri və mətn nəzarətləri:",
    from: "Kimdən:",
    gearClicked: "Dişli klikləndi",
    goHome: "Ana səhifəyə keç",
    heightPx: "Hündürlük (px)",
    hoverForTooltip: "Alət ipucu üçün üzərinə gətirin",
    iceServerConfigurationPublicStunOptional: "ICE server konfiqurasiyası (İctimai STUN və istəyə bağlı TURN)",
    iframeHtmlCode: "Iframe HTML kodu",
    importOpml20SubscriptionsWith: "OPML 2.0 abunəliklərini idxal et (Önizləmə ilə)",
    indexeddbIsNotSupportedInThis: "IndexedDB bu mühitdə dəstəklənmir",
    infoNotificationDisplayed: "Məlumat bildirişi göstərildi!",
    interactiveDrawer: "İnteraktiv çekmece",
    interactiveEventsMustHaveBetween2: "İnteraktiv hadisələr 2-dən 4-ə qədər seçimə malik olmalıdır.",
    internetConnectionRestored: "İnternet bağlantısı bərpa edildi!",
    invalidChoice: "Yanlış seçim.",
    invalidClipTimeRange: "Yanlış klip vaxt diapazonu.",
    invalidDateTimeFormatUseYyyy: "Yanlış tarix/vaxt formatı. YYYY-MM-DDTHH:mm istifadə edin",
    invalidEventTimestamp: "Yanlış hadisə vaxt işarəsi.",
    invalidIanaTimezone: "Yanlış IANA saat qurşağı.",
    invalidMoodSelection: "Yanlış əhval seçimi.",
    invalidOpmlFileOrBlockedBy: "Yanlış OPML faylı və ya təhlükəsizlik yoxlaması tərəfindən bloklanıb.",
    invalidSettingsValue: "Yanlış parametr dəyəri.",
    invalidUrlFormat: "Yanlış URL formatı",
    jsonCopied: "JSON kopyalandı",
    kurotubeFeaturedHighlights: "KuroTub seçilmiş Highlights-ları",
    kurotubeFeedRefreshed: "KuroTub lenti yeniləndi!",
    kurotubeMyNotesBookmarks: "KuroTub Qeydlərim və Əlfəcinlər",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTub orijinal videonun yanında reaksiyanızı yazmaq üçün kamera və mikrofon icazəsinə ehtiyac duyur. Record düyməsini basana qədər kamera avtomatik yazmayacaq.",
    kurotubeShareLink: "KuroTub paylaşım linki",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTub: Orijinal 60FPS Anime Video Yayımı",
    learning: "Öyrənmə",
    leave: "Tərk et",
    leftPanel: "Sol panel",
    less: "daha az",
    lightMode: "Açıq rejim",
    likedYourCommentHyperbubbleAnalogSynth: "Şərhinizi bəyəndi: \"Hyperbubble analog synth sounds amazing\"",
    link: "Keçid:",
    localDbRoleSimulationJsonExport: "Yerli DB, rol simulyasiyası və JSON ixracı",
    localVerificationOrPasswordResetEmails: "Yerli doğrulama və ya şifrə sıfırlama e-poçtları burada görünəcək.",
    m: "d",
    mailboxCleared: "Poçt qutusu təmizləndi",
    markerAppliedDirectlyToVideo: "İşarə birbaşa videoya tətbiq edildi!",
    markerApprovedMergedIntoVideo: "İşarə təsdiqləndi və videoya birləşdirildi!",
    masterClockSynced: "Master Clock: Sinxronlaşdırılıb",
    mastered: "Mənimsənilib",
    meaning: "Məna",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder bu brauzerdə mövcud deyil",
    mentionedYouInACommentTakokuro: "Şərhdə sizi qeyd etdi: \"@takokuro check out this new 4K 50fps fractal!\"",
    micMuted: "Mikrofon səssizdir",
    microphonePermissionDeniedEnableRecordAudio: "Mikrofon icazəsi rədd edildi. Androyd/brauzer parametrlərində RECORD_AUDIO-nu aktiv edin.",
    millisecondSyncCalibration: "Millisaniyə sinxron kalibrləməsi",
    moveHighlightDown: "Vurğulananı aşağı köçür",
    moveHighlightUp: "Vurğulananı yuxarı köçür",
    myNotesBookmarks: "Qeydlərim və əlfəcinlər",
    newPlaylistName: "Yeni pleylist adı...",
    nextEp: "Növbəti epizod",
    nextSlide: "Növbəti slayd",
    noDefaultSubtitle: "Varsayılan altyazı yoxdur",
    noMatchingVocabularyFound: "Uyğun söz ehtiyatı tapılmadı.",
    noVideoSegmentsToStitch: "Birleştiriləcək video seqmenti yoxdur",
    noVideosInThisCategory: "Bu kateqoriyada video yoxdur",
    notAuthorizedToApplyWinner: "Qalibi tətbiq etmək üçün icazəniz yoxdur.",
    notAuthorizedToModifyThisExperiment: "Bu təcrübəni dəyişdirmək üçün icazəniz yoxdur.",
    notAuthorizedToRollBackExperiment: "Təcrübəni geri qaytarmaq üçün icazəniz yoxdur.",
    notesExportedToJsonJson: "Qeydlər JSON-a ixrac edildi (.json)",
    notesExportedToMarkdownMd: "Qeydlər Markdaun-a ixrac edildi (.md)",
    notesForCreatorOptional: "Yaradıcı üçün qeydlər (İstəyə bağlı)",
    notification: "Bildiriş",
    now: "İndi",
    oembed10EndpointResponse: "oEmbed 1.0 son nöqtə cavabı",
    officialKurotubeChannel: "Rəsmi KuroTub kanalı.",
    onlyAdminAccountsAreAllowedTo: "Bu tez yükləmə funksiyasından yalnız Admin hesablarına istifadə etməyə icazə verilir.",
    onlyScheduledTimeCapsulesCanBe: "Yalnız planlaşdırılmış vaxt kapsulları redaktə edilə bilər.",
    onlyTheVideoCreatorCanManage: "Highlights-ları yalnız video yaradıcısı idarə edə bilər.",
    onlyTheVideoOwnerCanCreate: "A/B təcrübələrini yalnız video sahibi yarada bilər.",
    onlyTheVideoOwnerCanManage: "Vaxt xətti reaksiyalarını yalnız video sahibi idarə edə bilər.",
    onlyTheVideoOwnerOrAdmin: "Təklifləri yalnız video sahibi və ya admin təsdiqləyə bilər.",
    onlyTheVideoOwnerOrAdmin_2: "İnteraktiv hadisələri yalnız video sahibi və ya admin idarə edə bilər.",
    oopsSomethingWentWrong: "Ups! Bir şey səhv getdi",
    opml20SubscriptionImport: "OPML 2.0 abunəlik idxalı",
    opmlXmlContents: "OPML XML məzmunu",
    options: "Seçimlər",
    originalVideo: "Orijinal video",
    pasteOpml20FileContents: "OPML 2.0 fayl məzmununu bura yapışdırın (məs. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Şəxsi Markdaun qeydləri və vaxt işarəsi markerləri yerli olaraq saxlanılır və axtarış üçün indekslənir",
    playAt: "Burada oynat",
    playBoth: "Hər ikisini oynat",
    playlistLinkCopied: "Pleylist linki kopyalandı!",
    playlistSavedToYourLibrary: "Pleylist kitabxananıza saxlanıldı",
    pleaseSelectATrackFileFirst: "Zəhmət olmasa əvvəlcə trek faylı seçin.",
    pleaseSignInFirstToReport: "Məzmunu bildirmək üçün əvvəlcə daxil olun.",
    previewXml: "XML-i önizlə",
    previousSlide: "Əvvəlki slayd",
    privateFeed: "Şəxsi lent",
    privateOrScheduledVideosCannotBe: "Şəxsi və ya planlaşdırılmış videolar embed vasitəsilə yerləşdirilə və ya paylaşıla bilməz.",
    proposeNewMarker: "Yeni işarə təklif et",
    publicFeedUrl: "İctimai lent URL-i",
    publicModerationApprovedContentOnly: "Yalnız ictimai moderasiya tərəfindən təsdiqlənmiş məzmun",
    publishReactionDuet: "Reaksiya Duetini yayımla",
    pullDownToRefreshFeed: "Lenti yeniləmək üçün aşağı dartın",
    questionOrPromptTextIsRequired: "Sual və ya sorğu mətni tələb olunur.",
    reEnableHighlights: "Highlights-ları yenidən aktiv et",
    reaction: "Reaksiya",
    reactionDuetNotAllowed: "Reaksiya Duetinə icazə verilmir",
    reactionDuetPublishedWithOriginalVideo: "Reaksiya Dueti orijinal video atributu ilə yayımlandı!",
    reactionDuetStudio: "Reaksiya Duet Studiyası",
    reactionDuetTitle: "Reaksiya Dueti başlığı",
    reactions: "reaksiyalar",
    readingRomaji: "Oxunuş / Romaji",
    readyToAdd: "Əlavə etməyə hazırdır",
    readyToTalk: "Danışmağa hazırdır",
    reconnect: "Yenidən qoşul",
    reedSolomonQrCode: "Reed-Solomon QR kodu",
    refreshingVideosFromDatabase: "Videolar verilənlər bazasından yenilənir...",
    rejectSuggestion: "Təklifi rədd et",
    releaseToRefreshFeed: "Lenti yeniləmək üçün buraxın",
    reportContent: "Məzmunu bildir",
    requestingCameraPermission: "Kamera icazəsi istənilir...",
    resetTheEntireLocalDatabaseAnd: "Bütün yerli verilənlər bazasını sıfırlayıb demo məlumatlarını yenidən yükləmək istəyirsiniz?",
    restartHere: "Burada yenidən başlat",
    restoreAutomaticSelection: "Avtomatik seçimi bərpa et",
    retake: "Yenidən çək",
    rightPanel: "Sağ panel",
    rss20Atom10: "RSS 2.0 və Atom 1.0 lenti",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom lentləri yalnız ictimai kolleksiyalar üçün mövcuddur",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection bu WebView mühitində mövcud deyil.",
    saveConfiguration: "Konfiqurasiyanı saxla",
    savePlaylist: "Pleylisti saxla",
    saveToPlaylist: "Pleylistə saxla",
    saveVocabularyFromTheVideoPlayer: "Video pleyerdən söz ehtiyatını saxlayın, SM-2 Flashcard-larla məşq edin və Anki CSV dəstinizi ixrac edin.",
    searchLanguageEnglishIndonesia: "Dil axtar (English, Indonesia, 日本語...)",
    searchMyNotes: "Qeydlərimi axtar",
    searchNoteTextBookmarkLabelsOr: "Qeyd mətni, əlfəcin etiketləri və ya video başlıqlarını axtar...",
    searchWordReadingMeaning: "Söz, oxunuş, məna axtar...",
    selectADocumentToViewJson: "JSON təfərrüatlarına baxmaq üçün sənəd seçin.",
    selectAVideoToPlay: "Oynatmaq üçün video seçin",
    selectAnEmailToRead: "Oxumaq üçün e-poçt seçin",
    selectAnOpmlFileOrPaste: "Əvvəlcə OPML faylı seçin və ya OPML XML məzmununu yapışdırın.",
    selectMicrophone: "Mikrofon seçin",
    selectReportReason: "Şikayət səbəbini seçin",
    selectRole: "Rol seçin",
    shareEmbedVideo: "Videonu paylaş və yerləşdir",
    shareLink: "Linki paylaş",
    sharePlaylist: "Pleylisti paylaş",
    shareQrEmbed: "Paylaş, QR və Embed",
    showAnswer: "Cavabı göstər",
    showPlayerControls: "Pleyer nəzarətlərini göstər",
    sideBySide: "Yan-yana",
    signInAsOwnerOrAdmin: "Təklifləri nəzərdən keçirmək üçün sahib və ya admin kimi daxil olun.",
    signInFirst: "Əvvəlcə daxil olun.",
    signInForStudyMode: "Tədris Rejimi üçün daxil olun",
    signInToApplyTheExperiment: "Təcrübə qalibini tətbiq etmək üçün daxil olun.",
    signInToChooseABranch: "Budaq və ya interaktiv viktorina seçmək üçün daxil olun.",
    signInToConfigure2faAuthenticator: "2FA autentifikatorunu konfiqurasiya etmək üçün daxil olun.",
    signInToConfigureVideoHighlights: "Video Highlights-larını konfiqurasiya etmək üçün daxil olun.",
    signInToCreateAPlaylist: "Pleylist yaratmaq üçün daxil olun",
    signInToCreateAndPublish: "Klip yaratmaq və yayımlamaq üçün daxil olun.",
    signInToEditATime: "Vaxt kapsulunu redaktə etmək üçün daxil olun.",
    signInToEnableAppLock: "App Lock-u aktiv etmək üçün daxil olun.",
    signInToFollowChannels: "Kanalları izləmək üçün daxil olun.",
    signInToLikeThisVideo: "Bu videonu bəyənmək üçün daxil olun.",
    signInToManageAB: "A/B təcrübələrini idarə etmək üçün daxil olun.",
    signInToPostAComment: "Şərh yazmaq üçün daxil olun.",
    signInToReactToComments: "Şərhlərə reaksiya vermək üçün daxil olun.",
    signInToRegisterAPasskey: "Passkey qeydiyyatdan keçirmək üçün daxil olun.",
    signInToRollBack: "Geri qaytarmaq üçün daxil olun.",
    signInToSaveToWatch: "Sonra İzləyə saxlamaq üçün daxil olun.",
    signInToScheduleATime: "Vaxt kapsulu planlaşdırmaq üçün daxil olun.",
    signInToSendDanmaku: "Uçan şərh göndərmək üçün daxil olun.",
    signInToSendTimelineReactions: "Vaxt xətti reaksiyaları göndərmək üçün daxil olun.",
    signInToSuggestChaptersOr: "Fəsil və ya keçid işarələri təklif etmək üçün daxil olun.",
    signInToUpdateExperimentStatus: "Təcrübə statusunu yeniləmək üçün daxil olun.",
    signInToVoteForThe: "Ən yaxşı an üçün səs vermək üçün daxil olun.",
    signInToVoteOnThis: "Bu video əhvalına səs vermək üçün daxil olun.",
    signInWithAnActiveAccount: "Reaksiya Dueti yayımlamaq üçün aktiv hesabla daxil olun.",
    signInWithAnActiveAccount_2: "Tədris Rejimi söz ehtiyatını saxlamaq üçün aktiv hesabla daxil olun.",
    simulatedVerificationPasswordResetEmails: "Simulyasiya edilmiş doğrulama və şifrə sıfırlama e-poçtları",
    slider: "Sürüşdürücü",
    sm2Flashcards: "SM-2 Flashcard-lar",
    sortVocabulary: "Söz ehtiyatını sırala",
    speaking: "Danışır",
    speakingReleaseToMute: "Danışır (Səssiz etmək üçün buraxın)",
    splitComparisonView: "Bölünmüş müqayisə görünüşü",
    spoilerGuardAheadOfYourWatch: "Spoyler Qoruyucusu: izləmə irəliləyişinizdən qabaqda (Açmaq üçün toxunun)",
    startSec: "Başlanğıc (san)",
    startAtSpecificTimeT: "Müəyyən vaxtdan başla (?t=)",
    startDuetRecording: "Duet yazısına başla",
    startRecommendedVideosAutomatically: "Tövsiyə olunan videoları avtomatik başlat",
    startSeconds: "Başlanğıc saniyələri",
    started4k60fpsPremiereWorldWildlife: "4K 60FPS Premyera başladı: World Wildlife Documentary",
    stopReviewDuet: "Dayandır və Dueti nəzərdən keçir",
    storageFullWhileAssemblingVideoFree: "Video yığılarkən yaddaş doldu. Yerli yerdə yer boşaldın və yenidən cəhd edin.",
    studyModeStudySm2: "Tədris Rejimi (Tədris və SM-2)",
    submitContribution: "Töhfəni göndər",
    submitReport: "Hesabatı göndər",
    submitTrackContribution: "Trek töhfəsini göndər",
    subscribeChannel: "KANALA ABUNƏ OL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Altyazı ilə yığılmış söz ehtiyatı və aralıqlı təkrar flashcard-ları",
    successToast: "Uğur bildirişi",
    suggestChaptersSkipIntroOutroVote: "Fəsillər təklif edin, giriş/çıxışı keçin, səs verin və ya sahib kimi təsdiqləyin",
    suggestionRejected: "Təklif rədd edildi.",
    switchTestAccount: "Sınaq hesabını dəyişdir",
    switchToAdminDemoAccount: "Admin / Demo hesabına keç",
    tabs: "Tablar",
    takoMascotKawaiiModernComponents: "Tako maskotu və Kawaii-müasir komponentlər",
    tapCardToRevealMeaningReading: "Məna, oxunuş və kontekst cümləsini açmaq üçün karta toxunun",
    targetLanguage: "Hədəf dil",
    technicalDetails: "Texniki təfərrüatlar",
    theCreatorHasDisabledCommunityContributions: "Yaradıcı bu video üçün icma töhfələrini söndürüb.",
    theHighlightsTabIsDisabledFor: "Highlights tabı bu video üçün söndürülüb.",
    theOriginalCreatorDisabledReactionDuet: "Orijinal yaradıcı bu video üçün Reaksiya Dueti icazələrini söndürüb.",
    theOriginalVideoCreatorDisabledReaction: "Orijinal video yaradıcısı bu video üçün Reaksiya Dueti icazələrini söndürüb.",
    theVideoOwnerHasDisabledEmbedding: "Video sahibi bu məzmun üçün yerləşdirməni söndürüb.",
    theVotingPeriodForBestMoments: "Bu videoda ən yaxşı anlar üçün səsvermə dövrü bağlanıb.",
    thisDeviceBrowserDoesNotSupport: "Bu cihaz/brauzer WebRTC mikrofon girişini dəstəkləmir.",
    thisIsAFriendlyAnimeTooltip: "Bu dostcasına anime alət ipucudur!",
    thisSideDrawerCanBeUsed: "Bu yan çekmece pleylistlər, sonra izlə növbələri və ya tez parametrlər üçün istifadə edilə bilər.",
    thisTotpCodeHasAlreadyBeen: "Bu TOTP kodu artıq istifadə olunub. Növbəti 30 saniyəlik kodu gözləyin.",
    thisVideoIsUnavailableForEmbedding: "Bu video moderasiya statusuna görə yerləşdirmə üçün mövcud deyil.",
    tied: "Bərabər",
    timeCapsuleIsNoLongerIn: "Vaxt kapsulu artıq planlaşdırılmış statusda deyil.",
    timeCapsuleLengthMustBe1500: "Vaxt kapsulu uzunluğu 1500 simvoldan çox olmamalıdır.",
    timeCapsuleTextMustBe1: "Vaxt kapsulu mətni 1-dən 1500 simvola qədər olmalıdır.",
    timeCapsuleUnlockTimeMustBe: "Vaxt kapsulu kilid açma vaxtı gələcəkdə olmalıdır.",
    timedOutReadingVideoMetadataOr: "Video metadatasını oxuyarkən vaxt aşımı oldu və ya fayl zədələnib.",
    timelineReactionsAreDisabledByThe: "Vaxt xətti reaksiyaları video sahibi tərəfindən söndürülüb.",
    timingSyncNotesTranslationGlossaryOr: "Vaxt sinxronlaşdırma qeydləri, tərcümə lüğəti və ya kreditlər...",
    to: "Kimə:",
    tokenCode: "Token kodu",
    totpAuthenticatorIsNotActiveOn: "TOTP autentifikatoru bu hesabda aktiv deyil.",
    totpCodeOrPasswordVerificationIs: "2FA-nı söndürmək üçün TOTP kodu və ya şifrə doğrulaması tələb olunur.",
    trackLabel: "Trek etiketi",
    trendingTopics: "Trend mövzular",
    trimClipBeforePublishing: "Yayımlamadan əvvəl klipi kəsin",
    tryPickingAnotherCategoryOrReset: "Başqa kateqoriya seçməyə çalışın və ya süzgəci Hamısına sıfırlayın.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (istəyə bağlı)",
    unknownLimitedContainerMetadataInBrowser: "Naməlum (brauzerdə məhdud konteyner metadatası)",
    unlockTimeMustBeInThe: "Kilid açma vaxtı gələcəkdə olmalıdır.",
    unlockingNow: "İndi açılır",
    unmatched: "Uyğunsuz",
    unrecognizedEncryptedTotpKeyFormat: "Tanınmayan şifrələnmiş TOTP açar formatı.",
    unsupportedPhotoFormatUsePngJpg: "Dəstəklənməyən şəkil formatı. .png, .jpg, .jpeg, .heic və ya .gif istifadə edin.",
    unsupportedReactionEmoji: "Dəstəklənməyən reaksiya emojisi.",
    uploadAudioDubFileMp3Wav: "Audio səsləndirmə faylı yükləyin (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Altyazı faylı yükləyin (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Yazarkən qulaqlıqlardan istifadə edin ki, orijinal video səsi mikrofonunuza geri qayıtmasın.",
    userAvatar: "İstifadəçi avatarı",
    usesPublicStunByDefaultFor: "P2P üçün varsayılan olaraq ictimai STUN istifadə edir. Şəbəkələr arasında ciddi NAT üçün öz TURN məlumatlarınızı daxil edin (tətbiqdə heç vaxt sərt kodlanmayıb).",
    validationGoesHere: "Doğrulama burada olacaq...",
    verification: "Doğrulama",
    verifyAccount: "Hesabı doğrula",
    video: "video",
    videoCardClicked: "Video kartı klikləndi!",
    videoDescriptionSynopsis: "Video təsviri və sinopsisi",
    videoFileCouldNotBeDecoded: "Video faylı brauzer pleyeri tərəfindən dekod edilə bilmədi.",
    videoIsUnavailableForHighlightVoting: "Video Highlights səsverməsi üçün mövcud deyil.",
    videoIsUnavailableForTimeCapsules: "Video vaxt kapsulları üçün mövcud deyil.",
    videoLinkQrCode: "Video linki QR kodu",
    viewAllCategories: "Bütün kateqoriyalara bax",
    viewerReactionDensityMapOnTimeline: "Vaxt xəttində izləyici reaksiya sıxlığı xəritəsi",
    vocabulary: "Söz ehtiyatı",
    vocabularyUpdated: "Söz ehtiyatı yeniləndi.",
    voiceRoomAccessDenied: "Səs otağına giriş rədd edildi.",
    voteForTopMomentClipsFrom: "Highlights Reel-də göstərilməsi üçün bu epizoddan ən yaxşı an kliplərinə səs verin.",
    votingClosed: "Səsvermə bağlanıb",
    votingOpen: "Səsvermə açıqdır",
    watchNow: "İNDİ İZLƏ",
    watchRoomVoiceChat: "Watch Room Səs Çatı",
    widthPx: "En (px)",
    word: "Söz",
    youDoNotHavePermissionTo: "Bu vaxt kapsulunu redaktə etmək üçün icazəniz yoxdur.",
    yourAccountIsRestrictedFromVoting: "Hesabınız səs verməkdən məhdudlaşdırılıb.",
    yourReportHasBeenSentTo: "Hesabatınız KuroTub moderasiya komandasına göndərildi.",
    yourStoryPathMap: "Hekayə yolu xəritəniz",
    daySun: "Baz",
    dayMon: "B.e.",
    dayTue: "Ç.a.",
    dayWed: "Çər",
    dayThu: "C.a.",
    dayFri: "Cüm",
    daySat: "Şən",
    sleepModeActiveAutoplayPaused: "Yuxu rejimi aktivdir — avtomatik oynatma dayandırıldı.",
    loopRecordingEmptyCors: "Dövrə yazısı boşdur. Videonun oynadığından və CORS-u dəstəklədiyindən əmin olun.",
    noEffect: "Effekt yoxdur",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura çərçivəsi",
    studioVignette: "Studiya vinyeti",
    calculating: "Hesablanır...",
    fileWord: "fayl",
    msg_28Days: "28 gün",
    welcomeYourCommunity: "İcmanızı qarşılayın",
    inviteFollowersToStartADiscussion: "Hazır studiya qarşılama mesajı paylaşaraq izləyiciləri müzakirəyə başlamağa dəvət edin.",
    useTemplate: "Şablondan istifadə et",
    pinFeaturedPost: "Seçilmiş paylaşımı sabitləyin",
    highlightReleaseSchedulesOrYourLatest: "Buraxılış cədvəllərini və ya ən son sorğunuzu icma lentinin ən yuxarısında vurğulayın.",
    managePin: "Sabiti idarə et",
    growYourCommunity: "İcmanızı böyüdün",
    inviteMoreFansToJoinBy: "Kanal icma mərkəzi linkinizi paylaşaraq daha çox fanatı qoşulmağa dəvət edin.",
    publicCreatorOnly: "İctimai • Yalnız Yaradıcı",
    creatorOnlyPostsModeActive: "Yalnız yaradıcı paylaşım rejimi aktivdir",
    creatorOnly: "Yalnız yaradıcı",
    myPosts: "Paylaşımlarım",
    saveModerationSettings: "Moderasiya parametrlərini saxla",
    promoteToModerator: "Moderator vəzifəsinə yüksəlt",
    memberMutedFor15Minutes: "Üzv 15 dəqiqəliyə səssizə alındı.",
    mute15Minutes: "15 dəqiqə səssizə al",
    notFound: "Tapılmadı",
    noNotifications: "Bildiriş yoxdur",
    tapToExpand: "Genişləndirmək üçün toxunun",
    mentionMessageCollapsedTapToShow: "Qeyd (@) mesajı yığılıb — Göstərmək üçün toxunun",
    kidsProfile: "+ Uşaq profili",
    darkDefault: "Tünd (Varsayılan)",
    light: "Açıq",
    amoledPureBlack: "AMOLED Saf Qara",
    highContrastWcagAaa: "Yüksək kontrast (WCAG AAA)",
    fullAnimations: "Tam animasiyalar",
    reducedMotion: "Azaldılmış hərəkət",
    offNoTransitions: "Söndürülüb (Keçid yoxdur)",
    msg_56pxLarge: "56px (Böyük)",
    comfortableDefault: "Rahat (Varsayılan)",
    shortcutGuide: "Qısayol \"?",
    smooth60fps: "Ham 60fps",
    batterySaver: "Batareya qənaəti",
    maxQuality: "Maks. keyfiyyət",
    quietHoursOff: "Sakit saatlar: SÖNDÜRÜLÜB",
    viewer: "İzləyici",
    incognitoOff: "Gizli rejim söndürülü",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkey-lər, App Lock PIN və Sessiyalar",
    preferNotToSay: "Deməməyi üstün tuturam",
    apply: "Tətbiq et",
    thatNicknameIsReservedOrDisallowed: "Bu ləqəb rezerv edilib və ya qadağandır.",
    saveAvatar: "Avatarı saxla",
    month: "Ay",
    standby: "Gözləmə",
    deviceSettings: "Cihaz parametrləri",
    disabledAll: "Hamısı söndürülü",
    highBetterQualityClearerImages: "Yüksək (Daha yaxşı keyfiyyət, daha aydın şəkillər)",
    autoRecommended: "Avtomatik (tövsiyə olunur)",
    adjustsToGiveYouTheBest: "Şəraitinizə uyğun ən yaxşı təcrübəni vermək üçün tənzimlənir",
    higherPictureQuality: "Daha yüksək şəkil keyfiyyəti",
    usesMoreData: "Daha çox məlumat istifadə edir",
    dataSaver: "Məlumat qənaəti",
    lowerPictureQuality: "Daha aşağı şəkil keyfiyyəti",
    higherAudioQuality: "Daha yüksək audio keyfiyyəti",
    availableForSomeVideosWithKurotube: "Bəzi videolar üçün KuroTub Premium ilə mövcuddur. Daha çox məlumat istifadə edir.",
    usesLessData: "Daha az məlumat istifadə edir",
    enableAutoPlay: "Avtomatik oynatmanı aktiv et",
    autoPlayOnWiFiData: "Wi-Fi/Məlumatsız/Mobil üzərindən avtomatik oynatma",
    default: "Varsayılan",
    browserPictureInPictureApiIs: "Brauzer Şəkil-içi-Şəkil API bu brauzerdə mövcud deyil; ehtiyat mini-pleyer aktiv qalır.",
    standardMode: "Standart rejim",
    autoBalanceVolumeBetweenDifferentVideos: "Fərqli videolar arasında səsi avtomatik balanslaşdır",
    highDynamicMode: "Yüksək dinamik rejim",
    retainMoreSoundDetailsButVolume: "Daha çox səs detalı saxlayır, lakin səs daha aşağıdır",
    downloadVideosToSdCardNo: "Videoları SD karta yüklə (bu cihazda çıxarıla bilən SD kart aşkarlanmadı)",
    supporterRanksTierBadges: "Dəstəkçi rütbələri və səviyyə nişanları",
    activeViewersBuildChannelLoyaltyPoints: "Aktiv izləyicilər KuroTub canlı yayımları zamanı kanal sədaqət xalları toplayaraq ən yaxşı dəstəkçi lövhəsində görünür və kanal səviyyə nişanlarını göstərirlər. Bunu söndürmək lövhədə rütbənizi gizlədir və səviyyə nişanlarını söndürür.",
    liveWatchExpBonus: "Canlı izləmə EXP bonusu",
    yourKurotubeAccountSteadilyEarnsBonus: "KuroTub hesabınız davam edən canlı yayımları aktiv izləyərkən davamlı olaraq bonus EXP qazanır.",
    liveGiftStickerHighlights: "Canlı hədiyyə və stiker Highlights-ları",
    animatedStickerMilestonesAndKurocoinSupport: "Yayım zamanı göndərilən animasiyalı stiker mərhələləri və KuroKoyn dəstək hədiyyələri yayım çat lentində vurğulanmış bildirişlər kimi görünür.",
    copyDiagnosticInfo: "Diaqnostik məlumatı kopyala",
    submitFeedback: "Rəy göndər",
    notYetCertified: "Hələ sertifikatlaşdırılmayıb",
    msg_15Minutes: "15 dəqiqə",
    msg_30Minutes: "30 dəqiqə",
    msg_60Minutes: "60 dəqiqə",
    msg_120Minutes: "120 dəqiqə",
    postUnpinned: "Paylaşımın sabiti ləğv edildi.",
    readMore: "...Daha çox oxu",
    postPublishedSuccessfully: "Paylaşım uğurla yayımlandı!",
    showSceneStrip: "Səhnə zolağını göstər",
    controlA: "Nəzarət (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "A/B təcrübə qaralaması saxlanıldı.",
    addVariantC: "+ Variant C əlavə et",
    optionAExploreNorthCorridor: "Variant A — Şimal dəhlizini kəşf et",
    optionBReturnToMainDeck: "Variant B — Əsas göyərtəyə qayıt",
    startingPreFlightQa: "Uçuşdan əvvəlki QA başlanır...",
    startPreFlightQa: "Uçuşdan əvvəlki QA-nı başlat",
    allChecksPassedWithNoWarnings: "Bütün yoxlamalar xəbərdarlıqsız keçildi",
    requiresAudioDecodeVideoMetadata: "Audio dekod + video metadata tələb edir",
    totalViews: "Ümumi baxışlar",
    avgWatchTime: "Ort. izləmə vaxtı",
    interactionsReactions: "Qarşılıqlı əlaqələr və reaksiyalar",
    channelFollowers: "Kanal izləyiciləri",
    trafficSources: "Trafik mənbələri",
    viewerDevices: "İzləyici cihazları",
    estimatedRegionCountryLocale: "Təxmini region / ölkə (Locale)",
    submitAppealRequest: "Apellyasiya sorğusu göndər",
    showMore: "Daha çox göstər",
    anyoneCanSearchForAndView: "Hər kəs axtara və baxa bilər",
    anyoneWithTheLinkCanView: "Linki olan hər kəs baxa bilər",
    onlyYouAndPeopleYouChoose: "Yalnız siz və seçdiyiniz insanlar baxa bilər",
    pickADateAndTimeTo: "Videonuzu ictimai və ya Premyera etmək üçün tarix və vaxt seçin",
    private: "şəxsi",
    createAdd: "Yaradın və əlavə edin",
    webhookPaused: "Webhook dayandırıldı.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Göndəriş cəhd edildi və qeyd olundu (status yenidən cəhd edirsə son nöqtə CORS/serverini yoxlayın).",
    usageTester: "İstifadə və testçi",
    documentation: "Sənədləşdirmə",
    neverUsed: "Heç vaxt istifadə olunmayıb",
    enable: "Aktiv et",
    sendRequest: "Sorğu göndər",
    localAudioReady: "Yerli audio hazırdır",
    cameraUnavailable: "Kamera mövcud deyil",
    less_2: "Daha az",
    notMadeForKids: "Uşaqlar üçün hazırlanmayıb",
    practiceMode: "Məşq rejimi",
    holdRiskyChatMessagesForReview: "Riskli çat mesajlarını yoxlanış üçün saxla",
    showTopFansLeaderboardDuringLive: "Canlı zamanı Ən Yaxşı Fanatlar lövhəsini göstər",
    grantWatchTimeExpToViewers: "İzləyicilərə izləmə vaxtı EXP-si ver",
    showLiveMilestoneCelebrations: "Canlı mərhələ qeyd etmələrini göstər",
    permissionRequired: "İcazə tələb olunur",
    reviewContributions: "Töhfələri nəzərdən keçir",
    commentsDanmaku: "Şərhlər və Uçan şərh",
    communityPosts: "İcma paylaşmları",
    hideComment: "Şərhi gizlət",
    hideDanmaku: "Danmakunu gizlət",
    attachImageOptional: "Şəkil əlavə et (İstəyə bağlı)",
    shortsVideo: "Şorts videosu",
    manageContent: "Məzmunu idarə et",
    retentionViewsPerformance: "Saxlama, baxışlar və performans",
    uploadQueue: "Yükləmə növbəsi",
    chunkedMultiPartUploads: "Hissələrə bölünmüş və çoxhissəli yükləmələr",
    premiereSchedule: "Premyera cədvəli",
    configureCountdownWaitingRoom: "Geri sayım və gözləmə otağını konfiqurasiya et",
    statusAppeals: "Status və apellyasiyalar",
    policyAccountReviews: "Siyasət və hesab yoxlamaları",
    deviceAudio: "Cihaz audiosu",
    addSound: "Səs əlavə et",
    startShortsRecording: "Şorts yazısına başla",
    heldWiFiOnlyUploadIs: "Saxlanılıb (Məlumat Qənaəti Parametrlərində yalnız Wi-Fi ilə yükləmə aktivdir)",
    auto169HdRatioDetection: "Avtomatik (16:9 HD / Nisbət aşkarlanması)",
    selectVideosToUpload: "Yükləmək üçün videolar seçin",
    recommendedForRegularVideosAutoShorts: "Adi videolar və avtomatik Şorts üçün tövsiyə olunur",
    publishedDirectlyToTheKurotubeShorts: "Birbaşa KuroTub Şorts lentinə yayımlanıb",
    groupSequentialEpisodesP1P2Etc: "Ardıcıl epizodları qruplaşdırın (P1, P2 və s.)",
    watchRelatedEpisode: "Əlaqəli epizodu izlə",
    aiDisclosure: "Sİ açıqlaması",
    tags: "Teqlər",
    includesPaidPromotion: "Ödənişli təşviqat daxildir",
    uploadSubtitlesOrAutoGenerate: "Altyazıları yükləyin və ya avtomatik yaradın",
    manageMultiLanguageDubbing: "Çoxdilli səsləndirməni idarə et",
    manageVideoVersions: "Video versiyalarını idarə et",
    thumbnailsPerLanguage: "Dil başına miniatürlər",
    manageVideoChapters: "Video fəsillərini idarə et",
    passedAllPreFlightQaChecks: "Bütün uçuşdan əvvəlki QA yoxlamalarından keçdi",
    xRayCardAdded: "İks-Rey kartı əlavə edildi.",
    addNewXRayCard: "Yeni İks-Rey kartı əlavə et",
    addXRayCard: "İks-Rey kartı əlavə et",
    suggestionSubmittedForCommunityVotingOwner: "Təklif icma səsverməsi və sahib təsdiqi üçün göndərildi.",
    labelEGAnimeIntroEnd: "Etiket (məs. Anime Intro / End Credits)",
    pending: "Gözləyir",
    removedFromPlaylist: "Pleylistdən silindi",
    linkQr: "Keçid və QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Tədris söz ehtiyatını saxlamaq üçün daxil olun.",
    captureVocabularyLoopLine: "Söz ehtiyatını yığ və sətri təkrarla",
    saveVocabularyStudyMode: "Söz ehtiyatını saxla (Tədris Rejimi)",
    moment: "An",
    closeVocabularyForm: "Söz ehtiyatı formasını bağla",
    loopThisLine: "Bu sətri təkrarla",
    repeatSegment: "Seqmenti təkrarla",
    loopActive: "Təkrar aktivdir",
    loopLine: "Sətri təkrarla",
    tapAWordFromTheActive: "Aktiv altyazıdan sözə toxunun və ya birbaşa redaktə edin:",
    wordPhrase: "Söz / İfadə",
    eGNakama: "məs. ありがとう / nakama...",
    readingOptional: "Oxunuş (İstəyə bağlı)",
    eGArigatou: "məs. arigatou",
    meaningTranslation: "Məna / Tərcümə",
    eGThankYou: "məs. Thank you",
    additionalNotesOptional: "Əlavə qeydlər (İstəyə bağlı)",
    usageContextOrGrammarNotes: "İstifadə konteksti və ya qrammatika qeydləri...",
    openStudy: "/study Aç",
    saveToFlashcards: "Flashcard-lara saxla",
    signInToUseWatchLater: "Sonra İzlədən istifadə etmək üçün daxil olun",
    videoLinkCopiedToClipboard: "Video linki buferə kopyalandı!",
    unableToCopyLink: "Linki kopyalamaq mümkün deyil",
    videoHiddenFromYourRecommendations: "Video tövsiyələrinizdən gizlədildi",
    reportVideo: "Videonu bildir",
    study: "Tədris",
    joinVoice: "Səsə qoşul",
    holdPttOrVKey: "PTT-ni (və ya V düyməsini) basılı saxlayın",
    micActive: "Mikrofon aktivdir",
    listen: "Dinlə",
    copyOrderNo: "Sifariş nömrəsini kopyala",
    demoBadgeHidden: "\"DEMO\" nişanı gizlədildi.",
    startingDemoDataGeneration: "Demo məlumatlarının yaradılması başlanır...",
    seeder: "Seeder",
    gamification: "Qamifikasiya",
    allStatuses: "Bütün statuslar",
    video_2: "Video",
    removedVideo: "Silinmiş video",
    accountBanned: "Hesab qadağan edildi.",
    info: "Məlumat",
    warning: "Xəbərdarlıq",
    thankYouForSupportingThisWeek: "Bu həftənin xüsusi epizod buraxılışını dəstəklədiyiniz üçün təşəkkür edirik! Videos & Şorts tabında pərdəarxası klipləri izləyin.",
    msg_2HoursAgo: "2 saat əvvəl",
    openAnimationCollection1BigBuck: "Animasiya Kolleksiyası #1-i aç — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Animasiya Kolleksiyası #2-i aç — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Animasiya Kolleksiyası #3-ü aç — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Animasiya Kolleksiyası #4-ü aç — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Sürətli Hərəkət Şaquli Test — Yüksək Kadr Dəqiqliyi",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Ekstremal Fəaliyyət — Yavaş Hərəkət Aydınlığı",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 gün əvvəl",
    verticalOceanWavesHdTropicalScenery: "Şaquli Okean Dalğaları — HD Tropik Mənzərə",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 gün əvvəl",
    polls: "Sorğular",
    writeAPostOrDiscussionFor: "Bu kanal üçün paylaşım və ya müzakirə yazın...",
    joinCircle: "Circle-a qoşul",
    sendAMessageToTheChat: "Çat otağına mesaj göndərin...",
    joinCircleToSendMessages: "Mesaj göndərmək üçün Circle-a qoşulun",
    rsvpConfirmed: "RSVP təsdiqləndi!",
    watchPartyReminderEnabled: "Watch Party xatırladıcısı aktivdir!",
    wiFiCellular: "Wi-Fi və Mobil",
    popularTopics: "Populyar mövzular",
    yourFeedbackHasBeenNotedTo: "Rəyiniz bu bələdçini təkmilləşdirmək üçün qeyd olundu.",
    copySteps: "Addımları kopyala",
    collapseAllSteps: "Bütün addımları yığ",
    kurowrappedCardDownloaded: "KuroWrapped kartı yükləndi!",
    memoryCardDownloaded: "Yaddaş kartı yükləndi.",
    clips: "Kliplər",
    badges: "Nişanlar",
    tapArrowsToBrowseOtherDates: "Digər tarixlərə baxmaq üçün oxlara toxunun",
    allActive: "Hamısı aktivdir",
    archive: "Arxiv",
    personal: "Şəxsi",
    directChat: "Birbaşa çat",
    unarchived: "Arxivdən çıxarıldı.",
    notes: "Qeydlər",
    note: "Qeyd",
    importantPriority: "Vacib və Prioritet",
    readyToPreview: "Önizləməyə hazırdır",
    buildDigest: "Digest qur",
    newVideoAlertsFromChannelsYou: "İzlədiyiniz kanallardan yeni video xəbərdarlıqları, şərh cavabları və qarşılıqlı əlaqələr burada real vaxtda görünəcək.",
    setPriority: "Prioritet təyin et",
    markAsRead: "Oxunmuş kimi işarələ",
    markChannelPriority: "Kanalı prioritet kimi işarələ",
    unlockPrivateVault: "Şəxsi Seyfi aç",
    offItemsRemainInThisVault: "Söndürülü: Elementlər bu seyf siyahısında qalır, lakin əsas lentlərdə görünən qalır.",
    vaultQuickHideDisabled: "Seyf Tez Gizlətmə söndürülü",
    wellbeing: "Rifah",
    lockedByAppLockPin: "App Lock PIN-i ilə kilidlənib",
    playVideo: "Videonu oynat",
    pauseShort: "Şortu dayandır",
    youGuest: "Siz (Qonaq)",
    noShortsVideos916Yet: "Hələ Şorts videosu (9:16) yoxdur",
    resetFiltersToGetBackTo: "Bütün KuroTub Şorts-lardan yenidən həzz almaq üçün süzgəcləri sıfırlayın.",
    sendFeedback: "Rəy göndər",
    masterClockFree: "Master Clock: Sərbəst",
    content: "Məzmun",
    premiere: "Premyera",
    appeals: "Apellyasiyalar",
    allDueCardsCompleted: "Bütün vaxtı gəlmiş kartlar tamamlandı!",
    theSm2AlgorithmHasScheduled: "SM-2 alqoritmi mənimsəmənizə əsasən növbəti təkrar sessiyanızı planlaşdırıb.",
    again: "Yenidən",
    msg_1Day: "1 gün",
    hard: "Çətin",
    good: "Yaxşı",
    easy: "Asan",
    msg_1TokensColors: "1. Tokenlər və rənglər",
    msg_2TypographyKurofont: "2. Tipoqrafiya (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako maskotu (6 poza)",
    msg_426SvgIconSet: "4. 26 SVG nişan dəsti",
    msg_5BaseUiComponents: "5. Əsas UI komponentləri",
    darkMode: "Tünd rejim",
    sensorReady: "Sensor hazırdır",
    network: "Şəbəkə",
    power: "Güc",
    bedtimeModeActiveNow: "Yatmağa getmə rejimi indi aktivdir",
    enableBedtimeModeNowTestUi: "Yatmağa getmə rejimini indi aktiv et (Test UI qaraltma)",
    kidsProfileAvailable: "Uşaq profili mövcuddur",
    sendRecoveryLink: "Bərpa linki göndər",
    saveNewPassword: "Yeni şifrəni saxla",
    passwordReset: "Şifrə sıfırlama",
    localAccountPasswordResetRequestClick: "Yerli hesab şifrə sıfırlama sorğusu. Şifrənizi sıfırlamaq üçün aşağıdakı düyməni klikləyin.",
    experimentConfigurationSaved: "Təcrübə konfiqurasiyası saxlanıldı.",
    videoTitleAndThumbnailRestoredTo: "Video başlığı və miniatürü təcrübədən əvvəlki bazaya bərpa edildi.",
    newTrackContributionPendingReview: "Yeni trek töhfəsi yoxlanış gözləyir",
    trackContributionRejected: "Trek töhfəsi rədd edildi",
    trackContributionApproved50Exp: "Trek töhfəsi təsdiqləndi! (+50 EXP)",
    channelNotFound: "Kanal tapılmadı.",
    privateOrUnlistedPlaylistsAreNot: "Şəxsi və ya siyahıya alınmamış pleylistlər ictimai lentlər vasitəsilə göstərilmir.",
    kurotubePlaylist: "KuroTub pleylisti",
    channelNotFoundInLocalKurotube: "Kanal yerli KuroTub kataloqunda tapılmadı.",
    alreadySubscribed: "Artıq abunə olunub.",
    signInToImportOpmlSubscriptions: "OPML abunəliklərini idxal etmək üçün daxil olun.",
    simulatedTemporaryFailureWhileWritingSubscription: "Abunəlik yazılarkən simulyasiya edilmiş müvəqqəti uğursuzluq.",
    channelIsNoLongerAvailable: "Kanal artıq mövcud deyil.",
    failedToSubscribeToThisChannel: "Bu kanala abunə olmaq mümkün olmadı.",
    dailyCheckIn: "gündəlik giriş",
    missionRewardClaim: "tapşırıq mükafatı alımı",
    highlightVote: "highlights səsi",
    msg_127001Local2fa: "127.0.0.1 (Yerli + 2FA)",
    verifyYourKurotubeAccount: "KuroTub hesabınızı doğrulayın",
    ifTheEmailIsRegisteredA: "E-poçt qeydiyyatdan keçibsə, sıfırlama linki gələn qutunuza göndərilib (/dev/mailbox-u yoxlayın).",
    resetYourKurotubePassword: "KuroTub şifrənizi sıfırlayın",
    passwordResetLinkHasBeenSent: "Şifrə sıfırlama linki /dev/mailbox-a göndərildi!",
    autoSummaryHighQualityAnimeAnd: "Avtomatik xülasə: KuroTub tərəfindən təqdim olunan yüksək keyfiyyətli anime və oyun məzmunu.",
    usernameMustBe330Characters: "İstifadəçi adı 3-30 simvol olmalıdır (kiçik hərflər, rəqəmlər, _, ., -)",
    invalidEmailFormat: "Yanlış e-poçt formatı",
    videoTitleCannotBeEmpty: "Video başlığı boş ola bilməz",
    videoTitleMax100Characters: "Video başlığı maks. 100 simvol",
    commentCannotBeEmpty: "Şərh boş ola bilməz",
    commentMax2000Characters: "Şərh maks. 2,000 simvol",
    clipTitleIsRequired_2: "Klip başlığı tələb olunur",
    clipDurationMustBeBetween5: "Klip müddəti 5-dən 60 saniyəyə qədər olmalıdır",
    seriesTitleIsRequired: "Seriya başlığı tələb olunur",
    seasonTitleIsRequired: "Mövsüm başlığı tələb olunur",
    episodeTitleAndVideoReferenceAre: "Epizod başlığı və video istinadı tələb olunur",
    invalidWatchlistStatus: "Yanlış izləmə siyahısı statusu",
    seriesRatingMustBeBetween1: "Seriya reytinqi 1-dən 10-a qədər olmalıdır",
    releaseScheduleMustHaveATitle: "Buraxılış cədvəlinin başlığı və etibarlı UTC ISO vaxtı olmalıdır",
    subtitleAudioContributionDataIsIncomplete: "Altyazı/audio töhfə məlumatları natamamdır",
    contributionRequestMustIncludeVideoType: "Töhfə sorğusu video, növ və dil daxil etməlidir",
    interactiveEventMustHaveAPrompt: "İnteraktiv hadisənin sorğusu və 2-4 seçimi olmalıdır",
    invalidTimelineReactionEmojiOrTimestamp: "Yanlış vaxt xətti reaksiya emojisi və ya vaxt işarəsi",
    securityAuditLogRequiresUidAction: "Təhlükəsizlik audit jurnalı uid, əməliyyat və xülasə tələb edir.",
    sensitiveDataCannotBeStoredIn: "Həssas məlumatlar audit jurnallarında saxlanıla bilməz.",
    mfaCredentialsRequireOwnerUid: "MFA məlumatları sahib uid-i tələb edir.",
    mfaSecretsPinsOrRecoveryCodes: "MFA sirrləri, PIN-lər və ya bərpa kodları açıq mətn kimi saxlanılmamalıdır.",
    invalidSpoilerProgress: "Yanlış spoiler irəliləyişi.",
    xRayCardRequiresVideoidAnd: "İks-Rey kartı videoId və başlıq tələb edir.",
    xRayCardTimeRangeMust: "İks-Rey kartı vaxt diapazonu 0 <= startSec < endSec şərtini ödəməlidir.",
    xRaySuggestionRequiresATitle: "İks-Rey təklifi başlıq tələb edir.",
    invalidXRaySuggestionCategory: "Yanlış İks-Rey təklif kateqoriyası.",
    invalidXRaySuggestionTimeRange: "Yanlış İks-Rey təklif vaxt diapazonu.",
    vocabularyEntryRequiresAWordAnd: "Söz ehtiyatı girişi söz və video istinadı tələb edir.",
    invalidVocabularyTimestamp: "Yanlış söz ehtiyatı vaxt işarəsi.",
    sm2StudyCardMustLink: "SM-2 tədris kartı söz ehtiyatı girişi ilə əlaqəli olmalıdır.",
    sm2EaseFactorMinimumIs: "SM-2 asanlıq əmsalı minimumu 1.3-dür.",
    invalidSm2Interval: "Yanlış SM-2 intervalı.",
    invalidPrivateVaultStructure: "Yanlış Şəxsi Seyf strukturu.",
    timeCapsuleRequiresVideoAuthorUnlock: "Vaxt kapsulu video, müəllif, kilid açma vaxtı və saat qurşağı tələb edir.",
    timeCapsuleContentMustBe1: "Vaxt kapsulu məzmunu 1-dən 1500 simvola qədər olmalıdır.",
    invalidTimeCapsuleUnlockTimeFormat: "Yanlış vaxt kapsulu kilid açma vaxtı formatı.",
    invalidWatchRoomVoiceParticipantData: "Yanlış Watch Room səs iştirakçı məlumatları.",
    incompleteWebrtcSignal: "Natamam WebRTC siqnalı.",
    aBExperimentRequiresAtLeast: "A/B təcrübəsi ən azı 2 variant və video istinadı tələb edir.",
    maximum3ThumbnailVariantsAnd2: "Hər A/B təcrübəsi üçün maksimum 3 miniatür variantı və 2 başlıq variantı.",
    invalidABExperimentTelemetry: "Yanlış A/B təcrübə telemetriyası.",
    invalidABEventType: "Yanlış A/B hadisə növü.",
    invalidCommunityHighlightVote: "Yanlış icma Highlights səsi.",
    invalidVideoHighlightConfiguration: "Yanlış video Highlights konfiqurasiyası.",
    invalidHighlightMode: "Yanlış Highlights rejimi.",
    invalidPreFlightQaReport: "Yanlış uçuşdan əvvəlki QA hesabatı.",
    settingsDocumentRequiresUidAndGroupid: "Parametrlər sənədi uid və groupId tələb edir.",
    unsupportedSettingsSchemaVersion: "Dəstəklənməyən parametrlər sxem versiyası.",
    feedbackCategoryIsRequired: "Rəy kateqoriyası tələb olunur.",
    feedbackMessageMustBeBetween5: "Rəy mesajı 5-dən 4000 simvola qədər olmalıdır.",
    kurotubeSecurity: "KuroTub Təhlükəsizliyi",
    newDeviceLoginDetected: "Yeni Cihaz Daxil Olması Aşkarlandı",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA autentifikatoru hesabda aktivdir.",
    totp2faAuthenticatorDisabled: "TOTP 2FA autentifikatoru söndürülü.",
    totpChallengeVerifiedSuccessfully: "TOTP çağırışı uğurla doğrulandı.",
    msg_10NewSingleUseRecoveryCodes: "10 yeni birdəfəlik bərpa kodu yaradıldı.",
    invalidOrAlreadyUsedRecoveryCode: "Yanlış və ya artıq istifadə olunmuş bərpa kodu.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey doğrulaması uğurlu oldu.",
    passkeyRemovedFromAccount: "Passkey hesabdan silindi.",
    appLockDisabled: "App Lock söndürülü.",
    appLockUnlockedWithPin: "App Lock PIN ilə açıldı.",
    appLockPinAttemptFailed: "App Lock PIN cəhdi uğursuz oldu.",
    directMessage: "birbaşa mesaj",
    image: "[Şəkil]",
    messageDeleted: "Mesaj silindi",
    dynamicsPost: "dinamika paylaşımı",
    postComment: "paylaşım şərhi",
    casualHangoutForCircleMembers: "Circle üzvləri üçün sərbəst görüş",
    episodeTheoriesLoreRecommendations: "Epizod nəzəriyyələri, lore və tövsiyələr",
    yourCircleMembershipRequestHasBeen: "Circle üzvlük sorğunuz qəbul edildi.",
    circleRoomMessage: "circle otaq mesajı",
    messageDeletedByModerator: "Mesaj moderator tərəfindən silindi",
    messageRemovedByModerator: "Mesaj moderator tərəfindən silindi",
    kurotubeModeration: "KuroTub Moderasiyası",
    accountWarning: "Hesab Xəbərdarlığı",
    accountSuspended: "Hesab Dayandırılıb",
    kurotubeAppealsTeam: "KuroTub Apellyasiya Komandası",
    appealRejected: "Apellyasiya Rədd Edildi",
    timeCapsule: "vaxt kapsulu",
    timeCapsuleUnlocked: "Vaxt Kapsulu Açıldı",
    videoWasRemovedOrHiddenBy: "Video kapsul açılmadan əvvəl moderasiya tərəfindən silindi və ya gizlədildi.",
    videoCommentsWereDisabledByThe: "Kilid açma vaxtı çatanda video şərhləri yaradıcı tərəfindən söndürülmüşdü.",
    timelineReactions: "vaxt xətti reaksiyaları",
    directMessage_2: "Birbaşa Mesaj",
    videoReaction: "video reaksiyası",
    videoComment: "video şərhi",
    commentReaction: "şərh reaksiyası",
    videosSavedToWatchLater: "Videolar Sonra İzləyə saxlanıldı.",
    signInToJoinWatchRoom: "Watch Room Səs Çatına qoşulmaq üçün daxil olun.",
    yourAccountIsRestrictedFromAccessing: "Hesabınız səs çatına daxil olmaqdan məhdudlaşdırılıb.",
    thisPrivateCircleWatchPartyRoom: "Bu şəxsi Circle Watch Party otağına yalnız Circle üzvləri daxil ola bilər.",
    approvedByOwner: "Sahib tərəfindən təsdiqlənib.",
    xmlDocumentsWithExternalDoctypeEntity: "Xarici DOCTYPE/ENTITY olan XML sənədlər təhlükəsizlik üçün rədd edilir (XXE qorunması).",
    unsafeXmlurl: "Təhlükəli xmlUrl.",
    unsafeHtmlurl: "Təhlükəli htmlUrl.",
    unrecognizedFileFormatUseAValid: "Tanınmayan fayl formatı. Etibarlı JSON və ya OPML faylı istifadə edin.",
  },
};