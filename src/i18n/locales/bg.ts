import type { en } from './en';

export const bg: typeof en = {
  common: {
    appName: 'КуроТюб',
    tagline: 'Модерна видео стрийминг платформа',
    searchPlaceholder: 'търси КуроТюб',
    upload: 'качи',
    notifications: 'Известия',
    profile: 'профил',
    login: 'Вход',
    logout: 'Изход',
    guest: 'гост',
    settings: 'настройки',
    language: 'език',
    theme: 'тема',
    dark: 'Тъмна',
    light: 'Светла',
    close: 'затвори',
    cancel: 'откажи',
    confirm: 'потвърди',
    retry: 'Опитай отново',
    loading: 'Зареждане...',
    empty: 'Все още няма съдържание',
    errorTitle: 'Нещо се обърка',
    errorDesc: 'Съжаляваме, възникна системна грешка. Моля, опитайте отново по-късно.',
    backToHome: 'назад към начало',
    pageNotFound: 'Страницата не е намерена',
    pageNotFoundDesc: 'Черен претърси цялата океанска дълбочина, но не можа да намери тази страница :(',
    viewAll: 'виж всички',
  },
  nav: {
    home: 'начало',
    shorts: 'Shorts',
    subscriptions: 'следвай',
    profile: 'ти',
    history: 'история',
    playlists: 'Плейлисти',
    watchLater: 'гледай по-късно',
    likedVideos: 'харесани видеа',
    wallet: 'Портфейл за виртуални монети',
    rewards: 'Черен награда',
    shop: 'КуроШоп',
    kurotubestudio: 'КуроТюб Студио',
    helpCenter: 'помощ център',
    styleGuide: 'Ръководство за стил (за разработчици)',
  },
  kuroCoin: {
    title: 'Виртуални КуроКоини на КуроТюб',
    totalCoins: 'Баланс на виртуални монети',
    coinRate: 'Само виртуално • Без реална парична стойност',
    withdrawal: 'КуроШоп',
    withdrawableBalance: 'Спечелено през цялото време',
    balanceUnderReview: 'Изхарчено през цялото време',
    monthlyDetails: 'Месечен отчет за монети и EXP',
    income: 'Спечелено',
    expenditure: 'Изхарчено',
    viewAllMonths: 'виж всички месеца',
    noRecords: 'За този период все още няма записана активност с монети или EXP.',
    buyCoins: 'Ежедневно отбелязване и мисии',
    topUp: 'Спечели монети',
    exchangeRateNote: 'КуроКоините са 100% виртуални. Печелите ги чрез време за гледане, коментари, ежедневни отбелязвания, мисии и взаимодействие със създатели — без реални плащания и без изплащане в брой.',
    withdrawalNotice: 'Харчете виртуални монети в КуроШоп за рамки за аватар, стилове на данмаку, пакети със стикери и костюми на талисмана Куро.',
  },
  header: {
    searchAria: 'търси лента',
    uploadTooltip: 'качи нов видео',
    notificationsTooltip: 'Известия за активност',
    mascotTooltip: 'Здравей! Аз съм Куро, официалният талисман на КуроТюб!',
    mascotAnimationToggle: 'Анимация на талисмана',
    voiceListening: 'Слушане...',
    voiceListeningPlaceholder: 'Слушане... говорете сега',
    voiceSearchStart: 'Започни гласово търсене',
    voiceSearchStop: 'Спри гласовото търсене',
    voiceSearchNoMatch: 'Речта не можа да бъде разпозната. Моля, опитайте отново.',
    voiceSearchPermissionDenied: 'За гласово търсене е необходимо разрешение за микрофон.',
    voiceSearchUnavailable: 'Гласовото търсене не е налично на това устройство.',
  },
  home: {
    heroTitle: 'добре дошли към КуроТюб!',
    heroSubtitle: 'Безплатна платформа за качване на видеа. Гледайте оригинални видеа с изумително качество до 240 FPS с модерна визуална тема.',
    exploreBtn: 'Разгледай съдържание',
    featuredTitle: 'препоръчани видеа',
    latestUploads: 'Най-нови качвания',
    categoryAll: 'всички',
    categoryAnime: 'аниме MV',
    categoryGaming: 'Игри и преминавания',
    categoryMusic: 'Кавер и ремикс',
    categoryTutorial: 'Урок по анимация',
    categoryVlog: 'Отаку влог',
  },
  stages: {
    stage1: 'Етап 1: Основа и дизайн система (активна)',
    stage2: 'сцена 2: видео плейър & гледай страница',
    stage3: 'Етап 3: Разширено търсене и филтриране',
    stage4: 'Етап 4: Вертикални 60FPS КуроШортс',
    stage5: 'Етап 5: История, плейлисти и колекции',
    stage6: 'сцена 6: следвай & канали',
    stage7: 'Етап 7: Удостоверяване и потребителски акаунти',
    stage8: 'Етап 8: Студио за създатели и управление на видеа',
    stage9: 'Етап 9: Качване на видеа и обработка',
    stage10: 'Етап 10: Коментари, данмаку и взаимодействия',
    stage11: 'Етап 11: Автоматични AI умни субтитри',
    stage12: 'Етап 12: Монети за създатели и бакшиши',
    stage13: 'Етап 13: Офлайн кеш и режим на синхронизация',
  },
  styleguide: {
    title: 'Дизайн система и демонстрация на токени на КуроТюб',
    subtitle: 'Изчерпателна демонстрация на дизайн токени, типография, персонализиран набор от SVG икони и базови UI компоненти.',
    colorsSection: '1. Цветова палитра и токени на тема',
    typographySection: '2. Типография и шрифт Черен',
    mascotSection: '3. Талисман Куро (малък син октопод) — 6 изражения',
    iconsSection: '4. Персонализиран набор от SVG икони (26 икони с микроанимации)',
    componentsSection: '5. Повторно използваеми базови UI компоненти',
  },
};

export const enNative = {
  appName: "КуроТюб",
  mascotLogoDesc: "Лого на КуроТюб",
  errorLoadTitle: "Неуспешно зареждане на страницата",
  errorLoadFallback: "КуроТюб срещна грешка при зареждане на интерфейса. Докоснете бутона по-долу, за да опитате отново.",
  actionRetry: "презареди",
  bootFailedTitle: "Неуспешно стартиране на КуроТюб",
  bootReload: "презареди",
  shareTitle: "Споделяне",
  voicePermissionDenied: "Разрешението за микрофон е отказано",
  voiceNoMatch: "Няма съвпадение на речта",
  voiceTimeout: "Изтече времето за речта",
  voiceAudioError: "Грешка при запис на аудио",
  voiceNetworkError: "Мрежова грешка",
  voiceUnknownError: "Грешка в речта {error}",
  voiceRecognizerUnavailable: "Разпознаването на реч не е налично",
  voiceStartFailed: "Неуспешно стартиране на разпознаването на реч",
  chooserAll: "Избор на файл (видео, снимка, аудио, документ)",
  chooserVideoOrImage: "избери видео или изображение",
  chooserVideo: "избери видео",
  chooserAudio: "избери аудио файл",
  chooserSubtitle: "избери субтитри файл",
  chooserImage: "избери изображение / GIF",
  chooserFile: "избери файл",
  assetMissingError: "Вграденият index.html не е намерен в активите.",
  appLoadErrorPrefix: "Неуспешно зареждане на приложението: {detail}",
  appUnresponsiveError: "Съдържанието на приложението не отговаря.",
  rendererStoppedError: "Рендерът на WebView спря неочаквано.",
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
          "от accessing или използвайки КуроТюб, ти agree към comply с тези условия на Service и всички applicable local laws.",
          "ти must be в най-малко 13 години стар (или  minimum digital consent age в твоя jurisdiction) или използвай a supervised Kids профил managed от a parent или guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Creators retain ownership на original аниме animations, covers, vlogs, субтитри, и comments they качи към КуроТюб.",
          "ти grant КуроТюб a non-exclusive license към host, transcode, надпис, watermark (когато включен от ти), и distribute твоя публикуван видеа през feeds и embeds.",
          "Do не качи unauthorized copyrighted епизоди, malware, или misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "КуроКоин и Watch-Time EXP са 100% virtual точки earned чрез общност participation и гледай activity. They carry zero real-money monetary value и cannot be bought, sold, transferred externally, или redeemed за cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "акаунти violating our общност Guidelines или bypassing recipient Anti-Harassment preferences may face content removal, comment restriction, temporary suspension, или permanent ban, subject към our in-app Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "за условия inquiries или notices, contact support@kurotube.app или submit an in-app report чрез настройки -> помощ и политика -> изпрати Feedback."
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
          "КуроТюб stores твоя акаунт профил (nickname, аватар, gender, date на birth, bio, UID), настройки през всички 12 core категории и разширен tabs, гледай история, playlists, и офлайн изтегляния locally на твоя устройство използвайки IndexedDB и localStorage.",
          "Device-bound настройки (SD card selection и local кеш cleanup timestamps) remain strictly на това устройство и никога overwrite друг devices."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "ти control visibility на subscriptions, харесани видеа, и playlists, Incognito browsing режим, история Auto-Delete windows (7/30/90 дни), частен Vault PIN locking, DM smart филтри, ключова дума blocklists, и Anti-Harassment restrictions.",
          "акаунт сигурност Известия remain включен от по подразбиране и можеш все още alert ти по време на Do не Disturb затова unauthorized activity е никога скрит."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "ти may export a complete JSON backup или OPML subscriptions файл anytime в настройки -> разширен -> данни и storage, или изчисти приложение кеш space без affecting офлайн видеа.",
          "поверителност и данни Protection questions may be sent към privacy@kurotube.app."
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
          "No мразя speech, doxxing, targeted harassment, или unwanted explicit DMs. Creators можеш restrict comments, opinions, и частен messages към Followed акаунти или block abusive потребители."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "винаги toggle  Spoiler таг на comments, danmaku, или общност posts containing скорошен епизод plot twists затова Spoiler Guard можеш protect fellow фенове."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Report violations directly от всеки видео, comment, или чат, или contact safety@kurotube.app. Enforcement warnings и removals можеш be appealed cleanly вътре Creator Studio."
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
          "потребител профил",
          "Drawer меню",
          "КуроТюб"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Sign в с Google",
          "Credential Manager",
          "гост режим"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "One-Tap Sign в",
          "акаунт Authorization",
          "потребител профил"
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
          "Профил",
          "твоя канал",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "редактирай профил",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Display име",
          "канал Handle",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "запази Changes",
          "КуроТюб мрежа"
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
          "Forgot парола?",
          "акаунт Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered имейл",
          "изпрати Recovery връзка"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam сигурност",
          "Verification връзка",
          "15-минута Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Strong парола",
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
          "акаунт Switcher",
          "Primary профил"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "добави акаунт",
          "канал списък"
        ]
      },
      {
        "title": "Confirm Session Switch",
        "description": "KuroTube immediately loads the configuration, history, and permissions of the chosen channel.",
        "keywords": [
          "Session превключи",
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
          "имейл Verification",
          "Inbox"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Потвърдиation код",
          "Verify сега"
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
          "канал Handle",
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
          "канал банер",
          "редактирай профил"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop банер",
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
          "канал Bio",
          "относно канал"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social връзки",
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
          "потвърден значка",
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
          "гост режим",
          "Local история"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official акаунт",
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
          "данни Migration",
          "гост Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge история",
          "гледай по-късно"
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
          "език настройки",
          "Display & приложение"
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
          "изтрий акаунт",
          "Danger зона"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-ден Grace Period",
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
          "откажи акаунт Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "акаунт Recovery",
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
          "Export данни",
          "Personal Archive"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "изтегли Archive"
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
          "Change имейл",
          "Primary имейл"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verify нов имейл",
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
          "онлайн Status",
          "профил поверителност"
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
          "Pull към обнови",
          "гледай Progress"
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
          "Change парола",
          "акаунт сигурност"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current парола",
          "нов парола"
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
          "виж канал",
          "профил Card"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "публичен Tabs",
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
          "телефон номер",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Verify the 6-Digit SMS Code",
        "description": "Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.",
        "keywords": [
          "SMS код",
          "Country код"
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
          "акаунт Suspended",
          "политика Violation"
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
          "Time зона",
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
          "Brand акаунт",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "канал Editor"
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
          "имейл парола"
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
          "Изход",
          "Shared устройство"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Изход",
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
          "плейър Controls",
          "Gear икона",
          "Настройки"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "видео качество",
          "60FPS Resolution",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Resolution",
        "description": "Select 1080p 60FPS or 4K 60FPS. The player transitions seamlessly without interrupting audio playback.",
        "keywords": [
          "1080p 60FPS",
          "4 хил. 60FPS",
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
          "Control лента",
          "аниме видео"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP икона",
          "Dual екран",
          "начало бутон"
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
          "Theater режим",
          "видео Controls"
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
          "CC икона",
          "затворен субтитри",
          "Subtitles"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "English",
          "Official субтитри"
        ]
      },
      {
        "title": "Adjust Text Size and Background Contrast",
        "description": "Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.",
        "keywords": [
          "субтитри стил",
          "шрифт размер",
          "Drop сянка"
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
          "Gear икона",
          "аудио Track"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese аудио",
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
          "Настройки",
          "данни Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "данни Saver",
          "480p Cap",
          "Cellular мрежа"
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
          "изтегли видео"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Download",
          "офлайн запази",
          "изтегли качество"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "офлайн изтегляния",
          "Zero данни"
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
          "възпроизвеждане скорост",
          "бавен Motion"
        ]
      },
      {
        "title": "Select Desired Speed Multiplier",
        "description": "Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, or 2.0x. Audio pitch is automatically preserved so voices stay natural.",
        "keywords": [
          "2.0x",
          "тон Correction"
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
          "Double докосни",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.",
        "keywords": [
          "Seek Interval",
          "плейър Gestures"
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
          "екран яркост",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media сила на звука",
          "аудио Sync"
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
          "пропусни Intro",
          "Outro",
          "Binge гледай"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "пропусни бутон",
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
          "видео Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Open Full Chapter List",
        "description": "Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.",
        "keywords": [
          "Chapter списък",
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
          "Loop видео",
          "Repeat възпроизвеждане"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "аниме музика",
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
          "следващ епизод"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Autoplay превключи",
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
          "екран Lock",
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
          "фон Play",
          "екран Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Notification",
          "Anisong аудио"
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
          "Up следващ"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Play следващ",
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
          "Zoom към Fill",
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
          "Peak яркост",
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
          "Stats за Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "мрежа Bitrate"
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
          "Ambient режим",
          "цвят Palette"
        ]
      },
      {
        "title": "Turn On Ambient Mode",
        "description": "Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.",
        "keywords": [
          "Тъмна фон",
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
          "Hi-Res аудио",
          "аниме MV"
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
          "Stable сила на звука",
          "аудио Normalization"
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
          "Auto пауза"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End на видео"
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
          "начало Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi само",
          "запази данни"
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
          "на живо чат"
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
          "AI субтитри"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target език",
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
          "качество Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "мрежа профил",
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
          "Shorts раздел",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Between Clips",
        "description": "Swipe up to advance to the next clip or swipe down to return to the previous one.",
        "keywords": [
          "Vertical Swipe",
          "60FPS клипове"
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
          "аудио Disc",
          "актуални звук"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "използвай това звук",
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
          "Timed текст",
          "Shorts Editor"
        ]
      },
      {
        "title": "Adjust Text Display Duration",
        "description": "Type your text, tap the text bubble, and choose Timing to drag start and end points along the timeline.",
        "keywords": [
          "Timeline",
          "текст Timing"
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
          "Related видео",
          "Shorts връзка"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Shorts връзка",
          "видео Promotion"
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
          "аниме филтри",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview and Select Your Preset",
        "description": "Swipe through presets live and tap your favorite look before recording.",
        "keywords": [
          "Sakura Pastel",
          "цвят Grading"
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
          "Green екран",
          "Background"
        ]
      },
      {
        "title": "Pick Background Media and Adjust Position",
        "description": "Select a backdrop from your device, then pinch and drag to resize or reposition yourself.",
        "keywords": [
          "аниме Reaction",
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
          "аудио Mixer",
          "Narration сила на звука"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "музика Track",
          "Original звук"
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
          "Trim клип",
          "60 секунди"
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
          "корица Frame",
          "Shorts миниатюра"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Frame Picker",
          "канал профил"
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
          "пауза Shorts",
          "Seek лента"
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
          "запази звук",
          "музика Collection"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark аудио",
          "запазени раздел"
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
          "Cosplay корица"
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
          "клип Transition"
        ]
      },
      {
        "title": "Use Undo If a Take Goes Wrong",
        "description": "Tap the curved Undo arrow next to the record button to discard only the most recent segment.",
        "keywords": [
          "Undo клип",
          "предишен клип"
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
          "публика Retention",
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
          "не Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Do не Recommend",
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
          "Shorts субтитри",
          "Muted режим"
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
          "зрител Interaction"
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
          "копирай връзка"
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
          "песен бийт",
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
          "Blurry видео",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait for HD Processing Before Publishing",
        "description": "Keep your upload Unlisted for 5–10 minutes until HD 60FPS transcoding finishes before switching to Public.",
        "keywords": [
          "HD Processing",
          "публичен Visibility"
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
          "4 хил. Resolution"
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
          "60 секунда Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "добави (+) бутон",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Shorts Feed",
          "аниме категория"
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
          "персонализиран миниатюра",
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
          "Informative заглавие",
          "[60FPS]",
          "[аниме MV]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary категория",
          "аниме MV",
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
          "Fair използвай",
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
          "музика License"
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
          "задай Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Choose a Countdown Theme and Share the Link",
        "description": "Pick a 2-minute visual countdown theme and share the watch page link before the event begins.",
        "keywords": [
          "Countdown тема",
          "гледай страница"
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
          "качи SRT",
          "ASS субтитри",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Език",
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
          "видео Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "видео описание"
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
          "End екран",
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
          "канал Trailer",
          "канал оформление"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "нов посетители",
          "Returning абонати"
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
          "качи Drafts",
          "Content Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Complete Metadata",
          "изтрий чернова"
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
          "редактирай видео",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Change миниатюра",
          "запази Changes"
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
          "видео Editor"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "среда Cut",
          "сървър Processing"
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
          "общност Compliance",
          "Age филтрирай"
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
          "платен Promotion",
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
          "канал Analytics",
          "гледай часа"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "абонат Growth"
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
          "публика Demographics",
          "активен часа"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal качи Schedule"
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
          "видео Metrics",
          "изтегли Report"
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
          "на живо стрийминг",
          "Stream Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS на живо"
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
          "на живо Control Room"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "бърз Response",
          "на живо чат"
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
          "чат Replay",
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
          "активен Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 дни",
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
          "аниме Lo-fi",
          "звук Effects"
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
          "качи Defaults",
          "описание Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "по подразбиране Hashtags",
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
          "Floating връзки"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Timestamp",
          "видео Reference"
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
          "канал начало"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "препоръчани Playlists"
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
          "плейър лента"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Time Reaction",
          "видео Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "текст непрозрачност",
          "Scroll скорост",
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
          "общност филтри"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "блокиран Words",
          "Spoiler филтрирай",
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
          "Comment меню"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Report Reason",
          "Spam",
          "мразя Speech"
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
          "топ Comment"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "топ Comment",
          "Потвърди"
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
          "общност раздел",
          "GIF Posts"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "общност изображения",
          "канал актуализации"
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
          "общност Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "изображение Poll",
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
          "бавен режим",
          "на живо чат"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Message Interval",
          "на живо Moderation"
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
          "абонати само",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "абонамент Requirement",
          "Managed чат"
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
          "чат Moderator",
          "Wrench икона"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderator значка",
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
          "Spoiler таг",
          "общност Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "докосни към Reveal"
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
          "зрител Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "скрий Spoilers",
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
          "Blue връзка",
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
          "текст Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Post and Verify Rendered Style",
        "description": "Once posted, your comment displays with the applied formatting.",
        "keywords": [
          "Comment стил",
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
          "Block потребител",
          "скрий потребител"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "канал скрий",
          "общност Safety"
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
          "на живо чат"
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
          "таг Notification"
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
          "текст Position"
        ]
      },
      {
        "title": "Choose Color and Display Mode",
        "description": "Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Display режим"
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
          "Held за Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Comment",
          "изтрий Spam"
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
          "Hold всички",
          "видео настройки"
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
          "сортирай Comments",
          "топ vs Newest"
        ]
      },
      {
        "title": "Choose Top Comments or Newest First",
        "description": "Select Newest First to view incoming comments in reverse chronological order.",
        "keywords": [
          "Chronological",
          "топ Discussions"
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
          "създай клип",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "клип връзка",
          "60-секунда Range"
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
          "харесани видеа",
          "харесай бутон"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "частен Feedback",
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
          "общност Posts"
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
          "блокиран Words",
          "Automated филтри"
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
          "AI филтрирай"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Comment Appeal",
          "помощ център"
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
          "My КуроКоин",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "общо КуроКоин",
          "Withdrawable баланс"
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
          "топ Up",
          "Buy монети"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "монета Bundle",
          "Bonus КуроКоин"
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
          "мобилен Banking",
          "плащане Window"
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
          "Instant плащане"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "GoPay PIN",
          "потвърди Charge"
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
          "Instant монети"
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
          "потвърди OVO",
          "60 секунди"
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
          "сигурност PIN",
          "баланс актуализация"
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
          "на живо чат"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "изпрати Gift",
          "Creator поддръжка"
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
          "цвят Tier",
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
          "VIP членство",
          "Join бутон"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Members-Only видеа"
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
          "4,000 гледай часа"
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
          "под Review",
          "сигурност Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verification",
          "Ready към Withdraw"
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
          "Bank акаунт",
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
          "потвърден портфейл",
          "телефон номер"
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
          "Funds сигурност"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verification",
          "Selfie провери"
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
          "месечен история",
          "Income филтрирай"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Official Invoice",
          "Order номер"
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
          "Missing баланс",
          "в очакване Order"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "плащане Receipt",
          "Billing поддръжка"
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
          "КуроКоин Refund",
          "48 часа"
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
          "50 КуроКоин",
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
          "портфейл PIN",
          "Transaction сигурност"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "баланс Protection"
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
          "месечен Reconciliation",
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
          "общност Store"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem монети"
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
          "откажи VIP",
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
          "Region настройки"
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
          "Voucher код",
          "събитие Bonus"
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
          "монета Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Report",
          "портфейл сигурност"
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
          "създай Playlist",
          "запази видео"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "нов Playlist",
          "Playlist поверителност"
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
          "видео Order",
          "Playlist Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag и Drop",
          "Playlist миниатюра"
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
          "Invite връзка",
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
          "гледай по-късно",
          "запази Queue"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "премахни Watched",
          "гледай Queue"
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
          "Resume възпроизвеждане",
          "последен Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress лента",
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
          "харесани видеа",
          "Library"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Play всички",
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
          "изтегли Playlist",
          "Travel"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "офлайн Resolution",
          "Batch изтегли"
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
          "Wi-Fi само",
          "изтегли настройки"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Auto пауза",
          "запази данни"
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
          "Smart изтегляния",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Storage Cap",
          "устройство Storage"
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
          "офлайн License",
          "30 дни"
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
          "изтрий изтегли",
          "безплатен Storage"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "файл размер",
          "изтрий всички"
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
          "изтегли качество",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact размер",
          "Ask всеки Time"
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
          "Абонаменти",
          "Известие с камбанка"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Всички известия",
          "Управление на канали"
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
          "Филтър за абонаменти",
          "Дълги видеа"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Негледани",
          "Филтърни чипове"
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
          "Премахване на история",
          "Един елемент"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Чисти препоръки",
          "Меню с три точки"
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
          "Почивка при гледане",
          "Здраве на очите"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Интервал на почивка",
          "Здравословен маратон"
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
          "Напомняне за лягане",
          "График за сън"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Изчакай до края",
          "Часове за лягане"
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
          "Няколко плейлиста",
          "Квадратчета за отметка"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Избор на плейлисти",
          "Бързо запазване"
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
          "Търсене в историята",
          "Филтър по дата"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Ключови думи в историята",
          "Намиране на видео"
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
          "Споделяне на плейлист",
          "Публичен"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Копиране на връзка",
          "Куриране на аниме"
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
          "Запазване на външен плейлист",
          "Библиотека"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Библиотека",
          "Автоматично обновяване"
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
          "Заседнала опашка",
          "Изтегляне на 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Пауза и възобновяване",
          "Изтегли отново"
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
          "Време за гледане",
          "Дневни статистики"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Седмична графика",
          "Контрол на времето"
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
          "Самолетен режим",
          "Офлайн пряк път"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Пусни офлайн",
          "Локални субтитри"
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
          "Настройки",
          "Сигурност на акаунта",
          "Потвърждение в 2 стъпки"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Таен QR код",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-цифрен OTP",
          "Потвърждаване на активиране"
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
          "История на гледане",
          "Опции"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Пауза на историята",
          "Изчисти цялата история"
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
          "Разрешения на приложението",
          "Системни настройки"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Разрешение за камера",
          "Разрешение за микрофон",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Разрешение за памет",
          "Офлайн изтегляния"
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
          "Активни сесии",
          "Непознато устройство"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Приключване на сесия",
          "Смяна на парола"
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
          "Резервни кодове",
          "Загубен OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Код за спешни случаи",
          "Генериране на нови кодове"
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
          "Инкогнито режим",
          "Частно сърфиране"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Без следа в историята",
          "Частна сесия"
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
          "Поверителност на абонаментите",
          "Частни плейлисти"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Превключватели за поверителност",
          "Скриване на списъци"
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
          "Ограничен режим",
          "Безопасно за семейството"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Филтър за съдържание",
          "Заключване с PIN"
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
          "Разрешение за микрофон",
          "Гласово търсене"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Отнемане на разрешение",
          "Разрешение на Android"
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
          "Избирач на снимки",
          "Поверителност на медиите"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Най-малки привилегии",
          "Сигурност на галерията"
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
          "Подозрителен вход",
          "Защити акаунта"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Отнемане на сесии",
          "Проверка на 2FA"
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
          "Представяне за друг",
          "Фалшив акаунт"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Проверка на собственост",
          "Доклад за представяне за друг"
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
          "Срещу разкриване на лични данни",
          "Нарушение на поверителността"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Премахване на лична информация",
          "Жалба за поверителност"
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
          "Автентичност на имейл",
          "Официален домейн"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Срещу фишинг",
          "Състояние на акаунта"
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
          "Разрешение за местоположение",
          "Регионални тенденции"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Ръчен регион",
          "Без нужда от GPS"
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
          "Локални данни"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Изчистване на данни",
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
          "Родителски контрол",
          "Подходящо за деца"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Време пред екрана",
          "Дневен лимит"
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
          "Персонализация на реклами",
          "Поверителност на данните"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Изключване на проследяване",
          "Поверителност"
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
          "Външна връзка",
          "Предупредителен диалог"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Предотвратяване на зловреден софтуер",
          "Фалшив URL адрес"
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
          "Дневник за сигурност",
          "Одит на акаунта"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Събития за сигурност",
          "История на влизания"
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
          "Авторски права"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Правен екип",
          "Повторно качване"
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
          "Срещу отвличане",
          "Приложение за удостоверяване"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Бизнес имейл",
          "Сигурност на създатели"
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
          "История на търсене",
          "Премахване на ключова дума"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Изчистване на търсене",
          "Дневник на търсене"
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
          "TLS криптиране",
          "Хеширане на пароли"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Корекция за сигурност",
          "Най-нова версия"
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
          "Известия на Android",
          "Канали за известия"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Категории известия",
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
          "Награда за бъгове",
          "Уязвимост в сигурността"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Екип по сигурност",
          "Отговорно разкриване"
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
          "Търси в КуроТюб",
          "Ключови думи"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Точна фраза",
          "Оператори за търсене"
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
          "Гласово търсене",
          "Икона на микрофон"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Гласова транскрипция",
          "В реално време"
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
          "Филтри за търсене",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Дата на качване",
          "Критерии за филтър"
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
          "Търсене с @handle",
          "Официален канал"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Канална карта",
          "Най-добър резултат"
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
          "Таг",
          "Хаштаг"
        ]
      },
      {
        "title": "Explore the Curated Hashtag Page",
        "description": "The hashtag page showcases the most popular and newest uploads using that tag.",
        "keywords": [
          "Куриране на тагове",
          "Трендове"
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
          "Талисман Тако",
          "12 изражения"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Анимация на Тако",
          "Звукови ефекти на талисман"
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
          "Анимация на талисман",
          "Спести батерия"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Превключване на анимация",
          "Предпочитание за показване"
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
          "Чипове с категории",
          "Емисия на началната страница"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Филтър на началната страница",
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
          "Не ме интересува",
          "Емисия на началната страница"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Причина за препоръка",
          "Настройване на емисията"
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
          "Не препоръчвай",
          "Заглушаване на канал"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Чиста емисия",
          "Предпочитания"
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
          "Алгоритъм на началната страница",
          "Сигнали за интереси"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Нулиране на алгоритъма",
          "Обновяване на емисията"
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
          "Тъмна тема OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Тъмен режим",
          "Комфортен контраст"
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
          "Достъпност"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Екранен четец",
          "Гласова навигация"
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
          "Мащаб на шрифта",
          "Четимост"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Размер на субтитрите",
          "Едър текст"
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
          "Музикален режим",
          "Кавъри и ремикси"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Аниме песни",
          "Музикален плейлист"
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
          "Препоръчани видеоклипове",
          "Тенденции в аниме"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Класации с тенденции",
          "Разглеждане"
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
          "Оформление за таблет",
          "Сгъваемо устройство"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Компактна странична лента",
          "Голям екран"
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
          "Регион на съдържанието",
          "Японски творци"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Индонезия",
          "Глобален"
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
          "Предложения за търсене",
          "Автоматично довършване"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Прецизиране на заявката",
          "Бързо търсене"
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
          "Пауза на историята на търсене",
          "Чиста лента за търсене"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Поверителност при търсене",
          "Пауза"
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
          "Режим на фокус",
          "Без разсейване"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Скриване на данмаку",
          "Кинематографичен режим"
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
          "Потвърдена значка",
          "Музикален етикет"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "Значка LIVE",
          "Продължителност на видеоклипа"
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
          "Дълго натискане",
          "Контекстно меню"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Бързи действия",
          "Опашка"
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
          "Докладване на прогноза",
          "Автоматично довършване"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Качество на търсенето",
          "Филтриране на предложения"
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
          "Стабилност на мрежата",
          "Wi-Fi",
          "4G/5G сигнал"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Икона със зъбно колело",
          "Разделителна способност 720p",
          "Разделителна способност 480p"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Опресняване на страницата",
          "Презареждане"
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
          "Увеличаване на звука",
          "Плъзгач за медия",
          "Тих режим"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth слушалки",
          "Ниска латентност",
          "AAC кодек"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Превъртане назад с 5 секунди",
          "Аудио декодер"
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
          "Настройки",
          "Кеш на приложението"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Изчистване на кеша",
          "Съхранение и данни",
          "Временни файлове"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "За КуроТюб",
          "Проверка за актуализации",
          "Стабилност на 60FPS"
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
          "Черен екран",
          "Нулиране на декодера"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "Системен WebView",
          "Рестартиране на приложението"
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
          "Принудително затваряне",
          "RAM памет на устройството"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Изчистване на кеша в Android",
          "Стабилност"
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
          "Автоматично завъртане",
          "Цял екран"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Хоризонтална ориентация",
          "Жироскопен сензор"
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
          "Физическа сила на звука",
          "Медиен поток"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Ограничение на силата на звука",
          "Синхронизация"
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
          "Встъпително интро на приложението",
          "Преход към началната страница"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Първоначална ориентация",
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
          "Заседнало качване",
          "Батерия"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Възобновяване на качване",
          "Чернови в Studio"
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
          "Липсващи миниатюри",
          "Частен DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Плъзгане за опресняване",
          "Кеш на изображенията"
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
          "Спестяване на батерията",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "OLED дисплей",
          "Температура на устройството"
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
          "Прегряване",
          "Термично ограничаване"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Намаляване на натоварването на графичния процесор",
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
          "Режим за игри"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC кодек",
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
          "Изрез за камера",
          "От край до край"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Отвор за камера",
          "Лента на състоянието"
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
          "Разделен екран",
          "Множество прозорци"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Отзивчиво оформление",
          "Многозадачност"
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
          "Мека клавиатура",
          "Поле за коментар"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Портретен режим",
          "Писане"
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
          "Грешка на плейъра",
          "Презареждане"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Автоматично време",
          "HTTPS сертификат"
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
          "Забавени известия",
          "Батерия без ограничения"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Данни във фонов режим",
          "Push известие"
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
          "Най-близък CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Разделено тунелиране",
          "Пълна скорост"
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
          "Визуален проблем",
          "Стар графичен процесор"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Актуализиране на WebView",
          "Хардуерно ускорение"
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
          "Празен екран",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Нов процес за изобразяване",
          "Скорошни приложения"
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
          "Минимални спецификации"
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
          "Прикачване на скрийншот",
          "Ограничение от 5MB"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Компресиране на изображение",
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
          "Бутон „Назад“",
          "Навигация с жестове"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Навигация назад"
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
          "Диагностична информация",
          "Версия на приложението"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Свържете се с нас",
          "Доклад за грешка"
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
          "Повреден IndexedDB",
          "Локално нулиране"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Нулиране на базата данни",
          "Рестартиране"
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
          "начална страница",
          "навигация",
          "първи стъпки",
          "зони"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "клавишна комбинация",
          "клавиатура",
          "бързи клавиши"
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
          "инсталиране",
          "приложение",
          "офлайн"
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
          "абонаменти",
          "абониране",
          "емисия"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "експорт",
          "импорт",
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
          "емисия"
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
          "време за гледане",
          "статистика",
          "диаграма",
          "благополучие"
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
          "лягане",
          "почивка",
          "лимит за shorts",
          "пин"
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
          "известия",
          "dnd",
          "сигурност",
          "разрешения"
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
          "дайджест",
          "обобщение",
          "тихи часове"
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
          "срещу тормоз",
          "коментари",
          "dm",
          "блокиране"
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
          "ключови думи",
          "спам",
          "черен списък"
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
          "достъпност",
          "висок контраст",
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
          "аудио описание",
          "sdh",
          "жестов език",
          "субтитри"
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
          "воден знак",
          "заснемане",
          "скрийншот",
          "клип"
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
          "бележки",
          "времеви маркер",
          "капсула"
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
          "учене",
          "обучение",
          "двойни субтитри",
          "лексика"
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
          "календар",
          "сериал",
          "кръг",
          "общност"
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
        "До 30 виртуални монети на ден лимит за печалба",
        "2 цвята данмаку (бял, небесносин)",
        "Лимит за коментар от 150 знака"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Лимит за печалба от 50 виртуални монети на ден",
        "3 цвята данмаку + коментари от 300 знака",
        "Отключва рамки за аватар в КуроШоп"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "Лимит за печалба от 80 виртуални монети на ден",
        "4 цвята данмаку + неонов светещ стил",
        "Лимит за коментар от 500 знака"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "Лимит за печалба от 120 виртуални монети на ден",
        "5 цвята данмаку + пикселизиран ретро стил",
        "Коментари от 800 знака и допълнителни костюми на талисмана"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "Лимит за печалба от 175 виртуални монети на ден",
        "6 цвята данмаку + стил сакура градиент",
        "Коментари от 1 200 знака + аура на престижна значка"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Лимит за печалба от 250 виртуални монети на ден",
        "Всички 7 цвята данмаку + стил златна полярна светлина",
        "Коментари от 1 600 знака + отключени всички нива на КуроШоп"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Максимален лимит за печалба от 400 виртуални монети на ден",
        "Корона значка на суверен ниво 6 и коментари от 2 000 знака",
        "Право на ексклузивен костюм на талисмана с коронна полярна светлина"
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
        "Ахой!",
        "Плавай!",
        "Да!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Отпий!",
        "Матча!",
        "Вкусно!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1UP!",
        "Комбо!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Stage",
      "chips": [
        "Бис!",
        "Прожектор!",
        "Браво!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Синхрон!",
        "Пинг!",
        "Усилване!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Уютно!",
        "Топло!",
        "Топло!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Дон!",
        "Мацури!",
        "Хайп!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "Орбита!",
        "Нова!",
        "Уорп!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Скица!",
        "Муза!",
        "Рисувай!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Бързо!",
        "Спринт!",
        "Фокус!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Чил!",
        "Настроение!",
        "Бийт!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Плис!",
        "Гмурни се!",
        "Перла!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Радост",
        "Намигване",
        "Здравей!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Отпий",
        "Отпусни се",
        "Бележка"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Трио",
        "Вълна",
        "Сладурче"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Пуканки",
        "Гледай",
        "Присъедини се!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "На живо!",
        "Чат",
        "Ехо"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Печат",
        "Подпис",
        "Мастило"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Ура!",
        "Вълна",
        "Вдигни"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Капка!",
        "Светкавица",
        "Бис"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Корона",
        "Фолио",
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
    Anime: "Сезонно аниме",
    Gaming: "Игри и електронни спортове",
    Music: "Музика и J-Pop",
    VTuber: "Виртуален YouTuber",
    Tech: "Технологии и програмиране",
    Art: "Илюстрация и дизайн",
    Cosplay: "Косплей и събития",
    Tutorial: "Съвети и уроци",
  },
  channelVideoFilters: {
    latest: "Най-нови",
    popular: "Популярни",
    oldest: "Най-стари",
    public: "Публични",
    private: "Лични",
  },
  badgeRarityLabels: {
    common: "Обикновена",
    rare: "Рядка",
    epic: "Епична",
    legendary: "Легендарна",
    limited: "Ограничена",
  },
  profileMascotAvatars: {
    cheerful: "Весел Тако",
    gamer: "Геймър Тако",
    music: "Музикален Тако",
    artist: "Артист Тако",
    idol: "Идол Тако",
    mecha: "Меха Тако",
  },
  settingsFeedbackCategories: {
    other: "Общо",
    playback: "Плейър и данмаку",
    accessibility: "Субтитри и интерфейс",
    bug: "Грешка и срив",
    feature: "Предложение за функция",
    safety: "Безопасност и поверителност",
  },
  postComposer: {
    vibes: {
      update: "Актуализация",
      sakuga: "Сакуга",
      music: "Музика",
      discussion: "Дискусия",
      bts: "Зад кулисите",
    },
    templates: {
      release: {
        label: "Съобщение за издание",
        text: "Най-новият епизод вече е тук! Коя сцена ви накара да настръхнете най-много? #newrelease #anime",
      },
      tanya: {
        label: "Попитайте феновете",
        text: "За кого гласувате за най-добър момент или персонаж тази седмица? Споделете мислите си в коментарите! #anime",
      },
      sakuga: {
        label: "Сакуга в светлината на прожекторите",
        text: "Кадър по кадър анализ на анимацията на любимата ни кулминационна сцена. Детайлите на движението са нереални! #sakuga",
      },
      bts: {
        label: "Зад кулисите",
        text: "Поглед зад кулисите на производствения процес тази седмица, преди финалния рендер! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Потвърдено",
      estimated: "Оценено",
      unsupported: "Не се поддържа",
    },
    severity: {
      critical: "Критично (блокира публикуването)",
      warning: "Предупреждение (може да се отхвърли)",
      informational: "Информационно",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "КуроТюб хоризонтално кинематографично откриване",
    clip_synth_session: "Синт и студийна аудио сесия на живо",
    clip_elephants_reel: "Меха анимация и 3D рендер рийл",
    clip_sakura_concert: "Акцент от нощния фестивал Куро Мацури",
    clip_glacier_expedition: "Документален филм за океана и арктическия полюс",
    clip_vertical_short: "Вертикален Shorts клип на КуроТюб",
    clip_moon_tycho: "HD таймлапс на лунния кратер Тихо",
    clip_fractal_cube: "60FPS симулация на фрактален куб с шейдър",
    clip_ocean_splash: "120FPS забавен кадър на океански вълни",
    clip_short_cosplay: "Тийзър с костюм на персонаж от КуроТюб",
    clip_bbb_nest: "Класическа сутрешна анимационна сцена",
    clip_kangaroo_wild: "Клип с австралийска дива природа",
  },
  studioPostingPicks: {
    pick_1: "Фестивал Куро Мацури",
    pick_2: "Студиен анимационен клип",
    pick_3: "Сакура Short в центъра",
  },
  studioShortsMode: {
    audioSakuraBeat: "Сакура вълна ло-фи",
    backdrops: {
      none: "Без фон",
      stage_sakura: "Фестивална сцена",
      stage_glacier: "Северен ледник",
      stage_aurora: "Северно сияние",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Безкрайно буфериране",
    playback_stuttering: "Заекване при възпроизвеждане",
    page_hijacking: "Отвличане на страницата",
    progress_not_working: "Лентата за напредък не работи",
    black_screen: "Черен екран",
    av_out_of_sync: "Аудио/видео извън синхрон",
    danmu_not_displayed: "Данмаку не се показва",
    poor_quality: "Лошо качество на видеото",
  },
  reportReasons: {
    spam: "Спам или подвеждащо съдържание",
    copyright: "Нарушаване на авторски права / повторно качване",
    harassment: "Език на омразата или тормоз",
    inappropriate: "Съдържание за възрастни / експлицитно насилие",
    other: "Друго",
  },
  timelineReactions: {
    hype: "Хайп",
    funny: "Забавно",
    amazed: "Удивен",
    moved: "Трогнат",
    love: "Любов",
    awesome: "Страхотно",
  },
  channelTabs: {
    home: "Начало",
    video: "Видеа",
    short: "Shorts",
    live: "На живо",
    playlist: "Плейлисти",
    posts: "Публикации",
  },
  downloadFilterTabs: {
    all: "Всички",
    anime: "Аниме",
    original: "Оригинали",
    mv: "MV и музика",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Данмаку",
      Subtitle: "Субтитри",
      "60FPS": "60FPS",
      Download: "Изтегляне",
      PiP: "PiP",
      Account: "Акаунт",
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
    recommended: "Препоръчани",
    popular: "Популярни",
    latest: "Най-нови",
    following: "Следвани",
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
    all: "Всички",
    comments: "Коментари",
    mentions: "Споменавания",
    subscriptions: "Следване",
  },
  rewardsTabs: {
    overview: "Отбелязване",
    missions: "Мисии",
    badges: "Значки",
  },
  seriesWatchlistLabels: {
    watching: "Гледам",
    plan_to_watch: "Планирам да гледам",
    completed: "Завършен",
    dropped: "Прекратен",
  },
  settingsRootSections: {
    account: "Акаунт и благополучие",
    alerts: "Известия и съобщения",
    preferences: "Предпочитания и възпроизвеждане",
    support: "Поддръжка и политики",
  },
  shopPage: {
    categories: {
      all: "Всички",
      mascot_outfit: "Костюми",
      avatar_frame: "Рамки",
      profile_theme: "Теми",
      danmaku_style: "Данмаку",
      sticker_pack: "Стикери",
      consumable: "Полезни артикули",
    },
    sortOptions: {
      featured: "Препоръчани",
      price_asc: "Ниска цена",
      price_desc: "Висока цена",
      rarity: "Топ рядкост",
    },
    mascotExpressions: {
      happy: "Щастлив",
      excited: "Въодушевен",
      angry: "Ядосан",
      sad: "Тъжен",
      love: "Любов",
      winking: "Намигване",
      surprised: "Шокиран",
      scared: "Изплашен",
      sleeping: "Сънлив",
      "thumbs-up": "Nice",
      costume: "По подразбиране",
    },
    frameBackdrops: {
      void: "Тъмно",
      ocean: "Океан",
      sakura: "Сакура",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Заекване / буфериране на видео",
    audioSync: "Аудио извън синхрон",
    blurry: "Замъглено качество на видео",
    subtitles: "Несъответстващи субтитри",
    buttons: "Бутоните не реагират",
    layout: "Проблем с оформлението на екрана",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Качено: Голям скоклив заек 4K 60fps — Анимационен филм с отворен код на Blender.",
      timeAgo: "преди 16 часа",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Качено: Тест за бързо движение 240 FPS и бенчмарк за нативни 120 FPS.",
      timeAgo: "преди 5 часа",
    },
    n3: {
      author: "За вас",
      title: "За вас",
      message: "Таймлапс на северното сияние — зелено небе на северното сияние 1080p",
      timeAgo: "преди 35 мин",
    },
    n4: {
      author: "За вас",
      title: "За вас",
      message: "Hyperbubble — Синтезатор за Коледа [Официален MV HD]",
      timeAgo: "преди 7 часа",
    },
    n5: {
      author: "Получихте 6 харесвания",
      title: "Получихте 6 харесвания",
      message: "\"Детайлите на анимацията в 60 FPS са супер ясни!\" за Голям скоклив заек 4K",
      timeAgo: "преди 2 часа",
    },
    n6: {
      author: "Система на КуроТюб",
      title: "Актуализация на КуроТюб v1.1.7",
      message: "Каталогът с видеа в 4K и 240 FPS и поддръжката на много прозорци вече са активни!",
      timeAgo: "преди 4 часа",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Отговори на вашия коментар: \"Напълно съгласна, пролетната горска сцена е зашеметяваща!\"",
      timeAgo: "преди 1 ден",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Спомена ви в коментар: \"@takokuro вижте това 240 FPS демо\"",
      timeAgo: "преди 2 дни",
    },
    welcome: {
      senderName: "Система на КуроТюб",
      title: "Добре дошли в КуроТюб!",
      message: "Вашият акаунт на създател е готов. Разгледайте функциите на профила, анализите и качете най-добрата си работа.",
    },
  },
  simulatedNotifications: {
    justNow: "Точно сега",
    uploadSintel: "Качено: Преглед на филма с отворен код на Blender Синтел 1080p!",
    mentionFractal: "Спомена ви в коментар: \"@takokuro вижте този нов фрактал в 4K 50fps!\"",
    premiereWildlife: "Започна премиера в 4K 60FPS: Документален филм за световната дива природа",
    likedSynth: "Хареса вашия коментар: \"Хипербъбъл аналоговият синт звук е невероятен\"",
  },
  relativeTime: {
    justNow: "Точно сега",
    yesterday: "Вчера",
    lastWeek: "Миналата седмица",
    lastMonth: "Миналия месец",
    today: "Днес",
    secondsAgo: "преди {count} сек",
    minutesAgo: "преди {count} мин",
    hoursAgo: "преди {count} часа",
    daysAgo: "преди {count} дни",
    weeksAgo: "преди {count} седмици",
    monthsAgo: "преди {count} месеца",
    yearsAgo: "преди {count} години",
  },
  notificationDigest: {
    forYou: "За вас",
    receivedLikes: "Получихте {count} харесвания",
    dailyDigest: "Ежедневен дайджест",
    weeklyDigest: "Седмичен дайджест",
    digestSummary: "Резюме на дайджест",
    digestSuffix: "Дайджест",
    digestCount: "{cadence} дайджест: {count} актуализации",
    updatesFromChannels: "{count} актуализации от {channels} канала ({cadence}).",
    noNewUpdates: "Няма нови актуализации за {cadence} дайджест ({period}).",
    uploadedPrefix: "Качено: ",
    mentionedPrefix: "Спомена ви в коментар: ",
    repliedPrefix: "Отговори на вашия коментар: ",
    likedPrefix: "Хареса вашия коментар: ",
    premierePrefix: "Започна премиера в 4K 60FPS: ",
    summaryUpdates: "Имате {count} актуализации в това резюме.",
  },
  eqPresets: {
    flat: "Плоско",
    anime_ost: "Аниме OST",
    anime_vocals: "Аниме вокали",
    voice: "Усилване на гласа",
    bass_boost: "Усилване на баса",
    concert: "Концерт",
    night: "Нощен режим",
  },
  shortcutActions: {
    play_pause: "Пусни / Пауза",
    seek_back: "Превърти назад",
    seek_forward: "Превърти напред",
    mute: "Заглуши аудиото",
    fullscreen: "Цял екран",
    theater: "Театрален режим",
    captions: "Надписи / Субтитри",
    danmaku: "Включи/изключи данмаку",
    pip: "Картина в картината",
    volume_up: "Увеличи звука",
    volume_down: "Намали звука",
    help: "Клавишни комбинации",
  },
  helpCategories: {
    All: "Всички",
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
    adminBio: "Официален администратор на платформата КуроТюб. Надзирава безопасността и стабилността на общността.",
    creatorBio: "Официален канал на създател в КуроТюб. Издава качествено съдържание всяка събота!",
    modBio: "Модератор на общността на КуроТюб.",
    viewerBio: "Запален аниме фен и верен зрител на КуроТюб.",
  },
  demoSeed: {
    deletingProgress: "Премахване на демо документи в {collection}...",
    deletingMediaProgress: "Почистване на медийни файлове в Storage /demo/...",
    deletingDone: "Готово! Премахнати {deletedDocs} документа и {deletedFiles} /demo/ файла.",
    chapterIntro: "Откриване и въведение",
    chapterMain: "Основна сцена",
    chapterOutro: "Резюме и финал",
    danmakuSmooth: "Нативният {quality} • {fps} FPS поток е копринено гладък!",
    danmakuSync: "Аудиото и картината са перфектно синхронизирани!",
    pinnedComment: "Официален отворено лицензиран {quality} ({fps} FPS) поток — възпроизвежда се гладко веднага!",
    demoGenerationAborted: "Генерирането на демо данни беше отменено.",
    preparingUsers: "Подготовка на демо зрителски акаунт {index}/{total}: {name}",
    preparingChannels: "Подготовка на демо канал {index}/{total}: {name}",
    preparingVideos: "Подготовка на видео {index}/{total}: {title}...",
    preparingShorts: "Подготовка на Short {index}/{total}: {title}...",
    preparingBanners: "Подготовка на представени банери и демо плейлист...",
    fillDone: "Готово! {videos} 16:9 видеа с отворен код и {shorts} Shorts са готови за гледане.",
    playlistTitle: "Колекция от видеа без авторски права: 4K 60fps, 240fps и анимация",
    playlistDesc: "Куриран плейлист с отворено лицензирани Blender 4K филми, 240 FPS бенчмаркове за движение, CC-BY MV-та и природни изследвания.",
    banners: {
      b1Title: "Голям скоклив заек 4K 60fps — CC-BY отворен филм",
      b1Subtitle: "Гледайте 3D анимация на Blender Foundation в Ultra HD 4K 60 FPS или пестящо данни 360p.",
      b2Title: "Музикална зона: Hyperbubble синт MV и CC-BY изпълнения",
      b2Subtitle: "Насладете се на официални музикални видеа с аналогов синтезатор под Creative Commons с ясен звук.",
      b3Title: "Лаборатория за движение 240 FPS и световни пейзажи в 4K",
      b3Subtitle: "Тествайте плейъра с нативни 240 FPS потоци, 4K 50 FPS фрактали и пълна HD полярна светлина.",
    },
  },
  demoVtt: {
    welcome: "Добре дошли в КуроТюб: {title}",
    opening: "Откриваща последователност с ясна визуална рамка и балансирано аудио.",
    mainScene: "Представяне на основната сцена, синхронизирана точно с възпроизвеждането.",
    motionClarity: "Забележете яснотата на движението, цветовата градация и плавните преходи между сцени.",
    adaptivePlayback: "Адаптивното възпроизвеждане държи субтитрите плътно подравнени с всеки времеви печат.",
    switchTracks: "Превключвайте между демо писти или AI преводи по всяко време от менюто за субтитри.",
    closing: "Приближаване към заключителния сегмент и акцентите в резюмето.",
    thanks: "Благодарим ви, че гледахте {title} в КуроТюб.",
  },
  stage11Seed: {
    serAzureSynopsis: "Експедиция на киберпънк океански изследовател през потънали руини на кули, за да възстанови изгубени фрагменти от световната памет.",
    serSakuraSynopsis: "Музикален аниме сериал за дует от производители на електронен синт, смесващи традиционни мелодии със съвременни бийтове.",
    ssnAzure1Synopsis: "Началото на спускането в първата безденна зона.",
    ssnAzure2Synopsis: "Сблъсък в ядрото на кулата на 8 000 метра дълбочина.",
    epAz101Title: "Портата на синия океан",
    epAz101Synopsis: "Куро отпечатва първата океанска кула и открива мистериозен вокален сигнал.",
    epAz102Title: "Ехо в стъкления коридор",
    epAz102Synopsis: "Първа среща с пазителя на подводния коридор.",
    epAz201Title: "Събуждане на неоновия реактор",
    epAz201Synopsis: "Влизане във втория сезон с нова навигационна система и двойни предизвикателства.",
    epSk101Title: "Първа нота в Шибуя",
    epSk101Synopsis: "Дебютно изпълнение на сцена на покрива в здрач.",
    relAzEp3Title: "Симфония на дълбокото течение",
    relSkEp2Title: "Пролетен нощен резонанс",
    relAzEp4Title: "Светлина в края на падината",
    reqJaNote: "Нужни са пълни японски субтитри с тайминг на откриващия диалог.",
    reqIdNote: "Индонезийски дублаж на глас за разказа на легендата в епизод 2.",
    ievDecisionTitle: "Кръстопът на лазурната кула",
    ievDecisionPrompt: "Изберете маршрут за гмуркане за следващата сцена:",
    ievChoiceCorridor: "Влезте в стъкления коридор (0:14)",
    ievChoiceReactor: "Гмурнете се в неоновия реактор (0:02)",
    ievQuizTitle: "Викторина за океански легенди",
    ievQuizPrompt: "Какъв е основният източник на енергия в дълбоката лазурна кула?",
    ievQuizExplanation: "Синьото резонансно ядро поддържа стабилността на дълбоководното налягане.",
    ievQuizChoiceA: "Синьо резонансно ядро",
    ievQuizChoiceB: "Червен вулканичен кристал",
    ievQuizChoiceC: "Южна облачна турбина",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Зад кулисите на епизод 02 \"Пътешествие под звездна светлина\": оцветяването на залезното небе и неоновото светлинно осветление вече влязоха във финално композиране. Благодарим ви всички за търпението!",
      createdAt: "преди 2 ч",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Светлинните градиенти изглеждат толкова живи! Нямам търпение за изданието.",
          time: "преди 1 ч",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Ще има ли и анализ зад кулисите от екипа за композиране?",
          time: "преди 42 мин",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Помогнете ни да изберем специалното за края на месеца в КуроТюб! Печелившата опция ще влезе директно в производство със студийния екип следващата седмица.",
      createdAt: "преди 1 ден",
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
          text: "Гласувах за Акустичен ремикс MV! Слушах оригинала на повторение.",
          time: "преди 18 ч",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Архивът с фонова музика и откриваща тема за \"Нео Токио сън\" вече е наличен в майсторско аудио качество директно в плейлистите на канала.",
      createdAt: "преди 4 дни",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Бас мастеринга и атмосферните падовете звучат кристално ясно на слушалки.",
          time: "преди 3 дни",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Преминахме 1 000 последователи заедно с общността! Всеки коментар, обратна връзка и проява на подкрепа захранват нашата ангажираност към качеството на независимата анимация.",
      createdAt: "преди 1 седм",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Поздравления за постижението! Продължавайте да творите за анимационната общност.",
          time: "преди 5 дни",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Подготвяме поддръжка на многоезични субтитри за архива ни с класически епизоди. Споделете по-долу всякакви заявки за езици или поправки на речник, които искате да добавим.",
      createdAt: "преди 2 седм",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Двуредовите индонезийски и японски субтитри биха били супер полезни за учене!",
          time: "преди 1 седм",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Неделя", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Нед", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Януари",
      "Февруари",
      "Март",
      "Април",
      "Май",
      "Юни",
      "Юли",
      "Август",
      "Септември",
      "Октомври",
      "Ноември",
      "Декември",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ехехехе~ това гъделичка! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Куро те обича! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Благодаря, че ме погали! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Щастлив! (≧▽≦)♡",
      sad: "Тъжен... (╥﹏╥)",
      scared: "Изплашен! (⊙д⊙)",
      angry: "Заядлив! (ง •̀_•́)ง",
      jealous: "Ревнив! (¬_¬')",
      love: "Пълен с любов! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Супер развълнуван! ヽ(>∀<☆)ノ",
      winking: "Намигващ! (｡•̀ᴗ-)✧",
      thinking: "Размишлява за аниме... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Без ефект", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Добре дошъл, {username}",
  videosAvailable: "{count} видеа налични",
  downloadedFile: "Изтеглен {fileName}",
  externalLinkWarning: "Напускате {brand} за сайт на трета страна. Уверете се, че имате доверие на този домейн, преди да въведете лична информация или пароли.",
  channelNoVideosInCategory: "Не са намерени видеа в \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Гледано преди {yearsAgo} година",
  memoriesWatchedYearsAgoOther: "{channelName} • Гледано преди {yearsAgo} години",
  memoriesYearsAgoGroupOne: "Преди {yearsAgo} година ({year})",
  memoriesYearsAgoGroupOther: "Преди {yearsAgo} години ({year})",
  memoriesYearsAgoHeaderOne: "Преди {yearsAgo} година • {year}",
  memoriesYearsAgoHeaderOther: "Преди {yearsAgo} години • {year}",
  memoriesItemCountOne: "{count} спомен",
  memoriesItemCountOther: "{count} спомени",
  wantTo: "Искате ли да {resolvedAction}?",
  stepOf3AccountPersonalization: "Стъпка {step} от 3: Персонализация на акаунта",
  copiedToClipboard: "{label} копирано в клипборда",
  views: "{formattedViews} гледания",
  followers: "{formattedSubs} последователи",
  posts: "Публикации на {channelTitle}",
  postsBy: "Публикации от {channelTitle}",
  voted: "Гласувано: {label}",
  inviteCodeCopied: "Код за покана {inviteCode} копиран!",
  approved: "{displayName} одобрен.",
  roleChangedTo: "Ролята е променена на {nextRole}.",
  feedUrlCopied: "{format} линк към емисия копиран",
  xmlFileDownloaded: "{format} XML файл изтеглен",
  subscribeRssOrAtomFor: "Абонирайте се за RSS или Atom за {targetTitle}",
  rssAtomFeed: "RSS и Atom емисия {targetTitle}",
  totalPublicItems: "Общо публични елементи: {totalItems}",
  xmlPreview: "XML преглед ({format})",
  downloadXml: "Изтегли .{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML импорт: +{subscribedCount} последвани, {duplicateCount} дублирани, {failedCount} неуспешни",
  xxeAntiSsrfValidationActiveMax: "Валидацията XXE и анти-SSRF е активна • Макс {value1} очертания на импорт",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} допълнителни очертания надхвърлиха лимита от {maxLimit} и бяха пропуснати.",
  confirmImportChannels: "Потвърди импорт ({readyCount} канала)",
  importResultSucceededDuplicateFailed: "Резултат от импорт: {subscribedCount} успешни • {duplicateCount} дублирани • {failedCount} неуспешни",
  retryFailedItems: "Опитай отново {retryableFailedItemsCount} неуспешни елемента",
  guides: "{helpTopicsCount} ръководства",
  searchFromHelpGuidesEG: "Търсене сред {helpTopicsCount} помощни ръководства (напр. 4K, субтитри, акаунт, изтегляне)...",
  tryChangingYourSearchKeywordOr: "Опитайте да промените ключовата дума за търсене или изберете друга категория от {helpTopicsCount} налични теми.",
  showAll: "Покажи всички ({helpTopicsCount})",
  steps: "{stepsCount} стъпки",
  loadMoreRemaining: "Зареди още ({visibleCount} оставащи)",
  kidsProfileCreated: "Детски профил \"{kidsName}\" създаден!",
  uploading: "Качване {bannerProgress}%",
  links: "{linksCount} линка",
  swappedWith: "Разменено \"{keyName}\" с \"{conflictLabel}\".",
  shortcutUpdatedTo: "Комбинацията е актуализирана на \"{keyName}\"",
  lowContrast1451: "Нисък контраст ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Оценка за сигурност: {score}/100",
  activeSessions: "Активни сесии ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Можете да промените псевдонима си отново след {cooldownDaysLeft} ден(а).",
  cooldownNoteD: "Бележка за изчакване: {cooldownDaysLeft}д",
  saveDateOfBirthAs: "Запази датата на раждане като \"{value1}\"?",
  avgMinDaily: "Средно {avgMinutes} мин дневно",
  everyMin: "На всеки {breakIntervalMinutes} мин",
  getAllYourNotificationsAsA: "Получавайте всичките си известия като ежедневен дайджест в {value1}. Докоснете, за да персонализирате времето на доставка.",
  silenceNotificationsDuringTapToCustomize: "Заглушете известията по време на {value1} – {value2}. Докоснете, за да персонализирате времето.",
  currentBrowserPermission: "Текущо разрешение на браузъра: {notifPerm}",
  browserNotificationPermission: "Разрешение на браузъра за известия: {res}",
  cleared: "Изчистено {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Това изчиства временните миниатюри, кеша за търсене и кеша по време на изпълнение (~{value1}). Запазените ви офлайн изтегляния и входът в акаунта остават непокътнати.",
  effectiveCapP: "Ефективен лимит: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Премахване на {count} изтеглени видеа ({value2}) от това устройство? Онлайн отметките и плейлистите остават непокътнати.",
  feedbackReceivedRefThankYouFor: "Обратната връзка е получена (Реф: {feedbackSubmittedRef}). Благодарим ви, че помагате за подобряването на КуроТюб!",
  updated: "Актуализирано {name}",
  muted: "{authorName} заглушен.",
  blocked: "{authorName} блокиран.",
  postIn: "Публикувай в {circleName}",
  imageAttachments9: "Прикачване на изображения ({totalImages}/9)",
  pollOptions5: "Опции за анкета ({pollOptionsCount}/5)",
  option: "Опция {value1}",
  attachScene: "Прикачи сцена {value1}",
  scene: "Сцена {value1}",
  startAt: "Започни от {formattedTs}",
  experimentStatusUpdated: "Статусът на експеримента е актуализиран ({action}).",
  passedWithNoCriticalIssuesWarning: "Премина без критични проблеми ({warning} предупреждение(я))",
  aspectResolutionContrastHeuristicsOverlapCps: "Евристики за съотношение/резолюция/контраст + припокриване и лимит от {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Приносът \"{label}\" е одобрен и добавен като официална писта! (+50 EXP за {contributorName})",
  xRayCardApprovedPublished: "X-Ray картата \"{title}\" е одобрена и публикувана.",
  editDetails: "Редактирай детайли {title}",
  play: "Пусни {title}",
  searchLanguagesEnglishIndonesian: "Търсене на {WORLD_LANGUAGESCount}+ езика (английски, индонезийски, 日本語, العربية...)",
  close: "Затвори {title}",
  videos: "{value1} видеа",
  originalVideoLanguageLanguages: "Оригинален език на видеото ({WORLD_LANGUAGESCount}+ езика)",
  lyrics: "Текст ({value1})",
  dubbing: "{value1} дублаж",
  version: "{value1} версия",
  supports1UpToGlobalLanguages: "Поддържа >1 до {WORLD_LANGUAGESCount}+ глобални езика",
  lyrics_2: "Текст ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ езика",
  captionValidationCuesMaxChSec: "Валидация на субтитри: {cuesCount} реплики • Макс {maxCps} зн/сек",
  orAutoGenerateAiSubtitlesIn: "Или автоматично генерирай AI субтитри на някой от {WORLD_LANGUAGESCount}+ езика:",
  generateAiSubtitles: "Генерирай AI субтитри ({value1})",
  lines: "{linesCount} реда",
  previewS: "Преглед @ {value1}сек",
  tipUploadRepeatedlyToAddUp: "Съвет: Качвайте многократно, за да добавите до {WORLD_LANGUAGESCount}+ езика, или изберете няколко файла наведнъж (суфикси като ",
  tipAddVideoVersionsInUp: "Съвет: Добавете видео версии на до {WORLD_LANGUAGESCount}+ езика или качете няколко файла наведнъж.",
  attachedTracks: "Прикачени писти ({tracksCount})",
  deleteTrack: "Изтрий писта {label}",
  uploadThumbnailsForUpToViewer: "Качете миниатюри за до {WORLD_LANGUAGESCount}+ езика на зрителите (по избор)",
  uploadYourOwnCustomThumbnailImages: "Качете ваши собствени миниатюри на език (до {WORLD_LANGUAGESCount}+ глобални езика). Миниатюрите в емисията и плейъра автоматично съответстват на езика на приложението или устройството на зрителя.",
  addLanguageThumbnailAttached: "Добави езикова миниатюра ({entriesCount} прикачени)",
  replaceThumbnailImage: "Замени миниатюрата ({selectedLang})",
  thumbnailTranslations: "Преводи на миниатюри ({entriesCount})",
  replaceImage: "Замени изображението {langCode}",
  deleteThumbnailTranslation: "Изтрий превода на миниатюрата {langCode}",
  noActiveWebhookIsSubscribedTo: "Няма активен уебхуук, абониран за {eventType}.",
  webhookSDelivered: "{delivered} уебхуук(а) доставени.",
  uploading_2: "Качване {value1}%...",
  isLiveNow: "{hostName} е на живо сега!",
  visibilityUpdatedForVideos: "Видимостта е актуализирана за {selectedIdsCount} видеа",
  zoneUpdatedForVideos: "Зоната е актуализирана за {selectedIdsCount} видеа",
  videosDeleted: "{selectedIdsCount} видеа изтрити",
  select: "Избери {title}",
  deleteText: "Изтрий {title}",
  commentsOnYourVideos: "Коментари за вашите видеа ({commentsCount})",
  danmakuOnYourVideos: "Данмаку за вашите видеа ({danmakuListCount})",
  yourPlaylists: "Твоите плейлисти ({playlistsCount})",
  deletePlaylist: "Изтрий плейлист {title}",
  communityPosts: "Публикации от общността ({postsCount})",
  seriesCreated: "Поредицата \"{title}\" е създадена!",
  seasonAdded: "Сезон {nextNum} е добавен!",
  seasonTitle: "Заглавие на сезон {value1}",
  remixFrom: "Ремикс от {value1}{title}{value3}",
  audioSpeedX: "Аудио: {selectedAudioTitle} ({artist}) • Скорост {speedMultiplier}x",
  remixOf: "Ремикс на {title}",
  shortsDurationSeconds15To180: "Продължителност на Shorts {durationLimitSec} секунди (15 до 180 секунди)",
  uploadIsReadyToEditDetails: "Качването \"{title}\" е готово за редактиране на детайли",
  uploadSPausedTapResumeTo: "{interruptedCount} качване(а) са на пауза. Натисни „Продължи“, за да продължиш запазените части.",
  languageThumbnailReadyToSave: "Езикова миниатюра ({langCode}) е готова за запазване",
  languageThumbnailsReadyToSave: "{addedCount} езикови миниатюри са готови за запазване",
  thumbnailTranslationRemoved: "Преводът на миниатюрата ({langCode}) е премахнат",
  playlistCreated: "Плейлистът \"{title}\" е създаден",
  trackAdded: "{type} песен \"{label}\" е добавена",
  lyricsTrackSaved: "Текстова песен \"{label}\" е запазена!",
  audioDescription: "Аудио описание {langDisplay}",
  signLanguage: "Жестов език {langDisplay}",
  multiLanguageTracksAdded: "Добавени са {createdListCount} многоезични {type} песни",
  aiSubtitlesGenerated: "AI субтитри ({label}) са генерирани",
  more: "{value1} (+{value2} още)",
  tags: "Етикети ({parsedTagCount})",
  mentioning: "Споменаване на {value1}",
  sponsoredBy: "Спонсорирано от {paidPromotionBrand}",
  multiLanguage: "Многоезично ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} субтитри ({value2})",
  tracks: "{audioTracksListCount} песни ({value2})",
  videos_2: "{videoTracksListCount} видеа ({value2})",
  languages_2: "{localizedLangCodesCount} езика ({value2})",
  chapters: "{chaptersCount} глави • {title}",
  cardsEndScreens: "{videoCardsCount} карти • {endScreensCount} крайни екрана",
  criticalIssuesBlockingPublish: "{criticalCount} критични проблема блокират публикуването",
  warnings: "{warningCount} предупреждения {value2}",
  cardPublishedToXRay: "Картата \"{title}\" е публикувана в X-Ray!",
  endSecondsMaxS: "Край (секунди, макс. {value1}с)",
  activeChapters: "Активни глави ({mergedChaptersCount})",
  communitySuggestions: "Предложения от общността ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Плейлистът \"{title}\" е създаден и видеото е запазено!",
  scanWithAPhoneCameraTo: "Сканирай с камерата на телефона, за да отвориш видеото директно{value1}.",
  sendReaction: "Изпрати реакция {label}",
  capacityParticipantsMinToTalk: "Капацитет {previewCount}/{VOICE_ROOM_MAX_PEERS} участници (мин. {VOICE_ROOM_MIN_PEERS} за разговор)",
  microphone: "Микрофон {value1}",
  waitingForOtherParticipantsToJoin: "Изчакване на други участници (мин. {VOICE_ROOM_MIN_PEERS} участници за активен разговор).",
  doneDemoVideosShortsCreated: "Готово! Създадени са {createdVideos} демо видеа и {createdShorts} Shorts.",
  demoDocsFilesDeleted: "{deletedDocs} демо документа и {deletedFiles} файла са изтрити.",
  feedbackStatusUpdatedTo: "Статусът на отзива е обновен на \"{nextStatus}\".",
  videoPublished: "Видеото \"{title}\" е публикувано!",
  olderDemoVideosDetectedPress: "{demoStatus} по-стари демо видеа са открити. Натисни ",
  filterShopItems: "Филтрирай {gShopItemsCount} артикула от магазина...",
  unfollowed: "Отписа се от {channelTitleText}",
  following: "Следваш {channelTitleText}",
  playing: "Възпроизвежда се: {title}",
  playingShort: "Възпроизвежда се Short: {title}",
  videoDownloadedPToOfflineLibrary: "Видеото е изтеглено ({effectivePx}p) в офлайн библиотеката!",
  membersOwner: "{membersCount} членове • #{topicTag} • Собственик: {ownerName}",
  shareAPostIn: "Сподели публикация в {name}...",
  writeAMessageSlowModeS: "Напиши съобщение (бавен режим {slowModeSec}с)...",
  roomCreated: "Стая #{name} е създадена!",
  circleCreated: "Кръгът \"{name}\" е създаден!",
  membersPosts: "{membersCount} членове • {postsCount} публикации • #{topicTag}",
  likeClip: "Харесай клип {title}",
  shareClip: "Сподели клип {title}",
  deleteClip: "Изтрий клип {title}",
  removedFromOfflineStorage: "\"{title}\" е премахнато от офлайн хранилището",
  playingAllOfflineVideosVideos: "Възпроизвеждат се всички офлайн видеа ({filteredVideosCount} видеа)",
  offlineSuggestionsMatchingYourQualityPreference: "Офлайн предложения, отговарящи на предпочитаното от теб качество ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Всички {videosCount} офлайн видеа ({totalUsedFormatted}) ще бъдат премахнати от локалното хранилище на това устройство.",
  noTopicsMatchedTryAnotherKeyword: "Няма теми, съвпадащи с \"{searchQuery}\". Опитай с друга ключова дума, разгледай всички ръководства или използвай формата за контакт по-долу.",
  browseAllTopics: "Разгледай всички теми ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Разгледай всички {helpTopicsCount} ръководства за помощ на Черна Тръба",
  exploreFullscreenDirectoryWithCategoryFilters: "Разгледай директорията на цял екран с {helpCategoriesCount} филтъра по категории и мигновено търсене",
  reportSavedRefThankYou: "Докладът е запазен (Реф.: {submittedTicketRef}). Благодаря ти!",
  guideSteps: "{stepsCount} стъпки в ръководството",
  step: "Стъпка {step}: {title}",
  relatedTopicsIn: "Свързани теми в {value1}",
  noNonDemoActivityHistoryYet: "Все още няма недемо история на активност през {year}. Гледай оригинални качени видеа, създавай клипове или запазвай бележки, за да попълниш автоматично своя KuroWrapped.",
  versionUpdated: "Версия {value1} · Обновена {value2}",
  memoriesFromPastYearS: "{totalItems} спомена от {groupsCount} изминала(и) година(и)",
  noMemoriesForYet: "Все още няма спомени за {monthDayLabel}",
  noMemoriesInThisCategoryFor: "Няма спомени в тази категория за {monthDayLabel}.",
  memoryCardPreview: "Преглед на карта със спомени {year}",
  blocked_2: "{name} е блокиран.",
  notificationsFromMuted: "Известията от \"{author}\" са заглушени",
  channelRuleForUpdated: "Правилото на канала за {author} е обновено.",
  noNotificationsFoundFor: "Няма намерени известия за \"{searchKeyword}\".",
  muteNotifications: "Заглуши известията от {author}",
  hiddenVideos: "Скрити видеа ({vaultVideoIdsCount})",
  hiddenPlaylists: "Скрити плейлисти ({vaultPlaylistIdsCount})",
  backTo: "Назад към {backLabel}",
  duetFrom: "Дует от {originalChannelName}",
  comments: "Коментари ({commentsCount})",
  maximumSourceResolution: "Максимална изходна резолюция ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Избери видео за {label}",
  pause: "Пауза {label}",
  unmute: "Включи звука {label}",
  speed: "Скорост {label}",
  mascotAnimation: "Анимация на талисман {value1}",
  expressionSelected: "Избрано изражение: {expr}",
  postsDiscussingThisTopic: "{postsCount} публикации обсъждат тази тема",
  noPostsYetFor: "Все още няма публикации за #{cleanTag}",
  beTheFirstToStartA: "Бъди първият, който ще започне дискусия с #{cleanTag}.",
  limitM: "Лимит {dailyLimitMinutes}мин",
  dailyLimitOfMinutesReachedToday: "Дневният лимит от {dailyLimitMinutes} минути е достигнат днес. Помисли за кратка почивка.",
  gentleReminderAfterExceedingDailyDuration: "Нежно напомняне след надвишаване на дневната продължителност ({dailyLimitMinutes} мин)",
  kuroBreakReminderMin: "Напомняне за почивка от Черен ({breakIntervalMinutes} мин)",
  switchedTo: "Превключи на @{username} ({role})",
  role: "Роля @{username} -> {newRole}",
  deleteDocument: "Да се изтрие документ {path}?",
  collectionIsEmpty: "Колекцията \"{activeCollection}\" е празна.",
  inbox: "Входяща кутия ({emailsCount})",
  invalidTimestampOnLine: "Невалиден времеви печат на ред \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} реда надвишават прага на скорост на четене от {maxCpsThreshold} символа/сек (макс. {maxCps} символа/сек).",
  aRequestForThisVideoAlready: "Заявка {type} ({cleanLang}) за това видео вече съществува на таблото.",
  thisRequestIsCurrentlyBeingWorked: "Тази заявка в момента се обработва от {value1}.",
  requestTimedOutAfterMs: "Заявката изтече след {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Достигнат е лимитът на опити ({maxAttempts}/{maxAttempts2}) — доставката е преместена в статус „Dead Letter“.",
  requiresAtLeastLevelToUnlock: "Изисква поне ниво {minLevel}, за да отключиш този артикул.",
  accountTemporarilyLockedDueToToo: "Акаунтът е временно заключен поради твърде много неуспешни опити. Моля, опитай отново след {remainingMinutes} минути.",
  tooManyFailedAttemptsAccountLocked: "Твърде много неуспешни опити. Акаунтът е заключен за {LOCKOUT_MINUTES} минути.",
  incorrectPasswordRemainingAttempts: "Грешна парола. Остават опити: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Потребителското име @{username} вече е заето. Моля, избери друго потребителско име.",
  emailIsAlreadyRegisteredPleaseSign: "Имейлът {email} вече е регистриран. Моля, влез или използвай друг имейл.",
  usernameIsAlreadyTaken: "Потребителското име @{cleanUsername} вече е заето.",
  securityPolicyAccessDeniedOn: "[Политика за сигурност] Достъпът е отказан на {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Размерът на документа ({value1} KB) надвишава лимита от {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "Ролята '{currentRole}' няма разрешение за действие '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP проверката е временно заключена ({mins} мин). Използвай ключ за достъп или код за възстановяване.",
  kurotubeReleaseScheduleForEpisode: "График за публикуване в Черна Тръба за {seriesTitle}, епизод {episodeNumber}",
  repostedSPost: "Сподели отново публикацията на @{authorName}",
  officialCommunityForFans: "Официална общност за феновете на {cleanName}.",
  youAreMutedInThisCircle: "Заглушен си в този кръг ({mins} мин остават).",
  messageContainsABlockedWordIn: "Съобщението съдържа блокирана дума в този кръг ({value1}).",
  slowModeEnabledSWaitS: "Бавният режим е включен ({slowModeSec}с). Изчакай още {waitSec}с.",
  yourAppealWasApproved: "Обжалването ти е одобрено ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Акаунтът ти в момента е спрян ({value1}). Подай обжалване в раздела „Обжалвания“.",
  pleaseSelectAValidFile: "Моля, избери валиден {value1} файл.",
  invalidTimezone: "Невалидна часова зона: {timezone}",
  uploadedBy: "{cleanTitle} — Качено от {title}.",
  commentExceedsTheLevelCharacterLimit: "Коментарът надвишава лимита за символи за ниво {realLevel} ({cleanCount}/{maxChars} символа). Повиши нивото си на EXP за по-дълги коментари.",
  multiPartSeriesParts: "Многочастна поредица ({partDocsCount} части)",
  endTimeSExceedsVideoDuration: "Крайното време ({value1}с) надвишава продължителността на видеото ({value2}с).",
  timeRangeOverlapsWithOtherCard: "Времевият диапазон се припокрива с {overlappingCount} друга(и) карта(и) ({value2}).",
  viewAllDetails: "Виж всички {totalCount} детайла",
  playingAllVideos: "Възпроизвеждат се всички ({displayedVideosCount} видеа)",
  videoDownloadedPToOfflineCollection: "Видеото е изтеглено ({effectivePx}p) в офлайн колекцията!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} ч",
  mAgo: "преди {mins}мин",
  hAgo: "преди {hrs}ч",
  dAgo: "преди {days}д",
  wAgo: "преди {weeks}седм",
  moAgo: "преди {months}мес",
  helloEveryoneWelcomeToTheOfficial: "Здравейте всички! Добре дошли в официалното пространство на общността на {channelTitle}. Споделете идеите си за епизоди или любимите си теми тук!",
  seekS: "Превъртане -/+ {doubleTapSeekSeconds}с",
  unlocked: "{unlockedCount}/{achievementsCount} отключени",
  all: "Всички ({achievementsCount})",
  unlocked_2: "Отключени ({unlockedCount})",
  unlockedOn: "Отключено на {unlockedDateText}",
  pinToProfileShowcase3: "Закачи към витрината на профила ({showcasedIdsCount}/3)",
  day: "ДЕН {day}",
  d: "Д{day}",
  claimDayReward: "Вземи наградата за ден {activeDayNumber}",
  lvDanmaku: "Ниво {level} Данмаку!",
  previewColor: "Преглед на цвят {hex}",
  missions: "{filteredMissionsCount} мисии",
  switchedTo_2: "Превключи на {displayName}!",
  switchedToProfile: "Превключи на профил: {value1}",
  profilesInThisAccount: "Профили в този акаунт ({displayName})",
  kuroRecommends: "Черен препоръчва: \"{title}\"!",
  kuroMood: "Настроение на Черен: {next}",
  activeWatchSessionM: "Активна сесия за гледане: {value1}мин",
  pet: "Домашен любимец ({petCount})",
  levelExp: "Ниво {level} EXP",
  enterPinForToUnlock: "Въведи PIN за {displayName}, за да отключиш",
  sLoopReadyToSave: "{durationSec}с цикъл ({extension}) е готов за запазване!",
  sMax5s: "{loopDuration}с (макс. 5с)",
  recordingLoop: "Записване на цикъл... {value1}%",
  recordSLoop: "Запиши цикъл от {loopDuration}с",
  save: "Запази {extension}",
  sClipIsReadyToShare: "Клип от {spanSec}с ({value2} - {value3}) е готов за споделяне!",
  imageAttached: "{extBadge} изображение е прикачено",
  revealAll: "Покажи всички ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Планирани времеви капсули ({timeCapsulesCount})",
  totalReplies: "Общо {totalReplyCount} отговора",
  contributionSubmittedForCreatorReview: "{trackType} принос ({language}) е изпратен за преглед от създателя!",
  votedFor: "Гласува за \"{title}\"",
  playReel: "Пусни Reel ({playableClipsCount})",
  clipByLikes: "Клип от {creatorName} • {value2} харесвания",
  step_2: "Стъпка {value1}",
  switchedToInstrumentalTrack: "Превключи на инструментална песен: {label}",
  totalEpisodes: "Общо {episodesCount} епизода",
  bookmarkLabelAt: "Етикет на отметка при {value1}",
  selectColor: "Избери цвят {hex}",
  writeMarkdownNoteAtBoldCode: "Напиши Markdown бележка при {value1}... (**удебелен**, `код`, - списък)",
  qrCodeFor: "QR код за {title}",
  by: "от {creatorName}",
  showingInfoAt: "Показване на информация при {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} информационни карти в това видео",
  all_2: "Всички ({publishedCardsCount})",
  kFollowers: "{value1}K последователи",
  resume: "Продължи {resumeLabel}",
  watched: "{progressPct}% гледано",
  importCompletePlaylistsChannels: "Импортът е завършен: +{importedPlaylists} плейлисти, +{res} канала",
  playlistCreated_2: "Плейлистът \"{clean}\" е създаден!",
  releases: "{dayItemsCount} издания • {value2}",
  noScheduledEpisodesFor: "Няма планирани епизоди за {value1}.",
  frameOwnedBonusCoins: " (Притежавана рамка: +{value1} бонус монети)",
  dayCheckInCoinsExp: "Отбелязване за ден {streakDays}! +{rewardCoins} монети, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Мисията е изпълнена! +{rewardCoins} монети и +{rewardExp} EXP",
  showcaseUpdated3: "Витрината е обновена ({nextCount}/3)",
  searchResults: "Резултати от търсенето: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "Намерени са {totalCount} резултата (в заглавие, описание, етикети и име на канала)",
  rated10: "Оценка {score}/10!",
  watchEp: "Гледай еп. {episodeNumber}",
  yourCurrentRating10: "Твоята текуща оценка: {score}/10",
  purchasedWithVirtualCoins: "Закупено е \"{name}\" с виртуални монети!",
  activated: "Активирано е \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Колекция: {size} / {all} артикула",
  streakShieldXArmed: "Щит за серия: {freezeReserveCount}x въоръжен",
  activeX: "Активен x{consumableQty}",
  armedX: "Въоръжен x{consumableQty}",
  buyMoreX: "Купи още ({consumableQty}x)",
  loadMoreRemaining_2: "Зареди още ({displayedItemsCount} остават)",
  sentStickerX: "Изпратен е стикер \"{selectedLabel}\" ({value2}x)",
  ownedX: "Притежавани: {itemQty}x",
  active: "Активен ({badgeTag})",
  useX: "Използвай ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Гледал си {value1} минути Shorts днес (лимит: {tmSettings} мин).",
  mobileDataActiveCappedAtP: "Мобилните данни са активни · Ограничено до {maxResolutionPx}p",
  intervalDEf: "Интервал {value1}д • EF {value2}",
  mViews: "{val}M гледания",
  kViews: "{val}K гледания",
  views_2: "{n} гледания",
  following_2: "Следваш {title}!",
  unfollowed_2: "Отписа се от {title}",
  manage: "Управлявай {title}",
  dailyLimitOfMinReachedMin: "Дневният лимит от {dailyLimitMinutes} мин е достигнат ({todayMinutes} мин днес). Помисли за кратка почивка.",
  playbackPreferencesRememberedFor: "Предпочитанията за възпроизвеждане са запомнени за {channelName}",
  remotePlaybackReadyTapBelowTo: "Дистанционното възпроизвеждане е готово ({value1}). Докосни по-долу, за да избереш целеви екран.",
  savedOffline: "Запазено офлайн ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} спойлер данмаку са скрити • Покажи",
  fastReadCps: "Бързо четене • {cueCps} символа/сек",
  skipped: "Пропуснато {label}",
  resumedFrom: "Продължено от {value1}",
  sleepTimerSetForMin: "Таймерът за сън е зададен за {val} мин",
  kuroAudioFxProfileSavedWeb: "Черен Audio FX: {preset} (профилът е запазен; Web Audio EQ е активен при локални потоци)",
  kuroAudioFx: "Черен Audio FX: {preset}",
  subtitles_2: "Субтитри: {value1}",
  aiSubtitles: "AI субтитри: {code}",
  pathMap: "Карта на пътя ({stepsCount})",
  sendDanmuAt: "Изпрати данму при {value1}...",
  blocked_3: "{authorName} е блокиран",
  muted_2: "{authorName} е заглушен",
  clippedByFromOriginalVideo: "изрязано от {creatorName} от оригиналното видео",
  following_3: "Следваш {title}",
  streamingOverCellularPEnableData: "Стрийминг през мобилна мрежа ({maxResolutionPx}p). Включи „Спестяване на данни“ в Настройки, за да пестиш мобилни данни.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} съобщения са задържани за преглед от модератор (S10-01).",
  by_2: "от {contributorName}",
  reportTrack: "Докладвай песен {label}",
  allZones: "Всички зони ({ZONESCount})",
  topZone: "Топ зона {nameEn}",
  zone: "Зона {nameEn}",
  seriesInZone: "Поредици в зона {nameEn}",
  circlesInZone: "Кръгове в зона {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Двустепенната проверка премина. Добре дошъл отново, {displayName}!",
  signedInWithGoogleAs: "Влезе с Google като {displayName}!",
  welcomeBackToKurotube: "Добре дошъл отново в Черна Тръба, {displayName}!",
  clipYouMadeFrom: "Клип, който направи от {videoTitle}",
  favoriteClipFrom: "Любим клип от {videoTitle}",
  badgeExp: "Значка +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Общо {itemsCount} спомена, запазени в Черна Тръба",
  invalidIanaTimeZoneValidExample: "Невалидна IANA часова зона: \"{nextTz}\". Валиден пример: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} от {author}",
  noNewUpdatesForDigest: "Няма нови обновления за дайджест {value1} ({periodKey}).",
  updatesFromChannels: "{entriesCount} обновления от {size} канала ({value3}).",
  digestUpdates: "Дайджест {value1}: {entriesCount} обновления",
  dHM: "{days}д {hours}ч {mins}мин",
  hMS: "{hours}ч {mins}мин {secs}с",
  mS: "{mins}мин {secs}с",
  mAgo_2: "преди {diffMin}мин",
  hAgo_2: "преди {diffHour}ч",
  dAgo_2: "преди {diffDay}д",
  wAgo_2: "преди {diffWeek}седм",
  moAgo_2: "преди {diffMonth}мес",
  yAgo: "преди {diffYear}г",
  minsHrs: "{totalMinutes} мин ({totalHours} ч)",
  daysVideos: "{activeDays} дни • {videosCount} видеа",
  clipsNotes: "{clipsCreatedCount} клипа • {notesSavedCount} бележки",
  views_3: "{views} гледания",
  mSubscribers: "{val}M абонати",
  kSubscribers: "{val}K абонати",
  subscribers: "{count} абонати",
  formatNotSupportedMedia: "Форматът \"{name}\" не се поддържа. Използвай MP4, WebM, MOV, MKV или M4V.",
  fileZeroBytesMedia: "Файлът \"{name}\" е с размер 0 байта или е повреден.",
  fileSizeExceedsLimitMedia: "Размерът на \"{name}\" ({size}) надвишава лимита за качване от {maxSize}.",
  fileAlreadyInQueueMedia: "Файлът \"{name}\" със същия размер вече е в опашката.",
  etaSecondsLeft: "Остават {secs}с",
  etaMinsSecs: "{mins}мин {secs}с",
  etaHoursMins: "{hours}ч {mins}мин",
  studyVocabAlreadyExists: "\"{word}\" вече съществува — бележките и контекстът са обновени!",
  studyVocabSaved: "\"{word}\" е запазено в „Речник и флашкарти“!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "Шампион №1",
    msg_12ZoneCategories: "12 категории зони",
    adminDashboard: "Административно табло",
    adminPanel: "Административен панел",
    adminPanelUpload: "Административен панел и качване",
    allCircles: "Всички кръгове →",
    allSeries: "Всички поредици →",
    allZones: "Всички зони",
    antiCheatVerifiedRespectsPrivacyOpt: "Проверено срещу измами и спазва настройките за поверителност.",
    backFromSearch: "Назад от търсенето",
    bedtimeMode: "Режим за лягане",
    bottomNavigationError: "Грешка в долната навигация",
    channelProfile: "Канал и профил",
    closeIncognitoInfo: "Затвори информацията за инкогнито",
    creatorStudio: "Студио за създатели",
    creatorsLikes: "Създатели (харесвания)",
    creatorsViews: "Създатели (гледания)",
    demoSeederModerationBanners: "Демо генератор, модерация и банери",
    drawerMenuError: "Грешка в менюто в чекмеджето",
    exitIncognitoMode: "Излез от инкогнито режим",
    exitedIncognitoMode: "Излязохте от инкогнито режим",
    explore: "Разгледай",
    explore12CuratedContentCategoriesTop: "Разгледай 12 подбрани категории съдържание и топ класации.",
    failedToLoadPage: "Неуспешно зареждане на страницата",
    gamificationOverlayError: "Грешка в слоя за геймификация",
    guest: "Гост",
    guestMode: "Гост режим",
    headerError: "Грешка в заглавката",
    incognito: "Инкогнито",
    incognitoModeActive: "Инкогнито режимът е активен",
    incognitoModeStatus: "Статус на инкогнито режима",
    introSplashError: "Грешка в началния екран",
    kurotubeAnimeMusicCreativeVideo: "Черна Тръба — аниме, музика и творчески видеа",
    kurotubeHome: "Начало на Черна Тръба",
    leaderboard: "Класация",
    localDataEmailInspector: "Инспектор на локални данни и имейли",
    mainNavigation: "Основна навигация",
    manageVideosBranding: "Управлявай видеа и брандинг",
    memories: "Спомени",
    messages: "Съобщения",
    miniplayerError: "Грешка в мини плейъра",
    monthly: "Месечно",
    mostCommented: "Най-коментирани",
    multiAccountKidsProfile: "Мултиакаунт и детски профил",
    myNotes: "Моите бележки",
    navigationDrawer: "Чекмедже за навигация",
    noVerifiedLeaderboardEntriesForThis: "Все още няма проверени записи в класацията за този филтър.",
    noVideosAvailableToRankIn: "Все още няма видеа за класиране в тази категория.",
    noVideosFoundInThisSub: "Все още няма намерени видеа в тази подкатегория.",
    openMessages: "Отвори съобщенията",
    openNavigationDrawer: "Отвори чекмеджето за навигация",
    openNotifications: "Отвори известията",
    openZone: "Отвори зона",
    privacySettings: "Настройки за поверителност",
    profile: "Профил",
    rankings: "Класации",
    releaseSchedule: "График за публикуване",
    removeHistory: "Премахни историята",
    searchHistory: "История на търсенията",
    searchSuggestions: "Предложения за търсене",
    skipToMainContent: "Прескочи към основното съдържание",
    subCategories: "подкатегории",
    switchText: "Превключи",
    system: "Система",
    timeManagement: "Управление на времето",
    topVideos: "Топ видеа",
    topZoneSeries: "Топ поредици от зоната",
    trackContributions: "Проследявай приносите",
    trackTopScoringVideosAcrossAll: "Проследявай най-високо оценените видеа във всички 12 зони",
    trendingSearches: "Актуални търсения",
    uploadAiSubtitlesAnalytics: "Качване, AI субтитри и аналитика",
    userProfileMenu: "Меню на потребителския профил",
    videosFound: "намерени видеа",
    viewHub: "Виж центъра",
    viewWeeklyTopRankings: "Виж седмичните топ класации",
    viewersExp: "Зрители (EXP)",
    youHaveSignedOutOfYour: "Излязохте от акаунта си.",
    yourCollection: "Твоята колекция",
    zonesRankings: "Зони и класации",
  },
  settings: {
    current: "(Текущо)",
    msg_2faSessionsPin: "2FA, сесии, PIN",
    msg_48DigitPin: "PIN от 4–8 цифри",
    msg_5BandCustomEqualizerDb: "5-лентов персонализиран еквалайзер (dB)",
    msg_6DigitCode: "6-цифрен код",
    msg_7Days: "7 дни",
    msg_7DayWatchActivity: "Активност при гледане за 7 дни",
    aboutAiDubbing: "За AI дублирането",
    aboutAiTranslation: "За AI превода",
    aboutKurotube: "За Черна Тръба",
    accentColor: "Акцентен цвят",
    accessibility: "Достъпност",
    accessibilityPlayer: "Плейър за достъпност",
    accountSubProfiles: "Акаунт и подпрофили",
    accountWellbeing: "Акаунт и благополучие",
    accountDataExported: "Данните на акаунта са експортирани",
    accountSecurity: "Сигурност на акаунта",
    accountSecurityNotification: "Известие за сигурността на акаунта",
    accountUnblocked: "Акаунтът е отблокиран",
    activeDaysVideos: "АКТИВНИ ДНИ И ВИДЕА",
    activeMode: "Активен режим:",
    activityOnMyChannel: "Активност в моя канал",
    activityOnMyComments: "Активност в моите коментари",
    add: "Добави",
    addAShortBio: "Добави кратка биография...",
    addBlockedKeyword: "Добави блокирана ключова дума...",
    addPasskey: "Добави ключ за достъп",
    addToVault: "Добави в трезора",
    admin: "Администратор",
    advancedSettings: "Разширени настройки",
    advancedSettingsHdrFps: "Разширени настройки (HDR и FPS)",
    after10Seconds: "След 10 секунди",
    after30Seconds: "След 30 секунди",
    after5Seconds: "След 5 секунди",
    afterAddingMessagesContainingBlockedWords: "След добавяне съобщенията, съдържащи блокирани думи, вече няма да се приемат",
    afterEnablingMessagesFromNonFollowers: "След включване съобщенията от непоследователи ще се събират в папката за съобщения от непоследователи",
    afterEnablingOnlyReceivePrivateMessages: "След включване ще получаваш само лични съобщения, данму и коментари от последвани потребители и вече няма да получаваш @ споменавания.",
    afterTurningOffTheAppHomepage: "След изключване началната страница на приложението вече няма да показва цифрови напомняния.",
    aiTranslation: "AI превод",
    all: "Всички",
    allBlockedAccountsUnblocked: "Всички блокирани акаунти са отблокирани",
    allNotes: "Всички бележки",
    allOfflineDownloadsDeleted: "Всички офлайн изтегляния са изтрити.",
    allResolutions: "Всички резолюции",
    allVideosAreAlreadyInThe: "Всички видеа вече са в трезора.",
    allowTimelineReactionsAndStickerResponses: "Разреши реакции по времевата линия и отговори със стикери на твоите коментари",
    alwaysAutoPlay: "Винаги автоматично възпроизвеждане",
    alwaysShowCaptionsWhenAvailable: "Винаги показвай надписи, когато са налични",
    alwaysTranslatePosts: "Винаги превеждай публикациите",
    alwaysZoomSoThatVideosFill: "Винаги увеличавай, така че видеата да запълват екрана на цял екран",
    animeDramaUpdateReminders: "Напомняния за обновления на аниме/сериали",
    antiHarassmentInteraction: "Антитормоз и взаимодействие",
    appSharingPreferences: "Предпочитания за приложението и споделянето",
    appLanguage: "Език на приложението",
    appLockPin: "PIN за заключване на приложението",
    appLockPinSaved: "PIN за заключване на приложението е запазен",
    appearanceThemeStudio: "Студио за външен вид и теми",
    appliesToDoubleTapLeftRight: "Отнася се за жестовете с двойно докосване наляво/надясно и стрелките за превъртане на клавиатурата (5–60 секунди).",
    applyForCertification: "Кандидатствай за сертификация",
    asc: "Възх.",
    aspectRatio: "Съотношение на страните",
    attachDiagnosticLogSummary: "Прикачи обобщение на диагностичния дневник",
    attachScreenshot: "Прикачи екранна снимка",
    attachedScreenshotPreview: "Преглед на прикачената екранна снимка",
    audioSoundEffects: "Аудио и звукови ефекти",
    audioDescription: "Аудио описание",
    audioMode: "Аудио режим",
    audioQuality: "Качество на аудиото",
    audioOnlyBandwidthMode: "Режим само аудио за пестене на трафик",
    auditEntries: "Записи в одита",
    autoHighQualityOnWiFi: "Авто (високо качество на Wi-Fi, нормално на мобилни данни)",
    autoFpsWatchdogGuard: "Автоматичен FPS пазач",
    autoFixContrast: "Автоматично коригиране на контраста",
    autoFullscreenOnVideoPage: "Автоматичен цял екран на страницата на видеото",
    autoFullscreenPlaybackOnVideoPage: "Автоматично възпроизвеждане на цял екран на страницата на видеото",
    autoPlayNext: "Автоматично възпроизвеждане на следващото",
    autoPlayOnVideoPage: "Автоматично възпроизвеждане на страницата на видеото",
    autoPlaySingleColumnVideosIn: "Автоматично възпроизвеждане на видеа в една колона в динамичните/активни страници",
    autoPlayUnderMobileData: "Автоматично възпроизвеждане при мобилни данни",
    autoPrepareInstallationPackagesOnWi: "Автоматична подготовка на инсталационни пакети на Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Автоматично коригира настройките, за да пести мобилни данни",
    automaticallyOpensAMiniWindowWhen: "Автоматично отваря мини прозорец при излизане от приложението, за да продължи възпроизвеждането на видеа/предавания на живо",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Автоматично превежда заглавия, описания и публикации на видеа на избрания език на приложението, когато е поддържано.",
    autoplayNextVideo: "Автоматично възпроизвеждане на следващото видео",
    autoplaySettings: "Настройки за автоматично възпроизвеждане",
    availableStorage: "Налично хранилище",
    availableStorageUsed: "Използвано налично хранилище",
    avatar: "Аватар",
    avatarCroppedAndUpdated: "Аватарът е изрязан и обновен",
    avatarRemoved: "Аватарът е премахнат",
    back: "Назад",
    backToHelpPolicy: "Назад към Помощ и правила",
    backToResolution: "Назад към резолюцията",
    backToSettings: "Назад към настройките",
    backToSettings_2: "Назад към Настройки",
    backgroundPlay: "Възпроизвеждане във фонов режим",
    backgroundPlayback: "Възпроизвеждане във фонов режим",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Режим за лягане (затъмнен интерфейс и пауза на автоматичното възпроизвеждане)",
    bedtimeScheduleSaved: "Графикът за лягане е запазен",
    bedtimeSnoozedFor10Minutes: "Режимът за лягане е отложен за 10 минути",
    bilingualSubtitles: "Двуезични субтитри",
    bio: "Биография",
    bioSaved: "Биографията е запазена",
    blocked: "Блокирани",
    blocklist: "Черен списък",
    blueYellowFilter: "Синьо/жълт филтър",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Автоматично замъглявай спойлери за епизоди и изтичания на сюжета в данму.",
    breakTimeLimits: "Почивки и времеви лимити",
    breakReminderInterval: "Интервал на напомняне за почивка",
    breakReminderUpdated: "Напомнянето за почивка е обновено",
    buildLoyaltyPointsDuringBroadcastsTo: "Натрупвай точки за лоялност по време на излъчвания, за да се изкачиш в таблото на поддръжниците на канала и да показваш значки за нива. Изключването скрива ранга и отключените значки.",
    bypassesDnd: "Заобикаля „Не безпокой“",
    cacheDownloads: "Кеш и изтегляния",
    cancel: "Откажи",
    canvasIsUnavailable: "Canvas не е наличен.",
    captionFileContentIsEmpty: "Съдържанието на файла с надписи е празно.",
    captionFontSize: "Размер на шрифта на надписите",
    capture: "Заснеми",
    castExternalPlayback: "Излъчване и външно възпроизвеждане",
    castToTvExternalDisplay: "Излъчвай към TV / външен дисплей",
    category: "Категория",
    centerOfImage: "Център на изображението",
    certificationRequestSubmittedForReview: "Заявката за сертификация е изпратена за преглед.",
    changePassword: "Смени паролата",
    channel: "Канал",
    channelSettings: "Настройки на канала",
    charging: "Зареждане",
    chartRange: "Диапазон на графиката",
    chatMessages: "Съобщения в чата",
    checkForUpdates: "Провери за обновления",
    checkingAppLockStatus: "Проверка на статуса на заключването на приложението...",
    chooseDemoDubbingEmbeddedAudioTrack: "Избери демо дублаж (вградена аудио песен) или AI дублаж (преведен глас на живо). Изборите за дублаж никога не променят настройките на субтитрите.",
    choosePhoto: "Избери снимка",
    clearCache: "Изчисти кеша",
    clearStorageSpace: "Освободи място в хранилището",
    clip: "Клип",
    clipboardAutoJump: "Автоматичен скок от клипборда",
    clipsNotes: "КЛИПОВЕ И БЕЛЕЖКИ",
    close: "Затвори",
    closeOpenModalOrMenu: "Затвори отворения модален прозорец или меню",
    collapseUnfollowedUserMessages: "Свивай съобщенията от непоследвани потребители",
    collectSteadyAccountExpBonusesWhile: "Събирай постоянни EXP бонуси за акаунта, докато гледаш активни предавания в Черна Тръба.",
    colorBookmarks: "Цветни отметки",
    colorFilters: "Цветни филтри",
    colorTheme: "Цветна тема",
    comment: "Коментар",
    communityChaptersSkip: "Общностни глави и прескачане",
    communityGuidelines: "Правила на общността",
    compact: "Компактен",
    completedKurotubeProfileNickname: "Завършен профил и псевдоним в Черна Тръба",
    confirm: "Потвърди",
    confirmDateOfBirth: "Потвърди датата на раждане",
    contactEmailOptional: "Имейл за контакт (по желание)",
    contacts: "Контакти",
    contentRecommendation: "Препоръка за съдържание",
    continueAudioWhenSwitchingTabsMinimizing: "Продължи аудиото при превключване на раздели/минимизиране",
    continuePlayingVideoAudioWhenThe: "Продължи възпроизвеждането на звука на видеото, когато екранът е заключен или приложението е във фонов режим",
    continuousCare: "Непрекъсната грижа",
    copied: "Копирано",
    copyLink: "Копирай връзка",
    copyLinkForExternalPlayer: "Копирай връзка за външен плейър",
    copyVideoLink: "Копирай връзката на видеото",
    cornerCompanionBuddy: "Приятел в ъгъла",
    couldNotAccessClipboard: "Неуспешен достъп до клипборда.",
    couldNotCheckUpdatesRightNow: "В момента не могат да се проверят обновления.",
    creator: "Създател",
    creatorAssistant: "Асистент за създатели",
    cropProfileAvatar: "Изрежи аватара на профила",
    currentPassword: "Текуща парола",
    currentlyActive: "В момента активен",
    custom: "Персонализиран",
    customMinutes: "персонализирани минути",
    customMinutes1600: "Персонализирани минути (1–600):",
    customSpeed: "Персонализирана скорост",
    custom_2: "Персонализиран:",
    customizePlaybackKeysAnytimeUnderSettings: "Персонализирай клавишите за възпроизвеждане по всяко време в Настройки → Възпроизвеждане → Плейър.",
    customizeQuietSoundsWindow: "Персонализирай прозореца за тихи звуци",
    customizeScheduledDigestTime: "Персонализирай времето на планирания дайджест",
    dailyDeliveryTime: "Време за ежедневна доставка",
    dailyLimit: "Дневен лимит",
    dailyLimitDuration: "Продължителност на дневния лимит",
    dailyLimitSettingsSaved: "Настройките за дневен лимит са запазени",
    dailyWatchLimit: "Дневен лимит за гледане",
    danmakuOpacity: "Прозрачност на данмаку",
    danmuQuickSelectFeature: "Функция за бърз избор на данму",
    danmuSettings: "Настройки на данму",
    danmuToggleStatusChangesWillSync: "Промените в статуса на данму ще се синхронизират с всички видеа на това устройство",
    dataMonitoringControl: "Наблюдение и контрол на данните",
    dataSavingMode: "Режим за пестене на данни",
    dateOfBirth: "Дата на раждане",
    dateOfBirthUpdated: "Датата на раждане е обновена",
    day: "Ден",
    defaultImageQuality: "Качество на изображенията по подразбиране",
    defaultKidsProfileRatingLimit: "Лимит за оценка на детския профил по подразбиране",
    defaultPipSize: "Размер на PiP по подразбиране",
    defaultPlaybackSpeed: "Скорост на възпроизвеждане по подразбиране",
    defaultSettings: "Настройки по подразбиране",
    deleteAllDownloads: "Изтрий всички изтегляния",
    deleteAllDownloads_2: "Да се изтрият ли всички изтегляния?",
    deleteNote: "Изтрий бележка",
    desc: "Низх.",
    describeWhatHappenedOrWhatYou: "Опиши какво се е случило или какво предлагаш...",
    details: "Детайли",
    deuteranopiaGreenWeak: "Дейтеранопия (слабо зелено)",
    deviceLabel: "Етикет на устройството",
    deviceNotificationSettings: "Настройки за известия на устройството",
    diagnosticSnapshotCopiedToClipboard: "Диагностичната снимка е копирана в клипборда.",
    digest: "Дайджест",
    digestGenerated: "Дайджестът е генериран",
    digitalWellbeing: "Дигитално благополучие",
    directMessageReadReceipts: "Потвърждения за прочетени директни съобщения",
    directMessageSmartFilter: "Умен филтър за директни съобщения",
    disable: "Изключи",
    disableSoundsVibrations: "Изключи звуците и вибрациите",
    disableTotp: "Изключи TOTP",
    disabled: "Изключено",
    dismiss: "Отхвърли",
    dismissNotification: "Отхвърли известието",
    display: "Дисплей",
    displayAccessibilityControlsInThePlayer: "Показвай контроли за достъпност в плейъра",
    displayArea: "Зона на дисплея",
    displayQuickMediaPlaybackStatusIn: "Показвай бърз статус на възпроизвеждане на медии в лентата за известия.",
    doNotDisturb: "Не безпокой",
    doNotRemind: "Не напомняй",
    done: "Готово",
    doubleClickThePipToAdjust: "Щракни два пъти върху PiP, за да коригираш размера му",
    doubleTapToSeek: "Докосни два пъти за превъртане",
    download: "Изтегли",
    downloadHelp: "Помощ за изтегляне",
    downloadOverWiFiOnly: "Изтегляне само през Wi-Fi",
    downloadQuality: "Качество на изтеглянето",
    downloadVideosToSdCard: "Изтегляй видеа на SD карта",
    dynamicRangeSdrHdr: "Динамичен диапазон (SDR / HDR)",
    editPlayer: "Редактирай плейъра",
    editShortcuts: "Редактирай бързите клавиши",
    eligibilityChecklist: "Списък за проверка на допустимост",
    enableAppLockPinFirst: "Първо включи PIN за заключване на приложението",
    enableBedtimeSchedule: "Включи график за лягане",
    enableBreakReminder: "Включи напомняне за почивка",
    enableClickableSubtitlesForFeedback: "Включи кликаеми субтитри за обратна връзка",
    enableDailyLimit: "Включи дневен лимит",
    enableDanmu: "Включи данму",
    enableEnhancedSecurity: "Включи подобрена сигурност",
    enableGyroscopeRotation: "Включи завъртане чрез жироскоп",
    enableHttpsPlayback: "Включи HTTPS възпроизвеждане",
    enableKeywordFilter: "Включи филтър по ключови думи",
    enableLiveDanmakuByDefault: "Включи данмаку на живо по подразбиране",
    enableToMoveSubtitles: "Включи преместване на субтитрите",
    enableWebPush: "Включи Web Push",
    enabled: "Включено",
    endOfEpisode: "Край на епизода",
    endOfEps: "Край на еп.",
    endTime: "Крайно време",
    endTimeHhMm: "Крайно време (ЧЧ:ММ)",
    enhancedStageWidthClarity: "Подобрена ширина и яснота на сцената",
    enterAppLockPin: "Въведи PIN за заключване на приложението",
    enterParentalAppLockPin: "Въведи родителски / PIN за заключване на приложението",
    enterYourAppLockPin: "Въведи своя PIN за заключване на приложението...",
    episodes: "Епизоди",
    equalizerPreset: "Предварителна настройка на еквалайзера",
    error: "Грешка",
    everyone: "Всички",
    exportJson: "Експортирай JSON",
    exportOpml: "Експортирай OPML",
    externalAutoPip: "Външен автоматичен PiP",
    eyeProtectionMode: "Режим за защита на очите",
    failedProcessingAvatarImage: "Неуспешна обработка на изображението на аватара.",
    failedSubmittingFeedback: "Неуспешно изпращане на отзива.",
    failedToGenerateKurowrappedCard: "Неуспешно генериране на карта KuroWrapped.",
    failedToVerifyPin: "Неуспешна проверка на PIN.",
    fast: "Бърз",
    favoriteCreators: "ЛЮБИМИ СЪЗДАТЕЛИ",
    feedbackCategory: "Категория на отзива",
    feedbackSavedAdminsCanReviewIt: "Отзивът е запазен! Администраторите могат да го прегледат в административния панел.",
    female: "Жена",
    fill: "Запълване",
    filterHoldSuspiciousMessages: "Филтрирай и задържай подозрителни съобщения",
    filterBlockedUsers: "Филтрирай блокирани потребители",
    filterBlockedUsers_2: "Филтрирай блокирани потребители...",
    filterOpenSourceLicenses: "Филтрирай лицензи с отворен код",
    filterPackages: "Филтрирай пакети...",
    findAnswersToYourQuestionsAbout: "Намери отговори на въпросите си за изтеглянето на видеа",
    fineTuneSpeed01x80x: "Фина настройка на скоростта (0.1x–8.0x)",
    fit: "Побиране",
    focusedMidRangeDialogueClarity: "Фокусирана яснота на диалога в средния диапазон",
    followed: "Последван",
    followedUsers: "Последвани потребители",
    followingNotifications: "Известия за следване",
    fontSize: "Размер на шрифта",
    forColorBlindness: "За далтонизъм",
    forConsistentSecurityPrivateVaultShares: "За постоянна сигурност личният трезор споделя PIN за заключване на приложението — няма отделен PIN. Включи PIN за заключване на приложението в настройките за акаунт и сигурност, преди да отвориш трезора.",
    frameRateFps: "Честота на кадрите (FPS)",
    free: "безплатно",
    full: "Пълен",
    fullShareTimestampQrEmbed: "Пълно споделяне, QR с времеви печат и вграждане",
    gender: "Пол",
    generateDigestNow: "Генерирай дайджест сега",
    gotIt: "Разбрах",
    grayscale: "Сива скала",
    greenRedFilter: "Зелено/червен филтър",
    half: "Половина",
    helpCenterFaq: "Помощен център (ЧЗВ)",
    hideGuide: "Скрий ръководството „?“",
    hideFineTune01x80x: "Скрий фината настройка (0.1x–8.0x)",
    hidePlayerControls: "Скрий контролите на плейъра",
    high: "Високо",
    historyAutoDelete: "Автоматично изтриване на историята",
    homepageAutoPlay: "Автоматично възпроизвеждане на началната страница",
    horizontal: "Хоризонтално",
    ignore: "Игнорирай",
    imageWatermarkSettings: "Настройки на водния знак на изображението",
    importOpml: "Импортирай OPML",
    inReview: "В преглед",
    inAppMini: "Мини в приложението",
    inAppNotificationBanner: "Банер за известия в приложението",
    inAppTopBannerReminders: "Напомняния в горния банер в приложението",
    inPlayerShortcutCheatSheet: "Шпаргалка за бързи клавиши в плейъра",
    incognitoActive: "Инкогнито е активно",
    incognitoBrowsingMode: "Режим на инкогнито сърфиране",
    incorrectAppLockPin: "Грешен PIN за заключване на приложението.",
    incorrectPinOrDoesNotMatch: "Грешен PIN или не съвпада със заключването на приложението.",
    incorrectPin: "Грешен PIN.",
    informationCenter: "Информационен център",
    installKurotubeApp: "Инсталирай приложението Черна Тръба",
    interactionNotification: "Известие за взаимодействие",
    interactionNotifications: "Известия за взаимодействия",
    internalAutoPip: "Вътрешен автоматичен PiP",
    invalidCode: "Невалиден код",
    invalidDate: "Невалидна дата",
    ipLocationDisplay: "Показване на IP местоположение",
    issueDescription: "Описание на проблема",
    keepEnabled: "Остави включено",
    keepLikedVideosPrivate: "Пази харесаните видеа частни",
    keepSavedPlaylistsPrivate: "Пази запазените плейлисти частни",
    keepSubscriptionsPrivate: "Пази абонаментите частни",
    keyboardShortcuts: "Клавиатурни комбинации",
    kidsProfileWeeklyReport: "Седмичен отчет за детския профил",
    kurotubeRealStatsNoDemoData: "Черна Тръба • Реални статистики (без демо данни)",
    kurotubeCertification: "Сертификация на Черна Тръба",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "Сертификацията на Черна Тръба потвърждава автентични създатели, оригинални канали и доверени партньори.",
    kurotubeLinkDetected: "Открита е връзка към Черна Тръба",
    kurotubeLocked: "Черна Тръба е заключена",
    kurotubeViewer: "Зрител на Черна Тръба",
    language: "Език",
    large: "Голям",
    largeSubtitles: "Големи субтитри",
    last7Days: "Последните 7 дни",
    layoutDensity: "Плътност на оформлението",
    legalHelpAppInfo: "Правни въпроси, помощ и информация за приложението",
    like: "Харесай",
    likes: "Харесвания",
    listLoop: "Повторение на списък",
    liveChat: "Чат на живо",
    liveGiftStickerHighlights: "Акценти от подаръци и стикери на живо",
    liveSensorActive: "Сензорът на живо е активен",
    liveWatchExpBonus: "EXP бонус за гледане на живо",
    loadingYourSavedPreferences: "Зареждане на запазените ти предпочитания...",
    lock: "Заключи",
    lockNow: "Заключи сега",
    longPressToSpeedUp: "Задръж за ускоряване",
    loopPlayback: "Повтаряне на възпроизвеждането",
    low: "Ниско",
    male: "Мъж",
    manageNotificationDeliveryForEachSubscribed: "Управлявай доставката на известия за всеки абониран канал.",
    manageSubProfilesAccount: "Управлявай подпрофили и акаунт",
    manualBedtimeModeTurnedOff: "Ръчният режим за лягане е изключен",
    markerColor: "Цвят на маркера:",
    masterSwitchForReceivingNotifications: "Главен превключвател за получаване на известия",
    maxAvatarSizeIs5Mb: "Максималният размер на аватара е 5 MB.",
    medium: "Средно",
    mentions: "Споменавания",
    messageBlocklistKeywords: "Ключови думи в черния списък за съобщения",
    messageReceptionSettings: "Настройки за получаване на съобщения",
    min: "мин",
    minDay: "мин/ден",
    minutes: "минути",
    minutes_2: "Минути",
    mirrorFlip: "Огледално обръщане",
    mobileDataUsageReminder: "Напомняне за използване на мобилни данни",
    morePlaybackSettings: "Още настройки за възпроизвеждане",
    motionAnimations: "Движение и анимации",
    motionActive: "Движението е активно",
    mutedPlaybackInFeedsOverWi: "Възпроизвеждане без звук в емисиите само през Wi-Fi",
    never: "Никога",
    neverMind: "Няма значение",
    newBadges: "Нови значки",
    newFollowers: "Нови последователи",
    newPasswordMin8Chars: "Нова парола (мин. 8 символа)",
    newVersionAvailable: "Налична е нова версия",
    nickname: "Псевдоним",
    nicknameMustBe224Characters: "Псевдонимът трябва да е от 2–24 символа.",
    nicknameSaved: "Псевдонимът е запазен",
    no: "Не",
    noAdditionalPlaylistsAvailable: "Няма налични допълнителни плейлисти.",
    noBlockedAccountsYet: "Все още няма блокирани акаунти.",
    noKidsProfileConfiguredYetCreate: "Все още няма конфигуриран детски профил. Създай детски подпрофил в страницата на профила, за да следиш седмичните отчети за деца.",
    noLoop: "Без повторение",
    noMatchingSettingsFound: "Няма намерени съвпадащи настройки.",
    noNotesOrBookmarksSavedYet: "Все още няма запазени бележки или отметки.",
    noPlaylistsInsidePrivateVaultYet: "Все още няма плейлисти в личния трезор.",
    noRealActivityYet: "Все още няма реална активност",
    noValidWebvttSrtTimestampCues: "Няма намерени валидни WebVTT/SRT времеви маркери (формат: ЧЧ:ММ:СС.ммм --> ЧЧ:ММ:СС.ммм).",
    noVideosInsidePrivateVaultYet: "Все още няма видеа в личния трезор.",
    nonBinary: "Небинарен",
    normal: "Нормално",
    normalLessDataFasterLoading: "Нормално (по-малко данни, по-бързо зареждане)",
    notInterested: "Не ме интересува",
    notesMarkdown: "Бележки (Markdown)",
    notesBookmarks: "Бележки и отметки",
    notifications: "Известия",
    notifyMeAboutActivityFromThe: "Уведомявай ме за активност от каналите, за които съм абониран",
    notifyMeAboutCommentsAndOther: "Уведомявай ме за коментари и друга активност в моя канал или видеа",
    notifyMeAboutRepliesLikesAnd: "Уведомявай ме за отговори, харесвания и друга активност в моите коментари, както и за активност в моите публикации в други канали",
    notifyMeOfNewProductUpdates: "Уведомявай ме за нови продуктови обновления и съобщения",
    notifyMeOfPromotionalContentAnd: "Уведомявай ме за промоционално съдържание и оферти, като предимства само за членове",
    notifyMeOfSuggestedPostsFor: "Уведомявай ме за предложени публикации за моя канал",
    notifyMeOfVideosIMight: "Уведомявай ме за видеа, които може да ми харесат, въз основа на това, което гледам",
    notifyMeWhenIReceiveA: "Уведомявай ме, когато получа нова значка",
    notifyMeWhenOthersMentionMy: "Уведомявай ме, когато други споменат моя канал",
    notifyMeWhenOthersShareRemix: "Уведомявай ме, когато други споделят, ремиксират или отговарят на съдържанието ми в своите канали",
    notifyMeWithRecommendedTrendsAnd: "Уведомявай ме с препоръчани тенденции и начини за създаване",
    nowPlaying: "В момента се възпроизвежда",
    off: "Изкл.",
    offerAQuickPromptToOpen: "Предлагай бърза подкана за отваряне на връзки към видеа в Черна Тръба, открити в клипборда ти.",
    offlineStorage: "Офлайн хранилище",
    onAndroidThisActionLaunchesOs: "На Android това действие директно отваря настройките за известия на приложенията в ОС. В уеб браузър поискай разрешение по-долу или използвай настройките на сайта.",
    onVaultItemsAreHiddenFrom: "Вкл.: елементите в трезора са скрити от Начало, Търсене, История, Плейлисти, Индекс на субтитри и Мини плейър.",
    onceEnabledYourCommentsAndReplies: "След включване твоите коментари и отговори в секцията за коментари ще показват твоето IP местоположение",
    oneClickAntiHarassment: "Антитормоз с едно кликване",
    ongoingSafeguarding: "Текуща защита",
    onlyDownloadOverWiFiAnd: "Изтегляй само през Wi-Fi и неограничени мобилни данни",
    opacity: "Прозрачност",
    open: "Отвори",
    openCreatorStudio: "Отвори Студиото за създатели",
    openKeyboardShortcuts: "Отвори клавиатурните комбинации",
    openKidsWeeklyReportWellbeing: "Отвори седмичния отчет за деца и благополучие",
    openPrivateVault: "Отвори личния трезор",
    openStudyModeBilingualAudioSubs: "Отвори режим на учене (двуезично аудио/субтитри)",
    openSourceLicenses: "Лицензи с отворен код",
    opensAMiniWindowWhenNavigating: "Отваря мини прозорец при навигация към други страници в приложението, за да продължи възпроизвеждането на видеото",
    opmlImported: "OPML е импортиран",
    optOutOfPublicLeaderboards: "Откажи се от публичните класации",
    originalBalancedAudioOutput: "Оригинален балансиран аудио изход",
    other: "Друго",
    otherNotifications: "Други известия",
    otherSettings: "Други настройки",
    otherSubscriptionScheduledReminders: "Други напомняния за абонаменти/планирани",
    othersReusingMyContent: "Други, които използват повторно съдържанието ми",
    parentalControlsKidsMode: "Родителски контрол и детски режим",
    parentalPinProtectionIsEnabledEnter: "Защитата с родителски PIN е включена. Въведи своя PIN, за да намалиш или изключиш времевите лимити.",
    parentalPinRequirementDisabled: "Изискването за родителски PIN е изключено.",
    passkeyAdded: "Ключът за достъп е добавен",
    passkeyUnavailable: "Ключът за достъп не е наличен.",
    passkeyVerificationCancelled: "Проверката на ключа за достъп е отменена.",
    passkeys: "Ключове за достъп",
    passwordChanged: "Паролата е променена",
    pauseLocalWatchSearchHistoryWhile: "Паузирай локалната история на гледане и търсене, докато сърфираш",
    performanceEngineDataExportImport: "Двигател за производителност и експорт/импорт на данни",
    pictureInPicture: "Картина в картината",
    pictureInPicture_2: "Картина в картината",
    pinProtectionKidsWeeklySummaryAnd: "PIN защита, седмично обобщение за деца и налагане на времето за лягане",
    pinToDisable: "PIN за изключване",
    pinchToRotateOrZoom: "Щипни за завъртане или увеличаване",
    pipPlayback: "PiP възпроизвеждане",
    pipSubtitlesAudio: "PiP, субтитри, аудио",
    playPauseVideo: "Пусни / паузирай видеото",
    playbackFeedback: "Обратна връзка за възпроизвеждането",
    playbackSettings: "Настройки за възпроизвеждане",
    playbackSpeed: "Скорост на възпроизвеждане",
    playerDanmaku: "Плейър и данмаку",
    playerRemappableKeyboardShortcuts: "Плейър и преназначаеми клавиатурни комбинации",
    playlistAddedToPrivateVault: "Плейлистът е добавен в личния трезор.",
    playlistRemovedFromVault: "Плейлистът е премахнат от трезора.",
    playlists: "Плейлисти",
    pleaseEnterADetailedMessageMin: "Моля, въведи подробно съобщение (мин. 8 символа).",
    pleaseEnterASubjectMin3: "Моля, въведи тема (мин. 3 символа).",
    pleaseModifyNotificationSettingsForKurotube: "Моля, промени настройките за известия за Черна Тръба в Настройки на устройството - Известия",
    pleaseSelectAJpegPngOr: "Моля, избери JPEG, PNG или WebP изображение.",
    postSuggestions: "Предложения за публикации",
    postsWillBeTranslatedIntoYour: "Публикациите ще бъдат превеждани на избрания от теб език, когато е възможно.",
    preCacheAppUpdatesAndOffline: "Предварително кеширай обновления на приложението и офлайн пакети само при неметриран Wi-Fi.",
    predictiveFeedPrefetch: "Предсказващо предварително зареждане на емисията",
    preferAudioDescriptionTrack: "Предпочитай песен с аудио описание",
    preferSdhCaptionsDeafHardOf: "Предпочитай SDH надписи (за глухи/слабочуващи)",
    pressAnytimeInTheVideoPlayer: "Натисни „?“ по всяко време във видеоплейъра, за да отвориш всички бързи клавиши. Кликни върху ред по-долу и натисни нов клавиш, за да го преназначиш (конфликтите автоматично се разменят).",
    pressKey: "Натисни клавиш...",
    privacyVault: "Поверителност и трезор",
    privacyPolicy: "Политика за поверителност",
    privateMessageNotifications: "Известия за лични съобщения",
    privateVault: "Личен трезор",
    privateVaultIsTiedToYour: "Личният трезор е свързан с акаунта ти и е защитен с PIN за заключване на приложението.",
    privateVaultLocked: "Личният трезор е заключен.",
    productUpdates: "Продуктови обновления",
    profileAvatar: "Аватар на профила",
    profileLinkCopied: "Връзката към профила е копирана",
    profilePhoto: "Снимка на профила",
    profileQrCode: "QR код на профила",
    promotionalContentAndOfferings: "Промоционално съдържание и оферти",
    promotions: "Промоции",
    promptRemotePlaybackDevice: "Подкани устройство за дистанционно възпроизвеждане",
    protanopiaRedWeak: "Протанопия (слабо червено)",
    protectAndHideYourSelectedVideos: "Защити и скрий избраните си видеа и плейлисти",
    qrCodeProfile: "Профил с QR код",
    queueFlaggedOrSpammyLiveChat: "Задържай маркирани или спам съобщения в чата на живо за одобрение от водещия, преди да се появят в потока",
    quickHideFromAllFeeds: "Бързо скриване от всички емисии",
    quietHoursOn: "Тихи часове: ВКЛ.",
    reactionManagement: "Управление на реакциите",
    ready: "Готово",
    realTimeActivityPulse1sInterval: "Пулс на активността в реално време (интервал 1с)",
    realTimeDeviceScreenSensors: "Сензори на устройството и екрана в реално време",
    receiveNotifications: "Получавай известия",
    receiveNotificationsForNewFollowers: "Да получаваш ли известия за нови последователи?",
    recommendPotentiallyInterestingContent: "Препоръчвай потенциално интересно съдържание",
    recommendationsForYou: "Препоръки за теб",
    recommendedDownloads: "Препоръчани изтегляния",
    recommendedVideos: "Препоръчани видеа",
    recommendedWaysToCreate: "Препоръчани начини за създаване",
    redGreenFilter: "Червено/зелен филтър",
    reduceDownloadQuality: "Намали качеството на изтегляне",
    reduceSmartDownloadsQuality: "Намали качеството на умните изтегляния",
    reduceVideoQuality: "Намали качеството на видеото",
    refresh: "Обнови",
    regenerateRecoveryCodes: "Регенерирай кодове за възстановяване",
    remappablePlayerShortcuts: "Преназначаеми бързи клавиши на плейъра",
    rememberDanmuToggleStatus: "Запомни статуса на превключването на данму",
    rememberPrefsForChannel: "Запомни предпочитанията за канала",
    remindMeToTakeABreak: "Напомняй ми да си взема почивка",
    remindMeWhenItSTime: "Напомняй ми, когато е време за сън",
    reminders: "Напомняния",
    remindersBedtimeMode: "Напомняния и режим за лягане",
    remove: "Премахни",
    replies: "Отговори и @",
    report: "Докладвай",
    reportCommunityAudioTrack: "Докладвай общностна аудио песен",
    reportCommunitySubtitleTrack: "Докладвай общностна песен със субтитри",
    reportThisCommunitySubtitle: "Докладвай този общностен субтитър",
    reportThisCommunityTrack: "Докладвай тази общностна песен",
    requestBrowserNotificationPermission: "Поискай разрешение за известия в браузъра",
    requireAppPinForTimeContent: "Изисквай PIN на приложението за времеви/съдържателни промени",
    reset: "Нулирай",
    resolution: "Резолюция",
    restoreDefaultKeywords: "Възстанови ключовите думи по подразбиране",
    revoke: "Отмени",
    revokeOthers: "Отмени другите",
    rightBottomOfImage: "Долен десен ъгъл на изображението",
    role: "Роля",
    sample: "Пример",
    save: "Запази",
    saveQr: "Запази QR",
    saved: "Запазено",
    saving: "Запазване...",
    schedule: "График",
    scheduledDigest: "Планиран дайджест",
    screen: "Екран",
    screenshotAttached: "Екранната снимка е прикачена",
    screenshotMustBe5MbOr: "Екранната снимка трябва да е 5 MB или по-малка.",
    screenshotQuickSharing: "Бързо споделяне на екранни снимки",
    scrollSpeed: "Скорост на превъртане",
    sdCard: "SD карта",
    sdCardStorageUsed: "Използвано SD хранилище",
    sdhTracksShouldIncludeSoundEffect: "SDH песните трябва да включват етикети за звукови ефекти [като този] или имена на говорители (ИМЕ:).",
    searchContentUpdateReminder: "Напомняне за обновление на съдържанието при търсене",
    searchSettings: "Настройки за търсене",
    searchSettings_2: "Настройки за търсене...",
    seconds: "секунди",
    secret: "Тайна",
    securityAlertsWarnYouAboutUnrecognized: "Сигналите за сигурност те предупреждават за неразпознати влизания, промени на паролата и промени в 2FA, дори когато „Не безпокой“ е активен. Сигурен ли си?",
    securityCenter: "Център за сигурност",
    seeOriginal: "Виж оригинала",
    seekDuration: "Продължителност на превъртане",
    selectFilter: "Избери филтър",
    selectQualityForEveryVideo: "Избери качество за всяко видео",
    selfServiceTools: "Инструменти за самообслужване",
    sendDanmu: "Изпрати данму",
    sending: "Изпращане...",
    sensorsWatch: "Сензори и гледане",
    sent: "Изпратено",
    series: "Поредици",
    seriesUpdateReminders: "Напомняния за обновления на поредици",
    serviceNotifications: "Служебни известия",
    session: "Сесия",
    set: "Задай",
    setAppLockPinInSettings: "Задай PIN за заключване на приложението в Настройки",
    setHowLongYouCanScroll: "Задай колко дълго можеш да превърташ емисията с Shorts видеа всеки ден",
    setPin: "Задай PIN",
    setUpTotp2fa: "Настрой TOTP 2FA",
    settings: "Настройки",
    settingsCategories: "Категории настройки",
    settingsCategoryNotFound: "Категорията с настройки не е намерена",
    sfxMasterVolume: "Главен обем на SFX",
    share: "Сподели",
    shortBookmarkDescriptionOptional: "Кратко описание на отметката (по желание)...",
    shortSummaryOfYourFeedback: "Кратко резюме на твоя отзив",
    shortTermProtection: "Краткосрочна защита",
    shortsFeedLimit: "Лимит на емисията с Shorts",
    showAQuickShareBarAfter: "Показвай бърза лента за споделяне след заснемане на кадър от видеото в плейъра.",
    showHighlightedChatNoticesWhenViewers: "Показвай откроени известия в чата, когато зрителите достигнат важни етапи за подаръци с Черни монети или анимирани стикери.",
    showSignLanguagePipOverlayWhen: "Показвай PiP наслагване за жестов език, когато е налично",
    signIn: "Вход",
    signInRequired: "Изисква се вход",
    signInToAccount: "Влез в акаунта",
    signInToCustomizePerChannel: "Влез, за да персонализираш известията за всеки канал.",
    signInToImportSubscriptionsOr: "Влез, за да импортираш абонаменти или плейлисти.",
    signInToManage2faPasskeys: "Влез, за да управляваш 2FA, ключове за достъп и активни сесии на устройства.",
    signInToManageLinkedIdentities: "Влез, за да управляваш свързаните идентичности и подпрофили.",
    signInToOpenPrivateVault: "Влез, за да отвориш личния трезор.",
    signLanguage: "Жестов език",
    signOut: "Изход",
    signOutAccount: "Излез от акаунта",
    signedInKurotubeAccountInGood: "Влязъл акаунт в Черна Тръба с добра репутация",
    singleEpisode: "Единичен епизод",
    singleColumnVideoAutoplay: "Автоматично възпроизвеждане на видеа в една колона",
    singleTapDanmuToLikeOr: "Докосни данму веднъж, за да харесаш или докладваш",
    sleepReminder: "Напомняне за сън",
    sleepTimer: "Таймер за сън",
    sleepTimerEndedPlaybackPaused: "Таймерът за сън изтече — възпроизвеждането е паузирано.",
    slow: "Бавно",
    small: "Малък",
    smartDigestQuietHoursWebPush: "Умен дайджест, тихи часове и Web Push",
    snooze10m: "Отложи с 10мин",
    social: "Социално",
    someFeaturesMayNotDisplayOn: "Някои функции може да не се показват на екрана поради различни свойства на видеото",
    source: "Източник",
    speed: "Скорост",
    spoilerGuard: "Пазач срещу спойлери",
    startPlaybackWhenEnteringVideoDetails: "Започни възпроизвеждане при влизане в детайлите на видеото",
    startTime: "Начално време",
    startTimeHhMm: "Начално време (ЧЧ:ММ)",
    stretch: "Разтягане",
    subject: "Тема",
    submit: "Изпрати",
    submitEncounteredPlaybackIssuesWeLl: "Изпрати срещнатите проблеми с възпроизвеждането, ще ги оправим възможно най-бързо, мяу~",
    subscriptionReservationNotifications: "Известия за абонаменти/резервации",
    subscriptions: "Абонаменти",
    subscriptionsExportedAsOpml: "Абонаментите са експортирани като OPML",
    subtitleAiDubbing: "Субтитри и AI дублаж",
    subtitleFeedbackMode: "Режим за обратна връзка за субтитри",
    subtitleRepositioning: "Преместване на субтитрите",
    subtitleSettings: "Настройки на субтитрите",
    subtitles: "Субтитри",
    subtitlesSdhAccessibilityTracks: "Субтитри, SDH и песни за достъпност",
    suggestVideosIMightLikeTo: "Предлагай видеа, които може да ми харесат, за гледане на TV.",
    supporterRanksLevelBadges: "Рангове на поддръжници и значки за нива",
    surfaceColor: "Цвят на повърхността",
    switchBetweenHalfFullScreenPlayer: "Превключвай между половин/цял екран на плейъра чрез жироскоп",
    switchProfileVerifyIdentityOrManage: "Смени профила, потвърди самоличността или управлявай статуса на акаунта",
    takoMascotAnimations: "Анимации на талисмана Тако",
    tapDanmuToLikeCopyEtc: "Докосни данму, за да харесаш, копираш и др.",
    tapHereToManageNotificationSettings: "Докосни тук, за да управляваш настройките за известия за всеки абониран канал",
    tappingHomeButtonWhileWatchingContinues: "Докосването на бутона Начало по време на гледане продължава възпроизвеждането в миниатюрен плейър върху други приложения",
    termsOfService: "Условия за ползване",
    textSizeScaling: "Мащабиране на размера на текста",
    thatNicknameIsAlreadyTaken: "Този псевдоним вече е зает.",
    themeStudioAa451: "Студио за теми (AA 4.5:1 защита на контраста)",
    timer: "Таймер",
    today: "Днес",
    todaySScreenWatchTime24: "Днешното време на екрана и гледане (24 часа)",
    toggleCaptions: "Превключи надписите",
    toggleDanmaku: "Превключи данмаку",
    toggleDanmu: "Превключи данму",
    toggleFullscreen: "Превключи цял екран",
    toggleMute: "Превключи заглушаване",
    toggleTheaterMode: "Превключи театрален режим",
    top: "Топ",
    topSafeZones: "Топ безопасни зони",
    topZones: "ТОП ЗОНИ",
    totalWatchTimeReal: "ОБЩО ВРЕМЕ ЗА ГЛЕДАНЕ (РЕАЛНО)",
    totpCodeToDisable: "TOTP код за изключване",
    totpDisabled: "TOTP е изключен.",
    totpEnabled: "TOTP е включен!",
    touchTargetSize: "Размер на зоната за докосване",
    translationSubtitles: "Превод и субтитри",
    triggersKuroMascotBreakSuggestionsDuring: "Задейства предложения за почивка от талисмана Черен по време на непрекъснато гледане",
    tritanopiaBlueWeak: "Тританопия (слабо синьо)",
    turnOff: "Изключи",
    turnOffAccountSecurityNotification: "Да се изключи ли известието за сигурност на акаунта?",
    turnOffBedtimeModeNow: "Изключи режима за лягане сега",
    twoFingerDoubleTapToToggle: "Двойно докосване с два пръста за превключване на данму",
    uiSoundEffectsKawaiiSfx: "Звукови ефекти на интерфейса (Kawaii SFX)",
    uidCopied: "UID е копиран",
    ultraHd: "Ultra HD",
    unblock: "Отблокирай",
    unblockAll: "Отблокирай всички",
    unfollowedUserMessageAlerts: "Сигнали за съобщения от непоследвани потребители",
    unlockWithPasskey: "Отключи с ключ за достъп",
    unset: "Не е зададено",
    untitledPlaylist: "Плейлист без заглавие",
    updatePassword: "Обнови паролата",
    updateReadyReloadToApply: "Обновлението е готово — презареди, за да го приложиш!",
    updateRemindersForFollowedCreators: "Напомняния за обновления на последвани създатели",
    updates: "Обновления",
    uploadAJpegPngOrWebp: "Качи JPEG, PNG или WebP снимка (макс. 5 MB). Можеш да я изрежеш преди запазване.",
    uploadOverWiFiOnly: "Качване само през Wi-Fi",
    uploadServiceNotification: "Известие за услугата за качване",
    useJpegPngOrWebpScreenshot: "Използвай JPEG, PNG или WebP екранна снимка.",
    useSdCard: "Използвай SD карта",
    used: "използвано",
    usedForAgeRestrictedContentVerification: "Използва се за проверка на съдържание с възрастово ограничение.",
    valueAddedServiceNotifications: "Известия за услуги с добавена стойност",
    vaultQuickHideEnabled: "Бързото скриване на трезора е включено",
    vaultWillAutomaticallyRelockWhenYou: "Трезорът ще се заключи автоматично, когато напуснеш тази страница или смениш приложението.",
    verificationUnderReview: "Проверката е в процес на преглед",
    verified: "Проверен",
    verifiedCreatorAccount: "Проверен акаунт на създател",
    verify: "Потвърди",
    verifyParentalAppLockPin: "Потвърди родителски / PIN за заключване на приложението",
    verifying: "Проверка...",
    vertical: "Вертикално",
    videoAddedToPrivateVault: "Видеото е добавено в личния трезор.",
    videoNotes: "Бележки за видеото",
    videoQualityOnMobileNetworks: "Качество на видеото в мобилни мрежи",
    videoQualityOnWiFi: "Качество на видеото на Wi-Fi",
    videoRemovedFromVault: "Видеото е премахнато от трезора.",
    videoShareCode: "Код за споделяне на видео",
    videoSourceDisplaySupportCheck: "Проверка за поддръжка на видео източник и дисплей",
    videos: "видеа",
    videos_2: "Видеа",
    volumeNormalization: "Нормализация на звука",
    warmLowFrequencyPunch: "Топъл удар на ниски честоти",
    watch: "Гледай",
    watchLater: "Гледай по-късно",
    watchOnTv: "Гледай на TV",
    watchOnTvAlerts: "Сигнали за гледане на TV",
    watchTimeStatistics: "Статистика за времето за гледане",
    watched: "Гледано",
    watchedThisWeek: "Гледано тази седмица",
    watchedToday: "Гледано днес",
    watermarkLivePreview: "Преглед на водния знак на живо",
    week: "Седмица",
    weeklyTotal: "Седмично общо",
    whenAutoplayIsEnabledASuggested: "Когато автоматичното възпроизвеждане е включено, предложено видео ще се пусне автоматично следващо.",
    whenEnabledNoPushNotificationsWill: "Когато е включено, няма да получаваш push известия по време на „Не безпокой“",
    whenEnabledSuspectedHarassmentAndInappropriate: "Когато е включено, подозрителен тормоз и неподходящи разговори ще се блокират автоматично",
    whenEnabledWatermarksWillBeAdded: "Когато е включено, водни знаци ще се добавят към изображения, публикувани в динамики и коментари",
    whenEnabledYouWillReceivePush: "Когато е включено, ще получаваш push известия, докато използваш приложението",
    whetherToReceiveNotificationsForLikes: "Дали да получаваш известия за харесвания и подобни действия",
    whoCanPostComments: "Кой може да публикува коментари",
    whoCanPostDanmu: "Кой може да публикува данму",
    whoCanSendPrivateMessages: "Кой може да изпраща лични съобщения",
    wiFiOnly: "Само Wi-Fi",
    writeAShortBioOrAnime: "Напиши кратка биография или аниме цитат...",
    yes: "Да",
    youAppearOfflineChangesAreSaved: "Изглеждаш офлайн. Промените се запазват локално и се поставят в опашка за синхронизация, когато се свържеш отново.",
    youAreOnTheLatestVersion: "Използваш най-новата версия (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Все още не си абониран за нито един канал.",
    youWillReceiveNotificationsForComments: "Ще получаваш известия за коментари, данму (коментар-куршум) и др. от тези хора",
    yourChannel: "Твоят канал",
    yourScheduledDailyDigestIsReady: "Планираният ти дневен дайджест е готов в Известия.",
    zoom: "Мащаб",
    zoomToFillScreen: "Увеличи, за да запълниш екрана",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Действието е потвърдено!",
    audioEchoWarning: "Предупреждение за аудио ехо",
    closeContributionModal: "Затвори модалния прозорец за принос",
    closeFeedDialog: "Затвори диалога на емисията",
    closeModal: "Затвори модалния прозорец",
    closeOpmlImportModal: "Затвори модалния прозорец за импорт на OPML",
    closeShareDialog: "Затвори диалога за споделяне",
    confirmKurotubeAction: "Потвърди действие в Черна Тръба",
    deleteDocument: "Изтрий документ",
    deleteEmail: "Изтрий имейл",
    deleteVocabulary: "Изтрий дума от речника",
    deviceStorageQuotaIsFullDelete: "Квотата за хранилище на устройството е пълна. Изтрий локални видеа или стари изтегляния и опитай отново.",
    dialog: "Диалог",
    documentDeleted: "Документът е изтрит",
    emailDeleted: "Имейлът е изтрит",
    externalLinkWarning: "Предупреждение за външна връзка",
    failedToRemoveVideo: "Неуспешно премахване на видеото.",
    highlightVoteRemoved: "Гласът за акцент е премахнат.",
    noteDeleted: "Бележката е изтрита",
    openDemoModal: "Отвори демо модалния прозорец",
    overlaysModalDrawerToastSystem: "Система за наслагвания, модални прозорци, чекмедже и тостове:",
    passkeyRegistrationWasCancelledOrFailed: "Регистрацията на ключа за достъп е отменена или неуспешна.",
    removeFromPlaylist: "Премахни от плейлиста",
    removedFromSaved: "Премахнато от запазените",
    signInToCancelATime: "Влез, за да отмениш времева капсула.",
    signInToDeleteClips: "Влез, за да изтриеш клипове.",
    signInToDeleteComments: "Влез, за да изтриеш коментари.",
    signInToRemoveYourVote: "Влез, за да премахнеш гласа си.",
    takoAlwaysMakesSureDialogsLook: "Тако винаги се грижи диалозите да изглеждат чисто на мобилни устройства и таблети!",
    takoNoticedAnUnexpectedIssueLoading: "Тако забеляза неочакван проблем при зареждането на този изглед. Използвай действията по-долу, за да се възстановиш.",
    thisIsAKurotubeModalDialog: "Това е модален диалог в Черна Тръба с плавна 60FPS пролетна анимация, заключване на превъртането и последователно оформление на бутоните.",
    videoRemovedFromPlaylist: "Видеото е премахнато от плейлиста.",
    vocabularyDeleted: "Думата е изтрита от речника.",
    warningQualityLoweredDueToNetwork: "Предупреждение: Качеството е намалено поради мрежата!",
    youDoNotHavePermissionTo: "Нямаш разрешение да отмениш тази времева капсула.",
    youDoNotHavePermissionTo_2: "Нямаш разрешение да изтриеш този коментар.",
  },
  notifications: {
    simulate: "+ Симулирай",
    allNotificationsCleared: "Всички известия са изчистени",
    allNotificationsMarkedAsRead: "Всички известия са маркирани като прочетени",
    allWatchActivityAndCreatorUpdates: "Цялата активност при гледане и обновленията от създатели ще се появят тук.",
    browserNotificationPermissionIsDeniedEnable: "Разрешението за известия в браузъра е отказано. Включи го в настройките на сайта на браузъра.",
    building: "Изграждане...",
    bundleIntoDigest: "Обедини в дайджест",
    clearAll: "Изчисти всички",
    clearNotifications: "Изчисти известията",
    clearSearch: "Изчисти търсенето",
    digestIsCurrentlyPausedOrSnoozed: "Дайджестът в момента е паузиран или отложен.",
    digestSnoozedFor2Hours: "Дайджестът е отложен за 2 часа.",
    hideThisNotification: "Скрий това известие",
    items: "елемента",
    justNow: "Току-що",
    loadingMoreNotifications: "Зареждане на още известия...",
    localNotificationPermissionIsAvailableBut: "Разрешението за локални известия е налично, но VAPID / FCM фонов push не е конфигуриран в това локално изпълнение — дистанционният фонов push при затворено приложение изисква сървърно внедряване.",
    markAllAsRead: "Маркирай всички като прочетени",
    markAsUnread: "Маркирай като непрочетено",
    moveToDigest: "Премести в дайджест",
    muteChannel: "Заглуши канала",
    newText: "ново",
    newEpisodes: "нови епизода",
    newNotificationReceived: "Получено е ново известие!",
    newVideos: "нови видеа",
    noMatchingResults: "Няма съвпадащи резултати",
    noUnreadNotifications: "Няма непрочетени известия",
    notificationHidden: "Известието е скрито",
    notificationOptions: "Опции за известия",
    notificationRemoved: "Известието е премахнато",
    notificationSettings: "Настройки за известия",
    notificationsCleared: "Известията са изчистени",
    openFull: "Отвори напълно →",
    optionsMenu: "Меню с опции",
    priority: "Приоритет",
    priority_2: "Приоритет: ",
    quietHoursActive: "Тихите часове са активни",
    quietHoursFormatMustBeHh: "Форматът на тихите часове трябва да е ЧЧ:мм (00:00 - 23:59).",
    readAll: "Прочети всички",
    removeChannelPriority: "Премахни приоритета на канала",
    removePriority: "Премахни приоритета",
    searchNotifications: "Търси известия",
    searchNotifications_2: "Търси известия...",
    signInToSaveChannelRules: "Влез, за да запазиш правилата на канала.",
    signInToYourAccountTo: "Влез в акаунта си, за да запазиш предпочитанията за известия.",
    simulateIncomingNotification: "Симулирай входящо известие",
    smartDigest: "Умен дайджест",
    snooze2h: "Отложи с 2ч",
    tapToCollapse: "Докосни, за да свиеш",
    thisBrowserAndroidWebviewDoesNot: "Този браузър / Android WebView не поддържа Web Notification API. Сигналите все пак ще се доставят до известията ти в приложението.",
    unread: "Непрочетено",
    viewAllNotifications: "Виж всички известия",
    watchNow: "Гледай сега",
    webPushIsReadyToReceive: "Web Push е готов да получава известия, когато е разрешено.",
  },
  states: {
    aBExperimentNotFound: "A/B експериментът не е намерен.",
    aBVariantNotFound: "A/B вариантът не е намерен.",
    clipNotFoundOrHiddenBy: "Клипът не е намерен или е скрит от модерация.",
    commentOrPhotoCannotBeEmpty: "Коментарът или снимката не могат да бъдат празни.",
    componentFailedToLoad: "Компонентът не успя да се зареди",
    danmakuTextCannotBeEmpty: "Текстът на данмаку не може да бъде празен.",
    deviceIsStillOfflineCheckWi: "Устройството все още е офлайн. Провери Wi-Fi или самолетния режим.",
    duetRecordingFileIsEmptyOr: "Файлът със записа на дуета е празен или все още не е записан.",
    emptyFile0BytesPleaseChoose: "Празен файл (0 байта). Моля, избери валиден видео файл.",
    failedToChangeRole: "Неуспешна промяна на ролята",
    failedToCopyJson: "Неуспешно копиране на JSON",
    failedToDownloadFeed: "Неуспешно изтегляне на емисията.",
    failedToExportData: "Неуспешен експорт на данни: ",
    failedToJoinVoiceChat: "Неуспешно присъединяване към гласовия чат.",
    failedToLoadBundledDemoVideo: "Неуспешно зареждане на вградения демо видео ресурс",
    failedToLoadImageForCompression: "Неуспешно зареждане на изображението за компресиране",
    failedToLoadVideoSegment: "Неуспешно зареждане на видео сегмент!",
    failedToLoadXmlFeed: "Неуспешно зареждане на XML емисия.",
    failedToOpenMicrophone: "Неуспешно отваряне на микрофона.",
    failedToPublishReactionDuet: "Неуспешно публикуване на реакционен дует.",
    failedToReadOpmlFile: "Неуспешно четене на OPML файл.",
    failedToRecordCardReview: "Неуспешен запис на преглед на карта.",
    failedToRunOpmlImport: "Неуспешен OPML импорт.",
    failedToSubmitContribution: "Неуспешно изпращане на принос.",
    failedToSubmitHighlightVote: "Неуспешно изпращане на глас за акцент.",
    failedToSubmitReportPleaseSign: "Неуспешно изпращане на доклад. Моля, първо влез.",
    failedToSubmitSuggestion: "Неуспешно изпращане на предложение.",
    failedToUpdatePlaylist: "Неуспешно обновяване на плейлиста",
    failedToVote: "Неуспешно гласуване.",
    inboxEmpty: "Входящата кутия е празна",
    inputWithError: "Поле с грешка",
    interactiveEventNotFoundForThis: "Интерактивното събитие не е намерено за това видео.",
    kurotubeIsEngineeredWith60fpsPerformance: "Черна Тръба е изградена с 60FPS производителност, изолация на ErrorBoundary, многоезична поддръжка и отзивчиви оформления за телефони, таблети, десктопи и ултрашироки екрани.",
    loadingOembed: "Зареждане на oEmbed...",
    loadingPlaylists: "Зареждане на плейлисти...",
    loadingTopicPosts: "Зареждане на публикации по темата...",
    loadingXmlFeed: "Зареждане на XML емисия...",
    loadingYourStudyDeck: "Зареждане на твоята учебна колода...",
    loading: "Зареждане...",
    noCommunityMarkerSuggestionsForThis: "Все още няма предложения за общностни маркери за това видео.",
    noMomentClipsForThisEpisode: "Все още няма моментни клипове за този епизод",
    noNotesOrBookmarksYet: "Все още няма бележки или отметки",
    noPasskeysRegisteredOnThisAccount: "Все още няма регистрирани ключове за достъп в този акаунт.",
    noPublicItemsAvailableForThis: "Все още няма налични публични елементи за тази емисия.",
    noSavedPlaylistsYetCreateYour: "Все още няма запазени плейлисти. Създай първия си плейлист по-долу.",
    noSavedVocabularyYet: "Все още няма запазен речник",
    noVideosFromFollowedChannelsYet: "Все още няма видеа от последвани канали",
    noVideosInDatabaseYet: "Все още няма видеа в базата данни",
    noteContentOrBookmarkLabelCannot: "Съдържанието на бележката или етикетът на отметката не могат да бъдат празни.",
    offlineModeNoInternetConnectionShowing: "Офлайн режим — няма интернет връзка. Показват се запазени локални данни.",
    originalSourceVideoNotFound: "Оригиналното изходно видео не е намерено.",
    playlistNameCannotBeEmpty: "Името на плейлиста не може да бъде празно.",
    playlistNotFound: "Плейлистът не е намерен.",
    schemaValidationFailed: "Проверката на схемата е неуспешна",
    sourceVideoNotFound: "Изходното видео не е намерено.",
    studyCardNotFound: "Учебната карта не е намерена.",
    suggestionNotFound: "Предложението не е намерено.",
    thisPlaylistHasNoVideosYet: "Този плейлист все още няма видеа.",
    timeCapsuleCommentCannotBeEmpty: "Коментарът за времевата капсула не може да бъде празен.",
    timeCapsuleNotFound: "Времевата капсула не е намерена.",
    uploadingContribution: "Качване на принос...",
    useVideoOptionsToDownloadOffline: "Използвай опциите на видеото, за да изтеглиш офлайн.",
    userSessionNotFound: "Потребителската сесия не е намерена.",
    vocabularyEntryNotFound: "Записът в речника не е намерен.",
    wordOrPhraseCannotBeEmpty: "Думата или фразата не могат да бъдат празни.",
  },
  player: {
    follow: "+ Следвай",
    msg_1DayAgo: "преди 1 ден",
    about: "Относно",
    active: "активно",
    adaptsToVideoSourceResolutionScreen: "Адаптира се към резолюцията на видео източника и екрана",
    advanceLyrics025Seconds: "Премести текста с 0.25 секунди напред",
    audioDubbingTrack: "Песен за аудио дублаж",
    audioModeActive: "Аудио режимът е активен",
    audioTrackChanged: "Аудио песента е променена.",
    authenticationRequired: "Изисква се удостоверяване.",
    backToHome: "Назад към Начало",
    backToMenu: "Назад към менюто",
    backgroundPlay: "Възпроизвеждане във фонов режим",
    backgroundPlayDisabled: "Възпроизвеждането във фонов режим е изключено",
    backgroundPlayEnabled: "Възпроизвеждането във фонов режим е включено",
    beTheFirstToComment: "Бъди първият, който ще коментира!",
    beTheFirstToSuggest: "Бъди първият, който ще предложи",
    bedtimeModeActiveAutoplayPaused: "Режимът за лягане е активен — автоматичното възпроизвеждане е паузирано.",
    best560SecondHighlightMomentsStraight: "Най-добрите акценти от 5–60 секунди директно от вградения плейър",
    bookmarkSaved: "Отметката е запазена!",
    brightness: "Яркост",
    browserWirelessDisplayPickerAvailable: "Изборът на безжичен дисплей на браузъра е наличен.",
    bufferingVideo: "Буфериране на видеото",
    by: "от",
    canvasStreamIsNotSupportedOn: "Canvas потокът не се поддържа на това устройство.",
    captionFileIsInvalidAndCould: "Файлът с надписи е невалиден и не можа да бъде напълно анализиран.",
    cardTitleEGCharacterName: "Заглавие на карта (напр. име на герой, заглавие на OST...)",
    castTargetPromptCompleted: "Подканата за целево устройство за излъчване е завършена.",
    cellularNetworkDetectedChoosePlaybackQuality: "Открита е мобилна мрежа — избери качество на възпроизвеждане.",
    character: "Герой",
    checkingAudioDubbingTracks: "Проверка на песни за аудио дублаж...",
    clearScreen: "Изчисти екрана",
    clearSearch: "Изчисти търсенето",
    clearXRaySearch: "Изчисти търсенето в X-Ray",
    clipContainsSpoilers: "Клипът съдържа спойлери",
    clipDeleted: "Клипът е изтрит.",
    clipLinkCopiedToClipboard: "Връзката към клипа е копирана в клипборда!",
    clip: "Клип:",
    clippedBy: "Изрязан от",
    closeCard: "Затвори картата",
    closeComments: "Затвори коментарите",
    closeDescription: "Затвори описанието",
    closeDetails: "Затвори детайлите",
    closeEndScreen: "Затвори крайния екран",
    closeFeedback: "Затвори обратната връзка",
    closeLyricsPanel: "Затвори панела с текста",
    closeMenu: "Затвори менюто",
    closeMiniplayer: "Затвори мини плейъра",
    closeSignLanguageWindow: "Затвори прозореца за жестов език",
    closeXRay: "Затвори X-Ray",
    commentDeleted: "Коментарът е изтрит",
    commentPosted: "Коментарът е публикуван!",
    commentReported: "Коментарът е докладван",
    communityClips: "Общностни клипове",
    communityTrackContributors: "Сътрудници по общностни песни",
    containsSpoiler: "Съдържа спойлер",
    containsSpoilers: "Съдържа спойлери",
    contributionsHub: "Център за приноси →",
    copyFailed: "Копирането е неуспешно",
    createShortNow: "Създай Short сега",
    creatorAuthenticationRequired: "Изисква се удостоверяване на създател.",
    creatorsCanUploadLrcEnhancedLrc: "Създателите могат да качват .LRC, подобрен LRC (<мм:сс.хх>) или .VTT файлове чрез Мениджъра на песни в Студиото.",
    dailyShortsLimitReached: "Достигнат е дневният лимит за Shorts",
    danmakuIsDisabledByTheCreator: "Данмаку е изключен от създателя.",
    danmuColor: "Цвят на данму:",
    danmuCopied: "Данму е копирано",
    danmuDisabled: "Данму е изключено",
    danmuLiked: "Данму е харесано",
    danmuPosted: "Данму е публикувано!",
    danmuReported: "Данму е докладвано",
    danmuSent: "Данму е изпратено!",
    danmuUnliked: "Харесването на данму е премахнато",
    defaultView: "Изглед по подразбиране",
    delayLyrics025Seconds: "Забави текста с 0.25 секунди",
    describeTypoTranslationFixOrTiming: "Опиши правописна грешка, корекция на превод или отместване във времето...",
    describeYourFeedbackOrIssue: "Опиши своя отзив или проблем...",
    dislike: "Не харесвам",
    dismissReminder: "Отхвърли напомнянето",
    donTRecommendThisChannel: "Не препоръчвай този канал",
    downloadBlockedWiFiOnlyDownload: "Изтеглянето е блокирано: политиката за изтегляне само през Wi-Fi е активна при мобилна мрежа.",
    editedApprovedByOwner: "Редактирано и одобрено от собственика.",
    embedUnavailable: "Вграждането не е налично",
    embeddingIsNotAllowedForThis: "Вграждането не е разрешено за това видео.",
    endS: "Край (с)",
    endSeconds: "Край (секунди)",
    endScreenRecommendations: "Препоръки за краен екран",
    endTimeMustBeGreaterThan: "Крайното време трябва да е по-голямо от началното.",
    enterParentalPin: "Въведи родителски PIN",
    errorLoadingMedia: "Грешка при зареждане на медия.",
    exitFullscreen: "Излез от цял екран",
    exitFullscreenKaraokeView: "Излез от караоке изгледа на цял екран",
    expandPlayer: "Разшири плейъра",
    factDescriptionOrContextForThis: "Описание на факт или контекст за този времеви печат...",
    failedSendingFeedback: "Неуспешно изпращане на обратна връзка",
    failedToCancelTimeCapsule: "Неуспешно отменяне на времевата капсула.",
    failedToCaptureVideoFrame: "Неуспешно заснемане на кадър от видеото.",
    failedToCreateScreenshotImageFile: "Неуспешно създаване на файл с изображение на екранна снимка.",
    failedToDeleteClip: "Неуспешно изтриване на клип.",
    failedToLoadEmbedPlayer: "Неуспешно зареждане на плейъра за вграждане.",
    failedToLoadLyricsFile: "Неуспешно зареждане на файла с текста.",
    failedToLoadLyricsTrack: "Неуспешно зареждане на песента с текста.",
    failedToLoadShortVideo: "Неуспешно зареждане на Short видео",
    failedToPostComment: "Неуспешно публикуване на коментар",
    failedToRecordVideoLoop: "Неуспешен запис на видео цикъл.",
    failedToRestartInteractiveStoryPath: "Неуспешно рестартиране на интерактивния път на историята.",
    failedToSaveNote: "Неуспешно запазване на бележка.",
    failedToSaveOffline: "Неуспешно запазване офлайн",
    failedToScheduleTimeCapsule: "Неуспешно планиране на времева капсула.",
    failedToSendXRaySuggestion: "Неуспешно изпращане на предложение за X-Ray.",
    failedToUpdateTimeCapsule: "Неуспешно обновяване на времевата капсула.",
    featuredClip: "Препоръчан клип",
    follow_2: "Следвай",
    followYourFavoriteCreatorsSoTheir: "Следвай любимите си създатели, така че кратките им видеа да се появяват в този раздел.",
    followers: "Последователи",
    following: "Следвани",
    frameSavedToDevice: "Кадърът е запазен на устройството.",
    fullscreen: "Цял екран",
    fullscreenKaraokeMode: "Караоке режим на цял екран",
    fullscreenKaraokeMode_2: "Караоке режим на цял екран",
    hiddenFromRecommendations: "Скрито от препоръките",
    highlights: "Акценти",
    highlightsReelFinishedPlaying: "Възпроизвеждането на лентата с акценти приключи.",
    includeActiveSubtitleOverlay: "Включи активно наслагване на субтитри",
    instrumentalMode: "Инструментален режим",
    instrumentalUnavailable: "Инструменталът не е наличен",
    invalidCaptionFile: "Невалиден файл с надписи:",
    invalidVideoId: "Невалиден ID на видео.",
    invalidXRayCardCategory: "Невалидна категория на X-Ray карта.",
    invalidXRayCardImageUrl: "Невалиден URL на изображение на X-Ray карта.",
    jumpTo: "Прескочи към",
    kurotubeClip: "Клип от Черна Тръба",
    likeClip: "Харесай клип",
    likeShort: "Харесай Short",
    linkCopiedToClipboard: "Връзката е копирана в клипборда",
    linkMustBeAValidHttp: "Връзката трябва да е валиден http(s) URL или вътрешен маршрут (/watch/...).",
    loadingAndParsingLyrics: "Зареждане и анализ на текста...",
    loadingKurotubeEmbedPlayer: "Зареждане на плейър за вграждане от Черна Тръба...",
    loadingKurotubeShorts916: "Зареждане на Shorts 9:16 от Черна Тръба...",
    loadingSubtitleLanguages: "Зареждане на езици за субтитри...",
    loadingVideo: "Зареждане на видеото...",
    locationSetting: "Местоположение / Настройка",
    lockScreen: "Заключи екрана",
    lockedTapLock: "Заключено • Докосни ключалката",
    loopMax5s: "Цикъл (макс. 5с)",
    loopDuration: "Продължителност на цикъла",
    loopThisLine: "Повтаряй този ред:",
    lyrics: "Текст",
    lyricsFileContentIsEmptyOr: "Съдържанието на файла с текста е празно или нечетимо.",
    lyricsFormatWarnings: "Предупреждения за формат на текста",
    manageTimeSettings: "Управлявай настройките за време",
    markDanmuAsSpoiler: "Маркирай данму като спойлер",
    markdownNoteSaved: "Markdown бележката е запазена!",
    markedAsNotInterested: "Маркирано като „Не ме интересува“",
    mediarecorderRecordingIsNotSupportedOn: "Записът с MediaRecorder не се поддържа в този браузър.",
    minimizeToMiniplayer: "Минимизирай до мини плейър",
    musicOst: "Музика / OST",
    newText: "Ново",
    nextEpisode: "Следващ епизод",
    noCastDevicesFoundOnCurrent: "Няма намерени устройства за излъчване в текущата мрежа.",
    noClipsPublishedYet: "Все още няма публикувани клипове",
    noInstrumentalAudioTrackProvidedBy: "Създателят не е предоставил инструментална аудио песен.",
    noLiveShortsRightNow: "В момента няма Shorts на живо",
    noLyricsTrackYet: "Все още няма песен с текст",
    noMessagesInTheWaitingRoom: "Все още няма съобщения в чакалнята. Поздрави създателя и другите зрители!",
    noNativeCastReceiverAvailableIn: "Няма наличен вграден приемник за излъчване в този WebView.",
    noShortsFromFollowedChannelsYet: "Все още няма Shorts от последвани канали",
    noSyncedLyricsHaveBeenAdded: "Все още не са добавени синхронизирани текстове към това видео.",
    noValidTimestampedLyricLinesFound: "Няма намерени валидни редове с текст с времеви печати в тази песен.",
    noXRayCardsMatchYour: "Няма X-Ray карти, отговарящи на филтъра ти.",
    notInterested: "Не ме интересува",
    noteTheCreatorHasNotUploaded: "Бележка: Създателят все още не е качил специална инструментална аудио песен за това видео.",
    nowShowing: "СЕГА СЕ ПОКАЗВА",
    onlyTheVideoOwnerCanEdit: "Само собственикът на видеото може да редактира официални X-Ray карти.",
    onlyTheVideoOwnerCanModerate: "Само собственикът на видеото може да модерира предложения за X-Ray карти.",
    openAnyVideoAndPressThe: "Отвори произволно видео и натисни бутона „Клип“ в плейъра, за да изрежеш сегмент от 5–60 секунди.",
    openSourceVideo: "Отвори изходното видео",
    original: "Оригинал",
    originalAudio: "Оригинално аудио",
    originalAudio_2: "Оригинално аудио",
    originalBy: "Оригинал от ",
    originalVideo: "Оригинално видео",
    originalVideoResolutionStream: "Поток с оригинална резолюция на видеото",
    ownerDisabledCapturesForThisVideo: "Собственикът е изключил заснемането за това видео.",
    pauseVideo: "Паузирай видеото",
    pictureInPictureIsDisabledIn: "Картина в картината е изключена в настройките за възпроизвеждане.",
    pictureInPictureUnavailable: "Картина в картината не е налична",
    playClipSegment: "Пусни сегмент от клип",
    playShort: "Пусни Short",
    playVideo: "Пусни видеото",
    playbackEnded: "Възпроизвеждането приключи.",
    playbackFeedbackSubmitted: "Обратната връзка за възпроизвеждането е изпратена!",
    playbackPosition: "Позиция на възпроизвеждане",
    playerSettings: "Настройки на плейъра",
    playingVideo: "Възпроизвеждане на видео.",
    position: "Позиция",
    premiereLive: "Премиера на живо",
    premiereWaitingRoom: "ЧАКАЛНЯ ЗА ПРЕМИЕРА",
    preparingMedia: "Подготовка на медия...",
    quickShare: "Бързо споделяне",
    readyToScanForRemotePlayback: "Готово за сканиране за дистанционно възпроизвеждане / външен дисплей.",
    recordedLoopOutputIsEmptyEnsure: "Записаният изход на цикъла е празен. Увери се, че видеото се възпроизвежда и поддържа CORS.",
    reference: "Референция",
    rejectedByVideoOwner: "Отхвърлено от собственика на видеото.",
    releaseToMinimize: "Пусни, за да минимизираш",
    resetLyricsOffset: "Нулирай отместването на текста",
    resizeSignLanguageWindow: "Преоразмери прозореца за жестов език",
    restart: "Рестартирай",
    retakeFrame: "Заснеми кадъра отново",
    revealClip: "Покажи клипа",
    revealVideo: "Покажи видеото",
    sceneXRay: "X-Ray на сцената",
    scheduledPremiere: "Планирана премиера:",
    screenLockedTapLockToUnlock: "Екранът е заключен. Докосни ключалката, за да отключиш.",
    screenshotFrame: "Кадър на екранна снимка",
    screenshotQuickSharingIsActive: "Бързото споделяне на екранни снимки е активно",
    searchCharactersVoiceActorsMusicOr: "Търси герои, актьори озвучители, музика или любопитни факти...",
    searchClipTitleSourceVideoOr: "Търси заглавие на клип, изходно видео или създател...",
    searchClips: "Търси клипове",
    searchShorts: "Търси Shorts",
    searchTitleCreatorOrTag: "Търси заглавие, създател или #етикет...",
    segments: "Сегменти",
    selectAudioTrack: "Избери аудио песен",
    selectLyricsTrack: "Избери песен с текст",
    selectSubtitles: "Избери субтитри",
    send: "Изпрати",
    sendComment: "Изпрати коментар",
    sendFeedback: "Изпрати обратна връзка",
    sendShortsFeedback: "Изпрати обратна връзка за Shorts",
    sent: "Изпратено!",
    settingsMenu: "Меню с настройки",
    shareClip: "Сподели клип",
    shortDescription: "Кратко описание",
    shortNotFound: "Short не е намерен",
    shortSubtitleOptionalEGCv: "Кратък субтитър (по желание, напр. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Изисква се кратко описание на X-Ray картата.",
    shortsOptions: "Опции за Shorts",
    shortsVideoOptions: "Опции за Shorts видео",
    showAllShorts: "Покажи всички Shorts",
    showScreenUi: "Покажи интерфейса на екрана",
    showShort: "Покажи Short",
    showUi: "Покажи интерфейса",
    sign: "Подпиши",
    signInToBlock: "Влез, за да блокираш",
    signInToFollow: "Влез, за да следваш",
    signInToLikeClips: "Влез, за да харесваш клипове.",
    signInToReact: "Влез, за да реагираш",
    signInToReport: "Влез, за да докладваш",
    signInToSaveStoryChoices: "Влез, за да запазиш изборите в историята.",
    signInToSendPremiereChat: "Влез, за да изпратиш чат за премиерата.",
    signInWithAnActiveAccount: "Влез с активен акаунт, за да управляваш X-Ray карти.",
    signInWithAnActiveAccount_2: "Влез с активен акаунт, за да изпратиш предложение за X-Ray карта.",
    signLanguageInterpreter: "Преводач на жестов език",
    signLanguageWindowUseArrowKeys: "Прозорец за жестов език (използвай стрелките, за да го преместиш)",
    skip: "Пропусни",
    sleepModeActiveAutoPlayPaused: "Режимът на сън е активен — автоматичното възпроизвеждане е паузирано.",
    sleepTimerFinishedPlaybackPaused: "Таймерът за сън приключи, възпроизвеждането е паузирано.",
    spoilerGuardActiveTapToReveal: "Пазачът срещу спойлери е активен — докосни видеото, за да го покажеш",
    spoilerGuardIsHidingThisShort: "Пазачът срещу спойлери крие този Short, за да защити изживяването ти при гледане.",
    spoilerHeavyVideo: "Видео с много спойлери",
    startS: "Начало (с)",
    startAndEndTimesMustBe: "Началното и крайното време трябва да са неотрицателни числа.",
    stopLoop: "Спри цикъла",
    style: "Стил:",
    subOff: "Субтитри изкл.",
    submitToModerationQueue: "Изпрати в опашката за модерация",
    submittingSuggestion: "Изпращане на предложение...",
    subtitleFeedback: "Обратна връзка за субтитри",
    subtitleFeedbackSent: "Обратната връзка за субтитри е изпратена!",
    subtitlesChanged: "Субтитрите са променени.",
    subtitlesOff: "Субтитрите са изключени",
    suggestCard: "Предложи карта",
    suggestXRayCardToCreator: "Предложи X-Ray карта на създателя",
    switchToVideo: "Превключи към видео",
    switchedBackToOriginalVocals: "Върнато към оригиналните вокали",
    switchedToOriginalAudioText: "Превключено към оригинално аудио и текст",
    syncAdjustment: "Настройка на синхронизацията",
    syncedLyricsKaraoke: "Синхронизиран текст и караоке",
    syncedLyricsKaraokeMode: "Режим на синхронизиран текст и караоке",
    tapPlayToStartPlayback: "Докосни „Пусни“, за да започнеш възпроизвеждане",
    tapToReveal: "Докосни, за да покажеш",
    tapToRevealClip: "Докосни, за да покажеш клипа",
    tapToRevealThisXRay: "Докосни, за да покажеш тази X-Ray информация",
    theVideoOwnerDisabledFrameLoop: "Собственикът на видеото е изключил заснемането на кадри и цикли за това видео.",
    theaterMode: "Театрален режим",
    thisSdhSubtitleTrackHasA: "Тази SDH песен със субтитри има повреден или невалиден формат на времеви печат.",
    thisVideoDoesNotHaveAny: "Това видео все още няма песни със субтитри на нито един език.",
    thisVideoIsMarkedAsSpoiler: "Това видео е маркирано от създателя си като с много спойлери.",
    thisVideoOnlyProvidesOriginalAudio: "Това видео предоставя само оригинално аудио без допълнителни песни за дублаж.",
    thisWebviewDoesNotExposeNative: "Този WebView не предоставя вграден Remote Playback API. Копирай връзката по-долу, за да я отвориш на TV или външен плейър.",
    timeCapsuleCancelled: "Времевата капсула е отменена.",
    timeCapsuleScheduled: "Времевата капсула е планирана!",
    timeCapsuleUpdated: "Времевата капсула е обновена.",
    toChat: "Към чата",
    toggleSignLanguagePip: "Превключи PiP за жестов език",
    toggleSubtitles: "Превключи субтитрите",
    translation: "Превод",
    trending: "Актуални",
    tryAgain: "Опитай отново",
    unavailable: "Налично",
    unlockScreen: "Отключи екрана",
    unlockViaLevelOrCoinShop: "Отключи чрез ниво или магазина за монети",
    unlockWithPin: "Отключи с PIN",
    unmute: "Включи звука",
    upNext: "Следва",
    uploaded: "Качено",
    verifiedCreator: "Проверен създател",
    verifyPinExtend: "Потвърди PIN и удължи",
    videoEnded: "Видеото приключи",
    videoFailedToLoadCheckConnection: "Видеото не успя да се зареди. Провери връзката или презареди.",
    videoFramePreview: "Преглед на кадър от видеото",
    videoIsNotReadyToCapture: "Видеото не е готово за заснемане.",
    videoLoopSaved: "Видео цикълът е запазен.",
    videoMiniplayer: "Мини плейър за видео",
    videoPaused: "Видеото е паузирано",
    videoPaused_2: "Видеото е паузирано.",
    videoPlaying: "Видеото се възпроизвежда",
    videoQuality: "Качество на видеото",
    videoSceneXRay: "X-Ray на видео сцената",
    videoSourceDoesNotAllowCanvas: "Видео източникът не позволява запис чрез Canvas (CORS).",
    videoSourceIsRestrictedByCors: "Видео източникът е ограничен от CORS, затова кадърът не може да бъде експортиран.",
    viewOriginal: "Виж оригинала",
    viewReset: "Нулирай изгледа",
    vocalsOffInstrumental: "Вокали: Изкл. (инструментал)",
    voiceActor: "Актьор озвучител",
    volume: "Сила на звука",
    waitingRoomActive: "Чакалнята е активна",
    watchFull: "Гледай цялото",
    watchLater: "Гледай по-късно",
    watchOnKurotube: "Гледай в Черна Тръба",
    watchPartyRoom: "Стая за съвместно гледане",
    watching: "гледат",
    webpCompact: "WebP (компактен)",
    willPauseAtEndOfEpisode: "Ще паузира в края на епизода",
    writeAComment: "Напиши коментар...",
    writeALiveChatMessage: "Напиши съобщение в чата на живо...",
    xRayCardSuggestionNotFound: "Предложението за X-Ray карта не е намерено.",
    xRayCardSuggestionSentTo: "Предложението за X-Ray карта е изпратено в опашката за преглед от създателя.",
    xRayCardTitleIsRequired: "Изисква се заглавие на X-Ray карта.",
    xRayCardTitleMustBe: "Заглавието на X-Ray картата трябва да е 80 символа или по-малко.",
    xRayVideoInfo: "X-Ray информация за видеото",
  },
  downloads: {
    allOfflineVideosRemoved: "Всички офлайн видеа са премахнати",
    allOfflineVideosWereRemovedDownload: "Всички офлайн видеа бяха премахнати. Изтегли любимите си видеа, за да ги гледаш без мобилни данни.",
    deleteAllDownloadedVideos: "Да се изтрият ли всички изтеглени видеа?",
    downloadPausedBecauseDownloadOverWi: "Изтеглянето е паузирано, защото „Изтегляне само през Wi-Fi“ е включено при мобилна връзка.",
    downloaded: "Изтеглено",
    downloads: "Изтегляния",
    fileSize: "Размер на файла",
    formatCodec: "Формат и кодек",
    free: "Свободно",
    internalAppStorage: "Вътрешно хранилище на приложението",
    loadingMoreDownloadedVideos: "Зареждане на още изтеглени видеа...",
    manage: "Управлявай",
    noDownloadedVideosYet: "Все още няма изтеглени видеа",
    noOfflineVideosToPlay: "Няма офлайн видеа за възпроизвеждане",
    offlineDemoDownloadsRestored: "Офлайн демо изтеглянията са възстановени",
    offlineFileDetails: "Детайли за офлайн файл",
    offlineVideoOptions: "Опции за офлайн видео",
    playAll: "Пусни всички",
    playOfflineVideo: "Пусни офлайн видео",
    playingOffline: "Възпроизвеждане офлайн",
    removeFromOfflineStorage: "Премахни от офлайн хранилището",
    restoreOfflineDemoCollection: "Възстанови офлайн демо колекцията",
    smartRecommendedDownloads: "Умни препоръчани изтегляния",
    storage: "Хранилище",
    targetQuality: "Целево качество",
    title: "Заглавие",
    videosBelowCanBePlayedAnytime: "Видеата по-долу могат да се възпроизвеждат по всяко време без интернет връзка или мобилни данни.",
    wiFiOnlyOn: "Само Wi-Fi е вкл.",
    yesDeleteAll: "Да, изтрий всички",
  },
  community: {
    attachment: "[Приложение]",
    add: "+ Добави",
    addWatchlist: "+ Добави списък за гледане",
    msg_1Hour: "+1 час",
    msg_30Coins: "+30 монети",
    msg_1TapFill: "Попълване с 1 докосване",
    msg_100Completed: "100% завършено",
    msg_15Seconds: "15 секунди",
    msg_2DaysAgo: "преди 2 дни",
    msg_25VotingOptions: "2–5 опции за гласуване",
    msg_30Seconds: "30 секунди",
    msg_5DaysAgo: "преди 5 дни",
    msg_5Seconds: "5 секунди",
    msg_60Seconds: "60 секунди",
    accept: "Приеми",
    acceptRequest: "Приеми заявката",
    accountIsRestricted: "Акаунтът е ограничен.",
    activeTitles: "Активни заглавия",
    addAShortNoteOptional: "Добави кратка бележка (по желание)...",
    addChannels: "Добави канали",
    addPoll: "Добави анкета",
    addToCategory: "Добави към категория",
    addToPlaylist: "Добави към плейлист",
    addYourQuoteComment: "Добави своя цитиран коментар...",
    addedToWatchLater: "Добавено в „Гледай по-късно“",
    airing: "В ЕФИР",
    airingNow: "В момента в ефир",
    allHours: "Всички часове",
    allSubscriptions: "Всички абонаменти",
    allowFollowersToParticipateBySending: "Позволи на последователите да участват, като изпращат публикации и отговори",
    allowFollowersToSubmitPostsIn: "Позволи на последователите да изпращат публикации в раздела ти „Публикации“",
    analytics: "Аналитика",
    animatedGifBannerUploaded: "Анимиран GIF банер е качен!",
    animationAndSeriesCollectionsCuratedBy: "Анимационни и серийни колекции, подбрани от създателя.",
    animeSeries: "Аниме / Поредици",
    animeFanClubsCuratedTopicsChat: "Аниме фен клубове, подбрани теми, чат стаи и събития за съвместно гледане.",
    appearanceIdentityStudioLinks: "Външен вид, идентичност и връзки към студиото",
    approved50Exp: "Одобрено (+50 EXP)",
    archiveChat: "Архивирай чата",
    attachImage: "Прикачи изображение",
    attachKurotubeVideo: "Прикачи видео от Черна Тръба",
    attachPhoto: "Прикачи снимка",
    attachVideo: "Прикачи видео",
    attachedVideo: "Прикачено видео",
    attachment_2: "Приложение",
    audioDubbing: "Аудио дублаж",
    autoPublish: "Автоматично публикуване",
    autoPublishSchedule: "График за автоматично публикуване",
    automaticallySyncedForEveryVideoAnd: "Автоматично синхронизирано за всяко видео и Short, което гледаш.",
    avatarUpdated: "Аватарът е обновен!",
    backToCircleDirectory: "Назад към директорията с кръгове",
    backToMessagesList: "Назад към списъка със съобщения",
    backToProfileMenu: "Назад към менюто на профила",
    backToSeriesHub: "Назад към центъра за поредици",
    backToToday: "Назад към Днес",
    banFromCircle: "Блокирай от кръга",
    bannedMembers: "Блокирани членове",
    bannerSafeArea: "Безопасна зона на банера",
    beFriendlyRespectFellowMembersNo: "Бъди любезен и уважавай останалите членове\nБез спойлери без етикет",
    beFriendlyAndRespectFellowMembers: "Бъди любезен и уважавай останалите членове.",
    blockUser: "Блокирай потребител",
    bookmarkFavoriteTimestamp: "Отметка на любим времеви печат",
    bookmarkMomentStartSec: "Начало на момент за отметка (сек)",
    braveSoulGoForgeThoseTrending: "Смела душа! Върви и създай тези актуални коментари!",
    broadcasts: "излъчвания",
    byPopularity: "По популярност",
    calendar: "Календар",
    cannotSanctionTheCircleOwner: "Собственикът на кръга не може да бъде санкциониран.",
    cannotSendMessageDueToAn: "Съобщението не може да бъде изпратено поради активно блокиране.",
    cannotStartAConversationBecauseOne: "Разговорът не може да започне, защото едната страна е блокирала другата.",
    canvasIsUnavailableInNonBrowser: "Canvas не е наличен в небраузърна среда.",
    capsuleTimezone: "Часова зона на капсулата",
    categories: "Категории",
    categoriesMenu: "Меню с категории",
    categoriesOfChannels: "Категории канали",
    categorizeThisChannelForEasierAccess: "Категоризирай този канал за по-лесен достъп",
    categoryDeleted: "Категорията е изтрита.",
    categoryFilter: "Филтър по категория:",
    categoryNameCannotBeEmpty: "Името на категорията не може да бъде празно.",
    categoryOptions: "Опции за категория",
    categoryTitle: "Заглавие на категория...",
    categoryUpdated: "Категорията е обновена!",
    ch: "кан.",
    changeBanner: "Смени банера",
    changeWatchlistStatus: "Промени статуса в списъка за гледане",
    channelBannerUpdated: "Банерът на канала е обновен!",
    channelBio: "Биография на канала",
    channelBioMax3000Words: "Биография на канала — макс. 3000 думи",
    channelCategoriesUpdated: "Категориите на канала са обновени!",
    channelClub: "Клуб на канала",
    channelCommunityLinkCopiedToClipboard: "Връзката към общността на канала е копирана в клипборда!",
    channelDisplayName: "Показвано име на канала",
    channelIdentity: "Идентичност на канала",
    channelLinkCopiedToClipboard: "Връзката към канала е копирана в клипборда!",
    channelName: "Име на канала",
    channelNameCannotBeEmpty: "Името на канала не може да бъде празно",
    channelNotFound: "Каналът не е намерен",
    channelSavedToCategory: "Каналът е запазен в категория!",
    channelUrl: "URL на канала",
    channels: "канали",
    channelsSelected: "избрани канала",
    channelsYouFollowAreHiddenFrom: "Каналите, които следваш, са скрити от посетителите",
    chatAttachment: "Приложение към чат",
    chatRoomIsQuietSayHello: "В чат стаята е тихо. Поздрави членовете!",
    chatRoomModerationRules: "Модерация и правила на чат стаята",
    chatRooms: "Чат стаи",
    choosePhotoFromDevice: "Избери снимка от устройството",
    chooseVideoToSend: "Избери видео за изпращане",
    circleBanRemoved: "Блокирането в кръга е премахнато.",
    circleCategory: "Категория на кръга",
    circleInviteCode: "Код за покана в кръг",
    circleModerationSettingsSaved: "Настройките за модерация на кръга са запазени!",
    circleName: "Име на кръга",
    circleNameIsRequired: "Изисква се име на кръга.",
    circleNotFound: "Кръгът не е намерен.",
    circleOwnerCannotLeaveBeforeDeleting: "Собственикът на кръга не може да напусне, преди да изтрие или прехвърли собствеността.",
    circleRules: "Правила на кръга",
    circleRules1PerLine: "Правила на кръга (1 на ред)",
    circlesCommunities: "Кръгове и общности",
    claimEpisodeTranslationOrVoiceDubbing: "Поеми куестове за превод на епизоди или гласов дублаж, качи песента си и спечели награди на гилдията след одобрение от създателя.",
    claimedBy: "Поет от",
    classicBroadcastAlmanac: "Класически алmanах за излъчвания",
    clipsMoments: "Клипове и моменти",
    closeComposer: "Затвори редактора",
    closeForm: "Затвори формата",
    closeImage: "Затвори изображението",
    closeOptions: "Затвори опциите",
    closePreview: "Затвори прегледа",
    collapseReplies: "Свий отговорите",
    collectionOfVideosYouHaveLiked: "Колекция от видеа, които си харесал.",
    commentCannotBeEmpty: "Коментарът не може да бъде празен.",
    commentOptions: "Опции за коментар",
    commentsDanmaku: "Коментари / Данмаку",
    commentsAreTurnedOffByThe: "Коментарите са изключени от създателя за това видео.",
    communityRequested: "Заявено от общността",
    communityScoreDistribution: "Разпределение на общностните оценки",
    communitySettings: "Настройки на общността",
    completed: "Завършено",
    connectedLinks: "Свързани връзки",
    contextNoteOrTranslationStyle: "Контекстна бележка или стил на превод...",
    contributionNotFound: "Приносът не е намерен.",
    contributionsAreDisabledByTheVideo: "Приносите са изключени от собственика на видеото.",
    conversationArchived: "Разговорът е архивиран.",
    conversationNotFound: "Разговорът не е намерен.",
    conversations: "Разговори",
    copyInviteCode: "Копирай кода за покана",
    create: "Създай",
    createCategory: "Създай категория",
    createCircle: "Създай кръг",
    createGroup: "Създай група",
    createGroupChat: "Създай групов чат",
    createGroupChatMax50: "Създай групов чат (макс. 50)",
    createNewChatRoom: "Създай нова чат стая",
    createNewCommunityCircle: "Създай нов общностен кръг",
    createNewPlaylist: "Създай нов плейлист",
    createPoll: "Създай анкета",
    createPoll_2: "Създай анкета",
    createPost: "Създай публикация",
    createTrackQuest: "Създай куест за песен",
    createYourFirstCircleForAnime: "Създай първия си кръг за аниме, теми за дискусия или фен клубове на канали!",
    creatorViewerOnKurotube: "Създател и зрител в Черна Тръба.",
    creatorLiveStreamsWillAppearHere: "Предаванията на живо на създателя ще се появят тук автоматично.",
    creatorQuickTemplates: "Бързи шаблони за създатели",
    curatedMultiSeasonEpisodesAutoTracked: "Подбрани многосезонни епизоди, автоматично проследяван напредък и управление на списъка за гледане.",
    curatedVideoAndAnimationCreatorOn: "Подбран видео и анимационен създател в Черна Тръба.",
    daytime: "Дневно време",
    decline: "Откажи",
    declineRequest: "Откажи заявката",
    deleteCategory: "Изтрий категория",
    deleteComment: "Изтрий коментар",
    deleteMessage: "Изтрий съобщение",
    deletePost: "Изтрий публикация",
    demoteToMember: "Понижи до член",
    describeTheFocusOfThisCircle: "Опиши фокуса на този кръг...",
    directMessages: "Директни съобщения",
    discoverSeries: "Открий поредици",
    discussion: "Дискусия",
    discussionPosted: "Дискусията е публикувана!",
    dislikeComment: "Не харесвай коментара",
    dismissCard: "Отхвърли картата",
    doesNotMeetSyncOrAudio: "Все още не отговаря на стандартите за синхронизация или качество на аудиото.",
    downloadPausedBecauseDownloadOverWi: "Изтеглянето е паузирано, защото „Изтегляне само през Wi-Fi“ е включено при мобилна мрежа.",
    downloadPausedBecauseDownloadOverWi_2: "Изтеглянето е паузирано, защото режимът „Изтегляне само през Wi-Fi“ е активен при мобилна мрежа.",
    downloadPngMemoryCard: "Изтегли PNG карта със спомен",
    downloadVideoSaveOffline: "Изтегли видео (запази офлайн)",
    dropped: "Прекратено",
    dubbingAudioFormatMustBeMp3: "Форматът на дублажния аудио файл трябва да е .mp3, .wav, .ogg, .webm, .m4a или .mp4.",
    dynamicPost: "Динамична публикация",
    earlier: "По-рано",
    editCategory: "Редактирай категория",
    editCategory_2: "Редактирай категория",
    editChannel: "Редактирай канал",
    editMessage: "Редактирай съобщение",
    editPost: "Редактирай публикация",
    editPost_2: "Редактирай публикация",
    editTimeCapsule: "Редактирай времева капсула",
    edited: "редактирано",
    editingMessage: "Редактиране на съобщение...",
    emojiReaction: "Емоджи реакция",
    enterACircleInviteCode: "Въведи код за покана в кръг.",
    episodeTitleAndReferenceVideoAre: "Изискват се заглавие на епизод и референтно видео.",
    episodes: "епизода",
    episodesWatched: "гледани епизода",
    eventNotFound: "Събитието не е намерено.",
    eventTitle: "Заглавие на събитието",
    exampleMangaSpoilers: "пример: спойлери-за-манга",
    exampleMechaAnimeFanClub: "Пример: Фен клуб за меха аниме",
    exampleSpecialEpisodeWatchParty: "Пример: Съвместно гледане на специален епизод",
    exploreCircles: "Разгледай кръгове",
    exploreVideos: "Разгледай видеа",
    failedToCreateCircle: "Неуспешно създаване на кръг.",
    failedToCreateEvent: "Неуспешно създаване на събитие.",
    failedToCreateGroup: "Неуспешно създаване на група.",
    failedToCreateQuestRequest: "Неуспешно създаване на заявка за куест.",
    failedToCreateRoom: "Неуспешно създаване на стая.",
    failedToExportMemoryCard: "Неуспешен експорт на карта със спомен.",
    failedToGenerateMemoryPng: "Неуспешно генериране на PNG със спомен.",
    failedToImportPlaylistsJson: "Неуспешен импорт на плейлисти JSON.",
    failedToInitialize2dCanvasContext: "Неуспешно инициализиране на 2D Canvas контекст.",
    failedToPostSeriesDiscussion: "Неуспешно публикуване на дискусия за поредица.",
    failedToProcessAvatar: "Неуспешна обработка на аватар: ",
    failedToProcessBanner: "Неуспешна обработка на банер: ",
    failedToProcessQuestClaim: "Неуспешна обработка на иск за куест.",
    failedToQuoteRepost: "Неуспешно цитирано споделяне.",
    failedToRenderMemoryCardPreview: "Неуспешно визуализиране на прегледа на карта със спомен.",
    failedToRepost: "Неуспешно повторно споделяне.",
    failedToSavePost: "Неуспешно запазване на публикация.",
    failedToSaveProfile: "Неуспешно запазване на профил",
    failedToSaveSettings: "Неуспешно запазване на настройките.",
    failedToSendChatRoomMessage: "Неуспешно изпращане на съобщение в чат стаята.",
    failedToSendComment: "Неуспешно изпращане на коментар.",
    failedToSendMessage: "Неуспешно изпращане на съобщение.",
    failedToSendToThisUser: "Неуспешно изпращане до този потребител.",
    failedToShareVideoToChat: "Неуспешно споделяне на видео в чата.",
    failedToUnfollow: "Неуспешно отписване",
    failedToUpdateFollowStatus: "Неуспешно обновяване на статуса на следване",
    failedToUpdateMembership: "Неуспешно обновяване на членството.",
    failedToUpdateWatchlist: "Неуспешно обновяване на списъка за гледане.",
    fanForum: "Фен форум",
    fanForumOpenFollowersCanAlso: "Фен форумът е отворен — последователите също могат да създават публикации.",
    featuredAnimatedSeriesOnKurotube: "Препоръчана анимационна поредица в Черна Тръба.",
    featuredPostPinnedToTop: "Препоръчана публикация, закачена най-отгоре",
    flashbackOfWatchedVideosMomentClips: "Спомени от гледани видеа, моментни клипове и значки от предишни години",
    followAtLeast1SeriesFirst: "Първо следвай поне 1 поредица, за да експортираш графици в календара си (.ics).",
    followCreatorsFirstToAddThem: "Първо следвай създатели, за да ги добавиш към категория.",
    followThisChannel: "следвай този канал",
    followYourFavoriteCreatorsBelowSo: "Следвай любимите си създатели по-долу, за да се появят директно в списъка ти с абонаменти и категории.",
    followedChannelsHaveNoVideoUploads: "Последваните канали все още нямат качени видеа.",
    followerDiscussionForum: "Форум за дискусии на последователи",
    followerPostsEnabled: "Публикациите на последователи са включени",
    followersFollowingListIsPrivatePer: "Списъкът с последователи и следвани е частен според настройките за поверителност.",
    followingSeries: "Следваш поредица!",
    fullSchedule: "Пълен график",
    gallery: "Галерия",
    generalTopic: "Обща тема",
    generateNewCode: "Генерирай нов код",
    group: "Група",
    groupChat: "Групов чат",
    groupChatNameIsRequired: "Изисква се име на групов чат.",
    groupChatName: "Име на групов чат...",
    groupChatsSupportUpTo50: "Груповите чатове поддържат до 50 членове.",
    haveAnInviteCodeEnterCode: "Имаш код за покана? Въведи код...",
    hideFollowingList: "Скрий списъка със следвани",
    hideSceneStrip: "Скрий лентата със сцени",
    hideSpoilers: "Скрий спойлерите",
    highQualityAnimationMusicVideoAnd: "Висококачествен канал за анимация, музикални видеа и независими документални филми.",
    history: "История",
    historyOptions: "Опции за история",
    image: "Изображение",
    imagePreview: "Преглед на изображение",
    importJson: "Импортирай JSON",
    inProgress: "В ход",
    incognitoModeIsActiveCurrentWatches: "Инкогнито режимът е активен: текущите гледания и елементите в личния трезор никога не се добавят към Спомените.",
    incomingMessageRequests: "Входящи заявки за съобщения",
    independentCreativeChannelOnKurotubeShowcasing: "Независим творчески канал в Черна Тръба, представящ оригинална анимация, J-pop музикални видеа, задкулисни документални филми и ексклузивни визуални произведения.",
    interactionVisibility: "Взаимодействие и видимост",
    invalidChatRoomName: "Невалидно име на чат стая.",
    invalidReleaseTime: "Невалидно време на публикуване.",
    invalidSeasonForThisSeries: "Невалиден сезон за тази поредица.",
    inviteCodeIsInvalidOrExpired: "Кодът за покана е невалиден или е изтекъл.",
    inviteCodeUpdated: "Кодът за покана е обновен.",
    isNotSomeoneYouFollowAccept: "не е някой, когото следваш. Да приемеш ли заявката за съобщение?",
    isTyping: "пише...",
    join: "Присъедини се",
    joinRequestSentToModerators: "Заявката за присъединяване е изпратена на модераторите!",
    joinRequests: "Заявки за присъединяване",
    joinRoom: "Присъедини се към стая",
    joinThisCircleFirstToSend: "Първо се присъедини към този кръг, за да изпращаш съобщения.",
    joinedOnOct142025: "Присъединил се на 14 окт. 2025",
    k: "K",
    kickMember: "Изгони член",
    kidsProfileName: "Име на детски профил...",
    kurotubeStickers: "Стикери на Черна Тръба",
    kurotubeUser: "Потребител на Черна Тръба",
    languageAndSubtitleSupportIsAvailable: "Езикова и субтитърна поддръжка е налична на индонезийски, английски (САЩ), английски (Великобритания), японски, корейски, мандарин, испански, френски, немски, португалски, арабски, тайландски, виетнамски и руски.",
    languageAndTrackLabelAreRequired: "Изискват се език и етикет на песен.",
    languageCodeIsRequired: "Изисква се езиков код.",
    latest: "Най-нови",
    latestAnimation: "Най-нова анимация",
    levelTier: "Ниво на ниво",
    library: "Библиотека",
    liked: "Харесано",
    likedClip: "Харесан клип",
    likedVideos: "Харесани видеа",
    likedVideos_2: "Харесани видеа",
    linkCopied: "Връзката е копирана!",
    linkVideo: "Свържи видео",
    links: "Връзки",
    loadingChannel: "Зареждане на канал...",
    loadingCircle: "Зареждане на кръг...",
    loadingCircles: "Зареждане на кръгове...",
    loadingComments: "Зареждане на коментари...",
    loadingMemoriesArchive: "Зареждане на архива със спомени...",
    loadingQuestBoard: "Зареждане на таблото с куестове...",
    loadingSchedule: "Зареждане на график...",
    loadingSeries: "Зареждане на поредица...",
    m: "M",
    managePlaylistsInStudio: "Управлявай плейлисти в Студиото",
    markAsSpoiler: "Маркирай като спойлер",
    markCommentAsSpoiler: "Маркирай коментара като спойлер",
    markWatched: "Маркирай като гледано",
    maximum9ImagesPerPost: "Максимум 9 изображения на публикация.",
    maximumGifFileSizeIs15: "Максималният размер на GIF файл е 15 MB",
    member: "Член",
    memberBannedFromCircle: "Член е блокиран от Кръга.",
    memberKicked: "Член е изгонен.",
    members: "Членове",
    membersList: "Списък с членове",
    memoriesCategoryFilter: "Филтър за категория на спомените",
    memoriesTimezone: "Часова зона на спомените",
    memoryCardIsReadyToShare: "Картичката със спомен е готова за споделяне!",
    memoryCardSharingCancelled: "Споделянето на картичка със спомен е отменено.",
    message: "Съобщение",
    messageFilteredSmartFilterBlockedWords: "Съобщението е филтрирано (Умен филтър / Блокирани думи) — Докоснете, за да покажете",
    messageRequestAccepted: "Заявката за съобщение е приета!",
    messageRequestDeclined: "Заявката за съобщение е отказана.",
    messageUpdated: "Съобщението е актуализирано.",
    more: "още",
    moreInfo: "Повече информация",
    moreOptions: "Още опции",
    mostRelevant: "Най-подходящи",
    mostVideos: "Най-много видеа",
    mostViewed: "Най-гледани",
    music: "Музика",
    muteChatNotifications: "Заглушаване на известията от чата",
    muteRemoved: "Заглушаването е премахнато.",
    muteUser: "Заглушаване на потребителя",
    myCircles: "Моите кръгове",
    myClip: "Моят клип",
    mySubmissions: "Моите предложения",
    new1On1Chat: "Нов чат 1 на 1",
    newCategory: "Нова категория",
    newCategory_2: "Нова категория",
    newCategoryCreated: "Нова категория е създадена!",
    newPlaylist: "Нов плейлист",
    newPost: "Нова публикация",
    newRoom: "Нова стая",
    newestReleases: "Най-нови издания",
    next: "Напред",
    nextDate: "Следваща дата",
    nextDay: "Следващ ден",
    nextMonth: "Следващ месец",
    next_2: "Следващо:",
    night: "Нощ",
    noCategoriesYetTapNewCategory: "Все още няма категории. Докоснете \"+ Нова категория\", за да създадете такава.",
    noChannelCategoriesYet: "Все още няма категории на канала.",
    noChannelsInThisCategoryYet: "Все още няма канали в тази категория.",
    noCirclesFoundYet: "Все още не са намерени кръгове",
    noCommentsYetBeTheFirst: "Все още няма коментари. Бъдете първият, който ще коментира!",
    noCommentsYetBeTheFirst_2: "Все още няма коментари. Бъдете първи!",
    noConversationsInThisTabYet: "Все още няма разговори в този раздел.",
    noDiscussionsYet: "Все още няма дискусии.",
    noEpisodesAddedToThisSeason: "Все още няма добавени епизоди към този сезон.",
    noFollowedChannelsYet: "Все още няма последвани канали",
    noHistoryMatchesYourFilters: "Няма история, която да отговаря на филтрите ви.",
    noLiveStreamsRightNow: "В момента няма предавания на живо",
    noMatchingCategories: "Няма съвпадащи категории.",
    noMatchingSeriesFound: "Не са намерени съвпадащи сериали.",
    noMessagesYet: "Все още няма съобщения",
    noMessagesYetStartAConversation: "Все още няма съобщения. Започнете разговор или споделете любимото си видео!",
    noPostsInThisCategoryYet: "Все още няма публикации в тази категория.",
    noPostsInThisCircleYet: "Все още няма публикации в този кръг.",
    noRequestsMatchingThisFilter: "Няма заявки, отговарящи на този филтър.",
    noScheduledEpisodesMatchThisFilter: "Няма планирани епизоди, които да отговарят на този филтър.",
    noSpamHarmfulLinksOrUnmarked: "Без спам, вредни връзки или немаркирани спойлери.",
    noVideos: "Няма видеа",
    noVideosInThisCollectionYet: "Все още няма видеа в тази колекция.",
    noVideosToPlay: "Няма видеа за възпроизвеждане",
    noWatchActivityYet: "Все още няма активност на гледане.",
    noWatchPartyEventsScheduledYet: "Все още няма планирани събития за Watch Party.",
    noWatchlistItemsInThisStatus: "Няма елементи в списъка за гледане с този статус.",
    none: "Няма",
    notAuthorizedToDeleteThisMessage: "Нямате право да изтриете това съобщение.",
    notAuthorizedToEditThisPost: "Нямате право да редактирате тази публикация.",
    notificationPreferenceUpdated: "Предпочитанието за известия е актуализирано.",
    off0s: "Изкл. (0 сек.)",
    offAir: "Извън ефир",
    oldestReleases: "Най-стари издания",
    onKurotube: "в KuroTube",
    onAir: "В ЕФИР",
    ongoing: "Текущо",
    onlyCreatorsOrAdminsCanManage: "Само създатели или администратори могат да управляват сериали.",
    onlyTheCircleOwnerCanChange: "Само собственикът на Кръга може да променя ролите на модераторите.",
    onlyTheCircleOwnerOrModerators: "Само собственикът на Кръга или модераторите могат да извършат това действие.",
    onlyTheClaimerOrAnAdmin: "Само заявителят или администратор може да освободи тази заявка.",
    onlyTheVideoOwnerCanChange: "Само собственикът на видеото може да променя разрешенията за принос.",
    onlyTheVideoOwnerOrAn: "Само собственикът на видеото или администратор може да одобри/отхвърли този принос.",
    openHistory: "Отваряне на историята",
    openVideoDetails: "Отваряне на детайлите на видеото",
    originalPostNotFound: "Оригиналната публикация не е намерена.",
    pauseHistory: "Пауза на историята",
    pendingApproval: "Очаква одобрение",
    personalized: "Персонализирано",
    photo: "Снимка",
    photoGallery: "Галерия със снимки",
    pin: "Закачване",
    pinChat: "Закачване на чат",
    pinPost: "Закачване на публикация",
    planToWatch: "Планирам да гледам",
    playAll: "Възпроизвеждане на всички",
    playInShorts: "Възпроизвеждане в Shorts",
    playNow: "Гледай сега",
    playlistMenu: "Меню на плейлиста",
    playlistName: "Име на плейлиста...",
    playlistOptions: "Опции на плейлиста",
    playlistTitle: "Заглавие на плейлиста",
    playlistsExportedToJson: "Плейлистите са експортирани в JSON!",
    pleaseSignInFirstToSave: "Моля, първо влезте в профила си, за да запазите в списъка за гледане.",
    pleaseSignInFirstToSubmit: "Моля, първо влезте в профила си, за да изпратите принос.",
    pleaseSignInFirst: "Моля, първо влезте в профила си.",
    pleaseSignInToFollowThis: "Моля, влезте в профила си, за да последвате този сериал.",
    pleaseSignInToMarkEpisodes: "Моля, влезте в профила си, за да отбелязвате епизоди.",
    pleaseSignInToSubmitA: "Моля, влезте в профила си, за да изпратите оценка.",
    pollNotFound: "Анкетата не е намерена.",
    postContainsSpoilers: "Публикацията съдържа спойлери",
    postContentCannotBeEmpty: "Съдържанието на публикацията не може да бъде празно.",
    postDeleted: "Публикацията е изтрита.",
    postLinkCopiedToClipboard: "Връзката към публикацията е копирана в клипборда",
    postLinkCopied: "Връзката към публикацията е копирана!",
    postNewQuest: "Публикуване на нов куест",
    postNotFound: "Публикацията не е намерена.",
    postOptions: "Опции на публикацията",
    postPinnedToTopOfFeed: "Публикацията е закачена най-отгоре на емисията",
    postPinned: "Публикацията е закачена.",
    postScheduledForAutomaticPublishing: "Публикацията е планирана за автоматично публикуване.",
    postUpdated: "Публикацията е актуализирана.",
    posting: "Публикуване...",
    posts: "Публикации",
    prev: "Предишна",
    previousDate: "Предишна дата",
    previousDay: "Предишен ден",
    previousMonth: "Предишен месец",
    privateApprovalCode: "Частно (Одобрение / Код)",
    privateFollowingList: "Частен списък с последвания",
    privateVideos: "Частни видеа",
    profileAndChannelUpdated: "Профилът и каналът са актуализирани!",
    publicInstantJoin: "Публично (Моментално присъединяване)",
    publicOpenForum: "Публично • Отворен форум",
    publicVideos: "Публични видеа",
    publish: "Публикуване",
    publishEvent: "Публикуване на събитие",
    publishFailed: "Публикуването не успя",
    publishRequest: "Заявка за публикуване",
    questBoard: "Дъска с куестове",
    questClaimReleased: "Заявката за куест е освободена.",
    questClaimedSubmitYourTrack: "Куестът е заявен! Изпратете вашата песен.",
    questRequestPublished: "Заявката за куест е публикувана!",
    quoteRepostPublished: "Репостът с цитат е публикуван!",
    ratingScoreMustBeBetween1: "Оценката трябва да бъде между 1 и 10.",
    ratings: "оценки",
    recentConversations: "Скорошни разговори",
    recentlyAdded: "Наскоро добавени",
    recentlyFollowed: "Наскоро последвани",
    recentlySubscribed: "Наскоро абонирани",
    referenceVideoNotFoundInDatabase: "Референтното видео не е намерено в базата данни.",
    refreshMemories: "Опресняване на спомените",
    rejectionNote: "Бележка за отхвърляне:",
    relatedZone: "Свързана зона",
    releaseCalendar: "Календар на изданията",
    releaseScheduleNotFound: "Графикът на изданията не е намерен.",
    release: "Издание:",
    released: "Издадено",
    remind: "Напомняне",
    remindMe: "Напомни ми",
    reminded: "Напомнено",
    reminderEnabledYouWillBeNotified: "Напомнянето е включено! Ще бъдете уведомени, когато излезе.",
    reminderRemoved: "Напомнянето е премахнато.",
    reminderTurnedOff: "Напомнянето е изключено.",
    removeAttachedVideo: "Премахване на прикаченото видео",
    removeFromHistory: "Премахване от историята",
    removeFromHistory_2: "Премахване от историята",
    removeLink: "Премахване на връзката",
    removeNewImage: "Премахване на новото изображение",
    removeOption: "Премахване на опцията",
    removedFromWatchHistory: "Премахнато от историята на гледане",
    removedFromWatchLater: "Премахнато от „Гледай по-късно“",
    reply: "Отговор",
    replyAdded: "Отговорът е добавен",
    replyToMessage: "Отговор на съобщение",
    replyingTo: "Отговор на",
    reportCircle: "Докладване на кръг",
    reportMessage: "Докладване на съобщение",
    reportPost: "Докладване на публикация",
    repost: "Репост",
    repostPreview: "Преглед на репост",
    repostedToFeed: "Репостнато в емисията!",
    requestDeclined: "Заявката е отказана.",
    requestNotFound: "Заявката не е намерена.",
    requestToJoin: "Заявка за присъединяване",
    resetDraft: "Нулиране на черновата",
    resetDraft_2: "Нулиране на черновата",
    resumeHistory: "Възобновяване на историята",
    rsvpCancelled: "RSVP е отменен.",
    rules1PerLine: "Правила (по 1 на ред)",
    saveChanges: "Запазване на промените",
    saveChannelToCategory: "Запазване на канала в категория",
    saveChannelTo: "Запазване на канала в...",
    saveToWatchLater: "Запазване в „Гледай по-късно“",
    savedOffline: "Запазено офлайн",
    savedPlaylistsArePrivate: "Запазените плейлисти са частни",
    savedTitles: "Запазени заглавия",
    savedToWatchLater: "Запазено в „Гледай по-късно“",
    scheduleAsTimeCapsuleConfidentialUntil: "Планиране като капсула на времето (Поверително до отключване)",
    schedulePost: "Планиране на публикация",
    scheduleRelease: "Планиране на издание",
    scheduleWatchParty: "Планиране на Watch Party",
    searchCategories: "Търсене на категории",
    searchCategories_2: "Търсене на категории...",
    searchCategory: "Търсене на категория",
    searchCircleNameOrTopic: "Търсене на име на кръг или #тема...",
    searchConversations: "Търсене на разговори",
    searchConversations_2: "Търсене на разговори...",
    searchInChat: "Търсене в чата",
    searchKurotubeVideosToAttach: "Търсене на видеа от KuroTube за прикачване...",
    searchMessagesOrVideoTitles: "Търсене на съобщения или заглавия на видеа...",
    searchNameOrUsername: "Търсене на име или @потребител...",
    searchPosts: "Търсене на публикации",
    searchPostsOrTopics: "Търсене на публикации или теми...",
    searchSeriesOrTag: "Търсене на сериал или #етикет...",
    searchUsersToDm: "Търсене на потребители за директно съобщение...",
    searchVideoOrLanguage: "Търсене на видео или език...",
    searchVideoTitle: "Търсене на заглавие на видео...",
    searchVideoTitlesOrCreatorsIn: "Търсене на заглавия на видеа или създатели в историята...",
    seasonNotFound: "Сезонът не е намерен.",
    seasonTitleIsRequired: "Заглавието на сезона е задължително.",
    seasonsArchiveWatchlist: "Архив на сезони и списък за гледане",
    selectAVideoForWatchParty: "Изберете видео за Watch Party.",
    selectAtLeast1OtherMember: "Изберете поне още 1 член, за да създадете групов чат.",
    selectOrStartAChat: "Изберете или започнете чат",
    selectVideo: "Избор на видео",
    sendMessage: "Изпращане на съобщение",
    sendRealTime1On1: "Изпращайте съобщения 1 на 1 в реално време или създавайте групи с до 50 членове със споделяне на видеа от KuroTube.",
    sendRoomMessage: "Изпращане на съобщение в стаята",
    seriesCatalog: "Каталог на сериали",
    seriesNotFound: "Сериалът не е намерен.",
    seriesSpotlight: "СЕРИАЛ НА ФОКУС",
    seriesTitleIsRequired: "Заглавието на сериала е задължително.",
    seriesLevelDiscussionIsSeparateFrom: "Дискусията на ниво сериал е отделна от коментарите за отделните епизоди и данмаку.",
    shareAClipAnimeTheoryOr: "Споделете клип, аниме теория или следващата си актуализация...",
    shareAPreviewTheoryOrNext: "Споделете преглед, теория или следваща актуализация...",
    shareAnnouncementsProductionClipsOrQuestions: "Споделете съобщения, продукционни клипове или въпроси...",
    shareLink: "Споделяне на връзка",
    shareMemoryCard: "Споделяне на картичка със спомен",
    sharePost: "Споделяне на публикация",
    shareTheoriesOrSeriesLevelReview: "Споделете теории или ревю на ниво сериал...",
    shareToDynamicPostsFeed: "Споделяне в емисията с динамични публикации",
    shareVideoLink: "Споделяне на връзка към видео",
    shareVideoToChatPost: "Споделяне на видео в чат / публикация",
    showAllCategories: "Показване на всички категории",
    showOrHideSceneStrip: "Показване или скриване на лентата със сцени",
    shows: "Предавания",
    signInToClaimRequests: "Влезте в профила си, за да заявявате искания.",
    signInToCreateAPlaylist: "Влезте в профила си, за да създадете плейлист.",
    signInToCreateASubtitle: "Влезте в профила си, за да създадете заявка за субтитри/дублаж.",
    signInToDiscussThisSeries: "Влезте в профила си, за да обсъдите този сериал.",
    signInToEnableReleaseReminders: "Влезте в профила си, за да включите напомняния за издания.",
    signInToExportFollowedSeries: "Влезте в профила си, за да експортирате календара на последваните сериали.",
    signInToFollowThisSeries: "Влезте в профила си, за да последвате този сериал.",
    signInToLikePosts: "Влезте в профила си, за да харесвате публикации.",
    signInToManageYourWatchlist: "Влезте в профила си, за да управлявате списъка си за гледане",
    signInToMarkEpisodeProgress: "Влезте в профила си, за да отбелязвате напредъка на епизодите.",
    signInToRateThisSeries: "Влезте в профила си, за да оцените този сериал.",
    signInToReviewContributions: "Влезте в профила си, за да прегледате приноси.",
    signInToSave: "Влезте в профила си, за да запазите",
    signInToSaveToWatch: "Влезте в профила си, за да запазите в „Гледай по-късно“",
    signInToSaveToYour: "Влезте в профила си, за да запазите в списъка си за гледане.",
    signInToSendVideosTo: "Влезте в профила си, за да изпращате видеа в директни или групови чатове.",
    signInToSharePosts: "Влезте в профила си, за да споделяте публикации.",
    signInToUpvoteRequests: "Влезте в профила си, за да гласувате за искания.",
    signInToUpvote: "Влезте в профила си, за да гласувате.",
    signInToViewFollowedChannels: "Влезте в профила си, за да видите последваните канали",
    signInToVoteInPolls: "Влезте в профила си, за да гласувате в анкети.",
    signInToYourKurotubeAccount: "Влезте в профила си в KuroTube, за да изпращате директни съобщения и да се присъединявате към групови чатове в реално време.",
    simulcastReleaseCalendar: "Календар на едновременните издания",
    slowModeSeconds: "Бавен режим (секунди)",
    sortBy: "Сортиране по",
    start1On1Chat: "Започване на чат 1 на 1",
    startWatchingAnyVideoOrShort: "Започнете да гледате каквото и да е видео или Short — активността ви ще се появи точно тук.",
    startsAt: "Започва в",
    subProfileWithKidFriendlyContent: "Подпрофил с филтър за подходящо за деца съдържание",
    submitTrack: "Изпращане на песен",
    subscriptionOptions: "Опции за абонамент",
    subscriptionsExportedToOpml: "Абонаментите са експортирани в OPML",
    subscriptionsFeed: "Емисия с абонаменти",
    subtitleDubbingQuestBoard: "Дъска с куестове за субтитри и дублаж",
    subtitleFileHasNoValidDialogue: "Файлът със субтитри няма валидни реплики.",
    subtitleFormatMustBeVttSrt: "Форматът на субтитрите трябва да бъде .vtt, .srt или .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Докоснете която и да е маркирана дата, за да разгледате изданията",
    tapCardForProfileFullCatalog: "Докоснете картата за профил и пълен каталог",
    targetEpisode: "Целеви епизод",
    targetUserNotFound: "Целевият потребител не е намерен.",
    targetVideo: "Целево видео",
    targetVideoNotFound: "Целевото видео не е намерено.",
    tellViewersAboutYourChannelAnd: "Разкажете на зрителите за канала си и графика си за качване...",
    the15MinutePostEditWindow: "15-минутният прозорец за редактиране на публикацията е изтекъл.",
    theAccountOwnerHasHiddenSaved: "Собственикът на акаунта е скрил запазените плейлисти според предпочитанията си за поверителност.",
    theChannelOwnerHasTemporarilyDisabled: "Собственикът на канала временно е деактивирал публикациите от последователи.",
    theCreatorDisabledCommunityContributionsFor: "Създателят е деактивирал общностните приноси за това видео.",
    thisRequestHasAlreadyBeenFulfilled: "Тази заявка вече е изпълнена.",
    thisUserDoesNotAcceptIncoming: "Този потребител не приема входящи съобщения.",
    timeCapsule: "Капсула на времето",
    timeCapsuleMode: "Режим „Капсула на времето“",
    timeCapsuleUnlockTime: "Време за отключване на капсулата на времето",
    timeCapsuleCommentContentIsLocked: "Съдържанието на коментара в капсулата на времето е заключено до времето за отключване.",
    today: "ДНЕС",
    toggleWatchlist: "Превключване на списъка за гледане",
    tomorrow1200: "Утре 12:00",
    tonight1900: "Тази вечер 19:00",
    topComments: "Топ коментари",
    topRated: "Най-високо оценени",
    topic: "Тема",
    topicTag: "Етикет на тема",
    totalEpisodes: "Общо епизоди",
    trackType: "Тип песен",
    translateComment: "Превод на коментар",
    tryChangingYourSearchKeywordsOr: "Опитайте да промените ключовите думи за търсене или да изберете филтъра \"Всички\".",
    unableToOpenConversation: "Разговорът не може да бъде отворен.",
    unableToOpenDmConversation: "Директният разговор не може да бъде отворен.",
    unclaim: "Отказване от заявка",
    unfollow: "Прекратяване на следването",
    unfollowedSeries: "Сериалът вече не се следва.",
    unsupportedFormatChoosePngJpgJpeg: "Неподдържан формат. Изберете .png, .jpg, .jpeg, .heic или .gif",
    upTo9Images: "До 9 изображения",
    uploadImage: "Качване на изображение",
    user: "Потребител",
    videoFeed: "Видео емисия",
    videoLinkCopied: "Връзката към видеото е копирана!",
    videoOptions: "Опции на видеото",
    videoRemovedFromWatchHistory: "Видеото е премахнато от историята на гледане.",
    videoSentToNewChat: "Видеото е изпратено в нов чат!",
    videoSharedToConversation: "Видеото е споделено в разговор!",
    videoSharedToDynamicPostsFeed: "Видеото е споделено в емисията с динамични публикации!",
    videosYouSavedToWatchLater: "Видеа, които сте запазили за гледане по-късно.",
    videosYouWatchWillAutomaticallyAppear: "Видеата, които гледате, ще се появяват автоматично тук.",
    viewChannel: "Преглед на канала →",
    viewFullWeeklySchedule: "Преглед на пълния седмичен график",
    viewKurowrapped: "Преглед на KuroWrapped",
    viewPlaylist: "Преглед на плейлиста",
    viewPlaylistDetails: "Преглед на детайлите на плейлиста",
    viewSeries: "Преглед на сериала",
    viewVideo: "Преглед на видеото",
    viewVideoFeed: "Преглед на видео емисията",
    viewer: "зрител",
    viewingFollowersList: "Преглед на списъка с последователи",
    visual: "Визуално:",
    vote: "Гласуване",
    votes: "гласа",
    votes_2: "Гласове",
    watchHistory: "История на гледане",
    watchHistoryIsEmpty: "Историята на гледане е празна",
    watchHistoryRecordingPaused: "Записването на историята на гледане е поставено на пауза.",
    watchHistoryRecordingResumed: "Записването на историята на гледане е възобновено.",
    watchParty: "Watch Party",
    watchPartyEventTitleIsRequired: "Заглавието на събитието Watch Party е задължително.",
    watchPartyScheduleCreated: "Графикът за Watch Party е създаден!",
    watchSeries: "Гледане на сериал",
    watching: "Гледане",
    watchlist: "Списък за гледане",
    watchlistCompletion: "Завършване на списъка за гледане",
    watchlistStatus: "Статус на списъка за гледане",
    watchlistStatus_2: "Статус на списъка за гледане",
    watchlistUpdated: "Списъкът за гледане е актуализиран",
    whenYouWatchAnimeCreateHighlight: "Когато днес гледате аниме, създавате акценти или отключвате значки, тези моменти ще се появят отново на тази дата догодина.",
    wordFilterCommaSeparated: "Филтър за думи (разделени със запетая)",
    words: "думи",
    writeAConfidentialMessageForThe: "Напишете поверително съобщение за бъдещето...",
    writeAMessageOrAttachMedia: "Първо напишете съобщение или прикачете медия.",
    writeAMessageAttachAnImage: "Напишете съобщение, прикачете изображение или изберете видео за изпращане.",
    writeAMessage: "Напишете съобщение...",
    writeAReply: "Напишете отговор...",
    writeYourPostContentFirst: "Първо напишете съдържанието на публикацията си",
    yesterday: "Вчера",
    you: "Вие",
    youAreBannedFromThisCircle: "Блокирани сте от този кръг.",
    youAreNotAMemberOf: "Не сте член на този разговор.",
    youCannotBlockOrMuteYour: "Не можете да блокирате или заглушите собствения си акаунт.",
    youCannotEditThisMessage: "Не можете да редактирате това съобщение.",
    youCannotMessageYourOwnAccount: "Не можете да изпращате съобщение на собствения си акаунт.",
    youDoNotHavePermissionTo: "Нямате разрешение да редактирате сериали, собственост на друг създател.",
    youHaveNotSubmittedAnyContributions: "Все още не сте изпратили приноси.",
    youLeftTheCircle: "Напуснахте кръга.",
    yourAccountIsCurrentlyRestricted: "Вашият акаунт в момента е ограничен.",
    yourAccountIsSuspendedAndCannot: "Вашият акаунт е спрян и не може да извършва социални взаимодействия.",
    yourCategory: "Вашата категория",
    yourCustomPlaylistsAndWatchLater: "Вашите персонализирани плейлисти и колекцията „Гледай по-късно“.",
    yourRating110: "Вашата оценка (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] е открит",
    speakerLabelsDetected: " • Открити са етикети на говорещи",
    areAutoDetected: " се откриват автоматично).",
    atOnce: " наведнъж.",
    selectChannelVideo: "-- Изберете видео от канала --",
    optional: "(По избор)",
    addEpisodeToSeason: "+ Добавяне на епизод към сезона",
    addOption: "+ Добавяне на опция",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: предаване на живо с ниска латентност директно от камерата с токени за стая за всеки създател.",
    msg_100Standard: "100 (Стандартно)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live или Livepeer Studio: приемат RTMP потоци от OBS/мобилни приложения и разпространяват HLS (.m3u8) URL адреси към плейъра на KuroTube.",
    msg_250Strict: "250 (Строго)",
    msg_3MeanwhileUseThePremiereFeature: "3. Междувременно използвайте функцията Premiere по-горе за синхронизирани watch party-та с чакалня и истински чат на живо.",
    msg_30QuickTest: "30 (Бърз тест)",
    aRevokedApiKeyCannotBe: "Отнет API ключ не може да бъде ротиран. Създайте нов ключ.",
    aRevokedWebhookCannotBeRe: "Отнет уебхук не може да бъде активиран отново.",
    aBExperimentStarted: "A/B експериментът започна!",
    aBExperiments: "A/B експерименти",
    aBExperimentsTitleThumbnail: "A/B експерименти (Заглавие и миниатюра)",
    aVDurationDelta: "Делта на продължителността A/V",
    accountSuspensionBan: "Спиране на акаунт (Блокиране)",
    activeEventsOnVideo: "Активни събития във видеото",
    activeThumbnailPreview: "Преглед на активната миниатюра",
    addCard: "Добавяне на карта",
    addChapter: "Добавяне на глава",
    addCharacterVoiceActorMusicLocation: "Добавяне на детайли за герой, гласов актьор, музика, локация и любопитни факти по времевата линия",
    addDescription: "Добавяне на описание",
    addDetails: "Добавяне на детайли",
    addEndScreen: "Добавяне на краен екран",
    addEventToTimeline: "Добавяне на събитие към времевата линия",
    addFromGallery: "Добавяне от галерията",
    addOption_2: "Добавяне на опция",
    addRecordingLocationAndChooseA: "Добавяне на място на запис и избор на зона с категория на KuroTube",
    addShortsAudio: "Добавяне на аудио за Shorts",
    addToPlaylist: "Добавяне към плейлист",
    addVideoInfoTrivia: "Добавяне на видео информация и любопитни факти",
    addVideoInteractions: "Добавяне на видео взаимодействия",
    addWebhookSubscription: "Добавяне на абонамент за уебхук",
    additionalEvidenceNoteOptional: "Допълнителна бележка с доказателства (По избор)",
    adminOnly: "Само за администратори.",
    ageRestriction18Only: "Възрастово ограничение (само 18+)",
    aiContentDisclosed: "Разкрито е AI съдържание",
    allAlbums: "Всички албуми",
    allChannelVideos: "Всички видеа от канала",
    allInteractionsDisabled: "Всички взаимодействия са деактивирани",
    allTime: "За всички времена",
    allVisibility: "Всякаква видимост",
    allowCamera: "Разрешаване на камерата",
    allowCameraAndMicrophoneAccessTo: "Разрешете достъп до камерата и микрофона, за да започнете запис на Shorts.",
    allowCameraAndMicrophoneSoLive: "Разрешете камерата и микрофона, за да остане активен прегледът на живо.",
    allowEmbeddingEmbedOembed: "Разрешаване на вграждане (Embed и oEmbed)",
    allowOtherCreatorsToUseAudio: "Разрешете на други създатели да използват аудио или клипове за ремикси на Shorts.",
    allowPartnerCreatorsToCollaborateAnd: "Разрешете на партньорски създатели да си сътрудничат и да свържат това видео.",
    allowReactionBarAndFloatingReactions: "Разрешете лентата с реакции и плаващите реакции по времевата линия на видеото.",
    allowReactionDuets: "Разрешаване на дуети с реакции",
    allowTheDislikeFeedbackButtonTo: "Разрешете бутонът за обратна връзка „не харесвам“ да се показва под плейъра.",
    allowThisVideoToBeEmbedded: "Разрешете това видео да бъде вграждано в външни сайтове чрез безрамково вграждане, oEmbed и RSS.",
    allowViewersToCapturePngWebp: "Разрешете на зрителите да заснемат PNG/WebP кадри или да записват кратки цикли от това видео.",
    allowViewersToClip560s: "Разрешете на зрителите да изрязват сегменти от 5-60 сек., за да ги споделят на страница с клипове.",
    allowViewersToRecordSideBy: "Разрешете на зрителите да записват видеа с реакции едно до друго или картина в картината с посочване на оригиналния източник.",
    allowViewersToSubmitCommunitySubtitles: "Разрешете на зрителите да изпращат общностни субтитри или дублажни песни за това видео.",
    allowViewersToWriteAndDiscuss: "Разрешете на зрителите да пишат и обсъждат в секцията с коментари.",
    alreadyLiveAiredNow: "Вече на живо / Излъчено сега",
    alteredOrSyntheticAiContent: "Променено или синтетично AI съдържание",
    alternativeVideoResolution: "Алтернативна резолюция на видеото",
    alternativeVideoTrackLabel: "Етикет на алтернативната видео песен",
    anAiUsageDisclosureLabelWill: "Към детайлите на видеото ще бъде прикачен етикет за разкриване на използването на AI.",
    anIssueOccurredWhileLoadingThe: "Възникна проблем при зареждането на панела на KuroTube Studio.",
    analyticsTimeRange: "Времеви диапазон на анализите",
    analyzingVideo: "Анализиране на видеото...",
    anyoneCanDiscover: "Всеки може да открие",
    apiWebhookUsageMetricsLiveData: "Метрики за използване на API и уебхукове (данни на живо)",
    apiKeyCreatedSaveItNow: "API ключът е създаден. Запазете го сега, защото се показва само веднъж.",
    apiKeyName: "Име на API ключ",
    apiKeyNameCannotBeEmpty: "Името на API ключа не може да бъде празно.",
    apiKeyNotFoundOrDoes: "API ключът не е намерен или не принадлежи на вас.",
    apiKeyPermanentlyRevoked: "API ключът е отнет завинаги.",
    apiKeyRotatedThePreviousKey: "API ключът е ротиран. Предишният ключ е деактивиран веднага.",
    appealApproved: "Обжалването е одобрено",
    appealReason: "Причина за обжалване",
    appealReasonIsRequired: "Причината за обжалване е задължителна.",
    appealRecordNotFound: "Записът за обжалване не е намерен.",
    appealSentToAdminModerationTeam: "Обжалването е изпратено до екипа за модерация на администраторите",
    appears: "Появява се",
    applyVisibility: "Прилагане на видимостта",
    applyWinner: "Прилагане на победителя",
    approvePublishCard: "Одобряване и публикуване на карта",
    approveShow: "Одобряване и показване",
    asset: "Актив:",
    attachYourChannelVideoOptional: "Прикачване на видео от вашия канал (по избор)",
    attributes: "Атрибути",
    audience: "Публика",
    audienceRetentionCurvePerSecond: "Крива на задържане на аудиторията (на секунда)",
    audioDescriptionAd: "Аудио описание (AD)",
    audioDescriptionAdTracksMustBe: "Песните с аудио описание (AD) трябва да бъдат от тип аудио.",
    audioDubbingInstrumentalTrack: "Дублаж / Инструментална песен",
    audioDubbingLanguage: "Език на дублаж",
    audioDubbingTracks: "Дублажни песни",
    audioSyncOffsetMilliseconds: "Отместване на аудио синхронизацията в милисекунди",
    audioTrackLabel: "Етикет на аудио песента",
    audioTrackLabelEGEnglish: "Етикет на аудио песента (напр. дублаж на английски / аудио описание)",
    audio: "Аудио:",
    auditHistory: "История на одита",
    authenticationScopes: "Удостоверяване и обхвати",
    authenticationIsRequiredToManageThe: "Изисква се удостоверяване за управление на Creator API.",
    autoSelectTimerSeconds: "Таймер за автоматичен избор (секунди)",
    avgLatency: "Средна латентност",
    avgViews: "средно гледания",
    avgWatch: "Средно гледане:",
    back1Second: "Назад с 1 секунда",
    backFromDescription: "Назад от описанието",
    backToStudioCameraGallery: "Назад към камерата и галерията на студиото",
    backdrop: "Фон",
    bearerApiKeyForEndpointTest: "Bearer API ключ за тест на крайна точка",
    bestPublishingHours: "Най-добри часове за публикуване",
    blockDanmakuSender: "Блокирай подателя на данмаку",
    blockUser: "Блокирай потребител",
    brandSponsorPartnerNameOptional: "Име на марка / спонсор партньор (по избор)",
    broadcastPremiereDetails: "Детайли за излъчване и премиера",
    broadcastTitle: "Заглавие на излъчване",
    broadcastTitleCannotBeEmpty: "Заглавието на излъчването не може да е празно.",
    broadcastVisibility: "Видимост на излъчване",
    browserWebviewWebrtcSupport: "Поддръжка на браузър/WebView WebRTC:",
    bulkChangeVisibility: "Масова промяна на видимостта",
    bulkChangeZone: "Масова промяна на зона",
    by: "От",
    calloutText: "Текст на пояснение",
    calls: "обаждания",
    cameraHidden: "Камерата е скрита",
    cameraIsNotReadyEnableCamera: "Камерата не е готова. Разрешете достъп до камерата, за да записвате.",
    camera: "Камера:",
    cancelCheck: "Отмяна на проверката",
    cancelEdit: "Отмяна на редакцията",
    cancelTimer: "Отмяна на таймера",
    cannotRotateTheSecretOnA: "Не може да се завърти тайната на оттеглен уебхук.",
    cardTargetVideo: "Видео цел на карта",
    cardsEndScreens: "Карти и крайни екрани",
    changeSchedule: "Промяна на графика",
    channelAnalytics: "Анализ на канала",
    chapter: "Глава",
    chapterEditorTimeline: "Редактор на глави (хронология)",
    chapterMarker: "Маркер на глава",
    chapterName: "Име на глава",
    chapterTitle: "Заглавие на глава",
    checkCancelledYouCanRetryAnytime: "Проверката е отменена. Можете да опитате отново по всяко време, без да губите промените в черновата.",
    checkVideoQualityBeforePublishing: "Проверете качеството на видеото преди публикуване",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Проверява метаданни, миниатюра, припокриване/скорост на субтитри, тъмни кадри и нива на звука на устройството преди публикуване. Само критични проблеми блокират публикуването; частните чернови винаги могат да се запазят.",
    choiceOptions24Options: "Опции за избор (2–4 опции)",
    chooseARecordingLimitFrom15: "Изберете лимит за запис от 15 до 180 секунди",
    chooseAVideoFrameOrUpload: "Изберете кадър от видеото или качете персонализирано изображение",
    chooseFileFromDevice: "Изберете файл от устройството...",
    chooseMp3AudioFromDevice: "Изберете MP3 / аудио от устройството",
    chunkedUploadQueue: "Опашка за качване на части",
    cleanChannelStatus: "Чист статус на канала",
    clearLanguageSearch: "Изчисти търсенето на език",
    clearLocation: "Изчисти местоположение",
    clicks: "Кликове:",
    clipLinkCopied: "Връзката към клипа е копирана!",
    clipPublished: "Клипът е публикуван!",
    clipTitle: "Заглавие на клип",
    closeAudioPicker: "Затвори избора на аудио",
    closeBroadcastDetails: "Затвори детайлите за излъчване",
    closeDurationModal: "Затвори прозореца за продължителност",
    closeKurotubeStudio: "Затвори Студио на Черна Тръба",
    closeLiveBroadcast: "Затвори излъчване на живо",
    closeLiveModal: "Затвори прозореца на живо",
    closePost: "Затвори публикация",
    closeShortsCamera: "Затвори камерата за Shorts",
    collaboration: "Сътрудничество",
    collaborationCommentsClipsReactionDuetRemix: "Сътрудничество, коментари, клипове, дует с реакция, ремикс и данмаку",
    commaSeparatedTagsAnimeAction: "Етикети, разделени със запетая (Аниме, Екшън...)",
    commentModerationUpdated: "Модерацията на коментари е актуализирана",
    comments: "коментари",
    comments_2: "Коментари",
    community: "Общност",
    communityViewerPermissions: "Разрешения на общността и зрителите",
    communityContributionReviewQueue: "Опашка за преглед на приноси от общността",
    communityContributionsSubDub: "Приноси от общността (субтитри и дублаж)",
    communityGuidelinesViolation: "Нарушение на правилата на общността",
    communityPostPublished: "Публикацията на общността е публикувана",
    communityPostPublished_2: "Публикацията на общността е публикувана!",
    confirmReject: "Потвърди отхвърляне",
    connectingDeviceCamera: "Свързване на камерата на устройството...",
    connectingLiveCamera: "Свързване на камера на живо...",
    contentIsIntendedForGeneralAudiences: "Съдържанието е предназначено за широка аудитория, тийнейджъри или възрастни.",
    contributionRejectedWithReasonSentTo: "Приносът е отхвърлен, като причината е изпратена на подателя.",
    contributor: "Сътрудник:",
    controlWhoCanSeeThisVideo: "Контролирайте кой може да вижда това видео",
    copiedToClipboard: "Копирано в клипборда",
    copy: "Копирай",
    copyClipLink: "Копирай връзката към клип",
    copyCurl: "Копирай cURL",
    copyTheLinkAboveManually: "Копирайте връзката по-горе ръчно.",
    correct: "Правилно",
    couldNotDecodeInThisBrowser: "Не можа да се декодира в този браузър",
    coverImageUrl: "URL на корица",
    createATitleTypeToMention: "Създайте заглавие (въведете @, за да споменете канал)",
    createAVertical916Upload: "Създайте вертикално качване 9:16",
    createClip: "Създай клип",
    createClip560s: "Създай клип (5–60 с)",
    createCommunityPost: "Създай публикация на общността",
    createNewApiKey: "Създай нов API ключ",
    createNewPlaylist: "Създай нов плейлист",
    createNewSeries: "Създай нова поредица",
    createPost: "Създай публикация",
    creating: "Създаване...",
    creatorApiRestEndpointTester: "Тестер на крайни точки на Creator API REST",
    creatorApiWebhooksIntegrationAnalytics: "Creator API, уебхукове и анализ на интеграции",
    creatorChannelNotFoundForThis: "Не е намерен канал на създател за този акаунт.",
    creatorOriginalWork: "Оригинална творба на създателя",
    creatorStudioMenu: "Меню на Студио за създатели",
    critical: "Критично",
    criticalIssuesFoundDuringPreFlight: "Открити са критични проблеми при проверката преди полет.",
    customThumbnailPngJpgWebp: "Персонализирана миниатюра (PNG / JPG / WebP)",
    d: "д",
    danmakuModerationUpdated: "Модерацията на данмаку е актуализирана",
    decisionPointBranch: "Точка на решение (разклонение)",
    decisionTypeToAppeal: "Тип решение за обжалване",
    declarePaidSponsorshipsOrBrandPartnerships: "Декларирайте платени спонсорства или партньорства с марки",
    defaultPublicationZone: "Зона за публикуване по подразбиране",
    deleteCard: "Изтрий карта",
    deleteChapter: "Изтрий глава",
    deleteCommunityPost: "Изтрий публикация на общността",
    deleteEndScreen: "Изтрий краен екран",
    deletePlaylist: "Изтрий плейлист",
    deletePost: "Изтрий публикация",
    deleteSelected: "Изтрий избраните",
    deleteSeries: "Изтрий поредица",
    deleteVideo: "Изтрий видео",
    delta: "Делта",
    devicePhoto: "Снимка от устройство",
    directViewersToOtherEpisodesOr: "Насочете зрителите към други епизоди или видеа от вашия канал",
    disableC: "Деактивирай C",
    displayFloatingLiveCommentsDirectlyOver: "Показвай плаващи коментари на живо директно върху видеоплейъра.",
    doNotAttachAVideo: "Не прикачвайте видео",
    doesNotMeetTrackQualityStandards: "Не отговаря на стандартите за качество на записа.",
    donTShowThisVideoTo: "Не показвайте това видео на зрители под 18 години.",
    draft: "ЧЕРНОВА",
    draftHidden: "Чернова (скрита)",
    draftSaved: "Черновата е запазена",
    dragClipEnd: "Плъзнете края на клипа",
    dragClipStart: "Плъзнете началото на клипа",
    dragTheScrubberToPreviewLyrics: "Плъзнете плъзгача, за да прегледате времето на текста...",
    dubbedAlternativeVersion: "Дублирана / алтернативна версия",
    eGOriginalWorkLicensePermission: "напр. разрешение за лиценз на оригинална творба или контекст на клип",
    edit: "Редактирай",
    editApprove: "Редактирай и одобри",
    editApproveXRaySuggestion: "Редактирай и одобри предложение за X-Ray",
    editTracks: "Редактирай и записи",
    editStreamDetails: "Редактирай детайлите на потока",
    editThumbnail: "Редактирай миниатюра",
    editVideoThumbnail: "Редактирай миниатюра на видео",
    editXRayCard: "Редактирай X-Ray карта",
    effects: "Ефекти",
    enableADisclosureLabelIfVisuals: "Активирайте етикет за разкриване, ако визуални елементи, гласове или реалистични сцени са генерирани с AI.",
    enableCameraMicrophone: "Активирай камера и микрофон",
    enableIfTheVideoCoversPlot: "Активирайте, ако видеото разкрива края на сюжета; зрителите с активирана защита от спойлери ще получат предупреждение, преди да видят прегледи/коментари.",
    end: "Край",
    endScreenTargetVideo: "Видео цел на краен екран",
    endScreens: "Крайни екрани",
    endpointsCopyExamples: "Крайни точки и примери за копиране",
    enterAtLeast2PollOptions: "Въведете поне 2 опции за анкета.",
    enterBroadcastOrPremiereTitle: "Въведете заглавие на излъчване или премиера...",
    episodeAddedToSeason: "Епизодът е добавен към сезона!",
    episodeTitle: "Заглавие на епизод",
    errorsRateLimit: "Грешки / лимит на скоростта",
    eventType: "Тип събитие",
    events: "Събития:",
    exampleEpicClimaxBattleMoment: "Пример: Епичен кулминационен боен момент!",
    exampleNewEpisodeQACasual: "Пример: Въпроси и отговори за нов епизод, неформален чат...",
    exampleStudioAnimediaId: "Пример: ID на Studio Animedia",
    experiments: "експерименти",
    explainWhyThisModerationDecisionShould: "Обяснете защо това модерационно решение трябва да бъде преразгледано...",
    failedToAddEpisode: "Неуспешно добавяне на епизод.",
    failedToAddSeason: "Неуспешно добавяне на сезон.",
    failedToApplyBulkAction: "Неуспешно прилагане на масово действие.",
    failedToApplyWinner: "Неуспешно прилагане на победител.",
    failedToApproveContribution: "Неуспешно одобряване на принос.",
    failedToCopyText: "Неуспешно копиране на текст.",
    failedToCreateApiKey: "Неуспешно създаване на API ключ.",
    failedToCreateClip: "Неуспешно създаване на клип.",
    failedToCreatePlaylist: "Неуспешно създаване на плейлист.",
    failedToCreateSeries: "Неуспешно създаване на поредица.",
    failedToCreateWebhook: "Неуспешно създаване на уебхук.",
    failedToDeletePlaylist: "Неуспешно изтриване на плейлист.",
    failedToDeletePost: "Неуспешно изтриване на публикация.",
    failedToDeleteSeries: "Неуспешно изтриване на поредица.",
    failedToDeleteTrack: "Неуспешно изтриване на запис.",
    failedToDeleteXRayCard: "Неуспешно изтриване на X-Ray карта.",
    failedToGenerateAiSubtitles: "Неуспешно генериране на AI субтитри.",
    failedToImportShortVideo: "Неуспешно импортиране на Short видео.",
    failedToLoadStudioApiData: "Неуспешно зареждане на данни от Studio API.",
    failedToLoadStudioManagementData: "Неуспешно зареждане на данни за управление на студиото.",
    failedToModerateComment: "Неуспешно модериране на коментар.",
    failedToModerateDanmaku: "Неуспешно модериране на данмаку.",
    failedToPrepareVideoDraft: "Неуспешно подготвяне на чернова на видео.",
    failedToProcessGalleryVideo: "Неуспешно обработване на видео от галерията.",
    failedToProcessSuggestion: "Неуспешно обработване на предложение.",
    failedToProcessXRaySuggestion: "Неуспешно обработване на предложение за X-Ray.",
    failedToPublishPost: "Неуспешно публикуване на публикация.",
    failedToReachWebhookEndpointCheck: "Неуспешно достигане на крайна точка на уебхук (проверете CORS / свързаността със сървъра).",
    failedToReadVideoFileMetadata: "Неуспешно четене на метаданни на видео файл.",
    failedToRejectContribution: "Неуспешно отхвърляне на принос.",
    failedToReorderCards: "Неуспешно пренареждане на карти.",
    failedToRevokeApiKey: "Неуспешно оттегляне на API ключ.",
    failedToRevokeWebhook: "Неуспешно оттегляне на уебхук.",
    failedToRollbackToBaseline: "Неуспешно връщане към базово състояние.",
    failedToRotateApiKey: "Неуспешно завъртане на API ключ.",
    failedToRotateWebhookSecret: "Неуспешно завъртане на тайна на уебхук.",
    failedToRunPreFlightQa: "Неуспешно изпълнение на медиен анализ преди полет.",
    failedToSaveABExperiment: "Неуспешно запазване на A/B експеримент.",
    failedToSaveInteractiveEvent: "Неуспешно запазване на интерактивно събитие.",
    failedToSaveLyrics: "Неуспешно запазване на текст.",
    failedToSaveReleaseSchedule: "Неуспешно запазване на график за издаване.",
    failedToSaveShortRecording: "Неуспешно запазване на Short запис.",
    failedToSaveVideoChanges: "Неуспешно запазване на промени във видеото.",
    failedToSaveXRayCard: "Неуспешно запазване на X-Ray карта.",
    failedToSaveXRayEdit: "Неуспешно запазване на X-Ray редакция.",
    failedToSubmitAppeal: "Неуспешно изпращане на обжалване.",
    failedToTriggerWebhookEvent: "Неуспешно задействане на уебхук събитие.",
    failedToUpdateExperimentStatus: "Неуспешно актуализиране на статуса на експеримента.",
    failedToUpdateStatus: "Неуспешно актуализиране на статуса.",
    failedToUpdateWebhookStatus: "Неуспешно актуализиране на статуса на уебхук.",
    failedToUploadTrack: "Неуспешно качване на запис.",
    failedToUploadVideoFile: "Неуспешно качване на видео файл.",
    filterAnalyticsVideo: "Филтрирай аналитично видео",
    filterAttachedTracksList: "Филтрирай списъка с прикачени записи",
    filterLanguages: "Филтрирай езици...",
    filterThumbnailTranslationsList: "Филтрирай списъка с преводи на миниатюри",
    filterTracks: "Филтрирай записи...",
    filterVideoType: "Филтрирай тип видео",
    filterVisibility: "Филтрирай видимост",
    filters: "Филтри",
    fixSuggestion: "Предложение за поправка:",
    flip: "Обърни",
    forward1Second: "Напред 1 секунда",
    frameLoopCapture: "Заснемане на кадър и цикъл",
    frameSamplingUnsupportedCorsBlocked: "Вземането на кадри не се поддържа / CORS е блокиран",
    generatingThumbnailSprite: "Генериране на миниатюра и спрайт...",
    goLive: "Влез на живо",
    h: "ч",
    heart: "Сърце",
    hidden: "Скрит",
    hideDraft: "Скрий чернова",
    homeCardPreview: "Преглед на начална карта",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Прегледах некритичните предупреждения по-долу и все пак искам да разреша публикуването на това видео.",
    importLrcVttFileToPreview: "Импортирай .LRC / .VTT файл за преглед",
    impressions: "Импресии:",
    inClientWebviewSpaModeHttp: "В клиентски WebView/SPA режим HTTP POST доставките до външни крайни точки използват директно извличане и подлежат на CORS политиката на целевата крайна точка. При внедрявания с Cloud Functions доставките се изпълняват сървър към сървър, без CORS ограничения.",
    inVideoCards: "Карти във видеото",
    indonesianDubbing: "Индонезийски дублаж",
    integrationNameEGObsAutomation: "Име на интеграция (напр. OBS Automation)",
    interactiveEventSaved: "Интерактивното събитие е запазено!",
    interactiveTimelineEditor: "Интерактивен редактор на хронология",
    interactiveVideoBranchingQuizPoll: "Интерактивно видео (разклонение, тест, анкета)",
    interactiveVideoAnalytics: "Анализ на интерактивно видео",
    intro: "Интро",
    invalidFile: "Невалиден файл.",
    invalidShortVideoFormat: "Невалиден формат на Short видео.",
    isThisVideoMadeForKids: "Това видео направено ли е за деца? (Задължително)",
    issueApiKey: "Издай API ключ",
    jumpSec: "Скок (сек)",
    kuroAnalytics: "Куро Анализ",
    kurotubeCreator: "Създател на Черна Тръба",
    kurotubeCreatorChannel: "Канал на създател в Черна Тръба.",
    kurotubeGuest: "Гост на Черна Тръба",
    kurotubeStudioEncounteredAnError: "Студио на Черна Тръба срещна грешка",
    kurotubeStudioManagementTools: "Инструменти за управление на Студио на Черна Тръба",
    kurotubeStudioModes: "Режими на Студио на Черна Тръба",
    kurotubeStudioOnlyDisplaysRealMetrics: "Студио на Черна Тръба показва само реални показатели от вашите гледания, време на гледане, коментари и абонаменти. Качете и гледайте видеата си, за да започнете запис на телеметрия.",
    kurotubeZoneCategory: "Зона / категория на Черна Тръба",
    last30Days: "Последните 30 дни",
    last7Days: "Последните 7 дни",
    last90Days: "Последните 90 дни",
    lastUsed: "Последно използвано:",
    licenseDistributionRights: "Лиценз и права за разпространение",
    lighting: "Осветление",
    likes: "харесвания",
    limit: "Лимит",
    liveAudio: "Аудио на живо",
    liveInteractionModerationSyncedSettings: "Взаимодействие на живо и модерация (синхронизирани настройки)",
    liveReadinessPremiereSchedule: "Готовност за живо и график за премиера",
    liveStreamingStatus: "Статус на стрийминг на живо",
    liveTelemetryStatisticalVerdict: "Телеметрия на живо и статистическа присъда",
    location: "Местоположение",
    locationContentZone: "Местоположение и зона на съдържание",
    locationZone: "Местоположение • Зона",
    lyricsJapanese: "Текст (японски)",
    lyricsContentOrFileIsEmpty: "Съдържанието на текста или файлът е празно.",
    lyricsLabelEGRomajiEnglish: "Етикет на текста (напр. Ромаджи + превод на английски)",
    lyricsLanguage: "Език на текста",
    lyricsTrackLabel: "Етикет на текстов запис",
    madeForKids: "Направено за деца",
    madeSpecificallyForKids: "Направено специално за деца",
    mainThumbnail: "Основна миниатюра",
    manageContentPlaylists: "Управление на съдържание и плейлисти",
    manageInteractionsCollaboration: "Управление на взаимодействия и сътрудничество",
    manageSha256HashedApiKeys: "Управлявайте SHA-256 хеширани API ключове, REST крайни точки с лимит на скоростта и HMAC-SHA256 подписани уебхукове.",
    manageStudio: "Управление на студио",
    markAsInstrumentalTrackFor1: "Отбележи като инструментален запис (за режим караоке с 1 докосване)",
    markAsSpoilerFollowsSpoilerGuard: "Отбележи като спойлер (следва правилата за защита от спойлери)",
    markClipAsSpoiler: "Отбележи клипа като спойлер",
    markThisVideoAsGreatFor: "Отбележете това видео като чудесно за езикова практика с режим на учене, улавяне на речник от субтитри и зацикляне на редове.",
    markVideoAsSpoilerHeavy: "Отбележи видеото като с много спойлери",
    max3ThumbnailVariants2Title: "Макс. 3 варианта на миниатюра и 2 варианта на заглавие • 95% значимост при Z-тест + предпазна мярка за задържане",
    maxRetries: "Макс. повторни опити:",
    mediaMetadataCheckBeforePublishing: "Проверка на медия и метаданни преди публикуване",
    mentionChannel: "Спомени канал",
    messageCannotBeEmpty: "Съобщението не може да е празно.",
    mic: "Микрофон",
    microphoneMuted: "Микрофонът е заглушен",
    minSamplesVariant: "Мин. извадки/вариант:",
    moderationWarning: "Предупреждение за модерация",
    more: "Още",
    moveDown: "Премести надолу",
    moveUp: "Премести нагоре",
    moveZone: "Премести зона",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV или MKV • Автоматично отваря екрана за добавяне на детайли",
    multiPartSeries: "Многочастна поредица",
    mute: "Заглуши",
    muted: "Заглушен",
    myVideoContainsPaidPromotion: "Моето видео съдържа платена промоция",
    newApiKeyShownOnceOnly: "Нов API ключ (показва се само веднъж)",
    newEpisodeDraftViaApi: "Чернова на нов епизод чрез API",
    newPlaylistName: "Име на нов плейлист",
    newPlaylistVisibility: "Видимост на нов плейлист",
    newSeries: "Нова поредица",
    newShort: "Нов Short",
    newUpdateFromKurotubeStudio: "Нова актуализация от Студио на Черна Тръба!",
    newUpload: "Ново качване",
    newUploadsAndInteractionsAreDisabled: "Новите качвания и взаимодействия са деактивирани, докато администратор одобри вашето обжалване.",
    newVideo: "Ново видео",
    noActiveABExperimentsYet: "Все още няма активни A/B експерименти. Отворете редактора на видео в „Моите видеа“, за да започнете тестване на варианти.",
    noApiKeysYetCreateYour: "Все още няма API ключове. Създайте първия си ключ по-горе, за да получите достъп до Creator REST крайни точки.",
    noChaptersYetClickAddChapter: "Все още няма глави. Щракнете върху „Добави глава“, за да разделите видео сегменти.",
    noCommentsOnYourVideosYet: "Все още няма коментари към вашите видеа.",
    noCommunityPostsForYourChannel: "Все още няма публикации на общността за вашия канал.",
    noCommunityXRaySuggestionsAwaiting: "Няма предложения за X-Ray от общността, чакащи преглед.",
    noCompletePlaybackSessionsYetTo: "Все още няма завършени сесии за възпроизвеждане, за да се изгради крива на задържане. Гледайте едно от вашите видеа на страницата за гледане за няколко секунди, за да запишете реални извадки.",
    noDanmakuOnYourVideosYet: "Все още няма данмаку към вашите видеа.",
    noEndScreenVideoRecommendationsYet: "Все още няма препоръки за видео за краен екран.",
    noIncomingContributionsForYourVideos: "Все още няма входящи приноси за вашите видеа.",
    noInteractiveCardsScheduledAtAny: "Все още няма интерактивни карти, планирани за който и да е времеви печат.",
    noInteractiveEventsDecisionQuizPoll: "Все още няма записани интерактивни събития (решение/тест/анкета) или отговори на зрители.",
    noInteractiveEventsYet: "Все още няма интерактивни събития.",
    noMatchingChannelsFound: "Не са намерени съвпадащи канали.",
    noPlaylistsYetCreateYourFirst: "Все още няма плейлисти. Създайте първия си плейлист по-долу.",
    noPremiereSchedulesYet: "Все още няма графици за премиери",
    noRealAnalyticsDataYet: "Все още няма реални аналитични данни",
    noSavedPlaylistsYet: "Все още няма запазени плейлисти.",
    noSessionRecordsInThisCategory: "Все още няма записи на сесии в тази категория.",
    noValidLyricsTimestampsFoundUse: "Не са намерени валидни времеви печати на текст (използвайте LRC [мм:сс.хх] или VTT формат).",
    noValidSubtitleTimeCuesFound: "Не са намерени валидни времеви маркери за субтитри (поддържат се VTT, SRT, ASS).",
    noVideosInThisFilter: "Няма видеа в този филтър",
    noVideosOnThisChannelYet: "Все още няма видеа в този канал",
    noWebhookEventDeliveriesYet: "Все още няма доставки на уебхук събития.",
    noXRayCardSuggestionsSubmitted: "Все още няма изпратени предложения за X-Ray карти за вашите видеа.",
    noXRayCardsForThis: "Все още няма X-Ray карти за това видео.",
    noItIsNotMadeFor: "Не, не е направено за деца",
    nodeJsExpressWebhookHmacSha256: "Потвърждение на уебхук HMAC-SHA256 в Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Некритичните предупреждения са потвърдени. Видеото е готово за публикуване.",
    officialAnimatedSeries: "Официална анимирана поредица.",
    on: "ВКЛ",
    onlyAdminsOrModeratorsCanExecute: "Само администратори или модератори могат да изпълняват модерационни действия.",
    onlyAdminsOrModeratorsCanProcess: "Само администратори или модератори могат да обработват обжалвания.",
    onlyTheSha256HashIs: "В базата данни се съхранява само SHA-256 хешът. Завъртете ключа, ако е изгубен.",
    openAnyVideoInTheContent: "Отворете което и да е видео в раздела „Съдържание“ или „Редактиране и записи“, след което задайте видимост на „Планирано / Премиера“.",
    openQa: "Отвори QA",
    openWaitingRoom: "Отвори чакалня",
    option: "Опция",
    optionalImageUrlHttpsOr: "Незадължителен URL на изображение (https://... или ./...)",
    optionalLinkHttpsOrWatch: "Незадължителна връзка (https://... или /watch/...)",
    orient: "Ориентирай",
    originalVideoLanguage: "Оригинален език на видеото",
    paidPromotionBrand: "Платена промоция и марка",
    pasteYourBearerApiKeyKrt: "Поставете своя Bearer API ключ (krt_live_...)",
    pathsCompleted: "пътища са завършени",
    pause: "Пауза",
    paused: "На пауза",
    percentageOfViewersRetainedUpTo: "Процент зрители, задържани до всеки времеви печат, въз основа на реални извадки от възпроизвеждане.",
    personalizedAdsCertainFeaturesWillBe: "Персонализираните реклами и някои функции ще бъдат ограничени за безопасност на децата.",
    pick: "Избери",
    pickAQuickPhotoOrUpload: "Изберете бърза снимка или качете от галерията:",
    pickDeviceVideo: "Избери видео от устройство",
    pickVideoFromGalleryDeviceStorage: "Избери видео от галерията / паметта на устройството",
    playlistCreated: "Плейлистът е създаден",
    playlistDeleted: "Плейлистът е изтрит",
    playlistNameEGEpisodes1: "Име на плейлист (напр. Колекция епизоди 1–12)",
    playlistNameEGFavoriteAnime: "Име на плейлист (напр. Любимо аниме 2026)",
    playlistTitleCannotBeEmpty: "Заглавието на плейлиста не може да е празно.",
    playlistVisibility: "Видимост на плейлист",
    pleaseSignInFirstToAccess: "Моля, първо влезте, за да получите достъп до Студио на Черна Тръба.",
    pleaseWriteYourAppealReasonFirst: "Моля, първо напишете причината за обжалването си.",
    poll: "Анкета",
    pollOptions: "Опции за анкета",
    popularChoicePaths: "Популярни пътища на избор:",
    post: "Публикация",
    postAttachment: "Прикачен файл към публикация",
    postDeleted: "Публикацията е изтрита",
    practice: "Практика",
    practiceMode: "РЕЖИМ ПРАКТИКА",
    preFlightQaAnalysisCancelledVideo: "Анализът преди полет е отменен. Черновата на видеото остава в безопасност.",
    preFlightQaCompletedWithSome: "Проверката преди полет завърши с някои некритични предупреждения.",
    preFlightQaReady: "Проверката преди полет е готова",
    prePublishPreFlightQa: "Проверка преди полет преди публикуване",
    premiereVideosFeatureACountdownWaiting: "Премиерните видеа включват чакалня с обратно броене и чат на живо в реално време, преди възпроизвеждането да започне.",
    premieresScheduledReleases: "Премиери и планирани издания",
    preparingAddDetailsScreen: "Подготовка на екрана за добавяне на детайли...",
    preparingThumbnails: "Подготовка на миниатюри...",
    preview: "Преглед",
    previewFrom: "Преглед от",
    primaryThumbnailDefault: "Основна миниатюра (по подразбиране)",
    private: "Лично",
    privateVideoDraftTitle: "Заглавие на чернова на лично видео",
    privateDraft: "лично/чернова",
    proposer: "Предложил:",
    public: "публично",
    public_2: "Публично",
    publicCommunityCircleFeed: "Публично • Емисия на общността и кръга",
    publishClip: "Публикувай клип",
    publishPost: "Публикувай публикация",
    publishVideosToCompareReleaseHour: "Публикувайте видеа, за да сравните представянето по час на издаване.",
    published: "Публикувано",
    publishing: "Публикуване...",
    qaReportIsStaleReRun: "Докладът за QA е остарял • Изпълнете отново преди публикуване",
    questionOrInteractiveChoicePrompt: "Въпрос или подкана за интерактивен избор...",
    queueHistory: "Опашка и история",
    quizAccuracy: "Точност на теста:",
    quizAnswerExplanationShownAfterViewer: "Обяснение на отговора на теста, показвано след като зрителят отговори...",
    quotaOnDeviceProcessing: "Квота и обработка на устройството",
    range: "диапазон",
    range15180Seconds: "диапазон 15–180 секунди",
    rateLimitErrorSchemaWebhookHmac: "Лимит на скоростта, схема за грешки и проверка на HMAC на уебхук",
    reRunQa: "Изпълни QA отново",
    readyToEditDetails: "Готово за редактиране на детайли",
    readyToSaveOnUploadSave: "Готово за запазване при качване/запазване",
    realMultiViewerLiveStreamingIs: "Истинският стрийминг на живо с много зрители не е симулиран или фалшифициран в тази локална WebView среда, защото RTMP/HLS или WebRTC излъчването изисква външен сървър за приемане и SFU/CDN.",
    realTimeAnalytics: "Анализ в реално време",
    realTimeDanmaku: "Данмаку в реално време",
    realTimeTimelineReactions: "Реакции по хронология в реално време",
    reason: "Причина:",
    recentContent: "Скорошно съдържание",
    recommendedProductionIntegrationOptions: "Препоръчителни опции за производствена интеграция:",
    recordingOutputIsEmptyMakeSure: "Изходът от записа е празен. Уверете се, че камерата е активна, или импортирайте видео от галерията.",
    redeliverySucceeded: "Повторната доставка успя!",
    refreshAnalytics: "Обнови анализа",
    regardlessOfYourLocationYouAre: "Независимо от вашето местоположение, вие сте законово задължени да спазвате Закона за защита на неприкосновеността на децата онлайн (COPPA) и правилата на общността на Черна Тръба.",
    regardlessOfYourLocationYouRe: "Независимо от вашето местоположение, вие сте законово задължени да спазвате Закона за защита на неприкосновеността на децата онлайн (COPPA). Кажете ни дали съдържанието ви е направено за деца.",
    regularVideo: "Обикновено видео",
    releaseScheduleAddedToCalendar: "Графикът за издаване е добавен към календара!",
    reload: "Презареди",
    reloadStudio: "Презареди студиото",
    remixCreation: "Създаване на ремикс",
    removeAudio: "Премахни аудио",
    removeFromQueue: "Премахни от опашката",
    removeImage: "Премахни изображение",
    removePoll: "Премахни анкета",
    replace: "Замени",
    reportNotFound: "Докладът не е намерен.",
    reselectFile: "Избери файл отново",
    responses: "отговори",
    restrictCertainChatFeaturesPerCoppa: "Ограничи определени функции на чата съгласно политиката COPPA",
    resume: "Продължи",
    retouch: "Ретуш",
    retry: "Опитай отново",
    retryFailed: "Повторният опит не успя.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Изчакайте секунди, когато се върне HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Прегледайте субтитрите от общността, дублежа и предложенията за X-Ray информационни карти, преди да публикувате на страницата за гледане.",
    reviewerNote: "Бележка на рецензента:",
    revoked: "Оттеглен",
    rollbackBaseline: "Връщане към базово състояние",
    rotate: "Завърти",
    rotateSecret: "Завърти тайната",
    rtcpeerconnectionAvailable: "RTCPeerConnection е наличен",
    runABTest: "Изпълни A/B тест",
    running: "Изпълнява се...",
    s: "с",
    savePublishCard: "Запази и публикувай карта",
    savePublishLyricsTrack: "Запази и публикувай текстов запис",
    saveCardChanges: "Запази промени в картата",
    saveDraft: "Запази чернова",
    saveNewSeries: "Запази нова поредица",
    savePlaylist: "Запази плейлист",
    savePrivateDraft: "Запази лична чернова",
    saveSchedule: "Запази график",
    saveSettings: "Запази настройки",
    saveThisVideoToYourChannel: "Запази това видео в колекцията с плейлисти или поредици на вашия канал",
    saveWebhook: "Запази уебхук",
    sceneContextDescription: "Описание на контекста на сцената...",
    schedulePremiere: "Планирай и премиера",
    scheduleEpisodeRelease: "Планирай издаване на епизод",
    scheduleLatestVideoAsPremiere: "Планирай най-новото видео като премиера",
    scheduleNotSet: "Графикът не е зададен",
    scheduled: "Планирано",
    scheduledReleaseTime: "Планирано време за издаване",
    scheduledReleaseTime_2: "Планирано време за издаване",
    sdhDeafHohSfxSpeakers: "SDH (глухи/слабослушащи: [SFX] и говорещи)",
    sdhTracksMustBeOfType: "SDH записите трябва да са от тип субтитри.",
    searchAiCaptionTargetLanguage: "Търси целеви език за AI надписи...",
    searchOrTypeCityCountryE: "Търси или въведи град / държава (напр. Токио, Япония)",
    searchVideoTitleOrZone: "Търси заглавие на видео или зона...",
    searchingChannels: "Търсене на канали...",
    seasonsFor: "Сезони за",
    sec: "сек",
    second: "Секунда",
    secondsBeforeEnd: "Секунди преди края",
    select916ShortsVideo: "Избери 9:16 Shorts видео",
    selectASeasonAndVideoFirst: "Първо изберете сезон и видео.",
    selectAValidScheduledBroadcastTime: "Изберете валидно планирано време за излъчване.",
    selectAnImageFilePngJpg: "Изберете файл с изображение (PNG/JPG/WebP) за миниатюрата.",
    selectAnImageFilePngJpg_2: "Изберете файл с изображение (PNG/JPG/WebP) за превод на миниатюра.",
    selectAtLeastOneValidApi: "Изберете поне един валиден обхват на разрешения за API.",
    selectAtLeastOneWebhookEvent: "Изберете поне един тип уебхук събитие.",
    selectAudience: "Избери аудитория",
    selectFiles: "Избери файлове",
    selectHd169VideoFile: "Избери HD / 16:9 видео файл от устройството",
    selectLanguageForThumbnailTranslation: "Избери език за превод на миниатюра",
    selectManually: "Избери ръчно",
    selectMultiPartEpisodes: "Избери многочастни епизоди",
    selectRemovedVideo: "Избери премахнато видео",
    selectRestEndpoint: "Избери REST крайна точка",
    selectVideoFile: "Избери видео файл",
    selectVideoFilesToUpload: "Избери видео файлове за качване",
    selected: "избрани",
    seriesDeleted: "Поредицата е изтрита.",
    seriesId: "ID на поредица",
    seriesTitleEGAzureHorizon: "Заглавие на поредица (напр. Azure Horizon)",
    sessions: "сесии",
    setAsPremiere: "Задай като премиера",
    setTitleVisibilityAndAudienceCompliance: "Задайте заглавие, видимост и съответствие с аудиторията",
    setUpPremiereCountdown: "Настрой обратно броене за премиера",
    shareLatestEpisodeAnnouncementsOrGreet: "Споделете съобщения за най-новия епизод или поздравете феновете си...",
    shareStreamLink: "Сподели връзка към поток",
    shortSeriesSynopsis: "Кратко резюме на поредицата...",
    shortsVertical916: "Shorts (вертикално 9:16)",
    shortsVideoDuration: "Продължителност на Shorts видео",
    shortsVideoDurationSlider15To: "Плъзгач за продължителност на Shorts видео от 15 до 180 секунди",
    show: "Покажи",
    showComment: "Покажи коментар",
    showCountdownLiveChatRoomBefore: "Показвай обратно броене и стая за чат на живо, преди видеото да се пусне.",
    showDanmaku: "Покажи данмаку",
    showDislikeCount: "Покажи броя на нехаресванията",
    showLess: "Покажи по-малко",
    shownWhenAViewerSLanguage: "Показва се, когато езикът на зрителя няма локализирана миниатюра.",
    sign: "ПОДПИШИ",
    signInNow: "Влез сега",
    signInToDeleteVideos: "Влезте, за да изтривате видеа.",
    signInToKurotubeStudio: "Влезте в Студио на Черна Тръба",
    signInToManageUploadQueues: "Влезте, за да управлявате опашки за качване, видео съдържание, анализ на задържане и премиери на канала.",
    signInToSubmitAnAppeal: "Влезте, за да подадете обжалване.",
    signLanguageInterpreterPip: "Преводач на жестов език (PiP)",
    signLanguageTracksMustBeOf: "Записите на жестов език трябва да са от тип видео.",
    someTracksFailedToUpload: "Някои записи не успяха да се качат.",
    splitEpisodeSegmentsSoViewersCan: "Разделете сегментите на епизода, за да могат зрителите да прескачат към ключови моменти",
    standardDubbingAudio: "Стандартен дублаж / аудио",
    standardKurotubeLicense: "Стандартен лиценз на Черна Тръба",
    standardSubtitles: "Стандартни субтитри",
    standardVideoVersion: "Стандартна версия на видео",
    start: "Старт",
    startSeconds: "Старт (секунди)",
    startPart: "Начална част",
    startTimeForChapter: "Начално време за глава",
    stop: "Стоп",
    stopPracticeMode: "Спри режима на практика",
    stopShortsRecording: "Спри записа на Shorts",
    storageUsed: "Използвано хранилище:",
    studioComplianceQuality: "Съответствие и качество на студиото",
    studyFriendly: "Удобно за учене",
    studyFriendly_2: "Удобно за учене",
    submitModerationAppeal: "Подай обжалване на модерация",
    subtitleFileIsEmpty: "Файлът със субтитри е празен.",
    subtitleLabel: "Етикет на субтитри",
    subtitleLabelAutoFilledByLanguage: "Етикет на субтитри (автоматично попълнен по език)",
    subtitleLanguage: "Език на субтитри",
    subtitlesVttSrtAssAiCaptions: "Субтитри (VTT / SRT / ASS) и AI надписи",
    subtitlesAudio: "Субтитри и аудио",
    subtitlesLyricsAudioVideo: "Субтитри, текст, аудио и видео",
    suchAsPaidProductPlacementSponsorships: "Като платено продуктово позициониране, спонсорства или препоръки.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Синхронизиран текст и караоке (LRC / Подобрен LRC / VTT)",
    tapUploadAboveToSelectA: "Докоснете „Качи“ по-горе, за да изберете видео и да попълните детайлите му за публикуване.",
    targetAiSubtitleLanguage: "Целеви език за AI субтитри",
    tellViewersAboutYourVideoTimestamps: "Разкажете на зрителите за видеото си, времеви печати, благодарности или #етикети",
    testNewUploadEvent: "Тествай събитие new_upload",
    testThumbnailsTitlesWithStatisticalSignificance: "Тествайте миниатюри и заглавия със статистическа значимост",
    testTitlesAndThumbnails: "Тествайте заглавия и миниатюри",
    theVideoOwnerDisabledClipCreation: "Собственикът на видеото е деактивирал създаването на клипове за това видео.",
    thereAreNoActiveWarningsOr: "Няма активни предупреждения или модерационни санкции за вашия акаунт.",
    thumbnailSubtitles: "Миниатюра и субтитри",
    thumbnailBUrlData: "URL / данни на миниатюра B",
    thumbnailCUrlData: "URL / данни на миниатюра C",
    thumbnailTranslations: "Преводи на миниатюри",
    thumbnailVariantC: "Вариант C на миниатюра",
    time: "Време:",
    timestampSeconds: "Времеви печат (секунди)",
    titleEGFrierenSawanoHiroyuki: "Заглавие (напр. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "A/B експеримент със заглавие и миниатюра",
    titleThumbnailABExperiments: "A/B експерименти със заглавие и миниатюра",
    titleThumbnailRolledBackToBaseline: "Заглавието и миниатюрата са върнати към базовото състояние.",
    titleThumbnailOrTrackListChanged: "Заглавието, миниатюрата или списъкът със записи са променени след последния доклад за QA. Изпълнете QA отново преди публикуване, за да запазите резултатите точни.",
    to: "до",
    toHelpViewersDiscoverYourVideo: "за да помогнат на зрителите да открият вашето видео.",
    topicBroadcastNote: "Тема / бележка за излъчване",
    totalCalls: "Общо обаждания",
    totalDuration: "Обща продължителност:",
    totalViews: "общо гледания",
    trackRemoved: "Записът е премахнат",
    trackVersionHistory: "История на версиите на записа",
    unlisted: "непубликувано",
    unlisted_2: "Непубликувано",
    unpin: "Откачи",
    unsupportedVideoFormat: "Неподдържан видео формат.",
    upcomingEpisodeTitle: "Заглавие на предстоящ епизод",
    upload: "Качи",
    upload1OrMultipleAudioDubs: "Качи 1 или няколко аудио дублежа",
    upload1OrMultipleVideoDub: "Качи 1 или няколко видео дублажни записа",
    upload1OrMultipleVttSrt: "Качи 1 или няколко VTT / SRT / ASS файла",
    uploadFailed: "Качването не успя",
    uploadFormat: "Формат на качване",
    uploadFromGallery: "Качи от галерията",
    uploadNow: "Качи сега",
    uploadSequentialAnimeTutorialEpisodes: "Качете последователни аниме / учебни епизоди",
    uploadVideosViaTheUploadTab: "Качвайте видеа чрез раздела за качване, за да управлявате детайли, субтитри и графици за издаване тук.",
    uploadingDetails: "Качване на детайли...",
    uploadingVideo: "Качване на видео...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Качванията се поставят автоматично на пауза, защото режимът „Качване само през Wi-Fi“ е активен.",
    uploadsAreSplitInto256Kb: "Качванията се разделят на части от 256 KB, за да могат безопасно да се възобновят при прекъсване. Кандидатите за миниатюри и спрайтовете за търсене се извличат директно на устройството, преди да се отвори екранът за добавяне на детайли.",
    usage: "Употреба:",
    useTheEditButtonOnEach: "Използвайте бутона за редактиране на всяко видео, за да управлявате видимост, аудитория COPPA, споменавания на @канал в заглавието, платени промоции, глави по хронология, AI субтитри и крайни екрани.",
    useTheSliderOrLeftRight: "Използвайте плъзгача или стрелките наляво/надясно върху маркер, за да преместите секунди.",
    userIsNotAuthenticated: "Потребителят не е удостоверен.",
    userNotFound: "Потребителят не е намерен.",
    variantBThumbnail: "Миниатюра вариант B",
    variantBTitleMax2Title: "Заглавие вариант B (макс. 2 варианта на заглавие общо)",
    versionHistory: "История на версиите",
    viaInviteLinkOnly: "Само чрез връзка с покана",
    videoCards: "Видео карти",
    videoChapters: "Видео глави",
    videoDeleted: "Видеото е изтрито",
    videoDescriptionUpTo10000Characters: "Описание на видеото до 10000 символа",
    videoDetailsUploadedSaved: "Детайлите на видеото са качени и запазени",
    videoDubbingTrackLanguageVersion: "Видео дублежен запис / езикова версия",
    videoDubbingTrackLanguage: "Език на видео дублежен запис",
    videoDubbingTracks: "Видео дублежни записи",
    videoFrameOptions: "Опции за видео кадър",
    videoFrameSampling: "Вземане на видео кадри",
    videoLocation: "Местоположение на видео",
    videoMoodVibeMoodDiscovery: "Настроение / вибрация на видео (откриване на настроение)",
    videoMoodSpoilerProtectionAiLanguage: "Настроение на видео, защита от спойлери, AI, език и етикети",
    videoNotFound: "Видеото не е намерено.",
    videoPassedAllPreFlightQa: "Видеото премина всички проверки преди полет!",
    videoPreview: "Преглед на видео",
    videoReadyCompleteDetailsBeforePublishing: "Видеото е готово! Попълнете детайлите преди публикуване.",
    videoRemoval: "Премахване на видео",
    videoSyncOffsetMilliseconds: "Отклонение на синхронизацията на видео в милисекунди",
    videoTagsCommaSeparatedMax20: "Етикети на видео (разделени със запетая, макс. 20)",
    videoTitleIsRequired: "Заглавието на видеото е задължително.",
    videoTitleMustBe100Characters: "Заглавието на видеото трябва да е 100 символа или по-малко.",
    videoTrackLabel: "Етикет на видео запис",
    videosCommentsCommunityPosts: "видеа, коментари и публикации на общността",
    viewAll: "Виж всички",
    viewerClipping: "Изрязване от зрител",
    viewerSuggestions: "Предложения от зрители",
    viewers: "зрители",
    views: "гледания",
    visibility: "Видимост",
    warningHistoryAppealStatus: "История на предупреждения и статус на обжалване",
    warnings: "Предупреждения",
    webhookCreatedCopyYourHmacSigning: "Уебхукът е създаден. Копирайте сега своя HMAC таен ключ за подписване.",
    webhookDeliveryLogNotFound: "Дневникът за доставка на уебхук не е намерен.",
    webhookDeliveryLogsMax5Retries: "Дневници за доставка на уебхукове (макс. 5 повторни опита + мъртво писмо)",
    webhookEnabled: "Уебхукът е активиран.",
    webhookEndpointUrl: "URL на крайна точка на уебхук",
    webhookEndpointUrlIsInvalidOr: "URL на крайната точка на уебхук е невалиден или блокиран.",
    webhookHmacSigningSecretShownOnce: "HMAC таен ключ за подписване на уебхук (показва се само веднъж)",
    webhookName: "Име на уебхук",
    webhookNameEGDiscordRelay: "Име на уебхук (напр. Discord Relay)",
    webhookNameCannotBeEmpty: "Името на уебхука не може да е празно.",
    webhookNotFound: "Уебхукът не е намерен.",
    webhookRevoked: "Уебхукът е оттеглен.",
    webhookSigningSecretRotated: "Таен ключ за подписване на уебхук е завъртян.",
    webhooksOkDlq: "Уебхукове (OK / DLQ)",
    webvttStoredInBlob: "WebVTT се съхранява в blob.",
    whatAreYouWorkingOnShare: "Върху какво работите? Споделете клипове, анкети или най-новото си издание...",
    winningVariantAppliedToVideo: "Печелившият вариант е приложен към видеото!",
    writeAClearRejectionReasonFor: "Напишете ясна причина за отхвърляне за сътрудника...",
    writeAMessageOrAttachA: "Първо напишете съобщение или прикачете снимка/видео.",
    writeFullEpisodeSynopsisKeyChapter: "Напишете пълно резюме на епизода, ключови времеви печати на глави, музикални благодарности, референтни връзки или @споменаване на канали на сътрудници...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (използвайте като ключ за идемпотентност)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Максимален брой заявки в минута за API ключа",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Остатъчна квота в активния прозорец",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Епохални секунди, когато квотата се нулира",
    xRayCardCategory: "Категория на X-Ray карта",
    xRayCardEditedPublished: "X-Ray картата е редактирана и публикувана.",
    xRayCardUpdated: "X-Ray картата е актуализирана.",
    xRayInfoCards: "X-Ray информационни карти",
    xRayInfoCardsCommunitySuggestions: "X-Ray информационни карти и предложения от общността",
    xRayPublishStatus: "Статус на публикуване на X-Ray",
    xRaySuggestionEditedPublished: "Предложението за X-Ray е редактирано и публикувано.",
    xRaySuggestions: "Предложения за X-Ray",
    yesItIsMadeForKids: "Да, направено е за деца",
    youCanChoose1ImageFor: "Можете да изберете 1 изображение за избрания език или да изберете няколко файла с имена ",
    youDoNotHaveAnySeries: "Все още нямате поредици. Създайте първата си поредица по-горе!",
    youDoNotHavePermissionTo: "Нямате разрешение да изтриете това видео.",
    youDoNotHavePermissionTo_2: "Нямате разрешение да редактирате това видео.",
    yourAccountIsSuspendedBanned: "Вашият акаунт е спрян (баннат)",
    zone: "Зона:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " акаунти за управление на демо сийдър, модерация, обратна връзка от потребители и сигурност.",
    demoBadgeOnCards: "\"DEMO\" Значка върху карти",
    demoBadgeShown: "\"DEMO\" значката е показана.",
    demoFiles: "/demo/ Файлове",
    accessDeniedAdminOnly: "Достъпът е отказан • Само администратори",
    accountAppeal: "Обжалване на акаунт",
    accountBanLifted: "Банът на акаунта е вдигнат.",
    actionReasonNoteForWarningBan: "Бележка за причина за действие (за предупреждение / бан)...",
    active: "Активно",
    actor: "Извършител:",
    addHomeBanner: "Добави начален банер",
    addShopItemVirtualCoins: "Добави артикул в магазина (виртуални монети)",
    adminConsole: "Администраторска конзола",
    adminPermissionRequired: "Изисква се разрешение на администратор",
    allDemoDocuments: "Всички демо документи",
    andThe: "и",
    appealApprovedAccountContentRestored: "Обжалването е одобрено и акаунтът/съдържанието е възстановено.",
    appealRejected: "Обжалването е отхвърлено.",
    approve: "Одобри",
    approvedByAdmin: "Одобрено от администратор",
    auto: "Автоматично",
    avatarFrame: "Рамка на аватар",
    badgeEGNew: "Значка (напр. НОВО)",
    badgeLabel: "Етикет на значка",
    banAccount: "Банни акаунт",
    banned: "БАННАТ",
    bannerDeleted: "Банерът е изтрит.",
    banners: "Банери",
    bannersList: "Списък с банери",
    browser: "Браузър:",
    coinPrice: "Цена в монети",
    coinReward: "Награда в монети",
    coinShopItemAdded: "Артикулът в магазина за монети е добавен!",
    coins: "Монети",
    consumableItem: "Консумативен артикул",
    cosmeticItemName: "Име на козметичен артикул...",
    create5FeaturedCreatorChannelsKagero: "Създайте 5 препоръчани канала на създатели (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 оригинални видеа (360p–4K, 24–240 FPS), 12 Shorts, незадължителен дублаж, VTT субтитри, глави и данмаку.",
    createSeasonalEvent: "Създай сезонно събитие",
    daily: "Ежедневно",
    dailyCheckIn: "Ежедневно отбелязване",
    danmakuStyle: "Стил на данмаку",
    deleteText: "Изтрий",
    deleteAll: "Изтрий всичко",
    deleteAllDemo: "Изтрий всички демо",
    deleteAllDemoData: "Да се изтрият ли всички демо данни?",
    deleteDemo: "ИЗТРИЙ ДЕМО",
    demoChannels: "Демо канали",
    demoDataGenerationCancelled: "Генерирането на демо данни е отменено.",
    demoDataStatus: "Статус на демо данни",
    demoSeederQuickUploadModerationFeedback: "Демо сийдър, бързо качване, модерация, обратна връзка и сигурност.",
    demoVideos: "демо видеа",
    description: "Описание",
    device: "Устройство:",
    durationDays: "Продължителност (дни)",
    eventAccentColor: "Акцентен цвят на събитие",
    eventDeleted: "Събитието е изтрито.",
    event: "Събитие:",
    evidence: "Доказателства:",
    exampleKurotubeEpisode1Teaser: "Пример: Черна Тръба Епизод 1 Тийзър",
    excluded: "изключени.",
    expReward: "EXP награда",
    failedToAddShopItem: "Неуспешно добавяне на артикул в магазина.",
    failedToApproveAppeal: "Неуспешно одобряване на обжалване.",
    failedToApproveVideo: "Неуспешно одобряване на видео.",
    failedToBanTargetAccount: "Неуспешно банване на целевия акаунт.",
    failedToDeleteBanner: "Неуспешно изтриване на банер.",
    failedToDeleteDemoData: "Неуспешно изтриване на демо данни.",
    failedToDeleteEvent: "Неуспешно изтриване на събитие.",
    failedToDeleteMission: "Неуспешно изтриване на мисия.",
    failedToDeleteReportTarget: "Неуспешно изтриване на цел на доклад.",
    failedToDeleteShopItem: "Неуспешно изтриване на артикул в магазина.",
    failedToDeleteVideo: "Неуспешно изтриване на видео.",
    failedToDismissReport: "Неуспешно отхвърляне на доклад.",
    failedToHideVideo: "Неуспешно скриване на видео.",
    failedToPopulateDemoData: "Неуспешно попълване на демо данни.",
    failedToRejectAppeal: "Неуспешно отхвърляне на обжалване.",
    failedToSaveBanner: "Неуспешно запазване на банер.",
    failedToSaveEvent: "Неуспешно запазване на събитие.",
    failedToSaveMission: "Неуспешно запазване на мисия.",
    failedToSendWarning: "Неуспешно изпращане на предупреждение.",
    failedToUpdateBadgeSetting: "Неуспешно актуализиране на настройка за значка.",
    failedToUpdateBannerStatus: "Неуспешно актуализиране на статуса на банер.",
    failedToUpdateEventStatus: "Неуспешно актуализиране на статуса на събитие.",
    failedToUpdateFeedbackStatus: "Неуспешно актуализиране на статуса на обратна връзка.",
    failedToUpdateItemStatus: "Неуспешно актуализиране на статуса на артикул.",
    failedToUpdateMissionStatus: "Неуспешно актуализиране на статуса на мисия.",
    failedToUpdateUserBanStatus: "Неуспешно актуализиране на статуса на бан на потребител.",
    failedToUploadVideo: "Неуспешно качване на видео.",
    featured: "ПРЕПОРЪЧАНО",
    featuredContentCuratedByKurotubeAdmins: "Препоръчано съдържание, подбрано от администратори на Черна Тръба.",
    feedback: "Обратна връзка",
    feedbackBugReportsInbox: "Входяща кутия за обратна връзка и доклади за грешки",
    feedbackScreenshotAttachment: "Прикачен файл със снимка на екрана за обратна връзка",
    fillDemoData: "Попълни демо данни",
    folderWillBeDeletedYourReal: "папката ще бъде изтрита. Вашите истински видеа остават в безопасност.",
    followChannel: "Последвай канал",
    hide: "Скрий",
    highlightTitle: "Заглавие на акцент...",
    home: "Начало",
    homeBannerAdded: "Началният банер е добавен.",
    ifEmptyAFrameIsAutomatically: "Ако е празно, кадър автоматично се заснема от видеото.",
    imageUrlOptional: "URL на изображение (по избор)",
    items: "Артикули",
    kuroOutfit: "Куро облекло",
    kurotubeAdminPanel: "Администраторски панел на Черна Тръба",
    limitedSeasonalEvents: "Ограничени сезонни събития",
    loadingAnalyticsSummary: "Зареждане на обобщение на анализа...",
    manageMissions: "Управление на мисии",
    markAsShort916: "Отбележи като Short (9:16)",
    markAsSpoilerHeavy: "Отбележи като с много спойлери",
    markDemoVideosOnTheFeed: "Отбелязвайте демо видеата в емисията.",
    markResolved: "Отбележи като разрешено",
    markReviewed: "Отбележи като прегледано",
    mediaSize: "Размер на медия",
    minLevel: "Мин. ниво",
    missionDeleted: "Мисията е изтрита.",
    missionTitleEGWatch5: "Заглавие на мисия (напр. Гледай 5 аниме видеа)...",
    moderation: "Модерация",
    newMissionAdded: "Добавена е нова мисия!",
    noAppealsSubmittedYet: "Все още няма подадени обжалвания.",
    noBannersSavedYet: "Все още няма запазени банери.",
    noMatchingAuditLogEntriesYet: "Все още няма съвпадащи записи в одитния дневник.",
    noNonDemoAccountsRegisteredYet: "Все още няма регистрирани недемо акаунти.",
    noReportsMatchThisFilter: "Нито един доклад не отговаря на този филтър.",
    noSeasonalEventLinkGeneral: "Няма връзка към сезонно събитие (обща)",
    noUserFeedbackMatchesTheFilter: "Нито една потребителска обратна връзка не отговаря на филтъра.",
    noVideosInDatabaseYet: "Все още няма видеа в базата данни.",
    oneTime: "Еднократно",
    openOnly: "Само отворени",
    openReports: "Отворени доклади",
    or: "или",
    originalVideoSourcesOfflineFallback: "Оригинални видео източници и офлайн резервен вариант",
    password: "Парола:",
    pending: "чакаща",
    phase: "Фаза:",
    play: "Пусни",
    postComment: "Публикувай коментар",
    previewToken: "Токен за преглед",
    profileTheme: "Тема на профил",
    publishVideo: "Публикувай видео",
    quickInitial1VideoTitleUpload: "Бързо първоначално качване на 1 видео + заглавие преди етап 7 на студиото.",
    quickUploadAdmin: "Бързо качване (администратор)",
    readOnlyChronologicalTrailForSign: "Хронологична следа само за четене за влизания, 2FA, оттегляния на сесии и лимити на скоростта.",
    realAnalyticsNonDemo: "Реален анализ (недемо)",
    realChannels: "Истински канали",
    realVideos: "Истински видеа",
    reject: "Отхвърли",
    rejectedByAdmin: "Отхвърлено от администратор",
    reloadAnalytics: "Презареди анализа",
    reportDismissed: "Докладът е отхвърлен.",
    reportsQueue: "Опашка с доклади",
    reviewAppeals: "Преглед на обжалвания",
    reviewerNote: "Бележка на рецензента...",
    role: "Роля:",
    routeZonesAnime: "Маршрут (/zones/anime)",
    route: "Маршрут:",
    royaltyFreeVideoCatalog: "Каталог с видеа без авторски такси",
    safeToReRunWithoutDuplicates: "Безопасно за повторно изпълнение без дубликати. Изтрийте демо данните, след като истинските видеа бъдат качени в студиото (етап 7).",
    saveBanner: "Запази банер",
    saveMission: "Запази мисия",
    searchActionUidUsernameOrSummary: "Търси действие, UID, потребителско име или резюме...",
    seasonal: "Сезонно",
    seasonalEventNameEGWinter: "Име на сезонно събитие (напр. Зимно рифово гала)...",
    seasonalEventSaved: "Сезонното събитие е запазено!",
    security: "Сигурност",
    securityAuditLogImmutable: "Одитен дневник за сигурност (непроменим)",
    selectAVideoAndEnterA: "Първо изберете видео и въведете заглавие.",
    sender: "Подател:",
    shareVideo: "Сподели видео",
    shopItemDeleted: "Артикулът в магазина е изтрит.",
    shortEventDescription: "Кратко описание на събитие...",
    shortSubtitle: "Кратък субтитър...",
    shortVideoSummary: "Кратко резюме на видео...",
    showingUserFeedbackSubmittedFromSettings: "Показва потребителска обратна връзка, изпратена от настройки (S12-04) и центъра за помощ.",
    stickerPack: "Пакет със стикери",
    subCategory: "Подкатегория",
    switchAccount: "Смени акаунт",
    tagsCommaSeparated: "Етикети (разделени със запетая)",
    target: "Цел",
    targetAccountBanned: "Целевият акаунт е баннат.",
    targetDeletedTakenDown: "Целта е изтрита/премахната.",
    testAccount: "Тестов акаунт:",
    thisPageIsOnlyAvailableFor: "Тази страница е достъпна само за ",
    thumbnailOptional: "Миниатюра (по избор)",
    toContinue: "за да продължите:",
    toUpdateToTheLatestSeekable: "за актуализиране до най-новия формат с търсене.",
    total: "общо",
    type: "Тип",
    typeDeleteDemoToConfirm: "Въведете DELETE DEMO, за да потвърдите.",
    unban: "Разбанни",
    until: "до",
    uploadVideo: "Качи видео",
    userModeration: "Модерация на потребители",
    usesOfficialRoyaltyFreeHttpsStreaming: "Използва официални HTTPS източници за стрийминг без авторски такси (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) с автоматично връщане към локални клипове, когато сте офлайн.",
    videoApproved: "Видеото е одобрено.",
    videoDeleted: "Видеото е изтрито.",
    videoFileMp4Webm: "Видео файл (MP4/WebM) *",
    videoHidden: "Видеото е скрито.",
    videoMoodOptional: "Настроение на видео (по избор)",
    videoTitle: "Заглавие на видео *",
    videosShorts: "Видеа и Shorts",
    videosList: "Списък с видеа",
    views: "Гледания",
    virtualCoinShop: "Магазин за виртуални монети",
    warn: "Предупреди",
    warningSentToUser: "Предупреждението е изпратено на потребителя.",
    warnings: "Предупреждения:",
    watchMinutes: "Минути гледане",
    watchVideos: "Гледай видеа",
    weekly: "Седмично",
    zone: "Зона",
  },
  accessibility: {
    poseExpressionVariants: "(Варианти на поза/изражение)",
    aBExperimentsRequire2To: "A/B експериментите изискват 2 до 3 варианта.",
    buttonsButtonRippleEffect: "Бутони (бутон и ефект на вълни):",
    closeDrawer: "Затвори чекмедже",
    closeDrawer_2: "Затвори чекмедже",
    closeReactionDuet: "Затвори дует с реакция",
    closeVoting: "Затвори гласуване",
    dangerButtonClicked: "Бутонът за опасност е щракнат!",
    ghostButtonClicked: "Призрачният бутон е щракнат!",
    iconbuttonClicked: "Бутонът с икона е щракнат",
    localAccountVerificationEmailUseThe: "Имейл за проверка на локален акаунт. Използвайте токена или бутона по-долу, за да продължите.",
    maximum2TitleVariants: "Максимум 2 варианта на заглавие.",
    maximum3ThumbnailVariants: "Максимум 3 варианта на миниатюра.",
    openAdminPanel: "Отвори администраторски панел",
    openAnyVideoAndTapThe: "Отворете което и да е видео и докоснете бутона „Учи“ под плейъра, за да улавяте думи от субтитрите.",
    openAnyVideoPlayerToCreate: "Отворете който и да е видеоплейър, за да създадете бележки с времеви печати в Markdown или цветни отметки върху лентата за търсене.",
    openSlideDrawerDemo: "Отвори демонстрация на плъзгащо се чекмедже",
    openVoting: "Отвори гласуване",
    outlineButtonClicked: "Контурният бутон е щракнат!",
    primaryButtonClicked: "Основният бутон е щракнат!",
    secondaryButtonClicked: "Вторичният бутон е щракнат!",
    toggle: "Превключи",
    toggleAllIcons: "Превключи всички икони",
    uploadedSintel1080pBlenderOpenMovie: "Качено: Преглед на Sintel 1080p Blender Open Movie!",
  },
  routes: {
    applicationError: "Грешка в приложението",
    failedToLoadAdminPanel: "Неуспешно зареждане на администраторски панел",
    failedToLoadChannel: "Неуспешно зареждане на канал",
    failedToLoadCircleDetails: "Неуспешно зареждане на детайли за кръг",
    failedToLoadClipDetails: "Неуспешно зареждане на детайли за клип",
    failedToLoadClips: "Неуспешно зареждане на клипове",
    failedToLoadCommunityCircles: "Неуспешно зареждане на кръгове на общността",
    failedToLoadCommunityGuidelines: "Неуспешно зареждане на правила на общността",
    failedToLoadContributionsHub: "Неуспешно зареждане на център за приноси",
    failedToLoadConversation: "Неуспешно зареждане на разговор",
    failedToLoadDataInspector: "Неуспешно зареждане на инспектор на данни",
    failedToLoadDevMailbox: "Неуспешно зареждане на пощенска кутия за разработчици",
    failedToLoadDigitalWellbeing: "Неуспешно зареждане на дигитално благополучие",
    failedToLoadDownloads: "Неуспешно зареждане на изтегляния",
    failedToLoadEmbedPlayer: "Неуспешно зареждане на вграден плейър",
    failedToLoadFollowing: "Неуспешно зареждане на следвани",
    failedToLoadHelpCenter: "Неуспешно зареждане на център за помощ",
    failedToLoadHelpTopic: "Неуспешно зареждане на тема за помощ",
    failedToLoadHistory: "Неуспешно зареждане на история",
    failedToLoadHome: "Неуспешно зареждане на начало",
    failedToLoadKuroReward: "Неуспешно зареждане на Куро награда",
    failedToLoadKuroShop: "Неуспешно зареждане на Куро магазин",
    failedToLoadKurotubeStudio: "Неуспешно зареждане на Студио на Черна Тръба",
    failedToLoadKurowrapped: "Неуспешно зареждане на Куро обобщение",
    failedToLoadLikedVideos: "Неуспешно зареждане на харесани видеа",
    failedToLoadMessages: "Неуспешно зареждане на съобщения",
    failedToLoadMyNotes: "Неуспешно зареждане на моите бележки",
    failedToLoadNotifications: "Неуспешно зареждане на известия",
    failedToLoadOnThisDay: "Неуспешно зареждане на спомени „На този ден“",
    failedToLoadPasswordRecovery: "Неуспешно зареждане на възстановяване на парола",
    failedToLoadPasswordReset: "Неуспешно зареждане на нулиране на парола",
    failedToLoadPlaylists: "Неуспешно зареждане на плейлисти",
    failedToLoadPrivacyPolicy: "Неуспешно зареждане на политика за поверителност",
    failedToLoadPrivateVault: "Неуспешно зареждане на личен сейф",
    failedToLoadProfile: "Неуспешно зареждане на профил",
    failedToLoadRegistrationPage: "Неуспешно зареждане на страница за регистрация",
    failedToLoadReleaseSchedule: "Неуспешно зареждане на график за издаване",
    failedToLoadSearchResults: "Неуспешно зареждане на резултати от търсене",
    failedToLoadSeriesDetails: "Неуспешно зареждане на детайли за поредица",
    failedToLoadSeriesHub: "Неуспешно зареждане на център за поредици",
    failedToLoadSettings: "Неуспешно зареждане на настройки",
    failedToLoadShorts: "Неуспешно зареждане на Shorts",
    failedToLoadSignInPage: "Неуспешно зареждане на страница за вход",
    failedToLoadSplitView: "Неуспешно зареждане на разделен изглед",
    failedToLoadStudyMode: "Неуспешно зареждане на режим на учене",
    failedToLoadStyleGuide: "Неуспешно зареждане на ръководство за стил",
    failedToLoadTermsOfService: "Неуспешно зареждане на условия за ползване",
    failedToLoadTopic: "Неуспешно зареждане на тема",
    failedToLoadVideoPlayer: "Неуспешно зареждане на видеоплейър",
    failedToLoadVirtualCoinAccount: "Неуспешно зареждане на акаунт за виртуални монети",
    failedToLoadWatchLater: "Неуспешно зареждане на „Гледай по-късно“",
    failedToLoadZones: "Неуспешно зареждане на зони",
    pageNotFound: "Страницата не е намерена",
  },
  gamification: {
    msg_1StreakShield: " (+1 щит за серия)",
    streakFreezeActive: " (Замразяването на серия е активно!)",
    buy: "+ Купи",
    buyMore: "+ Купи още",
    msg_1StreakFreezeCrystal: "+1 кристал за замразяване на серия",
    avatarFrame: "+Рамка на аватар",
    msg_1DayMissed1StreakFreeze: "Пропуснат 1 ден — 1 замразяване на серия ще защити автоматично серията ви днес.",
    accountIsInactiveOrRestricted: "Акаунтът е неактивен или ограничен.",
    activeBoostsNone: "Активни усилвания: Няма",
    activity: "Активност",
    allLevels: "Всички нива",
    alreadyCheckedInToday: "Вече сте отбелязани днес.",
    angry: "Ядосан",
    autoArmed: "Автоматично въоръжено",
    avatarPreview: "Преглед на аватар",
    awesome: "Страхотно!",
    badgeUnlocked: "ЗНАЧКАТА Е ОТКЛЮЧЕНА!",
    best: "Най-добро",
    bonusTidalCyanFrame: "Бонус: Приливна циан рамка",
    buy_2: "Купи",
    buyNow: "Купи сега",
    cancelChangeMethod: "Отмени и смени метода",
    categorySpotlight: "Акцент на категория",
    checkStatusSimulatePaymentSuccess: "Провери статус / Симулирай успешно плащане",
    checkInFailed: "Отбелязването не успя",
    checkedInToday: "Отбелязан днес",
    claim: "Вземи",
    claimed: "Взето",
    claiming: "Вземане...",
    closeBadgeDetails: "Затвори детайлите за значка",
    closeCelebration: "Затвори празненството",
    closeDialog: "Затвори диалог",
    closePreview: "Затвори преглед",
    coinsDayCap: "Монети/Дневен лимит",
    common: "Обикновена",
    completeTargetToUnlock: "Завърши целта, за да отключиш",
    copied: "Копирано!",
    current: "Текущо",
    d7Grand: "Д7 • Гранд",
    dailyCheckIn: "Ежедневно отбелязване",
    dailyCoinCap: "Дневен лимит за монети",
    date: "Дата",
    detail: "Детайл",
    downloadQr: "Изтегли QR",
    epic: "Епична",
    equip: "Екипирай",
    equipNow: "Екипирай сега",
    equipped: "Екипирано",
    equippedCosmeticUpdated: "Екипираната козметика е актуализирана!",
    excited: "Въодушевен",
    failedToClaimMission: "Неуспешно вземане на мисия",
    failedToEquipItem: "Неуспешно екипиране на артикул",
    failedToUpdateProfileShowcase: "Неуспешно актуализиране на витрината на профила",
    failedToUseItem: "Неуспешна употреба на артикул",
    filterMonth: "Филтрирай месец",
    fireShot: "Огнен изстрел",
    frame: "Рамка",
    framePreview: "Преглед на рамка",
    happy: "Щастлив",
    instantQrisAllEWallets: "Моментален QRIS (всички електронни портфейли)",
    insufficientVirtualCoinsBalance: "Недостатъчен баланс на виртуални монети.",
    itemIsNotAvailableInThe: "Артикулът не е наличен в магазина.",
    itemNotOwnedInInventory: "Артикулът не е притежаван в инвентара.",
    jealous: "Ревнив",
    kuroInteractive: "Куро (интерактивен)",
    kuroCostume: "Куро костюм",
    kuroMascot: "Куро талисман",
    kuroRewardNavigation: "Навигация за Куро награди",
    kuroShop: "Куро магазин",
    kuroShopCategories: "Категории на Куро магазин",
    kuroShopCategoryCarousel: "Въртележка с категории на Куро магазин",
    kyuuuTapKuroToChat: "Кюууу~! Докосни Куро, за да чатиш!",
    ledger: "Книга",
    ledgerEntryDetails: "Детайли за запис в книгата",
    legendary: "Легендарна",
    levelUp: "НИВО НАГОРЕ!",
    levels06Roadmap: "Пътна карта за нива 0–6",
    limited: "Ограничена",
    limitedEvent: "ОГРАНИЧЕНО СЪБИТИЕ",
    list: "Списък",
    locked: "Заключено",
    love: "Любов",
    maxLevel: "Макс. ниво",
    minimize: "Минимизирай",
    missed2DaysCheckInRestarts: "Пропуснати 2+ дни — отбелязването се рестартира от ден 1.",
    missionNotFound: "Мисията не е намерена.",
    missionProgressHasNotReachedThe: "Напредъкът на мисията все още не е достигнал целта.",
    missionRewardHasAlreadyBeenClaimed: "Наградата за мисията вече е взета за този период.",
    mood: "Настроение",
    needCoins: "Нужни монети",
    newPerksUnlocked: "Отключени нови привилегии:",
    nextItem: "Следващ артикул",
    noActiveMissions: "Няма активни мисии",
    noBadgesInThisCategory: "Няма значки в тази категория",
    noMatchingOutfitsOrItemsFound: "Не са намерени съвпадащи облекла или артикули.",
    noPublicCatalogVideosFoundYet: "Все още няма намерени публични каталогови видеа.",
    noUnlockedBadgesYet: "Все още няма отключени значки",
    notOwned0x: "Не е притежаван (0x)",
    on: "Вкл",
    onlyAdminsCanDeleteCatalogItems: "Само администратори могат да изтриват каталогови артикули.",
    onlyAdminsCanManageSeasonalEvents: "Само администратори могат да управляват сезонни събития.",
    onlyAdminsCanModifyMissions: "Само администратори могат да променят мисии.",
    onlyAdminsCanModifyShopItems: "Само администратори могат да променят артикули в магазина.",
    openKuroBuddy: "Отвори Куро приятел",
    outOfStockPurchaseOneFirst: "Изчерпано. Първо купете едно в Куро магазина.",
    owned: "Притежавано",
    pet: "Погали",
    pinned: "Закачено",
    pressFireShotToPreviewLive: "Натиснете „Огнен изстрел“, за да прегледате на живо летящо данмаку",
    previewOnProfileCardBackdrop: "Преглед върху фон на профилна карта",
    previousItem: "Предишен артикул",
    progress: "Напредък",
    purchaseFailed: "Покупката не успя",
    rare: "Рядка",
    readyToday: "Готово днес",
    recommend: "Препоръчай",
    removeFromShowcase: "Премахни от витрината",
    rest: "Почивка",
    rewardsOutfits: "Награди и облекла",
    sad: "Тъжен",
    scared: "Изплашен",
    searchLedger: "Търси в книгата...",
    searchOutfitsFramesDanmakuStickers: "Търси облекла, рамки, данмаку, стикери...",
    selectKuroMood: "Избери настроение на Куро:",
    serverVerified: "Проверено от сървъра",
    shopItemNotFound: "Артикулът в магазина не е намерен.",
    showAll: "Покажи всички",
    showAllBadges: "Покажи всички значки",
    signInIsRequired: "Изисква се вход.",
    signInToEarnLevel06: "Влезте, за да печелите EXP за нива 0–6, серии за ежедневно отбелязване, мисии и 34 илюстрирани значки.",
    signInToEquipItems: "Влезте, за да екипирате артикули.",
    signInToPreviewAndUnlock: "Влезте, за да преглеждате и отключвате Куро облекла, рамки на аватар, теми на профил и помощни артикули с виртуални монети.",
    signInToTrackYourVirtual: "Влезте, за да следите баланса си на виртуални монети и EXP.",
    signInWithAnActiveAccount: "Влезте с активен акаунт, за да вземете мисии.",
    signInWithAnActiveAccount_2: "Влезте с активен акаунт, за да извършите ежедневно отбелязване.",
    signInWithAnActiveAccount_3: "Влезте с активен акаунт, за да пазарувате.",
    signInWithAnActiveAccount_4: "Влезте с активен акаунт, за да използвате помощни артикули.",
    sort: "Сортирай:",
    statusUnlocked: "Статус: Отключено!",
    streakFreezeCrystalWorksAutomaticallyTo: "Кристалът за замразяване на серия работи автоматично, за да защити серията ви, ако пропуснете 1 ден.",
    streakFreezeCrystals: "Кристали за замразяване на серия",
    supportedByAllEWalletsMobile: "Поддържано от всички електронни портфейли и мобилно банкиране",
    table: "Таблица",
    tapKuroToSeeReactions: "Докоснете Куро, за да видите реакции!",
    tapKuro: "Докосни Куро!",
    tapLevel: "Докосни ниво",
    tapTakoOrPickAnExpression: "Докоснете Тако или изберете изражение по-долу!",
    theme: "ТЕМА",
    thisSeasonalEditionItemIsNo: "Този артикул от сезонно издание вече не е активен.",
    tickle: "Гъделичкай",
    timestamp: "Времеви печат",
    toggleKuroBuddyPanel: "Превключи панела на Куро приятел",
    totalPayment: "Общо плащане",
    tryText: "Опитай",
    trySelectingAnotherMissionFilter: "Опитайте да изберете друг филтър за мисии.",
    unlockThisBadgeFirstToShowcase: "Първо отключете тази значка, за да я покажете.",
    unlocked: "Отключено",
    upcoming: "Предстоящи",
    use: "Използвай",
    utilityItemNotFound: "Помощният артикул не е намерен.",
    validFor: "Валидно за:",
    verifiedLedgerEntries: "проверени записи в книгата",
    verifyingBankIndonesiaQris: "Проверка на QRIS на Bank Indonesia...",
    viewEventMissions: "Виж мисии на събитие",
    virtualCoins: "Виртуални монети",
    watchVideosPostCommentsOrCheck: "Гледайте видеа, публикувайте коментари или се отбелязвайте ежедневно, за да отключите първите си значки.",
    yaaawnKuroIsTakingA5: "Прозяване... Куро си взема 5-минутна дрямка... Ззз",
    youAlreadyOwnThisCosmeticItem: "Вече притежавате този козметичен артикул.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Локално)",
    accountCreatedPleasePersonalizeYourProfile: "Акаунтът е създаден! Моля, персонализирайте профила си.",
    accountEmailAddress: "Имейл адрес на акаунта",
    accountNotFoundToComplete2fa: "Акаунтът не е намерен за завършване на 2FA проверка.",
    addAnotherAccount: "Добави друг акаунт",
    alreadyHaveAnAccount: "Вече имате акаунт?",
    anErrorOccurredWhileProcessingThe: "Възникна грешка при обработка на заявката.",
    and: "и",
    animeFanContentCreatorOnKurotube: "Фен на аниме и създател на съдържание в Черна Тръба!",
    appTheme: "Тема на приложението",
    appearanceLanguage: "Външен вид и език",
    available: "Налично",
    backToSignIn: "Обратно към вход",
    becauseKurotubeRunsOnALocal: "Тъй като Черна Тръба работи на локален бекенд от етап 2, симулиран имейл е изпратен до ",
    checkingAvailability: "Проверка на наличност...",
    chooseAGoogleAccount: "Изберете Google акаунт",
    chooseAnActiveKurotubeAccount: "Изберете активен акаунт в Черна Тръба",
    chooseYourProfileAvatar: "Изберете аватара на профила си",
    chooseYourVisualThemeAndApp: "Изберете визуалната си тема и езика на приложението",
    closeAccountSwitcher: "Затвори превключвателя на акаунти",
    closeSignIn: "Затвори вход",
    confirmNewPassword: "Потвърди нова парола",
    connecting: "Свързване...",
    continue: "Продължи",
    continueThisAction: "продължите това действие",
    continueToKurotubeWithOneTap: "Продължете към Черна Тръба с едно докосване:",
    continueWatchingAsGuest: "Продължи да гледаш като гост",
    continueWithThisEmail: "Продължи с този имейл",
    createAStrongNewPasswordFor: "Създайте силна нова парола за вашия акаунт в Черна Тръба",
    createKurotubeAccount: "Създай акаунт в Черна Тръба",
    createNewAccount: "Създай нов акаунт",
    creatingAccount: "Създаване на акаунт...",
    currentPasswordIsIncorrect: "Текущата парола е неправилна",
    darkTheme: "Тъмна тема",
    dateOfBirthMin13Years: "Дата на раждане (мин. 13 години)",
    demoAccountsAreForInteractionSimulation: "Демо акаунтите са само за симулация на взаимодействия и не могат да се използват за вход.",
    demoAccountsCannotBeUsedTo: "Демо акаунтите не могат да се използват за вход.",
    devMailboxDevMailbox: "Пощенска кутия за разработчици (/dev/mailbox)",
    displayName: "Показвано име",
    emailAddress: "Имейл адрес",
    emailOrUsername: "Имейл или потребителско име",
    emailOrUsernameNotFound: "Имейлът или потребителското име не са намерени",
    enterOneOfYourUnusedSingle: "Въведете един от вашите неизползвани еднократни кодове за възстановяване (напр. ABCD-1234).",
    enterThe6DigitCodeFrom: "Въведете 6-цифрения код от вашето приложение за удостоверяване.",
    enterYourEmailOrUsername: "Въведете вашия имейл или потребителско име...",
    enterYourPassword: "Въведете паролата си...",
    enterYourRegisteredEmailToReceive: "Въведете регистрирания си имейл, за да получите връзка за възстановяване",
    exampleSakuraHaruka: "Пример: Sakura Haruka",
    failedToResetPassword: "Неуспешно нулиране на парола",
    failedToSwitchAccount: "Неуспешна смяна на акаунт",
    failedToSwitchProfile: "Неуспешна смяна на профил",
    fair: "Средно",
    finishEnterHome: "Завърши и влез в началото",
    forgotPassword: "Забравихте паролата си?",
    forgotPassword_2: "Забравихте паролата си?",
    googleSignInFailedPleaseTry: "Входът с Google не успя. Моля, опитайте отново.",
    hidePassword: "Скрий парола",
    iAgreeToKurotube: "Съгласен съм с Черна Тръба",
    invalidAuthenticatorCode: "Невалиден код за удостоверяване.",
    invalidEmailAddressFormat: "Невалиден формат на имейл адрес",
    invalidOrAlreadyUsedRecoveryCode: "Невалиден или вече използван код за възстановяване.",
    joinTheLargestCommunityOfAnime: "Присъединете се към най-голямата общност от създатели и зрители на аниме",
    kidsProfile: "Детски профил",
    kurotubeUsersMustBeAtLeast: "Потребителите на Черна Тръба трябва да са на поне 13 години.",
    kurotubeWillTailorVideoRecommendationsOn: "Черна Тръба ще персонализира видео препоръките в началната ви емисия",
    lightTheme: "Светла тема",
    minimum8Characters: "Минимум 8 символа...",
    mustBeSignedIn: "Трябва да сте влезли",
    mustBeSignedInToChange: "Трябва да сте влезли, за да смените парола",
    mustBeSignedInToUpdate: "Трябва да сте влезли, за да актуализирате профил",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Нова парола",
    newPasswordMustBeAtLeast: "Новата парола трябва да е поне 8 символа",
    newToKurotubeCommunity: "Нов сте в общността на Черна Тръба?",
    noSavedAccountsYetSignIn: "Все още няма запазени акаунти. Влезте, за да добавите акаунт.",
    openDevMailbox: "Отвори пощенска кутия за разработчици",
    or: "ИЛИ",
    password: "Парола",
    passwordConfirmationDoesNotMatch: "Потвърждението на паролата не съвпада",
    passwordMustBeAtLeast8: "Паролата трябва да е поне 8 символа",
    passwordResetLinkSentToDev: "Връзката за нулиране на парола е изпратена до /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Токенът за нулиране на парола е невалиден или изтекъл.",
    passwordStrength: "Сила на паролата:",
    passwordUpdatedPleaseSignIn: "Паролата е актуализирана! Моля, влезте.",
    pickAFavoritePresetCharacterOr: "Изберете любим предварително зададен герой или качете своя снимка",
    pleaseEnterAValidEmailAddress: "Моля, въведете валиден имейл адрес",
    pleaseEnterYourDateOfBirth: "Моля, въведете датата си на раждане (политика за възраст)",
    pleaseEnterYourDisplayName: "Моля, въведете показваното си име",
    pleaseEnterYourKurotubeAccountDetails: "Моля, въведете детайлите на вашия акаунт в Черна Тръба.",
    pleaseEnterYourKurotubeEmailOr: "Моля, въведете имейла или потребителското си име в Черна Тръба",
    pleaseEnterYourPassword: "Моля, въведете паролата си",
    primaryLanguage: "Основен език",
    profileNotFound: "Профилът не е намерен",
    quickSignInAsNakamaGoogle: "Бърз вход като Nakama Google",
    recovery: "Възстановяване",
    recoveryLinkSent: "Връзката за възстановяване е изпратена!",
    registrationFailedPleaseTryAgain: "Регистрацията не успя. Моля, опитайте отново.",
    rememberMe: "Запомни ме",
    repeatNewPassword: "Повторете новата парола...",
    resetPassword: "Нулирай парола",
    resetTokenNotFoundPleaseCheck: "Токенът за нулиране не е намерен. Моля, проверете връзката си отново.",
    savedAccounts: "Запазени акаунти",
    selectedAccountWasNotFound: "Избраният акаунт не е намерен",
    showPassword: "Покажи парола",
    signIn: "Влез",
    signInFailedPleaseVerifyYour: "Входът не успя. Моля, проверете данните си.",
    signInHere: "Влезте тук",
    signInToKurotube: "Влезте в Черна Тръба",
    signInWithGoogle: "Влез с Google",
    signInWithYourKurotubeAccount: "Влезте с вашия акаунт в Черна Тръба, за да взаимодействате, запазвате история на гледане и подкрепяте любимите си създатели!",
    signOutOfAllAccounts: "Излез от всички акаунти",
    signUp: "Регистрирай се",
    signUpNow: "Регистрирай се сега",
    signedOutOfAllAccounts: "Излязохте от всички акаунти",
    signingIn: "Влизане...",
    strong: "Силна",
    switchAccountProfile: "Смени акаунт и профил",
    termsOfServiceV10: "Условия за ползване v1.0",
    twoStepVerification: "Проверка в две стъпки",
    twoStepVerification2faIsRequired: "За този акаунт се изисква проверка в две стъпки (2FA).",
    uniqueUsername: "Уникално потребителско име",
    updating: "Актуализиране...",
    uploadCustomPhoto: "Качи персонализирана снимка",
    userNotFound: "Потребителят не е намерен",
    usernameIsInvalidOrAlreadyTaken: "Потребителското име е невалидно или вече е заето",
    verificationFailedPleaseCheckYourCode: "Проверката не успя. Моля, проверете кода си.",
    verificationToken: "Токен за проверка",
    verificationTokenIsInvalidOrExpired: "Токенът за проверка е невалиден или изтекъл.",
    verifySignIn: "Потвърди и влез",
    verifyUsingYourRegisteredWebauthnPasskey: "Потвърдете с регистрирания си WebAuthn ключ за достъп или биометрични данни на устройството.",
    verifyWithPasskey: "Потвърди с ключ за достъп",
    verifyingPasskey: "Проверка на ключ за достъп...",
    veryStrongSecure: "Много силна (сигурна)",
    veryWeak: "Много слаба",
    welcomeToKurotube: "Добре дошли в Черна Тръба!",
    whatAreYourInterests: "Какви са вашите интереси?",
    youMustAgreeToTheKurotube: "Трябва да се съгласите с Условията за ползване на Черна Тръба.",
    yourEmailHasBeenVerifiedPlease: "Имейлът ви е потвърден! Моля, влезте.",
  },
  analytics: {
    activeDays: "активни дни",
    activityIndex0100: "Индекс на активност (0–100)",
    additionalCountriesBreakdown: "Разбивка по допълнителни държави",
    audienceAnalyticsCards: "Карти за анализ на аудитория",
    backToYourAudience: "Обратно към вашата аудитория",
    clipsCreated: "Създадени клипове",
    completeBreakdown: "Пълна разбивка",
    downloadPngCard: "Изтегли PNG карта",
    failedToRenderKurowrappedCard: "Неуспешно изобразяване на Куро обобщение карта.",
    favoriteChannels: "Любими канали",
    hourlyViewingDensity: "Плътност на гледане по часове",
    hrs: "ч",
    index0100: "Индекс 0–100",
    kurowrappedCardIsReadyToShare: "Картата Куро обобщение е готова за споделяне!",
    latestCreation: "Най-ново творение",
    latestRelease: "Най-ново издание",
    nextAudienceCard: "Следваща карта за аудитория",
    notesSaved: "Бележките са запазени",
    onThisDayMemories: "Спомени „На този ден“",
    openFullBreakdown: "Отвори пълна разбивка",
    peak: "Пик",
    previousAudienceCard: "Предишна карта за аудитория",
    recentActivity: "Скорошна активност",
    selectKurowrappedYear: "Избери година за Куро обобщение",
    selected: "Избрано",
    sessionDurationDistribution: "Разпределение на продължителността на сесиите",
    shareCard: "Сподели карта",
    shares: "Споделяния",
    swipeTapAnyCardForFull: "Плъзнете и докоснете която и да е карта за пълни детайли",
    topVideosLiveStreams: "Топ видеа и стриймове на живо",
    topZones: "Топ зони",
    totalFollowers: "Общо последователи",
    videosDays: "Видеа и дни",
    viewCategoryDetails: "Виж детайли за категория",
    viewWatchesClipsAchievementsFromThis: "Виж гледания, клипове и постижения от този ден в минали години",
    watchTime: "Време за гледане",
    watchTime_2: "Време за гледане",
    weeklyActivityDistribution: "Разпределение на седмичната активност",
    window: "Прозорец",
    yourAudience: "Вашата аудитория",
  },
  search: {
    allDurations: "Всички продължителности",
    allQualities: "Всички качества",
    allTypes: "Всички типове",
    anytime: "По всяко време",
    channels: "Канали",
    communityCircles: "Кръгове на общността",
    contentChannels: "Съдържание и канали",
    duration: "Продължителност",
    episode: "Епизод",
    exploreSearchContent: "Разгледай и търси съдържание",
    followers: "последователи",
    hasSubtitlesVtt: "Има субтитри (VTT)",
    highestRated: "Най-високо оценени",
    insideVideoSubtitles: "Във видеото (субтитри)",
    long10Min: "Дълго (> 10 мин)",
    medium110Min: "Средно (1 - 10 мин)",
    members: "членове",
    mostPopular: "Най-популярни",
    mostRelevant: "Най-подходящи",
    multiAudioDubbed: "Мулти-аудио / дублирани",
    newest: "Най-нови",
    noMatchingResults: "Няма съвпадащи резултати",
    quality: "Качество",
    resetFilters: "Нулирай филтри",
    season: "Сезон",
    seasons: "Сезони",
    seriesSeasons: "Поредици и сезони",
    short1Min: "Кратко (< 1 мин)",
    showAllContent: "Покажи цялото съдържание",
    sortResults: "Сортирай резултати",
    thisMonth: "Този месец",
    thisWeek: "Тази седмица",
    thisYear: "Тази година",
    tryDifferentKeywordsOrAdjustDuration: "Опитайте различни ключови думи или коригирайте филтрите за продължителност, качество и дата на качване.",
    typeWordsOrDialogueSpokenInside: "Въведете думи или диалог, изговорени във видеата, в лентата за търсене по-горе, за да прескочите директно към този момент.",
    uploadDate: "Дата на качване",
    videoMood: "Настроение на видео",
    videos: "ВИДЕА",
    visitChannel: "Посети канал",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Активни сесии, 2FA и поверителност",
    allTopics: "Всички теми",
    backToHelpCenter: "Обратно към центъра за помощ",
    clickToUploadScreenshot: "Щракнете, за да качите снимка на екрана",
    closeTopicExplorer: "Затвори изследователя на теми",
    configurePipCaptionsDanmaku: "Конфигурирайте PiP, надписи и данмаку",
    contactUs: "Свържете се с нас",
    describeYourIssueInDetailIncluding: "Опишете проблема си подробно, включително кога е възникнал или каквито и да е съобщения за грешки...",
    didThisOfficialGuideHelpResolve: "Това официално ръководство помогна ли за разрешаване на проблема ви?",
    documentTableOfContents: "Съдържание на документа",
    expandAllSteps: "Разгъни всички стъпки",
    failedToSendSupportMessage: "Неуспешно изпращане на съобщение за поддръжка.",
    findGuidesFor60fpsPlaybackDanmaku: "Намерете ръководства за възпроизвеждане с 60FPS, данмаку, надписи, настройки на акаунт и офлайн съхранение.",
    guideCategories: "Категории ръководства",
    guideStepsCopiedToClipboard: "Стъпките на ръководството са копирани в клипборда.",
    guideSummary: "Резюме на ръководство",
    guidelines: "Насоки",
    help: "Помощ",
    helpPolicySettings: "Настройки за помощ и политики",
    helpCategories: "Категории помощ",
    helpCenter: "Център за помощ",
    helpSettings: "Настройки за помощ",
    helpTopicExplorer: "Изследовател на теми за помощ",
    helpTopicSearchResults: "Резултати от търсене на теми за помощ",
    howCanWeHelp: "Как можем да помогнем?",
    issueCategory: "Категория на проблема:",
    issueDescription: "Описание на проблема:",
    kurotubeHelpCenter: "Център за помощ на Черна Тръба",
    kurotubeHelpTopicExplorer: "Изследовател на теми за помощ на Черна Тръба",
    loadingMoreTopics: "Зареждане на още теми...",
    manageCacheResolution: "Управление на кеш и резолюция",
    maximumScreenshotSizeIs5mb: "Максималният размер на снимка на екрана е 5MB",
    noMatchingTopicsFound: "Не са намерени съвпадащи теми",
    notHelpful: "Не е полезно",
    of: "от",
    officialGuide: "Официално ръководство",
    officialNotesKuroteamTips: "Официални бележки и съвети от KuroTeam",
    officialPolicyLegalDocuments: "Официални политики и правни документи",
    offlineDownloads: "Офлайн изтегляния",
    openHelpTopicExplorer: "Отвори изследователя на теми за помощ",
    openTopicExplorer: "Отвори изследовател на теми",
    playerAudio: "Плейър и аудио",
    pleaseDescribeYourIssueMin8: "Моля, опишете проблема си (мин. 8 символа)",
    pngJpgUpTo5mb: "PNG, JPG до 5MB",
    popular: "Популярни",
    popularSearches: "Популярни търсения:",
    prerequisitesRequirements: "Предварителни условия и изисквания",
    print: "Печат",
    privacy: "Поверителност",
    questionsAboutThisPolicyContactKurotube: "Въпроси относно тази политика? Свържете се с поддръжката на Черна Тръба.",
    quickJump: "Бърз скок",
    quickSelfService: "Бързо самообслужване",
    readGuide: "Прочети ръководство",
    removeScreenshot: "Премахни снимка на екрана",
    reportAnIssue: "Докладвай проблем",
    screenshotAttachmentOptional: "Прикачен файл със снимка на екрана (по избор):",
    screenshotPreview: "Преглед на снимка на екрана",
    searchHelpTopics: "Търси теми за помощ",
    searchTopicsDanmakuSubtitlesPip: "Търси теми (данмаку, субтитри, PiP)...",
    selectACategoryOrSearchStep: "Изберете категория или търсете ръководства стъпка по стъпка",
    sendHelpMessage: "Изпрати съобщение за помощ",
    sendTicketScreenshots: "Изпрати билет и снимки на екрана",
    sendingReport: "Изпращане на доклад...",
    show8PopularTopics: "Покажи 8 популярни теми",
    showing: "Показване",
    stepByStepProcedure: "Процедура стъпка по стъпка",
    stillNeedHelpSendAnIssue: "Все още имате нужда от помощ? Изпратете доклад за проблем до официалния екип за поддръжка на Черна Тръба.",
    supportMessageSavedTheKurotubeSupport: "Съобщението за поддръжка е запазено! Екипът за поддръжка и администраторите на Черна Тръба могат да го прегледат.",
    terms: "Условия",
    thankYouForYourFeedback: "Благодарим ви за обратната връзка!",
    thankYouForYourFeedbackOur: "Благодарим ви за обратната връзка! Нашият екип продължава да подобрява ръководствата ни.",
    theHelpTopicYouAreLooking: "Темата за помощ, която търсите, може да е актуализирана или преместена.",
    topicNotFound: "Темата не е намерена",
    topics: "теми",
    topics_2: "Теми",
    unableToCopyGuideRightNow: "Не може да се копира ръководството в момента.",
    viewGuide: "Виж ръководство",
    yesHelpful: "Да, полезно",
  },
  misc: {
    more: "...още",
    clickToTestActiveStateMicro: "(Щракнете, за да тествате активно състояние и микроанимация)",
    noManualMeaningAdded: "(Не е добавено ръчно значение)",
    you: "(Вие)",
    importFontsCssActive: "@import fonts.css активен",
    msg_1ColorPaletteDesignTokens: "1. Цветова палитра и дизайн токени",
    msg_2TypographyKurofontShowcase: "2. Типография и витрина на KuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Тако талисман (чиби син октопод)",
    msg_4CustomSvgIconSet26: "4. Персонализиран комплект SVG икони (26 еднообразни икони)",
    msg_5ReusableBaseUiComponents: "5. Повторно използваеми базови UI компоненти",
    msg_6DigitCodeDoesNotMatch: "6-цифреният код не съвпада. Уверете се, че часовникът на устройството е точен, и опитайте отново.",
    accountIsRestrictedFromCreatingTime: "Акаунтът е ограничен от създаване на времеви капсули.",
    addedToPlaylist: "Добавено към плейлист!",
    additionalDetailsOptional: "Допълнителни детайли (по избор)",
    allAnimeModernColorTokensKurofont: "Всички аниме-модерни цветови токени, типография KuroFont, талисман Тако (6 пози), 26 еднообразни SVG икони с микроанимации и повторно използваеми базови компоненти за предстоящи етапи.",
    animation: "Анимация",
    animeVideoTitle: "Заглавие на аниме видео",
    appLockPinMustBe4: "PIN кодът за заключване на приложението трябва да е от 4 до 8 цифри.",
    approveSuggestion: "Одобри предложение",
    approved: "Одобрено",
    approvedSkipSegments: "Одобрени сегменти за пропускане",
    audioSyncCalibration: "Калибриране на аудио синхронизация",
    audioVolumeLevel: "Ниво на сила на звука",
    authenticationIsRequiredForThisAction: "За това действие се изисква удостоверяване.",
    autoCommunity: "Автоматична общност",
    autoSync: "Автоматична синхронизация",
    autoplayMustBeMutedMuted1: "Автоматично възпроизвеждане (трябва да е заглушено / muted=1)",
    autoplayNextVideo: "Автоматично възпроизвеждане на следващо видео",
    avatarsBadgesChipsVideoCard: "Аватари, значки, чипове и видео карта:",
    backToFullEpisode: "Обратно към пълен епизод",
    blockedUrl: "Блокиран URL",
    browserDoesNotSupportDuetRecording: "Браузърът не поддържа запис на дует",
    canvas2dContextIsUnavailable: "Canvas 2D контекстът е недостъпен",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream не се поддържа в този WebView",
    cardRescheduledForTomorrow1Day: "Картата е пренасрочена за утре (1-дневен интервал).",
    changesSavedSuccessfully: "Промените са запазени успешно!",
    chapterOrSkipMarkerLabelIs: "Изисква се етикет на глава или маркер за пропускане.",
    chapterTitleEGMainDiscussion: "Заглавие на глава (напр. Основна дискусия)",
    checkbox: "Отметка",
    chooseOpmlXmlFile: "Избери .opml / .xml файл",
    clear: "Изчисти",
    clearMailbox: "Изчисти пощенска кутия",
    clipTitleIsRequired: "Заглавието на клипа е задължително.",
    clipsHighlightsAreDisabledByThe: "Клиповете и акцентите са деактивирани от създателя на това видео.",
    commentsAreDisabledOnThisVideo: "Коментарите са деактивирани за това видео.",
    communityChaptersSkipMarkers: "Глави и маркери за пропускане от общността",
    communityCircle: "Кръг на общността",
    communityContribution: "Принос от общността",
    communityHighlights: "Акценти от общността",
    communityHighlightsAreTurnedOffBy: "Акцентите от общността са изключени от създателя за това видео.",
    communityTrack: "Запис от общността",
    compareTwoVideosSideBySide: "Сравнете две видеа едно до друго с незадължителна синхронизация с главен часовник",
    configureIceStunTurn: "Конфигурирай ICE STUN TURN",
    contentCategory: "Категория на съдържание",
    contentIsLoadedDirectlyFromThe: "Съдържанието се зарежда директно от локалната база данни. Влезте като администратор, за да качвате видеа или да заредите демо данни.",
    continueOpening: "Продължи отваряне",
    continuePlayback: "Продължи възпроизвеждане",
    continueWatchingSeries: "Продължи да гледаш поредица",
    contribute: "Допринеси",
    contributeSubtitleAudioDub: "Допринеси субтитри / аудио дублаж",
    contributionsAreDisabledForThisVideo: "Приносите са деактивирани за това видео.",
    controlOriginal: "Контрол (оригинал)",
    copyHtmlTags: "Копирай HTML тагове",
    copyIframe: "Копирай Iframe",
    copyJson: "Копирай JSON",
    copyUrlManuallyFromTheField: "Копирайте URL ръчно от полето.",
    createFirstClip: "Създай първи клип",
    createYourFavoriteMomentClipFirst: "Първо създайте клип на любимия си момент, за да може общността да гласува и да изгради реел с акценти.",
    creatorCurated: "Подбрано от създател",
    dataExportedToJson: "Данните са експортирани в JSON",
    databaseResetToDemoData: "Базата данни е нулирана до демо данни",
    decisionPoint: "Точка на решение",
    defaultAudio: "Аудио по подразбиране",
    defaultEmbedAudioTrack: "Аудио запис за вграждане по подразбиране",
    defaultEmbedSubtitle: "Субтитри за вграждане по подразбиране",
    defaultMicrophone: "Микрофон по подразбиране",
    describeTheContextOrTimestampOf: "Опишете контекста или времевия печат на проблема...",
    describeThisEpisodeOrSongLyrics: "Опишете този епизод или текст на песен...",
    destinationDomain: "Целеви домейн",
    devMailbox: "Пощенска кутия за разработчици",
    disableHighlightsTab: "Деактивирай раздела за акценти",
    documentId: "ID на документ",
    documents: "Документи",
    downloadQrSvg: "Изтегли QR SVG",
    dueDate: "Краен срок",
    dueNow: "Срок сега",
    duplicate: "Дубликат",
    editPlaylist: "Редактирай плейлист",
    editVocabulary: "Редактирай речник",
    embedDisabledRestricted: "Вграждането е деактивирано / ограничено",
    embedUrl: "URL за вграждане",
    enableDefaultSubtitles: "Активирай субтитри по подразбиране",
    endSec: "Край (сек)",
    enterAValidPinToDisable: "Въведете валиден PIN, за да деактивирате заключването на приложението.",
    exampleCyberSakuraEpisode01: "Пример: Cyber Sakura Епизод 01...",
    exampleEnglishFansub: "Пример: английски (фенсуб)",
    experimentConfigurationSavedAndStarted: "Конфигурацията на експеримента е запазена и стартирана.",
    exploreRecommended: "Разгледай препоръчани",
    exported: "Експортирано:",
    feedIsUnavailable: "Емисията е недостъпна.",
    feedUrl: "URL на емисия",
    followYourFavoriteCreatorsSoTheir: "Следвайте любимите си създатели, за да се появяват най-новите им качвания в раздела „Следвани“.",
    formInputsTextControls: "Полета на формуляри и текстови контроли:",
    from: "От:",
    gearClicked: "Зъбното колело е щракнато",
    goHome: "Към началото",
    heightPx: "Височина (px)",
    hoverForTooltip: "Задръжте за подсказка",
    iceServerConfigurationPublicStunOptional: "Конфигурация на ICE сървър (публичен STUN и незадължителен TURN)",
    iframeHtmlCode: "Код на Iframe HTML",
    importOpml20SubscriptionsWith: "Импортирай абонаменти OPML 2.0 (с преглед)",
    indexeddbIsNotSupportedInThis: "IndexedDB не се поддържа в тази среда",
    infoNotificationDisplayed: "Информационното известие е показано!",
    interactiveDrawer: "Интерактивно чекмедже",
    interactiveEventsMustHaveBetween2: "Интерактивните събития трябва да имат между 2 и 4 избора.",
    internetConnectionRestored: "Интернет връзката е възстановена!",
    invalidChoice: "Невалиден избор.",
    invalidClipTimeRange: "Невалиден времеви диапазон на клип.",
    invalidDateTimeFormatUseYyyy: "Невалиден формат на дата/час. Използвайте ГГГГ-ММ-ДДТЧЧ:мм",
    invalidEventTimestamp: "Невалиден времеви печат на събитие.",
    invalidIanaTimezone: "Невалидна IANA часова зона.",
    invalidMoodSelection: "Невалиден избор на настроение.",
    invalidOpmlFileOrBlockedBy: "Невалиден OPML файл или блокиран от проверка за сигурност.",
    invalidSettingsValue: "Невалидна стойност на настройка.",
    invalidUrlFormat: "Невалиден URL формат",
    jsonCopied: "JSON е копиран",
    kurotubeFeaturedHighlights: "Препоръчани акценти на Черна Тръба",
    kurotubeFeedRefreshed: "Емисията на Черна Тръба е обновена!",
    kurotubeMyNotesBookmarks: "Моите бележки и отметки в Черна Тръба",
    kurotubeNeedsCameraAndMicrophonePermission: "Черна Тръба се нуждае от разрешение за камера и микрофон, за да запише реакцията ви заедно с оригиналното видео. Камерата няма да записва автоматично, докато не натиснете „Запис“.",
    kurotubeShareLink: "Връзка за споделяне в Черна Тръба",
    kurotubeOriginal60fpsAnimeVideoStreaming: "Черна Тръба: Оригинален 60FPS стрийминг на аниме видео",
    learning: "Учене",
    leave: "Напусни",
    leftPanel: "Ляв панел",
    less: "по-малко",
    lightMode: "Светъл режим",
    likedYourCommentHyperbubbleAnalogSynth: "Хареса коментара ти: \"Hyperbubble analog synth sounds amazing\"",
    link: "Връзка:",
    localDbRoleSimulationJsonExport: "Локална БД, симулация на роли и JSON експорт",
    localVerificationOrPasswordResetEmails: "Локалните имейли за потвърждение или нулиране на парола ще се появяват тук.",
    m: "м",
    mailboxCleared: "Пощенската кутия е изчистена",
    markerAppliedDirectlyToVideo: "Маркерът е приложен директно към видеото!",
    markerApprovedMergedIntoVideo: "Маркерът е одобрен и обединен във видеото!",
    masterClockSynced: "Главен часовник: Синхронизиран",
    mastered: "Мастерирано",
    meaning: "Значение",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder не е наличен в този браузър",
    mentionedYouInACommentTakokuro: "Спомена те в коментар: \"@takokuro виж този нов 4K 50fps фрактал!\"",
    micMuted: "Микрофонът е заглушен",
    microphonePermissionDeniedEnableRecordAudio: "Разрешението за микрофон е отказано. Включи RECORD_AUDIO в настройките на Android/браузъра.",
    millisecondSyncCalibration: "Калибриране на синхронизацията до милисекунда",
    moveHighlightDown: "Премести акцента надолу",
    moveHighlightUp: "Премести акцента нагоре",
    myNotesBookmarks: "Моите бележки и отметки",
    newPlaylistName: "Име на нов плейлист...",
    nextEp: "Следващ епизод",
    nextSlide: "Следващ слайд",
    noDefaultSubtitle: "Няма субтитри по подразбиране",
    noMatchingVocabularyFound: "Не е намерен съвпадащ речник.",
    noVideoSegmentsToStitch: "Няма видео сегменти за съединяване",
    noVideosInThisCategory: "Няма видеа в тази категория",
    notAuthorizedToApplyWinner: "Нямаш право да приложиш победителя.",
    notAuthorizedToModifyThisExperiment: "Нямаш право да променяш този експеримент.",
    notAuthorizedToRollBackExperiment: "Нямаш право да върнеш експеримента назад.",
    notesExportedToJsonJson: "Бележките са експортирани в JSON (.json)",
    notesExportedToMarkdownMd: "Бележките са експортирани в Markdown (.md)",
    notesForCreatorOptional: "Бележки за създателя (по избор)",
    notification: "Известие",
    now: "Сега",
    oembed10EndpointResponse: "Отговор от крайна точка oEmbed 1.0",
    officialKurotubeChannel: "Официален канал на КуроТюб.",
    onlyAdminAccountsAreAllowedTo: "Само администраторски акаунти могат да използват тази функция за бързо качване.",
    onlyScheduledTimeCapsulesCanBe: "Могат да се редактират само планирани времеви капсули.",
    onlyTheVideoCreatorCanManage: "Само създателят на видеото може да управлява акцентите.",
    onlyTheVideoOwnerCanCreate: "Само собственикът на видеото може да създава A/B експерименти.",
    onlyTheVideoOwnerCanManage: "Само собственикът на видеото може да управлява реакциите по времевата линия.",
    onlyTheVideoOwnerOrAdmin: "Само собственикът на видеото или администратор може да одобрява предложения.",
    onlyTheVideoOwnerOrAdmin_2: "Само собственикът на видеото или администратор може да управлява интерактивните събития.",
    oopsSomethingWentWrong: "Опа! Нещо се обърка",
    opml20SubscriptionImport: "Импорт на абонаменти OPML 2.0",
    opmlXmlContents: "Съдържание на OPML XML",
    options: "Опции",
    originalVideo: "Оригинално видео",
    pasteOpml20FileContents: "Постави съдържанието на OPML 2.0 файл тук (напр. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Лични Markdown бележки и маркери за времеви печат са запазени локално и индексирани за търсене",
    playAt: "Пусни от",
    playBoth: "Пусни и двете",
    playlistLinkCopied: "Връзката към плейлиста е копирана!",
    playlistSavedToYourLibrary: "Плейлистът е запазен в библиотеката ти",
    pleaseSelectATrackFileFirst: "Първо избери файл с песен.",
    pleaseSignInFirstToReport: "Първо влез в профила си, за да докладваш съдържание.",
    previewXml: "Преглед на XML",
    previousSlide: "Предишен слайд",
    privateFeed: "Лична емисия",
    privateOrScheduledVideosCannotBe: "Частни или планирани видеа не могат да се вграждат или споделят чрез вграждане.",
    proposeNewMarker: "Предложи нов маркер",
    publicFeedUrl: "URL на публичната емисия",
    publicModerationApprovedContentOnly: "Само съдържание, одобрено от публична модерация",
    publishReactionDuet: "Публикувай дует с реакция",
    pullDownToRefreshFeed: "Дръпни надолу, за да обновиш емисията",
    questionOrPromptTextIsRequired: "Текстът на въпроса или подканата е задължителен.",
    reEnableHighlights: "Включи отново акцентите",
    reaction: "Реакция",
    reactionDuetNotAllowed: "Дует с реакция не е разрешен",
    reactionDuetPublishedWithOriginalVideo: "Дуетът с реакция е публикуван с посочване на оригиналното видео!",
    reactionDuetStudio: "Студио за дуети с реакция",
    reactionDuetTitle: "Заглавие на дует с реакция",
    reactions: "реакции",
    readingRomaji: "Четене / Romaji",
    readyToAdd: "Готово за добавяне",
    readyToTalk: "Готов за разговор",
    reconnect: "Свържи отново",
    reedSolomonQrCode: "QR код Reed-Solomon",
    refreshingVideosFromDatabase: "Обновяване на видеата от базата данни...",
    rejectSuggestion: "Отхвърли предложението",
    releaseToRefreshFeed: "Пусни, за да обновиш емисията",
    reportContent: "Докладвай съдържание",
    requestingCameraPermission: "Заявяване на разрешение за камера...",
    resetTheEntireLocalDatabaseAnd: "Да се нулира ли цялата локална база данни и да се презаредят демо данните?",
    restartHere: "Рестартирай оттук",
    restoreAutomaticSelection: "Възстанови автоматичния избор",
    retake: "Повтори",
    rightPanel: "Десен панел",
    rss20Atom10: "Емисия RSS 2.0 и Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom емисиите са налични само за публични колекции",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection не е наличен в тази WebView среда.",
    saveConfiguration: "Запази конфигурацията",
    savePlaylist: "Запази плейлист",
    saveToPlaylist: "Запази в плейлист",
    saveVocabularyFromTheVideoPlayer: "Запазвай речник от видеоплейъра, упражнявай се с SM-2 флашкарти и експортирай своята Anki CSV колода.",
    searchLanguageEnglishIndonesia: "Език за търсене (English, Indonesia, 日本語...)",
    searchMyNotes: "Търси в моите бележки",
    searchNoteTextBookmarkLabelsOr: "Търси в текст на бележки, етикети на отметки или заглавия на видеа...",
    searchWordReadingMeaning: "Търси дума, четене, значение...",
    selectADocumentToViewJson: "Избери документ, за да видиш JSON подробности.",
    selectAVideoToPlay: "Избери видео за пускане",
    selectAnEmailToRead: "Избери имейл за четене",
    selectAnOpmlFileOrPaste: "Първо избери OPML файл или постави OPML XML съдържание.",
    selectMicrophone: "Избери микрофон",
    selectReportReason: "Избери причина за докладване",
    selectRole: "Избери роля",
    shareEmbedVideo: "Сподели и вгради видео",
    shareLink: "Сподели връзка",
    sharePlaylist: "Сподели плейлист",
    shareQrEmbed: "Сподели, QR и вгради",
    showAnswer: "Покажи отговора",
    showPlayerControls: "Покажи контролите на плейъра",
    sideBySide: "Един до друг",
    signInAsOwnerOrAdmin: "Влез като собственик или администратор, за да прегледаш предложенията.",
    signInFirst: "Първо влез в профила си.",
    signInForStudyMode: "Влез за режим на учене",
    signInToApplyTheExperiment: "Влез, за да приложиш победителя в експеримента.",
    signInToChooseABranch: "Влез, за да избереш разклонение или интерактивен куиз.",
    signInToConfigure2faAuthenticator: "Влез, за да конфигурираш 2FA удостоверител.",
    signInToConfigureVideoHighlights: "Влез, за да конфигурираш видео акценти.",
    signInToCreateAPlaylist: "Влез, за да създадеш плейлист",
    signInToCreateAndPublish: "Влез, за да създаваш и публикуваш клипове.",
    signInToEditATime: "Влез, за да редактираш времева капсула.",
    signInToEnableAppLock: "Влез, за да включиш заключване на приложението.",
    signInToFollowChannels: "Влез, за да следваш канали.",
    signInToLikeThisVideo: "Влез, за да харесаш това видео.",
    signInToManageAB: "Влез, за да управляваш A/B експерименти.",
    signInToPostAComment: "Влез, за да публикуваш коментар.",
    signInToReactToComments: "Влез, за да реагираш на коментари.",
    signInToRegisterAPasskey: "Влез, за да регистрираш ключ за достъп.",
    signInToRollBack: "Влез, за да върнеш назад.",
    signInToSaveToWatch: "Влез, за да запазиш в „Гледай по-късно“.",
    signInToScheduleATime: "Влез, за да планираш времева капсула.",
    signInToSendDanmaku: "Влез, за да изпращаш данмаку.",
    signInToSendTimelineReactions: "Влез, за да изпращаш реакции по времевата линия.",
    signInToSuggestChaptersOr: "Влез, за да предлагаш глави или маркери за пропускане.",
    signInToUpdateExperimentStatus: "Влез, за да обновиш състоянието на експеримента.",
    signInToVoteForThe: "Влез, за да гласуваш за най-добрия момент.",
    signInToVoteOnThis: "Влез, за да гласуваш за настроението на това видео.",
    signInWithAnActiveAccount: "Влез с активен акаунт, за да публикуваш дует с реакция.",
    signInWithAnActiveAccount_2: "Влез с активен акаунт, за да запазваш речник за режим на учене.",
    simulatedVerificationPasswordResetEmails: "Симулирани имейли за потвърждение и нулиране на парола",
    slider: "Плъзгач",
    sm2Flashcards: "SM-2 флашкарти",
    sortVocabulary: "Сортирай речника",
    speaking: "Говори",
    speakingReleaseToMute: "Говори (пусни, за да заглушиш)",
    splitComparisonView: "Разделен изглед за сравнение",
    spoilerGuardAheadOfYourWatch: "Защита от спойлери: пред напредъка ти в гледането (докосни, за да разкриеш)",
    startSec: "Начало (сек)",
    startAtSpecificTimeT: "Започни от конкретно време (?t=)",
    startDuetRecording: "Започни запис на дует",
    startRecommendedVideosAutomatically: "Стартирай препоръчаните видеа автоматично",
    startSeconds: "Начални секунди",
    started4k60fpsPremiereWorldWildlife: "Започна премиера в 4K 60FPS: Документален филм за дивата природа по света",
    stopReviewDuet: "Спри и прегледай дуета",
    storageFullWhileAssemblingVideoFree: "Хранилището е пълно при сглобяване на видеото. Освободи локално място и опитай отново.",
    studyModeStudySm2: "Режим на учене (учене и SM-2)",
    submitContribution: "Изпрати принос",
    submitReport: "Изпрати доклад",
    submitTrackContribution: "Изпрати принос за песен",
    subscribeChannel: "АБОНИРАЙ СЕ ЗА КАНАЛА",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Речник, заснет от субтитри, и флашкарти с повторение през интервали",
    successToast: "Известие за успех",
    suggestChaptersSkipIntroOutroVote: "Предлагай глави, пропускай интро/аутро, гласувай или одобрявай като собственик",
    suggestionRejected: "Предложението е отхвърлено.",
    switchTestAccount: "Смени тестовия акаунт",
    switchToAdminDemoAccount: "Превключи към администраторски / демо акаунт",
    tabs: "Раздели",
    takoMascotKawaiiModernComponents: "Тако маскот и кавай-модерни компоненти",
    tapCardToRevealMeaningReading: "Докосни картата, за да разкриеш значение, четене и примерно изречение",
    targetLanguage: "Целеви език",
    technicalDetails: "Технически подробности",
    theCreatorHasDisabledCommunityContributions: "Създателят е деактивирал приносите на общността за това видео.",
    theHighlightsTabIsDisabledFor: "Разделът „Акценти“ е деактивиран за това видео.",
    theOriginalCreatorDisabledReactionDuet: "Оригиналният създател е деактивирал разрешенията за дует с реакция за това видео.",
    theOriginalVideoCreatorDisabledReaction: "Създателят на оригиналното видео е деактивирал разрешенията за дует с реакция за това видео.",
    theVideoOwnerHasDisabledEmbedding: "Собственикът на видеото е деактивирал вграждането за това съдържание.",
    theVotingPeriodForBestMoments: "Периодът за гласуване за най-добри моменти за това видео е приключил.",
    thisDeviceBrowserDoesNotSupport: "Това устройство/браузър не поддържа микрофонен вход WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Това е приятелска аниме подсказка!",
    thisSideDrawerCanBeUsed: "Това странично чекмедже може да се използва за плейлисти, опашки „Гледай по-късно“ или бързи настройки.",
    thisTotpCodeHasAlreadyBeen: "Този TOTP код вече е използван. Изчакай следващия 30-секунден код.",
    thisVideoIsUnavailableForEmbedding: "Това видео не е налично за вграждане поради статус на модерация.",
    tied: "Равенство",
    timeCapsuleIsNoLongerIn: "Времевата капсула вече не е в планиран статус.",
    timeCapsuleLengthMustBe1500: "Дължината на времевата капсула трябва да е 1500 знака или по-малко.",
    timeCapsuleTextMustBe1: "Текстът на времевата капсула трябва да е от 1 до 1500 знака.",
    timeCapsuleUnlockTimeMustBe: "Времето за отключване на времевата капсула трябва да е в бъдещето.",
    timedOutReadingVideoMetadataOr: "Изтече времето за четене на метаданните на видеото или файлът е повреден.",
    timelineReactionsAreDisabledByThe: "Реакциите по времевата линия са деактивирани от собственика на видеото.",
    timingSyncNotesTranslationGlossaryOr: "Бележки за синхронизация на времето, речник за превод или надписи...",
    to: "До:",
    tokenCode: "Код на токен",
    totpAuthenticatorIsNotActiveOn: "TOTP удостоверителят не е активен за този акаунт.",
    totpCodeOrPasswordVerificationIs: "За деактивиране на 2FA се изисква TOTP код или потвърждение с парола.",
    trackLabel: "Етикет на песен",
    trendingTopics: "Актуални теми",
    trimClipBeforePublishing: "Изрежи клипа преди публикуване",
    tryPickingAnotherCategoryOrReset: "Опитай да избереш друга категория или нулирай филтъра на „Всички“.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (по избор)",
    unknownLimitedContainerMetadataInBrowser: "Неизвестно (ограничени метаданни на контейнера в браузъра)",
    unlockTimeMustBeInThe: "Времето за отключване трябва да е в бъдещето.",
    unlockingNow: "Отключване сега",
    unmatched: "Без съвпадение",
    unrecognizedEncryptedTotpKeyFormat: "Неразпознат формат на криптиран TOTP ключ.",
    unsupportedPhotoFormatUsePngJpg: "Неподдържан формат на снимка. Използвай .png, .jpg, .jpeg, .heic или .gif.",
    unsupportedReactionEmoji: "Неподдържано емоджи за реакция.",
    uploadAudioDubFileMp3Wav: "Качи файл с аудио дублаж (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Качи файл със субтитри (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Използвай слушалки, докато записваш, за да не се връща звукът от оригиналното видео в микрофона ти.",
    userAvatar: "Аватар на потребител",
    usesPublicStunByDefaultFor: "Използва публичен STUN по подразбиране за P2P. За строг NAT между мрежи въведи свои TURN данни (никога не са вградени в приложението).",
    validationGoesHere: "Проверката е тук...",
    verification: "Потвърждение",
    verifyAccount: "Потвърди акаунт",
    video: "видео",
    videoCardClicked: "Картата на видеото е кликната!",
    videoDescriptionSynopsis: "Описание и синопсис на видеото",
    videoFileCouldNotBeDecoded: "Видео файлът не можа да бъде декодиран от плейъра на браузъра.",
    videoIsUnavailableForHighlightVoting: "Видеото не е налично за гласуване за акценти.",
    videoIsUnavailableForTimeCapsules: "Видеото не е налично за времеви капсули.",
    videoLinkQrCode: "QR код за връзка към видео",
    viewAllCategories: "Виж всички категории",
    viewerReactionDensityMapOnTimeline: "Карта на плътността на реакциите на зрителите по времевата линия",
    vocabulary: "Речник",
    vocabularyUpdated: "Речникът е обновен.",
    voiceRoomAccessDenied: "Достъпът до гласовата стая е отказан.",
    voteForTopMomentClipsFrom: "Гласувай за най-добрите клипове от този епизод, които да влязат в акцентите.",
    votingClosed: "Гласуването е приключило",
    votingOpen: "Гласуването е отворено",
    watchNow: "ГЛЕДАЙ СЕГА",
    watchRoomVoiceChat: "Гласов чат в стая за гледане",
    widthPx: "Ширина (px)",
    word: "Дума",
    youDoNotHavePermissionTo: "Нямаш разрешение да редактираш тази времева капсула.",
    yourAccountIsRestrictedFromVoting: "Акаунтът ти е ограничен за гласуване.",
    yourReportHasBeenSentTo: "Докладът ти е изпратен до екипа за модерация на КуроТюб.",
    yourStoryPathMap: "Картата на твоя сюжетен път",
    daySun: "Нед",
    dayMon: "Пон",
    dayTue: "Вто",
    dayWed: "Сря",
    dayThu: "Чет",
    dayFri: "Пет",
    daySat: "Съб",
    sleepModeActiveAutoplayPaused: "Режимът за сън е активен — автоматичното пускане е на пауза.",
    loopRecordingEmptyCors: "Записът в цикъл е празен. Увери се, че видеото се пуска и поддържа CORS.",
    noEffect: "Без ефект",
    kuroHud: "Куро HUD",
    sakuraFrame: "Рамка Сакура",
    studioVignette: "Студийна винетка",
    calculating: "Изчисляване...",
    fileWord: "файл",
    msg_28Days: "28 дни",
    welcomeYourCommunity: "Посрещни общността си",
    inviteFollowersToStartADiscussion: "Покани последователите да започнат дискусия, като публикуваш готово за употреба студийно приветствено съобщение.",
    useTemplate: "Използвай шаблон",
    pinFeaturedPost: "Закачи избрана публикация",
    highlightReleaseSchedulesOrYourLatest: "Изтъкни графиците за издания или последната си анкета най-отгоре в емисията на общността.",
    managePin: "Управлявай закачването",
    growYourCommunity: "Разрасни общността си",
    inviteMoreFansToJoinBy: "Покани още фенове да се присъединят, като споделиш връзката към центъра на общността на канала си.",
    publicCreatorOnly: "Публично • Само създател",
    creatorOnlyPostsModeActive: "Режимът „Само публикации от създателя“ е активен",
    creatorOnly: "Само създател",
    myPosts: "Моите публикации",
    saveModerationSettings: "Запази настройките за модерация",
    promoteToModerator: "Повиши до модератор",
    memberMutedFor15Minutes: "Участникът е заглушен за 15 минути.",
    mute15Minutes: "Заглуши за 15 минути",
    notFound: "Не е намерено",
    noNotifications: "Няма известия",
    tapToExpand: "Докосни, за да разгънеш",
    mentionMessageCollapsedTapToShow: "Съобщение със споменаване (@) е свито — докосни, за да покажеш",
    kidsProfile: "+ Детски профил",
    darkDefault: "Тъмна (по подразбиране)",
    light: "Светла",
    amoledPureBlack: "AMOLED чисто черно",
    highContrastWcagAaa: "Висок контраст (WCAG AAA)",
    fullAnimations: "Пълни анимации",
    reducedMotion: "Намалено движение",
    offNoTransitions: "Изкл. (без преходи)",
    msg_56pxLarge: "56px (Голям)",
    comfortableDefault: "Удобен (по подразбиране)",
    shortcutGuide: "Ръководство за клавишна комбинация \"?\"",
    smooth60fps: "Плавно 60fps",
    batterySaver: "Пестене на батерията",
    maxQuality: "Максимално качество",
    quietHoursOff: "Тихи часове: ИЗКЛ.",
    viewer: "Зрител",
    incognitoOff: "Инкогнито изкл.",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, ключове за достъп, заключване на приложението с PIN и сесии",
    preferNotToSay: "Предпочитам да не казвам",
    apply: "Приложи",
    thatNicknameIsReservedOrDisallowed: "Този прякор е запазен или забранен.",
    saveAvatar: "Запази аватар",
    month: "Месец",
    standby: "В готовност",
    deviceSettings: "Настройки на устройството",
    disabledAll: "Деактивирано за всички",
    highBetterQualityClearerImages: "Високо (по-добро качество, по-ясни изображения)",
    autoRecommended: "Автоматично (препоръчително)",
    adjustsToGiveYouTheBest: "Настройва се, за да ти даде най-доброто изживяване при твоите условия",
    higherPictureQuality: "По-високо качество на картината",
    usesMoreData: "Използва повече данни",
    dataSaver: "Пестене на данни",
    lowerPictureQuality: "По-ниско качество на картината",
    higherAudioQuality: "По-високо качество на звука",
    availableForSomeVideosWithKurotube: "Налично за някои видеа с КуроТюб Премиум. Използва повече данни.",
    usesLessData: "Използва по-малко данни",
    enableAutoPlay: "Включи автоматично пускане",
    autoPlayOnWiFiData: "Автоматично пускане през Wi-Fi/без данни/мобилни данни",
    default: "По подразбиране",
    browserPictureInPictureApiIs: "API за картина в картината на браузъра не е наличен в този браузър; резервният миниплейър остава активен.",
    standardMode: "Стандартен режим",
    autoBalanceVolumeBetweenDifferentVideos: "Автоматично балансиране на силата на звука между различни видеа",
    highDynamicMode: "Режим с висока динамика",
    retainMoreSoundDetailsButVolume: "Запазва повече детайли на звука, но силата на звука е по-малка",
    downloadVideosToSdCardNo: "Изтегли видеа на SD карта (не е открита сменяема SD карта на това устройство)",
    supporterRanksTierBadges: "Рангове на поддръжници и значки за нива",
    activeViewersBuildChannelLoyaltyPoints: "Активните зрители трупат точки за лоялност към канала по време на предавания на живо на КуроТюб, за да се появят в класацията на топ поддръжници и да показват значки за нива на канала. Изключването на това скрива ранга ти в класацията и деактивира значките за нива.",
    liveWatchExpBonus: "Бонус EXP за гледане на живо",
    yourKurotubeAccountSteadilyEarnsBonus: "Акаунтът ти в КуроТюб постоянно печели бонус EXP, докато активно гледаш текущи предавания на живо.",
    liveGiftStickerHighlights: "Акценти от подаръци и стикери на живо",
    animatedStickerMilestonesAndKurocoinSupport: "Анимираните етапи от стикери и подаръците за подкрепа с КуроКойн, изпратени по време на излъчване, се появяват като откроени известия в чата на потока.",
    copyDiagnosticInfo: "Копирай диагностична информация",
    submitFeedback: "Изпрати обратна връзка",
    notYetCertified: "Все още не е сертифицирано",
    msg_15Minutes: "15 минути",
    msg_30Minutes: "30 минути",
    msg_60Minutes: "60 минути",
    msg_120Minutes: "120 минути",
    postUnpinned: "Публикацията е откачена.",
    readMore: "...Прочети още",
    postPublishedSuccessfully: "Публикацията е публикувана успешно!",
    showSceneStrip: "Покажи лента със сцени",
    controlA: "Контрола (A)",
    variantB: "Вариант B",
    variantC: "Вариант C",
    aBExperimentDraftSaved: "Черновата на A/B експеримента е запазена.",
    addVariantC: "+ Добави вариант C",
    optionAExploreNorthCorridor: "Опция A — Разгледай северния коридор",
    optionBReturnToMainDeck: "Опция B — Върни се на главната палуба",
    startingPreFlightQa: "Стартиране на предполетна QA проверка...",
    startPreFlightQa: "Стартирай предполетна QA проверка",
    allChecksPassedWithNoWarnings: "Всички проверки преминаха без предупреждения",
    requiresAudioDecodeVideoMetadata: "Изисква декодиране на звук + метаданни на видеото",
    totalViews: "Общо гледания",
    avgWatchTime: "Средно време за гледане",
    interactionsReactions: "Взаимодействия и реакции",
    channelFollowers: "Последователи на канала",
    trafficSources: "Източници на трафик",
    viewerDevices: "Устройства на зрителите",
    estimatedRegionCountryLocale: "Приблизителен регион / държава (локал)",
    submitAppealRequest: "Изпрати заявка за обжалване",
    showMore: "Покажи още",
    anyoneCanSearchForAndView: "Всеки може да търси и да вижда",
    anyoneWithTheLinkCanView: "Всеки с връзката може да вижда",
    onlyYouAndPeopleYouChoose: "Само ти и хората, които избереш, могат да виждат",
    pickADateAndTimeTo: "Избери дата и час, за да направиш видеото си публично или премиера",
    private: "частно",
    createAdd: "Създай и добави",
    webhookPaused: "Уебхукът е на пауза.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Доставката е опитана и записана (провери CORS/сервъра на крайната точка, ако статусът е „повторен опит“).",
    usageTester: "Употреба и тестер",
    documentation: "Документация",
    neverUsed: "Никога не е използвано",
    enable: "Включи",
    sendRequest: "Изпрати заявка",
    localAudioReady: "Локалният звук е готов",
    cameraUnavailable: "Камерата е недостъпна",
    less_2: "По-малко",
    notMadeForKids: "Не е за деца",
    practiceMode: "Режим на تمرین",
    holdRiskyChatMessagesForReview: "Задръж рисковите съобщения в чата за преглед",
    showTopFansLeaderboardDuringLive: "Показвай класацията на топ феновете по време на живо",
    grantWatchTimeExpToViewers: "Давай EXP за време на гледане на зрителите",
    showLiveMilestoneCelebrations: "Показвай празнувания на етапи на живо",
    permissionRequired: "Изисква се разрешение",
    reviewContributions: "Прегледай приносите",
    commentsDanmaku: "Коментари и данмаку",
    communityPosts: "Публикации на общността",
    hideComment: "Скрий коментар",
    hideDanmaku: "Скрий данмаку",
    attachImageOptional: "Прикачи изображение (по избор)",
    shortsVideo: "Шортс видео",
    manageContent: "Управлявай съдържание",
    retentionViewsPerformance: "Задържане, гледания и представяне",
    uploadQueue: "Опашка за качване",
    chunkedMultiPartUploads: "Качвания на части и многокомпонентни качвания",
    premiereSchedule: "График за премиера",
    configureCountdownWaitingRoom: "Конфигурирай обратно броене и чакалня",
    statusAppeals: "Статус и обжалвания",
    policyAccountReviews: "Прегледи на политики и акаунти",
    deviceAudio: "Звук от устройството",
    addSound: "Добави звук",
    startShortsRecording: "Започни запис на Шортс",
    heldWiFiOnlyUploadIs: "Задържано (качването само през Wi-Fi е включено в настройките за пестене на данни)",
    auto169HdRatioDetection: "Автоматично (16:9 HD / откриване на съотношение)",
    selectVideosToUpload: "Избери видеа за качване",
    recommendedForRegularVideosAutoShorts: "Препоръчително за обикновени видеа и автоматични Шортс",
    publishedDirectlyToTheKurotubeShorts: "Публикувано директно в емисията с Шортс на КуроТюб",
    groupSequentialEpisodesP1P2Etc: "Групирай последователни епизоди (ч.1, ч.2 и т.н.)",
    watchRelatedEpisode: "Гледай свързан епизод",
    aiDisclosure: "Разкриване на AI",
    tags: "Етикети",
    includesPaidPromotion: "Включва платено промотиране",
    uploadSubtitlesOrAutoGenerate: "Качи субтитри или генерирай автоматично",
    manageMultiLanguageDubbing: "Управлявай многоезичен дублаж",
    manageVideoVersions: "Управлявай версии на видеото",
    thumbnailsPerLanguage: "Миниатюри по език",
    manageVideoChapters: "Управлявай главите на видеото",
    passedAllPreFlightQaChecks: "Премина всички предполетни QA проверки",
    xRayCardAdded: "X-Ray картата е добавена.",
    addNewXRayCard: "Добави нова X-Ray карта",
    addXRayCard: "Добави X-Ray карта",
    suggestionSubmittedForCommunityVotingOwner: "Предложението е изпратено за гласуване от общността и одобрение от собственика.",
    labelEGAnimeIntroEnd: "Етикет (напр. аниме интро / крайни надписи)",
    pending: "В очакване",
    removedFromPlaylist: "Премахнато от плейлиста",
    linkQr: "Връзка и QR",
    embed: "Вгради",
    signInToSaveStudyVocabulary: "Влез, за да запазваш речник за учене.",
    captureVocabularyLoopLine: "Заснеми речник и повтори реплика",
    saveVocabularyStudyMode: "Запази речник (режим на учене)",
    moment: "Момент",
    closeVocabularyForm: "Затвори формата за речник",
    loopThisLine: "Повтори тази реплика",
    repeatSegment: "Повтори сегмент",
    loopActive: "Повторението е активно",
    loopLine: "Повтори реплика",
    tapAWordFromTheActive: "Докосни дума от активните субтитри или редактирай директно:",
    wordPhrase: "Дума / фраза",
    eGNakama: "напр. ありがとう / nakama...",
    readingOptional: "Четене (по избор)",
    eGArigatou: "напр. arigatou",
    meaningTranslation: "Значение / превод",
    eGThankYou: "напр. Thank you",
    additionalNotesOptional: "Допълнителни бележки (по избор)",
    usageContextOrGrammarNotes: "Контекст на употреба или граматични бележки...",
    openStudy: "Отвори /study",
    saveToFlashcards: "Запази във флашкарти",
    signInToUseWatchLater: "Влез, за да използваш „Гледай по-късно“",
    videoLinkCopiedToClipboard: "Връзката към видеото е копирана в клипборда!",
    unableToCopyLink: "Не може да се копира връзката",
    videoHiddenFromYourRecommendations: "Видеото е скрито от препоръките ти",
    reportVideo: "Докладвай видео",
    study: "Учене",
    joinVoice: "Присъедини се към гласовия чат",
    holdPttOrVKey: "Задръж PTT (или клавиша V)",
    micActive: "Микрофонът е активен",
    listen: "Слушай",
    copyOrderNo: "Копирай номер на поръчка",
    demoBadgeHidden: "Значката \"DEMO\" е скрита.",
    startingDemoDataGeneration: "Стартиране на генериране на демо данни...",
    seeder: "Генератор на начални данни",
    gamification: "Геймификация",
    allStatuses: "Всички статуси",
    video_2: "Видео",
    removedVideo: "Премахнато видео",
    accountBanned: "Акаунтът е забранен.",
    info: "Информация",
    warning: "Предупреждение",
    thankYouForSupportingThisWeek: "Благодаря, че подкрепи изданието на специалния епизод тази седмица! Остани на линия за клипове зад кулисите в раздела „Видеа и Шортс“.",
    msg_2HoursAgo: "преди 2 часа",
    openAnimationCollection1BigBuck: "Отвори анимационна колекция №1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Отвори анимационна колекция №2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Отвори анимационна колекция №3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Отвори анимационна колекция №4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS тест за бързо движение във вертикален формат — висока точност на кадрите",
    msg_482k: "48,2 хил.",
    msg_120FpsExtremeActionSlowMotion: "120 FPS екстремно действие — яснота при забавен каданс",
    msg_317k: "31,7 хил.",
    msg_3DaysAgo: "преди 3 дни",
    verticalOceanWavesHdTropicalScenery: "Вертикални океански вълни — HD тропически пейзаж",
    msg_194k: "19,4 хил.",
    msg_6DaysAgo: "преди 6 дни",
    polls: "Анкети",
    writeAPostOrDiscussionFor: "Напиши публикация или дискусия за този канал...",
    joinCircle: "Присъедини се към кръга",
    sendAMessageToTheChat: "Изпрати съобщение в чат стаята...",
    joinCircleToSendMessages: "Присъедини се към кръга, за да изпращаш съобщения",
    rsvpConfirmed: "RSVP е потвърден!",
    watchPartyReminderEnabled: "Напомнянето за гледане заедно е включено!",
    wiFiCellular: "Wi-Fi и мобилни данни",
    popularTopics: "Популярни теми",
    yourFeedbackHasBeenNotedTo: "Обратната ти връзка е отбелязана, за да подобрим това ръководство.",
    copySteps: "Копирай стъпките",
    collapseAllSteps: "Свий всички стъпки",
    kurowrappedCardDownloaded: "Картата КуроУрапт е изтеглена!",
    memoryCardDownloaded: "Картата с памет е изтеглена.",
    clips: "Клипове",
    badges: "Значки",
    tapArrowsToBrowseOtherDates: "Докосни стрелките, за да разгледаш други дати",
    allActive: "Всички активни",
    archive: "Архив",
    personal: "Лично",
    directChat: "Директен чат",
    unarchived: "Разархивирано.",
    notes: "Бележки",
    note: "Бележка",
    importantPriority: "Важно и приоритетно",
    readyToPreview: "Готово за преглед",
    buildDigest: "Създай дайджест",
    newVideoAlertsFromChannelsYou: "Известията за нови видеа от каналите, които следваш, отговорите на коментари и взаимодействията ще се появяват тук в реално време.",
    setPriority: "Задай приоритет",
    markAsRead: "Маркирай като прочетено",
    markChannelPriority: "Маркирай канала като приоритетен",
    unlockPrivateVault: "Отключи личния сейф",
    offItemsRemainInThisVault: "Изкл.: Елементите остават в списъка на този сейф, но остават видими в основните емисии.",
    vaultQuickHideDisabled: "Бързото скриване на сейфа е деактивирано",
    wellbeing: "Благосъстояние",
    lockedByAppLockPin: "Заключено с PIN за заключване на приложението",
    playVideo: "Пусни видео",
    pauseShort: "Паузирай Шортс",
    youGuest: "Ти (гост)",
    noShortsVideos916Yet: "Все още няма Шортс видеа (9:16)",
    resetFiltersToGetBackTo: "Нулирай филтрите, за да се върнеш към всички Шортс на КуроТюб.",
    sendFeedback: "Изпрати обратна връзка",
    masterClockFree: "Главен часовник: Свободен",
    content: "Съдържание",
    premiere: "Премиера",
    appeals: "Обжалвания",
    allDueCardsCompleted: "Всички карти за днес са завършени!",
    theSm2AlgorithmHasScheduled: "Алгоритъмът SM-2 е планирал следващата ти сесия за преговор според овладяването ти.",
    again: "Отново",
    msg_1Day: "1 ден",
    hard: "Трудно",
    good: "Добре",
    easy: "Лесно",
    msg_1TokensColors: "1. Токени и цветове",
    msg_2TypographyKurofont: "2. Типография (КуроФонт)",
    msg_3TakoMascot6Poses: "3. Тако маскот (6 пози)",
    msg_426SvgIconSet: "4. Комплект от 26 SVG икони",
    msg_5BaseUiComponents: "5. Основни UI компоненти",
    darkMode: "Тъмен режим",
    sensorReady: "Сензорът е готов",
    network: "Мрежа",
    power: "Захранване",
    bedtimeModeActiveNow: "Режимът за лягане е активен сега",
    enableBedtimeModeNowTestUi: "Включи режима за лягане сега (тестово затъмняване на UI)",
    kidsProfileAvailable: "Наличен е детски профил",
    sendRecoveryLink: "Изпрати връзка за възстановяване",
    saveNewPassword: "Запази нова парола",
    passwordReset: "Нулиране на парола",
    localAccountPasswordResetRequestClick: "Заявка за нулиране на парола за локален акаунт. Кликни бутона по-долу, за да нулираш паролата си.",
    experimentConfigurationSaved: "Конфигурацията на експеримента е запазена.",
    videoTitleAndThumbnailRestoredTo: "Заглавието и миниатюрата на видеото са възстановени до изходната стойност преди експеримента.",
    newTrackContributionPendingReview: "Нов принос за песен чака преглед",
    trackContributionRejected: "Приносът за песен е отхвърлен",
    trackContributionApproved50Exp: "Приносът за песен е одобрен! (+50 EXP)",
    channelNotFound: "Каналът не е намерен.",
    privateOrUnlistedPlaylistsAreNot: "Частните или несподелените плейлисти не се показват в публичните емисии.",
    kurotubePlaylist: "Плейлист на КуроТюб",
    channelNotFoundInLocalKurotube: "Каналът не е намерен в локалния каталог на КуроТюб.",
    alreadySubscribed: "Вече си абониран.",
    signInToImportOpmlSubscriptions: "Влез, за да импортираш OPML абонаменти.",
    simulatedTemporaryFailureWhileWritingSubscription: "Симулирано временно неуспешно записване на абонамент.",
    channelIsNoLongerAvailable: "Каналът вече не е наличен.",
    failedToSubscribeToThisChannel: "Неуспешно абониране за този канал.",
    dailyCheckIn: "ежедневно отбелязване",
    missionRewardClaim: "искане на награда за мисия",
    highlightVote: "глас за акцент",
    msg_127001Local2fa: "127.0.0.1 (локално + 2FA)",
    verifyYourKurotubeAccount: "Потвърди акаунта си в КуроТюб",
    ifTheEmailIsRegisteredA: "Ако имейлът е регистриран, връзка за нулиране е изпратена в пощата ти (провери /dev/mailbox).",
    resetYourKurotubePassword: "Нулирай паролата си в КуроТюб",
    passwordResetLinkHasBeenSent: "Връзката за нулиране на паролата е изпратена в /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Автоматично резюме: Висококачествено аниме и гейминг съдържание, представено от КуроТюб.",
    usernameMustBe330Characters: "Потребителското име трябва да е от 3 до 30 знака (малки букви, цифри, _, ., -)",
    invalidEmailFormat: "Невалиден формат на имейл",
    videoTitleCannotBeEmpty: "Заглавието на видеото не може да е празно",
    videoTitleMax100Characters: "Заглавието на видеото е максимум 100 знака",
    commentCannotBeEmpty: "Коментарът не може да е празен",
    commentMax2000Characters: "Коментарът е максимум 2000 знака",
    clipTitleIsRequired_2: "Заглавието на клипа е задължително",
    clipDurationMustBeBetween5: "Продължителността на клипа трябва да е между 5 и 60 секунди",
    seriesTitleIsRequired: "Заглавието на поредицата е задължително",
    seasonTitleIsRequired: "Заглавието на сезона е задължително",
    episodeTitleAndVideoReferenceAre: "Заглавието на епизода и препратката към видеото са задължителни",
    invalidWatchlistStatus: "Невалиден статус на списък за гледане",
    seriesRatingMustBeBetween1: "Оценката на поредицата трябва да е между 1 и 10",
    releaseScheduleMustHaveATitle: "Графикът за издания трябва да има заглавие и валидно UTC ISO време",
    subtitleAudioContributionDataIsIncomplete: "Данните за принос за субтитри/аудио са непълни",
    contributionRequestMustIncludeVideoType: "Заявката за принос трябва да включва видео, тип и език",
    interactiveEventMustHaveAPrompt: "Интерактивното събитие трябва да има подкана и от 2 до 4 избора",
    invalidTimelineReactionEmojiOrTimestamp: "Невалидно емоджи за реакция по времевата линия или времеви печат",
    securityAuditLogRequiresUidAction: "Дневникът за одит на сигурността изисква uid, действие и резюме.",
    sensitiveDataCannotBeStoredIn: "Чувствителни данни не могат да се съхраняват в дневници за одит.",
    mfaCredentialsRequireOwnerUid: "MFA данните изискват uid на собственика.",
    mfaSecretsPinsOrRecoveryCodes: "MFA тайни, PIN кодове или кодове за възстановяване не трябва да се съхраняват в открит вид.",
    invalidSpoilerProgress: "Невалиден напредък за спойлер.",
    xRayCardRequiresVideoidAnd: "X-Ray картата изисква videoId и заглавие.",
    xRayCardTimeRangeMust: "Времевият диапазон на X-Ray картата трябва да отговаря на 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "Предложението за X-Ray изисква заглавие.",
    invalidXRaySuggestionCategory: "Невалидна категория на предложение за X-Ray.",
    invalidXRaySuggestionTimeRange: "Невалиден времеви диапазон на предложение за X-Ray.",
    vocabularyEntryRequiresAWordAnd: "Записът в речника изисква дума и препратка към видео.",
    invalidVocabularyTimestamp: "Невалиден времеви печат на речника.",
    sm2StudyCardMustLink: "SM-2 учебната карта трябва да води към запис в речника.",
    sm2EaseFactorMinimumIs: "Минималният коефициент на лекота за SM-2 е 1.3.",
    invalidSm2Interval: "Невалиден SM-2 интервал.",
    invalidPrivateVaultStructure: "Невалидна структура на личния сейф.",
    timeCapsuleRequiresVideoAuthorUnlock: "Времевата капсула изисква видео, автор, време за отключване и часова зона.",
    timeCapsuleContentMustBe1: "Съдържанието на времевата капсула трябва да е от 1 до 1500 знака.",
    invalidTimeCapsuleUnlockTimeFormat: "Невалиден формат на времето за отключване на времевата капсула.",
    invalidWatchRoomVoiceParticipantData: "Невалидни данни за участник в гласовата стая за гледане.",
    incompleteWebrtcSignal: "Непълен WebRTC сигнал.",
    aBExperimentRequiresAtLeast: "A/B експериментът изисква поне 2 варианта и препратка към видео.",
    maximum3ThumbnailVariantsAnd2: "Максимум 3 варианта на миниатюри и 2 варианта на заглавия за A/B експеримент.",
    invalidABExperimentTelemetry: "Невалидна телеметрия на A/B експеримент.",
    invalidABEventType: "Невалиден тип на A/B събитие.",
    invalidCommunityHighlightVote: "Невалиден глас за акцент от общността.",
    invalidVideoHighlightConfiguration: "Невалидна конфигурация за видео акценти.",
    invalidHighlightMode: "Невалиден режим на акценти.",
    invalidPreFlightQaReport: "Невалиден предполетен QA доклад.",
    settingsDocumentRequiresUidAndGroupid: "Документът с настройки изисква uid и groupId.",
    unsupportedSettingsSchemaVersion: "Неподдържана версия на схемата за настройки.",
    feedbackCategoryIsRequired: "Категорията на обратната връзка е задължителна.",
    feedbackMessageMustBeBetween5: "Съобщението с обратна връзка трябва да е между 5 и 4000 знака.",
    kurotubeSecurity: "Сигурност на КуроТюб",
    newDeviceLoginDetected: "Открито е влизане от ново устройство",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA удостоверителят е включен за акаунта.",
    totp2faAuthenticatorDisabled: "TOTP 2FA удостоверителят е изключен.",
    totpChallengeVerifiedSuccessfully: "TOTP предизвикателството е потвърдено успешно.",
    msg_10NewSingleUseRecoveryCodes: "Генерирани са 10 нови еднократни кода за възстановяване.",
    invalidOrAlreadyUsedRecoveryCode: "Невалиден или вече използван код за възстановяване.",
    webauthnPasskeyVerificationSucceeded: "Потвърждението на WebAuthn ключ за достъп е успешно.",
    passkeyRemovedFromAccount: "Ключът за достъп е премахнат от акаунта.",
    appLockDisabled: "Заключването на приложението е деактивирано.",
    appLockUnlockedWithPin: "Заключването на приложението е отключено с PIN.",
    appLockPinAttemptFailed: "Опитът за PIN за заключване на приложението е неуспешен.",
    directMessage: "директно съобщение",
    image: "[Изображение]",
    messageDeleted: "Съобщението е изтрито",
    dynamicsPost: "динамична публикация",
    postComment: "коментар към публикация",
    casualHangoutForCircleMembers: "Непринудена среща за членове на кръга",
    episodeTheoriesLoreRecommendations: "Теории за епизоди, лор и препоръки",
    yourCircleMembershipRequestHasBeen: "Заявката ти за членство в кръга е приета.",
    circleRoomMessage: "съобщение в стая на кръг",
    messageDeletedByModerator: "Съобщението е изтрито от модератор",
    messageRemovedByModerator: "Съобщението е премахнато от модератор",
    kurotubeModeration: "Модерация на КуроТюб",
    accountWarning: "Предупреждение за акаунт",
    accountSuspended: "Акаунтът е спрян",
    kurotubeAppealsTeam: "Екип за обжалвания на КуроТюб",
    appealRejected: "Обжалването е отхвърлено",
    timeCapsule: "времева капсула",
    timeCapsuleUnlocked: "Времевата капсула е отключена",
    videoWasRemovedOrHiddenBy: "Видеото е премахнато или скрито от модерация, преди капсулата да се отключи.",
    videoCommentsWereDisabledByThe: "Коментарите към видеото са деактивирани от създателя, когато е настъпило времето за отключване.",
    timelineReactions: "реакции по времевата линия",
    directMessage_2: "Директно съобщение",
    videoReaction: "видео реакция",
    videoComment: "видео коментар",
    commentReaction: "реакция на коментар",
    videosSavedToWatchLater: "Видеа са запазени в „Гледай по-късно“.",
    signInToJoinWatchRoom: "Влез, за да се присъединиш към гласовия чат в стаята за гледане.",
    yourAccountIsRestrictedFromAccessing: "Акаунтът ти е ограничен за достъп до гласов чат.",
    thisPrivateCircleWatchPartyRoom: "Тази частна стая за гледане заедно на кръга е достъпна само за членове на кръга.",
    approvedByOwner: "Одобрено от собственика.",
    xmlDocumentsWithExternalDoctypeEntity: "XML документи с външни DOCTYPE/ENTITY се отхвърлят от съображения за сигурност (XXE защита).",
    unsafeXmlurl: "Небезопасен xmlUrl.",
    unsafeHtmlurl: "Небезопасен htmlUrl.",
    unrecognizedFileFormatUseAValid: "Неразпознат формат на файл. Използвай валиден JSON или OPML файл.",
  },
};