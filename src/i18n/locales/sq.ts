import type { en } from './en';

export const sq: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Platformë Moderne Transmetimi Videosh',
    searchPlaceholder: 'Kërko KuroTube',
    upload: 'Ngarko',
    notifications: 'Njoftime',
    profile: 'Profil',
    login: 'Hyr',
    logout: 'Dil',
    guest: 'Mysafir',
    settings: 'Cilësimet',
    language: 'Gjuhë',
    theme: 'Temë',
    dark: 'E errët',
    light: 'E çelët',
    close: 'Mbyll',
    cancel: 'Anulo',
    confirm: 'Konfirmo',
    retry: 'Provo Përsëri',
    loading: 'Duke u ngarkuar...',
    empty: 'Ende nuk ka përmbajtje',
    errorTitle: 'Diçka Shkoi Gabim',
    errorDesc: 'Na fal, një sistem gabim ndodhi. Ju lutem Provo Përsëri më vonë.',
    backToHome: 'Kthehu te Kryefaqja',
    pageNotFound: 'Faqja Nuk U Gjet',
    pageNotFoundDesc: 'Kuro kërkoi gjithë oqean thellësi por mund jo gjej ky faqe :(',
    viewAll: 'Shiko të Gjitha',
  },
  nav: {
    home: 'Kryefaqe',
    shorts: 'Video të Shkurtra',
    subscriptions: 'Ndiq',
    profile: 'Ti',
    history: 'Histori',
    playlists: 'Lista Luajtjeje',
    watchLater: 'Shiko Më Vonë',
    likedVideos: 'Video të Pëlqyera',
    wallet: 'Portofoli unë Monedhave Virtuale',
    rewards: 'Shpërblimi Kuro',
    shop: 'KuroShop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Qendra e Ndihmës',
    styleGuide: 'Udhëzues Stili (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube KuroCoin',
    totalCoins: 'Bilanci unë Monedhave Virtuale',
    coinRate: 'Vetëm Virtuale • Pa Vlerë Reale në Para',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Të Fituara Gjithë Jetën',
    balanceUnderReview: 'Të Shpenzuara Gjithë Jetën',
    monthlyDetails: 'Libri Mujor unë Monedhave dhe EXP',
    income: 'Të Fituara',
    expenditure: 'Të Shpenzuara',
    viewAllMonths: 'Shiko të Gjitha Months',
    noRecords: 'Nuk është regjistruar ende asnjë aktivitet me monedha apo EXP për këtë periudhë.',
    buyCoins: 'Kontrollo-në Ditor dhe Misione',
    topUp: 'Fito Monedha',
    exchangeRateNote: 'KuroCoins janë 100% virtuale. Fitoji përmes kohës së shikimit, komenteve, regjistrimeve ditore, misioneve dhe angazhimit të krijuesve — pa pagesa me para të vërteta apo tërheqje parash.',
    withdrawalNotice: 'Shpenzo KuroCoin në KuroShop për korniza avatarësh, stile danmaku, pako afishesh dhe veshje të maskotës Kuro.',
  },
  header: {
    searchAria: 'Shiriti unë kërkimit',
    uploadTooltip: 'Ngarko video të re',
    notificationsTooltip: 'Aktivitet Njoftime',
    mascotTooltip: 'Përshëndetje! Unë jam Kuro, Zyrtar KuroTube maskotë!',
    mascotAnimationToggle: 'Animacioni unë Maskotës',
    voiceListening: 'Duke dëgjuar...',
    voiceListeningPlaceholder: 'Duke dëgjuar... fol tani',
    voiceSearchStart: 'Fillo kërkimin me zë',
    voiceSearchStop: 'Ndalo kërkimin me zë',
    voiceSearchNoMatch: 'Mund jo recognize fjalë. Ju lutem Provo Përsëri.',
    voiceSearchPermissionDenied: 'Leja e mikrofonit kërkohet për kërkimin me zë.',
    voiceSearchUnavailable: 'Kërkimi me zë nuk është unë disponueshëm në këtë pajisje.',
  },
  home: {
    heroTitle: 'Mirë se erdhe te KuroTube!',
    heroSubtitle: 'Një platformë falas për ngarkimin e videove. Shiko video origjinale me cilësi mahnitëse deri në 240 FPS me një temë vizuale moderne.',
    exploreBtn: 'Eksploro Përmbajtjen',
    featuredTitle: 'Video të Veçanta',
    latestUploads: 'Të fundit Ngarkos',
    categoryAll: 'Të gjitha',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Gaming & Walkthrough',
    categoryMusic: 'Kopertinë & Remix',
    categoryTutorial: 'Animacion Tutorial',
    categoryVlog: 'Vlog Otaku',
  },
  stages: {
    stage1: 'Skenë 1: Foundation & Design Sistem (Aktiv)',
    stage2: 'Faza 2: Luajtësi i Videove dhe Faqja e Shikimit',
    stage3: 'Skenë 3: Advanced Kërko & Filtering',
    stage4: 'Faza 4: KuroShorts Vertikalë 60FPS',
    stage5: 'Skenë 5: Histori, Lista Luajtjeje & Collections',
    stage6: 'Skenë 6: Ndiq & Kanale',
    stage7: 'Faza 7: Autentifikimi dhe Llogaritë e Përdoruesve',
    stage8: 'Faza 8: Studio e Krijuesve dhe Menaxhimi i Videove',
    stage9: 'Faza 9: Ngarkimi i Videove dhe Tubacioni i Përpunimit',
    stage10: 'Faza 10: Komentet, Danmaku dhe Ndërveprimet',
    stage11: 'Skenë 11: Automated AI Unë zgjuar Titra',
    stage12: 'Skenë 12: Krijues Monedha & Tipping',
    stage13: 'Skenë 13: Jashtë linje Cache & Sinkronizo Modalitet',
  },
  styleguide: {
    title: 'KuroTube Design Sistem & Token Vitrinë',
    subtitle: 'Comprehensive vitrinë të design tokens, typography, unë personalizuar SVG ikonë vendos, dhe base UI components.',
    colorsSection: '1. Ngjyrë Palette & Temë Tokens',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Maskotë (Chibi Blu Octopus) 6 Expressions',
    iconsSection: '4. Unë personalizuar SVG Ikonë Vendos (26 Icons me Micro-animations)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const enNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Dështoi te Load Faqe",
  errorLoadFallback: "KuroTube encountered një gabim duke u ngarkuar interface. Prek buton më poshtë te Provo Përsëri.",
  actionRetry: "Reload",
  bootFailedTitle: "Dështoi te Fllo KuroTube",
  bootReload: "Reload",
  shareTitle: "Ndaj",
  voicePermissionDenied: "Microphone permission denied",
  voiceNoMatch: "Jo fjalë match",
  voiceTimeout: "Fjalë timeout",
  voiceAudioError: "Audio regjistrim gabim",
  voiceNetworkError: "Rrjet gabim",
  voiceUnknownError: "Fjalë gabim {gabim}",
  voiceRecognizerUnavailable: "Fjalë recognition unavailable",
  voiceStartFailed: "Dështoi te fllo fjalë recognizer",
  chooserAll: "Zgjidh Skedar (Video, Foto, Audio, Dokument)",
  chooserVideoOrImage: "Zgjidh Video ose Imazh",
  chooserVideo: "Zgjidh Video",
  chooserAudio: "Zgjidh Audio Skedar",
  chooserSubtitle: "Zgjidh Titër Skedar",
  chooserImage: "Zgjidh Imazh / GIF",
  chooserFile: "Zgjidh Skedar",
  assetMissingError: "Bundled index.html jo gjetur në assets.",
  appLoadErrorPrefix: "Dështoi te load application: {detail}",
  appUnresponsiveError: "Application përmbajtje është jo responding.",
  rendererStoppedError: "WebView renderer stopped unexpectedly.",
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
          "Abonimet",
          "Njoftim Kambane"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Të Gjitha Njoftimet",
          "Menaxho Kanalet"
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
          "Filtri i Abonimeve",
          "Video të Gjata"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Të Pashikuara",
          "Çipa Filtri"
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
          "Hiq Historinë",
          "Një Artikull"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Rekomandime të Pastra",
          "Menyja me Tre Pika"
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
          "Pushim nga Shikimi",
          "Shëndeti i Syve"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Intervali i Pushimit",
          "Maratonë e Shëndetshme"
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
          "Kujtesë për Gjumë",
          "Orari i Gjumit"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Prit Derisa të Përfundojë",
          "Orët e Gjumit"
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
          "Shumë Lista Luajtjeje",
          "Kuti Zgjedhjeje"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Zgjidh Listat e Luajtjes",
          "Ruajtje e Shpejtë"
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
          "Kërko në Histori",
          "Filtri i Datës"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Fjalë Kyçe të Historisë",
          "Gjej Videon"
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
          "Ndaj Listën e Luajtjes",
          "Publike"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Kopjo Lidhjen",
          "Kurim Anime"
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
          "Ruaj Listë të Jashtme Luajtjeje",
          "Bibliotekë"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Bibliotekë",
          "Përditësim Automatik"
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
          "Radhë e Ngecur",
          "Shkarkim 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Ndalo dhe Rifillo",
          "Shkarko Përsëri"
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
          "Koha e Shikuar",
          "Statistika Ditore"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Grafik Javor",
          "Kontrolli i Kohës"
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
          "Mënyra e Fluturimit",
          "Shkurtore Offline"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Luaj Offline",
          "Titra Lokale"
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
          "Cilësimet",
          "Siguria e Llogarisë",
          "Verifikimi me 2 Hapa"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Kodi Sekret QR",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "OTP 6-Shifrore",
          "Konfirmo Aktivizimin"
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
          "Historia e Shikimit",
          "Opsione"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Ndalo Historinë",
          "Pastro Gjithë Historinë"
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
          "Lejet e Aplikacionit",
          "Cilësimet e Sistemit"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Leja e Kamerës",
          "Leja e Mikrofonit",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Leja e Hapësirës",
          "Shkarkime Offline"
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
          "Sesione Aktive",
          "Pajisje e Panjohur"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Mbyll Sesionin",
          "Ndrysho Fjalëkalimin"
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
          "Kodet Rezervë",
          "OTP e Humbur"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Kodi i Emergjencës",
          "Gjenero Kode të Reja"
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
          "Mënyra Inkognito",
          "Shfletim Privat"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Pa Gjurmë Historie",
          "Sesion Privat"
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
          "Privatësia e Abonimeve",
          "Lista Private Luajtjeje"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Çelësa Privatësie",
          "Fshih Listat"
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
          "Mënyra e Kufizuar",
          "E Sigurt për Familjen"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Filtri i Përmbajtjes",
          "Bllokimi me PIN"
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
          "Leja e Mikrofonit",
          "Kërkimi me Zë"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Revoko Lejen",
          "Leja Android"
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
          "Zgjedhësi i Fotove",
          "Privatësia e Medias"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Privilegj Minimal",
          "Siguria e Galerisë"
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
          "Hyrje e Dyshimte",
          "Siguro Llogarine"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Revoko Sesionet",
          "Verifiko 2FA"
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
          "Imitim",
          "Llogari e Rreme"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Verifiko Pronesine",
          "Raport Imitimi"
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
          "Shkelje Privatësie"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Hiq Informacionin Personal",
          "Ankese Privatësie"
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
          "Autenticiteti i Emailit",
          "Domeni Zyrtar"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-Phishing",
          "Gjendja e Llogarise"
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
          "Leja e Vendndodhjes",
          "Trendet Rajonale"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Rajon Manual",
          "Nuk Kërkohet GPS"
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
          "Te Dhena Lokale"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Pastro te Dhenat",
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
          "Kontroll Prinderor",
          "Miqesor per Femije"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Koha e Ekranit",
          "Kufi Ditor"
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
          "Personalizimi i Reklamave",
          "Privatësia e te Dhenave"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Çaktivizo Gjurmimin",
          "Privatësia"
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
          "Lidhje e Jashtme",
          "Dialog Paralajmerues"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Parandalo Malware",
          "URL e Falsifikuar"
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
          "Regjistri i Sigurise",
          "Auditimi i Llogarise"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Ngjarje Sigurie",
          "Historia e Hyrjes"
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
          "E Drejta e Autorit"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Ekipi Ligjor",
          "Ringarkim"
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
          "Anti-Rrëmbim",
          "Aplikacioni Autentikues"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Email Biznesi",
          "Siguria e Krijuesit"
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
          "Historia e Kërkimit",
          "Hiq Fjalën Kyçe"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Pastro Kërkimin",
          "Regjistri i Kërkimit"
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
          "Kriptimi TLS",
          "Hashimi i Fjalëkalimit"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Arnimi i Sigurisë",
          "Versioni më i Fundit"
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
          "Njoftimet Android",
          "Kanalet e Njoftimeve"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Kategoritë e Njoftimeve",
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
          "Dobësi Sigurie"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Ekipi i Sigurisë",
          "Zbulim i Përgjegjshëm"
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
          "Kërko në KuroTube",
          "Fjalë Kyçe"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Frazë e Saktë",
          "Operatorët e Kërkimit"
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
          "Kërkimi me Zë",
          "Ikona e Mikrofonit"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Transkriptimi me Zë",
          "Në Kohë Reale"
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
          "Filtrat e Kërkimit",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Data e Ngarkimit",
          "Kriteret e Filtrit"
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
          "Kërkimi @handle",
          "Kanali Zyrtar"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Karta e Kanalit",
          "Rezultati i Parë"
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
          "Etiketa #",
          "Hashtag"
        ]
      },
      {
        "title": "Explore the Curated Hashtag Page",
        "description": "The hashtag page showcases the most popular and newest uploads using that tag.",
        "keywords": [
          "Kurimi i Etiketave",
          "Në Trend"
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
          "Maskota Tako",
          "12 Shprehje"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Animacioni Tako",
          "SFX i Maskotës"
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
          "Animacioni i Maskotës",
          "Kursey Baterinë"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Çelësi i Animacionit",
          "Preferenca e Ekranit"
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
          "Çipa Kategorish",
          "Prurja Kryefaqe"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Filtri Kryefaqe",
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
          "Nuk Më Intereson",
          "Prurja Kryefaqe"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Arsyeja e Rekomandimit",
          "Rregullo Prurjen"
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
          "Mos Rekomando",
          "Hesht Kanalin"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Prurje e Pastër",
          "Preferencat"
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
          "Algoritmi i Kryefaqes",
          "Sinjale Interesi"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Rivendos Algoritmin",
          "Rifresko Prurjen"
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
          "Tema e Errët OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Mënyra e Errët",
          "Kontrast i Rehatshëm"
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
          "Qasja"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Lexuesi i Ekranit",
          "Navigim me Zë"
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
          "Shkalla e Fontit",
          "Lexueshmëria"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Madhësia e Titrave",
          "Tekst i Madh"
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
          "Mënyra Muzikë",
          "Kopertinë dhe Remix"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Lista Muzikore"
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
          "Video të Veçuara",
          "Anime në Trend"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Grafikët në Trend",
          "Eksploro"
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
          "Paraqitja e Tabletës",
          "E Palosshme"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Shirit Anësor Kompakt",
          "Ekran i Madh"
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
          "Rajoni i Përmbajtjes",
          "Krijues Japonezë"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonezia",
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
          "Sugjerime Kërkimi",
          "Plotësim Automatik"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Përsos Pyetjen",
          "Kërkim i Shpejtë"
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
          "Ndalo Historinë e Kërkimit",
          "Shirit i Pastër Kërkimi"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Privatësia e Kërkimit",
          "Ndalo"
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
          "Mënyra Fokus",
          "Pa Shpërqendrime"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Fshih Danmaku",
          "Mënyra Kinematografike"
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
          "Distinktiv i Verifikuar",
          "Etiketë Muzikore"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "Distinktivi LIVE",
          "Kohëzgjatja e Videos"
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
          "Shtypje e Gjatë",
          "Menyja e Kontekstit"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Veprime të Shpejta",
          "Radhë"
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
          "Raporto Parashikimin",
          "Plotësim Automatik"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Cilësia e Kërkimit",
          "Filtro Sugjerimet"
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
          "Stabiliteti i Rrjetit",
          "Wi-Fi",
          "Sinjali 4G / 5G"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Ikona Ingranazhi",
          "Rezolucioni 720p",
          "Rezolucioni 480p"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Rifresko Faqen",
          "Ringarko"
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
          "Rrit Volumin",
          "Rrëshqitësi i Medias",
          "Mënyra e Heshtur"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Kufje Bluetooth",
          "Vonesë e Ulët",
          "Kodeku AAC"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Kthehu 5 Sekonda",
          "Dekoderi Audio"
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
          "Cilësimet",
          "Cache e Aplikacionit"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Pastro Cache-n",
          "Hapësira dhe të Dhënat",
          "Skedarë të Përkohshëm"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "Rreth KuroTube",
          "Kontrollo Përditësimet",
          "Stabiliteti 60FPS"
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
          "Ekran i Zi",
          "Rivendosja e Dekoderit"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "WebView i Sistemit",
          "Rinis Aplikacionin"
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
          "Mbyllje me Forcë",
          "RAM i Pajisjes"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Pastro Cache-n Android",
          "Stabiliteti"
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
          "Rrotullim Automatik",
          "Ekran i Plotë"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Orientimi Horizontal",
          "Sensori Xhiroskop"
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
          "Volumi Fizik",
          "Transmetimi i Medias"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Kufiri i Volumit",
          "Sinkronizimi"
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
          "Intro e Aplikacionit",
          "Tranzicioni Kryefaqe"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Orientimi Fillestar",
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
          "Ngarkim i Ngecur",
          "Bateria"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Rifillo Ngarkimin",
          "Draftet e Studios"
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
          "Miniatura që Mungojnë",
          "DNS Privat"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Tërhiq për të Rifreskuar",
          "Cache e Imazhit"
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
          "Kursey Baterinë",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "Ekrani OLED",
          "Temperatura e Pajisjes"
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
          "Mbinxehja",
          "Ngadalësimi Termik"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Zvogëlo Ngarkesën GPU",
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
          "Mënyra Lojë"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "Kodeku AAC",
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
          "Prerja e Kamerës",
          "Skaj-në-Skaj"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Vrimë",
          "Shiriti i Gjendjes"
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
          "Ekran i Ndarë",
          "Dritare të Shumta"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Paraqitje Responsive",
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
          "Tastierë e Butë",
          "Kutia e Komentit"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Mënyra Portret",
          "Shkrimi"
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
          "Gabimi i Luajtësit",
          "Ringarko"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Ora Automatike",
          "Certifikata HTTPS"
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
          "Njoftime të Vonuara",
          "Bateri e Pakufizuar"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Të Dhëna në Sfond",
          "Njoftim Push"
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
          "CDN më e Afërt"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Tunelim i Ndarë",
          "Shpejtësi e Plotë"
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
          "Defekt Vizual",
          "GPU e Vjetër"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Përditëso WebView",
          "Përshpejtimi Hardware"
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
          "Ekran i Bardhë",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Renderues i Freskët",
          "Aplikacionet e Fundit"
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
          "Specifikimet Minimale"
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
          "Bashkëngjitje Pamjeje Ekrani",
          "Kufiri 5MB"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Kompreso Imazhin",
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
          "Butoni Kthehu",
          "Navigimi me Gjeste"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Navigimi Kthehu"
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
          "Informacioni Diagnostikues",
          "Versioni i Aplikacionit"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Na Kontakto",
          "Raport Defekti"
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
          "IndexedDB i Dëmtuar",
          "Rivendosja Lokale"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Rivendos Bazën e të Dhënave",
          "Rinis"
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
          "kryefaqe",
          "navigimi",
          "fillimi",
          "zones"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "shkurtore",
          "tastierë",
          "shkurtore tastiere"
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
          "instalo",
          "aplikacion",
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
          "abonime",
          "abonohu",
          "prurje"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "eksporto",
          "importo",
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
          "prurje"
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
          "koha e shikimit",
          "statistika",
          "grafik",
          "mirëqenie"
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
          "gjumi",
          "pushim",
          "kufiri i shorts",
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
          "njoftime",
          "dnd",
          "siguri",
          "leje"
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
          "përmbledhje",
          "përmbledhje",
          "orët e qeta"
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
          "anti-ngacmim",
          "komente",
          "dm",
          "blloko"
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
          "fjalë kyçe",
          "spam",
          "lista e bllokimit"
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
          "qasshmëri",
          "kontrast i lartë",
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
          "përshkrimi audio",
          "sdh",
          "gjuha e shenjave",
          "titrat"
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
          "filigran",
          "kap",
          "pamje ekrani",
          "klip"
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
          "shënime",
          "vulë kohore",
          "kapsulë"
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
          "studio",
          "mësim",
          "titra të dyfishta",
          "fjalor"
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
          "kalendar",
          "seri",
          "rreth",
          "komunitet"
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
        "Deri në 30 Monedha Virtuale/ditë kufi fitimi",
        "2 ngjyra Danmaku (E bardhë, Blu Qielli)",
        "Kufi komenti 150 karaktere"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Kufi fitimi 50 Monedha Virtuale/ditë",
        "3 ngjyra Danmaku + komente 300 karaktere",
        "Zhbllokon Kornizat e Avatarit në KuroShop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "Kufi fitimi 80 Monedha Virtuale/ditë",
        "4 ngjyra Danmaku + stili Neon Glow",
        "Kufi komenti 500 karaktere"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "Kufi fitimi 120 Monedha Virtuale/ditë",
        "5 ngjyra Danmaku + stili Pixel Retro",
        "Komentet 800 karaktere dhe veshje shtesë Maskoti"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "Kufi fitimi 175 Monedha Virtuale/ditë",
        "6 ngjyra Danmaku + stili Sakura Gradient",
        "Komentet 1,200 karaktere + aura distinktivi Prestige"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Kufi fitimi 250 Monedha Virtuale/ditë",
        "Të 7 ngjyrat Danmaku + stili Gold Aurora",
        "Komentet 1,600 karaktere + Të gjitha nivelet e KuroShop të zhbllokuara"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Kufi maksimal fitimi 400 Monedha Virtuale/ditë",
        "Distinktiv Kurore Sovran Niveli 6 dhe komente 2,000 karaktere",
        "Përshtatshmëri ekskluzive për veshjen maskot Crown Aurora"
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
        "Lundro!",
        "Po!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Pij!",
        "Matcha!",
        "Shijshëm!"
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
        "Bis!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sinkronizo!",
        "Ping!",
        "Përforco!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Komod!",
        "Ngrohtë!",
        "Ngrohtë!"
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
        "Orbitë!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Skico!",
        "Muzë!",
        "Vizato!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Shpejt!",
        "Vrap!",
        "Përqendrohu!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Qetësohu!",
        "Humor!",
        "Ritëm!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Spërkat!",
        "Zhytu!",
        "Perlë!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Gëzim",
        "Sy i mbyllur",
        "Përshëndetje!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Pij",
        "Relaksohu",
        "Shënim"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Valë",
        "E lezetshme"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Kokoshka",
        "Shiko",
        "Bashkohu!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Live!",
        "Bisedë",
        "Jehonë"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Vulë",
        "Vulë",
        "Bojë"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Brohorit!",
        "Valë",
        "Ngri"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Pikë!",
        "Blic",
        "Bis"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Kurorë",
        "Fletë metalike",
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
    Anime: "Anime Sezonale",
    Gaming: "Lojëra dhe Esports",
    Music: "Muzikë dhe J-Pop",
    VTuber: "YouTuber Virtual",
    Tech: "Teknologji dhe Kodim",
    Art: "Ilustrim dhe Dizajn",
    Cosplay: "Cosplay dhe Evente",
    Tutorial: "Këshilla dhe Tutoriale",
  },
  channelVideoFilters: {
    latest: "Më të Rejat",
    popular: "Më të Populluarat",
    oldest: "Më të Vjetrat",
    public: "Publike",
    private: "Private",
  },
  badgeRarityLabels: {
    common: "E zakonshme",
    rare: "E rrallë",
    epic: "Epike",
    legendary: "Legjendare",
    limited: "E kufizuar",
  },
  profileMascotAvatars: {
    cheerful: "Tako i Gëzuar",
    gamer: "Tako Lojtar",
    music: "Tako Muzike",
    artist: "Tako Artist",
    idol: "Tako Idol",
    mecha: "Tako Mecha",
  },
  settingsFeedbackCategories: {
    other: "Të Përgjithshme",
    playback: "Luajtësi dhe Danmaku",
    accessibility: "Titrat dhe Ndërfaqja",
    bug: "Bug dhe Përplasje",
    feature: "Sugjerim Veçorie",
    safety: "Siguri dhe Privatësi",
  },
  postComposer: {
    vibes: {
      update: "Përditësim",
      sakuga: "Sakuga",
      music: "Muzikë",
      discussion: "Diskutim",
      bts: "Prapaskena",
    },
    templates: {
      release: {
        label: "Njoftim Publikimi",
        text: "Episodi më i ri sapo doli! Cila skenë ju dha më shumë drithërima? #newrelease #anime",
      },
      tanya: {
        label: "Pyet Fansat",
        text: "Kush merr votën tuaj për momentin apo personazhin më të mirë këtë javë? Ndani mendimet tuaja në komente! #anime",
      },
      sakuga: {
        label: "Në Qendër të Vëmendjes Sakuga",
        text: "Analizë kuadër pas kuadri e skenës sonë të preferuar kulmore. Detaji i lëvizjes është i pabesueshëm! #sakuga",
      },
      bts: {
        label: "Prapaskena",
        text: "Një vështrim i fshehtë i procesit të prodhimit të kësaj jave para se të kalojmë në renderimin final! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Konfirmuar",
      estimated: "Vlerësuar",
      unsupported: "Nuk mbështetet",
    },
    severity: {
      critical: "Kritike (Bllokon Publikimin)",
      warning: "Paralajmërim (Mund të hidhet poshtë)",
      informational: "Informative",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Hapës Kinematografik Horizontal KuroTube",
    clip_synth_session: "Sesione Synth dhe Audio Studio Live",
    clip_elephants_reel: "Rrotull Animacioni Mecha dhe Renderimi 3D",
    clip_sakura_concert: "Moment i Festivalit të Natës Kuro Matsuri",
    clip_glacier_expedition: "Dokumentar Oqeani dhe Poli Arktik",
    clip_vertical_short: "Klip Vertikal Shorts KuroTube",
    clip_moon_tycho: "Timelapse HD i Kraterit Hënor Tycho",
    clip_fractal_cube: "Simulim Shader Kubi Fraktal 60FPS",
    clip_ocean_splash: "Slow Motion Valësh Oqeani 120FPS",
    clip_short_cosplay: "Teaser Kostumi Personazhi KuroTube",
    clip_bbb_nest: "Skenë Klasike Animacioni Mëngjesi",
    clip_kangaroo_wild: "Klip i Jetës së Egër dhe Natyrës Australiane",
  },
  studioPostingPicks: {
    pick_1: "Festivali Kuro Matsuri",
    pick_2: "Klip Animacioni Studioje",
    pick_3: "Në Qendër të Vëmendjes Short Sakura",
  },
  studioShortsMode: {
    audioSakuraBeat: "Lo-Fi Valë Sakura",
    backdrops: {
      none: "Pa Sfond",
      stage_sakura: "Skene Festivali",
      stage_glacier: "Akullnajë Nordike",
      stage_aurora: "Aurora Boreale",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Buffering pa fund",
    playback_stuttering: "Ngecje gjatë luajtjes",
    page_hijacking: "Rrëmbim faqeje",
    progress_not_working: "Shiriti i progresit nuk funksionon",
    black_screen: "Ekran i zi",
    av_out_of_sync: "Audio/video jashtë sinkronizimit",
    danmu_not_displayed: "Danmu nuk shfaqet",
    poor_quality: "Cilësi e dobët videoje",
  },
  reportReasons: {
    spam: "Spam ose përmbajtje mashtruese",
    copyright: "Shkelje e të drejtave të autorit / ri-ngarkim",
    harassment: "Gjuhë urrejtjeje ose ngacmim",
    inappropriate: "Përmbajtje për të rritur / dhunë eksplicite",
    other: "Tjetër",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Qesharak",
    amazed: "I mahnitur",
    moved: "Prekur",
    love: "Dashuri",
    awesome: "E mrekullueshme",
  },
  channelTabs: {
    home: "Kryefaqe",
    video: "Video",
    short: "Shorts",
    live: "Live",
    playlist: "Lista Luajtjeje",
    posts: "Postime",
  },
  downloadFilterTabs: {
    all: "Të Gjitha",
    anime: "Anime",
    original: "Origjinale",
    mv: "MV dhe Muzikë",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Titër",
      "60FPS": "60FPS",
      Download: "Shkarko",
      PiP: "PiP",
      Account: "Llogari",
    },
    categories: {
      "Account" : "Account & Profile",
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
    recommended: "Rekomanduar",
    popular: "Popullore",
    latest: "Të Rejat",
    following: "Duke ndjekur",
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
    all: "Të Gjitha",
    comments: "Komente",
    mentions: "Përmendje",
    subscriptions: "Duke ndjekur",
  },
  rewardsTabs: {
    overview: "Check-In",
    missions: "Misione",
    badges: "Distinktivë",
  },
  seriesWatchlistLabels: {
    watching: "Duke parë",
    plan_to_watch: "Plan për të parë",
    completed: "Përfunduar",
    dropped: "Lënë",
  },
  settingsRootSections: {
    account: "Llogari dhe Mirëqenie",
    alerts: "Njoftime dhe Mesazhe",
    preferences: "Preferenca dhe Luajtje",
    support: "Mbështetje dhe Politika",
  },
  shopPage: {
    categories: {
      all: "Të Gjitha",
      mascot_outfit: "Veshje",
      avatar_frame: "Korniza",
      profile_theme: "Tema",
      danmaku_style: "Danmaku",
      sticker_pack: "Ngjitës",
      consumable: "Artikuj të Dobishëm",
    },
    sortOptions: {
      featured: "Të Veçuara",
      price_asc: "Çmim i Ulët",
      price_desc: "Çmim i Lartë",
      rarity: "Rrallësi Kryesore",
    },
    mascotExpressions: {
      happy: "I lumtur",
      excited: "I emocionuar",
      angry: "I zemëruar",
      sad: "I trishtuar",
      love: "Dashuri",
      winking: "Sy i mbyllur",
      surprised: "I habitur",
      scared: "I trembur",
      sleeping: "I përgjumur",
      "thumbs-up": "Nice",
      costume: "Parazgjedhur",
    },
    frameBackdrops: {
      void: "I errët",
      ocean: "Oqean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Ngecje / buffering videoje",
    audioSync: "Audio jashtë sinkronizimit",
    blurry: "Cilësi videoje e paqartë",
    subtitles: "Titra të pasinkronizuara",
    buttons: "Butonat nuk po përgjigjen",
    layout: "Problem i paraqitjes së ekranit",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Ngarkuar: Big Buck Bunny 4K 60fps — Film i Animuar me Burim të Hapur Blender.",
      timeAgo: "16 orë më parë",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Ngarkuar: Test Lëvizjeje të Shpejtë 240 FPS dhe Benchmark Nativ 120 FPS.",
      timeAgo: "5 orë më parë",
    },
    n3: {
      author: "Për Ty",
      title: "Për Ty",
      message: "Aurora Boreale Time-Lapse — Dritat Veriore Qiell i Gjelbër 1080p",
      timeAgo: "35 min më parë",
    },
    n4: {
      author: "Për Ty",
      title: "Për Ty",
      message: "Hyperbubble — Një Sintetizues për Krishtlindje [MV Zyrtare HD]",
      timeAgo: "7 orë më parë",
    },
    n5: {
      author: "Ke marrë 6 pëlqime",
      title: "Ke marrë 6 pëlqime",
      message: "\"Detaji i animacionit 60 FPS është super i mprehtë!\" në Big Buck Bunny 4K",
      timeAgo: "2 orë më parë",
    },
    n6: {
      author: "Sistemi KuroTube",
      title: "Përditësim KuroTube v1.1.7",
      message: "Katalogu i videove 4K dhe 240 FPS dhe mbështetja me shumë dritare tani janë aktive!",
      timeAgo: "4 orë më parë",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "U përgjigj komentit tënd: \"Plotësisht dakord, skena e pyllit të Pranverës është mahnitëse!\"",
      timeAgo: "1 ditë më parë",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Të përmendi në një koment: \"@takokuro shiko këtë demo 240 FPS\"",
      timeAgo: "2 ditë më parë",
    },
    welcome: {
      senderName: "Sistemi KuroTube",
      title: "Mirë se erdhe në KuroTube!",
      message: "Llogaria jote e krijuesit është gati. Eksploro veçoritë e profilit, analitikën dhe ngarko punën tënde më të mirë.",
    },
  },
  simulatedNotifications: {
    justNow: "Tani",
    uploadSintel: "Ngarkuar: Sintel 1080p Rishikim Filmi i Hapur Blender!",
    mentionFractal: "Të përmendi në një koment: \"@takokuro shiko këtë fraktal të ri 4K 50fps!\"",
    premiereWildlife: "Filloi Premiera 4K 60FPS: Dokumentar i Jetës së Egër Botërore",
    likedSynth: "Pëlqeu komentin tënd: \"Tingujt analogë synth të Hyperbubble janë të mrekullueshëm\"",
  },
  relativeTime: {
    justNow: "Tani",
    yesterday: "Dje",
    lastWeek: "Javën e kaluar",
    lastMonth: "Muajin e kaluar",
    today: "Sot",
    secondsAgo: "{count}s më parë",
    minutesAgo: "{count} min më parë",
    hoursAgo: "{count} orë më parë",
    daysAgo: "{count} ditë më parë",
    weeksAgo: "{count} javë më parë",
    monthsAgo: "{count} muaj më parë",
    yearsAgo: "{count} vite më parë",
  },
  notificationDigest: {
    forYou: "Për Ty",
    receivedLikes: "Ke marrë {count} pëlqime",
    dailyDigest: "Përmbledhje Ditore",
    weeklyDigest: "Përmbledhje Javore",
    digestSummary: "Përmbledhje e Përmbledhjes",
    digestSuffix: "Përmbledhje",
    digestCount: "Përmbledhje {cadence}: {count} përditësime",
    updatesFromChannels: "{count} përditësime nga {channels} kanale ({cadence}).",
    noNewUpdates: "Asnjë përditësim i ri për përmbledhjen {cadence} ({period}).",
    uploadedPrefix: "Ngarkuar: ",
    mentionedPrefix: "Të përmendi në një koment: ",
    repliedPrefix: "U përgjigj komentit tënd: ",
    likedPrefix: "Pëlqeu komentin tënd: ",
    premierePrefix: "Filloi Premiera 4K 60FPS: ",
    summaryUpdates: "Ke {count} përditësime në këtë përmbledhje.",
  },
  eqPresets: {
    flat: "I sheshtë",
    anime_ost: "OST Anime",
    anime_vocals: "Vokale Anime",
    voice: "Përforcim Zëri",
    bass_boost: "Përforcim Basi",
    concert: "Koncert",
    night: "Modalitet Nate",
  },
  shortcutActions: {
    play_pause: "Luaj / Ndalo",
    seek_back: "Kërko Prapa",
    seek_forward: "Kërko Përpara",
    mute: "Hesht Audion",
    fullscreen: "Ekran i Plotë",
    theater: "Modalitet Teatri",
    captions: "Titra / Nëntitle",
    danmaku: "Ndërro Danmaku",
    pip: "Foto-në-Foto",
    volume_up: "Rrit Volumin",
    volume_down: "Ul Volumin",
    help: "Shkurtore Tastiere",
  },
  helpCategories: {
    All: "Të Gjitha",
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
    adminBio: "Administrator zyrtar i Platformës KuroTube. Mbikëqyr sigurinë dhe stabilitetin e komunitetit.",
    creatorBio: "Kanal zyrtar Krijuesi KuroTube. Publikim i përmbajtjes cilësore çdo të shtunë!",
    modBio: "Moderator i komunitetit KuroTube.",
    viewerBio: "Fan i zjarrtë anime dhe shikues besnik i KuroTube.",
  },
  demoSeed: {
    deletingProgress: "Po hiqen dokumentet demo në {collection}...",
    deletingMediaProgress: "Po pastrohen skedarët media në Storage /demo/...",
    deletingDone: "U krye! U hoqën {deletedDocs} dokumente dhe {deletedFiles} skedarë /demo/.",
    chapterIntro: "Hapje dhe Hyrje",
    chapterMain: "Skenë Kryesore",
    chapterOutro: "Përmbledhje dhe Mbyllje",
    danmakuSmooth: "Transmetimi nativ {quality} • {fps} FPS është super i lëmuar!",
    danmakuSync: "Audio dhe pamjet janë në sinkron perfekt!",
    pinnedComment: "Transmetim zyrtar me licencë të hapur {quality} ({fps} FPS) — luhet pa probleme menjëherë!",
    demoGenerationAborted: "Gjenerimi i të dhënave demo u anulua.",
    preparingUsers: "Po përgatitet llogaria demo e shikuesit {index}/{total}: {name}",
    preparingChannels: "Po përgatitet kanali demo {index}/{total}: {name}",
    preparingVideos: "Po përgatitet video {index}/{total}: {title}...",
    preparingShorts: "Po përgatitet Short {index}/{total}: {title}...",
    preparingBanners: "Po përgatiten banerët e veçuar dhe lista demo...",
    fillDone: "U krye! {videos} video 16:9 me burim të hapur dhe {shorts} Shorts janë gati për t'u parë.",
    playlistTitle: "Koleksion Video pa të Drejta Autoriale: 4K 60fps, 240fps dhe Animacion",
    playlistDesc: "Listë e kuruar me filma të hapur Blender 4K, benchmarke lëvizjeje 240 FPS, MV CC-BY dhe eksplorime natyre.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — Film i Hapur CC-BY",
      b1Subtitle: "Shiko animacionin 3D të Fondacionit Blender në Ultra HD 4K 60 FPS ose 360p që kursen të dhëna.",
      b2Title: "Zona e Muzikës: MV Synth Hyperbubble dhe Performanca CC-BY",
      b2Subtitle: "Shijo video muzikore zyrtare Creative Commons me sintetizues analogë me audio të qartë.",
      b3Title: "Laboratori i Lëvizjes 240 FPS dhe Peizazhe Botërore 4K",
      b3Subtitle: "Testo luajtësin me transmetime native 240 FPS, fraktale 4K 50 FPS dhe Aurora Boreale Full HD.",
    },
  },
  demoVtt: {
    welcome: "Mirë se erdhe në KuroTube: {title}",
    opening: "Sekuencë hapëse me kadrim vizual të mprehtë dhe audio të balancuar.",
    mainScene: "Prezantimi i skenës kryesore të sinkronizuar me saktësi me luajtjen.",
    motionClarity: "Vini re qartësinë e lëvizjes, gradimin e ngjyrave dhe tranzicionet e lëmuara të skenave.",
    adaptivePlayback: "Luajtja adaptive mban titrat fort të rreshtuara me çdo vulë kohore.",
    switchTracks: "Ndërro mes gjurmëve Demo ose përkthimeve AI në çdo kohë nga menyja e titrave.",
    closing: "Po afrohemi te segmenti përmbyllës dhe momentet përmbledhëse.",
    thanks: "Faleminderit që pate {title} në KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "Ekspedita e një eksploruesi oqeani kibernetik përmes rrënojave të kullave të fundosura për të rikuperuar fragmente të humbura të kujtesës botërore.",
    serSakuraSynopsis: "Një serial anime muzikor rreth një duoje producentësh synth elektronikë që përziejnë melodi tradicionale me ritme moderne.",
    ssnAzure1Synopsis: "Fillimi i zbritjes në zonën e parë të abisit.",
    ssnAzure2Synopsis: "Ballafaqim te bërthama e kullës në thellësi 8,000 metra.",
    epAz101Title: "Porta e Oqeanit Blu",
    epAz101Synopsis: "Kuro zhbllokon kullën e parë të oqeanit dhe zbulon një sinjal vokal misterioz.",
    epAz102Title: "Jehona në Korridorin e Qelqit",
    epAz102Synopsis: "Takimi i parë me rojen e korridorit nënujor.",
    epAz201Title: "Zgjimi i Reaktorit Neon",
    epAz201Synopsis: "Hyrje në sezonin e dytë me një sistem të ri navigimi dhe sfida binjake.",
    epSk101Title: "Nota e Parë në Shibuya",
    epSk101Synopsis: "Performancë debutuese në skenë çatie në muzg.",
    relAzEp3Title: "Simfonia e Rrymës së Thellë",
    relSkEp2Title: "Rezonancë Nate Pranverore",
    relAzEp4Title: "Dritë në Fund të Hendekut",
    reqJaNote: "Nevojiten titra të plota japoneze me kohën e dialogut hapës.",
    reqIdNote: "Dublim me zë indonezisht për narrimin e lore-t të episodit 2.",
    ievDecisionTitle: "Udhëkryq i Kullës Azure",
    ievDecisionPrompt: "Zgjidh rrugën e zhytjes për skenën tjetër:",
    ievChoiceCorridor: "Hyr në Korridorin e Qelqit (0:14)",
    ievChoiceReactor: "Zhytu në Reaktorin Neon (0:02)",
    ievQuizTitle: "Kuiz i Lore-t të Oqeanit",
    ievQuizPrompt: "Cili është burimi kryesor i energjisë brenda Kullës së Thellë Azure?",
    ievQuizExplanation: "Bërthama Blu e Rezonancës mban stabilitetin e presionit të detit të thellë.",
    ievQuizChoiceA: "Bërthama Blu e Rezonancës",
    ievQuizChoiceB: "Kristal Vullkanik i Kuq",
    ievQuizChoiceC: "Turbinë Reje Jugore",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Prapaskena e Episodit 02 \"Udhëtimi i Dritës Yjore\": ngjyrosja e qiellit në perëndim dhe ndriçimi neoni me shkëlqim tani kanë hyrë në kompozimin final. Faleminderit të gjithëve për durimin tuaj!",
      createdAt: "2h më parë",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Gradientët e ndriçimit duken kaq të gjallë! S'mund të pres publikimin.",
          time: "1h më parë",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "A do të ketë edhe një analizë prapaskene nga ekipi i kompozimit?",
          time: "42m më parë",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Na ndihmoni të zgjedhim specialin e fundit të muajit në KuroTube! Opsioni fitues do të hyjë direkt në prodhim me ekipin e studios javën e ardhshme.",
      createdAt: "1d më parë",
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
          author: "KaitoBeats",
          text: "Votova për MV Remix Akustik! E kam pasur origjinalin në përsëritje.",
          time: "18h më parë",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Partitura e sfondit dhe arkivi i temës hapëse për \"Ëndrra Neo Tokio\" tani është i disponueshëm në cilësi audio master direkt brenda listave të kanalit.",
      createdAt: "4d më parë",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Mastering i basit dhe pads ambient tingëllojnë kristal të qartë në kufje.",
          time: "3d më parë",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Kaluam 1,000 ndjekës së bashku me komunitetin! Çdo koment, pjesë feedback-u dhe shfaqje mbështetjeje nxit përkushtimin tonë ndaj cilësisë së animacionit të pavarur.",
      createdAt: "1w më parë",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Urime për arritjen! Vazhdoni të krijoni për komunitetin e animacionit.",
          time: "5d më parë",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Po përgatisim mbështetje të re titrash shumëgjuhëshe për arkivin tonë të episodeve klasike. Lini çdo kërkesë gjuhe ose korrigjim fjalori që dëshironi të shtohet më poshtë.",
      createdAt: "2w më parë",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Titrat e dyfishta indonezisht dhe japonisht do të ishin super të dobishme për studim!",
          time: "1w më parë",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["E diel", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Die", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Janar",
      "Shkurt",
      "Mars",
      "Prill",
      "Maj",
      "Qershor",
      "Korrik",
      "Gusht",
      "Shtator",
      "Tetor",
      "Nëntor",
      "Dhjetor",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ kjo gudulis! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro të do! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Faleminderit që më përkëdhele! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "I lumtur! (≧▽≦)♡",
      sad: "I trishtuar... (╥﹏╥)",
      scared: "I trembur! (⊙д⊙)",
      angry: "I zemëruar! (ง •̀_•́)ง",
      jealous: "Xheloz! (¬_¬')",
      love: "Plot dashuri! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super i emocionuar! ヽ(>∀<☆)ノ",
      winking: "Sy i mbyllur! (｡•̀ᴗ-)✧",
      thinking: "Duke menduar për anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Pa Efekt", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Mirë se erdhe, {username}",
  videosAvailable: "{count} video të disponueshme",
  downloadedFile: "Shkarkuar {fileName}",
  externalLinkWarning: "Po largohesh nga {brand} për një faqe të palës së tretë. Sigurohu që i beson këtij domeni para se të fusësh informacion personal ose fjalëkalime.",
  channelNoVideosInCategory: "Nuk u gjetën video në \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Parë {yearsAgo} vit më parë",
  memoriesWatchedYearsAgoOther: "{channelName} • Parë {yearsAgo} vite më parë",
  memoriesYearsAgoGroupOne: "{yearsAgo} Vit Më Parë ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Vite Më Parë ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Vit Më Parë • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Vite Më Parë • {year}",
  memoriesItemCountOne: "{count} kujtim",
  memoriesItemCountOther: "{count} kujtime",
  wantTo: "Dëshiron të {resolvedAction}?",
  stepOf3AccountPersonalization: "Hapi {step} nga 3: Personalizimi i Llogarisë",
  copiedToClipboard: "{label} u kopjua në clipboard",
  views: "{formattedViews} shikime",
  followers: "{formattedSubs} ndjekës",
  posts: "Postimet e {channelTitle}",
  postsBy: "Postime nga {channelTitle}",
  voted: "Votuar: {label}",
  inviteCodeCopied: "Kodi i ftesës {inviteCode} u kopjua!",
  approved: "{displayName} u miratua.",
  roleChangedTo: "Roli u ndryshua në {nextRole}.",
  feedUrlCopied: "Lidhja e furnizimit {format} u kopjua",
  xmlFileDownloaded: "Skedari XML {format} u shkarkua",
  subscribeRssOrAtomFor: "Abonohu RSS ose Atom për {targetTitle}",
  rssAtomFeed: "Furnizim RSS dhe Atom {targetTitle}",
  totalPublicItems: "Artikuj publikë gjithsej: {totalItems}",
  xmlPreview: "Parapamje XML ({format})",
  downloadXml: "Shkarko .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Import OPML: +{subscribedCount} u ndoqën, {duplicateCount} dublikatë, {failedCount} dështuan",
  xxeAntiSsrfValidationActiveMax: "Validimi XXE dhe anti-SSRF aktiv • Maks {value1} skica për import",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} skica shtesë e kaluan kufirin {maxLimit} dhe u anashkaluan.",
  confirmImportChannels: "Konfirmo Importin ({readyCount} Kanale)",
  importResultSucceededDuplicateFailed: "Rezultati i Importit: {subscribedCount} sukses • {duplicateCount} dublikatë • {failedCount} dështuan",
  retryFailedItems: "Provo Përsëri {retryableFailedItemsCount} Artikuj të Dështuar",
  guides: "{helpTopicsCount} Udhëzues",
  searchFromHelpGuidesEG: "Kërko nga {helpTopicsCount} udhëzues ndihme (p.sh. 4K, titra, llogari, shkarkim)...",
  tryChangingYourSearchKeywordOr: "Provo të ndryshosh fjalën kyçe të kërkimit ose zgjidh një kategori tjetër nga {helpTopicsCount} temat e disponueshme.",
  showAll: "Shfaq të Gjitha ({helpTopicsCount})",
  steps: "{stepsCount} hapa",
  loadMoreRemaining: "Ngarko Më Shumë ({visibleCount} të mbetura)",
  kidsProfileCreated: "Profili i fëmijëve \"{kidsName}\" u krijua!",
  uploading: "Po ngarkohet {bannerProgress}%",
  links: "{linksCount} lidhje",
  swappedWith: "U ndërrua \"{keyName}\" me \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shkurtorja u përditësua në \"{keyName}\"",
  lowContrast1451: "Kontrast i ulët ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Rezultati i Sigurisë: {score}/100",
  activeSessions: "Sesione Aktive ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Mund ta ndryshosh pseudonimin tënd përsëri pas {cooldownDaysLeft} ditësh.",
  cooldownNoteD: "Shënim pushimi: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Të ruhet data e lindjes si \"{value1}\"?",
  avgMinDaily: "Mes. {avgMinutes} min në ditë",
  everyMin: "Çdo {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Merr të gjitha njoftimet e tua si përmbledhje ditore në {value1}. Prek për të personalizuar kohën e dërgesës.",
  silenceNotificationsDuringTapToCustomize: "Hesht njoftimet gjatë {value1} – {value2}. Prek për të personalizuar kohën.",
  currentBrowserPermission: "Leja Aktuale e Shfletuesit: {notifPerm}",
  browserNotificationPermission: "Leja e njoftimeve të shfletuesit: {res}",
  cleared: "U pastrua {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Kjo pastron miniaturat e përkohshme, cache-in e kërkimit dhe cache-t e ekzekutimit (~{value1}). Shkarkimet e tua offline të ruajtura dhe hyrja në llogari mbeten të paprekura.",
  effectiveCapP: "Kufi efektiv: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Të hiqen {count} video të shkarkuara ({value2}) nga kjo pajisje? Faqeshënuesit online dhe listat e luajtjes mbeten të paprekura.",
  feedbackReceivedRefThankYouFor: "Feedback-u u mor (Ref: {feedbackSubmittedRef}). Faleminderit që ndihmon në përmirësimin e KuroTube!",
  updated: "Përditësuar {name}",
  muted: "{authorName} u hesht.",
  blocked: "{authorName} u bllokua.",
  postIn: "Posto në {circleName}",
  imageAttachments9: "Bashkëngjitje Imazhesh ({totalImages}/9)",
  pollOptions5: "Opsione Sondazhi ({pollOptionsCount}/5)",
  option: "Opsioni {value1}",
  attachScene: "Bashkëngjit skenën {value1}",
  scene: "Skena {value1}",
  startAt: "Fillo në {formattedTs}",
  experimentStatusUpdated: "Statusi i eksperimentit u përditësua ({action}).",
  passedWithNoCriticalIssuesWarning: "Kaloi pa probleme kritike ({warning} paralajmërim(e))",
  aspectResolutionContrastHeuristicsOverlapCps: "Heuristika aspekt/rezolucion/kontrast + mbivendosje dhe kufi {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Kontributi \"{label}\" u miratua dhe u shtua si gjurmë zyrtare! (+50 EXP për {contributorName})",
  xRayCardApprovedPublished: "Karta X-Ray \"{title}\" u miratua dhe u publikua.",
  editDetails: "Modifiko detajet {title}",
  play: "Luaj {title}",
  searchLanguagesEnglishIndonesian: "Kërko {WORLD_LANGUAGESCount}+ gjuhë (Anglisht, Indonezisht, 日本語, العربية...)",
  close: "Mbyll {title}",
  videos: "{value1} video",
  originalVideoLanguageLanguages: "Gjuha Origjinale e Videos ({WORLD_LANGUAGESCount}+ Gjuhë)",
  lyrics: "Tekste ({value1})",
  dubbing: "Dublim {value1}",
  version: "Version {value1}",
  supports1UpToGlobalLanguages: "Mbështet >1 deri në {WORLD_LANGUAGESCount}+ gjuhë globale",
  lyrics_2: "Tekste ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ gjuhë",
  captionValidationCuesMaxChSec: "Validimi i Titrave: {cuesCount} shenja • Maks {maxCps} karaktere/sek",
  orAutoGenerateAiSubtitlesIn: "Ose gjenero automatikisht Titra AI në ndonjë nga {WORLD_LANGUAGESCount}+ gjuhët:",
  generateAiSubtitles: "Gjenero Titra AI ({value1})",
  lines: "{linesCount} rreshta",
  previewS: "Parapamje në {value1}s",
  tipUploadRepeatedlyToAddUp: "Këshillë: Ngarko në mënyrë të përsëritur për të shtuar deri në {WORLD_LANGUAGESCount}+ gjuhë, ose zgjidh disa skedarë njëherësh (sufikse si ",
  tipAddVideoVersionsInUp: "Këshillë: Shto versione videoje në deri në {WORLD_LANGUAGESCount}+ gjuhë ose ngarko disa skedarë njëherësh.",
  attachedTracks: "Gjurmë të Bashkëngjitura ({tracksCount})",
  deleteTrack: "Fshi gjurmën {label}",
  uploadThumbnailsForUpToViewer: "Ngarko miniatura për deri në {WORLD_LANGUAGESCount}+ gjuhë shikuesish (Opsionale)",
  uploadYourOwnCustomThumbnailImages: "Ngarko imazhet e tua të personalizuara të miniaturave për gjuhë (deri në {WORLD_LANGUAGESCount}+ gjuhë globale). Miniaturat në furnizim dhe luajtës përputhen automatikisht me gjuhën e aplikacionit ose pajisjes së shikuesit.",
  addLanguageThumbnailAttached: "Shto Miniaturë Gjuhe ({entriesCount} të bashkëngjitura)",
  replaceThumbnailImage: "Zëvendëso Imazhin e Miniaturës ({selectedLang})",
  thumbnailTranslations: "Përkthime Miniaturash ({entriesCount})",
  replaceImage: "Zëvendëso imazhin {langCode}",
  deleteThumbnailTranslation: "Fshi përkthimin e miniaturës {langCode}",
  noActiveWebhookIsSubscribedTo: "Asnjë webhook aktiv nuk është abonuar në {eventType}.",
  webhookSDelivered: "{delivered} webhook(e) u dorëzuan.",
  uploading_2: "Po ngarkohet {value1}%...",
  isLiveNow: "{hostName} është live tani!",
  visibilityUpdatedForVideos: "Dukshmëria u përditësua për {selectedIdsCount} video",
  zoneUpdatedForVideos: "Zona u përditësua për {selectedIdsCount} video",
  videosDeleted: "{selectedIdsCount} video u fshinë",
  select: "Zgjidh {title}",
  deleteText: "Fshi {title}",
  commentsOnYourVideos: "Komente në Videot e Tua ({commentsCount})",
  danmakuOnYourVideos: "Danmaku në Videot e Tua ({danmakuListCount})",
  yourPlaylists: "Listat e Tua të Luajtjes ({playlistsCount})",
  deletePlaylist: "Fshi listën e luajtjes {title}",
  communityPosts: "Postimet e Komunitetit ({postsCount})",
  seriesCreated: "Seria \"{title}\" u krijua!",
  seasonAdded: "Sezoni {nextNum} u shtua!",
  seasonTitle: "Titulli i Sezonit {value1}",
  remixFrom: "Remix nga {value1}{title}{value3}",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Shpejtësia {speedMultiplier}x",
  remixOf: "Remix i {title}",
  shortsDurationSeconds15To180: "Kohëzgjatja e Shorts {durationLimitSec} sekonda (15 deri në 180 sekonda)",
  uploadIsReadyToEditDetails: "Ngarkimi \"{title}\" është gati për të redaktuar detajet",
  uploadSPausedTapResumeTo: "{interruptedCount} ngarkim(e) u ndalën. Prek Vazhdo për të vazhduar copëzat e ruajtura.",
  languageThumbnailReadyToSave: "Miniatura e gjuhës ({langCode}) gati për ruajtje",
  languageThumbnailsReadyToSave: "{addedCount} miniatura gjuhësore gati për ruajtje",
  thumbnailTranslationRemoved: "Përkthimi i miniaturës ({langCode}) u hoq",
  playlistCreated: "Lista e luajtjes \"{title}\" u krijua",
  trackAdded: "U shtua pista {type} \"{label}\" ",
  lyricsTrackSaved: "Pista e tekstit \"{label}\" u ruajt!",
  audioDescription: "Përshkrimi Audio {langDisplay}",
  signLanguage: "Gjuha e Shenjave {langDisplay}",
  multiLanguageTracksAdded: "U shtuan {createdListCount} pista {type} shumëgjuhëshe",
  aiSubtitlesGenerated: "Titrat AI ({label}) u gjeneruan",
  more: "{value1} (+{value2} më shumë)",
  tags: "Etiketat ({parsedTagCount})",
  mentioning: "Duke përmendur {value1}",
  sponsoredBy: "Sponsorizuar nga {paidPromotionBrand}",
  multiLanguage: "Shumëgjuhëshe ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} titra ({value2})",
  tracks: "{audioTracksListCount} pista ({value2})",
  videos_2: "{videoTracksListCount} video ({value2})",
  languages_2: "{localizedLangCodesCount} gjuhë ({value2})",
  chapters: "{chaptersCount} kapituj • {title}",
  cardsEndScreens: "{videoCardsCount} karta • {endScreensCount} ekrane fundi",
  criticalIssuesBlockingPublish: "{criticalCount} probleme kritike që bllokojnë publikimin",
  warnings: "{warningCount} paralajmërime {value2}",
  cardPublishedToXRay: "Karta \"{title}\" u publikua në X-Ray!",
  endSecondsMaxS: "Fundi (sekonda, max {value1}s)",
  activeChapters: "Kapituj Aktivë ({mergedChaptersCount})",
  communitySuggestions: "Sugjerime të Komunitetit ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Lista e luajtjes \"{title}\" u krijua & video u ruajt!",
  scanWithAPhoneCameraTo: "Skano me kamerën e telefonit për të hapur videon direkt{value1}.",
  sendReaction: "Dërgo reagimin {label}",
  capacityParticipantsMinToTalk: "Kapaciteti {previewCount}/{VOICE_ROOM_MAX_PEERS} pjesëmarrës (min {VOICE_ROOM_MIN_PEERS} për të folur)",
  microphone: "Mikrofoni {value1}",
  waitingForOtherParticipantsToJoin: "Duke pritur që pjesëmarrësit e tjerë të bashkohen (min {VOICE_ROOM_MIN_PEERS} pjesëmarrës për thirrje aktive).",
  doneDemoVideosShortsCreated: "U krye! U krijuan {createdVideos} video demo & {createdShorts} Shorts.",
  demoDocsFilesDeleted: "U fshinë {deletedDocs} dokumente demo & {deletedFiles} skedarë.",
  feedbackStatusUpdatedTo: "Statusi i komenteve u përditësua në \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" u publikua!",
  olderDemoVideosDetectedPress: "U zbuluan {demoStatus} video demo më të vjetra. Shtyp ",
  filterShopItems: "Filtro {gShopItemsCount} artikuj dyqani...",
  unfollowed: "Nuk ndjek më {channelTitleText}",
  following: "Duke ndjekur {channelTitleText}",
  playing: "Duke luajtur: {title}",
  playingShort: "Duke luajtur Short: {title}",
  videoDownloadedPToOfflineLibrary: "Video u shkarkua ({effectivePx}p) në bibliotekën Offline!",
  membersOwner: "{membersCount} anëtarë • #{topicTag} • Pronari: {ownerName}",
  shareAPostIn: "Ndaj një postim në {name}...",
  writeAMessageSlowModeS: "Shkruaj një mesazh (modaliteti i ngadaltë {slowModeSec}s)...",
  roomCreated: "Dhoma #{name} u krijua!",
  circleCreated: "Rrethi \"{name}\" u krijua!",
  membersPosts: "{membersCount} anëtarë • {postsCount} postime • #{topicTag}",
  likeClip: "Pëlqe klipin {title}",
  shareClip: "Ndaj klipin {title}",
  deleteClip: "Fshi klipin {title}",
  removedFromOfflineStorage: "\"{title}\" u hoq nga ruajtja offline",
  playingAllOfflineVideosVideos: "Duke luajtur të gjitha videot offline ({filteredVideosCount} video)",
  offlineSuggestionsMatchingYourQualityPreference: "Sugjerime offline që përputhen me preferencën tënde të cilësisë ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Të gjitha {videosCount} videot offline ({totalUsedFormatted}) do të hiqen nga ruajtja lokale në këtë pajisje.",
  noTopicsMatchedTryAnotherKeyword: "Asnjë temë nuk përputhet me \"{searchQuery}\". Provo një fjalë kyçe tjetër, shfleto të gjitha udhëzuesit, ose përdor formularin e kontaktit më poshtë.",
  browseAllTopics: "Shfleto Të Gjitha Temat ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Shfleto Të Gjithë {helpTopicsCount} Udhëzuesit e Ndihmës së KuroTube",
  exploreFullscreenDirectoryWithCategoryFilters: "Eksploro drejtorinë me ekran të plotë me {helpCategoriesCount} filtra kategorish dhe kërkim të menjëhershëm",
  reportSavedRefThankYou: "Raporti u ruajt (Ref: {submittedTicketRef}). Faleminderit!",
  guideSteps: "{stepsCount} hapa udhëzuesi",
  step: "Hapi {step}: {title}",
  relatedTopicsIn: "Tema të Ngjashme në {value1}",
  noNonDemoActivityHistoryYet: "Ende nuk ka histori aktiviteti jo-demo në {year}. Shiko video origjinale të ngarkuara, krijo klipe, ose ruaj shënime për të mbushur automatikisht KuroWrapped-in tënd.",
  versionUpdated: "Versioni {value1} · U përditësua {value2}",
  memoriesFromPastYearS: "{totalItems} kujtime nga {groupsCount} vit(et) e kaluar(a)",
  noMemoriesForYet: "Ende nuk ka kujtime për {monthDayLabel}",
  noMemoriesInThisCategoryFor: "Nuk ka kujtime në këtë kategori për {monthDayLabel}.",
  memoryCardPreview: "Parapamja e Kartës së Kujtimeve {year}",
  blocked_2: "{name} u bllokua.",
  notificationsFromMuted: "Njoftimet nga \"{author}\" u heshtën",
  channelRuleForUpdated: "Rregulli i kanalit për {author} u përditësua.",
  noNotificationsFoundFor: "Nuk u gjetën njoftime për \"{searchKeyword}\".",
  muteNotifications: "Hesht njoftimet e {author}",
  hiddenVideos: "Video të Fshehura ({vaultVideoIdsCount})",
  hiddenPlaylists: "Lista Luajtjeje të Fshehura ({vaultPlaylistIdsCount})",
  backTo: "Kthehu te {backLabel}",
  duetFrom: "Duet nga {originalChannelName}",
  comments: "Komente ({commentsCount})",
  maximumSourceResolution: "Rezolucioni maksimal i burimit ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Zgjidh video për {label}",
  pause: "Ndalo {label}",
  unmute: "Hiq heshtjen {label}",
  speed: "Shpejtësia {label}",
  mascotAnimation: "Animacioni i Maskotës {value1}",
  expressionSelected: "Shprehja u zgjodh: {expr}",
  postsDiscussingThisTopic: "{postsCount} postime që diskutojnë këtë temë",
  noPostsYetFor: "Ende nuk ka postime për #{cleanTag}",
  beTheFirstToStartA: "Ji i pari që fillon një diskutim me #{cleanTag}.",
  limitM: "Kufiri {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Kufiri ditor prej {dailyLimitMinutes} minutash u arrit sot. Merr parasysh të bësh një pushim të shkurtër.",
  gentleReminderAfterExceedingDailyDuration: "Kujtesë e butë pas tejkalimit të kohëzgjatjes ditore ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kujtesa e Pushimit Kuro ({breakIntervalMinutes} min)",
  switchedTo: "U kalua te @{username} ({role})",
  role: "Roli @{username} -> {newRole}",
  deleteDocument: "Të fshihet dokumenti {path}?",
  collectionIsEmpty: "Koleksioni \"{activeCollection}\" është bosh.",
  inbox: "Kutia Hyrese ({emailsCount})",
  invalidTimestampOnLine: "Vula kohore e pavlefshme në rreshtin \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} rreshta tejkalojnë pragun e shpejtësisë së leximit prej {maxCpsThreshold} karakteresh/sek (max {maxCps} karaktere/sek).",
  aRequestForThisVideoAlready: "Një kërkesë {type} ({cleanLang}) për këtë video ekziston tashmë në tabelë.",
  thisRequestIsCurrentlyBeingWorked: "Kjo kërkesë po trajtohet aktualisht nga {value1}.",
  requestTimedOutAfterMs: "Kërkesa skadoi pas {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Kufiri i përpjekjeve ({maxAttempts}/{maxAttempts2}) u arrit — dërgesa u zhvendos në statusin Dead Letter.",
  requiresAtLeastLevelToUnlock: "Kërkon të paktën Nivelin {minLevel} për të zhbllokuar këtë artikull.",
  accountTemporarilyLockedDueToToo: "Llogaria u bllokua përkohësisht për shkak të shumë përpjekjeve të dështuara. Provo përsëri pas {remainingMinutes} minutash.",
  tooManyFailedAttemptsAccountLocked: "Shumë përpjekje të dështuara. Llogaria u bllokua për {LOCKOUT_MINUTES} minuta.",
  incorrectPasswordRemainingAttempts: "Fjalëkalim i pasaktë. Përpjekje të mbetura: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Emri i përdoruesit @{username} është tashmë i zënë. Zgjidh një emër tjetër përdoruesi.",
  emailIsAlreadyRegisteredPleaseSign: "Email {email} është tashmë i regjistruar. Hyr ose përdor një email tjetër.",
  usernameIsAlreadyTaken: "Emri i përdoruesit @{cleanUsername} është tashmë i zënë.",
  securityPolicyAccessDeniedOn: "[Politika e Sigurisë] Qasja u mohua në {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Madhësia e dokumentit ({value1} KB) tejkalon kufirin prej {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "Roli '{currentRole}' nuk ka leje për veprimin '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Verifikimi TOTP u bllokua përkohësisht ({mins} min). Përdor një Passkey ose Kod Rikuperimi.",
  kurotubeReleaseScheduleForEpisode: "Orari i publikimit në KuroTube për {seriesTitle} Episodi {episodeNumber}",
  repostedSPost: "Ripostoi postimin e @{authorName}",
  officialCommunityForFans: "Komuniteti zyrtar për fansat e {cleanName}.",
  youAreMutedInThisCircle: "Je i heshtur në këtë Rreth ({mins} min të mbetura).",
  messageContainsABlockedWordIn: "Mesazhi përmban një fjalë të bllokuar në këtë Rreth ({value1}).",
  slowModeEnabledSWaitS: "Modaliteti i ngadaltë është aktiv ({slowModeSec}s). Prit edhe {waitSec}s.",
  yourAppealWasApproved: "Ankesa jote u miratua ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Llogaria jote është aktualisht e pezulluar ({value1}). Dërgo një ankesë në skedën Ankesa.",
  pleaseSelectAValidFile: "Zgjidh një skedar të vlefshëm {value1}.",
  invalidTimezone: "Zona kohore e pavlefshme: {timezone}",
  uploadedBy: "{cleanTitle} — Ngarkuar nga {title}.",
  commentExceedsTheLevelCharacterLimit: "Komenti tejkalon kufirin e karaktereve të Nivelit {realLevel} ({cleanCount}/{maxChars} karaktere). Rrit Nivelin tënd EXP për komente më të gjata.",
  multiPartSeriesParts: "Seri Shumëpjesëshe ({partDocsCount} Pjesë)",
  endTimeSExceedsVideoDuration: "Koha e fundit ({value1}s) tejkalon kohëzgjatjen e videos ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Intervali kohor mbivendoset me {overlappingCount} kartë(a) të tjera ({value2}).",
  viewAllDetails: "Shiko të gjitha {totalCount} detajet",
  playingAllVideos: "Duke luajtur të gjitha ({displayedVideosCount} video)",
  videoDownloadedPToOfflineCollection: "Video u shkarkua ({effectivePx}p) në koleksionin Offline!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} orë",
  mAgo: "{mins}m më parë",
  hAgo: "{hrs}h më parë",
  dAgo: "{days}d më parë",
  wAgo: "{weeks}j më parë",
  moAgo: "{months}muaj më parë",
  helloEveryoneWelcomeToTheOfficial: "Përshëndetje të gjithëve! Mirë se vini në hapësirën zyrtare të komunitetit {channelTitle}. Ndani idetë tuaja për episodet ose temat tuaja të preferuara këtu!",
  seekS: "Kërko -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Të Zhbllokuara",
  all: "Të Gjitha ({achievementsCount})",
  unlocked_2: "Të Zhbllokuara ({unlockedCount})",
  unlockedOn: "U zhbllokua më {unlockedDateText}",
  pinToProfileShowcase3: "Fikso në Vitrinën e Profilit ({showcasedIdsCount}/3)",
  day: "DITA {day}",
  d: "D{day}",
  claimDayReward: "Merr Shpërblimin e Ditës {activeDayNumber}",
  lvDanmaku: "Nv.{level} Danmaku!",
  previewColor: "Parapamja e ngjyrës {hex}",
  missions: "{filteredMissionsCount} Misione",
  switchedTo_2: "U kalua te {displayName}!",
  switchedToProfile: "U kalua te profili: {value1}",
  profilesInThisAccount: "Profilet në Këtë Llogari ({displayName})",
  kuroRecommends: "Kuro rekomandon: \"{title}\"!",
  kuroMood: "Humori i Kuro: {next}",
  activeWatchSessionM: "Sesioni aktiv i shikimit: {value1}m",
  pet: "Kafshë ({petCount})",
  levelExp: "Niveli {level} EXP",
  enterPinForToUnlock: "Fut PIN-in për {displayName} për të zhbllokuar",
  sLoopReadyToSave: "Lak {durationSec}s ({extension}) gati për ruajtje!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Duke regjistruar Lakun... {value1}%",
  recordSLoop: "Regjistro Lak {loopDuration}s",
  save: "Ruaj {extension}",
  sClipIsReadyToShare: "Klipi {spanSec}s ({value2} - {value3}) është gati për ndarje!",
  imageAttached: "Imazhi {extBadge} u Bashkëngjit",
  revealAll: "Zbulo Të Gjitha ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Kapsula Kohore të Planifikuara ({timeCapsulesCount})",
  totalReplies: "Gjithsej {totalReplyCount} Përgjigje",
  contributionSubmittedForCreatorReview: "Kontributi {trackType} ({language}) u dërgua për shqyrtim nga krijuesi!",
  votedFor: "Votove për \"{title}\" ",
  playReel: "Luaj Reel ({playableClipsCount})",
  clipByLikes: "Klip nga {creatorName} • {value2} pëlqime",
  step_2: "Hapi {value1}",
  switchedToInstrumentalTrack: "U kalua te pista instrumentale: {label}",
  totalEpisodes: "Gjithsej {episodesCount} episode",
  bookmarkLabelAt: "Etiketa e faqeshënuesit te {value1}",
  selectColor: "Zgjidh ngjyrën {hex}",
  writeMarkdownNoteAtBoldCode: "Shkruaj shënim Markdown te {value1}... (**bold**, `code`, - list)",
  qrCodeFor: "Kodi QR për {title}",
  by: "nga {creatorName}",
  showingInfoAt: "Duke treguar info te {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} karta info në këtë video",
  all_2: "Të Gjitha ({publishedCardsCount})",
  kFollowers: "{value1}K ndjekës",
  resume: "Vazhdo {resumeLabel}",
  watched: "{progressPct}% u shikua",
  importCompletePlaylistsChannels: "Importi u krye: +{importedPlaylists} lista luajtjeje, +{res} kanale",
  playlistCreated_2: "Lista e luajtjes \"{clean}\" u krijua!",
  releases: "{dayItemsCount} Publikime • {value2}",
  noScheduledEpisodesFor: "Nuk ka episode të planifikuara për {value1}.",
  frameOwnedBonusCoins: " (Korniza në pronësi: +{value1} Monedha bonus)",
  dayCheckInCoinsExp: "Check-In i Ditës {streakDays}! +{rewardCoins} Monedha, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Misioni u mor! +{rewardCoins} Monedha & +{rewardExp} EXP",
  showcaseUpdated3: "Vitrina u përditësua ({nextCount}/3)",
  searchResults: "Rezultatet e kërkimit: \"{query}\" ",
  resultsFoundAcrossTitleDescriptionTags: "U gjetën {totalCount} rezultate (në titull, përshkrim, etiketa dhe emrin e kanalit)",
  rated10: "Vlerësuar {score}/10!",
  watchEp: "Shiko Ep {episodeNumber}",
  yourCurrentRating10: "Vlerësimi yt aktual: {score}/10",
  purchasedWithVirtualCoins: "U ble \"{name}\" me Monedha Virtuale!",
  activated: "U aktivizua \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Koleksioni: {size} / {all} artikuj",
  streakShieldXArmed: "Mburoja e Serisë: {freezeReserveCount}x e Armatosur",
  activeX: "Aktive x{consumableQty}",
  armedX: "E Armatosur x{consumableQty}",
  buyMoreX: "Bli Më Shumë ({consumableQty}x)",
  loadMoreRemaining_2: "Ngarko Më Shumë ({displayedItemsCount} të mbetura)",
  sentStickerX: "U dërgua afishja \"{selectedLabel}\" ({value2}x)",
  ownedX: "Në pronësi: {itemQty}x",
  active: "Aktive ({badgeTag})",
  useX: "Përdor ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Ke shikuar {value1} minuta Shorts sot (kufiri: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Të dhënat mobile aktive · Kufizuar në {maxResolutionPx}p",
  intervalDEf: "Intervali {value1}d • EF {value2}",
  mViews: "{val}M shikime",
  kViews: "{val}K shikime",
  views_2: "{n} shikime",
  following_2: "Duke ndjekur {title}!",
  unfollowed_2: "Nuk ndjek më {title}",
  manage: "Menaxho {title}",
  dailyLimitOfMinReachedMin: "Kufiri ditor prej {dailyLimitMinutes} min u arrit ({todayMinutes} min sot). Merr parasysh të bësh një pushim të shkurtër.",
  playbackPreferencesRememberedFor: "Preferencat e luajtjes u mbajtën mend për {channelName}",
  remotePlaybackReadyTapBelowTo: "Luajtja në Distancë gati ({value1}). Prek më poshtë për të zgjedhur një ekran destinacioni.",
  savedOffline: "U ruajt offline ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Danmaku Spoiler të fshehura • Trego",
  fastReadCps: "Lexim i shpejtë • {cueCps} cps",
  skipped: "U kapërcye {label}",
  resumedFrom: "U vazhdua nga {value1}",
  sleepTimerSetForMin: "Kohëmatësi i gjumit u vendos për {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profili u ruajt; EQ Web Audio aktiv në transmetimet lokale)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Titrat: {value1}",
  aiSubtitles: "Titrat AI: {code}",
  pathMap: "Harta e rrugës ({stepsCount})",
  sendDanmuAt: "Dërgo danmu në {value1}...",
  blocked_3: "{authorName} u bllokua",
  muted_2: "{authorName} u hesht",
  clippedByFromOriginalVideo: "u shkëput nga {creatorName} nga videoja origjinale",
  following_3: "Duke ndjekur {title}",
  streamingOverCellularPEnableData: "Transmetim përmes rrjetit celular ({maxResolutionPx}p). Aktivizo Kursimin e të Dhënave te Cilësimet për të kursyer të dhënat celulare.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} mesazhe të mbajtura për shqyrtim nga moderatori (S10-01).",
  by_2: "nga {contributorName}",
  reportTrack: "Raporto këngën {label}",
  allZones: "Të gjitha Zonat ({ZONESCount})",
  topZone: "Zona më e mirë {nameEn}",
  zone: "Zona {nameEn}",
  seriesInZone: "Seri në Zonën {nameEn}",
  circlesInZone: "Rrethe në Zonën {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Verifikimi me dy hapa kaloi. Mirë se u ktheve, {displayName}!",
  signedInWithGoogleAs: "U identifikove me Google si {displayName}!",
  welcomeBackToKurotube: "Mirë se u ktheve në KuroTube, {displayName}!",
  clipYouMadeFrom: "Klipi që bëre nga {videoTitle}",
  favoriteClipFrom: "Klipi i preferuar nga {videoTitle}",
  badgeExp: "Distinktiv +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Gjithsej {itemsCount} kujtime të ruajtura në KuroTube",
  invalidIanaTimeZoneValidExample: "Zonë kohore IANA e pavlefshme: \"{nextTz}\". Shembull i vlefshëm: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} nga {author}",
  noNewUpdatesForDigest: "Nuk ka përditësime të reja për përmbledhjen {value1} ({periodKey}).",
  updatesFromChannels: "{entriesCount} përditësime nga {size} kanale ({value3}).",
  digestUpdates: "Përmbledhja {value1}: {entriesCount} përditësime",
  dHM: "{days}d {hours}o {mins}m",
  hMS: "{hours}o {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m më parë",
  hAgo_2: "{diffHour}o më parë",
  dAgo_2: "{diffDay}d më parë",
  wAgo_2: "{diffWeek}j më parë",
  moAgo_2: "{diffMonth}muaj më parë",
  yAgo: "{diffYear}v më parë",
  minsHrs: "{totalMinutes} min ({totalHours} orë)",
  daysVideos: "{activeDays} ditë • {videosCount} video",
  clipsNotes: "{clipsCreatedCount} klipe • {notesSavedCount} shënime",
  views_3: "{views} shikime",
  mSubscribers: "{val}M abonentë",
  kSubscribers: "{val}K abonentë",
  subscribers: "{count} abonentë",
  formatNotSupportedMedia: "Formati \"{name}\" nuk mbështetet. Përdor MP4, WebM, MOV, MKV ose M4V.",
  fileZeroBytesMedia: "Skedari \"{name}\" është 0 bajt ose i dëmtuar.",
  fileSizeExceedsLimitMedia: "Madhësia e \"{name}\" ({size}) e tejkalon kufirin e ngarkimit {maxSize}.",
  fileAlreadyInQueueMedia: "Skedari \"{name}\" me të njëjtën madhësi është tashmë në radhë.",
  etaSecondsLeft: "kanë mbetur {secs}s",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}o {mins}m",
  studyVocabAlreadyExists: "\"{word}\" ekziston tashmë — shënimet dhe konteksti u përditësuan!",
  studyVocabSaved: "\"{word}\" u ruajt te Fjalori & Kartat e Mësimit!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "Kampioni #1",
    msg_12ZoneCategories: "12 Kategori Zonash",
    adminDashboard: "Paneli i Administratorit",
    adminPanel: "Paneli i Administratorit",
    adminPanelUpload: "Paneli i Administratorit & Ngarkimi",
    allCircles: "Të gjitha Rrethet →",
    allSeries: "Të gjitha Seritë →",
    allZones: "Të gjitha Zonat",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat i verifikuar dhe respekton cilësimet e heqjes dorë nga privatësia.",
    backFromSearch: "Kthehu nga kërkimi",
    bedtimeMode: "Modaliteti i Gjumit",
    bottomNavigationError: "Gabim i Navigimit të Poshtëm",
    channelProfile: "Kanali & Profili",
    closeIncognitoInfo: "Mbyll informacionin e modalitetit incognito",
    creatorStudio: "Creator Studio",
    creatorsLikes: "Krijuesit (Pëlqimet)",
    creatorsViews: "Krijuesit (Shikimet)",
    demoSeederModerationBanners: "Demo Seeder, Moderimi & Banerët",
    drawerMenuError: "Gabim i Menysë Anësore",
    exitIncognitoMode: "Dil nga Modaliteti Incognito",
    exitedIncognitoMode: "Dole nga Modaliteti Incognito",
    explore: "Eksploro",
    explore12CuratedContentCategoriesTop: "Eksploro 12 kategori përmbajtjeje të kuruara dhe renditjet më të mira.",
    failedToLoadPage: "Ngarkimi i faqes dështoi",
    gamificationOverlayError: "Gabim i Shtresës së Gamifikimit",
    guest: "Vizitor",
    guestMode: "Modaliteti i Vizitorit",
    headerError: "Gabim i Kreut",
    incognito: "Incognito",
    incognitoModeActive: "Modaliteti Incognito është aktiv",
    incognitoModeStatus: "Statusi i Modalitetit Incognito",
    introSplashError: "Gabim i Ekranit Hyres",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Muzikë & Video Kreative",
    kurotubeHome: "Ballina e KuroTube",
    leaderboard: "Renditja",
    localDataEmailInspector: "Inspektori i të dhënave lokale dhe emailit",
    mainNavigation: "Navigimi Kryesor",
    manageVideosBranding: "Menaxho videot & markën",
    memories: "Kujtimet",
    messages: "Mesazhet",
    miniplayerError: "Gabim i Miniplayer-it",
    monthly: "Mujore",
    mostCommented: "Më të Komentuarat",
    multiAccountKidsProfile: "Profili me shumë llogari & për fëmijë",
    myNotes: "Shënimet e mia",
    navigationDrawer: "Sirtari i Navigimit",
    noVerifiedLeaderboardEntriesForThis: "Ende nuk ka hyrje të verifikuara në renditje për këtë filtër.",
    noVideosAvailableToRankIn: "Ende nuk ka video për t’u renditur në këtë kategori.",
    noVideosFoundInThisSub: "Ende nuk u gjetën video në këtë nën-kategori.",
    openMessages: "Hap Mesazhet",
    openNavigationDrawer: "Hap Sirtarin e Navigimit",
    openNotifications: "Hap Njoftimet",
    openZone: "Hap Zonën",
    privacySettings: "Cilësimet e Privatësisë",
    profile: "Profili",
    rankings: "Renditjet",
    releaseSchedule: "Orari i Publikimeve",
    removeHistory: "Hiq historikun",
    searchHistory: "Historiku i Kërkimit",
    searchSuggestions: "Sugjerimet e Kërkimit",
    skipToMainContent: "Kalo te përmbajtja kryesore",
    subCategories: "nën-kategori",
    switchText: "Ndërro",
    system: "Sistemi",
    timeManagement: "Menaxhimi i Kohës",
    topVideos: "Videot më të Mira",
    topZoneSeries: "Seritë më të Mira të Zonave",
    trackContributions: "Ndiq Kontributet",
    trackTopScoringVideosAcrossAll: "Ndiq videot me pikët më të larta në të 12 zonat",
    trendingSearches: "Kërkimet në Trend",
    uploadAiSubtitlesAnalytics: "Ngarkim, titra AI & analitikë",
    userProfileMenu: "Menuja e Profilit të Përdoruesit",
    videosFound: "video u gjetën",
    viewHub: "Shiko Qendrën",
    viewWeeklyTopRankings: "Shiko Renditjet Javore më të Mira",
    viewersExp: "Shikuesit (EXP)",
    youHaveSignedOutOfYour: "Je çregjistruar nga llogaria jote.",
    yourCollection: "Koleksioni yt",
    zonesRankings: "Zonat & Renditjet",
  },
  settings: {
    current: "(Aktual)",
    msg_2faSessionsPin: "2FA, sesione, PIN",
    msg_48DigitPin: "PIN 4–8 shifror",
    msg_5BandCustomEqualizerDb: "Barazues Personal 5-Bandësh (dB)",
    msg_6DigitCode: "kod 6-shifror",
    msg_7Days: "7 Ditë",
    msg_7DayWatchActivity: "Aktiviteti i Shikimit 7-Ditor",
    aboutAiDubbing: "Rreth Dublimit AI",
    aboutAiTranslation: "Rreth Përkthimit AI",
    aboutKurotube: "Rreth KuroTube",
    accentColor: "Ngjyra e Theksit",
    accessibility: "Aksesueshmëria",
    accessibilityPlayer: "Luajtësi i aksesueshmërisë",
    accountSubProfiles: "Llogaria & Nën-Profilet",
    accountWellbeing: "Llogaria & Mirëqenia",
    accountDataExported: "Të dhënat e llogarisë u eksportuan",
    accountSecurity: "Siguria e Llogarisë",
    accountSecurityNotification: "Njoftim për sigurinë e llogarisë",
    accountUnblocked: "Llogaria u zhbllokua",
    activeDaysVideos: "DITË AKTIVE & VIDEO",
    activeMode: "Modaliteti aktiv:",
    activityOnMyChannel: "Aktiviteti në kanalin tim",
    activityOnMyComments: "Aktiviteti në komentet e mia",
    add: "Shto",
    addAShortBio: "Shto një bio të shkurtër...",
    addBlockedKeyword: "Shto fjalë kyçe të bllokuar...",
    addPasskey: "Shto Passkey",
    addToVault: "Shto në Vault",
    admin: "Admin",
    advancedSettings: "Cilësimet e Avancuara",
    advancedSettingsHdrFps: "Cilësimet e Avancuara (HDR & FPS)",
    after10Seconds: "Pas 10 sekondash",
    after30Seconds: "Pas 30 sekondash",
    after5Seconds: "Pas 5 sekondash",
    afterAddingMessagesContainingBlockedWords: "Pas shtimit, mesazhet që përmbajnë fjalë të bllokuara nuk do të pranohen më",
    afterEnablingMessagesFromNonFollowers: "Pas aktivizimit, mesazhet nga jo-ndjekësit do të grumbullohen në dosjen e mesazheve nga jo-ndjekësit",
    afterEnablingOnlyReceivePrivateMessages: "Pas aktivizimit, merr vetëm mesazhe private, danmu dhe komente nga përdoruesit që ndjek, dhe nuk merr më @ përmendje.",
    afterTurningOffTheAppHomepage: "Pas çaktivizimit, ballina e APP-it nuk do të shfaqë më kujtesa numerike.",
    aiTranslation: "Përkthimi AI",
    all: "Të gjitha",
    allBlockedAccountsUnblocked: "Të gjitha llogaritë e bllokuara u zhbllokuan",
    allNotes: "Të gjitha Shënimet",
    allOfflineDownloadsDeleted: "Të gjitha shkarkimet offline u fshinë.",
    allResolutions: "Të gjitha Rezolucionet",
    allVideosAreAlreadyInThe: "Të gjitha videot janë tashmë në Vault.",
    allowTimelineReactionsAndStickerResponses: "Lejo reagimet në vijën kohore dhe përgjigjet me sticker në komentet e tua",
    alwaysAutoPlay: "Gjithmonë Luaj Automatikisht",
    alwaysShowCaptionsWhenAvailable: "Shfaq gjithmonë titrat kur janë të disponueshme",
    alwaysTranslatePosts: "Përkthe gjithmonë postimet",
    alwaysZoomSoThatVideosFill: "Zmado gjithmonë në mënyrë që videot të mbushin ekranin në ekran të plotë",
    animeDramaUpdateReminders: "Kujtesa për përditësime anime/dramë",
    antiHarassmentInteraction: "Anti-Ngacmim & Ndërveprim",
    appSharingPreferences: "Preferencat e Aplikacionit & Ndarjes",
    appLanguage: "Gjuha e Aplikacionit",
    appLockPin: "PIN-i i Bllokimit të Aplikacionit",
    appLockPinSaved: "PIN-i i Bllokimit të Aplikacionit u ruajt",
    appearanceThemeStudio: "Pamja & Studioja e Temave",
    appliesToDoubleTapLeftRight: "Zbatohet për gjestet e prekjes së dyfishtë majtas/djathtas dhe shigjetat e tastierës për kërkim (5–60 sekonda).",
    applyForCertification: "Apliko për Certifikim",
    asc: "Në rritje",
    aspectRatio: "Raporti i Pamjes",
    attachDiagnosticLogSummary: "Bashkëngjit përmbledhjen e regjistrit diagnostikues",
    attachScreenshot: "Bashkëngjit Pamje Ekrani",
    attachedScreenshotPreview: "Pamja paraprake e pamjes së bashkëngjitur të ekranit",
    audioSoundEffects: "Audio & Efektet Zanore",
    audioDescription: "Përshkrimi Audio",
    audioMode: "Modaliteti Audio",
    audioQuality: "Cilësia e audios",
    audioOnlyBandwidthMode: "Modaliteti i Brezit të Ngushtë vetëm Audio",
    auditEntries: "Hyrjet e auditimit",
    autoHighQualityOnWiFi: "Auto (Cilësi e lartë në Wi-Fi, normale në të dhëna celulare)",
    autoFpsWatchdogGuard: "Roja Auto FPS Watchdog",
    autoFixContrast: "Rregullo automatikisht Kontrastin",
    autoFullscreenOnVideoPage: "Ekran i plotë automatik në faqen e videos",
    autoFullscreenPlaybackOnVideoPage: "Luajtje automatike në ekran të plotë në faqen e videos",
    autoPlayNext: "Luaj Automatikisht Tjetrën",
    autoPlayOnVideoPage: "Luaj automatikisht në faqen e videos",
    autoPlaySingleColumnVideosIn: "Luaj automatikisht videot me një kolonë në faqet dinamike/të aktivitetit",
    autoPlayUnderMobileData: "Luaj Automatikisht me të dhëna celulare",
    autoPrepareInstallationPackagesOnWi: "Përgatit Automatikisht Paketat e Instalimit në Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Rregullon automatikisht cilësimet për të kursyer të dhënat celulare",
    automaticallyOpensAMiniWindowWhen: "Hap automatikisht një dritare të vogël kur kalon jashtë aplikacionit për të vazhduar luajtjen e videove/transmetimeve live",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Përkthen automatikisht titujt e videove, përshkrimet dhe postimet në Gjuhën e zgjedhur të Aplikacionit kur mbështetet.",
    autoplayNextVideo: "Luaj automatikisht videon tjetër",
    autoplaySettings: "Cilësimet e Luajtjes Automatike",
    availableStorage: "Hapësira e disponueshme",
    availableStorageUsed: "Hapësira e disponueshme e përdorur",
    avatar: "Avatari",
    avatarCroppedAndUpdated: "Avatari u pre dhe u përditësua",
    avatarRemoved: "Avatari u hoq",
    back: "Kthehu",
    backToHelpPolicy: "Kthehu te Ndihma & Politika",
    backToResolution: "Kthehu te rezolucioni",
    backToSettings: "Kthehu te cilësimet",
    backToSettings_2: "Kthehu te Cilësimet",
    backgroundPlay: "Luajtja në Sfond",
    backgroundPlayback: "Luajtja në Sfond",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Modaliteti i Gjumit (Errëso UI-në & Ndalo Luajtjen Automatike)",
    bedtimeScheduleSaved: "Orari i gjumit u ruajt",
    bedtimeSnoozedFor10Minutes: "Gjumi u shty për 10 minuta",
    bilingualSubtitles: "Titra Dygjuhëshe",
    bio: "Bio",
    bioSaved: "Bio u ruajt",
    blocked: "Të bllokuar",
    blocklist: "Lista e bllokimeve",
    blueYellowFilter: "Filtri blu/verdhë",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Tur bullo automatikisht spoilerat e episodeve dhe rrjedhjet e historisë nga danmaku.",
    breakTimeLimits: "Pushimet & kufijtë kohorë",
    breakReminderInterval: "Intervali i kujtesës për pushim",
    breakReminderUpdated: "Kujtesa për pushim u përditësua",
    buildLoyaltyPointsDuringBroadcastsTo: "Ndërto pikë besnikërie gjatë transmetimeve për të ngjitur tabelën e mbështetësve të kanalit dhe për të treguar distinktivët e niveleve. Çaktivizimi i kësaj fsheh renditjen tënde dhe distinktivët e zhbllokuar.",
    bypassesDnd: "Anashkalon Mos Shqetëso",
    cacheDownloads: "Memoria e fshehtë & shkarkimet",
    cancel: "Anulo",
    canvasIsUnavailable: "Kanavaca nuk është e disponueshme.",
    captionFileContentIsEmpty: "Përmbajtja e skedarit të titrave është bosh.",
    captionFontSize: "Madhësia e Fontit të Titrave",
    capture: "Kap",
    castExternalPlayback: "Transmeto & Luajtje e Jashtme",
    castToTvExternalDisplay: "Transmeto në TV / Ekran të Jashtëm",
    category: "Kategoria",
    centerOfImage: "Qendra e imazhit",
    certificationRequestSubmittedForReview: "Kërkesa për certifikim u dërgua për shqyrtim.",
    changePassword: "Ndrysho Fjalëkalimin",
    channel: "Kanali",
    channelSettings: "Cilësimet e kanalit",
    charging: "Duke u karikuar",
    chartRange: "Intervali i grafikut",
    chatMessages: "Mesazhet e bisedës",
    checkForUpdates: "Kontrollo për Përditësime",
    checkingAppLockStatus: "Duke kontrolluar statusin e Bllokimit të Aplikacionit...",
    chooseDemoDubbingEmbeddedAudioTrack: "Zgjidh Dublimin Demo (pista audio e ngulitur) ose Dublimin AI (zë i përkthyer drejtpërdrejt). Zgjedhjet e dublimit nuk ndryshojnë kurrë cilësimet e titrave.",
    choosePhoto: "Zgjidh Foto",
    clearCache: "Pastro Memorjen e Fshetë",
    clearStorageSpace: "Pastro Hapësirën e Ruajtjes",
    clip: "Klip",
    clipboardAutoJump: "Kërcim Automatik nga Clipboard",
    clipsNotes: "KLIPE & SHËNIME",
    close: "Mbyll",
    closeOpenModalOrMenu: "Mbyll dritaren ose menynë e hapur",
    collapseUnfollowedUserMessages: "Palos mesazhet e përdoruesve që nuk ndjek",
    collectSteadyAccountExpBonusesWhile: "Mblidh bonuse të qëndrueshme EXP të llogarisë ndërsa je i sintonizuar në transmetimet aktive të KuroTube.",
    colorBookmarks: "Faqeshënues me Ngjyra",
    colorFilters: "Filtrat e Ngjyrave",
    colorTheme: "Tema e Ngjyrave",
    comment: "Koment",
    communityChaptersSkip: "Kapitujt e Komunitetit & Kapërcimi",
    communityGuidelines: "Udhëzimet e Komunitetit",
    compact: "Kompakt",
    completedKurotubeProfileNickname: "Profili dhe pseudonimi i KuroTube u plotësuan",
    confirm: "Konfirmo",
    confirmDateOfBirth: "Konfirmo Datën e Lindjes",
    contactEmailOptional: "Email Kontakti (opsional)",
    contacts: "Kontaktet",
    contentRecommendation: "Rekomandimi i Përmbajtjes",
    continueAudioWhenSwitchingTabsMinimizing: "Vazhdo audion kur ndërron skeda / minimizon",
    continuePlayingVideoAudioWhenThe: "Vazhdo luajtjen e audios së videos kur ekrani është i kyçur ose aplikacioni është në sfond",
    continuousCare: "Kujdes i Vazhdueshëm",
    copied: "U kopjua",
    copyLink: "Kopjo Lidhjen",
    copyLinkForExternalPlayer: "Kopjo Lidhjen për Luajtës të Jashtëm",
    copyVideoLink: "Kopjo Lidhjen e Videos",
    cornerCompanionBuddy: "Shoku Shoqërues në Kënd",
    couldNotAccessClipboard: "Nuk mund të qasesha në clipboard.",
    couldNotCheckUpdatesRightNow: "Nuk mund të kontrolloja për përditësime tani.",
    creator: "Krijues",
    creatorAssistant: "Asistenti i Krijuesit",
    cropProfileAvatar: "Prit Avatarin e Profilit",
    currentPassword: "Fjalëkalimi aktual",
    currentlyActive: "Aktualisht Aktiv",
    custom: "Personalizuar",
    customMinutes: "minuta të personalizuara",
    customMinutes1600: "Minuta të personalizuara (1–600):",
    customSpeed: "Shpejtësi e Personalizuar",
    custom_2: "Personalizuar:",
    customizePlaybackKeysAnytimeUnderSettings: "Personalizo tastet e luajtjes në çdo kohë te Cilësimet → Luajtja → Luajtësi.",
    customizeQuietSoundsWindow: "Personalizo Dritaren e Tingujve të Qetë",
    customizeScheduledDigestTime: "Personalizo Kohën e Përmbledhjes së Planifikuar",
    dailyDeliveryTime: "Koha e Dërgesës Ditore",
    dailyLimit: "Kufiri ditor",
    dailyLimitDuration: "Kohëzgjatja e kufirit ditor",
    dailyLimitSettingsSaved: "Cilësimet e kufirit ditor u ruajtën",
    dailyWatchLimit: "Kufiri Ditor i Shikimit",
    danmakuOpacity: "Padukshmëria e Danmaku",
    danmuQuickSelectFeature: "Veçoria e Zgjedhjes së Shpejtë Danmu",
    danmuSettings: "Cilësimet e Danmu",
    danmuToggleStatusChangesWillSync: "Ndryshimet e statusit të çelësit Danmu do të sinkronizohen me të gjitha videot në këtë pajisje",
    dataMonitoringControl: "Monitorimi & kontrolli i të dhënave",
    dataSavingMode: "Modaliteti i kursimit të të dhënave",
    dateOfBirth: "Data e Lindjes",
    dateOfBirthUpdated: "Data e lindjes u përditësua",
    day: "Dita",
    defaultImageQuality: "Cilësia e Parazgjedhur e Imazhit",
    defaultKidsProfileRatingLimit: "Kufiri i Parazgjedhur i Vlerësimit për Profilin e Fëmijëve",
    defaultPipSize: "Madhësia e Parazgjedhur PiP",
    defaultPlaybackSpeed: "Shpejtësia e Parazgjedhur e Luajtjes",
    defaultSettings: "Cilësimet e parazgjedhura",
    deleteAllDownloads: "Fshi të gjitha shkarkimet",
    deleteAllDownloads_2: "Të fshihen Të Gjitha Shkarkimet?",
    deleteNote: "Fshi shënimin",
    desc: "Përshkr.",
    describeWhatHappenedOrWhatYou: "Përshkruaj çfarë ndodhi ose çfarë sugjeron...",
    details: "Detajet",
    deuteranopiaGreenWeak: "Deuteranopia (Dobësi ndaj të Gjelbrës)",
    deviceLabel: "Etiketa e pajisjes",
    deviceNotificationSettings: "Cilësimet e Njoftimeve të Pajisjes",
    diagnosticSnapshotCopiedToClipboard: "Pamja diagnostike u kopjua në clipboard.",
    digest: "Përmbledhje",
    digestGenerated: "Përmbledhja u gjenerua",
    digitalWellbeing: "Mirëqenia Dixhitale",
    directMessageReadReceipts: "Konfirmimet e Leximit të Mesazheve Direkte",
    directMessageSmartFilter: "Filtri Inteligjent i Mesazheve Direkte",
    disable: "Çaktivizo",
    disableSoundsVibrations: "Çaktivizo tingujt & dridhjet",
    disableTotp: "Çaktivizo TOTP",
    disabled: "I çaktivizuar",
    dismiss: "Hidhe poshtë",
    dismissNotification: "Hidhe poshtë njoftimin",
    display: "Ekrani",
    displayAccessibilityControlsInThePlayer: "Shfaq kontrollet e aksesueshmërisë në luajtës",
    displayArea: "Zona e Shfaqjes",
    displayQuickMediaPlaybackStatusIn: "Shfaq statusin e shpejtë të luajtjes së medias në shiritin e njoftimeve.",
    doNotDisturb: "Mos Shqetëso",
    doNotRemind: "Mos Më Kujto",
    done: "U krye",
    doubleClickThePipToAdjust: "Kliko dy herë PiP për të rregulluar madhësinë e tij",
    doubleTapToSeek: "Prek dy herë për të kërkuar",
    download: "Shkarko",
    downloadHelp: "Ndihmë për shkarkimin",
    downloadOverWiFiOnly: "Shkarko vetëm përmes Wi-Fi",
    downloadQuality: "Cilësia e shkarkimit",
    downloadVideosToSdCard: "Shkarko video në kartën SD",
    dynamicRangeSdrHdr: "Gama Dinamike (SDR / HDR)",
    editPlayer: "Redakto Luajtësin",
    editShortcuts: "Redakto shkurtoret",
    eligibilityChecklist: "Lista e Kontrollit të Pranueshmërisë",
    enableAppLockPinFirst: "Aktivizo më parë PIN-in e Bllokimit të Aplikacionit",
    enableBedtimeSchedule: "Aktivizo orarin e gjumit",
    enableBreakReminder: "Aktivizo kujtesën e pushimit",
    enableClickableSubtitlesForFeedback: "Aktivizo titrat e klikueshme për komente",
    enableDailyLimit: "Aktivizo kufirin ditor",
    enableDanmu: "Aktivizo Danmu",
    enableEnhancedSecurity: "Aktivizo Sigurinë e Përmirësuar",
    enableGyroscopeRotation: "Aktivizo rrotullimin me gjiroskop",
    enableHttpsPlayback: "Aktivizo Luajtjen HTTPS",
    enableKeywordFilter: "Aktivizo filtrin e fjalëve kyçe",
    enableLiveDanmakuByDefault: "Aktivizo Danmaku-në e drejtpërdrejtë si parazgjedhje",
    enableToMoveSubtitles: "Aktivizo për të lëvizur titrat",
    enableWebPush: "Aktivizo Web Push",
    enabled: "I aktivizuar",
    endOfEpisode: "Fundi i episodit",
    endOfEps: "Fundi i Ep.",
    endTime: "Koha e Fundit",
    endTimeHhMm: "Koha e Fundit (HH:MM)",
    enhancedStageWidthClarity: "Gjerësi e përmirësuar e skenës & qartësi",
    enterAppLockPin: "Fut PIN-in e Bllokimit të Aplikacionit",
    enterParentalAppLockPin: "Fut PIN-in Prindëror / të Bllokimit të Aplikacionit",
    enterYourAppLockPin: "Fut PIN-in tënd të Bllokimit të Aplikacionit...",
    episodes: "Episodet",
    equalizerPreset: "Paracaktimi i Barazuesit",
    error: "Gabim",
    everyone: "Të gjithë",
    exportJson: "Eksporto JSON",
    exportOpml: "Eksporto OPML",
    externalAutoPip: "PiP Automatik i Jashtëm",
    eyeProtectionMode: "Modaliteti i Mbrojtjes së Syve",
    failedProcessingAvatarImage: "Dështoi përpunimi i imazhit të avatarit.",
    failedSubmittingFeedback: "Dështoi dërgimi i komenteve.",
    failedToGenerateKurowrappedCard: "Dështoi gjenerimi i kartës KuroWrapped.",
    failedToVerifyPin: "Dështoi verifikimi i PIN-it.",
    fast: "I shpejtë",
    favoriteCreators: "KRIJUESIT E PREFERUAR",
    feedbackCategory: "Kategoria e komenteve",
    feedbackSavedAdminsCanReviewIt: "Komentet u ruajtën! Administratorët mund t'i shqyrtojnë në Panelin e Administratorit.",
    female: "Femër",
    fill: "Mbush",
    filterHoldSuspiciousMessages: "Filtro & mbaj mesazhet e dyshimta",
    filterBlockedUsers: "Filtro përdoruesit e bllokuar",
    filterBlockedUsers_2: "Filtro përdoruesit e bllokuar...",
    filterOpenSourceLicenses: "Filtro licencat me burim të hapur",
    filterPackages: "Filtro paketat...",
    findAnswersToYourQuestionsAbout: "Gjej përgjigje për pyetjet e tua rreth shkarkimit të videove",
    fineTuneSpeed01x80x: "Rregullim i Hollë i Shpejtësisë (0.1x–8.0x)",
    fit: "Përshtat",
    focusedMidRangeDialogueClarity: "Qartësi e fokusuar e dialogut të mesëm",
    followed: "I ndjekur",
    followedUsers: "Përdoruesit e Ndjekur",
    followingNotifications: "Njoftimet e ndjekjes",
    fontSize: "Madhësia e Fontit",
    forColorBlindness: "Për verbëri ngjyrash",
    forConsistentSecurityPrivateVaultShares: "Për siguri të qëndrueshme, Kasaforta Private ndan PIN-in tënd të Bllokimit të Aplikacionit — nuk ka PIN të veçantë. Aktivizo PIN-in e Bllokimit të Aplikacionit në Cilësimet e Llogarisë & Sigurisë para se të hapësh Kasafortën.",
    frameRateFps: "Shpejtësia e Kuadrove (FPS)",
    free: "falas",
    full: "I plotë",
    fullShareTimestampQrEmbed: "Ndarje e Plotë, Vula Kohore QR & Ngulitje",
    gender: "Gjinia",
    generateDigestNow: "Gjenero Përmbledhjen Tani",
    gotIt: "E mora vesh",
    grayscale: "Shkallë gri",
    greenRedFilter: "Filtri Jeshil/Kuq",
    half: "Gjysmë",
    helpCenterFaq: "Qendra e Ndihmës (FAQ)",
    hideGuide: "Fshih Udhëzuesin \"?\"",
    hideFineTune01x80x: "Fshih Rregullimin e Hollë (0.1x–8.0x)",
    hidePlayerControls: "Fshih kontrollet e luajtësit",
    high: "I lartë",
    historyAutoDelete: "Fshirje Automatike e Historisë",
    homepageAutoPlay: "Luajtje automatike në kryefaqe",
    horizontal: "Horizontal",
    ignore: "Injoro",
    imageWatermarkSettings: "Cilësimet e filigranit të imazhit",
    importOpml: "Importo OPML",
    inReview: "Në Shqyrtim",
    inAppMini: "Mini brenda aplikacionit",
    inAppNotificationBanner: "Baneri i njoftimeve brenda aplikacionit",
    inAppTopBannerReminders: "Kujtesat e banerit të sipërm brenda aplikacionit",
    inPlayerShortcutCheatSheet: "Fleta e Shkurtoreve në Luajtës",
    incognitoActive: "Incognito aktiv",
    incognitoBrowsingMode: "Modaliteti i Shfletimit Incognito",
    incorrectAppLockPin: "PIN i pasaktë i Bllokimit të Aplikacionit.",
    incorrectPinOrDoesNotMatch: "PIN i pasaktë ose nuk përputhet me Bllokimin e Aplikacionit.",
    incorrectPin: "PIN i pasaktë.",
    informationCenter: "Qendra e Informacionit",
    installKurotubeApp: "Instalo Aplikacionin KuroTube",
    interactionNotification: "Njoftimi i Ndërveprimit",
    interactionNotifications: "Njoftimet e Ndërveprimit",
    internalAutoPip: "PiP Automatik i Brendshëm",
    invalidCode: "Kod i pavlefshëm",
    invalidDate: "Datë e pavlefshme",
    ipLocationDisplay: "Shfaqja e Vendndodhjes IP",
    issueDescription: "Përshkrimi i Problemit",
    keepEnabled: "Mbaje të Aktivizuar",
    keepLikedVideosPrivate: "Mbaji videot e pëlqyera private",
    keepSavedPlaylistsPrivate: "Mbaji listat e ruajtura të luajtjes private",
    keepSubscriptionsPrivate: "Mbaji abonimet private",
    keyboardShortcuts: "Shkurtoret e Tastierës",
    kidsProfileWeeklyReport: "Raporti Javor i Profilit të Fëmijëve",
    kurotubeRealStatsNoDemoData: "KuroTube • Statistika Reale (Pa Të Dhëna Demo)",
    kurotubeCertification: "Certifikimi i KuroTube",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "Certifikimi i KuroTube konfirmon krijues autentikë, kanale origjinale dhe partnerë të besuar.",
    kurotubeLinkDetected: "U zbulua lidhje KuroTube",
    kurotubeLocked: "KuroTube i Bllokuar",
    kurotubeViewer: "Shikuesi i KuroTube",
    language: "Gjuha",
    large: "I madh",
    largeSubtitles: "Titra të Mëdha",
    last7Days: "7 ditët e fundit",
    layoutDensity: "Dendësia e Paraqitjes",
    legalHelpAppInfo: "Informacione Ligjore, Ndihmë & Aplikacioni",
    like: "Pëlqe",
    likes: "Pëlqime",
    listLoop: "Lak i listës",
    liveChat: "Bisedë e drejtpërdrejtë",
    liveGiftStickerHighlights: "Pikat kryesore të dhuratave & afisheve të drejtpërdrejta",
    liveSensorActive: "Sensori i Drejtpërdrejtë Aktiv",
    liveWatchExpBonus: "Bonusi EXP i shikimit të drejtpërdrejtë",
    loadingYourSavedPreferences: "Duke ngarkuar preferencat e tua të ruajtura...",
    lock: "Blloko",
    lockNow: "Blloko Tani",
    longPressToSpeedUp: "Shtyp gjatë për të shpejtuar",
    loopPlayback: "Luajtje në lak",
    low: "I ulët",
    male: "Mashkull",
    manageNotificationDeliveryForEachSubscribed: "Menaxho dërgesën e njoftimeve për çdo kanal të abonuar.",
    manageSubProfilesAccount: "Menaxho Nën-Profilet & Llogarinë",
    manualBedtimeModeTurnedOff: "Modaliteti manual i gjumit u çaktivizua",
    markerColor: "Ngjyra e shënuesit:",
    masterSwitchForReceivingNotifications: "Çelësi kryesor për marrjen e njoftimeve",
    maxAvatarSizeIs5Mb: "Madhësia maksimale e avatarit është 5 MB.",
    medium: "Mesatar",
    mentions: "Përmendjet",
    messageBlocklistKeywords: "Fjalët Kyçe të Listës së Bllokuar të Mesazheve",
    messageReceptionSettings: "Cilësimet e Marrjes së Mesazheve",
    min: "min",
    minDay: "min/ditë",
    minutes: "minuta",
    minutes_2: "Minuta",
    mirrorFlip: "Përmbysje Pasqyrë",
    mobileDataUsageReminder: "Kujtesa e përdorimit të të dhënave mobile",
    morePlaybackSettings: "Më shumë cilësime luajtjeje",
    motionAnimations: "Lëvizja & Animacionet",
    motionActive: "Lëvizja Aktive",
    mutedPlaybackInFeedsOverWi: "Luajtje e heshtur në prurje vetëm përmes Wi-Fi",
    never: "Kurrë",
    neverMind: "S'ka gjë",
    newBadges: "Distinktivë të rinj",
    newFollowers: "Ndjekës të Rinj",
    newPasswordMin8Chars: "Fjalëkalim i ri (min 8 karaktere)",
    newVersionAvailable: "Version i ri i disponueshëm",
    nickname: "Pseudonimi",
    nicknameMustBe224Characters: "Pseudonimi duhet të jetë 2–24 karaktere.",
    nicknameSaved: "Pseudonimi u ruajt",
    no: "Jo",
    noAdditionalPlaylistsAvailable: "Nuk ka lista shtesë luajtjeje të disponueshme.",
    noBlockedAccountsYet: "Ende nuk ka llogari të bllokuara.",
    noKidsProfileConfiguredYetCreate: "Ende nuk është konfiguruar profil Fëmijësh. Krijo një nën-profil Fëmijësh në faqen e Profilit për të monitoruar raportet javore specifike për fëmijët.",
    noLoop: "Pa lak",
    noMatchingSettingsFound: "Nuk u gjetën cilësime që përputhen.",
    noNotesOrBookmarksSavedYet: "Ende nuk ka shënime ose faqeshënues të ruajtur.",
    noPlaylistsInsidePrivateVaultYet: "Ende nuk ka lista luajtjeje brenda Kasafortës Private.",
    noRealActivityYet: "Ende nuk ka aktivitet real",
    noValidWebvttSrtTimestampCues: "Nuk u gjetën shenja të vlefshme kohore WebVTT/SRT (formati: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Ende nuk ka video brenda Kasafortës Private.",
    nonBinary: "Jo-binar",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Më pak të dhëna, ngarkim më i shpejtë)",
    notInterested: "Nuk Më Intereson",
    notesMarkdown: "Shënime (Markdown)",
    notesBookmarks: "Shënime & Faqeshënues",
    notifications: "Njoftimet",
    notifyMeAboutActivityFromThe: "Më njofto për aktivitetin nga kanalet ku jam abonuar",
    notifyMeAboutCommentsAndOther: "Më njofto për komentet dhe aktivitetet e tjera në kanalin ose videot e mia",
    notifyMeAboutRepliesLikesAnd: "Më njofto për përgjigjet, pëlqimet dhe aktivitetet e tjera në komentet e mia, dhe aktivitetin në postimet e mia në kanale të tjera",
    notifyMeOfNewProductUpdates: "Më njofto për përditësime dhe njoftime të reja të produktit",
    notifyMeOfPromotionalContentAnd: "Më njofto për përmbajtje promocionale dhe oferta, si përfitimet vetëm për anëtarë",
    notifyMeOfSuggestedPostsFor: "Më njofto për postimet e sugjeruara për kanalin tim",
    notifyMeOfVideosIMight: "Më njofto për video që mund të më pëlqejnë bazuar në atë që shikoj",
    notifyMeWhenIReceiveA: "Më njofto kur marr një distinktiv të ri",
    notifyMeWhenOthersMentionMy: "Më njofto kur të tjerët përmendin kanalin tim",
    notifyMeWhenOthersShareRemix: "Më njofto kur të tjerët ndajnë, bëjnë remix ose përgjigjen ndaj përmbajtjes sime në kanalet e tyre",
    notifyMeWithRecommendedTrendsAnd: "Më njofto me trende të rekomanduara dhe mënyra për të krijuar",
    nowPlaying: "Duke luajtur tani",
    off: "Jo",
    offerAQuickPromptToOpen: "Ofro një kërkesë të shpejtë për të hapur lidhjet e videove KuroTube të zbuluara në clipboard-in tënd.",
    offlineStorage: "Ruajtja Offline",
    onAndroidThisActionLaunchesOs: "Në Android, ky veprim hap drejtpërdrejt Cilësimet e Njoftimeve të Aplikacionit të OS. Në një shfletues web, kërko lejen më poshtë ose përdor cilësimet e faqes.",
    onVaultItemsAreHiddenFrom: "Aktiv: Artikujt e Kasafortës fshihen nga Kryefaqja, Kërkimi, Historia, Listat e Luajtjes, Indeksi i Titrave & Miniplayeri.",
    onceEnabledYourCommentsAndReplies: "Pasi aktivizohet, komentet dhe përgjigjet e tua në seksionin e komenteve do të shfaqin vendndodhjen tënde IP",
    oneClickAntiHarassment: "Anti-Ngacmim me Një Klik",
    ongoingSafeguarding: "Mbrojtje e Vazhdueshme",
    onlyDownloadOverWiFiAnd: "Shkarko vetëm përmes Wi-Fi dhe të dhënave mobile pa kufizime",
    opacity: "Padukshmëria",
    open: "Hap",
    openCreatorStudio: "Hap Studion e Krijuesit",
    openKeyboardShortcuts: "Hap Shkurtoret e Tastierës",
    openKidsWeeklyReportWellbeing: "Hap Raportin Javor të Fëmijëve & Mirëqenien",
    openPrivateVault: "Hap Kasafortën Private",
    openStudyModeBilingualAudioSubs: "Hap Modalitetin e Studimit (Audio/Titra Dygjuhëshe)",
    openSourceLicenses: "Licencat me Burim të Hapur",
    opensAMiniWindowWhenNavigating: "Hap një dritare të vogël kur lundron në faqe të tjera brenda aplikacionit për të vazhduar luajtjen e videos",
    opmlImported: "OPML u importua",
    optOutOfPublicLeaderboards: "Hiq dorë nga tabelat publike të liderëve",
    originalBalancedAudioOutput: "Dalje origjinale e balancuar audio",
    other: "Tjetër",
    otherNotifications: "Njoftime të Tjera",
    otherSettings: "Cilësime të Tjera",
    otherSubscriptionScheduledReminders: "Kujtesa të tjera të abonimeve/të planifikuara",
    othersReusingMyContent: "Të tjerët që ripërdorin përmbajtjen time",
    parentalControlsKidsMode: "Kontrollet Prindërore & Modaliteti i Fëmijëve",
    parentalPinProtectionIsEnabledEnter: "Mbrojtja me PIN Prindëror është aktivizuar. Fut PIN-in tënd për të zvogëluar ose çaktivizuar kufijtë kohorë.",
    parentalPinRequirementDisabled: "Kërkesa për PIN Prindëror u çaktivizua.",
    passkeyAdded: "Passkey u shtua",
    passkeyUnavailable: "Passkey nuk është i disponueshëm.",
    passkeyVerificationCancelled: "Verifikimi i Passkey u anulua.",
    passkeys: "Passkeys",
    passwordChanged: "Fjalëkalimi u ndryshua",
    pauseLocalWatchSearchHistoryWhile: "Ndalo historinë lokale të shikimit & kërkimit gjatë shfletimit",
    performanceEngineDataExportImport: "Motori i Performancës & Eksporti/Importi i të Dhënave",
    pictureInPicture: "Foto-në-foto",
    pictureInPicture_2: "Foto-në-Foto",
    pinProtectionKidsWeeklySummaryAnd: "Mbrojtje me PIN, përmbledhje javore e fëmijëve dhe zbatim i orarit të gjumit",
    pinToDisable: "PIN për të çaktivizuar",
    pinchToRotateOrZoom: "Shtyp me dy gishta për të rrotulluar ose zmadhuar",
    pipPlayback: "Luajtja PiP",
    pipSubtitlesAudio: "PiP, titra, audio",
    playPauseVideo: "Luaj / Ndalo videon",
    playbackFeedback: "Komentet e Luajtjes",
    playbackSettings: "Cilësimet e Luajtjes",
    playbackSpeed: "Shpejtësia e Luajtjes",
    playerDanmaku: "Luajtësi & Danmaku",
    playerRemappableKeyboardShortcuts: "Luajtësi & Shkurtoret e Ripërcaktueshme të Tastierës",
    playlistAddedToPrivateVault: "Lista e luajtjes u shtua në Kasafortën Private.",
    playlistRemovedFromVault: "Lista e luajtjes u hoq nga Kasaforta.",
    playlists: "Listat e Luajtjes",
    pleaseEnterADetailedMessageMin: "Fut një mesazh të detajuar (min 8 karaktere).",
    pleaseEnterASubjectMin3: "Fut një temë (min 3 karaktere).",
    pleaseModifyNotificationSettingsForKurotube: "Modifiko cilësimet e njoftimeve për KuroTube në Cilësimet e pajisjes tënde - Njoftimet",
    pleaseSelectAJpegPngOr: "Zgjidh një imazh JPEG, PNG ose WebP.",
    postSuggestions: "Sugjerime postimesh",
    postsWillBeTranslatedIntoYour: "Postimet do të përkthehen në gjuhën tënde të zgjedhur kur të jetë e mundur.",
    preCacheAppUpdatesAndOffline: "Ruaj paraprakisht përditësimet e aplikacionit dhe paketat e punonjësit offline vetëm në Wi-Fi pa matje.",
    predictiveFeedPrefetch: "Marrje Paraprake Parashikuese e Prurjes",
    preferAudioDescriptionTrack: "Prefero Pistën e Përshkrimit Audio",
    preferSdhCaptionsDeafHardOf: "Prefero Titrat SDH (Të Shurdhër / Vështirësi Dëgjimi)",
    pressAnytimeInTheVideoPlayer: "Shtyp \"?\" në çdo kohë në luajtësin e videos për të hapur të gjitha shkurtoret. Kliko çdo rresht më poshtë dhe shtyp një tast të ri për të ripërcaktuar (konfliktet ndërrohen automatikisht).",
    pressKey: "Shtyp tastin...",
    privacyVault: "Privatësia & Kasaforta",
    privacyPolicy: "Politika e Privatësisë",
    privateMessageNotifications: "Njoftimet e mesazheve private",
    privateVault: "Kasaforta Private",
    privateVaultIsTiedToYour: "Kasaforta Private është e lidhur me llogarinë tënde dhe mbrohet nga PIN-i yt i Bllokimit të Aplikacionit.",
    privateVaultLocked: "Kasaforta Private u bllokua.",
    productUpdates: "Përditësimet e produktit",
    profileAvatar: "Avatari i profilit",
    profileLinkCopied: "Lidhja e profilit u kopjua",
    profilePhoto: "Foto e Profilit",
    profileQrCode: "Kodi QR i Profilit",
    promotionalContentAndOfferings: "Përmbajtje promocionale dhe oferta",
    promotions: "Promocionet",
    promptRemotePlaybackDevice: "Kërko Pajisjen e Luajtjes në Distancë",
    protanopiaRedWeak: "Protanopia (Dobësi ndaj të Kuqes)",
    protectAndHideYourSelectedVideos: "Mbroj dhe fshih videot dhe listat e zgjedhura të luajtjes",
    qrCodeProfile: "Profili i Kodit QR",
    queueFlaggedOrSpammyLiveChat: "Vendos në radhë mesazhet e shënuara ose spam të bisedës së drejtpërdrejtë për miratim nga pritësi para se të shfaqen në transmetim",
    quickHideFromAllFeeds: "Fshehje e Shpejtë nga Të Gjitha Prurjet",
    quietHoursOn: "Orët e Qeta: AKTIVE",
    reactionManagement: "Menaxhimi i Reagimeve",
    ready: "Gati",
    realTimeActivityPulse1sInterval: "Pulsi i Aktivitetit në Kohë Reale (Interval 1s)",
    realTimeDeviceScreenSensors: "Sensorët e Pajisjes & Ekranit në Kohë Reale",
    receiveNotifications: "Merr Njoftime",
    receiveNotificationsForNewFollowers: "Të marrësh njoftime për ndjekës të rinj?",
    recommendPotentiallyInterestingContent: "Rekomando përmbajtje potencialisht interesante",
    recommendationsForYou: "Rekomandime për ty",
    recommendedDownloads: "Shkarkime të rekomanduara",
    recommendedVideos: "Video të rekomanduara",
    recommendedWaysToCreate: "Mënyra të rekomanduara për të krijuar",
    redGreenFilter: "Filtri Kuq/Jeshil",
    reduceDownloadQuality: "Zvogëlo cilësinë e shkarkimit",
    reduceSmartDownloadsQuality: "Zvogëlo cilësinë e Shkarkimeve Inteligjente",
    reduceVideoQuality: "Zvogëlo cilësinë e videos",
    refresh: "Rifresko",
    regenerateRecoveryCodes: "Rigjenero Kodet e Rikuperimit",
    remappablePlayerShortcuts: "Shkurtore të Ripërcaktueshme të Luajtësit",
    rememberDanmuToggleStatus: "Mbaj mend statusin e çelësit Danmu",
    rememberPrefsForChannel: "Mbaj Mend Preferencat për Kanalin",
    remindMeToTakeABreak: "Më kujto të bëj një pushim",
    remindMeWhenItSTime: "Më kujto kur të jetë koha për të fjetur",
    reminders: "Kujtesat",
    remindersBedtimeMode: "Kujtesat & Modaliteti i Gjumit",
    remove: "Hiq",
    replies: "Përgjigje & @",
    report: "Raporto",
    reportCommunityAudioTrack: "Raporto pistën audio të komunitetit",
    reportCommunitySubtitleTrack: "Raporto pistën e titrave të komunitetit",
    reportThisCommunitySubtitle: "Raporto këtë titër të komunitetit",
    reportThisCommunityTrack: "Raporto këtë pistë të komunitetit",
    requestBrowserNotificationPermission: "Kërko Lejen e Njoftimeve të Shfletuesit",
    requireAppPinForTimeContent: "Kërko PIN-in e Aplikacionit për anashkalimet e kohës/përmbajtjes",
    reset: "Rivendos",
    resolution: "Rezolucioni",
    restoreDefaultKeywords: "Rikthe Fjalët Kyçe të Parazgjedhura",
    revoke: "Revoko",
    revokeOthers: "Revoko të Tjerët",
    rightBottomOfImage: "Poshtë djathtas i imazhit",
    role: "Roli",
    sample: "Mostër",
    save: "Ruaj",
    saveQr: "Ruaj QR",
    saved: "U ruajt",
    saving: "Duke ruajtur...",
    schedule: "Orari",
    scheduledDigest: "Përmbledhje e planifikuar",
    screen: "Ekrani",
    screenshotAttached: "Pamja e ekranit u bashkëngjit",
    screenshotMustBe5MbOr: "Pamja e ekranit duhet të jetë 5 MB ose më e vogël.",
    screenshotQuickSharing: "Ndarje e Shpejtë e Pamjes së Ekranit",
    scrollSpeed: "Shpejtësia e Lëvizjes",
    sdCard: "Karta SD",
    sdCardStorageUsed: "Ruajtja e kartës SD e përdorur",
    sdhTracksShouldIncludeSoundEffect: "Pistat SDH duhet të përfshijnë etiketa efektesh zanore [si kjo] ose emra folësish (EMRI:).",
    searchContentUpdateReminder: "Kujtesa e përditësimit të përmbajtjes së kërkimit",
    searchSettings: "Cilësimet e kërkimit",
    searchSettings_2: "Cilësimet e kërkimit...",
    seconds: "sekonda",
    secret: "Sekret",
    securityAlertsWarnYouAboutUnrecognized: "Alarmet e sigurisë të paralajmërojnë për hyrje të panjohura, ndryshime fjalëkalimi dhe ndryshime 2FA edhe kur Mos Shqetëso është aktiv. Je i sigurt?",
    securityCenter: "Qendra e Sigurisë",
    seeOriginal: "Shiko Origjinalin",
    seekDuration: "Kohëzgjatja e kërkimit",
    selectFilter: "Zgjidh filtrin",
    selectQualityForEveryVideo: "Zgjidh cilësinë për çdo video",
    selfServiceTools: "Mjetet e Vetëshërbimit",
    sendDanmu: "Dërgo danmu",
    sending: "Duke dërguar...",
    sensorsWatch: "Sensorët & Ora",
    sent: "U dërgua",
    series: "Seritë",
    seriesUpdateReminders: "Kujtesat e përditësimit të serive",
    serviceNotifications: "Njoftimet e shërbimit",
    session: "Sesioni",
    set: "Vendos",
    setAppLockPinInSettings: "Vendos PIN-in e Bllokimit të Aplikacionit në Cilësime",
    setHowLongYouCanScroll: "Vendos sa gjatë mund të lëvizësh në prurjen e videove Shorts çdo ditë",
    setPin: "Vendos PIN",
    setUpTotp2fa: "Konfiguro TOTP 2FA",
    settings: "Cilësimet",
    settingsCategories: "Kategoritë e cilësimeve",
    settingsCategoryNotFound: "Kategoria e Cilësimeve Nuk U Gjet",
    sfxMasterVolume: "Volumi Kryesor SFX",
    share: "Ndaj",
    shortBookmarkDescriptionOptional: "Përshkrim i shkurtër i faqeshënuesit (opsional)...",
    shortSummaryOfYourFeedback: "Përmbledhje e shkurtër e komenteve të tua",
    shortTermProtection: "Mbrojtje Afatshkurtër",
    shortsFeedLimit: "Kufiri i prurjes Shorts",
    showAQuickShareBarAfter: "Shfaq një shirit të shpejtë ndarjeje pasi të kapësh një kuadër video brenda luajtësit.",
    showHighlightedChatNoticesWhenViewers: "Shfaq njoftime të theksuara bisede kur shikuesit arrijnë arritjet e dhuratave KuroCoin ose afisheve të animuara.",
    showSignLanguagePipOverlayWhen: "Shfaq Mbivendosjen PiP të Gjuhës së Shenjave kur është e disponueshme",
    signIn: "Hyr",
    signInRequired: "Kërkohet Hyrja",
    signInToAccount: "Hyr në Llogari",
    signInToCustomizePerChannel: "Hyr për të personalizuar alarmet e njoftimeve për kanal.",
    signInToImportSubscriptionsOr: "Hyr për të importuar abonime ose lista luajtjeje.",
    signInToManage2faPasskeys: "Hyr për të menaxhuar 2FA, passkeys dhe sesionet aktive të pajisjeve.",
    signInToManageLinkedIdentities: "Hyr për të menaxhuar identitetet e lidhura dhe nën-profilet.",
    signInToOpenPrivateVault: "Hyr për të hapur Kasafortën Private.",
    signLanguage: "Gjuha e Shenjave",
    signOut: "Dil",
    signOutAccount: "Dil nga llogaria",
    signedInKurotubeAccountInGood: "Llogari KuroTube e kyçur në gjendje të mirë",
    singleEpisode: "Episod i Vetëm",
    singleColumnVideoAutoplay: "Luajtje automatike e videove me një kolonë",
    singleTapDanmuToLikeOr: "Prek një herë danmu për të pëlqyer ose raportuar",
    sleepReminder: "Kujtesa e Gjumit",
    sleepTimer: "Kohëmatësi i Gjumit",
    sleepTimerEndedPlaybackPaused: "Kohëmatësi i gjumit përfundoi — luajtja u ndal.",
    slow: "I ngadaltë",
    small: "I vogël",
    smartDigestQuietHoursWebPush: "Përmbledhje Inteligjente, Orë të Qeta & Web Push",
    snooze10m: "Shtyje 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Disa veçori mund të mos shfaqen në ekran për shkak të vetive të ndryshme të videos",
    source: "Burimi",
    speed: "Shpejtësia",
    spoilerGuard: "Roja e Spoilerëve",
    startPlaybackWhenEnteringVideoDetails: "Fillo luajtjen kur hyn në detajet e videos",
    startTime: "Koha e Fillimit",
    startTimeHhMm: "Koha e Fillimit (HH:MM)",
    stretch: "Zgjate",
    subject: "Tema",
    submit: "Dërgo",
    submitEncounteredPlaybackIssuesWeLl: "Dërgo problemet e hasura të luajtjes, do t'i rregullojmë sa më shpejt meow~",
    subscriptionReservationNotifications: "Njoftimet e abonimit/rezervimit",
    subscriptions: "Abonimet",
    subscriptionsExportedAsOpml: "Abonimet u eksportuan si OPML",
    subtitleAiDubbing: "Titrat & Dublimi AI",
    subtitleFeedbackMode: "Modaliteti i Komenteve për Titrat",
    subtitleRepositioning: "Ripozicionimi i titrave",
    subtitleSettings: "Cilësimet e Titrave",
    subtitles: "Titrat",
    subtitlesSdhAccessibilityTracks: "Titrat, SDH & Pistat e Aksesueshmërisë",
    suggestVideosIMightLikeTo: "Sugjero video që mund të më pëlqejnë të shikoj në TV.",
    supporterRanksLevelBadges: "Renditjet e mbështetësve & distinktivët e nivelit",
    surfaceColor: "Ngjyra e Sipërfaqes",
    switchBetweenHalfFullScreenPlayer: "Ndërro midis luajtësit gjysmë / ekran i plotë përmes gjiroskopit",
    switchProfileVerifyIdentityOrManage: "Ndërro profilin, verifiko identitetin ose menaxho statusin e llogarisë",
    takoMascotAnimations: "Animacionet e Maskotës Tako",
    tapDanmuToLikeCopyEtc: "Prek danmu për të pëlqyer, kopjuar, etj.",
    tapHereToManageNotificationSettings: "Prek këtu për të menaxhuar cilësimet e njoftimeve për çdo kanal të abonuar",
    tappingHomeButtonWhileWatchingContinues: "Shtypja e butonit Kryefaqe gjatë shikimit vazhdon luajtjen në një luajtës miniaturë mbi aplikacionet e tjera",
    termsOfService: "Kushtet e Shërbimit",
    textSizeScaling: "Shkallëzimi i Madhësisë së Tekstit",
    thatNicknameIsAlreadyTaken: "Ky pseudonim është tashmë i zënë.",
    themeStudioAa451: "Studio e Temës (Roja e Kontrastit AA 4.5:1)",
    timer: "Kohëmatësi",
    today: "Sot",
    todaySScreenWatchTime24: "Koha e Ekranit & Shikimit e Sotme (24 Orë)",
    toggleCaptions: "Ndërro Titrat",
    toggleDanmaku: "Ndërro Danmaku",
    toggleDanmu: "Ndërro Danmu",
    toggleFullscreen: "Ndërro Ekranin e Plotë",
    toggleMute: "Ndërro Heshtjen",
    toggleTheaterMode: "Ndërro Modalitetin Teatër",
    top: "Krye",
    topSafeZones: "Zonat kryesore të sigurta",
    topZones: "ZONAT KRYESORE",
    totalWatchTimeReal: "KOHA TOTALE E SHIKIMIT (REALE)",
    totpCodeToDisable: "Kodi TOTP për të çaktivizuar",
    totpDisabled: "TOTP u çaktivizua.",
    totpEnabled: "TOTP u aktivizua!",
    touchTargetSize: "Madhësia e Objektivit të Prekjes",
    translationSubtitles: "Përkthimi & Titrat",
    triggersKuroMascotBreakSuggestionsDuring: "Shkakton sugjerime pushimi nga maskota Kuro gjatë shikimit të vazhdueshëm",
    tritanopiaBlueWeak: "Tritanopia (Dobësi ndaj Blu)",
    turnOff: "Çaktivizo",
    turnOffAccountSecurityNotification: "Të çaktivizohet Njoftimi i Sigurisë së Llogarisë?",
    turnOffBedtimeModeNow: "Çaktivizo Modalitetin e Gjumit Tani",
    twoFingerDoubleTapToToggle: "Prek dy herë me dy gishta për të ndërruar danmu",
    uiSoundEffectsKawaiiSfx: "Efektet Zanore të UI (SFX Kawaii)",
    uidCopied: "UID u kopjua",
    ultraHd: "Ultra HD",
    unblock: "Zhblloko",
    unblockAll: "Zhblloko të Gjitha",
    unfollowedUserMessageAlerts: "Alarmet e mesazheve të përdoruesve që nuk ndjek",
    unlockWithPasskey: "Zhblloko me Passkey",
    unset: "I pavendosur",
    untitledPlaylist: "Listë Luajtjeje pa Titull",
    updatePassword: "Përditëso Fjalëkalimin",
    updateReadyReloadToApply: "Përditësimi gati — rifresko për ta zbatuar!",
    updateRemindersForFollowedCreators: "Kujtesa përditësimi për krijuesit e ndjekur",
    updates: "Përditësimet",
    uploadAJpegPngOrWebp: "Ngarko një foto JPEG, PNG ose WebP (max 5 MB). Mund ta presësh para se ta ruash.",
    uploadOverWiFiOnly: "Ngarko vetëm përmes Wi-Fi",
    uploadServiceNotification: "Njoftimi i Shërbimit të Ngarkimit",
    useJpegPngOrWebpScreenshot: "Përdor pamje ekrani JPEG, PNG ose WebP.",
    useSdCard: "Përdor kartën SD",
    used: "përdorur",
    usedForAgeRestrictedContentVerification: "Përdoret për verifikimin e përmbajtjes me kufizim moshe.",
    valueAddedServiceNotifications: "Njoftimet e shërbimeve me vlerë të shtuar",
    vaultQuickHideEnabled: "Fshehja e Shpejtë e Kasafortës u aktivizua",
    vaultWillAutomaticallyRelockWhenYou: "Kasaforta do të ribllokohet automatikisht kur të largohesh nga kjo faqe ose të ndërrosh aplikacion.",
    verificationUnderReview: "Verifikimi Në Shqyrtim",
    verified: "I verifikuar",
    verifiedCreatorAccount: "Llogari Krijuesi e Verifikuar",
    verify: "Verifiko",
    verifyParentalAppLockPin: "Verifiko PIN-in Prindëror / të Bllokimit të Aplikacionit",
    verifying: "Duke verifikuar...",
    vertical: "Vertikal",
    videoAddedToPrivateVault: "Video u shtua në Kasafortën Private.",
    videoNotes: "Shënimet e Videos",
    videoQualityOnMobileNetworks: "Cilësia e videos në rrjetet mobile",
    videoQualityOnWiFi: "Cilësia e videos në Wi-Fi",
    videoRemovedFromVault: "Video u hoq nga Kasaforta.",
    videoShareCode: "Kodi i Ndarjes së Videos",
    videoSourceDisplaySupportCheck: "Kontrolli i Mbështetjes së Burimit të Videos & Ekranit",
    videos: "video",
    videos_2: "Video",
    volumeNormalization: "Normalizimi i Volumit",
    warmLowFrequencyPunch: "Goditje e ngrohtë me frekuencë të ulët",
    watch: "Shiko",
    watchLater: "Shiko Më Vonë",
    watchOnTv: "Shiko në TV",
    watchOnTvAlerts: "Alarmet Shiko në TV",
    watchTimeStatistics: "Statistikat e kohës së shikimit",
    watched: "U shikua",
    watchedThisWeek: "U shikua këtë javë",
    watchedToday: "U shikua sot",
    watermarkLivePreview: "Parapamja e Drejtpërdrejtë e Filigranit",
    week: "Java",
    weeklyTotal: "Totali javor",
    whenAutoplayIsEnabledASuggested: "Kur luajtja automatike është aktivizuar, një video e sugjeruar do të luhet automatikisht më pas.",
    whenEnabledNoPushNotificationsWill: "Kur aktivizohet, nuk do të merren njoftime push gjatë orëve Mos Shqetëso",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kur aktivizohet, ngacmimet e dyshuara dhe bisedat e papërshtatshme do të bllokohen automatikisht",
    whenEnabledWatermarksWillBeAdded: "Kur aktivizohet, filigranët do të shtohen në imazhet e postuara në dinamika dhe komente",
    whenEnabledYouWillReceivePush: "Kur aktivizohet, do të marrësh njoftime push ndërsa përdor aplikacionin",
    whetherToReceiveNotificationsForLikes: "Nëse do të marrësh njoftime për pëlqime dhe veprime të ngjashme",
    whoCanPostComments: "Kush mund të postojë komente",
    whoCanPostDanmu: "Kush mund të postojë danmu",
    whoCanSendPrivateMessages: "Kush mund të dërgojë mesazhe private",
    wiFiOnly: "Vetëm Wi-Fi",
    writeAShortBioOrAnime: "Shkruaj një bio të shkurtër ose citat anime...",
    yes: "Po",
    youAppearOfflineChangesAreSaved: "Dukesh offline. Ndryshimet ruhen lokalisht dhe vendosen në radhë për sinkronizim kur të rilidhesh.",
    youAreOnTheLatestVersion: "Je në versionin më të fundit (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Ende nuk je abonuar në asnjë kanal.",
    youWillReceiveNotificationsForComments: "Do të marrësh njoftime për komente, danmu (koment me plumb), etj. nga këta persona",
    yourChannel: "Kanali yt",
    yourScheduledDailyDigestIsReady: "Përmbledhja jote ditore e planifikuar është gati në Njoftime.",
    zoom: "Zmadhim",
    zoomToFillScreen: "Zmadhim për të mbushur ekranin",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Veprimi u konfirmua!",
    audioEchoWarning: "Paralajmërim për Jehonë Audio",
    closeContributionModal: "Mbyll dritaren e kontributit",
    closeFeedDialog: "Mbyll dialogun e prurjes",
    closeModal: "Mbyll dritaren",
    closeOpmlImportModal: "Mbyll dritaren e importit OPML",
    closeShareDialog: "Mbyll dialogun e ndarjes",
    confirmKurotubeAction: "Konfirmo Veprimin KuroTube",
    deleteDocument: "Fshi dokumentin",
    deleteEmail: "Fshi email-in",
    deleteVocabulary: "Fshi fjalorin",
    deviceStorageQuotaIsFullDelete: "Kuota e ruajtjes së pajisjes është plot. Fshi video lokale ose shkarkime të vjetra dhe provo përsëri.",
    dialog: "Dialog",
    documentDeleted: "Dokumenti u fshi",
    emailDeleted: "Email-i u fshi",
    externalLinkWarning: "Paralajmërim për Lidhje të Jashtme",
    failedToRemoveVideo: "Dështoi heqja e videos.",
    highlightVoteRemoved: "Vota e theksuar u hoq.",
    noteDeleted: "Shënimi u fshi",
    openDemoModal: "Hap Dritaren Demo",
    overlaysModalDrawerToastSystem: "Sistemi i Mbivendosjeve, Dritareve, Sirtarit & Njoftimeve:",
    passkeyRegistrationWasCancelledOrFailed: "Regjistrimi i passkey u anulua ose dështoi.",
    removeFromPlaylist: "Hiq nga lista e luajtjes",
    removedFromSaved: "U hoq nga të ruajturat",
    signInToCancelATime: "Hyr për të anuluar një kapsulë kohore.",
    signInToDeleteClips: "Hyr për të fshirë klipe.",
    signInToDeleteComments: "Hyr për të fshirë komente.",
    signInToRemoveYourVote: "Hyr për të hequr votën tënde.",
    takoAlwaysMakesSureDialogsLook: "Tako gjithmonë sigurohet që dialogët të duken të pastër në pajisje mobile dhe tableta!",
    takoNoticedAnUnexpectedIssueLoading: "Tako vuri re një problem të papritur gjatë ngarkimit të kësaj pamjeje. Përdor veprimet më poshtë për t'u rikuperuar.",
    thisIsAKurotubeModalDialog: "Ky është një dialog modal KuroTube me animacion të butë sustë 60FPS, bllokim lëvizjeje dhe paraqitje të qëndrueshme butonash.",
    videoRemovedFromPlaylist: "Video u hoq nga lista e luajtjes.",
    vocabularyDeleted: "Fjalori u fshi.",
    warningQualityLoweredDueToNetwork: "Paralajmërim: Cilësia u ul për shkak të rrjetit!",
    youDoNotHavePermissionTo: "Nuk ke leje për të anuluar këtë kapsulë kohore.",
    youDoNotHavePermissionTo_2: "Nuk ke leje për të fshirë këtë koment.",
  },
  notifications: {
    simulate: "+ Simulo",
    allNotificationsCleared: "Të gjitha njoftimet u pastruan",
    allNotificationsMarkedAsRead: "Të gjitha njoftimet u shënuan si të lexuara",
    allWatchActivityAndCreatorUpdates: "I gjithë aktiviteti i shikimit dhe përditësimet e krijuesve do të shfaqen këtu.",
    browserNotificationPermissionIsDeniedEnable: "Leja e njoftimeve të shfletuesit është mohuar. Aktivizoje në cilësimet e faqes së shfletuesit tënd.",
    building: "Duke ndërtuar...",
    bundleIntoDigest: "Paketo në Përmbledhje",
    clearAll: "Pastro Të Gjitha",
    clearNotifications: "Pastro njoftimet",
    clearSearch: "Pastro Kërkimin",
    digestIsCurrentlyPausedOrSnoozed: "Përmbledhja është aktualisht e ndalur ose e shtyrë.",
    digestSnoozedFor2Hours: "Përmbledhja u shty për 2 orë.",
    hideThisNotification: "Fshih këtë njoftim",
    items: "artikuj",
    justNow: "Pak më parë",
    loadingMoreNotifications: "Duke ngarkuar më shumë njoftime...",
    localNotificationPermissionIsAvailableBut: "Leja lokale e njoftimeve është e disponueshme, por shtytja në sfond VAPID / FCM nuk është konfiguruar në këtë kohëzgjatje lokale — shtytja në distancë në sfond kur është mbyllur kërkon vendosje në server.",
    markAllAsRead: "Shëno të gjitha si të lexuara",
    markAsUnread: "Shëno si të palexuar",
    moveToDigest: "Zhvendos te Përmbledhja",
    muteChannel: "Hesht Kanalin",
    newText: "i ri",
    newEpisodes: "episode të reja",
    newNotificationReceived: "U mor një njoftim i ri!",
    newVideos: "video të reja",
    noMatchingResults: "Nuk ka rezultate që përputhen",
    noUnreadNotifications: "Nuk ka njoftime të palexuara",
    notificationHidden: "Njoftimi u fsheh",
    notificationOptions: "Opsionet e Njoftimeve",
    notificationRemoved: "Njoftimi u hoq",
    notificationSettings: "Cilësimet e njoftimeve",
    notificationsCleared: "Njoftimet u pastruan",
    openFull: "Hap të Plotë →",
    optionsMenu: "Menuja e Opsioneve",
    priority: "Prioriteti",
    priority_2: "Prioriteti: ",
    quietHoursActive: "Orët e Qeta Aktive",
    quietHoursFormatMustBeHh: "Formati i orëve të qeta duhet të jetë HH:mm (00:00 - 23:59).",
    readAll: "Lexo të Gjitha",
    removeChannelPriority: "Hiq Prioritetin e Kanalit",
    removePriority: "Hiq Prioritetin",
    searchNotifications: "Kërko Njoftime",
    searchNotifications_2: "Kërko njoftime...",
    signInToSaveChannelRules: "Hyr për të ruajtur rregullat e kanalit.",
    signInToYourAccountTo: "Hyr në llogarinë tënde për të ruajtur preferencat e njoftimeve.",
    simulateIncomingNotification: "Simulo njoftimin hyrës",
    smartDigest: "Përmbledhje Inteligjente",
    snooze2h: "Shtyje 2h",
    tapToCollapse: "Prek për të palosur",
    thisBrowserAndroidWebviewDoesNot: "Ky shfletues / WebView i Android nuk mbështet API-në e Njoftimeve Web. Alarmet do të dërgohen ende në njoftimet e tua brenda aplikacionit.",
    unread: "I palexuar",
    viewAllNotifications: "Shiko Të Gjitha Njoftimet",
    watchNow: "Shiko Tani",
    webPushIsReadyToReceive: "Web Push është gati për të marrë njoftime kur lejohet.",
  },
  states: {
    aBExperimentNotFound: "Eksperimenti A/B nuk u gjet.",
    aBVariantNotFound: "Varianti A/B nuk u gjet.",
    clipNotFoundOrHiddenBy: "Klipi nuk u gjet ose u fsheh nga moderimi.",
    commentOrPhotoCannotBeEmpty: "Komenti ose fotoja nuk mund të jetë bosh.",
    componentFailedToLoad: "Komponenti dështoi të ngarkohej",
    danmakuTextCannotBeEmpty: "Teksti Danmaku nuk mund të jetë bosh.",
    deviceIsStillOfflineCheckWi: "Pajisja është ende offline. Kontrollo Wi-Fi ose modalitetin e aeroplanit.",
    duetRecordingFileIsEmptyOr: "Skedari i regjistrimit të duetit është bosh ose nuk është regjistruar ende.",
    emptyFile0BytesPleaseChoose: "Skedar bosh (0 bajt). Zgjidh një skedar video të vlefshëm.",
    failedToChangeRole: "Dështoi ndryshimi i rolit",
    failedToCopyJson: "Dështoi kopjimi i JSON",
    failedToDownloadFeed: "Dështoi shkarkimi i prurjes.",
    failedToExportData: "Dështoi eksportimi i të dhënave: ",
    failedToJoinVoiceChat: "Dështoi bashkimi në bisedën zanore.",
    failedToLoadBundledDemoVideo: "Dështoi ngarkimi i aseteve të videos demo të paketuar",
    failedToLoadImageForCompression: "Dështoi ngarkimi i imazhit për ngjeshje",
    failedToLoadVideoSegment: "Dështoi ngarkimi i segmentit të videos!",
    failedToLoadXmlFeed: "Dështoi ngarkimi i prurjes XML.",
    failedToOpenMicrophone: "Dështoi hapja e mikrofonit.",
    failedToPublishReactionDuet: "Dështoi publikimi i Duetit të Reagimit.",
    failedToReadOpmlFile: "Dështoi leximi i skedarit OPML.",
    failedToRecordCardReview: "Dështoi regjistrimi i shqyrtimit të kartës.",
    failedToRunOpmlImport: "Dështoi ekzekutimi i importit OPML.",
    failedToSubmitContribution: "Dështoi dërgimi i kontributit.",
    failedToSubmitHighlightVote: "Dështoi dërgimi i votës së theksuar.",
    failedToSubmitReportPleaseSign: "Dështoi dërgimi i raportit. Hyr më parë.",
    failedToSubmitSuggestion: "Dështoi dërgimi i sugjerimit.",
    failedToUpdatePlaylist: "Dështoi përditësimi i listës së luajtjes",
    failedToVote: "Dështoi votimi.",
    inboxEmpty: "Kutia Hyrese Bosh",
    inputWithError: "Hyrje me Gabim",
    interactiveEventNotFoundForThis: "Ngjarja interaktive nuk u gjet për këtë video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube është projektuar me performancë 60FPS, izolim Error Boundary, mbështetje shumëgjuhëshe dhe paraqitje responsive në telefona, tableta, desktop dhe ekrane ultrawide.",
    loadingOembed: "Duke ngarkuar oEmbed...",
    loadingPlaylists: "Duke ngarkuar listat e luajtjes...",
    loadingTopicPosts: "Duke ngarkuar postimet e temës...",
    loadingXmlFeed: "Duke ngarkuar prurjen XML...",
    loadingYourStudyDeck: "Duke ngarkuar kuvertën tënde të studimit...",
    loading: "Duke u ngarkuar...",
    noCommunityMarkerSuggestionsForThis: "Ende nuk ka sugjerime shënuesish komuniteti për këtë video.",
    noMomentClipsForThisEpisode: "Ende nuk ka klipe momentesh për këtë episod",
    noNotesOrBookmarksYet: "Ende nuk ka shënime ose faqeshënues",
    noPasskeysRegisteredOnThisAccount: "Ende nuk ka Passkeys të regjistruar në këtë llogari.",
    noPublicItemsAvailableForThis: "Ende nuk ka artikuj publikë të disponueshëm për këtë prurje.",
    noSavedPlaylistsYetCreateYour: "Ende nuk ka lista të ruajtura luajtjeje. Krijo listën tënde të parë më poshtë.",
    noSavedVocabularyYet: "Ende Nuk Ka Fjalor të Ruajtur",
    noVideosFromFollowedChannelsYet: "Ende Nuk Ka Video nga Kanalet e Ndjekura",
    noVideosInDatabaseYet: "Ende Nuk Ka Video në Bazën e të Dhënave",
    noteContentOrBookmarkLabelCannot: "Përmbajtja e shënimit ose etiketa e faqeshënuesit nuk mund të jetë bosh.",
    offlineModeNoInternetConnectionShowing: "Modaliteti Offline — Nuk ka lidhje interneti. Duke treguar të dhënat lokale të ruajtura.",
    originalSourceVideoNotFound: "Videoja origjinale burimore nuk u gjet.",
    playlistNameCannotBeEmpty: "Emri i listës së luajtjes nuk mund të jetë bosh.",
    playlistNotFound: "Lista e luajtjes nuk u gjet.",
    schemaValidationFailed: "Vlerësimi i skemës dështoi",
    sourceVideoNotFound: "Videoja burimore nuk u gjet.",
    studyCardNotFound: "Karta e studimit nuk u gjet.",
    suggestionNotFound: "Sugjerimi nuk u gjet.",
    thisPlaylistHasNoVideosYet: "Kjo listë luajtjeje ende nuk ka video.",
    timeCapsuleCommentCannotBeEmpty: "Komenti i kapsulës kohore nuk mund të jetë bosh.",
    timeCapsuleNotFound: "Kapsula kohore nuk u gjet.",
    uploadingContribution: "Duke ngarkuar kontributin...",
    useVideoOptionsToDownloadOffline: "Përdor opsionet e videos për të shkarkuar offline.",
    userSessionNotFound: "Sesioni i përdoruesit nuk u gjet.",
    vocabularyEntryNotFound: "Hyrja e fjalorit nuk u gjet.",
    wordOrPhraseCannotBeEmpty: "Fjala ose fraza nuk mund të jetë bosh.",
  },
  player: {
    follow: "+ Ndiq",
    msg_1DayAgo: "1 ditë më parë",
    about: "Rreth",
    active: "aktiv",
    adaptsToVideoSourceResolutionScreen: "Përshtatet me rezolucionin e burimit të videos & ekranin",
    advanceLyrics025Seconds: "Avanco tekstet 0.25 sekonda",
    audioDubbingTrack: "Pista Audio e Dublimit",
    audioModeActive: "Modaliteti Audio Aktiv",
    audioTrackChanged: "Pista audio u ndryshua.",
    authenticationRequired: "Kërkohet autentifikimi.",
    backToHome: "Kthehu te Kryefaqja",
    backToMenu: "Kthehu te menuja",
    backgroundPlay: "Luajtje në sfond",
    backgroundPlayDisabled: "Luajtja në sfond u çaktivizua",
    backgroundPlayEnabled: "Luajtja në sfond u aktivizua",
    beTheFirstToComment: "Ji i pari që komenton!",
    beTheFirstToSuggest: "Ji i pari që sugjeron",
    bedtimeModeActiveAutoplayPaused: "Modaliteti i gjumit aktiv — luajtja automatike u ndal.",
    best560SecondHighlightMomentsStraight: "Momentet më të mira theksore 5–60 sekonda direkt nga luajtësi vendas",
    bookmarkSaved: "Faqeshënuesi u ruajt!",
    brightness: "Ndriçimi",
    browserWirelessDisplayPickerAvailable: "Zgjedhësi i ekranit pa tel i shfletuesit është i disponueshëm.",
    bufferingVideo: "Duke ruajtur videon në bufer",
    by: "nga",
    canvasStreamIsNotSupportedOn: "Transmetimi Canvas nuk mbështetet në këtë pajisje.",
    captionFileIsInvalidAndCould: "Skedari i titrave është i pavlefshëm dhe nuk mund të analizohej plotësisht.",
    cardTitleEGCharacterName: "Titulli i kartës (p.sh. Emri i personazhit, titulli OST...)",
    castTargetPromptCompleted: "Kërkesa e destinacionit të transmetimit u krye.",
    cellularNetworkDetectedChoosePlaybackQuality: "U zbulua rrjet celular — zgjidh cilësinë e luajtjes.",
    character: "Personazhi",
    checkingAudioDubbingTracks: "Duke kontrolluar pistat audio të dublimit...",
    clearScreen: "Pastro Ekranin",
    clearSearch: "Pastro kërkimin",
    clearXRaySearch: "Pastro kërkimin X-Ray",
    clipContainsSpoilers: "Klipi Përmban Spoilerë",
    clipDeleted: "Klipi u fshi.",
    clipLinkCopiedToClipboard: "Lidhja e klipit u kopjua në clipboard!",
    clip: "Klip:",
    clippedBy: "Klipuar nga",
    closeCard: "Mbyll kartën",
    closeComments: "Mbyll komentet",
    closeDescription: "Mbyll përshkrimin",
    closeDetails: "Mbyll detajet",
    closeEndScreen: "Mbyll Ekranin e Fundit",
    closeFeedback: "Mbyll komentet",
    closeLyricsPanel: "Mbyll panelin e teksteve",
    closeMenu: "Mbyll menynë",
    closeMiniplayer: "Mbyll miniplayerin",
    closeSignLanguageWindow: "Mbyll dritaren e gjuhës së shenjave",
    closeXRay: "Mbyll X-Ray",
    commentDeleted: "Komenti u fshi",
    commentPosted: "Komenti u postua!",
    commentReported: "Komenti u raportua",
    communityClips: "Klipet e Komunitetit",
    communityTrackContributors: "Kontribuesit e Pistave të Komunitetit",
    containsSpoiler: "Përmban Spoiler",
    containsSpoilers: "Përmban Spoilerë",
    contributionsHub: "Qendra e Kontributeve →",
    copyFailed: "Kopjimi dështoi",
    createShortNow: "Krijo Short Tani",
    creatorAuthenticationRequired: "Kërkohet autentifikimi i krijuesit.",
    creatorsCanUploadLrcEnhancedLrc: "Krijuesit mund të ngarkojnë skedarë .LRC, LRC të Përmirësuar (<mm:ss.xx>) ose .VTT përmes Menaxherit të Pistave në Studio.",
    dailyShortsLimitReached: "Kufiri Ditor i Shorts u Arrit",
    danmakuIsDisabledByTheCreator: "Danmaku është çaktivizuar nga krijuesi.",
    danmuColor: "Ngjyra e Danmu:",
    danmuCopied: "Danmu u kopjua",
    danmuDisabled: "Danmu u Çaktivizua",
    danmuLiked: "Danmu u pëlqye",
    danmuPosted: "Danmu u postua!",
    danmuReported: "Danmu u raportua",
    danmuSent: "Danmu u dërgua!",
    danmuUnliked: "Danmu u hoq nga pëlqimet",
    defaultView: "Pamja e Parazgjedhur",
    delayLyrics025Seconds: "Vonoj tekstet 0.25 sekonda",
    describeTypoTranslationFixOrTiming: "Përshkruaj gabim shtypi, rregullim përkthimi ose zhvendosje kohore...",
    describeYourFeedbackOrIssue: "Përshkruaj komentet ose problemin tënd...",
    dislike: "Nuk më pëlqen",
    dismissReminder: "Hidhe poshtë kujtesën",
    donTRecommendThisChannel: "Mos rekomando këtë kanal",
    downloadBlockedWiFiOnlyDownload: "Shkarkimi u bllokua: Politika e shkarkimit vetëm Wi-Fi është aktive në celular.",
    editedApprovedByOwner: "Redaktuar & miratuar nga pronari.",
    embedUnavailable: "Ngulitja Nuk Është e Disponueshme",
    embeddingIsNotAllowedForThis: "Ngulitja nuk lejohet për këtë video.",
    endS: "Fundi (s)",
    endSeconds: "Fundi (sekonda)",
    endScreenRecommendations: "Rekomandimet e Ekranit të Fundit",
    endTimeMustBeGreaterThan: "Koha e fundit duhet të jetë më e madhe se koha e fillimit.",
    enterParentalPin: "Fut PIN-in Prindëror",
    errorLoadingMedia: "Gabim gjatë ngarkimit të medias.",
    exitFullscreen: "Dil nga ekrani i plotë",
    exitFullscreenKaraokeView: "Dil nga pamja karaoke me ekran të plotë",
    expandPlayer: "Zgjero luajtësin",
    factDescriptionOrContextForThis: "Përshkrimi i faktit ose konteksti për këtë vulë kohore...",
    failedSendingFeedback: "Dështoi dërgimi i komenteve",
    failedToCancelTimeCapsule: "Dështoi anulimi i kapsulës kohore.",
    failedToCaptureVideoFrame: "Dështoi kapja e kuadrit të videos.",
    failedToCreateScreenshotImageFile: "Dështoi krijimi i skedarit të imazhit të pamjes së ekranit.",
    failedToDeleteClip: "Dështoi fshirja e klipit.",
    failedToLoadEmbedPlayer: "Dështoi ngarkimi i luajtësit të ngulitur.",
    failedToLoadLyricsFile: "Dështoi ngarkimi i skedarit të teksteve.",
    failedToLoadLyricsTrack: "Dështoi ngarkimi i pistës së teksteve.",
    failedToLoadShortVideo: "Dështoi ngarkimi i videos Short",
    failedToPostComment: "Dështoi postimi i komentit",
    failedToRecordVideoLoop: "Dështoi regjistrimi i lakut të videos.",
    failedToRestartInteractiveStoryPath: "Dështoi rinisja e shtegut interaktiv të historisë.",
    failedToSaveNote: "Dështoi ruajtja e shënimit.",
    failedToSaveOffline: "Dështoi ruajtja offline",
    failedToScheduleTimeCapsule: "Dështoi planifikimi i kapsulës kohore.",
    failedToSendXRaySuggestion: "Dështoi dërgimi i sugjerimit X-Ray.",
    failedToUpdateTimeCapsule: "Dështoi përditësimi i kapsulës kohore.",
    featuredClip: "Klipi i Veçantë",
    follow_2: "Ndiq",
    followYourFavoriteCreatorsSoTheir: "Ndiq krijuesit e tu të preferuar që videot e tyre të shkurtra të shfaqen në këtë skedë.",
    followers: "Ndjekësit",
    following: "Duke ndjekur",
    frameSavedToDevice: "Kuadri u ruajt në pajisje.",
    fullscreen: "Ekran i plotë",
    fullscreenKaraokeMode: "Modaliteti karaoke me ekran të plotë",
    fullscreenKaraokeMode_2: "Modaliteti Karaoke me Ekran të Plotë",
    hiddenFromRecommendations: "I fshehur nga rekomandimet",
    highlights: "Pikat Kryesore",
    highlightsReelFinishedPlaying: "Reel-i i pikave kryesore përfundoi luajtjen.",
    includeActiveSubtitleOverlay: "Përfshi mbivendosjen aktive të titrave",
    instrumentalMode: "Modaliteti Instrumental",
    instrumentalUnavailable: "Instrumentali Nuk Është i Disponueshëm",
    invalidCaptionFile: "Skedar i pavlefshëm titrash:",
    invalidVideoId: "ID e pavlefshme videoje.",
    invalidXRayCardCategory: "Kategori e pavlefshme e kartës X-Ray.",
    invalidXRayCardImageUrl: "URL e pavlefshme e imazhit të kartës X-Ray.",
    jumpTo: "Kërce te",
    kurotubeClip: "Klip KuroTube",
    likeClip: "Pëlqe klipin",
    likeShort: "Pëlqe Short-in",
    linkCopiedToClipboard: "Lidhja u kopjua në clipboard",
    linkMustBeAValidHttp: "Lidhja duhet të jetë një URL e vlefshme http(s) ose rutë e brendshme (/watch/...).",
    loadingAndParsingLyrics: "Duke ngarkuar dhe analizuar tekstet...",
    loadingKurotubeEmbedPlayer: "Duke ngarkuar luajtësin e ngulitur KuroTube...",
    loadingKurotubeShorts916: "Duke ngarkuar KuroTube Shorts 9:16...",
    loadingSubtitleLanguages: "Duke ngarkuar gjuhët e titrave...",
    loadingVideo: "Duke ngarkuar videon...",
    locationSetting: "Vendndodhja / Cilësimi",
    lockScreen: "Blloko ekranin",
    lockedTapLock: "I bllokuar • Prek bllokimin",
    loopMax5s: "Lak (Max 5s)",
    loopDuration: "Kohëzgjatja e Lakut",
    loopThisLine: "Përserit Këtë Rresht:",
    lyrics: "Tekstet",
    lyricsFileContentIsEmptyOr: "Përmbajtja e skedarit të teksteve është bosh ose e palexueshme.",
    lyricsFormatWarnings: "Paralajmërimet e Formatit të Teksteve",
    manageTimeSettings: "Menaxho Cilësimet e Kohës",
    markDanmuAsSpoiler: "Shëno Danmu si Spoiler",
    markdownNoteSaved: "Shënimi Markdown u ruajt!",
    markedAsNotInterested: "U shënua si Nuk Më Intereson",
    mediarecorderRecordingIsNotSupportedOn: "Regjistrimi MediaRecorder nuk mbështetet në këtë shfletues.",
    minimizeToMiniplayer: "Minimizo te Miniplayeri",
    musicOst: "Muzikë / OST",
    newText: "I ri",
    nextEpisode: "Episodi tjetër",
    noCastDevicesFoundOnCurrent: "Nuk u gjetën pajisje Cast në rrjetin aktual.",
    noClipsPublishedYet: "Ende nuk ka klipe të publikuara",
    noInstrumentalAudioTrackProvidedBy: "Nuk ka pistë audio instrumentale të ofruar nga krijuesi.",
    noLiveShortsRightNow: "Nuk Ka Shorts të Drejtpërdrejtë Tani",
    noLyricsTrackYet: "Ende nuk ka pistë tekstesh",
    noMessagesInTheWaitingRoom: "Ende nuk ka mesazhe në dhomën e pritjes. Përshëndet krijuesin dhe shikuesit e tjerë!",
    noNativeCastReceiverAvailableIn: "Nuk ka marrës vendas Cast të disponueshëm në këtë WebView.",
    noShortsFromFollowedChannelsYet: "Ende Nuk Ka Shorts nga Kanalet e Ndjekura",
    noSyncedLyricsHaveBeenAdded: "Ende nuk janë shtuar tekste të sinkronizuara në këtë video.",
    noValidTimestampedLyricLinesFound: "Nuk u gjetën rreshta të vlefshëm tekstesh me vulë kohore në këtë pistë.",
    noXRayCardsMatchYour: "Asnjë kartë X-Ray nuk përputhet me filtrin tënd.",
    notInterested: "Nuk më intereson",
    noteTheCreatorHasNotUploaded: "Shënim: Krijuesi ende nuk ka ngarkuar një pistë audio instrumentale të dedikuar për këtë video.",
    nowShowing: "DUKE U SHFAQUR TANI",
    onlyTheVideoOwnerCanEdit: "Vetëm pronari i videos mund të redaktojë kartat zyrtare X-Ray.",
    onlyTheVideoOwnerCanModerate: "Vetëm pronari i videos mund të moderojë sugjerimet e kartave X-Ray.",
    openAnyVideoAndPressThe: "Hap çdo video dhe shtyp butonin Klip në luajtës për të prerë një segment 5–60 sekonda.",
    openSourceVideo: "Hap Videon Burimore",
    original: "Origjinal",
    originalAudio: "Audio origjinale",
    originalAudio_2: "Audio Origjinale",
    originalBy: "Origjinali nga ",
    originalVideo: "Video Origjinale",
    originalVideoResolutionStream: "Transmetimi i rezolucionit origjinal të videos",
    ownerDisabledCapturesForThisVideo: "Pronari çaktivizoi kapjet për këtë video.",
    pauseVideo: "Ndalo videon",
    pictureInPictureIsDisabledIn: "Foto-në-Foto është çaktivizuar në Cilësimet e Luajtjes.",
    pictureInPictureUnavailable: "Foto-në-Foto nuk është e disponueshme",
    playClipSegment: "Luaj Segmentin e Klipit",
    playShort: "Luaj Short",
    playVideo: "Luaj videon",
    playbackEnded: "Luajtja përfundoi.",
    playbackFeedbackSubmitted: "Komentet e luajtjes u dërguan!",
    playbackPosition: "Pozicioni i luajtjes",
    playerSettings: "Cilësimet e luajtësit",
    playingVideo: "Duke luajtur videon.",
    position: "Pozicioni",
    premiereLive: "Premiere Live",
    premiereWaitingRoom: "DHOMA E PRITJES PREMIERE",
    preparingMedia: "Duke përgatitur median...",
    quickShare: "Ndarje e Shpejtë",
    readyToScanForRemotePlayback: "Gati për të skanuar për Luajtje në Distancë / ekran të jashtëm.",
    recordedLoopOutputIsEmptyEnsure: "Dalja e lakut të regjistruar është bosh. Sigurohu që videoja po luhet dhe mbështet CORS.",
    reference: "Referenca",
    rejectedByVideoOwner: "U refuzua nga pronari i videos.",
    releaseToMinimize: "Lësho për të Minimizuar",
    resetLyricsOffset: "Rivendos zhvendosjen e teksteve",
    resizeSignLanguageWindow: "Ndrysho madhësinë e dritares së gjuhës së shenjave",
    restart: "Rinis",
    retakeFrame: "Rimerr Kuadrin",
    revealClip: "Zbulo Klipin",
    revealVideo: "Zbulo Videon",
    sceneXRay: "X-Ray i Skenës",
    scheduledPremiere: "Premiere e planifikuar:",
    screenLockedTapLockToUnlock: "Ekrani u bllokua. Prek bllokimin për të zhbllokuar.",
    screenshotFrame: "Kuadri i pamjes së ekranit",
    screenshotQuickSharingIsActive: "Ndarja e Shpejtë e Pamjes së Ekranit është aktive",
    searchCharactersVoiceActorsMusicOr: "Kërko personazhe, aktorë zëri, muzikë ose kuriozitete...",
    searchClipTitleSourceVideoOr: "Kërko titullin e klipit, videon burimore ose krijuesin...",
    searchClips: "Kërko klipe",
    searchShorts: "Kërko Shorts",
    searchTitleCreatorOrTag: "Kërko titull, krijues ose #etiketa...",
    segments: "Segmentet",
    selectAudioTrack: "Zgjidh Pistën Audio",
    selectLyricsTrack: "Zgjidh pistën e teksteve",
    selectSubtitles: "Zgjidh Titrat",
    send: "Dërgo",
    sendComment: "Dërgo komentin",
    sendFeedback: "Dërgo komente",
    sendShortsFeedback: "Dërgo Komente për Shorts",
    sent: "U dërgua!",
    settingsMenu: "Menuja e cilësimeve",
    shareClip: "Ndaj klipin",
    shortDescription: "Përshkrim i Shkurtër",
    shortNotFound: "Short-i Nuk U Gjet",
    shortSubtitleOptionalEGCv: "Nëntitull i shkurtër (opsional, p.sh. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Kërkohet përshkrimi i shkurtër i kartës X-Ray.",
    shortsOptions: "Opsionet e Shorts",
    shortsVideoOptions: "Opsionet e Videos Shorts",
    showAllShorts: "Trego Të Gjitha Shorts",
    showScreenUi: "Trego UI-në e Ekranit",
    showShort: "Trego Short-in",
    showUi: "Trego UI",
    sign: "Shenjë",
    signInToBlock: "Hyr për të bllokuar",
    signInToFollow: "Hyr për të ndjekur",
    signInToLikeClips: "Hyr për të pëlqyer klipe.",
    signInToReact: "Hyr për të reaguar",
    signInToReport: "Hyr për të raportuar",
    signInToSaveStoryChoices: "Hyr për të ruajtur zgjedhjet e historisë.",
    signInToSendPremiereChat: "Hyr për të dërguar bisedë Premiere.",
    signInWithAnActiveAccount: "Hyr me një llogari aktive për të menaxhuar kartat X-Ray.",
    signInWithAnActiveAccount_2: "Hyr me një llogari aktive për të dërguar një sugjerim karte X-Ray.",
    signLanguageInterpreter: "Përkthyesi i Gjuhës së Shenjave",
    signLanguageWindowUseArrowKeys: "Dritarja e Gjuhës së Shenjave (përdor tastet shigjetë për të lëvizur)",
    skip: "Kapërce",
    sleepModeActiveAutoPlayPaused: "Modaliteti i gjumit aktiv — luajtja automatike u ndal.",
    sleepTimerFinishedPlaybackPaused: "Kohëmatësi i gjumit përfundoi, luajtja u ndal.",
    spoilerGuardActiveTapToReveal: "Roja e Spoilerëve aktive — prek videon për të zbuluar",
    spoilerGuardIsHidingThisShort: "Roja e Spoilerëve po fsheh këtë Short për të mbrojtur përvojën tënde të shikimit.",
    spoilerHeavyVideo: "Video me Shumë Spoilerë",
    startS: "Fillimi (s)",
    startAndEndTimesMustBe: "Koha e fillimit dhe e fundit duhet të jenë numra jo-negativë.",
    stopLoop: "Ndalo Lakun",
    style: "Stili:",
    subOff: "Titra Jo",
    submitToModerationQueue: "Dërgo në Radhën e Moderimit",
    submittingSuggestion: "Duke dërguar Sugjerimin...",
    subtitleFeedback: "Komentet për Titrat",
    subtitleFeedbackSent: "Komentet për titrat u dërguan!",
    subtitlesChanged: "Titrat u ndryshuan.",
    subtitlesOff: "Titrat jo",
    suggestCard: "Sugjero Kartë",
    suggestXRayCardToCreator: "Sugjero Kartë X-Ray te Krijuesi",
    switchToVideo: "Kalo te Videoja",
    switchedBackToOriginalVocals: "U kthye te vokalet origjinale",
    switchedToOriginalAudioText: "U kalua te audio & teksti origjinal",
    syncAdjustment: "Rregullimi i Sinkronizimit",
    syncedLyricsKaraoke: "Tekste të Sinkronizuara & Karaoke",
    syncedLyricsKaraokeMode: "Modaliteti i Teksteve të Sinkronizuara & Karaoke",
    tapPlayToStartPlayback: "Prek Luaj për të filluar luajtjen",
    tapToReveal: "Prek për të zbuluar",
    tapToRevealClip: "Prek për të Zbuluar Klipin",
    tapToRevealThisXRay: "Prek për të zbuluar këtë info X-Ray",
    theVideoOwnerDisabledFrameLoop: "Pronari i videos çaktivizoi kapjen e kuadrove & lakut për këtë video.",
    theaterMode: "Modaliteti Teatër",
    thisSdhSubtitleTrackHasA: "Kjo pistë titrash SDH ka një format të dëmtuar ose të pavlefshëm të vulës kohore.",
    thisVideoDoesNotHaveAny: "Kjo video ende nuk ka pista gjuhësore titrash.",
    thisVideoIsMarkedAsSpoiler: "Kjo video është shënuar si me shumë spoilerë nga krijuesi i saj.",
    thisVideoOnlyProvidesOriginalAudio: "Kjo video ofron vetëm audio origjinale pa pista shtesë audio dublimi.",
    thisWebviewDoesNotExposeNative: "Ky WebView nuk ekspozon API-në vendase të Luajtjes në Distancë. Kopjo lidhjen më poshtë për ta hapur në një TV ose luajtës të jashtëm.",
    timeCapsuleCancelled: "Kapsula kohore u anulua.",
    timeCapsuleScheduled: "Kapsula kohore u planifikua!",
    timeCapsuleUpdated: "Kapsula kohore u përditësua.",
    toChat: "Te Biseda",
    toggleSignLanguagePip: "Ndërro PiP të Gjuhës së Shenjave",
    toggleSubtitles: "Ndërro titrat",
    translation: "Përkthimi",
    trending: "Në Trend",
    tryAgain: "Provo Përsëri",
    unavailable: "I padisponueshëm",
    unlockScreen: "Zhblloko ekranin",
    unlockViaLevelOrCoinShop: "Zhblloko përmes Nivelit ose Dyqanit të Monedhave",
    unlockWithPin: "Zhblloko me PIN",
    unmute: "Hiq heshtjen",
    upNext: "Më Pas",
    uploaded: "U ngarkua",
    verifiedCreator: "Krijues i Verifikuar",
    verifyPinExtend: "Verifiko PIN-in & Zgjate",
    videoEnded: "Videoja përfundoi",
    videoFailedToLoadCheckConnection: "Videoja dështoi të ngarkohej. Kontrollo lidhjen ose rifresko.",
    videoFramePreview: "Parapamja e kuadrit të videos",
    videoIsNotReadyToCapture: "Videoja nuk është gati për kapje.",
    videoLoopSaved: "Laku i videos u ruajt.",
    videoMiniplayer: "Miniplayeri i videos",
    videoPaused: "Videoja u ndal",
    videoPaused_2: "Videoja u ndal.",
    videoPlaying: "Videoja po luhet",
    videoQuality: "Cilësia e videos",
    videoSceneXRay: "X-Ray i Skenës së Videos",
    videoSourceDoesNotAllowCanvas: "Burimi i videos nuk lejon regjistrimin Canvas (CORS).",
    videoSourceIsRestrictedByCors: "Burimi i videos është i kufizuar nga CORS kështu që kuadri nuk mund të eksportohet.",
    viewOriginal: "Shiko Origjinalin",
    viewReset: "Rivendos Pamjen",
    vocalsOffInstrumental: "Vokalet: Jo (Instrumental)",
    voiceActor: "Aktori i Zërit",
    volume: "Volumi",
    waitingRoomActive: "Dhoma e Pritjes Aktive",
    watchFull: "Shiko të Plotën",
    watchLater: "Shiko më vonë",
    watchOnKurotube: "Shiko në KuroTube",
    watchPartyRoom: "Dhoma e Festës së Shikimit",
    watching: "duke shikuar",
    webpCompact: "WebP (Kompakt)",
    willPauseAtEndOfEpisode: "Do të ndalet në fund të episodit",
    writeAComment: "Shkruaj një koment...",
    writeALiveChatMessage: "Shkruaj një mesazh bisede të drejtpërdrejtë...",
    xRayCardSuggestionNotFound: "Sugjerimi i kartës X-Ray nuk u gjet.",
    xRayCardSuggestionSentTo: "Sugjerimi i kartës X-Ray u dërgua në radhën e shqyrtimit të krijuesit.",
    xRayCardTitleIsRequired: "Kërkohet titulli i kartës X-Ray.",
    xRayCardTitleMustBe: "Titulli i kartës X-Ray duhet të jetë 80 karaktere ose më pak.",
    xRayVideoInfo: "Info e Videos X-Ray",
  },
  downloads: {
    allOfflineVideosRemoved: "Të gjitha videot offline u hoqën",
    allOfflineVideosWereRemovedDownload: "Të gjitha videot offline u hoqën. Shkarko videot e tua të preferuara për t'i shikuar pa të dhëna mobile.",
    deleteAllDownloadedVideos: "Të fshihen të gjitha videot e shkarkuara?",
    downloadPausedBecauseDownloadOverWi: "Shkarkimi u ndal sepse \"Shkarko vetëm përmes Wi-Fi\" është aktivizuar në një lidhje celulare.",
    downloaded: "U shkarkua",
    downloads: "Shkarkimet",
    fileSize: "Madhësia e Skedarit",
    formatCodec: "Formati & Kodeku",
    free: "Falas",
    internalAppStorage: "Ruajtja e Brendshme e Aplikacionit",
    loadingMoreDownloadedVideos: "Duke ngarkuar më shumë video të shkarkuara...",
    manage: "Menaxho",
    noDownloadedVideosYet: "Ende Nuk Ka Video të Shkarkuara",
    noOfflineVideosToPlay: "Nuk ka video offline për të luajtur",
    offlineDemoDownloadsRestored: "Shkarkimet demo offline u rikthyen",
    offlineFileDetails: "Detajet e Skedarit Offline",
    offlineVideoOptions: "Opsionet e videos offline",
    playAll: "Luaj të Gjitha",
    playOfflineVideo: "Luaj Video Offline",
    playingOffline: "Duke luajtur offline",
    removeFromOfflineStorage: "Hiq nga Ruajtja Offline",
    restoreOfflineDemoCollection: "Rikthe Koleksionin Demo Offline",
    smartRecommendedDownloads: "Shkarkime Inteligjente të Rekomanduara",
    storage: "Ruajtja",
    targetQuality: "Cilësia e Synuar",
    title: "Titulli",
    videosBelowCanBePlayedAnytime: "Videot më poshtë mund të luhen në çdo kohë pa lidhje interneti ose të dhëna mobile.",
    wiFiOnlyOn: "Vetëm Wi-Fi Aktive",
    yesDeleteAll: "Po, Fshi të Gjitha",
  },
  community: {
    attachment: "[Bashkëngjitje]",
    add: "+ Shto",
    addWatchlist: "+ Shto Listë Shikimi",
    msg_1Hour: "+1 Orë",
    msg_30Coins: "+30 Monedha",
    msg_1TapFill: "Mbushje me 1 Prekje",
    msg_100Completed: "100% u krye",
    msg_15Seconds: "15 sekonda",
    msg_2DaysAgo: "2 ditë më parë",
    msg_25VotingOptions: "2–5 opsione votimi",
    msg_30Seconds: "30 sekonda",
    msg_5DaysAgo: "5 ditë më parë",
    msg_5Seconds: "5 sekonda",
    msg_60Seconds: "60 sekonda",
    accept: "Prano",
    acceptRequest: "Prano kërkesën",
    accountIsRestricted: "Llogaria është e kufizuar.",
    activeTitles: "Tituj Aktivë",
    addAShortNoteOptional: "Shto një shënim të shkurtër (opsional)...",
    addChannels: "Shto Kanale",
    addPoll: "Shto sondazh",
    addToCategory: "Shto në kategori",
    addToPlaylist: "Shto në Listën e Luajtjes",
    addYourQuoteComment: "Shto komentin tënd citues...",
    addedToWatchLater: "U shtua te Shiko Më Vonë",
    airing: "DUKE U TRANSMETUAR",
    airingNow: "Duke u Transmetuar Tani",
    allHours: "Të Gjitha Orët",
    allSubscriptions: "Të gjitha abonimet",
    allowFollowersToParticipateBySending: "Lejo ndjekësit të marrin pjesë duke dërguar postime dhe përgjigje",
    allowFollowersToSubmitPostsIn: "Lejo ndjekësit të dërgojnë postime në skedën tënde Postime",
    analytics: "Analitika",
    animatedGifBannerUploaded: "Baneri i animuar GIF u ngarkua!",
    animationAndSeriesCollectionsCuratedBy: "Koleksione animacionesh dhe serish të kuruar nga krijuesi.",
    animeSeries: "Anime / Seri",
    animeFanClubsCuratedTopicsChat: "Klubet e fansave anime, tema të kuruara, dhoma bisede & ngjarje feste shikimi.",
    appearanceIdentityStudioLinks: "Pamja, identiteti & lidhjet e studios",
    approved50Exp: "U miratua (+50 EXP)",
    archiveChat: "Arkivo bisedën",
    attachImage: "Bashkëngjit imazh",
    attachKurotubeVideo: "Bashkëngjit video KuroTube",
    attachPhoto: "Bashkëngjit foto",
    attachVideo: "Bashkëngjit video",
    attachedVideo: "Video e bashkëngjitur",
    attachment_2: "Bashkëngjitje",
    audioDubbing: "Dublimi Audio",
    autoPublish: "Publikim automatik",
    autoPublishSchedule: "Orari i Publikimit Automatik",
    automaticallySyncedForEveryVideoAnd: "Sinkronizohet automatikisht për çdo video dhe Short që shikon.",
    avatarUpdated: "Avatari u përditësua!",
    backToCircleDirectory: "Kthehu te Drejtoria e Rretheve",
    backToMessagesList: "Kthehu te lista e mesazheve",
    backToProfileMenu: "Kthehu te Menuja e Profilit",
    backToSeriesHub: "Kthehu te Qendra e Serive",
    backToToday: "Kthehu te Sot",
    banFromCircle: "Përjashto nga Rrethi",
    bannedMembers: "Anëtarët e Përjashtuar",
    bannerSafeArea: "Zona e Sigurt e Banerit",
    beFriendlyRespectFellowMembersNo: "Ji miqësor & respekto anëtarët e tjerë\nPa spoilerë pa etiketë",
    beFriendlyAndRespectFellowMembers: "Ji miqësor dhe respekto anëtarët e tjerë.",
    blockUser: "Blloko përdoruesin",
    bookmarkFavoriteTimestamp: "Shëno vulën kohore të preferuar",
    bookmarkMomentStartSec: "Fillimi i Momentit të Faqeshënuesit (sek)",
    braveSoulGoForgeThoseTrending: "Shpirt trim! Shko krijo ato komente në trend!",
    broadcasts: "transmetime",
    byPopularity: "Sipas popullaritetit",
    calendar: "Kalendari",
    cannotSanctionTheCircleOwner: "Nuk mund të sanksionohet pronari i Rrethit.",
    cannotSendMessageDueToAn: "Nuk mund të dërgohet mesazh për shkak të një bllokimi aktiv.",
    cannotStartAConversationBecauseOne: "Nuk mund të fillohet një bisedë sepse një palë ka bllokuar tjetrën.",
    canvasIsUnavailableInNonBrowser: "Kanavaca nuk është e disponueshme në mjedis jo-shfletues.",
    capsuleTimezone: "Zona kohore e kapsulës",
    categories: "Kategoritë",
    categoriesMenu: "Menuja e kategorive",
    categoriesOfChannels: "Kategoritë e kanaleve",
    categorizeThisChannelForEasierAccess: "Kategorizo këtë kanal për qasje më të lehtë",
    categoryDeleted: "Kategoria u fshi.",
    categoryFilter: "Filtri i kategorisë:",
    categoryNameCannotBeEmpty: "Emri i kategorisë nuk mund të jetë bosh.",
    categoryOptions: "Opsionet e kategorisë",
    categoryTitle: "Titulli i kategorisë...",
    categoryUpdated: "Kategoria u përditësua!",
    ch: "kan",
    changeBanner: "Ndrysho Banerin",
    changeWatchlistStatus: "Ndrysho statusin e listës së shikimit",
    channelBannerUpdated: "Baneri i kanalit u përditësua!",
    channelBio: "Bio e Kanalit",
    channelBioMax3000Words: "Bio e kanalit max 3000 fjalë",
    channelCategoriesUpdated: "Kategoritë e kanalit u përditësuan!",
    channelClub: "Klubi i Kanalit",
    channelCommunityLinkCopiedToClipboard: "Lidhja e komunitetit të kanalit u kopjua në clipboard!",
    channelDisplayName: "Emri i shfaqjes së kanalit",
    channelIdentity: "Identiteti i Kanalit",
    channelLinkCopiedToClipboard: "Lidhja e kanalit u kopjua në clipboard!",
    channelName: "Emri i Kanalit",
    channelNameCannotBeEmpty: "Emri i kanalit nuk mund të jetë bosh",
    channelNotFound: "Kanali Nuk U Gjet",
    channelSavedToCategory: "Kanali u ruajt në kategori!",
    channelUrl: "URL e Kanalit",
    channels: "kanale",
    channelsSelected: "kanale të zgjedhura",
    channelsYouFollowAreHiddenFrom: "Kanalet që ndjek janë të fshehura nga vizitorët",
    chatAttachment: "Bashkëngjitje bisede",
    chatRoomIsQuietSayHello: "Dhoma e bisedës është e qetë. Përshëndet anëtarët!",
    chatRoomModerationRules: "Moderimi & Rregullat e Dhomës së Bisedës",
    chatRooms: "Dhomat e Bisedës",
    choosePhotoFromDevice: "Zgjidh foto nga pajisja",
    chooseVideoToSend: "Zgjidh Video për të Dërguar",
    circleBanRemoved: "Përjashtimi nga Rrethi u hoq.",
    circleCategory: "Kategoria e Rrethit",
    circleInviteCode: "Kodi i Ftesës së Rrethit",
    circleModerationSettingsSaved: "Cilësimet e moderimit të Rrethit u ruajtën!",
    circleName: "Emri i Rrethit",
    circleNameIsRequired: "Kërkohet emri i Rrethit.",
    circleNotFound: "Rrethi nuk u gjet.",
    circleOwnerCannotLeaveBeforeDeleting: "Pronari i Rrethit nuk mund të largohet para se të fshijë ose transferojë pronësinë.",
    circleRules: "Rregullat e Rrethit",
    circleRules1PerLine: "Rregullat e Rrethit (1 për rresht)",
    circlesCommunities: "Rrethet & Komunitetet",
    claimEpisodeTranslationOrVoiceDubbing: "Merr detyrat e përkthimit të episodit ose dublimit me zë, ngarko pistën tënde dhe fito shpërblime guild-i pas miratimit të krijuesit.",
    claimedBy: "Marrë nga",
    classicBroadcastAlmanac: "Almanaku Klasik i Transmetimeve",
    clipsMoments: "Klipet & Momentet",
    closeComposer: "Mbyll kompozitorin",
    closeForm: "Mbyll formularin",
    closeImage: "Mbyll imazhin",
    closeOptions: "Mbyll opsionet",
    closePreview: "Mbyll Parapamjen",
    collapseReplies: "Palos përgjigjet",
    collectionOfVideosYouHaveLiked: "Koleksion i videove që ke pëlqyer.",
    commentCannotBeEmpty: "Komenti nuk mund të jetë bosh.",
    commentOptions: "Opsionet e komenteve",
    commentsDanmaku: "Komentet / Danmaku",
    commentsAreTurnedOffByThe: "Komentet janë çaktivizuar nga krijuesi për këtë video.",
    communityRequested: "Kërkuar nga komuniteti",
    communityScoreDistribution: "Shpërndarja e Pikëve të Komunitetit",
    communitySettings: "Cilësimet e komunitetit",
    completed: "U krye",
    connectedLinks: "Lidhjet e Lidhura",
    contextNoteOrTranslationStyle: "Shënim konteksti ose stil përkthimi...",
    contributionNotFound: "Kontributi nuk u gjet.",
    contributionsAreDisabledByTheVideo: "Kontributet janë çaktivizuar nga pronari i videos.",
    conversationArchived: "Biseda u arkivua.",
    conversationNotFound: "Biseda nuk u gjet.",
    conversations: "Bisedat",
    copyInviteCode: "Kopjo kodin e ftesës",
    create: "Krijo",
    createCategory: "Krijo kategori",
    createCircle: "Krijo Rreth",
    createGroup: "Krijo Grup",
    createGroupChat: "Krijo bisedë grupi",
    createGroupChatMax50: "Krijo Bisedë Grupi (Max 50)",
    createNewChatRoom: "Krijo Dhomë të Re Bisede",
    createNewCommunityCircle: "Krijo Rreth të Ri Komuniteti",
    createNewPlaylist: "Krijo listë të re luajtjeje",
    createPoll: "Krijo sondazh",
    createPoll_2: "Krijo Sondazh",
    createPost: "Krijo postim",
    createTrackQuest: "Krijo Detyrë Piste",
    createYourFirstCircleForAnime: "Krijo Rrethin tënd të parë për anime, tema diskutimi ose klube fansash kanalesh!",
    creatorViewerOnKurotube: "Krijues & shikues në KuroTube.",
    creatorLiveStreamsWillAppearHere: "Transmetimet e drejtpërdrejta të krijuesit do të shfaqen këtu automatikisht.",
    creatorQuickTemplates: "Modelet e Shpejta të Krijuesit",
    curatedMultiSeasonEpisodesAutoTracked: "Episode shumë-sezonale të kuruara, progres i gjurmuar automatikisht dhe menaxhim i listës së shikimit.",
    curatedVideoAndAnimationCreatorOn: "Krijues i kuruar videosh dhe animacionesh në KuroTube.",
    daytime: "Ditë",
    decline: "Refuzo",
    declineRequest: "Refuzo kërkesën",
    deleteCategory: "Fshi kategorinë",
    deleteComment: "Fshi komentin",
    deleteMessage: "Fshi mesazhin",
    deletePost: "Fshi Postimin",
    demoteToMember: "Ule në anëtar",
    describeTheFocusOfThisCircle: "Përshkruaj fokusin e këtij rrethi...",
    directMessages: "Mesazhe Direkte",
    discoverSeries: "Zbulo Seritë",
    discussion: "Diskutimi",
    discussionPosted: "Diskutimi u postua!",
    dislikeComment: "Nuk më pëlqen komenti",
    dismissCard: "Hidhe poshtë kartën",
    doesNotMeetSyncOrAudio: "Ende nuk plotëson standardet e sinkronizimit ose cilësisë audio.",
    downloadPausedBecauseDownloadOverWi: "Shkarkimi u ndal sepse \"Shkarko vetëm përmes Wi-Fi\" është aktivizuar në rrjet celular.",
    downloadPausedBecauseDownloadOverWi_2: "Shkarkimi u ndal sepse modaliteti \"Shkarko vetëm përmes Wi-Fi\" është aktiv në rrjet celular.",
    downloadPngMemoryCard: "Shkarko kartën e kujtimeve PNG",
    downloadVideoSaveOffline: "Shkarko Videon (Ruaj Offline)",
    dropped: "U hoq",
    dubbingAudioFormatMustBeMp3: "Formati audio i dublimit duhet të jetë .mp3, .wav, .ogg, .webm, .m4a ose .mp4.",
    dynamicPost: "Postim Dinamik",
    earlier: "Më herët",
    editCategory: "Redakto kategorinë",
    editCategory_2: "Redakto Kategorinë",
    editChannel: "Redakto Kanalin",
    editMessage: "Redakto mesazhin",
    editPost: "Redakto postimin",
    editPost_2: "Redakto Postimin",
    editTimeCapsule: "Redakto Kapsulën Kohore",
    edited: "redaktuar",
    editingMessage: "Duke redaktuar mesazhin...",
    emojiReaction: "Reagim emoji",
    enterACircleInviteCode: "Fut një kod ftese Rrethi.",
    episodeTitleAndReferenceVideoAre: "Kërkohen titulli i episodit dhe videoja referuese.",
    episodes: "episode",
    episodesWatched: "episode të shikuara",
    eventNotFound: "Ngjarja nuk u gjet.",
    eventTitle: "Titulli i Ngjarjes",
    exampleMangaSpoilers: "shembull: manga-spoilers",
    exampleMechaAnimeFanClub: "Shembull: Klubi i Fansave Anime Mecha",
    exampleSpecialEpisodeWatchParty: "Shembull: Festë Shikimi e Episodit Special",
    exploreCircles: "Eksploro Rrethet",
    exploreVideos: "Eksploro Videot",
    failedToCreateCircle: "Dështoi krijimi i Rrethit.",
    failedToCreateEvent: "Dështoi krijimi i ngjarjes.",
    failedToCreateGroup: "Dështoi krijimi i grupit.",
    failedToCreateQuestRequest: "Dështoi krijimi i kërkesës së detyrës.",
    failedToCreateRoom: "Dështoi krijimi i dhomës.",
    failedToExportMemoryCard: "Dështoi eksportimi i kartës së kujtimeve.",
    failedToGenerateMemoryPng: "Dështoi gjenerimi i PNG-së së kujtimeve.",
    failedToImportPlaylistsJson: "Dështoi importi i JSON-it të listave të luajtjes.",
    failedToInitialize2dCanvasContext: "Dështoi inicializimi i kontekstit 2D Canvas.",
    failedToPostSeriesDiscussion: "Dështoi postimi i diskutimit të serisë.",
    failedToProcessAvatar: "Dështoi përpunimi i avatarit: ",
    failedToProcessBanner: "Dështoi përpunimi i banerit: ",
    failedToProcessQuestClaim: "Dështoi përpunimi i marrjes së detyrës.",
    failedToQuoteRepost: "Dështoi ripostimi me citim.",
    failedToRenderMemoryCardPreview: "Dështoi paraqitja e parapamjes së kartës së kujtimeve.",
    failedToRepost: "Dështoi ripostimi.",
    failedToSavePost: "Dështoi ruajtja e postimit.",
    failedToSaveProfile: "Dështoi ruajtja e profilit",
    failedToSaveSettings: "Dështoi ruajtja e cilësimeve.",
    failedToSendChatRoomMessage: "Dështoi dërgimi i mesazhit të dhomës së bisedës.",
    failedToSendComment: "Dështoi dërgimi i komentit.",
    failedToSendMessage: "Dështoi dërgimi i mesazhit.",
    failedToSendToThisUser: "Dështoi dërgimi te ky përdorues.",
    failedToShareVideoToChat: "Dështoi ndarja e videos në bisedë.",
    failedToUnfollow: "Dështoi heqja e ndjekjes",
    failedToUpdateFollowStatus: "Dështoi përditësimi i statusit të ndjekjes",
    failedToUpdateMembership: "Dështoi përditësimi i anëtarësimit.",
    failedToUpdateWatchlist: "Dështoi përditësimi i listës së shikimit.",
    fanForum: "Forumi i Fansave",
    fanForumOpenFollowersCanAlso: "Forumi i Fansave i Hapur — ndjekësit gjithashtu mund të krijojnë postime.",
    featuredAnimatedSeriesOnKurotube: "Seri e animuar e veçantë në KuroTube.",
    featuredPostPinnedToTop: "Postimi i veçantë u fiksua në krye",
    flashbackOfWatchedVideosMomentClips: "Rikthim i videove të shikuara, klipeve të momenteve & distinktivëve nga vitet e kaluara",
    followAtLeast1SeriesFirst: "Ndiq të paktën 1 seri më parë për të eksportuar oraret në kalendarin tënd (.ics).",
    followCreatorsFirstToAddThem: "Ndiq krijuesit më parë për t'i shtuar në një kategori.",
    followThisChannel: "ndiq këtë kanal",
    followYourFavoriteCreatorsBelowSo: "Ndiq krijuesit e tu të preferuar më poshtë që të shfaqen direkt në listën tënde të abonimeve dhe kategorive.",
    followedChannelsHaveNoVideoUploads: "Kanalet e ndjekura ende nuk kanë ngarkime videosh.",
    followerDiscussionForum: "Forumi i Diskutimit të Ndjekësve",
    followerPostsEnabled: "Postimet e ndjekësve u aktivizuan",
    followersFollowingListIsPrivatePer: "Lista e ndjekësve & ndjekjeve është private sipas cilësimeve të privatësisë.",
    followingSeries: "Duke ndjekur serinë!",
    fullSchedule: "Orari i Plotë",
    gallery: "Galeria",
    generalTopic: "Temë e Përgjithshme",
    generateNewCode: "Gjenero kod të ri",
    group: "Grupi",
    groupChat: "Biseda në Grup",
    groupChatNameIsRequired: "Kërkohet emri i bisedës në grup.",
    groupChatName: "Emri i bisedës në grup...",
    groupChatsSupportUpTo50: "Bisedat në grup mbështesin deri në 50 anëtarë.",
    haveAnInviteCodeEnterCode: "Ke një kod ftese? Fut kodin...",
    hideFollowingList: "Fshih Listën e Ndjekjeve",
    hideSceneStrip: "Fshih Shiritin e Skenës",
    hideSpoilers: "Fshih Spoilerët",
    highQualityAnimationMusicVideoAnd: "Kanal animacioni, videosh muzikore dhe dokumentarësh të pavarur me cilësi të lartë.",
    history: "Historia",
    historyOptions: "Opsionet e historisë",
    image: "Imazhi",
    imagePreview: "Parapamja e imazhit",
    importJson: "Importo JSON",
    inProgress: "Në Progres",
    incognitoModeIsActiveCurrentWatches: "Modaliteti Incognito është aktiv: shikimet aktuale dhe artikujt e Kasafortës Private nuk shtohen kurrë në Kujtime.",
    incomingMessageRequests: "Kërkesat Hyrese të Mesazheve",
    independentCreativeChannelOnKurotubeShowcasing: "Kanal kreativ i pavarur në KuroTube që shfaq animacione origjinale, video muzikore J-pop, dokumentarë prapaskenash dhe punë ekskluzive vizuale.",
    interactionVisibility: "Ndërveprimi & Dukshmëria",
    invalidChatRoomName: "Emër i pavlefshëm i dhomës së bisedës.",
    invalidReleaseTime: "Kohë e pavlefshme publikimi.",
    invalidSeasonForThisSeries: "Sezon i pavlefshëm për këtë seri.",
    inviteCodeIsInvalidOrExpired: "Kodi i ftesës është i pavlefshëm ose ka skaduar.",
    inviteCodeUpdated: "Kodi i ftesës u përditësua.",
    isNotSomeoneYouFollowAccept: "nuk është dikush që ndjek. Të pranosh kërkesën e mesazhit?",
    isTyping: "po shkruan...",
    join: "Bashkohu",
    joinRequestSentToModerators: "Kërkesa për bashkim u dërgua te moderatorët!",
    joinRequests: "Kërkesat për Bashkim",
    joinRoom: "Bashkohu në Dhomë",
    joinThisCircleFirstToSend: "Bashkohu më parë në këtë Rreth për të dërguar mesazhe.",
    joinedOnOct142025: "U bashkua më 14 Tetor 2025",
    k: "K",
    kickMember: "Përjashto anëtarin",
    kidsProfileName: "Emri i profilit të fëmijëve...",
    kurotubeStickers: "Afishet e KuroTube",
    kurotubeUser: "Përdorues KuroTube",
    languageAndSubtitleSupportIsAvailable: "Mbështetja e gjuhës dhe titrave është e disponueshme në Indonezisht, Anglisht (SHBA), Anglisht (MB), Japonisht, Koreane, Mandarin, Spanjisht, Frëngjisht, Gjermanisht, Portugalisht, Arabisht, Tajlandisht, Vietnamisht dhe Rusisht.",
    languageAndTrackLabelAreRequired: "Kërkohen gjuha dhe etiketa e pistës.",
    languageCodeIsRequired: "Kërkohet kodi i gjuhës.",
    latest: "Më i Fundit",
    latestAnimation: "Animacioni më i Fundit",
    levelTier: "Niveli i Tier-it",
    library: "Biblioteka",
    liked: "U pëlqye",
    likedClip: "Klip i Pëlqyer",
    likedVideos: "Video të pëlqyera",
    likedVideos_2: "Video të Pëlqyera",
    linkCopied: "Lidhja u kopjua!",
    linkVideo: "Lidh videon",
    links: "Lidhjet",
    loadingChannel: "Duke ngarkuar Kanalin...",
    loadingCircle: "Duke ngarkuar Rrethin...",
    loadingCircles: "Duke ngarkuar Rrethet...",
    loadingComments: "Duke ngarkuar komentet...",
    loadingMemoriesArchive: "Duke ngarkuar arkivin e kujtimeve...",
    loadingQuestBoard: "Duke ngarkuar tabelën e detyrave...",
    loadingSchedule: "Duke ngarkuar orarin...",
    loadingSeries: "Duke ngarkuar serinë...",
    m: "M",
    managePlaylistsInStudio: "Menaxho Listat e Luajtjes në Studio",
    markAsSpoiler: "Shëno si Spoiler",
    markCommentAsSpoiler: "Shëno komentin si spoiler",
    markWatched: "Shëno si të Shikuar",
    maximum9ImagesPerPost: "Maksimumi 9 imazhe për postim.",
    maximumGifFileSizeIs15: "Madhësia maksimale e skedarit GIF është 15 MB",
    member: "Anëtar",
    memberBannedFromCircle: "Anëtari u përjashtua nga Rrethi.",
    memberKicked: "Anëtari u përjashtua.",
    members: "Anëtarët",
    membersList: "Lista e Anëtarëve",
    memoriesCategoryFilter: "Filtri i kategorisë së kujtimeve",
    memoriesTimezone: "Zona kohore e kujtimeve",
    memoryCardIsReadyToShare: "Karta e kujtimeve është gati për ndarje!",
    memoryCardSharingCancelled: "Ndarja e kartës së kujtimeve u anulua.",
    message: "Mesazhi",
    messageFilteredSmartFilterBlockedWords: "Mesazhi u filtrua (Filtri Inteligjent / Fjalët e Bllokuara) — Prek për të treguar",
    messageRequestAccepted: "Kërkesa e mesazhit u pranua!",
    messageRequestDeclined: "Kërkesa e mesazhit u refuzua.",
    messageUpdated: "Mesazhi u përditësua.",
    more: "më shumë",
    moreInfo: "Më Shumë Info",
    moreOptions: "Më shumë opsione",
    mostRelevant: "Më relevante",
    mostVideos: "Më shumë video",
    mostViewed: "Më të shikuara",
    music: "Muzika",
    muteChatNotifications: "Hesht njoftimet e bisedës",
    muteRemoved: "Heshtja u hoq.",
    muteUser: "Hesht Përdoruesin",
    myCircles: "Rrethet e Mia",
    myClip: "Klipi Im",
    mySubmissions: "Dërgesat e Mia",
    new1On1Chat: "Bisedë e re 1-me-1",
    newCategory: "Kategori e re",
    newCategory_2: "Kategori e Re",
    newCategoryCreated: "Kategori e re u krijua!",
    newPlaylist: "Listë e Re Luajtjeje",
    newPost: "Postim i Ri",
    newRoom: "Dhomë e Re",
    newestReleases: "Publikimet më të reja",
    next: "Tjetra",
    nextDate: "Data tjetër",
    nextDay: "Dita tjetër",
    nextMonth: "Muaji tjetër",
    next_2: "Tjetra:",
    night: "Natën",
    noCategoriesYetTapNewCategory: "Ende nuk ka kategori. Prek \"+ Kategori e re\" për të krijuar një.",
    noChannelCategoriesYet: "Ende nuk ka kategori kanalesh.",
    noChannelsInThisCategoryYet: "Ende nuk ka kanale në këtë kategori.",
    noCirclesFoundYet: "Ende nuk u gjetën Rrethe",
    noCommentsYetBeTheFirst: "Ende nuk ka komente. Ji i pari që komenton!",
    noCommentsYetBeTheFirst_2: "Ende nuk ka komente. Ji i pari!",
    noConversationsInThisTabYet: "Ende nuk ka biseda në këtë skedë.",
    noDiscussionsYet: "Ende nuk ka diskutime.",
    noEpisodesAddedToThisSeason: "Ende nuk janë shtuar episode në këtë sezon.",
    noFollowedChannelsYet: "Ende Nuk Ka Kanale të Ndjekura",
    noHistoryMatchesYourFilters: "Asnjë histori nuk përputhet me filtrat e tu.",
    noLiveStreamsRightNow: "Nuk Ka Transmetime të Drejtpërdrejta Tani",
    noMatchingCategories: "Nuk ka kategori që përputhen.",
    noMatchingSeriesFound: "Nuk u gjetën seri që përputhen.",
    noMessagesYet: "Ende nuk ka mesazhe",
    noMessagesYetStartAConversation: "Ende nuk ka mesazhe. Fillo një bisedë ose ndaj videon tënde të preferuar!",
    noPostsInThisCategoryYet: "Ende nuk ka postime në këtë kategori.",
    noPostsInThisCircleYet: "Ende nuk ka postime në këtë Rreth.",
    noRequestsMatchingThisFilter: "Nuk ka kërkesa që përputhen me këtë filtër.",
    noScheduledEpisodesMatchThisFilter: "Asnjë episod i planifikuar nuk përputhet me këtë filtër.",
    noSpamHarmfulLinksOrUnmarked: "Pa spam, lidhje të dëmshme ose spoilerë pa shenjë.",
    noVideos: "Nuk Ka Video",
    noVideosInThisCollectionYet: "Ende nuk ka video në këtë koleksion.",
    noVideosToPlay: "Nuk ka video për të luajtur",
    noWatchActivityYet: "Ende nuk ka aktivitet shikimi.",
    noWatchPartyEventsScheduledYet: "Ende nuk ka ngjarje Feste Shikimi të planifikuara.",
    noWatchlistItemsInThisStatus: "Nuk ka artikuj të listës së shikimit në këtë status.",
    none: "Asnjë",
    notAuthorizedToDeleteThisMessage: "Nuk je i autorizuar të fshish këtë mesazh.",
    notAuthorizedToEditThisPost: "Nuk je i autorizuar të redaktosh këtë postim.",
    notificationPreferenceUpdated: "Preferenca e njoftimeve u përditësua.",
    off0s: "Jo (0s)",
    offAir: "Jashtë Transmetimit",
    oldestReleases: "Publikimet më të vjetra",
    onKurotube: "në KuroTube",
    onAir: "NË TRANSMETIM",
    ongoing: "Në vazhdim",
    onlyCreatorsOrAdminsCanManage: "Vetëm krijuesit ose administratorët mund të menaxhojnë seritë.",
    onlyTheCircleOwnerCanChange: "Vetëm pronari i Rrethit mund të ndryshojë rolet e moderatorëve.",
    onlyTheCircleOwnerOrModerators: "Vetëm pronari i Rrethit ose moderatorët mund të kryejnë këtë veprim.",
    onlyTheClaimerOrAnAdmin: "Vetëm marrësi ose një administrator mund ta lëshojë këtë marrje.",
    onlyTheVideoOwnerCanChange: "Vetëm pronari i videos mund të ndryshojë lejet e kontributeve.",
    onlyTheVideoOwnerOrAn: "Vetëm pronari i videos ose një administrator mund të miratojë/refuzojë këtë kontribut.",
    openHistory: "Hap Historinë",
    openVideoDetails: "Hap Detajet e Videos",
    originalPostNotFound: "Postimi origjinal nuk u gjet.",
    pauseHistory: "Ndalo Historinë",
    pendingApproval: "Në Pritje të Miratimit",
    personalized: "I personalizuar",
    photo: "Foto",
    photoGallery: "Galeria e Fotove",
    pin: "Fikso",
    pinChat: "Fikso bisedën",
    pinPost: "Fikso postimin",
    planToWatch: "Planifikoj të Shikoj",
    playAll: "Luaj të gjitha",
    playInShorts: "Luaj në Shorts",
    playNow: "Luaj tani",
    playlistMenu: "Menuja e listës së luajtjes",
    playlistName: "Emri i listës së luajtjes...",
    playlistOptions: "Opsionet e listës së luajtjes",
    playlistTitle: "Titulli i Listës së Luajtjes",
    playlistsExportedToJson: "Listat e luajtjes u eksportuan në JSON!",
    pleaseSignInFirstToSave: "Hyr më parë për të ruajtur në listën e shikimit.",
    pleaseSignInFirstToSubmit: "Hyr më parë për të dërguar një kontribut.",
    pleaseSignInFirst: "Hyr më parë.",
    pleaseSignInToFollowThis: "Hyr për të ndjekur këtë seri.",
    pleaseSignInToMarkEpisodes: "Hyr për të shënuar episodet.",
    pleaseSignInToSubmitA: "Hyr për të dërguar një vlerësim.",
    pollNotFound: "Sondazhi nuk u gjet.",
    postContainsSpoilers: "Postimi Përmban Spoilerë",
    postContentCannotBeEmpty: "Përmbajtja e postimit nuk mund të jetë bosh.",
    postDeleted: "Postimi u fshi.",
    postLinkCopiedToClipboard: "Lidhja e postimit u kopjua në clipboard",
    postLinkCopied: "Lidhja e postimit u kopjua!",
    postNewQuest: "Posto Detyrë të Re",
    postNotFound: "Postimi nuk u gjet.",
    postOptions: "Opsionet e postimit",
    postPinnedToTopOfFeed: "Postimi u fiksua në krye të prurjes",
    postPinned: "Postimi u fiksua.",
    postScheduledForAutomaticPublishing: "Postimi u planifikua për publikim automatik.",
    postUpdated: "Postimi u përditësua.",
    posting: "Duke postuar...",
    posts: "Postimet",
    prev: "Para",
    previousDate: "Data e mëparshme",
    previousDay: "Dita e mëparshme",
    previousMonth: "Muaji i mëparshëm",
    privateApprovalCode: "Private (Miratimi / Kodi)",
    privateFollowingList: "Lista Private e Ndjekjeve",
    privateVideos: "Video private",
    profileAndChannelUpdated: "Profili dhe kanali u përditësuan!",
    publicInstantJoin: "Publik (Bashkim i Menjëhershëm)",
    publicOpenForum: "Publik • Forum i Hapur",
    publicVideos: "Video publike",
    publish: "Publiko",
    publishEvent: "Publiko Ngjarjen",
    publishFailed: "Publikimi Dështoi",
    publishRequest: "Kërkesa e Publikimit",
    questBoard: "Tabela e Detyrave",
    questClaimReleased: "Marrja e detyrës u lëshua.",
    questClaimedSubmitYourTrack: "Detyra u mor! Dërgo pistën tënde.",
    questRequestPublished: "Kërkesa e detyrës u publikua!",
    quoteRepostPublished: "Ripostimi me citim u publikua!",
    ratingScoreMustBeBetween1: "Pikët e vlerësimit duhet të jenë midis 1 dhe 10.",
    ratings: "vlerësime",
    recentConversations: "Bisedat e Fundit",
    recentlyAdded: "Shtuar së fundmi",
    recentlyFollowed: "Ndjekur së fundmi",
    recentlySubscribed: "Abonuar së fundmi",
    referenceVideoNotFoundInDatabase: "Videoja referuese nuk u gjet në bazën e të dhënave.",
    refreshMemories: "Rifresko kujtimet",
    rejectionNote: "Shënimi i refuzimit:",
    relatedZone: "Zona e Ngjashme",
    releaseCalendar: "Kalendari i Publikimeve",
    releaseScheduleNotFound: "Orari i publikimit nuk u gjet.",
    release: "Publikimi:",
    released: "U publikua",
    remind: "Kujto",
    remindMe: "Më Kujto",
    reminded: "U kujtua",
    reminderEnabledYouWillBeNotified: "Kujtesa u aktivizua! Do të njoftohesh kur të publikohet.",
    reminderRemoved: "Kujtesa u hoq.",
    reminderTurnedOff: "Kujtesa u çaktivizua.",
    removeAttachedVideo: "Hiq videon e bashkëngjitur",
    removeFromHistory: "Hiq nga historia",
    removeFromHistory_2: "Hiq nga Historia",
    removeLink: "Hiq lidhjen",
    removeNewImage: "Hiq imazhin e ri",
    removeOption: "Hiq opsionin",
    removedFromWatchHistory: "U hoq nga historia e shikimit",
    removedFromWatchLater: "U hoq nga Shiko Më Vonë",
    reply: "Përgjigju",
    replyAdded: "Përgjigjja u shtua",
    replyToMessage: "Përgjigju mesazhit",
    replyingTo: "Duke iu përgjigjur",
    reportCircle: "Raporto Rrethin",
    reportMessage: "Raporto mesazhin",
    reportPost: "Raporto Postimin",
    repost: "Riposto",
    repostPreview: "Parapamja e ripostimit",
    repostedToFeed: "U ripostua në prurje!",
    requestDeclined: "Kërkesa u refuzua.",
    requestNotFound: "Kërkesa nuk u gjet.",
    requestToJoin: "Kërkesë për Bashkim",
    resetDraft: "Rivendos draftin",
    resetDraft_2: "Rivendos Draftin",
    resumeHistory: "Vazhdo Historinë",
    rsvpCancelled: "RSVP u anulua.",
    rules1PerLine: "Rregullat (1 për rresht)",
    saveChanges: "Ruaj Ndryshimet",
    saveChannelToCategory: "Ruaj kanalin në kategori",
    saveChannelTo: "Ruaj kanalin te...",
    saveToWatchLater: "Ruaj te Shiko Më Vonë",
    savedOffline: "U ruajt offline",
    savedPlaylistsArePrivate: "Listat e Ruajtura të Luajtjes Janë Private",
    savedTitles: "Tituj të Ruajtur",
    savedToWatchLater: "U ruajt te Shiko Më Vonë",
    scheduleAsTimeCapsuleConfidentialUntil: "Planifiko si Kapsulë Kohore (Konfidenciale deri në zhbllokim)",
    schedulePost: "Planifiko postimin",
    scheduleRelease: "Planifiko Publikimin",
    scheduleWatchParty: "Planifiko Festën e Shikimit",
    searchCategories: "Kërko kategori",
    searchCategories_2: "Kërko kategori...",
    searchCategory: "Kërko kategori",
    searchCircleNameOrTopic: "Kërko emrin e rrethit ose #temën...",
    searchConversations: "Kërko biseda",
    searchConversations_2: "Kërko biseda...",
    searchInChat: "Kërko në bisedë",
    searchKurotubeVideosToAttach: "Kërko video KuroTube për të bashkëngjitur...",
    searchMessagesOrVideoTitles: "Kërko mesazhe ose tituj videosh...",
    searchNameOrUsername: "Kërko emër ose @emër përdoruesi...",
    searchPosts: "Kërko postime",
    searchPostsOrTopics: "Kërko postime ose tema...",
    searchSeriesOrTag: "Kërko seri ose #etiketa...",
    searchUsersToDm: "Kërko përdorues për DM...",
    searchVideoOrLanguage: "Kërko video ose gjuhë...",
    searchVideoTitle: "Kërko titullin e videos...",
    searchVideoTitlesOrCreatorsIn: "Kërko tituj videosh ose krijues në histori...",
    seasonNotFound: "Sezoni nuk u gjet.",
    seasonTitleIsRequired: "Kërkohet titulli i sezonit.",
    seasonsArchiveWatchlist: "Arkivi i Sezoneve & Lista e Shikimit",
    selectAVideoForWatchParty: "Zgjidh një video për Festën e Shikimit.",
    selectAtLeast1OtherMember: "Zgjidh të paktën 1 anëtar tjetër për të krijuar një bisedë grupi.",
    selectOrStartAChat: "Zgjidh ose Fillo një Bisedë",
    selectVideo: "Zgjidh Video",
    sendMessage: "Dërgo mesazh",
    sendRealTime1On1: "Dërgo mesazhe 1-me-1 në kohë reale ose krijo grupe deri në 50 anëtarë me ndarje videosh KuroTube.",
    sendRoomMessage: "Dërgo mesazh dhome",
    seriesCatalog: "Katalogu i Serive",
    seriesNotFound: "Seria nuk u gjet.",
    seriesSpotlight: "NË QENDËR TË VËMENDJES SË SERIVE",
    seriesTitleIsRequired: "Kërkohet titulli i serisë.",
    seriesLevelDiscussionIsSeparateFrom: "Diskutimi në nivel serie është i ndarë nga komentet individuale të episodeve dhe danmaku.",
    shareAClipAnimeTheoryOr: "Ndaj një klip, teori anime ose përditësimin tënd të radhës...",
    shareAPreviewTheoryOrNext: "Ndaj një parapamje, teori ose përditësim të radhës...",
    shareAnnouncementsProductionClipsOrQuestions: "Ndaj njoftime, klipe prodhimi ose pyetje...",
    shareLink: "Ndaj Lidhjen",
    shareMemoryCard: "Ndaj kartën e kujtimeve",
    sharePost: "Ndaj postimin",
    shareTheoriesOrSeriesLevelReview: "Ndaj teori ose shqyrtim në nivel serie...",
    shareToDynamicPostsFeed: "Ndaj në Prurjen e Postimeve Dinamike",
    shareVideoLink: "Ndaj Lidhjen e Videos",
    shareVideoToChatPost: "Ndaj Videon në Bisedë / Postim",
    showAllCategories: "Trego Të Gjitha Kategoritë",
    showOrHideSceneStrip: "Trego ose fshih shiritin e skenës",
    shows: "Shfaqjet",
    signInToClaimRequests: "Hyr për të marrë kërkesat.",
    signInToCreateAPlaylist: "Hyr për të krijuar një listë luajtjeje.",
    signInToCreateASubtitle: "Hyr për të krijuar një kërkesë titrash/dublimi.",
    signInToDiscussThisSeries: "Hyr për të diskutuar këtë seri.",
    signInToEnableReleaseReminders: "Hyr për të aktivizuar kujtesat e publikimit.",
    signInToExportFollowedSeries: "Hyr për të eksportuar kalendarin e serive të ndjekura.",
    signInToFollowThisSeries: "Hyr për të ndjekur këtë seri.",
    signInToLikePosts: "Hyr për të pëlqyer postime.",
    signInToManageYourWatchlist: "Hyr për të menaxhuar Listën tënde të Shikimit",
    signInToMarkEpisodeProgress: "Hyr për të shënuar progresin e episodit.",
    signInToRateThisSeries: "Hyr për të vlerësuar këtë seri.",
    signInToReviewContributions: "Hyr për të shqyrtuar kontributet.",
    signInToSave: "Hyr për të ruajtur",
    signInToSaveToWatch: "Hyr për të ruajtur te Shiko Më Vonë",
    signInToSaveToYour: "Hyr për të ruajtur në listën tënde të shikimit.",
    signInToSendVideosTo: "Hyr për të dërguar video në biseda direkte ose grupi.",
    signInToSharePosts: "Hyr për të ndarë postime.",
    signInToUpvoteRequests: "Hyr për të votuar pro kërkesave.",
    signInToUpvote: "Hyr për të votuar pro.",
    signInToViewFollowedChannels: "Hyr për të Shikuar Kanalet e Ndjekura",
    signInToVoteInPolls: "Hyr për të votuar në sondazhe.",
    signInToYourKurotubeAccount: "Hyr në llogarinë tënde KuroTube për të dërguar mesazhe direkte dhe për t'u bashkuar në biseda grupi në kohë reale.",
    simulcastReleaseCalendar: "Kalendari i Publikimeve Simulcast",
    slowModeSeconds: "Modaliteti i Ngadaltë (sekonda)",
    sortBy: "Rendit sipas",
    start1On1Chat: "Fillo Bisedë 1-me-1",
    startWatchingAnyVideoOrShort: "Fillo të shikosh çdo video ose Short — aktiviteti yt do të shfaqet pikërisht këtu.",
    startsAt: "Fillon në",
    subProfileWithKidFriendlyContent: "Nën-profil me filtër përmbajtjeje miqësore për fëmijë",
    submitTrack: "Dërgo Pistën",
    subscriptionOptions: "Opsionet e abonimit",
    subscriptionsExportedToOpml: "Abonimet u eksportuan në OPML",
    subscriptionsFeed: "Prurja e Abonimeve",
    subtitleDubbingQuestBoard: "Tabela e Detyrave të Titrave & Dublimit",
    subtitleFileHasNoValidDialogue: "Skedari i titrave nuk ka shenja të vlefshme dialogu.",
    subtitleFormatMustBeVttSrt: "Formati i titrave duhet të jetë .vtt, .srt ose .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Prek çdo datë të theksuar për të inspektuar publikimet",
    tapCardForProfileFullCatalog: "Prek kartën për profilin & katalogun e plotë",
    targetEpisode: "Episodi i Synuar",
    targetUserNotFound: "Përdoruesi i synuar nuk u gjet.",
    targetVideo: "Videoja e Synuar",
    targetVideoNotFound: "Videoja e synuar nuk u gjet.",
    tellViewersAboutYourChannelAnd: "Tregoju shikuesve për kanalin tënd dhe orarin e ngarkimit...",
    the15MinutePostEditWindow: "Dritarja 15-minutëshe e redaktimit të postimit ka skaduar.",
    theAccountOwnerHasHiddenSaved: "Pronari i llogarisë ka fshehur listat e ruajtura të luajtjes sipas preferencave të tij të privatësisë.",
    theChannelOwnerHasTemporarilyDisabled: "Pronari i kanalit ka çaktivizuar përkohësisht postimet nga ndjekësit.",
    theCreatorDisabledCommunityContributionsFor: "Krijuesi çaktivizoi kontributet e komunitetit për këtë video.",
    thisRequestHasAlreadyBeenFulfilled: "Kjo kërkesë është përmbushur tashmë.",
    thisUserDoesNotAcceptIncoming: "Ky përdorues nuk pranon mesazhe hyrëse.",
    timeCapsule: "Kapsula Kohore",
    timeCapsuleMode: "Modaliteti i Kapsulës Kohore",
    timeCapsuleUnlockTime: "Koha e zhbllokimit të kapsulës kohore",
    timeCapsuleCommentContentIsLocked: "Përmbajtja e komentit të kapsulës kohore është e bllokuar deri në kohën e zhbllokimit.",
    today: "SOT",
    toggleWatchlist: "Ndërro Listën e Shikimit",
    tomorrow1200: "Nesër 12:00",
    tonight1900: "Sonte 19:00",
    topComments: "Komentet Kryesore",
    topRated: "Më të Vlerësuarat",
    topic: "Tema",
    topicTag: "Etiketa e Temës",
    totalEpisodes: "Episodet Totale",
    trackType: "Lloji i Pistës",
    translateComment: "Përkthe komentin",
    tryChangingYourSearchKeywordsOr: "Provo të ndryshosh fjalët kyçe të kërkimit ose të zgjedhësh filtrin \"Të Gjitha\".",
    unableToOpenConversation: "Nuk mund të hapet biseda.",
    unableToOpenDmConversation: "Nuk mund të hapet biseda DM.",
    unclaim: "Hiq marrjen",
    unfollow: "Hiq ndjekjen",
    unfollowedSeries: "Seria u hoq nga ndjekjet.",
    unsupportedFormatChoosePngJpgJpeg: "Format i pambështetur. Zgjidh .png, .jpg, .jpeg, .heic ose .gif",
    upTo9Images: "Deri në 9 imazhe",
    uploadImage: "Ngarko imazh",
    user: "Përdoruesi",
    videoFeed: "Prurja e Videove",
    videoLinkCopied: "Lidhja e videos u kopjua!",
    videoOptions: "Opsionet e videos",
    videoRemovedFromWatchHistory: "Video u hoq nga historia e shikimit.",
    videoSentToNewChat: "Video u dërgua në bisedë të re!",
    videoSharedToConversation: "Video u nda në bisedë!",
    videoSharedToDynamicPostsFeed: "Video u nda në prurjen e Postimeve Dinamike!",
    videosYouSavedToWatchLater: "Video që ke ruajtur për t'i shikuar më vonë.",
    videosYouWatchWillAutomaticallyAppear: "Videot që shikon do të shfaqen automatikisht këtu.",
    viewChannel: "Shiko Kanalin →",
    viewFullWeeklySchedule: "Shiko Orarin e Plotë Javor",
    viewKurowrapped: "Shiko KuroWrapped",
    viewPlaylist: "Shiko listën e luajtjes",
    viewPlaylistDetails: "Shiko detajet e listës së luajtjes",
    viewSeries: "Shiko Serinë",
    viewVideo: "Shiko Videon",
    viewVideoFeed: "Shiko Prurjen e Videove",
    viewer: "shikues",
    viewingFollowersList: "Duke shikuar listën e ndjekësve",
    visual: "Vizuale:",
    vote: "Voto",
    votes: "vota",
    votes_2: "Vota",
    watchHistory: "Historia e Shikimit",
    watchHistoryIsEmpty: "Historia e shikimit është bosh",
    watchHistoryRecordingPaused: "Regjistrimi i historisë së shikimit u ndal.",
    watchHistoryRecordingResumed: "Regjistrimi i historisë së shikimit u rifillua.",
    watchParty: "Festa e Shikimit",
    watchPartyEventTitleIsRequired: "Kërkohet titulli i ngjarjes së Festës së Shikimit.",
    watchPartyScheduleCreated: "Orari i Festës së Shikimit u krijua!",
    watchSeries: "Shiko Serinë",
    watching: "Duke shikuar",
    watchlist: "Lista e Shikimit",
    watchlistCompletion: "Përfundimi i Listës së Shikimit",
    watchlistStatus: "Statusi i listës së shikimit",
    watchlistStatus_2: "Statusi i Listës së Shikimit",
    watchlistUpdated: "Lista e shikimit u përditësua",
    whenYouWatchAnimeCreateHighlight: "Kur shikon anime, krijon klipe theksore ose zhbllokon distinktivë sot, ato momente do të rishfaqen në këtë datë vitin e ardhshëm.",
    wordFilterCommaSeparated: "Filtri i Fjalëve (të ndara me presje)",
    words: "fjalë",
    writeAConfidentialMessageForThe: "Shkruaj një mesazh konfidencial për të ardhmen...",
    writeAMessageOrAttachMedia: "Shkruaj një mesazh ose bashkëngjit media më parë.",
    writeAMessageAttachAnImage: "Shkruaj një mesazh, bashkëngjit një imazh ose zgjidh një video për të dërguar.",
    writeAMessage: "Shkruaj një mesazh...",
    writeAReply: "Shkruaj një përgjigje...",
    writeYourPostContentFirst: "Shkruaj më parë përmbajtjen e postimit tënd",
    yesterday: "Dje",
    you: "Ti",
    youAreBannedFromThisCircle: "Je i përjashtuar nga ky Rreth.",
    youAreNotAMemberOf: "Nuk je anëtar i kësaj bisede.",
    youCannotBlockOrMuteYour: "Nuk mund të bllokosh ose heshtësh llogarinë tënde.",
    youCannotEditThisMessage: "Nuk mund ta redaktosh këtë mesazh.",
    youCannotMessageYourOwnAccount: "Nuk mund t'i dërgosh mesazh llogarisë tënde.",
    youDoNotHavePermissionTo: "Nuk ke leje për të redaktuar seri në pronësi të një krijuesi tjetër.",
    youHaveNotSubmittedAnyContributions: "Ende nuk ke dërguar asnjë kontribut.",
    youLeftTheCircle: "U largove nga Rrethi.",
    yourAccountIsCurrentlyRestricted: "Llogaria jote është aktualisht e kufizuar.",
    yourAccountIsSuspendedAndCannot: "Llogaria jote është e pezulluar dhe nuk mund të kryejë ndërveprime sociale.",
    yourCategory: "Kategoria jote",
    yourCustomPlaylistsAndWatchLater: "Listat e tua të personalizuara të luajtjes dhe koleksioni Shiko Më Vonë.",
    yourRating110: "Vlerësimi Yt (1–10)",
  },
  studio: {
    sfxDetected: " • U zbulua [SFX]",
    speakerLabelsDetected: " • U zbuluan etiketa folësish",
    areAutoDetected: " zbulohen automatikisht).",
    atOnce: " menjëherë.",
    selectChannelVideo: "-- Zgjidh Video Kanali --",
    optional: "(Opsional)",
    addEpisodeToSeason: "+ Shto Episod në Sezon",
    addOption: "+ Shto Opsion",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: transmetim i drejtpërdrejtë me latencë të ulët direkt nga kamera me tokena dhome për krijues.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live ose Livepeer Studio: pranon transmetime RTMP nga OBS/aplikacione mobile dhe shpërndan URL HLS (.m3u8) te luajtësi KuroTube.",
    msg_250Strict: "250 (I Rreptë)",
    msg_3MeanwhileUseThePremiereFeature: "3. Ndërkohë, përdor veçorinë Premiere më sipër për festa shikimi të sinkronizuara me dhomë pritjeje dhe bisedë të vërtetë të drejtpërdrejtë.",
    msg_30QuickTest: "30 (Test i Shpejtë)",
    aRevokedApiKeyCannotBe: "Një çelës API i revokuar nuk mund të rrotullohet. Krijo një çelës të ri.",
    aRevokedWebhookCannotBeRe: "Një webhook i revokuar nuk mund të riaktivizohet.",
    aBExperimentStarted: "Eksperimenti A/B filloi!",
    aBExperiments: "Eksperimentet A/B",
    aBExperimentsTitleThumbnail: "Eksperimentet A/B (Titulli & Miniatura)",
    aVDurationDelta: "Delta e Kohëzgjatjes A/V",
    accountSuspensionBan: "Pezullimi i Llogarisë (Përjashtim)",
    activeEventsOnVideo: "Ngjarje Aktive në Video",
    activeThumbnailPreview: "Parapamja aktive e miniaturës",
    addCard: "Shto Kartë",
    addChapter: "Shto Kapitull",
    addCharacterVoiceActorMusicLocation: "Shto detaje personazhi, aktori zëri, muzike, vendndodhjeje & kuriozitetesh në vijën kohore",
    addDescription: "Shto përshkrim",
    addDetails: "Shto detaje",
    addEndScreen: "Shto Ekran Fundi",
    addEventToTimeline: "Shto Ngjarje në Vijën Kohore",
    addFromGallery: "Shto nga galeria",
    addOption_2: "Shto Opsion",
    addRecordingLocationAndChooseA: "Shto vendndodhjen e regjistrimit dhe zgjidh një zonë kategorie KuroTube",
    addShortsAudio: "Shto Audio Shorts",
    addToPlaylist: "Shto në listën e luajtjes",
    addVideoInfoTrivia: "Shto info & kuriozitete videoje",
    addVideoInteractions: "Shto ndërveprime videoje",
    addWebhookSubscription: "Shto Abonim Webhook",
    additionalEvidenceNoteOptional: "Shënim Shtesë Dëshmie (Opsional)",
    adminOnly: "Vetëm admin.",
    ageRestriction18Only: "Kufizimi i moshës (vetëm 18+)",
    aiContentDisclosed: "Përmbajtja AI u zbulua",
    allAlbums: "Të gjitha albumet",
    allChannelVideos: "Të Gjitha Videot e Kanalit",
    allInteractionsDisabled: "Të gjitha ndërveprimet u çaktivizuan",
    allTime: "Gjithë Kohës",
    allVisibility: "Të Gjitha Dukshmëritë",
    allowCamera: "Lejo Kamerën",
    allowCameraAndMicrophoneAccessTo: "Lejo qasjen e kamerës dhe mikrofonit për të filluar regjistrimin e Shorts.",
    allowCameraAndMicrophoneSoLive: "Lejo kamerën dhe mikrofonin që parapamja Live të qëndrojë aktive.",
    allowEmbeddingEmbedOembed: "Lejo Ngulitjen (Ngulit & oEmbed)",
    allowOtherCreatorsToUseAudio: "Lejo krijuesit e tjerë të përdorin audio ose klipe për remix-e Shorts.",
    allowPartnerCreatorsToCollaborateAnd: "Lejo krijuesit partnerë të bashkëpunojnë dhe të lidhin këtë video.",
    allowReactionBarAndFloatingReactions: "Lejo shiritin e reagimeve dhe reagimet lundruese përgjatë vijës kohore të videos.",
    allowReactionDuets: "Lejo Duetet e Reagimit",
    allowTheDislikeFeedbackButtonTo: "Lejo butonin e komenteve të mospëlqimit të shfaqet poshtë luajtësit.",
    allowThisVideoToBeEmbedded: "Lejo që kjo video të ngulitet në faqe të jashtme përmes ngulitjes pa krom, oEmbed dhe RSS.",
    allowViewersToCapturePngWebp: "Lejo shikuesit të kapin kuadro PNG/WebP ose të regjistrojnë lakë të shkurtër nga kjo video.",
    allowViewersToClip560s: "Lejo shikuesit të presin segmente 5-60s për t'i ndarë në një faqe Klipi.",
    allowViewersToRecordSideBy: "Lejo shikuesit të regjistrojnë video reagimi krah për krah ose Foto-në-Foto me kreditim të burimit origjinal.",
    allowViewersToSubmitCommunitySubtitles: "Lejo shikuesit të dërgojnë titra komuniteti ose pista dublimi për këtë video.",
    allowViewersToWriteAndDiscuss: "Lejo shikuesit të shkruajnë dhe të diskutojnë në seksionin e komenteve.",
    alreadyLiveAiredNow: "Tashmë Live / Transmetuar Tani",
    alteredOrSyntheticAiContent: "Përmbajtje AI e ndryshuar ose sintetike",
    alternativeVideoResolution: "Rezolucion alternativ videoje",
    alternativeVideoTrackLabel: "Etiketa alternative e pistës së videos",
    anAiUsageDisclosureLabelWill: "Një etiketë zbulimi të përdorimit AI do të bashkëngjitet në detajet e videos.",
    anIssueOccurredWhileLoadingThe: "Ndodhi një problem gjatë ngarkimit të panelit KuroTube Studio.",
    analyticsTimeRange: "Intervali kohor i analitikës",
    analyzingVideo: "Duke analizuar videon...",
    anyoneCanDiscover: "Kushdo mund të zbulojë",
    apiWebhookUsageMetricsLiveData: "Metrikat e Përdorimit API & Webhook (Të Dhëna të Drejtpërdrejta)",
    apiKeyCreatedSaveItNow: "Çelësi API u krijua. Ruaje tani sepse shfaqet vetëm një herë.",
    apiKeyName: "Emri i Çelësit API",
    apiKeyNameCannotBeEmpty: "Emri i çelësit API nuk mund të jetë bosh.",
    apiKeyNotFoundOrDoes: "Çelësi API nuk u gjet ose nuk të përket ty.",
    apiKeyPermanentlyRevoked: "Çelësi API u revokua përgjithmonë.",
    apiKeyRotatedThePreviousKey: "Çelësi API u rrotullua. Çelësi i mëparshëm u çaktivizua menjëherë.",
    appealApproved: "Ankesa u Miratua",
    appealReason: "Arsyeja e Ankesës",
    appealReasonIsRequired: "Kërkohet arsyeja e ankesës.",
    appealRecordNotFound: "Regjistrimi i ankesës nuk u gjet.",
    appealSentToAdminModerationTeam: "Ankesa u dërgua te ekipi i moderimit të Adminit",
    appears: "Shfaqet",
    applyVisibility: "Zbato Dukshmërinë",
    applyWinner: "Zbato Fituesin",
    approvePublishCard: "Mirato & Publiko Kartën",
    approveShow: "Mirato & trego",
    asset: "Aseti:",
    attachYourChannelVideoOptional: "Bashkëngjit Videon Tënde të Kanalit (opsional)",
    attributes: "Atributet",
    audience: "Audienca",
    audienceRetentionCurvePerSecond: "Kurba e Mbajtjes së Audiencës (Për Sekondë)",
    audioDescriptionAd: "Përshkrimi Audio (AD)",
    audioDescriptionAdTracksMustBe: "Pistat e Përshkrimit Audio (AD) duhet të jenë të llojit audio.",
    audioDubbingInstrumentalTrack: "Pista e Dublimit Audio / Instrumentale",
    audioDubbingLanguage: "Gjuha e dublimit audio",
    audioDubbingTracks: "Pistat e Dublimit Audio",
    audioSyncOffsetMilliseconds: "Zhvendosja e sinkronizimit audio në milisekonda",
    audioTrackLabel: "Etiketa e pistës audio",
    audioTrackLabelEGEnglish: "Etiketa e pistës audio (p.sh. Dublim Anglisht / Përshkrim Audio)",
    audio: "Audio:",
    auditHistory: "Historia e Auditimit",
    authenticationScopes: "Autentifikimi & Fushat",
    authenticationIsRequiredToManageThe: "Kërkohet autentifikim për të menaxhuar API-në e Krijuesit.",
    autoSelectTimerSeconds: "Kohëmatësi i Zgjedhjes Automatike (Sekonda)",
    avgLatency: "Latenca Mesatare",
    avgViews: "shikime mesatare",
    avgWatch: "Shikim Mesatar:",
    back1Second: "Kthehu 1 sekondë",
    backFromDescription: "Kthehu nga përshkrimi",
    backToStudioCameraGallery: "Kthehu te Kamera & Galeria e Studios",
    backdrop: "Sfondi",
    bearerApiKeyForEndpointTest: "Çelësi API Bearer për testin e pikës fundore",
    bestPublishingHours: "Orët më të mira të publikimit",
    blockDanmakuSender: "Blloko dërguesin e danmaku",
    blockUser: "Blloko përdoruesin",
    brandSponsorPartnerNameOptional: "Emri i markës / partnerit sponsor (Opsional)",
    broadcastPremiereDetails: "Detajet e transmetimit dhe premierës",
    broadcastTitle: "Titulli i transmetimit",
    broadcastTitleCannotBeEmpty: "Titulli i transmetimit nuk mund të jetë bosh.",
    broadcastVisibility: "Dukshmëria e transmetimit",
    browserWebviewWebrtcSupport: "Mbështetja e shfletuesit/WebView WebRTC:",
    bulkChangeVisibility: "Ndrysho dukshmërinë në masë",
    bulkChangeZone: "Ndrysho zonën në masë",
    by: "Nga",
    calloutText: "Teksti i thirrjes",
    calls: "thirrje",
    cameraHidden: "Kamera e fshehur",
    cameraIsNotReadyEnableCamera: "Kamera nuk është gati. Aktivizo lejen e kamerës për të regjistruar.",
    camera: "Kamera:",
    cancelCheck: "Anulo kontrollin",
    cancelEdit: "Anulo redaktimin",
    cancelTimer: "Anulo koh matësin",
    cannotRotateTheSecretOnA: "Nuk mund të rrotullohet sekreti në një webhook të revokuar.",
    cardTargetVideo: "Videoja e synuar e kartës",
    cardsEndScreens: "Kartat dhe ekranet fundore",
    changeSchedule: "Ndrysho orarin",
    channelAnalytics: "Analitika e kanalit",
    chapter: "Kapitulli",
    chapterEditorTimeline: "Redaktuesi i kapitujve (Afati kohor)",
    chapterMarker: "Shënuesi i kapitullit",
    chapterName: "Emri i kapitullit",
    chapterTitle: "Titulli i kapitullit",
    checkCancelledYouCanRetryAnytime: "Kontrolli u anulua. Mund të provosh përsëri në çdo kohë pa humbur ndryshimet e draftit.",
    checkVideoQualityBeforePublishing: "Kontrollo cilësinë e videos para publikimit",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Kontrollon metadatat, miniaturën, mbivendosjen/shpejtësinë e titrave, kornizat e errëta të videos dhe nivelet e audios në pajisje para publikimit. Vetëm problemet kritike bllokojnë publikimin; draftet private mund të ruhen gjithmonë.",
    choiceOptions24Options: "Opsionet e zgjedhjes (2–4 opsione)",
    chooseARecordingLimitFrom15: "Zgjidh një limit regjistrimi nga 15 deri në 180 sekonda",
    chooseAVideoFrameOrUpload: "Zgjidh një kornizë videoje ose ngarko një imazh të personalizuar",
    chooseFileFromDevice: "Zgjidh skedar nga pajisja...",
    chooseMp3AudioFromDevice: "Zgjidh MP3 / Audio nga pajisja",
    chunkedUploadQueue: "Radha e ngarkimit me pjesë",
    cleanChannelStatus: "Status i pastër i kanalit",
    clearLanguageSearch: "Pastro kërkimin e gjuhës",
    clearLocation: "Pastro vendndodhjen",
    clicks: "Klikime:",
    clipLinkCopied: "Lidhja e klipit u kopjua!",
    clipPublished: "Klipi u publikua!",
    clipTitle: "Titulli i klipit",
    closeAudioPicker: "Mbyll zgjedhësin e audios",
    closeBroadcastDetails: "Mbyll detajet e transmetimit",
    closeDurationModal: "Mbyll dritaren e kohëzgjatjes",
    closeKurotubeStudio: "Mbyll KuroTube Studio",
    closeLiveBroadcast: "Mbyll transmetimin live",
    closeLiveModal: "Mbyll dritaren live",
    closePost: "Mbyll postimin",
    closeShortsCamera: "Mbyll kamerën e Shorts",
    collaboration: "Bashkëpunim",
    collaborationCommentsClipsReactionDuetRemix: "Bashkëpunim, komente, klipe, duet reagimi, remix dhe danmaku",
    commaSeparatedTagsAnimeAction: "Etiketa të ndara me presje (Anime, Aksion...)",
    commentModerationUpdated: "Moderimi i komenteve u përditësua",
    comments: "komente",
    comments_2: "Komente",
    community: "Komuniteti",
    communityViewerPermissions: "Lejet e komunitetit dhe shikuesve",
    communityContributionReviewQueue: "Radha e shqyrtimit të kontributeve të komunitetit",
    communityContributionsSubDub: "Kontributet e komunitetit (Titrim dhe dublim)",
    communityGuidelinesViolation: "Shkelje e udhëzimeve të komunitetit",
    communityPostPublished: "Postimi i komunitetit u publikua",
    communityPostPublished_2: "Postimi i komunitetit u publikua!",
    confirmReject: "Konfirmo refuzimin",
    connectingDeviceCamera: "Po lidhet kamera e pajisjes...",
    connectingLiveCamera: "Po lidhet kamera live...",
    contentIsIntendedForGeneralAudiences: "Përmbajtja është e destinuar për audiencë të përgjithshme, adoleshentë ose të rritur.",
    contributionRejectedWithReasonSentTo: "Kontributi u refuzua, me arsyen e dërguar te dorëzuesi.",
    contributor: "Kontribuesi:",
    controlWhoCanSeeThisVideo: "Kontrollo kush mund ta shohë këtë video",
    copiedToClipboard: "U kopjua në kujtesën e fragmenteve",
    copy: "Kopjo",
    copyClipLink: "Kopjo lidhjen e klipit",
    copyCurl: "Kopjo cURL",
    copyTheLinkAboveManually: "Kopjo lidhjen e mësipërme manualisht.",
    correct: "E saktë",
    couldNotDecodeInThisBrowser: "Nuk mund të dekodohej në këtë shfletues",
    coverImageUrl: "URL e imazhit të kopertinës",
    createATitleTypeToMention: "Krijo një titull (shkruaj @ për të përmendur një kanal)",
    createAVertical916Upload: "Krijo një ngarkim vertikal 9:16",
    createClip: "Krijo klip",
    createClip560s: "Krijo klip (5–60s)",
    createCommunityPost: "Krijo postim komuniteti",
    createNewApiKey: "Krijo çelës të ri API",
    createNewPlaylist: "Krijo listë dëgjimi të re",
    createNewSeries: "Krijo serial të ri",
    createPost: "Krijo postim",
    creating: "Po krijohet...",
    creatorApiRestEndpointTester: "Testuesi i pikave fundore REST të Creator API",
    creatorApiWebhooksIntegrationAnalytics: "Creator API, Webhooks dhe analitika e integrimit",
    creatorChannelNotFoundForThis: "Kanali i krijuesit nuk u gjet për këtë llogari.",
    creatorOriginalWork: "Vepër origjinale e krijuesit",
    creatorStudioMenu: "Menyja e Creator Studio",
    critical: "Kritike",
    criticalIssuesFoundDuringPreFlight: "U gjetën probleme kritike gjatë kontrollit Pre-Flight QA.",
    customThumbnailPngJpgWebp: "Miniaturë e personalizuar (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Moderimi i danmaku u përditësua",
    decisionPointBranch: "Pika e vendimit (Degëzim)",
    decisionTypeToAppeal: "Lloji i vendimit për apelim",
    declarePaidSponsorshipsOrBrandPartnerships: "Deklaro sponsorizimet e paguara ose partneritetet e markave",
    defaultPublicationZone: "Zona e parazgjedhur e publikimit",
    deleteCard: "Fshi kartën",
    deleteChapter: "Fshi kapitullin",
    deleteCommunityPost: "Fshi postimin e komunitetit",
    deleteEndScreen: "Fshi ekranin fundor",
    deletePlaylist: "Fshi listën e dëgjimit",
    deletePost: "Fshi postimin",
    deleteSelected: "Fshi të zgjedhurat",
    deleteSeries: "Fshi serialin",
    deleteVideo: "Fshi videon",
    delta: "Delta",
    devicePhoto: "Foto e pajisjes",
    directViewersToOtherEpisodesOr: "Drejto shikuesit te episodet ose videot e tjera në kanalin tënd",
    disableC: "Çaktivizo C",
    displayFloatingLiveCommentsDirectlyOver: "Shfaq komentet live lundruese drejtpërdrejt mbi luajtësin e videos.",
    doNotAttachAVideo: "Mos bashkëngjit video",
    doesNotMeetTrackQualityStandards: "Nuk përmbush standardet e cilësisë së këngës.",
    donTShowThisVideoTo: "Mos ia trego këtë video shikuesve nën 18 vjeç.",
    draft: "DRAFT",
    draftHidden: "Draft (I fshehur)",
    draftSaved: "Drafti u ruajt",
    dragClipEnd: "Tërhiq fundin e klipit",
    dragClipStart: "Tërhiq fillimin e klipit",
    dragTheScrubberToPreviewLyrics: "Tërhiq rrëshqitësin për të parë paraprakisht kohën e tekstit...",
    dubbedAlternativeVersion: "Version i dubluar / alternativ",
    eGOriginalWorkLicensePermission: "p.sh. leja e licencës së veprës origjinale ose konteksti i klipit",
    edit: "Redakto",
    editApprove: "Redakto dhe mirato",
    editApproveXRaySuggestion: "Redakto dhe mirato sugjerimin X-Ray",
    editTracks: "Redakto dhe këngët",
    editStreamDetails: "Redakto detajet e transmetimit",
    editThumbnail: "Redakto miniaturën",
    editVideoThumbnail: "Redakto miniaturën e videos",
    editXRayCard: "Redakto kartën X-Ray",
    effects: "Efektet",
    enableADisclosureLabelIfVisuals: "Aktivizo një etiketë zbulimi nëse pamjet, zërat ose skenat realiste janë gjeneruar duke përdorur AI.",
    enableCameraMicrophone: "Aktivizo kamerën dhe mikrofonin",
    enableIfTheVideoCoversPlot: "Aktivizo nëse videoja mbulon fundet e historisë; shikuesit me Spoiler Guard të aktivizuar do të marrin një paralajmërim para se të shohin parapamjet/komentet.",
    end: "Fund",
    endScreenTargetVideo: "Videoja e synuar e ekranit fundor",
    endScreens: "Ekranet fundore",
    endpointsCopyExamples: "Pikat fundore dhe shembuj kopjimi",
    enterAtLeast2PollOptions: "Fut të paktën 2 opsione sondazhi.",
    enterBroadcastOrPremiereTitle: "Fut titullin e transmetimit ose premierës...",
    episodeAddedToSeason: "Episodi u shtua në sezon!",
    episodeTitle: "Titulli i episodit",
    errorsRateLimit: "Gabime / Kufiri i shpejtësisë",
    eventType: "Lloji i ngjarjes",
    events: "Ngjarje:",
    exampleEpicClimaxBattleMoment: "Shembull: Moment epik kulmor beteje!",
    exampleNewEpisodeQACasual: "Shembull: Pyetje dhe përgjigje për episodin e ri, bisedë e lirë...",
    exampleStudioAnimediaId: "Shembull: ID e Studio Animedia",
    experiments: "eksperimente",
    explainWhyThisModerationDecisionShould: "Shpjego pse ky vendim moderimi duhet të rishqyrtohet...",
    failedToAddEpisode: "Dështoi shtimi i episodit.",
    failedToAddSeason: "Dështoi shtimi i sezonit.",
    failedToApplyBulkAction: "Dështoi zbatimi i veprimit në masë.",
    failedToApplyWinner: "Dështoi zbatimi i fituesit.",
    failedToApproveContribution: "Dështoi miratimi i kontributit.",
    failedToCopyText: "Dështoi kopjimi i tekstit.",
    failedToCreateApiKey: "Dështoi krijimi i çelësit API.",
    failedToCreateClip: "Dështoi krijimi i klipit.",
    failedToCreatePlaylist: "Dështoi krijimi i listës së dëgjimit.",
    failedToCreateSeries: "Dështoi krijimi i serialit.",
    failedToCreateWebhook: "Dështoi krijimi i webhook.",
    failedToDeletePlaylist: "Dështoi fshirja e listës së dëgjimit.",
    failedToDeletePost: "Dështoi fshirja e postimit.",
    failedToDeleteSeries: "Dështoi fshirja e serialit.",
    failedToDeleteTrack: "Dështoi fshirja e këngës.",
    failedToDeleteXRayCard: "Dështoi fshirja e kartës X-Ray.",
    failedToGenerateAiSubtitles: "Dështoi gjenerimi i titrave AI.",
    failedToImportShortVideo: "Dështoi importimi i videos Short.",
    failedToLoadStudioApiData: "Dështoi ngarkimi i të dhënave të Studio API.",
    failedToLoadStudioManagementData: "Dështoi ngarkimi i të dhënave të menaxhimit të studios.",
    failedToModerateComment: "Dështoi moderimi i komentit.",
    failedToModerateDanmaku: "Dështoi moderimi i danmaku.",
    failedToPrepareVideoDraft: "Dështoi përgatitja e draftit të videos.",
    failedToProcessGalleryVideo: "Dështoi përpunimi i videos së galerisë.",
    failedToProcessSuggestion: "Dështoi përpunimi i sugjerimit.",
    failedToProcessXRaySuggestion: "Dështoi përpunimi i sugjerimit X-Ray.",
    failedToPublishPost: "Dështoi publikimi i postimit.",
    failedToReachWebhookEndpointCheck: "Nuk u arrit pika fundore e webhook (kontrollo CORS / lidhjen me serverin).",
    failedToReadVideoFileMetadata: "Dështoi leximi i metadatave të skedarit të videos.",
    failedToRejectContribution: "Dështoi refuzimi i kontributit.",
    failedToReorderCards: "Dështoi rirenditja e kartave.",
    failedToRevokeApiKey: "Dështoi revokimi i çelësit API.",
    failedToRevokeWebhook: "Dështoi revokimi i webhook.",
    failedToRollbackToBaseline: "Dështoi kthimi në bazë.",
    failedToRotateApiKey: "Dështoi rrotullimi i çelësit API.",
    failedToRotateWebhookSecret: "Dështoi rrotullimi i sekretit të webhook.",
    failedToRunPreFlightQa: "Dështoi ekzekutimi i analizës mediatike Pre-Flight QA.",
    failedToSaveABExperiment: "Dështoi ruajtja e eksperimentit A/B.",
    failedToSaveInteractiveEvent: "Dështoi ruajtja e ngjarjes interaktive.",
    failedToSaveLyrics: "Dështoi ruajtja e tekstit.",
    failedToSaveReleaseSchedule: "Dështoi ruajtja e orarit të publikimit.",
    failedToSaveShortRecording: "Dështoi ruajtja e regjistrimit Short.",
    failedToSaveVideoChanges: "Dështoi ruajtja e ndryshimeve të videos.",
    failedToSaveXRayCard: "Dështoi ruajtja e kartës X-Ray.",
    failedToSaveXRayEdit: "Dështoi ruajtja e redaktimit X-Ray.",
    failedToSubmitAppeal: "Dështoi dorëzimi i apelimit.",
    failedToTriggerWebhookEvent: "Dështoi aktivizimi i ngjarjes webhook.",
    failedToUpdateExperimentStatus: "Dështoi përditësimi i statusit të eksperimentit.",
    failedToUpdateStatus: "Dështoi përditësimi i statusit.",
    failedToUpdateWebhookStatus: "Dështoi përditësimi i statusit të webhook.",
    failedToUploadTrack: "Dështoi ngarkimi i këngës.",
    failedToUploadVideoFile: "Dështoi ngarkimi i skedarit të videos.",
    filterAnalyticsVideo: "Filtro videon e analitikës",
    filterAttachedTracksList: "Filtro listën e këngëve të bashkëngjitura",
    filterLanguages: "Filtro gjuhët...",
    filterThumbnailTranslationsList: "Filtro listën e përkthimeve të miniaturave",
    filterTracks: "Filtro këngët...",
    filterVideoType: "Filtro llojin e videos",
    filterVisibility: "Filtro dukshmërinë",
    filters: "Filtrat",
    fixSuggestion: "Sugjerim rregullimi:",
    flip: "Kthe",
    forward1Second: "Përpara 1 sekondë",
    frameLoopCapture: "Kapja e kornizës dhe lakut",
    frameSamplingUnsupportedCorsBlocked: "Marrja e mostrave të kornizave nuk mbështetet / CORS u bllokua",
    generatingThumbnailSprite: "Po gjenerohet miniatura dhe sprite...",
    goLive: "Dil live",
    h: "h",
    heart: "Zemër",
    hidden: "I fshehur",
    hideDraft: "Fshihe draftin",
    homeCardPreview: "Parapamja e kartës së faqes kryesore",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "I kam shqyrtuar paralajmërimet jo-kritike më poshtë dhe prapë dua të lejoj publikimin e kësaj videoje.",
    importLrcVttFileToPreview: "Importo skedarin .LRC / .VTT për parapamje",
    impressions: "Përshtypje:",
    inClientWebviewSpaModeHttp: "Në modalitetin WebView/SPA të klientit, dërgesat HTTP POST te pikat fundore të jashtme përdorin fetch të drejtpërdrejtë dhe i nënshtrohen politikës CORS të pikës fundore të destinacionit. Në vendosjet Cloud Functions, dërgesat ekzekutohen server-me-server pa kufizime CORS.",
    inVideoCards: "Karta në video",
    indonesianDubbing: "Dublim indonezian",
    integrationNameEGObsAutomation: "Emri i integrimit (p.sh. Automatizimi OBS)",
    interactiveEventSaved: "Ngjarja interaktive u ruajt!",
    interactiveTimelineEditor: "Redaktuesi interaktiv i afatit kohor",
    interactiveVideoBranchingQuizPoll: "Video interaktive (Degëzim, Kuiz, Sondazh)",
    interactiveVideoAnalytics: "Analitika e videos interaktive",
    intro: "Hyrje",
    invalidFile: "Skedar i pavlefshëm.",
    invalidShortVideoFormat: "Format i pavlefshëm i videos Short.",
    isThisVideoMadeForKids: "A është kjo video e bërë për fëmijë? (E detyrueshme)",
    issueApiKey: "Lësho çelës API",
    jumpSec: "Kërce (sek)",
    kuroAnalytics: "Analitika Kuro",
    kurotubeCreator: "Krijues KuroTube",
    kurotubeCreatorChannel: "Kanali i krijuesit KuroTube.",
    kurotubeGuest: "Vizitor KuroTube",
    kurotubeStudioEncounteredAnError: "KuroTube Studio hasi një gabim",
    kurotubeStudioManagementTools: "Mjetet e menaxhimit të KuroTube Studio",
    kurotubeStudioModes: "Modalitetet e KuroTube Studio",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio shfaq vetëm metrika reale nga shikimet, koha e shikimit, komentet dhe abonimet e tua. Ngarko dhe shiko videot e tua për të filluar regjistrimin e telemetrisë.",
    kurotubeZoneCategory: "Zona / Kategoria KuroTube",
    last30Days: "30 ditët e fundit",
    last7Days: "7 ditët e fundit",
    last90Days: "90 ditët e fundit",
    lastUsed: "Përdorur së fundi:",
    licenseDistributionRights: "Licenca dhe të drejtat e shpërndarjes",
    lighting: "Ndriçimi",
    likes: "pëlqime",
    limit: "Kufiri",
    liveAudio: "Audio live",
    liveInteractionModerationSyncedSettings: "Ndërveprimi live dhe moderimi (Cilësime të sinkronizuara)",
    liveReadinessPremiereSchedule: "Gatishmëria live dhe orari i premierës",
    liveStreamingStatus: "Statusi i transmetimit live",
    liveTelemetryStatisticalVerdict: "Telemetria live dhe verdikti statistikor",
    location: "Vendndodhja",
    locationContentZone: "Vendndodhja dhe zona e përmbajtjes",
    locationZone: "Vendndodhja • Zona",
    lyricsJapanese: "Teksti (Japonisht)",
    lyricsContentOrFileIsEmpty: "Përmbajtja e tekstit ose skedari është bosh.",
    lyricsLabelEGRomajiEnglish: "Etiketa e tekstit (p.sh. Romaji + Përkthimi në anglisht)",
    lyricsLanguage: "Gjuha e tekstit",
    lyricsTrackLabel: "Etiketa e këngës së tekstit",
    madeForKids: "E bërë për fëmijë",
    madeSpecificallyForKids: "E bërë posaçërisht për fëmijë",
    mainThumbnail: "Miniatura kryesore",
    manageContentPlaylists: "Menaxho përmbajtjen dhe listat e dëgjimit",
    manageInteractionsCollaboration: "Menaxho ndërveprimet dhe bashkëpunimin",
    manageSha256HashedApiKeys: "Menaxho çelësat API të hash-uar me SHA-256, pikat fundore REST me kufizim shpejtësie dhe webhook të nënshkruar me HMAC-SHA256.",
    manageStudio: "Menaxho studion",
    markAsInstrumentalTrackFor1: "Shëno si këngë instrumentale (për modalitetin Karaoke me 1 prekje)",
    markAsSpoilerFollowsSpoilerGuard: "Shëno si spoiler (ndjek rregullat e Spoiler Guard)",
    markClipAsSpoiler: "Shëno klipin si spoiler",
    markThisVideoAsGreatFor: "Shëno këtë video si të shkëlqyer për praktikë gjuhësore me Study Mode, kapjen e fjalorit nga titrat dhe përsëritjen e rreshtave.",
    markVideoAsSpoilerHeavy: "Shëno videon si me shumë spoiler",
    max3ThumbnailVariants2Title: "Maks. 3 variante miniaturash dhe 2 variante titujsh • Rëndësi 95% e testit Z + parmaku i mbajtjes",
    maxRetries: "Maks. riprovime:",
    mediaMetadataCheckBeforePublishing: "Kontrolli i medias dhe metadatave para publikimit",
    mentionChannel: "Përmend kanalin",
    messageCannotBeEmpty: "Mesazhi nuk mund të jetë bosh.",
    mic: "Mikrofoni",
    microphoneMuted: "Mikrofoni është në heshtje",
    minSamplesVariant: "Min. mostra/variant:",
    moderationWarning: "Paralajmërim moderimi",
    more: "Më shumë",
    moveDown: "Lëviz poshtë",
    moveUp: "Lëviz lart",
    moveZone: "Lëviz zonën",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV ose MKV • Hap automatikisht ekranin Shto detaje",
    multiPartSeries: "Serial me shumë pjesë",
    mute: "Hesht",
    muted: "Në heshtje",
    myVideoContainsPaidPromotion: "Videoja ime përmban promovim të paguar",
    newApiKeyShownOnceOnly: "Çelës i ri API (Shfaqet vetëm një herë)",
    newEpisodeDraftViaApi: "Draft episodi i ri përmes API",
    newPlaylistName: "Emri i listës së re të dëgjimit",
    newPlaylistVisibility: "Dukshmëria e listës së re të dëgjimit",
    newSeries: "Serial i ri",
    newShort: "Short i ri",
    newUpdateFromKurotubeStudio: "Përditësim i ri nga KuroTube Studio!",
    newUpload: "Ngarkim i ri",
    newUploadsAndInteractionsAreDisabled: "Ngarkimet dhe ndërveprimet e reja janë çaktivizuar derisa një Admin të miratojë apelimin tënd.",
    newVideo: "Video e re",
    noActiveABExperimentsYet: "Ende nuk ka eksperimente aktive A/B. Hap redaktuesin e videos në Videot e mia për të filluar testimin e varianteve.",
    noApiKeysYetCreateYour: "Ende nuk ka çelësa API. Krijo çelësin tënd të parë më lart për të aksesuar pikat fundore REST të Krijuesit.",
    noChaptersYetClickAddChapter: "Ende nuk ka kapituj. Kliko Shto kapitull për të ndarë segmentet e videos.",
    noCommentsOnYourVideosYet: "Ende nuk ka komente në videot e tua.",
    noCommunityPostsForYourChannel: "Ende nuk ka postime komuniteti për kanalin tënd.",
    noCommunityXRaySuggestionsAwaiting: "Nuk ka sugjerime komuniteti X-Ray që presin shqyrtim.",
    noCompletePlaybackSessionsYetTo: "Ende nuk ka seanca të plota luajtjeje për të ndërtuar një kurbë mbajtjeje. Shiko një nga videot e tua në faqen Shiko për disa sekonda për të regjistruar mostra reale.",
    noDanmakuOnYourVideosYet: "Ende nuk ka danmaku në videot e tua.",
    noEndScreenVideoRecommendationsYet: "Ende nuk ka rekomandime videosh për ekranin fundor.",
    noIncomingContributionsForYourVideos: "Ende nuk ka kontribute hyrëse për videot e tua.",
    noInteractiveCardsScheduledAtAny: "Ende nuk ka karta interaktive të planifikuara në asnjë vulë kohore.",
    noInteractiveEventsDecisionQuizPoll: "Ende nuk janë regjistruar ngjarje interaktive (Vendim/Kuiz/Sondazh) ose përgjigje shikuesish.",
    noInteractiveEventsYet: "Ende nuk ka ngjarje interaktive.",
    noMatchingChannelsFound: "Nuk u gjetën kanale përputhëse.",
    noPlaylistsYetCreateYourFirst: "Ende nuk ka lista dëgjimi. Krijo listën tënde të parë më poshtë.",
    noPremiereSchedulesYet: "Ende nuk ka orare premierash",
    noRealAnalyticsDataYet: "Ende nuk ka të dhëna reale analitike",
    noSavedPlaylistsYet: "Ende nuk ka lista dëgjimi të ruajtura.",
    noSessionRecordsInThisCategory: "Ende nuk ka regjistrime seancash në këtë kategori.",
    noValidLyricsTimestampsFoundUse: "Nuk u gjetën vula kohore të vlefshme të tekstit (përdor formatin LRC [mm:ss.xx] ose VTT).",
    noValidSubtitleTimeCuesFound: "Nuk u gjetën shenja kohore të vlefshme të titrave (mbështet VTT, SRT, ASS).",
    noVideosInThisFilter: "Nuk ka video në këtë filtër",
    noVideosOnThisChannelYet: "Ende nuk ka video në këtë kanal",
    noWebhookEventDeliveriesYet: "Ende nuk ka dërgesa ngjarjesh webhook.",
    noXRayCardSuggestionsSubmitted: "Ende nuk janë dorëzuar sugjerime kartash X-Ray për videot e tua.",
    noXRayCardsForThis: "Ende nuk ka karta X-Ray për këtë video.",
    noItIsNotMadeFor: "Jo, nuk është bërë për fëmijë",
    nodeJsExpressWebhookHmacSha256: "Verifikimi HMAC-SHA256 i webhook Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Paralajmërimet jo-kritike u pranuan. Videoja është gati për publikim.",
    officialAnimatedSeries: "Serial zyrtar i animuar.",
    on: "ON",
    onlyAdminsOrModeratorsCanExecute: "Vetëm Adminët ose Moderatorët mund të ekzekutojnë veprime moderimi.",
    onlyAdminsOrModeratorsCanProcess: "Vetëm Adminët ose Moderatorët mund të përpunojnë apelime.",
    onlyTheSha256HashIs: "Vetëm hash-i SHA-256 ruhet në bazën e të dhënave. Rrotullo çelësin nëse humbet.",
    openAnyVideoInTheContent: "Hap çdo video në skedën Përmbajtja ose Redakto dhe Këngët, pastaj vendos Dukshmërinë në Të planifikuar / Premierë.",
    openQa: "Hap QA",
    openWaitingRoom: "Hap dhomën e pritjes",
    option: "Opsioni",
    optionalImageUrlHttpsOr: "URL opsionale e imazhit (https://... ose ./...)",
    optionalLinkHttpsOrWatch: "Lidhje opsionale (https://... ose /watch/...)",
    orient: "Oriento",
    originalVideoLanguage: "Gjuha origjinale e videos",
    paidPromotionBrand: "Promovim i paguar dhe markë",
    pasteYourBearerApiKeyKrt: "Ngjit çelësin tënd Bearer API (krt_live_...)",
    pathsCompleted: "shtigje të përfunduara",
    pause: "Pauzo",
    paused: "Në pauzë",
    percentageOfViewersRetainedUpTo: "Përqindja e shikuesve të mbajtur deri në çdo vulë kohore bazuar në mostra reale luajtjeje.",
    personalizedAdsCertainFeaturesWillBe: "Reklamat e personalizuara dhe disa veçori do të kufizohen për sigurinë e fëmijëve.",
    pick: "Zgjidh",
    pickAQuickPhotoOrUpload: "Zgjidh një foto të shpejtë ose ngarko nga galeria:",
    pickDeviceVideo: "Zgjidh video nga pajisja",
    pickVideoFromGalleryDeviceStorage: "Zgjidh video nga galeria / hapësira e pajisjes",
    playlistCreated: "Lista e dëgjimit u krijua",
    playlistDeleted: "Lista e dëgjimit u fshi",
    playlistNameEGEpisodes1: "Emri i listës së dëgjimit (p.sh. Koleksioni Episodet 1-12)",
    playlistNameEGFavoriteAnime: "Emri i listës së dëgjimit (p.sh., Anime e preferuar 2026)",
    playlistTitleCannotBeEmpty: "Titulli i listës së dëgjimit nuk mund të jetë bosh.",
    playlistVisibility: "Dukshmëria e listës së dëgjimit",
    pleaseSignInFirstToAccess: "Të lutem hyni fillimisht për të aksesuar KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Të lutem shkruaj fillimisht arsyen e apelimit.",
    poll: "Sondazh",
    pollOptions: "Opsionet e sondazhit",
    popularChoicePaths: "Shtigjet popullore të zgjedhjes:",
    post: "Posto",
    postAttachment: "Bashkëngjitja e postimit",
    postDeleted: "Postimi u fshi",
    practice: "Praktikë",
    practiceMode: "MODALITETI PRAKTIKË",
    preFlightQaAnalysisCancelledVideo: "Analiza Pre-Flight QA u anulua. Drafti i videos mbetet i sigurt.",
    preFlightQaCompletedWithSome: "Pre-Flight QA u përfundua me disa paralajmërime jo-kritike.",
    preFlightQaReady: "Pre-Flight QA gati",
    prePublishPreFlightQa: "Pre-Publish Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Videot premierë kanë një dhomë pritjeje me numërim mbrapsht dhe bisedë live në kohë reale para se të fillojë luajtja.",
    premieresScheduledReleases: "Premierat dhe publikimet e planifikuara",
    preparingAddDetailsScreen: "Po përgatitet ekrani Shto detaje...",
    preparingThumbnails: "Po përgatiten miniaturat...",
    preview: "Parapamje",
    previewFrom: "Parapamje nga",
    primaryThumbnailDefault: "Miniatura kryesore (Parazgjedhur)",
    private: "Private",
    privateVideoDraftTitle: "Titulli i draftit të videos private",
    privateDraft: "private/draft",
    proposer: "Propozuesi:",
    public: "public",
    public_2: "Publik",
    publicCommunityCircleFeed: "Publik • Furnizimi i komunitetit dhe rrethit",
    publishClip: "Publiko klipin",
    publishPost: "Publiko postimin",
    publishVideosToCompareReleaseHour: "Publiko video për të krahasuar performancën e orës së publikimit.",
    published: "Publikuar",
    publishing: "Po publikohet...",
    qaReportIsStaleReRun: "Raporti QA është i vjetëruar • Ekzekuto përsëri para publikimit",
    questionOrInteractiveChoicePrompt: "Pyetje ose ftesë zgjedhjeje interaktive...",
    queueHistory: "Radha dhe historiku",
    quizAccuracy: "Saktësia e kuizit:",
    quizAnswerExplanationShownAfterViewer: "Shpjegimi i përgjigjes së kuizit i shfaqur pasi shikuesi përgjigjet...",
    quotaOnDeviceProcessing: "Kuota dhe përpunimi në pajisje",
    range: "diapazoni",
    range15180Seconds: "diapazoni 15–180 sekonda",
    rateLimitErrorSchemaWebhookHmac: "Kufiri i shpejtësisë, skema e gabimeve dhe verifikimi HMAC i webhook",
    reRunQa: "Ekzekuto përsëri QA",
    readyToEditDetails: "Gati për të redaktuar detajet",
    readyToSaveOnUploadSave: "Gati për t'u ruajtur në Ngarkim/Ruajtje",
    realMultiViewerLiveStreamingIs: "Transmetimi live real me shumë shikues nuk simulohet ose falsifikohet në këtë mjedis lokal WebView sepse transmetimi RTMP/HLS ose WebRTC kërkon një server të jashtëm ingest dhe SFU/CDN.",
    realTimeAnalytics: "Analitikë në kohë reale",
    realTimeDanmaku: "Danmaku në kohë reale",
    realTimeTimelineReactions: "Reagime në kohë reale në afatin kohor",
    reason: "Arsyeja:",
    recentContent: "Përmbajtje e fundit",
    recommendedProductionIntegrationOptions: "Opsionet e rekomanduara të integrimit të prodhimit:",
    recordingOutputIsEmptyMakeSure: "Dalja e regjistrimit është bosh. Sigurohu që kamera është aktive ose importo një video nga galeria.",
    redeliverySucceeded: "Ridërgimi pati sukses!",
    refreshAnalytics: "Rifresko analitikën",
    regardlessOfYourLocationYouAre: "Pavarësisht vendndodhjes tënde, je ligjërisht i detyruar të respektosh Aktin për Mbrojtjen e Privatësisë Online të Fëmijëve (COPPA) dhe Udhëzimet e Komunitetit KuroTube.",
    regardlessOfYourLocationYouRe: "Pavarësisht vendndodhjes tënde, je ligjërisht i detyruar të respektosh Aktin për Mbrojtjen e Privatësisë Online të Fëmijëve (COPPA). Na trego nëse përmbajtja jote është bërë për fëmijë.",
    regularVideo: "Video e rregullt",
    releaseScheduleAddedToCalendar: "Orari i publikimit u shtua në kalendar!",
    reload: "Ringarko",
    reloadStudio: "Ringarko studion",
    remixCreation: "Krijimi i remix",
    removeAudio: "Hiq audion",
    removeFromQueue: "Hiq nga radha",
    removeImage: "Hiq imazhin",
    removePoll: "Hiq sondazhin",
    replace: "Zëvendëso",
    reportNotFound: "Raporti nuk u gjet.",
    reselectFile: "Rizgjidh skedarin",
    responses: "përgjigje",
    restrictCertainChatFeaturesPerCoppa: "Kufizo disa veçori bisede sipas politikës COPPA",
    resume: "Vazhdo",
    retouch: "Retush",
    retry: "Provo përsëri",
    retryFailed: "Riprovimi dështoi.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Prit sekonda kur kthehet HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Shqyrto titrat e komunitetit, dublimin dhe sugjerimet e kartave të info X-Ray para publikimit në faqen e shikimit.",
    reviewerNote: "Shënimi i shqyrtuesit:",
    revoked: "I revokuar",
    rollbackBaseline: "Kthehu në bazë",
    rotate: "Rrotullo",
    rotateSecret: "Rrotullo sekretin",
    rtcpeerconnectionAvailable: "RTCPeerConnection në dispozicion",
    runABTest: "Ekzekuto testin A/B",
    running: "Po ekzekutohet...",
    s: "s",
    savePublishCard: "Ruaj dhe publiko kartën",
    savePublishLyricsTrack: "Ruaj dhe publiko këngën e tekstit",
    saveCardChanges: "Ruaj ndryshimet e kartës",
    saveDraft: "Ruaj draftin",
    saveNewSeries: "Ruaj serialin e ri",
    savePlaylist: "Ruaj listën e dëgjimit",
    savePrivateDraft: "Ruaj draftin privat",
    saveSchedule: "Ruaj orarin",
    saveSettings: "Ruaj cilësimet",
    saveThisVideoToYourChannel: "Ruaj këtë video në koleksionin e listave të dëgjimit ose serialin e kanalit tënd",
    saveWebhook: "Ruaj webhook",
    sceneContextDescription: "Përshkrimi i kontekstit të skenës...",
    schedulePremiere: "Planifiko dhe premierë",
    scheduleEpisodeRelease: "Planifiko publikimin e episodit",
    scheduleLatestVideoAsPremiere: "Planifiko videon më të fundit si premierë",
    scheduleNotSet: "Orari nuk është vendosur",
    scheduled: "I planifikuar",
    scheduledReleaseTime: "Koha e planifikuar e publikimit",
    scheduledReleaseTime_2: "Koha e planifikuar e publikimit",
    sdhDeafHohSfxSpeakers: "SDH (Të shurdhër / me dëgjim të dobët: [SFX] dhe folësit)",
    sdhTracksMustBeOfType: "Këngët SDH duhet të jenë të llojit titër.",
    searchAiCaptionTargetLanguage: "Kërko gjuhën e synuar të titrave AI...",
    searchOrTypeCityCountryE: "Kërko ose shkruaj qytet / shtet (p.sh. Tokio, Japoni)",
    searchVideoTitleOrZone: "Kërko titullin e videos ose zonën...",
    searchingChannels: "Po kërkohen kanale...",
    seasonsFor: "Sezonet për",
    sec: "sek",
    second: "Sekondë",
    secondsBeforeEnd: "Sekonda para fundit",
    select916ShortsVideo: "Zgjidh video Shorts 9:16",
    selectASeasonAndVideoFirst: "Zgjidh fillimisht një sezon dhe një video.",
    selectAValidScheduledBroadcastTime: "Zgjidh një kohë të vlefshme të planifikuar transmetimi.",
    selectAnImageFilePngJpg: "Zgjidh një skedar imazhi (PNG/JPG/WebP) për miniaturën.",
    selectAnImageFilePngJpg_2: "Zgjidh një skedar imazhi (PNG/JPG/WebP) për përkthimin e miniaturës.",
    selectAtLeastOneValidApi: "Zgjidh të paktën një fushë të vlefshme lejeje API.",
    selectAtLeastOneWebhookEvent: "Zgjidh të paktën një lloj ngjarjeje webhook.",
    selectAudience: "Zgjidh audiencën",
    selectFiles: "Zgjidh skedarë",
    selectHd169VideoFile: "Zgjidh skedar videoje HD / 16:9 nga pajisja",
    selectLanguageForThumbnailTranslation: "Zgjidh gjuhën për përkthimin e miniaturës",
    selectManually: "Zgjidh manualisht",
    selectMultiPartEpisodes: "Zgjidh episode me shumë pjesë",
    selectRemovedVideo: "Zgjidh videon e hequr",
    selectRestEndpoint: "Zgjidh pikën fundore REST",
    selectVideoFile: "Zgjidh skedar videoje",
    selectVideoFilesToUpload: "Zgjidh skedarë videoje për t'u ngarkuar",
    selected: "të zgjedhur",
    seriesDeleted: "Seriali u fshi.",
    seriesId: "ID e serialit",
    seriesTitleEGAzureHorizon: "Titulli i serialit (p.sh. Azure Horizon)",
    sessions: "seanca",
    setAsPremiere: "Vendos si premierë",
    setTitleVisibilityAndAudienceCompliance: "Vendos titullin, dukshmërinë dhe pajtueshmërinë me audiencën",
    setUpPremiereCountdown: "Vendos numërimin mbrapsht të premierës",
    shareLatestEpisodeAnnouncementsOrGreet: "Ndaj njoftimet më të fundit të episodeve ose përshëndet fansat e tu...",
    shareStreamLink: "Ndaj lidhjen e transmetimit",
    shortSeriesSynopsis: "Përmbledhje e shkurtër e serialit...",
    shortsVertical916: "Shorts (Vertikale 9:16)",
    shortsVideoDuration: "Kohëzgjatja e videos Shorts",
    shortsVideoDurationSlider15To: "Rrëshqitësi i kohëzgjatjes së videos Shorts nga 15 deri në 180 sekonda",
    show: "Trego",
    showComment: "Trego komentin",
    showCountdownLiveChatRoomBefore: "Trego dhomën e numërimit mbrapsht dhe bisedës live para se të luhet videoja.",
    showDanmaku: "Trego danmaku",
    showDislikeCount: "Trego numrin e mospëlqimeve",
    showLess: "Trego më pak",
    shownWhenAViewerSLanguage: "Shfaqet kur gjuha e shikuesit nuk ka një miniaturë të lokalizuar.",
    sign: "NËNSHKRUAJ",
    signInNow: "Hyni tani",
    signInToDeleteVideos: "Hyni për të fshirë video.",
    signInToKurotubeStudio: "Hyni në KuroTube Studio",
    signInToManageUploadQueues: "Hyni për të menaxhuar radhët e ngarkimit, përmbajtjen e videos, analitikën e mbajtjes dhe premierat e kanalit.",
    signInToSubmitAnAppeal: "Hyni për të dorëzuar një apelim.",
    signLanguageInterpreterPip: "Interpretues i gjuhës së shenjave (PiP)",
    signLanguageTracksMustBeOf: "Këngët e gjuhës së shenjave duhet të jenë të llojit video.",
    someTracksFailedToUpload: "Disa këngë dështuan të ngarkohen.",
    splitEpisodeSegmentsSoViewersCan: "Ndaj segmentet e episodit që shikuesit të kërcejnë te momentet kryesore",
    standardDubbingAudio: "Dublim / Audio standarde",
    standardKurotubeLicense: "Licenca standarde KuroTube",
    standardSubtitles: "Titra standarde",
    standardVideoVersion: "Version standard i videos",
    start: "Fillo",
    startSeconds: "Fillimi (sekonda)",
    startPart: "Fillo pjesën",
    startTimeForChapter: "Koha e fillimit për kapitullin",
    stop: "Ndalo",
    stopPracticeMode: "Ndalo modalitetin e praktikës",
    stopShortsRecording: "Ndalo regjistrimin Shorts",
    storageUsed: "Hapësira e përdorur:",
    studioComplianceQuality: "Pajtueshmëria dhe cilësia e studios",
    studyFriendly: "Miqësor për studim",
    studyFriendly_2: "Miqësor-për-studim",
    submitModerationAppeal: "Dorëzo apelim moderimi",
    subtitleFileIsEmpty: "Skedari i titrave është bosh.",
    subtitleLabel: "Etiketa e titrave",
    subtitleLabelAutoFilledByLanguage: "Etiketa e titrave (plotësohet automatikisht nga gjuha)",
    subtitleLanguage: "Gjuha e titrave",
    subtitlesVttSrtAssAiCaptions: "Titrat (VTT / SRT / ASS) dhe titrat AI",
    subtitlesAudio: "Titrat dhe audio",
    subtitlesLyricsAudioVideo: "Titrat, teksti, audio dhe video",
    suchAsPaidProductPlacementSponsorships: "Si vendosja e paguar e produkteve, sponsorizimet ose miratimet.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Tekste të sinkronizuara dhe karaoke (LRC / LRC i përmirësuar / VTT)",
    tapUploadAboveToSelectA: "Prek Ngarko më lart për të zgjedhur një video dhe për të plotësuar detajet e publikimit të saj.",
    targetAiSubtitleLanguage: "Gjuha e synuar e titrave AI",
    tellViewersAboutYourVideoTimestamps: "Tregoju shikuesve për videon tënde, vulat kohore, kreditë ose #etiketa",
    testNewUploadEvent: "Testo ngjarjen new_upload",
    testThumbnailsTitlesWithStatisticalSignificance: "Testo miniaturat dhe titujt me rëndësi statistikore",
    testTitlesAndThumbnails: "Testo titujt dhe miniaturat",
    theVideoOwnerDisabledClipCreation: "Pronari i videos ka çaktivizuar krijimin e klipeve për këtë video.",
    thereAreNoActiveWarningsOr: "Nuk ka paralajmërime aktive ose sanksione moderimi në llogarinë tënde.",
    thumbnailSubtitles: "Miniatura dhe titrat",
    thumbnailBUrlData: "URL / të dhënat e miniaturës B",
    thumbnailCUrlData: "URL / të dhënat e miniaturës C",
    thumbnailTranslations: "Përkthimet e miniaturave",
    thumbnailVariantC: "Varianti C i miniaturës",
    time: "Koha:",
    timestampSeconds: "Vula kohore (Sekonda)",
    titleEGFrierenSawanoHiroyuki: "Titulli (p.sh. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Eksperimenti A/B i titullit dhe miniaturës",
    titleThumbnailABExperiments: "Eksperimentet A/B të titullit dhe miniaturës",
    titleThumbnailRolledBackToBaseline: "Titulli dhe miniatura u kthyen në bazë.",
    titleThumbnailOrTrackListChanged: "Titulli, miniatura ose lista e këngëve ka ndryshuar që nga raporti i fundit QA. Ekzekuto përsëri QA para publikimit për të mbajtur rezultatet të sakta.",
    to: "te",
    toHelpViewersDiscoverYourVideo: "për t'i ndihmuar shikuesit të zbulojnë videon tënde.",
    topicBroadcastNote: "Tema / Shënimi i transmetimit",
    totalCalls: "Thirrje gjithsej",
    totalDuration: "Kohëzgjatja totale:",
    totalViews: "shikime gjithsej",
    trackRemoved: "Kënga u hoq",
    trackVersionHistory: "Historiku i versioneve të këngës",
    unlisted: "e palistuar",
    unlisted_2: "E palistuar",
    unpin: "Hiq gozhdën",
    unsupportedVideoFormat: "Format videoje i pambështetur.",
    upcomingEpisodeTitle: "Titulli i episodit të ardhshëm",
    upload: "Ngarko",
    upload1OrMultipleAudioDubs: "Ngarko 1 ose disa dublime audio",
    upload1OrMultipleVideoDub: "Ngarko 1 ose disa këngë dublimi videoje",
    upload1OrMultipleVttSrt: "Ngarko 1 ose disa skedarë VTT / SRT / ASS",
    uploadFailed: "Ngarkimi dështoi",
    uploadFormat: "Formati i ngarkimit",
    uploadFromGallery: "Ngarko nga galeria",
    uploadNow: "Ngarko tani",
    uploadSequentialAnimeTutorialEpisodes: "Ngarko episode anime / udhëzuese në rend",
    uploadVideosViaTheUploadTab: "Ngarko video përmes skedës Ngarko për të menaxhuar detajet, titrat dhe oraret e publikimit këtu.",
    uploadingDetails: "Po ngarkohen detajet...",
    uploadingVideo: "Po ngarkohet videoja...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Ngarkimet pauzohen automatikisht sepse modaliteti \"Ngarko vetëm përmes Wi-Fi\" është aktiv.",
    uploadsAreSplitInto256Kb: "Ngarkimet ndahen në pjesë 256 KB që të mund të vazhdojnë në mënyrë të sigurt nëse shkëputesh. Kandidatët e miniaturave dhe sprite-t e kërkimit nxirren drejtpërdrejt në pajisje para se të hapet ekrani Shto detaje.",
    usage: "Përdorimi:",
    useTheEditButtonOnEach: "Përdor butonin e redaktimit te çdo video për të menaxhuar dukshmërinë, COPPA të audiencës, titullin me përmendje @kanali, promovimet e paguara, kapitujt e afatit kohor, titrat AI dhe ekranet fundore.",
    useTheSliderOrLeftRight: "Përdor rrëshqitësin ose tastet shigjetë majtas/djathtas te një shënues për të zhvendosur sekondat.",
    userIsNotAuthenticated: "Përdoruesi nuk është autentikuar.",
    userNotFound: "Përdoruesi nuk u gjet.",
    variantBThumbnail: "Miniatura e variantit B",
    variantBTitleMax2Title: "Titulli i variantit B (Maks. 2 variante titujsh gjithsej)",
    versionHistory: "Historiku i versioneve",
    viaInviteLinkOnly: "Vetëm përmes lidhjes së ftesës",
    videoCards: "Kartat e videos",
    videoChapters: "Kapitujt e videos",
    videoDeleted: "Videoja u fshi",
    videoDescriptionUpTo10000Characters: "Përshkrimi i videos deri në 10000 karaktere",
    videoDetailsUploadedSaved: "Detajet e videos u ngarkuan dhe u ruajtën",
    videoDubbingTrackLanguageVersion: "Kënga e dublimit të videos / Versioni gjuhësor",
    videoDubbingTrackLanguage: "Gjuha e këngës së dublimit të videos",
    videoDubbingTracks: "Këngët e dublimit të videos",
    videoFrameOptions: "Opsionet e kornizës së videos",
    videoFrameSampling: "Marrja e mostrave të kornizave të videos",
    videoLocation: "Vendndodhja e videos",
    videoMoodVibeMoodDiscovery: "Humori / ndjesia e videos (Zbulimi i humorit)",
    videoMoodSpoilerProtectionAiLanguage: "Humori i videos, mbrojtja nga spoiler, AI, gjuha dhe etiketat",
    videoNotFound: "Videoja nuk u gjet.",
    videoPassedAllPreFlightQa: "Videoja kaloi të gjitha kontrollet Pre-Flight QA!",
    videoPreview: "Parapamja e videos",
    videoReadyCompleteDetailsBeforePublishing: "Videoja është gati! Plotëso detajet para publikimit.",
    videoRemoval: "Heqja e videos",
    videoSyncOffsetMilliseconds: "Zhvendosja e sinkronizimit të videos në milisekonda",
    videoTagsCommaSeparatedMax20: "Etiketat e videos (Të ndara me presje, maks. 20)",
    videoTitleIsRequired: "Titulli i videos është i detyrueshëm.",
    videoTitleMustBe100Characters: "Titulli i videos duhet të jetë 100 karaktere ose më pak.",
    videoTrackLabel: "Etiketa e këngës së videos",
    videosCommentsCommunityPosts: "video, komente dhe postime komuniteti",
    viewAll: "Shiko të gjitha",
    viewerClipping: "Prerja nga shikuesit",
    viewerSuggestions: "Sugjerimet e shikuesve",
    viewers: "shikues",
    views: "shikime",
    visibility: "Dukshmëria",
    warningHistoryAppealStatus: "Historiku i paralajmërimeve dhe statusi i apelimit",
    warnings: "Paralajmërime",
    webhookCreatedCopyYourHmacSigning: "Webhook u krijua. Kopjo tani sekretin tënd të nënshkrimit HMAC.",
    webhookDeliveryLogNotFound: "Regjistri i dërgesës webhook nuk u gjet.",
    webhookDeliveryLogsMax5Retries: "Regjistrat e dërgesës webhook (Maks. 5 riprovime + Letër e vdekur)",
    webhookEnabled: "Webhook u aktivizua.",
    webhookEndpointUrl: "URL e pikës fundore webhook",
    webhookEndpointUrlIsInvalidOr: "URL e pikës fundore webhook është e pavlefshme ose e bllokuar.",
    webhookHmacSigningSecretShownOnce: "Sekreti i nënshkrimit HMAC i webhook (Shfaqet vetëm një herë)",
    webhookName: "Emri i webhook",
    webhookNameEGDiscordRelay: "Emri i webhook (p.sh. Discord Relay)",
    webhookNameCannotBeEmpty: "Emri i webhook nuk mund të jetë bosh.",
    webhookNotFound: "Webhook nuk u gjet.",
    webhookRevoked: "Webhook u revokua.",
    webhookSigningSecretRotated: "Sekreti i nënshkrimit webhook u rrotullua.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT u ruajt në blob.",
    whatAreYouWorkingOnShare: "Çfarë po punon? Ndaj klipe, sondazhe ose publikimin tënd më të fundit...",
    winningVariantAppliedToVideo: "Varianti fitues u zbatua në video!",
    writeAClearRejectionReasonFor: "Shkruaj një arsye të qartë refuzimi për kontribuesin...",
    writeAMessageOrAttachA: "Shkruaj një mesazh ose bashkëngjit fillimisht një foto/video.",
    writeFullEpisodeSynopsisKeyChapter: "Shkruaj përmbledhjen e plotë të episodit, vulat kohore kryesore të kapitujve, kreditë e muzikës, lidhjet e referencës ose përmend @kanale bashkëpunëtore...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (përdore si çelës idempotence)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Kërkesa maksimale në minutë për çelësin API",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Kuota e mbetur në dritaren aktive",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Sekondat epoch kur kuota rivendoset",
    xRayCardCategory: "Kategoria e kartës X-Ray",
    xRayCardEditedPublished: "Karta X-Ray u redaktua dhe u publikua.",
    xRayCardUpdated: "Karta X-Ray u përditësua.",
    xRayInfoCards: "Kartat e info X-Ray",
    xRayInfoCardsCommunitySuggestions: "Kartat e info X-Ray dhe sugjerimet e komunitetit",
    xRayPublishStatus: "Statusi i publikimit X-Ray",
    xRaySuggestionEditedPublished: "Sugjerimi X-Ray u redaktua dhe u publikua.",
    xRaySuggestions: "Sugjerimet X-Ray",
    yesItIsMadeForKids: "Po, është bërë për fëmijë",
    youCanChoose1ImageFor: "Mund të zgjedhësh 1 imazh për gjuhën e zgjedhur, ose të zgjedhësh disa skedarë të emërtuar ",
    youDoNotHaveAnySeries: "Ende nuk ke asnjë serial. Krijo serialin tënd të parë më lart!",
    youDoNotHavePermissionTo: "Nuk ke leje për të fshirë këtë video.",
    youDoNotHavePermissionTo_2: "Nuk ke leje për të redaktuar këtë video.",
    yourAccountIsSuspendedBanned: "Llogaria jote është pezulluar (E ndaluar)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " llogari për të menaxhuar demo seeder, moderimin, komentet e përdoruesve dhe sigurinë.",
    demoBadgeOnCards: "\"DEMO\" Distinktivi në karta",
    demoBadgeShown: "\"DEMO\" distinktivi u shfaq.",
    demoFiles: "Skedarët /demo/",
    accessDeniedAdminOnly: "Qasje e mohuar • Vetëm Admin",
    accountAppeal: "Apelim llogarie",
    accountBanLifted: "Ndalimi i llogarisë u hoq.",
    actionReasonNoteForWarningBan: "Shënim arsyeje veprimi (për paralajmërim / ndalim)...",
    active: "Aktiv",
    actor: "Aktori:",
    addHomeBanner: "Shto banner në faqen kryesore",
    addShopItemVirtualCoins: "Shto artikull dyqani (KuroCoins virtuale)",
    adminConsole: "Konsola e Adminit",
    adminPermissionRequired: "Kërkohet leje Admin",
    allDemoDocuments: "Të gjitha dokumentet demo",
    andThe: "dhe",
    appealApprovedAccountContentRestored: "Apelimi u miratua dhe llogaria/përmbajtja u rivendos.",
    appealRejected: "Apelimi u refuzua.",
    approve: "Mirato",
    approvedByAdmin: "Miratuar nga admini",
    auto: "Automatik",
    avatarFrame: "Korniza e avatarit",
    badgeEGNew: "Distinktivi (p.sh. NEW)",
    badgeLabel: "Etiketa e distinktivit",
    banAccount: "Ndalo llogarinë",
    banned: "E NDALUAR",
    bannerDeleted: "Banneri u fshi.",
    banners: "Bannerë",
    bannersList: "Lista e bannerëve",
    browser: "Shfletuesi:",
    coinPrice: "Çmimi i KuroCoin",
    coinReward: "Shpërblimi KuroCoin",
    coinShopItemAdded: "Artikulli i dyqanit KuroCoin u shtua!",
    coins: "KuroCoins",
    consumableItem: "Artikull i konsumueshëm",
    cosmeticItemName: "Emri i artikullit kozmetik...",
    create5FeaturedCreatorChannelsKagero: "Krijo 5 kanale krijuesish të veçuara (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 video origjinale (360p–4K, 24–240 FPS), 12 Shorts, dublim opsional, titra VTT, kapituj dhe danmaku.",
    createSeasonalEvent: "Krijo ngjarje sezonale",
    daily: "Ditore",
    dailyCheckIn: "Check-in ditor",
    danmakuStyle: "Stili i danmaku",
    deleteText: "Fshi",
    deleteAll: "Fshi të gjitha",
    deleteAllDemo: "Fshi të gjitha demo",
    deleteAllDemoData: "Të fshihen të gjitha të dhënat demo?",
    deleteDemo: "FSHI DEMO",
    demoChannels: "Kanale demo",
    demoDataGenerationCancelled: "Gjenerimi i të dhënave demo u anulua.",
    demoDataStatus: "Statusi i të dhënave demo",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, ngarkim i shpejtë, moderim, komente dhe siguri.",
    demoVideos: "video demo",
    description: "Përshkrimi",
    device: "Pajisja:",
    durationDays: "Kohëzgjatja (ditë)",
    eventAccentColor: "Ngjyra e theksit të ngjarjes",
    eventDeleted: "Ngjarja u fshi.",
    event: "Ngjarja:",
    evidence: "Provë:",
    exampleKurotubeEpisode1Teaser: "Shembull: KuroTube Episodi 1 Teaser",
    excluded: "e përjashtuar.",
    expReward: "Shpërblimi EXP",
    failedToAddShopItem: "Dështoi shtimi i artikullit të dyqanit.",
    failedToApproveAppeal: "Dështoi miratimi i apelimit.",
    failedToApproveVideo: "Dështoi miratimi i videos.",
    failedToBanTargetAccount: "Dështoi ndalimi i llogarisë së synuar.",
    failedToDeleteBanner: "Dështoi fshirja e bannerit.",
    failedToDeleteDemoData: "Dështoi fshirja e të dhënave demo.",
    failedToDeleteEvent: "Dështoi fshirja e ngjarjes.",
    failedToDeleteMission: "Dështoi fshirja e misionit.",
    failedToDeleteReportTarget: "Dështoi fshirja e synuar e raportit.",
    failedToDeleteShopItem: "Dështoi fshirja e artikullit të dyqanit.",
    failedToDeleteVideo: "Dështoi fshirja e videos.",
    failedToDismissReport: "Dështoi heqja e raportit.",
    failedToHideVideo: "Dështoi fshehja e videos.",
    failedToPopulateDemoData: "Dështoi mbushja e të dhënave demo.",
    failedToRejectAppeal: "Dështoi refuzimi i apelimit.",
    failedToSaveBanner: "Dështoi ruajtja e bannerit.",
    failedToSaveEvent: "Dështoi ruajtja e ngjarjes.",
    failedToSaveMission: "Dështoi ruajtja e misionit.",
    failedToSendWarning: "Dështoi dërgimi i paralajmërimit.",
    failedToUpdateBadgeSetting: "Dështoi përditësimi i cilësimit të distinktivit.",
    failedToUpdateBannerStatus: "Dështoi përditësimi i statusit të bannerit.",
    failedToUpdateEventStatus: "Dështoi përditësimi i statusit të ngjarjes.",
    failedToUpdateFeedbackStatus: "Dështoi përditësimi i statusit të komenteve.",
    failedToUpdateItemStatus: "Dështoi përditësimi i statusit të artikullit.",
    failedToUpdateMissionStatus: "Dështoi përditësimi i statusit të misionit.",
    failedToUpdateUserBanStatus: "Dështoi përditësimi i statusit të ndalimit të përdoruesit.",
    failedToUploadVideo: "Dështoi ngarkimi i videos.",
    featured: "E VEÇUAR",
    featuredContentCuratedByKurotubeAdmins: "Përmbajtje e veçuar e kuruar nga adminët e KuroTube.",
    feedback: "Komente",
    feedbackBugReportsInbox: "Kutia hyrëse e komenteve dhe raportimeve të gabimeve",
    feedbackScreenshotAttachment: "Bashkëngjitja e pamjes së ekranit të komenteve",
    fillDemoData: "Mbush të dhënat demo",
    folderWillBeDeletedYourReal: "dosja do të fshihet. Videot e tua reale mbeten të sigurta.",
    followChannel: "Ndiq kanalin",
    hide: "Fshih",
    highlightTitle: "Titulli i theksuar...",
    home: "Faqja kryesore",
    homeBannerAdded: "Banneri i faqes kryesore u shtua.",
    ifEmptyAFrameIsAutomatically: "Nëse është bosh, një kornizë kapet automatikisht nga videoja.",
    imageUrlOptional: "URL e imazhit (opsionale)",
    items: "Artikuj",
    kuroOutfit: "Veshja Kuro",
    kurotubeAdminPanel: "Paneli i Adminit KuroTube",
    limitedSeasonalEvents: "Ngjarje sezonale të kufizuara",
    loadingAnalyticsSummary: "Po ngarkohet përmbledhja e analitikës...",
    manageMissions: "Menaxho misionet",
    markAsShort916: "Shëno si Short (9:16)",
    markAsSpoilerHeavy: "Shëno si me shumë spoiler",
    markDemoVideosOnTheFeed: "Shëno videot demo në furnizim.",
    markResolved: "Shëno si të zgjidhur",
    markReviewed: "Shëno si të shqyrtuar",
    mediaSize: "Madhësia e medias",
    minLevel: "Niveli min.",
    missionDeleted: "Misioni u fshi.",
    missionTitleEGWatch5: "Titulli i misionit (p.sh. Shiko 5 video anime)...",
    moderation: "Moderimi",
    newMissionAdded: "Mision i ri u shtua!",
    noAppealsSubmittedYet: "Ende nuk janë dorëzuar apelime.",
    noBannersSavedYet: "Ende nuk ka bannerë të ruajtur.",
    noMatchingAuditLogEntriesYet: "Ende nuk ka hyrje përputhëse në regjistrin e auditimit.",
    noNonDemoAccountsRegisteredYet: "Ende nuk ka llogari jo-demo të regjistruara.",
    noReportsMatchThisFilter: "Nuk ka raporte që përputhen me këtë filtër.",
    noSeasonalEventLinkGeneral: "Nuk ka lidhje ngjarjeje sezonale (E përgjithshme)",
    noUserFeedbackMatchesTheFilter: "Nuk ka komente përdoruesish që përputhen me filtrin.",
    noVideosInDatabaseYet: "Ende nuk ka video në bazën e të dhënave.",
    oneTime: "Një herë",
    openOnly: "Vetëm të hapura",
    openReports: "Raporte të hapura",
    or: "ose",
    originalVideoSourcesOfflineFallback: "Burimet origjinale të videos dhe rezervë offline",
    password: "Fjalëkalimi:",
    pending: "në pritje",
    phase: "Faza:",
    play: "Luaj",
    postComment: "Posto komentin",
    previewToken: "Tokeni i parapamjes",
    profileTheme: "Tema e profilit",
    publishVideo: "Publiko videon",
    quickInitial1VideoTitleUpload: "Ngarkim i shpejtë fillestar i 1 videos + titullit para Fazës 7 të Studios.",
    quickUploadAdmin: "Ngarkim i shpejtë (Admin)",
    readOnlyChronologicalTrailForSign: "Gjurmë kronologjike vetëm për lexim për hyrjet, 2FA, revokimet e seancave dhe kufizimet e shpejtësisë.",
    realAnalyticsNonDemo: "Analitikë reale (Jo-demo)",
    realChannels: "Kanale reale",
    realVideos: "Video reale",
    reject: "Refuzo",
    rejectedByAdmin: "Refuzuar nga admini",
    reloadAnalytics: "Ringarko analitikën",
    reportDismissed: "Raporti u hoq.",
    reportsQueue: "Radha e raporteve",
    reviewAppeals: "Shqyrto apelimet",
    reviewerNote: "Shënimi i shqyrtuesit...",
    role: "Roli:",
    routeZonesAnime: "Rruga (/zones/anime)",
    route: "Rruga:",
    royaltyFreeVideoCatalog: "Katalogu i videove pa të drejta autoriale",
    safeToReRunWithoutDuplicates: "Është e sigurt të ekzekutohet përsëri pa dublime. Fshi të dhënat demo pasi videot reale të ngarkohen në Studio (Faza 7).",
    saveBanner: "Ruaj bannerin",
    saveMission: "Ruaj misionin",
    searchActionUidUsernameOrSummary: "Kërko veprim, UID, emër përdoruesi ose përmbledhje...",
    seasonal: "Sezonal",
    seasonalEventNameEGWinter: "Emri i ngjarjes sezonale (p.sh. Gala e Shkëmbinjve të Dimrit)...",
    seasonalEventSaved: "Ngjarja sezonale u ruajt!",
    security: "Siguria",
    securityAuditLogImmutable: "Regjistri i auditimit të sigurisë (I pandryshueshëm)",
    selectAVideoAndEnterA: "Zgjidh një video dhe fut fillimisht një titull.",
    sender: "Dërguesi:",
    shareVideo: "Ndaj videon",
    shopItemDeleted: "Artikulli i dyqanit u fshi.",
    shortEventDescription: "Përshkrim i shkurtër i ngjarjes...",
    shortSubtitle: "Titër i shkurtër...",
    shortVideoSummary: "Përmbledhje e shkurtër e videos...",
    showingUserFeedbackSubmittedFromSettings: "Po shfaqen komentet e përdoruesve të dorëzuara nga Cilësimet (S12-04) dhe Qendra e Ndihmës.",
    stickerPack: "Paketa e ngjitësve",
    subCategory: "Nënkategori",
    switchAccount: "Ndërro llogarinë",
    tagsCommaSeparated: "Etiketa (të ndara me presje)",
    target: "Synimi",
    targetAccountBanned: "Llogaria e synuar u ndalua.",
    targetDeletedTakenDown: "Synimi u fshi / u hoq.",
    testAccount: "Llogaria e testit:",
    thisPageIsOnlyAvailableFor: "Kjo faqe është e disponueshme vetëm për ",
    thumbnailOptional: "Miniatura (Opsionale)",
    toContinue: "për të vazhduar:",
    toUpdateToTheLatestSeekable: "për të përditësuar në formatin më të fundit të kërkueshëm.",
    total: "gjithsej",
    type: "Lloji",
    typeDeleteDemoToConfirm: "Shkruaj DELETE DEMO për të konfirmuar.",
    unban: "Hiq ndalimin",
    until: "deri në",
    uploadVideo: "Ngarko video",
    userModeration: "Moderimi i përdoruesit",
    usesOfficialRoyaltyFreeHttpsStreaming: "Përdor burime zyrtare transmetimi HTTPS pa të drejta autoriale (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) me rezervë automatike te klipet lokale kur je offline.",
    videoApproved: "Videoja u miratua.",
    videoDeleted: "Videoja u fshi.",
    videoFileMp4Webm: "Skedari i videos (MP4/WebM) *",
    videoHidden: "Videoja u fsheh.",
    videoMoodOptional: "Humori i videos (Opsional)",
    videoTitle: "Titulli i videos *",
    videosShorts: "Video dhe Shorts",
    videosList: "Lista e videove",
    views: "Shikime",
    virtualCoinShop: "Dyqani i KuroCoins virtuale",
    warn: "Paralajmëro",
    warningSentToUser: "Paralajmërimi iu dërgua përdoruesit.",
    warnings: "Paralajmërime:",
    watchMinutes: "Minuta shikimi",
    watchVideos: "Shiko video",
    weekly: "Javore",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Variante pozash/shprehjesh)",
    aBExperimentsRequire2To: "Eksperimentet A/B kërkojnë 2 deri në 3 variante.",
    buttonsButtonRippleEffect: "Butonat (Butoni dhe efekti i valëzimit):",
    closeDrawer: "Mbyll sirtarin",
    closeDrawer_2: "Mbyll sirtarin",
    closeReactionDuet: "Mbyll duetin e reagimit",
    closeVoting: "Mbyll votimin",
    dangerButtonClicked: "Butoni i rrezikut u klikua!",
    ghostButtonClicked: "Butoni fantazmë u klikua!",
    iconbuttonClicked: "Butoni i ikonës u klikua",
    localAccountVerificationEmailUseThe: "Email verifikimi i llogarisë lokale. Përdor tokenin ose butonin më poshtë për të vazhduar.",
    maximum2TitleVariants: "Maksimumi 2 variante titujsh.",
    maximum3ThumbnailVariants: "Maksimumi 3 variante miniaturash.",
    openAdminPanel: "Hap panelin e Adminit",
    openAnyVideoAndTapThe: "Hap çdo video dhe prek butonin Studim poshtë luajtësit për të kapur fjalë nga titrat.",
    openAnyVideoPlayerToCreate: "Hap çdo luajtës videoje për të krijuar shënime Markdown me vula kohore ose shënues ngjyrash në shiritin e kërkimit.",
    openSlideDrawerDemo: "Hap demo-n e sirtarit rrëshqitës",
    openVoting: "Hap votimin",
    outlineButtonClicked: "Butoni me kontur u klikua!",
    primaryButtonClicked: "Butoni kryesor u klikua!",
    secondaryButtonClicked: "Butoni dytësor u klikua!",
    toggle: "Ndërro",
    toggleAllIcons: "Ndërro të gjitha ikonat",
    uploadedSintel1080pBlenderOpenMovie: "U ngarkua: Sintel 1080p Blender Open Movie Review!",
  },
  routes: {
    applicationError: "Gabim aplikacioni",
    failedToLoadAdminPanel: "Dështoi ngarkimi i panelit të Adminit",
    failedToLoadChannel: "Dështoi ngarkimi i kanalit",
    failedToLoadCircleDetails: "Dështoi ngarkimi i detajeve të rrethit",
    failedToLoadClipDetails: "Dështoi ngarkimi i detajeve të klipit",
    failedToLoadClips: "Dështoi ngarkimi i klipeve",
    failedToLoadCommunityCircles: "Dështoi ngarkimi i rrathëve të komunitetit",
    failedToLoadCommunityGuidelines: "Dështoi ngarkimi i udhëzimeve të komunitetit",
    failedToLoadContributionsHub: "Dështoi ngarkimi i qendrës së kontributeve",
    failedToLoadConversation: "Dështoi ngarkimi i bisedës",
    failedToLoadDataInspector: "Dështoi ngarkimi i inspektorit të të dhënave",
    failedToLoadDevMailbox: "Dështoi ngarkimi i kutisë postare Dev",
    failedToLoadDigitalWellbeing: "Dështoi ngarkimi i mirëqenies dixhitale",
    failedToLoadDownloads: "Dështoi ngarkimi i shkarkimeve",
    failedToLoadEmbedPlayer: "Dështoi ngarkimi i luajtësit të integruar",
    failedToLoadFollowing: "Dështoi ngarkimi i ndjekjeve",
    failedToLoadHelpCenter: "Dështoi ngarkimi i qendrës së ndihmës",
    failedToLoadHelpTopic: "Dështoi ngarkimi i temës së ndihmës",
    failedToLoadHistory: "Dështoi ngarkimi i historikut",
    failedToLoadHome: "Dështoi ngarkimi i faqes kryesore",
    failedToLoadKuroReward: "Dështoi ngarkimi i Kuro Reward",
    failedToLoadKuroShop: "Dështoi ngarkimi i KuroShop",
    failedToLoadKurotubeStudio: "Dështoi ngarkimi i KuroTube Studio",
    failedToLoadKurowrapped: "Dështoi ngarkimi i KuroWrapped",
    failedToLoadLikedVideos: "Dështoi ngarkimi i videove të pëlqyera",
    failedToLoadMessages: "Dështoi ngarkimi i mesazheve",
    failedToLoadMyNotes: "Dështoi ngarkimi i shënimeve të mia",
    failedToLoadNotifications: "Dështoi ngarkimi i njoftimeve",
    failedToLoadOnThisDay: "Dështoi ngarkimi i kujtimeve Në këtë ditë",
    failedToLoadPasswordRecovery: "Dështoi ngarkimi i rikuperimit të fjalëkalimit",
    failedToLoadPasswordReset: "Dështoi ngarkimi i rivendosjes së fjalëkalimit",
    failedToLoadPlaylists: "Dështoi ngarkimi i listave të dëgjimit",
    failedToLoadPrivacyPolicy: "Dështoi ngarkimi i politikës së privatësisë",
    failedToLoadPrivateVault: "Dështoi ngarkimi i kasafortës private",
    failedToLoadProfile: "Dështoi ngarkimi i profilit",
    failedToLoadRegistrationPage: "Dështoi ngarkimi i faqes së regjistrimit",
    failedToLoadReleaseSchedule: "Dështoi ngarkimi i orarit të publikimit",
    failedToLoadSearchResults: "Dështoi ngarkimi i rezultateve të kërkimit",
    failedToLoadSeriesDetails: "Dështoi ngarkimi i detajeve të serialit",
    failedToLoadSeriesHub: "Dështoi ngarkimi i qendrës së serialeve",
    failedToLoadSettings: "Dështoi ngarkimi i cilësimeve",
    failedToLoadShorts: "Dështoi ngarkimi i Shorts",
    failedToLoadSignInPage: "Dështoi ngarkimi i faqes së hyrjes",
    failedToLoadSplitView: "Dështoi ngarkimi i pamjes së ndarë",
    failedToLoadStudyMode: "Dështoi ngarkimi i modalitetit të studimit",
    failedToLoadStyleGuide: "Dështoi ngarkimi i udhëzuesit të stilit",
    failedToLoadTermsOfService: "Dështoi ngarkimi i kushteve të shërbimit",
    failedToLoadTopic: "Dështoi ngarkimi i temës",
    failedToLoadVideoPlayer: "Dështoi ngarkimi i luajtësit të videos",
    failedToLoadVirtualCoinAccount: "Dështoi ngarkimi i llogarisë virtuale KuroCoin",
    failedToLoadWatchLater: "Dështoi ngarkimi i Shiko më vonë",
    failedToLoadZones: "Dështoi ngarkimi i zonave",
    pageNotFound: "Faqja nuk u gjet",
  },
  gamification: {
    msg_1StreakShield: " (+1 Mburojë serie)",
    streakFreezeActive: " (Ngrirja e serisë aktive!)",
    buy: "+ Bli",
    buyMore: "+ Bli më shumë",
    msg_1StreakFreezeCrystal: "+1 Kristal ngrirjeje serie",
    avatarFrame: "+Kornizë avatari",
    msg_1DayMissed1StreakFreeze: "1 ditë e humbur — 1 Ngrirje serie do të mbrojë automatikisht serinë tënde sot.",
    accountIsInactiveOrRestricted: "Llogaria është joaktive ose e kufizuar.",
    activeBoostsNone: "Përforcime aktive: Asnjë",
    activity: "Aktiviteti",
    allLevels: "Të gjitha nivelet",
    alreadyCheckedInToday: "Ke bërë tashmë check-in sot.",
    angry: "I zemëruar",
    autoArmed: "I armatosur automatikisht",
    avatarPreview: "Parapamja e avatarit",
    awesome: "Mrekulli!",
    badgeUnlocked: "DISTINKTIV I ZHBLLOKUAR!",
    best: "Më i miri",
    bonusTidalCyanFrame: "Bonus: Korniza Tidal Cyan",
    buy_2: "Bli",
    buyNow: "Bli tani",
    cancelChangeMethod: "Anulo dhe ndrysho metodën",
    categorySpotlight: "Në qendër të vëmendjes së kategorisë",
    checkStatusSimulatePaymentSuccess: "Kontrollo statusin / Simulo suksesin e pagesës",
    checkInFailed: "Check-in dështoi",
    checkedInToday: "Check-in sot",
    claim: "Merr",
    claimed: "U mor",
    claiming: "Po merret...",
    closeBadgeDetails: "Mbyll detajet e distinktivit",
    closeCelebration: "Mbyll festimin",
    closeDialog: "Mbyll dialogun",
    closePreview: "Mbyll parapamjen",
    coinsDayCap: "Kufiri i KuroCoins/ditë",
    common: "I zakonshëm",
    completeTargetToUnlock: "Plotëso objektivin për të zhbllokuar",
    copied: "U kopjua!",
    current: "Aktual",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Check-in ditor",
    dailyCoinCap: "Kufiri ditor i KuroCoins",
    date: "Data",
    detail: "Detaji",
    downloadQr: "Shkarko QR",
    epic: "Epik",
    equip: "Pajis",
    equipNow: "Pajis tani",
    equipped: "I pajisur",
    equippedCosmeticUpdated: "Artikulli kozmetik i pajisur u përditësua!",
    excited: "I emocionuar",
    failedToClaimMission: "Dështoi marrja e misionit",
    failedToEquipItem: "Dështoi pajisja e artikullit",
    failedToUpdateProfileShowcase: "Dështoi përditësimi i vitrinës së profilit",
    failedToUseItem: "Dështoi përdorimi i artikullit",
    filterMonth: "Filtro muajin",
    fireShot: "Gjuajtja e zjarrit",
    frame: "Korniza",
    framePreview: "Parapamja e kornizës",
    happy: "I lumtur",
    instantQrisAllEWallets: "QRIS i menjëhershëm (Të gjitha portofolat elektronikë)",
    insufficientVirtualCoinsBalance: "Bilanci i pamjaftueshëm i KuroCoins virtuale.",
    itemIsNotAvailableInThe: "Artikulli nuk është i disponueshëm në dyqan.",
    itemNotOwnedInInventory: "Artikulli nuk zotërohet në inventar.",
    jealous: "Xheloz",
    kuroInteractive: "Kuro (Interaktiv)",
    kuroCostume: "Kostumi Kuro",
    kuroMascot: "Maskota Kuro",
    kuroRewardNavigation: "Navigimi i Kuro Reward",
    kuroShop: "KuroShop",
    kuroShopCategories: "Kategoritë e KuroShop",
    kuroShopCategoryCarousel: "Karuseli i kategorive të KuroShop",
    kyuuuTapKuroToChat: "Kyuuu~! Prek Kuro për të biseduar!",
    ledger: "Libri",
    ledgerEntryDetails: "Detajet e hyrjes në libër",
    legendary: "Legjendar",
    levelUp: "NIVEL LART!",
    levels06Roadmap: "Udhërrëfyesi i niveleve 0–6",
    limited: "I kufizuar",
    limitedEvent: "NGJARJE E KUFIZUAR",
    list: "Lista",
    locked: "I kyçur",
    love: "Dashuri",
    maxLevel: "Niveli maks.",
    minimize: "Minimizo",
    missed2DaysCheckInRestarts: "Ke humbur 2+ ditë — check-in rinis nga Dita 1.",
    missionNotFound: "Misioni nuk u gjet.",
    missionProgressHasNotReachedThe: "Përparimi i misionit nuk e ka arritur ende objektivin.",
    missionRewardHasAlreadyBeenClaimed: "Shpërblimi i misionit është marrë tashmë për këtë periudhë.",
    mood: "Humori",
    needCoins: "Nevojiten KuroCoins",
    newPerksUnlocked: "Përfitime të reja të zhbllokuara:",
    nextItem: "Artikulli tjetër",
    noActiveMissions: "Nuk ka misione aktive",
    noBadgesInThisCategory: "Nuk ka distinktivë në këtë kategori",
    noMatchingOutfitsOrItemsFound: "Nuk u gjetën veshje ose artikuj përputhës.",
    noPublicCatalogVideosFoundYet: "Ende nuk u gjetën video publike katalogu.",
    noUnlockedBadgesYet: "Ende nuk ka distinktivë të zhbllokuar",
    notOwned0x: "Nuk zotërohet (0x)",
    on: "Aktiv",
    onlyAdminsCanDeleteCatalogItems: "Vetëm Adminët mund të fshijnë artikuj katalogu.",
    onlyAdminsCanManageSeasonalEvents: "Vetëm Adminët mund të menaxhojnë ngjarje sezonale.",
    onlyAdminsCanModifyMissions: "Vetëm Adminët mund të modifikojnë misione.",
    onlyAdminsCanModifyShopItems: "Vetëm Adminët mund të modifikojnë artikuj dyqani.",
    openKuroBuddy: "Hap Kuro Buddy",
    outOfStockPurchaseOneFirst: "Nuk ka stok. Bli fillimisht një në KuroShop.",
    owned: "I zotëruar",
    pet: "Përkëdhel",
    pinned: "I gozhduar",
    pressFireShotToPreviewLive: "Shtyp \"Fire Shot\" për të parë paraprakisht danmaku fluturues live",
    previewOnProfileCardBackdrop: "Parapamje në sfondin e kartës së profilit",
    previousItem: "Artikulli i mëparshëm",
    progress: "Përparimi",
    purchaseFailed: "Blerja dështoi",
    rare: "I rrallë",
    readyToday: "Gati sot",
    recommend: "Rekomando",
    removeFromShowcase: "Hiq nga vitrina",
    rest: "Pusho",
    rewardsOutfits: "Shpërblime dhe veshje",
    sad: "I trishtuar",
    scared: "I frikësuar",
    searchLedger: "Kërko në libër...",
    searchOutfitsFramesDanmakuStickers: "Kërko veshje, korniza, danmaku, ngjitës...",
    selectKuroMood: "Zgjidh humorin e Kuro:",
    serverVerified: "Verifikuar nga serveri",
    shopItemNotFound: "Artikulli i dyqanit nuk u gjet.",
    showAll: "Trego të gjitha",
    showAllBadges: "Trego të gjithë distinktivët",
    signInIsRequired: "Hyrja është e detyrueshme.",
    signInToEarnLevel06: "Hyni për të fituar EXP të nivelit 0–6, seri check-in ditor, misione dhe 34 distinktivë të ilustruar.",
    signInToEquipItems: "Hyni për të pajisur artikuj.",
    signInToPreviewAndUnlock: "Hyni për të parë paraprakisht dhe zhbllokuar veshje Kuro, korniza avatari, tema profili dhe artikuj utiliteti me KuroCoins virtuale.",
    signInToTrackYourVirtual: "Hyni për të ndjekur bilancin tënd të KuroCoins virtuale dhe EXP.",
    signInWithAnActiveAccount: "Hyni me një llogari aktive për të marrë misione.",
    signInWithAnActiveAccount_2: "Hyni me një llogari aktive për të bërë check-in ditor.",
    signInWithAnActiveAccount_3: "Hyni me një llogari aktive për të blerë.",
    signInWithAnActiveAccount_4: "Hyni me një llogari aktive për të përdorur artikuj utiliteti.",
    sort: "Rendit:",
    statusUnlocked: "Statusi: I zhbllokuar!",
    streakFreezeCrystalWorksAutomaticallyTo: "Kristali i ngrirjes së serisë funksionon automatikisht për të mbrojtur serinë tënde nëse humb 1 ditë.",
    streakFreezeCrystals: "Kristale ngrirjeje serie",
    supportedByAllEWalletsMobile: "Mbështetet nga të gjitha portofolat elektronikë dhe bankingu celular",
    table: "Tabela",
    tapKuroToSeeReactions: "Prek Kuro për të parë reagimet!",
    tapKuro: "Prek Kuro!",
    tapLevel: "Prek nivelin",
    tapTakoOrPickAnExpression: "Prek Tako ose zgjidh një shprehje më poshtë!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Ky artikull i edicionit sezonal nuk është më aktiv.",
    tickle: "Gudulis",
    timestamp: "Vula kohore",
    toggleKuroBuddyPanel: "Ndërro panelin Kuro Buddy",
    totalPayment: "Pagesa totale",
    tryText: "Provo",
    trySelectingAnotherMissionFilter: "Provo të zgjedhësh një filtër tjetër misioni.",
    unlockThisBadgeFirstToShowcase: "Zhblloko fillimisht këtë distinktiv për ta shfaqur.",
    unlocked: "I zhbllokuar",
    upcoming: "Të ardhshme",
    use: "Përdor",
    utilityItemNotFound: "Artikulli utilitar nuk u gjet.",
    validFor: "I vlefshëm për:",
    verifiedLedgerEntries: "hyrje të verifikuara në libër",
    verifyingBankIndonesiaQris: "Po verifikohet Bank Indonesia QRIS...",
    viewEventMissions: "Shiko misionet e ngjarjes",
    virtualCoins: "KuroCoins virtuale",
    watchVideosPostCommentsOrCheck: "Shiko video, posto komente ose bëj check-in çdo ditë për të zhbllokuar distinktivët e tu të parë.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro po bën një dremitje 5-minutëshe... Zzz",
    youAlreadyOwnThisCosmeticItem: "Ke tashmë këtë artikull kozmetik.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Lokale)",
    accountCreatedPleasePersonalizeYourProfile: "Llogaria u krijua! Të lutem personalizo profilin tënd.",
    accountEmailAddress: "Adresa e emailit të llogarisë",
    accountNotFoundToComplete2fa: "Llogaria nuk u gjet për të përfunduar verifikimin 2FA.",
    addAnotherAccount: "Shto një llogari tjetër",
    alreadyHaveAnAccount: "Ke tashmë një llogari?",
    anErrorOccurredWhileProcessingThe: "Ndodhi një gabim gjatë përpunimit të kërkesës.",
    and: "dhe",
    animeFanContentCreatorOnKurotube: "Fan anime dhe krijues përmbajtjeje në KuroTube!",
    appTheme: "Tema e aplikacionit",
    appearanceLanguage: "Pamja dhe gjuha",
    available: "E disponueshme",
    backToSignIn: "Kthehu te Hyrja",
    becauseKurotubeRunsOnALocal: "Sepse KuroTube funksionon në një backend lokal të Fazës 2, një email i simuluar i është dërguar ",
    checkingAvailability: "Po kontrollohet disponueshmëria...",
    chooseAGoogleAccount: "Zgjidh një llogari Google",
    chooseAnActiveKurotubeAccount: "Zgjidh një llogari aktive KuroTube",
    chooseYourProfileAvatar: "Zgjidh avatarin e profilit tënd",
    chooseYourVisualThemeAndApp: "Zgjidh temën vizuale dhe gjuhën e aplikacionit",
    closeAccountSwitcher: "Mbyll ndërruesin e llogarisë",
    closeSignIn: "Mbyll hyrjen",
    confirmNewPassword: "Konfirmo fjalëkalimin e ri",
    connecting: "Po lidhet...",
    continue: "Vazhdo",
    continueThisAction: "vazhdo këtë veprim",
    continueToKurotubeWithOneTap: "Vazhdo te KuroTube me një prekje:",
    continueWatchingAsGuest: "Vazhdo të shikosh si vizitor",
    continueWithThisEmail: "Vazhdo me këtë email",
    createAStrongNewPasswordFor: "Krijo një fjalëkalim të ri të fortë për llogarinë tënde KuroTube",
    createKurotubeAccount: "Krijo llogari KuroTube",
    createNewAccount: "Krijo llogari të re",
    creatingAccount: "Po krijohet llogaria...",
    currentPasswordIsIncorrect: "Fjalëkalimi aktual është i pasaktë",
    darkTheme: "Tema e errët",
    dateOfBirthMin13Years: "Data e lindjes (Min. 13 vjeç)",
    demoAccountsAreForInteractionSimulation: "Llogaritë demo janë vetëm për simulimin e ndërveprimit dhe nuk mund të përdoren për hyrje.",
    demoAccountsCannotBeUsedTo: "Llogaritë demo nuk mund të përdoren për hyrje.",
    devMailboxDevMailbox: "Kutia postare Dev (/dev/mailbox)",
    displayName: "Emri i shfaqur",
    emailAddress: "Adresa e emailit",
    emailOrUsername: "Email ose emër përdoruesi",
    emailOrUsernameNotFound: "Email ose emër përdoruesi nuk u gjet",
    enterOneOfYourUnusedSingle: "Fut një nga kodet e tua të papërdorura të rikuperimit me një përdorim (p.sh. ABCD-1234).",
    enterThe6DigitCodeFrom: "Fut kodin 6-shifror nga aplikacioni yt i autentikimit.",
    enterYourEmailOrUsername: "Fut emailin ose emrin e përdoruesit...",
    enterYourPassword: "Fut fjalëkalimin...",
    enterYourRegisteredEmailToReceive: "Fut emailin tënd të regjistruar për të marrë një lidhje rikuperimi",
    exampleSakuraHaruka: "Shembull: Sakura Haruka",
    failedToResetPassword: "Dështoi rivendosja e fjalëkalimit",
    failedToSwitchAccount: "Dështoi ndërrimi i llogarisë",
    failedToSwitchProfile: "Dështoi ndërrimi i profilit",
    fair: "E drejtë",
    finishEnterHome: "Përfundo dhe hyr në faqen kryesore",
    forgotPassword: "Ke harruar fjalëkalimin?",
    forgotPassword_2: "Ke harruar fjalëkalimin?",
    googleSignInFailedPleaseTry: "Hyrja me Google dështoi. Të lutem provo përsëri.",
    hidePassword: "Fshih fjalëkalimin",
    iAgreeToKurotube: "Pajtohem me KuroTube",
    invalidAuthenticatorCode: "Kodi i autentikimit është i pavlefshëm.",
    invalidEmailAddressFormat: "Format i pavlefshëm i adresës së emailit",
    invalidOrAlreadyUsedRecoveryCode: "Kodi i rikuperimit është i pavlefshëm ose i përdorur tashmë.",
    joinTheLargestCommunityOfAnime: "Bashkohu me komunitetin më të madh të krijuesve dhe shikuesve të anime",
    kidsProfile: "Profili për fëmijë",
    kurotubeUsersMustBeAtLeast: "Përdoruesit e KuroTube duhet të jenë të paktën 13 vjeç.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube do të përshtatë rekomandimet e videove në furnizimin tënd kryesor",
    lightTheme: "Tema e çelët",
    minimum8Characters: "Minimumi 8 karaktere...",
    mustBeSignedIn: "Duhet të jesh i hyrë",
    mustBeSignedInToChange: "Duhet të jesh i hyrë për të ndryshuar fjalëkalimin",
    mustBeSignedInToUpdate: "Duhet të jesh i hyrë për të përditësuar profilin",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Fjalëkalimi i ri",
    newPasswordMustBeAtLeast: "Fjalëkalimi i ri duhet të jetë të paktën 8 karaktere",
    newToKurotubeCommunity: "I ri në komunitetin KuroTube?",
    noSavedAccountsYetSignIn: "Ende nuk ka llogari të ruajtura. Hyni për të shtuar një llogari.",
    openDevMailbox: "Hap kutinë postare Dev",
    or: "OSE",
    password: "Fjalëkalimi",
    passwordConfirmationDoesNotMatch: "Konfirmimi i fjalëkalimit nuk përputhet",
    passwordMustBeAtLeast8: "Fjalëkalimi duhet të jetë të paktën 8 karaktere",
    passwordResetLinkSentToDev: "Lidhja e rivendosjes së fjalëkalimit u dërgua te /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Tokeni i rivendosjes së fjalëkalimit është i pavlefshëm ose i skaduar.",
    passwordStrength: "Fuqia e fjalëkalimit:",
    passwordUpdatedPleaseSignIn: "Fjalëkalimi u përditësua! Të lutem hyni.",
    pickAFavoritePresetCharacterOr: "Zgjidh një personazh të preferuar të paracaktuar ose ngarko foton tënde",
    pleaseEnterAValidEmailAddress: "Të lutem fut një adresë të vlefshme emaili",
    pleaseEnterYourDateOfBirth: "Të lutem fut datën tënde të lindjes (Politika e moshës)",
    pleaseEnterYourDisplayName: "Të lutem fut emrin tënd të shfaqur",
    pleaseEnterYourKurotubeAccountDetails: "Të lutem fut detajet e llogarisë tënde KuroTube.",
    pleaseEnterYourKurotubeEmailOr: "Të lutem fut emailin ose emrin e përdoruesit tënd KuroTube",
    pleaseEnterYourPassword: "Të lutem fut fjalëkalimin tënd",
    primaryLanguage: "Gjuha kryesore",
    profileNotFound: "Profili nuk u gjet",
    quickSignInAsNakamaGoogle: "Hyrje e shpejtë si Nakama Google",
    recovery: "Rikuperimi",
    recoveryLinkSent: "Lidhja e rikuperimit u dërgua!",
    registrationFailedPleaseTryAgain: "Regjistrimi dështoi. Të lutem provo përsëri.",
    rememberMe: "Më mbaj mend",
    repeatNewPassword: "Përsërit fjalëkalimin e ri...",
    resetPassword: "Rivendos fjalëkalimin",
    resetTokenNotFoundPleaseCheck: "Tokeni i rivendosjes nuk u gjet. Të lutem kontrollo përsëri lidhjen.",
    savedAccounts: "Llogaritë e ruajtura",
    selectedAccountWasNotFound: "Llogaria e zgjedhur nuk u gjet",
    showPassword: "Trego fjalëkalimin",
    signIn: "Hyni",
    signInFailedPleaseVerifyYour: "Hyrja dështoi. Të lutem verifiko kredencialet e tua.",
    signInHere: "Hyni këtu",
    signInToKurotube: "Hyni në KuroTube",
    signInWithGoogle: "Hyni me Google",
    signInWithYourKurotubeAccount: "Hyni me llogarinë tënde KuroTube për të ndërvepruar, ruajtur historikun e shikimit dhe mbështetur krijuesit e tu të preferuar!",
    signOutOfAllAccounts: "Dil nga të gjitha llogaritë",
    signUp: "Regjistrohu",
    signUpNow: "Regjistrohu tani",
    signedOutOfAllAccounts: "U dol nga të gjitha llogaritë",
    signingIn: "Po hyn...",
    strong: "I fortë",
    switchAccountProfile: "Ndërro llogarinë dhe profilin",
    termsOfServiceV10: "Kushtet e shërbimit v1.0",
    twoStepVerification: "Verifikimi me dy hapa",
    twoStepVerification2faIsRequired: "Verifikimi me dy hapa (2FA) është i detyrueshëm për këtë llogari.",
    uniqueUsername: "Emër unik përdoruesi",
    updating: "Po përditësohet...",
    uploadCustomPhoto: "Ngarko foto të personalizuar",
    userNotFound: "Përdoruesi nuk u gjet",
    usernameIsInvalidOrAlreadyTaken: "Emri i përdoruesit është i pavlefshëm ose i zënë tashmë",
    verificationFailedPleaseCheckYourCode: "Verifikimi dështoi. Të lutem kontrollo kodin tënd.",
    verificationToken: "Tokeni i verifikimit",
    verificationTokenIsInvalidOrExpired: "Tokeni i verifikimit është i pavlefshëm ose i skaduar.",
    verifySignIn: "Verifiko dhe hyni",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifiko duke përdorur passkey-in tënd të regjistruar WebAuthn ose biometrikën e pajisjes.",
    verifyWithPasskey: "Verifiko me Passkey",
    verifyingPasskey: "Po verifikohet Passkey...",
    veryStrongSecure: "Shumë i fortë (I sigurt)",
    veryWeak: "Shumë i dobët",
    welcomeToKurotube: "Mirë se erdhe në KuroTube!",
    whatAreYourInterests: "Cilat janë interesat e tua?",
    youMustAgreeToTheKurotube: "Duhet të pajtohesh me Kushtet e Shërbimit të KuroTube.",
    yourEmailHasBeenVerifiedPlease: "Emaili yt është verifikuar! Të lutem hyni.",
  },
  analytics: {
    activeDays: "ditë aktive",
    activityIndex0100: "Indeksi i aktivitetit (0–100)",
    additionalCountriesBreakdown: "Ndarja shtesë e shteteve",
    audienceAnalyticsCards: "Kartat e analitikës së audiencës",
    backToYourAudience: "Kthehu te audienca jote",
    clipsCreated: "Klipe të krijuara",
    completeBreakdown: "Ndarja e plotë",
    downloadPngCard: "Shkarko kartën PNG",
    failedToRenderKurowrappedCard: "Dështoi shfaqja e kartës KuroWrapped.",
    favoriteChannels: "Kanalet e preferuara",
    hourlyViewingDensity: "Dendësia e shikimit për orë",
    hrs: "orë",
    index0100: "Indeksi 0–100",
    kurowrappedCardIsReadyToShare: "Karta KuroWrapped është gati për t'u ndarë!",
    latestCreation: "Krijimi më i fundit",
    latestRelease: "Publikimi më i fundit",
    nextAudienceCard: "Karta tjetër e audiencës",
    notesSaved: "Shënimet u ruajtën",
    onThisDayMemories: "Kujtimet në këtë ditë",
    openFullBreakdown: "Hap ndarjen e plotë",
    peak: "Kulmi",
    previousAudienceCard: "Karta e mëparshme e audiencës",
    recentActivity: "Aktiviteti i fundit",
    selectKurowrappedYear: "Zgjidh vitin KuroWrapped",
    selected: "I zgjedhur",
    sessionDurationDistribution: "Shpërndarja e kohëzgjatjes së seancës",
    shareCard: "Ndaj kartën",
    shares: "Ndarje",
    swipeTapAnyCardForFull: "Rrëshqit dhe prek çdo kartë për detaje të plota",
    topVideosLiveStreams: "Videot dhe transmetimet live kryesore",
    topZones: "Zonat kryesore",
    totalFollowers: "Ndjekës gjithsej",
    videosDays: "Video dhe ditë",
    viewCategoryDetails: "Shiko detajet e kategorisë",
    viewWatchesClipsAchievementsFromThis: "Shiko shikimet, klipet dhe arritjet nga kjo ditë në vitet e kaluara",
    watchTime: "Koha e shikimit",
    watchTime_2: "Koha e shikimit",
    weeklyActivityDistribution: "Shpërndarja javore e aktivitetit",
    window: "Dritarja",
    yourAudience: "Audienca jote",
  },
  search: {
    allDurations: "Të gjitha kohëzgjatjet",
    allQualities: "Të gjitha cilësitë",
    allTypes: "Të gjitha llojet",
    anytime: "Në çdo kohë",
    channels: "Kanale",
    communityCircles: "Rrathët e komunitetit",
    contentChannels: "Përmbajtje dhe kanale",
    duration: "Kohëzgjatja",
    episode: "Episodi",
    exploreSearchContent: "Eksploro dhe kërko përmbajtje",
    followers: "ndjekës",
    hasSubtitlesVtt: "Ka titra (VTT)",
    highestRated: "Më të vlerësuarat",
    insideVideoSubtitles: "Brenda videos (Titrat)",
    long10Min: "E gjatë (> 10 min)",
    medium110Min: "Mesatare (1 - 10 min)",
    members: "anëtarë",
    mostPopular: "Më populloret",
    mostRelevant: "Më të rëndësishme",
    multiAudioDubbed: "Audio e shumëfishtë / E dubluar",
    newest: "Më të rejat",
    noMatchingResults: "Nuk ka rezultate përputhëse",
    quality: "Cilësia",
    resetFilters: "Rivendos filtrat",
    season: "Sezoni",
    seasons: "Sezonet",
    seriesSeasons: "Seriale dhe sezone",
    short1Min: "E shkurtër (< 1 min)",
    showAllContent: "Trego të gjithë përmbajtjen",
    sortResults: "Rendit rezultatet",
    thisMonth: "Këtë muaj",
    thisWeek: "Këtë javë",
    thisYear: "Këtë vit",
    tryDifferentKeywordsOrAdjustDuration: "Provo fjalë kyçe të ndryshme ose rregullo filtrat e kohëzgjatjes, cilësisë dhe datës së ngarkimit.",
    typeWordsOrDialogueSpokenInside: "Shkruaj fjalë ose dialog të folur brenda videove në shiritin e kërkimit më lart për të kërcyer drejtpërdrejt te ai moment.",
    uploadDate: "Data e ngarkimit",
    videoMood: "Humori i videos",
    videos: "VIDEO",
    visitChannel: "Vizito kanalin",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Seanca aktive, 2FA dhe privatësia",
    allTopics: "Të gjitha temat",
    backToHelpCenter: "Kthehu te Qendra e Ndihmës",
    clickToUploadScreenshot: "Kliko për të ngarkuar pamjen e ekranit",
    closeTopicExplorer: "Mbyll eksploruesin e temave",
    configurePipCaptionsDanmaku: "Konfiguro PiP, titrat dhe danmaku",
    contactUs: "Na kontakto",
    describeYourIssueInDetailIncluding: "Përshkruaj problemin tënd në detaje, duke përfshirë kur ndodhi ose ndonjë mesazh gabimi...",
    didThisOfficialGuideHelpResolve: "A të ndihmoi ky udhëzues zyrtar të zgjidhësh problemin?",
    documentTableOfContents: "Tabela e përmbajtjes së dokumentit",
    expandAllSteps: "Zgjero të gjitha hapat",
    failedToSendSupportMessage: "Dështoi dërgimi i mesazhit të mbështetjes.",
    findGuidesFor60fpsPlaybackDanmaku: "Gjej udhëzues për luajtje 60FPS, danmaku, titra, cilësime llogarie dhe hapësirë offline.",
    guideCategories: "Kategoritë e udhëzuesve",
    guideStepsCopiedToClipboard: "Hapat e udhëzuesit u kopjuan në kujtesën e fragmenteve.",
    guideSummary: "Përmbledhja e udhëzuesit",
    guidelines: "Udhëzime",
    help: "Ndihmë",
    helpPolicySettings: "Cilësimet e ndihmës dhe politikave",
    helpCategories: "Kategoritë e ndihmës",
    helpCenter: "Qendra e Ndihmës",
    helpSettings: "Cilësimet e ndihmës",
    helpTopicExplorer: "Eksploruesi i temave të ndihmës",
    helpTopicSearchResults: "Rezultatet e kërkimit të temave të ndihmës",
    howCanWeHelp: "Si mund të të ndihmojmë?",
    issueCategory: "Kategoria e problemit:",
    issueDescription: "Përshkrimi i problemit:",
    kurotubeHelpCenter: "Qendra e Ndihmës KuroTube",
    kurotubeHelpTopicExplorer: "Eksploruesi i temave të ndihmës KuroTube",
    loadingMoreTopics: "Po ngarkohen më shumë tema...",
    manageCacheResolution: "Menaxho cache dhe rezolucionin",
    maximumScreenshotSizeIs5mb: "Madhësia maksimale e pamjes së ekranit është 5MB",
    noMatchingTopicsFound: "Nuk u gjetën tema përputhëse",
    notHelpful: "Jo e dobishme",
    of: "nga",
    officialGuide: "Udhëzues zyrtar",
    officialNotesKuroteamTips: "Shënime zyrtare dhe këshilla të KuroTeam",
    officialPolicyLegalDocuments: "Dokumente zyrtare të politikave dhe ligjore",
    offlineDownloads: "Shkarkime offline",
    openHelpTopicExplorer: "Hap eksploruesin e temave të ndihmës",
    openTopicExplorer: "Hap eksploruesin e temave",
    playerAudio: "Luajtësi dhe audio",
    pleaseDescribeYourIssueMin8: "Të lutem përshkruaj problemin tënd (min. 8 karaktere)",
    pngJpgUpTo5mb: "PNG, JPG deri në 5MB",
    popular: "Popullore",
    popularSearches: "Kërkime popullore:",
    prerequisitesRequirements: "Parakushte dhe kërkesa",
    print: "Printo",
    privacy: "Privatësia",
    questionsAboutThisPolicyContactKurotube: "Pyetje për këtë politikë? Kontakto Mbështetjen e KuroTube.",
    quickJump: "Kërcim i shpejtë",
    quickSelfService: "Vetë-shërbim i shpejtë",
    readGuide: "Lexo udhëzuesin",
    removeScreenshot: "Hiq pamjen e ekranit",
    reportAnIssue: "Raporto një problem",
    screenshotAttachmentOptional: "Bashkëngjitja e pamjes së ekranit (Opsionale):",
    screenshotPreview: "Parapamja e pamjes së ekranit",
    searchHelpTopics: "Kërko tema ndihme",
    searchTopicsDanmakuSubtitlesPip: "Kërko tema (danmaku, titra, PiP)...",
    selectACategoryOrSearchStep: "Zgjidh një kategori ose kërko udhëzues hap pas hapi",
    sendHelpMessage: "Dërgo mesazh ndihme",
    sendTicketScreenshots: "Dërgo biletën dhe pamjet e ekranit",
    sendingReport: "Po dërgohet raporti...",
    show8PopularTopics: "Trego 8 temat popullore",
    showing: "Po shfaqen",
    stepByStepProcedure: "Procedura hap pas hapi",
    stillNeedHelpSendAnIssue: "Ende ke nevojë për ndihmë? Dërgo një raport problemi te ekipi zyrtar i mbështetjes KuroTube.",
    supportMessageSavedTheKurotubeSupport: "Mesazhi i mbështetjes u ruajt! Ekipi i mbështetjes dhe Adminit i KuroTube mund ta shqyrtojë.",
    terms: "Kushtet",
    thankYouForYourFeedback: "Faleminderit për komentet e tua!",
    thankYouForYourFeedbackOur: "Faleminderit për komentet e tua! Ekipi ynë vazhdon të përmirësojë udhëzuesit tanë.",
    theHelpTopicYouAreLooking: "Tema e ndihmës që kërkon mund të jetë përditësuar ose zhvendosur.",
    topicNotFound: "Tema nuk u gjet",
    topics: "tema",
    topics_2: "Tema",
    unableToCopyGuideRightNow: "Nuk mund të kopjohet udhëzuesi tani.",
    viewGuide: "Shiko udhëzuesin",
    yesHelpful: "Po, e dobishme",
  },
  misc: {
    more: "...më shumë",
    clickToTestActiveStateMicro: "(Kliko për të testuar gjendjen aktive dhe mikro-animacionin)",
    noManualMeaningAdded: "(Nuk u shtua kuptim manual)",
    you: "(Ti)",
    importFontsCssActive: "@import fonts.css aktiv",
    msg_1ColorPaletteDesignTokens: "1. Paleta e ngjyrave dhe tokenët e dizajnit",
    msg_2TypographyKurofontShowcase: "2. Tipografia dhe shfaqja e KuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Maskota Tako (Oktapod blu Chibi)",
    msg_4CustomSvgIconSet26: "4. Set i personalizuar i ikonave SVG (26 ikona uniforme)",
    msg_5ReusableBaseUiComponents: "5. Komponentë bazë UI të ripërdorshëm",
    msg_6DigitCodeDoesNotMatch: "Kodi 6-shifror nuk përputhet. Sigurohu që ora e pajisjes është e saktë dhe provo përsëri.",
    accountIsRestrictedFromCreatingTime: "Llogaria është e kufizuar nga krijimi i kapsulave kohore.",
    addedToPlaylist: "U shtua në listën e dëgjimit!",
    additionalDetailsOptional: "Detaje shtesë (Opsionale)",
    allAnimeModernColorTokensKurofont: "Të gjithë tokenët e ngjyrave anime-modern, tipografia KuroFont, maskota Tako (6 poza), 26 ikona uniforme SVG me mikro-animacione dhe komponentë bazë të ripërdorshëm për fazat e ardhshme.",
    animation: "Animacioni",
    animeVideoTitle: "Titulli i videos anime",
    appLockPinMustBe4: "PIN i kyçjes së aplikacionit duhet të jetë 4 deri në 8 shifra.",
    approveSuggestion: "Mirato sugjerimin",
    approved: "I miratuar",
    approvedSkipSegments: "Segmentet e miratuara të kapërcimit",
    audioSyncCalibration: "Kalibrimi i sinkronizimit të audios",
    audioVolumeLevel: "Niveli i volumit të audios",
    authenticationIsRequiredForThisAction: "Autentikimi është i detyrueshëm për këtë veprim.",
    autoCommunity: "Komunitet automatik",
    autoSync: "Sinkronizim automatik",
    autoplayMustBeMutedMuted1: "Luajtje automatike (duhet të jetë në heshtje / muted=1)",
    autoplayNextVideo: "Luaj automatikisht videon tjetër",
    avatarsBadgesChipsVideoCard: "Avatarë, distinktivë, çipa dhe karta videoje:",
    backToFullEpisode: "Kthehu te episodi i plotë",
    blockedUrl: "URL e bllokuar",
    browserDoesNotSupportDuetRecording: "Shfletuesi nuk mbështet regjistrimin e duetit",
    canvas2dContextIsUnavailable: "Konteksti Canvas 2D nuk është i disponueshëm",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream nuk mbështetet në këtë WebView",
    cardRescheduledForTomorrow1Day: "Karta u riplanifikua për nesër (interval 1-ditor).",
    changesSavedSuccessfully: "Ndryshimet u ruajtën me sukses!",
    chapterOrSkipMarkerLabelIs: "Etiketa e kapitullit ose shënuesit të kapërcimit është e detyrueshme.",
    chapterTitleEGMainDiscussion: "Titulli i kapitullit (p.sh., Diskutimi kryesor)",
    checkbox: "Kutia e zgjedhjes",
    chooseOpmlXmlFile: "Zgjidh skedarin .opml / .xml",
    clear: "Pastro",
    clearMailbox: "Pastro kutinë postare",
    clipTitleIsRequired: "Titulli i klipit është i detyrueshëm.",
    clipsHighlightsAreDisabledByThe: "Klipet dhe theksimet janë çaktivizuar nga krijuesi në këtë video.",
    commentsAreDisabledOnThisVideo: "Komentet janë çaktivizuar në këtë video.",
    communityChaptersSkipMarkers: "Kapitujt dhe shënuesit e kapërcimit të komunitetit",
    communityCircle: "Rrethi i komunitetit",
    communityContribution: "Kontributi i komunitetit",
    communityHighlights: "Theksimet e komunitetit",
    communityHighlightsAreTurnedOffBy: "Theksimet e komunitetit janë fikur nga krijuesi për këtë video.",
    communityTrack: "Kënga e komunitetit",
    compareTwoVideosSideBySide: "Krahaso dy video krah për krah me sinkronizim opsional Master Clock",
    configureIceStunTurn: "Konfiguro ICE STUN TURN",
    contentCategory: "Kategoria e përmbajtjes",
    contentIsLoadedDirectlyFromThe: "Përmbajtja ngarkohet drejtpërdrejt nga baza e të dhënave lokale. Hyni si Admin për të ngarkuar video ose për të mbushur të dhëna demo.",
    continueOpening: "Vazhdo hapjen",
    continuePlayback: "Vazhdo luajtjen",
    continueWatchingSeries: "Vazhdo të shikosh serialin",
    contribute: "Kontribuo",
    contributeSubtitleAudioDub: "Kontribuo titra / dublim audio",
    contributionsAreDisabledForThisVideo: "Kontributet janë çaktivizuar për këtë video.",
    controlOriginal: "Kontrolli (Origjinal)",
    copyHtmlTags: "Kopjo etiketat HTML",
    copyIframe: "Kopjo Iframe",
    copyJson: "Kopjo JSON",
    copyUrlManuallyFromTheField: "Kopjo URL-në manualisht nga fusha.",
    createFirstClip: "Krijo klipin e parë",
    createYourFavoriteMomentClipFirst: "Krijo fillimisht klipin e momentit tënd të preferuar që komuniteti të votojë dhe të ndërtojë një Highlight Reel.",
    creatorCurated: "I kuruar nga krijuesi",
    dataExportedToJson: "Të dhënat u eksportuan në JSON",
    databaseResetToDemoData: "Baza e të dhënave u rivendos në të dhënat demo",
    decisionPoint: "Pika e vendimit",
    defaultAudio: "Audio e parazgjedhur",
    defaultEmbedAudioTrack: "Kënga e parazgjedhur e audios së integruar",
    defaultEmbedSubtitle: "Titra e parazgjedhur e integruar",
    defaultMicrophone: "Mikrofoni i parazgjedhur",
    describeTheContextOrTimestampOf: "Përshkruaj kontekstin ose vulën kohore të problemit...",
    describeThisEpisodeOrSongLyrics: "Përshkruaj këtë episod ose tekstin e këngës...",
    destinationDomain: "Domeni i destinacionit",
    devMailbox: "Kutia postare Dev",
    disableHighlightsTab: "Çaktivizo skedën Theksime",
    documentId: "ID e dokumentit",
    documents: "Dokumente",
    downloadQrSvg: "Shkarko QR SVG",
    dueDate: "Data e afatit",
    dueNow: "Afati tani",
    duplicate: "Dubliko",
    editPlaylist: "Redakto listën e dëgjimit",
    editVocabulary: "Redakto fjalorin",
    embedDisabledRestricted: "Integrimi i çaktivizuar / i kufizuar",
    embedUrl: "URL e integrimit",
    enableDefaultSubtitles: "Aktivizo titrat e parazgjedhura",
    endSec: "Fundi (sek)",
    enterAValidPinToDisable: "Fut një PIN të vlefshëm për të çaktivizuar kyçjen e aplikacionit.",
    exampleCyberSakuraEpisode01: "Shembull: Cyber Sakura Episodi 01...",
    exampleEnglishFansub: "Shembull: Anglisht (Fansub)",
    experimentConfigurationSavedAndStarted: "Konfigurimi i eksperimentit u ruajt dhe u nis.",
    exploreRecommended: "Eksploro të rekomanduarat",
    exported: "Eksportuar:",
    feedIsUnavailable: "Furnizimi nuk është i disponueshëm.",
    feedUrl: "URL e furnizimit",
    followYourFavoriteCreatorsSoTheir: "Ndiq krijuesit e tu të preferuar që ngarkimet e tyre më të fundit të shfaqen në skedën Ndjekje.",
    formInputsTextControls: "Hyrjet e formularit dhe kontrollet e tekstit:",
    from: "Nga:",
    gearClicked: "Ingranazhi u klikua",
    goHome: "Shko në faqen kryesore",
    heightPx: "Lartësia (px)",
    hoverForTooltip: "Rri pezull për këshillë",
    iceServerConfigurationPublicStunOptional: "Konfigurimi i serverit ICE (STUN publik dhe TURN opsional)",
    iframeHtmlCode: "Kodi HTML i Iframe",
    importOpml20SubscriptionsWith: "Importo abonimet OPML 2.0 (Me parapamje)",
    indexeddbIsNotSupportedInThis: "IndexedDB nuk mbështetet në këtë mjedis",
    infoNotificationDisplayed: "Njoftimi info u shfaq!",
    interactiveDrawer: "Sirtari interaktiv",
    interactiveEventsMustHaveBetween2: "Ngjarjet interaktive duhet të kenë nga 2 deri në 4 zgjedhje.",
    internetConnectionRestored: "Lidhja me internet u rivendos!",
    invalidChoice: "Zgjedhje e pavlefshme.",
    invalidClipTimeRange: "Diapazon i pavlefshëm kohor i klipit.",
    invalidDateTimeFormatUseYyyy: "Format i pavlefshëm datë/kohë. Përdor YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Vulë kohore e pavlefshme e ngjarjes.",
    invalidIanaTimezone: "Zonë kohore IANA e pavlefshme.",
    invalidMoodSelection: "Zgjedhje e pavlefshme humori.",
    invalidOpmlFileOrBlockedBy: "Skedar OPML i pavlefshëm ose i bllokuar nga kontrolli i sigurisë.",
    invalidSettingsValue: "Vlerë e pavlefshme cilësimesh.",
    invalidUrlFormat: "Format i pavlefshëm URL",
    jsonCopied: "JSON u kopjua",
    kurotubeFeaturedHighlights: "Theksimet e veçuar të KuroTube",
    kurotubeFeedRefreshed: "Furnizimi KuroTube u rifreskua!",
    kurotubeMyNotesBookmarks: "Shënimet dhe shënuesit e mi KuroTube",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube ka nevojë për lejen e kamerës dhe mikrofonit për të regjistruar reagimin tënd krahas videos origjinale. Kamera nuk do të regjistrojë automatikisht derisa të shtypësh Regjistro.",
    kurotubeShareLink: "Lidhja e ndarjes KuroTube",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Transmetim origjinal videoje anime 60FPS",
    learning: "Të mësuarit",
    leave: "Largohu",
    leftPanel: "Paneli i majtë",
    less: "më pak",
    lightMode: "Modaliteti i çelët",
    likedYourCommentHyperbubbleAnalogSynth: "Pëlqeu komentin tënd: \"Hyperbubble analog synth tingëllon mahnitshëm\"",
    link: "Lidhja:",
    localDbRoleSimulationJsonExport: "DB lokale, simulim rolesh dhe eksport JSON",
    localVerificationOrPasswordResetEmails: "Email-et lokale të verifikimit ose rivendosjes së fjalëkalimit do të shfaqen këtu.",
    m: "m",
    mailboxCleared: "Kutia postare u pastrua",
    markerAppliedDirectlyToVideo: "Shënuesi u zbatua drejtpërdrejt në video!",
    markerApprovedMergedIntoVideo: "Shënuesi u miratua dhe u bashkua në video!",
    masterClockSynced: "Master Clock: I sinkronizuar",
    mastered: "I zotëruar",
    meaning: "Kuptimi",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder nuk është i disponueshëm në këtë shfletues",
    mentionedYouInACommentTakokuro: "Të përmendi në një koment: \"@takokuro shiko këtë fraktal të ri 4K 50fps!\"",
    micMuted: "Mikrofoni në heshtje",
    microphonePermissionDeniedEnableRecordAudio: "Leja e mikrofonit u mohua. Aktivizo RECORD_AUDIO në cilësimet e Android/shfletuesit.",
    millisecondSyncCalibration: "Kalibrimi i sinkronizimit në milisekonda",
    moveHighlightDown: "Lëviz theksimin poshtë",
    moveHighlightUp: "Lëviz theksimin lart",
    myNotesBookmarks: "Shënimet dhe shënuesit e mi",
    newPlaylistName: "Emri i listës së re të dëgjimit...",
    nextEp: "Episodi tjetër",
    nextSlide: "Rrëshqitja tjetër",
    noDefaultSubtitle: "Nuk ka titër të parazgjedhur",
    noMatchingVocabularyFound: "Nuk u gjet fjalor përputhës.",
    noVideoSegmentsToStitch: "Nuk ka segmente videoje për t'i qepur",
    noVideosInThisCategory: "Nuk ka video në këtë kategori",
    notAuthorizedToApplyWinner: "Nuk je i autorizuar të zbatosh fituesin.",
    notAuthorizedToModifyThisExperiment: "Nuk je i autorizuar të modifikosh këtë eksperiment.",
    notAuthorizedToRollBackExperiment: "Nuk je i autorizuar të kthesh eksperimentin.",
    notesExportedToJsonJson: "Shënimet u eksportuan në JSON (.json)",
    notesExportedToMarkdownMd: "Shënimet u eksportuan në Markdown (.md)",
    notesForCreatorOptional: "Shënime për krijuesin (Opsionale)",
    notification: "Njoftimi",
    now: "Tani",
    oembed10EndpointResponse: "Përgjigjja e pikës fundore oEmbed 1.0",
    officialKurotubeChannel: "Kanali zyrtar KuroTube.",
    onlyAdminAccountsAreAllowedTo: "Vetëm llogaritë Admin lejohen të përdorin këtë veçori ngarkimi të shpejtë.",
    onlyScheduledTimeCapsulesCanBe: "Vetëm kapsulat kohore të planifikuara mund të redaktohen.",
    onlyTheVideoCreatorCanManage: "Vetëm krijuesi i videos mund të menaxhojë Theksimet.",
    onlyTheVideoOwnerCanCreate: "Vetëm pronari i videos mund të krijojë eksperimente A/B.",
    onlyTheVideoOwnerCanManage: "Vetëm pronari i videos mund të menaxhojë reagimet në afatin kohor.",
    onlyTheVideoOwnerOrAdmin: "Vetëm pronari i videos ose admini mund të miratojë sugjerime.",
    onlyTheVideoOwnerOrAdmin_2: "Vetëm pronari i videos ose admini mund të menaxhojë ngjarje interaktive.",
    oopsSomethingWentWrong: "Ups! Diçka shkoi keq",
    opml20SubscriptionImport: "Importimi i abonimeve OPML 2.0",
    opmlXmlContents: "Përmbajtja XML e OPML",
    options: "Opsionet",
    originalVideo: "Videoja origjinale",
    pasteOpml20FileContents: "Ngjit përmbajtjen e skedarit OPML 2.0 këtu (p.sh. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Shënimet personale Markdown dhe shënuesit e vulave kohore u ruajtën lokalisht dhe u indeksuan për kërkim",
    playAt: "Luaj te",
    playBoth: "Luaj të dyja",
    playlistLinkCopied: "Lidhja e listës së dëgjimit u kopjua!",
    playlistSavedToYourLibrary: "Lista e dëgjimit u ruajt në bibliotekën tënde",
    pleaseSelectATrackFileFirst: "Të lutem zgjidh fillimisht një skedar kënge.",
    pleaseSignInFirstToReport: "Të lutem hyni fillimisht për të raportuar përmbajtje.",
    previewXml: "Parapamje XML",
    previousSlide: "Rrëshqitja e mëparshme",
    privateFeed: "Furnizim privat",
    privateOrScheduledVideosCannotBe: "Videot private ose të planifikuara nuk mund të integrohen ose ndahen përmes integrimit.",
    proposeNewMarker: "Propozo shënues të ri",
    publicFeedUrl: "URL e furnizimit publik",
    publicModerationApprovedContentOnly: "Vetëm përmbajtje e miratuar nga moderimi publik",
    publishReactionDuet: "Publiko duetin e reagimit",
    pullDownToRefreshFeed: "Tërhiq poshtë për të rifreskuar furnizimin",
    questionOrPromptTextIsRequired: "Teksti i pyetjes ose ftesës është i detyrueshëm.",
    reEnableHighlights: "Riaktivizo theksimet",
    reaction: "Reagimi",
    reactionDuetNotAllowed: "Dueti i reagimit nuk lejohet",
    reactionDuetPublishedWithOriginalVideo: "Dueti i reagimit u publikua me atribuimin e videos origjinale!",
    reactionDuetStudio: "Studioja e duetit të reagimit",
    reactionDuetTitle: "Titulli i duetit të reagimit",
    reactions: "reagime",
    readingRomaji: "Leximi / Romaji",
    readyToAdd: "Gati për t'u shtuar",
    readyToTalk: "Gati për të folur",
    reconnect: "Rilidhu",
    reedSolomonQrCode: "Kodi QR Reed-Solomon",
    refreshingVideosFromDatabase: "Po rifreskohen videot nga baza e të dhënave...",
    rejectSuggestion: "Refuzo sugjerimin",
    releaseToRefreshFeed: "Lësho për të rifreskuar furnizimin",
    reportContent: "Raporto përmbajtjen",
    requestingCameraPermission: "Po kërkohet leja e kamerës...",
    resetTheEntireLocalDatabaseAnd: "Të rivendoset e gjithë baza e të dhënave lokale dhe të ringarkohen të dhënat demo?",
    restartHere: "Rinis këtu",
    restoreAutomaticSelection: "Rivendos përzgjedhjen automatike",
    retake: "Ribëj",
    rightPanel: "Paneli i djathtë",
    rss20Atom10: "Furnizimi RSS 2.0 dhe Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Furnizimet RSS/Atom janë të disponueshme vetëm për koleksione publike",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection nuk është i disponueshëm në këtë mjedis WebView.",
    saveConfiguration: "Ruaj konfigurimin",
    savePlaylist: "Ruaj listën e dëgjimit",
    saveToPlaylist: "Ruaj në listën e dëgjimit",
    saveVocabularyFromTheVideoPlayer: "Ruaj fjalorin nga luajtësi i videos, praktiko me kartat SM-2 dhe eksporto dekin tënd CSV Anki.",
    searchLanguageEnglishIndonesia: "Kërko gjuhë (Anglisht, Indonezisht, 日本語...)",
    searchMyNotes: "Kërko shënimet e mia",
    searchNoteTextBookmarkLabelsOr: "Kërko tekst shënimi, etiketa shënuesish ose tituj videosh...",
    searchWordReadingMeaning: "Kërko fjalë, lexim, kuptim...",
    selectADocumentToViewJson: "Zgjidh një dokument për të parë detajet JSON.",
    selectAVideoToPlay: "Zgjidh një video për të luajtur",
    selectAnEmailToRead: "Zgjidh një email për të lexuar",
    selectAnOpmlFileOrPaste: "Zgjidh fillimisht një skedar OPML ose ngjit përmbajtje XML OPML.",
    selectMicrophone: "Zgjidh mikrofonin",
    selectReportReason: "Zgjidh arsyen e raportimit",
    selectRole: "Zgjidh rolin",
    shareEmbedVideo: "Ndaj dhe integro video",
    shareLink: "Ndaj lidhjen",
    sharePlaylist: "Ndaj listën e dëgjimit",
    shareQrEmbed: "Ndaj, QR dhe integro",
    showAnswer: "Trego përgjigjen",
    showPlayerControls: "Trego kontrollet e luajtësit",
    sideBySide: "Krah për krah",
    signInAsOwnerOrAdmin: "Hyni si pronar ose admin për të shqyrtuar sugjerime.",
    signInFirst: "Hyni fillimisht.",
    signInForStudyMode: "Hyni për modalitetin e studimit",
    signInToApplyTheExperiment: "Hyni për të zbatuar fituesin e eksperimentit.",
    signInToChooseABranch: "Hyni për të zgjedhur një degë ose kuiz interaktiv.",
    signInToConfigure2faAuthenticator: "Hyni për të konfiguruar autentikuesin 2FA.",
    signInToConfigureVideoHighlights: "Hyni për të konfiguruar theksimet e videos.",
    signInToCreateAPlaylist: "Hyni për të krijuar një listë dëgjimi",
    signInToCreateAndPublish: "Hyni për të krijuar dhe publikuar klipe.",
    signInToEditATime: "Hyni për të redaktuar një kapsulë kohore.",
    signInToEnableAppLock: "Hyni për të aktivizuar kyçjen e aplikacionit.",
    signInToFollowChannels: "Hyni për të ndjekur kanale.",
    signInToLikeThisVideo: "Hyni për të pëlqyer këtë video.",
    signInToManageAB: "Hyni për të menaxhuar eksperimentet A/B.",
    signInToPostAComment: "Hyni për të postuar një koment.",
    signInToReactToComments: "Hyni për të reaguar ndaj komenteve.",
    signInToRegisterAPasskey: "Hyni për të regjistruar një Passkey.",
    signInToRollBack: "Hyni për të kthyer prapa.",
    signInToSaveToWatch: "Hyni për të ruajtur në Shiko më vonë.",
    signInToScheduleATime: "Hyni për të planifikuar një kapsulë kohore.",
    signInToSendDanmaku: "Hyni për të dërguar danmaku.",
    signInToSendTimelineReactions: "Hyni për të dërguar reagime në afatin kohor.",
    signInToSuggestChaptersOr: "Hyni për të sugjeruar kapituj ose shënues kapërcimi.",
    signInToUpdateExperimentStatus: "Hyni për të përditësuar statusin e eksperimentit.",
    signInToVoteForThe: "Hyni për të votuar për momentin më të mirë.",
    signInToVoteOnThis: "Hyni për të votuar për humorin e kësaj videoje.",
    signInWithAnActiveAccount: "Hyni me një llogari aktive për të publikuar një duet reagimi.",
    signInWithAnActiveAccount_2: "Hyni me një llogari aktive për të ruajtur fjalorin e modalitetit të studimit.",
    simulatedVerificationPasswordResetEmails: "Email-et e simuluara të verifikimit dhe rivendosjes së fjalëkalimit",
    slider: "Rrëshqitësi",
    sm2Flashcards: "Kartat SM-2",
    sortVocabulary: "Rendit fjalorin",
    speaking: "Duke folur",
    speakingReleaseToMute: "Duke folur (Lësho për të heshtur)",
    splitComparisonView: "Pamja e krahasimit të ndarë",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: përpara përparimit tënd të shikimit (Prek për të zbuluar)",
    startSec: "Fillimi (sek)",
    startAtSpecificTimeT: "Fillo në kohë specifike (?t=)",
    startDuetRecording: "Fillo regjistrimin e duetit",
    startRecommendedVideosAutomatically: "Fillo videot e rekomanduara automatikisht",
    startSeconds: "Sekondat e fillimit",
    started4k60fpsPremiereWorldWildlife: "Filloi premiera 4K 60FPS: Dokumentari Botëror i Jetës së Egër",
    stopReviewDuet: "Ndalo dhe shqyrto duetin",
    storageFullWhileAssemblingVideoFree: "Hapësira plot gjatë montimit të videos. Liro hapësirë lokale dhe provo përsëri.",
    studyModeStudySm2: "Modaliteti i studimit (Studim dhe SM-2)",
    submitContribution: "Dorëzo kontributin",
    submitReport: "Dorëzo raportin",
    submitTrackContribution: "Dorëzo kontributin e këngës",
    subscribeChannel: "ABONOHU NË KANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Fjalor i kapur nga titrat dhe karta me përsëritje të shpërndarë",
    successToast: "Njoftimi i suksesit",
    suggestChaptersSkipIntroOutroVote: "Sugjero kapituj, kapërce hyrjen/daljen, voto ose mirato si pronar",
    suggestionRejected: "Sugjerimi u refuzua.",
    switchTestAccount: "Ndërro llogarinë e testit",
    switchToAdminDemoAccount: "Kalo te llogaria Admin / Demo",
    tabs: "Skedat",
    takoMascotKawaiiModernComponents: "Maskota Tako dhe komponentët Kawaii-Modern",
    tapCardToRevealMeaningReading: "Prek kartën për të zbuluar kuptimin, leximin dhe fjalinë e kontekstit",
    targetLanguage: "Gjuha e synuar",
    technicalDetails: "Detaje teknike",
    theCreatorHasDisabledCommunityContributions: "Krijuesi ka çaktivizuar kontributet e komunitetit për këtë video.",
    theHighlightsTabIsDisabledFor: "Skeda Theksime është çaktivizuar për këtë video.",
    theOriginalCreatorDisabledReactionDuet: "Krijuesi origjinal ka çaktivizuar lejet e duetit të reagimit për këtë video.",
    theOriginalVideoCreatorDisabledReaction: "Krijuesi origjinal i videos ka çaktivizuar lejet e duetit të reagimit për këtë video.",
    theVideoOwnerHasDisabledEmbedding: "Pronari i videos ka çaktivizuar integrimin për këtë përmbajtje.",
    theVotingPeriodForBestMoments: "Periudha e votimit për momentet më të mira në këtë video është mbyllur.",
    thisDeviceBrowserDoesNotSupport: "Kjo pajisje/shfletues nuk mbështet hyrjen e mikrofonit WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Ky është një këshillë miqësore anime!",
    thisSideDrawerCanBeUsed: "Ky sirtar anësor mund të përdoret për lista dëgjimi, radhë Shiko më vonë ose cilësime të shpejta.",
    thisTotpCodeHasAlreadyBeen: "Ky kod TOTP është përdorur tashmë. Prit kodin tjetër 30-sekondësh.",
    thisVideoIsUnavailableForEmbedding: "Kjo video nuk është e disponueshme për integrim për shkak të statusit të moderimit.",
    tied: "Barazim",
    timeCapsuleIsNoLongerIn: "Kapsula kohore nuk është më në status të planifikuar.",
    timeCapsuleLengthMustBe1500: "Gjatësia e kapsulës kohore duhet të jetë 1500 karaktere ose më pak.",
    timeCapsuleTextMustBe1: "Teksti i kapsulës kohore duhet të jetë 1 deri në 1500 karaktere.",
    timeCapsuleUnlockTimeMustBe: "Koha e zhbllokimit të kapsulës kohore duhet të jetë në të ardhmen.",
    timedOutReadingVideoMetadataOr: "Koha mbaroi gjatë leximit të metadatave të videos ose skedari është i dëmtuar.",
    timelineReactionsAreDisabledByThe: "Reagimet në afatin kohor janë çaktivizuar nga pronari i videos.",
    timingSyncNotesTranslationGlossaryOr: "Shënime sinkronizimi kohor, fjalor përkthimi ose kredite...",
    to: "Te:",
    tokenCode: "Kodi i tokenit",
    totpAuthenticatorIsNotActiveOn: "Autentikuesi TOTP nuk është aktiv në këtë llogari.",
    totpCodeOrPasswordVerificationIs: "Kodi TOTP ose verifikimi i fjalëkalimit është i detyrueshëm për të çaktivizuar 2FA.",
    trackLabel: "Etiketa e këngës",
    trendingTopics: "Temat në trend",
    trimClipBeforePublishing: "Prit klipin para publikimit",
    tryPickingAnotherCategoryOrReset: "Provo të zgjedhësh një kategori tjetër ose rivendos filtrin te Të gjitha.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (opsional)",
    unknownLimitedContainerMetadataInBrowser: "E panjohur (metadata e kufizuar e kontejnerit në shfletues)",
    unlockTimeMustBeInThe: "Koha e zhbllokimit duhet të jetë në të ardhmen.",
    unlockingNow: "Po zhbllokohet tani",
    unmatched: "E papërputhur",
    unrecognizedEncryptedTotpKeyFormat: "Format i panjohur i çelësit të enkriptuar TOTP.",
    unsupportedPhotoFormatUsePngJpg: "Format fotoje i pambështetur. Përdor .png, .jpg, .jpeg, .heic ose .gif.",
    unsupportedReactionEmoji: "Emoji reagimi i pambështetur.",
    uploadAudioDubFileMp3Wav: "Ngarko skedarin e dublimit audio (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Ngarko skedarin e titrave (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Përdor kufje gjatë regjistrimit që tingulli i videos origjinale të mos kthehet në mikrofonin tënd.",
    userAvatar: "Avatari i përdoruesit",
    usesPublicStunByDefaultFor: "Përdor STUN publik si parazgjedhje për P2P. Për NAT të rreptë ndër rrjete, fut kredencialet e tua TURN (kurrë të koduara fort në aplikacion).",
    validationGoesHere: "Validimi shkon këtu...",
    verification: "Verifikimi",
    verifyAccount: "Verifiko llogarinë",
    video: "video",
    videoCardClicked: "Karta e videos u klikua!",
    videoDescriptionSynopsis: "Përshkrimi dhe përmbledhja e videos",
    videoFileCouldNotBeDecoded: "Skedari i videos nuk mund të dekodohej nga luajtësi i shfletuesit.",
    videoIsUnavailableForHighlightVoting: "Videoja nuk është e disponueshme për votimin e theksimeve.",
    videoIsUnavailableForTimeCapsules: "Videoja nuk është e disponueshme për kapsula kohore.",
    videoLinkQrCode: "Kodi QR i lidhjes së videos",
    viewAllCategories: "Shiko të gjitha kategoritë",
    viewerReactionDensityMapOnTimeline: "Harta e dendësisë së reagimeve të shikuesve në afatin kohor",
    vocabulary: "Fjalori",
    vocabularyUpdated: "Fjalori u përditësua.",
    voiceRoomAccessDenied: "Qasja në dhomën e zërit u mohua.",
    voteForTopMomentClipsFrom: "Voto për klipet e momenteve kryesore nga ky episod për t'u shfaqur në Highlight Reel.",
    votingClosed: "Votimi u mbyll",
    votingOpen: "Votimi është hapur",
    watchNow: "SHIKO TANI",
    watchRoomVoiceChat: "Biseda zanore e dhomës së shikimit",
    widthPx: "Gjerësia (px)",
    word: "Fjala",
    youDoNotHavePermissionTo: "Nuk ke leje për të redaktuar këtë kapsulë kohore.",
    yourAccountIsRestrictedFromVoting: "Llogaria jote është e kufizuar nga votimi.",
    yourReportHasBeenSentTo: "Raporti yt i është dërguar ekipit të moderimit të KuroTube.",
    yourStoryPathMap: "Harta e shtegut të historisë tënde",
    daySun: "Die",
    dayMon: "Hën",
    dayTue: "Mar",
    dayWed: "Mër",
    dayThu: "Enj",
    dayFri: "Pre",
    daySat: "Sht",
    sleepModeActiveAutoplayPaused: "Modaliteti i gjumit aktiv — luajtja automatike u pauzua.",
    loopRecordingEmptyCors: "Regjistrimi me lak është bosh. Sigurohu që videoja po luhet dhe mbështet CORS.",
    noEffect: "Nuk ka efekt",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Korniza Sakura",
    studioVignette: "Vinjeta e studios",
    calculating: "Po llogaritet...",
    fileWord: "skedar",
    msg_28Days: "28 ditë",
    welcomeYourCommunity: "Mirëprit komunitetin tënd",
    inviteFollowersToStartADiscussion: "Fto ndjekësit të nisin një diskutim duke postuar një mesazh të gatshëm mirëseardhjeje studioje.",
    useTemplate: "Përdor shabllonin",
    pinFeaturedPost: "Gozhdo postimin e veçuar",
    highlightReleaseSchedulesOrYourLatest: "Thekso oraret e publikimit ose sondazhin tënd më të fundit në krye të furnizimit të komunitetit.",
    managePin: "Menaxho gozhdën",
    growYourCommunity: "Rrit komunitetin tënd",
    inviteMoreFansToJoinBy: "Fto më shumë fansa të bashkohen duke ndarë lidhjen e qendrës së komunitetit të kanalit tënd.",
    publicCreatorOnly: "Publik • Vetëm krijuesi",
    creatorOnlyPostsModeActive: "Modaliteti i postimeve vetëm nga krijuesi aktiv",
    creatorOnly: "Vetëm krijuesi",
    myPosts: "Postimet e mia",
    saveModerationSettings: "Ruaj cilësimet e moderimit",
    promoteToModerator: "Ngri në moderator",
    memberMutedFor15Minutes: "Anëtari u hesht për 15 minuta.",
    mute15Minutes: "Hesht 15 minuta",
    notFound: "Nuk u gjet",
    noNotifications: "Nuk ka njoftime",
    tapToExpand: "Prek për të zgjeruar",
    mentionMessageCollapsedTapToShow: "Mesazhi i përmendjes (@) u tkurr — Prek për të treguar",
    kidsProfile: "+ Profili për fëmijë",
    darkDefault: "E errët (Parazgjedhur)",
    light: "E çelët",
    amoledPureBlack: "AMOLED e zezë e pastër",
    highContrastWcagAaa: "Kontrast i lartë (WCAG AAA)",
    fullAnimations: "Animacione të plota",
    reducedMotion: "Lëvizje e reduktuar",
    offNoTransitions: "Fikur (Nuk ka tranzicione)",
    msg_56pxLarge: "56px (E madhe)",
    comfortableDefault: "E rehatshme (Parazgjedhur)",
    shortcutGuide: "Udhëzuesi i shkurtoreve \"?\"",
    smooth60fps: "60fps e lëmuar",
    batterySaver: "Kursyesi i baterisë",
    maxQuality: "Cilësia maks.",
    quietHoursOff: "Orët e qeta: FIKUR",
    viewer: "Shikuesi",
    incognitoOff: "Incognito fikur",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, PIN i kyçjes së aplikacionit dhe seancat",
    preferNotToSay: "Preferoj të mos them",
    apply: "Zbato",
    thatNicknameIsReservedOrDisallowed: "Ai pseudonim është i rezervuar ose i ndaluar.",
    saveAvatar: "Ruaj avatarin",
    month: "Muaji",
    standby: "Në pritje",
    deviceSettings: "Cilësimet e pajisjes",
    disabledAll: "Të gjitha të çaktivizuara",
    highBetterQualityClearerImages: "E lartë (Cilësi më e mirë, imazhe më të qarta)",
    autoRecommended: "Automatike (e rekomanduar)",
    adjustsToGiveYouTheBest: "Rregullohet për të të dhënë përvojën më të mirë për kushtet e tua",
    higherPictureQuality: "Cilësi më e lartë e figurës",
    usesMoreData: "Përdor më shumë të dhëna",
    dataSaver: "Kursyesi i të dhënave",
    lowerPictureQuality: "Cilësi më e ulët e figurës",
    higherAudioQuality: "Cilësi më e lartë e audios",
    availableForSomeVideosWithKurotube: "E disponueshme për disa video me KuroTube Premium. Përdor më shumë të dhëna.",
    usesLessData: "Përdor më pak të dhëna",
    enableAutoPlay: "Aktivizo luajtjen automatike",
    autoPlayOnWiFiData: "Luajtje automatike në Wi-Fi / të dhëna falas / celulare",
    default: "Parazgjedhur",
    browserPictureInPictureApiIs: "API e Picture-in-Picture e shfletuesit nuk është e disponueshme në këtë shfletues; mini-luajtësi rezervë mbetet aktiv.",
    standardMode: "Modaliteti standard",
    autoBalanceVolumeBetweenDifferentVideos: "Balanco automatikisht volumin mes videove të ndryshme",
    highDynamicMode: "Modaliteti me dinamikë të lartë",
    retainMoreSoundDetailsButVolume: "Ruaj më shumë detaje tingulli, por volumi është më i vogël",
    downloadVideosToSdCardNo: "Shkarko video në kartën SD (nuk u zbulua kartë SD e lëvizshme në këtë pajisje)",
    supporterRanksTierBadges: "Gradat e mbështetësve dhe distinktivët e nivelit",
    activeViewersBuildChannelLoyaltyPoints: "Shikuesit aktivë ndërtojnë pikë besnikërie kanali gjatë transmetimeve live të KuroTube për të shfaqur në tabelën kryesore të mbështetësve dhe për të shfaqur distinktivët e nivelit të kanalit. Fikja e kësaj fsheh gradën tënde në tabelë dhe çaktivizon distinktivët e nivelit.",
    liveWatchExpBonus: "Bonusi EXP i shikimit live",
    yourKurotubeAccountSteadilyEarnsBonus: "Llogaria jote KuroTube fiton vazhdimisht bonus EXP ndërsa shikon aktivisht transmetimet live në vazhdim.",
    liveGiftStickerHighlights: "Theksimet e dhuratave dhe ngjitësve live",
    animatedStickerMilestonesAndKurocoinSupport: "Momentet e ngjitësve të animuar dhe dhuratat mbështetëse KuroCoin të dërguara gjatë një transmetimi shfaqen si njoftime të theksuara në furnizimin e bisedës së transmetimit.",
    copyDiagnosticInfo: "Kopjo informacionin diagnostik",
    submitFeedback: "Dorëzo komente",
    notYetCertified: "Ende jo i certifikuar",
    msg_15Minutes: "15 minuta",
    msg_30Minutes: "30 minuta",
    msg_60Minutes: "60 minuta",
    msg_120Minutes: "120 minuta",
    postUnpinned: "Postimi u hoq nga gozhda.",
    readMore: "...Lexo më shumë",
    postPublishedSuccessfully: "Postimi u publikua me sukses!",
    showSceneStrip: "Trego shiritin e skenave",
    controlA: "Kontrolli (A)",
    variantB: "Varianti B",
    variantC: "Varianti C",
    aBExperimentDraftSaved: "Drafti i eksperimentit A/B u ruajt.",
    addVariantC: "+ Shto variantin C",
    optionAExploreNorthCorridor: "Opsioni A — Eksploro korridorin verior",
    optionBReturnToMainDeck: "Opsioni B — Kthehu në kuvertën kryesore",
    startingPreFlightQa: "Po nis Pre-Flight QA...",
    startPreFlightQa: "Fillo Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Të gjitha kontrollet kaluan pa paralajmërime",
    requiresAudioDecodeVideoMetadata: "Kërkon dekodim audio + metadata videoje",
    totalViews: "Shikime gjithsej",
    avgWatchTime: "Koha mesatare e shikimit",
    interactionsReactions: "Ndërveprime dhe reagime",
    channelFollowers: "Ndjekësit e kanalit",
    trafficSources: "Burimet e trafikut",
    viewerDevices: "Pajisjet e shikuesve",
    estimatedRegionCountryLocale: "Rajoni / shteti i vlerësuar (Locale)",
    submitAppealRequest: "Dorëzo kërkesën e apelimit",
    showMore: "Trego më shumë",
    anyoneCanSearchForAndView: "Kushdo mund të kërkojë dhe shohë",
    anyoneWithTheLinkCanView: "Kushdo me lidhjen mund të shohë",
    onlyYouAndPeopleYouChoose: "Vetëm ti dhe njerëzit që zgjedh mund të shohin",
    pickADateAndTimeTo: "Zgjidh një datë dhe kohë për ta bërë videon tënde publike ose premierë",
    private: "private",
    createAdd: "Krijo dhe shto",
    webhookPaused: "Webhook u pauzua.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Dërgesa u tentua dhe u regjistrua (kontrollo CORS/serverin e pikës fundore nëse statusi është duke u riprovuar).",
    usageTester: "Përdorimi dhe testuesi",
    documentation: "Dokumentacioni",
    neverUsed: "Kurrë nuk është përdorur",
    enable: "Aktivizo",
    sendRequest: "Dërgo kërkesën",
    localAudioReady: "Audio lokale gati",
    cameraUnavailable: "Kamera nuk është e disponueshme",
    less_2: "Më pak",
    notMadeForKids: "Nuk është bërë për fëmijë",
    practiceMode: "Modaliteti i praktikës",
    holdRiskyChatMessagesForReview: "Mbaj mesazhet e rrezikshme të bisedës për shqyrtim",
    showTopFansLeaderboardDuringLive: "Trego tabelën e fansave kryesorë gjatë live",
    grantWatchTimeExpToViewers: "Jep EXP për kohë shikimi shikuesve",
    showLiveMilestoneCelebrations: "Trego festimet e momenteve live",
    permissionRequired: "Kërkohet leje",
    reviewContributions: "Shqyrto kontributet",
    commentsDanmaku: "Komente dhe danmaku",
    communityPosts: "Postime komuniteti",
    hideComment: "Fshih komentin",
    hideDanmaku: "Fshih danmaku",
    attachImageOptional: "Bashkëngjit imazh (Opsional)",
    shortsVideo: "Video Shorts",
    manageContent: "Menaxho përmbajtjen",
    retentionViewsPerformance: "Mbajtja, shikimet dhe performanca",
    uploadQueue: "Radha e ngarkimit",
    chunkedMultiPartUploads: "Ngarkime me pjesë dhe shumë-pjesëshe",
    premiereSchedule: "Orari i premierës",
    configureCountdownWaitingRoom: "Konfiguro numërimin mbrapsht dhe dhomën e pritjes",
    statusAppeals: "Statusi dhe apelimet",
    policyAccountReviews: "Politika dhe shqyrtimet e llogarisë",
    deviceAudio: "Audio e pajisjes",
    addSound: "Shto tingull",
    startShortsRecording: "Fillo regjistrimin Shorts",
    heldWiFiOnlyUploadIs: "E mbajtur (Ngarkimi vetëm përmes Wi-Fi është aktivizuar në Cilësimet e kursimit të të dhënave)",
    auto169HdRatioDetection: "Automatike (16:9 HD / Zbulimi i raportit)",
    selectVideosToUpload: "Zgjidh video për t'u ngarkuar",
    recommendedForRegularVideosAutoShorts: "Rekomanduar për video të rregullta dhe Shorts automatikë",
    publishedDirectlyToTheKurotubeShorts: "Publikuar drejtpërdrejt në furnizimin KuroTube Shorts",
    groupSequentialEpisodesP1P2Etc: "Grupo episode në rend (P1, P2, etj.)",
    watchRelatedEpisode: "Shiko episodin e lidhur",
    aiDisclosure: "Zbulimi AI",
    tags: "Etiketa",
    includesPaidPromotion: "Përfshin promovim të paguar",
    uploadSubtitlesOrAutoGenerate: "Ngarko titra ose gjenero automatikisht",
    manageMultiLanguageDubbing: "Menaxho dublimin shumëgjuhësh",
    manageVideoVersions: "Menaxho versionet e videos",
    thumbnailsPerLanguage: "Miniatura për gjuhë",
    manageVideoChapters: "Menaxho kapitujt e videos",
    passedAllPreFlightQaChecks: "Kaloi të gjitha kontrollet Pre-Flight QA",
    xRayCardAdded: "Karta X-Ray u shtua.",
    addNewXRayCard: "Shto kartë të re X-Ray",
    addXRayCard: "Shto kartë X-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Sugjerimi u dorëzua për votim komuniteti dhe miratim nga pronari.",
    labelEGAnimeIntroEnd: "Etiketa (p.sh., Hyrja anime / Kreditë fundore)",
    pending: "Në pritje",
    removedFromPlaylist: "U hoq nga lista e dëgjimit",
    linkQr: "Lidhja dhe QR",
    embed: "Integro",
    signInToSaveStudyVocabulary: "Hyni për të ruajtur fjalorin e studimit.",
    captureVocabularyLoopLine: "Kap fjalorin dhe përsërit rreshtin",
    saveVocabularyStudyMode: "Ruaj fjalorin (Modaliteti i studimit)",
    moment: "Momenti",
    closeVocabularyForm: "Mbyll formularin e fjalorit",
    loopThisLine: "Përsërit këtë rresht",
    repeatSegment: "Përsërit segmentin",
    loopActive: "Përsëritja aktive",
    loopLine: "Përsërit rreshtin",
    tapAWordFromTheActive: "Prek një fjalë nga titra aktive ose redakto drejtpërdrejt:",
    wordPhrase: "Fjala / Fraza",
    eGNakama: "p.sh. ありがとう / nakama...",
    readingOptional: "Leximi (Opsional)",
    eGArigatou: "p.sh. arigatou",
    meaningTranslation: "Kuptimi / Përkthimi",
    eGThankYou: "p.sh. Faleminderit",
    additionalNotesOptional: "Shënime shtesë (Opsionale)",
    usageContextOrGrammarNotes: "Konteksti i përdorimit ose shënime gramatikore...",
    openStudy: "Hap /study",
    saveToFlashcards: "Ruaj në karta",
    signInToUseWatchLater: "Hyni për të përdorur Shiko më vonë",
    videoLinkCopiedToClipboard: "Lidhja e videos u kopjua në kujtesën e fragmenteve!",
    unableToCopyLink: "Nuk mund të kopjohet lidhja",
    videoHiddenFromYourRecommendations: "Videoja u fsheh nga rekomandimet e tua",
    reportVideo: "Raporto videon",
    study: "Studio",
    joinVoice: "Bashkohu me zë",
    holdPttOrVKey: "Mbaj PTT (ose tastin V)",
    micActive: "Mikrofoni aktiv",
    listen: "Dëgjo",
    copyOrderNo: "Kopjo nr. e porosisë",
    demoBadgeHidden: "\"DEMO\" distinktivi u fsheh.",
    startingDemoDataGeneration: "Po nis gjenerimi i të dhënave demo...",
    seeder: "Seeder",
    gamification: "Gamifikimi",
    allStatuses: "Të gjitha statuset",
    video_2: "Video",
    removedVideo: "Video e hequr",
    accountBanned: "Llogaria u ndalua.",
    info: "Info",
    warning: "Paralajmërim",
    thankYouForSupportingThisWeek: "Faleminderit që mbështete publikimin e episodit special të kësaj jave! Qëndro në pritje për klipe prapaskenash në skedën Video dhe Shorts.",
    msg_2HoursAgo: "2 orë më parë",
    openAnimationCollection1BigBuck: "Hap Koleksionin e Animacionit #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Hap Koleksionin e Animacionit #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Hap Koleksionin e Animacionit #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Hap Koleksionin e Animacionit #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "Test vertikal me lëvizje të shpejtë 240 FPS — Precizitet i lartë kornizash",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "Aksion ekstrem 120 FPS — Qartësi në lëvizje të ngadaltë",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 ditë më parë",
    verticalOceanWavesHdTropicalScenery: "Valë vertikale oqeani — Peizazh tropikal HD",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 ditë më parë",
    polls: "Sondazhe",
    writeAPostOrDiscussionFor: "Shkruaj një postim ose diskutim për këtë kanal...",
    joinCircle: "Bashkohu me rrethin",
    sendAMessageToTheChat: "Dërgo një mesazh në dhomën e bisedës...",
    joinCircleToSendMessages: "Bashkohu me rrethin për të dërguar mesazhe",
    rsvpConfirmed: "RSVP u konfirmua!",
    watchPartyReminderEnabled: "Kujtesa e Watch Party u aktivizua!",
    wiFiCellular: "Wi-Fi dhe celular",
    popularTopics: "Temat popullore",
    yourFeedbackHasBeenNotedTo: "Komentet e tua janë shënuar për të përmirësuar këtë udhëzues.",
    copySteps: "Kopjo hapat",
    collapseAllSteps: "Tkurr të gjitha hapat",
    kurowrappedCardDownloaded: "Karta KuroWrapped u shkarkua!",
    memoryCardDownloaded: "Karta e kujtesës u shkarkua.",
    clips: "Klipe",
    badges: "Distinktivë",
    tapArrowsToBrowseOtherDates: "Prek shigjetat për të shfletuar data të tjera",
    allActive: "Të gjitha aktive",
    archive: "Arkivo",
    personal: "Personale",
    directChat: "Bisedë direkte",
    unarchived: "U hoq nga arkivi.",
    notes: "Shënime",
    note: "Shënim",
    importantPriority: "E rëndësishme dhe prioritare",
    readyToPreview: "Gati për parapamje",
    buildDigest: "Ndërto përmbledhjen",
    newVideoAlertsFromChannelsYou: "Njoftimet për video të reja nga kanalet që ndjek, përgjigjet e komenteve dhe ndërveprimet do të shfaqen këtu në kohë reale.",
    setPriority: "Vendos prioritetin",
    markAsRead: "Shëno si të lexuar",
    markChannelPriority: "Shëno prioritetin e kanalit",
    unlockPrivateVault: "Zhblloko kasafortën private",
    offItemsRemainInThisVault: "Fikur: Artikujt mbeten në këtë listë kasaforte, por qëndrojnë të dukshëm në furnizimet kryesore.",
    vaultQuickHideDisabled: "Fshehja e shpejtë e kasafortës u çaktivizua",
    wellbeing: "Mirëqenia",
    lockedByAppLockPin: "I kyçur me PIN-in e kyçjes së aplikacionit",
    playVideo: "Luaj videon",
    pauseShort: "Pauzo Short",
    youGuest: "Ti (Vizitor)",
    noShortsVideos916Yet: "Ende nuk ka video Shorts (9:16)",
    resetFiltersToGetBackTo: "Rivendos filtrat për t'u kthyer te shijimi i të gjitha KuroTube Shorts.",
    sendFeedback: "Dërgo komente",
    masterClockFree: "Master Clock: I lirë",
    content: "Përmbajtja",
    premiere: "Premiera",
    appeals: "Apelimet",
    allDueCardsCompleted: "Të gjitha kartat e afatit u përfunduan!",
    theSm2AlgorithmHasScheduled: "Algoritmi SM-2 ka planifikuar seancën tënde të ardhshme të rishikimit bazuar në zotërimin tënd.",
    again: "Përsëri",
    msg_1Day: "1 ditë",
    hard: "E vështirë",
    good: "Mirë",
    easy: "E lehtë",
    msg_1TokensColors: "1. Tokenët dhe ngjyrat",
    msg_2TypographyKurofont: "2. Tipografia (KuroFont)",
    msg_3TakoMascot6Poses: "3. Maskota Tako (6 poza)",
    msg_426SvgIconSet: "4. Set me 26 ikona SVG",
    msg_5BaseUiComponents: "5. Komponentët bazë UI",
    darkMode: "Modaliteti i errët",
    sensorReady: "Sensori gati",
    network: "Rrjeti",
    power: "Energjia",
    bedtimeModeActiveNow: "Modaliteti i gjumit aktiv tani",
    enableBedtimeModeNowTestUi: "Aktivizo modalitetin e gjumit tani (Testo zbehjen UI)",
    kidsProfileAvailable: "Profili për fëmijë i disponueshëm",
    sendRecoveryLink: "Dërgo lidhjen e rikuperimit",
    saveNewPassword: "Ruaj fjalëkalimin e ri",
    passwordReset: "Rivendosja e fjalëkalimit",
    localAccountPasswordResetRequestClick: "Kërkesë për rivendosjen e fjalëkalimit të llogarisë lokale. Kliko butonin më poshtë për të rivendosur fjalëkalimin.",
    experimentConfigurationSaved: "Konfigurimi i eksperimentit u ruajt.",
    videoTitleAndThumbnailRestoredTo: "Titulli i videos dhe miniatura u rivendosën në bazën para-eksperimentit.",
    newTrackContributionPendingReview: "Kontribut i ri kënge në pritje të shqyrtimit",
    trackContributionRejected: "Kontributi i këngës u refuzua",
    trackContributionApproved50Exp: "Kontributi i këngës u miratua! (+50 EXP)",
    channelNotFound: "Kanali nuk u gjet.",
    privateOrUnlistedPlaylistsAreNot: "Listat e dëgjimit private ose të palistuar nuk ekspozohen përmes furnizimeve publike.",
    kurotubePlaylist: "Lista e dëgjimit KuroTube",
    channelNotFoundInLocalKurotube: "Kanali nuk u gjet në drejtorinë lokale KuroTube.",
    alreadySubscribed: "Je abonuar tashmë.",
    signInToImportOpmlSubscriptions: "Hyni për të importuar abonime OPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Dështim i simuluar i përkohshëm gjatë shkrimit të abonimit.",
    channelIsNoLongerAvailable: "Kanali nuk është më i disponueshëm.",
    failedToSubscribeToThisChannel: "Dështoi abonimi në këtë kanal.",
    dailyCheckIn: "check-in ditor",
    missionRewardClaim: "marrja e shpërblimit të misionit",
    highlightVote: "vota e theksimit",
    msg_127001Local2fa: "127.0.0.1 (Lokale + 2FA)",
    verifyYourKurotubeAccount: "Verifiko llogarinë tënde KuroTube",
    ifTheEmailIsRegisteredA: "Nëse emaili është i regjistruar, një lidhje rivendosjeje i është dërguar kutisë tënde postare (kontrollo /dev/mailbox).",
    resetYourKurotubePassword: "Rivendos fjalëkalimin tënd KuroTube",
    passwordResetLinkHasBeenSent: "Lidhja e rivendosjes së fjalëkalimit është dërguar te /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Përmbledhje automatike: Përmbajtje anime dhe gaming me cilësi të lartë e prezantuar nga KuroTube.",
    usernameMustBe330Characters: "Emri i përdoruesit duhet të jetë 3-30 karaktere (shkronja të vogla, numra, _, ., -)",
    invalidEmailFormat: "Format i pavlefshëm emaili",
    videoTitleCannotBeEmpty: "Titulli i videos nuk mund të jetë bosh",
    videoTitleMax100Characters: "Titulli i videos maks. 100 karaktere",
    commentCannotBeEmpty: "Komenti nuk mund të jetë bosh",
    commentMax2000Characters: "Komenti maks. 2,000 karaktere",
    clipTitleIsRequired_2: "Titulli i klipit është i detyrueshëm",
    clipDurationMustBeBetween5: "Kohëzgjatja e klipit duhet të jetë nga 5 deri në 60 sekonda",
    seriesTitleIsRequired: "Titulli i serialit është i detyrueshëm",
    seasonTitleIsRequired: "Titulli i sezonit është i detyrueshëm",
    episodeTitleAndVideoReferenceAre: "Titulli i episodit dhe referenca e videos janë të detyrueshme",
    invalidWatchlistStatus: "Status i pavlefshëm i listës së shikimit",
    seriesRatingMustBeBetween1: "Vlerësimi i serialit duhet të jetë nga 1 deri në 10",
    releaseScheduleMustHaveATitle: "Orari i publikimit duhet të ketë një titull dhe kohë të vlefshme UTC ISO",
    subtitleAudioContributionDataIsIncomplete: "Të dhënat e kontributit të titrave/audios janë të paplota",
    contributionRequestMustIncludeVideoType: "Kërkesa e kontributit duhet të përfshijë videon, llojin dhe gjuhën",
    interactiveEventMustHaveAPrompt: "Ngjarja interaktive duhet të ketë një ftesë dhe 2-4 zgjedhje",
    invalidTimelineReactionEmojiOrTimestamp: "Emoji ose vulë kohore e pavlefshme e reagimit në afatin kohor",
    securityAuditLogRequiresUidAction: "Regjistri i auditimit të sigurisë kërkon uid, veprim dhe përmbledhje.",
    sensitiveDataCannotBeStoredIn: "Të dhënat e ndjeshme nuk mund të ruhen në regjistrat e auditimit.",
    mfaCredentialsRequireOwnerUid: "Kredencialet MFA kërkojnë uid të pronarit.",
    mfaSecretsPinsOrRecoveryCodes: "Sekretet MFA, PIN-et ose kodet e rikuperimit nuk duhet të ruhen në tekst të pastër.",
    invalidSpoilerProgress: "Përparim i pavlefshëm spoiler.",
    xRayCardRequiresVideoidAnd: "Karta X-Ray kërkon videoId dhe titull.",
    xRayCardTimeRangeMust: "Diapazoni kohor i kartës X-Ray duhet të përmbushë 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "Sugjerimi X-Ray kërkon një titull.",
    invalidXRaySuggestionCategory: "Kategori e pavlefshme e sugjerimit X-Ray.",
    invalidXRaySuggestionTimeRange: "Diapazon i pavlefshëm kohor i sugjerimit X-Ray.",
    vocabularyEntryRequiresAWordAnd: "Hyrja e fjalorit kërkon një fjalë dhe referencë videoje.",
    invalidVocabularyTimestamp: "Vulë kohore e pavlefshme e fjalorit.",
    sm2StudyCardMustLink: "Karta e studimit SM-2 duhet të lidhet me një hyrje fjalori.",
    sm2EaseFactorMinimumIs: "Faktori minimal i lehtësisë SM-2 është 1.3.",
    invalidSm2Interval: "Interval i pavlefshëm SM-2.",
    invalidPrivateVaultStructure: "Strukturë e pavlefshme e kasafortës private.",
    timeCapsuleRequiresVideoAuthorUnlock: "Kapsula kohore kërkon video, autor, kohë zhbllokimi dhe zonë kohore.",
    timeCapsuleContentMustBe1: "Përmbajtja e kapsulës kohore duhet të jetë 1 deri në 1500 karaktere.",
    invalidTimeCapsuleUnlockTimeFormat: "Format i pavlefshëm i kohës së zhbllokimit të kapsulës kohore.",
    invalidWatchRoomVoiceParticipantData: "Të dhëna të pavlefshme të pjesëmarrësit të zërit të Watch Room.",
    incompleteWebrtcSignal: "Sinjal i paplotë WebRTC.",
    aBExperimentRequiresAtLeast: "Eksperimenti A/B kërkon të paktën 2 variante dhe një referencë videoje.",
    maximum3ThumbnailVariantsAnd2: "Maksimumi 3 variante miniaturash dhe 2 variante titujsh për eksperiment A/B.",
    invalidABExperimentTelemetry: "Telemetri e pavlefshme e eksperimentit A/B.",
    invalidABEventType: "Lloj i pavlefshëm ngjarjeje A/B.",
    invalidCommunityHighlightVote: "Votë e pavlefshme e theksimit të komunitetit.",
    invalidVideoHighlightConfiguration: "Konfigurim i pavlefshëm i theksimit të videos.",
    invalidHighlightMode: "Modalitet i pavlefshëm theksimi.",
    invalidPreFlightQaReport: "Raport i pavlefshëm Pre-Flight QA.",
    settingsDocumentRequiresUidAndGroupid: "Dokumenti i cilësimeve kërkon uid dhe groupId.",
    unsupportedSettingsSchemaVersion: "Version i pambështetur i skemës së cilësimeve.",
    feedbackCategoryIsRequired: "Kategoria e komenteve është e detyrueshme.",
    feedbackMessageMustBeBetween5: "Mesazhi i komenteve duhet të jetë nga 5 deri në 4000 karaktere.",
    kurotubeSecurity: "Siguria KuroTube",
    newDeviceLoginDetected: "U zbulua hyrje nga pajisje e re",
    totp2faAuthenticatorEnabledOnAccount: "Autentikuesi TOTP 2FA u aktivizua në llogari.",
    totp2faAuthenticatorDisabled: "Autentikuesi TOTP 2FA u çaktivizua.",
    totpChallengeVerifiedSuccessfully: "Sfida TOTP u verifikua me sukses.",
    msg_10NewSingleUseRecoveryCodes: "U gjeneruan 10 kode të reja rikuperimi me një përdorim.",
    invalidOrAlreadyUsedRecoveryCode: "Kodi i rikuperimit është i pavlefshëm ose i përdorur tashmë.",
    webauthnPasskeyVerificationSucceeded: "Verifikimi i WebAuthn Passkey pati sukses.",
    passkeyRemovedFromAccount: "Passkey u hoq nga llogaria.",
    appLockDisabled: "Kyçja e aplikacionit u çaktivizua.",
    appLockUnlockedWithPin: "Kyçja e aplikacionit u zhbllokua me PIN.",
    appLockPinAttemptFailed: "Tentativa e PIN-it të kyçjes së aplikacionit dështoi.",
    directMessage: "mesazh direkt",
    image: "[Imazh]",
    messageDeleted: "Mesazhi u fshi",
    dynamicsPost: "postim dinamik",
    postComment: "koment postimi",
    casualHangoutForCircleMembers: "Takim i lirë për anëtarët e rrethit",
    episodeTheoriesLoreRecommendations: "Teori episodi, lore dhe rekomandime",
    yourCircleMembershipRequestHasBeen: "Kërkesa jote për anëtarësim në rreth është pranuar.",
    circleRoomMessage: "mesazh i dhomës së rrethit",
    messageDeletedByModerator: "Mesazhi u fshi nga moderatori",
    messageRemovedByModerator: "Mesazhi u hoq nga moderatori",
    kurotubeModeration: "Moderimi KuroTube",
    accountWarning: "Paralajmërim llogarie",
    accountSuspended: "Llogaria u pezullua",
    kurotubeAppealsTeam: "Ekipi i Apelimeve KuroTube",
    appealRejected: "Apelimi u refuzua",
    timeCapsule: "kapsulë kohore",
    timeCapsuleUnlocked: "Kapsula kohore u zhbllokua",
    videoWasRemovedOrHiddenBy: "Videoja u hoq ose u fsheh nga moderimi para se kapsula të zhbllokohej.",
    videoCommentsWereDisabledByThe: "Komentet e videos u çaktivizuan nga krijuesi kur mbërriti koha e zhbllokimit.",
    timelineReactions: "reagime në afatin kohor",
    directMessage_2: "Mesazh direkt",
    videoReaction: "reagim videoje",
    videoComment: "koment videoje",
    commentReaction: "reagim komenti",
    videosSavedToWatchLater: "Video të ruajtura në Shiko më vonë.",
    signInToJoinWatchRoom: "Hyni për t'u bashkuar me bisedën zanore të Watch Room.",
    yourAccountIsRestrictedFromAccessing: "Llogaria jote është e kufizuar nga qasja në bisedën zanore.",
    thisPrivateCircleWatchPartyRoom: "Kjo dhomë private Watch Party e rrethit mund të aksesohet vetëm nga anëtarët e rrethit.",
    approvedByOwner: "Miratuar nga pronari.",
    xmlDocumentsWithExternalDoctypeEntity: "Dokumentet XML me DOCTYPE/ENTITY të jashtme refuzohen për siguri (mbrojtja XXE).",
    unsafeXmlurl: "xmlUrl i pasigurt.",
    unsafeHtmlurl: "htmlUrl i pasigurt.",
    unrecognizedFileFormatUseAValid: "Format skedari i panjohur. Përdor një skedar të vlefshëm JSON ose OPML.",
  },
};