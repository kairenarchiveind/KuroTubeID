import type { en } from './en';

export const be: typeof en = {
  common: {
    appName: 'КуроТюб',
    tagline: 'Сучасная платформа відэастрымінгу',
    searchPlaceholder: 'Шукаць у «КуроТюбе»',
    upload: 'Загрузіць',
    notifications: 'Апавяшчэнні',
    profile: 'Профіль',
    login: 'Увайсці',
    logout: 'Выйсці',
    guest: 'Госць',
    settings: 'Налады',
    language: 'Мова',
    theme: 'Тэма',
    dark: 'Цёмная',
    light: 'Светлая',
    close: 'Закрыць',
    cancel: 'Скасаваць',
    confirm: 'Пацвердзіць',
    retry: 'Паспрабаваць зноў',
    loading: 'Загрузка...',
    empty: 'Пакуль няма змесціва',
    errorTitle: 'Нешта пайшло не так',
    errorDesc: 'На жаль, адбылася сістэмная памылка. Калі ласка, паспрабуйце яшчэ раз пазней.',
    backToHome: 'Назад дадому',
    pageNotFound: 'Старонка не знойдзена',
    pageNotFoundDesc: 'Куро абшукаў усе глыбіні акіяна, але не змог знайсці гэтую старонку :(',
    viewAll: 'Паказаць усё',
  },
  nav: {
    home: 'Галоўная',
    shorts: 'Шортсы',
    subscriptions: 'Падпісацца',
    profile: 'Вы',
    history: 'Гісторыя',
    playlists: 'Плэйлісты',
    watchLater: 'Глядзець пазней',
    likedVideos: 'Відэа, што спадабаліся',
    wallet: 'Кашалёк віртуальных манет',
    rewards: 'Узнагарода Куро',
    shop: 'КуроШоп',
    kurotubestudio: 'Студыя «КуроТюб»',
    helpCenter: 'Даведачны цэнтр',
    styleGuide: 'Кіраўніцтва па стылі (Dev)',
  },
  kuroCoin: {
    title: 'КуроТюб Віртуальныя Манеты',
    totalCoins: 'Баланс віртуальных манет',
    coinRate: 'Толькі віртуальна • Без рэальнай грашовай вартасці',
    withdrawal: 'КуроШоп',
    withdrawableBalance: 'Зараблена за ўвесь час',
    balanceUnderReview: 'Выдаткавана за ўвесь час',
    monthlyDetails: 'Штомесячны ўлік манет і EXP',
    income: 'Зараблена',
    expenditure: 'Выдаткавана',
    viewAllMonths: 'Паказаць усё Месяцаў',
    noRecords: 'За гэты перыяд пакуль няма актыўнасці з манетамі або EXP.',
    buyCoins: 'Штодзённая адзнака і заданні',
    topUp: 'Зарабляць манеты',
    exchangeRateNote: 'КуроКоіны — на 100% віртуальныя. Зарабляйце іх за час прагляду, каментарыі, штодзённыя адзнакі, місіі і ўзаемадзеянне з аўтарамі — без рэальных грашовых плацяжоў і выплат.',
    withdrawalNotice: 'Трацьце віртуальныя манеты ў КуроШопе на рамкі аватара, стылі данмаку, наборы стыкераў і касцюмы талісмана Куро.',
  },
  header: {
    searchAria: 'Радок пошуку',
    uploadTooltip: 'Загрузіць новае відэа',
    notificationsTooltip: 'Апавяшчэнні пра актыўнасць',
    mascotTooltip: 'Прывітанне! Я Куро, афіцыйны талісман «КуроТюба»!',
    mascotAnimationToggle: 'Анімацыя талісмана',
    voiceListening: 'Слухаю...',
    voiceListeningPlaceholder: 'Слухаю... гаварыце зараз',
    voiceSearchStart: 'Пачаць галасавы пошук',
    voiceSearchStop: 'Спыніць галасавы пошук',
    voiceSearchNoMatch: 'Не ўдалося распазнаць гаворку. Паспрабуйце яшчэ раз.',
    voiceSearchPermissionDenied: 'Для галасавога пошуку патрэбен доступ да мікрафона.',
    voiceSearchUnavailable: 'Галасавы пошук недаступны на гэтай прыладзе.',
  },
  home: {
    heroTitle: 'Сардэчна запрашаем у «КуроТюб»!',
    heroSubtitle: 'Бясплатная платформа для загрузкі відэа. Глядзіце арыгінальныя відэа ў цудоўнай якасці да 240 FPS з сучаснай візуальнай тэмай.',
    exploreBtn: 'Даследаваць змесціва',
    featuredTitle: 'Рэкамендаваныя відэа',
    latestUploads: 'Апошнія загрузкі',
    categoryAll: 'Усё',
    categoryAnime: 'Анімэ MV',
    categoryGaming: 'Гульні & Праходжанне',
    categoryMusic: 'Кавер & Рэмікс',
    categoryTutorial: 'Анімацыя Ўрок',
    categoryVlog: 'Атаку Влог',
  },
  stages: {
    stage1: 'Этап 1: Аснова і дызайн-сістэма (актыўны)',
    stage2: 'Этап 2: Відэаплэер і старонка прагляду',
    stage3: 'Этап 3: Пашыраны пошук і фільтры',
    stage4: 'Этап 4: Вертыкальныя КуроШортсы 60 FPS',
    stage5: 'Этап 5: Гісторыя, плэйлісты і калекцыі',
    stage6: 'Этап 6: Падпіскі і каналы',
    stage7: 'Этап 7: Аўтэнтыфікацыя і ўліковыя запісы',
    stage8: 'Этап 8: Студыя аўтара і кіраванне відэа',
    stage9: 'Этап 9: Загрузка і апрацоўка відэа',
    stage10: 'Этап 10: Каментарыі, данмаку і ўзаемадзеянне',
    stage11: 'Этап 11: Аўтаматычныя разумныя субтытры AI',
    stage12: 'Этап 12: Манеты аўтараў і чаявыя',
    stage13: 'Этап 13: Афлайн-кэш і рэжым сінхранізацыі',
  },
  styleguide: {
    title: 'КуроТюб Дызайн Сістэма & Токен Прэзентацыя',
    subtitle: 'Усебаковая прэзентацыя токенаў дызайну, тыпаграфікі, аўтарскага набору значкоў SVG і базавых кампанентаў інтэрфейсу.',
    colorsSection: '1. Колер Палітра & Тэма Токены',
    typographySection: '2. Тыпаграфіка & КуроШрыфт',
    mascotSection: '3. Куро Талісман (Чыбі Сіні Васьміног) 6 Выразы',
    iconsSection: '4. Аўтарскі набор значкоў SVG (26 значкоў з мікраанімацыямі)',
    componentsSection: '5. Шматразовы Базавы UI Кампаненты',
  },
};

export const enNative = {
  appName: "КуроТюб",
  mascotLogoDesc: "КуроТюб Лагатып",
  errorLoadTitle: "Не ўдалося загрузіць старонку",
  errorLoadFallback: "У КуроТюба ўзнікла памылка пры загрузцы інтэрфейсу. Націсніце кнопку ніжэй, каб паспрабуваць яшчэ раз.",
  actionRetry: "Перазагрузіць",
  bootFailedTitle: "Не ўдалося запусціць «КуроТюб»",
  bootReload: "Перазагрузіць",
  shareTitle: "Падзяліцца",
  voicePermissionDenied: "Доступ да мікрафона забаронены",
  voiceNoMatch: "Не гаворка супадзенне",
  voiceTimeout: "Гаворка тайм-аўт",
  voiceAudioError: "Аўдыё запіс памылка",
  voiceNetworkError: "Сетка памылка",
  voiceUnknownError: "Гаворка памылка {error}",
  voiceRecognizerUnavailable: "Гаворка распазнаванне недаступны",
  voiceStartFailed: "Не ўдалося да пачаць гаворка распазнавальнік",
  chooserAll: "Выбраць файл (відэа, фота, аўдыё, дакумент)",
  chooserVideoOrImage: "Выбраць відэа або выяву",
  chooserVideo: "Выбраць відэа",
  chooserAudio: "Выбраць аўдыёфайл",
  chooserSubtitle: "Выбраць файл субтытраў",
  chooserImage: "Выбраць выяву / GIF",
  chooserFile: "Выбраць файл",
  assetMissingError: "Убудаваны файл index.html не знойдзены ў рэсурсах.",
  appLoadErrorPrefix: "Не ўдалося да загрузіць праграма: {detail}",
  appUnresponsiveError: "Змесціва праграмы не адказвае.",
  rendererStoppedError: "Рэндэр WebView нечакана спыніўся.",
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
          "Праз accessing або using КуроТюб, вы agree да comply з these Terms з Service і усё applicable лакальны laws.",
          "Вы must быць у least 13 гадоў old (або the minimum digital consent age у your jurisdiction) або use a supervised Kids Профіль managed праз a parent або guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Аўтары retain ownership з арыгінальны анімэ animations, covers, vlogs, subtitles, і каментарыі they загрузіць да КуроТюба.",
          "Вы grant КуроТюбу a non-exclusive license да host, transcode, субтытр, watermark (when enabled праз вы), і distribute your published відэа паміж feeds і embeds.",
          "Do не загрузіць unauthorized copyrighted episodes, malware, або misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "КуроКоіны і Watch-Time EXP — 100% віртуальны points зараблена through community participation і глядзець activity. They carry zero real-money monetary value і cannot быць bought, sold, transferred externally, або redeemed для cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Ўліковыя запісы violating our Community Guidelines або bypassing recipient Anti-Harassment preferences may face змесціва removal, каментарый restriction, temporary suspension, або permanent ban, subject да our in-app Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "Для terms inquiries або notices, contact support@kurotube.app або submit an in-app report праз Налады -> Дапамога і Policy -> Send Feedback."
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
          "КуроТюб stores your ўліковы запіс профіль (nickname, аватар, gender, date з birth, bio, UID), налады паміж усё 12 core categories і Пашыраны tabs, глядзець гісторыя, плэйлісты, і афлайн downloads лакальна на your прылада using IndexedDB і localStorage.",
          "Device-bound налады (SD card выбар і лакальны кэш cleanup timestamps) remain strictly на гэты прылада і never overwrite other devices."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "Вы control visibility з subscriptions, спадабалася відэа, і плэйлісты, Incognito browsing рэжим, Гісторыя Auto-Delete Віндоўс (7/30/90 дзён), Private Vault PIN locking, DM разумныя filters, keyword blocklists, і Anti-Harassment restrictions.",
          "Ўліковы запіс Security Апавяшчэнні remain enabled праз па змаўчанні і can still alert вы during Do Не Disturb so unauthorized activity — never hidden."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Вы may export a complete JSON backup або OPML subscriptions файл у любы час у Налады -> Пашыраны -> Даныя і сховішча, або clear app кэш касмічны без affecting афлайн videos.",
          "Privacy і Даныя Protection questions may быць sent да privacy@kurotube.app."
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
          "Не hate гаворка, doxxing, targeted harassment, або unwanted explicit DMs. Аўтары can restrict каментарыі, opinions, і private паведамленні да Followed ўліковыя запісы або block abusive users."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Always toggle the Spoiler tag на каментарыі, данмаку, або community posts containing нядаўнія episode plot twists so Spoiler Guard can protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Report violations directly з any відэа, каментарый, або chat, або contact safety@kurotube.app. Enforcement warnings і removals can быць appealed cleanly inside Аўтар Studio."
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
          "Карыстальнік Профіль",
          "Шуфлядка Меню",
          "КуроТюб"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Увайсці праз Гугл",
          "Уліковыя даныя Менеджар",
          "Госць Рэжим"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "One-Tap Увайсці",
          "Ўліковы запіс Authorization",
          "Карыстальнік Профіль"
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
          "Профіль",
          "Your Канал",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Рэдагаваць Профіль",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Display Name",
          "Канал Handle",
          "Аватар"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Захаваць Changes",
          "КуроТюб Сетка"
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
          "Ўліковы запіс Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered Email",
          "Send Recovery Прывязаць"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "КуроTeam Security",
          "Verification Прывязаць",
          "15-Хвіліна Expiry"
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
          "Шуфлядка",
          "Ўліковы запіс Switcher",
          "Primary Профіль"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Дадаць Ўліковы запіс",
          "Канал List"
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
          "Verify Зараз"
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
          "Канал Handle",
          "Кароткі URL"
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
          "Канал Banner",
          "Рэдагаваць Профіль"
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
          "Канал Bio",
          "About Канал"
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
          "КуроTeam"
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
          "Госць Рэжим",
          "Лакальны Гісторыя"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official Ўліковы запіс",
          "Cloud Сінхранізацыя"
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
          "Даныя Migration",
          "Госць Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge Гісторыя",
          "Глядзець пазней"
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
          "Мова Налады",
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
          "Выдаліць Ўліковы запіс",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Дзень Grace Period",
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
          "Скасаваць Ўліковы запіс Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Ўліковы запіс Recovery",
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
          "Export Даныя",
          "Personal Архіў"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Спампаваць Архіў"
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
          "Verify Новы Email",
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
          "Профіль Privacy"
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
          "Сінхранізацыя",
          "Multi-Device"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull да Refresh",
          "Глядзець Progress"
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
          "Ўліковы запіс Security"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Password",
          "Новы Password"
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
          "Глядзець Канал",
          "Профіль Card"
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
          "Ўліковы запіс Suspended",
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
          "Час Zone",
          "Лакальны Час"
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
          "Brand Ўліковы запіс",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Канал Editor"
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
          "Гугл Гуляць Services",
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
          "Выйсці",
          "Падзяліццаd Прылада"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Выйсці",
          "Session Токен"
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
          "Плэер Элементы кіравання",
          "Gear Абвадок",
          "Налады"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Відэа Якасць",
          "60FPS Раздзяляльнасць",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Resolution",
        "description": "Select 1080p 60FPS or 4K 60FPS. The player transitions seamlessly without interrupting audio playback.",
        "keywords": [
          "1080p 60FPS",
          "4 тыс. 60FPS",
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
          "Анімэ Відэа"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP Абвадок",
          "Dual Screen",
          "Галоўная Кнопка"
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
          "Theater Рэжим",
          "Відэа Элементы кіравання"
        ]
      },
      {
        "title": "Switch to Cinematic Fullscreen Orientation",
        "description": "Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.",
        "keywords": [
          "Поўнаэкранны",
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
          "CC Абвадок",
          "Closed Субтытры",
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
          "Субтытр Стыль",
          "Шрыфт Памер",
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
          "Gear Абвадок",
          "Аўдыё Track"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese Аўдыё",
          "Dubbing",
          "Арыгінальны Seiyuu"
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
          "Налады",
          "Даныя Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "Даныя Saver",
          "480p Cap",
          "Cellular Сетка"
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
          "Лакальны Сховішча",
          "Спампаваць Відэа"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Спампаваць",
          "Афлайн Захаваць",
          "Спампаваць Якасць"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Афлайн Downloads",
          "Zero Даныя"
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
          "Прайграванне Хуткасць",
          "Slow Рух"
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
          "Double Націсніце",
          "Перамотка 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.",
        "keywords": [
          "Перамотка Interval",
          "Плэер Gestures"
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
          "Правесці Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Гучнасць",
          "Аўдыё Сінхранізацыя"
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
          "Прапусціць Intro",
          "Outro",
          "Binge Глядзець"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Прапусціць Кнопка",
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
          "Відэа Chapters",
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
          "Паўтор Відэа",
          "Repeat Прайграванне"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Анімэ Музыка",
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
          "Аўтапрапуск",
          "Далей Episode"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Аўтапрапуск Switch",
          "Auto Стоп"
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
          "Background Гуляць",
          "Screen Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Апавяшчэнне",
          "Anisong Аўдыё"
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
          "Гуляць Чарга",
          "Up Далей"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Гуляць Далей",
          "Manage Чарга"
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
          "Zoom да Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform a Two-Finger Pinch Out",
        "description": "Spread two fingers across the video to expand to the bezel edges, and pinch inward to revert to native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Арыгінальны Ratio"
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
          "Разумныя TV"
        ]
      },
      {
        "title": "Choose Target Device",
        "description": "Select your Smart TV or Chromecast from the list. Your phone then acts as a playback remote.",
        "keywords": [
          "Remote Control",
          "Wireless Трансляцыя"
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
          "Stats для Nerds",
          "Dropped Рамкі"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "Сетка Bitrate"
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
          "Ambient Рэжим",
          "Колер Палітра"
        ]
      },
      {
        "title": "Turn On Ambient Mode",
        "description": "Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.",
        "keywords": [
          "Цёмная Background",
          "Кінематаграфічны Glow"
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
          "Hi-Res Аўдыё",
          "Анімэ MV"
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
          "Stable Гучнасць",
          "Аўдыё Normalization"
        ]
      },
      {
        "title": "Turn On Stable Volume",
        "description": "Turn on Stable Volume so dynamic range differences are leveled automatically in real time.",
        "keywords": [
          "Дынамічны Дыяпазон",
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
          "Сон Таймер",
          "Auto Паўза"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End з Відэа"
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
          "Галоўная Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Only",
          "Захаваць Даныя"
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
          "У прамым эфіры Chat"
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
          "AI Субтытры"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target Мова",
          "AI Пераклад"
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
          "Якасць Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Сетка Профіль",
          "Аўтаматычная"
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
          "Шортсы Tab",
          "Вертыкальны Навігацыя"
        ]
      },
      {
        "title": "Swipe Vertically Between Clips",
        "description": "Swipe up to advance to the next clip or swipe down to return to the previous one.",
        "keywords": [
          "Вертыкальны Правесці",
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
          "Аўдыё Disc",
          "У трэндзе Sound"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Use Гэты Sound",
          "Шортсы Камера"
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
          "Шортсы Editor"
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
          "Падобнае Відэа",
          "Шортсы Прывязаць"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Шортсы Прывязаць",
          "Відэа Promotion"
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
          "Анімэ Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview and Select Your Preset",
        "description": "Swipe through presets live and tap your favorite look before recording.",
        "keywords": [
          "Sakura Pastel",
          "Колер Grading"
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
          "Анімэ Reaction",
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
          "Аўдыё Mixer",
          "Narration Гучнасць"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Музыка Track",
          "Арыгінальны Sound"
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
          "Рэмікс Шортсы",
          "Auto Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Секунд"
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
          "Кавер Кадр",
          "Шортсы Thumbnail"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Кадр Picker",
          "Канал Профіль"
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
          "Паўза Шортсы",
          "Перамотка Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Шортсы Каментарыі",
          "Каментарый Sheet"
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
          "Захаваць Sound",
          "Музыка Калекцыя"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark Аўдыё",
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
          "Камера Таймер",
          "Cosplay Кавер"
        ]
      },
      {
        "title": "Choose Countdown Delay and Stop Point",
        "description": "Pick a 3s or 10s delay and drag the marker to set where recording automatically stops.",
        "keywords": [
          "Countdown",
          "Auto Стоп"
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
          "Папярэдні Clip"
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
          "Voice Запіс"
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
          "Шортсы Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Audience Retention",
          "Паўтор Частата"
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
          "Не Interested",
          "Шортсы Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Do Не Recommend",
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
          "Шортсы Субтытры",
          "Muted Рэжим"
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
          "Poll Стыкер",
          "Глядач Interaction"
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
          "Падзяліцца Шортсы",
          "Copy Прывязаць"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "Кароткі URL",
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
          "Auto-Beat Сінхранізацыя",
          "AMV Шортсы"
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
          "Blurry Відэа",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait for HD Processing Before Publishing",
        "description": "Keep your upload Unlisted for 5–10 minutes until HD 60FPS transcoding finishes before switching to Public.",
        "keywords": [
          "HD Апрацоўка",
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
          "1080p Раздзяляльнасць",
          "4 тыс. Раздзяляльнасць"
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
          "9:16 Вертыкальны Format",
          "1080x1920",
          "60 Секунда Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Дадаць (+) Кнопка",
          "КуроШортсы"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Шортсы Feed",
          "Анімэ Category"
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
          "Карыстальніцкі Thumbnail",
          "Студыя Form"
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
          "Informative Загаловак",
          "[60FPS]",
          "[Анімэ MV]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary Category",
          "Анімэ MV",
          "Музыка"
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
          "Музыка License"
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
          "Студыя Calendar"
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
          "Набор Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Choose a Countdown Theme and Share the Link",
        "description": "Pick a 2-minute visual countdown theme and share the watch page link before the event begins.",
        "keywords": [
          "Countdown Тэма",
          "Глядзець Старонка"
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
          "Загрузіць SRT",
          "ASS Субтытр",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Language",
          "Час Сінхранізацыя"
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
          "Відэа Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "Відэа Апісанне"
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
          "Падпісацца Element",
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
          "Канал Trailer",
          "Канал Layout"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "Новы Visitors",
          "Returning Падпісчыкі"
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
          "Загрузіць Drafts",
          "Змесціва Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Complete Metadata",
          "Выдаліць Draft"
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
          "Рэдагаваць Відэа",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Change Thumbnail",
          "Захаваць Changes"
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
          "Відэа Editor"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "Middle Cut",
          "Server Апрацоўка"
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
          "18+ Змесціва"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Community Compliance",
          "Age Фільтр"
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
          "Канал Analytics",
          "Глядзець Гадзін"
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
          "Змесціва Review"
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
          "Актыўны Гадзін"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Загрузіць Schedule"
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
          "Відэа Metrics",
          "Спампаваць Report"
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
          "У прамым эфіры Стрымінг",
          "Стрыма Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Студыя",
          "RTMP",
          "60FPS У прамым эфіры"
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
          "У прамым эфіры Control Room"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Хуткі Response",
          "У прамым эфіры Chat"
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
          "VOD Архіў",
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
          "Актыўны Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Дзён",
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
          "КуроАўдыё Бібліятэка",
          "Royalty-Free"
        ]
      },
      {
        "title": "Filter by Mood and Download Tracks",
        "description": "Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.",
        "keywords": [
          "Анімэ Lo-fi",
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
          "Загрузіць Defaults",
          "Апісанне Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Па змаўчанні Hashtags",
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
          "Інфармацыя Cards",
          "Floating Links"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Timestamp",
          "Відэа Reference"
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
          "Канал Галоўная"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Рэкамендаваныя Плэйлісты"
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
          "Данмаку Toggle",
          "Floating Каментарыі",
          "Плэер Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Данмаку Input",
          "Real-Time Reaction",
          "Відэа Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Хуткасць",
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
          "КуроАўтар Студыя",
          "Community Filters"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "Blocked Words",
          "Spoiler Фільтр",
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
          "Каментарый Меню"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Report Reason",
          "Spam",
          "Hate Гаворка"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Report",
          "КуроTeam Moderation"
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
          "Pin Каментарый",
          "Top Каментарый"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Top Каментарый",
          "Пацвердзіць"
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
          "Аўтар Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Апавяшчэнне",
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
          "Канал Updates"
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
          "Выява Poll",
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
          "Slow Рэжим",
          "У прамым эфіры Chat"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Паведамленне Interval",
          "У прамым эфіры Moderation"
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
          "Падпісчыкі Only",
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
          "Wrench Абвадок"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderator Badge",
          "Тайм-аўт"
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
          "Націсніце да Reveal"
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
          "Глядач Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Схаваць Spoilers",
          "Collapsed Каментарыі"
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
          "Каментарый Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Post to Convert into Clickable Blue Links",
        "description": "KuroTube turns timestamps into clickable blue seek links for the video player.",
        "keywords": [
          "Сіні Прывязаць",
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
          "Каментарый Стыль",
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
          "Block Карыстальнік",
          "Схаваць Карыстальнік"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Канал Схаваць",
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
          "Тако Stickers",
          "Талісман Выразы"
        ]
      },
      {
        "title": "Pick a Tako Sticker and Send",
        "description": "Choose expressions such as Love, Excited, Thumbs-Up, or Surprised to drop them into chat.",
        "keywords": [
          "Тако Чыбі",
          "У прамым эфіры Chat"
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
          "Tag Апавяшчэнне"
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
          "Данмаку Колеры",
          "Text Position"
        ]
      },
      {
        "title": "Choose Color and Display Mode",
        "description": "Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Display Рэжим"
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
          "Held для Review",
          "Moderation Чарга"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Каментарый",
          "Выдаліць Spam"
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
          "Выключыць Каментарыі",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold Усё",
          "Відэа Налады"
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
          "Sort Каментарыі",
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
          "Стварыць Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Прывязаць",
          "60-Секунда Дыяпазон"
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
          "Відэа, што спадабаліся",
          "Падабаецца Кнопка"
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
          "Апавяшчэнне Bell"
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
          "Аўтаматычныя Filters"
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
          "Каментарый Review",
          "AI Фільтр"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Каментарый Appeal",
          "Даведачны цэнтр"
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
          "My КуроКоін",
          "Exchange Частата"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "Total КуроКоін",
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
          "Buy Манеты"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "Манета Bundle",
          "Bonus КуроКоін"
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
          "Дынамічны QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan or Save the QR Image Before Expiration",
        "description": "Scan the QR code using your mobile banking or e-wallet app within the displayed payment countdown.",
        "keywords": [
          "Мабільны Banking",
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
          "ГоПэй",
          "Instant Payment"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "ГоПэй PIN",
          "Пацвердзіць Charge"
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
          "ДАНА",
          "Checkout"
        ]
      },
      {
        "title": "Verify Phone Number and DANA PIN",
        "description": "Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.",
        "keywords": [
          "ДАНА PIN",
          "Instant Манеты"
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
          "ОВО",
          "Push Апавяшчэнне"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Пацвердзіць ОВО",
          "60 Секунд"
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
          "Balance Абнавіць"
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
          "Анімацыйны Gift",
          "У прамым эфіры Chat"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Send Gift",
          "Аўтар Support"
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
          "Super Данмаку",
          "Highlight Паведамленне"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Колер Tier",
          "Pin Паведамленне"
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
          "Join Кнопка"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Members-Only Відэа"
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
          "4,000 Глядзець Гадзін"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Аўтар Студыя"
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
          "Гатовы да Withdraw"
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
          "Bank Ўліковы запіс",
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
          "ГоПэй ДАНА ОВО"
        ]
      },
      {
        "title": "Verify Account Holder Phone Number",
        "description": "Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.",
        "keywords": [
          "Verified Кашалёк",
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
          "Аўтар KYC",
          "Funds Security"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verification",
          "Selfie Праверыць"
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
          "Monthly Гісторыя",
          "Income Фільтр"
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
          "КуроКоін Refund",
          "48 Гадзін"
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
          "50 КуроКоін",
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
          "Кашалёк PIN",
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
          "Revenue Падзяліцца",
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
          "Community Крама"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Стыкер Bundle",
          "Redeem Манеты"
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
          "Скасаваць VIP",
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
          "Fixed Частата"
        ]
      },
      {
        "title": "Change Language or Currency Preference in Settings",
        "description": "Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.",
        "keywords": [
          "Currency Format",
          "Region Налады"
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
          "КуроCon",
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
          "Манета Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Report",
          "Кашалёк Security"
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
          "Стварыць Плэйліст",
          "Захаваць Відэа"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "Новы Плэйліст",
          "Плэйліст Privacy"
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
          "Відэа Order",
          "Плэйліст Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag і Drop",
          "Плэйліст Thumbnail"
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
          "Collaborative Плэйліст",
          "Invite Friends"
        ]
      },
      {
        "title": "Share the Collaborator Invite Link",
        "description": "Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.",
        "keywords": [
          "Invite Прывязаць",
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
          "Глядзець пазней",
          "Захаваць Чарга"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Выдаліць Watched",
          "Глядзець Чарга"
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
          "Працягнуць Прайграванне",
          "Last Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress Bar",
          "Працягнуць"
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
          "Відэа, што спадабаліся",
          "Бібліятэка"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Гуляць Усё",
          "Перамешванне"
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
          "Спампаваць Плэйліст",
          "Travel"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Афлайн Раздзяляльнасць",
          "Batch Спампаваць"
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
          "Спампаваць Налады"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Auto Паўза",
          "Захаваць Даныя"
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
          "Разумныя Downloads",
          "Аўтаматычная"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Сховішча Cap",
          "Прылада Сховішча"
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
          "Афлайн License",
          "30 Дзён"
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
          "Выдаліць Спампаваць",
          "Бясплатны Сховішча"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "Файл Памер",
          "Выдаліць Усё"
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
          "Спампаваць Якасць",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Памер",
          "Ask Each Час"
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
          "Падпіскі",
          "Апавяшчэнне-званок"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Усе апавяшчэнні",
          "Кіраванне каналамі"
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
          "Фільтр падпісак",
          "Доўгія відэа"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Непрагледжаныя",
          "Чыпы-фільтры"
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
          "Выдаліць гісторыю",
          "Адзін элемент"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Чыстыя рэкамендацыі",
          "Меню з трыма кропкамі"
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
          "Перапынак у праглядзе",
          "Здароўе вачэй"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Інтэрвал перапынку",
          "Здаровы марафон"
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
          "Напамін пра час сну",
          "Рэжым сну"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Чакаць да канца",
          "Гадзіны сну"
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
          "Некалькі плэйлістаў",
          "Сцяжкі"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Выбар плэйлістаў",
          "Хуткае захаванне"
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
          "Пошук па гісторыі",
          "Фільтр па даце"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Ключавыя словы гісторыі",
          "Знайсці відэа"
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
          "Абагуліць плэйліст",
          "Публічны"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Капіяваць спасылку",
          "Падборка анімэ"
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
          "Захаваць чужы плэйліст",
          "Бібліятэка"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Бібліятэка",
          "Аўтаабнаўленне"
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
          "Завіслая чарга",
          "Загрузка 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Паўза і працяг",
          "Паўторная загрузка"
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
          "Час прагляду",
          "Дзённая статыстыка"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Тыднёвая дыяграма",
          "Кантроль часу"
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
          "Рэжым палёту",
          "Афлайн-ярлык"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Прайграванне афлайн",
          "Лакальныя субтытры"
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
          "Налады",
          "Бяспека ўліковага запісу",
          "Двухэтапная праверка"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Сакрэтны QR-код",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-значны OTP",
          "Пацвердзіць уключэнне"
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
          "Гісторыя праглядаў",
          "Параметры"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Прыпыніць гісторыю",
          "Ачысціць усю гісторыю"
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
          "Дазволы праграмы",
          "Сістэмныя налады"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Дазвол камеры",
          "Дазвол мікрафона",
          "Студыя аўтара"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Дазвол сховішча",
          "Афлайн-загрузкі"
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
          "Актыўныя сеансы",
          "Незнаёмая прылада"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Завяршыць сеанс",
          "Змяніць пароль"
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
          "Рэзервовыя коды",
          "Страчаны OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Аварыйны код",
          "Стварыць новыя коды"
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
          "Рэжым інкогніта",
          "Прыватны прагляд"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Без слядоў гісторыі",
          "Прыватны сеанс"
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
          "Прыватнасць падпісак",
          "Прыватныя плэйлісты"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Пераключальнікі прыватнасці",
          "Схаваць спісы"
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
          "Абмежаваны рэжым",
          "Бяспечна для сям’і"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Фільтр змесціва",
          "Блакіроўка PIN-кодам"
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
          "Дазвол мікрафона",
          "Галасавы пошук"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Адклікаць дазвол",
          "Дазвол Android"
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
          "Выбар фота",
          "Прыватнасць медыя"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Найменшыя прывілеі",
          "Бяспека галерэі"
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
          "Падазроны ўваход",
          "Абараніць уліковы запіс"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Адклікаць сеансы",
          "Праверыць 2FA"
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
          "Выдаванне сябе за іншага",
          "Падроблены ўліковы запіс"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Праверыць права ўласнасці",
          "Скарга на выдаванне сябе за іншага"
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
          "Антыдоксінг",
          "Парушэнне прыватнасці"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Выдаліць асабістыя даныя",
          "Скарга на прыватнасць"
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
          "Сапраўднасць ліста",
          "Афіцыйны дамен"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Антыфішынг",
          "Статус уліковага запісу"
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
          "Дазвол месцазнаходжання",
          "Рэгіянальныя трэнды"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Рэгіён уручную",
          "GPS не патрэбен"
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
          "Лакальныя даныя"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Ачысціць даныя",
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
          "Бацькоўскі кантроль",
          "Прыдатна для дзяцей"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Час экрана",
          "Штодзённы ліміт"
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
          "Персаналізацыя рэкламы",
          "Прыватнасць даных"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Выключыць адсочванне",
          "Прыватнасць"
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
          "Знешняя спасылка",
          "Дыялог папярэджання"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Прадухіліць шкоднаснае ПЗ",
          "Падробленая спасылка"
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
          "Часопіс бяспекі",
          "Аўдыт уліковага запісу"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Падзеі бяспекі",
          "Гісторыя ўваходаў"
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
          "Выдаленне DMCA",
          "Аўтарскае права"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Юрыдычная каманда",
          "Перазагрузка"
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
          "Антызахоп",
          "Праграма-аўтэнтыфікатар"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Дзелавы ліст",
          "Бяспека аўтара"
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
          "Гісторыя пошуку",
          "Выдаліць ключавое слова"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Ачысціць пошук",
          "Журнал пошуку"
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
          "Шыфраванне TLS",
          "Хэшаванне пароляў"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Выпраўленне бяспекі",
          "Апошняя версія"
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
          "Апавяшчэнні Android",
          "Каналы апавяшчэнняў"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Катэгорыі апавяшчэнняў",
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
          "Узнагарода за памылку",
          "Уразлівасць бяспекі"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Каманда бяспекі",
          "Адказнае раскрыццё"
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
          "Пошук у «КуроТюбе»",
          "Ключавыя словы"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Дакладная фраза",
          "Аператары пошуку"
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
          "Галасавы пошук",
          "Значок мікрафона"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Галасавая транскрыпцыя",
          "У рэальным часе"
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
          "Фільтры пошуку",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Дата загрузкі",
          "Крытэрыі фільтра"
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
          "Пошук па @хэндлу",
          "Афіцыйны канал"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Картка канала",
          "Першы вынік"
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
          "#Тэг",
          "Хэштэг"
        ]
      },
      {
        "title": "Explore the Curated Hashtag Page",
        "description": "The hashtag page showcases the most popular and newest uploads using that tag.",
        "keywords": [
          "Падборка па тэгу",
          "Трэнды"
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
          "Маскот Тако",
          "12 выразаў"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Анімацыя Тако",
          "Гукавыя эфекты маскота"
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
          "Анімацыя маскота",
          "Эканомія батарэі"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Пераключальнік анімацыі",
          "Перавага дысплея"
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
          "Чыпы катэгорый",
          "Галоўная стужка"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Фільтр галоўнай",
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
          "Не цікава",
          "Галоўная стужка"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Прычына рэкамендацыі",
          "Наладзіць стужку"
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
          "Не рэкамендаваць",
          "Адключыць канал"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Чыстая стужка",
          "Перавагі"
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
          "Алгарытм галоўнай",
          "Сігналы інтарэсаў"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Скінуць алгарытм",
          "Абнавіць стужку"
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
          "Цёмная тэма OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Цёмны рэжым",
          "Камфортны кантраст"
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
          "Спецыяльныя магчымасці"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Экранны дыктар",
          "Галасавая навігацыя"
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
          "Маштаб шрыфта",
          "Чытальнасць"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Памер субтытраў",
          "Вялікі тэкст"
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
          "Рэжым музыкі",
          "Каверы і рэміксы"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Анісонг",
          "Музычны плэйліст"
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
          "Абраныя відэа",
          "Трэндавае анімэ"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Трэндавыя чарты",
          "Даследаваць"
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
          "Макет планшэта",
          "Складная прылада"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Кампактная бакавая панэль",
          "Вялікі экран"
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
          "Рэгіён змесціва",
          "Японскія аўтары"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Інданезія",
          "Глабальны"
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
          "Падказкі пошуку",
          "Аўтазапаўненне"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Удакладніць запыт",
          "Хуткі пошук"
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
          "Прыпыніць гісторыю пошуку",
          "Чысты радок пошуку"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Прыватнасць пошуку",
          "Прыпыніць"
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
          "Рэжым фокусу",
          "Без адцягненняў"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Схаваць данмаку",
          "Кінематаграфічны рэжым"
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
          "Пацверджаны значок",
          "Музычная пазнака"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "Значок LIVE",
          "Працягласць відэа"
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
          "Доўгі націск",
          "Кантэкстнае меню"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Хуткія дзеянні",
          "Чарга"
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
          "Паведаміць пра прагноз",
          "Аўтазапаўненне"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Якасць пошуку",
          "Фільтраваць падказкі"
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
          "Стабільнасць сеткі",
          "Wi-Fi",
          "Сігнал 4G/5G"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Значок шасцярні",
          "Дазвол 720p",
          "Дазвол 480p"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Абнавіць старонку",
          "Перазагрузіць"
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
          "Павялічыць гучнасць",
          "Паўзунок медыя",
          "Ціхі рэжым"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth-навушнікі",
          "Нізкая затрымка",
          "Кодэк AAC"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Пераматаць на 5 секунд назад",
          "Аўдыёдэкодэр"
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
          "Налады",
          "Кэш праграмы"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Ачысціць кэш",
          "Сховішча і даныя",
          "Часовыя файлы"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "Пра КуроТюб",
          "Праверыць абнаўленні",
          "Стабільнасць 60FPS"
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
          "Чорны экран",
          "Скінуць дэкодэр"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "Сістэмны WebView",
          "Перазапусціць праграму"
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
          "Прымусовае закрыццё",
          "Аператыўная памяць прылады"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Ачысціць кэш Android",
          "Стабільнасць"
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
          "Аўтапаварот",
          "Поўнаэкранны рэжым"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Ландшафтная арыентацыя",
          "Датчык гіраскопа"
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
          "Фізічная гучнасць",
          "Медыяпаток"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Ліміт гучнасці",
          "Сінхранізацыя"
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
          "Уступ праграмы",
          "Пераход на галоўную"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Пачатковая арыентацыя",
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
          "Загрузка завісла",
          "Батарэя"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Аднавіць загрузку",
          "Чарнавікі Студыі"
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
          "Адсутныя мініяцюры",
          "Прыватны DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Пацягнуць для абнаўлення",
          "Кэш выяў"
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
          "Эканоміць батарэю",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "Дысплей OLED",
          "Тэмпература прылады"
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
          "Перагрэў",
          "Цеплавое абмежаванне"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Знізіць нагрузку на GPU",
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
          "Гульнявы рэжым"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "Кодэк AAC",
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
          "Выраза камеры",
          "Ад краю да краю"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Адтуліна для камеры",
          "Радок стану"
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
          "Падзелены экран",
          "Шматакновы рэжым"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Адаптыўны макет",
          "Шматзадачнасць"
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
          "Мяккая клавіятура",
          "Поле каментарыя"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Партрэтны рэжым",
          "Набор тэксту"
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
          "Памылка плэера",
          "Перазагрузіць"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Аўтаматычны час",
          "Сертыфікат HTTPS"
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
          "Запазнелыя апавяшчэнні",
          "Батарэя без абмежаванняў"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Фонавыя даныя",
          "Push-апавяшчэнне"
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
          "Бліжэйшы CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Падзельнае тунеляванне",
          "Поўная хуткасць"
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
          "Візуальны збой",
          "Стары GPU"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Абнавіць WebView",
          "Апаратнае паскарэнне"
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
          "Пусты экран",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Новы рэндэрар",
          "Апошнія праграмы"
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
          "3 ГБ аператыўнай памяці",
          "Мінімальныя характарыстыкі"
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
          "Укладанне скрыншота",
          "Ліміт 5 МБ"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Сціснуць выяву",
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
          "Кнопка «Назад»",
          "Навігацыя жэстамі"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Навігацыя «Назад»"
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
          "Дыягнастычная інфармацыя",
          "Версія праграмы"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Звязацца з намі",
          "Справаздача пра памылку"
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
          "Пашкоджаны IndexedDB",
          "Лакальны скід"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Скінуць базу даных",
          "Перазапуск"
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
          "галоўная",
          "навігацыя",
          "пачатак працы",
          "зоны"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "спалучэнне клавіш",
          "клавіятура",
          "гарачыя клавішы"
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
          "усталяваць",
          "праграма",
          "афлайн"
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
          "падпіскі",
          "падпісацца",
          "стужка"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "экспарт",
          "імпарт",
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
          "стужка"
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
          "час прагляду",
          "статыстыка",
          "дыяграма",
          "дабрабыт"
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
          "сон",
          "перапынак",
          "ліміт shorts",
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
          "апавяшчэнні",
          "dnd",
          "бяспека",
          "дазволы"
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
          "дайджэст",
          "зводка",
          "ціхія гадзіны"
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
          "супраць пераследу",
          "каментарыі",
          "dm",
          "блакіраваць"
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
          "ключавыя словы",
          "спам",
          "чорны спіс"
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
          "даступнасць",
          "высокая кантраснасць",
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
          "аўдыёапісанне",
          "sdh",
          "мова жэстаў",
          "субтытры"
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
          "вадзяны знак",
          "захоп",
          "скрыншот",
          "кліп"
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
          "нататкі",
          "часавая пазнака",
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
          "навучанне",
          "вывучэнне",
          "падвойныя субтытры",
          "лексіка"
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
          "каляндар",
          "серыялы",
          "круг",
          "супольнасць"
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
        "Ліміт заробку да 30 віртуальных манет у дзень",
        "2 колеры данмаку (белы, нябесна-блакітны)",
        "Ліміт каментара — 150 сімвалаў"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Ліміт заробку 50 віртуальных манет у дзень",
        "3 колеры данмаку + каментары да 300 сімвалаў",
        "Разблакуе рамкі аватара ў КуроШопе"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "Ліміт заробку 80 віртуальных манет у дзень",
        "4 колеры данмаку + стыль «неонавае свячэнне»",
        "Ліміт каментара — 500 сімвалаў"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "Ліміт заробку 120 віртуальных манет у дзень",
        "5 колераў данмаку + стыль «піксельнае рэтра»",
        "Каментары да 800 сімвалаў і дадатковыя ўборы маскота"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "Ліміт заробку 175 віртуальных манет у дзень",
        "6 колераў данмаку + стыль «сакура-градыент»",
        "Каментары да 1200 сімвалаў + аўра значка прэстыжу"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Ліміт заробку 250 віртуальных манет у дзень",
        "Усе 7 колераў данмаку + стыль «залатое ззянне»",
        "Каментары да 1600 сімвалаў + разблакаваны ўсе ўзроўні КуроШопа"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Максімальны ліміт заробку 400 віртуальных манет у дзень",
        "Значок кароны ўладара 6-га ўзроўню і каментары да 2000 сімвалаў",
        "Права на эксклюзіўны ўбор маскота «Карона ззяння»"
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
        "Агой!",
        "Паплылі!",
        "Так!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Глыток!",
        "Матча!",
        "Смачна!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1UP!",
        "Камбо!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Stage",
      "chips": [
        "На біс!",
        "У цэнтры!",
        "Брава!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Сінхрон!",
        "Пінг!",
        "Узмацненне!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Утульна!",
        "Цёпла!",
        "Грэе!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Дон!",
        "Мацуры!",
        "Азарт!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "Арбіта!",
        "Нова!",
        "Варп!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Эскіз!",
        "Муза!",
        "Малюй!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Хутка!",
        "Рывок!",
        "Фокус!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Чыл!",
        "Настрой!",
        "Біт!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Усплёск!",
        "Нырні!",
        "Жамчужына!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Радасць",
        "Падміргванне",
        "Прывітанне!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Глыток",
        "Адпачынак",
        "Нататка"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Трыа",
        "Хваля",
        "Мілата"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Папкорн",
        "Глядзець",
        "Далучайся!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "У эфіры!",
        "Чат",
        "Рэха"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Штамп",
        "Пячатка",
        "Туш"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Ура!",
        "Хваля",
        "Вышай!"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Дроп!",
        "Успышка",
        "На біс"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Карона",
        "Фольга",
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
    Anime: "Сезоннае анімэ",
    Gaming: "Гульні і кіберспорт",
    Music: "Музыка і J-Pop",
    VTuber: "Віртуальны ютубер",
    Tech: "Тэхналогіі і код",
    Art: "Ілюстрацыя і дызайн",
    Cosplay: "Косплэй і мерапрыемствы",
    Tutorial: "Парады і тутарыялы",
  },
  channelVideoFilters: {
    latest: "Апошнія",
    popular: "Папулярныя",
    oldest: "Самыя старыя",
    public: "Публічныя",
    private: "Прыватныя",
  },
  badgeRarityLabels: {
    common: "Звычайная",
    rare: "Рэдкая",
    epic: "Эпічная",
    legendary: "Легендарная",
    limited: "Лімітаваная",
  },
  profileMascotAvatars: {
    cheerful: "Вясёлы Тако",
    gamer: "Геймер Тако",
    music: "Музычны Тако",
    artist: "Мастак Тако",
    idol: "Ідал Тако",
    mecha: "Меха-Тако",
  },
  settingsFeedbackCategories: {
    other: "Агульнае",
    playback: "Плэер і данмаку",
    accessibility: "Субтытры і інтэрфейс",
    bug: "Памылка і збой",
    feature: "Прапанова функцыі",
    safety: "Бяспека і прыватнасць",
  },
  postComposer: {
    vibes: {
      update: "Абнаўленне",
      sakuga: "Сакуга",
      music: "Музыка",
      discussion: "Абмеркаванне",
      bts: "За кулісамі",
    },
    templates: {
      release: {
        label: "Аб’ява аб выпуску",
        text: "Найноўшы эпізод ужо выйшаў! Якая сцэна больш за ўсё ўзрушыла вас? #newrelease #anime",
      },
      tanya: {
        label: "Спытайце фанатаў",
        text: "За каго вы галасуеце за найлепшы момант ці персанажа на гэтым тыдні? Падзяліцеся думкамі ў каментарах! #anime",
      },
      sakuga: {
        label: "У цэнтры ўвагі сакуга",
        text: "Пакадравы разбор анімацыі нашай улюбёнай кульмінацыйнай сцэны. Дэталь руху неверагодная! #sakuga",
      },
      bts: {
        label: "За кулісамі",
        text: "Падгледзім працэс вытворчасці гэтага тыдня перад фінальным рэндэрам! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Пацверджана",
      estimated: "Прыблізна",
      unsupported: "Не падтрымліваецца",
    },
    severity: {
      critical: "Крытычна (блакуе публікацыю)",
      warning: "Папярэджанне (можна адхіліць)",
      informational: "Інфармацыйнае",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Гарызантальны кінематаграфічны пачатак КуроТюба",
    clip_synth_session: "Сінт- і жывая студыная аўдыясесія",
    clip_elephants_reel: "Меха-анімацыя і 3D-рэндэр-шпуля",
    clip_sakura_concert: "Асноўны момант начной фестывальнай вечарыны Куро Мацуры",
    clip_glacier_expedition: "Акіянскі і арктычны палярны дакументальны фільм",
    clip_vertical_short: "Вертыкальны кліп шортсаў КуроТюба",
    clip_moon_tycho: "HD-таймлапс месяцавага кратэра Тыхо",
    clip_fractal_cube: "60FPS-сімуляцыя фрактальнага куба на шэйдарах",
    clip_ocean_splash: "120FPS запаволены рух акіянскіх хваль",
    clip_short_cosplay: "Тызер касцюма персанажа КуроТюба",
    clip_bbb_nest: "Класічная ранішняя анімацыйная сцэна",
    clip_kangaroo_wild: "Аўстралійская дзікая прырода і прыродны кліп",
  },
  studioPostingPicks: {
    pick_1: "Фестываль Куро Мацуры",
    pick_2: "Анімацыйны кліп студыі",
    pick_3: "У цэнтры ўвагі кароткі кліп з сакурай",
  },
  studioShortsMode: {
    audioSakuraBeat: "Лоу-фай «Хваля сакуры»",
    backdrops: {
      none: "Без фону",
      stage_sakura: "Фестывальная сцэна",
      stage_glacier: "Паўночны ледавік",
      stage_aurora: "Паўночнае ззянне",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Бясконцая буферызацыя",
    playback_stuttering: "Заіканне прайгравання",
    page_hijacking: "Перахоп старонкі",
    progress_not_working: "Паласа прагрэсу не працуе",
    black_screen: "Чорны экран",
    av_out_of_sync: "Аўдыё/відэа не сінхранізаваныя",
    danmu_not_displayed: "Данмаку не паказваецца",
    poor_quality: "Дрэнная якасць відэа",
  },
  reportReasons: {
    spam: "Спам або ўводзячы ў зман кантэнт",
    copyright: "Парушэнне аўтарскіх правоў / паўторная загрузка",
    harassment: "Мова нянавісці або харасмент",
    inappropriate: "Кантэнт для дарослых / відавочнае гвалт",
    other: "Іншае",
  },
  timelineReactions: {
    hype: "Азарт",
    funny: "Смешна",
    amazed: "Здзіўлена",
    moved: "Кранула",
    love: "Любоў",
    awesome: "Цудоўна",
  },
  channelTabs: {
    home: "Галоўная",
    video: "Відэа",
    short: "Шортсы",
    live: "У эфіры",
    playlist: "Плэйлісты",
    posts: "Посты",
  },
  downloadFilterTabs: {
    all: "Усе",
    anime: "Анімэ",
    original: "Арыгіналы",
    mv: "MV і музыка",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Данмаку",
      Subtitle: "Субтытры",
      "60FPS": "60FPS",
      Download: "Спампаваць",
      PiP: "PiP",
      Account: "Уліковы запіс",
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
    recommended: "Рэкамендаванае",
    popular: "Папулярнае",
    latest: "Апошняе",
    following: "Падпіскі",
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
    all: "Усе",
    comments: "Каментары",
    mentions: "Згадкі",
    subscriptions: "Падпіскі",
  },
  rewardsTabs: {
    overview: "Адзнака",
    missions: "Місіі",
    badges: "Значкі",
  },
  seriesWatchlistLabels: {
    watching: "Гляджу",
    plan_to_watch: "Планую глядзець",
    completed: "Завершана",
    dropped: "Кінута",
  },
  settingsRootSections: {
    account: "Уліковы запіс і дабрабыт",
    alerts: "Апавяшчэнні і паведамленні",
    preferences: "Перавагі і прайграванне",
    support: "Падтрымка і палітыкі",
  },
  shopPage: {
    categories: {
      all: "Усе",
      mascot_outfit: "Уборы",
      avatar_frame: "Рамкі",
      profile_theme: "Тэмы",
      danmaku_style: "Данмаку",
      sticker_pack: "Стыкеры",
      consumable: "Карысныя прадметы",
    },
    sortOptions: {
      featured: "Рэкамендаваныя",
      price_asc: "Нізкая цана",
      price_desc: "Высокая цана",
      rarity: "Топ рэдкасць",
    },
    mascotExpressions: {
      happy: "Шчаслівы",
      excited: "Узбуджаны",
      angry: "Злы",
      sad: "Сумны",
      love: "Любоў",
      winking: "Падміргванне",
      surprised: "Шакаваны",
      scared: "Напалоханы",
      sleeping: "Сонны",
      "thumbs-up": "Nice",
      costume: "Па змаўчанні",
    },
    frameBackdrops: {
      void: "Цёмны",
      ocean: "Акіян",
      sakura: "Сакура",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Заіканне / буферызацыя відэа",
    audioSync: "Аўдыё не сінхранізавана",
    blurry: "Размытая якасць відэа",
    subtitles: "Несупадаючыя субтытры",
    buttons: "Кнопкі не рэагуюць",
    layout: "Праблема макета экрана",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Загружана: Big Buck Bunny 4K 60fps — анімацыйны фільм Blender з адкрытым зыходнікам.",
      timeAgo: "16 гадзін таму",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Загружана: Тэст хуткага руху 240 FPS і эталон натыўнага 120 FPS.",
      timeAgo: "5 гадзін таму",
    },
    n3: {
      author: "For You",
      title: "Для вас",
      message: "Таймлапс паўночнага ззяння — паўночнае ззянне, зялёнае неба 1080p",
      timeAgo: "35 хв таму",
    },
    n4: {
      author: "For You",
      title: "Для вас",
      message: "Hyperbubble — сінтэзатар на Каляды [Афіцыйны MV HD]",
      timeAgo: "7 гадзін таму",
    },
    n5: {
      author: "Вы атрымалі 6 лайкаў",
      title: "Вы атрымалі 6 лайкаў",
      message: "\"Дэталь анімацыі 60 FPS супер выразная!\" на Big Buck Bunny 4K",
      timeAgo: "2 гадзіны таму",
    },
    n6: {
      author: "Сістэма КуроТюба",
      title: "Абнаўленне КуроТюба v1.1.7",
      message: "Каталог відэа 4K і 240 FPS і падтрымка некалькіх вокнаў цяпер актыўныя!",
      timeAgo: "4 гадзіны таму",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Адказала на ваш каментар: \"Цалкам згодна, вясенняя лясная сцэна цудоўная!\"",
      timeAgo: "1 дзень таму",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Згадала вас у каментары: \"@takokuro паглядзіце гэтую дэманстрацыю 240 FPS\"",
      timeAgo: "2 дні таму",
    },
    welcome: {
      senderName: "Сістэма КуроТюба",
      title: "Сардэчна запрашаем у КуроТюб!",
      message: "Ваш уліковы запіс аўтара гатовы. Даследуйце функцыі профілю, аналітыку і загружайце свае найлепшыя працы.",
    },
  },
  simulatedNotifications: {
    justNow: "Толькі што",
    uploadSintel: "Загружана: Агляд адкрытага фільма Sintel 1080p Blender!",
    mentionFractal: "Згадала вас у каментары: \"@takokuro паглядзіце гэты новы фрактал 4K 50fps!\"",
    premiereWildlife: "Пачалася прэм’ера 4K 60FPS: дакументальны фільм пра дзікую прыроду свету",
    likedSynth: "Спадабаўся ваш каментар: \"Аналагавыя сінт-гукі Hyperbubble цудоўныя\"",
  },
  relativeTime: {
    justNow: "Толькі што",
    yesterday: "Учора",
    lastWeek: "На мінулым тыдні",
    lastMonth: "У мінулым месяцы",
    today: "Сёння",
    secondsAgo: "{count}с таму",
    minutesAgo: "{count} хв таму",
    hoursAgo: "{count} гадзін таму",
    daysAgo: "{count} дзён таму",
    weeksAgo: "{count} тыдняў таму",
    monthsAgo: "{count} месяцаў таму",
    yearsAgo: "{count} гадоў таму",
  },
  notificationDigest: {
    forYou: "Для вас",
    receivedLikes: "Вы атрымалі {count} лайкаў",
    dailyDigest: "Штодзённы дайджэст",
    weeklyDigest: "Штотыднёвы дайджэст",
    digestSummary: "Зводка дайджэста",
    digestSuffix: "Дайджэст",
    digestCount: "{cadence} Дайджэст: {count} абнаўленняў",
    updatesFromChannels: "{count} абнаўленняў з {channels} каналаў ({cadence}).",
    noNewUpdates: "Няма новых абнаўленняў для дайджэста {cadence} ({period}).",
    uploadedPrefix: "Загружана: ",
    mentionedPrefix: "Згадалі вас у каментары: ",
    repliedPrefix: "Адказалі на ваш каментар: ",
    likedPrefix: "Спадабаўся ваш каментар: ",
    premierePrefix: "Пачалася прэм’ера 4K 60FPS: ",
    summaryUpdates: "У гэтай зводцы ў вас {count} абнаўленняў.",
  },
  eqPresets: {
    flat: "Плоскі",
    anime_ost: "Анімэ OST",
    anime_vocals: "Анімэ-вакал",
    voice: "Узмацненне голасу",
    bass_boost: "Узмацненне баса",
    concert: "Канцэрт",
    night: "Начны рэжым",
  },
  shortcutActions: {
    play_pause: "Прайграць / Паўза",
    seek_back: "Пераматаць назад",
    seek_forward: "Пераматаць наперад",
    mute: "Выключыць гук",
    fullscreen: "Поўны экран",
    theater: "Рэжым кінатэатра",
    captions: "Субтытры",
    danmaku: "Уключыць/выключыць данмаку",
    pip: "Малюнак у малюнку",
    volume_up: "Гучней",
    volume_down: "Цішэй",
    help: "Гарачыя клавішы",
  },
  helpCategories: {
    All: "Усе",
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
    adminBio: "Афіцыйны адміністратар платформы КуроТюб. Кантралюе бяспеку і стабільнасць супольнасці.",
    creatorBio: "Афіцыйны канал аўтара КуроТюба. Выпускае якасны кантэнт кожную суботу!",
    modBio: "Мадэратар супольнасці КуроТюба.",
    viewerBio: "Заўзяты фанат анімэ і верны глядач КуроТюба.",
  },
  demoSeed: {
    deletingProgress: "Выдаленне дэма-дакументаў у {collection}...",
    deletingMediaProgress: "Ачыстка медыяфайлаў у Storage /demo/...",
    deletingDone: "Гатова! Выдалена {deletedDocs} дакументаў і {deletedFiles} файлаў /demo/.",
    chapterIntro: "Адкрыццё і ўступ",
    chapterMain: "Асноўная сцэна",
    chapterOutro: "Падсумаванне і фінал",
    danmakuSmooth: "Натыўны стрым {quality} • {fps} FPS ідзе вельмі плыўна!",
    danmakuSync: "Аўдыё і візуал ідэальна сінхранізаваныя!",
    pinnedComment: "Афіцыйны адкрыта ліцэнзаваны стрым {quality} ({fps} FPS) — адразу гуляе плыўна!",
    demoGenerationAborted: "Генерацыя дэма-даных была адменена.",
    preparingUsers: "Падрыхтоўка дэма-ўліковага запісу гледача {index}/{total}: {name}",
    preparingChannels: "Падрыхтоўка дэма-канала {index}/{total}: {name}",
    preparingVideos: "Падрыхтоўка відэа {index}/{total}: {title}...",
    preparingShorts: "Падрыхтоўка шортса {index}/{total}: {title}...",
    preparingBanners: "Падрыхтоўка рэкамендаваных банераў і дэма-плэйліста...",
    fillDone: "Гатова! {videos} відэа 16:9 з адкрытым зыходнікам і {shorts} шортсаў гатовыя да прагляду.",
    playlistTitle: "Калекцыя відэа без аўтарскіх правоў: 4K 60fps, 240fps і анімацыя",
    playlistDesc: "Куратарскі плэйліст адкрытых фільмаў Blender 4K, эталонаў руху 240 FPS, MV з CC-BY і прыродных даследаванняў.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — адкрыты фільм CC-BY",
      b1Subtitle: "Глядзіце 3D-анімацыю Blender Foundation у Ultra HD 4K 60 FPS або эканомным 360p.",
      b2Title: "Музычная зона: сінт-MV Hyperbubble і выступы CC-BY",
      b2Subtitle: "Атрымлівайце асалоду ад афіцыйных музычных відэа на аналагавым сінтэзатары Creative Commons з выразным гукам.",
      b3Title: "Лабараторыя руху 240 FPS і сусветныя пейзажы 4K",
      b3Subtitle: "Праверце плэер натыўнымі стрымамі 240 FPS, фракталамі 4K 50 FPS і паўночным ззяннем у Full HD.",
    },
  },
  demoVtt: {
    welcome: "Сардэчна запрашаем у КуроТюб: {title}",
    opening: "Пачатковая паслядоўнасць з выразным візуальным кадрам і збалансаваным гукам.",
    mainScene: "Паказ асноўнай сцэны, дакладна сінхранізаванай з прайграваннем.",
    motionClarity: "Звярніце ўвагу на выразнасць руху, каляровую градацыю і плыўныя пераходы сцэн.",
    adaptivePlayback: "Адаптыўнае прайграванне трымае субтытры шчыльна прывязанымі да кожнай часавай пазнакі.",
    switchTracks: "Пераключайцеся паміж дэма-дарожкамі або AI-перакладамі ў любы час з меню субтытраў.",
    closing: "Набліжаемся да закрывальнага сегмента і асноўных момантаў.",
    thanks: "Дзякуй за прагляд {title} на КуроТюбе.",
  },
  stage11Seed: {
    serAzureSynopsis: "Экспедыцыя кіберпанк-акіянскага даследчыка праз затонулыя руіны вежаў, каб вярнуць страчаныя фрагменты сусветнай памяці.",
    serSakuraSynopsis: "Музычны анімэ-серыял пра дуэт электронных сінт-прадзюсараў, што змешваюць традыцыйныя мелодыі з сучаснымі бітамі.",
    ssnAzure1Synopsis: "Пачатак спуску ў першую бяздонную зону.",
    ssnAzure2Synopsis: "Сутыкненне ў ядры вежы на глыбіні 8000 метраў.",
    epAz101Title: "Брама блакітнага акіяна",
    epAz101Synopsis: "Куро адпячатвае першую акіянскую вежу і знаходзіць таямнічы вакальны сігнал.",
    epAz102Title: "Рэха ў шкляным калідоры",
    epAz102Synopsis: "Першая сустрэча з ахоўнікам падводнага калідора.",
    epAz201Title: "Абуджэнне неонавага рэактара",
    epAz201Synopsis: "Уваход у другі сезон з новай навігацыйнай сістэмай і падвойнымі выпрабаваннямі.",
    epSk101Title: "Першая нота ў Сібуе",
    epSk101Synopsis: "Дэбютны выступ на даху на змярканні.",
    relAzEp3Title: "Сімфонія глыбокай плыні",
    relSkEp2Title: "Рэзананс вясенняй ночы",
    relAzEp4Title: "Святло ў канцы жолаба",
    reqJaNote: "Патрэбны поўныя японскія субтытры з часам дыялогу адкрыцця.",
    reqIdNote: "Дубляж на інданезійскай мове для апавядання лора эпізода 2.",
    ievDecisionTitle: "Скрыжаванне блакітнай вежы",
    ievDecisionPrompt: "Выберыце маршрут нырання для наступнай сцэны:",
    ievChoiceCorridor: "Увайсці ў шкляны калідор (0:14)",
    ievChoiceReactor: "Нырнуць у неонавы рэактар (0:02)",
    ievQuizTitle: "Віктарына акіянскага лора",
    ievQuizPrompt: "Якая галоўная крыніца энергіі ўнутры глыбокай блакітнай вежы?",
    ievQuizExplanation: "Блакітнае рэзананснае ядро падтрымлівае стабільнасць глыбакаводнага ціску.",
    ievQuizChoiceA: "Блакітнае рэзананснае ядро",
    ievQuizChoiceB: "Чырвоны вулканічны крышталь",
    ievQuizChoiceC: "Паўднёвая воблачная турбіна",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "За кулісамі эпізода 02 \"Зорнае падарожжа\": афарбоўка захаднага неба і неонавае свячэнне асвятлення цяпер увайшлі ў фінальны кампазітынг. Дзякуй усім за цярпенне!",
      createdAt: "2г таму",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Градыенты асвятлення выглядаюць такімі жывымі! Не магу дачакацца выпуску.",
          time: "1г таму",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Ці будзе разбор за кулісамі ад каманды кампазітынгу таксама?",
          time: "42хв таму",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Дапамажыце выбраць спецыяльны выпуск канца месяца на КуроТюбе! Варыянт-пераможца адразу пойдзе ў вытворчасць са студынай камандай на наступным тыдні.",
      createdAt: "1д таму",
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
          text: "Прагаласаваў за акустычны рэмікс MV! Слухаў арыгінал на паўторы.",
          time: "18г таму",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Архіў фонавага саўндтрэка і адкрывальнай тэмы для \"Неа-Токіа мара\" цяпер даступны ў якасці майстар-аўдыя проста ў плэйлістах канала.",
      createdAt: "4д таму",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Бас-мастэрынг і атмасферныя пады гучаць крышталёва чыста ў навушніках.",
          time: "3д таму",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Прайшлі 1000 падпісчыкаў разам з супольнасцю! Кожны каментар, водгук і праява падтрымкі падсілкоўваюць нашу адданасць якасці незалежнай анімацыі.",
      createdAt: "1т таму",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Віншуем з вяхой! Працягвайце тварыць для супольнасці анімацыі.",
          time: "5д таму",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Мы рыхтуем новую шматмоўную падтрымку субтытраў для нашага класічнага архіва эпізодаў. Пакідайце ніжэй любыя моўныя запыты або выпраўленні гласарыя, якія хочаце дадаць.",
      createdAt: "2т таму",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Двухлінейныя субтытры на інданезійскай і японскай мовах былі б вельмі карысныя для вучобы!",
          time: "1т таму",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Нядзеля", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Нд", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Студзень",
      "Люты",
      "Сакавік",
      "Красавік",
      "Май",
      "Чэрвень",
      "Ліпень",
      "Жнівень",
      "Верасень",
      "Кастрычнік",
      "Лістапад",
      "Снежань",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Эхэхэхэ~ шчокача! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Куро любіць цябе! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Дзякуй, што пагладзіў мяне! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Шчаслівы! (≧▽≦)♡",
      sad: "Сумны... (╥﹏╥)",
      scared: "Напалоханы! (⊙д⊙)",
      angry: "Завадны! (ง •̀_•́)ง",
      jealous: "Раўнівы! (¬_¬')",
      love: "Поўны любові! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Супер узбуджаны! ヽ(>∀<☆)ノ",
      winking: "Падміргвае! (｡•̀ᴗ-)✧",
      thinking: "Разважае пра анімэ... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Без эфекту", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Сардэчна запрашаем, {username}",
  videosAvailable: "{count} відэа даступна",
  downloadedFile: "Спампавана {fileName}",
  externalLinkWarning: "Вы пакідаеце {brand} на старонні сайт. Пераканайцеся, што давяраеце гэтаму дамену, перш чым уводзіць асабістую інфармацыю або паролі.",
  channelNoVideosInCategory: "У катэгорыі \"{category}\" відэа не знойдзена.",
  memoriesWatchedYearsAgoOne: "{channelName} • Глядзелі {yearsAgo} год таму",
  memoriesWatchedYearsAgoOther: "{channelName} • Глядзелі {yearsAgo} гадоў таму",
  memoriesYearsAgoGroupOne: "{yearsAgo} год таму ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} гадоў таму ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} год таму • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} гадоў таму • {year}",
  memoriesItemCountOne: "{count} успамін",
  memoriesItemCountOther: "{count} успамінаў",
  wantTo: "Хочаце {resolvedAction}?",
  stepOf3AccountPersonalization: "Крок {step} з 3: персаналізацыя ўліковага запісу",
  copiedToClipboard: "{label} скапіявана ў буфер абмену",
  views: "{formattedViews} праглядаў",
  followers: "{formattedSubs} падпісчыкаў",
  posts: "Посты {channelTitle}",
  postsBy: "Посты {channelTitle}",
  voted: "Прагаласавана: {label}",
  inviteCodeCopied: "Код запрашэння {inviteCode} скапіяваны!",
  approved: "{displayName} зацверджаны.",
  roleChangedTo: "Роля зменена на {nextRole}.",
  feedUrlCopied: "URL стужкі {format} скапіяваны",
  xmlFileDownloaded: "XML-файл {format} спампаваны",
  subscribeRssOrAtomFor: "Падпісацца на RSS або Atom для {targetTitle}",
  rssAtomFeed: "Стужка RSS і Atom {targetTitle}",
  totalPublicItems: "Усяго публічных элементаў: {totalItems}",
  xmlPreview: "Папярэдні прагляд XML ({format})",
  downloadXml: "Спампаваць .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Імпарт OPML: +{subscribedCount} падпісана, {duplicateCount} дублікатаў, {failedCount} не ўдалося",
  xxeAntiSsrfValidationActiveMax: "Праверка XXE і анты-SSRF актыўная • Максімум {value1} контураў на імпарт",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} дадатковых контураў перавысілі ліміт {maxLimit} і былі прапушчаны.",
  confirmImportChannels: "Пацвердзіць імпарт ({readyCount} каналаў)",
  importResultSucceededDuplicateFailed: "Вынік імпарту: {subscribedCount} паспяхова • {duplicateCount} дублікатаў • {failedCount} не ўдалося",
  retryFailedItems: "Паўтарыць {retryableFailedItemsCount} элементаў, што не ўдаліся",
  guides: "{helpTopicsCount} дапаможнікаў",
  searchFromHelpGuidesEG: "Шукаць сярод {helpTopicsCount} дапаможных дапаможнікаў (напр. 4K, субтытры, уліковы запіс, спампоўка)...",
  tryChangingYourSearchKeywordOr: "Паспрабуйце змяніць ключавое слова пошуку або выбраць іншую катэгорыю з {helpTopicsCount} даступных тэм.",
  showAll: "Паказаць усе ({helpTopicsCount})",
  steps: "{stepsCount} крокаў",
  loadMoreRemaining: "Загрузіць яшчэ ({visibleCount} засталося)",
  kidsProfileCreated: "Дзіцячы профіль \"{kidsName}\" створаны!",
  uploading: "Загрузка {bannerProgress}%",
  links: "{linksCount} спасылак",
  swappedWith: "Памяняна \"{keyName}\" з \"{conflictLabel}\".",
  shortcutUpdatedTo: "Спалучэнне абноўлена да \"{keyName}\"",
  lowContrast1451: "Нізкі кантраст ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Ацэнка бяспекі: {score}/100",
  activeSessions: "Актыўныя сесіі ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Вы зможаце змяніць нікнейм зноў праз {cooldownDaysLeft} дзён.",
  cooldownNoteD: "Нататка пра астуджэнне: {cooldownDaysLeft}д",
  saveDateOfBirthAs: "Захаваць дату нараджэння як \"{value1}\"?",
  avgMinDaily: "У сярэднім {avgMinutes} хв штодня",
  everyMin: "Кожныя {breakIntervalMinutes} хв",
  getAllYourNotificationsAsA: "Атрымлівайце ўсе апавяшчэнні штодзённым дайджэстам у {value1}. Націсніце, каб наладзіць час дастаўкі.",
  silenceNotificationsDuringTapToCustomize: "Выключыць апавяшчэнні на {value1} – {value2}. Націсніце, каб наладзіць час.",
  currentBrowserPermission: "Бягучы дазвол браўзера: {notifPerm}",
  browserNotificationPermission: "Дазвол апавяшчэнняў браўзера: {res}",
  cleared: "Ачышчана {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Гэта ачышчае часовыя мініяцюры, кэш пошуку і кэшы часу выканання (~{value1}). Вашы захаваныя афлайн-спампоўкі і ўваход у ўліковы запіс застануцца некранутымі.",
  effectiveCapP: "Эфектыўны ліміт: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Выдаліць {count} спампаваных відэа ({value2}) з гэтай прылады? Анлайн-закладкі і плэйлісты застануцца некранутымі.",
  feedbackReceivedRefThankYouFor: "Водгук атрыманы (Спасылка: {feedbackSubmittedRef}). Дзякуй, што дапамагаеце палепшыць КуроТюб!",
  updated: "Абноўлена {name}",
  muted: "{authorName} заглушаны.",
  blocked: "{authorName} заблакаваны.",
  postIn: "Пост у {circleName}",
  imageAttachments9: "Укладанні малюнкаў ({totalImages}/9)",
  pollOptions5: "Варыянты апытання ({pollOptionsCount}/5)",
  option: "Варыянт {value1}",
  attachScene: "Далучыць сцэну {value1}",
  scene: "Сцэна {value1}",
  startAt: "Пачаць з {formattedTs}",
  experimentStatusUpdated: "Статус эксперымента абноўлены ({action}).",
  passedWithNoCriticalIssuesWarning: "Пройдзена без крытычных праблем ({warning} папярэджанняў)",
  aspectResolutionContrastHeuristicsOverlapCps: "Эўрыстыка суадносін/разрознення/кантрасту + перакрыццё і ліміт {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Унёсак \"{label}\" зацверджаны і дададзены як афіцыйная дарожка! (+50 EXP за {contributorName})",
  xRayCardApprovedPublished: "Картка X-Ray \"{title}\" зацверджана і апублікавана.",
  editDetails: "Рэдагаваць звесткі {title}",
  play: "Гуляць {title}",
  searchLanguagesEnglishIndonesian: "Шукаць на {WORLD_LANGUAGESCount}+ мовах (англійская, інданезійская, 日本語, العربية...)",
  close: "Закрыць {title}",
  videos: "{value1} відэа",
  originalVideoLanguageLanguages: "Мова арыгінальнага відэа ({WORLD_LANGUAGESCount}+ моў)",
  lyrics: "Тэкст ({value1})",
  dubbing: "Дубляж {value1}",
  version: "Версія {value1}",
  supports1UpToGlobalLanguages: "Падтрымлівае >1 да {WORLD_LANGUAGESCount}+ глабальных моў",
  lyrics_2: "Тэкст ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ моў",
  captionValidationCuesMaxChSec: "Праверка субтытраў: {cuesCount} рэплік • Максімум {maxCps} сімв/сек",
  orAutoGenerateAiSubtitlesIn: "Або аўтаматычна генераваць AI-субтытры на любой з {WORLD_LANGUAGESCount}+ моў:",
  generateAiSubtitles: "Генераваць AI-субтытры ({value1})",
  lines: "{linesCount} радкоў",
  previewS: "Папярэдні прагляд @ {value1}с",
  tipUploadRepeatedlyToAddUp: "Парада: загружайце паўторна, каб дадаць да {WORLD_LANGUAGESCount}+ моў, або выберыце некалькі файлаў адразу (суфіксы, як ",
  tipAddVideoVersionsInUp: "Парада: дадавайце версіі відэа на да {WORLD_LANGUAGESCount}+ моў або загружайце некалькі файлаў адразу.",
  attachedTracks: "Прымацаваныя дарожкі ({tracksCount})",
  deleteTrack: "Выдаліць дарожку {label}",
  uploadThumbnailsForUpToViewer: "Загружайце мініяцюры для да {WORLD_LANGUAGESCount}+ моў гледачоў (неабавязкова)",
  uploadYourOwnCustomThumbnailImages: "Загружайце ўласныя карыстальніцкія выявы мініяцюр на мову (да {WORLD_LANGUAGESCount}+ глабальных моў). Мініяцюры ў стужцы і плэеры аўтаматычна адпавядаюць мове прыкладання або прылады гледача.",
  addLanguageThumbnailAttached: "Дадаць моўную мініяцюру ({entriesCount} прымацавана)",
  replaceThumbnailImage: "Замяніць выяву мініяцюры ({selectedLang})",
  thumbnailTranslations: "Пераклады мініяцюр ({entriesCount})",
  replaceImage: "Замяніць выяву {langCode}",
  deleteThumbnailTranslation: "Выдаліць пераклад мініяцюры {langCode}",
  noActiveWebhookIsSubscribedTo: "Няма актыўнага вэбхука, падпісанага на {eventType}.",
  webhookSDelivered: "Дастаўлена {delivered} вэбхукаў.",
  uploading_2: "Загрузка {value1}%...",
  isLiveNow: "{hostName} цяпер у эфіры!",
  visibilityUpdatedForVideos: "Бачнасць абноўлена для {selectedIdsCount} відэа",
  zoneUpdatedForVideos: "Зона абноўлена для {selectedIdsCount} відэа",
  videosDeleted: "Выдалена {selectedIdsCount} відэа",
  select: "Выбраць {title}",
  deleteText: "Выдаліць {title}",
  commentsOnYourVideos: "Каментары да вашых відэа ({commentsCount})",
  danmakuOnYourVideos: "Данмаку да вашых відэа ({danmakuListCount})",
  yourPlaylists: "Вашы плэйлісты ({playlistsCount})",
  deletePlaylist: "Выдаліць плэйліст {title}",
  communityPosts: "Пасты супольнасці ({postsCount})",
  seriesCreated: "Серыял \"{title}\" створаны!",
  seasonAdded: "Сезон {nextNum} дададзены!",
  seasonTitle: "Назва сезона {value1}",
  remixFrom: "Рэмікс з {value1}{title}{value3}",
  audioSpeedX: "Аўдыё: {selectedAudioTitle} ({artist}) • Хуткасць {speedMultiplier}x",
  remixOf: "Рэмікс на {title}",
  shortsDurationSeconds15To180: "Працягласць шортса {durationLimitSec} секунд (ад 15 да 180 секунд)",
  uploadIsReadyToEditDetails: "Загрузка \"{title}\" гатовая да рэдагавання дэталяў",
  uploadSPausedTapResumeTo: "Прыпынена загрузак: {interruptedCount}. Націсніце «Працягнуць», каб працягнуць захаваныя фрагменты.",
  languageThumbnailReadyToSave: "Моўная мініяцюра ({langCode}) гатовая да захавання",
  languageThumbnailsReadyToSave: "Гатова да захавання моўных мініяцюр: {addedCount}",
  thumbnailTranslationRemoved: "Пераклад мініяцюры ({langCode}) выдалены",
  playlistCreated: "Плэйліст \"{title}\" створаны",
  trackAdded: "Дарожка {type} \"{label}\" дададзена",
  lyricsTrackSaved: "Дарожка тэксту \"{label}\" захавана!",
  audioDescription: "Аўдыёапісанне {langDisplay}",
  signLanguage: "Жэставая мова {langDisplay}",
  multiLanguageTracksAdded: "Дададзена шматмоўных дарожак {type}: {createdListCount}",
  aiSubtitlesGenerated: "AI-субтытры ({label}) створаны",
  more: "{value1} (+ яшчэ {value2})",
  tags: "Тэгі ({parsedTagCount})",
  mentioning: "Згадванне {value1}",
  sponsoredBy: "Спонсар: {paidPromotionBrand}",
  multiLanguage: "Шматмоўны ({WORLD_LANGUAGESCount}+)",
  subtitles: "Субтытры: {subtitleTracksListCount} ({value2})",
  tracks: "Дарожкі: {audioTracksListCount} ({value2})",
  videos_2: "Відэа: {videoTracksListCount} ({value2})",
  languages_2: "Мовы: {localizedLangCodesCount} ({value2})",
  chapters: "Раздзелаў: {chaptersCount} • {title}",
  cardsEndScreens: "Картак: {videoCardsCount} • Канцавых экранаў: {endScreensCount}",
  criticalIssuesBlockingPublish: "Крытычных праблем, якія блакуюць публікацыю: {criticalCount}",
  warnings: "Папярэджанняў: {warningCount} {value2}",
  cardPublishedToXRay: "Картка \"{title}\" апублікавана ў X-Ray!",
  endSecondsMaxS: "Канец (секунды, макс. {value1} с)",
  activeChapters: "Актыўныя раздзелы ({mergedChaptersCount})",
  communitySuggestions: "Прапановы супольнасці ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Плэйліст \"{title}\" створаны, відэа захавана!",
  scanWithAPhoneCameraTo: "Адскануйце камерай тэлефона, каб адкрыць відэа адразу{value1}.",
  sendReaction: "Адправіць рэакцыю {label}",
  capacityParticipantsMinToTalk: "Месцаў: {previewCount}/{VOICE_ROOM_MAX_PEERS} удзельнікаў (мін. {VOICE_ROOM_MIN_PEERS} для размовы)",
  microphone: "Мікрафон {value1}",
  waitingForOtherParticipantsToJoin: "Чакаем іншых удзельнікаў (мін. {VOICE_ROOM_MIN_PEERS} удзельнікаў для актыўнага званка).",
  doneDemoVideosShortsCreated: "Гатова! Створана дэма-відэа: {createdVideos} і шортсаў: {createdShorts}.",
  demoDocsFilesDeleted: "Выдалена дэма-дакументаў: {deletedDocs} і файлаў: {deletedFiles}.",
  feedbackStatusUpdatedTo: "Статус водгуку абноўлены да \"{nextStatus}\".",
  videoPublished: "Відэа \"{title}\" апублікавана!",
  olderDemoVideosDetectedPress: "Выяўлена старых дэма-відэа: {demoStatus}. Націсніце ",
  filterShopItems: "Фільтраваць тавары крамы ({gShopItemsCount})...",
  unfollowed: "Адпісаліся ад {channelTitleText}",
  following: "Падпісаны на {channelTitleText}",
  playing: "Прайграецца: {title}",
  playingShort: "Прайграецца шортс: {title}",
  videoDownloadedPToOfflineLibrary: "Відэа спампавана ({effectivePx}p) у афлайн-бібліятэку!",
  membersOwner: "Удзельнікаў: {membersCount} • #{topicTag} • Уладальнік: {ownerName}",
  shareAPostIn: "Падзяліцца пастом у {name}...",
  writeAMessageSlowModeS: "Напісаць паведамленне (павольны рэжым {slowModeSec} с)...",
  roomCreated: "Пакой #{name} створаны!",
  circleCreated: "Круг \"{name}\" створаны!",
  membersPosts: "Удзельнікаў: {membersCount} • Пастоў: {postsCount} • #{topicTag}",
  likeClip: "Падабаецца кліп {title}",
  shareClip: "Падзяліцца кліпам {title}",
  deleteClip: "Выдаліць кліп {title}",
  removedFromOfflineStorage: "\"{title}\" выдалена з афлайн-сховішча",
  playingAllOfflineVideosVideos: "Прайграюцца ўсе афлайн-відэа (відэа: {filteredVideosCount})",
  offlineSuggestionsMatchingYourQualityPreference: "Афлайн-прапановы паводле вашай якасці ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Усе афлайн-відэа ({videosCount}, {totalUsedFormatted}) будуць выдалены з лакальнага сховішча на гэтай прыладзе.",
  noTopicsMatchedTryAnotherKeyword: "Па запыце \"{searchQuery}\" тэм не знойдзена. Паспрабуйце іншае ключавое слова, праглядзіце ўсе даведнікі або скарыстайцеся формай звароту ніжэй.",
  browseAllTopics: "Праглядзець усе тэмы ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Праглядзець усе даведнікі Чорнай Трубы ({helpTopicsCount})",
  exploreFullscreenDirectoryWithCategoryFilters: "Даследуйце поўнаэкранны каталог з фільтрамі па {helpCategoriesCount} катэгорыях і імгненным пошукам",
  reportSavedRefThankYou: "Скарга захавана (Ref: {submittedTicketRef}). Дзякуй!",
  guideSteps: "Крокаў у даведніку: {stepsCount}",
  step: "Крок {step}: {title}",
  relatedTopicsIn: "Звязаныя тэмы ў {value1}",
  noNonDemoActivityHistoryYet: "У {year} пакуль няма гісторыі недэма-актыўнасці. Глядзіце арыгінальныя загружаныя відэа, стварайце кліпы або захоўвайце нататкі, каб аўтаматычна запоўніць ваш KuroWrapped.",
  versionUpdated: "Версія {value1} · Абноўлена {value2}",
  memoriesFromPastYearS: "Успамінаў: {totalItems} за апошні(-я) {groupsCount} год(аў)",
  noMemoriesForYet: "Успамінаў за {monthDayLabel} пакуль няма",
  noMemoriesInThisCategoryFor: "У гэтай катэгорыі за {monthDayLabel} успамінаў няма.",
  memoryCardPreview: "Папярэдні прагляд карткі ўспамінаў {year}",
  blocked_2: "{name} заблакаваны.",
  notificationsFromMuted: "Апавяшчэнні ад \"{author}\" адключаны",
  channelRuleForUpdated: "Правіла канала для {author} абноўлена.",
  noNotificationsFoundFor: "Апавяшчэнняў па запыце \"{searchKeyword}\" не знойдзена.",
  muteNotifications: "Адключыць апавяшчэнні {author}",
  hiddenVideos: "Схаваныя відэа ({vaultVideoIdsCount})",
  hiddenPlaylists: "Схаваныя плэйлісты ({vaultPlaylistIdsCount})",
  backTo: "Назад да {backLabel}",
  duetFrom: "Дуэт ад {originalChannelName}",
  comments: "Каментары ({commentsCount})",
  maximumSourceResolution: "Максімальнае зыходнае разрозненне ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Выбраць відэа для {label}",
  pause: "Паўза {label}",
  unmute: "Уключыць гук {label}",
  speed: "Хуткасць {label}",
  mascotAnimation: "Анімацыя талісмана {value1}",
  expressionSelected: "Выраз абраны: {expr}",
  postsDiscussingThisTopic: "Пастоў, якія абмяркоўваюць гэтую тэму: {postsCount}",
  noPostsYetFor: "Пастоў для #{cleanTag} пакуль няма",
  beTheFirstToStartA: "Будзьце першым, хто пачне абмеркаванне з #{cleanTag}.",
  limitM: "Ліміт {dailyLimitMinutes} хв",
  dailyLimitOfMinutesReachedToday: "Сёння дасягнуты дзённы ліміт {dailyLimitMinutes} хвілін. Падумайце пра кароткі перапынак.",
  gentleReminderAfterExceedingDailyDuration: "Мяккае напамінанне пасля перавышэння дзённай працягласці ({dailyLimitMinutes} хв)",
  kuroBreakReminderMin: "Напамінанне пра перапынак Чорнага ({breakIntervalMinutes} хв)",
  switchedTo: "Пераключана на @{username} ({role})",
  role: "Роля @{username} -> {newRole}",
  deleteDocument: "Выдаліць дакумент {path}?",
  collectionIsEmpty: "Калекцыя \"{activeCollection}\" пустая.",
  inbox: "Уваходныя ({emailsCount})",
  invalidTimestampOnLine: "Няправільная пазнака часу ў радку \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "Радкоў, якія перавышаюць парог хуткасці чытання {maxCpsThreshold} знакаў/с (макс. {maxCps} знакаў/с): {fastCuesCount}.",
  aRequestForThisVideoAlready: "Запыт {type} ({cleanLang}) на гэта відэа ўжо ёсць на дошцы.",
  thisRequestIsCurrentlyBeingWorked: "Над гэтым запытам зараз працуе {value1}.",
  requestTimedOutAfterMs: "Час чакання запыту скончыўся праз {timeoutMs} мс",
  attemptLimitReachedDeliveryMovedTo: "Ліміт спроб ({maxAttempts}/{maxAttempts2}) дасягнуты — дастаўка пераведзена ў статус Dead Letter.",
  requiresAtLeastLevelToUnlock: "Патрабуецца мінімум узровень {minLevel}, каб разблакаваць гэты прадмет.",
  accountTemporarilyLockedDueToToo: "Уліковы запіс часова заблакаваны з-за занадта вялікай колькасці няўдалых спроб. Паспрабуйце зноў праз {remainingMinutes} хвілін.",
  tooManyFailedAttemptsAccountLocked: "Занадта шмат няўдалых спроб. Уліковы запіс заблакаваны на {LOCKOUT_MINUTES} хвілін.",
  incorrectPasswordRemainingAttempts: "Няправільны пароль. Засталося спроб: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Імя карыстальніка @{username} ўжо занята. Выберыце іншае імя карыстальніка.",
  emailIsAlreadyRegisteredPleaseSign: "Электронная пошта {email} ужо зарэгістравана. Увайдзіце або выкарыстайце іншую пошту.",
  usernameIsAlreadyTaken: "Імя карыстальніка @{cleanUsername} ўжо занята.",
  securityPolicyAccessDeniedOn: "[Палітыка бяспекі] Доступ забаронены на {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Памер дакумента ({value1} КБ) перавышае ліміт {maxDocumentSizeKb} КБ",
  roleDoesNotHavePermissionFor: "Роля '{currentRole}' не мае дазволу на дзеянне '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Праверка TOTP часова заблакавана ({mins} хв). Скарыстайцеся Passkey або кодам аднаўлення.",
  kurotubeReleaseScheduleForEpisode: "Расклад выхаду Чорнай Трубы для серыяла {seriesTitle}, эпізод {episodeNumber}",
  repostedSPost: "Рэпост паста @{authorName}",
  officialCommunityForFans: "Афіцыйная супольнасць для фанатаў {cleanName}.",
  youAreMutedInThisCircle: "Вы адключаны ў гэтым Кругу (засталося {mins} хв).",
  messageContainsABlockedWordIn: "Паведамленне змяшчае забароненае слова ў гэтым Кругу ({value1}).",
  slowModeEnabledSWaitS: "Павольны рэжым уключаны ({slowModeSec} с). Пачакайце яшчэ {waitSec} с.",
  yourAppealWasApproved: "Ваша апеляцыя ўхвалена ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Ваш уліковы запіс зараз прыпынены ({value1}). Падайце апеляцыю ва ўкладцы «Апеляцыі».",
  pleaseSelectAValidFile: "Выберыце правільны файл {value1}.",
  invalidTimezone: "Няправільны часавы пояс: {timezone}",
  uploadedBy: "{cleanTitle} — Загрузіў: {title}.",
  commentExceedsTheLevelCharacterLimit: "Каментар перавышае ліміт знакаў для ўзроўню {realLevel} ({cleanCount}/{maxChars} знакаў). Павялічце ўзровень EXP для больш доўгіх каментароў.",
  multiPartSeriesParts: "Шматчасткавы серыял (частак: {partDocsCount})",
  endTimeSExceedsVideoDuration: "Час заканчэння ({value1} с) перавышае працягласць відэа ({value2} с).",
  timeRangeOverlapsWithOtherCard: "Дыяпазон часу перасякаецца з іншай(-і) карткай(-амі): {overlappingCount} ({value2}).",
  viewAllDetails: "Паглядзець усе падрабязнасці: {totalCount}",
  playingAllVideos: "Прайграюцца ўсе (відэа: {displayedVideosCount})",
  videoDownloadedPToOfflineCollection: "Відэа спампавана ({effectivePx}p) у афлайн-калекцыю!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} г",
  mAgo: "{mins} хв таму",
  hAgo: "{hrs} г таму",
  dAgo: "{days} дн таму",
  wAgo: "{weeks} тыд таму",
  moAgo: "{months} мес таму",
  helloEveryoneWelcomeToTheOfficial: "Усім прывітанне! Сардэчна запрашаем у афіцыйную супольнасць {channelTitle}. Дзяліцеся тут ідэямі эпізодаў або любімымі тэмамі!",
  seekS: "Перамотка -/+ {doubleTapSeekSeconds} с",
  unlocked: "Разблакавана: {unlockedCount}/{achievementsCount}",
  all: "Усё ({achievementsCount})",
  unlocked_2: "Разблакавана ({unlockedCount})",
  unlockedOn: "Разблакавана {unlockedDateText}",
  pinToProfileShowcase3: "Замацаваць у вітрыне профілю ({showcasedIdsCount}/3)",
  day: "ДЗЕНЬ {day}",
  d: "Д{day}",
  claimDayReward: "Забраць узнагароду за дзень {activeDayNumber}",
  lvDanmaku: "Данмаку ўзр. {level}!",
  previewColor: "Папярэдні прагляд колеру {hex}",
  missions: "Місій: {filteredMissionsCount}",
  switchedTo_2: "Пераключана на {displayName}!",
  switchedToProfile: "Пераключана на профіль: {value1}",
  profilesInThisAccount: "Профілі ў гэтым уліковым запісе ({displayName})",
  kuroRecommends: "Чорны рэкамендуе: \"{title}\"!",
  kuroMood: "Настрой Чорнага: {next}",
  activeWatchSessionM: "Актыўная сесія прагляду: {value1} хв",
  pet: "Улюбёнец ({petCount})",
  levelExp: "Узровень {level} EXP",
  enterPinForToUnlock: "Увядзіце PIN для {displayName}, каб разблакаваць",
  sLoopReadyToSave: "Петля {durationSec} с ({extension}) гатовая да захавання!",
  sMax5s: "{loopDuration} с (макс. 5 с)",
  recordingLoop: "Запіс пятлі... {value1}%",
  recordSLoop: "Запісаць пятлю {loopDuration} с",
  save: "Захаваць {extension}",
  sClipIsReadyToShare: "Кліп {spanSec} с ({value2} - {value3}) гатовы да публікацыі!",
  imageAttached: "{extBadge} Выява прымацавана",
  revealAll: "Паказаць усё ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Запланаваныя капсулы часу ({timeCapsulesCount})",
  totalReplies: "Усяго адказаў: {totalReplyCount}",
  contributionSubmittedForCreatorReview: "Унёсак {trackType} ({language}) адпраўлены аўтару на праверку!",
  votedFor: "Прагаласавана за \"{title}\"",
  playReel: "Глядзець рылс ({playableClipsCount})",
  clipByLikes: "Кліп ад {creatorName} • Лайкаў: {value2}",
  step_2: "Крок {value1}",
  switchedToInstrumentalTrack: "Пераключана на інструментальную дарожку: {label}",
  totalEpisodes: "Усяго эпізодаў: {episodesCount}",
  bookmarkLabelAt: "Закладка з подпісам у {value1}",
  selectColor: "Выбраць колер {hex}",
  writeMarkdownNoteAtBoldCode: "Напісаць нататку Markdown у {value1}... (**тлусты**, `код`, - спіс)",
  qrCodeFor: "QR-код для {title}",
  by: "ад {creatorName}",
  showingInfoAt: "Паказ інфармацыі ў {value1}",
  infoCardsAcrossThisVideo: "Інфа-картак у гэтым відэа: {publishedCardsCount}",
  all_2: "Усё ({publishedCardsCount})",
  kFollowers: "Падпісчыкаў: {value1} тыс.",
  resume: "Працягнуць {resumeLabel}",
  watched: "Прагледжана {progressPct}%",
  importCompletePlaylistsChannels: "Імпарт завершаны: +{importedPlaylists} плэйлістаў, +{res} каналаў",
  playlistCreated_2: "Плэйліст \"{clean}\" створаны!",
  releases: "Рэлізаў: {dayItemsCount} • {value2}",
  noScheduledEpisodesFor: "Запланаваных эпізодаў для {value1} няма.",
  frameOwnedBonusCoins: " (Рамка набыта: +{value1} бонусных манет)",
  dayCheckInCoinsExp: "Адзнака за дзень {streakDays}! +{rewardCoins} манет, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Місія выканана! +{rewardCoins} манет і +{rewardExp} EXP",
  showcaseUpdated3: "Вітрына абноўлена ({nextCount}/3)",
  searchResults: "Вынікі пошуку: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "Знойдзена вынікаў: {totalCount} (у назве, апісанні, тэгах і назве канала)",
  rated10: "Ацэнка {score}/10!",
  watchEp: "Глядзець эп. {episodeNumber}",
  yourCurrentRating10: "Ваша бягучая ацэнка: {score}/10",
  purchasedWithVirtualCoins: "\"{name}\" набыта за віртуальныя манеты!",
  activated: "\"{itemTitle}\" актывавана!{bonusSuffix}",
  collectionItems: "Калекцыя: {size} / {all} прадметаў",
  streakShieldXArmed: "Шчыт серыі: {freezeReserveCount}x узброены",
  activeX: "Актыўны x{consumableQty}",
  armedX: "Узброены x{consumableQty}",
  buyMoreX: "Купіць яшчэ ({consumableQty}x)",
  loadMoreRemaining_2: "Загрузіць яшчэ (засталося {displayedItemsCount})",
  sentStickerX: "Адпраўлены стыкер \"{selectedLabel}\" ({value2}x)",
  ownedX: "Набыта: {itemQty}x",
  active: "Актыўны ({badgeTag})",
  useX: "Выкарыстаць ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Сёння вы глядзелі шортсы {value1} хвілін (ліміт: {tmSettings} хв).",
  mobileDataActiveCappedAtP: "Мабільныя даныя актыўныя · Абмежавана да {maxResolutionPx}p",
  intervalDEf: "Інтэрвал {value1} дн • EF {value2}",
  mViews: "Праглядаў: {val} млн",
  kViews: "Праглядаў: {val} тыс.",
  views_2: "Праглядаў: {n}",
  following_2: "Падпісаны на {title}!",
  unfollowed_2: "Адпісаліся ад {title}",
  manage: "Кіраваць {title}",
  dailyLimitOfMinReachedMin: "Дасягнуты дзённы ліміт {dailyLimitMinutes} хв ({todayMinutes} хв сёння). Падумайце пра кароткі перапынак.",
  playbackPreferencesRememberedFor: "Налады прайгравання запамятаны для {channelName}",
  remotePlaybackReadyTapBelowTo: "Дыстанцыйнае прайграванне гатова ({value1}). Націсніце ніжэй, каб выбраць мэтавы экран.",
  savedOffline: "Захавана афлайн ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "Схавана спойлер-данмаку: {hiddenDanmuCount} • Паказаць",
  fastReadCps: "Хуткае чытанне • {cueCps} зн/с",
  skipped: "Прапушчана {label}",
  resumedFrom: "Працягнута з {value1}",
  sleepTimerSetForMin: "Таймер сну ўсталяваны на {val} хв",
  kuroAudioFxProfileSavedWeb: "Аўдыё FX Чорнага: {preset} (профіль захаваны; Web Audio EQ актыўны на лакальных патоках)",
  kuroAudioFx: "Аўдыё FX Чорнага: {preset}",
  subtitles_2: "Субтытры: {value1}",
  aiSubtitles: "AI-субтытры: {code}",
  pathMap: "Карта шляху ({stepsCount})",
  sendDanmuAt: "Адправіць данмаку ў {value1}...",
  blocked_3: "{authorName} заблакаваны",
  muted_2: "{authorName} адключаны",
  clippedByFromOriginalVideo: "выразаў {creatorName} з арыгінальнага відэа",
  following_3: "Падпісаны на {title}",
  streamingOverCellularPEnableData: "Стрым праз сотавую сетку ({maxResolutionPx}p). Уключыце эканомію даных у наладах, каб зэканоміць мабільны трафік.",
  messagesHeldForModeratorReviewS10: "Паведамленняў, затрыманых на праверку мадэратарам: {heldPremiereChatsCount} (S10-01).",
  by_2: "ад {contributorName}",
  reportTrack: "Паскардзіцца на дарожку {label}",
  allZones: "Усе зоны ({ZONESCount})",
  topZone: "Топ-зона {nameEn}",
  zone: "Зона {nameEn}",
  seriesInZone: "Серыялы ў зоне {nameEn}",
  circlesInZone: "Кругі ў зоне {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Двухэтапная праверка пройдзена. З вяртаннем, {displayName}!",
  signedInWithGoogleAs: "Вы ўвайшлі праз Google як {displayName}!",
  welcomeBackToKurotube: "З вяртаннем у Чорную Трубу, {displayName}!",
  clipYouMadeFrom: "Кліп, які вы зрабілі з {videoTitle}",
  favoriteClipFrom: "Любімы кліп з {videoTitle}",
  badgeExp: "Значок +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Усяго ўспамінаў захавана ў Чорнай Трубе: {itemsCount}",
  invalidIanaTimeZoneValidExample: "Няправільны часавы пояс IANA: \"{nextTz}\". Правільны прыклад: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} ад {author}",
  noNewUpdatesForDigest: "Новых абнаўленняў для дайджэста {value1} ({periodKey}) няма.",
  updatesFromChannels: "Абнаўленняў: {entriesCount} з каналаў: {size} ({value3}).",
  digestUpdates: "Дайджэст {value1}: абнаўленняў {entriesCount}",
  dHM: "{days} дн {hours} г {mins} хв",
  hMS: "{hours} г {mins} хв {secs} с",
  mS: "{mins} хв {secs} с",
  mAgo_2: "{diffMin} хв таму",
  hAgo_2: "{diffHour} г таму",
  dAgo_2: "{diffDay} дн таму",
  wAgo_2: "{diffWeek} тыд таму",
  moAgo_2: "{diffMonth} мес таму",
  yAgo: "{diffYear} г таму",
  minsHrs: "{totalMinutes} хв ({totalHours} г)",
  daysVideos: "{activeDays} дзён • Відэа: {videosCount}",
  clipsNotes: "Кліпаў: {clipsCreatedCount} • Нататак: {notesSavedCount}",
  views_3: "Праглядаў: {views}",
  mSubscribers: "Падпісчыкаў: {val} млн",
  kSubscribers: "Падпісчыкаў: {val} тыс.",
  subscribers: "Падпісчыкаў: {count}",
  formatNotSupportedMedia: "Фармат \"{name}\" не падтрымліваецца. Выкарыстоўвайце MP4, WebM, MOV, MKV або M4V.",
  fileZeroBytesMedia: "Файл \"{name}\" мае 0 байт або пашкоджаны.",
  fileSizeExceedsLimitMedia: "Памер файла \"{name}\" ({size}) перавышае ліміт загрузкі {maxSize}.",
  fileAlreadyInQueueMedia: "Файл \"{name}\" такога ж памеру ўжо ёсць у чарзе.",
  etaSecondsLeft: "Засталося {secs} с",
  etaMinsSecs: "{mins} хв {secs} с",
  etaHoursMins: "{hours} г {mins} хв",
  studyVocabAlreadyExists: "\"{word}\" ужо існуе — нататкі і кантэкст абноўлены!",
  studyVocabSaved: "\"{word}\" захавана ў слоўнік і карткі!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "Чэмпіён №1",
    msg_12ZoneCategories: "12 катэгорый зон",
    adminDashboard: "Панэль адміністратара",
    adminPanel: "Панэль адміністратара",
    adminPanelUpload: "Панэль адміністратара і загрузка",
    allCircles: "Усе кругі →",
    allSeries: "Усе серыялы →",
    allZones: "Усе зоны",
    antiCheatVerifiedRespectsPrivacyOpt: "Праверка антычыта прайшла, налады прыватнасці ўлічваюцца.",
    backFromSearch: "Назад з пошуку",
    bedtimeMode: "Рэжым сну",
    bottomNavigationError: "Памылка ніжняй навігацыі",
    channelProfile: "Канал і профіль",
    closeIncognitoInfo: "Закрыць інфармацыю інкогніта",
    creatorStudio: "Студыя аўтара",
    creatorsLikes: "Аўтары (лайкі)",
    creatorsViews: "Аўтары (прагляды)",
    demoSeederModerationBanners: "Дэма-запаўняльнік, мадэрацыя і банеры",
    drawerMenuError: "Памылка бакавога меню",
    exitIncognitoMode: "Выйсці з рэжыму інкогніта",
    exitedIncognitoMode: "Выйшлі з рэжыму інкогніта",
    explore: "Даследаваць",
    explore12CuratedContentCategoriesTop: "Даследуйце 12 падабраных катэгорый кантэнту і топ-лідарборды.",
    failedToLoadPage: "Не ўдалося загрузіць старонку",
    gamificationOverlayError: "Памылка гейміфікацыйнага накладання",
    guest: "Госць",
    guestMode: "Гасцявы рэжым",
    headerError: "Памылка шапкі",
    incognito: "Інкогніта",
    incognitoModeActive: "Рэжым інкогніта актыўны",
    incognitoModeStatus: "Статус рэжыму інкогніта",
    introSplashError: "Памылка ўступнага экрана",
    kurotubeAnimeMusicCreativeVideo: "Чорная Труба — анімэ, музыка і творчае відэа",
    kurotubeHome: "Галоўная Чорнай Трубы",
    leaderboard: "Лідарборд",
    localDataEmailInspector: "Інспектар лакальных даных і пошты",
    mainNavigation: "Галоўная навігацыя",
    manageVideosBranding: "Кіраванне відэа і брэндам",
    memories: "Успаміны",
    messages: "Паведамленні",
    miniplayerError: "Памылка мініплэера",
    monthly: "Штомесяц",
    mostCommented: "Самыя каментаваныя",
    multiAccountKidsProfile: "Шмат акаўнтаў і дзіцячы профіль",
    myNotes: "Мае нататкі",
    navigationDrawer: "Бакавая панэль навігацыі",
    noVerifiedLeaderboardEntriesForThis: "Пакуль няма праверанай запісаў лідарборда для гэтага фільтра.",
    noVideosAvailableToRankIn: "У гэтай катэгорыі пакуль няма відэа для рэйтынгу.",
    noVideosFoundInThisSub: "У гэтай падкатэгорыі пакуль няма відэа.",
    openMessages: "Адкрыць паведамленні",
    openNavigationDrawer: "Адкрыць бакавую панэль навігацыі",
    openNotifications: "Адкрыць апавяшчэнні",
    openZone: "Адкрыць зону",
    privacySettings: "Налады прыватнасці",
    profile: "Профіль",
    rankings: "Рэйтынгі",
    releaseSchedule: "Расклад выхаду",
    removeHistory: "Выдаліць гісторыю",
    searchHistory: "Гісторыя пошуку",
    searchSuggestions: "Падказкі пошуку",
    skipToMainContent: "Перайсці да асноўнага змесціва",
    subCategories: "падкатэгорыі",
    switchText: "Пераключыць",
    system: "Сістэма",
    timeManagement: "Кіраванне часам",
    topVideos: "Топ-відэа",
    topZoneSeries: "Топ-серыялы зон",
    trackContributions: "Адсочваць унёскі",
    trackTopScoringVideosAcrossAll: "Адсочвайце відэа з найвышэйшымі ацэнкамі ва ўсіх 12 зонах",
    trendingSearches: "Папулярныя запыты",
    uploadAiSubtitlesAnalytics: "Загрузка, AI-субтытры і аналітыка",
    userProfileMenu: "Меню профілю карыстальніка",
    videosFound: "відэа знойдзена",
    viewHub: "Прагледзець хаб",
    viewWeeklyTopRankings: "Паглядзець штотыднёвыя топ-рэйтынгі",
    viewersExp: "Гледачы (EXP)",
    youHaveSignedOutOfYour: "Вы выйшлі са свайго ўліковага запісу.",
    yourCollection: "Ваша калекцыя",
    zonesRankings: "Зоны і рэйтынгі",
  },
  settings: {
    current: "(Бягучы)",
    msg_2faSessionsPin: "2FA, сесіі, PIN",
    msg_48DigitPin: "PIN з 4–8 лічбаў",
    msg_5BandCustomEqualizerDb: "5-палосны карыстальніцкі эквалайзер (дБ)",
    msg_6DigitCode: "6-значны код",
    msg_7Days: "7 дзён",
    msg_7DayWatchActivity: "Актыўнасць праглядаў за 7 дзён",
    aboutAiDubbing: "Пра AI-дубляж",
    aboutAiTranslation: "Пра AI-пераклад",
    aboutKurotube: "Пра Чорную Трубу",
    accentColor: "Акцэнтны колер",
    accessibility: "Даступнасць",
    accessibilityPlayer: "Даступны плэер",
    accountSubProfiles: "Уліковы запіс і падпрофілі",
    accountWellbeing: "Уліковы запіс і дабрабыт",
    accountDataExported: "Даныя ўліковага запісу экспартаваны",
    accountSecurity: "Бяспека ўліковага запісу",
    accountSecurityNotification: "Апавяшчэнне пра бяспеку ўліковага запісу",
    accountUnblocked: "Уліковы запіс разблакаваны",
    activeDaysVideos: "АКТЫЎНЫЯ ДНІ І ВІДЭА",
    activeMode: "Актыўны рэжым:",
    activityOnMyChannel: "Актыўнасць на маім канале",
    activityOnMyComments: "Актыўнасць у маіх каментарах",
    add: "Дадаць",
    addAShortBio: "Дадайце кароткае бія...",
    addBlockedKeyword: "Дадаць заблакаванае ключавое слова...",
    addPasskey: "Дадаць Passkey",
    addToVault: "Дадаць у сховішча",
    admin: "Адмін",
    advancedSettings: "Пашыраныя налады",
    advancedSettingsHdrFps: "Пашыраныя налады (HDR і FPS)",
    after10Seconds: "Праз 10 секунд",
    after30Seconds: "Праз 30 секунд",
    after5Seconds: "Праз 5 секунд",
    afterAddingMessagesContainingBlockedWords: "Пасля дадання паведамленні з заблакаванымі словамі больш не будуць прымацца",
    afterEnablingMessagesFromNonFollowers: "Пасля ўключэння паведамленні ад непадпісчыкаў будуць згортвацца ў папку паведамленняў ад непадпісчыкаў",
    afterEnablingOnlyReceivePrivateMessages: "Пасля ўключэння атрымлівайце толькі прыватныя паведамленні, данмаку і каментары ад падпісаных карыстальнікаў і больш не атрымлівайце згадак @.",
    afterTurningOffTheAppHomepage: "Пасля выключэння галоўная старонка праграмы больш не будзе паказваць лічбавыя напамінанні.",
    aiTranslation: "AI-пераклад",
    all: "Усё",
    allBlockedAccountsUnblocked: "Усе заблакаваныя ўліковыя запісы разблакаваны",
    allNotes: "Усе нататкі",
    allOfflineDownloadsDeleted: "Усе афлайн-загрузкі выдалены.",
    allResolutions: "Усе разрозненні",
    allVideosAreAlreadyInThe: "Усе відэа ўжо ёсць у сховішчы.",
    allowTimelineReactionsAndStickerResponses: "Дазволіць рэакцыі на таймлайне і адказы стыкерамі на вашы каментары",
    alwaysAutoPlay: "Заўсёды аўтапраіграванне",
    alwaysShowCaptionsWhenAvailable: "Заўсёды паказваць субтытры, калі яны даступныя",
    alwaysTranslatePosts: "Заўсёды перакладаць пасты",
    alwaysZoomSoThatVideosFill: "Заўсёды павялічваць, каб відэа запаўнялі экран у поўнаэкранным рэжыме",
    animeDramaUpdateReminders: "Напамінанні пра абнаўленні анімэ/дорам",
    antiHarassmentInteraction: "Антыхарасмент і ўзаемадзеянне",
    appSharingPreferences: "Налады праграмы і абмену",
    appLanguage: "Мова праграмы",
    appLockPin: "PIN блакавання праграмы",
    appLockPinSaved: "PIN блакавання праграмы захаваны",
    appearanceThemeStudio: "Знешні выгляд і студыя тэм",
    appliesToDoubleTapLeftRight: "Тычыцца жэстаў падвойнага націскання ўлева/ўправа і стрэлак перамоткі на клавіятуры (5–60 секунд).",
    applyForCertification: "Падаць заяўку на сертыфікацыю",
    asc: "Па ўзрастанні",
    aspectRatio: "Суадносіны бакоў",
    attachDiagnosticLogSummary: "Прымацаваць зводку дыягнастычнага журнала",
    attachScreenshot: "Прымацаваць скрыншот",
    attachedScreenshotPreview: "Папярэдні прагляд прымацаванага скрыншота",
    audioSoundEffects: "Аўдыё і гукавыя эфекты",
    audioDescription: "Аўдыёапісанне",
    audioMode: "Рэжым аўдыё",
    audioQuality: "Якасць аўдыё",
    audioOnlyBandwidthMode: "Рэжым толькі аўдыё",
    auditEntries: "Запісы аўдыту",
    autoHighQualityOnWiFi: "Аўта (высокая якасць па Wi-Fi, звычайная па мабільных даных)",
    autoFpsWatchdogGuard: "Аўтаахова FPS Watchdog",
    autoFixContrast: "Аўтавыпраўленне кантрасту",
    autoFullscreenOnVideoPage: "Аўтапоўнаэкранны рэжым на старонцы відэа",
    autoFullscreenPlaybackOnVideoPage: "Аўтапоўнаэкраннае прайграванне на старонцы відэа",
    autoPlayNext: "Аўтапраіграванне наступнага",
    autoPlayOnVideoPage: "Аўтапраіграванне на старонцы відэа",
    autoPlaySingleColumnVideosIn: "Аўтапраіграванне аднакалоначных відэа на дынамічных старонках/старонках актыўнасці",
    autoPlayUnderMobileData: "Аўтапраіграванне па мабільных даных",
    autoPrepareInstallationPackagesOnWi: "Аўтападрыхтоўка ўсталявальных пакетаў па Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Аўтаматычна наладжвае налады для эканоміі мабільных даных",
    automaticallyOpensAMiniWindowWhen: "Аўтаматычна адкрывае мініяцюрнае акно пры выхадзе з праграмы, каб працягваць прайграванне відэа/стрымаў",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Аўтаматычна перакладае назвы відэа, апісанні і пасты на выбраную мову праграмы, калі гэта падтрымліваецца.",
    autoplayNextVideo: "Аўтапраіграванне наступнага відэа",
    autoplaySettings: "Налады аўтапраігравання",
    availableStorage: "Даступнае сховішча",
    availableStorageUsed: "Выкарыстана даступнага сховішча",
    avatar: "Аватар",
    avatarCroppedAndUpdated: "Аватар абрэзаны і абноўлены",
    avatarRemoved: "Аватар выдалены",
    back: "Назад",
    backToHelpPolicy: "Назад да дапамогі і палітыкі",
    backToResolution: "Назад да разрознення",
    backToSettings: "Назад да налад",
    backToSettings_2: "Назад да налад",
    backgroundPlay: "Фонавае прайграванне",
    backgroundPlayback: "Фонавае прайграванне",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Рэжым сну (прыцемнены інтэрфейс і паўза аўтапраігравання)",
    bedtimeScheduleSaved: "Расклад сну захаваны",
    bedtimeSnoozedFor10Minutes: "Рэжым сну адкладзены на 10 хвілін",
    bilingualSubtitles: "Двухмоўныя субтытры",
    bio: "Бія",
    bioSaved: "Бія захавана",
    blocked: "Заблакаваныя",
    blocklist: "Чорны спіс",
    blueYellowFilter: "Сіне-жоўты фільтр",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Аўтаматычна размываць спойлеры эпізодаў і ўцечкі сюжэта ў данмаку.",
    breakTimeLimits: "Перапынкі і ліміты часу",
    breakReminderInterval: "Інтэрвал напамінання пра перапынак",
    breakReminderUpdated: "Напамінанне пра перапынак абноўлена",
    buildLoyaltyPointsDuringBroadcastsTo: "Назапашвайце балы лаяльнасці падчас трансляцый, каб падняцца ў табліцы прыхільнікаў канала і паказваць значкі ўзроўняў. Выключэнне схавае ваш ранг і разблакаваныя значкі.",
    bypassesDnd: "Абыходзіць рэжым «Не турбаваць»",
    cacheDownloads: "Кэш і загрузкі",
    cancel: "Скасаваць",
    canvasIsUnavailable: "Canvas недаступны.",
    captionFileContentIsEmpty: "Змесціва файла субтытраў пустое.",
    captionFontSize: "Памер шрыфта субтытраў",
    capture: "Здымак",
    castExternalPlayback: "Трансляцыя і знешняе прайграванне",
    castToTvExternalDisplay: "Трансляваць на TV / знешні дысплей",
    category: "Катэгорыя",
    centerOfImage: "Цэнтр выявы",
    certificationRequestSubmittedForReview: "Заяўка на сертыфікацыю адпраўлена на праверку.",
    changePassword: "Змяніць пароль",
    channel: "Канал",
    channelSettings: "Налады канала",
    charging: "Зарадка",
    chartRange: "Дыяпазон графіка",
    chatMessages: "Паведамленні чата",
    checkForUpdates: "Праверыць абнаўленні",
    checkingAppLockStatus: "Праверка статусу блакавання праграмы...",
    chooseDemoDubbingEmbeddedAudioTrack: "Выберыце дэма-дубляж (убудаваная аўдыёдарожка) або AI-дубляж (жывы перакладзены голас). Выбар дубляжу ніколі не змяняе налады субтытраў.",
    choosePhoto: "Выбраць фота",
    clearCache: "Ачысціць кэш",
    clearStorageSpace: "Вызваліць месца ў сховішчы",
    clip: "Кліп",
    clipboardAutoJump: "Аўтапераход з буфера абмену",
    clipsNotes: "КЛІПЫ І НАТАТКІ",
    close: "Закрыць",
    closeOpenModalOrMenu: "Закрыць адкрытае мадальнае акно або меню",
    collapseUnfollowedUserMessages: "Згортваць паведамленні ад непадпісаных карыстальнікаў",
    collectSteadyAccountExpBonusesWhile: "Збірайце стабільныя бонусы EXP уліковага запісу, калі глядзіце актыўныя стрымы Чорнай Трубы.",
    colorBookmarks: "Каляровыя закладкі",
    colorFilters: "Каляровыя фільтры",
    colorTheme: "Каляровая тэма",
    comment: "Каментар",
    communityChaptersSkip: "Супольныя раздзелы і пропуск",
    communityGuidelines: "Правілы супольнасці",
    compact: "Кампактны",
    completedKurotubeProfileNickname: "Запоўнены профіль Чорнай Трубы і нік",
    confirm: "Пацвердзіць",
    confirmDateOfBirth: "Пацвердзіць дату нараджэння",
    contactEmailOptional: "Кантактная пошта (неабавязкова)",
    contacts: "Кантакты",
    contentRecommendation: "Рэкамендацыя кантэнту",
    continueAudioWhenSwitchingTabsMinimizing: "Працягваць аўдыё пры пераключэнні ўкладак/згортванні",
    continuePlayingVideoAudioWhenThe: "Працягваць прайграванне аўдыё відэа пры блакаванні экрана або калі праграма ў фоне",
    continuousCare: "Пастаянная падтрымка",
    copied: "Скапіявана",
    copyLink: "Капіяваць спасылку",
    copyLinkForExternalPlayer: "Капіяваць спасылку для знешняга плэера",
    copyVideoLink: "Капіяваць спасылку на відэа",
    cornerCompanionBuddy: "Кутовы сябар-спадарожнік",
    couldNotAccessClipboard: "Не ўдалося атрымаць доступ да буфера абмену.",
    couldNotCheckUpdatesRightNow: "Не ўдалося праверыць абнаўленні зараз.",
    creator: "Аўтар",
    creatorAssistant: "Памочнік аўтара",
    cropProfileAvatar: "Абрэзаць аватар профілю",
    currentPassword: "Бягучы пароль",
    currentlyActive: "Зараз актыўны",
    custom: "Свой",
    customMinutes: "свае хвіліны",
    customMinutes1600: "Свае хвіліны (1–600):",
    customSpeed: "Свая хуткасць",
    custom_2: "Свой:",
    customizePlaybackKeysAnytimeUnderSettings: "Наладжвайце клавішы прайгравання ў любы час у Налады → Прайграванне → Плэер.",
    customizeQuietSoundsWindow: "Наладзіць акно ціхіх гукаў",
    customizeScheduledDigestTime: "Наладзіць час запланаванага дайджэста",
    dailyDeliveryTime: "Штодзённы час дастаўкі",
    dailyLimit: "Дзённы ліміт",
    dailyLimitDuration: "Працягласць дзённага ліміту",
    dailyLimitSettingsSaved: "Налады дзённага ліміту захаваны",
    dailyWatchLimit: "Дзённы ліміт прагляду",
    danmakuOpacity: "Непразрыстасць данмаку",
    danmuQuickSelectFeature: "Функцыя хуткага выбару данму",
    danmuSettings: "Налады данму",
    danmuToggleStatusChangesWillSync: "Змены статусу пераключальніка данму будуць сінхранізавацца на ўсе відэа на гэтай прыладзе",
    dataMonitoringControl: "Маніторынг і кантроль даных",
    dataSavingMode: "Рэжым эканоміі даных",
    dateOfBirth: "Дата нараджэння",
    dateOfBirthUpdated: "Дата нараджэння абноўлена",
    day: "Дзень",
    defaultImageQuality: "Якасць выявы па змаўчанні",
    defaultKidsProfileRatingLimit: "Ліміт рэйтынгу дзіцячага профілю па змаўчанні",
    defaultPipSize: "Памер PiP па змаўчанні",
    defaultPlaybackSpeed: "Хуткасць прайгравання па змаўчанні",
    defaultSettings: "Налады па змаўчанні",
    deleteAllDownloads: "Выдаліць усе загрузкі",
    deleteAllDownloads_2: "Выдаліць усе загрузкі?",
    deleteNote: "Выдаліць нататку",
    desc: "Па змяншэнні",
    describeWhatHappenedOrWhatYou: "Апішыце, што адбылося або што вы прапануеце...",
    details: "Падрабязнасці",
    deuteranopiaGreenWeak: "Дэйтэранапія (зялёна-слабы)",
    deviceLabel: "Метка прылады",
    deviceNotificationSettings: "Налады апавяшчэнняў прылады",
    diagnosticSnapshotCopiedToClipboard: "Дыягнастычны здымак скапіяваны ў буфер абмену.",
    digest: "Дайджэст",
    digestGenerated: "Дайджэст створаны",
    digitalWellbeing: "Лічбавы дабрабыт",
    directMessageReadReceipts: "Пацверджанні прачытання прамых паведамленняў",
    directMessageSmartFilter: "Разумны фільтр прамых паведамленняў",
    disable: "Выключыць",
    disableSoundsVibrations: "Выключыць гукі і вібрацыю",
    disableTotp: "Выключыць TOTP",
    disabled: "Выключана",
    dismiss: "Адхіліць",
    dismissNotification: "Адхіліць апавяшчэнне",
    display: "Адлюстраванне",
    displayAccessibilityControlsInThePlayer: "Паказваць элементы кіравання даступнасцю ў плэеры",
    displayArea: "Вобласць адлюстравання",
    displayQuickMediaPlaybackStatusIn: "Паказваць хуткі статус прайгравання медыя ў панэлі апавяшчэнняў.",
    doNotDisturb: "Не турбаваць",
    doNotRemind: "Не нагадваць",
    done: "Гатова",
    doubleClickThePipToAdjust: "Двойчы націсніце на PiP, каб змяніць яго памер",
    doubleTapToSeek: "Падвойнае націсканне для перамоткі",
    download: "Спампаваць",
    downloadHelp: "Дапамога па спампоўцы",
    downloadOverWiFiOnly: "Спампоўка толькі па Wi-Fi",
    downloadQuality: "Якасць спампоўкі",
    downloadVideosToSdCard: "Спампоўваць відэа на SD-карту",
    dynamicRangeSdrHdr: "Дынамічны дыяпазон (SDR / HDR)",
    editPlayer: "Рэдагаваць плэер",
    editShortcuts: "Рэдагаваць спалучэнні",
    eligibilityChecklist: "Чэк-ліст адпаведнасці",
    enableAppLockPinFirst: "Спачатку ўключыце PIN блакавання праграмы",
    enableBedtimeSchedule: "Уключыць расклад сну",
    enableBreakReminder: "Уключыць напамінанне пра перапынак",
    enableClickableSubtitlesForFeedback: "Уключыць клікабельныя субтытры для водгукаў",
    enableDailyLimit: "Уключыць дзённы ліміт",
    enableDanmu: "Уключыць данму",
    enableEnhancedSecurity: "Уключыць павышаную бяспеку",
    enableGyroscopeRotation: "Уключыць паварот па гіраскопу",
    enableHttpsPlayback: "Уключыць прайграванне праз HTTPS",
    enableKeywordFilter: "Уключыць фільтр па ключавых словах",
    enableLiveDanmakuByDefault: "Уключыць жывы данмаку па змаўчанні",
    enableToMoveSubtitles: "Дазволіць перамяшчаць субтытры",
    enableWebPush: "Уключыць Web Push",
    enabled: "Уключана",
    endOfEpisode: "Канец эпізода",
    endOfEps: "Канец эпізодаў",
    endTime: "Час заканчэння",
    endTimeHhMm: "Час заканчэння (ГГ:ХХ)",
    enhancedStageWidthClarity: "Палепшаная шырыня сцэны і выразнасць",
    enterAppLockPin: "Увядзіце PIN блакавання праграмы",
    enterParentalAppLockPin: "Увядзіце бацькоўскі / PIN блакавання праграмы",
    enterYourAppLockPin: "Увядзіце ваш PIN блакавання праграмы...",
    episodes: "Эпізоды",
    equalizerPreset: "Прэсэт эквалайзера",
    error: "Памылка",
    everyone: "Усе",
    exportJson: "Экспартаваць JSON",
    exportOpml: "Экспартаваць OPML",
    externalAutoPip: "Знешні аўта-PiP",
    eyeProtectionMode: "Рэжым абароны вачэй",
    failedProcessingAvatarImage: "Не ўдалося апрацаваць выяву аватара.",
    failedSubmittingFeedback: "Не ўдалося адправіць водгук.",
    failedToGenerateKurowrappedCard: "Не ўдалося стварыць картку KuroWrapped.",
    failedToVerifyPin: "Не ўдалося праверыць PIN.",
    fast: "Хутка",
    favoriteCreators: "ЛЮБІМЫЯ АЎТАРЫ",
    feedbackCategory: "Катэгорыя водгуку",
    feedbackSavedAdminsCanReviewIt: "Водгук захаваны! Адміністратары могуць праглядзець яго ў панэлі адміністратара.",
    female: "Жанчына",
    fill: "Запоўніць",
    filterHoldSuspiciousMessages: "Фільтраваць і затрымліваць падазроныя паведамленні",
    filterBlockedUsers: "Фільтраваць заблакаваных карыстальнікаў",
    filterBlockedUsers_2: "Фільтраваць заблакаваных карыстальнікаў...",
    filterOpenSourceLicenses: "Фільтраваць ліцэнзіі з адкрытым зыходным кодам",
    filterPackages: "Фільтраваць пакеты...",
    findAnswersToYourQuestionsAbout: "Знайдзіце адказы на пытанні пра спампоўку відэа",
    fineTuneSpeed01x80x: "Дакладная налада хуткасці (0.1x–8.0x)",
    fit: "Па памеры",
    focusedMidRangeDialogueClarity: "Сфакусаваная выразнасць дыялогаў сярэдняга дыяпазону",
    followed: "Падпісаныя",
    followedUsers: "Карыстальнікі, на якіх падпісаны",
    followingNotifications: "Апавяшчэнні пра падпіскі",
    fontSize: "Памер шрыфта",
    forColorBlindness: "Пры каляровай слепаце",
    forConsistentSecurityPrivateVaultShares: "Для нязменнай бяспекі прыватнае сховішча выкарыстоўвае ваш PIN блакавання праграмы — асобнага PIN няма. Уключыце PIN блакавання праграмы ў наладах уліковага запісу і бяспекі, перш чым адкрываць сховішча.",
    frameRateFps: "Частата кадраў (FPS)",
    free: "бясплатна",
    full: "Поўны",
    fullShareTimestampQrEmbed: "Поўны абмен, QR з пазнакай часу і ўбудаванне",
    gender: "Пол",
    generateDigestNow: "Стварыць дайджэст зараз",
    gotIt: "Зразумела",
    grayscale: "Шэры",
    greenRedFilter: "Зялёна-чырвоны фільтр",
    half: "Палова",
    helpCenterFaq: "Даведачны цэнтр (FAQ)",
    hideGuide: "Схаваць даведнік \"?\"",
    hideFineTune01x80x: "Схаваць дакладную наладу (0.1x–8.0x)",
    hidePlayerControls: "Схаваць элементы кіравання плэерам",
    high: "Высокая",
    historyAutoDelete: "Аўтавыдаленне гісторыі",
    homepageAutoPlay: "Аўтапраіграванне на галоўнай",
    horizontal: "Гарызантальна",
    ignore: "Ігнараваць",
    imageWatermarkSettings: "Налады вадзянога знака выявы",
    importOpml: "Імпартаваць OPML",
    inReview: "На праверцы",
    inAppMini: "Міні ў праграме",
    inAppNotificationBanner: "Банер апавяшчэнняў у праграме",
    inAppTopBannerReminders: "Напамінанні ў верхнім банеры праграмы",
    inPlayerShortcutCheatSheet: "Шпаргалка спалучэнняў клавіш у плэеры",
    incognitoActive: "Інкогніта актыўна",
    incognitoBrowsingMode: "Рэжым прагляду інкогніта",
    incorrectAppLockPin: "Няправільны PIN блакавання праграмы.",
    incorrectPinOrDoesNotMatch: "Няправільны PIN або не супадае з блакаваннем праграмы.",
    incorrectPin: "Няправільны PIN.",
    informationCenter: "Інфармацыйны цэнтр",
    installKurotubeApp: "Устанавіць праграму Чорнай Трубы",
    interactionNotification: "Апавяшчэнне пра ўзаемадзеянне",
    interactionNotifications: "Апавяшчэнні пра ўзаемадзеянне",
    internalAutoPip: "Унутраны аўта-PiP",
    invalidCode: "Няправільны код",
    invalidDate: "Няправільная дата",
    ipLocationDisplay: "Адлюстраванне IP-месцазнаходжання",
    issueDescription: "Апісанне праблемы",
    keepEnabled: "Пакінуць уключаным",
    keepLikedVideosPrivate: "Трымаць упадабаныя відэа прыватнымі",
    keepSavedPlaylistsPrivate: "Трымаць захаваныя плэйлісты прыватнымі",
    keepSubscriptionsPrivate: "Трымаць падпіскі прыватнымі",
    keyboardShortcuts: "Спалучэнні клавіш",
    kidsProfileWeeklyReport: "Штотыднёвая справаздача дзіцячага профілю",
    kurotubeRealStatsNoDemoData: "Чорная Труба • Рэальная статыстыка (без дэма-даных)",
    kurotubeCertification: "Сертыфікацыя Чорнай Трубы",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "Сертыфікацыя Чорнай Трубы пацвярджае сапраўдных аўтараў, арыгінальныя каналы і надзейных партнёраў.",
    kurotubeLinkDetected: "Выяўлена спасылка Чорнай Трубы",
    kurotubeLocked: "Чорная Труба заблакавана",
    kurotubeViewer: "Глядач Чорнай Трубы",
    language: "Мова",
    large: "Вялікі",
    largeSubtitles: "Вялікія субтытры",
    last7Days: "Апошнія 7 дзён",
    layoutDensity: "Шчыльнасць размяшчэння",
    legalHelpAppInfo: "Прававая інфармацыя, дапамога і пра праграму",
    like: "Падабаецца",
    likes: "Лайкі",
    listLoop: "Петля спісу",
    liveChat: "Жывы чат",
    liveGiftStickerHighlights: "Вылучэнне жывых падарункаў і стыкераў",
    liveSensorActive: "Жывы сэнсар актыўны",
    liveWatchExpBonus: "Бонус EXP за жывы прагляд",
    loadingYourSavedPreferences: "Загрузка вашых захаваных налад...",
    lock: "Блакаванне",
    lockNow: "Заблакаваць зараз",
    longPressToSpeedUp: "Доўгае націсканне для паскарэння",
    loopPlayback: "Прайграванне пятлёй",
    low: "Нізкая",
    male: "Мужчына",
    manageNotificationDeliveryForEachSubscribed: "Кіруйце дастаўкай апавяшчэнняў для кожнага канала, на які падпісаны.",
    manageSubProfilesAccount: "Кіраванне падпрофілямі і ўліковым запісам",
    manualBedtimeModeTurnedOff: "Ручны рэжым сну выключаны",
    markerColor: "Колер маркера:",
    masterSwitchForReceivingNotifications: "Галоўны пераключальнік атрымання апавяшчэнняў",
    maxAvatarSizeIs5Mb: "Максімальны памер аватара — 5 МБ.",
    medium: "Сярэдняя",
    mentions: "Згадкі",
    messageBlocklistKeywords: "Ключавыя словы чорнага спісу паведамленняў",
    messageReceptionSettings: "Налады атрымання паведамленняў",
    min: "хв",
    minDay: "хв/дн",
    minutes: "хвілін",
    minutes_2: "Хвіліны",
    mirrorFlip: "Люстраное адлюстраванне",
    mobileDataUsageReminder: "Напамінанне пра выкарыстанне мабільных даных",
    morePlaybackSettings: "Яшчэ налады прайгравання",
    motionAnimations: "Рух і анімацыі",
    motionActive: "Рух актыўны",
    mutedPlaybackInFeedsOverWi: "Прайграванне без гуку ў стужках толькі па Wi-Fi",
    never: "Ніколі",
    neverMind: "Не важна",
    newBadges: "Новыя значкі",
    newFollowers: "Новыя падпісчыкі",
    newPasswordMin8Chars: "Новы пароль (мін. 8 знакаў)",
    newVersionAvailable: "Даступна новая версія",
    nickname: "Нік",
    nicknameMustBe224Characters: "Нік павінен быць 2–24 знакі.",
    nicknameSaved: "Нік захаваны",
    no: "Не",
    noAdditionalPlaylistsAvailable: "Дадатковых плэйлістаў няма.",
    noBlockedAccountsYet: "Заблакаваных уліковых запісаў пакуль няма.",
    noKidsProfileConfiguredYetCreate: "Дзіцячы профіль пакуль не наладжаны. Стварыце дзіцячы падпрофіль на старонцы профілю, каб сачыць за штотыднёвымі справаздачамі для дзяцей.",
    noLoop: "Без пятлі",
    noMatchingSettingsFound: "Адпаведных налад не знойдзена.",
    noNotesOrBookmarksSavedYet: "Нататак або закладак пакуль не захавана.",
    noPlaylistsInsidePrivateVaultYet: "У прыватным сховішчы пакуль няма плэйлістаў.",
    noRealActivityYet: "Рэальнай актыўнасці пакуль няма",
    noValidWebvttSrtTimestampCues: "Правільных пазнак часу WebVTT/SRT не знойдзена (фармат: ГГ:ХХ:СС.мс --> ГГ:ХХ:СС.мс).",
    noVideosInsidePrivateVaultYet: "У прыватным сховішчы пакуль няма відэа.",
    nonBinary: "Небінарны",
    normal: "Звычайная",
    normalLessDataFasterLoading: "Звычайная (менш даных, хутчэйшая загрузка)",
    notInterested: "Не цікава",
    notesMarkdown: "Нататкі (Markdown)",
    notesBookmarks: "Нататкі і закладкі",
    notifications: "Апавяшчэнні",
    notifyMeAboutActivityFromThe: "Паведамляць мне пра актыўнасць каналаў, на якія я падпісаны",
    notifyMeAboutCommentsAndOther: "Паведамляць мне пра каментары і іншую актыўнасць на маім канале або відэа",
    notifyMeAboutRepliesLikesAnd: "Паведамляць мне пра адказы, лайкі і іншую актыўнасць у маіх каментарах, а таксама пра актыўнасць у маіх пастах на іншых каналах",
    notifyMeOfNewProductUpdates: "Паведамляць мне пра новыя абнаўленні прадукту і абвесткі",
    notifyMeOfPromotionalContentAnd: "Паведамляць мне пра рэкламны кантэнт і прапановы, напрыклад перавагі толькі для ўдзельнікаў",
    notifyMeOfSuggestedPostsFor: "Паведамляць мне пра прапанаваныя пасты для майго канала",
    notifyMeOfVideosIMight: "Паведамляць мне пра відэа, якія мне могуць спадабацца, зыходзячы з таго, што я гляджу",
    notifyMeWhenIReceiveA: "Паведамляць мне, калі я атрымаю новы значок",
    notifyMeWhenOthersMentionMy: "Паведамляць мне, калі іншыя згадваюць мой канал",
    notifyMeWhenOthersShareRemix: "Паведамляць мне, калі іншыя дзеляцца, робяць рэмікс або адказваюць на мой кантэнт на сваіх каналах",
    notifyMeWithRecommendedTrendsAnd: "Паведамляць мне пра рэкамендаваныя трэнды і спосабы стварэння",
    nowPlaying: "Зараз грае",
    off: "Выкл.",
    offerAQuickPromptToOpen: "Прапаноўваць хуткую падказку для адкрыцця спасылак на відэа Чорнай Трубы, выяўленых у вашым буферы абмену.",
    offlineStorage: "Афлайн-сховішча",
    onAndroidThisActionLaunchesOs: "На Android гэта дзеянне адразу адкрывае налады апавяшчэнняў АС праграмы. У вэб-браўзеры запытайце дазвол ніжэй або выкарыстайце налады сайта.",
    onVaultItemsAreHiddenFrom: "Укл.: элементы сховішча схаваны з «Галоўнай», «Пошуку», «Гісторыі», «Плэйлістаў», «Індэкса субтытраў» і «Мініплэера».",
    onceEnabledYourCommentsAndReplies: "Пасля ўключэння вашы каментары і адказы ў раздзеле каментароў будуць паказваць ваша IP-месцазнаходжанне",
    oneClickAntiHarassment: "Антыхарасмент у адзін клік",
    ongoingSafeguarding: "Пастаянная абарона",
    onlyDownloadOverWiFiAnd: "Спампоўваць толькі па Wi-Fi і безлімітных мабільных даных",
    opacity: "Непразрыстасць",
    open: "Адкрыць",
    openCreatorStudio: "Адкрыць студыю аўтара",
    openKeyboardShortcuts: "Адкрыць спалучэнні клавіш",
    openKidsWeeklyReportWellbeing: "Адкрыць штотыднёвую справаздачу дзяцей і дабрабыт",
    openPrivateVault: "Адкрыць прыватнае сховішча",
    openStudyModeBilingualAudioSubs: "Адкрыць рэжым навучання (двухмоўнае аўдыё/субтытры)",
    openSourceLicenses: "Ліцэнзіі з адкрытым зыходным кодам",
    opensAMiniWindowWhenNavigating: "Адкрывае мініяцюрнае акно пры пераходзе на іншыя старонкі ў праграме, каб працягваць прайграванне відэа",
    opmlImported: "OPML імпартаваны",
    optOutOfPublicLeaderboards: "Адмовіцца ад публічных лідарбордаў",
    originalBalancedAudioOutput: "Арыгінальны збалансаваны аўдыёвыхад",
    other: "Іншае",
    otherNotifications: "Іншыя апавяшчэнні",
    otherSettings: "Іншыя налады",
    otherSubscriptionScheduledReminders: "Іншыя напамінанні пра падпіскі/запланаванае",
    othersReusingMyContent: "Іншыя паўторна выкарыстоўваюць мой кантэнт",
    parentalControlsKidsMode: "Бацькоўскі кантроль і дзіцячы рэжым",
    parentalPinProtectionIsEnabledEnter: "Бацькоўская PIN-абарона ўключана. Увядзіце PIN, каб паменшыць або выключыць ліміты часу.",
    parentalPinRequirementDisabled: "Патрабаванне бацькоўскага PIN выключана.",
    passkeyAdded: "Passkey дададзены",
    passkeyUnavailable: "Passkey недаступны.",
    passkeyVerificationCancelled: "Праверка Passkey скасавана.",
    passkeys: "Passkeys",
    passwordChanged: "Пароль зменены",
    pauseLocalWatchSearchHistoryWhile: "Паўза лакальнай гісторыі праглядаў і пошуку падчас прагляду",
    performanceEngineDataExportImport: "Рухавік прадукцыйнасці і экспарт/імпарт даных",
    pictureInPicture: "Карцінка ў карцінцы",
    pictureInPicture_2: "Карцінка ў карцінцы",
    pinProtectionKidsWeeklySummaryAnd: "PIN-абарона, штотыднёвая зводка дзяцей і выкананне рэжыму сну",
    pinToDisable: "PIN для выключэння",
    pinchToRotateOrZoom: "Шчыпок, каб павярнуць або павялічыць",
    pipPlayback: "Прайграванне PiP",
    pipSubtitlesAudio: "PiP, субтытры, аўдыё",
    playPauseVideo: "Прайграць / Паўза відэа",
    playbackFeedback: "Водгук пра прайграванне",
    playbackSettings: "Налады прайгравання",
    playbackSpeed: "Хуткасць прайгравання",
    playerDanmaku: "Плэер і данмаку",
    playerRemappableKeyboardShortcuts: "Плэер і пераназначальныя спалучэнні клавіш",
    playlistAddedToPrivateVault: "Плэйліст дададзены ў прыватнае сховішча.",
    playlistRemovedFromVault: "Плэйліст выдалены са сховішча.",
    playlists: "Плэйлісты",
    pleaseEnterADetailedMessageMin: "Увядзіце падрабязнае паведамленне (мін. 8 знакаў).",
    pleaseEnterASubjectMin3: "Увядзіце тэму (мін. 3 знакі).",
    pleaseModifyNotificationSettingsForKurotube: "Змяніце налады апавяшчэнняў для Чорнай Трубы ў Налады прылады - Апавяшчэнні",
    pleaseSelectAJpegPngOr: "Выберыце выяву JPEG, PNG або WebP.",
    postSuggestions: "Прапановы пастоў",
    postsWillBeTranslatedIntoYour: "Пасты будуць перакладацца на выбраную вамі мову, калі гэта магчыма.",
    preCacheAppUpdatesAndOffline: "Папярэдне кэшаваць абнаўленні праграмы і афлайн-пакеты толькі па безлімітным Wi-Fi.",
    predictiveFeedPrefetch: "Прагнастычная папярэдняя загрузка стужкі",
    preferAudioDescriptionTrack: "Аддаваць перавагу дарожцы аўдыёапісання",
    preferSdhCaptionsDeafHardOf: "Аддаваць перавагу SDH-субтытрам (для глухіх/са слабым слыхам)",
    pressAnytimeInTheVideoPlayer: "Націсніце \"?\" у любы час у відэаплэеры, каб адкрыць усе спалучэнні. Націсніце на любы радок ніжэй і націсніце новую клавішу, каб пераназначыць (канфлікты аўтаматычна мяняюцца).",
    pressKey: "Націсніце клавішу...",
    privacyVault: "Прыватнасць і сховішча",
    privacyPolicy: "Палітыка прыватнасці",
    privateMessageNotifications: "Апавяшчэнні пра прыватныя паведамленні",
    privateVault: "Прыватнае сховішча",
    privateVaultIsTiedToYour: "Прыватнае сховішча прывязана да вашага ўліковага запісу і абаронена вашым PIN блакавання праграмы.",
    privateVaultLocked: "Прыватнае сховішча заблакавана.",
    productUpdates: "Абнаўленні прадукту",
    profileAvatar: "Аватар профілю",
    profileLinkCopied: "Спасылка на профіль скапіявана",
    profilePhoto: "Фота профілю",
    profileQrCode: "QR-код профілю",
    promotionalContentAndOfferings: "Рэкламны кантэнт і прапановы",
    promotions: "Акцыі",
    promptRemotePlaybackDevice: "Запыт прылады дыстанцыйнага прайгравання",
    protanopiaRedWeak: "Протанапія (чырвона-слабы)",
    protectAndHideYourSelectedVideos: "Абараняйце і хавайце выбраныя відэа і плэйлісты",
    qrCodeProfile: "Профіль QR-кода",
    queueFlaggedOrSpammyLiveChat: "Ставіць у чаргу пазначаныя або спам-паведамленні жывога чата на ўхвалу вядучага, перш чым яны з'явяцца ў стрыме",
    quickHideFromAllFeeds: "Хуткае схаванне з усіх стужак",
    quietHoursOn: "Ціхая гадзіна: УКЛ.",
    reactionManagement: "Кіраванне рэакцыямі",
    ready: "Гатова",
    realTimeActivityPulse1sInterval: "Імпульс актыўнасці ў рэальным часе (інтэрвал 1 с)",
    realTimeDeviceScreenSensors: "Сэнсары прылады і экрана ў рэальным часе",
    receiveNotifications: "Атрымліваць апавяшчэнні",
    receiveNotificationsForNewFollowers: "Атрымліваць апавяшчэнні пра новых падпісчыкаў?",
    recommendPotentiallyInterestingContent: "Рэкамендаваць патэнцыйна цікавы кантэнт",
    recommendationsForYou: "Рэкамендацыі для вас",
    recommendedDownloads: "Рэкамендаваныя загрузкі",
    recommendedVideos: "Рэкамендаваныя відэа",
    recommendedWaysToCreate: "Рэкамендаваныя спосабы стварэння",
    redGreenFilter: "Чырвона-зялёны фільтр",
    reduceDownloadQuality: "Знізіць якасць спампоўкі",
    reduceSmartDownloadsQuality: "Знізіць якасць разумных загрузак",
    reduceVideoQuality: "Знізіць якасць відэа",
    refresh: "Абнавіць",
    regenerateRecoveryCodes: "Перагенераваць коды аднаўлення",
    remappablePlayerShortcuts: "Пераназначальныя спалучэнні плэера",
    rememberDanmuToggleStatus: "Запамінаць статус пераключальніка данму",
    rememberPrefsForChannel: "Запамінаць налады для канала",
    remindMeToTakeABreak: "Нагадваць мне пра перапынак",
    remindMeWhenItSTime: "Нагадваць мне, калі пара спаць",
    reminders: "Напамінанні",
    remindersBedtimeMode: "Напамінанні і рэжым сну",
    remove: "Выдаліць",
    replies: "Адказы і @",
    report: "Паскардзіцца",
    reportCommunityAudioTrack: "Паскардзіцца на супольную аўдыёдарожку",
    reportCommunitySubtitleTrack: "Паскардзіцца на супольную дарожку субтытраў",
    reportThisCommunitySubtitle: "Паскардзіцца на гэты супольны субтытр",
    reportThisCommunityTrack: "Паскардзіцца на гэтую супольную дарожку",
    requestBrowserNotificationPermission: "Запытаць дазвол браўзера на апавяшчэнні",
    requireAppPinForTimeContent: "Патрабаваць PIN праграмы для змены часу/кантэнту",
    reset: "Скінуць",
    resolution: "Разрозненне",
    restoreDefaultKeywords: "Аднавіць ключавыя словы па змаўчанні",
    revoke: "Адаклікаць",
    revokeOthers: "Адаклікаць іншыя",
    rightBottomOfImage: "Правы ніжні кут выявы",
    role: "Роля",
    sample: "Прыклад",
    save: "Захаваць",
    saveQr: "Захаваць QR",
    saved: "Захавана",
    saving: "Захаванне...",
    schedule: "Расклад",
    scheduledDigest: "Запланаваны дайджэст",
    screen: "Экран",
    screenshotAttached: "Скрыншот прымацаваны",
    screenshotMustBe5MbOr: "Скрыншот павінен быць 5 МБ або менш.",
    screenshotQuickSharing: "Хуткі абмен скрыншотамі",
    scrollSpeed: "Хуткасць пракруткі",
    sdCard: "SD-карта",
    sdCardStorageUsed: "Выкарыстана сховішча SD-карты",
    sdhTracksShouldIncludeSoundEffect: "SDH-дарожкі павінны ўключаць тэгі гукавых эфектаў [як гэты] або імёны гаворачых (ІМЯ:).",
    searchContentUpdateReminder: "Напамінанне пра абнаўленне кантэнту пошуку",
    searchSettings: "Налады пошуку",
    searchSettings_2: "Налады пошуку...",
    seconds: "секунд",
    secret: "Сакрэт",
    securityAlertsWarnYouAboutUnrecognized: "Апавяшчэнні бяспекі папярэджваюць вас пра непазнаныя ўваходы, змены пароля і змены 2FA, нават калі актыўны рэжым «Не турбаваць». Вы ўпэўнены?",
    securityCenter: "Цэнтр бяспекі",
    seeOriginal: "Глядзець арыгінал",
    seekDuration: "Працягласць перамоткі",
    selectFilter: "Выбраць фільтр",
    selectQualityForEveryVideo: "Выбраць якасць для кожнага відэа",
    selfServiceTools: "Інструменты самаабслугоўвання",
    sendDanmu: "Адправіць данму",
    sending: "Адпраўка...",
    sensorsWatch: "Сэнсары і прагляд",
    sent: "Адпраўлена",
    series: "Серыялы",
    seriesUpdateReminders: "Напамінанні пра абнаўленні серыялаў",
    serviceNotifications: "Сэрвісныя апавяшчэнні",
    session: "Сесія",
    set: "Устанавіць",
    setAppLockPinInSettings: "Устанавіць PIN блакавання праграмы ў наладах",
    setHowLongYouCanScroll: "Устанавіце, як доўга вы можаце гартаць стужку шортсаў кожны дзень",
    setPin: "Устанавіць PIN",
    setUpTotp2fa: "Наладзіць TOTP 2FA",
    settings: "Налады",
    settingsCategories: "Катэгорыі налад",
    settingsCategoryNotFound: "Катэгорыя налад не знойдзена",
    sfxMasterVolume: "Агульная гучнасць SFX",
    share: "Падзяліцца",
    shortBookmarkDescriptionOptional: "Кароткае апісанне закладкі (неабавязкова)...",
    shortSummaryOfYourFeedback: "Кароткае рэзюмэ вашага водгуку",
    shortTermProtection: "Кароткатэрміновая абарона",
    shortsFeedLimit: "Ліміт стужкі шортсаў",
    showAQuickShareBarAfter: "Паказваць хуткую панэль абмену пасля здымка кадра відэа ў плэеры.",
    showHighlightedChatNoticesWhenViewers: "Паказваць вылучаныя паведамленні чата, калі гледачы дасягаюць этапаў падарункаў КураМанет або анімаваных стыкераў.",
    showSignLanguagePipOverlayWhen: "Паказваць накладанне PiP жэставай мовы, калі даступна",
    signIn: "Увайсці",
    signInRequired: "Патрабуецца ўваход",
    signInToAccount: "Увайсці ва ўліковы запіс",
    signInToCustomizePerChannel: "Увайдзіце, каб наладзіць апавяшчэнні для кожнага канала.",
    signInToImportSubscriptionsOr: "Увайдзіце, каб імпартаваць падпіскі або плэйлісты.",
    signInToManage2faPasskeys: "Увайдзіце, каб кіраваць 2FA, passkeys і актыўнымі сесіямі прылад.",
    signInToManageLinkedIdentities: "Увайдзіце, каб кіраваць звязанымі асобамі і падпрофілямі.",
    signInToOpenPrivateVault: "Увайдзіце, каб адкрыць прыватнае сховішча.",
    signLanguage: "Жэставая мова",
    signOut: "Выйсці",
    signOutAccount: "Выйсці з уліковага запісу",
    signedInKurotubeAccountInGood: "Увайшлі ва ўліковы запіс Чорнай Трубы ў добрым стане",
    singleEpisode: "Адзін эпізод",
    singleColumnVideoAutoplay: "Аўтапраіграванне аднакалоначнага відэа",
    singleTapDanmuToLikeOr: "Адно націсканне на данму, каб лайкнуць або паскардзіцца",
    sleepReminder: "Напамінанне пра сон",
    sleepTimer: "Таймер сну",
    sleepTimerEndedPlaybackPaused: "Таймер сну скончаны — прайграванне на паўзе.",
    slow: "Павольна",
    small: "Малы",
    smartDigestQuietHoursWebPush: "Разумны дайджэст, ціхая гадзіна і Web Push",
    snooze10m: "Адкласці на 10 хв",
    social: "Сацыяльнае",
    someFeaturesMayNotDisplayOn: "Некаторыя функцыі могуць не адлюстроўвацца на экране з-за розных уласцівасцей відэа",
    source: "Крыніца",
    speed: "Хуткасць",
    spoilerGuard: "Ахова ад спойлераў",
    startPlaybackWhenEnteringVideoDetails: "Пачынаць прайграванне пры ўваходзе ў дэталі відэа",
    startTime: "Час пачатку",
    startTimeHhMm: "Час пачатку (ГГ:ХХ)",
    stretch: "Расцягнуць",
    subject: "Тэма",
    submit: "Адправіць",
    submitEncounteredPlaybackIssuesWeLl: "Адпраўляйце праблемы прайгравання, з якімі сутыкнуліся, мы выправім іх як мага хутчэй, мяў~",
    subscriptionReservationNotifications: "Апавяшчэнні пра падпіску/браніраванне",
    subscriptions: "Падпіскі",
    subscriptionsExportedAsOpml: "Падпіскі экспартаваны як OPML",
    subtitleAiDubbing: "Субтытры і AI-дубляж",
    subtitleFeedbackMode: "Рэжым водгукаў па субтытрах",
    subtitleRepositioning: "Перамяшчэнне субтытраў",
    subtitleSettings: "Налады субтытраў",
    subtitles: "Субтытры",
    subtitlesSdhAccessibilityTracks: "Субтытры, SDH і дарожкі даступнасці",
    suggestVideosIMightLikeTo: "Прапаноўваць відэа, якія мне могуць спадабацца, для прагляду на TV.",
    supporterRanksLevelBadges: "Рангі прыхільнікаў і значкі ўзроўняў",
    surfaceColor: "Колер паверхні",
    switchBetweenHalfFullScreenPlayer: "Пераключацца паміж паў- і поўнаэкранным плэерам праз гіраскоп",
    switchProfileVerifyIdentityOrManage: "Пераключыць профіль, пацвердзіць асобу або кіраваць статусам уліковага запісу",
    takoMascotAnimations: "Анімацыі талісмана Тако",
    tapDanmuToLikeCopyEtc: "Націсніце данму, каб лайкнуць, капіяваць і г.д.",
    tapHereToManageNotificationSettings: "Націсніце тут, каб кіраваць наладамі апавяшчэнняў для кожнага падпісанага канала",
    tappingHomeButtonWhileWatchingContinues: "Націсканне кнопкі «Дадому» падчас прагляду працягвае прайграванне ў мініяцюрным плэеры паверх іншых праграм",
    termsOfService: "Умовы абслугоўвання",
    textSizeScaling: "Маштабаванне памеру тэксту",
    thatNicknameIsAlreadyTaken: "Гэты нік ужо заняты.",
    themeStudioAa451: "Студыя тэм (кантраст AA 4.5:1)",
    timer: "Таймер",
    today: "Сёння",
    todaySScreenWatchTime24: "Сённяшні час экрана і прагляду (24 гадзіны)",
    toggleCaptions: "Пераключыць субтытры",
    toggleDanmaku: "Пераключыць данмаку",
    toggleDanmu: "Пераключыць данму",
    toggleFullscreen: "Пераключыць поўнаэкранны рэжым",
    toggleMute: "Пераключыць гук",
    toggleTheaterMode: "Пераключыць рэжым кінатэатра",
    top: "Топ",
    topSafeZones: "Топ бяспечных зон",
    topZones: "ТОП-ЗОНЫ",
    totalWatchTimeReal: "АГУЛЬНЫ ЧАС ПРАГЛЯДУ (РЭАЛЬНЫ)",
    totpCodeToDisable: "Код TOTP для выключэння",
    totpDisabled: "TOTP выключаны.",
    totpEnabled: "TOTP уключаны!",
    touchTargetSize: "Памер мэты дотыку",
    translationSubtitles: "Пераклад і субтытры",
    triggersKuroMascotBreakSuggestionsDuring: "Запускае прапановы Чорнага пра перапынак падчас бесперапыннага прагляду",
    tritanopiaBlueWeak: "Трытанапія (сіне-слабы)",
    turnOff: "Выключыць",
    turnOffAccountSecurityNotification: "Выключыць апавяшчэнне пра бяспеку ўліковага запісу?",
    turnOffBedtimeModeNow: "Выключыць рэжым сну зараз",
    twoFingerDoubleTapToToggle: "Падвойнае націсканне двума пальцамі для пераключэння данму",
    uiSoundEffectsKawaiiSfx: "Гукавыя эфекты інтэрфейсу (Kawaii SFX)",
    uidCopied: "UID скапіяваны",
    ultraHd: "Ultra HD",
    unblock: "Разблакаваць",
    unblockAll: "Разблакаваць усё",
    unfollowedUserMessageAlerts: "Абвесткі пра паведамленні ад непадпісаных карыстальнікаў",
    unlockWithPasskey: "Разблакаваць з Passkey",
    unset: "Не ўсталявана",
    untitledPlaylist: "Плэйліст без назвы",
    updatePassword: "Абнавіць пароль",
    updateReadyReloadToApply: "Абнаўленне гатова — перазагрузіце, каб ужыць!",
    updateRemindersForFollowedCreators: "Напамінанні пра абнаўленні падпісаных аўтараў",
    updates: "Абнаўленні",
    uploadAJpegPngOrWebp: "Загрузіце фота JPEG, PNG або WebP (макс. 5 МБ). Вы можаце абрэзаць яго перад захаваннем.",
    uploadOverWiFiOnly: "Загрузка толькі па Wi-Fi",
    uploadServiceNotification: "Апавяшчэнне службы загрузкі",
    useJpegPngOrWebpScreenshot: "Выкарыстоўвайце скрыншот JPEG, PNG або WebP.",
    useSdCard: "Выкарыстоўваць SD-карту",
    used: "выкарыстана",
    usedForAgeRestrictedContentVerification: "Выкарыстоўваецца для праверкі кантэнту з узроставым абмежаваннем.",
    valueAddedServiceNotifications: "Апавяшчэнні сэрвісаў з даданай вартасцю",
    vaultQuickHideEnabled: "Хуткае схаванне сховішча ўключана",
    vaultWillAutomaticallyRelockWhenYou: "Сховішча аўтаматычна заблакуецца зноў, калі вы пакінеце гэтую старонку або пераключыце праграмы.",
    verificationUnderReview: "Праверка на разглядзе",
    verified: "Праверана",
    verifiedCreatorAccount: "Правераны ўліковы запіс аўтара",
    verify: "Пацвердзіць",
    verifyParentalAppLockPin: "Пацвердзіць бацькоўскі / PIN блакавання праграмы",
    verifying: "Праверка...",
    vertical: "Вертыкальна",
    videoAddedToPrivateVault: "Відэа дададзена ў прыватнае сховішча.",
    videoNotes: "Нататкі да відэа",
    videoQualityOnMobileNetworks: "Якасць відэа ў мабільных сетках",
    videoQualityOnWiFi: "Якасць відэа па Wi-Fi",
    videoRemovedFromVault: "Відэа выдалена са сховішча.",
    videoShareCode: "Код абмену відэа",
    videoSourceDisplaySupportCheck: "Праверка падтрымкі крыніцы відэа і дысплея",
    videos: "відэа",
    videos_2: "Відэа",
    volumeNormalization: "Нармалізацыя гучнасці",
    warmLowFrequencyPunch: "Цёплы нізкачастотны ўдар",
    watch: "Глядзець",
    watchLater: "Глядзець пазней",
    watchOnTv: "Глядзець на TV",
    watchOnTvAlerts: "Абвесткі прагляду на TV",
    watchTimeStatistics: "Статыстыка часу прагляду",
    watched: "Прагледжана",
    watchedThisWeek: "Прагледжана на гэтым тыдні",
    watchedToday: "Прагледжана сёння",
    watermarkLivePreview: "Жывы папярэдні прагляд вадзянога знака",
    week: "Тыдзень",
    weeklyTotal: "Тыднёвы вынік",
    whenAutoplayIsEnabledASuggested: "Калі аўтапраіграванне ўключана, прапанаванае відэа аўтаматычна прайграецца наступным.",
    whenEnabledNoPushNotificationsWill: "Калі ўключана, push-апавяшчэнні не будуць атрымлівацца ў гадзіны «Не турбаваць»",
    whenEnabledSuspectedHarassmentAndInappropriate: "Калі ўключана, падазроны харасмент і непрыстойныя размовы будуць аўтаматычна блакавацца",
    whenEnabledWatermarksWillBeAdded: "Калі ўключана, вадзяныя знакі будуць дадавацца да выяў, апублікаваных у дынаміцы і каментарах",
    whenEnabledYouWillReceivePush: "Калі ўключана, вы будзеце атрымліваць push-апавяшчэнні падчас выкарыстання праграмы",
    whetherToReceiveNotificationsForLikes: "Ці атрымліваць апавяшчэнні пра лайкі і падобныя дзеянні",
    whoCanPostComments: "Хто можа публікаваць каментары",
    whoCanPostDanmu: "Хто можа публікаваць данму",
    whoCanSendPrivateMessages: "Хто можа адпраўляць прыватныя паведамленні",
    wiFiOnly: "Толькі Wi-Fi",
    writeAShortBioOrAnime: "Напішыце кароткае бія або анімэ-цытату...",
    yes: "Так",
    youAppearOfflineChangesAreSaved: "Вы выглядаеце афлайн. Змены захаваны лакальна і стаяць у чарзе на сінхранізацыю, калі вы зноў падключыцеся.",
    youAreOnTheLatestVersion: "У вас апошняя версія (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Вы пакуль не падпісаліся ні на адзін канал.",
    youWillReceiveNotificationsForComments: "Вы будзеце атрымліваць апавяшчэнні пра каментары, данмаку і г.д. ад гэтых людзей",
    yourChannel: "Ваш канал",
    yourScheduledDailyDigestIsReady: "Ваш запланаваны штодзённы дайджэст гатовы ў «Апавяшчэннях».",
    zoom: "Маштаб",
    zoomToFillScreen: "Маштабаваць, каб запоўніць экран",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Дзеянне пацверджана!",
    audioEchoWarning: "Папярэджанне пра рэха аўдыё",
    closeContributionModal: "Закрыць мадальнае акно ўнёску",
    closeFeedDialog: "Закрыць дыялог стужкі",
    closeModal: "Закрыць мадальнае акно",
    closeOpmlImportModal: "Закрыць мадальнае акно імпарту OPML",
    closeShareDialog: "Закрыць дыялог абмену",
    confirmKurotubeAction: "Пацвердзіць дзеянне Чорнай Трубы",
    deleteDocument: "Выдаліць дакумент",
    deleteEmail: "Выдаліць ліст",
    deleteVocabulary: "Выдаліць слоўнік",
    deviceStorageQuotaIsFullDelete: "Квота сховішча прылады поўная. Выдаліце лакальныя відэа або старыя загрузкі і паспрабуйце зноў.",
    dialog: "Дыялог",
    documentDeleted: "Дакумент выдалены",
    emailDeleted: "Ліст выдалены",
    externalLinkWarning: "Папярэджанне пра знешнюю спасылку",
    failedToRemoveVideo: "Не ўдалося выдаліць відэа.",
    highlightVoteRemoved: "Голас за вылучэнне выдалены.",
    noteDeleted: "Нататка выдалена",
    openDemoModal: "Адкрыць дэма-мадальнае акно",
    overlaysModalDrawerToastSystem: "Сістэма накладанняў, мадальных вокнаў, шуфляд і тостаў:",
    passkeyRegistrationWasCancelledOrFailed: "Рэгістрацыя Passkey была скасавана або не ўдалася.",
    removeFromPlaylist: "Выдаліць з плэйліста",
    removedFromSaved: "Выдалена з захаваных",
    signInToCancelATime: "Увайдзіце, каб скасаваць капсулу часу.",
    signInToDeleteClips: "Увайдзіце, каб выдаляць кліпы.",
    signInToDeleteComments: "Увайдзіце, каб выдаляць каментары.",
    signInToRemoveYourVote: "Увайдзіце, каб прыбраць ваш голас.",
    takoAlwaysMakesSureDialogsLook: "Тако заўсёды сочыць, каб дыялогі выглядалі акуратна на мабільных прыладах і планшэтах!",
    takoNoticedAnUnexpectedIssueLoading: "Тако заўважыў нечаканую праблему пры загрузцы гэтага выгляду. Скарыстайцеся дзеяннямі ніжэй, каб аднавіцца.",
    thisIsAKurotubeModalDialog: "Гэта мадальны дыялог Чорнай Трубы з плыўнай спружыннай анімацыяй 60FPS, блакаваннем пракруткі і нязменным размяшчэннем кнопак.",
    videoRemovedFromPlaylist: "Відэа выдалена з плэйліста.",
    vocabularyDeleted: "Слоўнік выдалены.",
    warningQualityLoweredDueToNetwork: "Папярэджанне: якасць зніжана з-за сеткі!",
    youDoNotHavePermissionTo: "У вас няма дазволу скасоўваць гэтую капсулу часу.",
    youDoNotHavePermissionTo_2: "У вас няма дазволу выдаляць гэты каментар.",
  },
  notifications: {
    simulate: "+ Сімуляваць",
    allNotificationsCleared: "Усе апавяшчэнні ачышчаны",
    allNotificationsMarkedAsRead: "Усе апавяшчэнні пазначаны прачытанымі",
    allWatchActivityAndCreatorUpdates: "Уся актыўнасць праглядаў і абнаўленні аўтараў з'явяцца тут.",
    browserNotificationPermissionIsDeniedEnable: "Дазвол браўзера на апавяшчэнні адхілены. Уключыце яго ў наладах сайта браўзера.",
    building: "Будаванне...",
    bundleIntoDigest: "Згрупаваць у дайджэст",
    clearAll: "Ачысціць усё",
    clearNotifications: "Ачысціць апавяшчэнні",
    clearSearch: "Ачысціць пошук",
    digestIsCurrentlyPausedOrSnoozed: "Дайджэст зараз на паўзе або адкладзены.",
    digestSnoozedFor2Hours: "Дайджэст адкладзены на 2 гадзіны.",
    hideThisNotification: "Схаваць гэта апавяшчэнне",
    items: "элементаў",
    justNow: "Толькі што",
    loadingMoreNotifications: "Загрузка новых апавяшчэнняў...",
    localNotificationPermissionIsAvailableBut: "Дазвол на лакальныя апавяшчэнні даступны, але VAPID / FCM фонавы push не наладжаны ў гэтым лакальным асяроддзі — дыстанцыйны фонавы push пры закрытай праграме патрабуе сервернага разгортвання.",
    markAllAsRead: "Пазначыць усё прачытаным",
    markAsUnread: "Пазначыць непрачытаным",
    moveToDigest: "Перамясціць у дайджэст",
    muteChannel: "Адключыць канал",
    newText: "новае",
    newEpisodes: "новыя эпізоды",
    newNotificationReceived: "Атрымана новае апавяшчэнне!",
    newVideos: "новыя відэа",
    noMatchingResults: "Супадзенняў няма",
    noUnreadNotifications: "Непрачытаных апавяшчэнняў няма",
    notificationHidden: "Апавяшчэнне схавана",
    notificationOptions: "Параметры апавяшчэння",
    notificationRemoved: "Апавяшчэнне выдалена",
    notificationSettings: "Налады апавяшчэнняў",
    notificationsCleared: "Апавяшчэнні ачышчаны",
    openFull: "Адкрыць цалкам →",
    optionsMenu: "Меню параметраў",
    priority: "Прыярытэт",
    priority_2: "Прыярытэт: ",
    quietHoursActive: "Ціхая гадзіна актыўная",
    quietHoursFormatMustBeHh: "Фармат ціхай гадзіны павінен быць ГГ:хх (00:00 - 23:59).",
    readAll: "Прачытаць усё",
    removeChannelPriority: "Прыбраць прыярытэт канала",
    removePriority: "Прыбраць прыярытэт",
    searchNotifications: "Пошук апавяшчэнняў",
    searchNotifications_2: "Шукаць апавяшчэнні...",
    signInToSaveChannelRules: "Увайдзіце, каб захоўваць правілы канала.",
    signInToYourAccountTo: "Увайдзіце ва ўліковы запіс, каб захаваць налады апавяшчэнняў.",
    simulateIncomingNotification: "Сімуляваць уваходнае апавяшчэнне",
    smartDigest: "Разумны дайджэст",
    snooze2h: "Адкласці на 2 г",
    tapToCollapse: "Націсніце, каб згарнуць",
    thisBrowserAndroidWebviewDoesNot: "Гэты браўзер / Android WebView не падтрымлівае Web Notification API. Абвесткі па-ранейшаму будуць дастаўляцца ў вашы апавяшчэнні ў праграме.",
    unread: "Непрачытаныя",
    viewAllNotifications: "Паглядзець усе апавяшчэнні",
    watchNow: "Глядзець зараз",
    webPushIsReadyToReceive: "Web Push гатовы атрымліваць апавяшчэнні, калі дазволена.",
  },
  states: {
    aBExperimentNotFound: "A/B эксперымент не знойдзены.",
    aBVariantNotFound: "A/B варыянт не знойдзены.",
    clipNotFoundOrHiddenBy: "Кліп не знойдзены або схаваны мадэрацыяй.",
    commentOrPhotoCannotBeEmpty: "Каментар або фота не можа быць пустым.",
    componentFailedToLoad: "Не ўдалося загрузіць кампанент",
    danmakuTextCannotBeEmpty: "Тэкст данмаку не можа быць пустым.",
    deviceIsStillOfflineCheckWi: "Прылада ўсё яшчэ афлайн. Праверце Wi-Fi або рэжым палёту.",
    duetRecordingFileIsEmptyOr: "Файл запісу дуэта пусты або яшчэ не запісаны.",
    emptyFile0BytesPleaseChoose: "Пусты файл (0 байт). Выберыце правільны відэафайл.",
    failedToChangeRole: "Не ўдалося змяніць ролю",
    failedToCopyJson: "Не ўдалося капіяваць JSON",
    failedToDownloadFeed: "Не ўдалося спампаваць стужку.",
    failedToExportData: "Не ўдалося экспартаваць даныя: ",
    failedToJoinVoiceChat: "Не ўдалося далучыцца да галасавога чата.",
    failedToLoadBundledDemoVideo: "Не ўдалося загрузіць убудаванае дэма-відэа",
    failedToLoadImageForCompression: "Не ўдалося загрузіць выяву для сціскання",
    failedToLoadVideoSegment: "Не ўдалося загрузіць сегмент відэа!",
    failedToLoadXmlFeed: "Не ўдалося загрузіць XML-стужку.",
    failedToOpenMicrophone: "Не ўдалося адкрыць мікрафон.",
    failedToPublishReactionDuet: "Не ўдалося апублікаваць дуэт-рэакцыю.",
    failedToReadOpmlFile: "Не ўдалося прачытаць файл OPML.",
    failedToRecordCardReview: "Не ўдалося запісаць водгук па картцы.",
    failedToRunOpmlImport: "Не ўдалося выканаць імпарт OPML.",
    failedToSubmitContribution: "Не ўдалося адправіць унёсак.",
    failedToSubmitHighlightVote: "Не ўдалося адправіць голас за вылучэнне.",
    failedToSubmitReportPleaseSign: "Не ўдалося адправіць скаргу. Спачатку ўвайдзіце.",
    failedToSubmitSuggestion: "Не ўдалося адправіць прапанову.",
    failedToUpdatePlaylist: "Не ўдалося абнавіць плэйліст",
    failedToVote: "Не ўдалося прагаласаваць.",
    inboxEmpty: "Уваходныя пустыя",
    inputWithError: "Увод з памылкай",
    interactiveEventNotFoundForThis: "Інтэрактыўная падзея для гэтага відэа не знойдзена.",
    kurotubeIsEngineeredWith60fpsPerformance: "Чорная Труба створана з прадукцыйнасцю 60FPS, ізаляцыяй ErrorBoundary, шматмоўнай падтрымкай і адаптыўнымі макетамі для тэлефонаў, планшэтаў, настольных камп'ютараў і ультрашырокіх экранаў.",
    loadingOembed: "Загрузка oEmbed...",
    loadingPlaylists: "Загрузка плэйлістаў...",
    loadingTopicPosts: "Загрузка пастоў тэмы...",
    loadingXmlFeed: "Загрузка XML-стужкі...",
    loadingYourStudyDeck: "Загрузка вашай навучальнай калоды...",
    loading: "Загрузка...",
    noCommunityMarkerSuggestionsForThis: "Пакуль няма прапаноў супольных маркераў для гэтага відэа.",
    noMomentClipsForThisEpisode: "Пакуль няма момант-кліпаў для гэтага эпізода",
    noNotesOrBookmarksYet: "Нататак або закладак пакуль няма",
    noPasskeysRegisteredOnThisAccount: "На гэтым уліковым запісе пакуль няма зарэгістраваных Passkeys.",
    noPublicItemsAvailableForThis: "Для гэтай стужкі пакуль няма публічных элементаў.",
    noSavedPlaylistsYetCreateYour: "Захаваных плэйлістаў пакуль няма. Стварыце свой першы плэйліст ніжэй.",
    noSavedVocabularyYet: "Захаванага слоўніка пакуль няма",
    noVideosFromFollowedChannelsYet: "Пакуль няма відэа з каналаў, на якія падпісаны",
    noVideosInDatabaseYet: "У базе даных пакуль няма відэа",
    noteContentOrBookmarkLabelCannot: "Змесціва нататкі або подпіс закладкі не можа быць пустым.",
    offlineModeNoInternetConnectionShowing: "Афлайн-рэжым — няма падключэння да інтэрнэту. Паказваюцца захаваныя лакальныя даныя.",
    originalSourceVideoNotFound: "Арыгінальнае зыходнае відэа не знойдзена.",
    playlistNameCannotBeEmpty: "Назва плэйліста не можа быць пустой.",
    playlistNotFound: "Плэйліст не знойдзены.",
    schemaValidationFailed: "Праверка схемы не ўдалася",
    sourceVideoNotFound: "Зыходнае відэа не знойдзена.",
    studyCardNotFound: "Навучальная картка не знойдзена.",
    suggestionNotFound: "Прапанова не знойдзена.",
    thisPlaylistHasNoVideosYet: "У гэтым плэйлісце пакуль няма відэа.",
    timeCapsuleCommentCannotBeEmpty: "Каментар капсулы часу не можа быць пустым.",
    timeCapsuleNotFound: "Капсула часу не знойдзена.",
    uploadingContribution: "Загрузка ўнёску...",
    useVideoOptionsToDownloadOffline: "Скарыстайцеся параметрамі відэа, каб спампаваць афлайн.",
    userSessionNotFound: "Сесія карыстальніка не знойдзена.",
    vocabularyEntryNotFound: "Запіс слоўніка не знойдзены.",
    wordOrPhraseCannotBeEmpty: "Слова або фраза не можа быць пустой.",
  },
  player: {
    follow: "+ Падпісацца",
    msg_1DayAgo: "1 дзень таму",
    about: "Пра",
    active: "актыўны",
    adaptsToVideoSourceResolutionScreen: "Адаптуецца да разрознення крыніцы відэа і экрана",
    advanceLyrics025Seconds: "Паскорыць тэкст на 0.25 секунды",
    audioDubbingTrack: "Аўдыёдарожка дубляжу",
    audioModeActive: "Аўдыёрэжым актыўны",
    audioTrackChanged: "Аўдыёдарожка зменена.",
    authenticationRequired: "Патрабуецца аўтэнтыфікацыя.",
    backToHome: "Назад дадому",
    backToMenu: "Назад да меню",
    backgroundPlay: "Фонавае прайграванне",
    backgroundPlayDisabled: "Фонавае прайграванне выключана",
    backgroundPlayEnabled: "Фонавае прайграванне ўключана",
    beTheFirstToComment: "Будзьце першым, хто пракаментуе!",
    beTheFirstToSuggest: "Будзьце першым, хто прапануе",
    bedtimeModeActiveAutoplayPaused: "Рэжым сну актыўны — аўтапраіграванне на паўзе.",
    best560SecondHighlightMomentsStraight: "Лепшыя вылучэнні 5–60 секунд адразу з роднага плэера",
    bookmarkSaved: "Закладка захавана!",
    brightness: "Яркасць",
    browserWirelessDisplayPickerAvailable: "Даступны выбар бесправаднога дысплея браўзера.",
    bufferingVideo: "Буферызацыя відэа",
    by: "ад",
    canvasStreamIsNotSupportedOn: "Паток Canvas не падтрымліваецца на гэтай прыладзе.",
    captionFileIsInvalidAndCould: "Файл субтытраў няправільны і не можа быць цалкам разабраны.",
    cardTitleEGCharacterName: "Назва карткі (напр. імя персанажа, назва OST...)",
    castTargetPromptCompleted: "Запыт мэты трансляцыі завершаны.",
    cellularNetworkDetectedChoosePlaybackQuality: "Выяўлена сотавая сетка — выберыце якасць прайгравання.",
    character: "Персанаж",
    checkingAudioDubbingTracks: "Праверка аўдыёдарожак дубляжу...",
    clearScreen: "Ачысціць экран",
    clearSearch: "Ачысціць пошук",
    clearXRaySearch: "Ачысціць пошук X-Ray",
    clipContainsSpoilers: "Кліп утрымлівае спойлеры",
    clipDeleted: "Кліп выдалены.",
    clipLinkCopiedToClipboard: "Спасылка на кліп скапіявана ў буфер абмену!",
    clip: "Кліп:",
    clippedBy: "Выразаў",
    closeCard: "Закрыць картку",
    closeComments: "Закрыць каментары",
    closeDescription: "Закрыць апісанне",
    closeDetails: "Закрыць дэталі",
    closeEndScreen: "Закрыць канцавы экран",
    closeFeedback: "Закрыць водгук",
    closeLyricsPanel: "Закрыць панэль тэксту",
    closeMenu: "Закрыць меню",
    closeMiniplayer: "Закрыць мініплэер",
    closeSignLanguageWindow: "Закрыць акно жэставай мовы",
    closeXRay: "Закрыць X-Ray",
    commentDeleted: "Каментар выдалены",
    commentPosted: "Каментар апублікаваны!",
    commentReported: "На каментар паскардзіліся",
    communityClips: "Супольныя кліпы",
    communityTrackContributors: "Аўтары супольных дарожак",
    containsSpoiler: "Утрымлівае спойлер",
    containsSpoilers: "Утрымлівае спойлеры",
    contributionsHub: "Хаб унёскаў →",
    copyFailed: "Капіяванне не ўдалося",
    createShortNow: "Стварыць шортс зараз",
    creatorAuthenticationRequired: "Патрабуецца аўтэнтыфікацыя аўтара.",
    creatorsCanUploadLrcEnhancedLrc: "Аўтары могуць загружаць файлы .LRC, палепшаны LRC (<мм:сс.хх>) або .VTT праз мэнэджар дарожак студыі.",
    dailyShortsLimitReached: "Дасягнуты дзённы ліміт шортсаў",
    danmakuIsDisabledByTheCreator: "Данмаку выключаны аўтарам.",
    danmuColor: "Колер данму:",
    danmuCopied: "Данму скапіявана",
    danmuDisabled: "Данму выключана",
    danmuLiked: "Данму спадабалася",
    danmuPosted: "Данму апублікавана!",
    danmuReported: "На данму паскардзіліся",
    danmuSent: "Данму адпраўлена!",
    danmuUnliked: "Данму больш не падабаецца",
    defaultView: "Выгляд па змаўчанні",
    delayLyrics025Seconds: "Затрымаць тэкст на 0.25 секунды",
    describeTypoTranslationFixOrTiming: "Апішыце памылку, выпраўленне перакладу або зрушэнне часу...",
    describeYourFeedbackOrIssue: "Апішыце ваш водгук або праблему...",
    dislike: "Не падабаецца",
    dismissReminder: "Адхіліць напамінанне",
    donTRecommendThisChannel: "Не рэкамендаваць гэты канал",
    downloadBlockedWiFiOnlyDownload: "Спампоўка заблакавана: палітыка спампоўкі толькі па Wi-Fi актыўная ў сотавай сетцы.",
    editedApprovedByOwner: "Адрэдагавана і ўхвалена ўладальнікам.",
    embedUnavailable: "Убудаванне недаступна",
    embeddingIsNotAllowedForThis: "Убудаванне недазволена для гэтага відэа.",
    endS: "Канец (с)",
    endSeconds: "Канец (секунды)",
    endScreenRecommendations: "Рэкамендацыі канцавога экрана",
    endTimeMustBeGreaterThan: "Час заканчэння павінен быць большы за час пачатку.",
    enterParentalPin: "Увядзіце бацькоўскі PIN",
    errorLoadingMedia: "Памылка загрузкі медыя.",
    exitFullscreen: "Выйсці з поўнаэкраннага рэжыму",
    exitFullscreenKaraokeView: "Выйсці з поўнаэкраннага рэжыму караоке",
    expandPlayer: "Разгарнуць плэер",
    factDescriptionOrContextForThis: "Апісанне факта або кантэкст для гэтай пазнакі часу...",
    failedSendingFeedback: "Не ўдалося адправіць водгук",
    failedToCancelTimeCapsule: "Не ўдалося скасаваць капсулу часу.",
    failedToCaptureVideoFrame: "Не ўдалося захапіць кадр відэа.",
    failedToCreateScreenshotImageFile: "Не ўдалося стварыць файл выявы скрыншота.",
    failedToDeleteClip: "Не ўдалося выдаліць кліп.",
    failedToLoadEmbedPlayer: "Не ўдалося загрузіць убудаваны плэер.",
    failedToLoadLyricsFile: "Не ўдалося загрузіць файл тэксту.",
    failedToLoadLyricsTrack: "Не ўдалося загрузіць дарожку тэксту.",
    failedToLoadShortVideo: "Не ўдалося загрузіць шортс-відэа",
    failedToPostComment: "Не ўдалося апублікаваць каментар",
    failedToRecordVideoLoop: "Не ўдалося запісаць відэа-пятлю.",
    failedToRestartInteractiveStoryPath: "Не ўдалося перазапусціць інтэрактыўны шлях гісторыі.",
    failedToSaveNote: "Не ўдалося захаваць нататку.",
    failedToSaveOffline: "Не ўдалося захаваць афлайн",
    failedToScheduleTimeCapsule: "Не ўдалося запланаваць капсулу часу.",
    failedToSendXRaySuggestion: "Не ўдалося адправіць прапанову X-Ray.",
    failedToUpdateTimeCapsule: "Не ўдалося абнавіць капсулу часу.",
    featuredClip: "Рэкамендаваны кліп",
    follow_2: "Падпісацца",
    followYourFavoriteCreatorsSoTheir: "Падпішыцеся на любімых аўтараў, каб іх кароткія відэа з'яўляліся ў гэтай укладцы.",
    followers: "Падпісчыкі",
    following: "Падпіскі",
    frameSavedToDevice: "Кадр захаваны на прыладзе.",
    fullscreen: "Поўнаэкранны рэжым",
    fullscreenKaraokeMode: "Поўнаэкранны рэжым караоке",
    fullscreenKaraokeMode_2: "Поўнаэкранны рэжым караоке",
    hiddenFromRecommendations: "Схавана з рэкамендацый",
    highlights: "Вылучэнні",
    highlightsReelFinishedPlaying: "Прайграванне роліка вылучэнняў завершана.",
    includeActiveSubtitleOverlay: "Уключыць актыўнае накладанне субтытраў",
    instrumentalMode: "Інструментальны рэжым",
    instrumentalUnavailable: "Інструментальны недаступны",
    invalidCaptionFile: "Няправільны файл субтытраў:",
    invalidVideoId: "Няправільны ID відэа.",
    invalidXRayCardCategory: "Няправільная катэгорыя карткі X-Ray.",
    invalidXRayCardImageUrl: "Няправільны URL выявы карткі X-Ray.",
    jumpTo: "Перайсці да",
    kurotubeClip: "Кліп Чорнай Трубы",
    likeClip: "Лайкнуць кліп",
    likeShort: "Лайкнуць шортс",
    linkCopiedToClipboard: "Спасылка скапіявана ў буфер абмену",
    linkMustBeAValidHttp: "Спасылка павінна быць правільным http(s) URL або ўнутраным маршрутам (/watch/...).",
    loadingAndParsingLyrics: "Загрузка і разбор тэксту...",
    loadingKurotubeEmbedPlayer: "Загрузка ўбудаванага плэера Чорнай Трубы...",
    loadingKurotubeShorts916: "Загрузка шортсаў Чорнай Трубы 9:16...",
    loadingSubtitleLanguages: "Загрузка моў субтытраў...",
    loadingVideo: "Загрузка відэа...",
    locationSetting: "Месца / Налада",
    lockScreen: "Блакаваць экран",
    lockedTapLock: "Заблакавана • Націсніце замак",
    loopMax5s: "Петля (макс. 5 с)",
    loopDuration: "Працягласць пятлі",
    loopThisLine: "Паўтараць гэты радок:",
    lyrics: "Тэкст",
    lyricsFileContentIsEmptyOr: "Змесціва файла тэксту пустое або нечытэльнае.",
    lyricsFormatWarnings: "Папярэджанні пра фармат тэксту",
    manageTimeSettings: "Кіраваць наладамі часу",
    markDanmuAsSpoiler: "Пазначыць данму як спойлер",
    markdownNoteSaved: "Нататка Markdown захавана!",
    markedAsNotInterested: "Пазначана як «Не цікава»",
    mediarecorderRecordingIsNotSupportedOn: "Запіс MediaRecorder не падтрымліваецца ў гэтым браўзеры.",
    minimizeToMiniplayer: "Згарнуць у мініплэер",
    musicOst: "Музыка / OST",
    newText: "Новае",
    nextEpisode: "Наступны эпізод",
    noCastDevicesFoundOnCurrent: "У бягучай сетцы прылад для трансляцыі не знойдзена.",
    noClipsPublishedYet: "Кліпаў пакуль не апублікавана",
    noInstrumentalAudioTrackProvidedBy: "Аўтар не прадаставіў інструментальную аўдыёдарожку.",
    noLiveShortsRightNow: "Зараз няма жывых шортсаў",
    noLyricsTrackYet: "Дарожкі тэксту пакуль няма",
    noMessagesInTheWaitingRoom: "У зале чакання пакуль няма паведамленняў. Прывітайцеся з аўтарам і іншымі гледачамі!",
    noNativeCastReceiverAvailableIn: "У гэтым WebView няма роднага прымача трансляцыі.",
    noShortsFromFollowedChannelsYet: "Пакуль няма шортсаў з каналаў, на якія падпісаны",
    noSyncedLyricsHaveBeenAdded: "Да гэтага відэа пакуль не дададзены сінхранізаваны тэкст.",
    noValidTimestampedLyricLinesFound: "У гэтай дарожцы не знойдзена правільных радкоў тэксту з пазнакамі часу.",
    noXRayCardsMatchYour: "Картак X-Ray, якія адпавядаюць вашаму фільтру, няма.",
    notInterested: "Не цікава",
    noteTheCreatorHasNotUploaded: "Заўвага: аўтар пакуль не загрузіў асобную інструментальную аўдыёдарожку для гэтага відэа.",
    nowShowing: "ЗАРАЗ ПАКАЗВАЕЦЦА",
    onlyTheVideoOwnerCanEdit: "Толькі ўладальнік відэа можа рэдагаваць афіцыйныя карткі X-Ray.",
    onlyTheVideoOwnerCanModerate: "Толькі ўладальнік відэа можа мадэраваць прапановы картак X-Ray.",
    openAnyVideoAndPressThe: "Адкрыйце любое відэа і націсніце кнопку «Кліп» у плэеры, каб выразаць сегмент 5–60 секунд.",
    openSourceVideo: "Адкрыць зыходнае відэа",
    original: "Арыгінал",
    originalAudio: "Арыгінальнае аўдыё",
    originalAudio_2: "Арыгінальнае аўдыё",
    originalBy: "Арыгінал ад ",
    originalVideo: "Арыгінальнае відэа",
    originalVideoResolutionStream: "Паток арыгінальнага разрознення відэа",
    ownerDisabledCapturesForThisVideo: "Уладальнік выключыў здымкі для гэтага відэа.",
    pauseVideo: "Паўза відэа",
    pictureInPictureIsDisabledIn: "Карцінка ў карцінцы выключана ў наладах прайгравання.",
    pictureInPictureUnavailable: "Карцінка ў карцінцы недаступная",
    playClipSegment: "Прайграць сегмент кліпа",
    playShort: "Глядзець шортс",
    playVideo: "Глядзець відэа",
    playbackEnded: "Прайграванне скончана.",
    playbackFeedbackSubmitted: "Водгук пра прайграванне адпраўлены!",
    playbackPosition: "Пазіцыя прайгравання",
    playerSettings: "Налады плэера",
    playingVideo: "Прайграванне відэа.",
    position: "Пазіцыя",
    premiereLive: "Прэм'ера ўжывую",
    premiereWaitingRoom: "ЗАЛА ЧАКАННЯ ПРЭМ'ЕРЫ",
    preparingMedia: "Падрыхтоўка медыя...",
    quickShare: "Хуткі абмен",
    readyToScanForRemotePlayback: "Гатова да сканавання для дыстанцыйнага прайгравання / знешняга дысплея.",
    recordedLoopOutputIsEmptyEnsure: "Вынік запісанай пятлі пусты. Пераканайцеся, што відэа прайграецца і падтрымлівае CORS.",
    reference: "Спасылка",
    rejectedByVideoOwner: "Адхілена ўладальнікам відэа.",
    releaseToMinimize: "Адпусціце, каб згарнуць",
    resetLyricsOffset: "Скінуць зрушэнне тэксту",
    resizeSignLanguageWindow: "Змяніць памер акна жэставай мовы",
    restart: "Перазапусціць",
    retakeFrame: "Перарабіць кадр",
    revealClip: "Паказаць кліп",
    revealVideo: "Паказаць відэа",
    sceneXRay: "X-Ray сцэны",
    scheduledPremiere: "Запланаваная прэм'ера:",
    screenLockedTapLockToUnlock: "Экран заблакаваны. Націсніце замак, каб разблакаваць.",
    screenshotFrame: "Кадр скрыншота",
    screenshotQuickSharingIsActive: "Хуткі абмен скрыншотамі актыўны",
    searchCharactersVoiceActorsMusicOr: "Шукаць персанажаў, акцёраў агучвання, музыку або цікавосткі...",
    searchClipTitleSourceVideoOr: "Шукаць назву кліпа, зыходнае відэа або аўтара...",
    searchClips: "Шукаць кліпы",
    searchShorts: "Шукаць шортсы",
    searchTitleCreatorOrTag: "Шукаць назву, аўтара або #тэг...",
    segments: "Сегменты",
    selectAudioTrack: "Выбраць аўдыёдарожку",
    selectLyricsTrack: "Выбраць дарожку тэксту",
    selectSubtitles: "Выбраць субтытры",
    send: "Адправіць",
    sendComment: "Адправіць каментар",
    sendFeedback: "Адправіць водгук",
    sendShortsFeedback: "Адправіць водгук пра шортсы",
    sent: "Адпраўлена!",
    settingsMenu: "Меню налад",
    shareClip: "Падзяліцца кліпам",
    shortDescription: "Кароткае апісанне",
    shortNotFound: "Шортс не знойдзены",
    shortSubtitleOptionalEGCv: "Кароткі субтытр (неабавязкова, напр. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Патрабуецца кароткае апісанне карткі X-Ray.",
    shortsOptions: "Параметры шортсаў",
    shortsVideoOptions: "Параметры шортс-відэа",
    showAllShorts: "Паказаць усе шортсы",
    showScreenUi: "Паказаць інтэрфейс экрана",
    showShort: "Паказаць шортс",
    showUi: "Паказаць інтэрфейс",
    sign: "Жэст",
    signInToBlock: "Увайдзіце, каб блакаваць",
    signInToFollow: "Увайдзіце, каб падпісвацца",
    signInToLikeClips: "Увайдзіце, каб лайкаць кліпы.",
    signInToReact: "Увайдзіце, каб рэагаваць",
    signInToReport: "Увайдзіце, каб паскардзіцца",
    signInToSaveStoryChoices: "Увайдзіце, каб захоўваць выбары гісторыі.",
    signInToSendPremiereChat: "Увайдзіце, каб адпраўляць чат прэм'еры.",
    signInWithAnActiveAccount: "Увайдзіце з актыўным уліковым запісам, каб кіраваць карткамі X-Ray.",
    signInWithAnActiveAccount_2: "Увайдзіце з актыўным уліковым запісам, каб адправіць прапанову карткі X-Ray.",
    signLanguageInterpreter: "Перакладчык жэставай мовы",
    signLanguageWindowUseArrowKeys: "Акно жэставай мовы (карыстайцеся стрэлкамі для перамяшчэння)",
    skip: "Прапусціць",
    sleepModeActiveAutoPlayPaused: "Рэжым сну актыўны — аўтапраіграванне на паўзе.",
    sleepTimerFinishedPlaybackPaused: "Таймер сну скончаны, прайграванне на паўзе.",
    spoilerGuardActiveTapToReveal: "Ахова ад спойлераў актыўная — націсніце відэа, каб паказаць",
    spoilerGuardIsHidingThisShort: "Ахова ад спойлераў хавае гэты шортс, каб абараніць ваш прагляд.",
    spoilerHeavyVideo: "Відэа з вялікай колькасцю спойлераў",
    startS: "Пачатак (с)",
    startAndEndTimesMustBe: "Час пачатку і заканчэння павінен быць неадмоўным лікам.",
    stopLoop: "Спыніць пятлю",
    style: "Стыль:",
    subOff: "Субтытры выкл.",
    submitToModerationQueue: "Адправіць у чаргу мадэрацыі",
    submittingSuggestion: "Адпраўка прапановы...",
    subtitleFeedback: "Водгук па субтытрах",
    subtitleFeedbackSent: "Водгук па субтытрах адпраўлены!",
    subtitlesChanged: "Субтытры зменены.",
    subtitlesOff: "Субтытры выключаны",
    suggestCard: "Прапанаваць картку",
    suggestXRayCardToCreator: "Прапанаваць картку X-Ray аўтару",
    switchToVideo: "Пераключыцца на відэа",
    switchedBackToOriginalVocals: "Вярнуліся да арыгінальнага вакалу",
    switchedToOriginalAudioText: "Пераключана на арыгінальнае аўдыё і тэкст",
    syncAdjustment: "Карэкцыя сінхранізацыі",
    syncedLyricsKaraoke: "Сінхранізаваны тэкст і караоке",
    syncedLyricsKaraokeMode: "Рэжым сінхранізаванага тэксту і караоке",
    tapPlayToStartPlayback: "Націсніце «Прайграць», каб пачаць прайграванне",
    tapToReveal: "Націсніце, каб паказаць",
    tapToRevealClip: "Націсніце, каб паказаць кліп",
    tapToRevealThisXRay: "Націсніце, каб паказаць гэтую інфармацыю X-Ray",
    theVideoOwnerDisabledFrameLoop: "Уладальнік відэа выключыў захоп кадраў і пятлі для гэтага відэа.",
    theaterMode: "Рэжым кінатэатра",
    thisSdhSubtitleTrackHasA: "У гэтай SDH-дарожцы субтытраў пашкоджаны або няправільны фармат пазнакі часу.",
    thisVideoDoesNotHaveAny: "У гэтага відэа пакуль няма моўных дарожак субтытраў.",
    thisVideoIsMarkedAsSpoiler: "Гэта відэа пазначана аўтарам як з вялікай колькасцю спойлераў.",
    thisVideoOnlyProvidesOriginalAudio: "Гэта відэа дае толькі арыгінальнае аўдыё без дадатковых дарожак дубляжу.",
    thisWebviewDoesNotExposeNative: "Гэты WebView не дае роднага Remote Playback API. Скапіюйце спасылку ніжэй, каб адкрыць на TV або ў знешнім плэеры.",
    timeCapsuleCancelled: "Капсула часу скасавана.",
    timeCapsuleScheduled: "Капсула часу запланавана!",
    timeCapsuleUpdated: "Капсула часу абноўлена.",
    toChat: "У чат",
    toggleSignLanguagePip: "Пераключыць PiP жэставай мовы",
    toggleSubtitles: "Пераключыць субтытры",
    translation: "Пераклад",
    trending: "У трэндзе",
    tryAgain: "Паспрабаваць зноў",
    unavailable: "Недаступна",
    unlockScreen: "Разблакаваць экран",
    unlockViaLevelOrCoinShop: "Разблакаваць праз узровень або краму манет",
    unlockWithPin: "Разблакаваць з PIN",
    unmute: "Уключыць гук",
    upNext: "Далей",
    uploaded: "Загружана",
    verifiedCreator: "Правераны аўтар",
    verifyPinExtend: "Пацвердзіць PIN і падоўжыць",
    videoEnded: "Відэа скончана",
    videoFailedToLoadCheckConnection: "Не ўдалося загрузіць відэа. Праверце злучэнне або перазагрузіце.",
    videoFramePreview: "Папярэдні прагляд кадра відэа",
    videoIsNotReadyToCapture: "Відэа не гатова да захопу.",
    videoLoopSaved: "Відэа-петля захавана.",
    videoMiniplayer: "Мініплэер відэа",
    videoPaused: "Відэа на паўзе",
    videoPaused_2: "Відэа на паўзе.",
    videoPlaying: "Відэа прайграецца",
    videoQuality: "Якасць відэа",
    videoSceneXRay: "X-Ray сцэны відэа",
    videoSourceDoesNotAllowCanvas: "Крыніца відэа не дазваляе запіс Canvas (CORS).",
    videoSourceIsRestrictedByCors: "Крыніца відэа абмежавана CORS, таму кадр не можа быць экспартаваны.",
    viewOriginal: "Глядзець арыгінал",
    viewReset: "Скінуць выгляд",
    vocalsOffInstrumental: "Вакал: выкл. (інструментальны)",
    voiceActor: "Акцёр агучвання",
    volume: "Гучнасць",
    waitingRoomActive: "Зала чакання актыўная",
    watchFull: "Глядзець цалкам",
    watchLater: "Глядзець пазней",
    watchOnKurotube: "Глядзець на Чорнай Трубе",
    watchPartyRoom: "Пакой сумеснага прагляду",
    watching: "глядаць",
    webpCompact: "WebP (кампактны)",
    willPauseAtEndOfEpisode: "Зробіць паўзу ў канцы эпізода",
    writeAComment: "Напісаць каментар...",
    writeALiveChatMessage: "Напісаць паведамленне ў жывы чат...",
    xRayCardSuggestionNotFound: "Прапанова карткі X-Ray не знойдзена.",
    xRayCardSuggestionSentTo: "Прапанова карткі X-Ray адпраўлена ў чаргу праверкі аўтарам.",
    xRayCardTitleIsRequired: "Патрабуецца назва карткі X-Ray.",
    xRayCardTitleMustBe: "Назва карткі X-Ray павінна быць 80 знакаў або менш.",
    xRayVideoInfo: "Інфармацыя X-Ray відэа",
  },
  downloads: {
    allOfflineVideosRemoved: "Усе афлайн-відэа выдалены",
    allOfflineVideosWereRemovedDownload: "Усе афлайн-відэа былі выдалены. Спампуйце любімыя відэа, каб глядзець без мабільных даных.",
    deleteAllDownloadedVideos: "Выдаліць усе спампаваныя відэа?",
    downloadPausedBecauseDownloadOverWi: "Спампоўка на паўзе, бо «Спампоўка толькі па Wi-Fi» уключана пры сотавым злучэнні.",
    downloaded: "Спампавана",
    downloads: "Загрузкі",
    fileSize: "Памер файла",
    formatCodec: "Фармат і кодэк",
    free: "Бясплатна",
    internalAppStorage: "Унутранае сховішча праграмы",
    loadingMoreDownloadedVideos: "Загрузка новых спампаваных відэа...",
    manage: "Кіраваць",
    noDownloadedVideosYet: "Пакуль няма спампаваных відэа",
    noOfflineVideosToPlay: "Няма афлайн-відэа для прайгравання",
    offlineDemoDownloadsRestored: "Афлайн дэма-загрузкі адноўлены",
    offlineFileDetails: "Дэталі афлайн-файла",
    offlineVideoOptions: "Параметры афлайн-відэа",
    playAll: "Глядзець усё",
    playOfflineVideo: "Глядзець афлайн-відэа",
    playingOffline: "Прайграванне афлайн",
    removeFromOfflineStorage: "Выдаліць з афлайн-сховішча",
    restoreOfflineDemoCollection: "Аднавіць афлайн дэма-калекцыю",
    smartRecommendedDownloads: "Разумныя рэкамендаваныя загрузкі",
    storage: "Сховішча",
    targetQuality: "Мэтавая якасць",
    title: "Назва",
    videosBelowCanBePlayedAnytime: "Відэа ніжэй можна глядзець у любы час без інтэрнэту або мабільных даных.",
    wiFiOnlyOn: "Толькі Wi-Fi уключана",
    yesDeleteAll: "Так, выдаліць усё",
  },
  community: {
    attachment: "[Укладанне]",
    add: "+ Дадаць",
    addWatchlist: "+ Дадаць спіс прагляду",
    msg_1Hour: "+1 гадзіна",
    msg_30Coins: "+30 манет",
    msg_1TapFill: "Запаўненне ў 1 націсканне",
    msg_100Completed: "100% выканана",
    msg_15Seconds: "15 секунд",
    msg_2DaysAgo: "2 дні таму",
    msg_25VotingOptions: "2–5 варыянтаў галасавання",
    msg_30Seconds: "30 секунд",
    msg_5DaysAgo: "5 дзён таму",
    msg_5Seconds: "5 секунд",
    msg_60Seconds: "60 секунд",
    accept: "Прыняць",
    acceptRequest: "Прыняць запыт",
    accountIsRestricted: "Уліковы запіс абмежаваны.",
    activeTitles: "Актыўныя назвы",
    addAShortNoteOptional: "Дадаць кароткую нататку (неабавязкова)...",
    addChannels: "Дадаць каналы",
    addPoll: "Дадаць апытанне",
    addToCategory: "Дадаць у катэгорыю",
    addToPlaylist: "Дадаць у плэйліст",
    addYourQuoteComment: "Дадайце свой каментар-цытату...",
    addedToWatchLater: "Дададзена ў «Глядзець пазней»",
    airing: "У ЭФІРЫ",
    airingNow: "У эфіры зараз",
    allHours: "Усе гадзіны",
    allSubscriptions: "Усе падпіскі",
    allowFollowersToParticipateBySending: "Дазволіць падпісчыкам удзельнічаць, адпраўляючы пасты і адказы",
    allowFollowersToSubmitPostsIn: "Дазволіць падпісчыкам адпраўляць пасты ва ўкладку «Пасты»",
    analytics: "Аналітыка",
    animatedGifBannerUploaded: "Анімаваны GIF-банер загружаны!",
    animationAndSeriesCollectionsCuratedBy: "Калекцыі анімацыі і серыялаў, падабраныя аўтарам.",
    animeSeries: "Анімэ / Серыялы",
    animeFanClubsCuratedTopicsChat: "Фан-клубы анімэ, падабраныя тэмы, чаты і падзеі сумеснага прагляду.",
    appearanceIdentityStudioLinks: "Знешні выгляд, асоба і спасылкі студыі",
    approved50Exp: "Ухвалена (+50 EXP)",
    archiveChat: "Архіваваць чат",
    attachImage: "Прымацаваць выяву",
    attachKurotubeVideo: "Прымацаваць відэа Чорнай Трубы",
    attachPhoto: "Прымацаваць фота",
    attachVideo: "Прымацаваць відэа",
    attachedVideo: "Прымацаванае відэа",
    attachment_2: "Укладанне",
    audioDubbing: "Аўдыёдубляж",
    autoPublish: "Аўтапублікацыя",
    autoPublishSchedule: "Расклад аўтапублікацыі",
    automaticallySyncedForEveryVideoAnd: "Аўтаматычна сінхранізуецца для кожнага відэа і шортса, якія вы глядзіце.",
    avatarUpdated: "Аватар абноўлены!",
    backToCircleDirectory: "Назад да каталога кругоў",
    backToMessagesList: "Назад да спісу паведамленняў",
    backToProfileMenu: "Назад да меню профілю",
    backToSeriesHub: "Назад да хаба серыялаў",
    backToToday: "Назад да сёння",
    banFromCircle: "Забараніць у крузе",
    bannedMembers: "Забароненыя ўдзельнікі",
    bannerSafeArea: "Бяспечная зона банера",
    beFriendlyRespectFellowMembersNo: "Будзьце ветлівымі і паважайце іншых удзельнікаў\nБез спойлераў без пазнакі",
    beFriendlyAndRespectFellowMembers: "Будзьце ветлівымі і паважайце іншых удзельнікаў.",
    blockUser: "Заблакаваць карыстальніка",
    bookmarkFavoriteTimestamp: "Закладка любімай пазнакі часу",
    bookmarkMomentStartSec: "Пачатак моманту закладкі (с)",
    braveSoulGoForgeThoseTrending: "Смелая душа! Ідзі куй трэндавыя каментары!",
    broadcasts: "трансляцыі",
    byPopularity: "Па папулярнасці",
    calendar: "Каляндар",
    cannotSanctionTheCircleOwner: "Нельга пакараць уладальніка круга.",
    cannotSendMessageDueToAn: "Нельга адправіць паведамленне з-за актыўнай блакаванні.",
    cannotStartAConversationBecauseOne: "Нельга пачаць размову, бо адзін бок заблакаваў другі.",
    canvasIsUnavailableInNonBrowser: "Canvas недаступны ў небраўзерным асяроддзі.",
    capsuleTimezone: "Часавы пояс капсулы",
    categories: "Катэгорыі",
    categoriesMenu: "Меню катэгорый",
    categoriesOfChannels: "Катэгорыі каналаў",
    categorizeThisChannelForEasierAccess: "Катэгарызуйце гэты канал для лягчэйшага доступу",
    categoryDeleted: "Катэгорыя выдалена.",
    categoryFilter: "Фільтр катэгорый:",
    categoryNameCannotBeEmpty: "Назва катэгорыі не можа быць пустой.",
    categoryOptions: "Параметры катэгорыі",
    categoryTitle: "Назва катэгорыі...",
    categoryUpdated: "Катэгорыя абноўлена!",
    ch: "кан",
    changeBanner: "Змяніць банер",
    changeWatchlistStatus: "Змяніць статус спісу прагляду",
    channelBannerUpdated: "Банер канала абноўлены!",
    channelBio: "Бія канала",
    channelBioMax3000Words: "Бія канала макс. 3000 слоў",
    channelCategoriesUpdated: "Катэгорыі канала абноўлены!",
    channelClub: "Клуб канала",
    channelCommunityLinkCopiedToClipboard: "Спасылка на супольнасць канала скапіявана ў буфер абмену!",
    channelDisplayName: "Адлюстраванае імя канала",
    channelIdentity: "Асоба канала",
    channelLinkCopiedToClipboard: "Спасылка на канал скапіявана ў буфер абмену!",
    channelName: "Назва канала",
    channelNameCannotBeEmpty: "Назва канала не можа быць пустой",
    channelNotFound: "Канал не знойдзены",
    channelSavedToCategory: "Канал захаваны ў катэгорыю!",
    channelUrl: "URL канала",
    channels: "каналы",
    channelsSelected: "каналаў выбрана",
    channelsYouFollowAreHiddenFrom: "Каналы, на якія вы падпісаны, схаваны ад наведвальнікаў",
    chatAttachment: "Укладанне чата",
    chatRoomIsQuietSayHello: "У чаце ціха. Прывітайцеся з удзельнікамі!",
    chatRoomModerationRules: "Мадэрацыя і правілы чата",
    chatRooms: "Чаты",
    choosePhotoFromDevice: "Выбраць фота з прылады",
    chooseVideoToSend: "Выбраць відэа для адпраўкі",
    circleBanRemoved: "Забарона ў крузе знята.",
    circleCategory: "Катэгорыя круга",
    circleInviteCode: "Код запрашэння ў круг",
    circleModerationSettingsSaved: "Налады мадэрацыі круга захаваны!",
    circleName: "Назва круга",
    circleNameIsRequired: "Патрабуецца назва круга.",
    circleNotFound: "Круг не знойдзены.",
    circleOwnerCannotLeaveBeforeDeleting: "Уладальнік круга не можа сысці, пакуль не выдаліць або не перадасць права ўласнасці.",
    circleRules: "Правілы круга",
    circleRules1PerLine: "Правілы круга (1 на радок)",
    circlesCommunities: "Кругі і супольнасці",
    claimEpisodeTranslationOrVoiceDubbing: "Бярыце заданні на пераклад эпізодаў або агучванне, загружайце сваю дарожку і атрымлівайце ўзнагароды гільдыі пасля ўхвалы аўтарам.",
    claimedBy: "Забраў",
    classicBroadcastAlmanac: "Альманах класічных трансляцый",
    clipsMoments: "Кліпы і моманты",
    closeComposer: "Закрыць кампазітар",
    closeForm: "Закрыць форму",
    closeImage: "Закрыць выяву",
    closeOptions: "Закрыць параметры",
    closePreview: "Закрыць папярэдні прагляд",
    collapseReplies: "Згарнуць адказы",
    collectionOfVideosYouHaveLiked: "Калекцыя відэа, якія вам спадабаліся.",
    commentCannotBeEmpty: "Каментар не можа быць пустым.",
    commentOptions: "Параметры каментара",
    commentsDanmaku: "Каментары / Данмаку",
    commentsAreTurnedOffByThe: "Каментары выключаны аўтарам для гэтага відэа.",
    communityRequested: "Запытана супольнасцю",
    communityScoreDistribution: "Размеркаванне ацэнак супольнасці",
    communitySettings: "Налады супольнасці",
    completed: "Завершана",
    connectedLinks: "Звязаныя спасылкі",
    contextNoteOrTranslationStyle: "Кантэкстная нататка або стыль перакладу...",
    contributionNotFound: "Унёсак не знойдзены.",
    contributionsAreDisabledByTheVideo: "Унёскі выключаны ўладальнікам відэа.",
    conversationArchived: "Размова архівавана.",
    conversationNotFound: "Размова не знойдзена.",
    conversations: "Размовы",
    copyInviteCode: "Капіяваць код запрашэння",
    create: "Стварыць",
    createCategory: "Стварыць катэгорыю",
    createCircle: "Стварыць круг",
    createGroup: "Стварыць групу",
    createGroupChat: "Стварыць групавы чат",
    createGroupChatMax50: "Стварыць групавы чат (макс. 50)",
    createNewChatRoom: "Стварыць новы чат",
    createNewCommunityCircle: "Стварыць новы супольны круг",
    createNewPlaylist: "Стварыць новы плэйліст",
    createPoll: "Стварыць апытанне",
    createPoll_2: "Стварыць апытанне",
    createPost: "Стварыць пост",
    createTrackQuest: "Стварыць квэст дарожкі",
    createYourFirstCircleForAnime: "Стварыце свой першы круг для анімэ, тэм абмеркавання або фан-клубаў канала!",
    creatorViewerOnKurotube: "Аўтар і глядач на Чорнай Трубе.",
    creatorLiveStreamsWillAppearHere: "Жывыя стрымы аўтара з'явяцца тут аўтаматычна.",
    creatorQuickTemplates: "Хуткія шаблоны аўтара",
    curatedMultiSeasonEpisodesAutoTracked: "Падабраныя шматсезонныя эпізоды, аўтаадсочванне прагрэсу і кіраванне спісам прагляду.",
    curatedVideoAndAnimationCreatorOn: "Падабраны аўтар відэа і анімацыі на Чорнай Трубе.",
    daytime: "Дзень",
    decline: "Адхіліць",
    declineRequest: "Адхіліць запыт",
    deleteCategory: "Выдаліць катэгорыю",
    deleteComment: "Выдаліць каментар",
    deleteMessage: "Выдаліць паведамленне",
    deletePost: "Выдаліць пост",
    demoteToMember: "Панізіць да ўдзельніка",
    describeTheFocusOfThisCircle: "Апішыце фокус гэтага круга...",
    directMessages: "Прамыя паведамленні",
    discoverSeries: "Адкрыць серыялы",
    discussion: "Абмеркаванне",
    discussionPosted: "Абмеркаванне апублікавана!",
    dislikeComment: "Не падабаецца каментар",
    dismissCard: "Адхіліць картку",
    doesNotMeetSyncOrAudio: "Пакуль не адпавядае стандартам сінхранізацыі або якасці аўдыё.",
    downloadPausedBecauseDownloadOverWi: "Спампоўка на паўзе, бо «Спампоўка толькі па Wi-Fi» уключана ў сотавай сетцы.",
    downloadPausedBecauseDownloadOverWi_2: "Спампоўка на паўзе, бо рэжым «Спампоўка толькі па Wi-Fi» актыўны ў сотавай сетцы.",
    downloadPngMemoryCard: "Спампаваць PNG-картку ўспамінаў",
    downloadVideoSaveOffline: "Спампаваць відэа (захаваць афлайн)",
    dropped: "Кінута",
    dubbingAudioFormatMustBeMp3: "Фармат аўдыё дубляжу павінен быць .mp3, .wav, .ogg, .webm, .m4a або .mp4.",
    dynamicPost: "Дынамічны пост",
    earlier: "Раней",
    editCategory: "Рэдагаваць катэгорыю",
    editCategory_2: "Рэдагаваць катэгорыю",
    editChannel: "Рэдагаваць канал",
    editMessage: "Рэдагаваць паведамленне",
    editPost: "Рэдагаваць пост",
    editPost_2: "Рэдагаваць пост",
    editTimeCapsule: "Рэдагаваць капсулу часу",
    edited: "адрэдагавана",
    editingMessage: "Рэдагаванне паведамлення...",
    emojiReaction: "Эмодзі-рэакцыя",
    enterACircleInviteCode: "Увядзіце код запрашэння ў круг.",
    episodeTitleAndReferenceVideoAre: "Патрабуюцца назва эпізода і спасылачнае відэа.",
    episodes: "эпізодаў",
    episodesWatched: "эпізодаў прагледжана",
    eventNotFound: "Падзея не знойдзена.",
    eventTitle: "Назва падзеі",
    exampleMangaSpoilers: "прыклад: спойлеры-манга",
    exampleMechaAnimeFanClub: "Прыклад: фан-клуб меха-анімэ",
    exampleSpecialEpisodeWatchParty: "Прыклад: сумесны прагляд спецыяльнага эпізода",
    exploreCircles: "Даследаваць кругі",
    exploreVideos: "Даследаваць відэа",
    failedToCreateCircle: "Не ўдалося стварыць круг.",
    failedToCreateEvent: "Не ўдалося стварыць падзею.",
    failedToCreateGroup: "Не ўдалося стварыць групу.",
    failedToCreateQuestRequest: "Не ўдалося стварыць запыт квэста.",
    failedToCreateRoom: "Не ўдалося стварыць пакой.",
    failedToExportMemoryCard: "Не ўдалося экспартаваць картку ўспамінаў.",
    failedToGenerateMemoryPng: "Не ўдалося стварыць PNG успамінаў.",
    failedToImportPlaylistsJson: "Не ўдалося імпартаваць JSON плэйлістаў.",
    failedToInitialize2dCanvasContext: "Не ўдалося ініцыялізаваць 2D-кантэкст Canvas.",
    failedToPostSeriesDiscussion: "Не ўдалося апублікаваць абмеркаванне серыяла.",
    failedToProcessAvatar: "Не ўдалося апрацаваць аватар: ",
    failedToProcessBanner: "Не ўдалося апрацаваць банер: ",
    failedToProcessQuestClaim: "Не ўдалося апрацаваць заяўку на квэст.",
    failedToQuoteRepost: "Не ўдалося зрабіць рэпост з цытатай.",
    failedToRenderMemoryCardPreview: "Не ўдалося адлюстраваць папярэдні прагляд карткі ўспамінаў.",
    failedToRepost: "Не ўдалося зрабіць рэпост.",
    failedToSavePost: "Не ўдалося захаваць пост.",
    failedToSaveProfile: "Не ўдалося захаваць профіль",
    failedToSaveSettings: "Не ўдалося захаваць налады.",
    failedToSendChatRoomMessage: "Не ўдалося адправіць паведамленне ў чат.",
    failedToSendComment: "Не ўдалося адправіць каментар.",
    failedToSendMessage: "Не ўдалося адправіць паведамленне.",
    failedToSendToThisUser: "Не ўдалося адправіць гэтаму карыстальніку.",
    failedToShareVideoToChat: "Не ўдалося падзяліцца відэа ў чаце.",
    failedToUnfollow: "Не ўдалося адпісацца",
    failedToUpdateFollowStatus: "Не ўдалося абнавіць статус падпіскі",
    failedToUpdateMembership: "Не ўдалося абнавіць удзел.",
    failedToUpdateWatchlist: "Не ўдалося абнавіць спіс прагляду.",
    fanForum: "Фан-форум",
    fanForumOpenFollowersCanAlso: "Фан-форум адкрыты — падпісчыкі таксама могуць ствараць пасты.",
    featuredAnimatedSeriesOnKurotube: "Рэкамендаваны анімацыйны серыял на Чорнай Трубе.",
    featuredPostPinnedToTop: "Рэкамендаваны пост замацаваны ўверсе",
    flashbackOfWatchedVideosMomentClips: "Успаміны пра прагледжаныя відэа, момант-кліпы і значкі папярэдніх гадоў",
    followAtLeast1SeriesFirst: "Спачатку падпішыцеся мінімум на 1 серыял, каб экспартаваць расклады ў ваш каляндар (.ics).",
    followCreatorsFirstToAddThem: "Спачатку падпішыцеся на аўтараў, каб дадаць іх у катэгорыю.",
    followThisChannel: "падпісацца на гэты канал",
    followYourFavoriteCreatorsBelowSo: "Падпішыцеся на любімых аўтараў ніжэй, каб яны з'яўляліся ў вашым спісе падпісак і катэгорыях.",
    followedChannelsHaveNoVideoUploads: "У падпісаных каналаў пакуль няма загрузак відэа.",
    followerDiscussionForum: "Форум абмеркавання падпісчыкаў",
    followerPostsEnabled: "Пасты падпісчыкаў уключаны",
    followersFollowingListIsPrivatePer: "Спіс падпісчыкаў і падпісак прыватны паводле налад прыватнасці.",
    followingSeries: "Падпісаны на серыял!",
    fullSchedule: "Поўны расклад",
    gallery: "Галерэя",
    generalTopic: "Агульная тэма",
    generateNewCode: "Стварыць новы код",
    group: "Група",
    groupChat: "Групавы чат",
    groupChatNameIsRequired: "Патрабуецца назва групавога чата.",
    groupChatName: "Назва групавога чата...",
    groupChatsSupportUpTo50: "Групавыя чаты падтрымліваюць да 50 удзельнікаў.",
    haveAnInviteCodeEnterCode: "Ёсць код запрашэння? Увядзіце код...",
    hideFollowingList: "Схаваць спіс падпісак",
    hideSceneStrip: "Схаваць паласу сцэн",
    hideSpoilers: "Схаваць спойлеры",
    highQualityAnimationMusicVideoAnd: "Высокаякасны канал анімацыі, музычных відэа і незалежных дакументальных фільмаў.",
    history: "Гісторыя",
    historyOptions: "Параметры гісторыі",
    image: "Выява",
    imagePreview: "Папярэдні прагляд выявы",
    importJson: "Імпартаваць JSON",
    inProgress: "У працэсе",
    incognitoModeIsActiveCurrentWatches: "Рэжым інкогніта актыўны: бягучыя прагляды і элементы прыватнага сховішча ніколі не дадаюцца ва ўспаміны.",
    incomingMessageRequests: "Уваходныя запыты паведамленняў",
    independentCreativeChannelOnKurotubeShowcasing: "Незалежны творчы канал на Чорнай Трубе, які прадстаўляе арыгінальную анімацыю, J-pop музычныя відэа, дакументальныя фільмы пра закуліссе і эксклюзіўныя візуальныя працы.",
    interactionVisibility: "Узаемадзеянне і бачнасць",
    invalidChatRoomName: "Няправільная назва чата.",
    invalidReleaseTime: "Няправільны час выхаду.",
    invalidSeasonForThisSeries: "Няправільны сезон для гэтага серыяла.",
    inviteCodeIsInvalidOrExpired: "Код запрашэння няправільны або скончыўся.",
    inviteCodeUpdated: "Код запрашэння абноўлены.",
    isNotSomeoneYouFollowAccept: "не той, на каго вы падпісаны. Прыняць запыт паведамлення?",
    isTyping: "друкуе...",
    join: "Далучыцца",
    joinRequestSentToModerators: "Запыт на далучэнне адпраўлены мадэратарам!",
    joinRequests: "Запыты на далучэнне",
    joinRoom: "Далучыцца да пакоя",
    joinThisCircleFirstToSend: "Спачатку далучыцеся да гэтага круга, каб адпраўляць паведамленні.",
    joinedOnOct142025: "Далучыўся 14 кастр. 2025",
    k: "K",
    kickMember: "Выгнаць удзельніка",
    kidsProfileName: "Імя дзіцячага профілю...",
    kurotubeStickers: "Стыкеры Чорнай Трубы",
    kurotubeUser: "Карыстальнік Чорнай Трубы",
    languageAndSubtitleSupportIsAvailable: "Моўная і субтытравая падтрымка даступна на інданезійскай, англійскай (ЗША), англійскай (Вялікабрытанія), японскай, карэйскай, мандарынскай, іспанскай, французскай, нямецкай, партугальскай, арабскай, тайскай, в'етнамскай і рускай мовах.",
    languageAndTrackLabelAreRequired: "Патрабуюцца мова і подпіс дарожкі.",
    languageCodeIsRequired: "Патрабуецца код мовы.",
    latest: "Апошняе",
    latestAnimation: "Апошняя анімацыя",
    levelTier: "Узровень",
    library: "Бібліятэка",
    liked: "Спадабалася",
    likedClip: "Кліп, што спадабаўся",
    likedVideos: "Відэа, што спадабаліся",
    likedVideos_2: "Відэа, што спадабаліся",
    linkCopied: "Спасылка скапіявана!",
    linkVideo: "Звязаць відэа",
    links: "Спасылкі",
    loadingChannel: "Загрузка канала...",
    loadingCircle: "Загрузка круга...",
    loadingCircles: "Загрузка кругоў...",
    loadingComments: "Загрузка каментароў...",
    loadingMemoriesArchive: "Загрузка архіва ўспамінаў...",
    loadingQuestBoard: "Загрузка дошкі квэстаў...",
    loadingSchedule: "Загрузка раскладу...",
    loadingSeries: "Загрузка серыяла...",
    m: "M",
    managePlaylistsInStudio: "Кіраваць плэйлістамі ў студыі",
    markAsSpoiler: "Пазначыць як спойлер",
    markCommentAsSpoiler: "Пазначыць каментар як спойлер",
    markWatched: "Пазначыць прагледжаным",
    maximum9ImagesPerPost: "Максімум 9 выяў на пост.",
    maximumGifFileSizeIs15: "Максімальны памер GIF-файла — 15 МБ",
    member: "Удзельнік",
    memberBannedFromCircle: "Удзельнік забаронены ў крузе.",
    memberKicked: "Удзельнік выгнаны.",
    members: "Удзельнікі",
    membersList: "Спіс удзельнікаў",
    memoriesCategoryFilter: "Фільтр катэгорый успамінаў",
    memoriesTimezone: "Часавы пояс успамінаў",
    memoryCardIsReadyToShare: "Картка ўспамінаў гатова да публікацыі!",
    memoryCardSharingCancelled: "Абмен карткай ўспамінаў скасаваны.",
    message: "Паведамленне",
    messageFilteredSmartFilterBlockedWords: "Паведамленне адфільтравана (разумны фільтр / заблакаваныя словы) — Націсніце, каб паказаць",
    messageRequestAccepted: "Запыт паведамлення прыняты!",
    messageRequestDeclined: "Запыт паведамлення адхілены.",
    messageUpdated: "Паведамленне абноўлена.",
    more: "яшчэ",
    moreInfo: "Больш інфармацыі",
    moreOptions: "Яшчэ параметры",
    mostRelevant: "Найбольш актуальныя",
    mostVideos: "Больш за ўсё відэа",
    mostViewed: "Самыя прагляданыя",
    music: "Музыка",
    muteChatNotifications: "Адключыць апавяшчэнні чата",
    muteRemoved: "Адключэнне гуку знята.",
    muteUser: "Адключыць карыстальніка",
    myCircles: "Мае кругі",
    myClip: "Мой кліп",
    mySubmissions: "Мае падачы",
    new1On1Chat: "Новы чат 1-на-1",
    newCategory: "Новая катэгорыя",
    newCategory_2: "Новая катэгорыя",
    newCategoryCreated: "Новая катэгорыя створана!",
    newPlaylist: "Новы плэйліст",
    newPost: "Новы пост",
    newRoom: "Новы пакой",
    newestReleases: "Найноўшыя рэлізы",
    next: "Далей",
    nextDate: "Наступная дата",
    nextDay: "Наступны дзень",
    nextMonth: "Наступны месяц",
    next_2: "Далей:",
    night: "Ноч",
    noCategoriesYetTapNewCategory: "Катэгорый пакуль няма. Націсніце \"+ Новая катэгорыя\", каб стварыць.",
    noChannelCategoriesYet: "Катэгорый каналаў пакуль няма.",
    noChannelsInThisCategoryYet: "У гэтай катэгорыі пакуль няма каналаў.",
    noCirclesFoundYet: "Кругоў пакуль не знойдзена",
    noCommentsYetBeTheFirst: "Каментароў пакуль няма. Будзьце першым, хто пракаментуе!",
    noCommentsYetBeTheFirst_2: "Каментароў пакуль няма. Будзьце першым!",
    noConversationsInThisTabYet: "У гэтай укладцы пакуль няма размоў.",
    noDiscussionsYet: "Абмеркаванняў пакуль няма.",
    noEpisodesAddedToThisSeason: "Да гэтага сезона пакуль не дададзены эпізоды.",
    noFollowedChannelsYet: "Пакуль няма падпісаных каналаў",
    noHistoryMatchesYourFilters: "Гісторыя не адпавядае вашым фільтрам.",
    noLiveStreamsRightNow: "Зараз няма жывых стрымаў",
    noMatchingCategories: "Адпаведных катэгорый няма.",
    noMatchingSeriesFound: "Адпаведных серыялаў не знойдзена.",
    noMessagesYet: "Паведамленняў пакуль няма",
    noMessagesYetStartAConversation: "Паведамленняў пакуль няма. Пачніце размову або падзяліцеся любімым відэа!",
    noPostsInThisCategoryYet: "У гэтай катэгорыі пакуль няма пастоў.",
    noPostsInThisCircleYet: "У гэтым крузе пакуль няма пастоў.",
    noRequestsMatchingThisFilter: "Запытаў, якія адпавядаюць гэтаму фільтру, няма.",
    noScheduledEpisodesMatchThisFilter: "Запланаваныя эпізоды не адпавядаюць гэтаму фільтру.",
    noSpamHarmfulLinksOrUnmarked: "Без спаму, шкодных спасылак або непазначаных спойлераў.",
    noVideos: "Відэа няма",
    noVideosInThisCollectionYet: "У гэтай калекцыі пакуль няма відэа.",
    noVideosToPlay: "Няма відэа для прайгравання",
    noWatchActivityYet: "Актыўнасці прагляду пакуль няма.",
    noWatchPartyEventsScheduledYet: "Падзей сумеснага прагляду пакуль не запланавана.",
    noWatchlistItemsInThisStatus: "У гэтым статусе няма элементаў спісу прагляду.",
    none: "Няма",
    notAuthorizedToDeleteThisMessage: "Не аўтарызаваны выдаляць гэта паведамленне.",
    notAuthorizedToEditThisPost: "Не аўтарызаваны рэдагаваць гэты пост.",
    notificationPreferenceUpdated: "Налада апавяшчэнняў абноўлена.",
    off0s: "Выкл. (0 с)",
    offAir: "Па-за эфірам",
    oldestReleases: "Найстарэйшыя рэлізы",
    onKurotube: "на Чорнай Трубе",
    onAir: "У ЭФІРЫ",
    ongoing: "Працягваецца",
    onlyCreatorsOrAdminsCanManage: "Толькі аўтары або адміністратары могуць кіраваць серыяламі.",
    onlyTheCircleOwnerCanChange: "Толькі ўладальнік круга можа змяняць ролі мадэратараў.",
    onlyTheCircleOwnerOrModerators: "Толькі ўладальнік круга або мадэратары могуць выконваць гэта дзеянне.",
    onlyTheClaimerOrAnAdmin: "Толькі заяўнік або адміністратар можа вызваліць гэтую заяўку.",
    onlyTheVideoOwnerCanChange: "Толькі ўладальнік відэа можа змяняць дазволы на ўнёскі.",
    onlyTheVideoOwnerOrAn: "Толькі ўладальнік відэа або адміністратар можа ўхваліць/адхіліць гэты ўнёсак.",
    openHistory: "Адкрыць гісторыю",
    openVideoDetails: "Адкрыць дэталі відэа",
    originalPostNotFound: "Арыгінальны пост не знойдзены.",
    pauseHistory: "Паўза гісторыі",
    pendingApproval: "Чакае ўхвалы",
    personalized: "Персаналізавана",
    photo: "Фота",
    photoGallery: "Фотагалерэя",
    pin: "Замацаваць",
    pinChat: "Замацаваць чат",
    pinPost: "Замацаваць пост",
    planToWatch: "Планую глядзець",
    playAll: "Глядзець усё",
    playInShorts: "Глядзець у шортсах",
    playNow: "Глядзець зараз",
    playlistMenu: "Меню плэйліста",
    playlistName: "Назва плэйліста...",
    playlistOptions: "Параметры плэйліста",
    playlistTitle: "Назва плэйліста",
    playlistsExportedToJson: "Плэйлісты экспартаваны ў JSON!",
    pleaseSignInFirstToSave: "Спачатку ўвайдзіце, каб захаваць у спіс прагляду.",
    pleaseSignInFirstToSubmit: "Спачатку ўвайдзіце, каб адправіць унёсак.",
    pleaseSignInFirst: "Спачатку ўвайдзіце.",
    pleaseSignInToFollowThis: "Увайдзіце, каб падпісацца на гэты серыял.",
    pleaseSignInToMarkEpisodes: "Увайдзіце, каб адзначаць эпізоды.",
    pleaseSignInToSubmitA: "Увайдзіце, каб адправіць ацэнку.",
    pollNotFound: "Апытанне не знойдзена.",
    postContainsSpoilers: "Пост утрымлівае спойлеры",
    postContentCannotBeEmpty: "Змесціва поста не можа быць пустым.",
    postDeleted: "Пост выдалены.",
    postLinkCopiedToClipboard: "Спасылка на пост скапіявана ў буфер абмену",
    postLinkCopied: "Спасылка на пост скапіявана!",
    postNewQuest: "Апублікаваць новы квэст",
    postNotFound: "Пост не знойдзены.",
    postOptions: "Параметры поста",
    postPinnedToTopOfFeed: "Пост замацаваны ўверсе стужкі",
    postPinned: "Пост замацаваны.",
    postScheduledForAutomaticPublishing: "Пост запланаваны да аўтаматычнай публікацыі.",
    postUpdated: "Пост абноўлены.",
    posting: "Публікацыя...",
    posts: "Пасты",
    prev: "Наз.",
    previousDate: "Папярэдняя дата",
    previousDay: "Папярэдні дзень",
    previousMonth: "Папярэдні месяц",
    privateApprovalCode: "Прыватны (ухвала / код)",
    privateFollowingList: "Прыватны спіс падпісак",
    privateVideos: "Прыватныя відэа",
    profileAndChannelUpdated: "Профіль і канал абноўлены!",
    publicInstantJoin: "Публічны (імгненнае далучэнне)",
    publicOpenForum: "Публічны • Адкрыты форум",
    publicVideos: "Публічныя відэа",
    publish: "Апублікаваць",
    publishEvent: "Апублікаваць падзею",
    publishFailed: "Публікацыя не ўдалася",
    publishRequest: "Запыт публікацыі",
    questBoard: "Дошка квэстаў",
    questClaimReleased: "Заяўка на квэст вызвалена.",
    questClaimedSubmitYourTrack: "Квэст забраны! Адпраўце сваю дарожку.",
    questRequestPublished: "Запыт квэста апублікаваны!",
    quoteRepostPublished: "Рэпост з цытатай апублікаваны!",
    ratingScoreMustBeBetween1: "Ацэнка павінна быць ад 1 да 10.",
    ratings: "ацэнак",
    recentConversations: "Нядаўнія размовы",
    recentlyAdded: "Нядаўна дададзеныя",
    recentlyFollowed: "Нядаўна падпісаныя",
    recentlySubscribed: "Нядаўна падпісаныя",
    referenceVideoNotFoundInDatabase: "Спасылачнае відэа не знойдзена ў базе даных.",
    refreshMemories: "Абнавіць успаміны",
    rejectionNote: "Нататка пра адхіленне:",
    relatedZone: "Звязаная зона",
    releaseCalendar: "Каляндар выхаду",
    releaseScheduleNotFound: "Расклад выхаду не знойдзены.",
    release: "Выхад:",
    released: "Выпушчана",
    remind: "Нагадаць",
    remindMe: "Нагадаць мне",
    reminded: "Нагадана",
    reminderEnabledYouWillBeNotified: "Напамінанне ўключана! Вы атрымаеце апавяшчэнне, калі выйдзе.",
    reminderRemoved: "Напамінанне выдалена.",
    reminderTurnedOff: "Напамінанне выключана.",
    removeAttachedVideo: "Выдаліць прымацаванае відэа",
    removeFromHistory: "Выдаліць з гісторыі",
    removeFromHistory_2: "Выдаліць з гісторыі",
    removeLink: "Выдаліць спасылку",
    removeNewImage: "Выдаліць новую выяву",
    removeOption: "Выдаліць варыянт",
    removedFromWatchHistory: "Выдалена з гісторыі праглядаў",
    removedFromWatchLater: "Выдалена з «Глядзець пазней»",
    reply: "Адказаць",
    replyAdded: "Адказ дададзены",
    replyToMessage: "Адказаць на паведамленне",
    replyingTo: "Адказ на",
    reportCircle: "Паскардзіцца на круг",
    reportMessage: "Паскардзіцца на паведамленне",
    reportPost: "Паскардзіцца на пост",
    repost: "Рэпост",
    repostPreview: "Папярэдні прагляд рэпоста",
    repostedToFeed: "Рэпост у стужку!",
    requestDeclined: "Запыт адхілены.",
    requestNotFound: "Запыт не знойдзены.",
    requestToJoin: "Запыт на далучэнне",
    resetDraft: "Скінуць чарнавік",
    resetDraft_2: "Скінуць чарнавік",
    resumeHistory: "Працягнуць гісторыю",
    rsvpCancelled: "RSVP скасаваны.",
    rules1PerLine: "Правілы (1 на радок)",
    saveChanges: "Захаваць змены",
    saveChannelToCategory: "Захаваць канал у катэгорыю",
    saveChannelTo: "Захаваць канал у...",
    saveToWatchLater: "Захаваць у «Глядзець пазней»",
    savedOffline: "Захавана афлайн",
    savedPlaylistsArePrivate: "Захаваныя плэйлісты прыватныя",
    savedTitles: "Захаваныя назвы",
    savedToWatchLater: "Захавана ў «Глядзець пазней»",
    scheduleAsTimeCapsuleConfidentialUntil: "Запланаваць як капсулу часу (канфідэнцыйна да разблакавання)",
    schedulePost: "Запланаваць пост",
    scheduleRelease: "Запланаваць выхад",
    scheduleWatchParty: "Запланаваць сумесны прагляд",
    searchCategories: "Шукаць катэгорыі",
    searchCategories_2: "Шукаць катэгорыі...",
    searchCategory: "Шукаць катэгорыю",
    searchCircleNameOrTopic: "Шукаць назву круга або #тэму...",
    searchConversations: "Шукаць размовы",
    searchConversations_2: "Шукаць размовы...",
    searchInChat: "Шукаць у чаце",
    searchKurotubeVideosToAttach: "Шукаць відэа Чорнай Трубы для прымацавання...",
    searchMessagesOrVideoTitles: "Шукаць паведамленні або назвы відэа...",
    searchNameOrUsername: "Шукаць імя або @імя карыстальніка...",
    searchPosts: "Шукаць пасты",
    searchPostsOrTopics: "Шукаць пасты або тэмы...",
    searchSeriesOrTag: "Шукаць серыял або #тэг...",
    searchUsersToDm: "Шукаць карыстальнікаў для DM...",
    searchVideoOrLanguage: "Шукаць відэа або мову...",
    searchVideoTitle: "Шукаць назву відэа...",
    searchVideoTitlesOrCreatorsIn: "Шукаць назвы відэа або аўтараў у гісторыі...",
    seasonNotFound: "Сезон не знойдзены.",
    seasonTitleIsRequired: "Патрабуецца назва сезона.",
    seasonsArchiveWatchlist: "Архіў сезонаў і спіс прагляду",
    selectAVideoForWatchParty: "Выберыце відэа для сумеснага прагляду.",
    selectAtLeast1OtherMember: "Выберыце мінімум яшчэ 1 удзельніка, каб стварыць групавы чат.",
    selectOrStartAChat: "Выберыце або пачніце чат",
    selectVideo: "Выбраць відэа",
    sendMessage: "Адправіць паведамленне",
    sendRealTime1On1: "Адпраўляйце паведамленні 1-на-1 у рэальным часе або стварайце групы да 50 удзельнікаў з абменам відэа Чорнай Трубы.",
    sendRoomMessage: "Адправіць паведамленне ў пакой",
    seriesCatalog: "Каталог серыялаў",
    seriesNotFound: "Серыял не знойдзены.",
    seriesSpotlight: "У ЦЭНТРЫ УВАГІ СЕРЫЯЛ",
    seriesTitleIsRequired: "Патрабуецца назва серыяла.",
    seriesLevelDiscussionIsSeparateFrom: "Абмеркаванне на ўзроўні серыяла асобнае ад каментароў асобных эпізодаў і данмаку.",
    shareAClipAnimeTheoryOr: "Падзяліцеся кліпам, анімэ-тэорыяй або наступным абнаўленнем...",
    shareAPreviewTheoryOrNext: "Падзяліцеся папярэднім праглядам, тэорыяй або наступным абнаўленнем...",
    shareAnnouncementsProductionClipsOrQuestions: "Падзяліцеся абвесткамі, вытворчымі кліпамі або пытаннямі...",
    shareLink: "Падзяліцца спасылкай",
    shareMemoryCard: "Падзяліцца карткай ўспамінаў",
    sharePost: "Падзяліцца постам",
    shareTheoriesOrSeriesLevelReview: "Падзяліцеся тэорыямі або аглядам на ўзроўні серыяла...",
    shareToDynamicPostsFeed: "Падзяліцца ў стужцы дынамічных пастоў",
    shareVideoLink: "Падзяліцца спасылкай на відэа",
    shareVideoToChatPost: "Падзяліцца відэа ў чат / пост",
    showAllCategories: "Паказаць усе катэгорыі",
    showOrHideSceneStrip: "Паказаць або схаваць паласу сцэн",
    shows: "Шоу",
    signInToClaimRequests: "Увайдзіце, каб забіраць запыты.",
    signInToCreateAPlaylist: "Увайдзіце, каб стварыць плэйліст.",
    signInToCreateASubtitle: "Увайдзіце, каб стварыць запыт на субтытры/дубляж.",
    signInToDiscussThisSeries: "Увайдзіце, каб абмяркоўваць гэты серыял.",
    signInToEnableReleaseReminders: "Увайдзіце, каб уключыць напамінанні пра выхад.",
    signInToExportFollowedSeries: "Увайдзіце, каб экспартаваць каляндар падпісаных серыялаў.",
    signInToFollowThisSeries: "Увайдзіце, каб падпісацца на гэты серыял.",
    signInToLikePosts: "Увайдзіце, каб лайкаць пасты.",
    signInToManageYourWatchlist: "Увайдзіце, каб кіраваць вашым спісам прагляду",
    signInToMarkEpisodeProgress: "Увайдзіце, каб адзначаць прагрэс эпізодаў.",
    signInToRateThisSeries: "Увайдзіце, каб ацэньваць гэты серыял.",
    signInToReviewContributions: "Увайдзіце, каб правяраць унёскі.",
    signInToSave: "Увайдзіце, каб захаваць",
    signInToSaveToWatch: "Увайдзіце, каб захаваць у «Глядзець пазней»",
    signInToSaveToYour: "Увайдзіце, каб захаваць у ваш спіс прагляду.",
    signInToSendVideosTo: "Увайдзіце, каб адпраўляць відэа ў прамыя або групавыя чаты.",
    signInToSharePosts: "Увайдзіце, каб дзяліцца постамі.",
    signInToUpvoteRequests: "Увайдзіце, каб галасаваць за запыты.",
    signInToUpvote: "Увайдзіце, каб галасаваць.",
    signInToViewFollowedChannels: "Увайдзіце, каб глядзець падпісаныя каналы",
    signInToVoteInPolls: "Увайдзіце, каб галасаваць у апытаннях.",
    signInToYourKurotubeAccount: "Увайдзіце ў ваш уліковы запіс Чорнай Трубы, каб адпраўляць прамыя паведамленні і далучацца да групавых чатаў у рэальным часе.",
    simulcastReleaseCalendar: "Каляндар адначасовага выхаду",
    slowModeSeconds: "Павольны рэжым (секунды)",
    sortBy: "Сартаваць па",
    start1On1Chat: "Пачаць чат 1-на-1",
    startWatchingAnyVideoOrShort: "Пачніце глядзець любое відэа або шортс — ваша актыўнасць з'явіцца тут.",
    startsAt: "Пачынаецца ў",
    subProfileWithKidFriendlyContent: "Падпрофіль з фільтрам кантэнту для дзяцей",
    submitTrack: "Адправіць дарожку",
    subscriptionOptions: "Параметры падпіскі",
    subscriptionsExportedToOpml: "Падпіскі экспартаваны ў OPML",
    subscriptionsFeed: "Стужка падпісак",
    subtitleDubbingQuestBoard: "Дошка квэстаў субтытраў і дубляжу",
    subtitleFileHasNoValidDialogue: "У файле субтытраў няма правільных рэплік.",
    subtitleFormatMustBeVttSrt: "Фармат субтытраў павінен быць .vtt, .srt або .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Націсніце на любую вылучаную дату, каб праверыць выхады",
    tapCardForProfileFullCatalog: "Націсніце картку для профілю і поўнага каталога",
    targetEpisode: "Мэтавы эпізод",
    targetUserNotFound: "Мэтавы карыстальнік не знойдзены.",
    targetVideo: "Мэтавае відэа",
    targetVideoNotFound: "Мэтавае відэа не знойдзена.",
    tellViewersAboutYourChannelAnd: "Раскажыце гледачам пра ваш канал і расклад загрузак...",
    the15MinutePostEditWindow: "15-хвіліннае акно рэдагавання поста скончылася.",
    theAccountOwnerHasHiddenSaved: "Уладальнік уліковага запісу схаваў захаваныя плэйлісты паводле сваіх налад прыватнасці.",
    theChannelOwnerHasTemporarilyDisabled: "Уладальнік канала часова выключыў пасты ад падпісчыкаў.",
    theCreatorDisabledCommunityContributionsFor: "Аўтар выключыў супольныя ўнёскі для гэтага відэа.",
    thisRequestHasAlreadyBeenFulfilled: "Гэты запыт ужо выкананы.",
    thisUserDoesNotAcceptIncoming: "Гэты карыстальнік не прымае ўваходныя паведамленні.",
    timeCapsule: "Капсула часу",
    timeCapsuleMode: "Рэжым капсулы часу",
    timeCapsuleUnlockTime: "Час разблакавання капсулы часу",
    timeCapsuleCommentContentIsLocked: "Змесціва каментара капсулы часу заблакавана да часу разблакавання.",
    today: "СЁННЯ",
    toggleWatchlist: "Пераключыць спіс прагляду",
    tomorrow1200: "Заўтра 12:00",
    tonight1900: "Сёння вечарам 19:00",
    topComments: "Топ-каментары",
    topRated: "Найлепш ацэненыя",
    topic: "Тэма",
    topicTag: "Тэг тэмы",
    totalEpisodes: "Усяго эпізодаў",
    trackType: "Тып дарожкі",
    translateComment: "Перакласці каментар",
    tryChangingYourSearchKeywordsOr: "Паспрабуйце змяніць ключавыя словы пошуку або выбраць фільтр «Усё».",
    unableToOpenConversation: "Не ўдалося адкрыць размову.",
    unableToOpenDmConversation: "Не ўдалося адкрыць DM-размову.",
    unclaim: "Вызваліць",
    unfollow: "Адпісацца",
    unfollowedSeries: "Адпісаліся ад серыяла.",
    unsupportedFormatChoosePngJpgJpeg: "Непадтрымліваемы фармат. Выберыце .png, .jpg, .jpeg, .heic або .gif",
    upTo9Images: "Да 9 выяў",
    uploadImage: "Загрузіць выяву",
    user: "Карыстальнік",
    videoFeed: "Відэастужка",
    videoLinkCopied: "Спасылка на відэа скапіявана!",
    videoOptions: "Параметры відэа",
    videoRemovedFromWatchHistory: "Відэа выдалена з гісторыі праглядаў.",
    videoSentToNewChat: "Відэа адпраўлена ў новы чат!",
    videoSharedToConversation: "Відэа падзелена ў размове!",
    videoSharedToDynamicPostsFeed: "Відэа падзелена ў стужцы дынамічных пастоў!",
    videosYouSavedToWatchLater: "Відэа, якія вы захавалі на «Глядзець пазней».",
    videosYouWatchWillAutomaticallyAppear: "Відэа, якія вы глядзіце, аўтаматычна з'явяцца тут.",
    viewChannel: "Паглядзець канал →",
    viewFullWeeklySchedule: "Паглядзець поўны тыднёвы расклад",
    viewKurowrapped: "Паглядзець KuroWrapped",
    viewPlaylist: "Паглядзець плэйліст",
    viewPlaylistDetails: "Паглядзець дэталі плэйліста",
    viewSeries: "Паглядзець серыял",
    viewVideo: "Паглядзець відэа",
    viewVideoFeed: "Паглядзець відэастужку",
    viewer: "глядач",
    viewingFollowersList: "Прагляд спісу падпісчыкаў",
    visual: "Візуальна:",
    vote: "Галасаваць",
    votes: "галасоў",
    votes_2: "Галасы",
    watchHistory: "Гісторыя праглядаў",
    watchHistoryIsEmpty: "Гісторыя праглядаў пустая",
    watchHistoryRecordingPaused: "Запіс гісторыі праглядаў на паўзе.",
    watchHistoryRecordingResumed: "Запіс гісторыі праглядаў адноўлены.",
    watchParty: "Сумесны прагляд",
    watchPartyEventTitleIsRequired: "Патрабуецца назва падзеі сумеснага прагляду.",
    watchPartyScheduleCreated: "Расклад сумеснага прагляду створаны!",
    watchSeries: "Глядзець серыял",
    watching: "Гляджу",
    watchlist: "Спіс прагляду",
    watchlistCompletion: "Завяршэнне спісу прагляду",
    watchlistStatus: "Статус спісу прагляду",
    watchlistStatus_2: "Статус спісу прагляду",
    watchlistUpdated: "Спіс прагляду абноўлены",
    whenYouWatchAnimeCreateHighlight: "Калі вы сёння глядзіце анімэ, ствараеце вылучэнні або разблакуеце значкі, гэтыя моманты з'явяцца зноў у гэтую дату ў наступным годзе.",
    wordFilterCommaSeparated: "Фільтр слоў (праз коску)",
    words: "слоў",
    writeAConfidentialMessageForThe: "Напішыце канфідэнцыйнае паведамленне для будучыні...",
    writeAMessageOrAttachMedia: "Спачатку напішыце паведамленне або прымацуйце медыя.",
    writeAMessageAttachAnImage: "Напішыце паведамленне, прымацуйце выяву або выберыце відэа для адпраўкі.",
    writeAMessage: "Напісаць паведамленне...",
    writeAReply: "Напісаць адказ...",
    writeYourPostContentFirst: "Спачатку напішыце змесціва поста",
    yesterday: "Учора",
    you: "Вы",
    youAreBannedFromThisCircle: "Вы забаронены ў гэтым крузе.",
    youAreNotAMemberOf: "Вы не з'яўляецеся ўдзельнікам гэтай размовы.",
    youCannotBlockOrMuteYour: "Вы не можаце блакаваць або адключаць свой уласны ўліковы запіс.",
    youCannotEditThisMessage: "Вы не можаце рэдагаваць гэта паведамленне.",
    youCannotMessageYourOwnAccount: "Вы не можаце пісаць свайму ўласнаму ўліковаму запісу.",
    youDoNotHavePermissionTo: "У вас няма дазволу рэдагаваць серыялы, якія належаць іншаму аўтару.",
    youHaveNotSubmittedAnyContributions: "Вы пакуль не адправілі ніводнага ўнёску.",
    youLeftTheCircle: "Вы пакінулі круг.",
    yourAccountIsCurrentlyRestricted: "Ваш уліковы запіс зараз абмежаваны.",
    yourAccountIsSuspendedAndCannot: "Ваш уліковы запіс прыпынены і не можа выконваць сацыяльныя ўзаемадзеянні.",
    yourCategory: "Ваша катэгорыя",
    yourCustomPlaylistsAndWatchLater: "Вашы карыстальніцкія плэйлісты і калекцыя «Глядзець пазней».",
    yourRating110: "Ваша ацэнка (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] выяўлена",
    speakerLabelsDetected: " • Выяўлены меткі гаворачых",
    areAutoDetected: " выяўляюцца аўтаматычна).",
    atOnce: " адразу.",
    selectChannelVideo: "-- Выберыце відэа канала --",
    optional: "(Неабавязкова)",
    addEpisodeToSeason: "+ Дадаць эпізод у сезон",
    addOption: "+ Дадаць варыянт",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: нізкалатэнтная жывая трансляцыя адразу з камеры з токенамі пакояў для кожнага аўтара.",
    msg_100Standard: "100 (стандарт)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live або Livepeer Studio: прымае RTMP-патокаў з OBS/мабільных праграм і распаўсюджвае HLS (.m3u8) URL у плэер Чорнай Трубы.",
    msg_250Strict: "250 (строгі)",
    msg_3MeanwhileUseThePremiereFeature: "3. Між тым, выкарыстоўвайце функцыю прэм'еры вышэй для сінхранізаваных сумесных праглядаў з залай чакання і рэальным жывым чатам.",
    msg_30QuickTest: "30 (хуткі тэст)",
    aRevokedApiKeyCannotBe: "Адкліканы API-ключ нельга павярнуць. Стварыце новы ключ.",
    aRevokedWebhookCannotBeRe: "Адкліканы вэбхук нельга ўключыць зноў.",
    aBExperimentStarted: "A/B-эксперымент пачаўся!",
    aBExperiments: "A/B-эксперыменты",
    aBExperimentsTitleThumbnail: "A/B-эксперыменты (назва і мініяцюра)",
    aVDurationDelta: "Розніца працягласці аўдыё/відэа",
    accountSuspensionBan: "Прыпыненне ўліковага запісу (бан)",
    activeEventsOnVideo: "Актыўныя падзеі на відэа",
    activeThumbnailPreview: "Актыўны папярэдні прагляд мініяцюры",
    addCard: "Дадаць картку",
    addChapter: "Дадаць раздзел",
    addCharacterVoiceActorMusicLocation: "Дадайце на таймлайн звесткі пра персанажа, акцёра агучвання, музыку, месца і цікавыя факты",
    addDescription: "Дадаць апісанне",
    addDetails: "Дадаць падрабязнасці",
    addEndScreen: "Дадаць канцавы экран",
    addEventToTimeline: "Дадаць падзею на таймлайн",
    addFromGallery: "Дадаць з галерэі",
    addOption_2: "Дадаць варыянт",
    addRecordingLocationAndChooseA: "Дадайце месца запісу і выберыце зону катэгорыі Чорнай Трубы",
    addShortsAudio: "Дадаць аўдыё Шортсаў",
    addToPlaylist: "Дадаць у плэйліст",
    addVideoInfoTrivia: "Дадаць інфармацыю пра відэа і цікавыя факты",
    addVideoInteractions: "Дадаць узаемадзеянні з відэа",
    addWebhookSubscription: "Дадаць падпіску на вэбхук",
    additionalEvidenceNoteOptional: "Дадатковая нататка з доказамі (неабавязкова)",
    adminOnly: "Толькі для адміністратара.",
    ageRestriction18Only: "Узроставае абмежаванне (толькі 18+)",
    aiContentDisclosed: "AI-кантэнт раскрыты",
    allAlbums: "Усе альбомы",
    allChannelVideos: "Усе відэа канала",
    allInteractionsDisabled: "Усе ўзаемадзеянні адключаны",
    allTime: "За ўвесь час",
    allVisibility: "Уся бачнасць",
    allowCamera: "Дазволіць камеру",
    allowCameraAndMicrophoneAccessTo: "Дазвольце доступ да камеры і мікрафона, каб пачаць запіс Шортсаў.",
    allowCameraAndMicrophoneSoLive: "Дазвольце доступ да камеры і мікрафона, каб папярэдні прагляд у прамым эфіры заставаўся актыўным.",
    allowEmbeddingEmbedOembed: "Дазволіць убудаванне (Embed і oEmbed)",
    allowOtherCreatorsToUseAudio: "Дазволіць іншым аўтарам выкарыстоўваць аўдыё або кліпы для рэміксаў Шортсаў.",
    allowPartnerCreatorsToCollaborateAnd: "Дазволіць партнёрскім аўтарам супрацоўнічаць і звязваць гэта відэа.",
    allowReactionBarAndFloatingReactions: "Дазволіць панэль рэакцый і ўсплывальныя рэакцыі ўздоўж таймлайна відэа.",
    allowReactionDuets: "Дазволіць дуэты-рэакцыі",
    allowTheDislikeFeedbackButtonTo: "Дазволіць кнопцы зваротнай сувязі «не падабаецца» з’яўляцца пад плэерам.",
    allowThisVideoToBeEmbedded: "Дазволіць убудоўваць гэта відэа на знешнія сайты праз бясхромнае ўбудаванне, oEmbed і RSS.",
    allowViewersToCapturePngWebp: "Дазволіць гледачам захопліваць кадры PNG/WebP або запісваць кароткія цыклы з гэтага відэа.",
    allowViewersToClip560s: "Дазволіць гледачам выразаць сегменты па 5–60 с, каб дзяліцца імі на старонцы кліпа.",
    allowViewersToRecordSideBy: "Дазволіць гледачам запісваць відэа-рэакцыі побач або ў рэжыме «карцінка ў карцінцы» з пазначэннем першакрыніцы.",
    allowViewersToSubmitCommunitySubtitles: "Дазволіць гледачам дасылаць супольныя субтытры або дарожкі дубляжу для гэтага відэа.",
    allowViewersToWriteAndDiscuss: "Дазволіць гледачам пісаць і абмяркоўваць у раздзеле каментарыяў.",
    alreadyLiveAiredNow: "Ужо ў прамым эфіры / выйшла зараз",
    alteredOrSyntheticAiContent: "Зменены або сінтэтычны AI-кантэнт",
    alternativeVideoResolution: "Альтэрнатыўнае дазвол відэа",
    alternativeVideoTrackLabel: "Метка альтэрнатыўнай відэадарожкі",
    anAiUsageDisclosureLabelWill: "Да звестак пра відэа будзе далучана метка раскрыцця выкарыстання AI.",
    anIssueOccurredWhileLoadingThe: "Падчас загрузкі панэлі Студыі «Чорная Труба» адбылася памылка.",
    analyticsTimeRange: "Дыяпазон часу аналітыкі",
    analyzingVideo: "Аналіз відэа...",
    anyoneCanDiscover: "Кожны можа знайсці",
    apiWebhookUsageMetricsLiveData: "Метрыкі выкарыстання API і вэбхукаў (жывыя даныя)",
    apiKeyCreatedSaveItNow: "API-ключ створаны. Захавайце яго зараз, бо ён паказваецца толькі адзін раз.",
    apiKeyName: "Назва API-ключа",
    apiKeyNameCannotBeEmpty: "Назва API-ключа не можа быць пустой.",
    apiKeyNotFoundOrDoes: "API-ключ не знойдзены або не належыць вам.",
    apiKeyPermanentlyRevoked: "API-ключ назаўсёды адкліканы.",
    apiKeyRotatedThePreviousKey: "API-ключ павернуты. Папярэдні ключ быў неадкладна дэактываваны.",
    appealApproved: "Апеляцыя ўхвалена",
    appealReason: "Прычына апеляцыі",
    appealReasonIsRequired: "Прычына апеляцыі абавязковая.",
    appealRecordNotFound: "Запіс апеляцыі не знойдзены.",
    appealSentToAdminModerationTeam: "Апеляцыя адпраўлена камандзе мадэрацыі адміністратара",
    appears: "З’яўляецца",
    applyVisibility: "Ужыць бачнасць",
    applyWinner: "Ужыць пераможцу",
    approvePublishCard: "Ухваліць і апублікаваць картку",
    approveShow: "Ухваліць і паказаць",
    asset: "Актыў:",
    attachYourChannelVideoOptional: "Прымацуйце відэа вашага канала (неабавязкова)",
    attributes: "Атрыбуты",
    audience: "Аўдыторыя",
    audienceRetentionCurvePerSecond: "Крывая ўтрымання аўдыторыі (за секунду)",
    audioDescriptionAd: "Аўдыёапісанне (AD)",
    audioDescriptionAdTracksMustBe: "Дарожкі аўдыёапісання (AD) павінны быць тыпу аўдыё.",
    audioDubbingInstrumentalTrack: "Дарожка дубляжу / інструментальная дарожка",
    audioDubbingLanguage: "Мова аўдыёдубляжу",
    audioDubbingTracks: "Дарожкі аўдыёдубляжу",
    audioSyncOffsetMilliseconds: "Зрушэнне сінхранізацыі аўдыё ў мілісекундах",
    audioTrackLabel: "Метка аўдыёдарожкі",
    audioTrackLabelEGEnglish: "Метка аўдыёдарожкі (напрыклад, англійскі дубляж / аўдыёапісанне)",
    audio: "Аўдыё:",
    auditHistory: "Гісторыя аўдыту",
    authenticationScopes: "Аўтэнтыфікацыя і вобласці",
    authenticationIsRequiredToManageThe: "Для кіравання API аўтара патрабуецца аўтэнтыфікацыя.",
    autoSelectTimerSeconds: "Таймер аўтавыбару (секунды)",
    avgLatency: "Сярэдняя затрымка",
    avgViews: "сяр. праглядаў",
    avgWatch: "Сяр. прагляд:",
    back1Second: "Назад на 1 секунду",
    backFromDescription: "Назад з апісання",
    backToStudioCameraGallery: "Назад да камеры і галерэі Студыі",
    backdrop: "Фон",
    bearerApiKeyForEndpointTest: "Bearer API-ключ для тэсту канцавой кропкі",
    bestPublishingHours: "Лепшыя гадзіны публікацыі",
    blockDanmakuSender: "Заблакаваць аўтара данмаку",
    blockUser: "Заблакаваць карыстальніка",
    brandSponsorPartnerNameOptional: "Назва брэнда / партнёра-спонсара (неабавязкова)",
    broadcastPremiereDetails: "Падрабязнасці трансляцыі і прэм’еры",
    broadcastTitle: "Назва трансляцыі",
    broadcastTitleCannotBeEmpty: "Назва трансляцыі не можа быць пустой.",
    broadcastVisibility: "Бачнасць трансляцыі",
    browserWebviewWebrtcSupport: "Падтрымка WebRTC у браўзеры / WebView:",
    bulkChangeVisibility: "Масавая змена бачнасці",
    bulkChangeZone: "Масавая змена зоны",
    by: "Аўтар",
    calloutText: "Тэкст вынаскі",
    calls: "выклікі",
    cameraHidden: "Камера схаваная",
    cameraIsNotReadyEnableCamera: "Камера не гатовая. Уключыце дазвол на доступ да камеры для запісу.",
    camera: "Камера:",
    cancelCheck: "Скасаваць праверку",
    cancelEdit: "Скасаваць рэдагаванне",
    cancelTimer: "Скасаваць таймер",
    cannotRotateTheSecretOnA: "Нельга змяніць сакрэт адкліканага вэбхука.",
    cardTargetVideo: "Відэа-цэль карткі",
    cardsEndScreens: "Карткі і канцавыя застаўкі",
    changeSchedule: "Змяніць расклад",
    channelAnalytics: "Аналітыка канала",
    chapter: "Раздзел",
    chapterEditorTimeline: "Рэдактар раздзелаў (шкала часу)",
    chapterMarker: "Маркер раздзела",
    chapterName: "Назва раздзела",
    chapterTitle: "Загаловак раздзела",
    checkCancelledYouCanRetryAnytime: "Праверка скасавана. Вы можаце паўтарыць у любы час, не страціўшы чарнавік.",
    checkVideoQualityBeforePublishing: "Праверце якасць відэа перад публікацыяй",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Правярае метаданыя, мініяцюру, накладанне/хуткасць субтытраў, цёмныя кадры відэа і ўзровень гуку на прыладзе перад публікацыяй. Толькі крытычныя праблемы блакуюць публікацыю; прыватныя чарнавікі заўсёды можна захаваць.",
    choiceOptions24Options: "Варыянты выбару (2–4 варыянты)",
    chooseARecordingLimitFrom15: "Выберыце ліміт запісу ад 15 да 180 секунд",
    chooseAVideoFrameOrUpload: "Выберыце кадр відэа або загрузіце ўласную выяву",
    chooseFileFromDevice: "Выбраць файл з прылады...",
    chooseMp3AudioFromDevice: "Выбраць MP3 / аўдыя з прылады",
    chunkedUploadQueue: "Чарга загрузкі па частках",
    cleanChannelStatus: "Чысты статус канала",
    clearLanguageSearch: "Ачысціць пошук па мове",
    clearLocation: "Ачысціць месцазнаходжанне",
    clicks: "Клікі:",
    clipLinkCopied: "Спасылка на кліп скапіявана!",
    clipPublished: "Кліп апублікаваны!",
    clipTitle: "Назва кліпа",
    closeAudioPicker: "Закрыць выбар аўдыя",
    closeBroadcastDetails: "Закрыць падрабязнасці трансляцыі",
    closeDurationModal: "Закрыць акно працягласці",
    closeKurotubeStudio: "Закрыць Студыю «Чорная Труба»",
    closeLiveBroadcast: "Закрыць жывую трансляцыю",
    closeLiveModal: "Закрыць акно жывога эфіру",
    closePost: "Закрыць публікацыю",
    closeShortsCamera: "Закрыць камеру шортсаў",
    collaboration: "Супрацоўніцтва",
    collaborationCommentsClipsReactionDuetRemix: "Супрацоўніцтва, каментарыі, кліпы, рэакцыя-дуэт, рэмікс і данмаку",
    commaSeparatedTagsAnimeAction: "Тэгі праз коску (Анімэ, Экшан...)",
    commentModerationUpdated: "Мадэрацыя каментарыяў абноўлена",
    comments: "каментарыі",
    comments_2: "Каментарыі",
    community: "Супольнасць",
    communityViewerPermissions: "Дазволы супольнасці і гледачоў",
    communityContributionReviewQueue: "Чарга праверкі ўнёскаў супольнасці",
    communityContributionsSubDub: "Унёскі супольнасці (субтытры і дубляж)",
    communityGuidelinesViolation: "Парушэнне правілаў супольнасці",
    communityPostPublished: "Публікацыя супольнасці апублікавана",
    communityPostPublished_2: "Публікацыя супольнасці апублікавана!",
    confirmReject: "Пацвердзіць адхіленне",
    connectingDeviceCamera: "Падключэнне камеры прылады...",
    connectingLiveCamera: "Падключэнне камеры жывога эфіру...",
    contentIsIntendedForGeneralAudiences: "Змесціва прызначана для шырокай аўдыторыі, падлеткаў або дарослых.",
    contributionRejectedWithReasonSentTo: "Унёсак адхілены, прычына адпраўлена аўтару.",
    contributor: "Аўтар унёску:",
    controlWhoCanSeeThisVideo: "Кіруйце тым, хто можа бачыць гэта відэа",
    copiedToClipboard: "Скапіявана ў буфер абмену",
    copy: "Капіяваць",
    copyClipLink: "Капіяваць спасылку на кліп",
    copyCurl: "Капіяваць cURL",
    copyTheLinkAboveManually: "Скапіруйце спасылку вышэй уручную.",
    correct: "Правільна",
    couldNotDecodeInThisBrowser: "Не ўдалося дэкадаваць у гэтым браўзеры",
    coverImageUrl: "URL вокладкі",
    createATitleTypeToMention: "Стварыце загаловак (увядзіце @, каб згадаць канал)",
    createAVertical916Upload: "Стварыць вертыкальную загрузку 9:16",
    createClip: "Стварыць кліп",
    createClip560s: "Стварыць кліп (5–60 с)",
    createCommunityPost: "Стварыць публікацыю супольнасці",
    createNewApiKey: "Стварыць новы ключ API",
    createNewPlaylist: "Стварыць новы плэйліст",
    createNewSeries: "Стварыць новы серыял",
    createPost: "Стварыць публікацыю",
    creating: "Стварэнне...",
    creatorApiRestEndpointTester: "Тэстар канцавых кропак REST API аўтара",
    creatorApiWebhooksIntegrationAnalytics: "API аўтара, вэбхукі і аналітыка інтэграцый",
    creatorChannelNotFoundForThis: "Канал аўтара не знойдзены для гэтага ўліковага запісу.",
    creatorOriginalWork: "Арыгінальная праца аўтара",
    creatorStudioMenu: "Меню Студыі аўтара",
    critical: "Крытычна",
    criticalIssuesFoundDuringPreFlight: "Падчас перадпалётнай праверкі QA знойдзены крытычныя праблемы.",
    customThumbnailPngJpgWebp: "Уласная мініяцюра (PNG / JPG / WebP)",
    d: "д",
    danmakuModerationUpdated: "Мадэрацыя данмаку абноўлена",
    decisionPointBranch: "Пункт рашэння (галіна)",
    decisionTypeToAppeal: "Тып рашэння для апеляцыі",
    declarePaidSponsorshipsOrBrandPartnerships: "Дэкларуйце платныя спонсарствы або партнёрствы з брэндамі",
    defaultPublicationZone: "Зона публікацыі па змаўчанні",
    deleteCard: "Выдаліць картку",
    deleteChapter: "Выдаліць раздзел",
    deleteCommunityPost: "Выдаліць публікацыю супольнасці",
    deleteEndScreen: "Выдаліць канцавую застаўку",
    deletePlaylist: "Выдаліць плэйліст",
    deletePost: "Выдаліць публікацыю",
    deleteSelected: "Выдаліць выбранае",
    deleteSeries: "Выдаліць серыял",
    deleteVideo: "Выдаліць відэа",
    delta: "Дэльта",
    devicePhoto: "Фота з прылады",
    directViewersToOtherEpisodesOr: "Напраўляйце гледачоў да іншых эпізодаў або відэа на вашым канале",
    disableC: "Адключыць C",
    displayFloatingLiveCommentsDirectlyOver: "Паказваць плывучыя жывыя каментарыі проста паверх відэаплэера.",
    doNotAttachAVideo: "Не далучаць відэа",
    doesNotMeetTrackQualityStandards: "Не адпавядае стандартам якасці трэка.",
    donTShowThisVideoTo: "Не паказваць гэта відэа гледачам малодшым за 18 гадоў.",
    draft: "ЧАРНАВІК",
    draftHidden: "Чарнавік (схаваны)",
    draftSaved: "Чарнавік захаваны",
    dragClipEnd: "Перацягніце канец кліпа",
    dragClipStart: "Перацягніце пачатак кліпа",
    dragTheScrubberToPreviewLyrics: "Перацягніце паўзунок, каб папярэдне праглядзець час тэксту...",
    dubbedAlternativeVersion: "Дубляваная / альтэрнатыўная версія",
    eGOriginalWorkLicensePermission: "напр., дазвол на ліцэнзію арыгінальнай працы або кантэкст кліпа",
    edit: "Рэдагаваць",
    editApprove: "Рэдагаваць і зацвердзіць",
    editApproveXRaySuggestion: "Рэдагаваць і зацвердзіць прапанову X-Ray",
    editTracks: "Рэдагаваць і трэкі",
    editStreamDetails: "Рэдагаваць падрабязнасці стрыму",
    editThumbnail: "Рэдагаваць мініяцюру",
    editVideoThumbnail: "Рэдагаваць мініяцюру відэа",
    editXRayCard: "Рэдагаваць картку X-Ray",
    effects: "Эфекты",
    enableADisclosureLabelIfVisuals: "Уключыце пазнаку раскрыцця, калі візуальныя матэрыялы, галасы або рэалістычныя сцэны былі створаны з дапамогай AI.",
    enableCameraMicrophone: "Уключыць камеру і мікрафон",
    enableIfTheVideoCoversPlot: "Уключыце, калі відэа раскрывае канцоўку сюжэта; гледачы з уключанай абаронай ад спойлераў атрымаюць папярэджанне перад праглядам папярэдніх праглядаў/каментарыяў.",
    end: "Канец",
    endScreenTargetVideo: "Відэа-цэль канцавой застаўкі",
    endScreens: "Канцавыя застаўкі",
    endpointsCopyExamples: "Канцавыя кропкі і прыклады для капіявання",
    enterAtLeast2PollOptions: "Увядзіце мінімум 2 варыянты апытання.",
    enterBroadcastOrPremiereTitle: "Увядзіце назву трансляцыі або прэм’еры...",
    episodeAddedToSeason: "Эпізод дададзены ў сезон!",
    episodeTitle: "Назва эпізода",
    errorsRateLimit: "Памылкі / ліміт хуткасці",
    eventType: "Тып падзеі",
    events: "Падзеі:",
    exampleEpicClimaxBattleMoment: "Прыклад: эпічны момант кульмінацыйнай бітвы!",
    exampleNewEpisodeQACasual: "Прыклад: пытанні і адказы пра новы эпізод, нефармальны чат...",
    exampleStudioAnimediaId: "Прыклад: ID Студыі Animedia",
    experiments: "эксперыменты",
    explainWhyThisModerationDecisionShould: "Тлумачце, чаму гэта рашэнне мадэрацыі варта перагледзець...",
    failedToAddEpisode: "Не ўдалося дадаць эпізод.",
    failedToAddSeason: "Не ўдалося дадаць сезон.",
    failedToApplyBulkAction: "Не ўдалося прымяніць масавае дзеянне.",
    failedToApplyWinner: "Не ўдалося прымяніць пераможцу.",
    failedToApproveContribution: "Не ўдалося зацвердзіць унёсак.",
    failedToCopyText: "Не ўдалося скапіяваць тэкст.",
    failedToCreateApiKey: "Не ўдалося стварыць ключ API.",
    failedToCreateClip: "Не ўдалося стварыць кліп.",
    failedToCreatePlaylist: "Не ўдалося стварыць плэйліст.",
    failedToCreateSeries: "Не ўдалося стварыць серыял.",
    failedToCreateWebhook: "Не ўдалося стварыць вэбхук.",
    failedToDeletePlaylist: "Не ўдалося выдаліць плэйліст.",
    failedToDeletePost: "Не ўдалося выдаліць публікацыю.",
    failedToDeleteSeries: "Не ўдалося выдаліць серыял.",
    failedToDeleteTrack: "Не ўдалося выдаліць трэк.",
    failedToDeleteXRayCard: "Не ўдалося выдаліць картку X-Ray.",
    failedToGenerateAiSubtitles: "Не ўдалося згенераваць субтытры AI.",
    failedToImportShortVideo: "Не ўдалося імпартаваць кароткае відэа.",
    failedToLoadStudioApiData: "Не ўдалося загрузіць даныя API Студыі.",
    failedToLoadStudioManagementData: "Не ўдалося загрузіць даныя кіравання студыяй.",
    failedToModerateComment: "Не ўдалося мадэраваць каментарый.",
    failedToModerateDanmaku: "Не ўдалося мадэраваць данмаку.",
    failedToPrepareVideoDraft: "Не ўдалося падрыхтаваць чарнавік відэа.",
    failedToProcessGalleryVideo: "Не ўдалося апрацаваць відэа з галерэі.",
    failedToProcessSuggestion: "Не ўдалося апрацаваць прапанову.",
    failedToProcessXRaySuggestion: "Не ўдалося апрацаваць прапанову X-Ray.",
    failedToPublishPost: "Не ўдалося апублікаваць публікацыю.",
    failedToReachWebhookEndpointCheck: "Не ўдалося дасягнуць канцавой кропкі вэбхука (праверце CORS / падключэнне да сервера).",
    failedToReadVideoFileMetadata: "Не ўдалося прачытаць метаданыя відэафайла.",
    failedToRejectContribution: "Не ўдалося адхіліць унёсак.",
    failedToReorderCards: "Не ўдалося змяніць парадак картак.",
    failedToRevokeApiKey: "Не ўдалося адклікаць ключ API.",
    failedToRevokeWebhook: "Не ўдалося адклікаць вэбхук.",
    failedToRollbackToBaseline: "Не ўдалося вярнуцца да базавай версіі.",
    failedToRotateApiKey: "Не ўдалося змяніць ключ API.",
    failedToRotateWebhookSecret: "Не ўдалося змяніць сакрэт вэбхука.",
    failedToRunPreFlightQa: "Не ўдалося запусціць перадпалётны аналіз медыя QA.",
    failedToSaveABExperiment: "Не ўдалося захаваць A/B эксперымент.",
    failedToSaveInteractiveEvent: "Не ўдалося захаваць інтэрактыўную падзею.",
    failedToSaveLyrics: "Не ўдалося захаваць тэкст песні.",
    failedToSaveReleaseSchedule: "Не ўдалося захаваць расклад выпуску.",
    failedToSaveShortRecording: "Не ўдалося захаваць запіс шортса.",
    failedToSaveVideoChanges: "Не ўдалося захаваць змены відэа.",
    failedToSaveXRayCard: "Не ўдалося захаваць картку X-Ray.",
    failedToSaveXRayEdit: "Не ўдалося захаваць рэдагаванне X-Ray.",
    failedToSubmitAppeal: "Не ўдалося адправіць апеляцыю.",
    failedToTriggerWebhookEvent: "Не ўдалося выклікаць падзею вэбхука.",
    failedToUpdateExperimentStatus: "Не ўдалося абнавіць статус эксперымента.",
    failedToUpdateStatus: "Не ўдалося абнавіць статус.",
    failedToUpdateWebhookStatus: "Не ўдалося абнавіць статус вэбхука.",
    failedToUploadTrack: "Не ўдалося загрузіць трэк.",
    failedToUploadVideoFile: "Не ўдалося загрузіць відэафайл.",
    filterAnalyticsVideo: "Фільтраваць аналітычнае відэа",
    filterAttachedTracksList: "Фільтраваць спіс далучаных трэкаў",
    filterLanguages: "Фільтраваць мовы...",
    filterThumbnailTranslationsList: "Фільтраваць спіс перакладаў мініяцюраў",
    filterTracks: "Фільтраваць трэкі...",
    filterVideoType: "Фільтраваць тып відэа",
    filterVisibility: "Фільтраваць бачнасць",
    filters: "Фільтры",
    fixSuggestion: "Прапанова выпраўлення:",
    flip: "Перавярнуць",
    forward1Second: "Наперад на 1 секунду",
    frameLoopCapture: "Захоп кадраў і цыкла",
    frameSamplingUnsupportedCorsBlocked: "Выбарка кадраў не падтрымліваецца / CORS заблакаваны",
    generatingThumbnailSprite: "Стварэнне мініяцюры і спрайта...",
    goLive: "У эфір",
    h: "г",
    heart: "Сэрца",
    hidden: "Схаваны",
    hideDraft: "Схаваць чарнавік",
    homeCardPreview: "Папярэдні прагляд карткі галоўнай",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Я азнаёміўся(-лася) з някрытычнымі папярэджаннямі ніжэй і ўсё роўна хачу дазволіць публікацыю гэтага відэа.",
    importLrcVttFileToPreview: "Імпартаваць файл .LRC / .VTT для папярэдняга прагляду",
    impressions: "Паказы:",
    inClientWebviewSpaModeHttp: "У рэжыме кліенцкага WebView/SPA дастаўкі HTTP POST на знешнія канцавыя кропкі выкарыстоўваюць прамы fetch і падпарадкоўваюцца палітыцы CORS канцавой кропкі прызначэння. У разгортваннях Cloud Functions дастаўкі выконваюцца сервер-сервер без абмежаванняў CORS.",
    inVideoCards: "Карткі ў відэа",
    indonesianDubbing: "Інданезійскі дубляж",
    integrationNameEGObsAutomation: "Назва інтэграцыі (напр., аўтаматызацыя OBS)",
    interactiveEventSaved: "Інтэрактыўная падзея захавана!",
    interactiveTimelineEditor: "Інтэрактыўны рэдактар шкалы часу",
    interactiveVideoBranchingQuizPoll: "Інтэрактыўнае відэа (галінаванне, віктарына, апытанне)",
    interactiveVideoAnalytics: "Аналітыка інтэрактыўнага відэа",
    intro: "Уступ",
    invalidFile: "Няправільны файл.",
    invalidShortVideoFormat: "Няправільны фармат кароткага відэа.",
    isThisVideoMadeForKids: "Гэта відэа зроблена для дзяцей? (Абавязкова)",
    issueApiKey: "Выдаць ключ API",
    jumpSec: "Скачок (с)",
    kuroAnalytics: "Аналітыка Чорнага",
    kurotubeCreator: "Аўтар «Чорнай Трубы»",
    kurotubeCreatorChannel: "Канал аўтара «Чорнай Трубы».",
    kurotubeGuest: "Госць «Чорнай Трубы»",
    kurotubeStudioEncounteredAnError: "У Студыі «Чорная Труба» адбылася памылка",
    kurotubeStudioManagementTools: "Інструменты кіравання Студыяй «Чорная Труба»",
    kurotubeStudioModes: "Рэжымы Студыі «Чорная Труба»",
    kurotubeStudioOnlyDisplaysRealMetrics: "Студыя «Чорная Труба» паказвае толькі рэальныя метрыкі вашых праглядаў, часу прагляду, каментарыяў і падпісак. Загружайце і глядзіце свае відэа, каб пачаць запіс тэлеметрыі.",
    kurotubeZoneCategory: "Зона / катэгорыя «Чорнай Трубы»",
    last30Days: "Апошнія 30 дзён",
    last7Days: "Апошнія 7 дзён",
    last90Days: "Апошнія 90 дзён",
    lastUsed: "Апошняе выкарыстанне:",
    licenseDistributionRights: "Ліцэнзія і правы на распаўсюджванне",
    lighting: "Асвятленне",
    likes: "падабаецца",
    limit: "Ліміт",
    liveAudio: "Жывы гук",
    liveInteractionModerationSyncedSettings: "Жывое ўзаемадзеянне і мадэрацыя (сінхранізаваныя налады)",
    liveReadinessPremiereSchedule: "Гатоўнасць да эфіру і расклад прэм’еры",
    liveStreamingStatus: "Статус жывой трансляцыі",
    liveTelemetryStatisticalVerdict: "Жывая тэлеметрыя і статыстычная выснова",
    location: "Месцазнаходжанне",
    locationContentZone: "Месцазнаходжанне і зона змесціва",
    locationZone: "Месцазнаходжанне • Зона",
    lyricsJapanese: "Тэкст песні (японская)",
    lyricsContentOrFileIsEmpty: "Тэкст песні або файл пусты.",
    lyricsLabelEGRomajiEnglish: "Пазнака тэксту (напр., ромадзі + пераклад на англійскую)",
    lyricsLanguage: "Мова тэксту песні",
    lyricsTrackLabel: "Пазнака трэка тэксту песні",
    madeForKids: "Зроблена для дзяцей",
    madeSpecificallyForKids: "Зроблена спецыяльна для дзяцей",
    mainThumbnail: "Галоўная мініяцюра",
    manageContentPlaylists: "Кіраваць змесцівам і плэйлістамі",
    manageInteractionsCollaboration: "Кіраваць узаемадзеяннем і супрацоўніцтвам",
    manageSha256HashedApiKeys: "Кіруйце ключамі API з хэшам SHA-256, канцавымі кропкамі REST з абмежаваннем хуткасці і вэбхукамі з подпісам HMAC-SHA256.",
    manageStudio: "Кіраваць студыяй",
    markAsInstrumentalTrackFor1: "Пазначыць як інструментальны трэк (для рэжыму караоке ў 1 націск)",
    markAsSpoilerFollowsSpoilerGuard: "Пазначыць як спойлер (па правілах абароны ад спойлераў)",
    markClipAsSpoiler: "Пазначыць кліп як спойлер",
    markThisVideoAsGreatFor: "Пазначце гэта відэа як выдатнае для моўнай практыкі з рэжымам навучання, захопам слоўніка з субтытраў і паўторам радкоў.",
    markVideoAsSpoilerHeavy: "Пазначыць відэа як з вялікай колькасцю спойлераў",
    max3ThumbnailVariants2Title: "Макс. 3 варыянты мініяцюр і 2 варыянты загалоўкаў • значнасць Z-тэста 95% + ахоўны парог утрымання",
    maxRetries: "Макс. паўтораў:",
    mediaMetadataCheckBeforePublishing: "Праверка медыя і метаданых перад публікацыяй",
    mentionChannel: "Згадаць канал",
    messageCannotBeEmpty: "Паведамленне не можа быць пустым.",
    mic: "Мікрафон",
    microphoneMuted: "Мікрафон выключаны",
    minSamplesVariant: "Мін. выбарак / варыянт:",
    moderationWarning: "Папярэджанне мадэрацыі",
    more: "Яшчэ",
    moveDown: "Перамясціць уніз",
    moveUp: "Перамясціць уверх",
    moveZone: "Перамясціць зону",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV або MKV • аўтаматычна адкрывае экран «Дадаць падрабязнасці»",
    multiPartSeries: "Шматсерыйны серыял",
    mute: "Выключыць гук",
    muted: "Гук выключаны",
    myVideoContainsPaidPromotion: "Маё відэа ўтрымлівае платную рэкламу",
    newApiKeyShownOnceOnly: "Новы ключ API (паказваецца толькі адзін раз)",
    newEpisodeDraftViaApi: "Новы чарнавік эпізода праз API",
    newPlaylistName: "Назва новага плэйліста",
    newPlaylistVisibility: "Бачнасць новага плэйліста",
    newSeries: "Новы серыял",
    newShort: "Новы шортс",
    newUpdateFromKurotubeStudio: "Новае абнаўленне ад Студыі «Чорная Труба»!",
    newUpload: "Новая загрузка",
    newUploadsAndInteractionsAreDisabled: "Новыя загрузкі і ўзаемадзеянні адключаны, пакуль адміністратар не зацвердзіць вашу апеляцыю.",
    newVideo: "Новае відэа",
    noActiveABExperimentsYet: "Пакуль няма актыўных A/B эксперыментаў. Адкрыйце рэдактар відэа ў «Маіх відэа», каб пачаць тэставанне варыянтаў.",
    noApiKeysYetCreateYour: "Пакуль няма ключоў API. Стварыце першы ключ вышэй, каб атрымаць доступ да канцавых кропак Creator REST.",
    noChaptersYetClickAddChapter: "Пакуль няма раздзелаў. Націсніце «Дадаць раздзел», каб падзяліць відэа на сегменты.",
    noCommentsOnYourVideosYet: "Пакуль няма каментарыяў да вашых відэа.",
    noCommunityPostsForYourChannel: "Пакуль няма публікацый супольнасці для вашага канала.",
    noCommunityXRaySuggestionsAwaiting: "Няма прапаноў X-Ray ад супольнасці, якія чакаюць праверкі.",
    noCompletePlaybackSessionsYetTo: "Пакуль няма завершаных сесій прайгравання для пабудовы крывой утрымання. Паглядзіце адно з вашых відэа на старонцы прагляду некалькі секунд, каб запісаць рэальныя выбаркі.",
    noDanmakuOnYourVideosYet: "Пакуль няма данмаку на вашых відэа.",
    noEndScreenVideoRecommendationsYet: "Пакуль няма рэкамендацый відэа для канцавой застаўкі.",
    noIncomingContributionsForYourVideos: "Пакуль няма ўваходных унёскаў для вашых відэа.",
    noInteractiveCardsScheduledAtAny: "Пакуль няма інтэрактыўных картак, запланаваных на які-небудзь час.",
    noInteractiveEventsDecisionQuizPoll: "Пакуль не запісана інтэрактыўных падзей (рашэнне/віктарына/апытанне) або адказаў гледачоў.",
    noInteractiveEventsYet: "Пакуль няма інтэрактыўных падзей.",
    noMatchingChannelsFound: "Супадаючых каналаў не знойдзена.",
    noPlaylistsYetCreateYourFirst: "Пакуль няма плэйлістаў. Стварыце свой першы плэйліст ніжэй.",
    noPremiereSchedulesYet: "Пакуль няма запланаваных прэм’ер",
    noRealAnalyticsDataYet: "Пакуль няма рэальных аналітычных даных",
    noSavedPlaylistsYet: "Пакуль няма захаваных плэйлістаў.",
    noSessionRecordsInThisCategory: "Пакуль няма запісаў сесій у гэтай катэгорыі.",
    noValidLyricsTimestampsFoundUse: "Не знойдзена сапраўдных часавых пазнак тэксту (выкарыстоўвайце фармат LRC [хх:сс.хх] або VTT).",
    noValidSubtitleTimeCuesFound: "Не знойдзена сапраўдных часавых пазнак субтытраў (падтрымліваюцца VTT, SRT, ASS).",
    noVideosInThisFilter: "Няма відэа ў гэтым фільтры",
    noVideosOnThisChannelYet: "Пакуль няма відэа на гэтым канале",
    noWebhookEventDeliveriesYet: "Пакуль няма даставак падзей вэбхука.",
    noXRayCardSuggestionsSubmitted: "Пакуль не адпраўлена прапаноў картак X-Ray для вашых відэа.",
    noXRayCardsForThis: "Пакуль няма картак X-Ray для гэтага відэа.",
    noItIsNotMadeFor: "Не, яно не зроблена для дзяцей",
    nodeJsExpressWebhookHmacSha256: "Праверка HMAC-SHA256 вэбхука Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Някрытычныя папярэджанні пацверджаны. Відэа гатова да публікацыі.",
    officialAnimatedSeries: "Афіцыйны анімацыйны серыял.",
    on: "УКЛ",
    onlyAdminsOrModeratorsCanExecute: "Толькі адміністратары або мадэратары могуць выконваць дзеянні мадэрацыі.",
    onlyAdminsOrModeratorsCanProcess: "Толькі адміністратары або мадэратары могуць апрацоўваць апеляцыі.",
    onlyTheSha256HashIs: "У базе даных захоўваецца толькі хэш SHA-256. Калі страціце ключ, змяніце яго.",
    openAnyVideoInTheContent: "Адкрыйце любое відэа ва ўкладцы «Змесціва» або «Рэдагаванне і трэкі», затым усталюйце бачнасць «Запланавана / Прэм’ера».",
    openQa: "Адкрыць QA",
    openWaitingRoom: "Адкрыць пакой чакання",
    option: "Варыянт",
    optionalImageUrlHttpsOr: "Неабавязковы URL выявы (https://... або ./...)",
    optionalLinkHttpsOrWatch: "Неабавязковая спасылка (https://... або /watch/...)",
    orient: "Арыентацыя",
    originalVideoLanguage: "Арыгінальная мова відэа",
    paidPromotionBrand: "Платная рэклама і брэнд",
    pasteYourBearerApiKeyKrt: "Устаўце свой ключ Bearer API (krt_live_...)",
    pathsCompleted: "шляхоў завершана",
    pause: "Паўза",
    paused: "На паўзе",
    percentageOfViewersRetainedUpTo: "Адсотак гледачоў, якія засталіся да кожнай часавай пазнакі, на аснове рэальных выбарак прайгравання.",
    personalizedAdsCertainFeaturesWillBe: "Персаналізаваная рэклама і некаторыя функцыі будуць абмежаваны дзеля бяспекі дзяцей.",
    pick: "Выбраць",
    pickAQuickPhotoOrUpload: "Выберыце хуткае фота або загрузіце з галерэі:",
    pickDeviceVideo: "Выбраць відэа з прылады",
    pickVideoFromGalleryDeviceStorage: "Выбраць відэа з галерэі / сховішча прылады",
    playlistCreated: "Плэйліст створаны",
    playlistDeleted: "Плэйліст выдалены",
    playlistNameEGEpisodes1: "Назва плэйліста (напр., калекцыя эпізодаў 1–12)",
    playlistNameEGFavoriteAnime: "Назва плэйліста (напр., любімае анімэ 2026)",
    playlistTitleCannotBeEmpty: "Назва плэйліста не можа быць пустой.",
    playlistVisibility: "Бачнасць плэйліста",
    pleaseSignInFirstToAccess: "Калі ласка, спачатку ўвайдзіце, каб атрымаць доступ да Студыі «Чорная Труба».",
    pleaseWriteYourAppealReasonFirst: "Калі ласка, спачатку напішыце прычыну апеляцыі.",
    poll: "Апытанне",
    pollOptions: "Варыянты апытання",
    popularChoicePaths: "Папулярныя шляхі выбару:",
    post: "Публікацыя",
    postAttachment: "Укладанне публікацыі",
    postDeleted: "Публікацыя выдалена",
    practice: "Практыка",
    practiceMode: "РЭЖЫМ ПРАКТЫКІ",
    preFlightQaAnalysisCancelledVideo: "Аналіз перадпалётнай QA скасаваны. Чарнавік відэа застаўся ў бяспецы.",
    preFlightQaCompletedWithSome: "Перадпалётная QA завершана з некаторымі някрытычнымі папярэджаннямі.",
    preFlightQaReady: "Перадпалётная QA гатова",
    prePublishPreFlightQa: "Перадпублікацыйная перадпалётная QA",
    premiereVideosFeatureACountdownWaiting: "Відэа прэм’ер маюць пакой чакання з адлікам і жывы чат у рэальным часе перад пачаткам прайгравання.",
    premieresScheduledReleases: "Прэм’еры і запланаваныя выпускі",
    preparingAddDetailsScreen: "Падрыхтоўка экрана «Дадаць падрабязнасці»...",
    preparingThumbnails: "Падрыхтоўка мініяцюраў...",
    preview: "Папярэдні прагляд",
    previewFrom: "Папярэдні прагляд з",
    primaryThumbnailDefault: "Асноўная мініяцюра (па змаўчанні)",
    private: "Прыватнае",
    privateVideoDraftTitle: "Назва прыватнага чарнавіка відэа",
    privateDraft: "прыватны / чарнавік",
    proposer: "Прапанаваў:",
    public: "публічнае",
    public_2: "Публічнае",
    publicCommunityCircleFeed: "Публічная • стужка супольнасці і кола",
    publishClip: "Апублікаваць кліп",
    publishPost: "Апублікаваць публікацыю",
    publishVideosToCompareReleaseHour: "Публікуйце відэа, каб параўнаць эфектыўнасць гадзіны выпуску.",
    published: "Апублікавана",
    publishing: "Публікацыя...",
    qaReportIsStaleReRun: "Справаздача QA састарэла • паўтарыце перад публікацыяй",
    questionOrInteractiveChoicePrompt: "Пытанне або інтэрактыўны выбар...",
    queueHistory: "Чарга і гісторыя",
    quizAccuracy: "Дакладнасць віктарыны:",
    quizAnswerExplanationShownAfterViewer: "Тлумачэнне адказу на віктарыну паказваецца пасля адказу гледача...",
    quotaOnDeviceProcessing: "Квота і апрацоўка на прыладзе",
    range: "дыяпазон",
    range15180Seconds: "дыяпазон 15–180 секунд",
    rateLimitErrorSchemaWebhookHmac: "Ліміт хуткасці, схема памылак і праверка HMAC вэбхука",
    reRunQa: "Паўтарыць QA",
    readyToEditDetails: "Гатова да рэдагавання падрабязнасцей",
    readyToSaveOnUploadSave: "Гатова да захавання пры загрузцы / захаванні",
    realMultiViewerLiveStreamingIs: "Рэальная шматгледацкая жывая трансляцыя не імітуецца і не падробліваецца ў гэтым лакальным асяроддзі WebView, бо трансляцыя RTMP/HLS або WebRTC патрабуе знешняга сервера прыёму і SFU/CDN.",
    realTimeAnalytics: "Аналітыка ў рэальным часе",
    realTimeDanmaku: "Данмаку ў рэальным часе",
    realTimeTimelineReactions: "Рэакцыі на шкале часу ў рэальным часе",
    reason: "Прычына:",
    recentContent: "Нядаўняе змесціва",
    recommendedProductionIntegrationOptions: "Рэкамендаваныя варыянты вытворчай інтэграцыі:",
    recordingOutputIsEmptyMakeSure: "Вынік запісу пусты. Пераканайцеся, што камера актыўная, або імпартуйце відэа з галерэі.",
    redeliverySucceeded: "Паўторная дастаўка паспяховая!",
    refreshAnalytics: "Абнавіць аналітыку",
    regardlessOfYourLocationYouAre: "Незалежна ад вашага месцазнаходжання, вы юрыдычна абавязаны выконваць Закон аб абароне прыватнасці дзяцей у інтэрнэце (COPPA) і правілы супольнасці «Чорнай Трубы».",
    regardlessOfYourLocationYouRe: "Незалежна ад вашага месцазнаходжання, вы юрыдычна абавязаны выконваць Закон аб абароне прыватнасці дзяцей у інтэрнэце (COPPA). Скажыце нам, ці зроблена ваша змесціва для дзяцей.",
    regularVideo: "Звычайнае відэа",
    releaseScheduleAddedToCalendar: "Расклад выпуску дададзены ў каляндар!",
    reload: "Перазагрузіць",
    reloadStudio: "Перазагрузіць студыю",
    remixCreation: "Стварэнне рэмікса",
    removeAudio: "Выдаліць аўдыя",
    removeFromQueue: "Выдаліць з чаргі",
    removeImage: "Выдаліць выяву",
    removePoll: "Выдаліць апытанне",
    replace: "Замяніць",
    reportNotFound: "Справаздача не знойдзена.",
    reselectFile: "Выбраць файл зноў",
    responses: "адказы",
    restrictCertainChatFeaturesPerCoppa: "Абмежаваць некаторыя функцыі чата паводле палітыкі COPPA",
    resume: "Працягнуць",
    retouch: "Рэтуш",
    retry: "Паўтарыць",
    retryFailed: "Паўтор няўдалы.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: пачакайце секунды, калі вяртаецца HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Перагледзьце субтытры супольнасці, дубляж і прапановы інфа-картак X-Ray перад публікацыяй на старонцы прагляду.",
    reviewerNote: "Нататка рэцэнзента:",
    revoked: "Адкліканы",
    rollbackBaseline: "Вярнуцца да базавай версіі",
    rotate: "Павярнуць",
    rotateSecret: "Змяніць сакрэт",
    rtcpeerconnectionAvailable: "RTCPeerConnection даступны",
    runABTest: "Запусціць A/B тэст",
    running: "Выконваецца...",
    s: "с",
    savePublishCard: "Захаваць і апублікаваць картку",
    savePublishLyricsTrack: "Захаваць і апублікаваць трэк тэксту песні",
    saveCardChanges: "Захаваць змены карткі",
    saveDraft: "Захаваць чарнавік",
    saveNewSeries: "Захаваць новы серыял",
    savePlaylist: "Захаваць плэйліст",
    savePrivateDraft: "Захаваць прыватны чарнавік",
    saveSchedule: "Захаваць расклад",
    saveSettings: "Захаваць налады",
    saveThisVideoToYourChannel: "Захавайце гэта відэа ў калекцыю плэйлістаў або серыялаў вашага канала",
    saveWebhook: "Захаваць вэбхук",
    sceneContextDescription: "Апісанне кантэксту сцэны...",
    schedulePremiere: "Запланаваць і прэм’ера",
    scheduleEpisodeRelease: "Запланаваць выпуск эпізода",
    scheduleLatestVideoAsPremiere: "Запланаваць апошняе відэа як прэм’еру",
    scheduleNotSet: "Расклад не ўсталяваны",
    scheduled: "Запланавана",
    scheduledReleaseTime: "Запланаваны час выпуску",
    scheduledReleaseTime_2: "Запланаваны час выпуску",
    sdhDeafHohSfxSpeakers: "SDH (глухія / слабачуючыя: [SFX] і дыктары)",
    sdhTracksMustBeOfType: "Трэкі SDH павінны быць тыпу субтытраў.",
    searchAiCaptionTargetLanguage: "Шукаць мэтавую мову субтытраў AI...",
    searchOrTypeCityCountryE: "Шукайце або ўводзьце горад / краіну (напр., Токіа, Японія)",
    searchVideoTitleOrZone: "Шукаць назву відэа або зону...",
    searchingChannels: "Пошук каналаў...",
    seasonsFor: "Сезоны для",
    sec: "сек",
    second: "Секунда",
    secondsBeforeEnd: "Секунд да канца",
    select916ShortsVideo: "Выбраць вертыкальнае відэа шортсаў 9:16",
    selectASeasonAndVideoFirst: "Спачатку выберыце сезон і відэа.",
    selectAValidScheduledBroadcastTime: "Выберыце сапраўдны запланаваны час трансляцыі.",
    selectAnImageFilePngJpg: "Выберыце файл выявы (PNG/JPG/WebP) для мініяцюры.",
    selectAnImageFilePngJpg_2: "Выберыце файл выявы (PNG/JPG/WebP) для перакладу мініяцюры.",
    selectAtLeastOneValidApi: "Выберыце хаця б адну сапраўдную вобласць дазволаў API.",
    selectAtLeastOneWebhookEvent: "Выберыце хаця б адзін тып падзеі вэбхука.",
    selectAudience: "Выбраць аўдыторыю",
    selectFiles: "Выбраць файлы",
    selectHd169VideoFile: "Выбраць відэафайл HD / 16:9 з прылады",
    selectLanguageForThumbnailTranslation: "Выбраць мову для перакладу мініяцюры",
    selectManually: "Выбраць уручную",
    selectMultiPartEpisodes: "Выбраць шматсерыйныя эпізоды",
    selectRemovedVideo: "Выбраць выдаленае відэа",
    selectRestEndpoint: "Выбраць канцавую кропку REST",
    selectVideoFile: "Выбраць відэафайл",
    selectVideoFilesToUpload: "Выбраць відэафайлы для загрузкі",
    selected: "выбрана",
    seriesDeleted: "Серыял выдалены.",
    seriesId: "ID серыяла",
    seriesTitleEGAzureHorizon: "Назва серыяла (напр., Azure Horizon)",
    sessions: "сесіі",
    setAsPremiere: "Усталяваць як прэм’еру",
    setTitleVisibilityAndAudienceCompliance: "Усталюйце назву, бачнасць і адпаведнасць аўдыторыі",
    setUpPremiereCountdown: "Наладзіць адлік прэм’еры",
    shareLatestEpisodeAnnouncementsOrGreet: "Дзяліцеся аб’явамі пра апошнія эпізоды або вітайце сваіх фанатаў...",
    shareStreamLink: "Падзяліцца спасылкай на стрым",
    shortSeriesSynopsis: "Кароткі сінопсіс серыяла...",
    shortsVertical916: "Шортсы (вертыкальныя 9:16)",
    shortsVideoDuration: "Працягласць відэа шортса",
    shortsVideoDurationSlider15To: "Паўзунок працягласці відэа шортса ад 15 да 180 секунд",
    show: "Паказаць",
    showComment: "Паказаць каментарый",
    showCountdownLiveChatRoomBefore: "Паказваць адлік і пакой жывога чата перад прайграваннем відэа.",
    showDanmaku: "Паказаць данмаку",
    showDislikeCount: "Паказаць колькасць дызлайкаў",
    showLess: "Паказаць менш",
    shownWhenAViewerSLanguage: "Паказваецца, калі ў мове гледача няма лакалізаванай мініяцюры.",
    sign: "ПОДПІС",
    signInNow: "Увайсці зараз",
    signInToDeleteVideos: "Увайдзіце, каб выдаляць відэа.",
    signInToKurotubeStudio: "Увайсці ў Студыю «Чорная Труба»",
    signInToManageUploadQueues: "Увайдзіце, каб кіраваць чэргамі загрузкі, відэазмесцівам, аналітыкай утрымання і прэм’ерамі канала.",
    signInToSubmitAnAppeal: "Увайдзіце, каб адправіць апеляцыю.",
    signLanguageInterpreterPip: "Перакладчык жэставай мовы (PiP)",
    signLanguageTracksMustBeOf: "Трэкі жэставай мовы павінны быць тыпу відэа.",
    someTracksFailedToUpload: "Некаторыя трэкі не ўдалося загрузіць.",
    splitEpisodeSegmentsSoViewersCan: "Падзяліце сегменты эпізода, каб гледачы маглі пераходзіць да ключавых момантаў",
    standardDubbingAudio: "Стандартны дубляж / аўдыя",
    standardKurotubeLicense: "Стандартная ліцэнзія «Чорнай Трубы»",
    standardSubtitles: "Стандартныя субтытры",
    standardVideoVersion: "Стандартная версія відэа",
    start: "Пачатак",
    startSeconds: "Пачатак (секунды)",
    startPart: "Пачатак часткі",
    startTimeForChapter: "Час пачатку раздзела",
    stop: "Стоп",
    stopPracticeMode: "Спыніць рэжым практыкі",
    stopShortsRecording: "Спыніць запіс шортса",
    storageUsed: "Выкарыстана сховішча:",
    studioComplianceQuality: "Адпаведнасць і якасць студыі",
    studyFriendly: "Зручна для вучобы",
    studyFriendly_2: "Зручна для вучобы",
    submitModerationAppeal: "Адправіць апеляцыю мадэрацыі",
    subtitleFileIsEmpty: "Файл субтытраў пусты.",
    subtitleLabel: "Пазнака субтытраў",
    subtitleLabelAutoFilledByLanguage: "Пазнака субтытраў (аўтазапаўняецца па мове)",
    subtitleLanguage: "Мова субтытраў",
    subtitlesVttSrtAssAiCaptions: "Субтытры (VTT / SRT / ASS) і субтытры AI",
    subtitlesAudio: "Субтытры і аўдыя",
    subtitlesLyricsAudioVideo: "Субтытры, тэкст песні, аўдыя і відэа",
    suchAsPaidProductPlacementSponsorships: "Напрыклад, платнае размяшчэнне прадукцыі, спонсарства або рэкамендацыі.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Сінхранізаваны тэкст і караоке (LRC / палепшаны LRC / VTT)",
    tapUploadAboveToSelectA: "Націсніце «Загрузіць» вышэй, каб выбраць відэа і завяршыць падрабязнасці яго публікацыі.",
    targetAiSubtitleLanguage: "Мэтавая мова субтытраў AI",
    tellViewersAboutYourVideoTimestamps: "Раскажыце гледачам пра ваша відэа, часавыя пазнакі, аўтараў або #тэгі",
    testNewUploadEvent: "Тэставаць падзею new_upload",
    testThumbnailsTitlesWithStatisticalSignificance: "Тэстуйце мініяцюры і загалоўкі са статыстычнай значнасцю",
    testTitlesAndThumbnails: "Тэставаць загалоўкі і мініяцюры",
    theVideoOwnerDisabledClipCreation: "Уладальнік відэа адключыў стварэнне кліпаў для гэтага відэа.",
    thereAreNoActiveWarningsOr: "На вашым ўліковым запісе няма актыўных папярэджанняў або санкцый мадэрацыі.",
    thumbnailSubtitles: "Мініяцюра і субтытры",
    thumbnailBUrlData: "URL / даныя мініяцюры B",
    thumbnailCUrlData: "URL / даныя мініяцюры C",
    thumbnailTranslations: "Пераклады мініяцюраў",
    thumbnailVariantC: "Варыянт мініяцюры C",
    time: "Час:",
    timestampSeconds: "Часавая пазнака (секунды)",
    titleEGFrierenSawanoHiroyuki: "Назва (напр., Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "A/B эксперымент загалоўка і мініяцюры",
    titleThumbnailABExperiments: "A/B эксперыменты загалоўка і мініяцюры",
    titleThumbnailRolledBackToBaseline: "Загаловак і мініяцюра вернуты да базавай версіі.",
    titleThumbnailOrTrackListChanged: "Загаловак, мініяцюра або спіс трэкаў змяніліся з моманту апошняй справаздачы QA. Паўтарыце QA перад публікацыяй, каб вынікі заставаліся дакладнымі.",
    to: "да",
    toHelpViewersDiscoverYourVideo: "каб дапамагчы гледачам знайсці ваша відэа.",
    topicBroadcastNote: "Тэма / нататка трансляцыі",
    totalCalls: "Усяго выклікаў",
    totalDuration: "Агульная працягласць:",
    totalViews: "усяго праглядаў",
    trackRemoved: "Трэк выдалены",
    trackVersionHistory: "Гісторыя версій трэка",
    unlisted: "па спасылцы",
    unlisted_2: "Па спасылцы",
    unpin: "Адмацаваць",
    unsupportedVideoFormat: "Непадтрымліваемы фармат відэа.",
    upcomingEpisodeTitle: "Назва будучага эпізода",
    upload: "Загрузіць",
    upload1OrMultipleAudioDubs: "Загрузіць 1 або некалькі аўдыядубляжоў",
    upload1OrMultipleVideoDub: "Загрузіць 1 або некалькі відэадубляжоў",
    upload1OrMultipleVttSrt: "Загрузіць 1 або некалькі файлаў VTT / SRT / ASS",
    uploadFailed: "Загрузка няўдалая",
    uploadFormat: "Фармат загрузкі",
    uploadFromGallery: "Загрузіць з галерэі",
    uploadNow: "Загрузіць зараз",
    uploadSequentialAnimeTutorialEpisodes: "Загружайце паслядоўныя эпізоды анімэ / навучальных відэа",
    uploadVideosViaTheUploadTab: "Загружайце відэа праз укладку «Загрузка», каб кіраваць падрабязнасцямі, субтытрамі і раскладамі выпуску тут.",
    uploadingDetails: "Загрузка падрабязнасцей...",
    uploadingVideo: "Загрузка відэа...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Загрузкі аўтаматычна прыпынены, бо актыўны рэжым «Загрузка толькі праз Wi-Fi».",
    uploadsAreSplitInto256Kb: "Загрузкі дзеляцца на часткі па 256 КБ, каб іх можна было бяспечна аднавіць пры разрыве. Кандыдаты мініяцюраў і спрайты для перамоткі здабываюцца проста на прыладзе перад адкрыццём экрана «Дадаць падрабязнасці».",
    usage: "Выкарыстанне:",
    useTheEditButtonOnEach: "Выкарыстоўвайце кнопку рэдагавання на кожным відэа, каб кіраваць бачнасцю, аўдыторыяй COPPA, згадкамі @канала ў загалоўку, платнымі прасоўваннямі, раздзеламі шкалы часу, субтытрамі AI і канцавымі застаўкамі.",
    useTheSliderOrLeftRight: "Выкарыстоўвайце паўзунок або стрэлкі ўлева/ўправа на маркеры, каб зрушыць секунды.",
    userIsNotAuthenticated: "Карыстальнік не аўтэнтыфікаваны.",
    userNotFound: "Карыстальнік не знойдзены.",
    variantBThumbnail: "Мініяцюра варыянта B",
    variantBTitleMax2Title: "Загаловак варыянта B (макс. 2 варыянты загалоўкаў усяго)",
    versionHistory: "Гісторыя версій",
    viaInviteLinkOnly: "Толькі па спасылцы-запрашэнні",
    videoCards: "Карткі відэа",
    videoChapters: "Раздзелы відэа",
    videoDeleted: "Відэа выдалена",
    videoDescriptionUpTo10000Characters: "Апісанне відэа да 10000 сімвалаў",
    videoDetailsUploadedSaved: "Падрабязнасці відэа загружаны і захаваны",
    videoDubbingTrackLanguageVersion: "Трэк дубляжу відэа / моўная версія",
    videoDubbingTrackLanguage: "Мова трэка дубляжу відэа",
    videoDubbingTracks: "Трэкі дубляжу відэа",
    videoFrameOptions: "Параметры кадра відэа",
    videoFrameSampling: "Выбарка кадраў відэа",
    videoLocation: "Месцазнаходжанне відэа",
    videoMoodVibeMoodDiscovery: "Настрой відэа / атмасфера (выяўленне настрою)",
    videoMoodSpoilerProtectionAiLanguage: "Настрой відэа, абарона ад спойлераў, AI, мова і тэгі",
    videoNotFound: "Відэа не знойдзена.",
    videoPassedAllPreFlightQa: "Відэа прайшло ўсе перадпалётныя праверкі QA!",
    videoPreview: "Папярэдні прагляд відэа",
    videoReadyCompleteDetailsBeforePublishing: "Відэа гатова! Запоўніце падрабязнасці перад публікацыяй.",
    videoRemoval: "Выдаленне відэа",
    videoSyncOffsetMilliseconds: "Зрушэнне сінхранізацыі відэа ў мілісекундах",
    videoTagsCommaSeparatedMax20: "Тэгі відэа (праз коску, макс. 20)",
    videoTitleIsRequired: "Назва відэа абавязковая.",
    videoTitleMustBe100Characters: "Назва відэа павінна быць не даўжэй за 100 сімвалаў.",
    videoTrackLabel: "Пазнака відэатрэка",
    videosCommentsCommunityPosts: "відэа, каментарыі і публікацыі супольнасці",
    viewAll: "Паказаць усё",
    viewerClipping: "Кліпы гледачоў",
    viewerSuggestions: "Прапановы гледачоў",
    viewers: "гледачы",
    views: "прагляды",
    visibility: "Бачнасць",
    warningHistoryAppealStatus: "Гісторыя папярэджанняў і статус апеляцыі",
    warnings: "Папярэджанні",
    webhookCreatedCopyYourHmacSigning: "Вэбхук створаны. Скапіруйце свой сакрэт подпісу HMAC зараз.",
    webhookDeliveryLogNotFound: "Журнал дастаўкі вэбхука не знойдзены.",
    webhookDeliveryLogsMax5Retries: "Журналы дастаўкі вэбхука (макс. 5 паўтораў + мёртвы ліст)",
    webhookEnabled: "Вэбхук уключаны.",
    webhookEndpointUrl: "URL канцавой кропкі вэбхука",
    webhookEndpointUrlIsInvalidOr: "URL канцавой кропкі вэбхука няправільны або заблакаваны.",
    webhookHmacSigningSecretShownOnce: "Сакрэт подпісу HMAC вэбхука (паказваецца толькі адзін раз)",
    webhookName: "Назва вэбхука",
    webhookNameEGDiscordRelay: "Назва вэбхука (напр., Discord Relay)",
    webhookNameCannotBeEmpty: "Назва вэбхука не можа быць пустой.",
    webhookNotFound: "Вэбхук не знойдзены.",
    webhookRevoked: "Вэбхук адкліканы.",
    webhookSigningSecretRotated: "Сакрэт подпісу вэбхука зменены.",
    webhooksOkDlq: "Вэбхукі (OK / DLQ)",
    webvttStoredInBlob: "WebVTT захоўваецца ў blob.",
    whatAreYouWorkingOnShare: "Над чым вы працуеце? Дзяліцеся кліпамі, апытаннямі або апошнім выпускам...",
    winningVariantAppliedToVideo: "Варыянт-пераможца ўжыты да відэа!",
    writeAClearRejectionReasonFor: "Напішыце зразумелую прычыну адхілення для аўтара...",
    writeAMessageOrAttachA: "Спачатку напішыце паведамленне або далучыце фота/відэа.",
    writeFullEpisodeSynopsisKeyChapter: "Напішыце поўны сінопсіс эпізода, ключавыя часавыя пазнакі раздзелаў, аўтараў музыкі, спасылкі або @згадкі каналаў-супрацоўнікаў...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (выкарыстоўваць як ключ ідэмпатэнтнасці)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: максімум запытаў у хвіліну для ключа API",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: рэшта квоты ў актыўным акне",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: секунды эпохі, калі квота скінеца",
    xRayCardCategory: "Катэгорыя карткі X-Ray",
    xRayCardEditedPublished: "Картка X-Ray адрэдагавана і апублікавана.",
    xRayCardUpdated: "Картка X-Ray абноўлена.",
    xRayInfoCards: "Інфа-карткі X-Ray",
    xRayInfoCardsCommunitySuggestions: "Інфа-карткі X-Ray і прапановы супольнасці",
    xRayPublishStatus: "Статус публікацыі X-Ray",
    xRaySuggestionEditedPublished: "Прапанова X-Ray адрэдагавана і апублікавана.",
    xRaySuggestions: "Прапановы X-Ray",
    yesItIsMadeForKids: "Так, яно зроблена для дзяцей",
    youCanChoose1ImageFor: "Вы можаце выбраць 1 выяву для выбранай мовы або выбраць некалькі файлаў з назвамі ",
    youDoNotHaveAnySeries: "У вас пакуль няма серыялаў. Стварыце свой першы серыял вышэй!",
    youDoNotHavePermissionTo: "У вас няма дазволу выдаляць гэта відэа.",
    youDoNotHavePermissionTo_2: "У вас няма дазволу рэдагаваць гэта відэа.",
    yourAccountIsSuspendedBanned: "Ваш уліковы запіс прыпынены (забаронена)",
    zone: "Зона:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " уліковых запісаў для кіравання дэма-сідарам, мадэрацыяй, водгукамі карыстальнікаў і бяспекай.",
    demoBadgeOnCards: "Значок «DEMO» на картках",
    demoBadgeShown: "Паказаны значок «DEMO».",
    demoFiles: "Файлы /demo/",
    accessDeniedAdminOnly: "Доступ забаронены • толькі адміністратарам",
    accountAppeal: "Апеляцыя ўліковага запісу",
    accountBanLifted: "Блакаванне ўліковага запісу знята.",
    actionReasonNoteForWarningBan: "Нататка пра прычыну дзеяння (для папярэджання / бана)...",
    active: "Актыўны",
    actor: "Выканаўца:",
    addHomeBanner: "Дадаць банер на галоўную",
    addShopItemVirtualCoins: "Дадаць тавар крамы (віртуальныя манеты)",
    adminConsole: "Кансоль адміністратара",
    adminPermissionRequired: "Патрабуецца дазвол адміністратара",
    allDemoDocuments: "Усе дэма-дакументы",
    andThe: "і",
    appealApprovedAccountContentRestored: "Апеляцыя зацверджана, уліковы запіс / змесціва адноўлена.",
    appealRejected: "Апеляцыя адхілена.",
    approve: "Зацвердзіць",
    approvedByAdmin: "Зацверджана адміністратарам",
    auto: "Аўта",
    avatarFrame: "Рамка аватара",
    badgeEGNew: "Значок (напр., NEW)",
    badgeLabel: "Пазнака значка",
    banAccount: "Заблакаваць уліковы запіс",
    banned: "ЗАБЛАКАВАНЫ",
    bannerDeleted: "Банер выдалены.",
    banners: "Банеры",
    bannersList: "Спіс банераў",
    browser: "Браўзер:",
    coinPrice: "Цана ў манетах",
    coinReward: "Узнагарода манетамі",
    coinShopItemAdded: "Тавар крамы манет дададзены!",
    coins: "Манеты",
    consumableItem: "Выдатковы тавар",
    cosmeticItemName: "Назва касметычнага тавара...",
    create5FeaturedCreatorChannelsKagero: "Стварыць 5 рэкамендаваных каналаў аўтараў (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 арыгінальных відэа (360p–4K, 24–240 FPS), 12 шортсаў, дадатковы дубляж, субтытры VTT, раздзелы і данмаку.",
    createSeasonalEvent: "Стварыць сезонную падзею",
    daily: "Штодзённа",
    dailyCheckIn: "Штодзённая адзнака",
    danmakuStyle: "Стыль данмаку",
    deleteText: "Выдаліць",
    deleteAll: "Выдаліць усё",
    deleteAllDemo: "Выдаліць усе дэма",
    deleteAllDemoData: "Выдаліць усе дэма-даныя?",
    deleteDemo: "ВЫДАЛІЦЬ ДЭМА",
    demoChannels: "Дэма-каналы",
    demoDataGenerationCancelled: "Генерацыя дэма-даных скасавана.",
    demoDataStatus: "Статус дэма-даных",
    demoSeederQuickUploadModerationFeedback: "Дэма-сідар, хуткая загрузка, мадэрацыя, водгукі і бяспека.",
    demoVideos: "дэма-відэа",
    description: "Апісанне",
    device: "Прылада:",
    durationDays: "Працягласць (дзён)",
    eventAccentColor: "Акцэнтны колер падзеі",
    eventDeleted: "Падзея выдалена.",
    event: "Падзея:",
    evidence: "Доказы:",
    exampleKurotubeEpisode1Teaser: "Прыклад: тызер 1-га эпізода «Чорнай Трубы»",
    excluded: "выключана.",
    expReward: "Узнагарода EXP",
    failedToAddShopItem: "Не ўдалося дадаць тавар крамы.",
    failedToApproveAppeal: "Не ўдалося зацвердзіць апеляцыю.",
    failedToApproveVideo: "Не ўдалося зацвердзіць відэа.",
    failedToBanTargetAccount: "Не ўдалося заблакаваць мэтавы ўліковы запіс.",
    failedToDeleteBanner: "Не ўдалося выдаліць банер.",
    failedToDeleteDemoData: "Не ўдалося выдаліць дэма-даныя.",
    failedToDeleteEvent: "Не ўдалося выдаліць падзею.",
    failedToDeleteMission: "Не ўдалося выдаліць місію.",
    failedToDeleteReportTarget: "Не ўдалося выдаліць аб’ект скаргі.",
    failedToDeleteShopItem: "Не ўдалося выдаліць тавар крамы.",
    failedToDeleteVideo: "Не ўдалося выдаліць відэа.",
    failedToDismissReport: "Не ўдалося адхіліць скаргу.",
    failedToHideVideo: "Не ўдалося схаваць відэа.",
    failedToPopulateDemoData: "Не ўдалося запоўніць дэма-даныя.",
    failedToRejectAppeal: "Не ўдалося адхіліць апеляцыю.",
    failedToSaveBanner: "Не ўдалося захаваць банер.",
    failedToSaveEvent: "Не ўдалося захаваць падзею.",
    failedToSaveMission: "Не ўдалося захаваць місію.",
    failedToSendWarning: "Не ўдалося адправіць папярэджанне.",
    failedToUpdateBadgeSetting: "Не ўдалося абнавіць налады значка.",
    failedToUpdateBannerStatus: "Не ўдалося абнавіць статус банера.",
    failedToUpdateEventStatus: "Не ўдалося абнавіць статус падзеі.",
    failedToUpdateFeedbackStatus: "Не ўдалося абнавіць статус водгуку.",
    failedToUpdateItemStatus: "Не ўдалося абнавіць статус тавара.",
    failedToUpdateMissionStatus: "Не ўдалося абнавіць статус місіі.",
    failedToUpdateUserBanStatus: "Не ўдалося абнавіць статус бана карыстальніка.",
    failedToUploadVideo: "Не ўдалося загрузіць відэа.",
    featured: "РЭКАМЕНДАВАНАЕ",
    featuredContentCuratedByKurotubeAdmins: "Рэкамендаванае змесціва, падабранае адміністратарамі «Чорнай Трубы».",
    feedback: "Водгук",
    feedbackBugReportsInbox: "Паштовая скрыня водгукаў і паведамленняў пра памылкі",
    feedbackScreenshotAttachment: "Укладанне скрыншота водгуку",
    fillDemoData: "Запоўніць дэма-даныя",
    folderWillBeDeletedYourReal: "папка будзе выдалена. Вашы сапраўдныя відэа застануцца ў бяспецы.",
    followChannel: "Падпісацца на канал",
    hide: "Схаваць",
    highlightTitle: "Загаловак вылучэння...",
    home: "Галоўная",
    homeBannerAdded: "Банер на галоўную дададзены.",
    ifEmptyAFrameIsAutomatically: "Калі пуста, кадр аўтаматычна захопліваецца з відэа.",
    imageUrlOptional: "URL выявы (неабавязкова)",
    items: "Тавары",
    kuroOutfit: "Касьцюм Чорнага",
    kurotubeAdminPanel: "Панэль адміністратара «Чорнай Трубы»",
    limitedSeasonalEvents: "Абмежаваныя сезонныя падзеі",
    loadingAnalyticsSummary: "Загрузка зводкі аналітыкі...",
    manageMissions: "Кіраваць місіямі",
    markAsShort916: "Пазначыць як шортс (9:16)",
    markAsSpoilerHeavy: "Пазначыць як з вялікай колькасцю спойлераў",
    markDemoVideosOnTheFeed: "Пазначаць дэма-відэа ў стужцы.",
    markResolved: "Пазначыць як вырашанае",
    markReviewed: "Пазначыць як прагледжанае",
    mediaSize: "Памер медыя",
    minLevel: "Мін. узровень",
    missionDeleted: "Місія выдалена.",
    missionTitleEGWatch5: "Назва місіі (напр., глядзець 5 відэа анімэ)...",
    moderation: "Мадэрацыя",
    newMissionAdded: "Новая місія дададзена!",
    noAppealsSubmittedYet: "Пакуль не адпраўлена апеляцый.",
    noBannersSavedYet: "Пакуль не захавана банераў.",
    noMatchingAuditLogEntriesYet: "Пакуль няма супадаючых запісаў журнала аўдыту.",
    noNonDemoAccountsRegisteredYet: "Пакуль не зарэгістраваны недэма-ўліковыя запісы.",
    noReportsMatchThisFilter: "Няма скарг, якія адпавядаюць гэтаму фільтру.",
    noSeasonalEventLinkGeneral: "Няма спасылкі на сезонную падзею (агульная)",
    noUserFeedbackMatchesTheFilter: "Няма водгукаў карыстальнікаў, якія адпавядаюць фільтру.",
    noVideosInDatabaseYet: "Пакуль няма відэа ў базе даных.",
    oneTime: "Аднаразова",
    openOnly: "Толькі адкрытыя",
    openReports: "Адкрытыя скаргі",
    or: "або",
    originalVideoSourcesOfflineFallback: "Арыгінальныя крыніцы відэа і афлайн-рэзерв",
    password: "Пароль:",
    pending: "у чаканні",
    phase: "Фаза:",
    play: "Прайграць",
    postComment: "Апублікаваць каментарый",
    previewToken: "Токен папярэдняга прагляду",
    profileTheme: "Тэма профілю",
    publishVideo: "Апублікаваць відэа",
    quickInitial1VideoTitleUpload: "Хуткая першапачатковая загрузка 1 відэа + загалоўка перад Студыяй, этап 7.",
    quickUploadAdmin: "Хуткая загрузка (адміністратар)",
    readOnlyChronologicalTrailForSign: "Толькі для чытання храналагічны след уваходаў, 2FA, адклікання сесій і лімітаў хуткасці.",
    realAnalyticsNonDemo: "Рэальная аналітыка (не дэма)",
    realChannels: "Рэальныя каналы",
    realVideos: "Рэальныя відэа",
    reject: "Адхіліць",
    rejectedByAdmin: "Адхілена адміністратарам",
    reloadAnalytics: "Перазагрузіць аналітыку",
    reportDismissed: "Скарга адхілена.",
    reportsQueue: "Чарга скарг",
    reviewAppeals: "Прагледзець апеляцыі",
    reviewerNote: "Нататка рэцэнзента...",
    role: "Роля:",
    routeZonesAnime: "Маршрут (/zones/anime)",
    route: "Маршрут:",
    royaltyFreeVideoCatalog: "Каталог відэа без роялці",
    safeToReRunWithoutDuplicates: "Бяспечна паўтараць без дублікатаў. Выдаліце дэма-даныя пасля загрузкі сапраўдных відэа ў Студыі (этап 7).",
    saveBanner: "Захаваць банер",
    saveMission: "Захаваць місію",
    searchActionUidUsernameOrSummary: "Шукаць дзеянне, UID, імя карыстальніка або зводку...",
    seasonal: "Сезонны",
    seasonalEventNameEGWinter: "Назва сезоннай падзеі (напр., зімовы рыфавый гала)...",
    seasonalEventSaved: "Сезонная падзея захавана!",
    security: "Бяспека",
    securityAuditLogImmutable: "Журнал аўдыту бяспекі (нязменны)",
    selectAVideoAndEnterA: "Спачатку выберыце відэа і ўвядзіце назву.",
    sender: "Адпраўнік:",
    shareVideo: "Падзяліцца відэа",
    shopItemDeleted: "Тавар крамы выдалены.",
    shortEventDescription: "Кароткае апісанне падзеі...",
    shortSubtitle: "Кароткі падзагаловак...",
    shortVideoSummary: "Кароткая зводка відэа...",
    showingUserFeedbackSubmittedFromSettings: "Паказаны водгукі карыстальнікаў, адпраўленыя з налад (S12-04) і даведачнага цэнтра.",
    stickerPack: "Набор стыкераў",
    subCategory: "Падкатэгорыя",
    switchAccount: "Змяніць уліковы запіс",
    tagsCommaSeparated: "Тэгі (праз коску)",
    target: "Мэта",
    targetAccountBanned: "Мэтавы ўліковы запіс заблакаваны.",
    targetDeletedTakenDown: "Мэта выдалена / знята.",
    testAccount: "Тэставы ўліковы запіс:",
    thisPageIsOnlyAvailableFor: "Гэтая старонка даступна толькі для ",
    thumbnailOptional: "Мініяцюра (неабавязкова)",
    toContinue: "каб працягнуць:",
    toUpdateToTheLatestSeekable: "каб абнавіцца да апошняга фармату з пошукам.",
    total: "усяго",
    type: "Тып",
    typeDeleteDemoToConfirm: "Увядзіце DELETE DEMO, каб пацвердзіць.",
    unban: "Разблакаваць",
    until: "да",
    uploadVideo: "Загрузіць відэа",
    userModeration: "Мадэрацыя карыстальнікаў",
    usesOfficialRoyaltyFreeHttpsStreaming: "Выкарыстоўвае афіцыйныя бясплатныя крыніцы струменевай перадачы па HTTPS (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) з аўтаматычным пераходам на лакальныя кліпы пры адсутнасці сеткі.",
    videoApproved: "Відэа зацверджана.",
    videoDeleted: "Відэа выдалена.",
    videoFileMp4Webm: "Відэафайл (MP4/WebM) *",
    videoHidden: "Відэа схавана.",
    videoMoodOptional: "Настрой відэа (неабавязкова)",
    videoTitle: "Назва відэа *",
    videosShorts: "Відэа і шортсы",
    videosList: "Спіс відэа",
    views: "Прагляды",
    virtualCoinShop: "Крама віртуальных манет",
    warn: "Папярэдзіць",
    warningSentToUser: "Папярэджанне адпраўлена карыстальніку.",
    warnings: "Папярэджанні:",
    watchMinutes: "Хвіліны прагляду",
    watchVideos: "Глядзець відэа",
    weekly: "Штотыднёва",
    zone: "Зона",
  },
  accessibility: {
    poseExpressionVariants: "(Варыянты паставы / выразаў)",
    aBExperimentsRequire2To: "Для A/B эксперыментаў патрабуецца 2–3 варыянты.",
    buttonsButtonRippleEffect: "Кнопкі (кнопка і эфект пульсацыі):",
    closeDrawer: "Закрыць панэль",
    closeDrawer_2: "Закрыць панэль",
    closeReactionDuet: "Закрыць рэакцыю-дуэт",
    closeVoting: "Закрыць галасаванне",
    dangerButtonClicked: "Націснута кнопка небяспекі!",
    ghostButtonClicked: "Націснута прывідная кнопка!",
    iconbuttonClicked: "Націснута кнопка-значок",
    localAccountVerificationEmailUseThe: "Ліст пацвярджэння лакальнага ўліковага запісу. Выкарыстайце токен або кнопку ніжэй, каб працягнуць.",
    maximum2TitleVariants: "Максімум 2 варыянты загалоўкаў.",
    maximum3ThumbnailVariants: "Максімум 3 варыянты мініяцюраў.",
    openAdminPanel: "Адкрыць панэль адміністратара",
    openAnyVideoAndTapThe: "Адкрыйце любое відэа і націсніце кнопку «Вучоба» пад плэерам, каб захапіць словы з субтытраў.",
    openAnyVideoPlayerToCreate: "Адкрыйце любы відэаплэер, каб стварыць нататкі Markdown з часавымі пазнакамі або каляровыя закладкі на шкале перамоткі.",
    openSlideDrawerDemo: "Адкрыць дэма высоўнай панэлі",
    openVoting: "Адкрыць галасаванне",
    outlineButtonClicked: "Націснута контурная кнопка!",
    primaryButtonClicked: "Націснута асноўная кнопка!",
    secondaryButtonClicked: "Націснута другасная кнопка!",
    toggle: "Пераключыць",
    toggleAllIcons: "Пераключыць усе значкі",
    uploadedSintel1080pBlenderOpenMovie: "Загружана: агляд Sintel 1080p Blender Open Movie!",
  },
  routes: {
    applicationError: "Памылка праграмы",
    failedToLoadAdminPanel: "Не ўдалося загрузіць панэль адміністратара",
    failedToLoadChannel: "Не ўдалося загрузіць канал",
    failedToLoadCircleDetails: "Не ўдалося загрузіць падрабязнасці кола",
    failedToLoadClipDetails: "Не ўдалося загрузіць падрабязнасці кліпа",
    failedToLoadClips: "Не ўдалося загрузіць кліпы",
    failedToLoadCommunityCircles: "Не ўдалося загрузіць колы супольнасці",
    failedToLoadCommunityGuidelines: "Не ўдалося загрузіць правілы супольнасці",
    failedToLoadContributionsHub: "Не ўдалося загрузіць цэнтр унёскаў",
    failedToLoadConversation: "Не ўдалося загрузіць размову",
    failedToLoadDataInspector: "Не ўдалося загрузіць інспектар даных",
    failedToLoadDevMailbox: "Не ўдалося загрузіць паштовую скрыню распрацоўніка",
    failedToLoadDigitalWellbeing: "Не ўдалося загрузіць лічбавае дабрабыт",
    failedToLoadDownloads: "Не ўдалося загрузіць загрузкі",
    failedToLoadEmbedPlayer: "Не ўдалося загрузіць убудаваны плэер",
    failedToLoadFollowing: "Не ўдалося загрузіць падпіскі",
    failedToLoadHelpCenter: "Не ўдалося загрузіць даведачны цэнтр",
    failedToLoadHelpTopic: "Не ўдалося загрузіць тэму дапамогі",
    failedToLoadHistory: "Не ўдалося загрузіць гісторыю",
    failedToLoadHome: "Не ўдалося загрузіць галоўную",
    failedToLoadKuroReward: "Не ўдалося загрузіць узнагароду Чорнага",
    failedToLoadKuroShop: "Не ўдалося загрузіць краму Чорнага",
    failedToLoadKurotubeStudio: "Не ўдалося загрузіць Студыю «Чорная Труба»",
    failedToLoadKurowrapped: "Не ўдалося загрузіць KuroWrapped",
    failedToLoadLikedVideos: "Не ўдалося загрузіць відэа, што спадабаліся",
    failedToLoadMessages: "Не ўдалося загрузіць паведамленні",
    failedToLoadMyNotes: "Не ўдалося загрузіць мае нататкі",
    failedToLoadNotifications: "Не ўдалося загрузіць апавяшчэнні",
    failedToLoadOnThisDay: "Не ўдалося загрузіць успаміны «У гэты дзень»",
    failedToLoadPasswordRecovery: "Не ўдалося загрузіць аднаўленне пароля",
    failedToLoadPasswordReset: "Не ўдалося загрузіць скід пароля",
    failedToLoadPlaylists: "Не ўдалося загрузіць плэйлісты",
    failedToLoadPrivacyPolicy: "Не ўдалося загрузіць палітыку прыватнасці",
    failedToLoadPrivateVault: "Не ўдалося загрузіць прыватнае сховішча",
    failedToLoadProfile: "Не ўдалося загрузіць профіль",
    failedToLoadRegistrationPage: "Не ўдалося загрузіць старонку рэгістрацыі",
    failedToLoadReleaseSchedule: "Не ўдалося загрузіць расклад выпуску",
    failedToLoadSearchResults: "Не ўдалося загрузіць вынікі пошуку",
    failedToLoadSeriesDetails: "Не ўдалося загрузіць падрабязнасці серыяла",
    failedToLoadSeriesHub: "Не ўдалося загрузіць цэнтр серыялаў",
    failedToLoadSettings: "Не ўдалося загрузіць налады",
    failedToLoadShorts: "Не ўдалося загрузіць шортсы",
    failedToLoadSignInPage: "Не ўдалося загрузіць старонку ўваходу",
    failedToLoadSplitView: "Не ўдалося загрузіць падзелены выгляд",
    failedToLoadStudyMode: "Не ўдалося загрузіць рэжым навучання",
    failedToLoadStyleGuide: "Не ўдалося загрузіць кіраўніцтва па стылі",
    failedToLoadTermsOfService: "Не ўдалося загрузіць умовы абслугоўвання",
    failedToLoadTopic: "Не ўдалося загрузіць тэму",
    failedToLoadVideoPlayer: "Не ўдалося загрузіць відэаплэер",
    failedToLoadVirtualCoinAccount: "Не ўдалося загрузіць уліковы запіс віртуальных манет",
    failedToLoadWatchLater: "Не ўдалося загрузіць «Глядзець пазней»",
    failedToLoadZones: "Не ўдалося загрузіць зоны",
    pageNotFound: "Старонка не знойдзена",
  },
  gamification: {
    msg_1StreakShield: " (+1 шчыт серыі)",
    streakFreezeActive: " (замарозка серыі актыўная!)",
    buy: "+ Купіць",
    buyMore: "+ Купіць яшчэ",
    msg_1StreakFreezeCrystal: "+1 крыштал замарозкі серыі",
    avatarFrame: "+Рамка аватара",
    msg_1DayMissed1StreakFreeze: "Прапушчаны 1 дзень — 1 замарозка серыі аўтаматычна абароніць вашу серыю сёння.",
    accountIsInactiveOrRestricted: "Уліковы запіс неактыўны або абмежаваны.",
    activeBoostsNone: "Актыўныя ўзмацненні: няма",
    activity: "Актыўнасць",
    allLevels: "Усе ўзроўні",
    alreadyCheckedInToday: "Вы ўжо адзначыліся сёння.",
    angry: "Злы",
    autoArmed: "Аўта-ўзброены",
    avatarPreview: "Папярэдні прагляд аватара",
    awesome: "Цудоўна!",
    badgeUnlocked: "ЗНАЧОК РАЗБЛАКАВАНЫ!",
    best: "Лепшы",
    bonusTidalCyanFrame: "Бонус: прыліўная блакітная рамка",
    buy_2: "Купіць",
    buyNow: "Купіць зараз",
    cancelChangeMethod: "Скасаваць і змяніць спосаб",
    categorySpotlight: "У цэнтры ўвагі катэгорыі",
    checkStatusSimulatePaymentSuccess: "Праверыць статус / імітаваць поспех аплаты",
    checkInFailed: "Адзнака няўдалая",
    checkedInToday: "Адзначаны сёння",
    claim: "Забраць",
    claimed: "Забрана",
    claiming: "Забіранне...",
    closeBadgeDetails: "Закрыць падрабязнасці значка",
    closeCelebration: "Закрыць святкаванне",
    closeDialog: "Закрыць дыялог",
    closePreview: "Закрыць папярэдні прагляд",
    coinsDayCap: "Ліміт манет / дзень",
    common: "Звычайны",
    completeTargetToUnlock: "Выканайце мэту, каб разблакаваць",
    copied: "Скапіявана!",
    current: "Бягучы",
    d7Grand: "Д7 • Грандыёзны",
    dailyCheckIn: "Штодзённая адзнака",
    dailyCoinCap: "Дзённы ліміт манет",
    date: "Дата",
    detail: "Падрабязна",
    downloadQr: "Спампаваць QR",
    epic: "Эпічны",
    equip: "Надзяць",
    equipNow: "Надзяць зараз",
    equipped: "Надзята",
    equippedCosmeticUpdated: "Надзяты касметычны прадмет абноўлены!",
    excited: "Узбуджаны",
    failedToClaimMission: "Не ўдалося забраць місію",
    failedToEquipItem: "Не ўдалося надзець прадмет",
    failedToUpdateProfileShowcase: "Не ўдалося абнавіць вітрыну профілю",
    failedToUseItem: "Не ўдалося выкарыстаць прадмет",
    filterMonth: "Фільтраваць месяц",
    fireShot: "Агнявы выстрал",
    frame: "Рамка",
    framePreview: "Папярэдні прагляд рамкі",
    happy: "Шчаслівы",
    instantQrisAllEWallets: "Імгненны QRIS (усе электронныя кашалькі)",
    insufficientVirtualCoinsBalance: "Недастаткова балансу віртуальных манет.",
    itemIsNotAvailableInThe: "Тавар недаступны ў краме.",
    itemNotOwnedInInventory: "Прадмет не належыць вам у інвентары.",
    jealous: "Зайздросны",
    kuroInteractive: "Чорны (інтэрактыўны)",
    kuroCostume: "Касьцюм Чорнага",
    kuroMascot: "Талісман Чорны",
    kuroRewardNavigation: "Навігацыя ўзнагарод Чорнага",
    kuroShop: "Крама Чорнага",
    kuroShopCategories: "Катэгорыі крамы Чорнага",
    kuroShopCategoryCarousel: "Карусель катэгорый крамы Чорнага",
    kyuuuTapKuroToChat: "Кюуу~! Націсніце Чорнага, каб пачаць чат!",
    ledger: "Рэестр",
    ledgerEntryDetails: "Падрабязнасці запісу рэестра",
    legendary: "Легендарны",
    levelUp: "ПАВЫШЭННЕ ЎЗРОЎНЮ!",
    levels06Roadmap: "Дарожная карта ўзроўняў 0–6",
    limited: "Абмежаваны",
    limitedEvent: "АБМЕЖАВАНАЯ ПАДЗЕЯ",
    list: "Спіс",
    locked: "Заблакавана",
    love: "Каханне",
    maxLevel: "Макс. узровень",
    minimize: "Згарнуць",
    missed2DaysCheckInRestarts: "Прапушчана 2+ дні — адзнака пачынаецца зноў з дня 1.",
    missionNotFound: "Місія не знойдзена.",
    missionProgressHasNotReachedThe: "Прагрэс місіі яшчэ не дасягнуў мэты.",
    missionRewardHasAlreadyBeenClaimed: "Узнагарода за місію ўжо забрана за гэты перыяд.",
    mood: "Настрой",
    needCoins: "Патрэбны манеты",
    newPerksUnlocked: "Новыя бонусы разблакаваны:",
    nextItem: "Наступны прадмет",
    noActiveMissions: "Няма актыўных місій",
    noBadgesInThisCategory: "Няма значкоў у гэтай катэгорыі",
    noMatchingOutfitsOrItemsFound: "Супадаючых касцюмаў або прадметаў не знойдзена.",
    noPublicCatalogVideosFoundYet: "Пакуль не знойдзена публічных відэа каталога.",
    noUnlockedBadgesYet: "Пакуль няма разблакаваных значкоў",
    notOwned0x: "Не належыць (0x)",
    on: "Укл",
    onlyAdminsCanDeleteCatalogItems: "Толькі адміністратары могуць выдаляць тавары каталога.",
    onlyAdminsCanManageSeasonalEvents: "Толькі адміністратары могуць кіраваць сезоннымі падзеямі.",
    onlyAdminsCanModifyMissions: "Толькі адміністратары могуць змяняць місіі.",
    onlyAdminsCanModifyShopItems: "Толькі адміністратары могуць змяняць тавары крамы.",
    openKuroBuddy: "Адкрыць сябра Чорнага",
    outOfStockPurchaseOneFirst: "Няма ў наяўнасці. Спачатку купіце адзін у краме Чорнага.",
    owned: "Набыта",
    pet: "Пагладзіць",
    pinned: "Замацавана",
    pressFireShotToPreviewLive: "Націсніце «Агнявы выстрал», каб папярэдне праглядзець жывы лятучы данмаку",
    previewOnProfileCardBackdrop: "Папярэдні прагляд на фоне карткі профілю",
    previousItem: "Папярэдні прадмет",
    progress: "Прагрэс",
    purchaseFailed: "Пакупка няўдалая",
    rare: "Рэдкі",
    readyToday: "Гатова сёння",
    recommend: "Рэкамендаваць",
    removeFromShowcase: "Выдаліць з вітрыны",
    rest: "Адпачынак",
    rewardsOutfits: "Узнагароды і касцюмы",
    sad: "Сумны",
    scared: "Спалоханы",
    searchLedger: "Шукаць у рэестры...",
    searchOutfitsFramesDanmakuStickers: "Шукаць касцюмы, рамкі, данмаку, стыкеры...",
    selectKuroMood: "Выберыце настрой Чорнага:",
    serverVerified: "Пацверджана серверам",
    shopItemNotFound: "Тавар крамы не знойдзены.",
    showAll: "Паказаць усё",
    showAllBadges: "Паказаць усе значкі",
    signInIsRequired: "Патрабуецца ўваход.",
    signInToEarnLevel06: "Увайдзіце, каб зарабляць EXP узроўняў 0–6, серыі штодзённых адзнак, місіі і 34 ілюстраваныя значкі.",
    signInToEquipItems: "Увайдзіце, каб надзяваць прадметы.",
    signInToPreviewAndUnlock: "Увайдзіце, каб папярэдне праглядзець і разблакаваць касцюмы Чорнага, рамкі аватара, тэмы профілю і ўтылітарныя прадметы за віртуальныя манеты.",
    signInToTrackYourVirtual: "Увайдзіце, каб адсочваць баланс віртуальных манет і EXP.",
    signInWithAnActiveAccount: "Увайдзіце з актыўным уліковым запісам, каб забраць місіі.",
    signInWithAnActiveAccount_2: "Увайдзіце з актыўным уліковым запісам, каб зрабіць штодзённую адзнаку.",
    signInWithAnActiveAccount_3: "Увайдзіце з актыўным уліковым запісам, каб рабіць пакупкі.",
    signInWithAnActiveAccount_4: "Увайдзіце з актыўным уліковым запісам, каб выкарыстоўваць утылітарныя прадметы.",
    sort: "Сартаваць:",
    statusUnlocked: "Статус: разблакавана!",
    streakFreezeCrystalWorksAutomaticallyTo: "Крыштал замарозкі серыі аўтаматычна абараняе вашу серыю, калі вы прапусціце 1 дзень.",
    streakFreezeCrystals: "Крышталы замарозкі серыі",
    supportedByAllEWalletsMobile: "Падтрымліваецца ўсімі электроннымі кашалькамі і мабільным банкінгам",
    table: "Табліца",
    tapKuroToSeeReactions: "Націсніце Чорнага, каб убачыць рэакцыі!",
    tapKuro: "Націсніце Чорнага!",
    tapLevel: "Націсніце ўзровень",
    tapTakoOrPickAnExpression: "Націсніце Тако або выберыце выраз ніжэй!",
    theme: "ТЭМА",
    thisSeasonalEditionItemIsNo: "Гэты сезонны прадмет больш не актыўны.",
    tickle: "Паказытаць",
    timestamp: "Часавая пазнака",
    toggleKuroBuddyPanel: "Пераключыць панэль сябра Чорнага",
    totalPayment: "Агульная аплата",
    tryText: "Паспрабаваць",
    trySelectingAnotherMissionFilter: "Паспрабуйце выбраць іншы фільтр місій.",
    unlockThisBadgeFirstToShowcase: "Спачатку разблакуйце гэты значок, каб паказаць яго ў вітрыне.",
    unlocked: "Разблакавана",
    upcoming: "Маючыя адбыцца",
    use: "Выкарыстаць",
    utilityItemNotFound: "Утылітарны прадмет не знойдзены.",
    validFor: "Сапраўдны для:",
    verifiedLedgerEntries: "пацверджаныя запісы рэестра",
    verifyingBankIndonesiaQris: "Праверка Bank Indonesia QRIS...",
    viewEventMissions: "Паглядзець місіі падзеі",
    virtualCoins: "Віртуальныя манеты",
    watchVideosPostCommentsOrCheck: "Глядзіце відэа, пішыце каментарыі або адзначайцеся штодня, каб разблакаваць першыя значкі.",
    yaaawnKuroIsTakingA5: "Зяяяў... Чорны робіць 5-хвілінную дрэмку... Ззз",
    youAlreadyOwnThisCosmeticItem: "Гэты касметычны прадмет у вас ужо ёсць.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (лакальна)",
    accountCreatedPleasePersonalizeYourProfile: "Уліковы запіс створаны! Калі ласка, персаналізуйце свой профіль.",
    accountEmailAddress: "Адрас электроннай пошты ўліковага запісу",
    accountNotFoundToComplete2fa: "Уліковы запіс не знойдзены для завяршэння праверкі 2FA.",
    addAnotherAccount: "Дадаць іншы ўліковы запіс",
    alreadyHaveAnAccount: "Ужо ёсць уліковы запіс?",
    anErrorOccurredWhileProcessingThe: "Падчас апрацоўкі запыту адбылася памылка.",
    and: "і",
    animeFanContentCreatorOnKurotube: "Фанат анімэ і аўтар змесціва на «Чорнай Трубе»!",
    appTheme: "Тэма праграмы",
    appearanceLanguage: "Знешні выгляд і мова",
    available: "Даступна",
    backToSignIn: "Назад да ўваходу",
    becauseKurotubeRunsOnALocal: "Паколькі «Чорная Труба» працуе на лакальным бэкэндзе этапа 2, імітаваны ліст быў адпраўлены на ",
    checkingAvailability: "Праверка даступнасці...",
    chooseAGoogleAccount: "Выберыце ўліковы запіс Google",
    chooseAnActiveKurotubeAccount: "Выберыце актыўны ўліковы запіс «Чорнай Трубы»",
    chooseYourProfileAvatar: "Выберыце аватар профілю",
    chooseYourVisualThemeAndApp: "Выберыце візуальную тэму і мову праграмы",
    closeAccountSwitcher: "Закрыць пераключэнне ўліковых запісаў",
    closeSignIn: "Закрыць уваход",
    confirmNewPassword: "Пацвердзіце новы пароль",
    connecting: "Падключэнне...",
    continue: "Працягнуць",
    continueThisAction: "працягнуць гэта дзеянне",
    continueToKurotubeWithOneTap: "Працягнуць у «Чорную Трубу» ў адзін націск:",
    continueWatchingAsGuest: "Працягнуць прагляд як госць",
    continueWithThisEmail: "Працягнуць з гэтай поштай",
    createAStrongNewPasswordFor: "Стварыце моцны новы пароль для вашага ўліковага запісу «Чорнай Трубы»",
    createKurotubeAccount: "Стварыць уліковы запіс «Чорнай Трубы»",
    createNewAccount: "Стварыць новы ўліковы запіс",
    creatingAccount: "Стварэнне ўліковага запісу...",
    currentPasswordIsIncorrect: "Бягучы пароль няправільны",
    darkTheme: "Цёмная тэма",
    dateOfBirthMin13Years: "Дата нараджэння (мін. 13 гадоў)",
    demoAccountsAreForInteractionSimulation: "Дэма-ўліковыя запісы толькі для імітацыі ўзаемадзеяння і не могуць выкарыстоўвацца для ўваходу.",
    demoAccountsCannotBeUsedTo: "Дэма-ўліковыя запісы не могуць выкарыстоўвацца для ўваходу.",
    devMailboxDevMailbox: "Паштовая скрыня распрацоўніка (/dev/mailbox)",
    displayName: "Імя для паказу",
    emailAddress: "Адрас электроннай пошты",
    emailOrUsername: "Пошта або імя карыстальніка",
    emailOrUsernameNotFound: "Пошта або імя карыстальніка не знойдзена",
    enterOneOfYourUnusedSingle: "Увядзіце адзін з вашых нявыкарыстаных аднаразовых кодаў аднаўлення (напр., ABCD-1234).",
    enterThe6DigitCodeFrom: "Увядзіце 6-значны код з праграмы-аўтэнтыфікатара.",
    enterYourEmailOrUsername: "Увядзіце вашу пошту або імя карыстальніка...",
    enterYourPassword: "Увядзіце ваш пароль...",
    enterYourRegisteredEmailToReceive: "Увядзіце зарэгістраваную пошту, каб атрымаць спасылку для аднаўлення",
    exampleSakuraHaruka: "Прыклад: Sakura Haruka",
    failedToResetPassword: "Не ўдалося скінуць пароль",
    failedToSwitchAccount: "Не ўдалося змяніць уліковы запіс",
    failedToSwitchProfile: "Не ўдалося змяніць профіль",
    fair: "Сярэдні",
    finishEnterHome: "Завяршыць і ўвайсці на галоўную",
    forgotPassword: "Забылі пароль?",
    forgotPassword_2: "Забылі пароль?",
    googleSignInFailedPleaseTry: "Уваход праз Google няўдалы. Паспрабуйце яшчэ раз.",
    hidePassword: "Схаваць пароль",
    iAgreeToKurotube: "Я згаджаюся з «Чорнай Трубой»",
    invalidAuthenticatorCode: "Няправільны код аўтэнтыфікатара.",
    invalidEmailAddressFormat: "Няправільны фармат адраса электроннай пошты",
    invalidOrAlreadyUsedRecoveryCode: "Няправільны або ўжо выкарыстаны код аднаўлення.",
    joinTheLargestCommunityOfAnime: "Далучайцеся да найбуйнейшай супольнасці аўтараў і гледачоў анімэ",
    kidsProfile: "Дзіцячы профіль",
    kurotubeUsersMustBeAtLeast: "Карыстальнікам «Чорнай Трубы» павінна быць мінімум 13 гадоў.",
    kurotubeWillTailorVideoRecommendationsOn: "«Чорная Труба» падбярэ рэкамендацыі відэа ў вашай галоўнай стужцы",
    lightTheme: "Светлая тэма",
    minimum8Characters: "Мінімум 8 сімвалаў...",
    mustBeSignedIn: "Трэба ўвайсці",
    mustBeSignedInToChange: "Трэба ўвайсці, каб змяніць пароль",
    mustBeSignedInToUpdate: "Трэба ўвайсці, каб абнавіць профіль",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Новы пароль",
    newPasswordMustBeAtLeast: "Новы пароль павінен быць мінімум 8 сімвалаў",
    newToKurotubeCommunity: "Новы ў супольнасці «Чорнай Трубы»?",
    noSavedAccountsYetSignIn: "Пакуль няма захаваных уліковых запісаў. Увайдзіце, каб дадаць уліковы запіс.",
    openDevMailbox: "Адкрыць паштовую скрыню распрацоўніка",
    or: "АБО",
    password: "Пароль",
    passwordConfirmationDoesNotMatch: "Пацвярджэнне пароля не супадае",
    passwordMustBeAtLeast8: "Пароль павінен быць мінімум 8 сімвалаў",
    passwordResetLinkSentToDev: "Спасылка для скіду пароля адпраўлена ў /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Токен скіду пароля няправільны або пратэрмінаваны.",
    passwordStrength: "Моцнасць пароля:",
    passwordUpdatedPleaseSignIn: "Пароль абноўлены! Калі ласка, ўвайдзіце.",
    pickAFavoritePresetCharacterOr: "Выберыце любімага гатовага персанажа або загрузіце ўласнае фота",
    pleaseEnterAValidEmailAddress: "Калі ласка, ўвядзіце сапраўдны адрас электроннай пошты",
    pleaseEnterYourDateOfBirth: "Калі ласка, ўвядзіце дату нараджэння (палітыка ўзросту)",
    pleaseEnterYourDisplayName: "Калі ласка, ўвядзіце імя для паказу",
    pleaseEnterYourKurotubeAccountDetails: "Калі ласка, ўвядзіце даныя ўліковага запісу «Чорнай Трубы».",
    pleaseEnterYourKurotubeEmailOr: "Калі ласка, ўвядзіце пошту або імя карыстальніка «Чорнай Трубы»",
    pleaseEnterYourPassword: "Калі ласка, ўвядзіце ваш пароль",
    primaryLanguage: "Асноўная мова",
    profileNotFound: "Профіль не знойдзены",
    quickSignInAsNakamaGoogle: "Хуткі ўваход як Nakama Google",
    recovery: "Аднаўленне",
    recoveryLinkSent: "Спасылка для аднаўлення адпраўлена!",
    registrationFailedPleaseTryAgain: "Рэгістрацыя няўдалая. Паспрабуйце яшчэ раз.",
    rememberMe: "Запомніць мяне",
    repeatNewPassword: "Паўтарыце новы пароль...",
    resetPassword: "Скінуць пароль",
    resetTokenNotFoundPleaseCheck: "Токен скіду не знойдзены. Праверце спасылку яшчэ раз.",
    savedAccounts: "Захаваныя ўліковыя запісы",
    selectedAccountWasNotFound: "Выбраны ўліковы запіс не знойдзены",
    showPassword: "Паказаць пароль",
    signIn: "Увайсці",
    signInFailedPleaseVerifyYour: "Уваход няўдалы. Праверце вашы даныя.",
    signInHere: "Увайсці тут",
    signInToKurotube: "Увайсці ў «Чорную Трубу»",
    signInWithGoogle: "Увайсці праз Google",
    signInWithYourKurotubeAccount: "Увайдзіце з вашым уліковым запісам «Чорнай Трубы», каб узаемадзейнічаць, захоўваць гісторыю праглядаў і падтрымліваць любімых аўтараў!",
    signOutOfAllAccounts: "Выйсці з усіх уліковых запісаў",
    signUp: "Зарэгістравацца",
    signUpNow: "Зарэгістравацца зараз",
    signedOutOfAllAccounts: "Выйшлі з усіх уліковых запісаў",
    signingIn: "Уваход...",
    strong: "Моцны",
    switchAccountProfile: "Змяніць уліковы запіс і профіль",
    termsOfServiceV10: "Умовы абслугоўвання v1.0",
    twoStepVerification: "Двухэтапная праверка",
    twoStepVerification2faIsRequired: "Для гэтага ўліковага запісу патрабуецца двухэтапная праверка (2FA).",
    uniqueUsername: "Унікальнае імя карыстальніка",
    updating: "Абнаўленне...",
    uploadCustomPhoto: "Загрузіць уласнае фота",
    userNotFound: "Карыстальнік не знойдзены",
    usernameIsInvalidOrAlreadyTaken: "Імя карыстальніка няправільнае або ўжо занятае",
    verificationFailedPleaseCheckYourCode: "Праверка няўдалая. Праверце ваш код.",
    verificationToken: "Токен праверкі",
    verificationTokenIsInvalidOrExpired: "Токен праверкі няправільны або пратэрмінаваны.",
    verifySignIn: "Пацвердзіць і ўвайсці",
    verifyUsingYourRegisteredWebauthnPasskey: "Пацвердзіце з зарэгістраваным ключом доступу WebAuthn або біяметрыяй прылады.",
    verifyWithPasskey: "Пацвердзіць ключом доступу",
    verifyingPasskey: "Праверка ключа доступу...",
    veryStrongSecure: "Вельмі моцны (бяспечны)",
    veryWeak: "Вельмі слабы",
    welcomeToKurotube: "Сардэчна запрашаем у «Чорную Трубу»!",
    whatAreYourInterests: "Якія вашы інтарэсы?",
    youMustAgreeToTheKurotube: "Вы павінны пагадзіцца з умовамі абслугоўвання «Чорнай Трубы».",
    yourEmailHasBeenVerifiedPlease: "Ваша пошта пацверджана! Калі ласка, ўвайдзіце.",
  },
  analytics: {
    activeDays: "актыўныя дні",
    activityIndex0100: "Індэкс актыўнасці (0–100)",
    additionalCountriesBreakdown: "Разбіўка па іншых краінах",
    audienceAnalyticsCards: "Карткі аналітыкі аўдыторыі",
    backToYourAudience: "Назад да вашай аўдыторыі",
    clipsCreated: "Кліпаў створана",
    completeBreakdown: "Поўная разбіўка",
    downloadPngCard: "Спампаваць картку PNG",
    failedToRenderKurowrappedCard: "Не ўдалося адлюстраваць картку KuroWrapped.",
    favoriteChannels: "Любімыя каналы",
    hourlyViewingDensity: "Шчыльнасць прагляду па гадзінах",
    hrs: "гадз",
    index0100: "Індэкс 0–100",
    kurowrappedCardIsReadyToShare: "Картка KuroWrapped гатова да публікацыі!",
    latestCreation: "Апошняе стварэнне",
    latestRelease: "Апошні выпуск",
    nextAudienceCard: "Наступная картка аўдыторыі",
    notesSaved: "Нататкі захаваны",
    onThisDayMemories: "Успаміны «У гэты дзень»",
    openFullBreakdown: "Адкрыць поўную разбіўку",
    peak: "Пік",
    previousAudienceCard: "Папярэдняя картка аўдыторыі",
    recentActivity: "Нядаўняя актыўнасць",
    selectKurowrappedYear: "Выбраць год KuroWrapped",
    selected: "Выбрана",
    sessionDurationDistribution: "Размеркаванне працягласці сесій",
    shareCard: "Падзяліцца карткай",
    shares: "Падзяленні",
    swipeTapAnyCardForFull: "Гартайце і націскайце любую картку для поўных падрабязнасцей",
    topVideosLiveStreams: "Топ відэа і жывых стрымаў",
    topZones: "Топ зон",
    totalFollowers: "Усяго падпісчыкаў",
    videosDays: "Відэа і дні",
    viewCategoryDetails: "Паглядзець падрабязнасці катэгорыі",
    viewWatchesClipsAchievementsFromThis: "Паглядзець прагляды, кліпы і дасягненні з гэтага дня ў мінулыя гады",
    watchTime: "Час прагляду",
    watchTime_2: "Час прагляду",
    weeklyActivityDistribution: "Тыднёвае размеркаванне актыўнасці",
    window: "Акно",
    yourAudience: "Ваша аўдыторыя",
  },
  search: {
    allDurations: "Усе працягласці",
    allQualities: "Усе якасці",
    allTypes: "Усе тыпы",
    anytime: "У любы час",
    channels: "Каналы",
    communityCircles: "Колы супольнасці",
    contentChannels: "Змесціва і каналы",
    duration: "Працягласць",
    episode: "Эпізод",
    exploreSearchContent: "Даследаваць і шукаць змесціва",
    followers: "падпісчыкі",
    hasSubtitlesVtt: "Мае субтытры (VTT)",
    highestRated: "Найлепш ацэненыя",
    insideVideoSubtitles: "Унутры відэа (субтытры)",
    long10Min: "Доўгія (> 10 хв)",
    medium110Min: "Сярэднія (1–10 хв)",
    members: "удзельнікі",
    mostPopular: "Самыя папулярныя",
    mostRelevant: "Найбольш рэлевантныя",
    multiAudioDubbed: "Шматмоўнае аўдыя / дубляванае",
    newest: "Найноўшыя",
    noMatchingResults: "Няма супадаючых вынікаў",
    quality: "Якасць",
    resetFilters: "Скінуць фільтры",
    season: "Сезон",
    seasons: "Сезоны",
    seriesSeasons: "Серыялы і сезоны",
    short1Min: "Кароткія (< 1 хв)",
    showAllContent: "Паказаць усё змесціва",
    sortResults: "Сартаваць вынікі",
    thisMonth: "Гэты месяц",
    thisWeek: "Гэты тыдзень",
    thisYear: "Гэты год",
    tryDifferentKeywordsOrAdjustDuration: "Паспрабуйце іншыя ключавыя словы або зменіце фільтры працягласці, якасці і даты загрузкі.",
    typeWordsOrDialogueSpokenInside: "Увядзіце словы або дыялог, які гучыць у відэа, у радок пошуку вышэй, каб перайсці проста да таго моманту.",
    uploadDate: "Дата загрузкі",
    videoMood: "Настрой відэа",
    videos: "ВІДЭА",
    visitChannel: "Наведаць канал",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Актыўныя сесіі, 2FA і прыватнасць",
    allTopics: "Усе тэмы",
    backToHelpCenter: "Назад у даведачны цэнтр",
    clickToUploadScreenshot: "Націсніце, каб загрузіць скрыншот",
    closeTopicExplorer: "Закрыць аглядальнік тэм",
    configurePipCaptionsDanmaku: "Наладзіць PiP, субтытры і данмаку",
    contactUs: "Звяжыцеся з намі",
    describeYourIssueInDetailIncluding: "Падрабязна апішыце вашу праблему, у тым ліку калі яна адбылася або якія паведамленні пра памылкі...",
    didThisOfficialGuideHelpResolve: "Ці дапамагло гэта афіцыйнае кіраўніцтва вырашыць вашу праблему?",
    documentTableOfContents: "Змест дакумента",
    expandAllSteps: "Разгарнуць усе крокі",
    failedToSendSupportMessage: "Не ўдалося адправіць паведамленне ў падтрымку.",
    findGuidesFor60fpsPlaybackDanmaku: "Знайдзіце кіраўніцтва па прайграванні 60FPS, данмаку, субтытрах, наладах уліковага запісу і афлайн-сховішчы.",
    guideCategories: "Катэгорыі кіраўніцтваў",
    guideStepsCopiedToClipboard: "Крокі кіраўніцтва скапіяваны ў буфер абмену.",
    guideSummary: "Зводка кіраўніцтва",
    guidelines: "Кіраўніцтва",
    help: "Дапамога",
    helpPolicySettings: "Налады дапамогі і палітыкі",
    helpCategories: "Катэгорыі дапамогі",
    helpCenter: "Даведачны цэнтр",
    helpSettings: "Налады дапамогі",
    helpTopicExplorer: "Аглядальнік тэм дапамогі",
    helpTopicSearchResults: "Вынікі пошуку тэм дапамогі",
    howCanWeHelp: "Чым мы можам дапамагчы?",
    issueCategory: "Катэгорыя праблемы:",
    issueDescription: "Апісанне праблемы:",
    kurotubeHelpCenter: "Даведачны цэнтр «Чорнай Трубы»",
    kurotubeHelpTopicExplorer: "Аглядальнік тэм дапамогі «Чорнай Трубы»",
    loadingMoreTopics: "Загрузка дадатковых тэм...",
    manageCacheResolution: "Кіраваць кэшам і раздзяляльнасцю",
    maximumScreenshotSizeIs5mb: "Максімальны памер скрыншота — 5 МБ",
    noMatchingTopicsFound: "Супадаючых тэм не знойдзена",
    notHelpful: "Не карысна",
    of: "з",
    officialGuide: "Афіцыйнае кіраўніцтва",
    officialNotesKuroteamTips: "Афіцыйныя нататкі і парады каманды Чорнага",
    officialPolicyLegalDocuments: "Афіцыйныя дакументы палітыкі і права",
    offlineDownloads: "Афлайн-загрузкі",
    openHelpTopicExplorer: "Адкрыць аглядальнік тэм дапамогі",
    openTopicExplorer: "Адкрыць аглядальнік тэм",
    playerAudio: "Плэер і аўдыя",
    pleaseDescribeYourIssueMin8: "Калі ласка, апішыце вашу праблему (мін. 8 сімвалаў)",
    pngJpgUpTo5mb: "PNG, JPG да 5 МБ",
    popular: "Папулярнае",
    popularSearches: "Папулярныя пошукі:",
    prerequisitesRequirements: "Папярэднія ўмовы і патрабаванні",
    print: "Друк",
    privacy: "Прыватнасць",
    questionsAboutThisPolicyContactKurotube: "Пытанні па гэтай палітыцы? Звярніцеся ў падтрымку «Чорнай Трубы».",
    quickJump: "Хуткі пераход",
    quickSelfService: "Хуткае самаабслугоўванне",
    readGuide: "Чытаць кіраўніцтва",
    removeScreenshot: "Выдаліць скрыншот",
    reportAnIssue: "Паведаміць пра праблему",
    screenshotAttachmentOptional: "Укладанне скрыншота (неабавязкова):",
    screenshotPreview: "Папярэдні прагляд скрыншота",
    searchHelpTopics: "Шукаць тэмы дапамогі",
    searchTopicsDanmakuSubtitlesPip: "Шукаць тэмы (данмаку, субтытры, PiP)...",
    selectACategoryOrSearchStep: "Выберыце катэгорыю або шукайце пакрокавыя кіраўніцтва",
    sendHelpMessage: "Адправіць паведамленне дапамогі",
    sendTicketScreenshots: "Адправіць зварот і скрыншоты",
    sendingReport: "Адпраўка справаздачы...",
    show8PopularTopics: "Паказаць 8 папулярных тэм",
    showing: "Паказана",
    stepByStepProcedure: "Пакрокавая працэдура",
    stillNeedHelpSendAnIssue: "Яшчэ патрэбна дапамога? Адпраўце паведамленне пра праблему афіцыйнай камандзе падтрымкі «Чорнай Трубы».",
    supportMessageSavedTheKurotubeSupport: "Паведамленне ў падтрымку захавана! Каманда падтрымкі «Чорнай Трубы» і адміністратары могуць яго разгледзець.",
    terms: "Умовы",
    thankYouForYourFeedback: "Дзякуй за ваш водгук!",
    thankYouForYourFeedbackOur: "Дзякуй за ваш водгук! Наша каманда працягвае паляпшаць нашы кіраўніцтва.",
    theHelpTopicYouAreLooking: "Тэма дапамогі, якую вы шукаеце, магла быць абноўлена або перамешчана.",
    topicNotFound: "Тэма не знойдзена",
    topics: "тэм",
    topics_2: "Тэмы",
    unableToCopyGuideRightNow: "Не ўдаецца скапіяваць кіраўніцтва зараз.",
    viewGuide: "Паглядзець кіраўніцтва",
    yesHelpful: "Так, карысна",
  },
  misc: {
    more: "...яшчэ",
    clickToTestActiveStateMicro: "(Націсніце, каб праверыць актыўны стан і мікраанімацыю)",
    noManualMeaningAdded: "(Ручное значэнне не дададзена)",
    you: "(Вы)",
    importFontsCssActive: "@import fonts.css актыўны",
    msg_1ColorPaletteDesignTokens: "1. Каляровая палітра і токены дызайну",
    msg_2TypographyKurofontShowcase: "2. Тыпаграфіка і прэзентацыя шрыфта Чорнага",
    msg_3TakoMascotChibiBlueOctopus: "3. Талісман Тако (чыбі сіні васьміног)",
    msg_4CustomSvgIconSet26: "4. Уласны набор значкоў SVG (26 аднастайных значкоў)",
    msg_5ReusableBaseUiComponents: "5. Шматразовыя базавыя кампаненты інтэрфейсу",
    msg_6DigitCodeDoesNotMatch: "6-значны код не супадае. Пераканайцеся, што гадзіннік прылады дакладны, і паспрабуйце зноў.",
    accountIsRestrictedFromCreatingTime: "Уліковаму запісу забаронена ствараць часавыя капсулы.",
    addedToPlaylist: "Дададзена ў плэйліст!",
    additionalDetailsOptional: "Дадатковыя падрабязнасці (неабавязкова)",
    allAnimeModernColorTokensKurofont: "Усе анімэ-сучасныя каляровыя токены, тыпаграфіка шрыфта Чорнага, талісман Тако (6 поз), 26 аднастайных значкоў SVG з мікраанімацыямі і шматразовыя базавыя кампаненты для будучых этапаў.",
    animation: "Анімацыя",
    animeVideoTitle: "Назва анімэ-відэа",
    appLockPinMustBe4: "PIN блакавання праграмы павінен быць 4–8 лічбаў.",
    approveSuggestion: "Зацвердзіць прапанову",
    approved: "Зацверджана",
    approvedSkipSegments: "Зацверджаныя сегменты пропуску",
    audioSyncCalibration: "Каліброўка сінхранізацыі аўдыя",
    audioVolumeLevel: "Узровень гучнасці аўдыя",
    authenticationIsRequiredForThisAction: "Для гэтага дзеяння патрабуецца аўтэнтыфікацыя.",
    autoCommunity: "Аўта-супольнасць",
    autoSync: "Аўтасінхранізацыя",
    autoplayMustBeMutedMuted1: "Аўтапрайграванне (павінна быць без гуку / muted=1)",
    autoplayNextVideo: "Аўтапрайграванне наступнага відэа",
    avatarsBadgesChipsVideoCard: "Аватары, значкі, чыпсы і картка відэа:",
    backToFullEpisode: "Назад да поўнага эпізода",
    blockedUrl: "Заблакаваны URL",
    browserDoesNotSupportDuetRecording: "Браўзер не падтрымлівае запіс дуэта",
    canvas2dContextIsUnavailable: "Кантэкст Canvas 2D недаступны",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream не падтрымліваецца ў гэтым WebView",
    cardRescheduledForTomorrow1Day: "Картка перанесена на заўтра (інтэрвал 1 дзень).",
    changesSavedSuccessfully: "Змены паспяхова захаваны!",
    chapterOrSkipMarkerLabelIs: "Пазнака раздзела або маркера пропуску абавязковая.",
    chapterTitleEGMainDiscussion: "Назва раздзела (напр., галоўнае абмеркаванне)",
    checkbox: "Сцяжок",
    chooseOpmlXmlFile: "Выбраць файл .opml / .xml",
    clear: "Ачысціць",
    clearMailbox: "Ачысціць паштовую скрыню",
    clipTitleIsRequired: "Назва кліпа абавязковая.",
    clipsHighlightsAreDisabledByThe: "Кліпы і найлепшыя моманты адключаны аўтарам гэтага відэа.",
    commentsAreDisabledOnThisVideo: "Каментарыі адключаны на гэтым відэа.",
    communityChaptersSkipMarkers: "Раздзелы супольнасці і маркеры пропуску",
    communityCircle: "Кола супольнасці",
    communityContribution: "Унёсак супольнасці",
    communityHighlights: "Найлепшыя моманты супольнасці",
    communityHighlightsAreTurnedOffBy: "Найлепшыя моманты супольнасці выключаны аўтарам для гэтага відэа.",
    communityTrack: "Трэк супольнасці",
    compareTwoVideosSideBySide: "Параўнайце два відэа побач з дадатковай сінхранізацыяй галоўнага гадзінніка",
    configureIceStunTurn: "Наладзіць ICE STUN TURN",
    contentCategory: "Катэгорыя змесціва",
    contentIsLoadedDirectlyFromThe: "Змесціва загружаецца проста з лакальнай базы даных. Увайдзіце як адміністратар, каб загружаць відэа або запаўняць дэма-даныя.",
    continueOpening: "Працягнуць адкрыццё",
    continuePlayback: "Працягнуць прайграванне",
    continueWatchingSeries: "Працягнуць прагляд серыяла",
    contribute: "Унесці ўнёсак",
    contributeSubtitleAudioDub: "Унесці субтытры / аўдыядубляж",
    contributionsAreDisabledForThisVideo: "Унёскі адключаны для гэтага відэа.",
    controlOriginal: "Кіраванне (арыгінал)",
    copyHtmlTags: "Капіяваць тэгі HTML",
    copyIframe: "Капіяваць Iframe",
    copyJson: "Капіяваць JSON",
    copyUrlManuallyFromTheField: "Скапіруйце URL уручную з поля.",
    createFirstClip: "Стварыць першы кліп",
    createYourFavoriteMomentClipFirst: "Спачатку стварыце кліп любімага моманту, каб супольнасць магла галасаваць і ствараць ролік найлепшых момантаў.",
    creatorCurated: "Падабрана аўтарам",
    dataExportedToJson: "Даныя экспартаваны ў JSON",
    databaseResetToDemoData: "База даных скінута да дэма-даных",
    decisionPoint: "Пункт рашэння",
    defaultAudio: "Аўдыя па змаўчанні",
    defaultEmbedAudioTrack: "Аўдыя трэк убудавання па змаўчанні",
    defaultEmbedSubtitle: "Субтытры ўбудавання па змаўчанні",
    defaultMicrophone: "Мікрафон па змаўчанні",
    describeTheContextOrTimestampOf: "Апішыце кантэкст або часавую пазнаку праблемы...",
    describeThisEpisodeOrSongLyrics: "Апішыце гэты эпізод або тэкст песні...",
    destinationDomain: "Домен прызначэння",
    devMailbox: "Паштовая скрыня распрацоўніка",
    disableHighlightsTab: "Адключыць укладку найлепшых момантаў",
    documentId: "ID дакумента",
    documents: "Дакументы",
    downloadQrSvg: "Спампаваць QR SVG",
    dueDate: "Тэрмін",
    dueNow: "Тэрмін зараз",
    duplicate: "Дублікат",
    editPlaylist: "Рэдагаваць плэйліст",
    editVocabulary: "Рэдагаваць слоўнік",
    embedDisabledRestricted: "Убудаванне адключана / абмежавана",
    embedUrl: "URL убудавання",
    enableDefaultSubtitles: "Уключыць субтытры па змаўчанні",
    endSec: "Канец (сек)",
    enterAValidPinToDisable: "Увядзіце сапраўдны PIN, каб адключыць блакаванне праграмы.",
    exampleCyberSakuraEpisode01: "Прыклад: Cyber Sakura, эпізод 01...",
    exampleEnglishFansub: "Прыклад: англійская (фансаб)",
    experimentConfigurationSavedAndStarted: "Канфігурацыя эксперымента захавана і запушчана.",
    exploreRecommended: "Даследаваць рэкамендаванае",
    exported: "Экспартавана:",
    feedIsUnavailable: "Стужка недаступная.",
    feedUrl: "URL стужкі",
    followYourFavoriteCreatorsSoTheir: "Падпісвайцеся на любімых аўтараў, каб іх апошнія загрузкі з’яўляліся ва ўкладцы «Падпіскі».",
    formInputsTextControls: "Палі формы і тэкставыя элементы кіравання:",
    from: "Ад:",
    gearClicked: "Націснута шасцярня",
    goHome: "На галоўную",
    heightPx: "Вышыня (px)",
    hoverForTooltip: "Навядзіце для падказкі",
    iceServerConfigurationPublicStunOptional: "Канфігурацыя сервера ICE (публічны STUN і дадатковы TURN)",
    iframeHtmlCode: "Код HTML Iframe",
    importOpml20SubscriptionsWith: "Імпартаваць падпіскі OPML 2.0 (з папярэднім праглядам)",
    indexeddbIsNotSupportedInThis: "IndexedDB не падтрымліваецца ў гэтым асяроддзі",
    infoNotificationDisplayed: "Інфармацыйнае апавяшчэнне паказана!",
    interactiveDrawer: "Інтэрактыўная панэль",
    interactiveEventsMustHaveBetween2: "Інтэрактыўныя падзеі павінны мець ад 2 да 4 выбараў.",
    internetConnectionRestored: "Інтэрнэт-злучэнне адноўлена!",
    invalidChoice: "Няправільны выбар.",
    invalidClipTimeRange: "Няправільны часавы дыяпазон кліпа.",
    invalidDateTimeFormatUseYyyy: "Няправільны фармат даты/часу. Выкарыстоўвайце YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Няправільная часавая пазнака падзеі.",
    invalidIanaTimezone: "Няправільны часавы пояс IANA.",
    invalidMoodSelection: "Няправільны выбар настрою.",
    invalidOpmlFileOrBlockedBy: "Няправільны файл OPML або заблакаваны праверкай бяспекі.",
    invalidSettingsValue: "Няправільнае значэнне налад.",
    invalidUrlFormat: "Няправільны фармат URL",
    jsonCopied: "JSON скапіяваны",
    kurotubeFeaturedHighlights: "Рэкамендаваныя найлепшыя моманты «Чорнай Трубы»",
    kurotubeFeedRefreshed: "Стужка «Чорнай Трубы» абноўлена!",
    kurotubeMyNotesBookmarks: "Мае нататкі і закладкі «Чорнай Трубы»",
    kurotubeNeedsCameraAndMicrophonePermission: "«Чорнай Трубе» патрэбен дазвол на камеру і мікрафон, каб запісваць вашу рэакцыю разам з арыгінальным відэа. Камера не будзе запісваць аўтаматычна, пакуль вы не націснеце «Запіс».",
    kurotubeShareLink: "Спасылка для публікацыі «Чорнай Трубы»",
    kurotubeOriginal60fpsAnimeVideoStreaming: "«Чорная Труба»: арыгінальнае струменевае анімэ-відэа 60FPS",
    learning: "Навучанне",
    leave: "Пакінуць",
    leftPanel: "Левая панэль",
    less: "менш",
    lightMode: "Светлы рэжым",
    likedYourCommentHyperbubbleAnalogSynth: "Спадабаўся ваш каментарый: «Hyperbubble analog synth sounds amazing»",
    link: "Спасылка:",
    localDbRoleSimulationJsonExport: "Лакальная БД, імітацыя роляў і экспарт JSON",
    localVerificationOrPasswordResetEmails: "Лакальныя лісты пацвярджэння або скіду пароля з’явяцца тут.",
    m: "м",
    mailboxCleared: "Паштовая скрыня ачышчана",
    markerAppliedDirectlyToVideo: "Маркер ужыты проста да відэа!",
    markerApprovedMergedIntoVideo: "Маркер зацверджаны і аб’яднаны з відэа!",
    masterClockSynced: "Галоўны гадзіннік: сінхранізаваны",
    mastered: "Засвоена",
    meaning: "Значэнне",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder недаступны ў гэтым браўзеры",
    mentionedYouInACommentTakokuro: "Згадаў вас у каментарыі: «@takokuro check out this new 4K 50fps fractal!»",
    micMuted: "Мікрафон выключаны",
    microphonePermissionDeniedEnableRecordAudio: "Дазвол на мікрафон адхілены. Уключыце RECORD_AUDIO ў наладах Android/браўзера.",
    millisecondSyncCalibration: "Каліброўка сінхранізацыі ў мілісекундах",
    moveHighlightDown: "Перамясціць вылучэнне ўніз",
    moveHighlightUp: "Перамясціць вылучэнне ўверх",
    myNotesBookmarks: "Мае нататкі і закладкі",
    newPlaylistName: "Назва новага плэйліста...",
    nextEp: "Наступны эп.",
    nextSlide: "Наступны слайд",
    noDefaultSubtitle: "Няма субтытраў па змаўчанні",
    noMatchingVocabularyFound: "Супадаючага слоўніка не знойдзена.",
    noVideoSegmentsToStitch: "Няма сегментаў відэа для сшывання",
    noVideosInThisCategory: "Няма відэа ў гэтай катэгорыі",
    notAuthorizedToApplyWinner: "Не аўтарызаваны для ўжывання пераможцы.",
    notAuthorizedToModifyThisExperiment: "Не аўтарызаваны для змены гэтага эксперымента.",
    notAuthorizedToRollBackExperiment: "Не аўтарызаваны для адкату эксперымента.",
    notesExportedToJsonJson: "Нататкі экспартаваны ў JSON (.json)",
    notesExportedToMarkdownMd: "Нататкі экспартаваны ў Markdown (.md)",
    notesForCreatorOptional: "Нататкі для аўтара (неабавязкова)",
    notification: "Апавяшчэнне",
    now: "Зараз",
    oembed10EndpointResponse: "Адказ канцавой кропкі oEmbed 1.0",
    officialKurotubeChannel: "Афіцыйны канал «Чорнай Трубы».",
    onlyAdminAccountsAreAllowedTo: "Толькі ўліковым запісам адміністратараў дазволена выкарыстоўваць гэтую функцыю хуткай загрузкі.",
    onlyScheduledTimeCapsulesCanBe: "Рэдагаваць можна толькі запланаваныя часавыя капсулы.",
    onlyTheVideoCreatorCanManage: "Толькі аўтар відэа можа кіраваць найлепшымі момантамі.",
    onlyTheVideoOwnerCanCreate: "Толькі ўладальнік відэа можа ствараць A/B эксперыменты.",
    onlyTheVideoOwnerCanManage: "Толькі ўладальнік відэа можа кіраваць рэакцыямі на шкале часу.",
    onlyTheVideoOwnerOrAdmin: "Толькі ўладальнік відэа або адміністратар можа зацвярджаць прапановы.",
    onlyTheVideoOwnerOrAdmin_2: "Толькі ўладальнік відэа або адміністратар можа кіраваць інтэрактыўнымі падзеямі.",
    oopsSomethingWentWrong: "Ой! Нешта пайшло не так",
    opml20SubscriptionImport: "Імпарт падпісак OPML 2.0",
    opmlXmlContents: "Змесціва OPML XML",
    options: "Параметры",
    originalVideo: "Арыгінальнае відэа",
    pasteOpml20FileContents: "Устаўце змесціва файла OPML 2.0 сюды (напр., <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Асабістыя нататкі Markdown і маркеры часавых пазнак захаваны лакальна і праіндэксаваны для пошуку",
    playAt: "Прайграць у",
    playBoth: "Прайграць абодва",
    playlistLinkCopied: "Спасылка на плэйліст скапіявана!",
    playlistSavedToYourLibrary: "Плэйліст захаваны ў вашу бібліятэку",
    pleaseSelectATrackFileFirst: "Калі ласка, спачатку выберыце файл трэка.",
    pleaseSignInFirstToReport: "Калі ласка, спачатку ўвайдзіце, каб паведаміць пра змесціва.",
    previewXml: "Папярэдні прагляд XML",
    previousSlide: "Папярэдні слайд",
    privateFeed: "Прыватная стужка",
    privateOrScheduledVideosCannotBe: "Прыватныя або запланаваныя відэа нельга ўбудоўваць або абагульваць праз убудаванне.",
    proposeNewMarker: "Прапанаваць новы маркер",
    publicFeedUrl: "URL публічнай стужкі",
    publicModerationApprovedContentOnly: "Толькі публічнае змесціва, зацверджанае мадэрацыяй",
    publishReactionDuet: "Апублікаваць рэакцыю-дуэт",
    pullDownToRefreshFeed: "Пацягніце ўніз, каб абнавіць стужку",
    questionOrPromptTextIsRequired: "Тэкст пытання або падказкі абавязковы.",
    reEnableHighlights: "Паўторна ўключыць найлепшыя моманты",
    reaction: "Рэакцыя",
    reactionDuetNotAllowed: "Рэакцыя-дуэт не дазволена",
    reactionDuetPublishedWithOriginalVideo: "Рэакцыя-дуэт апублікавана з указаннем арыгінальнага відэа!",
    reactionDuetStudio: "Студыя рэакцыі-дуэта",
    reactionDuetTitle: "Назва рэакцыі-дуэта",
    reactions: "рэакцыі",
    readingRomaji: "Чытанне / ромадзі",
    readyToAdd: "Гатова да дадання",
    readyToTalk: "Гатова да размовы",
    reconnect: "Перападключыцца",
    reedSolomonQrCode: "QR-код Рыда — Саламона",
    refreshingVideosFromDatabase: "Абнаўленне відэа з базы даных...",
    rejectSuggestion: "Адхіліць прапанову",
    releaseToRefreshFeed: "Адпусціце, каб абнавіць стужку",
    reportContent: "Паведаміць пра змесціва",
    requestingCameraPermission: "Запыт дазволу на камеру...",
    resetTheEntireLocalDatabaseAnd: "Скінуць усю лакальную базу даных і перазагрузіць дэма-даныя?",
    restartHere: "Перазапусціць тут",
    restoreAutomaticSelection: "Аднавіць аўтаматычны выбар",
    retake: "Перазапісаць",
    rightPanel: "Правая панэль",
    rss20Atom10: "Стужка RSS 2.0 і Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Стужкі RSS/Atom даступны толькі для публічных калекцый",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection недаступны ў гэтым асяроддзі WebView.",
    saveConfiguration: "Захаваць канфігурацыю",
    savePlaylist: "Захаваць плэйліст",
    saveToPlaylist: "Захаваць у плэйліст",
    saveVocabularyFromTheVideoPlayer: "Захоўвайце слоўнік з відэаплэера, практыкуйцеся з карткамі SM-2 і экспартуйце калоду Anki CSV.",
    searchLanguageEnglishIndonesia: "Шукаць мову (English, Indonesia, 日本語...)",
    searchMyNotes: "Шукаць мае нататкі",
    searchNoteTextBookmarkLabelsOr: "Шукаць тэкст нататак, пазнакі закладак або назвы відэа...",
    searchWordReadingMeaning: "Шукаць слова, чытанне, значэнне...",
    selectADocumentToViewJson: "Выберыце дакумент, каб паглядзець падрабязнасці JSON.",
    selectAVideoToPlay: "Выберыце відэа для прайгравання",
    selectAnEmailToRead: "Выберыце ліст для чытання",
    selectAnOpmlFileOrPaste: "Спачатку выберыце файл OPML або ўстаўце змесціва OPML XML.",
    selectMicrophone: "Выбраць мікрафон",
    selectReportReason: "Выбраць прычыну скаргі",
    selectRole: "Выбраць ролю",
    shareEmbedVideo: "Падзяліцца і ўбудаваць відэа",
    shareLink: "Падзяліцца спасылкай",
    sharePlaylist: "Падзяліцца плэйлістам",
    shareQrEmbed: "Падзяліцца, QR і ўбудаваць",
    showAnswer: "Паказаць адказ",
    showPlayerControls: "Паказаць элементы кіравання плэерам",
    sideBySide: "Побач",
    signInAsOwnerOrAdmin: "Увайдзіце як уладальнік або адміністратар, каб разгледзець прапановы.",
    signInFirst: "Спачатку ўвайдзіце.",
    signInForStudyMode: "Увайсці для рэжыму навучання",
    signInToApplyTheExperiment: "Увайдзіце, каб ужыць пераможцу эксперымента.",
    signInToChooseABranch: "Увайдзіце, каб выбраць галіну або інтэрактыўную віктарыну.",
    signInToConfigure2faAuthenticator: "Увайдзіце, каб наладзіць аўтэнтыфікатар 2FA.",
    signInToConfigureVideoHighlights: "Увайдзіце, каб наладзіць найлепшыя моманты відэа.",
    signInToCreateAPlaylist: "Увайдзіце, каб стварыць плэйліст",
    signInToCreateAndPublish: "Увайдзіце, каб ствараць і публікаваць кліпы.",
    signInToEditATime: "Увайдзіце, каб рэдагаваць часавую капсулу.",
    signInToEnableAppLock: "Увайдзіце, каб уключыць блакаванне праграмы.",
    signInToFollowChannels: "Увайдзіце, каб падпісвацца на каналы.",
    signInToLikeThisVideo: "Увайдзіце, каб адзначыць гэта відэа як спадабанае.",
    signInToManageAB: "Увайдзіце, каб кіраваць A/B эксперыментамі.",
    signInToPostAComment: "Увайдзіце, каб пакінуць каментарый.",
    signInToReactToComments: "Увайдзіце, каб рэагаваць на каментарыі.",
    signInToRegisterAPasskey: "Увайдзіце, каб зарэгістраваць ключ доступу.",
    signInToRollBack: "Увайдзіце, каб адкаціць.",
    signInToSaveToWatch: "Увайдзіце, каб захаваць у «Глядзець пазней».",
    signInToScheduleATime: "Увайдзіце, каб запланаваць часавую капсулу.",
    signInToSendDanmaku: "Увайдзіце, каб адпраўляць данмаку.",
    signInToSendTimelineReactions: "Увайдзіце, каб адпраўляць рэакцыі на шкале часу.",
    signInToSuggestChaptersOr: "Увайдзіце, каб прапаноўваць раздзелы або маркеры пропуску.",
    signInToUpdateExperimentStatus: "Увайдзіце, каб абнавіць статус эксперымента.",
    signInToVoteForThe: "Увайдзіце, каб галасаваць за найлепшы момант.",
    signInToVoteOnThis: "Увайдзіце, каб галасаваць за настрой гэтага відэа.",
    signInWithAnActiveAccount: "Увайдзіце з актыўным уліковым запісам, каб апублікаваць рэакцыю-дуэт.",
    signInWithAnActiveAccount_2: "Увайдзіце з актыўным уліковым запісам, каб захаваць слоўнік рэжыму навучання.",
    simulatedVerificationPasswordResetEmails: "Імітаваныя лісты пацвярджэння і скіду пароля",
    slider: "Паўзунок",
    sm2Flashcards: "Карткі SM-2",
    sortVocabulary: "Сартаваць слоўнік",
    speaking: "Гаворыць",
    speakingReleaseToMute: "Гаворыць (адпусціце, каб выключыць гук)",
    splitComparisonView: "Падзелены выгляд параўнання",
    spoilerGuardAheadOfYourWatch: "Абарона ад спойлераў: наперадзе вашага прагрэсу прагляду (націсніце, каб паказаць)",
    startSec: "Пачатак (сек)",
    startAtSpecificTimeT: "Пачаць з канкрэтнага часу (?t=)",
    startDuetRecording: "Пачаць запіс дуэта",
    startRecommendedVideosAutomatically: "Аўтаматычна запускаць рэкамендаваныя відэа",
    startSeconds: "Секунды пачатку",
    started4k60fpsPremiereWorldWildlife: "Пачалася прэм’ера 4K 60FPS: дакументальны фільм пра дзікую прыроду",
    stopReviewDuet: "Спыніць і праглядзець дуэт",
    storageFullWhileAssemblingVideoFree: "Сховішча поўнае падчас зборкі відэа. Вызваліце лакальнае месца і паспрабуйце зноў.",
    studyModeStudySm2: "Рэжым навучання (Вучоба і SM-2)",
    submitContribution: "Адправіць унёсак",
    submitReport: "Адправіць скаргу",
    submitTrackContribution: "Адправіць унёсак трэка",
    subscribeChannel: "ПАДПІСАЦЦА НА КАНАЛ",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Слоўнік, захоплены з субтытраў, і карткі з інтэрвальным паўтарэннем",
    successToast: "Усплёск поспеху",
    suggestChaptersSkipIntroOutroVote: "Прапаноўвайце раздзелы, пропуск уступу/канцоўкі, галасуйце або зацвярджайце як уладальнік",
    suggestionRejected: "Прапанова адхілена.",
    switchTestAccount: "Змяніць тэставы ўліковы запіс",
    switchToAdminDemoAccount: "Пераключыцца на ўліковы запіс адміністратара / дэма",
    tabs: "Укладкі",
    takoMascotKawaiiModernComponents: "Талісман Тако і кавай-сучасныя кампаненты",
    tapCardToRevealMeaningReading: "Націсніце картку, каб паказаць значэнне, чытанне і сказ кантэксту",
    targetLanguage: "Мэтавая мова",
    technicalDetails: "Тэхнічныя падрабязнасці",
    theCreatorHasDisabledCommunityContributions: "Аўтар адключыў унёскі супольнасці для гэтага відэа.",
    theHighlightsTabIsDisabledFor: "Укладка найлепшых момантаў адключана для гэтага відэа.",
    theOriginalCreatorDisabledReactionDuet: "Арыгінальны аўтар адключыў дазволы на рэакцыю-дуэт для гэтага відэа.",
    theOriginalVideoCreatorDisabledReaction: "Аўтар арыгінальнага відэа адключыў дазволы на рэакцыю-дуэт для гэтага відэа.",
    theVideoOwnerHasDisabledEmbedding: "Уладальнік відэа адключыў убудаванне гэтага змесціва.",
    theVotingPeriodForBestMoments: "Перыяд галасавання за найлепшыя моманты гэтага відэа закрыты.",
    thisDeviceBrowserDoesNotSupport: "Гэта прылада/браўзер не падтрымлівае ўвод мікрафона WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Гэта дружалюбная анімэ-падказка!",
    thisSideDrawerCanBeUsed: "Гэтую бакавую панэль можна выкарыстоўваць для плэйлістаў, чэргаў «Глядзець пазней» або хуткіх налад.",
    thisTotpCodeHasAlreadyBeen: "Гэты код TOTP ужо быў выкарыстаны. Пачакайце наступны 30-секундны код.",
    thisVideoIsUnavailableForEmbedding: "Гэта відэа недаступна для ўбудавання з-за статусу мадэрацыі.",
    tied: "Нічыя",
    timeCapsuleIsNoLongerIn: "Часавая капсула больш не ў запланаваным статусе.",
    timeCapsuleLengthMustBe1500: "Даўжыня часавай капсулы павінна быць не больш за 1500 сімвалаў.",
    timeCapsuleTextMustBe1: "Тэкст часавай капсулы павінен быць ад 1 да 1500 сімвалаў.",
    timeCapsuleUnlockTimeMustBe: "Час разблакавання часавай капсулы павінен быць у будучыні.",
    timedOutReadingVideoMetadataOr: "Час чакання чытання метаданых відэа скончыўся або файл пашкоджаны.",
    timelineReactionsAreDisabledByThe: "Рэакцыі на шкале часу адключаны ўладальнікам відэа.",
    timingSyncNotesTranslationGlossaryOr: "Нататкі пра сінхранізацыю часу, гласарый перакладу або аўтары...",
    to: "Каму:",
    tokenCode: "Код токена",
    totpAuthenticatorIsNotActiveOn: "Аўтэнтыфікатар TOTP не актыўны на гэтым уліковым запісе.",
    totpCodeOrPasswordVerificationIs: "Для адключэння 2FA патрабуецца код TOTP або праверка пароля.",
    trackLabel: "Пазнака трэка",
    trendingTopics: "Трэндавыя тэмы",
    trimClipBeforePublishing: "Абрэзаць кліп перад публікацыяй",
    tryPickingAnotherCategoryOrReset: "Паспрабуйце выбраць іншую катэгорыю або скінуць фільтр да «Усё».",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (неабавязкова)",
    unknownLimitedContainerMetadataInBrowser: "Невядома (абмежаваныя метаданыя кантэйнера ў браўзеры)",
    unlockTimeMustBeInThe: "Час разблакавання павінен быць у будучыні.",
    unlockingNow: "Разблакаванне зараз",
    unmatched: "Без супадзення",
    unrecognizedEncryptedTotpKeyFormat: "Нераспазнаны фармат зашыфраванага ключа TOTP.",
    unsupportedPhotoFormatUsePngJpg: "Непадтрымліваемы фармат фота. Выкарыстоўвайце .png, .jpg, .jpeg, .heic або .gif.",
    unsupportedReactionEmoji: "Непадтрымліваемы эмодзі рэакцыі.",
    uploadAudioDubFileMp3Wav: "Загрузіць файл аўдыядубляжу (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Загрузіць файл субтытраў (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Выкарыстоўвайце навушнікі падчас запісу, каб гук арыгінальнага відэа не трапляў у ваш мікрафон.",
    userAvatar: "Аватар карыстальніка",
    usesPublicStunByDefaultFor: "Па змаўчанні выкарыстоўвае публічны STUN для P2P. Для строгага NAT праз сеткі ўвядзіце ўласныя даныя TURN (ніколі не ўшывайце іх у праграму).",
    validationGoesHere: "Праверка тут...",
    verification: "Праверка",
    verifyAccount: "Пацвердзіць уліковы запіс",
    video: "відэа",
    videoCardClicked: "Націснута картка відэа!",
    videoDescriptionSynopsis: "Апісанне і сінопсіс відэа",
    videoFileCouldNotBeDecoded: "Відэафайл не ўдалося дэкадаваць плэерам браўзера.",
    videoIsUnavailableForHighlightVoting: "Відэа недаступна для галасавання за найлепшыя моманты.",
    videoIsUnavailableForTimeCapsules: "Відэа недаступна для часавых капсул.",
    videoLinkQrCode: "QR-код спасылкі на відэа",
    viewAllCategories: "Паглядзець усе катэгорыі",
    viewerReactionDensityMapOnTimeline: "Карта шчыльнасці рэакцый гледачоў на шкале часу",
    vocabulary: "Слоўнік",
    vocabularyUpdated: "Слоўнік абноўлены.",
    voiceRoomAccessDenied: "Доступ да галасавога пакоя адхілены.",
    voteForTopMomentClipsFrom: "Галасуйце за кліпы найлепшых момантаў з гэтага эпізода, каб паказаць іх у роліку найлепшых момантаў.",
    votingClosed: "Галасаванне закрыта",
    votingOpen: "Галасаванне адкрыта",
    watchNow: "ГЛЯДЗЕЦЬ ЗАРАЗ",
    watchRoomVoiceChat: "Галасавы чат пакоя прагляду",
    widthPx: "Шырыня (px)",
    word: "Слова",
    youDoNotHavePermissionTo: "У вас няма дазволу рэдагаваць гэтую часавую капсулу.",
    yourAccountIsRestrictedFromVoting: "Вашаму ўліковаму запісу забаронена галасаваць.",
    yourReportHasBeenSentTo: "Ваша скарга адпраўлена камандзе мадэрацыі «Чорнай Трубы».",
    yourStoryPathMap: "Карта вашага сюжэтнага шляху",
    daySun: "Няд",
    dayMon: "Пан",
    dayTue: "Аўт",
    dayWed: "Сер",
    dayThu: "Чац",
    dayFri: "Пят",
    daySat: "Суб",
    sleepModeActiveAutoplayPaused: "Рэжым сну актыўны — аўтапрайграванне на паўзе.",
    loopRecordingEmptyCors: "Запіс цыкла пусты. Пераканайцеся, што відэа прайграваецца і падтрымлівае CORS.",
    noEffect: "Без эфекту",
    kuroHud: "HUD Чорнага",
    sakuraFrame: "Рамка сакуры",
    studioVignette: "Студыйная віньетка",
    calculating: "Вылічэнне...",
    fileWord: "файл",
    msg_28Days: "28 дзён",
    welcomeYourCommunity: "Павітайце вашу супольнасць",
    inviteFollowersToStartADiscussion: "Запрашайце падпісчыкаў пачаць абмеркаванне, апублікаваўшы гатовае прывітальнае паведамленне студыі.",
    useTemplate: "Выкарыстаць шаблон",
    pinFeaturedPost: "Замацаваць рэкамендаваную публікацыю",
    highlightReleaseSchedulesOrYourLatest: "Вылучыце расклады выпуску або апошняе апытанне ў самымверсе стужкі супольнасці.",
    managePin: "Кіраваць замацаваннем",
    growYourCommunity: "Развівайце вашу супольнасць",
    inviteMoreFansToJoinBy: "Запрашайце больш фанатаў далучыцца, падзяліўшыся спасылкай на цэнтр супольнасці вашага канала.",
    publicCreatorOnly: "Публічная • толькі аўтар",
    creatorOnlyPostsModeActive: "Рэжым публікацый толькі аўтара актыўны",
    creatorOnly: "Толькі аўтар",
    myPosts: "Мае публікацыі",
    saveModerationSettings: "Захаваць налады мадэрацыі",
    promoteToModerator: "Павысіць да мадэратара",
    memberMutedFor15Minutes: "Удзельнік заглушаны на 15 хвілін.",
    mute15Minutes: "Заглушыць на 15 хвілін",
    notFound: "Не знойдзена",
    noNotifications: "Няма апавяшчэнняў",
    tapToExpand: "Націсніце, каб разгарнуць",
    mentionMessageCollapsedTapToShow: "Паведамленне-згадка (@) згорнута — націсніце, каб паказаць",
    kidsProfile: "+ Дзіцячы профіль",
    darkDefault: "Цёмная (па змаўчанні)",
    light: "Светлая",
    amoledPureBlack: "AMOLED чыста чорны",
    highContrastWcagAaa: "Высокі кантраст (WCAG AAA)",
    fullAnimations: "Поўныя анімацыі",
    reducedMotion: "Паменшаны рух",
    offNoTransitions: "Выкл (без пераходаў)",
    msg_56pxLarge: "56px (вялікі)",
    comfortableDefault: "Зручны (па змаўчанні)",
    shortcutGuide: "Кіраўніцтва па спалучэннях «?»",
    smooth60fps: "Плыўныя 60fps",
    batterySaver: "Эканомія батарэі",
    maxQuality: "Макс. якасць",
    quietHoursOff: "Ціхі час: ВЫКЛ",
    viewer: "Глядач",
    incognitoOff: "Інкогніта выкл",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, ключы доступу, PIN блакавання праграмы і сесіі",
    preferNotToSay: "Аддаю перавагу не казаць",
    apply: "Ужыць",
    thatNicknameIsReservedOrDisallowed: "Гэты нік зарэзерваваны або забаронены.",
    saveAvatar: "Захаваць аватар",
    month: "Месяц",
    standby: "Чаканне",
    deviceSettings: "Налады прылады",
    disabledAll: "Адключана ўсё",
    highBetterQualityClearerImages: "Высокая (лепшая якасць, выразнейшыя выявы)",
    autoRecommended: "Аўта (рэкамендавана)",
    adjustsToGiveYouTheBest: "Падстройваецца, каб даць вам найлепшы вопыт для вашых умоў",
    higherPictureQuality: "Вышэйшая якасць выявы",
    usesMoreData: "Выкарыстоўвае больш даных",
    dataSaver: "Эканомія даных",
    lowerPictureQuality: "Ніжэйшая якасць выявы",
    higherAudioQuality: "Вышэйшая якасць аўдыя",
    availableForSomeVideosWithKurotube: "Даступна для некаторых відэа з «Чорнай Трубой» Premium. Выкарыстоўвае больш даных.",
    usesLessData: "Выкарыстоўвае менш даных",
    enableAutoPlay: "Уключыць аўтапрайграванне",
    autoPlayOnWiFiData: "Аўтапрайграванне праз Wi-Fi / бясплатныя даныя / мабільныя",
    default: "Па змаўчанні",
    browserPictureInPictureApiIs: "API «малюнак у малюнку» браўзера недаступны ў гэтым браўзеры; рэзервовы міні-плэер застаецца актыўным.",
    standardMode: "Стандартны рэжым",
    autoBalanceVolumeBetweenDifferentVideos: "Аўтаматычна выраўноўваць гучнасць паміж рознымі відэа",
    highDynamicMode: "Рэжым высокай дынамікі",
    retainMoreSoundDetailsButVolume: "Захоўвае больш дэталяў гуку, але гучнасць меншая",
    downloadVideosToSdCardNo: "Спампоўваць відэа на SD-карту (на гэтай прыладзе не выяўлена здымная SD-карта)",
    supporterRanksTierBadges: "Рангі прыхільнікаў і значкі ўзроўняў",
    activeViewersBuildChannelLoyaltyPoints: "Актыўныя гледачы набіраюць ачкі лаяльнасці канала падчас жывых трансляцый «Чорнай Трубы», каб трапіць на дошку топ-прыхільнікаў і паказваць значкі ўзроўняў канала. Адключэнне гэтага схавае ваш ранг на дошцы і адключыць значкі ўзроўняў.",
    liveWatchExpBonus: "Бонус EXP за жывы прагляд",
    yourKurotubeAccountSteadilyEarnsBonus: "Ваш уліковы запіс «Чорнай Трубы» стабільна зарабляе бонусны EXP падчас актыўнага прагляду бягучых жывых стрымаў.",
    liveGiftStickerHighlights: "Найлепшыя моманты жывых падарункаў і стыкераў",
    animatedStickerMilestonesAndKurocoinSupport: "Анімаваныя этапы стыкераў і падарункі падтрымкі манетамі Чорнага, адпраўленыя падчас трансляцыі, з’яўляюцца як вылучаныя паведамленні ў стужцы чата стрыма.",
    copyDiagnosticInfo: "Капіяваць дыягнастычную інфармацыю",
    submitFeedback: "Адправіць водгук",
    notYetCertified: "Яшчэ не сертыфікавана",
    msg_15Minutes: "15 хвілін",
    msg_30Minutes: "30 хвілін",
    msg_60Minutes: "60 хвілін",
    msg_120Minutes: "120 хвілін",
    postUnpinned: "Публікацыя адмацавана.",
    readMore: "...Чытаць далей",
    postPublishedSuccessfully: "Публікацыя паспяхова апублікавана!",
    showSceneStrip: "Паказаць паласу сцэн",
    controlA: "Кіраванне (A)",
    variantB: "Варыянт B",
    variantC: "Варыянт C",
    aBExperimentDraftSaved: "Чарнавік A/B эксперымента захаваны.",
    addVariantC: "+ Дадаць варыянт C",
    optionAExploreNorthCorridor: "Варыянт A — даследаваць паўночны калідор",
    optionBReturnToMainDeck: "Варыянт B — вярнуцца на галоўную палубу",
    startingPreFlightQa: "Запуск перадпалётнай QA...",
    startPreFlightQa: "Пачаць перадпалётную QA",
    allChecksPassedWithNoWarnings: "Усе праверкі пройдзены без папярэджанняў",
    requiresAudioDecodeVideoMetadata: "Патрабуе дэкадавання аўдыя + метаданых відэа",
    totalViews: "Усяго праглядаў",
    avgWatchTime: "Сяр. час прагляду",
    interactionsReactions: "Узаемадзеянні і рэакцыі",
    channelFollowers: "Падпісчыкі канала",
    trafficSources: "Крыніцы трафіку",
    viewerDevices: "Прылады гледачоў",
    estimatedRegionCountryLocale: "Меркаваны рэгіён / краіна (лакаль)",
    submitAppealRequest: "Адправіць запыт на апеляцыю",
    showMore: "Паказаць больш",
    anyoneCanSearchForAndView: "Любы можа шукаць і глядзець",
    anyoneWithTheLinkCanView: "Любы са спасылкай можа глядзець",
    onlyYouAndPeopleYouChoose: "Толькі вы і людзі, якіх вы выбераце, могуць глядзець",
    pickADateAndTimeTo: "Выберыце дату і час, каб зрабіць відэа публічным або прэм’ерай",
    private: "прыватнае",
    createAdd: "Стварыць і дадаць",
    webhookPaused: "Вэбхук на паўзе.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Дастаўка спрабавана і запісана (праверце CORS/сервер канцавой кропкі, калі статус — паўтор).",
    usageTester: "Выкарыстанне і тэстар",
    documentation: "Дакументацыя",
    neverUsed: "Ніколі не выкарыстоўвалася",
    enable: "Уключыць",
    sendRequest: "Адправіць запыт",
    localAudioReady: "Лакальнае аўдыя гатова",
    cameraUnavailable: "Камера недаступная",
    less_2: "Менш",
    notMadeForKids: "Не зроблена для дзяцей",
    practiceMode: "Рэжым практыкі",
    holdRiskyChatMessagesForReview: "Затрымліваць рызыкоўныя паведамленні чата для праверкі",
    showTopFansLeaderboardDuringLive: "Паказваць дошку топ-фанатаў падчас жывога эфіру",
    grantWatchTimeExpToViewers: "Надаваць гледачам EXP за час прагляду",
    showLiveMilestoneCelebrations: "Паказваць святкаванні жывых этапаў",
    permissionRequired: "Патрабуецца дазвол",
    reviewContributions: "Прагледзець унёскі",
    commentsDanmaku: "Каментарыі і данмаку",
    communityPosts: "Публікацыі супольнасці",
    hideComment: "Схаваць каментарый",
    hideDanmaku: "Схаваць данмаку",
    attachImageOptional: "Далучыць выяву (неабавязкова)",
    shortsVideo: "Відэа шортса",
    manageContent: "Кіраваць змесцівам",
    retentionViewsPerformance: "Утрыманне, прагляды і эфектыўнасць",
    uploadQueue: "Чарга загрузкі",
    chunkedMultiPartUploads: "Загрузкі па частках і шматчасткавыя",
    premiereSchedule: "Расклад прэм’еры",
    configureCountdownWaitingRoom: "Наладзіць адлік і пакой чакання",
    statusAppeals: "Статус і апеляцыі",
    policyAccountReviews: "Палітыка і праверкі ўліковых запісаў",
    deviceAudio: "Аўдыя прылады",
    addSound: "Дадаць гук",
    startShortsRecording: "Пачаць запіс шортса",
    heldWiFiOnlyUploadIs: "На ўтрыманні (загрузка толькі праз Wi-Fi ўключана ў наладах эканоміі даных)",
    auto169HdRatioDetection: "Аўта (16:9 HD / выяўленне суадносін)",
    selectVideosToUpload: "Выбраць відэа для загрузкі",
    recommendedForRegularVideosAutoShorts: "Рэкамендавана для звычайных відэа і аўта-шортсаў",
    publishedDirectlyToTheKurotubeShorts: "Апублікавана проста ў стужку шортсаў «Чорнай Трубы»",
    groupSequentialEpisodesP1P2Etc: "Групаваць паслядоўныя эпізоды (P1, P2 і г.д.)",
    watchRelatedEpisode: "Глядзець звязаны эпізод",
    aiDisclosure: "Раскрыццё AI",
    tags: "Тэгі",
    includesPaidPromotion: "Уключае платную рэкламу",
    uploadSubtitlesOrAutoGenerate: "Загрузіць субтытры або згенераваць аўтаматычна",
    manageMultiLanguageDubbing: "Кіраваць шматмоўным дубляжом",
    manageVideoVersions: "Кіраваць версіямі відэа",
    thumbnailsPerLanguage: "Мініяцюры на мову",
    manageVideoChapters: "Кіраваць раздзеламі відэа",
    passedAllPreFlightQaChecks: "Прайшло ўсе перадпалётныя праверкі QA",
    xRayCardAdded: "Картка X-Ray дададзена.",
    addNewXRayCard: "Дадаць новую картку X-Ray",
    addXRayCard: "Дадаць картку X-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Прапанова адпраўлена на галасаванне супольнасці і зацвярджэнне ўладальнікам.",
    labelEGAnimeIntroEnd: "Пазнака (напр., уступ анімэ / канцавыя ціктры)",
    pending: "У чаканні",
    removedFromPlaylist: "Выдалена з плэйліста",
    linkQr: "Спасылка і QR",
    embed: "Убудаваць",
    signInToSaveStudyVocabulary: "Увайдзіце, каб захаваць слоўнік для вучобы.",
    captureVocabularyLoopLine: "Захапіць слоўнік і паўтараць радок",
    saveVocabularyStudyMode: "Захаваць слоўнік (рэжим навучання)",
    moment: "Момант",
    closeVocabularyForm: "Закрыць форму слоўніка",
    loopThisLine: "Паўтараць гэты радок",
    repeatSegment: "Паўтарыць сегмент",
    loopActive: "Паўтор актыўны",
    loopLine: "Паўтор радка",
    tapAWordFromTheActive: "Націсніце слова з актыўных субтытраў або рэдагуйце проста:",
    wordPhrase: "Слова / фраза",
    eGNakama: "напр., ありがとう / nakama...",
    readingOptional: "Чытанне (неабавязкова)",
    eGArigatou: "напр., arigatou",
    meaningTranslation: "Значэнне / пераклад",
    eGThankYou: "напр., Thank you",
    additionalNotesOptional: "Дадатковыя нататкі (неабавязкова)",
    usageContextOrGrammarNotes: "Кантэкст ужывання або граматычныя нататкі...",
    openStudy: "Адкрыць /study",
    saveToFlashcards: "Захаваць у карткі",
    signInToUseWatchLater: "Увайдзіце, каб выкарыстоўваць «Глядзець пазней»",
    videoLinkCopiedToClipboard: "Спасылка на відэа скапіявана ў буфер абмену!",
    unableToCopyLink: "Не ўдаецца скапіяваць спасылку",
    videoHiddenFromYourRecommendations: "Відэа схавана з вашых рэкамендацый",
    reportVideo: "Паведаміць пра відэа",
    study: "Вучоба",
    joinVoice: "Далучыцца да голасу",
    holdPttOrVKey: "Трымайце PTT (або клавішу V)",
    micActive: "Мікрафон актыўны",
    listen: "Слухаць",
    copyOrderNo: "Капіяваць нумар замовы.",
    demoBadgeHidden: "Значок «DEMO» схаваны.",
    startingDemoDataGeneration: "Пачатак генерацыі дэма-даных...",
    seeder: "Сідар",
    gamification: "Гейміфікацыя",
    allStatuses: "Усе статусы",
    video_2: "Відэа",
    removedVideo: "Выдаленае відэа",
    accountBanned: "Уліковы запіс заблакаваны.",
    info: "Інфармацыя",
    warning: "Папярэджанне",
    thankYouForSupportingThisWeek: "Дзякуй за падтрымку выпуску спецыяльнага эпізода гэтага тыдня! Сачыце за закуліснымі кліпамі ва ўкладцы «Відэа і шортсы».",
    msg_2HoursAgo: "2 гадзіны таму",
    openAnimationCollection1BigBuck: "Адкрыць калекцыю анімацыі №1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Адкрыць калекцыю анімацыі №2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Адкрыць калекцыю анімацыі №3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Адкрыць калекцыю анімацыі №4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "Вертыкальны тэст хуткага руху 240 FPS — высокая дакладнасць кадраў",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "Экстрэмальны экшан 120 FPS — выразнасць запаволенага руху",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 дні таму",
    verticalOceanWavesHdTropicalScenery: "Вертыкальныя акіянскія хвалі — HD трапічныя пейзажы",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 дзён таму",
    polls: "Апытанні",
    writeAPostOrDiscussionFor: "Напішыце публікацыю або абмеркаванне для гэтага канала...",
    joinCircle: "Далучыцца да кола",
    sendAMessageToTheChat: "Адправіць паведамленне ў чат...",
    joinCircleToSendMessages: "Далучыцеся да кола, каб адпраўляць паведамленні",
    rsvpConfirmed: "RSVP пацверджаны!",
    watchPartyReminderEnabled: "Напамін пра сумесны прагляд уключаны!",
    wiFiCellular: "Wi-Fi і сотавая сувязь",
    popularTopics: "Папулярныя тэмы",
    yourFeedbackHasBeenNotedTo: "Ваш водгук занатаваны для паляпшэння гэтага кіраўніцтва.",
    copySteps: "Капіяваць крокі",
    collapseAllSteps: "Згарнуць усе крокі",
    kurowrappedCardDownloaded: "Картка KuroWrapped спампавана!",
    memoryCardDownloaded: "Картка памяці спампавана.",
    clips: "Кліпы",
    badges: "Значкі",
    tapArrowsToBrowseOtherDates: "Націскайце стрэлкі, каб праглядаць іншыя даты",
    allActive: "Усе актыўныя",
    archive: "Архіў",
    personal: "Асабістае",
    directChat: "Прамы чат",
    unarchived: "Разархівавана.",
    notes: "Нататкі",
    note: "Нататка",
    importantPriority: "Важнае і прыярытэтнае",
    readyToPreview: "Гатова да папярэдняга прагляду",
    buildDigest: "Дайджэст зборкі",
    newVideoAlertsFromChannelsYou: "Апавяшчэнні пра новыя відэа з каналаў, на якія вы падпісаны, адказы на каментарыі і ўзаемадзеянні будуць з’яўляцца тут у рэальным часе.",
    setPriority: "Устанавіць прыярытэт",
    markAsRead: "Пазначыць як прачытанае",
    markChannelPriority: "Пазначыць канал прыярытэтным",
    unlockPrivateVault: "Разблакаваць прыватнае сховішча",
    offItemsRemainInThisVault: "Выкл.: элементы застаюцца ў гэтым спісе сховішча, але застаюцца бачнымі ў асноўных стужках.",
    vaultQuickHideDisabled: "Хуткае хаванне сховішча выключана",
    wellbeing: "Дабрабыт",
    lockedByAppLockPin: "Заблакавана PIN-кодам блакіроўкі праграмы",
    playVideo: "Прайграць відэа",
    pauseShort: "Паставіць Short на паўзу",
    youGuest: "Вы (госць)",
    noShortsVideos916Yet: "Пакуль няма Shorts-відэа (9:16)",
    resetFiltersToGetBackTo: "Скінуць фільтры, каб вярнуцца да прагляду ўсіх Shorts Чорнай Трубы.",
    sendFeedback: "Адправіць водгук",
    masterClockFree: "Галоўны гадзіннік: бясплатна",
    content: "Кантэнт",
    premiere: "Прэм’ера",
    appeals: "Апеляцыі",
    allDueCardsCompleted: "Усе тэрміновыя карткі выкананы!",
    theSm2AlgorithmHasScheduled: "Алгарытм SM-2 запланаваў вашу наступную сесію паўтарэння з улікам вашага ўзроўню валодання.",
    again: "Яшчэ раз",
    msg_1Day: "1 дзень",
    hard: "Цяжка",
    good: "Добра",
    easy: "Лёгка",
    msg_1TokensColors: "1. Токены і колеры",
    msg_2TypographyKurofont: "2. Тыпаграфіка (ЧорныШрыфт)",
    msg_3TakoMascot6Poses: "3. Маскот Тако (6 поз)",
    msg_426SvgIconSet: "4. Набор з 26 SVG-значкоў",
    msg_5BaseUiComponents: "5. Базавыя кампаненты інтэрфейсу",
    darkMode: "Цёмны рэжым",
    sensorReady: "Датчык гатовы",
    network: "Сетка",
    power: "Сілкаванне",
    bedtimeModeActiveNow: "Рэжым сну актыўны зараз",
    enableBedtimeModeNowTestUi: "Уключыць рэжым сну зараз (тэставы інтэрфейс прыглушэння)",
    kidsProfileAvailable: "Даступны дзіцячы профіль",
    sendRecoveryLink: "Адправіць спасылку для аднаўлення",
    saveNewPassword: "Захаваць новы пароль",
    passwordReset: "Скіданне пароля",
    localAccountPasswordResetRequestClick: "Запыт на скіданне пароля лакальнага ўліковага запісу. Націсніце кнопку ніжэй, каб скінуць пароль.",
    experimentConfigurationSaved: "Канфігурацыя эксперыменту захавана.",
    videoTitleAndThumbnailRestoredTo: "Назва відэа і мініяцюра адноўлены да базавых значэнняў да эксперыменту.",
    newTrackContributionPendingReview: "Новы ўнёсак трэка чакае праверкі",
    trackContributionRejected: "Унёсак трэка адхілены",
    trackContributionApproved50Exp: "Унёсак трэка ўхвалены! (+50 EXP)",
    channelNotFound: "Канал не знойдзены.",
    privateOrUnlistedPlaylistsAreNot: "Прыватныя або недаступныя па спасылцы плэйлісты не паказваюцца ў публічных стужках.",
    kurotubePlaylist: "Плэйліст Чорнай Трубы",
    channelNotFoundInLocalKurotube: "Канал не знойдзены ў лакальным каталогу Чорнай Трубы.",
    alreadySubscribed: "Вы ўжо падпісаны.",
    signInToImportOpmlSubscriptions: "Увайдзіце, каб імпартаваць падпіскі OPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Сіміляваны часовы збой пры запісе падпіскі.",
    channelIsNoLongerAvailable: "Канал больш недаступны.",
    failedToSubscribeToThisChannel: "Не ўдалося падпісацца на гэты канал.",
    dailyCheckIn: "штодзённая адзнака",
    missionRewardClaim: "атрыманне ўзнагароды за місію",
    highlightVote: "голас за хайлайт",
    msg_127001Local2fa: "127.0.0.1 (лакальна + 2FA)",
    verifyYourKurotubeAccount: "Пацвердзіце свой уліковы запіс Чорнай Трубы",
    ifTheEmailIsRegisteredA: "Калі адрас эл. пошты зарэгістраваны, спасылка для скідання адпраўлена ў вашу паштовую скрыню (праверце /dev/mailbox).",
    resetYourKurotubePassword: "Скінуць пароль Чорнай Трубы",
    passwordResetLinkHasBeenSent: "Спасылка для скідання пароля адпраўлена ў /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Аўтаматычнае рэзюмэ: высакаякасны анімэ- і гульнявы кантэнт ад Чорнай Трубы.",
    usernameMustBe330Characters: "Імя карыстальніка павінна быць ад 3 да 30 сімвалаў (малыя літары, лічбы, _, ., -)",
    invalidEmailFormat: "Няправільны фармат адраса эл. пошты",
    videoTitleCannotBeEmpty: "Назва відэа не можа быць пустой",
    videoTitleMax100Characters: "Назва відэа — макс. 100 сімвалаў",
    commentCannotBeEmpty: "Каментарый не можа быць пустым",
    commentMax2000Characters: "Каментарый — макс. 2 000 сімвалаў",
    clipTitleIsRequired_2: "Патрабуецца назва кліпа",
    clipDurationMustBeBetween5: "Працягласць кліпа павінна быць ад 5 да 60 секунд",
    seriesTitleIsRequired: "Патрабуецца назва серыяла",
    seasonTitleIsRequired: "Патрабуецца назва сезона",
    episodeTitleAndVideoReferenceAre: "Патрабуюцца назва эпізоду і спасылка на відэа",
    invalidWatchlistStatus: "Няправільны статус спіса прагляду",
    seriesRatingMustBeBetween1: "Ацэнка серыяла павінна быць ад 1 да 10",
    releaseScheduleMustHaveATitle: "Расклад выхаду павінен мець назву і сапраўдны час UTC у фармаце ISO",
    subtitleAudioContributionDataIsIncomplete: "Дадзеныя ўнёску субтытраў/аўдыя няпоўныя",
    contributionRequestMustIncludeVideoType: "Запыт на ўнёсак павінен уключаць відэа, тып і мову",
    interactiveEventMustHaveAPrompt: "Інтэрактыўная падзея павінна мець падказку і ад 2 да 4 варыянтаў",
    invalidTimelineReactionEmojiOrTimestamp: "Няправільны эмодзі рэакцыі на таймлайне або пазнака часу",
    securityAuditLogRequiresUidAction: "Журнал аўдыту бяспекі патрабуе uid, дзеяння і рэзюмэ.",
    sensitiveDataCannotBeStoredIn: "Адчувальныя дадзеныя нельга захоўваць у журналах аўдыту.",
    mfaCredentialsRequireOwnerUid: "Уліковыя дадзеныя MFA патрабуюць uid уладальніка.",
    mfaSecretsPinsOrRecoveryCodes: "Сакрэты MFA, PIN-коды або коды аднаўлення нельга захоўваць у адкрытым выглядзе.",
    invalidSpoilerProgress: "Няправільны прагрэс спойлера.",
    xRayCardRequiresVideoidAnd: "Картка X-Ray патрабуе videoId і назву.",
    xRayCardTimeRangeMust: "Дыяпазон часу карткі X-Ray павінен задавальняць умове 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "Прапанова X-Ray патрабуе назву.",
    invalidXRaySuggestionCategory: "Няправільная катэгорыя прапановы X-Ray.",
    invalidXRaySuggestionTimeRange: "Няправільны дыяпазон часу прапановы X-Ray.",
    vocabularyEntryRequiresAWordAnd: "Запіс слоўніка патрабуе слова і спасылку на відэа.",
    invalidVocabularyTimestamp: "Няправільная пазнака часу слоўніка.",
    sm2StudyCardMustLink: "Навучальная картка SM-2 павінна спасылацца на запіс слоўніка.",
    sm2EaseFactorMinimumIs: "Мінімум каэфіцыента лёгкасці SM-2 — 1.3.",
    invalidSm2Interval: "Няправільны інтэрвал SM-2.",
    invalidPrivateVaultStructure: "Няправільная структура прыватнага сховішча.",
    timeCapsuleRequiresVideoAuthorUnlock: "Капсула часу патрабуе відэа, аўтара, час разблакавання і часавы пояс.",
    timeCapsuleContentMustBe1: "Змест капсулы часу павінен быць ад 1 да 1500 сімвалаў.",
    invalidTimeCapsuleUnlockTimeFormat: "Няправільны фармат часу разблакавання капсулы часу.",
    invalidWatchRoomVoiceParticipantData: "Няправільныя дадзеныя ўдзельніка галасавога чата Watch Room.",
    incompleteWebrtcSignal: "Няпоўны сігнал WebRTC.",
    aBExperimentRequiresAtLeast: "A/B-эксперымент патрабуе не менш за 2 варыянты і спасылку на відэа.",
    maximum3ThumbnailVariantsAnd2: "Максімум 3 варыянты мініяцюр і 2 варыянты назваў на A/B-эксперымент.",
    invalidABExperimentTelemetry: "Няправільная тэлеметрыя A/B-эксперыменту.",
    invalidABEventType: "Няправільны тып падзеі A/B.",
    invalidCommunityHighlightVote: "Няправільны голас супольнасці за хайлайт.",
    invalidVideoHighlightConfiguration: "Няправільная канфігурацыя хайлайта відэа.",
    invalidHighlightMode: "Няправільны рэжым хайлайта.",
    invalidPreFlightQaReport: "Няправільная справаздача Pre-Flight QA.",
    settingsDocumentRequiresUidAndGroupid: "Дакумент налад патрабуе uid і groupId.",
    unsupportedSettingsSchemaVersion: "Непадтрымліваная версія схемы налад.",
    feedbackCategoryIsRequired: "Патрабуецца катэгорыя водгуку.",
    feedbackMessageMustBeBetween5: "Паведамленне водгуку павінна быць ад 5 да 4000 сімвалаў.",
    kurotubeSecurity: "Бяспека Чорнай Трубы",
    newDeviceLoginDetected: "Выяўлены ўваход з новай прылады",
    totp2faAuthenticatorEnabledOnAccount: "Аўтэнтыфікатар TOTP 2FA ўключаны для ўліковага запісу.",
    totp2faAuthenticatorDisabled: "Аўтэнтыфікатар TOTP 2FA выключаны.",
    totpChallengeVerifiedSuccessfully: "Праверка TOTP паспяхова пройдзена.",
    msg_10NewSingleUseRecoveryCodes: "Было створана 10 новых аднаразовых кодаў аднаўлення.",
    invalidOrAlreadyUsedRecoveryCode: "Няправільны або ўжо выкарыстаны код аднаўлення.",
    webauthnPasskeyVerificationSucceeded: "Праверка ключа доступу WebAuthn паспяхова пройдзена.",
    passkeyRemovedFromAccount: "Ключ доступу выдалены з уліковага запісу.",
    appLockDisabled: "Блакіроўка праграмы выключана.",
    appLockUnlockedWithPin: "Блакіроўка праграмы разблакавана PIN-кодам.",
    appLockPinAttemptFailed: "Няўдалая спроба ўводу PIN-кода блакіроўкі праграмы.",
    directMessage: "асабістае паведамленне",
    image: "[Выява]",
    messageDeleted: "Паведамленне выдалена",
    dynamicsPost: "пост дынамікі",
    postComment: "каментарый да поста",
    casualHangoutForCircleMembers: "Няспешная сустрэча для ўдзельнікаў гуртка",
    episodeTheoriesLoreRecommendations: "Тэорыі пра эпізоды, лор і рэкамендацыі",
    yourCircleMembershipRequestHasBeen: "Ваш запыт на ўступленне ў гурток прыняты.",
    circleRoomMessage: "паведамленне пакоя гуртка",
    messageDeletedByModerator: "Паведамленне выдалена мадэратарам",
    messageRemovedByModerator: "Паведамленне выдалена мадэратарам",
    kurotubeModeration: "Мадэрацыя Чорнай Трубы",
    accountWarning: "Папярэджанне ўліковага запісу",
    accountSuspended: "Уліковы запіс прыпынены",
    kurotubeAppealsTeam: "Каманда апеляцый Чорнай Трубы",
    appealRejected: "Апеляцыя адхілена",
    timeCapsule: "капсула часу",
    timeCapsuleUnlocked: "Капсула часу разблакавана",
    videoWasRemovedOrHiddenBy: "Відэа было выдалена або схавана мадэрацыяй да разблакавання капсулы.",
    videoCommentsWereDisabledByThe: "Каментарыі да відэа былі выключаны аўтарам, калі настаў час разблакавання.",
    timelineReactions: "рэакцыі на таймлайне",
    directMessage_2: "Асабістае паведамленне",
    videoReaction: "рэакцыя на відэа",
    videoComment: "каментарый да відэа",
    commentReaction: "рэакцыя на каментарый",
    videosSavedToWatchLater: "Відэа захаваны ў «Глядзець пазней».",
    signInToJoinWatchRoom: "Увайдзіце, каб далучыцца да галасавога чата Watch Room.",
    yourAccountIsRestrictedFromAccessing: "Ваш уліковы запіс абмежаваны ў доступе да галасавога чата.",
    thisPrivateCircleWatchPartyRoom: "Гэты прыватны пакой Watch Party гуртка даступны толькі ўдзельнікам гуртка.",
    approvedByOwner: "Ухвалена ўладальнікам.",
    xmlDocumentsWithExternalDoctypeEntity: "XML-дакументы з знешнімі DOCTYPE/ENTITY адхіляюцца дзеля бяспекі (абарона ад XXE).",
    unsafeXmlurl: "Небяспечны xmlUrl.",
    unsafeHtmlurl: "Небяспечны htmlUrl.",
    unrecognizedFileFormatUseAValid: "Нераспазнаны фармат файла. Выкарыстайце сапраўдны файл JSON або OPML.",
  },
};