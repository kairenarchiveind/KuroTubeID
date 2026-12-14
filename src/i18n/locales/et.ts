import type { en } from './en';

export const et: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Kaasaegne video voogedastusplatvorm',
    searchPlaceholder: 'Otsing KuroTube',
    upload: 'Laadi üles',
    notifications: 'Teavitused',
    profile: 'Profiil',
    login: 'Logi sisse',
    logout: 'Logi välja',
    guest: 'Külaline',
    settings: 'Seaded',
    language: 'Keel',
    theme: 'Teema',
    dark: 'Tume',
    light: 'Hele',
    close: 'Sulge',
    cancel: 'Tühista',
    confirm: 'Kinnita',
    retry: 'Proovi uuesti',
    loading: 'Laadimine...',
    empty: 'Sisu veel puudub',
    errorTitle: 'Midagi läks valesti',
    errorDesc: 'Vabandust, süsteem viga occurred. Palun proovi uuesti hiljem.',
    backToHome: 'Tagasi avalehele',
    pageNotFound: 'Lehte ei leitud',
    pageNotFoundDesc: 'Kuro searched entire ookean depths but could mitte leia see page:(',
    viewAll: 'Vaata kõiki',
  },
  nav: {
    home: 'Kodu',
    shorts: 'Lühivideod',
    subscriptions: 'Jälgi',
    profile: 'Sina',
    history: 'Ajalugu',
    playlists: 'Esitusloendid',
    watchLater: 'Vaata hiljem',
    likedVideos: 'Meeldinud videod',
    wallet: 'Virtuaalse mündi rahakott',
    rewards: 'Kuro Preemia',
    shop: 'Kuro Pood',
    kurotubestudio: 'KuroTube Stuudio',
    helpCenter: 'Abikeskus',
    styleGuide: 'Style Juhend (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Virtual Mündid',
    totalCoins: 'Virtual Münt Saldo',
    coinRate: 'Virtual Ainult • Ei Real-Raha Väärtus',
    withdrawal: 'Kuro Pood',
    withdrawableBalance: 'Kogu aeg Teenitud',
    balanceUnderReview: 'Kogu aeg Kulutatud',
    monthlyDetails: 'Igakuine Münt & EXP Ledger',
    income: 'Teenitud',
    expenditure: 'Kulutatud',
    viewAllMonths: 'Vaata kõiki Months',
    noRecords: 'Ei münt või EXP tegevus recorded jaoks see period veel.',
    buyCoins: 'Igapäevane Kontrolli--s & Missioonid',
    topUp: 'Earn Mündid',
    exchangeRateNote: 'KuroCoins on 100% virtual. Earn neid via vaata aeg, kommentaarid, igapäevane kontrolli-ins, missioonid, ja looja kaasatus — ei real-raha payments või cashouts.',
    withdrawalNotice: 'Spend Virtual Mündid -s Kuro Pood -l avatar frames, danmaku styles, kleebis packs, ja Kuro maskott outfits.',
  },
  header: {
    searchAria: 'Otsinguriba',
    uploadTooltip: 'Laadi üles uus video',
    notificationsTooltip: 'Tegevuse teavitused',
    mascotTooltip: 'Tere! Mina am Kuro, Official KuroTube maskott!',
    mascotAnimationToggle: 'Maskoti animatsioon',
    voiceListening: 'Kuulamine...',
    voiceListeningPlaceholder: 'Kuulamine... räägi nüüd',
    voiceSearchStart: 'Alusta häälotsingut',
    voiceSearchStop: 'Peata häälotsing',
    voiceSearchNoMatch: 'Kõnet ei suudetud tuvastada. palun proovi uuesti.',
    voiceSearchPermissionDenied: 'Häälotsinguks -l vaja mikrofoni luba.',
    voiceSearchUnavailable: 'Häälotsing pole selles seadmes saadaval.',
  },
  home: {
    heroTitle: 'Tere tulemast juurde KuroTube!',
    heroSubtitle: ' Tasuta Video Laadi üles Platform, Vaata original videod -s stunning kvaliteet üles juurde 240 FPS koos modern visual teema.',
    exploreBtn: 'Avasta sisu',
    featuredTitle: 'Esiletõstetud videod',
    latestUploads: 'Viimased üleslaadimised',
    categoryAll: 'Kõik',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Mängimine & Walkthrough',
    categoryMusic: 'Kaver & Remiks',
    categoryTutorial: 'Animatsiooni õpetus',
    categoryVlog: 'Otaku Vlogi',
  },
  stages: {
    stage1: 'Stage 1: Foundation & Disain Süsteem (Aktiivne)',
    stage2: 'Stage 2: Video Mängija & Vaata Page',
    stage3: 'Stage 3: Täpsem Otsing & Filtering',
    stage4: 'Stage 4: Vertical 60FPS KuroShorts',
    stage5: 'Stage 5: Ajalugu, Esitusloendid & Collections',
    stage6: 'Stage 6: Jälgi & Kanalid',
    stage7: 'Stage 7: Authentication & Kasutaja Kontod',
    stage8: 'Stage 8: Looja Stuudio & Video Management',
    stage9: 'Stage 9: Video Laadi üles & Töötlemine Pipeline',
    stage10: 'Stage 10: Kommentaarid, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Smart Subtiitrid',
    stage12: 'Stage 12: Looja Mündid & Tipping',
    stage13: 'Stage 13: Võrguühenduseta Vahemälu & Sünkrooni Mode',
  },
  styleguide: {
    title: 'KuroTube Disain Süsteem & Token Showcase',
    subtitle: 'Comprehensive showcase disain tokens, typography, kohandatud SVG ikoon määra, ja base UI components.',
    colorsSection: '1. Värv Palette & Teema Tokens',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Maskott (Chibi Sinine Octopus) 6 Expressions',
    iconsSection: '4. Kohandatud SVG Ikoon Määra (26 Ikoonid koos Micro-animations)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const etNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Lehe laadimine ebaõnnestus",
  errorLoadFallback: "KuroTube encountered viga laadimine interface. Puudutus nupp allpool juurde proovi uuesti.",
  actionRetry: "Laadi uuesti",
  bootFailedTitle: "Ebaõnnestus juurde Alusta KuroTube",
  bootReload: "Laadi uuesti",
  shareTitle: "Jaga",
  voicePermissionDenied: "Mikrofon luba keelatud",
  voiceNoMatch: "Ei kõne match",
  voiceTimeout: "Kõne timeout",
  voiceAudioError: "Heli salvestamine viga",
  voiceNetworkError: "Võrk viga",
  voiceUnknownError: "Kõne viga {error}",
  voiceRecognizerUnavailable: "Kõne recognition pole saadaval",
  voiceStartFailed: "Ebaõnnestus juurde alusta kõne recognizer",
  chooserAll: "Vali Fail (Video, Foto, Heli, Dokument)",
  chooserVideoOrImage: "Vali Video või Pilt",
  chooserVideo: "Vali Video",
  chooserAudio: "Vali Heli Fail",
  chooserSubtitle: "Vali Subtiiter Fail",
  chooserImage: "Vali Pilt / GIF",
  chooserFile: "Vali Fail",
  assetMissingError: "Bundled index.html mitte leitud -s assets.",
  appLoadErrorPrefix: "Ebaõnnestus juurde laadi rakendus: {detail}",
  appUnresponsiveError: "Rakendus sisu on mitte responding.",
  rendererStoppedError: "WebView renderer stopped unexpectedly.",
} as const;


export interface EtHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface EtHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: EtHelpStepSeed[];
}

export const etVideos = {
  "items": {
    "v1": {
      "title": "Suur Buck Bunny 4K 60FPS — Blender Ava Film Showcase [Ultra HD]",
      "timestamp": "2 tundi ago"
    },
    "v2": {
      "title": "Fast Motion Testi 240 FPS Native — High Kaader Rate Clarity Testi",
      "timestamp": "5 tundi ago"
    },
    "v3": {
      "title": "Sintel 4K Master — Ava Fantasy Lühike Film [60FPS]",
      "timestamp": "1 päev ago"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animatsioon [1080p]",
      "timestamp": "2 päeva ago"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Stuudio Symphonic Concert",
      "timestamp": "3 päeva ago"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Meri Marine Elu Exploration HD",
      "timestamp": "4 päeva ago"
    },
    "v7": {
      "title": "Kevad — Mägi Fantasy Animated Lühike Film [4K]",
      "timestamp": "5 päeva ago"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 nädal ago"
    },
    "v9": {
      "title": "Tears Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1 nädal ago"
    },
    "h1": {
      "title": "Sintel 4K Master — Ava Animatsioon Funktsioon & Võti Scenes",
      "timestamp": "2 päeva ago",
      "description": "Official ava-source fantasy animated film presented -s 4K koos multilingual subtiiter tugi.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Suur Buck Bunny 4K 60FPS — Renderworks Stuudio Special Edition",
      "timestamp": "Eile",
      "description": "Ava-source animated lühike film -s 4K 60FPS jaoks KuroTube taasesitus benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Kevad — Mägi Prologue & Volumetric Lighting",
      "timestamp": "4 päeva ago",
      "description": "Poetic animated lühike määra -s misty mountains koos cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Fast Motion Testi 240 FPS Native — High Kaader Rate Showcase",
      "timestamp": "2 tundi ago",
      "description": "Native 240 FPS tehniline motion testi jaoks checking kaader smoothness ja mängija responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Stuudio Original — Suur Buck Bunny 4K 60FPS",
      "timestamp": "22 tundi ago",
      "description": "Ava-source 4K 60FPS animated showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Stuudio Master Symphony Concert HD",
      "timestamp": "7 päeva ago",
      "description": "Orchestral muusika performance koos crystal-tühjenda stuudio heli.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Behind Scenes: Caminandes Rigging & Animatsioon Workflow",
      "timestamp": "10-28",
      "description": "Ava 3D character rigging, lighting, ja compositing breakdown.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Stuudio Chill Sessioon",
      "timestamp": "10-20",
      "description": "Relaxing acoustic muusika jaoks studying ja working koos crisp heli.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Ava sci-fi VFX film production showcase -s 4K eraldusvõime.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Ava Film Archive: Elephants Unistus 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Foundation ava-source film project -s HD eraldusvõime.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official NASA 4K 50FPS documentary footage -st Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "Eile",
      "description": "Marine wildlife footage -s crisp HD kvaliteet.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Documentary glacial landscapes ja polar climate dynamics.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Ookean waves ja serene coastal scenery -s HD eraldusvõime.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Ava Animatsioon Kogumik #1 — Suur Buck Bunny 4K",
      "timestamp": "1 yr ago",
      "description": "Archive ava-licensed 4K 60FPS animatsioon.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Ava Animatsioon Kogumik #2 — Sintel 4K Fantasy",
      "timestamp": "1 yr ago",
      "description": "Indonesian ja Japanese subtitled edition jaoks Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Ava Animatsioon Kogumik #3 — Caminandes Llamigos",
      "timestamp": "11 mos ago",
      "description": "Lighthearted comedy animatsioon suitable jaoks kõik ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Ava Animatsioon Kogumik #4 — Kevad Mägi Prelude",
      "timestamp": "9 mos ago",
      "description": "Lugu shepherd ja mets spirits -s misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Testi — High Kaader Precision",
      "timestamp": "1 päev ago",
      "description": "High kaader rate 240 FPS testi -s vertical Lühivideod vorming.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3 päeva ago",
      "description": "Native 120 FPS fast-action klipp jaoks vertical clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ookean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 päeva ago",
      "description": "Ava-licensed high-eraldusvõime vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Presented -s high kvaliteet -l KuroTube. Sinu viimane taasesitus position on salvestatud automatically so sina saab resume anytime.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Viimased KuroTube Video Väljalase [Stuudio Showcase]",
    "streamTitle": "KuroTube Voog — Video #{id}",
    "justNowTimestamp": "Lihtsalt nüüd",
    "defaultDescription": "Official KuroTube broadcast koos automatic kohalik-salvestusruum taasesitus position tracking.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const etLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Tingimused Teenus",
    "subtitle": "Governing rules jaoks kasutades KuroTube voogedastus platform, virtual preemiad, ja looja tools.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "-lt accessing või kasutades KuroTube, sina agree juurde comply koos need Tingimused Teenus ja kõik applicable kohalik laws.",
          "Sina peab olema juures vähemalt 13 years vana (või minimum digital nõusolek vanus -s sinu jurisdiction) või kasuta supervised Kids Profiil managed -lt parent või guardian."
        ]
      },
      "user-content": {
        "heading": "2. Looja Sisu & Intellectual Property",
        "paragraphs": [
          "Loojad retain ownership original anime animations, covers, vlogs, subtiitrid, ja kommentaarid nemad laadi üles juurde KuroTube.",
          "Sina grant KuroTube non-exclusive litsents juurde host, transcode, caption, watermark (kui lubatud -lt sina), ja distribute sinu published videod üle feeds ja embeds.",
          "Tee mitte laadi üles unauthorized copyrighted episoodid, malware, või misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Preemiad",
        "paragraphs": [
          "KuroCoins ja Vaata-Aeg EXP on 100% virtual points teenitud through kogukond participation ja vaata tegevus. Nemad carry zero real-raha monetary väärtus ja ei saa olema bought, sold, transferred externally, või redeemed jaoks sularaha."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Modereerimine",
        "paragraphs": [
          "Kontod violating meie Kogukond Juhised või bypassing recipient Anti-Harassment eelistused mai nägu sisu removal, kommentaar restriction, temporary peatamine, või permanent ban, subject juurde meie -s-rakendus Apellatsioonid process."
        ]
      },
      "contact": {
        "heading": "5. Juriidiline & Tugi Contact",
        "paragraphs": [
          "Jaoks tingimused inquiries või notices, contact support@kurotube.app või saada -s-rakendus teata via Seaded -> Abi ja Poliitika -> Saada Tagasiside."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privaatsus Poliitika",
    "subtitle": "Transparent disclosure kuidas KuroTube handles konto profiles, eelistused, kohalik salvestusruum, ja turvalisus andmed.",
    "sections": {
      "data-collected": {
        "heading": "1. Teave Sina Provide & Kohalik-Esimene Salvestusruum",
        "paragraphs": [
          "KuroTube stores sinu konto profiil (nickname, avatar, gender, kuupäev birth, bio, UID), seaded üle kõik 12 core kategooriad ja Täpsem tabs, vaata ajalugu, esitusloendid, ja võrguühenduseta allalaadimised locally -l sinu seade kasutades IndexedDB ja localStorage.",
          "Seade-bound seaded (SD kaart selection ja kohalik vahemälu cleanup timestamps) remain strictly -l see seade ja mitte kunagi overwrite muu seadmed."
        ]
      },
      "privacy-controls": {
        "heading": "2. Sinu Privaatsus & Ohutus Controls",
        "paragraphs": [
          "Sina kontroll visibility tellimused, meeldinud videod, ja esitusloendid, Incognito browsing mode, Ajalugu Auto-Kustuta windows (7/30/90 päeva), Privaatne Vault PIN locking, DM smart filtrid, keyword blocklists, ja Anti-Harassment restrictions.",
          "Konto Turvalisus Teavitused remain lubatud -lt vaikimisi ja saab ikka alert sina ajal Tee Mitte Disturb so unauthorized tegevus on mitte kunagi peidetud."
        ]
      },
      "export-deletion": {
        "heading": "3. Andmed Ekspordi, Retention & Deletion",
        "paragraphs": [
          "Sina mai ekspordi valmis JSON varukoopia või OPML tellimused fail anytime -s Seaded -> Täpsem -> Andmed ja salvestusruum, või tühjenda rakendus vahemälu space ilma affecting võrguühenduseta videod.",
          "Privaatsus ja Andmed Protection küsimused mai olema sent juurde privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Kogukond Juhised",
    "subtitle": "Keeping KuroTube welcoming, spoiler-turvaline, ja respectful jaoks anime fans ja loojad.",
    "sections": {
      "respect": {
        "heading": "1. Olema Respectful & Zero Harassment",
        "paragraphs": [
          "Ei hate kõne, doxxing, targeted harassment, või unwanted explicit DMs. Loojad saab restrict kommentaarid, opinions, ja privaatne sõnumid juurde Followed kontod või blokeeri abusive kasutajad."
        ]
      },
      "spoilers": {
        "heading": "2. Silt Anime & Manga Spoilers",
        "paragraphs": [
          "Alati lülita Spoiler silt -l kommentaarid, danmaku, või kogukond postitused containing hiljutised episood plot twists so Spoiler Guard saab protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Apellatsioonid",
        "paragraphs": [
          "Teata violations directly -st ükskõik milline video, kommentaar, või vestlus, või contact safety@kurotube.app. Enforcement warnings ja removals saab olema appealed cleanly inside Looja Stuudio."
        ]
      }
    }
  }
};

export const etZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime sari, AMVs, sakuga breakdowns, ja viimased episood reviews.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Sari",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Recommendations"
      }
    },
    "animation": {
      "name": "Animatsioon",
      "description": "Original 2D/3D animatsioon, CGI, character rigging, ja independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animatsioon",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Lühivideod"
      }
    },
    "music": {
      "name": "Muusika",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, ja original arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Kaver & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Tants",
      "description": "Idol tants covers, traditional Nusantara dances, ja modern tänav freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Tants Kaver",
        "traditional-dance": "Traditional Tants",
        "freestyle": "Freestyle & Tänav"
      }
    },
    "games": {
      "name": "Games",
      "description": "Exciting gameplay, boss fight juhendid, lore deep-dives, ja esports highlights.",
      "tagline": "Esports, Lore & Esita",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Teadmised",
      "description": "Populaarsed teadus, astronomy, cultural ajalugu, Japanese keel, ja logic.",
      "tagline": "Teadus, Ajalugu & Lang",
      "subCategories": {
        "science-space": "Teadus & Space",
        "history-culture": "Ajalugu & Culture",
        "language": "Keel Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget reviews, ja practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Disain & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Igapäevane vlogs, aesthetic desk setups, productivity routines, ja travel.",
      "tagline": "Vlogi, Seadista & Travel",
      "subCategories": {
        "daily-vlog": "Igapäevane Vlogi",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Toit",
      "description": "Homemade ramen recipes, tänav toit, Japanese desserts, ja matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Kodu Recipes",
        "japanese-asian-food": "Japanese & Asian Toit",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat moments, ookean & octopus aquariums, ja wildlife haridus.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Elu",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Vorm workouts, badminton, hommik runs, ja match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie lühike films, cinematography breakdowns, ja cinema värv grading.",
      "tagline": "Cinema, Stuudio & Indie",
      "subCategories": {
        "short-film": "Lühike Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Kõik",
    "anime": "Anime",
    "animation": "Animatsioon",
    "music": "Muusika",
    "games": "Games",
    "knowledge": "Teadus",
    "technology": "Tech",
    "food": "Toit",
    "film": "Film",
    "new_creators": "Uus Loojad"
  }
};

export const etSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Konto Profiil",
    "time-management": "Aeg Management",
    "notification": "Teavitus",
    "message-settings": "Sõnum Seaded",
    "other-settings": "Muu Seaded",
    "quality": "Kvaliteet",
    "playback": "Taasesitus",
    "data-saving": "Andmed Saving",
    "downloads": "Allalaadimised",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Abi ja Poliitika"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Laadi üles, square-crop, või eemalda profiil pilt (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nickname",
      "description": "2–24 characters, profanity-filtered, 7-päev cooldown vahel changes."
    },
    "S01-03": {
      "label": "Gender",
      "description": "Choose Male, Female, Non-binary, või Prefer mitte juurde ütle."
    },
    "S01-04": {
      "label": "Kuupäev Birth",
      "description": "Accessible kuupäev picker; ei future dates; asks confirmation -l muutus."
    },
    "S01-05": {
      "label": "Personal Signature",
      "description": "Multiline bio üles juurde 120 characters koos otse counter."
    },
    "S01-06": {
      "label": "UID (Unique Identification)",
      "description": "Loe-ainult konto identifier koos üks-puudutus kopeeri nupp."
    },
    "S01-07": {
      "label": "QR Kood Profiil",
      "description": "Võrguühenduseta-capable profiil QR kood koos salvesta, jaga, ja kopeeri link."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Igapäevane, iganädalane, ja igakuine vaata-aeg chart koos per-kategooria split ja accessible andmed laud."
    },
    "S02-02": {
      "label": "Remind me kui it's bedtime",
      "description": "Soft wind-alla prompt ajal sinu maga aken koos 10-min snooze ja dismiss."
    },
    "S02-03": {
      "label": "Remind me juurde take break",
      "description": "Pauses aktiivne taasesitus juures chosen interval (15–90 min) koos Resume või Dismiss."
    },
    "S02-04": {
      "label": "Lühivideod Feed Limit",
      "description": "Shows Tako peata kaart kui igapäevane Lühivideod vaata aeg reaches limit."
    },
    "S03-01": {
      "label": "Master Lülitu",
      "description": "Opens seade OS või brauser teavitus luba seaded."
    },
    "S03-02": {
      "label": "Tee Mitte Disturb",
      "description": "Silences non-critical teavitused samal ajal kui keeping Konto Turvalisus alerts aktiivne."
    },
    "S03-03": {
      "label": "Interaction Teavitus [meeldib, kommentaar, @]",
      "description": "Receive teavitused kui kasutajad meeldib, kommentaar, või @mention sinu sisu."
    },
    "S03-04": {
      "label": "Ajakava järgi Digest",
      "description": "Bundle uuendused sisse ajakava järgi teavitus digest."
    },
    "S03-05": {
      "label": "Tellimused",
      "description": "Notify kui subscribed loojad laadi üles uus videod või premieres."
    },
    "S03-06": {
      "label": "Anime/Drama Uuendus Reminders",
      "description": "Notify kui tracked anime või drama releases drop."
    },
    "S03-07": {
      "label": "Sari Uuendus Reminders",
      "description": "Notify -l uus episoodid või seasons jaoks followed sari."
    },
    "S03-08": {
      "label": "Otsing Sisu Uuendus Reminders",
      "description": "Alerts jaoks salvestatud otsing topics ja uus matching uploads."
    },
    "S03-09": {
      "label": "Muu Subscription/Ajakava järgi Reminders",
      "description": "Additional reminders -st followed kanalid ja premieres."
    },
    "S03-10": {
      "label": "Soovitatud Videod",
      "description": "Curated video recommendations matching sinu interests."
    },
    "S03-11": {
      "label": "Soovitatud Ways juurde Loo",
      "description": "Looja inspiration, trending templates, ja remiks challenges."
    },
    "S03-12": {
      "label": "Tegevus -l Minu Kanal",
      "description": "Subscriber milestones, kogukond kaasatus, ja kanal mentions."
    },
    "S03-13": {
      "label": "Tegevus -l Minu Kommentaarid",
      "description": "Replies, looja hearts, ja meeldimised -l kommentaarid sina posted."
    },
    "S03-14": {
      "label": "Promotional Sisu ja Offers",
      "description": "Opt--s ainult announcements jaoks seasonal sündmused ja esiletõstetud campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify kui teine looja või kasutaja @mentions sinu handle."
    },
    "S03-16": {
      "label": "Toode Uuendused",
      "description": "Funktsioon releases, improvements, ja platform announcements."
    },
    "S03-17": {
      "label": "Vaata -l TV",
      "description": "Teavitused kui casting või pairing koos Smart TV seadmed."
    },
    "S03-18": {
      "label": "Keela Sounds & Vibrations",
      "description": "Näita silent teavitused ilma teavitus chimes või haptic vibration."
    },
    "S03-19": {
      "label": "Nüüd Playing",
      "description": "Näita persistent media kontroll teavitus ajal taust taasesitus."
    },
    "S03-20": {
      "label": "Teised Reusing Minu Sisu",
      "description": "Notify kui vaatajad loo klipid, reaktsioonid, või duets -st sinu videod."
    },
    "S03-21": {
      "label": "Laadi üles Teenus Teavitused",
      "description": "Alerts jaoks laadi üles completion, encoding readiness, ja preflight QA tulemused."
    },
    "S03-22": {
      "label": "Väärtus-Added Teenus Teavitused",
      "description": "Looja märgid, seasonal missioon preemiad, ja virtual münt uuendused."
    },
    "S03-23": {
      "label": "Konto Turvalisus Teavitus",
      "description": "Critical alerts jaoks uus seade logins, parool/PIN changes, ja MFA."
    },
    "S03-24": {
      "label": "-s-Rakendus Parimad Banner Reminder",
      "description": "Kuva non-blocking parimad teavitus banners samal ajal kui browsing inside KuroTube."
    },
    "S04-01": {
      "label": "Teavitus",
      "description": "Luba või vaigista incoming otsesõnum ja vestlus ruum teavitused."
    },
    "S04-02": {
      "label": "Otsesõnums Smart Filter",
      "description": "Automatically filter rämps, suspicious lingid, ja teadmata sender bursts."
    },
    "S04-03": {
      "label": "Halda Vaikimisi Sõnum Blocklist Keywords",
      "description": "Lisa, lülita, eemalda, või lähtesta keywords see automatically peida matching sõnumid."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Choose kes saab notify või reach sina via replies ja @mentions."
    },
    "S04-05": {
      "label": "Meeldimised",
      "description": "Choose whose meeldimised trigger teavitused -l sinu videod ja kommentaarid."
    },
    "S04-06": {
      "label": "Uus Jälgijad",
      "description": "Hiljutised Teavitus, Mitte kunagi, või Remind Me kokkuvõte jaoks uus jälgijad."
    },
    "S04-07": {
      "label": "Collapse Mentioned Kasutaja Sõnumid",
      "description": "Collapse multi-mention thread sõnumid sisse compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Management",
      "description": "Vaade ja unblock blokeeritud kasutajad; synced directly koos Privaatsus blokeeritud kasutajad."
    },
    "S04-09": {
      "label": "Anti-Harassment Teavitus",
      "description": "Separately restrict kes saab postitus kommentaarid, opinions, või saada privaatne sõnumid."
    },
    "S05-01": {
      "label": "Tühjenda Salvestusruum Space",
      "description": "Reclaim cached thumbnails ja temp andmed ilma deleting allalaadimised või konto."
    },
    "S05-02": {
      "label": "Pilt Watermark Seaded",
      "description": "Choose Keelatud, Keskus Pilt, või Right Bottom jaoks exported/shared pildid."
    },
    "S05-03": {
      "label": "Auto-Prepare Installation Packages -l Wi-Fi",
      "description": "Pre-stage rakendus shell uuendused ainult kui ühendatud juurde unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Auto-Hüppa",
      "description": "Pakkumine explicit banner prompt kui sina paste/focus koos KuroTube link."
    },
    "S05-05": {
      "label": "Screenshot Quick Sharing",
      "description": "Quick jaga nupp pärast mängija kaader capture (respects Vault/Incognito rules)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Auto-paus taasesitus pärast Keelatud, 15, 30, 60, 120 min, või Kohandatud kestus."
    },
    "S06-01": {
      "label": "Video Kvaliteet -l Mobiil Networks",
      "description": "Auto (Soovitatud), Higher Pilt Kvaliteet, või Andmed Saver -l cellular andmed."
    },
    "S06-02": {
      "label": "Video Kvaliteet -l Wi-Fi",
      "description": "Submenu radio: Auto (Soovitatud), Higher Pilt Kvaliteet, või Andmed Saver."
    },
    "S06-03": {
      "label": "Heli Kvaliteet",
      "description": "Vali Higher Heli Kvaliteet või Normal heli voog preference."
    },
    "S07-01": {
      "label": "Autoplay Järgmine Video",
      "description": "Automatically advance juurde järgmine video või episood kui taasesitus finishes."
    },
    "S07-02": {
      "label": "Double-Puudutus juurde Seek",
      "description": "Seek interval -st 5 juurde 60 sekundit (step 5s), kasutatud jaoks double-puudutus ja arrow keys."
    },
    "S07-03": {
      "label": "Suum juurde Fit Ekraan",
      "description": "Vaikimisi video aspect mode fills viewport ilma must letterbox bars."
    },
    "S07-04": {
      "label": "Pilt--s-Pilt",
      "description": "Luba floating Pilt--s-Pilt taasesitus kus supported -lt sinu brauser/seade."
    },
    "S08-01": {
      "label": "Andmed Saving Mode",
      "description": "Master lülitu applying andmed-conscious caps üle voogedastus ja allalaadimised."
    },
    "S08-02": {
      "label": "Reduce Smart Laadi alla Kvaliteet",
      "description": "Cap soovitatud taust smart allalaadimised juurde 360p."
    },
    "S08-03": {
      "label": "Reduce Laadi alla Kvaliteet",
      "description": "Automatically cap võrguühenduseta allalaadimised juurde 480p või lower."
    },
    "S08-04": {
      "label": "Ainult Laadi alla üle Wi-Fi või Unrestricted Andmed",
      "description": "Paus allalaadimised -l metered cellular networks unless explicitly overridden."
    },
    "S08-05": {
      "label": "Laadi üles üle Wi-Fi Ainult",
      "description": "Järjekord looja video uploads -l cellular networks until Wi-Fi on saadaval."
    },
    "S08-06": {
      "label": "Muted Taasesitus kui Feeds üle Wi-Fi Ainult",
      "description": "Keela mobiil-andmed animated hover/inline previews; laadi -l Wi-Fi ainult."
    },
    "S08-07": {
      "label": "Vali Kvaliteet jaoks Iga Video",
      "description": "Prompt kvaliteet choice -l cellular taasesitus instead kasutades vaikimisi auto."
    },
    "S08-08": {
      "label": "Mobiil Andmed Usage Reminder",
      "description": "Notify kui high-bitrate voogedastus uses significant cellular andmed."
    },
    "S08-09": {
      "label": "Reduce Video Kvaliteet",
      "description": "Cap taasesitus bitrate/eraldusvõime dynamically juurde conserve bandwidth."
    },
    "S09-01": {
      "label": "Laadi alla Kvaliteet",
      "description": "Vaikimisi võrguühenduseta eraldusvõime: 144p, 240p, 360p, 480p, 720p, 1080p, või 1440p."
    },
    "S09-02": {
      "label": "Laadi alla üle Wi-Fi Ainult",
      "description": "Require Wi-Fi ühendus enne starting uus video allalaadimised."
    },
    "S09-03": {
      "label": "Soovitatud Allalaadimised",
      "description": "Luba KuroTube juurde suggest või järjekord smart võrguühenduseta picks -l Wi-Fi."
    },
    "S09-04": {
      "label": "Kasuta SD Kaart",
      "description": "Salvesta võrguühenduseta videod juurde removable SD salvestusruum kui saadaval -l Android."
    },
    "S09-05": {
      "label": "Kustuta Kõik Allalaadimised",
      "description": "Eemalda kõik võrguühenduseta videod koos confirmation prompt showing count ja freed suurus."
    },
    "S09-06": {
      "label": "Saadaval Salvestusruum",
      "description": "Visual bar Internal Salvestusruum (ja SD Kaart kui present) kasutades real salvestusruum quota."
    },
    "S10-01": {
      "label": "Hoia jaoks Review",
      "description": "Automatically hoia flagged või potentially inappropriate otse vestlus sõnumid."
    },
    "S10-02": {
      "label": "Parimad Fans (Leaderboard)",
      "description": "Kuva Parimad Fans leaderboard ajal otse streams ja kanal premieres."
    },
    "S10-03": {
      "label": "Vaata Aeg XP",
      "description": "Earn ja award otse vaata-aeg EXP toward seasonal märgid."
    },
    "S10-04": {
      "label": "Superchat & Kleebis Celebrations",
      "description": "Näita celebratory animations jaoks virtual superchat kleebised -s otse vestlus."
    },
    "S11-01": {
      "label": "Accessibility Mängija",
      "description": "Hoia mängija controls nähtav longer koos tühjenda focusable jäta vahele/caption controls."
    },
    "S12-01": {
      "label": "Abi",
      "description": "Ava Abikeskus FAQ koos instant otsing ja topic juhendid."
    },
    "S12-02": {
      "label": "KuroTube Privaatsus Poliitika",
      "description": "Loe kuidas KuroTube protects sinu konto, kohalik andmed, ja privaatsus controls.",
      "submenuGroupLabel": "Teave Keskus"
    },
    "S12-03": {
      "label": "KuroTube Tingimused Teenus",
      "description": "Review usage rules, looja ownership, ja virtual münt juhised.",
      "submenuGroupLabel": "Teave Keskus"
    },
    "S12-04": {
      "label": "Saada Tagasiside",
      "description": "Saada bug reports või suggestions directly juurde database jaoks Admin review.",
      "submenuGroupLabel": "Teave Keskus"
    },
    "S12-05": {
      "label": "Teave KuroTube",
      "description": "Rakendus versioon, build hash, ava-source licenses, PWA install, ja Kogukond Juhised.",
      "submenuGroupLabel": "Teave Keskus"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Konto",
      "description": "Sub-profiles, ühendatud identity, ja deletion status"
    },
    "adv-appearance": {
      "title": "Välimus",
      "description": "Tume, Hele, AMOLED, High Contrast, Teema Stuudio & motion"
    },
    "adv-language-region": {
      "title": "Keel",
      "description": "Rakendus keel ja AI postitus translation"
    },
    "adv-player": {
      "title": "Mängija",
      "description": "Kiirus, kordus, remappable klaviatuur shortcuts, ja gestures"
    },
    "adv-audio": {
      "title": "Heli",
      "description": "SFX, equalizer presets, helitugevus normalization, ja heli tracks"
    },
    "adv-subtitles": {
      "title": "Subtiitrid",
      "description": "Caption sizing, taust opacity, bilingual, SDH, AD & Sign Keel"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, kiirus, ja Spoiler Guard link"
    },
    "adv-background-playback": {
      "title": "Taust taasesitus",
      "description": "Heli-ainult mode ja taust esita controls"
    },
    "adv-data-storage": {
      "title": "Andmed ja salvestusruum",
      "description": "Ajalugu auto-kustuta, vahemälu clearing, performance tier, ekspordi/impordi"
    },
    "adv-notifications": {
      "title": "Teavitused",
      "description": "Quiet tundi, ajavöönd, frequency caps, ja Smart Digest"
    },
    "adv-privacy": {
      "title": "Privaatsus",
      "description": "Incognito, Privaatne Vault, tellimused, meeldimised, ja blocklist"
    },
    "adv-security": {
      "title": "Turvalisus",
      "description": "Parool, 2FA/TOTP, Passkeys, Rakendus Lukk PIN, aktiivne sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Kids Mode, iganädalane kids teata, ja Lühivideod/aeg PIN lukk"
    },
    "adv-about": {
      "title": "Teave",
      "description": "Tingimused, Privaatsus Poliitika, Kogukond Juhised, Tagasiside, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Nickname peab olema 2 juurde 24 characters",
    "nicknameProhibited": "Nickname contains reserved või prohibited word",
    "payloadObject": "Seaded payload peab olema object",
    "invalidGender": "Kehtetu gender selection",
    "futureDob": "Kuupäev birth ei saa olema -s future",
    "signatureMax": "Personal signature max length on 120 characters",
    "invalidCertification": "Kehtetu certification status",
    "breakIntervalRange": "Break interval peab olema vahel 5 ja 240 minutit",
    "shortsLimitRange": "Lühivideod limit peab olema vahel 5 ja 360 minutit",
    "invalidRepliesAudience": "Kehtetu Replies & @ publik option",
    "invalidLikesAudience": "Kehtetu Meeldimised publik option",
    "invalidFollowersOption": "Kehtetu Uus Jälgijad option",
    "invalidFieldAudience": "Kehtetu {field} publik väärtus",
    "invalidBlocklistArray": "Kehtetu blocklist keywords array",
    "invalidWatermark": "Kehtetu watermark placement",
    "invalidDefaultImageQuality": "Kehtetu vaikimisi pilt kvaliteet",
    "invalidTimerOption": "Kehtetu timer option",
    "customTimerRange": "Kohandatud timer minutit peab olema vahel 1 ja 600",
    "invalidSleepReminder": "Kehtetu maga reminder option",
    "invalidMobileQuality": "Kehtetu mobiil võrk kvaliteet",
    "invalidWifiQuality": "Kehtetu Wi-Fi kvaliteet",
    "invalidAudioQuality": "Kehtetu heli kvaliteet",
    "doubleTapRange": "Double-puudutus seek peab olema 5 juurde 60 sekundit (step 5)",
    "invalidSingleColAutoplay": "Kehtetu single-column autoplay option",
    "invalidHomepageAutoplay": "Kehtetu homepage autoplay option",
    "invalidPipSize": "Kehtetu PiP suurus option",
    "invalidAudioDynamic": "Kehtetu heli dynamic mode",
    "invalidColorFilter": "Kehtetu värv filter mode",
    "invalidDownloadRes": "Kehtetu laadi alla eraldusvõime",
    "invalidHideControlsDelay": "Kehtetu peida mängija controls delay",
    "invalidThemeMode": "Kehtetu teema mode",
    "invalidMotionMode": "Kehtetu motion mode",
    "invalidLanguage": "Kehtetu keel selection",
    "invalidAiTranslation": "Kehtetu AI translation setting",
    "fontScaleRange": "Font scale peab olema vahel 85% ja 200%",
    "unknownGroup": "Teadmata seaded rühm: {groupId}"
  }
};

export const etHelpTopics: Record<string, EtHelpTopicSeed> = {
  "art-account-1": {
    "title": "Kuidas juurde Register Uus Konto ja Authenticate -l KuroTube",
    "summary": "KuroTube offers flexible onboarding jaoks uus vaatajad. Sina saab register official konto kasutades kinnitatud Google sign--s integration või browse sisu immediately via Külaline Mode ilma registering üles front.",
    "prerequisites": " aktiivne internet ühendus ja aktiivne Google konto kui sina tahan juurde sünkrooni andmed üle seadmed.",
    "notes": "Jaoks Külaline Mode kasutajad, kõik andmed on stored locally -l sinu seade. Sina saab link official Google konto anytime -s Konto Seaded ilma losing kohalik vaata ajalugu.",
    "steps": [
      {
        "title": "Ava Kasutaja Navigeerimine Menüü",
        "description": "-l KuroTube kodu page, puudutus Kasutaja Profiil ikoon -s parimad-right corner või swipe -st left edge juurde ava navigeerimine drawer.",
        "keywords": [
          "Kasutaja Profiil",
          "Drawer Menüü",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Sinu Authentication Method",
        "description": "Puudutus Logi sisse koos Google jaoks automatic sünkrooni via Google Credential Manager, või puudutus Browse as Külaline kui sina tahan juurde alusta vaatamine videod immediately ilma credentials.",
        "keywords": [
          "Logi sisse koos Google",
          "Credential Manager",
          "Külaline Mode"
        ]
      },
      {
        "title": "Kinnita Nõusolek ja Konto Authorization",
        "description": "Jälgi Üks-Puudutus Logi sisse authorization prompt. Once kinnitamine completes, sinu profiil becomes aktiivne koos ligipääs juurde ajalugu ja esitusloendid.",
        "keywords": [
          "Üks-Puudutus Logi sisse",
          "Konto Authorization",
          "Kasutaja Profiil"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Juhend juurde Updating Kuva Nimi, Kasutaja Handle, ja Kanal Avatar Foto",
    "summary": "Iga looja ja anime fan -l KuroTube saab kohanda nende kanal identity juurde build distinct ja recognizable presence -s kogukond.",
    "prerequisites": "Signed--s kasutaja konto koos 1:1 JPG, PNG, või WebP pilt jaoks avatar.",
    "notes": "Kanal handle changes on limited juurde twice iga 14 päeva juurde hoia sinu kanal lingid consistent.",
    "steps": [
      {
        "title": "Ava Sinu Kanal Page",
        "description": "Puudutus Profiil tab -s bottom navigeerimine bar, then vali Sinu Kanal.",
        "keywords": [
          "Profiil",
          "Sinu Kanal",
          "Identity"
        ]
      },
      {
        "title": "Ava Identity Editing Form",
        "description": "Puudutus Muuda Profiil allpool sinu kanal nimi kaart juurde ava profiil editor.",
        "keywords": [
          "Muuda Profiil",
          "Form"
        ]
      },
      {
        "title": "Uuendus Üksikasjad ja Laadi üles Uus Avatar",
        "description": "Sisene uus Kuva Nimi ja unique Kanal Handle (@kasutajanimi vorming). Puudutus kaamera ikoon -l sinu profiil pilt juurde choose uus avatar -st sinu seade.",
        "keywords": [
          "Kuva Nimi",
          "Kanal Handle",
          "Avatar"
        ]
      },
      {
        "title": "Salvesta Sinu Changes",
        "description": "Review sinu bio tekst ja selected foto, then puudutus Salvesta Changes. Uuendused rakenda immediately üle KuroTube.",
        "keywords": [
          "Salvesta Changes",
          "KuroTube Võrk"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Parool Recovery Procedure ja Handling Lukustatud Kontod",
    "summary": "Kui sina forget sinu parool või sinu konto on temporarily lukustatud jaoks ohutus, KuroTube provides encrypted e-post-based self-teenus recovery.",
    "prerequisites": "Ligipääs juurde inbox e-post aadress registered -l sinu KuroTube konto.",
    "notes": "Kui recovery e-post on mitte -s sinu primary inbox, kontrolli sinu Rämps või Promotions folder.",
    "steps": [
      {
        "title": "Ava Konto Recovery",
        "description": "-l sign--s dialog, puudutus Forgot Parool? link beneath input field.",
        "keywords": [
          "Forgot Parool?",
          "Konto Recovery"
        ]
      },
      {
        "title": "Saada Lähtesta Link Taotlus",
        "description": "Sisene sinu registered e-post aadress ja puudutus Saada Recovery Link.",
        "keywords": [
          "Registered E-post",
          "Saada Recovery Link"
        ]
      },
      {
        "title": "Kinnita Kasutades Turvalisus Link",
        "description": "Ava sinu e-post rakendus, locate official sõnum -st KuroMeeskond Turvalisus, ja klõps kinnitamine link within its 15-minut validity aken.",
        "keywords": [
          "KuroMeeskond Turvalisus",
          "Kinnitamine Link",
          "15-Minut Expiry"
        ]
      },
      {
        "title": "Loo Strong Uus Parool",
        "description": "Choose uus parool koos juures vähemalt 8 characters combining uppercase letters, numbers, ja special symbols.",
        "keywords": [
          "Strong Parool",
          "8 Characters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Kontod ja Switching Looja Kanal Profiles",
    "summary": "Kasutajad managing multiple anime kanalid (such as muusika curation ja mängimine kanalid) saab lülitu profiles seamlessly ilma repeatedly signing välja ja tagasi -s.",
    "notes": "Teavitus eelistused on managed independently jaoks iga kanal profiil.",
    "steps": [
      {
        "title": "Ava Konto Switcher",
        "description": "Ava navigeerimine drawer, then puudutus väike arrow järgmine juurde sinu primary profiil nimi.",
        "keywords": [
          "Drawer",
          "Konto Switcher",
          "Primary Profiil"
        ]
      },
      {
        "title": "Vali Konto või Lisa Uus Üks",
        "description": "Puudutus teine salvestatud kanal profiil -st loend, või puudutus Lisa Konto juurde link additional konto.",
        "keywords": [
          "Lisa Konto",
          "Kanal Loend"
        ]
      },
      {
        "title": "Kinnita Sessioon Lülitu",
        "description": "KuroTube immediately loads seadistus, ajalugu, ja load chosen kanal.",
        "keywords": [
          "Sessioon Lülitu",
          "Load"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Kuidas juurde Kinnita Uus E-post Aadress Pärast Registration",
    "summary": "Verifying sinu e-post lets sina recover sinu konto, receive turvalisus alerts, ja ava lukk full laadi üles ja kommentaar funktsioonid -l KuroTube.",
    "notes": "Kinnitamine lingid remain kehtiv jaoks 24 tundi ja saab olema resent -st Konto Seaded.",
    "steps": [
      {
        "title": "Kontrolli Sinu Registered E-post Inbox",
        "description": "Ava inbox sinu registered e-post ja vaata jaoks official KuroTube E-post Confirmation sõnum.",
        "keywords": [
          "E-post Kinnitamine",
          "Inbox"
        ]
      },
      {
        "title": "Klõps Kinnita või Sisene Kood",
        "description": "Puudutus Kinnita Nüüd inside e-post või sisene 6-digit confirmation kood -s rakendus kinnitamine dialog.",
        "keywords": [
          "Confirmation Kood",
          "Kinnita Nüüd"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Rules jaoks Choosing Unique @kasutajanimi Handle ja Kohandatud Kanal Link",
    "summary": "Kanal handles lase vaatajad leia sinu kanal directly koos @ prefix ja anna sina puhas kohandatud lühike URL.",
    "notes": "Previously kasutatud handles on released pärast 14-päev cooldown period.",
    "steps": [
      {
        "title": "Ava Handle Seaded -s Muuda Profiil",
        "description": "Mine juurde Profiil > Muuda Profiil ja locate Kanal Handle field.",
        "keywords": [
          "Kanal Handle",
          "Lühike URL"
        ]
      },
      {
        "title": "Kasuta Süsteem-Allowed Characters",
        "description": "Kasuta 3 juurde 30 characters koos lowercase letters, numbers, dots, underscores, või hyphens ilma spaces.",
        "keywords": [
          "Allowed Characters",
          "Unique Kasutajanimi"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Uploading ja Customizing Sinu Looja Kanal Päis Banner",
    "summary": " kanal banner provides wide visual branding juures parimad sinu kanal page üle phones ja tablets.",
    "prerequisites": "Prepare pilt juures vähemalt 2048x1152 pixels koos oluline tekst centered -s turvaline area.",
    "steps": [
      {
        "title": "Ava Halda Kanal",
        "description": "Mine juurde Sinu Kanal ja puudutus Muuda Profiil või pencil ikoon -l banner area.",
        "keywords": [
          "Kanal Banner",
          "Muuda Profiil"
        ]
      },
      {
        "title": "Vali ja Crop Banner Pilt",
        "description": "Pick pilt -st sinu gallery, adjust crop so core artwork fits mobiil viewports, ja puudutus Salvesta.",
        "keywords": [
          "Crop Banner",
          "Turvaline Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Descriptions, Väljalase Schedules, ja Social Media Lingid",
    "summary": "Filling välja Teave section helps uus vaatajad understand sinu anime sisu focus ja leia sinu official kogukond lingid.",
    "steps": [
      {
        "title": "Ava Teave Field -s Muuda Profiil",
        "description": "Mine juurde Profiil > Muuda Profiil ja kerimine juurde Kanal Kirjeldus.",
        "keywords": [
          "Kanal Bio",
          "Teave Kanal"
        ]
      },
      {
        "title": "Lisa Official Lingid ja Salvesta",
        "description": "Kirjuta sinu kanal kokkuvõte ja lisa üles juurde 5 kinnitatud external lingid such as X, Discord, või sinu looja site.",
        "keywords": [
          "Social Lingid",
          "Väljalase Ajakava"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility ja Applying jaoks Kanal Kinnitatud Märk",
    "summary": " kinnitatud checkmark confirms authenticity official studios, VTubers, anisong musicians, või populaarsed loojad -l KuroTube.",
    "prerequisites": "Juures vähemalt 10,000 aktiivne subscribers, valmis profiil, ja consistent original uploads.",
    "steps": [
      {
        "title": "Kontrolli Eligibility -s Looja Stuudio",
        "description": "Ava Profiil > Looja Stuudio > Kinnitamine Status juurde kontrolli automatic eligibility criteria.",
        "keywords": [
          "Kinnitatud Märk",
          "Kinnitamine Status"
        ]
      },
      {
        "title": "Saada Authenticity Review Form",
        "description": "Attach brand identity proof või official portfolio lingid, ja wait 5–7 äri päeva jaoks KuroMeeskond review.",
        "keywords": [
          "Authenticity Review",
          "KuroMeeskond"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Funktsioon Differences Vahel Külaline Mode ja Registered Kontod",
    "summary": "Understand differences vahel browsing as Külaline ja signing -s koos official konto so sina saab choose mis suits sinu needs.",
    "steps": [
      {
        "title": "Kontrolli Külaline Mode Capabilities",
        "description": "-s Külaline Mode, sina saab freely vaata 60FPS videod, otsing sisu, ja hoia kohalik ajalugu -l üks seade.",
        "keywords": [
          "Külaline Mode",
          "Kohalik Ajalugu"
        ]
      },
      {
        "title": "Ava lukk Full Funktsioonid -lt Signing -s",
        "description": "Logi sisse juurde subscribe juurde kanalid, postitus Danmaku, kasuta KuroCoin, ja sünkrooni esitusloendid juurde pilv.",
        "keywords": [
          "Official Konto",
          "Pilv Sünkrooni"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Külaline Mode Ajalugu ja Salvestatud Lists juurde Uus Konto",
    "summary": "Kui sina upgrade -st Külaline Mode juurde official konto, sinu hiljutised kohalik vaata ajalugu ja salvestatud lists merge cleanly.",
    "steps": [
      {
        "title": "Logi sisse -st Aktiivne Külaline Sessioon",
        "description": "Ava Drawer või Profiil samal ajal kui -s Külaline sessioon, then puudutus Logi sisse või Register.",
        "keywords": [
          "Andmed Migration",
          "Külaline Sessioon"
        ]
      },
      {
        "title": "Approve Merging Kohalik Andmed",
        "description": "Kui prompted, vali Merge Kohalik Ajalugu juurde transfer Vaata hiljem ja seade ajalugu juurde sinu konto.",
        "keywords": [
          "Merge Ajalugu",
          "Vaata hiljem"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching Rakendus Interface Keel Vahel Indonesian ja English",
    "summary": "KuroTube supports instant otse keel switching üle interface ilma restarting rakendus.",
    "steps": [
      {
        "title": "Ava Kuva Seaded",
        "description": "Ava Seaded -st sidebar või profiil menüü, then vali Kuva & Rakendus.",
        "keywords": [
          "Keel Seaded",
          "Kuva & Rakendus"
        ]
      },
      {
        "title": "Vali Sinu Preferred Keel",
        "description": "Choose English või Bahasa Indonesia -s keel selector. Kõik navigeerimine labels ja menus uuendus immediately.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Kuidas juurde Taotlus Permanent Konto Deletion ja 14-Päev Grace Period",
    "summary": "Kasutajad saab permanently kustuta nende konto ja personal andmed koos 14-päev grace period protecting against accidental deletion.",
    "notes": "Ajal 14-päev grace period, sina saab tühista deletion anytime -lt signing tagasi -s.",
    "steps": [
      {
        "title": "Ligipääs Deletion Options -s Seaded",
        "description": "Mine juurde Seaded > Konto & Turvalisus ja kerimine juurde Oht Zone juures bottom.",
        "keywords": [
          "Kustuta Konto",
          "Oht Zone"
        ]
      },
      {
        "title": "Kinnita Deletion Ajakava",
        "description": "Puudutus Taotlus Konto Deletion ja valmis kinnitamine. konto enters 14-päev hoia enne permanent removal.",
        "keywords": [
          "14-Päev Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling Konto Deletion Taotlus Enne Deadline",
    "summary": "Kui sina muutus sinu mind pärast scheduling konto closure, sina saab taasta sinu konto -s üks puudutus.",
    "steps": [
      {
        "title": "Sign Tagasi Sisse Ajakava järgi Konto",
        "description": "Logi sisse kasutades sinu e-post ja parool enne ajakava järgi deletion kuupäev.",
        "keywords": [
          "Tühista Konto Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Puudutus Tühista Deletion",
        "description": "Ava Seaded > Konto & Turvalisus ja puudutus Tühista Konto Deletion juurde taasta full teenused.",
        "keywords": [
          "Konto Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Downloading Kopeeri Sinu Personal Andmed ja Tegevus Archive",
    "summary": "Andmed ekspordi lets sina tagasi üles vaata ajalugu, kommentaarid, ja video metadata -s JSON või CSV vorming.",
    "steps": [
      {
        "title": "Ava Privaatsus & Andmed Seaded",
        "description": "Navigate juurde Seaded > Privaatsus & Andmed ja choose Ekspordi Minu Andmed.",
        "keywords": [
          "Ekspordi Andmed",
          "Personal Archive"
        ]
      },
      {
        "title": "Choose Kategooriad ja Laadi alla Fail",
        "description": "Kontrolli andmed kategooriad juurde include ja puudutus Loo Archive. laadi alla link on sent juurde sinu kinnitatud e-post.",
        "keywords": [
          "JSON",
          "CSV",
          "Laadi alla Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking ja Changing Primary E-post Aadress -l KuroTube",
    "summary": "Updating sinu primary e-post ensures turvalisus alerts ja teavitused hoia arriving kui sinu vana inbox on retired.",
    "steps": [
      {
        "title": "Mine juurde Konto & Turvalisus Seaded",
        "description": "Ava Seaded ja vali Registered E-post juures parimad Konto & Turvalisus tab.",
        "keywords": [
          "Muutus E-post",
          "Primary E-post"
        ]
      },
      {
        "title": "Kinnita Ownership Vana ja Uus Emails",
        "description": "Kinnita via OTP sent juurde sinu vana e-post, then klõps activation link -s sinu uus inbox.",
        "keywords": [
          "Kinnita Uus E-post",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profiil Võrgus Status ja Kogukond Availability",
    "summary": "Sina saab kontroll whether roheline võrgus indicator dot -l sinu avatar on nähtav juurde loojad ja sõbrad.",
    "steps": [
      {
        "title": "Ava Profiil Privaatsus Seaded",
        "description": "Mine juurde Profiil > Seaded > Privaatsus & Andmed.",
        "keywords": [
          "Võrgus Status",
          "Profiil Privaatsus"
        ]
      },
      {
        "title": "Lülita Presence Indicator -l või Off",
        "description": "Lülitu Näita Võrgus Status -l või off based -l sinu privaatsus preference.",
        "keywords": [
          "Roheline Dot",
          "Privaatsus"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Profiil ja Eelistused Üle Telefon ja Tablet",
    "summary": "Esitusloendid, taasesitus progress, ja kuva eelistused automatically sünkrooni kui sina logi sisse -l teine seade.",
    "steps": [
      {
        "title": "Kasuta Sama Google või E-post Konto",
        "description": "Kinnita both seadmed on signed sisse identical KuroTube konto ID.",
        "keywords": [
          "Sünkrooni",
          "Multi-Seade"
        ]
      },
      {
        "title": "Pull Alla juurde Värskenda Andmed",
        "description": "Pull alla juurde värskenda -l Profiil või Kodu juurde immediately laadi sinu viimased vaata progress.",
        "keywords": [
          "Pull juurde Värskenda",
          "Vaata Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Sinu Konto Parool Periodically -s Turvalisus Seaded",
    "summary": "Updating sinu parool regularly helps protect looja kontod against credential leaks -l third-party teenused.",
    "steps": [
      {
        "title": "Ava Muutus Parool Form",
        "description": "Mine juurde Seaded > Konto & Turvalisus ja leia Muutus Parool panel.",
        "keywords": [
          "Muutus Parool",
          "Konto Turvalisus"
        ]
      },
      {
        "title": "Sisene Praegune ja Uus Passwords",
        "description": "Sisene sinu praegune parool, tüüp uus parool juures vähemalt 8 characters ja kinnita see, then puudutus Salvesta.",
        "keywords": [
          "Praegune Parool",
          "Uus Parool"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Avalik Profiil Cards -l Sinu Kanal Page",
    "summary": "Sinu avalik profiil kaart displays subscriber count, total videod, ja lühike kokkuvõte nähtav juurde visitors.",
    "steps": [
      {
        "title": "Preview Sinu Avalik Kanal",
        "description": "Ava Profiil ja puudutus Vaade Kanal juurde inspect kuidas visitors näe sinu kanal.",
        "keywords": [
          "Vaade Kanal",
          "Profiil Kaart"
        ]
      },
      {
        "title": "Adjust Paigutus ja Visibility",
        "description": "Kasuta privaatsus toggles juurde decide whether sinu tellimused loend ja meeldinud videod appear -l avalik tabs.",
        "keywords": [
          "Avalik Tabs",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding Varukoopia Telefon Number jaoks Emergency Recovery",
    "summary": " aktiivne mobiil telefon number serves as fast fallback kui sina lose ligipääs juurde sinu primary e-post inbox.",
    "steps": [
      {
        "title": "Ava Konto Turvalisus Seaded",
        "description": "Navigate juurde Seaded > Konto & Turvalisus ja choose Recovery Telefon.",
        "keywords": [
          "Telefon Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Kinnita 6-Digit SMS Kood",
        "description": "Sisene sinu telefon number koos riik kood (e.g. +62) ja saada 6-digit SMS kood.",
        "keywords": [
          "SMS Kood",
          "Riik Kood"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Konto Peatamine Notices",
    "summary": "Understand temporary peatamine reasons ja kuidas juurde saada official apellatsioon kui restriction oli triggered mistakenly.",
    "steps": [
      {
        "title": "Loe Notice Reason",
        "description": "Review restriction üksikasjad sent juurde sinu registered e-post või displayed -s sign--s banner.",
        "keywords": [
          "Konto peatatud",
          "Poliitika Rikkumine"
        ]
      },
      {
        "title": "Saada Apellatsioon via Tugi Form",
        "description": "Puudutus Saada Apellatsioon ja clearly explain context so moderators saab review sinu konto status.",
        "keywords": [
          "Saada Apellatsioon",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Setting Aeg Zone Eelistused ja Premiere Kuupäev Formats",
    "summary": "Aeg zone seaded ensure anime Premiere countdowns ja uus episood väljalase schedules reflect sinu kohalik aeg accurately.",
    "steps": [
      {
        "title": "Ava Kuva & Rakendus Seaded",
        "description": "Mine juurde Seaded > Kuva & Rakendus ja locate Aeg Zone.",
        "keywords": [
          "Aeg Zone",
          "Kohalik Aeg"
        ]
      },
      {
        "title": "Luba Automatic Seade Detection",
        "description": "Choose Jälgi Süsteem Aeg Zone või manually vali zone such as Aasia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Ajakava"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Äri, VTuber Agency, ja Muusika Silt Brand Kontod",
    "summary": "Brand kontod luba multiple managers juurde operate official kanal ilma sharing primary omanik parool.",
    "steps": [
      {
        "title": "Convert juurde Brand Kanal -s Stuudio",
        "description": "Ava Looja Stuudio > Kanal Seaded > Meeskond Load.",
        "keywords": [
          "Brand Konto",
          "VTuber Agency"
        ]
      },
      {
        "title": "Kutsu Trusted Managers või Editors",
        "description": "Sisene meeskond liige emails ja assign neid roles as Manager, Editor, või Analüütika Vaataja.",
        "keywords": [
          "Meeskond Roles",
          "Kanal Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google Üks-Puudutus Sign--s Failures -l Android",
    "summary": "Kui Google sign--s prompt fails juurde appear või laadi sinu konto, jälgi need Credential Manager troubleshooting sammud.",
    "steps": [
      {
        "title": "Ensure Google Esita Teenused On Installed ja Aktiivne",
        "description": "Kontrolli jaoks Google Esita Teenused uuendused -l sinu Android seade ja kinnita juures vähemalt üks Google konto on signed -s.",
        "keywords": [
          "Google Esita Teenused",
          "Üks-Puudutus"
        ]
      },
      {
        "title": "Kasuta Alternative E-post Sign--s",
        "description": "Kui probleemid persist -l non-GMS seadmed, kasuta Logi sisse koos E-post & Parool -l sisselogimine ekraan.",
        "keywords": [
          "Alternative Sisselogimine",
          "E-post Parool"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Välja Safely -l Shared Seadmed",
    "summary": "Alati logi välja pärast kasutades borrowed telefon või tablet so sinu vaata ajalugu ja KuroCoin saldo remain protected.",
    "steps": [
      {
        "title": "Ava Konto Menüü -s Parimad-Right Corner",
        "description": "Puudutus sinu profiil avatar -s päis või ava Profiil tab -s bottom navigeerimine bar.",
        "keywords": [
          "Logi välja",
          "Shared Seade"
        ]
      },
      {
        "title": "Vali Logi välja ja Tühjenda Sessioon Vahemälu",
        "description": "Puudutus Logi välja. rakendus clears sinu aktiivne sessioon token ja safely returns juurde Külaline Mode.",
        "keywords": [
          "Logi välja",
          "Sessioon Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Juhend juurde Vaatamine 60FPS Ultra HD Anime ja Eraldusvõime Seaded",
    "summary": "KuroTube on built juurde esita anime ja action animatsioon juures native 60FPS high kaader rates, delivering noticeably smoother fight choreography ja visual effects than standard players.",
    "prerequisites": "Minimum internet ühendus kiirus 10 Mbps jaoks 1080p 60FPS ja 25 Mbps jaoks 4K UHD.",
    "notes": "Kui sinu internet kiirus fluctuates, KuroTube intelligently enables adaptive bitrate voogedastus juurde hoia taasesitus smooth.",
    "steps": [
      {
        "title": "Ava Video Mängija Seaded",
        "description": "Samal ajal kui video on playing, puudutus ekraan juurde reveal mängija controls, then puudutus Gear (Seaded) ikoon -s parimad-right corner.",
        "keywords": [
          "Mängija Controls",
          "Gear Ikoon",
          "Seaded"
        ]
      },
      {
        "title": "Vali Video Kvaliteet Menüü",
        "description": "-s pop-üles menüü, vali Video Kvaliteet. Sina saab näe loend saadaval resolutions labeled koos 60FPS.",
        "keywords": [
          "Video Kvaliteet",
          "60FPS Eraldusvõime",
          "1080p60"
        ]
      },
      {
        "title": "Rakenda Preferred Eraldusvõime",
        "description": "Vali 1080p 60FPS või 4K 60FPS. mängija transitions seamlessly ilma interrupting heli taasesitus.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Kuidas juurde Kasuta Pilt--s-Pilt (PiP) ja Mini Mängija",
    "summary": "Pilt--s-Pilt (PiP) lets sina vaata anime episoodid -s floating mini aken samal ajal kui kasutades muu apps või browsing KuroTube.",
    "prerequisites": "Pilt--s-Pilt (PiP) luba on lubatud -s sinu Android seade süsteem seaded.",
    "notes": "Juurde sulge PiP aken, simply lohistamine see onto dismiss X juures bottom sinu ekraan.",
    "steps": [
      {
        "title": "Esita Video -s Standard või Täisekraan Vaade",
        "description": "Alusta playing sinu chosen anime video, then puudutus ekraan juurde kuva mängija kontroll bar.",
        "keywords": [
          "Kontroll Bar",
          "Anime Video"
        ]
      },
      {
        "title": "Puudutus Pilt--s-Pilt Ikoon",
        "description": "Puudutus PiP (dual-ekraan) nupp -s bottom mängija controls, või vajuta sinu Android Kodu nupp/gesture samal ajal kui taasesitus on aktiivne.",
        "keywords": [
          "PiP Ikoon",
          "Dual Ekraan",
          "Kodu Nupp"
        ]
      },
      {
        "title": "Liigu ja Resize Mini Aken",
        "description": "Lohistamine floating aken juurde ükskõik milline corner sinu ekraan või resize see kasutades kaks-finger pinch-juurde-suum gesture.",
        "keywords": [
          "Floating Aken",
          "Pinch-juurde-suum"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Mode ja Ekraan Auto-Rotation Seaded",
    "summary": "Theater Mode provides cinematic viewing kaader -lt widening mängija üle viewport ilma hiding kommentaarid või descriptions.",
    "notes": "Sina saab lukk ekraan orientation juurde prevent accidental rotation kasutades Rotation Lukk lülita -s quick mängija menüü.",
    "steps": [
      {
        "title": "Ava Video Kuva Controls",
        "description": "Puudutus playing video ekraan ja locate Theater Mode ikoon -l right side kontroll bar.",
        "keywords": [
          "Theater Mode",
          "Video Controls"
        ]
      },
      {
        "title": "Lülitu juurde Cinematic Täisekraan Orientation",
        "description": "Puudutus Täisekraan nupp või pööra sinu telefon sisse landscape orientation kui süsteem Auto-Pööra on lubatud.",
        "keywords": [
          "Täisekraan",
          "Auto-Pööra",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Subtiitrid, Timing Sünkrooni, ja Tekst Styling",
    "summary": "KuroTube supports official ja kogukond multi-keel subtiitrid koos crisp, customizable typography tailored jaoks smartphone screens.",
    "notes": "Kui subtiitrid lag behind character dialogue -lt few milliseconds, kasuta Subtiiter Sünkrooni slider -s täpsem menüü.",
    "steps": [
      {
        "title": "Keera -l Closed Subtiitrid",
        "description": "Puudutus CC ikoon -l mängija bar juurde luba subtiitrid immediately.",
        "keywords": [
          "CC Ikoon",
          "Closed Subtiitrid",
          "Subtiitrid"
        ]
      },
      {
        "title": "Choose Saadaval Keel",
        "description": "Vali sinu preferred keel, such as Bahasa Indonesia või English, -st subtiiter keel loend.",
        "keywords": [
          "Indonesian",
          "English",
          "Official Subtiitrid"
        ]
      },
      {
        "title": "Adjust Tekst Suurus ja Taust Contrast",
        "description": "Mine juurde Mängija Seaded > Subtiiter Style juurde adjust font suurus (Väike, Medium, Suur) ja drop-shadow contrast.",
        "keywords": [
          "Subtiiter Style",
          "Font Suurus",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Heli Tracks (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Selected anime titles -l KuroTube include multi-lugu heli, allowing sina juurde lülitu vahel original Japanese hääl acting ja official Indonesian dubbing.",
    "notes": "Dual heli availability depends -l licensing tingimused iga anime distributor -l platform.",
    "steps": [
      {
        "title": "Ava Heli Lugu Menüü",
        "description": "Puudutus Gear ikoon -l mängija controls ja choose Heli Lugu.",
        "keywords": [
          "Gear Ikoon",
          "Heli Lugu"
        ]
      },
      {
        "title": "Vali Character Hääl Keel",
        "description": "Choose Japanese (Original) või Indonesian (Dub). Heli switches instantly ilma restarting taasesitus -st beginning.",
        "keywords": [
          "Japanese Heli",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Saving Mobiil Andmed ja Optimizing Võrk Usage",
    "summary": "Juurde reduce mobiil andmed usage samal ajal kui traveling või -l metered networks, KuroTube offers smart Andmed Saver mode.",
    "notes": "Once sinu seade reconnects juurde Wi-Fi, video kvaliteet automatically returns juurde sinu highest preference.",
    "steps": [
      {
        "title": "Ava Rakendus Seaded",
        "description": "Ava Seaded -st navigeerimine sidebar või sinu profiil ikoon.",
        "keywords": [
          "Seaded",
          "Andmed Saver"
        ]
      },
      {
        "title": "Luba Andmed Saver Mode",
        "description": "Keera -l Andmed Saver lülita. See automatically caps voogedastus eraldusvõime juures 480p whenever cellular võrk on detected.",
        "keywords": [
          "Andmed Saver",
          "480p Cap",
          "Cellular Võrk"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Kuidas juurde Laadi alla Videod ja Vaata Võrguühenduseta",
    "summary": "Sina saab salvesta anime videod sisse kohalik rakendus salvestusruum juurde vaata anytime -l flights või -s areas ilma mobiil reception.",
    "prerequisites": "Juures vähemalt 500 MB tasuta internal salvestusruum space -l sinu seade.",
    "notes": "Downloaded videod on süsteem-encrypted ja stored securely inside KuroTube's internal rakendus directory.",
    "steps": [
      {
        "title": "Vali Video juurde Laadi alla",
        "description": "Ava vaata page anime video sina tahan juurde salvesta locally.",
        "keywords": [
          "Kohalik Salvestusruum",
          "Laadi alla Video"
        ]
      },
      {
        "title": "Puudutus Laadi alla Nupp",
        "description": "-s action bar beneath video pealkiri, puudutus Laadi alla (Võrguühenduseta). Choose sinu preferred laadi alla kvaliteet (Standard 480p või HD 720p).",
        "keywords": [
          "Laadi alla",
          "Võrguühenduseta Salvesta",
          "Laadi alla Kvaliteet"
        ]
      },
      {
        "title": "Ligipääs Salvestatud Videod -s Võrguühenduseta Teek",
        "description": "Once salvestatud, videod saab olema played anytime -st Võrguühenduseta Allalaadimised -s Profiil tab koos zero mobiil andmed kohustuslik.",
        "keywords": [
          "Võrguühenduseta Allalaadimised",
          "Zero Andmed"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Video Taasesitus Kiirus -st 0.25x juurde 2.0x",
    "summary": "Adjust taasesitus kiirus juurde break alla sakuga animatsioon frames -s slow motion või kiirus through episood recaps.",
    "steps": [
      {
        "title": "Ava Taasesitus Kiirus Menüü",
        "description": "Puudutus Gear ikoon -s mängija ja vali Taasesitus Kiirus.",
        "keywords": [
          "Taasesitus Kiirus",
          "Slow Motion"
        ]
      },
      {
        "title": "Vali Desired Kiirus Multiplier",
        "description": "Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, või 2.0x. Heli pitch on automatically preserved so voices jää natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Kasutades Double-Puudutus Gestures juurde Fast-Forward ja Rewind",
    "summary": "Jäta vahele scenes või replay võti dialogue lines instantly ilma manually dragging progress bar.",
    "steps": [
      {
        "title": "Double-Puudutus Right või Left Side",
        "description": "Double-puudutus right side mängija juurde jäta vahele forward 10 sekundit, või left side juurde rewind 10 sekundit.",
        "keywords": [
          "Double Puudutus",
          "Seek 10s"
        ]
      },
      {
        "title": "Kohanda Seek Step Kestus",
        "description": "Sina saab kohanda hüppa interval (5, 10, 15, või 30 sekundit) inside Mängija Seaded.",
        "keywords": [
          "Seek Interval",
          "Mängija Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Ekraan Brightness ja Helitugevus koos Swipe Gestures",
    "summary": "-s täisekraan mode, vertical swipes -l either side adjust brightness ja heli helitugevus ilma opening süsteem panels.",
    "steps": [
      {
        "title": "Swipe Left Side jaoks Brightness",
        "description": "-s täisekraan mode, swipe üles või alla -l left half ekraan juurde adjust kuva brightness.",
        "keywords": [
          "Ekraan Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side jaoks Media Helitugevus",
        "description": "Swipe üles või alla -l right half ekraan juurde raise või lower Android media helitugevus smoothly.",
        "keywords": [
          "Media Helitugevus",
          "Heli Sünkrooni"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Jäta vahele Intro ja Jäta vahele Outro Nupud",
    "summary": "Ajal multi-episood marathons, automatic Jäta vahele Intro nupp jumps sina straight sisse main lugu.",
    "steps": [
      {
        "title": "Luba Intro Markers -s Mängija Seaded",
        "description": "Mine juurde Seaded > Taasesitus ja luba Näita Jäta vahele Intro & Outro Nupud.",
        "keywords": [
          "Jäta vahele Intro",
          "Outro",
          "Binge Vaata"
        ]
      },
      {
        "title": "Puudutus Jäta vahele Kui Opening Teema Starts",
        "description": " floating Jäta vahele Intro nupp appears jaoks 8 sekundit juures beginning opening sequence.",
        "keywords": [
          "Jäta vahele Nupp",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Chapters ja Segment Timestamps",
    "summary": "Long-form videod such as anime reviews või OST compilations funktsioon chapter markers so sina saab hüppa straight juurde specific segments.",
    "steps": [
      {
        "title": "Vaade Segments -l Progress Bar",
        "description": "Notice divider ticks along progress bar beneath mängija marking boundaries vahel chapters.",
        "keywords": [
          "Video Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Ava Full Chapter Loend",
        "description": "Puudutus chapter silt järgmine juurde timer juurde vaade valmis chapter loend koos preview thumbnails.",
        "keywords": [
          "Chapter Loend",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Auto Kordus Mode jaoks Muusika Videod",
    "summary": "Kuula juurde sinu lemmik anime opening, OST, või remiks -l continuous repeat -lt enabling Kordus mode.",
    "steps": [
      {
        "title": "Ava Mängija Additional Options",
        "description": "Puudutus Gear ikoon samal ajal kui playing muusika video või ükskõik milline klipp.",
        "keywords": [
          "Kordus Video",
          "Repeat Taasesitus"
        ]
      },
      {
        "title": "Keera -l Kordus Lülita",
        "description": "Keera -l Kordus. video saab seamlessly restart -st 0:00 as soon as see finishes.",
        "keywords": [
          "Anime Muusika",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Järgmine-Episood Autoplay",
    "summary": "Autoplay automatically queues ja plays järgmine episood või related video pärast 5-sekund countdown juures lõpp.",
    "steps": [
      {
        "title": "Locate Autoplay Lülita Kohal Mängija",
        "description": "-s parimad mängija overlay või kohal Üles Järgmine loend, locate Autoplay lülita lülitu.",
        "keywords": [
          "Autoplay",
          "Järgmine Episood"
        ]
      },
      {
        "title": "Lülita -l või Off as Desired",
        "description": "Lülita see -l jaoks continuous taasesitus, või keera see off kui sina tahan taasesitus juurde peata pärast single video.",
        "keywords": [
          "Autoplay Lülitu",
          "Auto Peata"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Kasutades Ekraan Lukk juurde Prevent Accidental Touches",
    "summary": "Puute lukk disables kõik mängija nupud ja gestures samal ajal kui sina hoia sinu telefon comfortably.",
    "steps": [
      {
        "title": "Puudutus Lukk Ikoon -s Täisekraan",
        "description": "Sisene täisekraan mode ja puudutus Padlock (Ekraan Lukk) ikoon -l bottom kontroll bar.",
        "keywords": [
          "Ekraan Lukk",
          "Puute Lukk"
        ]
      },
      {
        "title": "Ava lukk koos Puudutus ja Hoia",
        "description": "Juurde taasta mängija controls, puudutus ekraan once ja vajuta ja hoia Ava lukk nupp jaoks 1 sekund.",
        "keywords": [
          "Ava lukk",
          "Accidental Puute Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Playing Video Heli -s Taust koos Ekraan Off",
    "summary": "Hoia listening juurde otaku podcasts, anisong tracks, ja anime discussions -s taust isegi kui switching apps või locking sinu ekraan.",
    "steps": [
      {
        "title": "Luba Taust Esita",
        "description": "Mine juurde Seaded > Taasesitus ja luba Esita Heli -s Taust.",
        "keywords": [
          "Taust Esita",
          "Ekraan Off"
        ]
      },
      {
        "title": "Kontroll via Android Media Teavitus",
        "description": "Kui rakendus on minimized, paus või jäta vahele tracks directly -st Android media teavitus shade.",
        "keywords": [
          "Media Teavitus",
          "Anisong Heli"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing Üles Järgmine Järjekord Ilma Interrupting Taasesitus",
    "summary": "Build sequential järjekord videod jaoks sinu viewing sessioon samal ajal kui praegune video keeps playing smoothly.",
    "steps": [
      {
        "title": "Puudutus Kolm-Dot Menüü -l Soovitatud Video",
        "description": "Samal ajal kui browsing suggested videod allpool mängija, puudutus kolm-dot menüü -l ükskõik milline video kaart.",
        "keywords": [
          "Esita Järjekord",
          "Üles Järgmine"
        ]
      },
      {
        "title": "Vali Lisa juurde Järjekord",
        "description": "Pick Lisa juurde Järjekord juurde append juurde lõpp, või Esita Järgmine juurde place see immediately järgmine -s line.",
        "keywords": [
          "Esita Järgmine",
          "Halda Järjekord"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video juurde Fill Entire Telefon Ekraan (Suum-juurde-Fill)",
    "summary": "Eliminate must pillarbox bars -l tall smartphone displays (20:9 või 21:9) koos outward pinch gesture.",
    "steps": [
      {
        "title": "Sisene Full Landscape Mode",
        "description": "Sisene täisekraan mode esimene so full kuva canvas on aktiivne.",
        "keywords": [
          "Suum juurde Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform Kaks-Finger Pinch Välja",
        "description": "Spread kaks fingers üle video juurde expand juurde bezel edges, ja pinch inward juurde revert juurde native 16:9.",
        "keywords": [
          "Pinch Suum",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Vaatamine HDR Videod ja High Dynamic Range Seaded",
    "summary": "-l modern OLED screens, HDR-tagged videod deliver richer värvid ja luminous contrast ajal anime battle effects.",
    "prerequisites": "Seade funktsioonid HDR10-capable või OLED kuva panel.",
    "steps": [
      {
        "title": "Kontrolli HDR Märk -s Kvaliteet Menüü",
        "description": "Puudutus Gear Ikoon > Video Kvaliteet ja pick eraldusvõime displaying HDR märk (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Kuva"
        ]
      },
      {
        "title": "Luba Automatic Peak Brightness",
        "description": " mängija automatically boosts temporary peak brightness so tume-scene üksikasjad remain tühjenda.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videod juurde TV via Chromecast & Cast",
    "summary": "Enjoy anime -l sinu Smart TV koos perekond kasutades wireless casting üle sama Wi-Fi võrk.",
    "prerequisites": "Both sinu telefon ja Smart TV on ühendatud juurde sama Wi-Fi võrk.",
    "steps": [
      {
        "title": "Puudutus Cast Ikoon -s Mängija Corner",
        "description": "Puudutus video mängija ja vajuta ekraan-koos-Wi-Fi (Cast) ikoon juures parimad.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Choose Target Seade",
        "description": "Vali sinu Smart TV või Chromecast -st loend. Sinu telefon then acts as taasesitus kaug.",
        "keywords": [
          "Kaug Kontroll",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Tehniline Mängija Diagnostics (Stats jaoks Nerds)",
    "summary": "Monitor real-aeg telemetry such as aktiivne eraldusvõime, dropped frames, video codec, ja võrk buffer tervis.",
    "steps": [
      {
        "title": "Luba Diagnostics -s Seaded",
        "description": "Mine juurde Seaded > Taasesitus > Stats jaoks Nerds ja keera lülita -l.",
        "keywords": [
          "Stats jaoks Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Ava Stats Overlay Ajal Taasesitus",
        "description": "Puudutus kolm-dot menüü -l mängija ja vali Näita Stats jaoks Nerds juurde monitor bitrate ja võrk tervis.",
        "keywords": [
          "AV1 Codec",
          "Võrk Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Mode Around Mängija",
    "summary": "Ambient Mode casts subtle glow beneath video kaader see dynamically matches anime scene's värv palette.",
    "steps": [
      {
        "title": "Ava Mängija Kuva Seaded",
        "description": "Samal ajal kui vaatamine -s standard portrait vaade, puudutus Gear ikoon -l mängija controls.",
        "keywords": [
          "Ambient Mode",
          "Värv Palette"
        ]
      },
      {
        "title": "Keera -l Ambient Mode",
        "description": "Luba Ambient Mode juurde soften transition vahel video kaader ja tume OLED taust.",
        "keywords": [
          "Tume Taust",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Kasutades Pisipilt Previews Kui Scrubbing Timeline",
    "summary": "Näe otse kaader thumbnails right kohal sinu finger samal ajal kui dragging timeline juurde locate exact scene sina tahan.",
    "steps": [
      {
        "title": "Puute ja Hoia Scrubber Thumb",
        "description": "Place sinu finger -l taasesitus scrubber dot ja slide gently left või right.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward jaoks Fine Precision Seeking",
        "description": "Lohistamine sinu finger slightly upward samal ajal kui scrubbing juurde suum sisse single-sekund seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Playing High-Eraldusvõime Heli jaoks Concerts & Muusika Videod",
    "summary": "Videod tagged Muusika / MV deliver high-bitrate heli streams juurde preserve instrument clarity ja vocal nuance.",
    "steps": [
      {
        "title": "Vali HD Video Kvaliteet või Higher",
        "description": "Tee sure Andmed Saver mode või low 240p eraldusvõime on mitte aktiivne.",
        "keywords": [
          "Hi-Res Heli",
          "Anime MV"
        ]
      },
      {
        "title": "Luba High-Kvaliteet Heli Priority -s Seaded",
        "description": "All Seaded > Taasesitus, luba High-Kvaliteet Heli Priority jaoks full-bitrate Opus/AAC voogedastus.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Stable Helitugevus juurde Prevent Sudden Loudness Jumps",
    "summary": "Balances helitugevus levels vahel quiet dialogue scenes ja explosive action sequences jaoks comfortable earphone listening.",
    "steps": [
      {
        "title": "Ava Video Mängija Seaded",
        "description": "Puudutus Gear ikoon -l playing video ja locate Additional Seaded.",
        "keywords": [
          "Stable Helitugevus",
          "Heli Normalization"
        ]
      },
      {
        "title": "Keera -l Stable Helitugevus",
        "description": "Keera -l Stable Helitugevus so dynamic range differences on leveled automatically -s real aeg.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Setting Maga Timer jaoks Late-Öö Viewing",
    "summary": "Ajakava automatic taasesitus paus so videod don't hoia running overnight kui sina fall asleep.",
    "steps": [
      {
        "title": "Ava Maga Timer Menüü",
        "description": "Puudutus Gear ikoon -s mängija ja choose Maga Timer.",
        "keywords": [
          "Maga Timer",
          "Auto Paus"
        ]
      },
      {
        "title": "Choose Countdown Kestus",
        "description": "Vali 15 minutit, 30 minutit, 60 minutit, või Lõpp Video. Taasesitus pauses automatically kui timer expires.",
        "keywords": [
          "Countdown",
          "Lõpp Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Kodu Feed Video Previews (Inline Preview)",
    "summary": "As sina kerimine through Kodu feed, cards saab silently esita moving preview koos subtiitrid so sina saab sample sisu enne opening.",
    "steps": [
      {
        "title": "Ava Kodu Feed Taasesitus Seaded",
        "description": "Mine juurde Seaded > Välimus & Rakendus > Taasesitus -s Feeds.",
        "keywords": [
          "Inline Preview",
          "Kodu Feed"
        ]
      },
      {
        "title": "Vali Preview Activation Mode",
        "description": "Choose Alati -l, Wi-Fi Ainult juurde salvesta mobiil andmed, või Off.",
        "keywords": [
          "Wi-Fi Ainult",
          "Salvesta Andmed"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Ajakava järgi Premieres -s Real Aeg",
    "summary": "Premieres lase fans vaata brand-uus episood või muusika video together juures exact sama sekund alongside looja.",
    "steps": [
      {
        "title": "Puudutus Notify Me -l Premiere Kaart",
        "description": "-l countdown Premiere kaart, puudutus Notify Me juurde receive alert 5 minutit enne broadcast begins.",
        "keywords": [
          "Premiere",
          "Notify Me"
        ]
      },
      {
        "title": "Join Waiting Ruum ja Otse Vestlus",
        "description": "Ava vaata page enne countdown ends juurde vestlus otse koos muu fans ja looja.",
        "keywords": [
          "Waiting Ruum",
          "Otse Vestlus"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Auto-Translated Subtiitrid Kui Sinu Keel On Puuduv",
    "summary": "Kasuta smart AI subtiiter translation juurde convert Japanese või English subtiitrid sisse sinu preferred keel -l lenna.",
    "steps": [
      {
        "title": "Keera -l Subtiitrid Esimene",
        "description": "Puudutus CC ikoon ja ava Mängija Seaded > Subtiitrid.",
        "keywords": [
          "Auto-Translate",
          "AI Subtiitrid"
        ]
      },
      {
        "title": "Vali Auto-Translate juurde Sinu Keel",
        "description": "Puudutus Auto-Translate ja choose sinu desired target keel -st loend.",
        "keywords": [
          "Target Keel",
          "AI Translation"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Setting Separate Vaikimisi Video Kvaliteet jaoks Wi-Fi ja Mobiil Andmed",
    "summary": "Seadista automatic kvaliteet profiles so mängija defaults juurde 1080p60 -l Wi-Fi ja andmed-saving eraldusvõime -l cellular networks.",
    "steps": [
      {
        "title": "Ava Video Kvaliteet Eelistused",
        "description": "Navigate juurde Seaded > Taasesitus > Kvaliteet Eelistused.",
        "keywords": [
          "Kvaliteet Eelistused",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles jaoks Iga Võrk Tüüp",
        "description": "Pick Higher Pilt Kvaliteet jaoks Wi-Fi ja Andmed Saver jaoks Mobiil Networks.",
        "keywords": [
          "Võrk Profiil",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Kuidas juurde Browse 60FPS Vertical Feed -s KuroShorts",
    "summary": "KuroShorts delivers snappy 60FPS vertical klipid sina saab swipe through smoothly üles või alla.",
    "steps": [
      {
        "title": "Ava Lühivideod Tab -s Navigeerimine",
        "description": "Puudutus KuroShorts ikoon -l bottom navigeerimine bar -l phones või left sidebar -l tablets.",
        "keywords": [
          "Lühivideod Tab",
          "Vertical Navigeerimine"
        ]
      },
      {
        "title": "Swipe Vertically Vahel Klipid",
        "description": "Swipe üles juurde advance juurde järgmine klipp või swipe alla juurde naase juurde eelmine üks.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Klipid"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Trending Heli ja Muusika -st Teine KuroLühike",
    "summary": "Sample viral anisong tracks või sound klipid -st existing Lühivideod directly sisse sinu own vertical creation.",
    "steps": [
      {
        "title": "Puudutus Spinning Heli Disc juures Bottom Right",
        "description": "Samal ajal kui vaatamine Lühike, puudutus rotating muusika disc ikoon -s bottom-right corner.",
        "keywords": [
          "Heli Disc",
          "Trending Sound"
        ]
      },
      {
        "title": "Vali Kasuta See Sound",
        "description": "-l sound üksikasjad page, puudutus Kasuta See Sound juurde ava Lühivideod kaamera preloaded koos lugu.",
        "keywords": [
          "Kasuta See Sound",
          "Lühivideod Kaamera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Tekst Overlays -s KuroShorts Editor",
    "summary": "Lisa dialogue subtiitrid või punchline overlays see appear ja disappear juures exact moments -s sinu Lühike.",
    "steps": [
      {
        "title": "Ava Lühivideod Editing Ekraan",
        "description": "Pärast selecting või salvestamine sinu vertical klipp, puudutus Tekst (Aa) tool.",
        "keywords": [
          "Timed Tekst",
          "Lühivideod Editor"
        ]
      },
      {
        "title": "Adjust Tekst Kuva Kestus",
        "description": "Tüüp sinu tekst, puudutus tekst bubble, ja choose Timing juurde lohistamine alusta ja lõpp points along timeline.",
        "keywords": [
          "Timeline",
          "Tekst Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking Long-Form Related Video Inside KuroLühike",
    "summary": "Saada Lühivideod vaatajad straight juurde sinu full episood või long-form Anime MV kasutades clickable Related Video link.",
    "steps": [
      {
        "title": "Ava Lühivideod Laadi üles Üksikasjad",
        "description": "-l laadi üles üksikasjad ekraan enne publishing sinu Lühike, puudutus Related Video.",
        "keywords": [
          "Related Video",
          "Lühivideod Link"
        ]
      },
      {
        "title": "Vali Full Video -st Sinu Kanal",
        "description": "Pick relevant full-length video. clickable link chip appears right kohal Lühike pealkiri.",
        "keywords": [
          "Lühivideod Link",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Värv Filtrid ja Anime Effects -s Lühivideod Recorder",
    "summary": "Enhance sinu footage koos värv grading presets meeldib cyberpunk neon, sakura pastel, või cinematic anime contrast.",
    "steps": [
      {
        "title": "Ava Filter Panel -s Lühivideod Kaamera",
        "description": "Puudutus Filtrid ikoon -l right toolbar Lühivideod kaamera interface.",
        "keywords": [
          "Anime Filtrid",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview ja Vali Sinu Preset",
        "description": "Swipe through presets otse ja puudutus sinu lemmik vaata enne salvestamine.",
        "keywords": [
          "Sakura Pastel",
          "Värv Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Kasutades Roheline Ekraan Koos Kohandatud Anime Backgrounds",
    "summary": "Replace sinu physical taust koos fotod või klipid -st sinu gallery samal ajal kui filming anime reaktsioonid.",
    "steps": [
      {
        "title": "Choose Roheline Ekraan -s Lühivideod Kaamera",
        "description": "Puudutus Roheline Ekraan ikoon -l side toolbar Lühivideod kaamera.",
        "keywords": [
          "Roheline Ekraan",
          "Taust"
        ]
      },
      {
        "title": "Pick Taust Media ja Adjust Position",
        "description": "Vali backdrop -st sinu seade, then pinch ja lohistamine juurde resize või reposition yourself.",
        "keywords": [
          "Anime Reaktsioon",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Heli ja Taust Muusika Helitugevus -s Lühivideod",
    "summary": "Ensure sinu commentary hääl stays crisp ja intelligible üle energetic anisong taust tracks.",
    "steps": [
      {
        "title": "Ava Helitugevus Mixer -s Lühivideod Editor",
        "description": "Samal ajal kui editing sinu klipp, puudutus Heli Mixer slider ikoon.",
        "keywords": [
          "Heli Mixer",
          "Narration Helitugevus"
        ]
      },
      {
        "title": "Saldo Original Sound ja Muusika Lugu Sliders",
        "description": "Määra Original Sound juurde 85–100% ja lower Muusika Lugu Helitugevus juurde around 20–35%.",
        "keywords": [
          "Muusika Lugu",
          "Original Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Long KuroTube Videod Sisse Lühivideod Klipid",
    "summary": "Keera iconic long-form moments sisse KuroShorts klipid koos automatic attribution tagasi juurde original looja.",
    "steps": [
      {
        "title": "Puudutus Remiks Allpool Source Video",
        "description": "Kui vaatamine remiks-lubatud video, puudutus Remiks ja vali Cut sisse Lühike.",
        "keywords": [
          "Remiks Lühivideod",
          "Auto Attribution"
        ]
      },
      {
        "title": "Vali Üles juurde 60-Sekund Segment",
        "description": "Lohistamine selector box juurde capture üles juurde 60 sekundit, then proceed juurde editor.",
        "keywords": [
          "Trim Klipp",
          "60 Sekundit"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting Kohandatud Kaver Kaader jaoks Sinu KuroLühike",
    "summary": "Pick sharpest kaader -st sinu vertical video juurde represent see -l sinu kanal grid ja otsing.",
    "steps": [
      {
        "title": "Puudutus Pencil Ikoon -l Kaver Preview",
        "description": "-l Lühivideod laadi üles üksikasjad ekraan, puudutus pencil ikoon üle kaver pisipilt preview.",
        "keywords": [
          "Kaver Kaader",
          "Lühivideod Pisipilt"
        ]
      },
      {
        "title": "Scrub juurde Sinu Ideal Kaader ja Kinnita",
        "description": "Slide scrubber juurde clearest kaader ja puudutus Tehtud.",
        "keywords": [
          "Kaader Picker",
          "Kanal Profiil"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, ja Viewing Kommentaarid -s Lühivideod Mängija",
    "summary": "Õpi quick controls -s vertical Lühivideod mängija, including reading replies ja scrubbing juurde moments.",
    "steps": [
      {
        "title": "Puudutus Once juurde Paus ja Resume",
        "description": "Puudutus keskus ekraan juurde paus taasesitus ja reveal bottom timeline scrubber.",
        "keywords": [
          "Paus Lühivideod",
          "Seek Bar"
        ]
      },
      {
        "title": "Puudutus Kommentaarid -l Right Action Column",
        "description": "Puudutus kommentaar bubble -l right side juurde ava kommentaar sheet samal ajal kui taasesitus continues.",
        "keywords": [
          "Lühivideod Kommentaarid",
          "Kommentaar Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Saving Lemmik Sounds jaoks Upcoming Lühivideod Projects",
    "summary": "Bookmark populaarsed muusika või dialogue klipid juurde sinu personal kogumik so nemad on valmis whenever sina film.",
    "steps": [
      {
        "title": "Ava Lühivideod Heli Detail Page",
        "description": "Puudutus laul pealkiri või sound nimi juures bottom Lühivideod mängija.",
        "keywords": [
          "Salvesta Sound",
          "Muusika Kogumik"
        ]
      },
      {
        "title": "Puudutus Lisa juurde Lemmikud",
        "description": "Puudutus Bookmark ikoon juurde pood lugu all Salvestatud tab -s sinu sound picker.",
        "keywords": [
          "Bookmark Heli",
          "Salvestatud Tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Kasutades Hands-Tasuta Countdown Salvestamine Timers",
    "summary": " 3s või 10s countdown timer lets cosplayers ja tants kaver loojad saa sisse position hands-tasuta.",
    "steps": [
      {
        "title": "Puudutus Stopwatch Ikoon -s Lühivideod Kaamera",
        "description": "-l right kaamera toolbar, puudutus Timer enne starting sinu take.",
        "keywords": [
          "Kaamera Timer",
          "Cosplay Kaver"
        ]
      },
      {
        "title": "Choose Countdown Delay ja Peata Point",
        "description": "Pick 3s või 10s delay ja lohistamine marker juurde määra kus salvestamine automatically stops.",
        "keywords": [
          "Countdown",
          "Auto Peata"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Salvestamine Multi-Segment Lühivideod ja Undoing Viimane Klipp",
    "summary": "Film multiple takes sisse üks Lühike ja undo sinu viimane take ilma losing earlier klipid.",
    "steps": [
      {
        "title": "Puudutus või Hoia Record jaoks Iga Segment",
        "description": "Record esimene segment, paus, muutus kaamera angle, ja record sinu järgmine segment.",
        "keywords": [
          "Multi-Segment",
          "Klipp Transition"
        ]
      },
      {
        "title": "Kasuta Undo Kui Take Goes Wrong",
        "description": "Puudutus curved Undo arrow järgmine juurde record nupp juurde discard ainult enim hiljutised segment.",
        "keywords": [
          "Undo Klipp",
          "Eelmine Klipp"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Kasutades Align Tool jaoks Seamless Cosplay Transitions",
    "summary": " Align overlay displays faint ghost sinu eelmine klipp’s viimane kaader so outfit swaps line üles seamlessly.",
    "steps": [
      {
        "title": "Record Sinu Opening Take Esimene",
        "description": "Film sinu initial take -s position, then paus salvestamine.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Lülita -l Align Ghost Overlay",
        "description": "Puudutus Align ikoon -l kaamera toolbar juurde match sinu pose juurde eelmine kaader.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding Voiceover Pärast Editing Sinu Lühivideod Klipid",
    "summary": "Record commentary või narration üle sakuga cuts once sinu visual timeline on assembled.",
    "steps": [
      {
        "title": "Ava Postitus-Capture Muuda Ekraan",
        "description": "Kinnita capture -l kaamera ekraan ja puudutus Mikrofon (Voiceover) ikoon juures bottom.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Record Voiceover Along Timeline",
        "description": "Liigu playhead kus sina tahan juurde räägi ja hoia mikrofon nupp juurde record.",
        "keywords": [
          "Timeline",
          "Hääl Salvestamine"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Reading Performance & Retention Analüütika jaoks KuroShorts",
    "summary": "Lugu Viewed vs. Swiped Away metrics -s Stuudio juurde measure kuidas effectively sinu esimene 3 sekundit hook vaatajad.",
    "steps": [
      {
        "title": "Ava Lühivideod Sisu Tab -s Looja Stuudio",
        "description": "Mine juurde Looja Stuudio > Sisu > Lühivideod ja vali klipp.",
        "keywords": [
          "Lühivideod Analüütika",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention ja Kordus Rate",
        "description": "Kontrolli percentage vaatajad finishing Lühike ja average kordus replays.",
        "keywords": [
          "Publik Retention",
          "Kordus Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Tagasiside Kui Lühivideod Recommendations Tee Mitte Fit Sinu Interests",
    "summary": "Abi KuroShorts feed filter välja off-topic klipid so recommendations focus -l sinu lemmik anime genres.",
    "steps": [
      {
        "title": "Ava Kolm Dots -l Lühike",
        "description": "Puudutus kolm-dot menüü ikoon samal ajal kui viewing Lühike.",
        "keywords": [
          "Mitte Interested",
          "Lühivideod Personalization"
        ]
      },
      {
        "title": "Vali Mitte Interested või Tee Mitte Recommend Kanal",
        "description": " mängija skips klipp ja immediately tunes sinu Lühivideod taste profiil.",
        "keywords": [
          "Tee Mitte Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning -l Auto Subtiitrid jaoks KuroShorts Taasesitus",
    "summary": "Jälgi spoken Lühivideod koos automatic subtiitrid isegi samal ajal kui vaatamine muted -s avalik.",
    "steps": [
      {
        "title": "Puudutus Kolm Dots -l Lühivideod Ekraan",
        "description": "Inside Lühivideod mängija, puudutus kolm dots ja vali Subtiitrid.",
        "keywords": [
          "Lühivideod Subtiitrid",
          "Muted Mode"
        ]
      },
      {
        "title": "Vali Saadaval Caption Keel",
        "description": "Vali English või Bahasa Indonesia juurde näita synchronized subtiitrid kohal pealkiri area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Kleebised Inside KuroShorts",
    "summary": "Küsi vaatajad juurde hääl -l lemmik characters või järgmine episood ideas directly via interactive Lühivideod poll kleebised.",
    "steps": [
      {
        "title": "Choose Poll või Q& Kleebis -s Editor",
        "description": "Puudutus Kleebised ikoon -l Lühivideod muuda ekraan pärast salvestamine.",
        "keywords": [
          "Poll Kleebis",
          "Vaataja Interaction"
        ]
      },
      {
        "title": "Fill -s Sinu Küsimus ja Vastus Choices",
        "description": "Sisene lühike prompt koos 2 juurde 4 choices ja position see inside turvaline ekraan area.",
        "keywords": [
          "Quick Poll",
          "Turvaline Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroShorts Klipid juurde Messaging Apps või Social Media",
    "summary": "Jaga direct lingid või ekspordi vertical klipid koos sinu kanal watermark jaoks cross-platform promotion.",
    "steps": [
      {
        "title": "Puudutus Jaga Arrow -l Lühivideod Ekraan",
        "description": "Puudutus Jaga arrow -l right-käsi action column.",
        "keywords": [
          "Jaga Lühivideod",
          "Kopeeri Link"
        ]
      },
      {
        "title": "Pick Target Rakendus või Kopeeri Lühike Link",
        "description": "Choose ükskõik milline installed social rakendus või puudutus Kopeeri Link.",
        "keywords": [
          "Lühike URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Klipp Cuts Automatically juurde Muusika Beats",
    "summary": "Auto-Beat Sünkrooni trims sequence fotod või anime cuts automatically juurde match tempo sinu chosen lugu.",
    "steps": [
      {
        "title": "Vali Multiple Gallery Klipid jaoks Lühivideod",
        "description": "Puudutus Gallery -s Lühivideod kaamera ja pick 3 juurde 10 klipid või fotod.",
        "keywords": [
          "Auto-Beat Sünkrooni",
          "AMV Lühivideod"
        ]
      },
      {
        "title": "Luba Auto Beat Sünkrooni",
        "description": "Pick sinu muusika lugu esimene, then lülita Sünkrooni juurde Beat so cuts snap cleanly juurde rhythm.",
        "keywords": [
          "Laul Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts Kvaliteet Pärast Laadi üles",
    "summary": "Avoid excessive recompression ja wait jaoks server-side HD/60FPS encoding juurde lõpeta cleanly.",
    "steps": [
      {
        "title": "Ekspordi juures 1080x1920 Koos Sufficient Bitrate",
        "description": "Ekspordi juures 12–18 Mbps juures 60FPS kasutades MP4 H.264 enne uploading juurde Lühivideod.",
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait jaoks HD Töötlemine Enne Publishing",
        "description": "Hoia sinu laadi üles Unlisted jaoks 5–10 minutit until HD 60FPS transcoding finishes enne switching juurde Avalik.",
        "keywords": [
          "HD Töötlemine",
          "Avalik Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Video Fail Formats ja Specification Standards -s KuroTube Stuudio",
    "summary": "KuroTube Stuudio supports variety modern video fail formats koos high compression efficiency juurde deliver parim visual kvaliteet jaoks kogukond.",
    "notes": " maximum fail suurus per video uploaded via KuroLooja Stuudio on 10 GB per video.",
    "steps": [
      {
        "title": "Ensure Compatible Container Vorming",
        "description": " süsteem supports MP4, WebM, ja MKV fail containers. Meie strongly recommend kasutades H.264, H.265 (HEVC), või AV1 video codecs jaoks maximum voogedastus efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Kontrolli Aspect Ratio ja Eraldusvõime",
        "description": "Kasuta 16:9 (horizontal) aspect ratio jaoks standard videod koos minimum eraldusvõime 1280x720 (720p) üles juurde 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Eraldusvõime",
          "4K Eraldusvõime"
        ]
      },
      {
        "title": "Adjust Kaader Rate ja Heli Seaded",
        "description": "KuroTube supports constant kaader rates üles juurde 60 FPS. Jaoks heli tracks, kasuta AAC Stereo või Opus codecs koos minimum bitrate 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Juhend juurde Producing ja Uploading Vertical KuroShorts Videod",
    "summary": "KuroShorts on powerful way jaoks loojad juurde jaga anime sakuga klipid, meme compilations, või muusika snippets üles juurde 60 sekundit long -s vertical vorming.",
    "notes": "KuroShorts automatically supports seamless looping taasesitus koos gapless muusika synchronization.",
    "steps": [
      {
        "title": "Prepare Vertical Video",
        "description": "Tee sure sinu video on 9:16 vertical aspect ratio (1080x1920 eraldusvõime) ja kestus mitte exceeding 60 sekundit.",
        "keywords": [
          "9:16 Vertical Vorming",
          "1080x1920",
          "60 Sekund Limit"
        ]
      },
      {
        "title": "Laadi üles via Loo Lühivideod Menüü",
        "description": "Puudutus Lisa (+) nupp -l main navigeerimine bar, then vali Loo KuroShorts.",
        "keywords": [
          "Lisa (+) Nupp",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include #KuroShorts hashtag ja anime kategooria -s kirjeldus so sinu video on soovitatud -l vaatajad' Lühivideod feeds.",
        "keywords": [
          "#KuroShorts",
          "Lühivideod Feed",
          "Anime Kategooria"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Juhend juurde Creating ja Setting Silm-Catching Anime Thumbnails",
    "summary": " pisipilt on esimene element prospective vaatajad näe -l kodu feed. High-kvaliteet thumbnails on proven juurde boost sinu video's klõps-through rate (CTR).",
    "notes": "Avoid low-eraldusvõime pildid või overly väike tekst so thumbnails remain crisp ja legible -l smartphone screens.",
    "steps": [
      {
        "title": "Prepare High-Kvaliteet Pilt Fail",
        "description": "Loo 1280x720 pixel pilt (16:9 aspect ratio) all 5 MB -s PNG või WebP vorming.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Vorming"
        ]
      },
      {
        "title": "Laadi üles Pilt -s Stuudio Form",
        "description": "-s video laadi üles üksikasjad step, puudutus Laadi üles Kohandatud Pisipilt area ja pick pilt -st sinu seade salvestusruum.",
        "keywords": [
          "Kohandatud Pisipilt",
          "Stuudio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy jaoks Anime Video Titles, Kategooria Tags, ja Descriptions",
    "summary": "Kasutades accurate anime keywords -s titles ja tags helps KuroTube algorithm recommend sinu töö juurde right publik.",
    "notes": "Kasuta kirjeldus juurde loend looja social lingid, taust muusika credits, ja chapter timestamps.",
    "steps": [
      {
        "title": "Kirjuta Informative Pealkiri",
        "description": "Include anime pealkiri, episood number või video teema, ja visual kvaliteet tags such as [60FPS] või [Anime MV].",
        "keywords": [
          "Informative Pealkiri",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Vali Relevant Kategooria",
        "description": "Vali appropriate primary kategooria (Muusika, Anime MV, Mängimine, Õpetus, või Exploration) -st kategooria dropdown menüü.",
        "keywords": [
          "Primary Kategooria",
          "Anime MV",
          "Muusika"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Autoriõigus Rules, Taust Muusika Licensing, ja ContentID Süsteem",
    "summary": "KuroTube upholds intellectual property protection jaoks anime stuudio licensors ja muusika composers worldwide.",
    "notes": " ContentID autoriõigus claim saab mitte restrict taasesitus sinu video unless rights holder submits specific takedown taotlus.",
    "steps": [
      {
        "title": "Understand Fair Kasuta Poliitika",
        "description": "AMVs (Anime Muusika Videod), reviews, ja visual analyses on allowed as long as nemad contain creative transformation ja tee mitte re-laadi üles full anime episoodid ilma luba.",
        "keywords": [
          "Fair Kasuta",
          "Creative Transformation",
          "Autoriõigus"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "Kui video on uploaded, KuroTube's ContentID scanner matches heli against meie licensing database. Kui officially licensed muusika on detected, automatic autoriõigus claim on shared koos rights holder.",
        "keywords": [
          "ContentID",
          "Autoriõigus Claim",
          "Muusika Litsents"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automatically Scheduling Video Publish Dates ja Times",
    "summary": "Laadi üles multiple videod üle weekend ja määra automated väljalase schedules so sinu kanal stays consistent iga päev.",
    "steps": [
      {
        "title": "Ava Visibility Step Samal ajal kui Uploading",
        "description": "-s Stuudio Laadi üles Video form, proceed juurde final Visibility stage.",
        "keywords": [
          "Publish Ajakava",
          "Visibility"
        ]
      },
      {
        "title": "Määra Kuupäev, Aeg, ja Aeg Zone",
        "description": "Choose Ajakava option, määra kuupäev ja optimal väljalase tund jaoks sinu publik, then puudutus Salvesta Ajakava.",
        "keywords": [
          "Auto Publish",
          "Stuudio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Setting Üles Premiere jaoks Muusika Video Releases või Special Episoodid",
    "summary": "Premiere pairs uus video launch koos otse vestlus ja cinematic countdown, turning väljalase sisse shared theater sündmus koos sinu kogukond.",
    "steps": [
      {
        "title": "Ajakava Video ja Kontrolli Määra as Premiere",
        "description": "-s laadi üles Visibility menüü, vali Ajakava ja kontrolli Määra as Premiere box.",
        "keywords": [
          "Määra Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Choose Countdown Teema ja Jaga Link",
        "description": "Pick 2-minut visual countdown teema ja jaga vaata page link enne sündmus begins.",
        "keywords": [
          "Countdown Teema",
          "Vaata Page"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Uploading Multi-Keel Subtiiter Failid -s SRT, VTT, või ASS Vorming",
    "summary": "Tugi international audiences -lt attaching multiple subtiiter failid translated sisse erinev languages.",
    "steps": [
      {
        "title": "Ava Subtiitrid Menüü -s Stuudio Video Üksikasjad",
        "description": "Mine juurde Looja Stuudio > Sisu, vali desired video, ja puudutus Subtiitrid tab.",
        "keywords": [
          "Laadi üles SRT",
          "ASS Subtiiter",
          "VTT"
        ]
      },
      {
        "title": "Lisa Keel ja Laadi üles Tekst Fail",
        "description": "Puudutus Lisa Keel, vali target keel, ja laadi üles aeg-synced.srt või.vtt fail.",
        "keywords": [
          "Multi-Keel",
          "Aeg Sünkrooni"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Video Chapters (Timestamps) -s Descriptions jaoks Lihtne Navigeerimine",
    "summary": "Adding sequential timestamps -s video kirjeldus automatically splits mängija scrubber sisse puhas chapter segments.",
    "steps": [
      {
        "title": "Alusta Timestamp Loend juures 00:00",
        "description": "-s Stuudio video kirjeldus box, alusta esimene loend line koos 00:00 followed -lt opening chapter pealkiri.",
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "title": "Include juures Vähemalt Kolm Sequential Timestamps",
        "description": "Ensure iga chapter on juures vähemalt 10 sekundit long ja listed -s ascending chronological tellimus (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Tellimus",
          "Video Kirjeldus"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Lõpp Screens juurde Recommend Järgmine Videod",
    "summary": "Kasuta final 5 juurde 20 sekundit video juurde kuva Subscribe nupp along koos lingid juurde sinu muu esitusloendid või videod.",
    "steps": [
      {
        "title": "Ava Lõpp Ekraan Editor -s Stuudio",
        "description": "Vali video juures vähemalt 25 sekundit long -s Looja Stuudio, then ava Editor > Lõpp Ekraan.",
        "keywords": [
          "Lõpp Ekraan",
          "Outro Cards"
        ]
      },
      {
        "title": "Lisa Video, Esitusloend, või Subscribe Elements",
        "description": "Pick saadaval template paigutus, adjust kaart positions, ja puudutus Salvesta.",
        "keywords": [
          "Subscribe Element",
          "Kaart Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Setting Kanal Trailer jaoks Uus Visitors",
    "summary": "Automatically showcase introduction video või sinu parim töö juures väga parimad sinu kanal page.",
    "steps": [
      {
        "title": "Ava Kanal Customization -s Stuudio",
        "description": "Mine juurde Looja Stuudio > Customization > Paigutus.",
        "keywords": [
          "Kanal Trailer",
          "Kanal Paigutus"
        ]
      },
      {
        "title": "Choose Trailer ja Esiletõstetud Video jaoks Subscribers",
        "description": "Assign üks video jaoks non-subscribed visitors ja üks hiljutised highlight video jaoks returning subscribers.",
        "keywords": [
          "Uus Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Ootel või Incomplete Video Laadi üles Drafts",
    "summary": "Videod ikka uploading või puuduv kohustuslik metadata on automatically salvestatud as Drafts until sina on valmis juurde publish neid.",
    "steps": [
      {
        "title": "Ligipääs Drafts Filter -s Sisu",
        "description": "Ava Looja Stuudio > Sisu ja filter visibility status juurde Drafts.",
        "keywords": [
          "Laadi üles Drafts",
          "Sisu Status"
        ]
      },
      {
        "title": "Resume Editing või Kustuta Drafts",
        "description": "Puudutus draft pealkiri juurde lõpeta filling -s kirjeldus, pisipilt, ja publication ajakava.",
        "keywords": [
          "Valmis Metadata",
          "Kustuta Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Titles, Descriptions, ja Thumbnails Pärast Publishing",
    "summary": "Optimize metadata või testi uuendatud thumbnails whenever published video's klõps-through rate on ruum juurde grow.",
    "steps": [
      {
        "title": "Vali Video -st Stuudio Sisu Loend",
        "description": "Ava Looja Stuudio > Sisu ja puudutus Muuda (pencil) ikoon -l target video.",
        "keywords": [
          "Muuda Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Uuendus Metadata ja Puudutus Salvesta",
        "description": "Swap pisipilt pilt või refine pealkiri, then puudutus Salvesta -s parimad-right corner. Changes rakenda ilma resetting vaade counts.",
        "keywords": [
          "Muutus Pisipilt",
          "Salvesta Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Alusta, Middle, või Lõpp Video Segments via Stuudio Editor",
    "summary": "Eemalda overly long waiting screens või postitus-livestream mistakes ilma having juurde kustuta ja re-laadi üles sinu video.",
    "steps": [
      {
        "title": "Ava Trim & Cut Tool -s Stuudio",
        "description": "Mine juurde video üksikasjad -s Looja Stuudio ja choose Editor > Trim & Cut.",
        "keywords": [
          "Trim & Cut",
          "Video Editor"
        ]
      },
      {
        "title": "Mark Ranges juurde Eemalda ja Process",
        "description": "Lohistamine sinine trim handles või loo middle splits, preview result, ja klõps Salvesta juurde reprocess -l server.",
        "keywords": [
          "Middle Cut",
          "Server Töötlemine"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Vanus Restrictions (18+) ja Publik Labeling",
    "summary": "Ensure mature-themed anime, intense horror, või graphic action scenes on labeled accurately jaoks kogukond compliance.",
    "steps": [
      {
        "title": "Ava Publik Section -s Laadi üles Üksikasjad",
        "description": "-s Stuudio laadi üles/muuda form, kerimine alla juurde Publik & Vanus Restriction section.",
        "keywords": [
          "Vanus Restriction",
          "18+ Sisu"
        ]
      },
      {
        "title": "Vali Mature Publik Ainult",
        "description": "Luba option juurde restrict sinu video juurde vaatajad aged 18 ja üle kui appropriate.",
        "keywords": [
          "Kogukond Compliance",
          "Vanus Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Makstud Promotion ja Sponsorship Disclosure Labels",
    "summary": "Vaataja transparency on kohustuslik whenever sinu video includes makstud toode reviews, mäng sponsorships, või endorsements.",
    "steps": [
      {
        "title": "Ava Täpsem Options -s Video Üksikasjad",
        "description": "Ava Muuda Video page -s Stuudio ja puudutus Näita Rohkem.",
        "keywords": [
          "Makstud Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Kontrolli Minu Video Contains Makstud Promotion",
        "description": "Luba disclosure checkbox so brief notice banner appears juures alusta taasesitus.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding Vaatamised, Vaata Aeg, ja Subscriber Growth Analüütika Dashboard",
    "summary": "Lugu sinu kanal growth -s real aeg through võti metric charts -s Looja Stuudio dashboard.",
    "steps": [
      {
        "title": "Ava Analüütika Tab -s Looja Stuudio",
        "description": "Puudutus Analüütika menüü -l sinu kanal juurde vaade 28-päev performance ülevaade.",
        "keywords": [
          "Kanal Analüütika",
          "Vaata Tundi"
        ]
      },
      {
        "title": "Compare 7, 28, või 90-Päev Ranges",
        "description": "Kasuta kuupäev-range picker -s parimad-right corner juurde evaluate kuidas iga laadi üles drives subscriber spikes.",
        "keywords": [
          "Võti Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Publik Retention Graphs ja Drop-off Points",
    "summary": " retention curve highlights exact sekundit kus vaatajad jäta vahele ahead, replay, või lahku sinu video.",
    "steps": [
      {
        "title": "Vali Specific Video -s Analüütika",
        "description": "Ava Analüütika > Sisu ja choose full-length video juurde inspect retention üksikasjad.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks ja Valleys -l Chart",
        "description": "Puudutus spike points juurde spot enim replayed scenes ja improve sections kus vaatajad commonly drop off.",
        "keywords": [
          "Peak Moments",
          "Sisu Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Publik Demographics ja Aktiivne Vaataja Tundi",
    "summary": "Õpi vanus brackets, geographic regions, ja peak tundi kui sinu subscribers on enim aktiivne -l KuroTube.",
    "steps": [
      {
        "title": "Ava Publik Sub-tab -s Analüütika",
        "description": "-l Looja Stuudio Analüütika page, lülitu parimad tab juurde Publik.",
        "keywords": [
          "Publik Demographics",
          "Aktiivne Tundi"
        ]
      },
      {
        "title": "Review Vaataja Aktiivne Times Heatmap",
        "description": "Vaata juures darkest lilla bars -l \"Kui Sinu Vaatajad On -l KuroTube\" chart juurde pick optimal laadi üles times.",
        "keywords": [
          "Heatmap",
          "Optimal Laadi üles Ajakava"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Kanal Analüütika Reports as CSV ja Spreadsheets",
    "summary": "Laadi alla valmis video performance tables jaoks sponsor decks või production meeskond archives.",
    "steps": [
      {
        "title": "Sisene Stuudio Analüütika Täpsem Mode",
        "description": "Ava Analüütika -s Looja Stuudio ja vali Vaade Rohkem / Täpsem Mode.",
        "keywords": [
          "CSV Ekspordi",
          "Sponsor Teata"
        ]
      },
      {
        "title": "Puudutus Ekspordi Ikoon -s Parimad Right",
        "description": "Vali CSV (.csv) vorming juurde laadi alla per-video metric breakdowns jaoks sinu selected kuupäev range.",
        "keywords": [
          "Video Metrics",
          "Laadi alla Teata"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting Otse Voog jaoks Gameplay või Drawing Sessions",
    "summary": "Interact otse koos anime fan kogukond through otse streams üles juurde 1080p 60FPS.",
    "prerequisites": "Kinnitatud konto koos ei aktiivne guideline strikes -s past 90 päeva.",
    "steps": [
      {
        "title": "Ava Mine Otse -st Loo (+) Nupp",
        "description": "Puudutus Lisa (+) nupp ja pick Mine Otse, või seadista sinu Voog Võti -st Stuudio dashboard.",
        "keywords": [
          "Otse Voogedastus",
          "Voog Võti"
        ]
      },
      {
        "title": "Seadista Pealkiri, Kategooria, ja RTMP Tarkvara",
        "description": "Kopeeri Server URL ja Voog Võti sisse OBS Stuudio või vali sinu mobiil kaamera juurde mine otse immediately.",
        "keywords": [
          "OBS Stuudio",
          "RTMP",
          "60FPS Otse"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Low Latency jaoks Otse Voogedastus",
    "summary": "Minimize delay vahel sinu mic heli ja vaataja responses -s Otse Vestlus juurde all 2 sekundit.",
    "steps": [
      {
        "title": "Ava Otse Kontroll Ruum -s Stuudio",
        "description": "Enne pressing Mine Otse, kerimine juurde Voog Seaded -s Otse Kontroll Ruum.",
        "keywords": [
          "Ultra-Low Latency",
          "Otse Kontroll Ruum"
        ]
      },
      {
        "title": "Vali Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency jaoks snappy real-aeg vestlus interaction, või Normal Latency kui prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Otse Vestlus"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives Pärast Otse Voog Ends",
    "summary": "Salvesta otse voog recordings as VOD videod so vaatajad kes missed broadcast saab vaata -l demand.",
    "steps": [
      {
        "title": "Määra Postitus-Voog Archive juurde Avalik või Unlisted",
        "description": "-s Otse Kontroll Ruum, määra postitus-voog visibility juurde Unlisted kui sina plan juurde trim intro enne making see avalik.",
        "keywords": [
          "VOD Archive",
          "Postitus-Otse"
        ]
      },
      {
        "title": "Wait jaoks Vestlus Replay Töötlemine",
        "description": "Otse vestlus logs automatically sünkrooni koos VOD replay within few minutit pärast broadcast ends.",
        "keywords": [
          "Vestlus Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing Erroneous ContentID Autoriõigus Claim",
    "summary": "Kui sinu video uses royalty-tasuta või properly licensed heli veel receives inaccurate claim, saada dispute directly -s Stuudio.",
    "steps": [
      {
        "title": "Ava Claim Üksikasjad -l Affected Video",
        "description": "-s Looja Stuudio > Sisu, puudutus Autoriõigus Claim märk -s Restrictions column ja choose Vaade Üksikasjad.",
        "keywords": [
          "ContentID Dispute",
          "Claim Apellatsioon"
        ]
      },
      {
        "title": "Choose Dispute Reason ja Attach Litsents",
        "description": "Vali \"Mina hoia official litsents\" või \"Original töö\", attach sinu litsents proof kood, ja saada.",
        "keywords": [
          "Litsents Proof",
          "Royalty-Tasuta"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Autoriõigus Strikes vs. Standard Claims",
    "summary": "Understand juriidiline implications ja recovery sammud kui sinu kanal receives formal autoriõigus takedown strike.",
    "steps": [
      {
        "title": "Kontrolli Strikes Panel -s Stuudio Dashboard",
        "description": "Ava Looja Stuudio Dashboard juurde kontrolli jaoks ükskõik milline aktiivne strikes ja nende expiration dates.",
        "keywords": [
          "Autoriõigus Strike",
          "Aktiivne Strike"
        ]
      },
      {
        "title": "Valmis Autoriõigus Kool või Taotlus Retraction",
        "description": "Strikes viimane 90 päeva või saab olema cleared sooner kui claimant retracts notice või apellatsioon on upheld.",
        "keywords": [
          "90 Päeva",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Kasutades KuroTube Royalty-Tasuta Heli Teek (KuroHeli Teek)",
    "summary": "Laadi alla hundreds tasuta lo-fi instrumentals, anime orchestral tracks, ja sound effects koos zero autoriõigus claim worries.",
    "steps": [
      {
        "title": "Ava Heli Teek -s Looja Stuudio",
        "description": "Ava Looja Stuudio ja vali muusika note ikoon (Heli Teek) -st navigeerimine menüü.",
        "keywords": [
          "KuroHeli Teek",
          "Royalty-Tasuta"
        ]
      },
      {
        "title": "Filter -lt Mood ja Laadi alla Tracks",
        "description": "Filter -lt genre, tempo, või mood, preview lugu, ja laadi alla high-kvaliteet WAV või MP3 heli failid.",
        "keywords": [
          "Anime Lo-fi",
          "Sound Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Kasutades Vaikimisi Kirjeldus Templates juurde Kiirus Üles Uploads",
    "summary": "Määra vaikimisi tekst such as donation lingid, gear credits, ja standard hashtags juurde pre-fill -l iga uus video laadi üles.",
    "steps": [
      {
        "title": "Mine juurde Stuudio Seaded > Laadi üles Defaults",
        "description": "Ava Looja Stuudio > Seaded (gear ikoon) ja choose Laadi üles Defaults tab.",
        "keywords": [
          "Laadi üles Defaults",
          "Kirjeldus Template"
        ]
      },
      {
        "title": "Salvesta Vaikimisi Kirjeldus ja Visibility",
        "description": "Fill -s sinu kirjeldus boilerplate, vali sinu vaikimisi kategooria ja keel, then puudutus Salvesta.",
        "keywords": [
          "Vaikimisi Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Teave Cards Ajal Video Taasesitus",
    "summary": "Näita subtle floating link -s parimad-right corner video whenever sina reference eelmine episood või related esitusloend.",
    "steps": [
      {
        "title": "Vali Cards -s Stuudio Video Editor",
        "description": "Ava video üksikasjad > Editor > Teave Cards.",
        "keywords": [
          "Teave Cards",
          "Floating Lingid"
        ]
      },
      {
        "title": "Määra Välimus Timestamp ja Linked Sisu",
        "description": "Liigu playhead juurde exact moment sina mention reference, pick Video või Esitusloend, ja salvesta.",
        "keywords": [
          "Trigger Timestamp",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Kanal Sections juurde Organize Sinu Kanal Kodu",
    "summary": "Hoia sinu kanal homepage neatly organized koos dedicated shelves jaoks Anime MVs, KuroShorts, Populaarsed Sari, ja Viimased üleslaadimised.",
    "steps": [
      {
        "title": "Ava Paigutus Customization -s Stuudio",
        "description": "Navigate juurde Looja Stuudio > Customization > Paigutus > Esiletõstetud Sections.",
        "keywords": [
          "Sections",
          "Kanal Kodu"
        ]
      },
      {
        "title": "Lisa ja Reorder Sisu Shelves",
        "description": "Puudutus Lisa Section, pick kategooria või esitusloend, then lohistamine handle juurde rearrange row tellimus.",
        "keywords": [
          "Reorder Rows",
          "Esiletõstetud Esitusloendid"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Visibility: Avalik, Unlisted, ja Privaatne",
    "summary": "Tean kui juurde kasuta Unlisted jaoks link-ainult previews versus Privaatne jaoks internal kanal archives.",
    "steps": [
      {
        "title": "Choose Visibility Status Kui Uploading või Editing",
        "description": "Ava Visibility dropdown -l video üksikasjad page inside Looja Stuudio.",
        "keywords": [
          "Avalik",
          "Unlisted",
          "Privaatne"
        ]
      },
      {
        "title": "Rakenda Visibility See Fits Sinu Needs",
        "description": "Choose Avalik jaoks otsing discovery, Unlisted jaoks link-shared client previews, või Privaatne so ainult sinu konto saab vaade see.",
        "keywords": [
          "Unlisted",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Juhend juurde Kasutades Danmaku (Real-Aeg Floating Ekraan Kommentaarid)",
    "summary": "Danmaku lets vaataja kommentaarid glide directly üle video kaader juures exact timestamps, creating exciting shared vaata-party atmosphere.",
    "notes": "Danmaku kommentaarid on moderated automatically juurde prevent profanity või rämps -st obstructing video.",
    "steps": [
      {
        "title": "Keera -l Danmaku Ekraan Overlay",
        "description": "Puudutus Danmaku kõne-bubble ikoon -l bottom mängija bar juurde näita või peida floating kommentaarid.",
        "keywords": [
          "Danmaku Lülita",
          "Floating Kommentaarid",
          "Mängija Bar"
        ]
      },
      {
        "title": "Saada Sinu Danmaku Kommentaar",
        "description": "Tüüp sinu sõnum või reaktsioon -s Danmaku input field allpool video ja puudutus Saada. Sinu kommentaar scrolls üle juures see exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Aeg Reaktsioon",
          "Video Timestamp"
        ]
      },
      {
        "title": "Kohanda Danmaku Density ja Kiirus",
        "description": "Mine juurde Seaded > Danmaku Seaded juurde seadista tekst opacity, kerimine kiirus, ja maximum nähtav rows.",
        "keywords": [
          "Tekst Opacity",
          "Kerimine Kiirus",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Kommentaar Modereerimine, Spoiler Tags, ja Profanity Filtering",
    "summary": "Loojad on full kontroll juurde hoia kommentaar sections puhas, welcoming, ja tasuta -st unwanted anime spoilers.",
    "notes": "Vaatajad saab samuti peida [SPOILER]-tagged kommentaarid -lt enabling anti-spoiler protection -s nende profiil seaded.",
    "steps": [
      {
        "title": "Ava Looja Kogukond Seaded",
        "description": "Mine juurde KuroLooja Stuudio > Seaded > Kogukond Filtrid.",
        "keywords": [
          "KuroLooja Stuudio",
          "Kogukond Filtrid"
        ]
      },
      {
        "title": "Lisa Blokeeritud Words",
        "description": "Lisa character spoiler keywords või inappropriate tingimused juurde automatic blocklist.",
        "keywords": [
          "Blokeeritud Words",
          "Spoiler Filter",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Kommentaarid, Hate Kõne, ja Rämps",
    "summary": "KuroTube on built -l mutual respect. Kasutajad saab teata harassment, scams, või hate kõne jaoks prompt modereerimine.",
    "notes": "Reporter identities remain strictly confidential ja on mitte kunagi disclosed juurde reported konto.",
    "steps": [
      {
        "title": "Ava Menüü -l Target Kommentaar",
        "description": "Puudutus vertical kolm-dot ikoon beside kommentaar sina tahan juurde teata.",
        "keywords": [
          "Kolm Dots",
          "Kommentaar Menüü"
        ]
      },
      {
        "title": "Vali Teata Reason",
        "description": "Pick infringement kategooria: Rämps või Scam, Hate Kõne, Unmarked Spoiler, või Harassment.",
        "keywords": [
          "Teata Reason",
          "Rämps",
          "Hate Kõne"
        ]
      },
      {
        "title": "Saada Teata juurde Moderators",
        "description": "Puudutus Saada Teata. KuroTube moderators review ja take action within 24 tundi.",
        "keywords": [
          "Saada Teata",
          "KuroMeeskond Modereerimine"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning Parimad Kommentaar -l Sinu Kanal Video",
    "summary": "Loojad saab kinnita oluline kommentaar juures parimad thread jaoks corrections, credit lingid, või announcements.",
    "steps": [
      {
        "title": "Locate Kommentaar juurde Kinnita",
        "description": "Ava kommentaar thread -l sinu kanal video ja puudutus kolm-dot ikoon beside kommentaar.",
        "keywords": [
          "Kinnita Kommentaar",
          "Parimad Kommentaar"
        ]
      },
      {
        "title": "Vali Kinnita",
        "description": "Kinnita pinning. Ainult üks kommentaar saab olema pinned per video juures aeg.",
        "keywords": [
          "Parimad Kommentaar",
          "Kinnita"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving Looja Süda ja Replying juurde Vaatajad",
    "summary": "Highlight suurepärane vaataja kommentaarid kasutades Looja Süda märk featuring sinu kanal avatar.",
    "steps": [
      {
        "title": "Puudutus Süda Ikoon All Vaataja Kommentaar",
        "description": "Samal ajal kui signed -s as kanal omanik, puudutus süda ikoon järgmine juurde thumbs-üles nupp.",
        "keywords": [
          "Looja Süda",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Teavitus juurde Vaataja",
        "description": " commenter receives teavitus showing nende kommentaar oli hearted -lt looja.",
        "keywords": [
          "Süda Teavitus",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Tekst, Pilt, ja GIF Postitused -s Sinu Kanal Kogukond Tab",
    "summary": "Jaga behind--scenes uuendused, artwork sketches, või memes koos subscribers ilma uploading full video.",
    "steps": [
      {
        "title": "Ava Kogukond Tab -l Sinu Kanal",
        "description": "Ava Sinu Kanal, lülitu juurde Kogukond tab, ja puudutus Loo Postitus.",
        "keywords": [
          "Kogukond Tab",
          "GIF Postitused"
        ]
      },
      {
        "title": "Attach Pildid või GIFs ja Publish",
        "description": "Kirjuta sinu uuendus, attach üles juurde 5 pildid või animated GIFs, ja puudutus Postitus.",
        "keywords": [
          "Kogukond Pildid",
          "Kanal Uuendused"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Tekst ja Pilt Polls -s Kogukond Tab",
    "summary": "Lase sinu publik hääl -l milline anime pealkiri sina should review järgmine koos instant polls.",
    "steps": [
      {
        "title": "Choose Poll Mode -s Kogukond Composer",
        "description": "-l sinu kanal Kogukond tab, puudutus Poll ikoon -s bottom toolbar.",
        "keywords": [
          "Kogukond Poll",
          "Voting"
        ]
      },
      {
        "title": "Lisa 2 juurde 5 Options ja Publish",
        "description": "Sisene sinu küsimus ja üles juurde 5 choices (koos valikuline pildid), then puudutus Postitus.",
        "keywords": [
          "Pilt Poll",
          "Vastus Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Slow Mode -s Otse Vestlus",
    "summary": "Prevent vestlus flooding kui thousands vaatajad talk simultaneously -lt adding cooldown vahel sõnumid.",
    "steps": [
      {
        "title": "Ava Vestlus Seaded -s Otse Kontroll Ruum",
        "description": "-s Otse Voogedastus või Premiere controls, puudutus gear ikoon inside Otse Vestlus panel.",
        "keywords": [
          "Slow Mode",
          "Otse Vestlus"
        ]
      },
      {
        "title": "Vali Cooldown Interval -s Sekundit",
        "description": "Keera -l Slow Mode ja choose 5s, 15s, 30s, või 60s vahel sõnumid.",
        "keywords": [
          "Sõnum Interval",
          "Otse Modereerimine"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Subscribers-Ainult Otse Vestlus",
    "summary": "Hoia otse conversations focused ja protected -st rämps bots -lt restricting vestlus juurde kanal subscribers.",
    "steps": [
      {
        "title": "Ava Otse Vestlus Participant Seaded",
        "description": "Puudutus kolm-dot menüü juures parimad otse vestlus box ajal voog.",
        "keywords": [
          "Subscribers Ainult",
          "Anti-Bot"
        ]
      },
      {
        "title": "Keera -l Subscribers-Ainult Mode & Minimum Kestus",
        "description": "Vali Subscribers Ainult ja määra minimum subscription vanus (such as 10 minutit või 1 päev).",
        "keywords": [
          "Subscription Requirement",
          "Managed Vestlus"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Kogukond Moderators juurde Supervise Otse Vestlus",
    "summary": "Grant trusted kogukond liikmed luba juurde eemalda rule-breaking sõnumid või timeout spammers.",
    "steps": [
      {
        "title": "Lisa Kasutaja Handle juurde Moderaator Loend",
        "description": "Mine juurde Looja Stuudio > Seaded > Kogukond > Moderators.",
        "keywords": [
          "Vestlus Moderaator",
          "Wrench Ikoon"
        ]
      },
      {
        "title": "Choose Standard või Managing Moderaator",
        "description": "Paste nende kanal URL või @handle. Moderators kuva special sinine märk beside nende nimi -s otse vestlus.",
        "keywords": [
          "Moderaator Märk",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Kasutades [SPOILER] Tags ja Episood Discussion Etiquette",
    "summary": "Protect vaatajad kes on mitte watched viimased episood veel -lt marking plot üksikasjad koos spoiler tags.",
    "steps": [
      {
        "title": "Alusta Kommentaarid koos [SPOILER] Silt",
        "description": "Tüüp [SPOILER] juures beginning sinu kommentaar enne writing hiljutised anime või manga plot üksikasjad.",
        "keywords": [
          "Spoiler Silt",
          "Kogukond Etiquette"
        ]
      },
      {
        "title": "Tekst Automatically Blurs Until Tapped",
        "description": "Sinu kommentaar renders behind puudutus-juurde-reveal overlay so vaatajad on mitte spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Puudutus juurde Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Personal Anti-Spoiler Protection -s Kommentaarid & Danmaku",
    "summary": "Automatically peida spoiler-tagged kommentaarid ja blokeeritud keywords samal ajal kui catching üles -l ongoing anime sari.",
    "steps": [
      {
        "title": "Ava Privaatsus & Kogukond Seaded",
        "description": "Mine juurde Seaded > Privaatsus & Andmed > Anti-Spoiler Filter.",
        "keywords": [
          "Anti-Spoiler",
          "Vaataja Protection"
        ]
      },
      {
        "title": "Keera -l Spoiler-Tasuta Mode",
        "description": "Lülitu -l Peida Spoiler Kommentaarid so risky remarks jää collapsed unless sina choose juurde reveal neid.",
        "keywords": [
          "Peida Spoilers",
          "Collapsed Kommentaarid"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Inside Kommentaarid",
    "summary": "Link exact scene times -s sinu kommentaarid so readers saab hüppa straight juurde see moment -s üks puudutus.",
    "steps": [
      {
        "title": "Tüüp MM:SS Aeg Vorming -s Sinu Kommentaar",
        "description": "Kirjuta timestamps meeldib 03:45 või 12:08 inside sinu kommentaar tekst.",
        "keywords": [
          "Kommentaar Timestamp",
          "Vorming 03:45"
        ]
      },
      {
        "title": "Postitus juurde Convert sisse Clickable Sinine Lingid",
        "description": "KuroTube turns timestamps sisse clickable sinine seek lingid jaoks video mängija.",
        "keywords": [
          "Sinine Link",
          "Hüppa Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, ja Strikethrough Tekst -s Kommentaarid",
    "summary": "Highlight võti points -s anime reviews või dialogue quotes kasutades lihtne tekst formatting syntax.",
    "steps": [
      {
        "title": "Wrap Words koos Formatting Symbols",
        "description": "Wrap tekst koos asterisks (*bold*), underscores (_italic_), või hyphens (-strikethrough-).",
        "keywords": [
          "Tekst Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Postitus ja Kinnita Rendered Style",
        "description": "Once posted, sinu kommentaar displays koos applied formatting.",
        "keywords": [
          "Kommentaar Style",
          "Review"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Välja ja Hiding Kasutajad -st Sinu Kanal",
    "summary": "Hoia discussions peaceful -lt hiding disruptive kasutajad so nende kommentaarid ei longer appear -l sinu videod.",
    "steps": [
      {
        "title": "Puudutus Kolm Dots -l Disruptive Kommentaar",
        "description": "Ava options järgmine juurde kasutaja sending rämps või insults.",
        "keywords": [
          "Blokeeri Kasutaja",
          "Peida Kasutaja"
        ]
      },
      {
        "title": "Choose Peida Kasutaja -st Kanal",
        "description": "Vali Peida Kasutaja -st Kanal. Nende future kommentaarid jää invisible juurde muu vaatajad -l sinu videod.",
        "keywords": [
          "Kanal Peida",
          "Kogukond Ohutus"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sending Tako Maskott Expression Kleebised -s Otse Vestlus & Kommentaarid",
    "summary": "Näita sinu enthusiasm kasutades official animated kleebised Tako, cute sinine maskott, koos 12 expressions.",
    "steps": [
      {
        "title": "Puudutus Kleebis Ikoon -s Sõnum Input Box",
        "description": "Inside kommentaar või Otse Vestlus bar, puudutus kleebis ikoon -l right side.",
        "keywords": [
          "Tako Kleebised",
          "Maskott Expressions"
        ]
      },
      {
        "title": "Pick Tako Kleebis ja Saada",
        "description": "Choose expressions such as Armastus, Excited, Thumbs-Üles, või Surprised juurde drop neid sisse vestlus.",
        "keywords": [
          "Tako Chibi",
          "Otse Vestlus"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Loojad või Kasutajad koos @handle Tags",
    "summary": "Silt sõbrad või loojad -s discussions so nemad receive direct reply teavitused.",
    "steps": [
      {
        "title": "Tüüp @ Followed -lt Handle Nimi",
        "description": "Samal ajal kui composing kommentaar või reply, tüüp @ followed -lt esimene letters kasutajanimi.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Vali Konto -st Autocomplete",
        "description": "Puudutus matching konto -s popup loend juurde link mention teavitus properly.",
        "keywords": [
          "Autocomplete",
          "Silt Teavitus"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Värvid ja Ekraan Position (Parimad/Bottom)",
    "summary": "Style sinu Danmaku sõnum as pinned parimad/bottom subtiitrid jaoks translation notes või special reaktsioonid.",
    "steps": [
      {
        "title": "Puudutus Palette Ikoon Beside Danmaku Input",
        "description": "Kui typing Danmaku kommentaar allpool mängija, puudutus värv palette ikoon.",
        "keywords": [
          "Danmaku Värvid",
          "Tekst Position"
        ]
      },
      {
        "title": "Choose Värv ja Kuva Mode",
        "description": "Pick tekst värv (valge, cyan, sakura, kuldne) ja choose Kerimine, Fixed Parimad, või Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Kuva Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Kommentaarid Held jaoks Review -s Looja Stuudio",
    "summary": "Kommentaarid containing suspicious lingid või sensitive tingimused on held until sina approve või eemalda neid.",
    "steps": [
      {
        "title": "Ava Kommentaarid -s Looja Stuudio",
        "description": "Mine juurde Looja Stuudio > Kogukond > Held jaoks Review tab.",
        "keywords": [
          "Held jaoks Review",
          "Modereerimine Järjekord"
        ]
      },
      {
        "title": "Approve, Kustuta, või Mark as Rämps",
        "description": "Puudutus checkmark juurde publish kommentaar või trash ikoon juurde eemalda see permanently.",
        "keywords": [
          "Approve Kommentaar",
          "Kustuta Rämps"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling või Disabling Kommentaarid -l Specific Videod",
    "summary": "Loojad saab paus kommentaarid -l individual video või require approval enne publishing.",
    "steps": [
      {
        "title": "Ava Video Üksikasjad -s Stuudio",
        "description": "Vali target video -s Looja Stuudio > Sisu ja ava Kommentaarid & Ratings.",
        "keywords": [
          "Keela Kommentaarid",
          "Strict Modereerimine"
        ]
      },
      {
        "title": "Vali Kommentaar Visibility Poliitika",
        "description": "Choose Luba Kõik, Hoia Potentially Inappropriate Kommentaarid, Hoia Kõik, või Keela Kommentaarid.",
        "keywords": [
          "Hoia Kõik",
          "Video Seaded"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Kommentaarid -lt Parimad või Newest Esimene",
    "summary": "Lülitu kommentaar sorting juurde loe parimad-voted discussions või monitor freshest otse reaktsioonid chronologically.",
    "steps": [
      {
        "title": "Puudutus Sort -lt -s Kommentaar Päis",
        "description": "Allpool video mängija, puudutus Sort ikoon beside Kommentaarid heading.",
        "keywords": [
          "Sort Kommentaarid",
          "Parimad vs Newest"
        ]
      },
      {
        "title": "Choose Parimad Kommentaarid või Newest Esimene",
        "description": "Vali Newest Esimene juurde vaade incoming kommentaarid -s reverse chronological tellimus.",
        "keywords": [
          "Chronological",
          "Parimad Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating ja Sharing 5–60 Sekund Video Klipid",
    "summary": "Keera funny moments või epic anime scenes sisse loopable 5–60 sekund shareable klipid.",
    "steps": [
      {
        "title": "Puudutus Scissors (Klipp) Nupp Allpool Mängija",
        "description": "Samal ajal kui vaatamine video, kerimine action row beneath pealkiri ja puudutus Loo Klipp.",
        "keywords": [
          "Loo Klipp",
          "Epic Moment"
        ]
      },
      {
        "title": "Vali Aeg Range, Lisa Pealkiri, ja Jaga",
        "description": "Määra kestus vahel 5 ja 60 sekundit, pealkiri sinu klipp, ja puudutus Jaga Klipp.",
        "keywords": [
          "Klipp Link",
          "60-Sekund Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Kuidas Meeldib ja Dislike Affect Recommendations",
    "summary": "Meeldib ja Dislike signals tune sinu Kodu recommendations samal ajal kui providing privaatne looja tagasiside.",
    "steps": [
      {
        "title": "Puudutus Thumbs Üles juurde Salvesta juurde Meeldinud videod",
        "description": "Videod sina meeldib on automatically salvestatud juurde sinu Meeldinud videod esitusloend -s Teek.",
        "keywords": [
          "Meeldinud videod",
          "Meeldib Nupp"
        ]
      },
      {
        "title": "Dislike Counts Remain Privaatne",
        "description": "Dislike counts remain privaatne jaoks looja evaluation -s Stuudio ja on peidetud publicly.",
        "keywords": [
          "Privaatne Tagasiside",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Kommentaar Reply ja Kogukond Tegevuse teavitused",
    "summary": "Choose whether juurde receive alerts jaoks replies, mentions, või kogukond polls -st subscribed kanalid.",
    "steps": [
      {
        "title": "Ava Rakendus Teavitus Seaded",
        "description": "Puudutus bell ikoon, then puudutus gear ikoon -l Teavitused page.",
        "keywords": [
          "Reply Alerts",
          "Teavitus Bell"
        ]
      },
      {
        "title": "Lülita Teavitus Kategooriad",
        "description": "Lülita Replies juurde minu kommentaarid, Mentions, ja Kogukond Postitused as desired.",
        "keywords": [
          "Mentions",
          "Kogukond Postitused"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Kohandatud Blokeeritud Words jaoks Otse Vestlus Modereerimine",
    "summary": "Automatically filter external lingid, gambling rämps, ja profanity kasutades kanal-wide blocklists.",
    "steps": [
      {
        "title": "Ava Blokeeritud Words -s Kogukond Seaded",
        "description": "Mine juurde Looja Stuudio > Seaded > Kogukond > Automated Filtrid.",
        "keywords": [
          "Blokeeritud Words",
          "Automated Filtrid"
        ]
      },
      {
        "title": "Separate Keywords -lt Commas ja Luba Blokeeri Lingid",
        "description": "Sisene comma-separated blokeeritud tingimused ja luba Blokeeri URLs -s uus kommentaarid.",
        "keywords": [
          "Blokeeri URLs",
          "Anti-Rämps"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting Review Kui Sinu Kommentaar Oli Mistakenly Eemaldatud",
    "summary": "Kui respectful anime kommentaar oli held due juurde väär-positive keyword matching, sina saab saada see jaoks review.",
    "steps": [
      {
        "title": "Kontrolli Kommentaar Removal Notice",
        "description": "Ava süsteem notice regarding held või eemaldatud kommentaar ja review flagged part.",
        "keywords": [
          "Kommentaar Review",
          "AI Filter"
        ]
      },
      {
        "title": "Saada Tekst Apellatsioon juurde Kogukond Tugi",
        "description": "Kasuta Abikeskus contact form all Kommentaarid & Danmaku koos snippet sinu sõnum.",
        "keywords": [
          "Kommentaar Apellatsioon",
          "Abikeskus"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding Minu KuroCoin Digital Valuuta ja Exchange Rate",
    "summary": "KuroCoin on KuroTube's official digital valuuta, fixed juures 1 KuroCoin = Rp 1,000 (või $0.10) jaoks looja tugi transactions.",
    "steps": [
      {
        "title": "Ava Minu KuroCoin Rahakott",
        "description": "Ava navigeerimine Drawer või Sidebar ja vali Minu KuroCoin.",
        "keywords": [
          "Minu KuroCoin",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Aktiivne Saldo ja Igakuine Ajalugu",
        "description": "-l rahakott dashboard, vaade Total KuroCoin, Withdrawable Saldo, ja Saldo All Review.",
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Saldo"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Kuidas juurde Parimad Üles KuroCoin Bundles -st Rahakott Page",
    "summary": "Parimad üles sinu KuroCoin saldo koos tiered bundles see include bonus mündid jaoks sending gifts ja subscribing juurde VIP kanalid.",
    "steps": [
      {
        "title": "Puudutus Osta Mündid -s Rahakott",
        "description": "Ava Minu KuroCoin page ja puudutus Osta Mündid nupp.",
        "keywords": [
          "Parimad Üles",
          "Osta Mündid"
        ]
      },
      {
        "title": "Choose Münt Bundle ja Makse Method",
        "description": "Vali sinu desired bundle, choose QRIS või E-Rahakott makse method, ja kinnita.",
        "keywords": [
          "Münt Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Juhend juurde Parimad-Üles Payments Kasutades Dynamic QRIS Codes",
    "summary": "KuroTube's Dynamic QRIS süsteem generates unique QR kood per transaction compatible koos Indonesian banking apps ja e-wallets.",
    "steps": [
      {
        "title": "Choose QRIS juures Checkout",
        "description": "-s Parimad Üles makse modal, vali QRIS juurde generate dynamic QR kood koos exact payable amount.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan või Salvesta QR Pilt Enne Expiration",
        "description": "Scan QR kood kasutades sinu mobiil banking või e-rahakott rakendus within displayed makse countdown.",
        "keywords": [
          "Mobiil Banking",
          "Makse Aken"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Kuidas juurde Parimad Üles Kasutades GoPay Digital Rahakott",
    "summary": "Valmis KuroCoin parimad-ups quickly kasutades GoPay konto linked -l sinu Android telefon.",
    "steps": [
      {
        "title": "Vali GoPay -st Makse Methods",
        "description": "-l KuroCoin checkout ekraan, choose GoPay ja puudutus Jätka juurde Makse.",
        "keywords": [
          "GoPay",
          "Instant Makse"
        ]
      },
      {
        "title": "Authorize koos Sinu Gojek PIN",
        "description": "Kinnita invoice breakdown ja sisene sinu GoPay PIN until transaction status uuendused juurde Lõpetatud.",
        "keywords": [
          "GoPay PIN",
          "Kinnita Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Kuidas juurde Parimad Üles Kasutades DANA Digital Rahakott",
    "summary": "Kasuta sinu DANA saldo või linked pank kaart inside DANA juurde osta KuroCoin bundles koos zero peidetud fees.",
    "steps": [
      {
        "title": "Choose DANA Makse Method",
        "description": "Puudutus DANA -s Minu KuroCoin makse selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Kinnita Telefon Number ja DANA PIN",
        "description": "Jälgi secure redirect juurde DANA checkout ja kinnita sinu PIN juurde receive mündid instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Mündid"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Kuidas juurde Parimad Üles Kasutades OVO Digital Rahakott",
    "summary": "Maksa jaoks KuroCoin bundles kasutades sinu OVO-registered telefon number via OVO push teavitus approval.",
    "steps": [
      {
        "title": "Vali OVO ja Sisene Registered Telefon Number",
        "description": "Vali OVO -l makse ekraan ja sisene mobiil number linked juurde sinu OVO konto.",
        "keywords": [
          "OVO",
          "Push Teavitus"
        ]
      },
      {
        "title": "Approve Makse -s OVO Rakendus Within 60 Sekundit",
        "description": "Ava incoming OVO push alert -l sinu telefon ja puudutus Maksa enne 60-sekund timer expires.",
        "keywords": [
          "Kinnita OVO",
          "60 Sekundit"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Kuidas juurde Parimad Üles Kasutades ShopeePay ja LinkAja",
    "summary": "Tugi sinu lemmik anime loojad seamlessly kasutades sinu ShopeePay või LinkAja saldo directly -st rahakott.",
    "steps": [
      {
        "title": "Vali ShopeePay või LinkAja Logo",
        "description": "-s KuroCoin Parimad Üles form, puudutus ShopeePay või LinkAja ja vajuta Maksa Nüüd.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Valmis Makse -s Linked Rahakott Rakendus",
        "description": "Sisene sinu e-rahakott turvalisus PIN ja naase juurde KuroTube juurde näe sinu uuendatud saldo.",
        "keywords": [
          "Turvalisus PIN",
          "Saldo Uuendus"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Sending Animated Gifts ja Tugi Kleebised Ajal Otse Streams",
    "summary": "Näita direct appreciation juurde streamers ja anime loojad ajal otse broadcasts koos animated KuroCoin gifts.",
    "steps": [
      {
        "title": "Puudutus Kingitus Box Ikoon -s Otse Vestlus",
        "description": "Samal ajal kui vaatamine Otse Voog või Premiere, puudutus kingitus ikoon beside otse vestlus input.",
        "keywords": [
          "Animated Kingitus",
          "Otse Vestlus"
        ]
      },
      {
        "title": "Pick Kingitus ja Kinnita Saada",
        "description": "Vali kingitus tier -s KuroCoin ja puudutus Saada. special animatsioon plays -l ekraan jaoks everyone vaatamine.",
        "keywords": [
          "Saada Kingitus",
          "Looja Tugi"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sending Highlighted Super Danmaku Sõnumid -s Videod & Otse",
    "summary": "Super Danmaku pins sinu küsimus või shout-välja juurde parimad vestlus koos vibrant highlighted taust.",
    "steps": [
      {
        "title": "Choose Highlight Sõnum -s Tugi Menüü",
        "description": "Puudutus KuroCoin ikoon -s Otse Vestlus bar ja vali Super Danmaku / Highlight Sõnum.",
        "keywords": [
          "Super Danmaku",
          "Highlight Sõnum"
        ]
      },
      {
        "title": "Kirjuta Sõnum, Choose Värv Tier, ja Saada",
        "description": "Higher KuroCoin tiers hoia sinu highlighted sõnum pinned juures parimad vestlus jaoks longer.",
        "keywords": [
          "Värv Tier",
          "Kinnita Sõnum"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing juurde VIP Kanal Memberships",
    "summary": "Ava lukk liikmed-ainult videod, loyalty märgid beside sinu nimi, ja exclusive looja kleebis packs through igakuine memberships.",
    "steps": [
      {
        "title": "Puudutus Join Nupp -l Kanal Page",
        "description": "Visit sinu lemmik creator's kanal ja puudutus Join järgmine juurde Subscribe nupp.",
        "keywords": [
          "VIP Membership",
          "Join Nupp"
        ]
      },
      {
        "title": "Vali VIP Tier ja Kinnita koos KuroCoin",
        "description": "Review iga Tier's perks ja kinnita igakuine billing kasutades sinu KuroCoin saldo.",
        "keywords": [
          "VIP Tier",
          "Liikmed-Ainult Videod"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements jaoks KuroTube Loojad",
    "summary": "Õpi subscriber thresholds, vaata-tund targets, ja poliitika requirements needed juurde luba KuroCoin monetization.",
    "steps": [
      {
        "title": "Meet 1,000 Subscriber ja Vaata-Tund Threshold",
        "description": "Reach juures vähemalt 1,000 subscribers along koos 4,000 regular vaata tundi või 3 million KuroShorts vaatamised -s 90 päeva.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Vaata Tundi"
        ]
      },
      {
        "title": "Rakenda jaoks Review -s Stuudio Earn Tab",
        "description": "Luba 2FA, maintain zero aktiivne poliitika strikes, ja puudutus Rakenda Nüüd -s Stuudio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Looja Stuudio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Saldo vs. Saldo All Review Explained",
    "summary": "Understand miks newly received gifts või royalties temporarily näita as All Review enne moving juurde Withdrawable Saldo.",
    "steps": [
      {
        "title": "Kontrolli Saldo Breakdown -s Minu KuroCoin",
        "description": "Kontrolli kaks main saldo cards: Withdrawable KuroCoin ja KuroCoin All Review.",
        "keywords": [
          "All Review",
          "Turvalisus Clearing"
        ]
      },
      {
        "title": "Wait jaoks 72-Tund Turvalisus Clearing Aken",
        "description": "Uus looja earnings undergo anti-fraud kinnitamine jaoks 1–3 äri päeva enne clearing sisse Withdrawable Saldo.",
        "keywords": [
          "Royalty Kinnitamine",
          "Valmis juurde Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Saldo juurde Kohalik Pank Konto",
    "summary": "Sularaha välja sinu KuroCoin looja earnings directly sisse sinu pank konto within 1 äri päev.",
    "prerequisites": "Withdrawable Saldo meets minimum payout threshold ja KYC identity kinnitamine on valmis.",
    "steps": [
      {
        "title": "Puudutus Withdraw -s Minu KuroCoin",
        "description": "Ava Minu KuroCoin ja puudutus Withdraw nupp.",
        "keywords": [
          "Withdrawal",
          "Sularaha Välja"
        ]
      },
      {
        "title": "Sisene Münt Amount ja Destination Pank Konto",
        "description": "Vali sinu pank (BCA, Mandiri, BRI, BNI, etc.), sisene konto registered all sinu own nimi, ja kinnita.",
        "keywords": [
          "Pank Konto",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Saldo juurde Kinnitatud E-Rahakott",
    "summary": "-s addition juurde pank transfers, loojad saab sularaha välja earnings directly juurde GoPay, DANA, või OVO.",
    "steps": [
      {
        "title": "Choose E-Rahakott -s Withdrawal Form",
        "description": "-l Minu KuroCoin withdrawal ekraan, lülitu payout method juurde E-Rahakott.",
        "keywords": [
          "E-Rahakott Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Kinnita Konto Holder Telefon Number",
        "description": "Ensure sinu e-rahakott konto on fully kinnitatud/upgraded so payout limits on mitte lükatud tagasi.",
        "keywords": [
          "Kinnitatud Rahakott",
          "Telefon Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Looja Identity Kinnitamine (KYC) Enne Esimene Payout",
    "summary": "Identity kinnitamine protects looja earnings against unauthorized withdrawals ja complies koos financial regulations.",
    "steps": [
      {
        "title": "Ava KYC Form -s Rahakott Seaded",
        "description": "Mine juurde Minu KuroCoin > Looja Identity Kinnitamine.",
        "keywords": [
          "Looja KYC",
          "Funds Turvalisus"
        ]
      },
      {
        "title": "Laadi üles Tühjenda Government-Issued ID",
        "description": "Capture sinu ID kaart või passport -s bright lighting along koos quick selfie kontrolli. Reviews valmis within 24 tundi.",
        "keywords": [
          "ID Kinnitamine",
          "Selfie Kontrolli"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Igakuine Transaction Ajalugu ja Official Invoices",
    "summary": "Lugu kõik incoming ja outgoing KuroCoin tegevus -lt kuu ja ava digital invoices valmis koos tellimus numbers.",
    "steps": [
      {
        "title": "Vali Kuu All Igakuine KuroCoin Kokkuvõte",
        "description": "-l Minu KuroCoin page, puudutus kuu selector või Vaata kõiki Months juurde inspect sinu valmis ledger.",
        "keywords": [
          "Igakuine Ajalugu",
          "Sissetulek Filter"
        ]
      },
      {
        "title": "Puudutus Ükskõik milline Transaction Row juurde Vaade Invoice",
        "description": "Puudutus ükskõik milline transaction row juurde ava Official Transaction Invoice modal koos full tellimus ID ja status.",
        "keywords": [
          "Official Invoice",
          "Tellimus Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Ootel KuroCoin Purchases või Puuduv Saldo",
    "summary": "Kui sinu pank või e-rahakott oli debited but sinu KuroCoin saldo hasn't uuendatud veel, jälgi need sünkrooni checks.",
    "steps": [
      {
        "title": "Wait 5 Minutit ja Värskenda Rahakott Page",
        "description": "Reopen Minu KuroCoin ja kontrolli whether tellimus number appears -s sinu transaction ajalugu.",
        "keywords": [
          "Puuduv Saldo",
          "Ootel Tellimus"
        ]
      },
      {
        "title": "Contact Tugi koos Sinu Makse Receipt",
        "description": "Kui mündid haven't arrived pärast 15 minutit, saada tellimus number ja makse screenshot via Abikeskus.",
        "keywords": [
          "Makse Receipt",
          "Billing Tugi"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Poliitika ja Unauthorized Transaction Disputes",
    "summary": "Õpi milline münt purchases qualify jaoks refunds ja kuidas juurde teata unauthorized konto charges.",
    "steps": [
      {
        "title": "Kinnita Mündid Remain Unused",
        "description": "Refund taotlused mai olema filed within 48 tundi purchase provided münt saldo remains untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48 Tundi"
        ]
      },
      {
        "title": "Saada Refund Ticket -s Abikeskus",
        "description": "Include Transaction ID ja reason so meie billing meeskond saab review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Meeskond"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimum Payouts, Clearing Fees, ja Withdrawal Taxes",
    "summary": "Review minimum withdrawal amounts ja transparent clearing või pank fee breakdowns enne initiating payout.",
    "steps": [
      {
        "title": "Inspect Kokkuvõte Enne Confirming Withdrawal",
        "description": " Withdraw form clearly breaks alla gross amount, clearing fee, ja net payout enne confirmation.",
        "keywords": [
          "Minimum Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Meet 50 KuroCoin Minimum Threshold",
        "description": "Ensure sinu Withdrawable Saldo on juures vähemalt 50 KuroCoin (Rp 50,000 / $5.00) juurde luba payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling Dedicated Transaction Turvalisus PIN jaoks Minu KuroCoin",
    "summary": "Lisa 6-digit PIN requirement enne sending high-väärtus gifts, buying mündid, või withdrawing looja payouts.",
    "steps": [
      {
        "title": "Ava Rahakott Turvalisus Seaded",
        "description": "Puudutus gear ikoon -s Minu KuroCoin ja vali Määra Rahakott PIN.",
        "keywords": [
          "Rahakott PIN",
          "Transaction Turvalisus"
        ]
      },
      {
        "title": "Määra Unique 6-Digit PIN",
        "description": "Choose non-obvious 6-digit combination ja avoid birthdates juurde hoia sinu saldo protected.",
        "keywords": [
          "6-Digit PIN",
          "Saldo Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Jaga ja Fan Tugi Splits",
    "summary": "KuroTube offers loojad competitive revenue jaga üle video ads, VIP memberships, ja KuroCoin gifts.",
    "steps": [
      {
        "title": "Review Revenue Split Percentages -s Stuudio",
        "description": "Ava Looja Stuudio > Earn juurde inspect exact net revenue split ratios jaoks iga monetization voog.",
        "keywords": [
          "Revenue Jaga",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Igapäevane Revenue Estimates",
        "description": "Estimated royalties uuendus iga 24 tundi ja finalize cleanly juures lõpp iga calendar kuu.",
        "keywords": [
          "Igakuine Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying ja Sending Exclusive Anime Kleebis Packs -st Kogukond Pood",
    "summary": "Spend KuroCoin juurde ava lukk limited-edition anime kleebis bundles usable üle kommentaar threads ja otse chats -l KuroTube.",
    "steps": [
      {
        "title": "Ava Kleebis Catalog -st Kleebis Picker",
        "description": "Puudutus kleebis ikoon -s kommentaarid ja vajuta cart (+) nupp juurde browse premium packs.",
        "keywords": [
          "Exclusive Kleebised",
          "Kogukond Pood"
        ]
      },
      {
        "title": "Redeem koos KuroCoin ja Laadi alla Pack",
        "description": "Choose sinu lemmik kleebis pack, kinnita KuroCoin purchase, ja alusta kasutades neid permanently.",
        "keywords": [
          "Kleebis Bundle",
          "Redeem Mündid"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Aktiivne VIP Memberships ja Canceling Auto-Renewal",
    "summary": "Revaata kõiki aktiivne kanal memberships ja keera off järgmine-kuu auto-renewal anytime ilma penalty.",
    "steps": [
      {
        "title": "Ava VIP Memberships -s Sinu Rahakott",
        "description": "Mine juurde Minu KuroCoin > Aktiivne Memberships või ava Memberships tab -l sinu Profiil.",
        "keywords": [
          "Halda Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Vali Tühista Renewal",
        "description": "Puudutus kanal ja choose Keela Auto-Renewal. Sinu VIP perks remain aktiivne through lõpp praegune billing cycle.",
        "keywords": [
          "Tühista VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Rahakott Kuva Valuuta Vahel IDR ja USD",
    "summary": "Estimated KuroCoin fiat equivalents automatically adapt juurde sinu rakendus keel ja valuuta preference.",
    "steps": [
      {
        "title": "Kontrolli Rate Teave -s Minu KuroCoin",
        "description": "Puudutus teave (mina) ikoon -s Minu KuroCoin päis juurde vaade fixed equivalents Rp 1,000 ja $0.10 per münt.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Muutus Keel või Valuuta Preference -s Seaded",
        "description": "Lülitu vahel English ja Indonesian -s Seaded > Kuva & Keel juurde uuendus primary kuva valuuta.",
        "keywords": [
          "Valuuta Vorming",
          "Piirkond Seaded"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Sündmus Preemiad ja KuroCoin Bonus Vouchers",
    "summary": "Redeem official promo codes -st KuroCon kogukond sündmused või looja giveaways juurde claim bonus KuroCoin.",
    "steps": [
      {
        "title": "Ava Redeem Kood -s Minu KuroCoin",
        "description": "Kerimine alla Minu KuroCoin ja puudutus Redeem Voucher Kood.",
        "keywords": [
          "Voucher Kood",
          "Sündmus Bonus"
        ]
      },
      {
        "title": "Sisene Official Promo Kood ja Claim",
        "description": "Sisene uppercase promo kood accurately enne seasonal sündmus aken closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Tasuta KuroCoin Generator Scams ja Phishing Lingid",
    "summary": "Protect sinu konto -lt mitte kunagi entering passwords või OTP codes -l third-party sites promising tasuta KuroCoin.",
    "steps": [
      {
        "title": "Beware Generator Sites ja Suspicious DMs",
        "description": "KuroMeeskond mitte kunagi distributes KuroCoin through external websites asking jaoks sinu sisselogimine credentials või kinnitamine deposits.",
        "keywords": [
          "Anti-Phishing",
          "Münt Scam"
        ]
      },
      {
        "title": "Teata Scam Kontod juurde Turvalisus",
        "description": "Immediately teata rämps kommentaarid promoting münt generators ja muutus sinu parool kui sina opened ükskõik milline suspicious link.",
        "keywords": [
          "Phishing Teata",
          "Rahakott Turvalisus"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Kuidas juurde Loo Uus Anime Esitusloend ja Lisa Videod",
    "summary": "Organize opening themes, lemmik episoodid, või animatsiooni õpetuss sisse neat themed esitusloendid.",
    "steps": [
      {
        "title": "Puudutus Salvesta -l Mängija või Video Kaart",
        "description": "Choose Salvesta / Lisa juurde Esitusloend ikoon allpool mängija või inside video kaart kolm-dot menüü.",
        "keywords": [
          "Loo Esitusloend",
          "Salvesta Video"
        ]
      },
      {
        "title": "Puudutus + Uus Esitusloend ja Sisene Pealkiri",
        "description": "Sisene esitusloend nimi, pick privaatsus tase (Avalik, Unlisted, või Privaatne), ja puudutus Loo.",
        "keywords": [
          "Uus Esitusloend",
          "Esitusloend Privaatsus"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Esitusloend Videod ja Setting Kohandatud Kaver Pisipilt",
    "summary": "Tellimus episoodid sequentially või määra sinu parim video kaader as esitusloend kaver pisipilt.",
    "steps": [
      {
        "title": "Ava Esitusloend Üksikasjad -s Teek",
        "description": "Mine juurde Esitusloendid -st sidebar ja ava esitusloend sina wish juurde muuda.",
        "keywords": [
          "Video Tellimus",
          "Esitusloend Üksikasjad"
        ]
      },
      {
        "title": "Lohistamine Handles Beside Videod juurde Reorder",
        "description": "Vajuta ja lohistamine kaks-line handle beside ükskõik milline item juurde reorder, või vali Määra as Esitusloend Pisipilt -st kolm-dot menüü.",
        "keywords": [
          "Lohistamine ja Drop",
          "Esitusloend Pisipilt"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Sõbrad juurde Co-Halda Collaborative Esitusloend",
    "summary": "Collaborative esitusloendid luba multiple kasutajad juurde lisa muusika videod või anime recommendations juurde sama shared loend.",
    "steps": [
      {
        "title": "Ava Muuda Esitusloend Seaded ja Luba Collaboration",
        "description": "Puudutus pencil ikoon -l sinu esitusloend ja ava Collaborators.",
        "keywords": [
          "Collaborative Esitusloend",
          "Kutsu Sõbrad"
        ]
      },
      {
        "title": "Jaga Collaborator Kutsu Link",
        "description": "Lülita Collaborators Saab Lisa Videod -l ja kopeeri kutsu link juurde saada juurde sõbrad.",
        "keywords": [
          "Kutsu Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Kasutades Vaata hiljem juurde Salvesta Videod jaoks Sinu Järjekord",
    "summary": "Quickly bookmark interesting videod -l Kodu juurde Vaata hiljem so sina tee mitte lose lugu neid kui busy.",
    "steps": [
      {
        "title": "Puudutus Clock Ikoon või Kolm-Dot Menüü",
        "description": "Ava kolm-dot menüü -l ükskõik milline video kaart ja choose Salvesta juurde Vaata hiljem.",
        "keywords": [
          "Vaata hiljem",
          "Salvesta Järjekord"
        ]
      },
      {
        "title": "Tühjenda Watched Videod",
        "description": "Ava Vaata hiljem ja vali Eemalda Watched Videod juurde hoia sinu järjekord tidy.",
        "keywords": [
          "Eemalda Watched",
          "Vaata Järjekord"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Taasesitus Automatically -st Kus Sina Left Off",
    "summary": "KuroTube remembers sinu viimane taasesitus timestamp so videod resume right kus sina left off kui reopened.",
    "steps": [
      {
        "title": "Kontrolli Progress Bar -l Video Thumbnails",
        "description": "Partially watched videod kuva cyan progress bar along bottom edge pisipilt.",
        "keywords": [
          "Resume Taasesitus",
          "Viimane Position"
        ]
      },
      {
        "title": "Puudutus Video juurde Resume Automatically",
        "description": "Reopen video -st Kodu või Ajalugu juurde pick üles immediately -st salvestatud timestamp.",
        "keywords": [
          "Progress Bar",
          "Resume"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Sinu Meeldinud videod Loend ja Filtering -lt Kategooria",
    "summary": "Revisit iga anime MV, OST, või review sina meeldinud -s üks organized teek page.",
    "steps": [
      {
        "title": "Ava Meeldinud videod -s Teek",
        "description": "Puudutus Meeldinud videod -s Sidebar või Navigeerimine Drawer.",
        "keywords": [
          "Meeldinud videod",
          "Teek"
        ]
      },
      {
        "title": "Esita Kõik Sequentially või Shuffle",
        "description": "Puudutus Esita Kõik või Shuffle juurde esita through sinu lemmikud continuously.",
        "keywords": [
          "Esita Kõik",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Downloading Entire Esitusloend Võrguühenduseta jaoks Long Trips",
    "summary": "Salvesta aeg enne flights või rong rides -lt downloading entire esitusloend episoodid -s single puudutus.",
    "steps": [
      {
        "title": "Ava Esitusloend juurde Laadi alla",
        "description": "Ava ükskõik milline esitusloend detail page containing võrguühenduseta-eligible videod.",
        "keywords": [
          "Laadi alla Esitusloend",
          "Travel"
        ]
      },
      {
        "title": "Puudutus Laadi alla -s Esitusloend Päis",
        "description": "Puudutus downward arrow ikoon juures parimad esitusloend ja pick sinu preferred eraldusvõime.",
        "keywords": [
          "Võrguühenduseta Eraldusvõime",
          "Batch Laadi alla"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Võrguühenduseta Allalaadimised juurde Wi-Fi Ainult",
    "summary": "Prevent suur episood allalaadimised -st draining cellular andmed -lt limiting allalaadimised juurde Wi-Fi networks.",
    "steps": [
      {
        "title": "Ava Rakendus Laadi alla Seaded",
        "description": "Mine juurde Profiil > Allalaadimised ja puudutus Gear ikoon -s parimad right.",
        "keywords": [
          "Wi-Fi Ainult",
          "Laadi alla Seaded"
        ]
      },
      {
        "title": "Luba Laadi alla üle Wi-Fi Ainult",
        "description": "Lülitu -l Laadi alla üle Wi-Fi Ainult so queues paus automatically -l cellular andmed.",
        "keywords": [
          "Auto Paus",
          "Salvesta Andmed"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Kasutades Smart Allalaadimised Tailored juurde Sinu Interests",
    "summary": "Smart Allalaadimised automatically saves upcoming episoodid või curated picks samal ajal kui charging -l Wi-Fi.",
    "steps": [
      {
        "title": "Luba Smart Allalaadimised -s Allalaadimised",
        "description": "Ava Allalaadimised > Seaded ja keera -l Smart Allalaadimised.",
        "keywords": [
          "Smart Allalaadimised",
          "Automatic"
        ]
      },
      {
        "title": "Määra Maximum Salvestusruum Cap",
        "description": "Määra salvestusruum cap (such as 2 GB või 5 GB) so sinu seade salvestusruum mitte kunagi fills üles unexpectedly.",
        "keywords": [
          "Salvestusruum Cap",
          "Seade Salvestusruum"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Võrguühenduseta Video Licenses Pärast 30 Päeva",
    "summary": "Võrguühenduseta salvestatud videod require brief internet kontrolli iga 30 päeva juurde kinnita litsents validity.",
    "steps": [
      {
        "title": "Connect juurde Aktiivne Internet Ühendus",
        "description": "Connect sinu telefon juurde Wi-Fi või mobiil andmed jaoks few sekundit ja launch KuroTube.",
        "keywords": [
          "Võrguühenduseta Litsents",
          "30 Päeva"
        ]
      },
      {
        "title": "Ava Allalaadimised jaoks Automatic Renewal",
        "description": "Sinu allalaadimised loend automatically refreshes võrguühenduseta taasesitus certificates jaoks teine 30 päeva.",
        "keywords": [
          "Renew Certificate",
          "Allalaadimised"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Specific Downloaded Videod või Freeing Võrguühenduseta Salvestusruum",
    "summary": "Tasuta üles Android salvestusruum space -lt removing downloaded videod sina on juba finished vaatamine.",
    "steps": [
      {
        "title": "Ava Allalaadimised Page",
        "description": "Mine juurde Profiil > Allalaadimised juurde vaade fail suurus iga salvestatud video.",
        "keywords": [
          "Kustuta Laadi alla",
          "Tasuta Salvestusruum"
        ]
      },
      {
        "title": "Puudutus Kolm Dots ja Choose Eemalda -st Allalaadimised",
        "description": "Sina saab samuti puudutus Kustuta Kõik Allalaadimised -s Laadi alla Seaded juurde tühjenda kõik salvestatud failid juures once.",
        "keywords": [
          "Fail Suurus",
          "Kustuta Kõik"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Standard vs. HD Kvaliteet jaoks Võrguühenduseta Allalaadimised",
    "summary": "Saldo laadi alla fail suurus against saadaval seade salvestusruum enne saving videod võrguühenduseta.",
    "steps": [
      {
        "title": "Ava Laadi alla Kvaliteet Seaded",
        "description": "Mine juurde Allalaadimised > Seaded > Laadi alla Kvaliteet.",
        "keywords": [
          "Laadi alla Kvaliteet",
          "480p vs 720p"
        ]
      },
      {
        "title": "Vali Küsi Iga Aeg või Määra Vaikimisi Kvaliteet",
        "description": "Choose 480p jaoks compact failid (~120 MB per episood) või 720p/1080p jaoks crisp HD taasesitus.",
        "keywords": [
          "Compact Suurus",
          "Küsi Iga Aeg"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Subscribed Kanalid ja Väljalase Bell Teavitused",
    "summary": "Halda anime kanalid sina jälgi ja pick milline ones saada instant bell alerts -l uus uploads.",
    "steps": [
      {
        "title": "Ava Tellimused ja Puudutus Kõik",
        "description": "Ava Tellimused ja puudutus Kõik või Halda juures parimad right sinu kanal row.",
        "keywords": [
          "Tellimused",
          "Bell Teavitus"
        ]
      },
      {
        "title": "Pick Kõik, Personalized, või Pole -l Bell Ikoon",
        "description": "Puudutus bell ikoon beside iga kanal juurde kohanda instant laadi üles teavitused.",
        "keywords": [
          "Kõik Teavitused",
          "Halda Kanalid"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering Tellimused Feed -lt Long Videod, Lühivideod, või Otse",
    "summary": "Kasuta filter chips -l Tellimused juurde focus -l full episoodid ilma mixing -s lühike klipid.",
    "steps": [
      {
        "title": "Ava Tellimused Page",
        "description": "Puudutus Tellimused -s main navigeerimine.",
        "keywords": [
          "Tellimused Filter",
          "Long Videod"
        ]
      },
      {
        "title": "Puudutus Filter Chip Kohal Video Feed",
        "description": "Pick Täna, Jätka Vaatamine, Unwatched, Otse, või Postitused.",
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing Single Video -st Vaata Ajalugu Ilma Clearing Everything",
    "summary": "Eemalda accidentally clicked videod so nemad tee mitte influence sinu Kodu anime recommendations.",
    "steps": [
      {
        "title": "Ava Vaata Ajalugu",
        "description": "Ava Profiil või sidebar ja vali Ajalugu.",
        "keywords": [
          "Eemalda Ajalugu",
          "Single Item"
        ]
      },
      {
        "title": "Puudutus Kolm Dots ja Choose Eemalda -st Vaata Ajalugu",
        "description": " video on immediately eemaldatud -st sinu ajalugu ja excluded -st future recommendations.",
        "keywords": [
          "Puhas Recommendations",
          "Kolm-Dot Menüü"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Vaata Break Reminders",
    "summary": "Protect sinu silmad ajal late-öö anime marathons koos automatic break prompts juures chosen intervals.",
    "steps": [
      {
        "title": "Ava Aeg Watched Seaded -s Profiil",
        "description": "Mine juurde Seaded > Kuva & Rakendus > Remind Me juurde Take Break.",
        "keywords": [
          "Vaata Break",
          "Silm Tervis"
        ]
      },
      {
        "title": "Määra Break Reminder Frequency",
        "description": "Choose iga 30, 60, või 90 minutit. Taasesitus gently pauses juurde näita break reminder.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling Bedtime Reminder",
    "summary": "Määra bedtime alusta ja lõpp times so KuroTube reminds sina juurde wrap üles late-öö viewing.",
    "steps": [
      {
        "title": "Ava Bedtime Reminder Seaded",
        "description": "Mine juurde Seaded > Kuva & Rakendus > Remind Me Kui See On Bedtime.",
        "keywords": [
          "Bedtime Reminder",
          "Maga Ajakava"
        ]
      },
      {
        "title": "Määra Alusta Aeg ja Wait Until Video Finishes",
        "description": "Sisene sinu maga tundi ja luba Wait until video finishes enne displaying reminder.",
        "keywords": [
          "Wait Until Lõpeta",
          "Bedtime Tundi"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding Single Video juurde Multiple Esitusloendid juures Once",
    "summary": "Assign üks video juurde Lemmik Muusika ja Animatsioon References simultaneously -st single dialog.",
    "steps": [
      {
        "title": "Ava Salvesta juurde Esitusloend Dialog",
        "description": "Puudutus Salvesta allpool mängija või -s video kaart menüü.",
        "keywords": [
          "Multi-Esitusloend",
          "Checkboxes"
        ]
      },
      {
        "title": "Kontrolli Kõik Target Esitusloendid",
        "description": "Vali checkboxes beside iga esitusloend sina tahan, then sulge modal.",
        "keywords": [
          "Vali Esitusloendid",
          "Quick Salvesta"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching jaoks Specific Video Inside Long Vaata Ajalugu",
    "summary": "Leia videod sina watched weeks ago ilma manually scrolling through hundreds entries.",
    "steps": [
      {
        "title": "Ava Ajalugu ja Puudutus Otsing Ajalugu Bar",
        "description": "Mine juurde Ajalugu ja puudutus Otsing vaata ajalugu juures parimad.",
        "keywords": [
          "Otsing Ajalugu",
          "Kuupäev Filter"
        ]
      },
      {
        "title": "Tüüp Anime Pealkiri või Looja Keywords",
        "description": " loend filtrid dynamically juurde näita matching past videod.",
        "keywords": [
          "Ajalugu Keywords",
          "Leia Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Avalik Esitusloendid juurde Communities ja Social Media",
    "summary": "Jaga sinu curated loend parim anime opening themes koos sõbrad via single puhas esitusloend link.",
    "steps": [
      {
        "title": "Määra Esitusloend Privaatsus juurde Avalik või Unlisted",
        "description": "Ava sinu esitusloend ja kinnita see on mitte määra juurde Privaatne so teised saab vaade see.",
        "keywords": [
          "Jaga Esitusloend",
          "Avalik"
        ]
      },
      {
        "title": "Puudutus Jaga -s Esitusloend Päis",
        "description": "Puudutus Jaga ikoon ja kopeeri link või saada directly juurde messaging apps.",
        "keywords": [
          "Kopeeri Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Saving Teine Looja’s Esitusloend juurde Sinu Teek",
    "summary": "Jälgi curated esitusloendid -st muu kanalid so uus episoodid appear automatically -s sinu Teek.",
    "steps": [
      {
        "title": "Ava Esitusloend -l Looja’s Kanal",
        "description": "Vali Esitusloendid tab -l ükskõik milline kanal page ja ava esitusloend sina tahan.",
        "keywords": [
          "Salvesta External Esitusloend",
          "Teek"
        ]
      },
      {
        "title": "Puudutus Lisa (+) Salvesta juurde Teek",
        "description": "Puudutus Salvesta Esitusloend so see remains accessible -s sinu Teek menüü.",
        "keywords": [
          "Teek",
          "Auto Uuendus"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Võrguühenduseta Allalaadimised Stuck juures 0% või Paused",
    "summary": "Kui laadi alla queues stall despite aktiivne ühendus, värskenda järjekord ja kontrolli seade salvestusruum ja Wi-Fi seaded.",
    "steps": [
      {
        "title": "Kontrolli Wi-Fi Ainult Seaded ja Tasuta Salvestusruum",
        "description": "Tee sure Wi-Fi Ainult on mitte blocking cellular allalaadimised ja kinnita juures vähemalt 500 MB tasuta space.",
        "keywords": [
          "Stalled Järjekord",
          "Laadi alla 0%"
        ]
      },
      {
        "title": "Paus ja Resume Laadi alla Järjekord",
        "description": "Puudutus stalled item -s Allalaadimised, vali Paus then Resume, või eemalda ja re-laadi alla.",
        "keywords": [
          "Paus ja Resume",
          "Re-laadi alla"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Kasutades Aeg Watched Kaart juurde Lugu Viewing Tegevus",
    "summary": "Vaade igapäevane ja iganädalane total vaata kestus metrics directly -st sinu Profiil menüü.",
    "steps": [
      {
        "title": "Ava Aeg Watched -s Profiil Tab",
        "description": "Ava Profiil tab ja vali Aeg Watched.",
        "keywords": [
          "Aeg Watched",
          "Igapäevane Stats"
        ]
      },
      {
        "title": "Review Viimane 7 Päeva Chart",
        "description": "Kontrolli sinu igapäevane average vaata minutit ja adjust break reminders -st sama ekraan.",
        "keywords": [
          "Iganädalane Chart",
          "Aeg Kontroll"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Kohalik Allalaadimised Quickly Samal ajal kui Completely Võrguühenduseta",
    "summary": "Kasuta quick shortcuts juurde reach sinu Allalaadimised page isegi kui sinu seade on zero võrk connectivity.",
    "steps": [
      {
        "title": "Ava KuroTube Samal ajal kui Võrguühenduseta",
        "description": "Kui ühendus katkes, rakendus shows Võrguühenduseta banner koos direct shortcut nupp juurde Allalaadimised.",
        "keywords": [
          "Airplane Mode",
          "Võrguühenduseta Shortcut"
        ]
      },
      {
        "title": "Puudutus Ava Allalaadimised",
        "description": "Pick ükskõik milline salvestatud video juurde esita immediately koos HD kvaliteet ja kohalik subtiitrid.",
        "keywords": [
          "Esita Võrguühenduseta",
          "Kohalik Subtiitrid"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Kuidas juurde Luba Kaks-Step Kinnitamine (2FA) koos OTP",
    "summary": "Kaks-step kinnitamine protects sinu KuroTube konto -st unauthorized ligipääs -lt requiring OTP kood whenever signing -s -st uus seade.",
    "prerequisites": " authenticator rakendus (Google Authenticator / Microsoft Authenticator) või aktiivne mobiil telefon number.",
    "notes": "Pood sinu emergency Varukoopia Codes -s turvaline place -s case sina ever lose ligipääs juurde sinu seade.",
    "steps": [
      {
        "title": "Ava Privaatsus & Turvalisus Menüü",
        "description": "Mine juurde Seaded > Konto Turvalisus > Kaks-Step Kinnitamine.",
        "keywords": [
          "Seaded",
          "Konto Turvalisus",
          "2-Step Kinnitamine"
        ]
      },
      {
        "title": "Link Sinu Authenticator Rakendus",
        "description": "Scan secret QR kood või sisene seadista võti sisse sinu authenticator rakendus.",
        "keywords": [
          "Secret QR Kood",
          "Google Authenticator"
        ]
      },
      {
        "title": "Kinnita Sinu Esimene 6-Digit Kood",
        "description": "Sisene 6-digit kood displayed -s sinu authenticator rakendus juurde kinnita konto protection activation.",
        "keywords": [
          "6-Digit OTP",
          "Kinnita Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Vaata Ajalugu, Otsing Ajalugu, ja Esitusloend Privaatsus",
    "summary": "KuroTube gives sina valmis kontroll üle sinu browsing ajalugu andmed juurde hoia sinu personal anime vaata tegevus privaatne.",
    "notes": "Clearing sinu vaata ajalugu resets personalized video recommendations -l sinu Kodu feed.",
    "steps": [
      {
        "title": "Ava Ajalugu Seaded",
        "description": "Ava Vaata Ajalugu -st sinu profiil, then puudutus Options nupp -s parimad-right corner.",
        "keywords": [
          "Vaata Ajalugu",
          "Options"
        ]
      },
      {
        "title": "Paus või Tühjenda Ajalugu",
        "description": "Vali Paus Vaata Ajalugu juurde vaata ilma salvestamine entries, või Tühjenda Kõik Ajalugu juurde wipe sinu viewing log.",
        "keywords": [
          "Paus Ajalugu",
          "Tühjenda Kõik Ajalugu"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Seade Load (Kaamera, Mikrofon, ja Salvestusruum)",
    "summary": "KuroTube adheres juurde Vähemalt Privilege principle, requesting ainult load strictly kohustuslik jaoks specific kasutaja funktsioonid.",
    "notes": "Sina saab revoke valikuline load anytime ilma affecting core anime video taasesitus -s KuroTube.",
    "steps": [
      {
        "title": "Ava Rakendus Load Seaded",
        "description": "Mine juurde Seaded > Rakendus Load inside KuroTube, või ava Android Süsteem Seaded > Apps > KuroTube > Load.",
        "keywords": [
          "Rakendus Load",
          "Süsteem Seaded"
        ]
      },
      {
        "title": "Halda Kaamera ja Mikrofon Ligipääs",
        "description": "Kaamera ja Mikrofon load on ainult needed kui salvestamine uploads -s Looja Stuudio, taking profiil foto, või kasutades Hääl Otsing.",
        "keywords": [
          "Kaamera Luba",
          "Mikrofon Luba",
          "Looja Stuudio"
        ]
      },
      {
        "title": "Halda Media ja Salvestusruum Ligipääs",
        "description": "Salvestusruum ligipääs on kasutatud solely jaoks saving võrguühenduseta allalaadimised ja exporting kasutaja-requested captures.",
        "keywords": [
          "Salvestusruum Luba",
          "Võrguühenduseta Allalaadimised"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring ja Ending Aktiivne Sisselogimine Sessions -l Muu Seadmed",
    "summary": "Inspect iga telefon, tablet, või brauser currently signed -s juurde sinu konto ja revoke unfamiliar seadmed immediately.",
    "steps": [
      {
        "title": "Ava Aktiivne Sessions Loend -s Seaded",
        "description": "Mine juurde Seaded > Konto & Turvalisus ja kerimine juurde Seadmed & Aktiivne Sessions panel.",
        "keywords": [
          "Aktiivne Sessions",
          "Unfamiliar Seade"
        ]
      },
      {
        "title": "Puudutus Logi välja -l Ükskõik milline Unrecognized Seade",
        "description": "Puudutus Logout/Eemalda ikoon järgmine juurde ükskõik milline suspicious seade, then uuendus sinu konto parool right away.",
        "keywords": [
          "Lõpp Sessioon",
          "Muutus Parool"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Kasutades 2FA Varukoopia Codes Kui Sina Lose Sinu Telefon",
    "summary": "Logi sisse juurde sinu konto isegi kui sinu authenticator seade on lost või broken -lt entering single-kasuta 8-digit varukoopia recovery kood.",
    "steps": [
      {
        "title": "Vali Proovi Teine Way -l OTP Ekraan",
        "description": "Kui prompted jaoks 6-digit 2FA kood, puudutus Kasuta Emergency Varukoopia Kood link.",
        "keywords": [
          "Varukoopia Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Sisene Üks Sinu Salvestatud Varukoopia Codes",
        "description": "Sisene unused varukoopia kood, then generate fresh määra inside Turvalisus Seaded immediately.",
        "keywords": [
          "Emergency Kood",
          "Generate Uus Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning -l Incognito Mode Samal ajal kui Vaatamine",
    "summary": "Browse ja vaata videod ilma leaving traces -s sinu vaata ajalugu, otsing ajalugu, või recommendation profiil.",
    "steps": [
      {
        "title": "Ava Konto Menüü või Profiil Tab",
        "description": "Puudutus sinu profiil avatar ja vali Keera -l Incognito Mode.",
        "keywords": [
          "Incognito Mode",
          "Privaatne Browsing"
        ]
      },
      {
        "title": "Keera Off Incognito Mode Kui Tehtud",
        "description": " incognito hat ikoon stays nähtav -s parimad bar samal ajal kui aktiivne. Puudutus see anytime juurde lõpp privaatne sessioon.",
        "keywords": [
          "Ei Ajalugu Trace",
          "Privaatne Sessioon"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Setting Privaatsus jaoks Tellimused, Meeldinud videod, ja Salvestatud Esitusloendid",
    "summary": "Peida sinu subscribed kanalid ja lemmik esitusloendid so ainult sina saab vaade neid.",
    "steps": [
      {
        "title": "Ava Privaatsus & Andmed -s Seaded",
        "description": "Mine juurde Seaded > Privaatsus & Andmed ja leia Avalik Visibility toggles.",
        "keywords": [
          "Subscription Privaatsus",
          "Privaatne Esitusloendid"
        ]
      },
      {
        "title": "Luba Hoia Minu Lists Privaatne Toggles",
        "description": "Lülita -l Hoia kõik minu tellimused privaatne, Hoia meeldinud videod privaatne, ja Hoia salvestatud esitusloendid privaatne.",
        "keywords": [
          "Privaatsus Toggles",
          "Peida Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Piiratud Mode jaoks Perekond Viewing",
    "summary": "Filter välja mature themes, intense violence, ja sensitive kommentaarid kui sharing sinu seade koos kids või perekond.",
    "steps": [
      {
        "title": "Mine juurde Seaded > Privaatsus & Andmed",
        "description": "Ava Seaded ja vaata jaoks Piiratud Mode option.",
        "keywords": [
          "Piiratud Mode",
          "Perekond Turvaline"
        ]
      },
      {
        "title": "Keera -l Piiratud Mode ja Lukk koos PIN",
        "description": "Keera -l Piiratud Mode lülitu. Sina saab samuti lukk see setting -l seade so see ei saa olema casually keelatud.",
        "keywords": [
          "Sisu Filter",
          "PIN Lukk"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Mikrofon Luba Exclusively jaoks Hääl Otsing",
    "summary": "KuroTube activates mikrofon ainult kui sina vajuta Hääl Otsing mic nupp ja mitte kunagi records heli -s taust.",
    "steps": [
      {
        "title": "Grant Mikrofon Luba Kui Prompted",
        "description": " esimene aeg sina puudutus mic ikoon -s otsinguriba, choose \"Samal ajal kui kasutades rakendus\" -l Android luba prompt.",
        "keywords": [
          "Mikrofon Luba",
          "Hääl Otsing"
        ]
      },
      {
        "title": "Review või Revoke Luba Anytime",
        "description": "Kui previously keelatud, puudutus Ava Rakendus Seaded -s prompt või mine through Seaded > Privaatsus.",
        "keywords": [
          "Revoke Luba",
          "Android Luba"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Kasutades Android Foto Picker Ilma Broad Salvestusruum Load",
    "summary": "Kui picking profiil avatars või screenshot attachments, KuroTube uses Android's built--s Foto Picker so rakendus ainult accesses pilt sina vali.",
    "steps": [
      {
        "title": "Puudutus Pilt Laadi üles -s Profiil või Abikeskus",
        "description": "Puudutus sinu profiil avatar samal ajal kui editing või screenshot laadi üles box -s tugi ticket.",
        "keywords": [
          "Foto Picker",
          "Media Privaatsus"
        ]
      },
      {
        "title": "Vali Pilt -st Android Süsteem Picker",
        "description": "Ainult chosen foto on shared koos rakendus ilma granting ligipääs juurde sinu entire gallery.",
        "keywords": [
          "Vähemalt Privilege",
          "Gallery Turvalisus"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Sign--s Alerts -st Teadmata Locations või Seadmed",
    "summary": "Emergency sammud juurde take right away kui sina receive turvalisus alert teave sign--s -st seade sina don't recognize.",
    "steps": [
      {
        "title": "Klõps Mitte Me -s Turvalisus Alert E-post",
        "description": "Ava KuroMeeskond Turvalisus alert e-post ja puudutus Secure Minu Konto.",
        "keywords": [
          "Suspicious Sisselogimine",
          "Secure Konto"
        ]
      },
      {
        "title": "Revoke Kõik Sessions, Muutus Parool, ja Kinnita 2FA",
        "description": "Määra uus parool, lõpp kõik aktiivne seade sessions -s Seaded, ja review sinu authenticator seadista.",
        "keywords": [
          "Revoke Sessions",
          "Kinnita 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Kanal Impersonation või Looja Identity Theft",
    "summary": "Teata fake kontod pretending juurde kasuta sinu kanal nimi, avatar, ja uploads juurde mislead vaatajad.",
    "steps": [
      {
        "title": "Ava Impersonator Kanal ja Puudutus Kolm Dots",
        "description": "Navigate juurde impersonator's kanal profiil ja choose Teata Kasutaja.",
        "keywords": [
          "Impersonation",
          "Fake Konto"
        ]
      },
      {
        "title": "Choose Impersonation ja Include Original Kanal URL",
        "description": "Include sinu official kanal URL so moderators saab kinnita ownership ja act against fake konto.",
        "keywords": [
          "Kinnita Ownership",
          "Impersonation Teata"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal jaoks Privaatsus Violations või Doxxing",
    "summary": "Kui someone's video exposes sinu sensitive personal üksikasjad ilma nõusolek (kodu aadress, telefon number, või nägu), fail privaatsus removal taotlus.",
    "steps": [
      {
        "title": "Note Video URL ja Rikkumine Timestamps",
        "description": "Kopeeri video link ja exact timestamp range kus sinu privaatne teave appears.",
        "keywords": [
          "Anti-Doxxing",
          "Privaatsus Rikkumine"
        ]
      },
      {
        "title": "Saada Privaatsus Complaint via Abikeskus",
        "description": "Vali Turvalisus & Privaatsus -s Contact Us form ja specify milline segments peab olema blurred või eemaldatud.",
        "keywords": [
          "Eemalda Personal Teave",
          "Privaatsus Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Official Emails -st KuroMeeskond Turvalisus",
    "summary": "Kinnita see parool lähtesta sõnumid või konto notices truly originate -st KuroTube's official domain enne clicking ükskõik milline link.",
    "steps": [
      {
        "title": "Kontrolli Full Sender Aadress ja SPF/DKIM Kinnitamine",
        "description": "Official KuroTube emails on alati sent -st kinnitatud domains ja saab mitte kunagi küsi jaoks sinu parool.",
        "keywords": [
          "E-post Authenticity",
          "Official Domain"
        ]
      },
      {
        "title": "Kontrolli -s-Rakendus Turvalisus Keskus Kui Unsure",
        "description": "Avoid clicking suspicious lingid; ava Seaded directly inside rakendus juurde kinnita konto status.",
        "keywords": [
          "Anti-Phishing",
          "Konto Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Valikuline Regional Asukoht Eelistused",
    "summary": "Asukoht luba on strictly valikuline ja ainult kasutatud kui sina luba regional trend discovery ja localized makse methods.",
    "steps": [
      {
        "title": "Review Asukoht Taotlus -s Luba Seaded",
        "description": "Mine juurde Seaded > Privaatsus & Andmed > Rakendus Load ja inspect Asukoht status.",
        "keywords": [
          "Asukoht Luba",
          "Regional Trends"
        ]
      },
      {
        "title": "Vali Sisu Piirkond Manually Ilma GPS",
        "description": "Sina saab alati vali sinu sisu piirkond manually -s Seaded ilma granting seade GPS ligipääs.",
        "keywords": [
          "Manual Piirkond",
          "Ei GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Kohalik Seade Salvestusruum (LocalStorage & IndexedDB)",
    "summary": "Õpi mis andmed on stored locally -l sinu seade ja kuidas juurde tühjenda see anytime jaoks valmis privaatsus.",
    "steps": [
      {
        "title": "Understand Mis Andmed On Stored Locally",
        "description": "Kohalik salvestusruum holds teema eelistused, taasesitus resume timestamps, ja profiil caches so rakendus opens fast võrguühenduseta.",
        "keywords": [
          "IndexedDB",
          "Kohalik Andmed"
        ]
      },
      {
        "title": "Tühjenda Kohalik Browsing Andmed -s Seaded",
        "description": "Ava Seaded > Salvestusruum & Andmed ja choose Tühjenda Kohalik Andmed juurde lähtesta WebView/brauser sessioon salvestusruum.",
        "keywords": [
          "Tühjenda Andmed",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Kids koos Parental Controls",
    "summary": "Combine Piiratud Mode, ajalugu paus, ja PIN locks juurde hoia kid-friendly anime viewing turvaline.",
    "steps": [
      {
        "title": "Luba Piiratud Mode ja Seade Lukk",
        "description": "Mine juurde Seaded > Privaatsus & Andmed, luba Piiratud Mode, ja lukk see koos seade kinnitamine.",
        "keywords": [
          "Parental Kontroll",
          "Kid Friendly"
        ]
      },
      {
        "title": "Keela Autoplay ja Määra Igapäevane Ekraan Limits",
        "description": "Keera off Autoplay ja määra Break Reminder iga 30 minutit juurde halda igapäevane ekraan aeg.",
        "keywords": [
          "Ekraan Aeg",
          "Igapäevane Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Based -l Vaata Ajalugu",
    "summary": "Seadista sinu privaatsus seaded so promotional recommendations mitte kunagi rely -l sinu personal otsing või vaata ajalugu.",
    "steps": [
      {
        "title": "Ava Seaded > Privaatsus & Andmed",
        "description": "Kerimine juurde Personalization & Analüütika section -l Privaatsus & Andmed page.",
        "keywords": [
          "Ad Personalization",
          "Andmed Privaatsus"
        ]
      },
      {
        "title": "Keera Off Promotional Personalization",
        "description": "Lülita lülitu Off juurde receive ainult generic promotions koos zero interest tracking.",
        "keywords": [
          "Keela Tracking",
          "Privaatsus"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Ohutus External Lingid -s Looja Video Descriptions",
    "summary": "KuroTube shows interstitial hoiatus ekraan whenever sina puudutus potentially risky external lingid -s descriptions või kommentaarid.",
    "steps": [
      {
        "title": "Inspect Target Domain -l Link Confirmation Ekraan",
        "description": "Kui tapping external URL, kontrolli full destination domain shown -s KuroTube's redirect prompt.",
        "keywords": [
          "External Link",
          "Hoiatus Dialog"
        ]
      },
      {
        "title": "Tühista Kui Domain Looks Unfamiliar või Mimics Official Sites",
        "description": "Puudutus Naase juurde KuroTube kui destination uses lookalike spelling või suspicious domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Konto Turvalisus Tegevus Logs jaoks Viimane 30 Päeva",
    "summary": "Audit parool changes, e-post link uuendused, ja sensitive sign--s sündmused üle past kuu.",
    "steps": [
      {
        "title": "Mine juurde Seaded > Konto & Turvalisus",
        "description": "Ava Hiljutised Turvalisus Tegevus all Konto & Turvalisus tab.",
        "keywords": [
          "Turvalisus Log",
          "Konto Audit"
        ]
      },
      {
        "title": "Kontrolli Timestamp, Seade Tüüp, ja Action",
        "description": "Kinnita see iga logged turvalisus sündmus matches sinu own actions.",
        "keywords": [
          "Turvalisus Sündmused",
          "Sisselogimine Ajalugu"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting Official Autoriõigus Removal Notice (DMCA Takedown)",
    "summary": "Rights holders saab saada formal takedown notice kui nende original video töö oli re-uploaded -s full ilma authorization.",
    "steps": [
      {
        "title": "Prepare Proof Original Ownership",
        "description": "Record sinu original video URL, infringing re-laadi üles URL, ja supporting autoriõigus documentation.",
        "keywords": [
          "DMCA Takedown",
          "Autoriõigus"
        ]
      },
      {
        "title": "Saada Autoriõigus Infringement Form",
        "description": "Kasuta Teata -l video > Infringes Minu Rights > Autoriõigus Probleem so meie juriidiline meeskond saab review see.",
        "keywords": [
          "Juriidiline Meeskond",
          "Re-laadi üles"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Looja Kontod Against Hijacking",
    "summary": "Jälgi see täpsem turvalisus checklist jaoks kanalid koos suur subscriber bases ja aktiivne KuroCoin balances.",
    "steps": [
      {
        "title": "Require Rakendus-Based 2FA Instead SMS",
        "description": "Authenticator apps on far rohkem resilient against SIM-swapping attacks than SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator Rakendus"
        ]
      },
      {
        "title": "Kasuta Separate Dedicated E-post jaoks Stuudio Management",
        "description": "Mitte kunagi loend sinu primary sign--s e-post as sinu avalik äri inquiry e-post -l sinu kanal page.",
        "keywords": [
          "Äri E-post",
          "Looja Turvalisus"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Otsing Ajalugu Automatically ja Manually",
    "summary": "Eemalda past keyword suggestions sina typed sisse KuroTube otsinguriba.",
    "steps": [
      {
        "title": "Puudutus Otsinguriba juurde Vaade Hiljutised Queries",
        "description": "Puudutus Otsing box juures parimad ekraan ja long-vajuta ükskõik milline hiljutised keyword juurde eemalda see individually.",
        "keywords": [
          "Otsing Ajalugu",
          "Eemalda Keyword"
        ]
      },
      {
        "title": "Tühjenda Kõik Otsing Ajalugu -s Seaded",
        "description": "Mine juurde Seaded > Privaatsus & Andmed ja puudutus Tühjenda Otsing Ajalugu juurde wipe entire log instantly.",
        "keywords": [
          "Tühjenda Otsing",
          "Otsing Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Andmed Encryption ja Ühendus Turvalisus -s KuroTube",
    "summary": "Kõik authentication traffic, KuroCoin transactions, ja tugi sõnumid on encrypted kasutades modern TLS protocols.",
    "steps": [
      {
        "title": "Encrypted Sisselogimine & Makse Sessions",
        "description": "Parool credentials on mitte kunagi stored -s plain tekst ja kõik token exchanges occur üle encrypted kanalid.",
        "keywords": [
          "TLS Encryption",
          "Parool Hashing"
        ]
      },
      {
        "title": "Hoia Sinu Rakendus Versioon Üles juurde Kuupäev",
        "description": "Hoia KuroTube uuendatud juurde receive viimased turvalisus certificate renewals ja süsteem patches.",
        "keywords": [
          "Turvalisus Patch",
          "Viimased Versioon"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android Rakendus Teavitused ja Süsteem Alert Kanalid",
    "summary": "Seadista Postitus_Teavitused -l Android 13+ so sina ainult receive teavitus kanalid see matter juurde sina.",
    "steps": [
      {
        "title": "Ava Android Teavitus Seaded jaoks KuroTube",
        "description": "Ava Seade Seaded > Apps > KuroTube > Teavitused.",
        "keywords": [
          "Android Teavitused",
          "Teavitus Kanalid"
        ]
      },
      {
        "title": "Keera Off Unneeded Kanalid",
        "description": "Lülita kanalid such as Subscription Uploads, Kommentaar Replies, või Turvalisus Alerts independently.",
        "keywords": [
          "Teavitus Kategooriad",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Tehniline Turvalisus Vulnerabilities (Responsible Disclosure)",
    "summary": "Turvalisus researchers või kasutajad kes discover privaatsus gap või turvalisus bug saab teata see responsibly juurde KuroMeeskond.",
    "steps": [
      {
        "title": "Dokument Reproduction Sammud Safely",
        "description": "Record tehniline findings ilma accessing või altering muu kasutajad' andmed või running aggressive laadi tests.",
        "keywords": [
          "Bug Bounty",
          "Turvalisus Vulnerability"
        ]
      },
      {
        "title": "Saada Teata All Turvalisus & Privaatsus",
        "description": "Saada full üksikasjad via Abikeskus > Contact Us so meie turvalisus meeskond saab investigate promptly.",
        "keywords": [
          "Turvalisus Meeskond",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips jaoks Finding Anime Titles, OSTs, ja Loojad Koos Specific Keywords",
    "summary": "Kasuta KuroTube’s smart otsinguriba juurde locate videod -lt laul pealkiri, character nimi, hääl actor, või looja kanal.",
    "steps": [
      {
        "title": "Puudutus Magnifying Glass -s Parimad Päis",
        "description": "Sisene anime pealkiri või looja nimi -s KuroTube Otsinguriba ja pick -st instant suggestions.",
        "keywords": [
          "Otsing KuroTube",
          "Keywords"
        ]
      },
      {
        "title": "Kasuta Quotes jaoks Exact Phrase Matching",
        "description": "Wrap phrases -s double quotes (e.g., \"Opening 60FPS\") juurde leia exact word sequences.",
        "keywords": [
          "Exact Phrase",
          "Otsing Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Kasutades Hääl Otsing -s English ja Indonesian",
    "summary": "Leia lemmik anime videod hands-tasuta -lt speaking titles through built--s Android kõne recognition.",
    "prerequisites": "Mikrofon luba granted ja Google kõne recognition lubatud.",
    "steps": [
      {
        "title": "Puudutus Mikrofon Ikoon Beside Otsinguriba",
        "description": "Puudutus mikrofon ikoon juurde launch Tako’s listening indicator.",
        "keywords": [
          "Hääl Otsing",
          "Mikrofon Ikoon"
        ]
      },
      {
        "title": "Räägi Sinu Keywords Clearly",
        "description": "Ütle anime pealkiri või looja nimi aloud. Otse transcription populates otsing tulemused automatically.",
        "keywords": [
          "Hääl Transcription",
          "Real-Aeg"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Otsing Tulemused -lt Kategooria, Kestus, ja 60FPS Kvaliteet",
    "summary": "Narrow otsing tulemused juurde full-length videod, Lühivideod klipid, või kinnitatud 60FPS ja 4K uploads.",
    "steps": [
      {
        "title": "Ava Filter Panel -l Otsing Tulemused",
        "description": "Pärast running otsing, puudutus Filter allpool otsinguriba.",
        "keywords": [
          "Otsing Filtrid",
          "60FPS"
        ]
      },
      {
        "title": "Rakenda Combined Criteria",
        "description": "Choose laadi üles kuupäev (See Nädal/See Kuu), tüüp (Video/Kanal/Esitusloend), ja HD/60FPS märgid.",
        "keywords": [
          "Laadi üles Kuupäev",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Kanalid Directly Koos @handle Otsing",
    "summary": "Typing @ followed -lt looja handle surfaces nende official kanal kaart right juures parimad.",
    "steps": [
      {
        "title": "Alusta Sinu Otsing Koos @",
        "description": "Tüüp jaoks example @kuroteam või @looja_nimi sisse otsinguriba.",
        "keywords": [
          "@handle Otsing",
          "Official Kanal"
        ]
      },
      {
        "title": "Puudutus Kanal Kaart juures Parimad",
        "description": " matching kanal kaart koos subscriber count ja Subscribe nupp appears esimene.",
        "keywords": [
          "Kanal Kaart",
          "Parimad Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Sisu -lt Kogukond Trending #Hashtags",
    "summary": "Puudutus sinine hashtags kohal titles või inside descriptions juurde browse curated feeds matching anime topics.",
    "steps": [
      {
        "title": "Puudutus Hashtag -l Vaata või Otsing Pages",
        "description": "Puudutus tags meeldib #AnimeMV, #Sakuga, või #KuroShorts beneath video mängija.",
        "keywords": [
          "#Silt",
          "Hashtag"
        ]
      },
      {
        "title": "Explore Curated Hashtag Page",
        "description": " hashtag page showcases enim populaarsed ja newest uploads kasutades see silt.",
        "keywords": [
          "Silt Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako Interactive Maskott -s Rakendus Menus",
    "summary": "Tako cute chibi sinine octopus on KuroTube’s official maskott featuring 12 animated expressions ja sound effects.",
    "steps": [
      {
        "title": "Puudutus Tako -s Päis või Navigeerimine Drawer",
        "description": "Puudutus Tako juures parimad bar või inside maskott stage -s Navigeerimine Drawer.",
        "keywords": [
          "Tako Maskott",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions ja Playful Sound Effects",
        "description": "Iga puudutus cycles through animated reaktsioonid meeldib Õnnelik, Winking, Armastus, ja Excited.",
        "keywords": [
          "Tako Animatsioon",
          "Maskott SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Maskoti animatsioons juurde Salvesta Battery",
    "summary": "Kui sina prefer static interface ilma maskott motion -s menus, keera Tako animations off -s üks puudutus.",
    "steps": [
      {
        "title": "Ava Seaded > Kuva & Rakendus",
        "description": "Ava Seaded ja mine juurde Kuva & Rakendus.",
        "keywords": [
          "Maskoti animatsioon",
          "Salvesta Battery"
        ]
      },
      {
        "title": "Lülita Maskoti animatsioons",
        "description": "Lülitu Maskoti animatsioons -l või off anytime according juurde sinu visual preference.",
        "keywords": [
          "Animatsioon Lülita",
          "Kuva Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Kasutades Kodu Kategooria Chips juurde Lülitu Topics Quickly",
    "summary": " kategooria bar juures parimad Kodu lets sina filter sinu feed sisse Anime MV, Mängimine, Muusika Covers, või Vlogs instantly.",
    "steps": [
      {
        "title": "Kerimine Kategooria Bar juures Parimad Kodu",
        "description": "-l Kodu, swipe horizontally üle chips meeldib Kõik, Anime MV, Mängimine, Muusika Covers, ja Tutorials.",
        "keywords": [
          "Kategooria Chips",
          "Kodu Feed"
        ]
      },
      {
        "title": "Puudutus Sinu Desired Kategooria",
        "description": " video feed uuendused right away; puudutus Kõik juurde naase juurde sinu blended Kodu feed.",
        "keywords": [
          "Kodu Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Videod Koos Mitte Interested",
    "summary": "Ütle Kodu recommendations kui sina dislike suggested topic so future suggestions become sharper.",
    "steps": [
      {
        "title": "Puudutus Kolm Dots -l Kodu Video Kaart",
        "description": "Ava kolm-dot menüü -l ükskõik milline video kaart sina tahan juurde eemalda -st Kodu.",
        "keywords": [
          "Mitte Interested",
          "Kodu Feed"
        ]
      },
      {
        "title": "Choose Mitte Interested ja Valikuline Reason",
        "description": " video disappears immediately ja sina saab provide tagasiside meeldib Juba watched või Mitte minu interest.",
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Recommendations -st Specific Kanal",
    "summary": "Kui unfollowed kanal keeps appearing -s sinu suggestions, vaigista its recommendations easily.",
    "steps": [
      {
        "title": "Ava Kolm Dots -l Ükskõik milline Video -st See Kanal",
        "description": "Puudutus kolm-dot ikoon -l kaart -s Kodu või Üles Järgmine.",
        "keywords": [
          "Tee Mitte Recommend",
          "Vaigista Kanal"
        ]
      },
      {
        "title": "Vali Don’t Recommend Kanal",
        "description": "Videod -st see kanal peata appearing -s Kodu suggestions unless sina otsing jaoks neid.",
        "keywords": [
          "Puhas Feed",
          "Eelistused"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Kuidas KuroTube Kodu Recommendations Töö ja Kuidas juurde Lähtesta Neid",
    "summary": "Õpi mis signals shape sinu Kodu feed ja kuidas juurde lähtesta sinu recommendation profiil -st scratch.",
    "steps": [
      {
        "title": "Understand Võti Recommendation Signals",
        "description": "Suggestions reflect vaata ajalugu, subscribed kanalid, vaata completion rate, ja meeldinud videod.",
        "keywords": [
          "Kodu Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Lähtesta Recommendations -lt Clearing Ajalugu",
        "description": "Ava Seaded > Privaatsus & Andmed ja tühjenda Vaata & Otsing Ajalugu juurde alusta fresh.",
        "keywords": [
          "Lähtesta Algorithm",
          "Värskenda Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling ja Customizing OLED Tume Teema (#00040C)",
    "summary": "KuroTube funktsioonid deep OLED tume teema koos cyan accents (#2596olema) jaoks comfortable öö viewing ja AMOLED võim savings.",
    "steps": [
      {
        "title": "Ava Teema -s Kuva Seaded",
        "description": "Mine juurde Seaded > Kuva & Rakendus > Rakendus Teema.",
        "keywords": [
          "OLED Tume Teema",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Tume, Hele, või Jälgi Süsteem",
        "description": "Vali Tume Mode jaoks ultra-deep #00040C OLED contrast -l compatible screens.",
        "keywords": [
          "Tume Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Kasutades KuroTube Koos Android TalkBack Ekraan Reader",
    "summary": "Kõik navigeerimine items, action ikoonid, ja video cards include descriptive labels jaoks Android ekraan-reader kasutajad.",
    "steps": [
      {
        "title": "Luba TalkBack -s Android Accessibility Seaded",
        "description": "Keera -l Android’s ekraan reader -s sinu seade süsteem accessibility seaded.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Left või Right juurde Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, kanal names, ja mängija kontroll functions.",
        "keywords": [
          "Ekraan Reader",
          "Spoken Navigeerimine"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Süsteem & -s-Rakendus Font Scale jaoks Easier Reading",
    "summary": "KuroTube respects süsteem font scaling ja provides dedicated caption sizing jaoks effortless readability.",
    "steps": [
      {
        "title": "Adjust Font Suurus -s Seade Kuva Seaded",
        "description": "Ava Android Seaded > Kuva > Font Suurus & Style juurde scale UI tekst.",
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Mängija Subtiitrid Independently",
        "description": "Inside mängija, puudutus Gear > Subtiitrid > Font Suurus juurde resize subtiitrid separately.",
        "keywords": [
          "Subtiiter Suurus",
          "Suur Tekst"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Playing Kaver Songs & Anime OSTs Koos Muusika Mode",
    "summary": "Muusika & Kaver videod carry note märk ja tugi continuous esitusloend ja taust listening.",
    "steps": [
      {
        "title": "Vali Muusika / Kaver & Remiks -l Kodu",
        "description": "Puudutus Kaver & Remiks chip juures parimad Kodu või otsing jaoks sinu lemmik anisong.",
        "keywords": [
          "Muusika Mode",
          "Kaver & Remiks"
        ]
      },
      {
        "title": "Luba Taust Esita või Kordus",
        "description": "Järjekord muusika videod sequentially või keera -l taust heli juurde kuula samal ajal kui kasutades muu apps.",
        "keywords": [
          "Anisong",
          "Muusika Esitusloend"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Uus Anime Releases via Esiletõstetud & Trending",
    "summary": "Hoia üles koos fresh sakuga cuts, iganädalane parimad AMVs, ja trending discussions üle kogukond.",
    "steps": [
      {
        "title": "Kontrolli Esiletõstetud videod juures Parimad Kodu",
        "description": "Ava Kodu juurde browse Esiletõstetud videod curated -lt visual kvaliteet ja rising kaasatus.",
        "keywords": [
          "Esiletõstetud videod",
          "Trending Anime"
        ]
      },
      {
        "title": "Explore Kategooria Trends",
        "description": "Kasuta kategooria chips juurde kontrolli trending picks üle Muusika, Mängimine, ja Anime MV.",
        "keywords": [
          "Trending Charts",
          "Explore"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Kasutades Adaptive Navigeerimine Layouts -l Tablets ja Foldables",
    "summary": "-l wide screens, tablets, ja foldables, KuroTube automatically adapts bottom navigeerimine sisse side Navigeerimine Rail.",
    "steps": [
      {
        "title": "Pööra Tablet või Unfold Sinu Foldable Seade",
        "description": "Once ekraan width crosses tablet breakpoint, primary navigeerimine moves cleanly juurde left edge.",
        "keywords": [
          "Tablet Paigutus",
          "Foldable"
        ]
      },
      {
        "title": "Collapse või Expand Sidebar juurde Fit",
        "description": "Puudutus parimad-left menüü ikoon juurde expand sidebar labels või compact neid juurde ikoonid.",
        "keywords": [
          "Compact Sidebar",
          "Suur Ekraan"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Sisu Keel ja Regional Recommendation Eelistused",
    "summary": "Adjust sinu sisu piirkond kui sina tahan trending feeds tailored juurde Indonesia, Japan, või Global loojad.",
    "steps": [
      {
        "title": "Ava Seaded > Kuva & Rakendus",
        "description": "Kerimine juurde Asukoht & Sisu Keel inside Kuva & Rakendus seaded.",
        "keywords": [
          "Sisu Piirkond",
          "Japanese Loojad"
        ]
      },
      {
        "title": "Vali Sinu Preferred Trending Piirkond",
        "description": "Pick Indonesia, Japan, või Global so sinu Kodu feed reflects sinu chosen piirkond.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Kasutades Fast Otsing Suggestions ja Populaarsed Keywords",
    "summary": "As sina tüüp lihtsalt word või kaks, autocomplete suggests matching anime sari ja trending topics.",
    "steps": [
      {
        "title": "Alusta Typing -s KuroTube Otsinguriba",
        "description": "Tüüp esimene few letters anime pealkiri enne hitting Otsing.",
        "keywords": [
          "Otsing Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Puudutus Suggestion või Kasuta Refine Arrow",
        "description": "Puudutus ükskõik milline suggestion juurde otsing right away, või puudutus arrow ikoon juurde refine see further.",
        "keywords": [
          "Refine Query",
          "Fast Otsing"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Otsing Suggestions Based -l Past Ajalugu",
    "summary": "Hoia sinu otsinguriba puhas -l shared screens -lt pausing past keyword ajalugu salvestusruum.",
    "steps": [
      {
        "title": "Mine juurde Seaded > Privaatsus & Andmed",
        "description": "Ava Privaatsus & Andmed ja kerimine juurde Otsing Ajalugu seaded.",
        "keywords": [
          "Paus Otsing Ajalugu",
          "Puhas Otsinguriba"
        ]
      },
      {
        "title": "Luba Paus Otsing Ajalugu",
        "description": "Keera -l Paus Otsing Ajalugu so future queries on mitte stored as suggestions.",
        "keywords": [
          "Otsing Privaatsus",
          "Paus"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Tasuta Focus Mode -l Vaata Page",
    "summary": "Peida side recommendations ja kommentaarid temporarily samal ajal kui immersing yourself -s dramatic episoodid.",
    "steps": [
      {
        "title": "Vali Theater Mode või Täisekraan -s Mängija",
        "description": "Puudutus Theater Mode juurde spotlight wide video viewport.",
        "keywords": [
          "Focus Mode",
          "Distraction-Tasuta"
        ]
      },
      {
        "title": "Lülita Off Danmaku Temporarily Kui Needed",
        "description": "Puudutus Danmaku lülita juurde tühjenda floating tekst ajal võti emotional scenes.",
        "keywords": [
          "Peida Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Kinnitatud Märgid ja Muusika Labels -l Video Cards",
    "summary": "Õpi mis kinnitatud checkmarks, muusika-note märgid, ja 60FPS/Otse tags tähendab üle video cards.",
    "steps": [
      {
        "title": "Identify Sinine Checkmarks ja Muusika Note Märgid",
        "description": " sinine checkmark marks official kinnitatud kanal, samal ajal kui muusika note marks official kunstnik releases.",
        "keywords": [
          "Kinnitatud Märk",
          "Muusika Silt"
        ]
      },
      {
        "title": "Kontrolli Eraldusvõime ja Kestus Märgid -l Thumbnails",
        "description": " bottom-right pisipilt corner shows total kestus, või punane Otse kui voogedastus otse.",
        "keywords": [
          "Otse Märk",
          "Video Kestus"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Kasutades Long-Vajuta Quick Actions -l Video Cards",
    "summary": "Salvesta juurde Vaata hiljem või kopeeri lingid faster -lt pressing ja holding ükskõik milline video kaart -l Kodu.",
    "steps": [
      {
        "title": "Vajuta ja Hoia Ükskõik milline Video Kaart jaoks 1 Sekund",
        "description": "-l Kodu või otsing feeds, vajuta ja hoia pealkiri või pisipilt.",
        "keywords": [
          "Long Vajuta",
          "Context Menüü"
        ]
      },
      {
        "title": "Choose Quick Action -st Menüü",
        "description": "Pick Salvesta juurde Vaata hiljem, Lisa juurde Järjekord, Salvesta juurde Esitusloend, või Jaga.",
        "keywords": [
          "Quick Actions",
          "Järjekord"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Otsing Tulemused või Autocomplete Predictions",
    "summary": "Abi hoia otsing puhas -lt reporting misleading või poliitika-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Long-Vajuta Problematic Otsing Suggestion",
        "description": "Inside autocomplete suggestions, vajuta ja hoia inappropriate prediction row.",
        "keywords": [
          "Teata Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Vali Teata Otsing Prediction",
        "description": "Pick teata reason ja saada so meie otsing kvaliteet meeskond saab review ja filter see.",
        "keywords": [
          "Otsing Kvaliteet",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, või Slow Taasesitus",
    "summary": "Stuttering või buffering on tavaliselt caused -lt fluctuating võrk bandwidth, accumulated rakendus vahemälu, või video eraldusvõime see exceeds sinu ühendus kiirus.",
    "notes": "Kui buffering persists üle kõik videod, kontrolli whether sinu seade Battery Saver mode on throttling GPU performance.",
    "steps": [
      {
        "title": "Kontrolli Võrk Signal Stability",
        "description": "Ensure sinu Wi-Fi või 4G/5G signal on steady. Sina saab testi -lt opening teine page juurde kinnita aktiivne andmed availability.",
        "keywords": [
          "Võrk Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporarily Lower Video Eraldusvõime",
        "description": "Puudutus Gear ikoon -l mängija ja step alla eraldusvõime -st 1080p 60FPS juurde 720p või 480p juurde lighten andmed laadimine.",
        "keywords": [
          "Gear Ikoon",
          "720p Eraldusvõime",
          "480p Eraldusvõime"
        ]
      },
      {
        "title": "Laadi uuesti Mängija Sessioon",
        "description": "Pull alla -l ekraan juurde värskenda page, või sulge mängija ja reopen video.",
        "keywords": [
          "Värskenda Page",
          "Laadi uuesti"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Puuduv Sound või Välja--Sünkrooni Heli ja Video",
    "summary": "Silent taasesitus või heli lagging few sekundit behind character lip-sünkrooni saab olema resolved koos few quick heli calibration sammud.",
    "notes": "KuroTube's opening sequence uses high-definition stereo heli directly integrated koos sinu seade heli hardware.",
    "steps": [
      {
        "title": "Kontrolli Physical Media Helitugevus Tase",
        "description": "Vajuta sinu phone's physical Helitugevus Üles nupp. Ensure media slider on kohal 50% ja mitte muted või silenced -lt Tee Mitte Disturb.",
        "keywords": [
          "Helitugevus Üles",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": "Kontrolli Bluetooth Heli Seade Ühendus",
        "description": "Kui kasutades wireless earbuds või speakers, tee sure low-latency codec (AAC/aptX) on lubatud juurde minimize Bluetooth heli lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync Video Mängija",
        "description": "Rewind 5 sekundit -lt double-tapping left side ekraan juurde re-align heli ja video decoders.",
        "keywords": [
          "Rewind 5 Sekundit",
          "Heli Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Kuidas juurde Tühjenda Rakendus Vahemälu ja Uuendus Sinu KuroTube Versioon",
    "summary": "Periodically clearing temporary vahemälu failid keeps KuroTube lightweight, snappy, ja tasuta interface glitches.",
    "notes": "Clearing vahemälu mitte kunagi deletes sinu konto või Vaata hiljem järjekord.",
    "steps": [
      {
        "title": "Ava KuroTube Seaded",
        "description": "Ava Seaded -st rakendus navigeerimine sidebar.",
        "keywords": [
          "Seaded",
          "Rakendus Vahemälu"
        ]
      },
      {
        "title": "Vali Tühjenda Vahemälu Option",
        "description": "Kerimine juurde Salvestusruum & Andmed ja puudutus Tühjenda Rakendus Vahemälu. Temporary failid ja thumbnails on eemaldatud ilma deleting sinu võrguühenduseta allalaadimised.",
        "keywords": [
          "Tühjenda Vahemälu",
          "Salvestusruum & Andmed",
          "Temporary Failid"
        ]
      },
      {
        "title": "Kontrolli jaoks Viimased Versioon Uuendused",
        "description": "All Teave KuroTube, puudutus Kontrolli jaoks Uuendused juurde kinnita sina on running viimased bug fixes ja 60FPS stability improvements.",
        "keywords": [
          "Teave KuroTube",
          "Kontrolli Uuendused",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Must Video Ekraan Samal ajal kui Heli Keeps Playing",
    "summary": " must pilt koos working heli on typically caused -lt hardware video decoder initialization hiccup või PiP aken transition.",
    "steps": [
      {
        "title": "Lülitu Eraldusvõime Üks Step juurde Lähtesta Decoder",
        "description": "Puudutus Gear Ikoon > Video Kvaliteet, vali erinev eraldusvõime (e.g., 1080p juurde 720p), then lülitu tagasi.",
        "keywords": [
          "Must Ekraan",
          "Decoder Lähtesta"
        ]
      },
      {
        "title": "Uuendus Android Süsteem WebView ja Restart Rakendus",
        "description": "Ensure Android Süsteem WebView on üles juurde kuupäev, then swipe KuroTube closed -st Hiljutised Apps ja relaunch.",
        "keywords": [
          "Süsteem WebView",
          "Restart Rakendus"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected Rakendus Crashes (Force Sulge)",
    "summary": "Prevent sudden crashes -lt freeing üles taust RAM ja clearing corrupted WebView vahemälu failid.",
    "steps": [
      {
        "title": "Sulge Heavy Taust Apps",
        "description": "Lahku adequate tasuta RAM ja juures vähemalt 1 GB tasuta internal salvestusruum enne playing 4K 60FPS streams.",
        "keywords": [
          "Force Sulge",
          "Seade RAM"
        ]
      },
      {
        "title": "Tühjenda Rakendus Vahemälu -s Android Seaded",
        "description": "Mine juurde Seade Seaded > Apps > KuroTube > Salvestusruum > Tühjenda Vahemälu (avoid Tühjenda Andmed kui sina on võrguühenduseta allalaadimised).",
        "keywords": [
          "Android Tühjenda Vahemälu",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Täisekraan Mitte Rotating Automatically juurde Landscape",
    "summary": "Kui pressing täisekraan või tilting sinu telefon fails juurde lülitu orientation, kontrolli sinu Android süsteem rotation lukk.",
    "steps": [
      {
        "title": "Kontrolli Auto-Pööra Lülita -s Android Quick Seaded",
        "description": "Swipe alla sinu status bar ja kinnita see Auto-Pööra on turned -l.",
        "keywords": [
          "Auto-Pööra",
          "Täisekraan"
        ]
      },
      {
        "title": "Puudutus Täisekraan Kaader Ikoon Manually",
        "description": "Puudutus corner-brackets täisekraan ikoon -s bottom-right mängija corner juurde force landscape ilma relying -l gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Physical Telefon Helitugevus Nupud koos KuroTube Mängija Slider",
    "summary": "KuroTube integrates hardware AudioManager sündmused so pressing sinu phone's side helitugevus keys stays -s sünkrooni koos -s-mängija helitugevus bar.",
    "steps": [
      {
        "title": "Ensure Helitugevus Keys Kontroll Media Voog",
        "description": "Inside KuroTube mängija, Helitugevus Üles/Alla keys automatically kontroll Android media heli voog.",
        "keywords": [
          "Physical Helitugevus",
          "Media Voog"
        ]
      },
      {
        "title": "Kontrolli Tee Mitte Disturb või Turvaline Helitugevus Limits",
        "description": "Kui helitugevus stops increasing past 70%, kontrolli jaoks Android's Turvaline Headphone Helitugevus Limit hoiatus prompt.",
        "keywords": [
          "Helitugevus Limit",
          "Sünkrooni"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled või Slow Rakendus Opening Intro Animatsioon",
    "summary": " KuropeningH/KuropeningV launch intro adapts automatically juurde ekraan orientation koos 7.5-sekund ohutus timeout.",
    "steps": [
      {
        "title": "Wait jaoks Automatic Transition juurde Kodu",
        "description": "Kui CPU laadi on high juures startup, rakendus automatically skips past intro pärast few sekundit sisse Kodu.",
        "keywords": [
          "Rakendus Intro",
          "Kodu Transition"
        ]
      },
      {
        "title": "Hoia Seade Orientation Steady jaoks Esimene 3 Sekundit",
        "description": "Avoid rotating sinu seade repeatedly ajal opening animatsioon so native mängija teeb mitte laadi uuesti asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Uploads Stuck juures Certain Percentage",
    "summary": "Resume suur video uploads interrupted -lt võrk switches või seade maga mode.",
    "steps": [
      {
        "title": "Temporarily Hoia Ekraan -l / Unrestrict Battery Samal ajal kui Uploading",
        "description": "Hoia ekraan aktiivne või exempt KuroTube -st taust battery throttling kui uploading failid üle 1 GB.",
        "keywords": [
          "Laadi üles Stuck",
          "Battery"
        ]
      },
      {
        "title": "Resume -st Looja Stuudio Drafts",
        "description": "Re-vali sama video fail -s Stuudio; uploads automatically resume -st viimane lõpetatud chunk kui supported.",
        "keywords": [
          "Resume Laadi üles",
          "Stuudio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails ja Kanal Avatars Failing juurde Laadi -l Kodu",
    "summary": "Fix hall placeholder boxes või broken pilt ikoonid -lt checking DNS filtrid ja refreshing pilt vahemälu.",
    "steps": [
      {
        "title": "Kontrolli Whether Privaatne DNS või Ad-Blockers Blokeeri Assets",
        "description": "Aggressive DNS rules saab blokeeri external pilt CDNs. Proovi temporarily switching off kohandatud Privaatne DNS.",
        "keywords": [
          "Puuduv Thumbnails",
          "Privaatne DNS"
        ]
      },
      {
        "title": "Pull Alla Kodu Ekraan juurde Laadi uuesti",
        "description": "Pull juurde värskenda või tühjenda pilt vahemälu all Seaded > Salvestusruum & Andmed.",
        "keywords": [
          "Pull juurde Värskenda",
          "Pilt Vahemälu"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain Samal ajal kui Vaatamine 60FPS Anime",
    "summary": "60FPS ja 4K decoding demand higher GPU throughput; jälgi need tips juurde preserve battery ajal long viewing sessions.",
    "steps": [
      {
        "title": "Kasuta 720p või Standard 1080p Allpool 25% Battery",
        "description": "Stepping alla -st 4K juurde 1080p või 720p cuts hardware video decoding võim usage substantially.",
        "keywords": [
          "Salvesta Battery",
          "60FPS"
        ]
      },
      {
        "title": "Kasuta OLED Tume Teema ja Moderate Brightness",
        "description": " #00040C tume teema turns off must OLED pixels ja keeps sinu telefon running cooler.",
        "keywords": [
          "OLED Kuva",
          "Seade Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Telefon Overheating Ajal Otse Streams või 4K Taasesitus",
    "summary": "Prevent thermal throttling ja kaader drops caused -lt seade heat buildup ajal extended viewing sessions.",
    "steps": [
      {
        "title": "Eemalda Thick Cases ja Avoid Fast Charging Samal ajal kui Vaatamine",
        "description": "Fast charging simultaneously koos 60FPS voogedastus dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Keera Off Ambient Mode ja Step Alla juurde 720p60",
        "description": "Anna sinu telefon 5-minut cooldown või reduce GPU workload -lt disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Laadi",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Heli Delay -l TWS Earbuds ja Headphones",
    "summary": "Kui heli lags fraction sekund behind video -l wireless headphones, luba low-latency mode -l sinu heli gear.",
    "steps": [
      {
        "title": "Keera -l Mäng / Low Latency Mode -s Sinu Earbuds Rakendus",
        "description": "Enim modern TWS earbuds include Mäng Mode see drops Bluetooth latency -st ~250ms juurde all 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Mäng Mode"
        ]
      },
      {
        "title": "Lülitu Heli Codec -s Android Seaded Kui Needed",
        "description": "Kasuta AAC või aptX Adaptive codecs kus supported ja reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Kuva Fit jaoks Notches, Punch-Holes & Edge-juurde-Edge Screens",
    "summary": "KuroTube fully supports Android Edge-juurde-Edge insets so status bars ja navigeerimine gestures mitte kunagi obscure interactive controls.",
    "steps": [
      {
        "title": "Kasuta Native 16:9 Fit Kui Kaamera Cutout Covers Subtiitrid",
        "description": "Pinch inward ajal täisekraan taasesitus juurde naase video inside turvaline margins away -st front kaamera cutout.",
        "keywords": [
          "Kaamera Cutout",
          "Edge-juurde-Edge"
        ]
      },
      {
        "title": "Kontrolli Android Täisekraan Rakendus Cutout Setting",
        "description": "All Android Seaded > Kuva > Kaamera Cutout / Täisekraan Apps, ensure KuroTube on määra juurde Auto.",
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Kasutades KuroTube -s Split-Ekraan ja Multi-Aken Mode",
    "summary": "Vaata anime -s parimad half sinu ekraan samal ajal kui taking notes või replying juurde sõnumid -s bottom half -l Android.",
    "steps": [
      {
        "title": "Ava Hiljutised Apps ja Puudutus KuroTube Rakendus Ikoon",
        "description": "Puudutus KuroTube ikoon kohal its preview kaart -s Android Hiljutised Apps switcher.",
        "keywords": [
          "Split Ekraan",
          "Multi-Aken"
        ]
      },
      {
        "title": "Choose Split Ekraan ja Pick Sekund Rakendus",
        "description": "KuroTube's responsive UI automatically adapts juurde narrow container dimensions.",
        "keywords": [
          "Responsive Paigutus",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtual Klaviatuur Covering Kommentaar või Danmaku Input Fields",
    "summary": "Kui -l-ekraan klaviatuur obscures kommentaar input box samal ajal kui typing, adjust kerimine focus või lülitu orientation temporarily.",
    "steps": [
      {
        "title": "Kerimine Kommentaar Drawer Üles Slightly Enne Typing",
        "description": "Puudutus kommentaar box so viewport scrolls input cleanly kohal soft klaviatuur.",
        "keywords": [
          "Soft Klaviatuur",
          "Kommentaar Box"
        ]
      },
      {
        "title": "Kasuta Portrait Mode jaoks Long Kommentaarid",
        "description": "Hoia telefon vertically kui composing longer replies jaoks maximum reading space kohal klaviatuur.",
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Mängija Viga Sõnumid või Unsupported Vorming Warnings",
    "summary": "Resolve taasesitus vead caused -lt expired media voog tokens või sudden ühendus drops.",
    "steps": [
      {
        "title": "Puudutus Proovi uuesti -l Mängija Viga Overlay",
        "description": "Puudutus Laadi uuesti -s keskus mängija juurde taotlus fresh, kehtiv voog URL.",
        "keywords": [
          "Mängija Viga",
          "Laadi uuesti"
        ]
      },
      {
        "title": "Kontrolli Sinu Android Süsteem Kuupäev & Aeg",
        "description": " välja--sünkrooni seade clock saab cause HTTPS voogedastus certificate checks juurde fail.",
        "keywords": [
          "Automatic Aeg",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Teavitused jaoks Uus Uploads",
    "summary": "Ensure Android battery optimization on mitte putting KuroTube's taust teavitus listener juurde maga.",
    "steps": [
      {
        "title": "Määra KuroTube Battery Usage juurde Unrestricted",
        "description": "Ava Seade Seaded > Apps > KuroTube > Battery ja vali Unrestricted.",
        "keywords": [
          "Delayed Teavitused",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Luba Taust Andmed Usage",
        "description": "Kinnita süsteem Andmed Saver on mitte blocking taust võrk andmed jaoks KuroTube.",
        "keywords": [
          "Taust Andmed",
          "Push Teavitus"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, ja Privaatne DNS Compatibility Samal ajal kui Voogedastus",
    "summary": "Distant VPN tunnels saab bottleneck 60FPS voogedastus throughput või trigger extra turvalisus challenges.",
    "steps": [
      {
        "title": "Paus VPN Temporarily Ajal Heavy Buffering",
        "description": "Connect directly through sinu kohalik ISP juurde reach nearest low-latency CDN edge server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Kasuta Split Tunneling Kui VPN On Kohustuslik",
        "description": "Bypass KuroTube -s sinu VPN app's Split Tunneling loend so video streams jookse juures full kiirus.",
        "keywords": [
          "Split Tunneling",
          "Full Kiirus"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches või UI Stutter -l Older GPUs",
    "summary": "Optimize scrolling ja animatsioon smoothness -l budget või older Android hardware.",
    "steps": [
      {
        "title": "Keera Off Maskoti animatsioons ja Reduce Motion",
        "description": "Ava Seaded > Välimus & Rakendus ja keela Tako Maskoti animatsioons / Reduce Motion juurde ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Uuendus Android Süsteem WebView -st Esita Pood",
        "description": "Updating WebView installs viimased Chromium hardware acceleration fixes.",
        "keywords": [
          "Uuendus WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering Rakendus Kui Blank Ekraan Appears -l Navigeerimine",
    "summary": "Kasuta built--s Laadi uuesti nupp või Viga Boundary recovery whenever page module fails juurde laadi.",
    "steps": [
      {
        "title": "Puudutus Laadi uuesti -l Recovery Overlay",
        "description": "Iga vaade on protected -lt ErrorBoundary offering Proovi uuesti ja Tagasi avalehele recovery actions.",
        "keywords": [
          "Blank Ekraan",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Sulge Rakendus -st Hiljutised Apps ja Relaunch",
        "description": "Closing ja reopening spawns fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Hiljutised Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimum Android OS Requirements ja Seade Specifications",
    "summary": "Kontrolli see sinu telefon või tablet meets baseline requirements jaoks smooth 60FPS taasesitus, Hääl Otsing, ja KuroShorts.",
    "steps": [
      {
        "title": "Kinnita Minimum Android Versioon (Android 7.0 / API 24)",
        "description": "KuroTube supports Android 7.0 Nougat ja newer, koos peak performance -l Android 10 through Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM ja Tasuta Salvestusruum",
        "description": "Juures vähemalt 3 GB RAM ja 500 MB tasuta salvestusruum on soovitatud jaoks caching ja võrguühenduseta allalaadimised.",
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Uploads -s Abikeskus",
    "summary": "Kui screenshot fails juurde attach -l Contact Us form, kinnita pilt vorming ja 5 MB fail suurus limit.",
    "steps": [
      {
        "title": "Kasuta PNG, JPG, või WebP Pilt Formats",
        "description": "Avoid selecting RAW kaamera failid või PDFs -s Abikeskus screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Resize või Crop Pildid Larger Than 5 MB",
        "description": "Standard telefon screenshots on typically 300 KB–2 MB; crop juurde relevant area kui oversized.",
        "keywords": [
          "Compress Pilt",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Kasutades Android Tagasi Nupp juurde Dismiss Modals ja Drawers",
    "summary": "Pressing Android Tagasi nupp või edge gesture cleanly exits täisekraan mode, closes ava drawers, või navigates tagasi avalehele.",
    "steps": [
      {
        "title": "Vajuta Tagasi Once juurde Välju Täisekraan Video",
        "description": "Samal ajal kui vaatamine -s landscape täisekraan, tagasi gesture exits smoothly tagasi juurde standard vaata page.",
        "keywords": [
          "Tagasi Nupp",
          "Gesture Navigeerimine"
        ]
      },
      {
        "title": "Vajuta Tagasi juurde Naase juurde Eelmine Page",
        "description": "-s-rakendus HashRouter navigeerimine ajalugu integrates seamlessly koos Android's süsteem Tagasi handling.",
        "keywords": [
          "HashRouter",
          "Tagasi Navigeerimine"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Valmis Diagnostic Teave Kui Contacting Tugi",
    "summary": "Abi KuroMeeskond engineers resolve bugs faster -lt including sinu rakendus versioon, seade model, ja reproduction sammud.",
    "steps": [
      {
        "title": "Kontrolli Rakendus Versioon -s Seaded > Teave",
        "description": "Note KuroTube build number (e.g., v1.1.8+Stable.202611292200) ja sinu Android telefon model.",
        "keywords": [
          "Diagnostic Teave",
          "Rakendus Versioon"
        ]
      },
      {
        "title": "Saada Üksikasjad -s Contact Us Form",
        "description": "Describe sammud leading üles juurde viga, exact viga tekst shown, ja attach screenshot kui saadaval.",
        "keywords": [
          "Contact Us",
          "Bug Teata"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Kohalik Salvestusruum Database (IndexedDB)",
    "summary": "Kui kohalik vaata ajalugu või külaline sessioon andmed fails juurde salvesta due juurde salvestusruum corruption, safely re-initialize kohalik database.",
    "steps": [
      {
        "title": "Sünkrooni või Note Oluline Items Esimene",
        "description": "Kui signed -s juurde konto, sinu synced andmed remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Kohalik Lähtesta"
        ]
      },
      {
        "title": "Jookse Vahemälu & Kohalik Sessioon Cleanup -s Seaded",
        "description": "Mine juurde Seaded > Salvestusruum & Andmed, choose Lähtesta Kohalik Vahemälu, ja relaunch rakendus.",
        "keywords": [
          "Lähtesta Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Kuidas juurde Saa Started ja Navigate KuroTube Kodu Page",
    "summary": " quick juhend juurde kasutades navigeerimine bar, instant otsing, ja Lühivideod, Tellimused, ja Teek tabs.",
    "steps": [
      {
        "title": "Vali Sisu Zone -l Kodu",
        "description": "Kasuta kategooria tabs such as Anime, Donghua, Muusika, või Mängimine juures parimad Kodu juurde filter feed -s real aeg.",
        "keywords": [
          "kodu",
          "navigeerimine",
          "getting started",
          "zones"
        ]
      },
      {
        "title": "Kasuta \"?\" Klaviatuur Shortcut",
        "description": "Vajuta küsimus mark (?) võti juures ükskõik milline aeg juurde vaata kõiki mängija ja navigeerimine shortcuts.",
        "keywords": [
          "shortcut",
          "klaviatuur",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube as Kodu Ekraan Rakendus (PWA)",
    "summary": "Install KuroTube juurde sinu Android või desktop kodu ekraan jaoks täisekraan kogemus ja võrguühenduseta allalaadimised ligipääs.",
    "steps": [
      {
        "title": "Mine juurde Seaded -> Abi & Poliitika -> Teave KuroTube",
        "description": "Puudutus Install KuroTube Rakendus nupp või kasuta Install ikoon -s sinu brauser aadress bar.",
        "keywords": [
          "pwa",
          "install",
          "rakendus",
          "võrguühenduseta"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Kanal Tellimused ja Viimased Feed Filtrid",
    "summary": "Organize sinu lemmik kanalid, sort viimased üleslaadimised, ja impordi/ekspordi OPML subscription lists.",
    "steps": [
      {
        "title": "Ava Tellimused Menüü",
        "description": "Puudutus Tellimused ikoon -s navigeerimine juurde vaade newest releases exclusively -st kanalid sina jälgi.",
        "keywords": [
          "tellimused",
          "subscribe",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Mine juurde Seaded -> Täpsem -> Salvestusruum & Andmed juurde ekspordi või impordi OPML subscription lists.",
        "keywords": [
          "opml",
          "ekspordi",
          "impordi",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Subscribing juurde Avalik Kanal RSS 2.0 ja Atom 1.0 Feeds",
    "summary": "Iga looja kanal provides official RSS/Atom feed link see automatically excludes privaatne ja Vault videod.",
    "steps": [
      {
        "title": "Kopeeri RSS Link -st Kanal Profiil",
        "description": "Ava looja kanal page ja vali RSS / Atom Feed option juurde kopeeri see sisse external feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Vaata Aeg Statistics Charts (Igapäevane, Iganädalane, Igakuine)",
    "summary": "Lugu total minutit watched, igapäevane averages, ja kategooria breakdowns via Seaded -> Aeg Management.",
    "steps": [
      {
        "title": "Choose Päev, Nädal, või Kuu Range",
        "description": "Mine juurde Seaded -> 2) Aeg Management ja puudutus Päev, Nädal, või Kuu -l Statistics Chart kaart.",
        "keywords": [
          "vaata aeg",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Reminders, Break Alerts, ja Igapäevane Lühivideod Limits",
    "summary": "Määra bedtime reminder ajakava (HH:MM), periodic break reminders, ja igapäevane Lühivideod feed limit koos ava lukk PIN.",
    "steps": [
      {
        "title": "Seadista Bedtime Tundi ja Break Interval",
        "description": "Lülita -l Bedtime Reminder ja choose alusta/lõpp times. Kui Lühivideod limit on reached, ava lukk see koos sinu Parental Kontroll PIN kui lubatud.",
        "keywords": [
          "bedtime",
          "break",
          "lühivideod limit",
          "kinnita"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Vahel Seade Master Lülita, Tee Mitte Disturb (DND), ja Konto Turvalisus",
    "summary": " Master Lülita manages seade OS teavitus luba, samal ajal kui Konto Turvalisus Alerts remain aktiivne isegi kui DND on -l.",
    "steps": [
      {
        "title": "Ava Seaded -> 3) Teavitused",
        "description": "Puudutus parimad row juurde halda OS load. Kasuta DND juurde silence regular teavitused ilma blocking critical konto turvalisus alerts.",
        "keywords": [
          "teavitused",
          "dnd",
          "turvalisus",
          "load"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Ajakava järgi Digests ja Quiet Tundi",
    "summary": "Bundle igapäevane või iganädalane kanal alerts sisse üks smart digest ja luba automatic Quiet Tundi.",
    "steps": [
      {
        "title": "Luba Ajakava järgi Digest & Kanal Rules",
        "description": "Mine juurde Seaded -> Teavitused -> Ajakava järgi Digest või seadista Quiet Tundi -s Täpsem Seaded -> Teavitused.",
        "keywords": [
          "digest",
          "kokkuvõte",
          "quiet tundi"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Kes Saab Kommentaar, Reply, ja Saada Otsesõnums",
    "summary": "Restrict interactions juurde Everyone või Followed Kasutajad Ainult independently through Sõnum Seaded.",
    "steps": [
      {
        "title": "Ava Anti-Harassment Controls Submenu",
        "description": "Mine juurde Seaded -> 4) Sõnum Seaded -> Anti-Harassment Alerts ja seadista iga interaction rühm independently.",
        "keywords": [
          "anti-harassment",
          "kommentaarid",
          "dm",
          "blokeeri"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Blokeeritud Keywords ja Konto Blocklists",
    "summary": "Filter rämps phrases automatically, lisa kohandatud blokeeritud words, või otsing ja unblock kontod -st sinu blocklist.",
    "steps": [
      {
        "title": "Halda Keywords & Blocklist",
        "description": "-s Sõnum Seaded, ava Halda Vaikimisi Blocklist Keywords juurde muuda filtrid või Blocklist Management juurde unblock kontod.",
        "keywords": [
          "keywords",
          "rämps",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Mängija, AAA High Contrast, ja AMOLED Mode",
    "summary": "Kohanda High Contrast themes, font scaling üles juurde 150%, 56px puute targets, ja reduced motion.",
    "steps": [
      {
        "title": "Luba Accessibility Mängija & Teema Stuudio",
        "description": "Mine juurde Seaded -> 11) Accessibility või Täpsem Seaded -> Kuva & Teema juurde kohanda contrast, font scale, ja motion mode.",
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
    "title": "Kasutades Heli Kirjeldus (AD), SDH Subtiitrid, ja Sign Keel Overlays",
    "summary": " mängija supports taust heli ducking kui AD on aktiivne, caption scaling, ja sign keel overlay aken.",
    "steps": [
      {
        "title": "Seadista Accessibility Lugu Eelistused",
        "description": "Mine juurde Seaded -> Täpsem -> Subtiitrid & Accessibility Tracks juurde prioritize SDH, Heli Kirjeldus, ja caption font suurus.",
        "keywords": [
          "heli kirjeldus",
          "sdh",
          "sign keel",
          "subtiitrid"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Video Frames, Video Loops, ja Pilt Watermarks",
    "summary": "Capture PNG/WebP frames või üles juurde 5-sekund video loops koos valikuline watermarks ja quick jaga tugi.",
    "steps": [
      {
        "title": "Seadista Watermarks & Quick Jaga",
        "description": "-s Seaded -> 5) Muu Seaded, choose sinu Pilt Watermark position (Off, Keskus, Bottom Right) enne capturing frames -s mängija.",
        "keywords": [
          "watermark",
          "capture",
          "screenshot",
          "klipp"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Notes, X-Ray Cards, ja Aeg Capsules",
    "summary": "Bookmark võti video moments koos personal notes, browse character trivia via X-Ray, või ajakava Aeg Capsule.",
    "steps": [
      {
        "title": "Ava Notes või X-Ray Tab -l Vaata Page",
        "description": "Samal ajal kui vaatamine video, kasuta X-Ray & Notes panel juurde salvesta timestamps või inspect episood trivia.",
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
    "title": "Learning Japanese & Anime Tingimused koos Study Mode",
    "summary": "Kuva dual bilingual subtiitrid, repeat segments koos -B looping, ja salvesta uus vocabulary juurde sinu study deck.",
    "steps": [
      {
        "title": "Ava Study Mode Page (/study)",
        "description": "Choose subtitled video ja luba dual subtiiter kuva ja sentence looping.",
        "keywords": [
          "study",
          "learning",
          "dual subtiitrid",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Sari Väljalase Schedules ja Joining Ring Communities",
    "summary": "Vaade iganädalane episood väljalase calendar ja discuss viimased episood theories koos fan Circles.",
    "steps": [
      {
        "title": "Ava Väljalase Calendar & Circles Pages",
        "description": "Kasuta Väljalase Calendar menüü juurde luba anime/sari uuendus reminders ja Circles page jaoks discussion rooms.",
        "keywords": [
          "calendar",
          "sari",
          "ring",
          "kogukond"
        ]
      }
    ]
  }
};

export const etCatalogs = {
  "costumeThemeLabels": {
    "all": "Kõik Themes",
    "classic": "Classic & Iconic",
    "sports": "Sports Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Muusika & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Loom",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-valge sailor cap koos joyful meri-breeze expression ja kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive roosa ribbon koos blushing idol gaze ja blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor koos pixel-optic stare ja cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal festival mask koos mischievous grin ja lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted jaoks Ookean Sovereigns koos regal serene silmad."
    },
    "kuro_director": {
      "name": "Kuro Stuudio Director",
      "description": "Stuudio beret, clapperboard prop, ja sharp creative director focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, ja bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret koos glowing täht glasses ja magical wand."
    },
    "hero_red_scarf": {
      "name": "Õiglus Scarf Striker",
      "description": "Bold crimson scarf billowing koos fiery õiglus silmad."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, ja soccer ball valmis jaoks kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, ja outstretched ball salvesta."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee silmad koos whistle blown ja kollane/punane kaart valmis."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin koos court headband ja spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath crisp päike visor samal ajal kui swinging tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton focus koos sweatdrop ja feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Kodu Jookse Slugger",
      "description": "Cheeky slugger wink koos batting cap ja wooden kodu-jookse bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior silmad, band-aid grit, padded headgear & punane boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts focus, valge-punane hachimaki, ja championship kuldne medal."
    },
    "swimmer_splash": {
      "name": "Ookean Butterfly Swimmer",
      "description": "Cheerful splash silmad behind tinted uju goggles ja uju cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, ja energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet koos tinted visor ja checkered victory märgista!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-tagasi shades, tropical lei collar, ja bright surfboard."
    },
    "skater_street": {
      "name": "Tänav Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, ja tänav skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp single-silm aim koos quiver collar ja wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined nägu lifting heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze koos crisp fencing foil ja victory stance."
    },
    "master_chef": {
      "name": "Viis-Täht Master Chef",
      "description": "Õnnelik rosy smile all tall valge chef toque samal ajal kui whisking üles soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, ja magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Wide starry silmad inside gleaming space helmet holding laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring smile koos pea-mirror reflector, stethoscope, ja care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare all kollane rescue helmet koos vesi hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol silmad behind cool aviators, peaked cap, ja whistle."
    },
    "pilot_sky": {
      "name": "Taevas Captain Aviator",
      "description": "Dashing aviator goggles -l flight cap koos golden wing märk ja compass."
    },
    "scholar_grad": {
      "name": "Parimad Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, ja stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic silmad, velvet beret, ja colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin koos welding goggles, ohutus helmet, ja wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kaamera Reporter",
      "description": "Alert kaamera-flash smile koos vajuta cap ja DSLR kaamera valmis."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin koos thick mustache ja trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Täht Wizard",
      "description": "Glowing mystical silmad all starry pointed hat holding arcane wand."
    },
    "paladin_knight": {
      "name": "Hõbedane Crest Paladin",
      "description": "Noble determined silmad behind steel helm crest koos sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet ja wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful silmad beneath floating golden halo koos healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin koos cute crimson horns ja glowing potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-meeldib wink all wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning ava ancient spellbook glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic silmad framed -lt golden circlet ja floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy silmad, playful tongue blep, ja twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit silmad koos fiery scarf ja crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Süda-sparkling silmad beneath pearlescent unicorn horn ja lill scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin koos tricorne hat, kuldne trim, ja shiny treasure münt!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer silmad koos RGB neon headset ja wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Kaader Mecha Pilot",
      "description": "Zero-G combat gaze wearing V-fin mecha crest ja tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon roosa koos amazed ava suu."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, ja floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, ja retro console controller valmis jaoks high score."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious öö-vision optics cracking firewalls -l holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, ja plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity silmad, glowing antennae, ja space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Täht",
      "description": "Twin glowing neon cyber headphones koos sparkling täht idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze vaatamine aeg bend through golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze all golden crescent kabuto ja katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Shadow Ninja",
      "description": "Sharp shinobi silmad beneath metal headband protector ja spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit silmad koos valge-punane fox ears ja lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded -lt wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype koos twisted matsuri headband ja twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, ja painted folding fan."
    },
    "onsen_relax": {
      "name": "Kuum Kevad Onsen Towel",
      "description": "Blissful steamed-välja sleepy smile koos folded valge towel -l pea ja matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Õnn Daruma",
      "description": "Fierce lucky-charm brows bringing hea fortune koos festival lantern."
    },
    "tengu_wind": {
      "name": "Mägi Tengu Spirit",
      "description": "Mischievous mägi spirit koos punane oni mask charm ja sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, ja fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Keskus Täht Idol",
      "description": "Dazzling starlight silmad, sparkling tiara, ribbon, ja glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink koos täht shades ja blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing stuudio DJ cans ja holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise koos conductor hat, bow tie, ja baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful closed-silm expression playing polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove koos tume shades, beret, ja golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Süda-silmad idol supporter cheering loudly koos glowing dual-värv lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing süda välja koos süda-shaped glasses ja wireless mikrofon!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe all cozy headphones koos steaming kohv mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked klipp, ja drumsticks."
    },
    "boba_lover": {
      "name": "Pruun Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tee beneath adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Soe delighted smile, berry beret, apron, ja crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Kunst Barista",
      "description": "Charming café wink koos roheline barista visor, apron, ja latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Süda-filled silmad decorating sweet pastries koos cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed õnnelik blep licking towering double-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Öö",
      "description": "Excited cheesy grin holding kuum melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm traditional hospitality serving frothy Uji matcha tee."
    },
    "onigiri_picnic": {
      "name": "Hommik Picnic Onigiri",
      "description": "Rushing hommik toast-style cute suu chomping seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling õnnelik sparkle silmad holding soe golden fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint koos frying pan flipping kuum octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit silmad, whiskers, bell collar, ja yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, ja strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable silmad inside round panda hoodie hugging cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Päev Froggy",
      "description": "Cheerful round frog hoodie keeping dry koos giant roheline leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy silmad inside fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Soe Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, ja dripping jar honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood koos talv scarf ja squeaky kollane rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce veel cute toothy dino rawr inside spiked roheline dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity silmad, twin bobble antennae, ja sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Täht Pajamas",
      "description": "Cozy half-asleep smile koos pilv maga mask pushed üles & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene closed smile koos fresh little roheline leaf sprout atop pea."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Lumi goggles -l fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting silmad all pith helmet peeking through binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild Lääs Sheriff Tako",
      "description": "Sly squinting standoff stare koos wide cowboy hat ja golden täht märk!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder koos scuba mask ja treasure münt!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin koos straw päike hat ja fishing rod cast juurde meri!"
    },
    "santa_holiday": {
      "name": "Talv Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile koos fluffy beard-mustache & kingitus box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying trick-või-treat bucket!"
    },
    "spring_botanist": {
      "name": "Kevad Meadow Florist",
      "description": "Gentle beaming smile all braided lill crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Sügis Maple Knit",
      "description": "Soe snuggly wink -s knitted beanie clutching steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin -l high mägi summit koos expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Öö Camper",
      "description": "Awestruck silmad vaatamine fireflies koos soe beanie ja glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding radiant põhja crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Üles juurde 30 Virtual Mündid/päev earn cap",
        "2 Danmaku värvid (Valge, Taevas Sinine)",
        "150-char kommentaar limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Mündid/päev earn cap",
        "3 Danmaku värvid + 300-char kommentaarid",
        "Unlocks Avatar Frames -s Kuro Pood"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Mündid/päev earn cap",
        "4 Danmaku värvid + Neon Glow style",
        "500-char kommentaar limit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtual Mündid/päev earn cap",
        "5 Danmaku värvid + Pixel Retro style",
        "800-char kommentaarid & extra Maskott outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Mündid/päev earn cap",
        "6 Danmaku värvid + Sakura Gradient style",
        "1,200-char kommentaarid + Prestige märk aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Mündid/päev earn cap",
        "Kõik 7 Danmaku värvid + Kuldne Aurora style",
        "1,600-char kommentaarid + Kõik Kuro Pood tiers unlocked"
      ]
    },
    "6": {
      "name": "Ookean Sovereign",
      "perks": [
        "Maximum 400 Virtual Mündid/päev earn cap",
        "Sovereign Lv6 Crown Märk & 2,000-char kommentaarid",
        "Exclusive Crown Aurora maskott outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Päev 1",
    "2": "Päev 2",
    "3": "Päev 3 + Freeze",
    "4": "Päev 4",
    "5": "Päev 5",
    "6": "Päev 6",
    "7": "Päev 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Celebrate sügis anime premiere festival koos seasonal missioonid ja limited Sakura Wave märk!",
      "badgeText": "LIMITED Sündmus"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Igapäevane Harbor Kontrolli--s",
      "description": "Valmis sinu igapäevane kontrolli--s streak once täna."
    },
    "mis_daily_watch3": {
      "title": "Vaata 3 Videod",
      "description": "Vaata 3 unique videod või Lühivideod täna."
    },
    "mis_daily_comment1": {
      "title": "Lahku Thoughtful Kommentaar",
      "description": "Postitus juures vähemalt 1 kommentaar -l ükskõik milline video täna."
    },
    "mis_daily_share1": {
      "title": "Jaga Video",
      "description": "Jaga 1 video via vestlus või link täna."
    },
    "mis_weekly_watch10": {
      "title": "Iganädalane Binge Explorer",
      "description": "Vaata 10 videod ajal praegune nädal."
    },
    "mis_weekly_comments5": {
      "title": "Iganädalane Kogukond Hääl",
      "description": "Lahku 5 kommentaarid üle KuroTube see nädal."
    },
    "mis_weekly_follow2": {
      "title": "Discover Uus Loojad",
      "description": "Jälgi 2 kanalid see nädal."
    },
    "mis_once_first_follow": {
      "title": "Esimene Crew Ally",
      "description": "Jälgi sinu esimene KuroTube looja kanal."
    },
    "mis_once_first_upload": {
      "title": "Looja Debut",
      "description": "Laadi üles sinu esimene video või Lühike -s Stuudio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Vaata 5 videod ajal Kuro Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Esimene Splash",
      "description": "Vaata sinu esimene video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Vaata 10 videod total."
    },
    "ach_watch_25": {
      "title": "Sari Marathoner",
      "description": "Vaata 25 videod total."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Vaata 50 videod total."
    },
    "ach_min_30": {
      "title": "Half-Tund Diver",
      "description": "Accumulate 30 minutit watched."
    },
    "ach_min_120": {
      "title": "Deep Voog Voyager",
      "description": "Accumulate 120 minutit watched."
    },
    "ach_cmt_1": {
      "title": "Esimene Ripple",
      "description": "Postitus sinu esimene kommentaar."
    },
    "ach_cmt_10": {
      "title": "Aktiivne Commentator",
      "description": "Postitus 10 kommentaarid."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Postitus 30 kommentaarid."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Jälgi 1 kanal."
    },
    "ach_follow_5": {
      "title": "Ring Supporter",
      "description": "Jälgi 5 kanalid."
    },
    "ach_follow_12": {
      "title": "Patron Loojad",
      "description": "Jälgi 12 kanalid."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Jaga 1 video."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Jaga 10 videod."
    },
    "ach_contrib_1": {
      "title": "Hääl & Verse Ally",
      "description": "On 1 kogukond subtiiter või dub heaks kiidetud."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "On 5 kogukond subtiitrid või dubs heaks kiidetud."
    },
    "ach_up_1": {
      "title": "Esimene Premiere",
      "description": "Laadi üles 1 video juurde Stuudio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Laadi üles 5 videod."
    },
    "ach_up_15": {
      "title": "Stuudio Legend",
      "description": "Laadi üles 15 videod."
    },
    "ach_like_5": {
      "title": "Spark Applause",
      "description": "Receive 5 meeldimised -l sinu videod."
    },
    "ach_like_25": {
      "title": "Crowd Lemmik",
      "description": "Receive 25 meeldimised -l sinu videod."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Receive 100 meeldimised -l sinu videod."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach 3-päev kontrolli--s streak."
    },
    "ach_str_7": {
      "title": "Iganädalane Anchor",
      "description": "Reach 7-päev kontrolli--s streak."
    },
    "ach_str_14": {
      "title": "Unbroken Praegune",
      "description": "Reach 14-päev kontrolli--s streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach 30-päev kontrolli--s streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Reach Tase 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Reach Tase 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Ookean Sovereign",
      "description": "Reach Maximum Tase 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 missioon preemia."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 missioon preemiad."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Earn 200 kogu aeg Virtual Mündid."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Earn 1,000 kogu aeg Virtual Mündid."
    },
    "ach_cos_1": {
      "title": "Esimene Cosmetic",
      "description": "Own 1 cosmetic item -st Kuro Pood."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Own 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited märk teenitud ajal Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Kaader",
      "description": "Glowing deep-meri cyan border jaoks sinu avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Kaader",
      "description": "Soft sakura roosa-indigo gradient avatar ring."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Kaader",
      "description": "Prestige golden cyber halo kaader."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Kaader",
      "description": "Emerald ja electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Teema",
      "description": "Crisp deep-sinine accent backdrop -l sinu profiil."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Teema",
      "description": "Cherry-blossom twilight kaart accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow around sinu flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku style."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Kaks-tone roosa-taevas danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Kuldne Aurora Danmaku",
      "description": "Prestigious radiant kuldne danmaku style."
    },
    "pack_kuro_party": {
      "name": "Kuro Party Kleebis Pack",
      "description": "Unlocks Party & Starlight kommentaar kleebised."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Kleebised",
      "description": "Unlocks Blossom & Encore kommentaar kleebised."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects sinu igapäevane kontrolli--s streak kui sina miss 1 päev."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Kohandatud Mascots",
      "subtitle": "Dress Tako -s 115 unique themed outfits & expressions.",
      "badge": "Maskott"
    },
    "sticker_pack": {
      "title": "Kleebis Packs",
      "subtitle": "110 expressive kleebis packs jaoks video kommentaar threads.",
      "badge": "Kleebised"
    },
    "consumable": {
      "title": "Utility Items",
      "subtitle": "125 streak shields, EXP elixirs & igapäevane utility items.",
      "badge": "ITEMS"
    },
    "danmaku_style": {
      "title": "Danmaku Styles",
      "subtitle": "105 floating neon, retro & aurora danmaku styles.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Profiil Themes",
      "subtitle": "120 atmospheric profiil kaart backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Frames",
      "subtitle": "105 radiant ring borders jaoks sinu profiil & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates vaata ja missioon EXP gain"
    },
    "coin_magnet": {
      "name": "Münt Magnet",
      "effect": "Draws bonus Virtual Mündid -st igapäevane activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces kontrolli--s momentum koos Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes otse kommentaar visibility along video streams"
    },
    "upload_turbo": {
      "name": "Looja Turbo",
      "effect": "Supercharges Stuudio väljalase preemiad -l premieres"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants front-row premiere excitement -s otse rooms"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic otse tugi ripples juurde hosts"
    },
    "quest_scroll": {
      "name": "Quest Kerimine",
      "effect": "Unlocks crisp guidance notes jaoks igapäevane tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster juurde showcased profiil märgid"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor kontrolli-ins against delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes inside listening rooms"
    },
    "archive_key": {
      "name": "Vault Võti",
      "effect": "Opens curated collector vaults jaoks seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune üle preemia chests"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Dew",
      "duration": "30m sprint"
    },
    "ripple": {
      "name": "Ripple",
      "duration": "1h sessioon"
    },
    "tide": {
      "name": "Tide",
      "duration": "2h jookse"
    },
    "pulse": {
      "name": "Pulse",
      "duration": "4h blokeeri"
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
      "duration": "1 full päev"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 päeva"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 päeva"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 päeva"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} -lt +{powerPct}% üle {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER Sünkrooni"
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
      "name": "Starburst Kuldne",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 Valmis"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "CRYSTAL Tühjenda"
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
      "phrase": "PERFECT Kordus"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT Vestlus"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Voog",
      "desc": "Puhas high-contrast pill glide jaoks"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned jaoks"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone ookean sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic kiirus-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant keskus-bloom märk amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged otse commentary banner -s"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy -s"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp premiere highlight capsule -s"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee kaader crafted -s"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura broadcast nameplate -s"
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
        "1Üles!",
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
        "Sünkrooni!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": "Talv Kotatsu",
      "chips": [
        "Cozy!",
        "Snug!",
        "Soe!"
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
      "name": "Expressive Määra",
      "editionWords": [
        "Rõõm",
        "Wink",
        "Hi!"
      ],
      "desc": "Unlocks animated kommentaar chips jaoks "
    },
    "moods": {
      "name": "Igapäevane Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday vaataja reaktsioonid inspired -lt"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute kolm-märk collector kleebis sheet -s"
    },
    "party": {
      "name": "Vaata Party",
      "editionWords": [
        "Popcorn",
        "Vaata",
        "Join!"
      ],
      "desc": "Premiere & vaata-together cheers featuring"
    },
    "emotes": {
      "name": "Otse Emotes",
      "editionWords": [
        "Otse!",
        "Vestlus",
        "Echo"
      ],
      "desc": "Crisp otse-vestlus style reaktsioon stamps jaoks"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized looja approval märgid crafted jaoks"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "High-energy fandom tugi kleebised -st"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition kommentaar kleebised jaoks"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe kleebis kit "
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} kogumik.",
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
      "hue": "crystalline ice sinine"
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
      "hue": "ruby & lacquer kuldne"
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
      "desc": "Sculpted emblem ring crafted koos"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-lugu orbital bezel layered -s"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-cut border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Soft-diffused luminous halo glazed -s"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-praegune rim spinning koos"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid koos"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven -st"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed -s"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem kaader forged koos"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Kaader",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Moonlit Harbor",
      "region": "coastal lantern piers"
    },
    "kagero": {
      "name": "Kagero Stage",
      "region": "stuudio synth spotlights"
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
      "region": "tranquil jade mets mist"
    },
    "shibuya": {
      "name": "Neon Crossing",
      "region": "vihm-slick cyber crossroads"
    },
    "observatory": {
      "name": "Comet Dome",
      "region": "glass astronomical horizon"
    },
    "shrine": {
      "name": "Crimson Torii",
      "region": "amber festival shrine sammud"
    },
    "vault": {
      "name": "Obsidian Vault",
      "region": "faceted tume basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "soe sunset amber glow"
    },
    "midnight": {
      "name": "Midnight",
      "mood": "calm midnight azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald taevas ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp wide-ekraan dawn gradient"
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
      "mood": "spectrum-split hele refraction"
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
  "themeItemNameTemplate": "{biomeName} {moodName} Teema",
  "themeItemDescTemplate": "Profiil backdrop blending {region} koos {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Esimene step sinu iganädalane streak",
    "2": "Ava Taevas Meadow • Igapäevane münt & EXP boost",
    "3": "Arctic Glacier • Päev 3 münt & EXP preemia",
    "4": "Prism Lens Lab • Escalating Virtual Münt preemia",
    "5": "Holo Symphony Stage • Looja & vaataja EXP boost",
    "6": "Aurora Öö Horizon • Üks step -st Grand Päev",
    "7": "Ookean Aurora • Grand Preemia +90 Mündid & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Ava surf waters starting horizon",
    "1": "Exploring bright skies koos sinu crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep sisse crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical täht chamber",
    "6": "Ookean Sovereign beneath Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-meri cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial sinine kaart",
    "theme_sakura_night": "Violet nightfall horizon teema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-juurde-taevas danmaku calligraphy",
    "danmu_gold_aurora": "Radiant kuldne aura üle polar skies",
    "pack_kuro_party": "Cheerful party kleebised jaoks kommentaarid",
    "pack_sakura_chibi": "Festival chibi kleebised jaoks kommentaarid",
    "outfit_sailor_cap": "Valmis juurde sail üle ava waters",
    "outfit_sakura_bow": "Sügis blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics -st Vektor Lab",
    "outfit_oni_mask": "Limited Kuro Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting sinu igapäevane streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Profiil kaart scene teema",
    "danmaku_style": "Otse Danmaku tekst effect",
    "sticker_pack": "Kogukond kommentaar kleebis pack",
    "mascot_outfit": "Exclusive Kuro maskott accessory",
    "default": "Igapäevane progression utility item"
  }
};

export const etServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace juurde unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "High-energy action ja momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep töö ja steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Soe, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt lood ja moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted comedy ja laughs"
    },
    "dark": {
      "label": "Tume",
      "tagline": "Mystery, thriller, ja late-öö intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, teadus, ja deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Hommik",
    "midday": "Midday Discovery",
    "evening": "Õhtu Unwind",
    "night": "Late Öö"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Hääl Actor",
    "music_track": "Muusika Lugu",
    "location": "Asukoht",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "High Contrast Tume",
    "high_contrast_yellow": "High Contrast Kollane",
    "light_box": "Hele Box",
    "default": "Vaikimisi"
  },
  "duetSupport": {
    "noMediaDevices": "See brauser teeb mitte expose kaamera/mikrofon capture (getUserMedia).",
    "noMediaRecorder": "See brauser teeb mitte tugi MediaRecorder jaoks duet salvestamine.",
    "noCaptureStream": "See brauser teeb mitte tugi canvas.captureStream jaoks duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Sina ei saa interact koos see looja sest sinu konto on -l nende blocklist.",
    "mentionDisabled": "See kasutaja on lubatud Üks-klõps Anti-Harassment ja on mitte receiving @ mentions.",
    "oneClickFollowedOnly": "Protected -lt Üks-klõps Anti-Harassment (followed kontod ainult).",
    "disabledAll": "See kasutaja on keelatud see interaction -s nende Sõnum Seaded.",
    "followedOnly": "Piiratud juurde kontod followed -lt see kasutaja (Anti-Harassment setting)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require secure HTTPS või localhost origin.",
      "unsupported": "WebAuthn on mitte saadaval -s see WebView või brauser.",
      "supported": "WebAuthn Passkeys on supported -l see seade."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Võti Present (Kohalik Client Runtime)",
      "localLabel": "Kohalik-Ainult IndexedDB Mode; Ei Server Rakendus Kontrolli Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_Võti on configured, samal ajal kui aktiivne persistence runs -s kohalik IndexedDB ilma kaug Firebase server enforcement endpoint.",
      "localDetail": "KuroTube runs -s kohalik IndexedDB / WebView mode; Firebase Rakendus Kontrolli tokens on mitte server-enforced siin."
    },
    "checkup": {
      "passwordTitle": "Parool Credential",
      "passwordDescHasPwd": "Konto parool on protected koos PBKDF2 SHA-256.",
      "passwordDescGoogle": "Konto signs -s via Google ilma kohalik parool.",
      "passwordVerified": "Kinnitatud",
      "passwordReview": "Review",
      "mfaTitle": "Kaks-Step Kinnitamine (TOTP / Passkey)",
      "mfaDesc": "Protects sign--s ja sensitive actions koos 6-digit codes või seade Passkey.",
      "statusEnabled": "Lubatud",
      "statusDisabled": "Keelatud",
      "recoveryTitle": "Varukoopia Recovery Codes",
      "recoveryDesc": "Hoia single-kasuta varukoopia codes -s case sinu authenticator on lost.",
      "recoveryRemaining": "{count} Remaining",
      "sessionsTitle": "Aktiivne Sessioon Hygiene",
      "sessionsDesc": "Revoke stale või unfamiliar seadmed mitte kasutatud -s üle 30 päeva.",
      "sessionsClean": "Puhas",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Kohalik Rakendus Lukk (PIN)",
      "appLockDesc": "Locks rakendus ekraan kui backgrounded või pärast inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Ava 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Slow-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & Maailm Docs"
  }
};

export const etAnalytics = {
  "cards": {
    "geography": {
      "title": "Geograafia",
      "subtitle": "Jaga vaatajad -lt piirkond",
      "expandLabel": "Vaata kõiki countries",
      "collapseLabel": "Näita fewer countries",
      "rows": {
        "af": {
      "label": "Afghanistan"
   },
   "al": {
      "label": "Albania"
   },
   "dz": {
      "label": "Algeria"
   },
   "ad": {
      "label": "Andorra"
   },
   "ao": {
      "label": "Angola"
   },
   "ag": {
      "label": "Antigua ja Barbuda"
   },
   "ar": {
      "label": "Argentina"
   },
   "am": {
      "label": "Armenia"
   },
   "au": {
      "label": "Austraalia"
   },
   "at": {
      "label": "Austria"
   },
   "az": {
      "label": "Azerbaijan"
   },
   "bs": {
      "label": "Bahamas"
   },
   "bh": {
      "label": "Bahrain"
   },
   "bd": {
      "label": "Bangladesh"
   },
   "bb": {
      "label": "Barbados"
   },
   "by": {
      "label": "Belarus"
   },
   "be": {
      "label": "Belgium"
   },
   "bz": {
      "label": "Belize"
   },
   "bj": {
      "label": "Benin"
   },
   "bt": {
      "label": "Bhutan"
   },
   "bo": {
      "label": "Bolivia"
   },
   "ba": {
      "label": "Bosnia ja Herzegovina"
   },
   "bw": {
      "label": "Botswana"
   },
   "br": {
      "label": "Brazil"
   },
   "bn": {
      "label": "Brunei"
   },
   "bg": {
      "label": "Bulgaria"
   },
   "bf": {
      "label": "Burkina Faso"
   },
   "bi": {
      "label": "Burundi"
   },
   "kh": {
      "label": "Cambodia"
   },
   "cm": {
      "label": "Cameroon"
   },
   "ca": {
      "label": "Canada"
   },
   "cv": {
      "label": "Cape Verde"
   },
   "cf": {
      "label": "Kesk African Republic"
   },
   "td": {
      "label": "Chad"
   },
   "cl": {
      "label": "Chile"
   },
   "cn": {
      "label": "China"
   },
   "co": {
      "label": "Colombia"
   },
   "km": {
      "label": "Comoros"
   },
   "cr": {
      "label": "Costa Rica"
   },
   "hr": {
      "label": "Croatia"
   },
   "cu": {
      "label": "Cuba"
   },
   "cy": {
      "label": "Cyprus"
   },
   "cz": {
      "label": "Czech Republic"
   },
   "cd": {
      "label": "Democratic Republic Congo"
   },
   "dk": {
      "label": "Denmark"
   },
   "dj": {
      "label": "Djibouti"
   },
   "dm": {
      "label": "Dominica"
   },
   "do": {
      "label": "Dominican Republic"
   },
   "ec": {
      "label": "Ecuador"
   },
   "eg": {
      "label": "Egypt"
   },
   "sv": {
      "label": "El Salvador"
   },
   "gq": {
      "label": "Equatorial Guinea"
   },
   "er": {
      "label": "Eritrea"
   },
   "ee": {
      "label": "Estonia"
   },
   "sz": {
      "label": "Eswatini"
   },
   "et": {
      "label": "Ethiopia"
   },
   "fm": {
      "label": "Federated States Micronesia"
   },
   "fj": {
      "label": "Fiji"
   },
   "fi": {
      "label": "Finland"
   },
   "fr": {
      "label": "France"
   },
   "ga": {
      "label": "Gabon"
   },
   "gm": {
      "label": "Gambia"
   },
   "ge": {
      "label": "Georgia"
   },
   "de": {
      "label": "Germany"
   },
   "gh": {
      "label": "Ghana"
   },
   "gr": {
      "label": "Greece"
   },
   "gd": {
      "label": "Grenada"
   },
   "gt": {
      "label": "Guatemala"
   },
   "gn": {
      "label": "Guinea"
   },
   "gw": {
      "label": "Guinea-Bissau"
   },
   "gy": {
      "label": "Guyana"
   },
   "ht": {
      "label": "Haiti"
   },
   "va": {
      "label": "Holy Näe"
   },
   "hn": {
      "label": "Honduras"
   },
   "hu": {
      "label": "Hungary"
   },
   "is": {
      "label": "Iceland"
   },
   "in": {
      "label": "India"
   },
   "id": {
      "label": "Indonesia"
   },
   "ir": {
      "label": "Iran"
   },
   "iq": {
      "label": "Iraq"
   },
   "ie": {
      "label": "Ireland"
   },
   "il": {
      "label": "Israel"
   },
   "it": {
      "label": "Italy"
   },
   "ci": {
      "label": "Ivory Coast"
   },
   "jm": {
      "label": "Jamaica"
   },
   "jp": {
      "label": "Japan"
   },
   "jo": {
      "label": "Jordan"
   },
   "kz": {
      "label": "Kazakhstan"
   },
   "ke": {
      "label": "Kenya"
   },
   "ki": {
      "label": "Kiribati"
   },
   "kw": {
      "label": "Kuwait"
   },
   "kg": {
      "label": "Kyrgyzstan"
   },
   "la": {
      "label": "Laos"
   },
   "lv": {
      "label": "Latvia"
   },
   "lb": {
      "label": "Lebanon"
   },
   "ls": {
      "label": "Lesotho"
   },
   "lr": {
      "label": "Liberia"
   },
   "ly": {
      "label": "Libya"
   },
   "li": {
      "label": "Liechtenstein"
   },
   "lt": {
      "label": "Lithuania"
   },
   "lu": {
      "label": "Luxembourg"
   },
   "mg": {
      "label": "Madagascar"
   },
   "mw": {
      "label": "Malawi"
   },
   "my": {
      "label": "Malaysia"
   },
   "mv": {
      "label": "Maldives"
   },
   "ml": {
      "label": "Mali"
   },
   "mt": {
      "label": "Malta"
   },
   "mh": {
      "label": "Marshall Islands"
   },
   "mr": {
      "label": "Mauritania"
   },
   "mu": {
      "label": "Mauritius"
   },
   "mx": {
      "label": "Mexico"
   },
   "md": {
      "label": "Moldova"
   },
   "mc": {
      "label": "Monaco"
   },
   "mn": {
      "label": "Mongolia"
   },
   "me": {
      "label": "Montenegro"
   },
   "ma": {
      "label": "Morocco"
   },
   "mz": {
      "label": "Mozambique"
   },
   "mm": {
      "label": "Myanmar"
   },
   "na": {
      "label": "Namibia"
   },
   "nr": {
      "label": "Nauru"
   },
   "np": {
      "label": "Nepal"
   },
   "nl": {
      "label": "Netherlands"
   },
   "nz": {
      "label": "Uus Zealand"
   },
   "ni": {
      "label": "Nicaragua"
   },
   "ne": {
      "label": "Niger"
   },
   "ng": {
      "label": "Nigeria"
   },
   "kp": {
      "label": "Põhi Korea"
   },
   "mk": {
      "label": "Põhi Macedonia"
   },
   "no": {
      "label": "Norway"
   },
   "om": {
      "label": "Oman"
   },
   "pk": {
      "label": "Pakistan"
   },
   "pw": {
      "label": "Palau"
   },
   "ps": {
      "label": "Palestine"
   },
   "pa": {
      "label": "Panama"
   },
   "pg": {
      "label": "Papua Uus Guinea"
   },
   "py": {
      "label": "Paraguay"
   },
   "pe": {
      "label": "Peru"
   },
   "ph": {
      "label": "Philippines"
   },
   "pl": {
      "label": "Poland"
   },
   "pt": {
      "label": "Portugal"
   },
   "qa": {
      "label": "Qatar"
   },
   "cg": {
      "label": "Republic Congo"
   },
   "ro": {
      "label": "Romania"
   },
   "ru": {
      "label": "Russia"
   },
   "rw": {
      "label": "Rwanda"
   },
   "kn": {
      "label": "Saint Kitts ja Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent ja Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome ja Principe"
   },
   "sa": {
      "label": "Saudi Arabia"
   },
   "sn": {
      "label": "Senegal"
   },
   "rs": {
      "label": "Serbia"
   },
   "sc": {
      "label": "Seychelles"
   },
   "sl": {
      "label": "Sierra Leone"
   },
   "sg": {
      "label": "Singapore"
   },
   "sk": {
      "label": "Slovakia"
   },
   "si": {
      "label": "Slovenia"
   },
   "sb": {
      "label": "Solomon Islands"
   },
   "so": {
      "label": "Somalia"
   },
   "za": {
      "label": "Lõuna Aafrika"
   },
   "kr": {
      "label": "Lõuna Korea"
   },
   "ss": {
      "label": "Lõuna Sudan"
   },
   "es": {
      "label": "Spain"
   },
   "lk": {
      "label": "Sri Lanka"
   },
   "sd": {
      "label": "Sudan"
   },
   "sr": {
      "label": "Suriname"
   },
   "se": {
      "label": "Sweden"
   },
   "ch": {
      "label": "Switzerland"
   },
   "sy": {
      "label": "Syria"
   },
   "tj": {
      "label": "Tajikistan"
   },
   "tz": {
      "label": "Tanzania"
   },
   "th": {
      "label": "Thailand"
   },
   "tl": {
      "label": "Timor-Leste"
   },
   "tg": {
      "label": "Togo"
   },
   "to": {
      "label": "Tonga"
   },
   "tt": {
      "label": "Trinidad ja Tobago"
   },
   "tn": {
      "label": "Tunisia"
   },
   "tm": {
      "label": "Turkmenistan"
   },
   "tv": {
      "label": "Tuvalu"
   },
   "tr": {
      "label": "Türkiye"
   },
   "ug": {
      "label": "Uganda"
   },
   "ua": {
      "label": "Ukraine"
   },
   "ae": {
      "label": "United Arab Emirates"
   },
   "gb": {
      "label": "United Kingdom"
   },
   "us": {
      "label": "United States"
   },
   "uy": {
      "label": "Uruguay"
   },
   "uz": {
      "label": "Uzbekistan"
   },
   "vu": {
      "label": "Vanuatu"
   },
   "ve": {
      "label": "Venezuela"
   },
   "vn": {
      "label": "Vietnam"
   },
   "ye": {
      "label": "Yemen"
   },
   "zm": {
      "label": "Zambia"
   },
   "zw": {
      "label": "Zimbabwe"
        },
        "other": {
          "label": "Muu countries"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Philippines",
        "gb": "United Kingdom",
        "kr": "Lõuna Korea"
      }
    },
    "gender": {
      "title": "Gender",
      "subtitle": "Vaataja gender distribution",
      "rows": {
        "male": {
          "label": "Male"
        },
        "female": {
          "label": "Female"
        },
        "user_specified": {
          "label": "Kasutaja-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "Kuidas Vaatajad Leia See Kanal",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Otsing"
        },
        "suggested": {
          "label": "Suggested Videod"
        },
        "browse": {
          "label": "Browse Funktsioonid"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Kanal Pages"
        },
        "playlists": {
          "label": "Esitusloendid"
        },
        "notifications": {
          "label": "Teavitused"
        },
        "other_sources": {
          "label": "Muu Sources"
        }
      }
    },
    "device_type": {
      "title": "Seade Tüüp",
      "subtitle": "Seadmed kasutatud juurde vaata sinu kanal",
      "rows": {
        "phone": {
          "label": "Telefon"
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
      "title": "Vanus",
      "subtitle": "Publik vanus rühm breakdown",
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
      "title": "Parimad Subtiiter/CC Languages",
      "subtitle": "Enim frequently lubatud caption tracks",
      "rows": {
            "cc_af": {
          "label": "Afrikaans"
     },
     "cc_sq": {
          "label": "Albanian"
     },
     "cc_am": {
          "label": "Amharic"
     },
     "cc_ar": {
          "label": "Arabic"
     },
     "cc_arc": {
          "label": "Aramaic"
     },
     "cc_hy": {
          "label": "Armenian"
     },
     "cc_ay": {
          "label": "Aymara"
     },
     "cc_az": {
          "label": "Azerbaijani"
     },
     "cc_be": {
          "label": "Belarusian"
     },
     "cc_bzj": {
          "label": "Belizean Creole"
     },
     "cc_bn": {
          "label": "Bengali"
     },
     "cc_ber": {
          "label": "Berber"
     },
     "cc_bi": {
          "label": "Bislama"
     },
     "cc_bs": {
          "label": "Bosnian"
     },
     "cc_bg": {
          "label": "Bulgarian"
     },
     "cc_my": {
          "label": "Burmese"
     },
     "cc_ca": {
          "label": "Catalan"
     },
     "cc_ny": {
          "label": "Chewa"
     },
     "cc_chb": {
          "label": "Chibarwe"
     },
     "cc_zh-Hans": {
          "label": "Chinese (Simplified)"
     },
     "cc_zh-TW": {
          "label": "Chinese (Taiwan)"
     },
     "cc_zh-Hant": {
          "label": "Chinese (Traditional)"
     },
     "cc_zdj": {
          "label": "Comorian"
     },
     "cc_hr": {
          "label": "Croatian"
     },
     "cc_cs": {
          "label": "Czech"
     },
     "cc_da": {
          "label": "Danish"
     },
     "cc_prs": {
          "label": "Dari"
     },
     "cc_nl": {
          "label": "Dutch"
     },
     "cc_dz": {
          "label": "Dzongkha"
     },
     "cc_en": {
          "label": "English"
     },
     "cc_et": {
          "label": "Estonian"
     },
     "cc_hif": {
          "label": "Fiji Hindi"
     },
     "cc_fj": {
          "label": "Fijian"
     },
     "cc_fil": {
          "label": "Filipino"
     },
     "cc_fi": {
          "label": "Finnish"
     },
     "cc_fr": {
          "label": "French"
     },
     "cc_ka": {
          "label": "Georgian"
     },
     "cc_de": {
          "label": "German"
     },
     "cc_gil": {
          "label": "Gilbertese"
     },
     "cc_el": {
          "label": "Greek"
     },
     "cc_gn": {
          "label": "Guaraní"
     },
     "cc_ht": {
          "label": "Haitian Creole"
     },
     "cc_he": {
          "label": "Hebrew"
     },
     "cc_hz": {
          "label": "Herero"
     },
     "cc_hi": {
          "label": "Hindi"
     },
     "cc_ho": {
          "label": "Hiri Motu"
     },
     "cc_hu": {
          "label": "Hungarian"
     },
     "cc_is": {
          "label": "Icelandic"
     },
     "cc_id": {
          "label": "Indonesian"
     },
     "cc_ga": {
          "label": "Irish"
     },
     "cc_it": {
          "label": "Italian"
     },
     "cc_jam": {
          "label": "Jamaican Patois"
     },
     "cc_ja": {
          "label": "Japanese"
     },
     "cc_jv": {
          "label": "Javanese"
     },
     "cc_kck": {
          "label": "Kalanga"
     },
     "cc_kk": {
          "label": "Kazakh"
     },
     "cc_km": {
          "label": "Khmer"
     },
     "cc_naq": {
          "label": "Khoekhoe"
     },
     "cc_khi": {
          "label": "Khoisan"
     },
     "cc_kg": {
          "label": "Kikongo"
     },
     "cc_rw": {
          "label": "Kinyarwanda"
     },
     "cc_rn": {
          "label": "Kirundi"
     },
     "cc_ko": {
          "label": "Korean"
     },
     "cc_kwn": {
          "label": "Kwangali"
     },
     "cc_ky": {
          "label": "Kyrgyz"
     },
     "cc_lo": {
          "label": "Lao"
     },
     "cc_la": {
          "label": "Latin"
     },
     "cc_lv": {
          "label": "Latvian"
     },
     "cc_ln": {
          "label": "Lingala"
     },
     "cc_lt": {
          "label": "Lithuanian"
     },
     "cc_loz": {
          "label": "Lozi"
     },
     "cc_lb": {
          "label": "Luxembourgish"
     },
     "cc_mk": {
          "label": "Macedonian"
     },
     "cc_mg": {
          "label": "Malagasy"
     },
     "cc_ms": {
          "label": "Malay"
     },
     "cc_dv": {
          "label": "Maldivian"
     },
     "cc_mt": {
          "label": "Maltese"
     },
     "cc_mh": {
          "label": "Marshallese"
     },
     "cc_mfe": {
          "label": "Mauritian Creole"
     },
     "cc_mn": {
          "label": "Mongolian"
     },
     "cc_cnr": {
          "label": "Montenegrin"
     },
     "cc_mi": {
          "label": "Māori"
     },
     "cc_na": {
          "label": "Nauru"
     },
     "cc_ndc": {
          "label": "Ndau"
     },
     "cc_ng": {
          "label": "Ndonga"
     },
     "cc_ne": {
          "label": "Nepali"
     },
     "cc_nzs": {
          "label": "Uus Zealand Sign Keel"
     },
     "cc_nde": {
          "label": "Põhja Ndebele"
     },
     "cc_nso": {
          "label": "Põhja Sotho"
     },
     "cc_nb": {
          "label": "Norwegian Bokmål"
     },
     "cc_nn": {
          "label": "Norwegian Nynorsk"
     },
     "cc_pau": {
          "label": "Palauan"
     },
     "cc_ps": {
          "label": "Pashto"
     },
     "cc_fa": {
          "label": "Persian (Farsi)"
     },
     "cc_pl": {
          "label": "Polish"
     },
     "cc_pt": {
          "label": "Portuguese"
     },
     "cc_qu": {
          "label": "Quechua"
     },
     "cc_ro": {
          "label": "Romanian"
     },
     "cc_rm": {
          "label": "Romansh"
     },
     "cc_ru": {
          "label": "Russian"
     },
     "cc_smi": {
          "label": "Sami"
     },
     "cc_sm": {
          "label": "Samoan"
     },
     "cc_sg": {
          "label": "Sango"
     },
     "cc_sr": {
          "label": "Serbian"
     },
     "cc_crs": {
          "label": "Seychellois Creole"
     },
     "cc_sn": {
          "label": "Shona"
     },
     "cc_si": {
          "label": "Sinhala"
     },
     "cc_sk": {
          "label": "Slovak"
     },
     "cc_sl": {
          "label": "Slovene"
     },
     "cc_so": {
          "label": "Somali"
     },
     "cc_ckb": {
          "label": "Sorani"
     },
     "cc_sot": {
          "label": "Sotho"
     },
     "cc_nr": {
          "label": "Lõuna Ndebele"
     },
     "cc_st": {
          "label": "Lõuna Sotho"
     },
     "cc_es": {
          "label": "Spanish"
     },
     "cc_su": {
          "label": "Sundanese"
     },
     "cc_sw": {
          "label": "Swahili"
     },
     "cc_ss": {
          "label": "Swazi"
     },
     "cc_sv": {
          "label": "Swedish"
     },
     "cc_tg": {
          "label": "Tajik"
     },
     "cc_ta": {
          "label": "Tamil"
     },
     "cc_tet": {
          "label": "Tetum"
     },
     "cc_th": {
          "label": "Thai"
     },
     "cc_ti": {
          "label": "Tigrinya"
     },
     "cc_tpi": {
          "label": "Tok Pisin"
     },
     "cc_toi": {
          "label": "Tonga"
     },
     "cc_to": {
          "label": "Tongan"
     },
     "cc_lua": {
          "label": "Tshiluba"
     },
     "cc_ts": {
          "label": "Tsonga"
     },
     "cc_tn": {
          "label": "Tswana"
     },
     "cc_tr": {
          "label": "Turkish"
     },
     "cc_tk": {
          "label": "Turkmen"
     },
     "cc_tvl": {
          "label": "Tuvaluan"
     },
     "cc_uk": {
          "label": "Ukrainian"
     },
     "cc_pov": {
          "label": "Upper Guinea Creole"
     },
     "cc_ur": {
          "label": "Urdu"
     },
     "cc_uz": {
          "label": "Uzbek"
     },
     "cc_ve": {
          "label": "Venda"
     },
     "cc_vi": {
          "label": "Vietnamese"
     },
     "cc_xh": {
          "label": "Xhosa"
     },
     "cc_zsl": {
          "label": "Zimbabwean Sign Keel"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Muu Languages"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Follower Vaata Aeg",
      "subtitle": "Vaata aeg split -lt jälgi status",
      "rows": {
        "subscribed": {
          "label": "Jälgitavad"
        },
        "not_subscribed": {
          "label": "Mitte jälgitavad"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. Uus Vaatajad",
      "subtitle": "Loyal publik retention vs. uus reach",
      "rows": {
        "returning": {
          "label": "Returning Vaatajad"
        },
        "new": {
          "label": "Uus Vaatajad"
        }
      }
    },
    "viewer_activity": {
      "title": "Vaataja Tegevus",
      "subtitle": "Relative igapäevane tegevus index (0–100 scale)",
      "peakBadge": "Peak: Laupäev (96)",
      "rows": {
        "mon": {
          "label": "Esmaspäev",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Teisipäev",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Kolmapäev",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Neljapäev",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Reede",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Laupäev",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Pühapäev",
          "shortLabel": "Päike"
        }
      }
    },
    "active_hours": {
      "title": "Enim Aktiivne Viewing Tundi",
      "subtitle": "Relative viewing density index per 4-tund blokeeri",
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
      "title": "Vaataja Interests",
      "subtitle": "Enim populaarsed sisu kategooriad among vaatajad",
      "rows": {
        "gaming": {
          "label": "Mängimine"
        },
        "technology": {
          "label": "Tehnoloogia"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animatsioon"
        },
        "music": {
          "label": "Muusika"
        },
        "education": {
          "label": "Haridus"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms kasutatud üle vaataja sessions",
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
          "label": "Muu"
        }
      }
    },
    "average_duration": {
      "title": "Average Viewing Kestus",
      "subtitle": "Distribution publik sessioon lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "All 1 minut",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 minutit",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 minutit",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 minutit",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 minutit",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Üle 20 minutit",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "Kuidas sageli vaatajad naase juurde vaata",
      "rows": {
        "daily": {
          "label": "Igapäevane"
        },
        "several_week": {
          "label": "Several times nädal"
        },
        "weekly": {
          "label": "Iganädalane"
        },
        "several_month": {
          "label": "Several times kuu"
        },
        "rarely": {
          "label": "Rarely"
        }
      }
    },
    "content_discovery": {
      "title": "Sisu Discovery",
      "subtitle": "Kuidas vaatajad discover individual videod",
      "rows": {
        "search_results": {
          "label": "Otsing Tulemused"
        },
        "recommendations": {
          "label": "Recommendations"
        },
        "home_feed": {
          "label": "Kodu Feed"
        },
        "shared_links": {
          "label": "Shared Lingid"
        },
        "disc_playlists": {
          "label": "Esitusloendid"
        },
        "channel_profile": {
          "label": "Kanal Profiil"
        }
      }
    },
    "audience_engagement": {
      "title": "Publik Kaasatus",
      "subtitle": "Breakdown vaataja interaction actions",
      "rows": {
        "likes": {
          "label": "Meeldimised"
        },
        "comments": {
          "label": "Kommentaarid"
        },
        "shares": {
          "label": "Shares"
        },
        "playlist_saves": {
          "label": "Esitusloend Saves"
        },
        "other_interactions": {
          "label": "Muu Interactions"
        }
      }
    },
    "location_type": {
      "title": "Vaataja Asukoht Tüüp",
      "subtitle": "Geographical environment vaatajad",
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
      "title": "Publik Keel",
      "subtitle": "Primary spoken/selected keel (independent subtiitrid)",
      "rows": {
            "lang_af": {
          "label": "Afrikaans"
     },
     "lang_sq": {
          "label": "Albanian"
     },
     "lang_am": {
          "label": "Amharic"
     },
     "lang_ar": {
          "label": "Arabic"
     },
     "lang_arc": {
          "label": "Aramaic"
     },
     "lang_hy": {
          "label": "Armenian"
     },
     "lang_ay": {
          "label": "Aymara"
     },
     "lang_az": {
          "label": "Azerbaijani"
     },
     "lang_be": {
          "label": "Belarusian"
     },
     "lang_bzj": {
          "label": "Belizean Creole"
     },
     "lang_bn": {
          "label": "Bengali"
     },
     "lang_ber": {
          "label": "Berber"
     },
     "lang_bi": {
          "label": "Bislama"
     },
     "lang_bs": {
          "label": "Bosnian"
     },
     "lang_bg": {
          "label": "Bulgarian"
     },
     "lang_my": {
          "label": "Burmese"
     },
     "lang_ca": {
          "label": "Catalan"
     },
     "lang_ny": {
          "label": "Chewa"
     },
     "lang_chb": {
          "label": "Chibarwe"
     },
     "lang_zh-Hans": {
          "label": "Chinese (Simplified)"
     },
     "lang_zh-TW": {
          "label": "Chinese (Taiwan)"
     },
     "lang_zh-Hant": {
          "label": "Chinese (Traditional)"
     },
     "lang_zdj": {
          "label": "Comorian"
     },
     "lang_hr": {
          "label": "Croatian"
     },
     "lang_cs": {
          "label": "Czech"
     },
     "lang_da": {
          "label": "Danish"
     },
     "lang_prs": {
          "label": "Dari"
     },
     "lang_nl": {
          "label": "Dutch"
     },
     "lang_dz": {
          "label": "Dzongkha"
     },
     "lang_en": {
          "label": "English"
     },
     "lang_et": {
          "label": "Estonian"
     },
     "lang_hif": {
          "label": "Fiji Hindi"
     },
     "lang_fj": {
          "label": "Fijian"
     },
     "lang_fil": {
          "label": "Filipino"
     },
     "lang_fi": {
          "label": "Finnish"
     },
     "lang_fr": {
          "label": "French"
     },
     "lang_ka": {
          "label": "Georgian"
     },
     "lang_de": {
          "label": "German"
     },
     "lang_gil": {
          "label": "Gilbertese"
     },
     "lang_el": {
          "label": "Greek"
     },
     "lang_gn": {
          "label": "Guaraní"
     },
     "lang_ht": {
          "label": "Haitian Creole"
     },
     "lang_he": {
          "label": "Hebrew"
     },
     "lang_hz": {
          "label": "Herero"
     },
     "lang_hi": {
          "label": "Hindi"
     },
     "lang_ho": {
          "label": "Hiri Motu"
     },
     "lang_hu": {
          "label": "Hungarian"
     },
     "lang_is": {
          "label": "Icelandic"
     },
     "lang_id": {
          "label": "Indonesian"
     },
     "lang_ga": {
          "label": "Irish"
     },
     "lang_it": {
          "label": "Italian"
     },
     "lang_jam": {
          "label": "Jamaican Patois"
     },
     "lang_ja": {
          "label": "Japanese"
     },
     "lang_jv": {
          "label": "Javanese"
     },
     "lang_kck": {
          "label": "Kalanga"
     },
     "lang_kk": {
          "label": "Kazakh"
     },
     "lang_km": {
          "label": "Khmer"
     },
     "lang_naq": {
          "label": "Khoekhoe"
     },
     "lang_khi": {
          "label": "Khoisan"
     },
     "lang_kg": {
          "label": "Kikongo"
     },
     "lang_rw": {
          "label": "Kinyarwanda"
     },
     "lang_rn": {
          "label": "Kirundi"
     },
     "lang_ko": {
          "label": "Korean"
     },
     "lang_kwn": {
          "label": "Kwangali"
     },
     "lang_ky": {
          "label": "Kyrgyz"
     },
     "lang_lo": {
          "label": "Lao"
     },
     "lang_la": {
          "label": "Latin"
     },
     "lang_lv": {
          "label": "Latvian"
     },
     "lang_ln": {
          "label": "Lingala"
     },
     "lang_lt": {
          "label": "Lithuanian"
     },
     "lang_loz": {
          "label": "Lozi"
     },
     "lang_lb": {
          "label": "Luxembourgish"
     },
     "lang_mk": {
          "label": "Macedonian"
     },
     "lang_mg": {
          "label": "Malagasy"
     },
     "lang_ms": {
          "label": "Malay"
     },
     "lang_dv": {
          "label": "Maldivian"
     },
     "lang_mt": {
          "label": "Maltese"
     },
     "lang_mh": {
          "label": "Marshallese"
     },
     "lang_mfe": {
          "label": "Mauritian Creole"
     },
     "lang_mn": {
          "label": "Mongolian"
     },
     "lang_cnr": {
          "label": "Montenegrin"
     },
     "lang_mi": {
          "label": "Māori"
     },
     "lang_na": {
          "label": "Nauru"
     },
     "lang_ndc": {
          "label": "Ndau"
     },
     "lang_ng": {
          "label": "Ndonga"
     },
     "lang_ne": {
          "label": "Nepali"
     },
     "lang_nzs": {
          "label": "Uus Zealand Sign Keel"
     },
     "lang_nde": {
          "label": "Põhja Ndebele"
     },
     "lang_nso": {
          "label": "Põhja Sotho"
     },
     "lang_nb": {
          "label": "Norwegian Bokmål"
     },
     "lang_nn": {
          "label": "Norwegian Nynorsk"
     },
     "lang_pau": {
          "label": "Palauan"
     },
     "lang_ps": {
          "label": "Pashto"
     },
     "lang_fa": {
          "label": "Persian (Farsi)"
     },
     "lang_pl": {
          "label": "Polish"
     },
     "lang_pt": {
          "label": "Portuguese"
     },
     "lang_qu": {
          "label": "Quechua"
     },
     "lang_ro": {
          "label": "Romanian"
     },
     "lang_rm": {
          "label": "Romansh"
     },
     "lang_ru": {
          "label": "Russian"
     },
     "lang_smi": {
          "label": "Sami"
     },
     "lang_sm": {
          "label": "Samoan"
     },
     "lang_sg": {
          "label": "Sango"
     },
     "lang_sr": {
          "label": "Serbian"
     },
     "lang_crs": {
          "label": "Seychellois Creole"
     },
     "lang_sn": {
          "label": "Shona"
     },
     "lang_si": {
          "label": "Sinhala"
     },
     "lang_sk": {
          "label": "Slovak"
     },
     "lang_sl": {
          "label": "Slovene"
     },
     "lang_so": {
          "label": "Somali"
     },
     "lang_ckb": {
          "label": "Sorani"
     },
     "lang_sot": {
          "label": "Sotho"
     },
     "lang_nr": {
          "label": "Lõuna Ndebele"
     },
     "lang_st": {
          "label": "Lõuna Sotho"
     },
     "lang_es": {
          "label": "Spanish"
     },
     "lang_su": {
          "label": "Sundanese"
     },
     "lang_sw": {
          "label": "Swahili"
     },
     "lang_ss": {
          "label": "Swazi"
     },
     "lang_sv": {
          "label": "Swedish"
     },
     "lang_tg": {
          "label": "Tajik"
     },
     "lang_ta": {
          "label": "Tamil"
     },
     "lang_tet": {
          "label": "Tetum"
     },
     "lang_th": {
          "label": "Thai"
     },
     "lang_ti": {
          "label": "Tigrinya"
     },
     "lang_tpi": {
          "label": "Tok Pisin"
     },
     "lang_toi": {
          "label": "Tonga"
     },
     "lang_to": {
          "label": "Tongan"
     },
     "lang_lua": {
          "label": "Tshiluba"
     },
     "lang_ts": {
          "label": "Tsonga"
     },
     "lang_tn": {
          "label": "Tswana"
     },
     "lang_tr": {
          "label": "Turkish"
     },
     "lang_tk": {
          "label": "Turkmen"
     },
     "lang_tvl": {
          "label": "Tuvaluan"
     },
     "lang_uk": {
          "label": "Ukrainian"
     },
     "lang_pov": {
          "label": "Upper Guinea Creole"
     },
     "lang_ur": {
          "label": "Urdu"
     },
     "lang_uz": {
          "label": "Uzbek"
     },
     "lang_ve": {
          "label": "Venda"
     },
     "lang_vi": {
          "label": "Vietnamese"
     },
     "lang_xh": {
          "label": "Xhosa"
     },
     "lang_zsl": {
          "label": "Zimbabwean Sign Keel"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Muu"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const etUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Mängimine & Esports",
    Music: "Muusika & J-Pop",
    VTuber: "Virtual YouTuber",
    Tech: "Tech & Coding",
    Art: "Illustration & Disain",
    Cosplay: "Cosplay & Sündmused",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Viimased",
    popular: "Populaarsed",
    oldest: "Oldest",
    public: "Avalik",
    private: "Privaatne",
  },
  badgeRarityLabels: {
    common: "Common",
    rare: "Rare",
    epic: "Epic",
    legendary: "Legendary",
    limited: "Limited",
  },
  profileMascotAvatars: {
    cheerful: "Cheerful Tako",
    gamer: "Gamer Tako",
    music: "Muusika Tako",
    artist: "Kunstnik Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Üldine",
    playback: "Mängija & Danmaku",
    accessibility: "Subtiitrid & UI",
    bug: "Bug & Crash",
    feature: "Funktsioon Suggestion",
    safety: "Ohutus & Privaatsus",
  },
  postComposer: {
    vibes: {
      update: "Uuendus",
      sakuga: "Sakuga",
      music: "Muusika",
      discussion: "Discussion",
      bts: "Behind Scenes",
    },
    templates: {
      release: {
        label: "Väljalase Announcement",
        text: " viimased episood on välja nüüd! Milline scene gave sina chills enim? #newrelease #anime",
      },
      tanya: {
        label: "Küsi Fans",
        text: "Kes gets sinu hääl jaoks parim moment või character see nädal? Jaga sinu thoughts -s kommentaarid! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Kaader--lt-kaader animatsioon breakdown meie lemmik climax scene. motion detail on unreal! #sakuga",
      },
      bts: {
        label: "Behind Scenes",
        text: " sneak peek see nädal’s production process enne heading sisse final render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmed",
      estimated: "Estimated",
      unsupported: "Unsupported",
    },
    severity: {
      critical: "Critical (Blocks Publish)",
      warning: "Hoiatus (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Otse Stuudio Heli Sessioon",
    clip_elephants_reel: "Mecha Animatsioon & 3D Render Reel",
    clip_sakura_concert: "Kuro Matsuri Öö Festival Highlight",
    clip_glacier_expedition: "Ookean & Arctic Pole Documentary",
    clip_vertical_short: "KuroTube Vertical Lühivideod Klipp",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Ookean Waves Slow Motion",
    clip_short_cosplay: "KuroTube Character Costume Teaser",
    clip_bbb_nest: "Classic Hommik Animatsioon Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Nature Klipp",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festival",
    pick_2: "Stuudio Animatsioon Klipp",
    pick_3: "Sakura Lühike Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Ei Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Taasesitus stuttering",
    page_hijacking: "Page hijacking",
    progress_not_working: "Progress bar mitte working",
    black_screen: "Must ekraan",
    av_out_of_sync: "Heli/video välja sünkrooni",
    danmu_not_displayed: "Danmu mitte displayed",
    poor_quality: "Poor video kvaliteet",
  },
  reportReasons: {
    spam: "Rämps või misleading sisu",
    copyright: "Autoriõigus infringement / re-laadi üles",
    harassment: "Hate kõne või harassment",
    inappropriate: "Adult sisu / explicit violence",
    other: "Muu",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Funny",
    amazed: "Amazed",
    moved: "Moved",
    love: "Armastus",
    awesome: "Awesome",
  },
  channelTabs: {
    home: "Kodu",
    video: "Videod",
    short: "Lühivideod",
    live: "Otse",
    playlist: "Esitusloendid",
    posts: "Postitused",
  },
  downloadFilterTabs: {
    all: "Kõik",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Muusika",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtiiter",
      "60FPS": "60FPS",
      Download: "Laadi alla",
      PiP: "PiP",
      Account: "Konto",
    },
    categories: {
      "Account" : "Konto & Profiil",
      "Watching videos": "Taasesitus & 60FPS",
      "Uploading videos": "Looja Stuudio",
      "Comments" : "Kommentaarid & Danmaku",
      "Security & privacy": "Turvalisus & Privaatsus",
      "Technical issues": "Bugs & Tehniline",
      " Other" : "Muu",
    },
    topicSettingsMap: {
      "Video Playback": "Taasesitus Seaded",
      "Accessibility & Display": "Accessibility Seaded",
      "Library & Offline": "Laadi alla Seaded",
      "Notifications & Digest": "Teavitus Seaded",
      "Security & Privacy": "Turvalisus & Privaatsus",
      "Anti-Harassment & Safety": "Kommentaar Ohutus",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Seaded",
      "Account & Profile": "Konto Seaded",
      "Subscriptions & Feed": "Feed Seaded",
      "Creator Studio": "Ava Looja Stuudio",
      "KuroShorts" : "Ava KuroShorts",
      "Technical Support": "Abi & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Soovitatud",
    popular: "Populaarsed",
    latest: "Viimased",
    following: "Jälgitavad",
  },
  memoriesTimezones: {
     "Pacific/Niue": "Niue (GMT: -11)",
     "Pacific/Pago_Pago": "Pago Pago (GMT: -11)",
     "America/Adak": "Adak (GMT: -10)",
     "Pacific/Honolulu": "Honolulu (GMT: -10)",
     "Pacific/Rarotonga": "Rarotonga (GMT: -10)",
     "Pacific/Tahiti": "Tahiti (GMT: -10)",
     "Pacific/Marquesas": "Marquesas (GMT: -9:30)",
     "America/Anchorage": "Anchorage (GMT: -9)",
     "America/Juneau": "Juneau (GMT: -9)",
     "America/Metlakatla": "Metlakatla (GMT: -9)",
     "America/Nome": "Nome (GMT: -9)",
     "America/Sitka": "Sitka (GMT: -9)",
     "America/Yakutat": "Yakutat (GMT: -9)",
     "Pacific/Gambier": "Gambier (GMT: -9)",
     "America/Los_Angeles": "Los Angeles (GMT: -8)",
     "America/Tijuana": "Tijuana (GMT: -8)",
     "America/Vancouver": "Vancouver (GMT: -8)",
     "Pacific/Pitcairn": "Pitcairn (GMT: -8)",
     "America/Boise": "Boise (GMT: -7)",
     "America/Cambridge_Bay": "Cambridge Bay (GMT: -7)",
     "America/Ciudad_Juarez": "Ciudad Juarez (GMT: -7)",
     "America/Dawson": "Dawson (GMT: -7)",
     "America/Dawson_Creek": "Dawson Creek (GMT: -7)",
     "America/Denver": "Denver (GMT: -7)",
     "America/Edmonton": "Edmonton (GMT: -7)",
     "America/Fort_Nelson": "Fort Nelson (GMT: -7)",
     "America/Hermosillo": "Hermosillo (GMT: -7)",
     "America/Inuvik": "Inuvik (GMT: -7)",
     "America/Mazatlan": "Mazatlan (GMT: -7)",
     "America/Phoenix": "Phoenix (GMT: -7)",
     "America/Whitehorse": "Whitehorse (GMT: -7)",
     "America/Bahia_Banderas": "Bahia Banderas (GMT: -6)",
     "America/Belize": "Belize (GMT: -6)",
     "America/Chicago": "Chicago (GMT: -6)",
     "America/Chihuahua": "Chihuahua (GMT: -6)",
     "America/Costa_Rica": "Costa Rica (GMT: -6)",
     "America/El_Salvador": "El Salvador (GMT: -6)",
     "America/Guatemala": "Guatemala (GMT: -6)",
     "America/Indiana/Knox": "Knox (GMT: -6)",
     "America/Indiana/Tell_City": "Tell City (GMT: -6)",
     "America/Managua": "Managua (GMT: -6)",
     "America/Matamoros": "Matamoros (GMT: -6)",
     "America/Menominee": "Menominee (GMT: -6)",
     "America/Merida": "Merida (GMT: -6)",
     "America/Mexico_City": "Mexico City (GMT: -6)",
     "America/Monterrey": "Monterrey (GMT: -6)",
     "America/North_Dakota/Beulah": "Beulah (GMT: -6)",
     "America/North_Dakota/Center": "Center (GMT: -6)",
     "America/North_Dakota/New_Salem": "New Salem (GMT: -6)",
     "America/Ojinaga": "Ojinaga (GMT: -6)",
     "America/Rankin_Inlet": "Rankin Inlet (GMT: -6)",
     "America/Regina": "Regina (GMT: -6)",
     "America/Resolute": "Resolute (GMT: -6)",
     "America/Swift_Current": "Swift Current (GMT: -6)",
     "America/Tegucigalpa": "Tegucigalpa (GMT: -6)",
     "America/Winnipeg": "Winnipeg (GMT: -6)",
     "Pacific/Galapagos": "Galapagos (GMT: -6)",
     "America/Bogota": "Bogota (GMT: -5)",
     "America/Cancun": "Cancun (GMT: -5)",
     "America/Detroit": "Detroit (GMT: -5)",
     "America/Eirunepe": "Eirunepe (GMT: -5)",
     "America/Grand_Turk": "Grand Turk (GMT: -5)",
     "America/Guayaquil": "Guayaquil (GMT: -5)",
     "America/Havana": "Havana (GMT: -5)",
     "America/Indiana/Indianapolis": "Indianapolis (GMT: -5)",
     "America/Indiana/Marengo": "Marengo (GMT: -5)",
     "America/Indiana/Petersburg": "Petersburg (GMT: -5)",
     "America/Indiana/Vevay": "Vevay (GMT: -5)",
     "America/Indiana/Vincennes": "Vincennes (GMT: -5)",
     "America/Indiana/Winamac": "Winamac (GMT: -5)",
     "America/Iqaluit": "Iqaluit (GMT: -5)",
     "America/Jamaica": "Jamaica (GMT: -5)",
     "America/Kentucky/Louisville": "Louisville (GMT: -5)",
     "America/Kentucky/Monticello": "Monticello (GMT: -5)",
     "America/Lima": "Lima (GMT: -5)",
     "America/New_York": "New York (GMT: -5)",
     "America/Panama": "Panama (GMT: -5)",
     "America/Port-au-Prince": "Port-au-Prince (GMT: -5)",
     "America/Rio_Branco": "Rio Branco (GMT: -5)",
     "America/Toronto": "Toronto (GMT: -5)",
     "Pacific/Easter": "Easter (GMT: -5)",
     "America/Barbados": "Barbados (GMT: -4)",
     "America/Boa_Vista": "Boa Vista (GMT: -4)",
     "America/Campo_Grande": "Campo Grande (GMT: -4)",
     "America/Caracas": "Caracas (GMT: -4)",
     "America/Cuiaba": "Cuiaba (GMT: -4)",
     "America/Glace_Bay": "Glace Bay (GMT: -4)",
     "America/Goose_Bay": "Goose Bay (GMT: -4)",
     "America/Guyana": "Guyana (GMT: -4)",
     "America/Halifax": "Halifax (GMT: -4)",
     "America/La_Paz": "La Paz (GMT: -4)",
     "America/Manaus": "Manaus (GMT: -4)",
     "America/Martinique": "Martinique (GMT: -4)",
     "America/Moncton": "Moncton (GMT: -4)",
     "America/Porto_Velho": "Porto Velho (GMT: -4)",
     "America/Puerto_Rico": "Puerto Rico (GMT: -4)",
     "America/Santo_Domingo": "Santo Domingo (GMT: -4)",
     "America/Thule": "Thule (GMT: -4)",
     "Atlantic/Bermuda": "Bermuda (GMT: -4)",
     "America/St_Johns": "St Johns (GMT: -3:30)",
     "America/Araguaina": "Araguaina (GMT: -3)",
     "America/Argentina/Buenos_Aires": "Buenos Aires (GMT: -3)",
     "America/Argentina/Catamarca": "Catamarca (GMT: -3)",
     "America/Argentina/Cordoba": "Cordoba (GMT: -3)",
     "America/Argentina/Jujuy": "Jujuy (GMT: -3)",
     "America/Argentina/La_Rioja": "La Rioja (GMT: -3)",
     "America/Argentina/Mendoza": "Mendoza (GMT: -3)",
     "America/Argentina/Rio_Gallegos": "Rio Gallegos (GMT: -3)",
     "America/Argentina/Salta": "Salta (GMT: -3)",
     "America/Argentina/San_Juan": "San Juan (GMT: -3)",
     "America/Argentina/San_Luis": "San Luis (GMT: -3)",
     "America/Argentina/Tucuman": "Tucuman (GMT: -3)",
     "America/Argentina/Ushuaia": "Ushuaia (GMT: -3)",
     "America/Asuncion": "Asuncion (GMT: -3)",
     "America/Bahia": "Bahia (GMT: -3)",
     "America/Belem": "Belem (GMT: -3)",
     "America/Cayenne": "Cayenne (GMT: -3)",
     "America/Coyhaique": "Coyhaique (GMT: -3)",
     "America/Fortaleza": "Fortaleza (GMT: -3)",
     "America/Maceio": "Maceio (GMT: -3)",
     "America/Miquelon": "Miquelon (GMT: -3)",
     "America/Montevideo": "Montevideo (GMT: -3)",
     "America/Paramaribo": "Paramaribo (GMT: -3)",
     "America/Punta_Arenas": "Punta Arenas (GMT: -3)",
     "America/Recife": "Recife (GMT: -3)",
     "America/Santarem": "Santarem (GMT: -3)",
     "America/Santiago": "Santiago (GMT: -3)",
     "America/Sao_Paulo": "Sao Paulo (GMT: -3)",
     "Antarctica/Palmer": "Palmer (GMT: -3)",
     "Antarctica/Rothera": "Rothera (GMT: -3)",
     "Atlantic/Stanley": "Stanley (GMT: -3)",
     "America/Noronha": "Noronha (GMT: -2)",
     "America/Nuuk": "Nuuk (GMT: -2)",
     "America/Scoresbysund": "Scoresbysund (GMT: -2)",
     "Atlantic/South_Georgia": "South Georgia (GMT: -2)",
     "Atlantic/Azores": "Azores (GMT: -1)",
     "Atlantic/Cape_Verde": "Cape Verde (GMT: -1)",
     "Africa/Abidjan": "Abidjan (GMT: +0)",
     "Africa/Bissau": "Bissau (GMT: +0)",
     "Africa/Monrovia": "Monrovia (GMT: +0)",
     "Africa/Sao_Tome": "Sao Tome (GMT: +0)",
     "America/Danmarkshavn": "Danmarkshavn (GMT: +0)",
     "Antarctica/Troll": "Troll (GMT: +0)",
     "Atlantic/Canary": "Canary (GMT: +0)",
     "Atlantic/Faroe": "Faroe (GMT: +0)",
     "Atlantic/Madeira": "Madeira (GMT: +0)",
     "Europe/Dublin": "Dublin (GMT: +0)",
     "Europe/Lisbon": "Lisbon (GMT: +0)",
     "Europe/London": "London (GMT: +0)",
     "Africa/Algiers": "Algiers (GMT: +1)",
     "Africa/Casablanca": "Casablanca (GMT: +1)",
     "Africa/Ceuta": "Ceuta (GMT: +1)",
     "Africa/El_Aaiun": "El Aaiun (GMT: +1)",
     "Africa/Lagos": "Lagos (GMT: +1)",
     "Africa/Ndjamena": "Ndjamena (GMT: +1)",
     "Africa/Tunis": "Tunis (GMT: +1)",
     "Europe/Andorra": "Andorra (GMT: +1)",
     "Europe/Belgrade": "Belgrade (GMT: +1)",
     "Europe/Berlin": "Berlin (GMT: +1)",
     "Europe/Brussels": "Brussels (GMT: +1)",
     "Europe/Budapest": "Budapest (GMT: +1)",
     "Europe/Gibraltar": "Gibraltar (GMT: +1)",
     "Europe/Madrid": "Madrid (GMT: +1)",
     "Europe/Malta": "Malta (GMT: +1)",
     "Europe/Paris": "Paris (GMT: +1)",
     "Europe/Prague": "Prague (GMT: +1)",
     "Europe/Rome": "Rome (GMT: +1)",
     "Europe/Tirane": "Tirane (GMT: +1)",
     "Europe/Vienna": "Vienna (GMT: +1)",
     "Europe/Warsaw": "Warsaw (GMT: +1)",
     "Europe/Zurich": "Zurich (GMT: +1)",
     "Africa/Cairo": "Cairo (GMT: +2)",
     "Africa/Johannesburg": "Johannesburg (GMT: +2)",
     "Africa/Juba": "Juba (GMT: +2)",
     "Africa/Khartoum": "Khartoum (GMT: +2)",
     "Africa/Maputo": "Maputo (GMT: +2)",
     "Africa/Tripoli": "Tripoli (GMT: +2)",
     "Africa/Windhoek": "Windhoek (GMT: +2)",
     "Asia/Beirut": "Beirut (GMT: +2)",
     "Asia/Famagusta": "Famagusta (GMT: +2)",
     "Asia/Gaza": "Gaza (GMT: +2)",
     "Asia/Hebron": "Hebron (GMT: +2)",
     "Asia/Jerusalem": "Jerusalem (GMT: +2)",
     "Asia/Nicosia": "Nicosia (GMT: +2)",
     "Europe/Athens": "Athens (GMT: +2)",
     "Europe/Bucharest": "Bucharest (GMT: +2)",
     "Europe/Chisinau": "Chisinau (GMT: +2)",
     "Europe/Helsinki": "Helsinki (GMT: +2)",
     "Europe/Kaliningrad": "Kaliningrad (GMT: +2)",
     "Europe/Kyiv": "Kyiv (GMT: +2)",
     "Europe/Riga": "Riga (GMT: +2)",
     "Europe/Sofia": "Sofia (GMT: +2)",
     "Europe/Tallinn": "Tallinn (GMT: +2)",
     "Europe/Vilnius": "Vilnius (GMT: +2)",
     "Africa/Nairobi": "Nairobi (GMT: +3)",
     "Asia/Amman": "Amman (GMT: +3)",
     "Asia/Baghdad": "Baghdad (GMT: +3)",
     "Asia/Damascus": "Damascus (GMT: +3)",
     "Asia/Qatar": "Qatar (GMT: +3)",
     "Asia/Riyadh": "Riyadh (GMT: +3)",
     "Europe/Istanbul": "Istanbul (GMT: +3)",
     "Europe/Kirov": "Kirov (GMT: +3)",
     "Europe/Minsk": "Minsk (GMT: +3)",
     "Europe/Moscow": "Moscow (GMT: +3)",
     "Europe/Simferopol": "Simferopol (GMT: +3)",
     "Europe/Volgograd": "Volgograd (GMT: +3)",
     "Asia/Tehran": "Tehran (GMT: +3:30)",
     "Asia/Baku": "Baku (GMT: +4)",
     "Asia/Dubai": "Dubai (GMT: +4)",
     "Asia/Tbilisi": "Tbilisi (GMT: +4)",
     "Asia/Yerevan": "Yerevan (GMT: +4)",
     "Europe/Astrakhan": "Astrakhan (GMT: +4)",
     "Europe/Samara": "Samara (GMT: +4)",
     "Europe/Saratov": "Saratov (GMT: +4)",
     "Europe/Ulyanovsk": "Ulyanovsk (GMT: +4)",
     "Indian/Mauritius": "Mauritius (GMT: +4)",
     "Asia/Kabul": "Kabul (GMT: +4:30)",
     "Antarctica/Mawson": "Mawson (GMT: +5)",
     "Antarctica/Vostok": "Vostok (GMT: +5)",
     "Asia/Almaty": "Almaty (GMT: +5)",
     "Asia/Aqtau": "Aqtau (GMT: +5)",
     "Asia/Aqtobe": "Aqtobe (GMT: +5)",
     "Asia/Ashgabat": "Ashgabat (GMT: +5)",
     "Asia/Atyrau": "Atyrau (GMT: +5)",
     "Asia/Dushanbe": "Dushanbe (GMT: +5)",
     "Asia/Karachi": "Karachi (GMT: +5)",
     "Asia/Oral": "Oral (GMT: +5)",
     "Asia/Qostanay": "Qostanay (GMT: +5)",
     "Asia/Qyzylorda": "Qyzylorda (GMT: +5)",
     "Asia/Samarkand": "Samarkand (GMT: +5)",
     "Asia/Tashkent": "Tashkent (GMT: +5)",
     "Asia/Yekaterinburg": "Yekaterinburg (GMT: +5)",
     "Indian/Maldives": "Maldives (GMT: +5)",
     "Asia/Colombo": "Colombo (GMT: +5:30)",
     "Asia/Kolkata": "Kolkata (GMT: +5:30)",
     "Asia/Kathmandu": "Kathmandu (GMT: +5:45)",
     "Asia/Bishkek": "Bishkek (GMT: +6)",
     "Asia/Dhaka": "Dhaka (GMT: +6)",
     "Asia/Omsk": "Omsk (GMT: +6)",
     "Asia/Thimphu": "Thimphu (GMT: +6)",
     "Asia/Urumqi": "Urumqi (GMT: +6)",
     "Indian/Chagos": "Chagos (GMT: +6)",
     "Asia/Yangon": "Yangon (GMT: +6:30)",
     "Antarctica/Davis": "Davis (GMT: +7)",
     "Asia/Bangkok": "Bangkok (GMT: +7)",
     "Asia/Barnaul": "Barnaul (GMT: +7)",
     "Asia/Ho_Chi_Minh": "Ho Chi Minh (GMT: +7)",
     "Asia/Hovd": "Hovd (GMT: +7)",
     "Asia/Jakarta": "Jakarta (GMT: +7)",
     "Asia/Krasnoyarsk": "Krasnoyarsk (GMT: +7)",
     "Asia/Novokuznetsk": "Novokuznetsk (GMT: +7)",
     "Asia/Novosibirsk": "Novosibirsk (GMT: +7)",
     "Asia/Pontianak": "Pontianak (GMT: +7)",
     "Asia/Tomsk": "Tomsk (GMT: +7)",
     "Antarctica/Casey": "Casey (GMT: +8)",
     "Asia/Hong_Kong": "Hong Kong (GMT: +8)",
     "Asia/Irkutsk": "Irkutsk (GMT: +8)",
     "Asia/Kuching": "Kuching (GMT: +8)",
     "Asia/Macau": "Macau (GMT: +8)",
     "Asia/Makassar": "Makassar (GMT: +8)",
     "Asia/Manila": "Manila (GMT: +8)",
     "Asia/Shanghai": "Shanghai (GMT: +8)",
     "Asia/Singapore": "Singapore (GMT: +8)",
     "Asia/Taipei": "Taipei (GMT: +8)",
     "Asia/Ulaanbaatar": "Ulaanbaatar (GMT: +8)",
     "Australia/Perth": "Perth (GMT: +8)",
     "Australia/Eucla": "Eucla (GMT: +8:45)",
     "Asia/Chita": "Chita (GMT: +9)",
     "Asia/Dili": "Dili (GMT: +9)",
     "Asia/Jayapura": "Jayapura (GMT: +9)",
     "Asia/Khandyga": "Khandyga (GMT: +9)",
     "Asia/Pyongyang": "Pyongyang (GMT: +9)",
     "Asia/Seoul": "Seoul (GMT: +9)",
     "Asia/Tokyo": "Tokyo (GMT: +9)",
     "Asia/Yakutsk": "Yakutsk (GMT: +9)",
     "Pacific/Palau": "Palau (GMT: +9)",
     "Australia/Darwin": "Darwin (GMT: +9:30)",
     "Asia/Ust-Nera": "Ust-Nera (GMT: +10)",
     "Asia/Vladivostok": "Vladivostok (GMT: +10)",
     "Australia/Brisbane": "Brisbane (GMT: +10)",
     "Australia/Lindeman": "Lindeman (GMT: +10)",
     "Pacific/Guam": "Guam (GMT: +10)",
     "Pacific/Port_Moresby": "Port Moresby (GMT: +10)",
     "Australia/Adelaide": "Adelaide (GMT: +10:30)",
     "Australia/Broken_Hill": "Broken Hill (GMT: +10:30)",
     "Antarctica/Macquarie": "Macquarie (GMT: +11)",
     "Asia/Magadan": "Magadan (GMT: +11)",
     "Asia/Sakhalin": "Sakhalin (GMT: +11)",
     "Asia/Srednekolymsk": "Srednekolymsk (GMT: +11)",
     "Australia/Hobart": "Hobart (GMT: +11)",
     "Australia/Lord_Howe": "Lord Howe (GMT: +11)",
     "Australia/Melbourne": "Melbourne (GMT: +11)",
     "Australia/Sydney": "Sydney (GMT: +11)",
     "Pacific/Bougainville": "Bougainville (GMT: +11)",
     "Pacific/Efate": "Efate (GMT: +11)",
     "Pacific/Guadalcanal": "Guadalcanal (GMT: +11)",
     "Pacific/Kosrae": "Kosrae (GMT: +11)",
     "Pacific/Noumea": "Noumea (GMT: +11)",
     "Asia/Anadyr": "Anadyr (GMT: +12)",
     "Asia/Kamchatka": "Kamchatka (GMT: +12)",
     "Pacific/Fiji": "Fiji (GMT: +12)",
     "Pacific/Kwajalein": "Kwajalein (GMT: +12)",
     "Pacific/Nauru": "Nauru (GMT: +12)",
     "Pacific/Norfolk": "Norfolk (GMT: +12)",
     "Pacific/Tarawa": "Tarawa (GMT: +12)",
     "Pacific/Apia": "Apia (GMT: +13)",
     "Pacific/Auckland": "Auckland (GMT: +13)",
     "Pacific/Fakaofo": "Fakaofo (GMT: +13)",
     "Pacific/Kanton": "Kanton (GMT: +13)",
     "Pacific/Tongatapu": "Tongatapu (GMT: +13)",
     "Pacific/Chatham": "Chatham (GMT: +13:45)",
     "Pacific/Kiritimati": "Kiritimati (GMT: +14)",
     UTC: "UTC",
  },
  notificationFilters: {
    all: "Kõik",
    comments: "Kommentaarid",
    mentions: "Mentions",
    subscriptions: "Jälgitavad",
  },
  rewardsTabs: {
    overview: "Kontrolli--s",
    missions: "Missioonid",
    badges: "Märgid",
  },
  seriesWatchlistLabels: {
    watching: "Vaatamine",
    plan_to_watch: "Plan juurde Vaata",
    completed: "Lõpetatud",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Konto & Wellbeing",
    alerts: "Teavitused & Messaging",
    preferences: "Eelistused & Taasesitus",
    support: "Tugi & Policies",
  },
  shopPage: {
    categories: {
      all: "Kõik",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
      sticker_pack: "Kleebised",
      consumable: "Utility Items",
    },
    sortOptions: {
      featured: "Esiletõstetud",
      price_asc: "Low Hind",
      price_desc: "High Hind",
      rarity: "Parimad Rarity",
    },
    mascotExpressions: {
      happy: "Õnnelik",
      excited: "Excited",
      angry: "Angry",
      sad: "Kurb",
      love: "Armastus",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Scared",
      sleeping: "Sleepy",
      "thumbs-up": "Nice",
      costume: "Vaikimisi",
    },
    frameBackdrops: {
      void: "Tume",
      ocean: "Ookean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video stuttering / buffering",
    audioSync: "Heli välja sünkrooni",
    blurry: "Blurry video kvaliteet",
    subtitles: "Mismatched subtiitrid",
    buttons: "Nupud mitte responding",
    layout: "Ekraan paigutus probleem",
  },
} as const;

export const etSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: Suur Buck Bunny 4K 60fps — Blender Ava-Source Animated Film.",
      timeAgo: "16 tundi ago",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Fast Motion Testi 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 tundi ago",
    },
    n3: {
      author: "Jaoks Sina",
      title: "Jaoks Sina",
      message: "Aurora Borealis Aeg-Lapse — Põhja Lights Roheline Taevas 1080p",
      timeAgo: "35 mins ago",
    },
    n4: {
      author: "Jaoks Sina",
      title: "Jaoks Sina",
      message: "Hyperbubble — Synthesizer jaoks Christmas [Official MV HD]",
      timeAgo: "7 tundi ago",
    },
    n5: {
      author: "Sina received 6 meeldimised",
      title: "Sina received 6 meeldimised",
      message: "\" 60 FPS animatsioon detail on super crisp!\" -l Suur Buck Bunny 4K",
      timeAgo: "2 tundi ago",
    },
    n6: {
      author: "KuroTube Süsteem",
      title: "KuroTube Uuendus v1.1.7",
      message: "4K & 240 FPS video catalog ja multi-aken tugi on nüüd aktiivne!",
      timeAgo: "4 tundi ago",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied juurde sinu kommentaar: \"Totally agree, Kevad mets scene on stunning!\"",
      timeAgo: "1 päev ago",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned sina -s kommentaar: \"@takokuro kontrolli välja see 240 FPS demo\"",
      timeAgo: "2 päeva ago",
    },
    welcome: {
      senderName: "KuroTube Süsteem",
      title: "Tere tulemast juurde KuroTube!",
      message: "Sinu looja konto on valmis. Explore profiil funktsioonid, analüütika, ja laadi üles sinu parim töö.",
    },
  },
  simulatedNotifications: {
    justNow: "Lihtsalt nüüd",
    uploadSintel: "Uploaded: Sintel 1080p Blender Ava Film Review!",
    mentionFractal: "Mentioned sina -s kommentaar: \"@takokuro kontrolli välja see uus 4K 50fps fractal!\"",
    premiereWildlife: "Started 4K 60FPS Premiere: Maailm Wildlife Documentary",
    likedSynth: "Meeldinud sinu kommentaar: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Lihtsalt nüüd",
    yesterday: "Eile",
    lastWeek: "Viimane nädal",
    lastMonth: "Viimane kuu",
    today: "Täna",
    secondsAgo: "{count}s ago",
    minutesAgo: "{count} mins ago",
    hoursAgo: "{count} tundi ago",
    daysAgo: "{count} päeva ago",
    weeksAgo: "{count} weeks ago",
    monthsAgo: "{count} months ago",
    yearsAgo: "{count} years ago",
  },
  notificationDigest: {
    forYou: "Jaoks Sina",
    receivedLikes: "Sina received {count} meeldimised",
    dailyDigest: "Igapäevane Digest",
    weeklyDigest: "Iganädalane Digest",
    digestSummary: "Digest Kokkuvõte",
    digestSuffix: "Digest",
    digestCount: "{cadence} Digest: {count} uuendused",
    updatesFromChannels: "{count} uuendused -st {channels} kanalid ({cadence}).",
    noNewUpdates: "Ei uus uuendused jaoks {cadence} digest ({period}).",
    uploadedPrefix: "Uploaded: ",
    mentionedPrefix: "Mentioned sina -s kommentaar: ",
    repliedPrefix: "Replied juurde sinu kommentaar: ",
    likedPrefix: "Meeldinud sinu kommentaar: ",
    premierePrefix: "Started 4K 60FPS Premiere: ",
    summaryUpdates: "Sina on {count} uuendused -s see kokkuvõte.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Hääl Boost",
    bass_boost: "Bass Boost",
    concert: "Concert",
    night: "Öö Mode",
  },
  shortcutActions: {
    play_pause: "Esita / Paus",
    seek_back: "Seek Backward",
    seek_forward: "Seek Forward",
    mute: "Vaigista Heli",
    fullscreen: "Täisekraan",
    theater: "Theater Mode",
    captions: "Subtiitrid / Subtiitrid",
    danmaku: "Lülita Danmaku",
    pip: "Pilt--s-Pilt",
    volume_up: "Helitugevus Üles",
    volume_down: "Helitugevus Alla",
    help: "Klaviatuur Shortcuts",
  },
  helpCategories: {
    All: "Kõik",
    "Accessibility & Display": "Accessibility & Kuva",
    "Account & Profile": "Konto & Profiil",
    "Anti-Harassment & Safety": "Anti-Harassment & Ohutus",
    "Technical Support": "Tehniline Tugi",
    "Interaction & Community": "Interaction & Kogukond",
    "Security & Privacy": "Turvalisus & Privaatsus",
    "Clips" : "Klipid",
    "Clips, Notes & X-Ray": "Klipid, Notes & X-Ray",
    "Library & Offline": "Teek & Võrguühenduseta",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Tellimused & Feed",
    "Time Management & Wellbeing": "Aeg Management & Wellbeing",
    "Getting Started & Navigation": "Getting Started & Navigeerimine",
    "Study Mode": "Study Mode",
    "Study Mode, Series & Circles": "Study Mode, Sari & Circles",
    "My KuroCoin & Monetization": "Minu KuroCoin & Monetization",
    "Notifications & Digest": "Teavitused & Digest",
    "Video Playback": "Video Taasesitus",
    "Search & Personalization": "Otsing & Personalization",
    "Creator Studio": "Looja Stuudio",
  },
  seedUsers: {
    adminBio: "Official KuroTube Platform administrator. Overseeing kogukond ohutus ja stability.",
    creatorBio: "Official KuroTube Looja kanal. Releasing kvaliteet sisu iga Laupäev!",
    modBio: "KuroTube kogukond moderaator.",
    viewerBio: "Hardcore anime fan & loyal KuroTube vaataja.",
  },
  demoSeed: {
    deletingProgress: "Removing demo dokumendid -s {collection}...",
    deletingMediaProgress: "Cleaning üles media failid -s Salvestusruum /demo/...",
    deletingDone: "Tehtud! Eemaldatud {deletedDocs} dokumendid ja {deletedFiles} /demo/ failid.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Kokkuvõte & Outro",
    danmakuSmooth: "Native {quality} • {fps} FPS voog on silky smooth!",
    danmakuSync: "Heli ja visuals on perfectly synced!",
    pinnedComment: "Official ava-licensed {quality} ({fps} FPS) voog — plays smoothly right away!",
    demoGenerationAborted: "Demo andmed generation oli canceled.",
    preparingUsers: "Preparing demo vaataja konto {index}/{total}: {name}",
    preparingChannels: "Preparing demo kanal {index}/{total}: {name}",
    preparingVideos: "Preparing video {index}/{total}: {title}...",
    preparingShorts: "Preparing Lühike {index}/{total}: {title}...",
    preparingBanners: "Preparing esiletõstetud banners & demo esitusloend...",
    fillDone: "Tehtud! {videos} 16:9 ava-source videod & {shorts} Lühivideod on valmis juurde vaata.",
    playlistTitle: "Autoriõigus-Tasuta Video Kogumik: 4K 60fps, 240fps & Animatsioon",
    playlistDesc: "Curated esitusloend ava-source Blender 4K films, 240 FPS motion benchmarks, CC--lt MVs, ja nature explorations.",
    banners: {
      b1Title: "Suur Buck Bunny 4K 60fps — CC--lt Ava Film",
      b1Subtitle: "Vaata Blender Foundation 3D animatsioon -s Ultra HD 4K 60 FPS või andmed-saving 360p.",
      b2Title: "Muusika Zone: Hyperbubble Synth MV & CC--lt Performances",
      b2Subtitle: "Enjoy official Creative Commons analog synthesizer muusika videod koos crisp heli.",
      b3Title: "240 FPS Motion Lab & 4K Maailm Scenery",
      b3Subtitle: "Benchmark mängija koos native 240 FPS streams, 4K 50 FPS fractals, ja Full HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Tere tulemast juurde KuroTube: {title}",
    opening: "Opening sequence featuring crisp visual framing ja balanced heli.",
    mainScene: "Presenting main scene synchronized accurately koos taasesitus.",
    motionClarity: "Notice motion clarity, värv grading, ja smooth scene transitions.",
    adaptivePlayback: "Adaptive taasesitus keeps subtiitrid tightly aligned koos iga timestamp.",
    switchTracks: "Lülitu vahel Demo tracks või AI translations anytime -st subtiiter menüü.",
    closing: "Approaching closing segment ja kokkuvõte highlights.",
    thanks: "Thank sina jaoks vaatamine {title} -l KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: " cyberpunk ookean explorer's expedition through sunken tower ruins juurde recover lost fragments maailm mälu.",
    serSakuraSynopsis: " musical anime sari teave electronic synth producer duo blending traditional melodies koos modern beats.",
    ssnAzure1Synopsis: " beginning descent sisse esimene abyssal zone.",
    ssnAzure2Synopsis: "Confrontation juures tower core juures 8,000 meters depth.",
    epAz101Title: "Gate Sinine Ookean",
    epAz101Synopsis: "Kuro unseals esimene ookean tower ja discovers mysterious vocal signal.",
    epAz102Title: "Echoes -s Glass Corridor",
    epAz102Synopsis: "Esimene encounter koos guardian underwater corridor.",
    epAz201Title: "Awakening Neon Reactor",
    epAz201Synopsis: "Entering sekund season koos uus navigeerimine süsteem ja twin challenges.",
    epSk101Title: "Esimene Note -s Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance juures dusk.",
    relAzEp3Title: "Symphony Deep Praegune",
    relSkEp2Title: "Kevad Öö Resonance",
    relAzEp4Title: "Hele juures Trench's Lõpp",
    reqJaNote: "Full Japanese subtiitrid needed koos opening dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing jaoks episood 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Choose dive route jaoks järgmine scene:",
    ievChoiceCorridor: "Sisene Glass Corridor (0:14)",
    ievChoiceReactor: "Dive sisse Neon Reactor (0:02)",
    ievQuizTitle: "Ookean Lore Quiz",
    ievQuizPrompt: "Mis on main energy source inside Deep Azure Tower?",
    ievQuizExplanation: " Sinine Resonance Core maintains deep-meri pressure stability.",
    ievQuizChoiceA: "Sinine Resonance Core",
    ievQuizChoiceB: "Punane Volcanic Crystal",
    ievQuizChoiceC: "Lõuna Pilv Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Behind scenes Episood 02 \"Starlight Journey\": sunset taevas coloring ja neon glow lighting on nüüd entered final compositing. Thank sina kõik jaoks sinu patience!",
      createdAt: "2h ago",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animatsioon",
          text: " lighting gradients vaata so alive! Ei saa wait jaoks väljalase.",
          time: "1h ago",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Saab seal olema behind--scenes breakdown -st compositing meeskond too?",
          time: "42m ago",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Abi us pick lõpp--kuu special -l KuroTube! winning option saab mine straight sisse production koos stuudio meeskond järgmine nädal.",
      createdAt: "1d ago",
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
          text: "Voted jaoks Acoustic Remiks MV! On had original -l repeat.",
          time: "18h ago",
        },
      ],
    },
    {
      id: "demo_c3",
      text: " taust score ja opening teema archive jaoks \"Neo Tokyo Unistus\" on nüüd saadaval -s master heli kvaliteet directly inside kanal esitusloendid.",
      createdAt: "4d ago",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: " bass mastering ja ambient pads sound crystal tühjenda -l headphones.",
          time: "3d ago",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 jälgijad together koos kogukond! Iga kommentaar, piece tagasiside, ja näita tugi fuels meie commitment juurde independent animatsioon kvaliteet.",
      createdAt: "1w ago",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Kunst",
          text: "Congrats -l milestone! Hoia creating jaoks animatsioon kogukond.",
          time: "5d ago",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Meie on preparing uus multi-keel subtiiter tugi jaoks meie classic episood archive. Drop ükskõik milline keel taotlused või glossary fixes sina tahan added allpool.",
      createdAt: "2w ago",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesian ja Japanese subtiitrid would olema super helpful jaoks studying!",
          time: "1w ago",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Jaanuar",
      "Veebruar",
      "Märts",
      "Aprill",
      "Mai",
      "Juuni",
      "Juuli",
      "August",
      "September",
      "Oktoober",
      "November",
      "Detsember",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ see tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves sina! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Thank sina jaoks petting me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Õnnelik! (≧▽≦)♡",
      sad: "Kurb... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Full armastus! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: etVideos,
  legal: etLegal,
  zones: etZones,
  settingsSchema: etSettingsSchema,
  helpTopics: etHelpTopics,
  catalogs: etCatalogs,
  services: etServices,
  analytics: etAnalytics,
  ui: etUi,
} as const;

export const etDynamic: Record<string, string> = {
  welcomeUser: "Tere tulemast, {username}",
  videosAvailable: "{count} videod saadaval",
  downloadedFile: "Downloaded {fileName}",
  externalLinkWarning: "Sina on leaving {brand} jaoks third-party site. Tee sure sina trust see domain enne entering personal teave või passwords.",
  channelNoVideosInCategory: "Ei videod leitud -s \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Watched {yearsAgo} aasta ago",
  memoriesWatchedYearsAgoOther: "{channelName} • Watched {yearsAgo} years ago",
  memoriesYearsAgoGroupOne: "{yearsAgo} Aasta Ago ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Years Ago ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Aasta Ago • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Years Ago • {year}",
  memoriesItemCountOne: "{count} mälu",
  memoriesItemCountOther: "{count} memories",
  wantTo: "Tahan juurde {resolvedAction}?",
  stepOf3AccountPersonalization: "Step {step} 3: Konto Personalization",
  copiedToClipboard: "{label} copied juurde clipboard",
  views: "{formattedViews} vaatamised",
  followers: "{formattedSubs} jälgijad",
  posts: "{channelTitle} Postitused",
  postsBy: "Postitused -lt {channelTitle}",
  voted: "Voted: {label}",
  inviteCodeCopied: "Kutsu kood {inviteCode} copied!",
  approved: "{displayName} heaks kiidetud.",
  roleChangedTo: "Role muudetud juurde {nextRole}.",
  feedUrlCopied: "{format} feed URL copied",
  xmlFileDownloaded: "{format} XML fail downloaded",
  subscribeRssOrAtomFor: "Subscribe RSS või Atom jaoks {targetTitle}",
  rssAtomFeed: "RSS & Atom Feed {targetTitle}",
  totalPublicItems: "Total avalik items: {totalItems}",
  xmlPreview: "XML Preview ({format})",
  downloadXml: "Laadi alla.{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Impordi: +{subscribedCount} followed, {duplicateCount} duplicate, {failedCount} ebaõnnestus",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation aktiivne • Max {value1} outlines per impordi",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} extra outlines exceeded {maxLimit} limit ja olid skipped.",
  confirmImportChannels: "Kinnita Impordi ({readyCount} Kanalid)",
  importResultSucceededDuplicateFailed: "Impordi Result: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} ebaõnnestus",
  retryFailedItems: "Proovi uuesti {retryableFailedItemsCount} Ebaõnnestus Items",
  guides: "{helpTopicsCount} Juhendid",
  searchFromHelpGuidesEG: "Otsing -st {helpTopicsCount} abi juhendid (e.g. 4K, subtiiter, konto, laadi alla)...",
  tryChangingYourSearchKeywordOr: "Proovi changing sinu otsing keyword või choose teine kategooria -st {helpTopicsCount} saadaval topics.",
  showAll: "Näita Kõik ({helpTopicsCount})",
  steps: "{stepsCount} sammud",
  loadMoreRemaining: "Laadi Rohkem ({visibleCount} remaining)",
  kidsProfileCreated: "Kids profiil \"{kidsName}\" loodud!",
  uploading: "Uploading {bannerProgress}%",
  links: "{linksCount} lingid",
  swappedWith: "Swapped \"{keyName}\" koos \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut uuendatud juurde \"{keyName}\"",
  lowContrast1451: "Low contrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Turvalisus Score: {score}/100",
  activeSessions: "Aktiivne Sessions ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Sina saab muutus sinu nickname again -s {cooldownDaysLeft} päev(s).",
  cooldownNoteD: "Cooldown note: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Salvesta kuupäev birth as \"{value1}\"?",
  avgMinDaily: "Avg {avgMinutes} min igapäevane",
  everyMin: "Iga {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Saa kõik sinu teavitused as igapäevane digest juures {value1}. Puudutus juurde kohanda kohaletoimetamine aeg.",
  silenceNotificationsDuringTapToCustomize: "Silence teavitused ajal {value1} – {value2}. Puudutus juurde kohanda aeg.",
  currentBrowserPermission: "Praegune Brauser Luba: {notifPerm}",
  browserNotificationPermission: "Brauser teavitus luba: {res}",
  cleared: "Cleared {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "See clears temporary thumbnails, otsing vahemälu, ja runtime caches (~{value1}). Sinu salvestatud võrguühenduseta allalaadimised ja konto sisselogimine jää intact.",
  effectiveCapP: "Effective cap: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Eemalda {count} downloaded video(s) ({value2}) -st see seade? Võrgus bookmarks ja esitusloendid jää intact.",
  feedbackReceivedRefThankYouFor: "Tagasiside received (Ref: {feedbackSubmittedRef}). Thank sina jaoks helping improve KuroTube!",
  updated: "Uuendatud {name}",
  muted: "{authorName} muted.",
  blocked: "{authorName} blokeeritud.",
  postIn: "Postitus -s {circleName}",
  imageAttachments9: "Pilt Attachments ({totalImages}/9)",
  pollOptions5: "Poll Options ({pollOptionsCount}/5)",
  option: "Option {value1}",
  attachScene: "Attach scene {value1}",
  scene: "Scene {value1}",
  startAt: "Alusta juures {formattedTs}",
  experimentStatusUpdated: "Experiment status uuendatud ({action}).",
  passedWithNoCriticalIssuesWarning: "Passed koos ei critical probleemid ({warning} hoiatus(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/eraldusvõime/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limit",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" heaks kiidetud & added as official lugu! (+50 EXP jaoks {contributorName})",
  xRayCardApprovedPublished: "X-Ray Kaart \"{title}\" heaks kiidetud & published.",
  editDetails: "Muuda üksikasjad {title}",
  play: "Esita {title}",
  searchLanguagesEnglishIndonesian: "Otsing {WORLD_LANGUAGESCount}+ languages (English, Indonesian, 日本語, العربية...)",
  close: "Sulge {title}",
  videos: "{value1} videod",
  originalVideoLanguageLanguages: "Original Video Keel ({WORLD_LANGUAGESCount}+ Languages)",
  lyrics: "Sõnad ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Versioon",
  supports1UpToGlobalLanguages: "Supports >1 üles juurde {WORLD_LANGUAGESCount}+ global languages",
  lyrics_2: "Sõnad ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ languages",
  captionValidationCuesMaxChSec: "Caption Validation: {cuesCount} cues • Max {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "Või auto-generate AI Subtiitrid -s ükskõik milline {WORLD_LANGUAGESCount}+ languages:",
  generateAiSubtitles: "Generate AI Subtiitrid ({value1})",
  lines: "{linesCount} lines",
  previewS: "Preview @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Tip: Laadi üles repeatedly juurde lisa üles juurde {WORLD_LANGUAGESCount}+ languages, või vali multiple failid juures once (suffixes meeldib ",
  tipAddVideoVersionsInUp: "Tip: Lisa video versions -s üles juurde {WORLD_LANGUAGESCount}+ languages või laadi üles multiple failid juures once.",
  attachedTracks: "Attached Tracks ({tracksCount})",
  deleteTrack: "Kustuta lugu {label}",
  uploadThumbnailsForUpToViewer: "Laadi üles thumbnails jaoks üles juurde {WORLD_LANGUAGESCount}+ vaataja languages (Valikuline)",
  uploadYourOwnCustomThumbnailImages: "Laadi üles sinu own kohandatud pisipilt pildid per keel (üles juurde {WORLD_LANGUAGESCount}+ global languages). Thumbnails -s feed & mängija automatically match viewer's rakendus või seade keel.",
  addLanguageThumbnailAttached: "Lisa Keel Pisipilt ({entriesCount} attached)",
  replaceThumbnailImage: "Replace Pisipilt Pilt ({selectedLang})",
  thumbnailTranslations: "Pisipilt Translations ({entriesCount})",
  replaceImage: "Replace {langCode} pilt",
  deleteThumbnailTranslation: "Kustuta pisipilt translation {langCode}",
  noActiveWebhookIsSubscribedTo: "Ei aktiivne webhook on subscribed juurde {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) delivered.",
  uploading_2: "Uploading {value1}%...",
  isLiveNow: "{hostName} on otse nüüd!",
  visibilityUpdatedForVideos: "Visibility uuendatud jaoks {selectedIdsCount} videod",
  zoneUpdatedForVideos: "Zone uuendatud jaoks {selectedIdsCount} videod",
  videosDeleted: "{selectedIdsCount} videod kustutatud",
  select: "Vali {title}",
  deleteText: "Kustuta {title}",
  commentsOnYourVideos: "Kommentaarid -l Sinu Videod ({commentsCount})",
  danmakuOnYourVideos: "Danmaku -l Sinu Videod ({danmakuListCount})",
  yourPlaylists: "Sinu Esitusloendid ({playlistsCount})",
  deletePlaylist: "Kustuta esitusloend {title}",
  communityPosts: "Kogukond Postitused ({postsCount})",
  seriesCreated: "Sari \"{title}\" loodud!",
  seasonAdded: "Season {nextNum} added!",
  seasonTitle: "Season {value1} pealkiri",
  remixFrom: "Remiks -st {value1}{title}{value3}",
  audioSpeedX: "Heli: {selectedAudioTitle} ({artist}) • Kiirus {speedMultiplier}x",
  remixOf: "Remiks {title}",
  shortsDurationSeconds15To180: "Lühivideod kestus {durationLimitSec} sekundit (15 juurde 180 sekundit)",
  uploadIsReadyToEditDetails: "Laadi üles \"{title}\" on valmis juurde muuda üksikasjad",
  uploadSPausedTapResumeTo: "{interruptedCount} laadi üles(s) paused. Puudutus Resume juurde jätka salvestatud chunks.",
  languageThumbnailReadyToSave: "Keel pisipilt ({langCode}) valmis juurde salvesta",
  languageThumbnailsReadyToSave: "{addedCount} keel thumbnails valmis juurde salvesta",
  thumbnailTranslationRemoved: "Pisipilt translation ({langCode}) eemaldatud",
  playlistCreated: "Esitusloend \"{title}\" loodud",
  trackAdded: "{type} lugu \"{label}\" added",
  lyricsTrackSaved: "Sõnad lugu \"{label}\" salvestatud!",
  audioDescription: "Heli Kirjeldus {langDisplay}",
  signLanguage: "Sign Keel {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} multi-keel {type} tracks added",
  aiSubtitlesGenerated: "AI subtiitrid ({label}) generated",
  more: "{value1} (+{value2} rohkem)",
  tags: "Tags ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored -lt {paidPromotionBrand}",
  multiLanguage: "Multi-keel ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtiitrid ({value2})",
  tracks: "{audioTracksListCount} tracks ({value2})",
  videos_2: "{videoTracksListCount} videod ({value2})",
  languages_2: "{localizedLangCodesCount} languages ({value2})",
  chapters: "{chaptersCount} chapters • {title}",
  cardsEndScreens: "{videoCardsCount} cards • {endScreensCount} lõpp screens",
  criticalIssuesBlockingPublish: "{criticalCount} critical probleemid blocking publish",
  warnings: "{warningCount} warnings {value2}",
  cardPublishedToXRay: "Kaart \"{title}\" published juurde X-Ray!",
  endSecondsMaxS: "Lõpp (sekundit, max {value1}s)",
  activeChapters: "Aktiivne Chapters ({mergedChaptersCount})",
  communitySuggestions: "Kogukond Suggestions ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Esitusloend \"{title}\" loodud & video salvestatud!",
  scanWithAPhoneCameraTo: "Scan koos telefon kaamera juurde ava video directly{value1}.",
  sendReaction: "Saada {label} reaktsioon",
  capacityParticipantsMinToTalk: "Capacity {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} juurde talk)",
  microphone: "Mikrofon {value1}",
  waitingForOtherParticipantsToJoin: "Waiting jaoks muu participants juurde join (min {VOICE_ROOM_MIN_PEERS} participants jaoks aktiivne call).",
  doneDemoVideosShortsCreated: "Tehtud! {createdVideos} demo videod & {createdShorts} Lühivideod loodud.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} failid kustutatud.",
  feedbackStatusUpdatedTo: "Tagasiside status uuendatud juurde \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" published!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo videod detected. Vajuta ",
  filterShopItems: "Filter {gShopItemsCount} pood items...",
  unfollowed: "Unfollowed {channelTitleText}",
  following: "Jälgitavad {channelTitleText}",
  playing: "Playing: {title}",
  playingShort: "Playing Lühike: {title}",
  videoDownloadedPToOfflineLibrary: "Video downloaded ({effectivePx}p) juurde Võrguühenduseta teek!",
  membersOwner: "{membersCount} liikmed • #{topicTag} • Omanik: {ownerName}",
  shareAPostIn: "Jaga postitus -s {name}...",
  writeAMessageSlowModeS: "Kirjuta sõnum (slow mode {slowModeSec}s)...",
  roomCreated: "Ruum #{name} loodud!",
  circleCreated: "Ring \"{name}\" loodud!",
  membersPosts: "{membersCount} liikmed • {postsCount} postitused • #{topicTag}",
  likeClip: "Meeldib klipp {title}",
  shareClip: "Jaga klipp {title}",
  deleteClip: "Kustuta klipp {title}",
  removedFromOfflineStorage: "\"{title}\" eemaldatud -st võrguühenduseta salvestusruum",
  playingAllOfflineVideosVideos: "Playing kõik võrguühenduseta videod ({filteredVideosCount} videod)",
  offlineSuggestionsMatchingYourQualityPreference: "Võrguühenduseta suggestions matching sinu kvaliteet preference ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Kõik {videosCount} võrguühenduseta videod ({totalUsedFormatted}) saab olema eemaldatud -st kohalik salvestusruum -l see seade.",
  noTopicsMatchedTryAnotherKeyword: "Ei topics matched \"{searchQuery}\". Proovi teine keyword, browse kõik juhendid, või kasuta contact form allpool.",
  browseAllTopics: "Browse Kõik Topics ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Browse Kõik {helpTopicsCount} KuroTube Abi Juhendid",
  exploreFullscreenDirectoryWithCategoryFilters: "Explore täisekraan directory koos {helpCategoriesCount} kategooria filtrid ja instant otsing",
  reportSavedRefThankYou: "Teata salvestatud (Ref: {submittedTicketRef}). Thank sina!",
  guideSteps: "{stepsCount} juhend sammud",
  step: "Step {step}: {title}",
  relatedTopicsIn: "Related Topics -s {value1}",
  noNonDemoActivityHistoryYet: "Ei non-demo tegevus ajalugu veel -s {year}. Vaata original uploaded videod, loo klipid, või salvesta notes juurde automatically fill sinu KuroWrapped.",
  versionUpdated: "Versioon {value1} · Uuendatud {value2}",
  memoriesFromPastYearS: "{totalItems} memories -st {groupsCount} past aasta(s)",
  noMemoriesForYet: "Ei memories jaoks {monthDayLabel} veel",
  noMemoriesInThisCategoryFor: "Ei memories -s see kategooria jaoks {monthDayLabel}.",
  memoryCardPreview: "Mälu Kaart Preview {year}",
  blocked_2: "{name} blokeeritud.",
  notificationsFromMuted: "Teavitused -st \"{author}\" muted",
  channelRuleForUpdated: "Kanal rule jaoks {author} uuendatud.",
  noNotificationsFoundFor: "Ei teavitused leitud jaoks \"{searchKeyword}\".",
  muteNotifications: "Vaigista {author} teavitused",
  hiddenVideos: "Peidetud Videod ({vaultVideoIdsCount})",
  hiddenPlaylists: "Peidetud Esitusloendid ({vaultPlaylistIdsCount})",
  backTo: "Tagasi juurde {backLabel}",
  duetFrom: "Duet -st {originalChannelName}",
  comments: "Kommentaarid ({commentsCount})",
  maximumSourceResolution: "Maximum source eraldusvõime ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Vali video jaoks {label}",
  pause: "Paus {label}",
  unmute: "Unmute {label}",
  speed: "Kiirus {label}",
  mascotAnimation: "Maskoti animatsioon {value1}",
  expressionSelected: "Expression selected: {expr}",
  postsDiscussingThisTopic: "{postsCount} postitused discussing see topic",
  noPostsYetFor: "Ei postitused veel jaoks #{cleanTag}",
  beTheFirstToStartA: "Olema esimene juurde alusta discussion koos #{cleanTag}.",
  limitM: "Limit {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Igapäevane limit {dailyLimitMinutes} minutit reached täna. Consider taking lühike break.",
  gentleReminderAfterExceedingDailyDuration: "Gentle reminder pärast exceeding igapäevane kestus ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro Break Reminder ({breakIntervalMinutes} min)",
  switchedTo: "Switched juurde @{username} ({role})",
  role: "Role @{username} -> {newRole}",
  deleteDocument: "Kustuta dokument {path}?",
  collectionIsEmpty: "Kogumik \"{activeCollection}\" on tühi.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Kehtetu timestamp -l line \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} lines exceed reading kiirus threshold {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).",
  aRequestForThisVideoAlready: " {type} taotlus ({cleanLang}) jaoks see video juba exists -l board.",
  thisRequestIsCurrentlyBeingWorked: "See taotlus on currently being worked -l -lt {value1}.",
  requestTimedOutAfterMs: "Taotlus timed välja pärast {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt limit ({maxAttempts}/{maxAttempts2}) reached — kohaletoimetamine moved juurde Dead Letter status.",
  requiresAtLeastLevelToUnlock: "Requires juures vähemalt Tase {minLevel} juurde ava lukk see item.",
  accountTemporarilyLockedDueToToo: "Konto temporarily lukustatud due juurde too palju ebaõnnestus attempts. Palun proovi uuesti -s {remainingMinutes} minutit.",
  tooManyFailedAttemptsAccountLocked: "Too palju ebaõnnestus attempts. Konto lukustatud jaoks {LOCKOUT_MINUTES} minutit.",
  incorrectPasswordRemainingAttempts: "Vale parool. Remaining attempts: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Kasutajanimi @{username} on juba taken. Palun choose teine kasutajanimi.",
  emailIsAlreadyRegisteredPleaseSign: "E-post {email} on juba registered. Palun logi sisse või kasuta teine e-post.",
  usernameIsAlreadyTaken: "Kasutajanimi @{cleanUsername} on juba taken.",
  securityPolicyAccessDeniedOn: "[Turvalisus Poliitika] Ligipääs keelatud -l {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Dokument suurus ({value1} KB) exceeds {maxDocumentSizeKb} KB limit",
  roleDoesNotHavePermissionFor: "Role '{currentRole}' teeb mitte on luba jaoks action '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP kinnitamine temporarily lukustatud ({mins} min). Kasuta Passkey või Recovery Kood.",
  kurotubeReleaseScheduleForEpisode: "KuroTube väljalase ajakava jaoks {seriesTitle} Episood {episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s postitus",
  officialCommunityForFans: "Official kogukond jaoks {cleanName} fans.",
  youAreMutedInThisCircle: "Sina on muted -s see Ring ({mins} min remaining).",
  messageContainsABlockedWordIn: "Sõnum contains blokeeritud word -s see Ring ({value1}).",
  slowModeEnabledSWaitS: "Slow mode lubatud ({slowModeSec}s). Wait {waitSec}s rohkem.",
  yourAppealWasApproved: "Sinu apellatsioon oli heaks kiidetud ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Sinu konto on currently suspended ({value1}). Saada apellatsioon -s Apellatsioonid tab.",
  pleaseSelectAValidFile: "Palun vali kehtiv {value1} fail.",
  invalidTimezone: "Kehtetu ajavöönd: {timezone}",
  uploadedBy: "{cleanTitle} — Uploaded -lt {title}.",
  commentExceedsTheLevelCharacterLimit: "Kommentaar exceeds Tase {realLevel} character limit ({cleanCount}/{maxChars} chars). Increase sinu EXP Tase jaoks longer kommentaarid.",
  multiPartSeriesParts: "Multi-Part Sari ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "Lõpp aeg ({value1}s) exceeds video kestus ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Aeg range overlaps koos {overlappingCount} muu kaart(s) ({value2}).",
  viewAllDetails: "Vaata kõiki {totalCount} üksikasjad",
  playingAllVideos: "Playing kõik ({displayedVideosCount} videod)",
  videoDownloadedPToOfflineCollection: "Video downloaded ({effectivePx}p) juurde Võrguühenduseta kogumik!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} hrs",
  mAgo: "{mins}m ago",
  hAgo: "{hrs}h ago",
  dAgo: "{days}d ago",
  wAgo: "{weeks}w ago",
  moAgo: "{months}mo ago",
  helloEveryoneWelcomeToTheOfficial: "Tere everyone! Tere tulemast juurde official {channelTitle} kogukond space. Jaga sinu episood ideas või lemmik topics siin!",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Unlocked",
  all: "Kõik ({achievementsCount})",
  unlocked_2: "Unlocked ({unlockedCount})",
  unlockedOn: "Unlocked -l {unlockedDateText}",
  pinToProfileShowcase3: "Kinnita juurde Profiil Showcase ({showcasedIdsCount}/3)",
  day: "Päev {day}",
  d: "D{day}",
  claimDayReward: "Claim Päev {activeDayNumber} Preemia",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Preview värv {hex}",
  missions: "{filteredMissionsCount} Missioonid",
  switchedTo_2: "Switched juurde {displayName}!",
  switchedToProfile: "Switched juurde profiil: {value1}",
  profilesInThisAccount: "Profiles -s See Konto ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood: {next}",
  activeWatchSessionM: "Aktiivne vaata sessioon: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Tase {level} EXP",
  enterPinForToUnlock: "Sisene PIN jaoks {displayName} juurde ava lukk",
  sLoopReadyToSave: "{durationSec}s kordus ({extension}) valmis juurde salvesta!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Salvestamine Kordus... {value1}%",
  recordSLoop: "Record {loopDuration}s Kordus",
  save: "Salvesta {extension}",
  sClipIsReadyToShare: "{spanSec}s klipp ({value2} - {value3}) on valmis juurde jaga!",
  imageAttached: "{extBadge} Pilt Attached",
  revealAll: "Reveal Kõik ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Ajakava järgi Aeg Capsules ({timeCapsulesCount})",
  totalReplies: "Total {totalReplyCount} Replies",
  contributionSubmittedForCreatorReview: "{trackType} contribution ({language}) submitted jaoks looja review!",
  votedFor: "Voted jaoks \"{title}\"",
  playReel: "Esita Reel ({playableClipsCount})",
  clipByLikes: "Klipp -lt {creatorName} • {value2} meeldimised",
  step_2: "Step {value1}",
  switchedToInstrumentalTrack: "Switched juurde instrumental lugu: {label}",
  totalEpisodes: "Total {episodesCount} episoodid",
  bookmarkLabelAt: "Bookmark silt juures {value1}",
  selectColor: "Vali värv {hex}",
  writeMarkdownNoteAtBoldCode: "Kirjuta Markdown note juures {value1}... (**bold**, `kood`, - loend)",
  qrCodeFor: "QR Kood jaoks {title}",
  by: "-lt {creatorName}",
  showingInfoAt: "Showing teave juures {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} teave cards üle see video",
  all_2: "Kõik ({publishedCardsCount})",
  kFollowers: "{value1}K jälgijad",
  resume: "Resume {resumeLabel}",
  watched: "{progressPct}% watched",
  importCompletePlaylistsChannels: "Impordi valmis: +{importedPlaylists} esitusloendid, +{res} kanalid",
  playlistCreated_2: "Esitusloend \"{clean}\" loodud!",
  releases: "{dayItemsCount} Releases • {value2}",
  noScheduledEpisodesFor: "Ei ajakava järgi episoodid jaoks {value1}.",
  frameOwnedBonusCoins: " (Kaader owned: +{value1} bonus Mündid)",
  dayCheckInCoinsExp: "Päev {streakDays} Kontrolli--s! +{rewardCoins} Mündid, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Missioon claimed! +{rewardCoins} Mündid & +{rewardExp} EXP",
  showcaseUpdated3: "Showcase uuendatud ({nextCount}/3)",
  searchResults: "Otsing tulemused: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} tulemused leitud (üle pealkiri, kirjeldus, tags, ja kanal nimi)",
  rated10: "Rated {score}/10!",
  watchEp: "Vaata Ep {episodeNumber}",
  yourCurrentRating10: "Sinu praegune rating: {score}/10",
  purchasedWithVirtualCoins: "Purchased \"{name}\" koos Virtual Mündid!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Kogumik: {size} / {all} items",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Armed",
  activeX: "Aktiivne x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Osta Rohkem ({consumableQty}x)",
  loadMoreRemaining_2: "Laadi Rohkem ({displayedItemsCount} remaining)",
  sentStickerX: "Sent \"{selectedLabel}\" kleebis ({value2}x)",
  ownedX: "Owned: {itemQty}x",
  active: "Aktiivne ({badgeTag})",
  useX: "Kasuta ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've watched {value1} minutit Lühivideod täna (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobiil andmed aktiivne · Capped juures {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M vaatamised",
  kViews: "{val}K vaatamised",
  views_2: "{n} vaatamised",
  following_2: "Jälgitavad {title}!",
  unfollowed_2: "Unfollowed {title}",
  manage: "Halda {title}",
  dailyLimitOfMinReachedMin: "Igapäevane limit {dailyLimitMinutes} min reached ({todayMinutes} min täna). Consider taking lühike break.",
  playbackPreferencesRememberedFor: "Taasesitus eelistused remembered jaoks {channelName}",
  remotePlaybackReadyTapBelowTo: "Kaug Taasesitus valmis ({value1}). Puudutus allpool juurde pick target ekraan.",
  savedOffline: "Salvestatud võrguühenduseta ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku peidetud • Näita",
  fastReadCps: "Fast loe • {cueCps} cps",
  skipped: "Skipped {label}",
  resumedFrom: "Resumed -st {value1}",
  sleepTimerSetForMin: "Maga timer määra jaoks {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Heli FX: {preset} (profiil salvestatud; Web Heli EQ aktiivne -l kohalik streams)",
  kuroAudioFx: "Kuro Heli FX: {preset}",
  subtitles_2: "Subtiitrid: {value1}",
  aiSubtitles: "AI Subtiitrid: {code}",
  pathMap: "Path Map ({stepsCount})",
  sendDanmuAt: "Saada danmu juures {value1}...",
  blocked_3: "{authorName} blokeeritud",
  muted_2: "{authorName} muted",
  clippedByFromOriginalVideo: "clipped -lt {creatorName} -st original video",
  following_3: "Jälgitavad {title}",
  streamingOverCellularPEnableData: "Voogedastus üle cellular ({maxResolutionPx}p). Luba Andmed Saving -s Seaded juurde conserve mobiil andmed.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} sõnumid held jaoks moderaator review (S10-01).",
  by_2: "-lt {contributorName}",
  reportTrack: "Teata lugu {label}",
  allZones: "Kõik Zones ({ZONESCount})",
  topZone: "Parimad {nameEn} Zone",
  zone: "{nameEn} Zone",
  seriesInZone: "Sari -s {nameEn} Zone",
  circlesInZone: "Circles -s {nameEn} Zone",
  twoStepVerificationPassedWelcomeBack: "Kaks-step kinnitamine passed. Tere tulemast tagasi, {displayName}!",
  signedInWithGoogleAs: "Signed -s koos Google as {displayName}!",
  welcomeBackToKurotube: "Tere tulemast tagasi juurde KuroTube, {displayName}!",
  clipYouMadeFrom: "Klipp sina made -st {videoTitle}",
  favoriteClipFrom: "Lemmik klipp -st {videoTitle}",
  badgeExp: "Märk +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total {itemsCount} memories salvestatud -l KuroTube",
  invalidIanaTimeZoneValidExample: "Kehtetu IANA aeg zone: \"{nextTz}\". Kehtiv example: Aasia/Jakarta.",
  from: "{uniqueItemsCount} {noun} -st {author}",
  noNewUpdatesForDigest: "Ei uus uuendused jaoks {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} uuendused -st {size} kanalid ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} uuendused",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m ago",
  hAgo_2: "{diffHour}h ago",
  dAgo_2: "{diffDay}d ago",
  wAgo_2: "{diffWeek}w ago",
  moAgo_2: "{diffMonth}mo ago",
  yAgo: "{diffYear}y ago",
  minsHrs: "{totalMinutes} mins ({totalHours} hrs)",
  daysVideos: "{activeDays} päeva • {videosCount} videod",
  clipsNotes: "{clipsCreatedCount} klipid • {notesSavedCount} notes",
  views_3: "{views} vaatamised",
  mSubscribers: "{val}M subscribers",
  kSubscribers: "{val}K subscribers",
  subscribers: "{count} subscribers",
  formatNotSupportedMedia: "Vorming \"{name}\" on mitte supported. Kasuta MP4, WebM, MOV, MKV, või M4V.",
  fileZeroBytesMedia: "Fail \"{name}\" on 0 bytes või corrupted.",
  fileSizeExceedsLimitMedia: "Suurus \"{name}\" ({size}) exceeds {maxSize} laadi üles limit.",
  fileAlreadyInQueueMedia: "Fail \"{name}\" koos sama suurus on juba -s järjekord.",
  etaSecondsLeft: "{secs}s left",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" juba exists — notes & context uuendatud!",
  studyVocabSaved: "\"{word}\" salvestatud juurde Vocabulary & Flashcards!",
};

export const etPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Zone Kategooriad",
    adminDashboard: "Admin Dashboard",
    adminPanel: "Admin Panel",
    adminPanelUpload: "Admin Panel & Laadi üles",
    allCircles: "Kõik Circles →",
    allSeries: "Kõik Sari →",
    allZones: "Kõik Zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat kinnitatud & respects privaatsus opt-välja seaded.",
    backFromSearch: "Tagasi -st otsing",
    bedtimeMode: "Bedtime Mode",
    bottomNavigationError: "Bottom Navigeerimine Viga",
    channelProfile: "Kanal & Profiil",
    closeIncognitoInfo: "Sulge incognito teave",
    creatorStudio: "Looja Stuudio",
    creatorsLikes: "Loojad (Meeldimised)",
    creatorsViews: "Loojad (Vaatamised)",
    demoSeederModerationBanners: "Demo Seeder, Modereerimine & Banners",
    drawerMenuError: "Drawer Menüü Viga",
    exitIncognitoMode: "Välju Incognito Mode",
    exitedIncognitoMode: "Exited Incognito Mode",
    explore: "Explore",
    explore12CuratedContentCategoriesTop: "Explore 12 curated sisu kategooriad & parimad leaderboards.",
    failedToLoadPage: "Lehe laadimine ebaõnnestus",
    gamificationOverlayError: "Gamification Overlay Viga",
    guest: "Külaline",
    guestMode: "Külaline Mode",
    headerError: "Päis Viga",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Mode Aktiivne",
    incognitoModeStatus: "Incognito Mode Status",
    introSplashError: "Intro Splash Viga",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Muusika & Creative Video",
    kurotubeHome: "KuroTube Kodu",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Kohalik andmed & e-post inspector",
    mainNavigation: "Main Navigeerimine",
    manageVideosBranding: "Halda videod & branding",
    memories: "Memories",
    messages: "Sõnumid",
    miniplayerError: "Miniplayer Viga",
    monthly: "Igakuine",
    mostCommented: "Enim Commented",
    multiAccountKidsProfile: "Multi-konto & Kids Profiil",
    myNotes: "Minu Notes",
    navigationDrawer: "Navigeerimine Drawer",
    noVerifiedLeaderboardEntriesForThis: "Ei kinnitatud leaderboard entries jaoks see filter veel.",
    noVideosAvailableToRankIn: "Ei videod saadaval juurde rank -s see kategooria veel.",
    noVideosFoundInThisSub: "Ei videod leitud -s see sub-kategooria veel.",
    openMessages: "Ava Sõnumid",
    openNavigationDrawer: "Ava Navigeerimine Drawer",
    openNotifications: "Ava Teavitused",
    openZone: "Ava Zone",
    privacySettings: "Privaatsus Seaded",
    profile: "Profiil",
    rankings: "Rankings",
    releaseSchedule: "Väljalase Ajakava",
    removeHistory: "Eemalda ajalugu",
    searchHistory: "Otsing Ajalugu",
    searchSuggestions: "Otsing Suggestions",
    skipToMainContent: "Jäta vahele juurde main sisu",
    subCategories: "sub-kategooriad",
    switchText: "Lülitu",
    system: "Süsteem",
    timeManagement: "Aeg Management",
    topVideos: "Parimad Videod",
    topZoneSeries: "Parimad Zone Sari",
    trackContributions: "Lugu Contributions",
    trackTopScoringVideosAcrossAll: "Lugu parimad scoring videod üle kõik 12 zones",
    trendingSearches: "Trending Searches",
    uploadAiSubtitlesAnalytics: "Laadi üles, AI subtiitrid & analüütika",
    userProfileMenu: "Kasutaja Profiil Menüü",
    videosFound: "videod leitud",
    viewHub: "Vaade Hub",
    viewWeeklyTopRankings: "Vaade Iganädalane Parimad Rankings",
    viewersExp: "Vaatajad (EXP)",
    youHaveSignedOutOfYour: "Sina on signed välja sinu konto.",
    yourCollection: "Sinu Kogumik",
    zonesRankings: "Zones & Rankings",
  },
  settings: {
    current: "(Praegune)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "4–8 digit PIN",
    msg_5BandCustomEqualizerDb: "5-Band Kohandatud Equalizer (dB)",
    msg_6DigitCode: "6-digit kood",
    msg_7Days: "7 Päeva",
    msg_7DayWatchActivity: "7-Päev Vaata Tegevus",
    aboutAiDubbing: "Teave AI Dubbing",
    aboutAiTranslation: "Teave AI Translation",
    aboutKurotube: "Teave KuroTube",
    accentColor: "Accent Värv",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility mängija",
    accountSubProfiles: "Konto & Sub-Profiles",
    accountWellbeing: "Konto & Wellbeing",
    accountDataExported: "Konto andmed exported",
    accountSecurity: "Konto Turvalisus",
    accountSecurityNotification: "Konto turvalisus teavitus",
    accountUnblocked: "Konto unblocked",
    activeDaysVideos: "Aktiivne Päeva & Videod",
    activeMode: "Aktiivne mode:",
    activityOnMyChannel: "Tegevus -l minu kanal",
    activityOnMyComments: "Tegevus -l minu kommentaarid",
    add: "Lisa",
    addAShortBio: "Lisa lühike bio...",
    addBlockedKeyword: "Lisa blokeeritud keyword...",
    addPasskey: "Lisa Passkey",
    addToVault: "Lisa juurde Vault",
    admin: "Admin",
    advancedSettings: "Täpsem Seaded",
    advancedSettingsHdrFps: "Täpsem Seaded (HDR & FPS)",
    after10Seconds: "Pärast 10 sekundit",
    after30Seconds: "Pärast 30 sekundit",
    after5Seconds: "Pärast 5 sekundit",
    afterAddingMessagesContainingBlockedWords: "Pärast adding, sõnumid containing blokeeritud words saab ei longer olema vastu võetud",
    afterEnablingMessagesFromNonFollowers: "Pärast enabling, sõnumid -st non-jälgijad saab olema folded sisse non-follower sõnumid folder",
    afterEnablingOnlyReceivePrivateMessages: "Pärast enabling, ainult receive privaatne sõnumid, danmu, ja kommentaarid -st followed kasutajad, ja ei longer receive @ mentions.",
    afterTurningOffTheAppHomepage: "Pärast turning off, Rakendus homepage saab ei longer kuva numeric reminders.",
    aiTranslation: "AI Translation",
    all: "Kõik",
    allBlockedAccountsUnblocked: "Kõik blokeeritud kontod unblocked",
    allNotes: "Kõik Notes",
    allOfflineDownloadsDeleted: "Kõik võrguühenduseta allalaadimised kustutatud.",
    allResolutions: "Kõik Resolutions",
    allVideosAreAlreadyInThe: "Kõik videod on juba -s Vault.",
    allowTimelineReactionsAndStickerResponses: "Luba timeline reaktsioonid ja kleebis responses -l sinu kommentaarid",
    alwaysAutoPlay: "Alati Auto-Esita",
    alwaysShowCaptionsWhenAvailable: "Alati näita subtiitrid kui saadaval",
    alwaysTranslatePosts: "Alati translate postitused",
    alwaysZoomSoThatVideosFill: "Alati suum so see videod fill ekraan -s full ekraan",
    animeDramaUpdateReminders: "Anime/drama uuendus reminders",
    antiHarassmentInteraction: "Anti-Harassment & Interaction",
    appSharingPreferences: "Rakendus & Sharing Eelistused",
    appLanguage: "Rakendus Keel",
    appLockPin: "Rakendus Lukk PIN",
    appLockPinSaved: "Rakendus Lukk PIN salvestatud",
    appearanceThemeStudio: "Välimus & Teema Stuudio",
    appliesToDoubleTapLeftRight: "Applies juurde double-puudutus left/right gestures ja klaviatuur seek arrows (5–60 sekundit).",
    applyForCertification: "Rakenda jaoks Certification",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Attach diagnostic log kokkuvõte",
    attachScreenshot: "Attach Screenshot",
    attachedScreenshotPreview: "Attached screenshot preview",
    audioSoundEffects: "Heli & Sound Effects",
    audioDescription: "Heli Kirjeldus",
    audioMode: "Heli Mode",
    audioQuality: "Heli kvaliteet",
    audioOnlyBandwidthMode: "Heli-Ainult Bandwidth Mode",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Auto (High kvaliteet -l Wi-Fi, normal -l mobiil andmed)",
    autoFpsWatchdogGuard: "Auto FPS Watchdog Guard",
    autoFixContrast: "Auto-fix Contrast",
    autoFullscreenOnVideoPage: "Auto-täisekraan -l video page",
    autoFullscreenPlaybackOnVideoPage: "Auto-täisekraan taasesitus -l video page",
    autoPlayNext: "Auto-esita Järgmine",
    autoPlayOnVideoPage: "Auto-esita -l video page",
    autoPlaySingleColumnVideosIn: "Auto-esita single-column videod -s dynamic/tegevus pages",
    autoPlayUnderMobileData: "Auto-Esita all mobiil andmed",
    autoPrepareInstallationPackagesOnWi: "Auto-Prepare Installation Packages -l Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automatically adjusts seaded juurde salvesta mobiil andmed",
    automaticallyOpensAMiniWindowWhen: "Automatically opens mini aken kui switching välja rakendus juurde jätka playing videod/otse streams",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automatically translates video titles, descriptions, ja postitused sisse sinu chosen Rakendus Keel kui supported.",
    autoplayNextVideo: "Autoplay järgmine video",
    autoplaySettings: "Autoplay Seaded",
    availableStorage: "Saadaval salvestusruum",
    availableStorageUsed: "Saadaval salvestusruum kasutatud",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped ja uuendatud",
    avatarRemoved: "Avatar eemaldatud",
    back: "Tagasi",
    backToHelpPolicy: "Tagasi juurde Abi & Poliitika",
    backToResolution: "Tagasi juurde eraldusvõime",
    backToSettings: "Tagasi juurde seaded",
    backToSettings_2: "Tagasi juurde Seaded",
    backgroundPlay: "Taust Esita",
    backgroundPlayback: "Taust Taasesitus",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Mode (Dim UI & Paus Autoplay)",
    bedtimeScheduleSaved: "Bedtime ajakava salvestatud",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed jaoks 10 minutit",
    bilingualSubtitles: "Bilingual Subtiitrid",
    bio: "Bio",
    bioSaved: "Bio salvestatud",
    blocked: "Blokeeritud",
    blocklist: "Blocklist",
    blueYellowFilter: "Sinine/Kollane filter",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur episood spoilers & danmaku plot leaks automatically.",
    breakTimeLimits: "Break & aeg limits",
    breakReminderInterval: "Break reminder interval",
    breakReminderUpdated: "Break reminder uuendatud",
    buildLoyaltyPointsDuringBroadcastsTo: "Build loyalty points ajal broadcasts juurde climb kanal supporter board ja näita tier märgid. Disabling see hides sinu rank ja unlocked märgid.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Vahemälu & allalaadimised",
    cancel: "Tühista",
    canvasIsUnavailable: "Canvas on pole saadaval.",
    captionFileContentIsEmpty: "Caption fail sisu on tühi.",
    captionFontSize: "Caption Font Suurus",
    capture: "Capture",
    castExternalPlayback: "Cast & External Taasesitus",
    castToTvExternalDisplay: "Cast juurde TV / External Kuva",
    category: "Kategooria",
    centerOfImage: "Keskus pilt",
    certificationRequestSubmittedForReview: "Certification taotlus submitted jaoks review.",
    changePassword: "Muutus Parool",
    channel: "Kanal",
    channelSettings: "Kanal seaded",
    charging: "Charging",
    chartRange: "Chart range",
    chatMessages: "Vestlus sõnumid",
    checkForUpdates: "Kontrolli jaoks Uuendused",
    checkingAppLockStatus: "Checking Rakendus Lukk status...",
    chooseDemoDubbingEmbeddedAudioTrack: "Choose Demo dubbing (embedded heli lugu) või AI Dubbing (otse translated voiceover). Dubbing selections mitte kunagi alter subtiiter seaded.",
    choosePhoto: "Choose Foto",
    clearCache: "Tühjenda Vahemälu",
    clearStorageSpace: "Tühjenda Salvestusruum Space",
    clip: "Klipp",
    clipboardAutoJump: "Clipboard Auto-Hüppa",
    clipsNotes: "Klipid & NOTES",
    close: "Sulge",
    closeOpenModalOrMenu: "Sulge ava modal või menüü",
    collapseUnfollowedUserMessages: "Collapse unfollowed kasutaja sõnumid",
    collectSteadyAccountExpBonusesWhile: "Collect steady konto EXP bonuses samal ajal kui tuned -s juurde aktiivne KuroTube streams.",
    colorBookmarks: "Värv Bookmarks",
    colorFilters: "Värv Filtrid",
    colorTheme: "Värv Teema",
    comment: "Kommentaar",
    communityChaptersSkip: "Kogukond Chapters & Jäta vahele",
    communityGuidelines: "Kogukond Juhised",
    compact: "Compact",
    completedKurotubeProfileNickname: "Lõpetatud KuroTube profiil & nickname",
    confirm: "Kinnita",
    confirmDateOfBirth: "Kinnita Kuupäev Birth",
    contactEmailOptional: "Contact E-post (valikuline)",
    contacts: "Contacts",
    contentRecommendation: "Sisu Recommendation",
    continueAudioWhenSwitchingTabsMinimizing: "Jätka heli kui switching tabs/minimizing",
    continuePlayingVideoAudioWhenThe: "Jätka playing video heli kui ekraan on lukustatud või rakendus on -s taust",
    continuousCare: "Continuous Care",
    copied: "Copied",
    copyLink: "Kopeeri Link",
    copyLinkForExternalPlayer: "Kopeeri Link jaoks External Mängija",
    copyVideoLink: "Kopeeri Video Link",
    cornerCompanionBuddy: "Corner Companion Buddy",
    couldNotAccessClipboard: "Could mitte ligipääs clipboard.",
    couldNotCheckUpdatesRightNow: "Could mitte kontrolli uuendused right nüüd.",
    creator: "Looja",
    creatorAssistant: "Looja Assistant",
    cropProfileAvatar: "Crop Profiil Avatar",
    currentPassword: "Praegune parool",
    currentlyActive: "Currently Aktiivne",
    custom: "Kohandatud",
    customMinutes: "kohandatud minutit",
    customMinutes1600: "Kohandatud minutit (1–600):",
    customSpeed: "Kohandatud Kiirus",
    custom_2: "Kohandatud:",
    customizePlaybackKeysAnytimeUnderSettings: "Kohanda taasesitus keys anytime all Seaded → Taasesitus → Mängija.",
    customizeQuietSoundsWindow: "Kohanda Quiet Sounds Aken",
    customizeScheduledDigestTime: "Kohanda Ajakava järgi Digest Aeg",
    dailyDeliveryTime: "Igapäevane Kohaletoimetamine Aeg",
    dailyLimit: "Igapäevane limit",
    dailyLimitDuration: "Igapäevane limit kestus",
    dailyLimitSettingsSaved: "Igapäevane limit seaded salvestatud",
    dailyWatchLimit: "Igapäevane Vaata Limit",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Quick Vali Funktsioon",
    danmuSettings: "Danmu Seaded",
    danmuToggleStatusChangesWillSync: "Danmu lülita status changes saab sünkrooni juurde kõik videod -l see seade",
    dataMonitoringControl: "Andmed monitoring & kontroll",
    dataSavingMode: "Andmed saving mode",
    dateOfBirth: "Kuupäev Birth",
    dateOfBirthUpdated: "Kuupäev birth uuendatud",
    day: "Päev",
    defaultImageQuality: "Vaikimisi Pilt Kvaliteet",
    defaultKidsProfileRatingLimit: "Vaikimisi Kids Profiil Rating Limit",
    defaultPipSize: "Vaikimisi PiP suurus",
    defaultPlaybackSpeed: "Vaikimisi Taasesitus Kiirus",
    defaultSettings: "Vaikimisi seaded",
    deleteAllDownloads: "Kustuta kõik allalaadimised",
    deleteAllDownloads_2: "Kustuta Kõik Allalaadimised?",
    deleteNote: "Kustuta note",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe mis happened või mis sina suggest...",
    details: "Üksikasjad",
    deuteranopiaGreenWeak: "Deuteranopia (Roheline-Weak)",
    deviceLabel: "Seade silt",
    deviceNotificationSettings: "Seade Teavitus Seaded",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copied juurde clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Otsesõnum Loe Receipts",
    directMessageSmartFilter: "Otsesõnum Smart Filter",
    disable: "Keela",
    disableSoundsVibrations: "Keela sounds & vibrations",
    disableTotp: "Keela TOTP",
    disabled: "Keelatud",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss teavitus",
    display: "Kuva",
    displayAccessibilityControlsInThePlayer: "Kuva accessibility controls -s mängija",
    displayArea: "Kuva Area",
    displayQuickMediaPlaybackStatusIn: "Kuva quick media taasesitus status -s teavitus bar.",
    doNotDisturb: "Tee Mitte Disturb",
    doNotRemind: "Tee Mitte Remind",
    done: "Tehtud",
    doubleClickThePipToAdjust: "Double-klõps PiP juurde adjust its suurus",
    doubleTapToSeek: "Double-puudutus juurde seek",
    download: "Laadi alla",
    downloadHelp: "Laadi alla abi",
    downloadOverWiFiOnly: "Laadi alla üle Wi-Fi ainult",
    downloadQuality: "Laadi alla kvaliteet",
    downloadVideosToSdCard: "Laadi alla videod juurde SD kaart",
    dynamicRangeSdrHdr: "Dynamic Range (SDR / HDR)",
    editPlayer: "Muuda Mängija",
    editShortcuts: "Muuda shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Luba Rakendus Lukk PIN Esimene",
    enableBedtimeSchedule: "Luba bedtime ajakava",
    enableBreakReminder: "Luba break reminder",
    enableClickableSubtitlesForFeedback: "Luba clickable subtiitrid jaoks tagasiside",
    enableDailyLimit: "Luba igapäevane limit",
    enableDanmu: "Luba Danmu",
    enableEnhancedSecurity: "Luba Enhanced Turvalisus",
    enableGyroscopeRotation: "Luba gyroscope rotation",
    enableHttpsPlayback: "Luba HTTPS Taasesitus",
    enableKeywordFilter: "Luba keyword filter",
    enableLiveDanmakuByDefault: "Luba otse Danmaku -lt vaikimisi",
    enableToMoveSubtitles: "Luba juurde liigu subtiitrid",
    enableWebPush: "Luba Web Push",
    enabled: "Lubatud",
    endOfEpisode: "Lõpp episood",
    endOfEps: "Lõpp Eps",
    endTime: "Lõpp Aeg",
    endTimeHhMm: "Lõpp Aeg (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage width & clarity",
    enterAppLockPin: "Sisene Rakendus Lukk PIN",
    enterParentalAppLockPin: "Sisene Parental / Rakendus Lukk PIN",
    enterYourAppLockPin: "Sisene sinu Rakendus Lukk PIN...",
    episodes: "Episoodid",
    equalizerPreset: "Equalizer Preset",
    error: "Viga",
    everyone: "Everyone",
    exportJson: "Ekspordi JSON",
    exportOpml: "Ekspordi OPML",
    externalAutoPip: "External Auto PiP",
    eyeProtectionMode: "Silm Protection Mode",
    failedProcessingAvatarImage: "Ebaõnnestus töötlemine avatar pilt.",
    failedSubmittingFeedback: "Ebaõnnestus submitting tagasiside.",
    failedToGenerateKurowrappedCard: "Ebaõnnestus juurde generate KuroWrapped kaart.",
    failedToVerifyPin: "Ebaõnnestus juurde kinnita PIN.",
    fast: "Fast",
    favoriteCreators: "Lemmik Loojad",
    feedbackCategory: "Tagasiside kategooria",
    feedbackSavedAdminsCanReviewIt: "Tagasiside salvestatud! Admins saab review see -s Admin Panel.",
    female: "Female",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Filter & hoia suspicious sõnumid",
    filterBlockedUsers: "Filter blokeeritud kasutajad",
    filterBlockedUsers_2: "Filter blokeeritud kasutajad...",
    filterOpenSourceLicenses: "Filter ava-source licenses",
    filterPackages: "Filter packages...",
    findAnswersToYourQuestionsAbout: "Leia vastused juurde sinu küsimused teave downloading videod",
    fineTuneSpeed01x80x: "Fine-tune Kiirus (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Followed",
    followedUsers: "Followed Kasutajad",
    followingNotifications: "Jälgitavad teavitused",
    fontSize: "Font Suurus",
    forColorBlindness: "Jaoks värv-blindness",
    forConsistentSecurityPrivateVaultShares: "Jaoks consistent turvalisus, Privaatne Vault shares sinu Rakendus Lukk PIN — seal on ei separate PIN. Luba Rakendus Lukk PIN -s Konto & Turvalisus Seaded enne opening Vault.",
    frameRateFps: "Kaader Rate (FPS)",
    free: "tasuta",
    full: "Full",
    fullShareTimestampQrEmbed: "Full Jaga, Timestamp QR & Embed",
    gender: "Gender",
    generateDigestNow: "Generate Digest Nüüd",
    gotIt: "Got see",
    grayscale: "Grayscale",
    greenRedFilter: "Roheline/Punane filter",
    half: "Half",
    helpCenterFaq: "Abikeskus (FAQ)",
    hideGuide: "Peida \"?\" Juhend",
    hideFineTune01x80x: "Peida Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Peida mängija controls",
    high: "High",
    historyAutoDelete: "Ajalugu Auto-Kustuta",
    homepageAutoPlay: "Homepage Auto-esita",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Pilt watermark seaded",
    importOpml: "Impordi OPML",
    inReview: "-s Review",
    inAppMini: "-s-Rakendus Mini",
    inAppNotificationBanner: "-s-rakendus teavitus banner",
    inAppTopBannerReminders: "-s-rakendus parimad banner reminders",
    inPlayerShortcutCheatSheet: "-s-Mängija Shortcut Cheat Sheet",
    incognitoActive: "Incognito aktiivne",
    incognitoBrowsingMode: "Incognito Browsing Mode",
    incorrectAppLockPin: "Vale Rakendus Lukk PIN.",
    incorrectPinOrDoesNotMatch: "Vale PIN või teeb mitte match Rakendus Lukk.",
    incorrectPin: "Vale PIN.",
    informationCenter: "Teave Keskus",
    installKurotubeApp: "Install KuroTube Rakendus",
    interactionNotification: "Interaction Teavitus",
    interactionNotifications: "Interaction Teavitused",
    internalAutoPip: "Internal Auto PiP",
    invalidCode: "Kehtetu kood",
    invalidDate: "Kehtetu kuupäev",
    ipLocationDisplay: "IP Asukoht Kuva",
    issueDescription: "Probleem Kirjeldus",
    keepEnabled: "Hoia Lubatud",
    keepLikedVideosPrivate: "Hoia meeldinud videod privaatne",
    keepSavedPlaylistsPrivate: "Hoia salvestatud esitusloendid privaatne",
    keepSubscriptionsPrivate: "Hoia tellimused privaatne",
    keyboardShortcuts: "Klaviatuur Shortcuts",
    kidsProfileWeeklyReport: "Kids Profiil Iganädalane Teata",
    kurotubeRealStatsNoDemoData: "KuroTube • Real Stats (Ei Demo Andmed)",
    kurotubeCertification: "KuroTube Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certification confirms authentic loojad, original kanalid, ja trusted partners.",
    kurotubeLinkDetected: "KuroTube link detected",
    kurotubeLocked: "KuroTube Lukustatud",
    kurotubeViewer: "KuroTube Vaataja",
    language: "Keel",
    large: "Suur",
    largeSubtitles: "Suur Subtiitrid",
    last7Days: "Viimane 7 päeva",
    layoutDensity: "Paigutus Density",
    legalHelpAppInfo: "Juriidiline, Abi & Rakendus Teave",
    like: "Meeldib",
    likes: "Meeldimised",
    listLoop: "Loend kordus",
    liveChat: "Otse vestlus",
    liveGiftStickerHighlights: "Otse kingitus & kleebis highlights",
    liveSensorActive: "Otse Sensor Aktiivne",
    liveWatchExpBonus: "Otse vaata EXP bonus",
    loadingYourSavedPreferences: "Laadimine sinu salvestatud eelistused...",
    lock: "Lukk",
    lockNow: "Lukk Nüüd",
    longPressToSpeedUp: "Long vajuta juurde kiirus üles",
    loopPlayback: "Kordus taasesitus",
    low: "Low",
    male: "Male",
    manageNotificationDeliveryForEachSubscribed: "Halda teavitus kohaletoimetamine jaoks iga subscribed kanal.",
    manageSubProfilesAccount: "Halda Sub-Profiles & Konto",
    manualBedtimeModeTurnedOff: "Manual Bedtime Mode turned off",
    markerColor: "Marker värv:",
    masterSwitchForReceivingNotifications: "Master lülitu jaoks receiving teavitused",
    maxAvatarSizeIs5Mb: "Max avatar suurus on 5 MB.",
    medium: "Medium",
    mentions: "Mentions",
    messageBlocklistKeywords: "Sõnum Blocklist Keywords",
    messageReceptionSettings: "Sõnum Reception Seaded",
    min: "min",
    minDay: "min/päev",
    minutes: "minutit",
    minutes_2: "Minutit",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobiil andmed usage reminder",
    morePlaybackSettings: "Rohkem taasesitus seaded",
    motionAnimations: "Motion & Animations",
    motionActive: "Motion Aktiivne",
    mutedPlaybackInFeedsOverWi: "Muted taasesitus -s feeds üle Wi-Fi ainult",
    never: "Mitte kunagi",
    neverMind: "Mitte kunagi Mind",
    newBadges: "Uus märgid",
    newFollowers: "Uus Jälgijad",
    newPasswordMin8Chars: "Uus parool (min 8 chars)",
    newVersionAvailable: "Uus versioon saadaval",
    nickname: "Nickname",
    nicknameMustBe224Characters: "Nickname peab olema 2–24 characters.",
    nicknameSaved: "Nickname salvestatud",
    no: "Ei",
    noAdditionalPlaylistsAvailable: "Ei additional esitusloendid saadaval.",
    noBlockedAccountsYet: "Ei blokeeritud kontod veel.",
    noKidsProfileConfiguredYetCreate: "Ei Kids profiil configured veel. Loo Kids sub-profiil -s Profiil page juurde monitor child-specific iganädalane reports.",
    noLoop: "Ei kordus",
    noMatchingSettingsFound: "Ei matching seaded leitud.",
    noNotesOrBookmarksSavedYet: "Ei notes või bookmarks salvestatud veel.",
    noPlaylistsInsidePrivateVaultYet: "Ei esitusloendid inside Privaatne Vault veel.",
    noRealActivityYet: "Ei real tegevus veel",
    noValidWebvttSrtTimestampCues: "Ei kehtiv WebVTT/SRT timestamp cues leitud (vorming: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Ei videod inside Privaatne Vault veel.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Vähem andmed, faster laadimine)",
    notInterested: "Mitte Interested",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes & Bookmarks",
    notifications: "Teavitused",
    notifyMeAboutActivityFromThe: "Notify me teave tegevus -st kanalid I'm subscribed juurde",
    notifyMeAboutCommentsAndOther: "Notify me teave kommentaarid ja muu tegevus -l minu kanal või videod",
    notifyMeAboutRepliesLikesAnd: "Notify me teave replies, meeldimised, ja muu tegevus -l minu kommentaarid, ja tegevus -l minu postitused -l muu kanalid",
    notifyMeOfNewProductUpdates: "Notify me uus toode uuendused ja announcements",
    notifyMeOfPromotionalContentAnd: "Notify me promotional sisu ja offerings, meeldib liikmed-ainult perks",
    notifyMeOfSuggestedPostsFor: "Notify me suggested postitused jaoks minu kanal",
    notifyMeOfVideosIMight: "Notify me videod Mina might meeldib based -l mis Mina vaata",
    notifyMeWhenIReceiveA: "Notify me kui Mina receive uus märk",
    notifyMeWhenOthersMentionMy: "Notify me kui teised mention minu kanal",
    notifyMeWhenOthersShareRemix: "Notify me kui teised jaga, remiks, või respond juurde minu sisu -l nende kanalid",
    notifyMeWithRecommendedTrendsAnd: "Notify me koos soovitatud trends ja ways juurde loo",
    nowPlaying: "Nüüd playing",
    off: "Off",
    offerAQuickPromptToOpen: "Pakkumine quick prompt juurde ava KuroTube video lingid detected -s sinu clipboard.",
    offlineStorage: "Võrguühenduseta Salvestusruum",
    onAndroidThisActionLaunchesOs: "-l Android, see action launches OS Rakendus Teavitus Seaded directly. -s web brauser, taotlus luba allpool või kasuta site seaded.",
    onVaultItemsAreHiddenFrom: "-l: Vault items on peidetud -st Kodu, Otsing, Ajalugu, Esitusloendid, Subtiiter Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Once lubatud, sinu kommentaarid ja replies -s kommentaar section saab kuva sinu IP asukoht",
    oneClickAntiHarassment: "Üks-klõps Anti-Harassment",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Ainult laadi alla üle Wi-Fi ja unrestricted mobiil andmed",
    opacity: "Opacity",
    open: "Ava",
    openCreatorStudio: "Ava Looja Stuudio",
    openKeyboardShortcuts: "Ava Klaviatuur Shortcuts",
    openKidsWeeklyReportWellbeing: "Ava Kids Iganädalane Teata & Wellbeing",
    openPrivateVault: "Ava Privaatne Vault",
    openStudyModeBilingualAudioSubs: "Ava Study Mode (Bilingual Heli/Subs)",
    openSourceLicenses: "Ava-Source Licenses",
    opensAMiniWindowWhenNavigating: "Opens mini aken kui navigating juurde muu -s-rakendus pages juurde jätka video taasesitus",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt välja avalik leaderboards",
    originalBalancedAudioOutput: "Original balanced heli output",
    other: "Muu",
    otherNotifications: "Muu Teavitused",
    otherSettings: "Muu Seaded",
    otherSubscriptionScheduledReminders: "Muu subscription/ajakava järgi reminders",
    othersReusingMyContent: "Teised reusing minu sisu",
    parentalControlsKidsMode: "Parental Controls & Kids Mode",
    parentalPinProtectionIsEnabledEnter: "Parental PIN protection on lubatud. Sisene sinu PIN juurde reduce või keela aeg limits.",
    parentalPinRequirementDisabled: "Parental PIN requirement keelatud.",
    passkeyAdded: "Passkey added",
    passkeyUnavailable: "Passkey pole saadaval.",
    passkeyVerificationCancelled: "Passkey kinnitamine tühistatud.",
    passkeys: "Passkeys",
    passwordChanged: "Parool muudetud",
    pauseLocalWatchSearchHistoryWhile: "Paus kohalik vaata & otsing ajalugu samal ajal kui browsing",
    performanceEngineDataExportImport: "Performance Engine & Andmed Ekspordi/Impordi",
    pictureInPicture: "Pilt--s-pilt",
    pictureInPicture_2: "Pilt--s-Pilt",
    pinProtectionKidsWeeklySummaryAnd: "PIN protection, Kids iganädalane kokkuvõte, ja bedtime enforcement",
    pinToDisable: "PIN juurde keela",
    pinchToRotateOrZoom: "Pinch juurde pööra või suum",
    pipPlayback: "PiP Taasesitus",
    pipSubtitlesAudio: "PiP, subtiitrid, heli",
    playPauseVideo: "Esita / Paus video",
    playbackFeedback: "Taasesitus Tagasiside",
    playbackSettings: "Taasesitus Seaded",
    playbackSpeed: "Taasesitus Kiirus",
    playerDanmaku: "Mängija & Danmaku",
    playerRemappableKeyboardShortcuts: "Mängija & Remappable Klaviatuur Shortcuts",
    playlistAddedToPrivateVault: "Esitusloend added juurde Privaatne Vault.",
    playlistRemovedFromVault: "Esitusloend eemaldatud -st Vault.",
    playlists: "Esitusloendid",
    pleaseEnterADetailedMessageMin: "Palun sisene detailed sõnum (min 8 characters).",
    pleaseEnterASubjectMin3: "Palun sisene subject (min 3 characters).",
    pleaseModifyNotificationSettingsForKurotube: "Palun modify teavitus seaded jaoks KuroTube -s sinu device's Seaded - Teavitused",
    pleaseSelectAJpegPngOr: "Palun vali JPEG, PNG, või WebP pilt.",
    postSuggestions: "Postitus suggestions",
    postsWillBeTranslatedIntoYour: "Postitused saab olema translated sisse sinu selected keel kui võimalik.",
    preCacheAppUpdatesAndOffline: "Pre-vahemälu rakendus uuendused ja võrguühenduseta worker bundles ainult -l unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Feed Prefetch",
    preferAudioDescriptionTrack: "Prefer Heli Kirjeldus Lugu",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Subtiitrid (Deaf/Raske--Hearing)",
    pressAnytimeInTheVideoPlayer: "Vajuta \"?\" anytime -s video mängija juurde ava kõik shortcuts. Klõps ükskõik milline row allpool ja vajuta uus võti juurde remap (conflicts automatically swap).",
    pressKey: "Vajuta võti...",
    privacyVault: "Privaatsus & Vault",
    privacyPolicy: "Privaatsus Poliitika",
    privateMessageNotifications: "Privaatne sõnum teavitused",
    privateVault: "Privaatne Vault",
    privateVaultIsTiedToYour: "Privaatne Vault on tied juurde sinu konto ja protected -lt sinu Rakendus Lukk PIN.",
    privateVaultLocked: "Privaatne Vault lukustatud.",
    productUpdates: "Toode uuendused",
    profileAvatar: "Profiil avatar",
    profileLinkCopied: "Profiil link copied",
    profilePhoto: "Profiil Foto",
    profileQrCode: "Profiil QR Kood",
    promotionalContentAndOfferings: "Promotional sisu ja offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Prompt Kaug Taasesitus Seade",
    protanopiaRedWeak: "Protanopia (Punane-Weak)",
    protectAndHideYourSelectedVideos: "Protect ja peida sinu selected videod ja esitusloendid",
    qrCodeProfile: "QR Kood Profiil",
    queueFlaggedOrSpammyLiveChat: "Järjekord flagged või spammy otse vestlus sõnumid jaoks host approval enne nemad appear -l voog",
    quickHideFromAllFeeds: "Quick-Peida -st Kõik Feeds",
    quietHoursOn: "Quiet Tundi: -l",
    reactionManagement: "Reaktsioon Management",
    ready: "Valmis",
    realTimeActivityPulse1sInterval: "Real-Aeg Tegevus Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Real-Aeg Seade & Ekraan Sensors",
    receiveNotifications: "Receive Teavitused",
    receiveNotificationsForNewFollowers: "Receive teavitused jaoks uus jälgijad?",
    recommendPotentiallyInterestingContent: "Recommend potentially interesting sisu",
    recommendationsForYou: "Recommendations jaoks sina",
    recommendedDownloads: "Soovitatud allalaadimised",
    recommendedVideos: "Soovitatud videod",
    recommendedWaysToCreate: "Soovitatud ways juurde loo",
    redGreenFilter: "Punane/Roheline filter",
    reduceDownloadQuality: "Reduce laadi alla kvaliteet",
    reduceSmartDownloadsQuality: "Reduce Smart allalaadimised kvaliteet",
    reduceVideoQuality: "Reduce video kvaliteet",
    refresh: "Värskenda",
    regenerateRecoveryCodes: "Regenerate Recovery Codes",
    remappablePlayerShortcuts: "Remappable Mängija Shortcuts",
    rememberDanmuToggleStatus: "Remember danmu lülita status",
    rememberPrefsForChannel: "Remember Prefs jaoks Kanal",
    remindMeToTakeABreak: "Remind me juurde take break",
    remindMeWhenItSTime: "Remind me kui it's aeg juurde maga",
    reminders: "Reminders",
    remindersBedtimeMode: "Reminders & Bedtime Mode",
    remove: "Eemalda",
    replies: "Replies & @",
    report: "Teata",
    reportCommunityAudioTrack: "Teata kogukond heli lugu",
    reportCommunitySubtitleTrack: "Teata kogukond subtiiter lugu",
    reportThisCommunitySubtitle: "Teata see kogukond subtiiter",
    reportThisCommunityTrack: "Teata see kogukond lugu",
    requestBrowserNotificationPermission: "Taotlus Brauser Teavitus Luba",
    requireAppPinForTimeContent: "Require Rakendus PIN jaoks aeg/sisu overrides",
    reset: "Lähtesta",
    resolution: "Eraldusvõime",
    restoreDefaultKeywords: "Taasta Vaikimisi Keywords",
    revoke: "Revoke",
    revokeOthers: "Revoke Teised",
    rightBottomOfImage: "Right bottom pilt",
    role: "Role",
    sample: "Sample",
    save: "Salvesta",
    saveQr: "Salvesta QR",
    saved: "Salvestatud",
    saving: "Saving...",
    schedule: "Ajakava",
    scheduledDigest: "Ajakava järgi digest",
    screen: "Ekraan",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot peab olema 5 MB või smaller.",
    screenshotQuickSharing: "Screenshot Quick Sharing",
    scrollSpeed: "Kerimine Kiirus",
    sdCard: "SD Kaart",
    sdCardStorageUsed: "SD kaart salvestusruum kasutatud",
    sdhTracksShouldIncludeSoundEffect: "SDH tracks should include sound effect tags [meeldib see] või speaker names (Nimi:).",
    searchContentUpdateReminder: "Otsing sisu uuendus reminder",
    searchSettings: "Otsing seaded",
    searchSettings_2: "Otsing seaded...",
    seconds: "sekundit",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Turvalisus alerts warn sina teave unrecognized logins, parool changes, ja 2FA changes isegi kui Tee Mitte Disturb on aktiivne. On sina sure?",
    securityCenter: "Turvalisus Keskus",
    seeOriginal: "Näe Original",
    seekDuration: "Seek kestus",
    selectFilter: "Vali filter",
    selectQualityForEveryVideo: "Vali kvaliteet jaoks iga video",
    selfServiceTools: "Self-Teenus Tools",
    sendDanmu: "Saada danmu",
    sending: "Sending...",
    sensorsWatch: "Sensors & Vaata",
    sent: "Sent",
    series: "Sari",
    seriesUpdateReminders: "Sari uuendus reminders",
    serviceNotifications: "Teenus teavitused",
    session: "Sessioon",
    set: "Määra",
    setAppLockPinInSettings: "Määra Rakendus Lukk PIN -s Seaded",
    setHowLongYouCanScroll: "Määra kuidas long sina saab kerimine Lühivideod video feed iga päev",
    setPin: "Määra PIN",
    setUpTotp2fa: "Määra Üles TOTP 2FA",
    settings: "Seaded",
    settingsCategories: "Seaded kategooriad",
    settingsCategoryNotFound: "Seaded Kategooria Mitte Leitud",
    sfxMasterVolume: "SFX Master Helitugevus",
    share: "Jaga",
    shortBookmarkDescriptionOptional: "Lühike bookmark kirjeldus (valikuline)...",
    shortSummaryOfYourFeedback: "Lühike kokkuvõte sinu tagasiside",
    shortTermProtection: "Lühike-term Protection",
    shortsFeedLimit: "Lühivideod feed limit",
    showAQuickShareBarAfter: "Näita quick jaga bar pärast capturing -s-mängija video kaader.",
    showHighlightedChatNoticesWhenViewers: "Näita highlighted vestlus notices kui vaatajad reach KuroCoin kingitus või animated kleebis milestones.",
    showSignLanguagePipOverlayWhen: "Näita Sign Keel PIP Overlay kui saadaval",
    signIn: "Logi sisse",
    signInRequired: "Logi sisse Kohustuslik",
    signInToAccount: "Logi sisse juurde Konto",
    signInToCustomizePerChannel: "Logi sisse juurde kohanda per-kanal teavitus alerts.",
    signInToImportSubscriptionsOr: "Logi sisse juurde impordi tellimused või esitusloendid.",
    signInToManage2faPasskeys: "Logi sisse juurde halda 2FA, passkeys, ja aktiivne seade sessions.",
    signInToManageLinkedIdentities: "Logi sisse juurde halda linked identities ja sub-profiles.",
    signInToOpenPrivateVault: "Logi sisse juurde ava Privaatne Vault.",
    signLanguage: "Sign Keel",
    signOut: "Logi välja",
    signOutAccount: "Logi välja konto",
    signedInKurotubeAccountInGood: "Signed--s KuroTube konto -s hea standing",
    singleEpisode: "Single Episood",
    singleColumnVideoAutoplay: "Single-column Video Autoplay",
    singleTapDanmuToLikeOr: "Single-puudutus danmu juurde meeldib või teata",
    sleepReminder: "Maga Reminder",
    sleepTimer: "Maga Timer",
    sleepTimerEndedPlaybackPaused: "Maga timer ended — taasesitus paused.",
    slow: "Slow",
    small: "Väike",
    smartDigestQuietHoursWebPush: "Smart Digest, Quiet Tundi & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Mõned funktsioonid mai mitte kuva -l ekraan due juurde erinev video properties",
    source: "Source",
    speed: "Kiirus",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Alusta taasesitus kui entering video üksikasjad",
    startTime: "Alusta Aeg",
    startTimeHhMm: "Alusta Aeg (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Saada",
    submitEncounteredPlaybackIssuesWeLl: "Saada encountered taasesitus probleemid, we'll fix neid ASAP meow~",
    subscriptionReservationNotifications: "Subscription/reservation teavitused",
    subscriptions: "Tellimused",
    subscriptionsExportedAsOpml: "Tellimused exported as OPML",
    subtitleAiDubbing: "Subtiiter & AI Dubbing",
    subtitleFeedbackMode: "Subtiiter Tagasiside Mode",
    subtitleRepositioning: "Subtiiter repositioning",
    subtitleSettings: "Subtiiter Seaded",
    subtitles: "Subtiitrid",
    subtitlesSdhAccessibilityTracks: "Subtiitrid, SDH & Accessibility Tracks",
    suggestVideosIMightLikeTo: "Suggest videod Mina might meeldib juurde vaata -l TV.",
    supporterRanksLevelBadges: "Supporter ranks & tase märgid",
    surfaceColor: "Surface Värv",
    switchBetweenHalfFullScreenPlayer: "Lülitu vahel half/full ekraan mängija via gyroscope",
    switchProfileVerifyIdentityOrManage: "Lülitu profiil, kinnita identity, või halda konto status",
    takoMascotAnimations: "Tako Maskoti animatsioons",
    tapDanmuToLikeCopyEtc: "Puudutus danmu juurde meeldib, kopeeri, etc.",
    tapHereToManageNotificationSettings: "Puudutus siin juurde halda teavitus seaded jaoks iga subscribed kanal",
    tappingHomeButtonWhileWatchingContinues: "Tapping Kodu nupp samal ajal kui vaatamine continues taasesitus -s miniature mängija -l parimad muu apps",
    termsOfService: "Tingimused Teenus",
    textSizeScaling: "Tekst Suurus Scaling",
    thatNicknameIsAlreadyTaken: "See nickname on juba taken.",
    themeStudioAa451: "Teema Stuudio (AA 4.5:1 Contrast Guard)",
    timer: "Timer",
    today: "Täna",
    todaySScreenWatchTime24: "Today's Ekraan & Vaata Aeg (24 Tundi)",
    toggleCaptions: "Lülita Subtiitrid",
    toggleDanmaku: "Lülita Danmaku",
    toggleDanmu: "Lülita Danmu",
    toggleFullscreen: "Lülita Täisekraan",
    toggleMute: "Lülita Vaigista",
    toggleTheaterMode: "Lülita Theater Mode",
    top: "Parimad",
    topSafeZones: "Parimad turvaline zones",
    topZones: "Parimad ZONES",
    totalWatchTimeReal: "TOTAL Vaata Aeg (REAL)",
    totpCodeToDisable: "TOTP kood juurde keela",
    totpDisabled: "TOTP keelatud.",
    totpEnabled: "TOTP lubatud!",
    touchTargetSize: "Puute Target Suurus",
    translationSubtitles: "Translation & Subtiitrid",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro maskott break suggestions ajal continuous vaatamine",
    tritanopiaBlueWeak: "Tritanopia (Sinine-Weak)",
    turnOff: "Keera Off",
    turnOffAccountSecurityNotification: "Keera off Konto Turvalisus Teavitus?",
    turnOffBedtimeModeNow: "Keera Off Bedtime Mode Nüüd",
    twoFingerDoubleTapToToggle: "Kaks-finger double-puudutus juurde lülita danmu",
    uiSoundEffectsKawaiiSfx: "UI Sound Effects (Kawaii SFX)",
    uidCopied: "UID copied",
    ultraHd: "Ultra HD",
    unblock: "Unblock",
    unblockAll: "Unblock Kõik",
    unfollowedUserMessageAlerts: "Unfollowed Kasutaja Sõnum Alerts",
    unlockWithPasskey: "Ava lukk koos Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Esitusloend",
    updatePassword: "Uuendus Parool",
    updateReadyReloadToApply: "Uuendus valmis — laadi uuesti juurde rakenda!",
    updateRemindersForFollowedCreators: "Uuendus reminders jaoks followed loojad",
    updates: "Uuendused",
    uploadAJpegPngOrWebp: "Laadi üles JPEG, PNG, või WebP foto (max 5 MB). Sina saab crop see enne saving.",
    uploadOverWiFiOnly: "Laadi üles üle Wi-Fi ainult",
    uploadServiceNotification: "Laadi üles Teenus Teavitus",
    useJpegPngOrWebpScreenshot: "Kasuta JPEG, PNG, või WebP screenshot.",
    useSdCard: "Kasuta SD kaart",
    used: "kasutatud",
    usedForAgeRestrictedContentVerification: "Kasutatud jaoks vanus-piiratud sisu kinnitamine.",
    valueAddedServiceNotifications: "Väärtus-added teenus teavitused",
    vaultQuickHideEnabled: "Vault Quick-Peida lubatud",
    vaultWillAutomaticallyRelockWhenYou: "Vault saab automatically relock kui sina lahku see page või lülitu apps.",
    verificationUnderReview: "Kinnitamine All Review",
    verified: "Kinnitatud",
    verifiedCreatorAccount: "Kinnitatud Looja Konto",
    verify: "Kinnita",
    verifyParentalAppLockPin: "Kinnita Parental / Rakendus Lukk PIN",
    verifying: "Verifying...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Video added juurde Privaatne Vault.",
    videoNotes: "Video Notes",
    videoQualityOnMobileNetworks: "Video kvaliteet -l mobiil networks",
    videoQualityOnWiFi: "Video kvaliteet -l Wi-Fi",
    videoRemovedFromVault: "Video eemaldatud -st Vault.",
    videoShareCode: "Video Jaga Kood",
    videoSourceDisplaySupportCheck: "Video Source & Kuva Tugi Kontrolli",
    videos: "videod",
    videos_2: "Videod",
    volumeNormalization: "Helitugevus Normalization",
    warmLowFrequencyPunch: "Soe low-frequency punch",
    watch: "Vaata",
    watchLater: "Vaata hiljem",
    watchOnTv: "Vaata -l TV",
    watchOnTvAlerts: "Vaata -l TV Alerts",
    watchTimeStatistics: "Vaata aeg statistics",
    watched: "Watched",
    watchedThisWeek: "Watched see nädal",
    watchedToday: "Watched täna",
    watermarkLivePreview: "Watermark Otse Preview",
    week: "Nädal",
    weeklyTotal: "Iganädalane total",
    whenAutoplayIsEnabledASuggested: "Kui autoplay on lubatud, suggested video saab automatically esita järgmine.",
    whenEnabledNoPushNotificationsWill: "Kui lubatud, ei push teavitused saab olema received ajal Tee Mitte Disturb tundi",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kui lubatud, suspected harassment ja inappropriate conversations saab olema automatically blokeeritud",
    whenEnabledWatermarksWillBeAdded: "Kui lubatud, watermarks saab olema added juurde pildid posted -s dynamics ja kommentaarid",
    whenEnabledYouWillReceivePush: "Kui lubatud, sina saab receive push teavitused samal ajal kui kasutades rakendus",
    whetherToReceiveNotificationsForLikes: "Whether juurde receive teavitused jaoks meeldimised ja sarnane actions",
    whoCanPostComments: "Kes saab postitus kommentaarid",
    whoCanPostDanmu: "Kes saab postitus danmu",
    whoCanSendPrivateMessages: "Kes saab saada privaatne sõnumid",
    wiFiOnly: "Wi-Fi Ainult",
    writeAShortBioOrAnime: "Kirjuta lühike bio või anime quote...",
    yes: "Jah",
    youAppearOfflineChangesAreSaved: "Sina appear võrguühenduseta. Changes on salvestatud locally ja queued jaoks sünkrooni kui sina reconnect.",
    youAreOnTheLatestVersion: "Sina on -l viimased versioon (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Sina on mitte subscribed juurde ükskõik milline kanalid veel.",
    youWillReceiveNotificationsForComments: "Sina saab receive teavitused jaoks kommentaarid, danmu (bullet kommentaar), etc. -st need inimesed",
    yourChannel: "Sinu kanal",
    yourScheduledDailyDigestIsReady: "Sinu ajakava järgi igapäevane digest on valmis -s Teavitused.",
    zoom: "Suum",
    zoomToFillScreen: "Suum juurde fill ekraan",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Action confirmed!",
    audioEchoWarning: "Heli Echo Hoiatus",
    closeContributionModal: "Sulge contribution modal",
    closeFeedDialog: "Sulge feed dialog",
    closeModal: "Sulge modal",
    closeOpmlImportModal: "Sulge OPML impordi modal",
    closeShareDialog: "Sulge jaga dialog",
    confirmKurotubeAction: "Kinnita KuroTube Action",
    deleteDocument: "Kustuta dokument",
    deleteEmail: "Kustuta e-post",
    deleteVocabulary: "Kustuta vocabulary",
    deviceStorageQuotaIsFullDelete: "Seade salvestusruum quota on full. Kustuta kohalik videod või vana allalaadimised ja proovi uuesti.",
    dialog: "Dialog",
    documentDeleted: "Dokument kustutatud",
    emailDeleted: "E-post kustutatud",
    externalLinkWarning: "External Link Hoiatus",
    failedToRemoveVideo: "Ebaõnnestus juurde eemalda video.",
    highlightVoteRemoved: "Highlight hääl eemaldatud.",
    noteDeleted: "Note kustutatud",
    openDemoModal: "Ava Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast Süsteem:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration oli tühistatud või ebaõnnestus.",
    removeFromPlaylist: "Eemalda -st esitusloend",
    removedFromSaved: "Eemaldatud -st salvestatud",
    signInToCancelATime: "Logi sisse juurde tühista aeg capsule.",
    signInToDeleteClips: "Logi sisse juurde kustuta klipid.",
    signInToDeleteComments: "Logi sisse juurde kustuta kommentaarid.",
    signInToRemoveYourVote: "Logi sisse juurde eemalda sinu hääl.",
    takoAlwaysMakesSureDialogsLook: "Tako alati makes sure dialogs vaata puhas -l mobiil ja tablet seadmed!",
    takoNoticedAnUnexpectedIssueLoading: "Tako noticed unexpected probleem laadimine see vaade. Kasuta actions allpool juurde recover.",
    thisIsAKurotubeModalDialog: "See on KuroTube modal dialog koos smooth 60FPS kevad animatsioon, kerimine locking, ja consistent nupp paigutus.",
    videoRemovedFromPlaylist: "Video eemaldatud -st esitusloend.",
    vocabularyDeleted: "Vocabulary kustutatud.",
    warningQualityLoweredDueToNetwork: "Hoiatus: Kvaliteet lowered due juurde võrk!",
    youDoNotHavePermissionTo: "Sina tee mitte on luba juurde tühista see aeg capsule.",
    youDoNotHavePermissionTo_2: "Sina tee mitte on luba juurde kustuta see kommentaar.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Kõik teavitused cleared",
    allNotificationsMarkedAsRead: "Kõik teavitused marked as loe",
    allWatchActivityAndCreatorUpdates: "Kõik vaata tegevus ja looja uuendused saab appear siin.",
    browserNotificationPermissionIsDeniedEnable: "Brauser teavitus luba on keelatud. Luba see -s sinu brauser site seaded.",
    building: "Building...",
    bundleIntoDigest: "Bundle sisse Digest",
    clearAll: "Tühjenda Kõik",
    clearNotifications: "Tühjenda teavitused",
    clearSearch: "Tühjenda Otsing",
    digestIsCurrentlyPausedOrSnoozed: "Digest on currently paused või snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed jaoks 2 tundi.",
    hideThisNotification: "Peida see teavitus",
    items: "items",
    justNow: "Lihtsalt nüüd",
    loadingMoreNotifications: "Laadimine rohkem teavitused...",
    localNotificationPermissionIsAvailableBut: "Kohalik teavitus luba on saadaval, but VAPID / FCM taust push on mitte configured -s see kohalik runtime — kaug taust push kui closed requires server deployment.",
    markAllAsRead: "Mark kõik as loe",
    markAsUnread: "Mark as unread",
    moveToDigest: "Liigu juurde Digest",
    muteChannel: "Vaigista Kanal",
    newText: "uus",
    newEpisodes: "uus episoodid",
    newNotificationReceived: "Uus teavitus received!",
    newVideos: "uus videod",
    noMatchingResults: "Ei matching tulemused",
    noUnreadNotifications: "Ei unread teavitused",
    notificationHidden: "Teavitus peidetud",
    notificationOptions: "Teavitus Options",
    notificationRemoved: "Teavitus eemaldatud",
    notificationSettings: "Teavitus seaded",
    notificationsCleared: "Teavitused cleared",
    openFull: "Ava Full →",
    optionsMenu: "Options Menüü",
    priority: "Priority",
    priority_2: "Priority: ",
    quietHoursActive: "Quiet Tundi Aktiivne",
    quietHoursFormatMustBeHh: "Quiet tundi vorming peab olema HH:mm (00:00 - 23:59).",
    readAll: "Loe Kõik",
    removeChannelPriority: "Eemalda Kanal Priority",
    removePriority: "Eemalda Priority",
    searchNotifications: "Otsing Teavitused",
    searchNotifications_2: "Otsing teavitused...",
    signInToSaveChannelRules: "Logi sisse juurde salvesta kanal rules.",
    signInToYourAccountTo: "Logi sisse juurde sinu konto juurde salvesta teavitus eelistused.",
    simulateIncomingNotification: "Simulate incoming teavitus",
    smartDigest: "Smart Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Puudutus juurde collapse",
    thisBrowserAndroidWebviewDoesNot: "See brauser / Android WebView teeb mitte tugi Web Teavitus API. Alerts saab ikka olema delivered juurde sinu -s-rakendus teavitused.",
    unread: "Unread",
    viewAllNotifications: "Vaata kõiki Teavitused",
    watchNow: "Vaata Nüüd",
    webPushIsReadyToReceive: "Web Push on valmis juurde receive teavitused kui permitted.",
  },
  states: {
    aBExperimentNotFound: "A/B experiment mitte leitud.",
    aBVariantNotFound: "A/B variant mitte leitud.",
    clipNotFoundOrHiddenBy: "Klipp mitte leitud või peidetud -lt modereerimine.",
    commentOrPhotoCannotBeEmpty: "Kommentaar või foto ei saa olema tühi.",
    componentFailedToLoad: "Component ebaõnnestus juurde laadi",
    danmakuTextCannotBeEmpty: "Danmaku tekst ei saa olema tühi.",
    deviceIsStillOfflineCheckWi: "Seade on ikka võrguühenduseta. Kontrolli Wi-Fi või airplane mode.",
    duetRecordingFileIsEmptyOr: "Duet salvestamine fail on tühi või on mitte been recorded veel.",
    emptyFile0BytesPleaseChoose: "Tühi fail (0 bytes). Palun choose kehtiv video fail.",
    failedToChangeRole: "Ebaõnnestus juurde muutus role",
    failedToCopyJson: "Ebaõnnestus juurde kopeeri JSON",
    failedToDownloadFeed: "Ebaõnnestus juurde laadi alla feed.",
    failedToExportData: "Ebaõnnestus juurde ekspordi andmed: ",
    failedToJoinVoiceChat: "Ebaõnnestus juurde join hääl vestlus.",
    failedToLoadBundledDemoVideo: "Ebaõnnestus juurde laadi bundled demo video asset",
    failedToLoadImageForCompression: "Ebaõnnestus juurde laadi pilt jaoks compression",
    failedToLoadVideoSegment: "Ebaõnnestus juurde laadi video segment!",
    failedToLoadXmlFeed: "Ebaõnnestus juurde laadi XML feed.",
    failedToOpenMicrophone: "Ebaõnnestus juurde ava mikrofon.",
    failedToPublishReactionDuet: "Ebaõnnestus juurde publish Reaktsioon Duet.",
    failedToReadOpmlFile: "Ebaõnnestus juurde loe OPML fail.",
    failedToRecordCardReview: "Ebaõnnestus juurde record kaart review.",
    failedToRunOpmlImport: "Ebaõnnestus juurde jookse OPML impordi.",
    failedToSubmitContribution: "Ebaõnnestus juurde saada contribution.",
    failedToSubmitHighlightVote: "Ebaõnnestus juurde saada highlight hääl.",
    failedToSubmitReportPleaseSign: "Ebaõnnestus juurde saada teata. Palun logi sisse esimene.",
    failedToSubmitSuggestion: "Ebaõnnestus juurde saada suggestion.",
    failedToUpdatePlaylist: "Ebaõnnestus juurde uuendus esitusloend",
    failedToVote: "Ebaõnnestus juurde hääl.",
    inboxEmpty: "Inbox Tühi",
    inputWithError: "Input koos Viga",
    interactiveEventNotFoundForThis: "Interactive sündmus mitte leitud jaoks see video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube on engineered koos 60FPS performance, Viga Boundary isolation, multi-keel tugi, ja responsive layouts üle phones, tablets, desktops, ja ultrawide screens.",
    loadingOembed: "Laadimine oEmbed...",
    loadingPlaylists: "Laadimine esitusloendid...",
    loadingTopicPosts: "Laadimine topic postitused...",
    loadingXmlFeed: "Laadimine XML feed...",
    loadingYourStudyDeck: "Laadimine sinu study deck...",
    loading: "Laadimine...",
    noCommunityMarkerSuggestionsForThis: "Ei kogukond marker suggestions jaoks see video veel.",
    noMomentClipsForThisEpisode: "Ei moment klipid jaoks see episood veel",
    noNotesOrBookmarksYet: "Ei notes või bookmarks veel",
    noPasskeysRegisteredOnThisAccount: "Ei Passkeys registered -l see konto veel.",
    noPublicItemsAvailableForThis: "Ei avalik items saadaval jaoks see feed veel.",
    noSavedPlaylistsYetCreateYour: "Ei salvestatud esitusloendid veel. Loo sinu esimene esitusloend allpool.",
    noSavedVocabularyYet: "Ei Salvestatud Vocabulary Veel",
    noVideosFromFollowedChannelsYet: "Ei Videod -st Followed Kanalid Veel",
    noVideosInDatabaseYet: "Ei Videod -s Database Veel",
    noteContentOrBookmarkLabelCannot: "Note sisu või bookmark silt ei saa olema tühi.",
    offlineModeNoInternetConnectionShowing: "Võrguühenduseta Mode — Ei internet ühendus. Showing salvestatud kohalik andmed.",
    originalSourceVideoNotFound: "Original source video mitte leitud.",
    playlistNameCannotBeEmpty: "Esitusloend nimi ei saa olema tühi.",
    playlistNotFound: "Esitusloend mitte leitud.",
    schemaValidationFailed: "Schema validation ebaõnnestus",
    sourceVideoNotFound: "Source video mitte leitud.",
    studyCardNotFound: "Study kaart mitte leitud.",
    suggestionNotFound: "Suggestion mitte leitud.",
    thisPlaylistHasNoVideosYet: "See esitusloend on ei videod veel.",
    timeCapsuleCommentCannotBeEmpty: "Aeg capsule kommentaar ei saa olema tühi.",
    timeCapsuleNotFound: "Aeg capsule mitte leitud.",
    uploadingContribution: "Uploading contribution...",
    useVideoOptionsToDownloadOffline: "Kasuta video options juurde laadi alla võrguühenduseta.",
    userSessionNotFound: "Kasutaja sessioon mitte leitud.",
    vocabularyEntryNotFound: "Vocabulary entry mitte leitud.",
    wordOrPhraseCannotBeEmpty: "Word või phrase ei saa olema tühi.",
  },
  player: {
    follow: "+ Jälgi",
    msg_1DayAgo: "1 päev ago",
    about: "Teave",
    active: "aktiivne",
    adaptsToVideoSourceResolutionScreen: "Adapts juurde video source eraldusvõime & ekraan",
    advanceLyrics025Seconds: "Advance sõnad 0.25 sekundit",
    audioDubbingTrack: "Heli Dubbing Lugu",
    audioModeActive: "Heli Mode Aktiivne",
    audioTrackChanged: "Heli lugu muudetud.",
    authenticationRequired: "Authentication kohustuslik.",
    backToHome: "Tagasi avalehele",
    backToMenu: "Tagasi juurde menüü",
    backgroundPlay: "Taust esita",
    backgroundPlayDisabled: "Taust esita keelatud",
    backgroundPlayEnabled: "Taust esita lubatud",
    beTheFirstToComment: "Olema esimene juurde kommentaar!",
    beTheFirstToSuggest: "Olema esimene juurde suggest",
    bedtimeModeActiveAutoplayPaused: "Bedtime mode aktiivne — autoplay paused.",
    best560SecondHighlightMomentsStraight: "Parim 5–60 sekund highlight moments straight -st native mängija",
    bookmarkSaved: "Bookmark salvestatud!",
    brightness: "Brightness",
    browserWirelessDisplayPickerAvailable: "Brauser wireless kuva picker saadaval.",
    bufferingVideo: "Buffering video",
    by: "-lt",
    canvasStreamIsNotSupportedOn: "Canvas voog on mitte supported -l see seade.",
    captionFileIsInvalidAndCould: "Caption fail on kehtetu ja could mitte olema fully parsed.",
    cardTitleEGCharacterName: "Kaart pealkiri (e.g. Character nimi, OST pealkiri...)",
    castTargetPromptCompleted: "Cast target prompt lõpetatud.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular võrk detected — choose taasesitus kvaliteet.",
    character: "Character",
    checkingAudioDubbingTracks: "Checking heli dubbing tracks...",
    clearScreen: "Tühjenda Ekraan",
    clearSearch: "Tühjenda otsing",
    clearXRaySearch: "Tühjenda X-Ray otsing",
    clipContainsSpoilers: "Klipp Contains Spoilers",
    clipDeleted: "Klipp kustutatud.",
    clipLinkCopiedToClipboard: "Klipp link copied juurde clipboard!",
    clip: "Klipp:",
    clippedBy: "Clipped -lt",
    closeCard: "Sulge kaart",
    closeComments: "Sulge kommentaarid",
    closeDescription: "Sulge kirjeldus",
    closeDetails: "Sulge üksikasjad",
    closeEndScreen: "Sulge Lõpp Ekraan",
    closeFeedback: "Sulge tagasiside",
    closeLyricsPanel: "Sulge sõnad panel",
    closeMenu: "Sulge menüü",
    closeMiniplayer: "Sulge miniplayer",
    closeSignLanguageWindow: "Sulge sign keel aken",
    closeXRay: "Sulge X-Ray",
    commentDeleted: "Kommentaar kustutatud",
    commentPosted: "Kommentaar posted!",
    commentReported: "Kommentaar reported",
    communityClips: "Kogukond Klipid",
    communityTrackContributors: "Kogukond Lugu Contributors",
    containsSpoiler: "Contains Spoiler",
    containsSpoilers: "Contains Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Kopeeri ebaõnnestus",
    createShortNow: "Loo Lühike Nüüd",
    creatorAuthenticationRequired: "Looja authentication kohustuslik.",
    creatorsCanUploadLrcEnhancedLrc: "Loojad saab laadi üles.LRC, Enhanced LRC (<mm:ss.xx>), või.VTT failid via Stuudio Lugu Manager.",
    dailyShortsLimitReached: "Igapäevane Lühivideod Limit Reached",
    danmakuIsDisabledByTheCreator: "Danmaku on keelatud -lt looja.",
    danmuColor: "Danmu Värv:",
    danmuCopied: "Danmu copied",
    danmuDisabled: "Danmu Keelatud",
    danmuLiked: "Danmu meeldinud",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu reported",
    danmuSent: "Danmu sent!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Vaikimisi Vaade",
    delayLyrics025Seconds: "Delay sõnad 0.25 sekundit",
    describeTypoTranslationFixOrTiming: "Describe typo, translation fix, või timing offset...",
    describeYourFeedbackOrIssue: "Describe sinu tagasiside või probleem...",
    dislike: "Dislike",
    dismissReminder: "Dismiss reminder",
    donTRecommendThisChannel: "Don't recommend see kanal",
    downloadBlockedWiFiOnlyDownload: "Laadi alla blokeeritud: Wi-Fi-ainult laadi alla poliitika on aktiivne -l cellular.",
    editedApprovedByOwner: "Edited & omanik kiitis heaks.",
    embedUnavailable: "Embed Pole saadaval",
    embeddingIsNotAllowedForThis: "Embedding on mitte allowed jaoks see video.",
    endS: "Lõpp (s)",
    endSeconds: "Lõpp (sekundit)",
    endScreenRecommendations: "Lõpp Ekraan Recommendations",
    endTimeMustBeGreaterThan: "Lõpp aeg peab olema greater than alusta aeg.",
    enterParentalPin: "Sisene Parental PIN",
    errorLoadingMedia: "Viga laadimine media.",
    exitFullscreen: "Välju täisekraan",
    exitFullscreenKaraokeView: "Välju täisekraan karaoke vaade",
    expandPlayer: "Expand mängija",
    factDescriptionOrContextForThis: "Fakt kirjeldus või context jaoks see timestamp...",
    failedSendingFeedback: "Ebaõnnestus sending tagasiside",
    failedToCancelTimeCapsule: "Ebaõnnestus juurde tühista aeg capsule.",
    failedToCaptureVideoFrame: "Ebaõnnestus juurde capture video kaader.",
    failedToCreateScreenshotImageFile: "Ebaõnnestus juurde loo screenshot pilt fail.",
    failedToDeleteClip: "Ebaõnnestus juurde kustuta klipp.",
    failedToLoadEmbedPlayer: "Ebaõnnestus juurde laadi embed mängija.",
    failedToLoadLyricsFile: "Ebaõnnestus juurde laadi sõnad fail.",
    failedToLoadLyricsTrack: "Ebaõnnestus juurde laadi sõnad lugu.",
    failedToLoadShortVideo: "Ebaõnnestus juurde laadi Lühike video",
    failedToPostComment: "Ebaõnnestus juurde postitus kommentaar",
    failedToRecordVideoLoop: "Ebaõnnestus juurde record video kordus.",
    failedToRestartInteractiveStoryPath: "Ebaõnnestus juurde restart interactive lugu path.",
    failedToSaveNote: "Ebaõnnestus juurde salvesta note.",
    failedToSaveOffline: "Ebaõnnestus juurde salvesta võrguühenduseta",
    failedToScheduleTimeCapsule: "Ebaõnnestus juurde ajakava aeg capsule.",
    failedToSendXRaySuggestion: "Ebaõnnestus juurde saada X-Ray suggestion.",
    failedToUpdateTimeCapsule: "Ebaõnnestus juurde uuendus aeg capsule.",
    featuredClip: "Esiletõstetud Klipp",
    follow_2: "Jälgi",
    followYourFavoriteCreatorsSoTheir: "Jälgi sinu lemmik loojad so nende lühike videod appear -s see tab.",
    followers: "Jälgijad",
    following: "Jälgitavad",
    frameSavedToDevice: "Kaader salvestatud juurde seade.",
    fullscreen: "Täisekraan",
    fullscreenKaraokeMode: "Täisekraan karaoke mode",
    fullscreenKaraokeMode_2: "Täisekraan Karaoke Mode",
    hiddenFromRecommendations: "Peidetud -st recommendations",
    highlights: "Highlights",
    highlightsReelFinishedPlaying: "Highlights Reel finished playing.",
    includeActiveSubtitleOverlay: "Include aktiivne subtiiter overlay",
    instrumentalMode: "Instrumental Mode",
    instrumentalUnavailable: "Instrumental Pole saadaval",
    invalidCaptionFile: "Kehtetu caption fail:",
    invalidVideoId: "Kehtetu video ID.",
    invalidXRayCardCategory: "Kehtetu X-Ray kaart kategooria.",
    invalidXRayCardImageUrl: "Kehtetu X-Ray kaart pilt URL.",
    jumpTo: "Hüppa juurde",
    kurotubeClip: "KuroTube Klipp",
    likeClip: "Meeldib klipp",
    likeShort: "Meeldib Lühike",
    linkCopiedToClipboard: "Link copied juurde clipboard",
    linkMustBeAValidHttp: "Link peab olema kehtiv http(s) URL või internal route (/vaata/...).",
    loadingAndParsingLyrics: "Laadimine ja parsing sõnad...",
    loadingKurotubeEmbedPlayer: "Laadimine KuroTube embed mängija...",
    loadingKurotubeShorts916: "Laadimine KuroTube Lühivideod 9:16...",
    loadingSubtitleLanguages: "Laadimine subtiiter languages...",
    loadingVideo: "Laadimine video...",
    locationSetting: "Asukoht / Setting",
    lockScreen: "Lukk ekraan",
    lockedTapLock: "Lukustatud • Puudutus lukk",
    loopMax5s: "Kordus (Max 5s)",
    loopDuration: "Kordus Kestus",
    loopThisLine: "Kordus See Line:",
    lyrics: "Sõnad",
    lyricsFileContentIsEmptyOr: "Sõnad fail sisu on tühi või unreadable.",
    lyricsFormatWarnings: "Sõnad Vorming Warnings",
    manageTimeSettings: "Halda Aeg Seaded",
    markDanmuAsSpoiler: "Mark Danmu as Spoiler",
    markdownNoteSaved: "Markdown note salvestatud!",
    markedAsNotInterested: "Marked as Mitte Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder salvestamine on mitte supported -l see brauser.",
    minimizeToMiniplayer: "Minimize juurde Miniplayer",
    musicOst: "Muusika / OST",
    newText: "Uus",
    nextEpisode: "Järgmine episood",
    noCastDevicesFoundOnCurrent: "Ei Cast seadmed leitud -l praegune võrk.",
    noClipsPublishedYet: "Ei klipid published veel",
    noInstrumentalAudioTrackProvidedBy: "Ei instrumental heli lugu provided -lt looja.",
    noLiveShortsRightNow: "Ei Otse Lühivideod Right Nüüd",
    noLyricsTrackYet: "Ei sõnad lugu veel",
    noMessagesInTheWaitingRoom: "Ei sõnumid -s waiting ruum veel. Ütle tere juurde looja ja muu vaatajad!",
    noNativeCastReceiverAvailableIn: "Ei native Cast receiver saadaval -s see WebView.",
    noShortsFromFollowedChannelsYet: "Ei Lühivideod -st Followed Kanalid Veel",
    noSyncedLyricsHaveBeenAdded: "Ei synced sõnad on been added juurde see video veel.",
    noValidTimestampedLyricLinesFound: "Ei kehtiv timestamped lyric lines leitud -s see lugu.",
    noXRayCardsMatchYour: "Ei X-Ray cards match sinu filter.",
    notInterested: "Mitte interested",
    noteTheCreatorHasNotUploaded: "Note: looja on mitte uploaded dedicated instrumental heli lugu jaoks see video veel.",
    nowShowing: "Nüüd SHOWING",
    onlyTheVideoOwnerCanEdit: "Ainult video omanik saab muuda official X-Ray cards.",
    onlyTheVideoOwnerCanModerate: "Ainult video omanik saab moderate X-Ray kaart suggestions.",
    openAnyVideoAndPressThe: "Ava ükskõik milline video ja vajuta Klipp nupp -s mängija juurde trim 5–60 sekund segment.",
    openSourceVideo: "Ava Source Video",
    original: "Original",
    originalAudio: "Original heli",
    originalAudio_2: "Original Heli",
    originalBy: "Original -lt ",
    originalVideo: "Original Video",
    originalVideoResolutionStream: "Original video eraldusvõime voog",
    ownerDisabledCapturesForThisVideo: "Omanik keelatud captures jaoks see video.",
    pauseVideo: "Paus video",
    pictureInPictureIsDisabledIn: "Pilt--s-Pilt on keelatud -s Taasesitus Seaded.",
    pictureInPictureUnavailable: "Pilt--s-Pilt pole saadaval",
    playClipSegment: "Esita Klipp Segment",
    playShort: "Esita Lühike",
    playVideo: "Esita video",
    playbackEnded: "Taasesitus ended.",
    playbackFeedbackSubmitted: "Taasesitus tagasiside submitted!",
    playbackPosition: "Taasesitus position",
    playerSettings: "Mängija seaded",
    playingVideo: "Playing video.",
    position: "Position",
    premiereLive: "Premiere Otse",
    premiereWaitingRoom: "PREMIERE WAITING Ruum",
    preparingMedia: "Preparing media...",
    quickShare: "Quick Jaga",
    readyToScanForRemotePlayback: "Valmis juurde scan jaoks Kaug Taasesitus / external kuva.",
    recordedLoopOutputIsEmptyEnsure: "Recorded kordus output on tühi. Ensure video on playing ja supports CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Lükatud tagasi -lt video omanik.",
    releaseToMinimize: "Väljalase juurde Minimize",
    resetLyricsOffset: "Lähtesta sõnad offset",
    resizeSignLanguageWindow: "Resize sign keel aken",
    restart: "Restart",
    retakeFrame: "Retake Kaader",
    revealClip: "Reveal Klipp",
    revealVideo: "Reveal Video",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Ajakava järgi premiere:",
    screenLockedTapLockToUnlock: "Ekraan lukustatud. Puudutus lukk juurde ava lukk.",
    screenshotFrame: "Screenshot kaader",
    screenshotQuickSharingIsActive: "Screenshot Quick Sharing on aktiivne",
    searchCharactersVoiceActorsMusicOr: "Otsing characters, hääl actors, muusika, või trivia...",
    searchClipTitleSourceVideoOr: "Otsing klipp pealkiri, source video, või looja...",
    searchClips: "Otsing klipid",
    searchShorts: "Otsing Lühivideod",
    searchTitleCreatorOrTag: "Otsing pealkiri, looja, või #silt...",
    segments: "Segments",
    selectAudioTrack: "Vali Heli Lugu",
    selectLyricsTrack: "Vali sõnad lugu",
    selectSubtitles: "Vali Subtiitrid",
    send: "Saada",
    sendComment: "Saada kommentaar",
    sendFeedback: "Saada tagasiside",
    sendShortsFeedback: "Saada Lühivideod Tagasiside",
    sent: "Sent!",
    settingsMenu: "Seaded menüü",
    shareClip: "Jaga klipp",
    shortDescription: "Lühike Kirjeldus",
    shortNotFound: "Lühike Mitte Leitud",
    shortSubtitleOptionalEGCv: "Lühike subtiiter (valikuline, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Lühike X-Ray kaart kirjeldus on kohustuslik.",
    shortsOptions: "Lühivideod options",
    shortsVideoOptions: "Lühivideod Video Options",
    showAllShorts: "Näita Kõik Lühivideod",
    showScreenUi: "Näita Ekraan UI",
    showShort: "Näita Lühike",
    showUi: "Näita UI",
    sign: "Sign",
    signInToBlock: "Logi sisse juurde blokeeri",
    signInToFollow: "Logi sisse juurde jälgi",
    signInToLikeClips: "Logi sisse juurde meeldib klipid.",
    signInToReact: "Logi sisse juurde react",
    signInToReport: "Logi sisse juurde teata",
    signInToSaveStoryChoices: "Logi sisse juurde salvesta lugu choices.",
    signInToSendPremiereChat: "Logi sisse juurde saada Premiere vestlus.",
    signInWithAnActiveAccount: "Logi sisse koos aktiivne konto juurde halda X-Ray cards.",
    signInWithAnActiveAccount_2: "Logi sisse koos aktiivne konto juurde saada X-Ray kaart suggestion.",
    signLanguageInterpreter: "Sign Keel Interpreter",
    signLanguageWindowUseArrowKeys: "Sign Keel aken (kasuta arrow keys juurde liigu)",
    skip: "Jäta vahele",
    sleepModeActiveAutoPlayPaused: "Maga Mode aktiivne — auto-esita paused.",
    sleepTimerFinishedPlaybackPaused: "Maga timer finished, taasesitus paused.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard aktiivne — puudutus video juurde reveal",
    spoilerGuardIsHidingThisShort: "Spoiler Guard on hiding see Lühike juurde protect sinu viewing kogemus.",
    spoilerHeavyVideo: "Spoiler-Heavy Video",
    startS: "Alusta (s)",
    startAndEndTimesMustBe: "Alusta ja lõpp times peab olema non-negative numbers.",
    stopLoop: "Peata Kordus",
    style: "Style:",
    subOff: "Sub Off",
    submitToModerationQueue: "Saada juurde Modereerimine Järjekord",
    submittingSuggestion: "Submitting Suggestion...",
    subtitleFeedback: "Subtiiter Tagasiside",
    subtitleFeedbackSent: "Subtiiter tagasiside sent!",
    subtitlesChanged: "Subtiitrid muudetud.",
    subtitlesOff: "Subtiitrid off",
    suggestCard: "Suggest Kaart",
    suggestXRayCardToCreator: "Suggest X-Ray Kaart juurde Looja",
    switchToVideo: "Lülitu juurde Video",
    switchedBackToOriginalVocals: "Switched tagasi juurde original vocals",
    switchedToOriginalAudioText: "Switched juurde original heli & tekst",
    syncAdjustment: "Sünkrooni Adjustment",
    syncedLyricsKaraoke: "Synced Sõnad & Karaoke",
    syncedLyricsKaraokeMode: "Synced Sõnad & Karaoke Mode",
    tapPlayToStartPlayback: "Puudutus Esita juurde alusta taasesitus",
    tapToReveal: "Puudutus juurde reveal",
    tapToRevealClip: "Puudutus juurde Reveal Klipp",
    tapToRevealThisXRay: "Puudutus juurde reveal see X-Ray teave",
    theVideoOwnerDisabledFrameLoop: " video omanik keelatud kaader & kordus capture jaoks see video.",
    theaterMode: "Theater Mode",
    thisSdhSubtitleTrackHasA: "See SDH subtiiter lugu on corrupted või kehtetu timestamp vorming.",
    thisVideoDoesNotHaveAny: "See video teeb mitte on ükskõik milline subtiiter keel tracks veel.",
    thisVideoIsMarkedAsSpoiler: "See video on marked as spoiler-heavy -lt its looja.",
    thisVideoOnlyProvidesOriginalAudio: "See video ainult provides original heli koos ei extra dubbing heli tracks.",
    thisWebviewDoesNotExposeNative: "See WebView teeb mitte expose native Kaug Taasesitus API. Kopeeri link allpool juurde ava -l TV või external mängija.",
    timeCapsuleCancelled: "Aeg capsule tühistatud.",
    timeCapsuleScheduled: "Aeg capsule ajakava järgi!",
    timeCapsuleUpdated: "Aeg capsule uuendatud.",
    toChat: "Juurde Vestlus",
    toggleSignLanguagePip: "Lülita Sign Keel PiP",
    toggleSubtitles: "Lülita subtiitrid",
    translation: "Translation",
    trending: "Trending",
    tryAgain: "Proovi uuesti",
    unavailable: "Pole saadaval",
    unlockScreen: "Ava lukk ekraan",
    unlockViaLevelOrCoinShop: "Ava lukk via Tase või Münt Pood",
    unlockWithPin: "Ava lukk koos PIN",
    unmute: "Unmute",
    upNext: "Üles Järgmine",
    uploaded: "Uploaded",
    verifiedCreator: "Kinnitatud Looja",
    verifyPinExtend: "Kinnita PIN & Extend",
    videoEnded: "Video ended",
    videoFailedToLoadCheckConnection: "Video ebaõnnestus juurde laadi. Kontrolli ühendus või laadi uuesti.",
    videoFramePreview: "Video kaader preview",
    videoIsNotReadyToCapture: "Video on mitte valmis juurde capture.",
    videoLoopSaved: "Video kordus salvestatud.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video paused",
    videoPaused_2: "Video paused.",
    videoPlaying: "Video playing",
    videoQuality: "Video kvaliteet",
    videoSceneXRay: "Video Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Video source teeb mitte luba canvas salvestamine (CORS).",
    videoSourceIsRestrictedByCors: "Video source on piiratud -lt CORS so kaader ei saa olema exported.",
    viewOriginal: "Vaade Original",
    viewReset: "Vaade Lähtesta",
    vocalsOffInstrumental: "Vocals: Off (Instrumental)",
    voiceActor: "Hääl Actor",
    volume: "Helitugevus",
    waitingRoomActive: "Waiting Ruum Aktiivne",
    watchFull: "Vaata Full",
    watchLater: "Vaata hiljem",
    watchOnKurotube: "Vaata -l KuroTube",
    watchPartyRoom: "Vaata Party Ruum",
    watching: "vaatamine",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Saab paus juures lõpp episood",
    writeAComment: "Kirjuta kommentaar...",
    writeALiveChatMessage: "Kirjuta otse vestlus sõnum...",
    xRayCardSuggestionNotFound: "X-Ray kaart suggestion mitte leitud.",
    xRayCardSuggestionSentTo: "X-Ray kaart suggestion sent juurde looja review järjekord.",
    xRayCardTitleIsRequired: "X-Ray kaart pealkiri on kohustuslik.",
    xRayCardTitleMustBe: "X-Ray kaart pealkiri peab olema 80 characters või fewer.",
    xRayVideoInfo: "X-Ray Video Teave",
  },
  downloads: {
    allOfflineVideosRemoved: "Kõik võrguühenduseta videod eemaldatud",
    allOfflineVideosWereRemovedDownload: "Kõik võrguühenduseta videod olid eemaldatud. Laadi alla sinu lemmik videod juurde vaata ilma mobiil andmed.",
    deleteAllDownloadedVideos: "Kustuta kõik downloaded videod?",
    downloadPausedBecauseDownloadOverWi: "Laadi alla paused sest \"Laadi alla üle Wi-Fi ainult\" on lubatud -l cellular ühendus.",
    downloaded: "Downloaded",
    downloads: "Allalaadimised",
    fileSize: "Fail Suurus",
    formatCodec: "Vorming & Codec",
    free: "Tasuta",
    internalAppStorage: "Internal Rakendus Salvestusruum",
    loadingMoreDownloadedVideos: "Laadimine rohkem downloaded videod...",
    manage: "Halda",
    noDownloadedVideosYet: "Ei Downloaded Videod Veel",
    noOfflineVideosToPlay: "Ei võrguühenduseta videod juurde esita",
    offlineDemoDownloadsRestored: "Võrguühenduseta demo allalaadimised restored",
    offlineFileDetails: "Võrguühenduseta Fail Üksikasjad",
    offlineVideoOptions: "Võrguühenduseta video options",
    playAll: "Esita Kõik",
    playOfflineVideo: "Esita Võrguühenduseta Video",
    playingOffline: "Playing võrguühenduseta",
    removeFromOfflineStorage: "Eemalda -st Võrguühenduseta Salvestusruum",
    restoreOfflineDemoCollection: "Taasta Võrguühenduseta Demo Kogumik",
    smartRecommendedDownloads: "Smart Soovitatud Allalaadimised",
    storage: "Salvestusruum",
    targetQuality: "Target Kvaliteet",
    title: "Pealkiri",
    videosBelowCanBePlayedAnytime: "Videod allpool saab olema played anytime ilma internet ühendus või mobiil andmed.",
    wiFiOnlyOn: "Wi-Fi Ainult -l",
    yesDeleteAll: "Jah, Kustuta Kõik",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Lisa",
    addWatchlist: "+ Lisa Watchlist",
    msg_1Hour: "+1 Tund",
    msg_30Coins: "+30 Mündid",
    msg_1TapFill: "1-Puudutus Fill",
    msg_100Completed: "100% lõpetatud",
    msg_15Seconds: "15 sekundit",
    msg_2DaysAgo: "2 päeva ago",
    msg_25VotingOptions: "2–5 voting options",
    msg_30Seconds: "30 sekundit",
    msg_5DaysAgo: "5 päeva ago",
    msg_5Seconds: "5 sekundit",
    msg_60Seconds: "60 sekundit",
    accept: "Accept",
    acceptRequest: "Accept taotlus",
    accountIsRestricted: "Konto on piiratud.",
    activeTitles: "Aktiivne Titles",
    addAShortNoteOptional: "Lisa lühike note (valikuline)...",
    addChannels: "Lisa Kanalid",
    addPoll: "Lisa poll",
    addToCategory: "Lisa juurde kategooria",
    addToPlaylist: "Lisa juurde Esitusloend",
    addYourQuoteComment: "Lisa sinu quote kommentaar...",
    addedToWatchLater: "Added juurde Vaata hiljem",
    airing: "AIRING",
    airingNow: "Airing Nüüd",
    allHours: "Kõik Tundi",
    allSubscriptions: "Kõik tellimused",
    allowFollowersToParticipateBySending: "Luba jälgijad juurde participate -lt sending postitused ja replies",
    allowFollowersToSubmitPostsIn: "Luba jälgijad juurde saada postitused -s sinu Postitused tab",
    analytics: "Analüütika",
    animatedGifBannerUploaded: "Animated GIF banner uploaded!",
    animationAndSeriesCollectionsCuratedBy: "Animatsioon ja sari collections curated -lt looja.",
    animeSeries: "Anime / Sari",
    animeFanClubsCuratedTopicsChat: "Anime fan clubs, curated topics, vestlus rooms & vaata party sündmused.",
    appearanceIdentityStudioLinks: "Välimus, identity & stuudio lingid",
    approved50Exp: "Heaks kiidetud (+50 EXP)",
    archiveChat: "Archive vestlus",
    attachImage: "Attach pilt",
    attachKurotubeVideo: "Attach KuroTube video",
    attachPhoto: "Attach foto",
    attachVideo: "Attach video",
    attachedVideo: "Attached video",
    attachment_2: "Attachment",
    audioDubbing: "Heli Dubbing",
    autoPublish: "Auto-publish",
    autoPublishSchedule: "Auto-Publish Ajakava",
    automaticallySyncedForEveryVideoAnd: "Automatically synced jaoks iga video ja Lühike sina vaata.",
    avatarUpdated: "Avatar uuendatud!",
    backToCircleDirectory: "Tagasi juurde Ring Directory",
    backToMessagesList: "Tagasi juurde sõnumid loend",
    backToProfileMenu: "Tagasi juurde Profiil Menüü",
    backToSeriesHub: "Tagasi juurde Sari Hub",
    backToToday: "Tagasi juurde Täna",
    banFromCircle: "Ban -st Ring",
    bannedMembers: "Keelatud Liikmed",
    bannerSafeArea: "Banner Turvaline Area",
    beFriendlyRespectFellowMembersNo: "Olema friendly & respect fellow liikmed\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Olema friendly ja respect fellow liikmed.",
    blockUser: "Blokeeri kasutaja",
    bookmarkFavoriteTimestamp: "Bookmark lemmik timestamp",
    bookmarkMomentStartSec: "Bookmark Moment Alusta (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Mine forge need trending kommentaarid!",
    broadcasts: "broadcasts",
    byPopularity: "-lt popularity",
    calendar: "Calendar",
    cannotSanctionTheCircleOwner: "Ei saa sanction Ring omanik.",
    cannotSendMessageDueToAn: "Ei saa saada sõnum due juurde aktiivne blokeeri.",
    cannotStartAConversationBecauseOne: "Ei saa alusta conversation sest üks party blokeeritud muu.",
    canvasIsUnavailableInNonBrowser: "Canvas on pole saadaval -s non-brauser environment.",
    capsuleTimezone: "Capsule ajavöönd",
    categories: "Kategooriad",
    categoriesMenu: "Kategooriad menüü",
    categoriesOfChannels: "Kategooriad kanalid",
    categorizeThisChannelForEasierAccess: "Categorize see kanal jaoks easier ligipääs",
    categoryDeleted: "Kategooria kustutatud.",
    categoryFilter: "Kategooria filter:",
    categoryNameCannotBeEmpty: "Kategooria nimi ei saa olema tühi.",
    categoryOptions: "Kategooria options",
    categoryTitle: "Kategooria pealkiri...",
    categoryUpdated: "Kategooria uuendatud!",
    ch: "ch",
    changeBanner: "Muutus Banner",
    changeWatchlistStatus: "Muutus watchlist status",
    channelBannerUpdated: "Kanal banner uuendatud!",
    channelBio: "Kanal Bio",
    channelBioMax3000Words: "Kanal bio max 3000 words",
    channelCategoriesUpdated: "Kanal kategooriad uuendatud!",
    channelClub: "Kanal Club",
    channelCommunityLinkCopiedToClipboard: "Kanal kogukond link copied juurde clipboard!",
    channelDisplayName: "Kanal kuva nimi",
    channelIdentity: "Kanal Identity",
    channelLinkCopiedToClipboard: "Kanal link copied juurde clipboard!",
    channelName: "Kanal Nimi",
    channelNameCannotBeEmpty: "Kanal nimi ei saa olema tühi",
    channelNotFound: "Kanal Mitte Leitud",
    channelSavedToCategory: "Kanal salvestatud juurde kategooria!",
    channelUrl: "Kanal URL",
    channels: "kanalid",
    channelsSelected: "kanalid selected",
    channelsYouFollowAreHiddenFrom: "Kanalid sina jälgi on peidetud -st visitors",
    chatAttachment: "Vestlus attachment",
    chatRoomIsQuietSayHello: "Vestlus ruum on quiet. Ütle tere juurde liikmed!",
    chatRoomModerationRules: "Vestlus Ruum Modereerimine & Rules",
    chatRooms: "Vestlus Rooms",
    choosePhotoFromDevice: "Choose foto -st seade",
    chooseVideoToSend: "Choose Video juurde Saada",
    circleBanRemoved: "Ring ban eemaldatud.",
    circleCategory: "Ring Kategooria",
    circleInviteCode: "Ring Kutsu Kood",
    circleModerationSettingsSaved: "Ring modereerimine seaded salvestatud!",
    circleName: "Ring Nimi",
    circleNameIsRequired: "Ring nimi on kohustuslik.",
    circleNotFound: "Ring mitte leitud.",
    circleOwnerCannotLeaveBeforeDeleting: "Ring omanik ei saa lahku enne deleting või transferring ownership.",
    circleRules: "Ring Rules",
    circleRules1PerLine: "Ring Rules (1 per line)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim episood translation või hääl-dubbing quests, laadi üles sinu lugu, ja earn guild bounties upon looja approval.",
    claimedBy: "Claimed -lt",
    classicBroadcastAlmanac: "Classic Broadcast Almanac",
    clipsMoments: "Klipid & Moments",
    closeComposer: "Sulge composer",
    closeForm: "Sulge form",
    closeImage: "Sulge pilt",
    closeOptions: "Sulge options",
    closePreview: "Sulge Preview",
    collapseReplies: "Collapse replies",
    collectionOfVideosYouHaveLiked: "Kogumik videod sina on meeldinud.",
    commentCannotBeEmpty: "Kommentaar ei saa olema tühi.",
    commentOptions: "Kommentaar options",
    commentsDanmaku: "Kommentaarid / Danmaku",
    commentsAreTurnedOffByThe: "Kommentaarid on turned off -lt looja jaoks see video.",
    communityRequested: "Kogukond requested",
    communityScoreDistribution: "Kogukond Score Distribution",
    communitySettings: "Kogukond seaded",
    completed: "Lõpetatud",
    connectedLinks: "Ühendatud Lingid",
    contextNoteOrTranslationStyle: "Context note või translation style...",
    contributionNotFound: "Contribution mitte leitud.",
    contributionsAreDisabledByTheVideo: "Contributions on keelatud -lt video omanik.",
    conversationArchived: "Conversation archived.",
    conversationNotFound: "Conversation mitte leitud.",
    conversations: "Conversations",
    copyInviteCode: "Kopeeri kutsu kood",
    create: "Loo",
    createCategory: "Loo kategooria",
    createCircle: "Loo Ring",
    createGroup: "Loo Rühm",
    createGroupChat: "Loo rühm vestlus",
    createGroupChatMax50: "Loo Rühm Vestlus (Max 50)",
    createNewChatRoom: "Loo Uus Vestlus Ruum",
    createNewCommunityCircle: "Loo Uus Kogukond Ring",
    createNewPlaylist: "Loo uus esitusloend",
    createPoll: "Loo poll",
    createPoll_2: "Loo Poll",
    createPost: "Loo postitus",
    createTrackQuest: "Loo Lugu Quest",
    createYourFirstCircleForAnime: "Loo sinu esimene Ring jaoks anime, discussion topics, või kanal fan clubs!",
    creatorViewerOnKurotube: "Looja & vaataja -l KuroTube.",
    creatorLiveStreamsWillAppearHere: "Looja otse streams saab appear siin automatically.",
    creatorQuickTemplates: "Looja Quick Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-season episoodid, auto-tracked progress, ja watchlist management.",
    curatedVideoAndAnimationCreatorOn: "Curated video ja animatsioon looja -l KuroTube.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline taotlus",
    deleteCategory: "Kustuta kategooria",
    deleteComment: "Kustuta kommentaar",
    deleteMessage: "Kustuta sõnum",
    deletePost: "Kustuta Postitus",
    demoteToMember: "Demote juurde liige",
    describeTheFocusOfThisCircle: "Describe focus see ring...",
    directMessages: "Otsesõnums",
    discoverSeries: "Discover Sari",
    discussion: "Discussion",
    discussionPosted: "Discussion posted!",
    dislikeComment: "Dislike kommentaar",
    dismissCard: "Dismiss kaart",
    doesNotMeetSyncOrAudio: "Teeb mitte meet sünkrooni või heli kvaliteet standards veel.",
    downloadPausedBecauseDownloadOverWi: "Laadi alla paused sest \"Laadi alla üle Wi-Fi ainult\" on lubatud -l cellular võrk.",
    downloadPausedBecauseDownloadOverWi_2: "Laadi alla paused sest \"Laadi alla üle Wi-Fi ainult\" mode on aktiivne -l cellular võrk.",
    downloadPngMemoryCard: "Laadi alla PNG mälu kaart",
    downloadVideoSaveOffline: "Laadi alla Video (Salvesta Võrguühenduseta)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing heli vorming peab olema.mp3,.wav,.ogg,.webm,.m4, või.mp4.",
    dynamicPost: "Dynamic Postitus",
    earlier: "Earlier",
    editCategory: "Muuda kategooria",
    editCategory_2: "Muuda Kategooria",
    editChannel: "Muuda Kanal",
    editMessage: "Muuda sõnum",
    editPost: "Muuda postitus",
    editPost_2: "Muuda Postitus",
    editTimeCapsule: "Muuda Aeg Capsule",
    edited: "edited",
    editingMessage: "Editing sõnum...",
    emojiReaction: "Emoji reaktsioon",
    enterACircleInviteCode: "Sisene Ring kutsu kood.",
    episodeTitleAndReferenceVideoAre: "Episood pealkiri ja reference video on kohustuslik.",
    episodes: "episoodid",
    episodesWatched: "episoodid watched",
    eventNotFound: "Sündmus mitte leitud.",
    eventTitle: "Sündmus Pealkiri",
    exampleMangaSpoilers: "example: manga-spoilers",
    exampleMechaAnimeFanClub: "Example: Mecha Anime Fan Club",
    exampleSpecialEpisodeWatchParty: "Example: Special Episood Vaata Party",
    exploreCircles: "Explore Circles",
    exploreVideos: "Explore Videod",
    failedToCreateCircle: "Ebaõnnestus juurde loo Ring.",
    failedToCreateEvent: "Ebaõnnestus juurde loo sündmus.",
    failedToCreateGroup: "Ebaõnnestus juurde loo rühm.",
    failedToCreateQuestRequest: "Ebaõnnestus juurde loo quest taotlus.",
    failedToCreateRoom: "Ebaõnnestus juurde loo ruum.",
    failedToExportMemoryCard: "Ebaõnnestus juurde ekspordi mälu kaart.",
    failedToGenerateMemoryPng: "Ebaõnnestus juurde generate mälu PNG.",
    failedToImportPlaylistsJson: "Ebaõnnestus juurde impordi esitusloendid JSON.",
    failedToInitialize2dCanvasContext: "Ebaõnnestus juurde initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Ebaõnnestus juurde postitus sari discussion.",
    failedToProcessAvatar: "Ebaõnnestus juurde process avatar: ",
    failedToProcessBanner: "Ebaõnnestus juurde process banner: ",
    failedToProcessQuestClaim: "Ebaõnnestus juurde process quest claim.",
    failedToQuoteRepost: "Ebaõnnestus juurde quote repost.",
    failedToRenderMemoryCardPreview: "Ebaõnnestus juurde render mälu kaart preview.",
    failedToRepost: "Ebaõnnestus juurde repost.",
    failedToSavePost: "Ebaõnnestus juurde salvesta postitus.",
    failedToSaveProfile: "Ebaõnnestus juurde salvesta profiil",
    failedToSaveSettings: "Ebaõnnestus juurde salvesta seaded.",
    failedToSendChatRoomMessage: "Ebaõnnestus juurde saada vestlus ruum sõnum.",
    failedToSendComment: "Ebaõnnestus juurde saada kommentaar.",
    failedToSendMessage: "Ebaõnnestus juurde saada sõnum.",
    failedToSendToThisUser: "Ebaõnnestus juurde saada juurde see kasutaja.",
    failedToShareVideoToChat: "Ebaõnnestus juurde jaga video juurde vestlus.",
    failedToUnfollow: "Ebaõnnestus juurde unfollow",
    failedToUpdateFollowStatus: "Ebaõnnestus juurde uuendus jälgi status",
    failedToUpdateMembership: "Ebaõnnestus juurde uuendus membership.",
    failedToUpdateWatchlist: "Ebaõnnestus juurde uuendus watchlist.",
    fanForum: "Fan Forum",
    fanForumOpenFollowersCanAlso: "Fan Forum Ava — jälgijad saab samuti loo postitused.",
    featuredAnimatedSeriesOnKurotube: "Esiletõstetud animated sari -l KuroTube.",
    featuredPostPinnedToTop: "Esiletõstetud postitus pinned juurde parimad",
    flashbackOfWatchedVideosMomentClips: "Flashback watched videod, moment klipid & märgid -st eelmine years",
    followAtLeast1SeriesFirst: "Jälgi juures vähemalt 1 sari esimene juurde ekspordi schedules juurde sinu calendar (.ics).",
    followCreatorsFirstToAddThem: "Jälgi loojad esimene juurde lisa neid juurde kategooria.",
    followThisChannel: "jälgi see kanal",
    followYourFavoriteCreatorsBelowSo: "Jälgi sinu lemmik loojad allpool so nemad appear right -s sinu tellimused loend ja kategooriad.",
    followedChannelsHaveNoVideoUploads: "Followed kanalid on ei video uploads veel.",
    followerDiscussionForum: "Follower Discussion Forum",
    followerPostsEnabled: "Follower postitused lubatud",
    followersFollowingListIsPrivatePer: "Jälgijad & jälgitavad loend on privaatne per privaatsus seaded.",
    followingSeries: "Jälgitavad sari!",
    fullSchedule: "Full Ajakava",
    gallery: "Gallery",
    generalTopic: "Üldine Topic",
    generateNewCode: "Generate uus kood",
    group: "Rühm",
    groupChat: "Rühm Vestlus",
    groupChatNameIsRequired: "Rühm vestlus nimi on kohustuslik.",
    groupChatName: "Rühm vestlus nimi...",
    groupChatsSupportUpTo50: "Rühm chats tugi üles juurde 50 liikmed.",
    haveAnInviteCodeEnterCode: "On kutsu kood? Sisene kood...",
    hideFollowingList: "Peida Jälgitavad Loend",
    hideSceneStrip: "Peida Scene Strip",
    hideSpoilers: "Peida Spoilers",
    highQualityAnimationMusicVideoAnd: "High-kvaliteet animatsioon, muusika video, ja independent documentary kanal.",
    history: "Ajalugu",
    historyOptions: "Ajalugu options",
    image: "Pilt",
    imagePreview: "Pilt preview",
    importJson: "Impordi JSON",
    inProgress: "-s Progress",
    incognitoModeIsActiveCurrentWatches: "Incognito Mode on aktiivne: praegune watches ja Privaatne Vault items on mitte kunagi added juurde Memories.",
    incomingMessageRequests: "Incoming Sõnum Taotlused",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative kanal -l KuroTube showcasing original animatsioon, J-pop muusika videod, behind--scenes documentaries, ja exclusive visual works.",
    interactionVisibility: "Interaction & Visibility",
    invalidChatRoomName: "Kehtetu vestlus ruum nimi.",
    invalidReleaseTime: "Kehtetu väljalase aeg.",
    invalidSeasonForThisSeries: "Kehtetu season jaoks see sari.",
    inviteCodeIsInvalidOrExpired: "Kutsu kood on kehtetu või expired.",
    inviteCodeUpdated: "Kutsu kood uuendatud.",
    isNotSomeoneYouFollowAccept: "on mitte someone sina jälgi. Accept sõnum taotlus?",
    isTyping: "on typing...",
    join: "Join",
    joinRequestSentToModerators: "Join taotlus sent juurde moderators!",
    joinRequests: "Join Taotlused",
    joinRoom: "Join Ruum",
    joinThisCircleFirstToSend: "Join see Ring esimene juurde saada sõnumid.",
    joinedOnOct142025: "Joined -l Oct 14, 2025",
    k: "K",
    kickMember: "Kick liige",
    kidsProfileName: "Kids profiil nimi...",
    kurotubeStickers: "KuroTube Kleebised",
    kurotubeUser: "KuroTube Kasutaja",
    languageAndSubtitleSupportIsAvailable: "Keel ja subtiiter tugi on saadaval -s Indonesian, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, ja Russian.",
    languageAndTrackLabelAreRequired: "Keel ja lugu silt on kohustuslik.",
    languageCodeIsRequired: "Keel kood on kohustuslik.",
    latest: "Viimased",
    latestAnimation: "Viimased Animatsioon",
    levelTier: "Tase Tier",
    library: "Teek",
    liked: "Meeldinud",
    likedClip: "Meeldinud Klipp",
    likedVideos: "Meeldinud videod",
    likedVideos_2: "Meeldinud videod",
    linkCopied: "Link copied!",
    linkVideo: "Link video",
    links: "Lingid",
    loadingChannel: "Laadimine Kanal...",
    loadingCircle: "Laadimine Ring...",
    loadingCircles: "Laadimine Circles...",
    loadingComments: "Laadimine kommentaarid...",
    loadingMemoriesArchive: "Laadimine memories archive...",
    loadingQuestBoard: "Laadimine quest board...",
    loadingSchedule: "Laadimine ajakava...",
    loadingSeries: "Laadimine sari...",
    m: "M",
    managePlaylistsInStudio: "Halda Esitusloendid -s Stuudio",
    markAsSpoiler: "Mark as Spoiler",
    markCommentAsSpoiler: "Mark kommentaar as spoiler",
    markWatched: "Mark Watched",
    maximum9ImagesPerPost: "Maximum 9 pildid per postitus.",
    maximumGifFileSizeIs15: "Maximum GIF fail suurus on 15 MB",
    member: "Liige",
    memberBannedFromCircle: "Liige keelatud -st Ring.",
    memberKicked: "Liige kicked.",
    members: "Liikmed",
    membersList: "Liikmed Loend",
    memoriesCategoryFilter: "Memories kategooria filter",
    memoriesTimezone: "Memories ajavöönd",
    memoryCardIsReadyToShare: "Mälu kaart on valmis juurde jaga!",
    memoryCardSharingCancelled: "Mälu kaart sharing tühistatud.",
    message: "Sõnum",
    messageFilteredSmartFilterBlockedWords: "Sõnum filtered (Smart Filter / Blokeeritud Words) — Puudutus juurde näita",
    messageRequestAccepted: "Sõnum taotlus vastu võetud!",
    messageRequestDeclined: "Sõnum taotlus declined.",
    messageUpdated: "Sõnum uuendatud.",
    more: "rohkem",
    moreInfo: "Rohkem Teave",
    moreOptions: "Rohkem options",
    mostRelevant: "Enim relevant",
    mostVideos: "Enim videod",
    mostViewed: "Enim viewed",
    music: "Muusika",
    muteChatNotifications: "Vaigista vestlus teavitused",
    muteRemoved: "Vaigista eemaldatud.",
    muteUser: "Vaigista Kasutaja",
    myCircles: "Minu Circles",
    myClip: "Minu Klipp",
    mySubmissions: "Minu Submissions",
    new1On1Chat: "Uus 1--l-1 vestlus",
    newCategory: "Uus kategooria",
    newCategory_2: "Uus Kategooria",
    newCategoryCreated: "Uus kategooria loodud!",
    newPlaylist: "Uus Esitusloend",
    newPost: "Uus Postitus",
    newRoom: "Uus Ruum",
    newestReleases: "Newest releases",
    next: "Järgmine",
    nextDate: "Järgmine kuupäev",
    nextDay: "Järgmine päev",
    nextMonth: "Järgmine kuu",
    next_2: "Järgmine:",
    night: "Öö",
    noCategoriesYetTapNewCategory: "Ei kategooriad veel. Puudutus \"+ Uus kategooria\" juurde loo üks.",
    noChannelCategoriesYet: "Ei kanal kategooriad veel.",
    noChannelsInThisCategoryYet: "Ei kanalid -s see kategooria veel.",
    noCirclesFoundYet: "Ei Circles leitud veel",
    noCommentsYetBeTheFirst: "Ei kommentaarid veel. Olema esimene juurde kommentaar!",
    noCommentsYetBeTheFirst_2: "Ei kommentaarid veel. Olema esimene!",
    noConversationsInThisTabYet: "Ei conversations -s see tab veel.",
    noDiscussionsYet: "Ei discussions veel.",
    noEpisodesAddedToThisSeason: "Ei episoodid added juurde see season veel.",
    noFollowedChannelsYet: "Ei Followed Kanalid Veel",
    noHistoryMatchesYourFilters: "Ei ajalugu matches sinu filtrid.",
    noLiveStreamsRightNow: "Ei Otse Streams Right Nüüd",
    noMatchingCategories: "Ei matching kategooriad.",
    noMatchingSeriesFound: "Ei matching sari leitud.",
    noMessagesYet: "Ei sõnumid veel",
    noMessagesYetStartAConversation: "Ei sõnumid veel. Alusta conversation või jaga sinu lemmik video!",
    noPostsInThisCategoryYet: "Ei postitused -s see kategooria veel.",
    noPostsInThisCircleYet: "Ei postitused -s see Ring veel.",
    noRequestsMatchingThisFilter: "Ei taotlused matching see filter.",
    noScheduledEpisodesMatchThisFilter: "Ei ajakava järgi episoodid match see filter.",
    noSpamHarmfulLinksOrUnmarked: "Ei rämps, harmful lingid, või unmarked spoilers.",
    noVideos: "Ei Videod",
    noVideosInThisCollectionYet: "Ei videod -s see kogumik veel.",
    noVideosToPlay: "Ei videod juurde esita",
    noWatchActivityYet: "Ei vaata tegevus veel.",
    noWatchPartyEventsScheduledYet: "Ei Vaata Party sündmused ajakava järgi veel.",
    noWatchlistItemsInThisStatus: "Ei watchlist items -s see status.",
    none: "Pole",
    notAuthorizedToDeleteThisMessage: "Mitte authorized juurde kustuta see sõnum.",
    notAuthorizedToEditThisPost: "Mitte authorized juurde muuda see postitus.",
    notificationPreferenceUpdated: "Teavitus preference uuendatud.",
    off0s: "Off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Oldest releases",
    onKurotube: "-l KuroTube",
    onAir: "-l-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Ainult loojad või admins saab halda sari.",
    onlyTheCircleOwnerCanChange: "Ainult Ring omanik saab muutus moderaator roles.",
    onlyTheCircleOwnerOrModerators: "Ainult Ring omanik või moderators saab perform see action.",
    onlyTheClaimerOrAnAdmin: "Ainult claimer või admin saab väljalase see claim.",
    onlyTheVideoOwnerCanChange: "Ainult video omanik saab muutus contribution load.",
    onlyTheVideoOwnerOrAn: "Ainult video omanik või admin saab approve/reject see contribution.",
    openHistory: "Ava Ajalugu",
    openVideoDetails: "Ava Video Üksikasjad",
    originalPostNotFound: "Original postitus mitte leitud.",
    pauseHistory: "Paus Ajalugu",
    pendingApproval: "Ootel Approval",
    personalized: "Personalized",
    photo: "Foto",
    photoGallery: "Foto Gallery",
    pin: "Kinnita",
    pinChat: "Kinnita vestlus",
    pinPost: "Kinnita postitus",
    planToWatch: "Plan juurde Vaata",
    playAll: "Esita kõik",
    playInShorts: "Esita -s Lühivideod",
    playNow: "Esita nüüd",
    playlistMenu: "Esitusloend menüü",
    playlistName: "Esitusloend nimi...",
    playlistOptions: "Esitusloend options",
    playlistTitle: "Esitusloend Pealkiri",
    playlistsExportedToJson: "Esitusloendid exported juurde JSON!",
    pleaseSignInFirstToSave: "Palun logi sisse esimene juurde salvesta juurde watchlist.",
    pleaseSignInFirstToSubmit: "Palun logi sisse esimene juurde saada contribution.",
    pleaseSignInFirst: "Palun logi sisse esimene.",
    pleaseSignInToFollowThis: "Palun logi sisse juurde jälgi see sari.",
    pleaseSignInToMarkEpisodes: "Palun logi sisse juurde mark episoodid.",
    pleaseSignInToSubmitA: "Palun logi sisse juurde saada rating.",
    pollNotFound: "Poll mitte leitud.",
    postContainsSpoilers: "Postitus Contains Spoilers",
    postContentCannotBeEmpty: "Postitus sisu ei saa olema tühi.",
    postDeleted: "Postitus kustutatud.",
    postLinkCopiedToClipboard: "Postitus link copied juurde clipboard",
    postLinkCopied: "Postitus link copied!",
    postNewQuest: "Postitus Uus Quest",
    postNotFound: "Postitus mitte leitud.",
    postOptions: "Postitus options",
    postPinnedToTopOfFeed: "Postitus pinned juurde parimad feed",
    postPinned: "Postitus pinned.",
    postScheduledForAutomaticPublishing: "Postitus ajakava järgi jaoks automatic publishing.",
    postUpdated: "Postitus uuendatud.",
    posting: "Posting...",
    posts: "Postitused",
    prev: "Prev",
    previousDate: "Eelmine kuupäev",
    previousDay: "Eelmine päev",
    previousMonth: "Eelmine kuu",
    privateApprovalCode: "Privaatne (Approval / Kood)",
    privateFollowingList: "Privaatne Jälgitavad Loend",
    privateVideos: "Privaatne videod",
    profileAndChannelUpdated: "Profiil ja kanal uuendatud!",
    publicInstantJoin: "Avalik (Instant Join)",
    publicOpenForum: "Avalik • Ava Forum",
    publicVideos: "Avalik videod",
    publish: "Publish",
    publishEvent: "Publish Sündmus",
    publishFailed: "Publish Ebaõnnestus",
    publishRequest: "Publish Taotlus",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Saada sinu lugu.",
    questRequestPublished: "Quest taotlus published!",
    quoteRepostPublished: "Quote repost published!",
    ratingScoreMustBeBetween1: "Rating score peab olema vahel 1 ja 10.",
    ratings: "ratings",
    recentConversations: "Hiljutised Conversations",
    recentlyAdded: "Recently added",
    recentlyFollowed: "Recently followed",
    recentlySubscribed: "Recently subscribed",
    referenceVideoNotFoundInDatabase: "Reference video mitte leitud -s database.",
    refreshMemories: "Värskenda memories",
    rejectionNote: "Rejection note:",
    relatedZone: "Related Zone",
    releaseCalendar: "Väljalase Calendar",
    releaseScheduleNotFound: "Väljalase ajakava mitte leitud.",
    release: "Väljalase:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind Me",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Reminder lubatud! Sina saab olema notified kui see releases.",
    reminderRemoved: "Reminder eemaldatud.",
    reminderTurnedOff: "Reminder turned off.",
    removeAttachedVideo: "Eemalda attached video",
    removeFromHistory: "Eemalda -st ajalugu",
    removeFromHistory_2: "Eemalda -st Ajalugu",
    removeLink: "Eemalda link",
    removeNewImage: "Eemalda uus pilt",
    removeOption: "Eemalda option",
    removedFromWatchHistory: "Eemaldatud -st vaata ajalugu",
    removedFromWatchLater: "Eemaldatud -st Vaata hiljem",
    reply: "Reply",
    replyAdded: "Reply added",
    replyToMessage: "Reply juurde sõnum",
    replyingTo: "Replying juurde",
    reportCircle: "Teata Ring",
    reportMessage: "Teata sõnum",
    reportPost: "Teata Postitus",
    repost: "Repost",
    repostPreview: "Repost preview",
    repostedToFeed: "Reposted juurde feed!",
    requestDeclined: "Taotlus declined.",
    requestNotFound: "Taotlus mitte leitud.",
    requestToJoin: "Taotlus juurde Join",
    resetDraft: "Lähtesta draft",
    resetDraft_2: "Lähtesta Draft",
    resumeHistory: "Resume Ajalugu",
    rsvpCancelled: "RSVP tühistatud.",
    rules1PerLine: "Rules (1 per line)",
    saveChanges: "Salvesta Changes",
    saveChannelToCategory: "Salvesta kanal juurde kategooria",
    saveChannelTo: "Salvesta kanal juurde...",
    saveToWatchLater: "Salvesta juurde Vaata hiljem",
    savedOffline: "Salvestatud võrguühenduseta",
    savedPlaylistsArePrivate: "Salvestatud Esitusloendid On Privaatne",
    savedTitles: "Salvestatud Titles",
    savedToWatchLater: "Salvestatud juurde Vaata hiljem",
    scheduleAsTimeCapsuleConfidentialUntil: "Ajakava as Aeg Capsule (Confidential until ava lukk)",
    schedulePost: "Ajakava postitus",
    scheduleRelease: "Ajakava Väljalase",
    scheduleWatchParty: "Ajakava Vaata Party",
    searchCategories: "Otsing kategooriad",
    searchCategories_2: "Otsing kategooriad...",
    searchCategory: "Otsing kategooria",
    searchCircleNameOrTopic: "Otsing ring nimi või #topic...",
    searchConversations: "Otsing conversations",
    searchConversations_2: "Otsing conversations...",
    searchInChat: "Otsing -s vestlus",
    searchKurotubeVideosToAttach: "Otsing KuroTube videod juurde attach...",
    searchMessagesOrVideoTitles: "Otsing sõnumid või video titles...",
    searchNameOrUsername: "Otsing nimi või @kasutajanimi...",
    searchPosts: "Otsing postitused",
    searchPostsOrTopics: "Otsing postitused või topics...",
    searchSeriesOrTag: "Otsing sari või #silt...",
    searchUsersToDm: "Otsing kasutajad juurde DM...",
    searchVideoOrLanguage: "Otsing video või keel...",
    searchVideoTitle: "Otsing video pealkiri...",
    searchVideoTitlesOrCreatorsIn: "Otsing video titles või loojad -s ajalugu...",
    seasonNotFound: "Season mitte leitud.",
    seasonTitleIsRequired: "Season pealkiri on kohustuslik.",
    seasonsArchiveWatchlist: "Seasons Archive & Watchlist",
    selectAVideoForWatchParty: "Vali video jaoks Vaata Party.",
    selectAtLeast1OtherMember: "Vali juures vähemalt 1 muu liige juurde loo rühm vestlus.",
    selectOrStartAChat: "Vali või Alusta Vestlus",
    selectVideo: "Vali Video",
    sendMessage: "Saada sõnum",
    sendRealTime1On1: "Saada real-aeg 1--l-1 sõnumid või loo groups üles juurde 50 liikmed koos KuroTube video sharing.",
    sendRoomMessage: "Saada ruum sõnum",
    seriesCatalog: "Sari Catalog",
    seriesNotFound: "Sari mitte leitud.",
    seriesSpotlight: "Sari SPOTLIGHT",
    seriesTitleIsRequired: "Sari pealkiri on kohustuslik.",
    seriesLevelDiscussionIsSeparateFrom: "Sari-tase discussion on separate -st individual episood kommentaarid ja danmaku.",
    shareAClipAnimeTheoryOr: "Jaga klipp, anime theory, või sinu järgmine uuendus...",
    shareAPreviewTheoryOrNext: "Jaga preview, theory, või järgmine uuendus...",
    shareAnnouncementsProductionClipsOrQuestions: "Jaga announcements, production klipid, või küsimused...",
    shareLink: "Jaga Link",
    shareMemoryCard: "Jaga mälu kaart",
    sharePost: "Jaga postitus",
    shareTheoriesOrSeriesLevelReview: "Jaga theories või sari-tase review...",
    shareToDynamicPostsFeed: "Jaga juurde Dynamic Postitused Feed",
    shareVideoLink: "Jaga Video Link",
    shareVideoToChatPost: "Jaga Video juurde Vestlus / Postitus",
    showAllCategories: "Näita Kõik Kategooriad",
    showOrHideSceneStrip: "Näita või peida scene strip",
    shows: "Shows",
    signInToClaimRequests: "Logi sisse juurde claim taotlused.",
    signInToCreateAPlaylist: "Logi sisse juurde loo esitusloend.",
    signInToCreateASubtitle: "Logi sisse juurde loo subtiiter/dubbing taotlus.",
    signInToDiscussThisSeries: "Logi sisse juurde discuss see sari.",
    signInToEnableReleaseReminders: "Logi sisse juurde luba väljalase reminders.",
    signInToExportFollowedSeries: "Logi sisse juurde ekspordi followed sari calendar.",
    signInToFollowThisSeries: "Logi sisse juurde jälgi see sari.",
    signInToLikePosts: "Logi sisse juurde meeldib postitused.",
    signInToManageYourWatchlist: "Logi sisse juurde halda sinu Watchlist",
    signInToMarkEpisodeProgress: "Logi sisse juurde mark episood progress.",
    signInToRateThisSeries: "Logi sisse juurde rate see sari.",
    signInToReviewContributions: "Logi sisse juurde review contributions.",
    signInToSave: "Logi sisse juurde salvesta",
    signInToSaveToWatch: "Logi sisse juurde salvesta juurde Vaata hiljem",
    signInToSaveToYour: "Logi sisse juurde salvesta juurde sinu watchlist.",
    signInToSendVideosTo: "Logi sisse juurde saada videod juurde direct või rühm chats.",
    signInToSharePosts: "Logi sisse juurde jaga postitused.",
    signInToUpvoteRequests: "Logi sisse juurde upvote taotlused.",
    signInToUpvote: "Logi sisse juurde upvote.",
    signInToViewFollowedChannels: "Logi sisse juurde Vaade Followed Kanalid",
    signInToVoteInPolls: "Logi sisse juurde hääl -s polls.",
    signInToYourKurotubeAccount: "Logi sisse juurde sinu KuroTube konto juurde saada otsesõnums ja join real-aeg rühm chats.",
    simulcastReleaseCalendar: "Simulcast Väljalase Calendar",
    slowModeSeconds: "Slow Mode (sekundit)",
    sortBy: "Sort -lt",
    start1On1Chat: "Alusta 1--l-1 Vestlus",
    startWatchingAnyVideoOrShort: "Alusta vaatamine ükskõik milline video või Lühike — sinu tegevus saab appear right siin.",
    startsAt: "Starts juures",
    subProfileWithKidFriendlyContent: "Sub-profiil koos kid-friendly sisu filter",
    submitTrack: "Saada Lugu",
    subscriptionOptions: "Subscription options",
    subscriptionsExportedToOpml: "Tellimused exported juurde OPML",
    subscriptionsFeed: "Tellimused Feed",
    subtitleDubbingQuestBoard: "Subtiiter & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Subtiiter fail on ei kehtiv dialogue cues.",
    subtitleFormatMustBeVttSrt: "Subtiiter vorming peab olema.vtt,.srt, või.ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Puudutus ükskõik milline highlighted kuupäev juurde inspect releases",
    tapCardForProfileFullCatalog: "Puudutus kaart jaoks profiil & full catalog",
    targetEpisode: "Target Episood",
    targetUserNotFound: "Target kasutaja mitte leitud.",
    targetVideo: "Target Video",
    targetVideoNotFound: "Target video mitte leitud.",
    tellViewersAboutYourChannelAnd: "Ütle vaatajad teave sinu kanal ja laadi üles ajakava...",
    the15MinutePostEditWindow: " 15-minut postitus muuda aken on expired.",
    theAccountOwnerHasHiddenSaved: " konto omanik on peidetud salvestatud esitusloendid per nende privaatsus eelistused.",
    theChannelOwnerHasTemporarilyDisabled: " kanal omanik on temporarily keelatud postitused -st jälgijad.",
    theCreatorDisabledCommunityContributionsFor: " looja keelatud kogukond contributions jaoks see video.",
    thisRequestHasAlreadyBeenFulfilled: "See taotlus on juba been fulfilled.",
    thisUserDoesNotAcceptIncoming: "See kasutaja teeb mitte accept incoming sõnumid.",
    timeCapsule: "Aeg Capsule",
    timeCapsuleMode: "Aeg Capsule Mode",
    timeCapsuleUnlockTime: "Aeg capsule ava lukk aeg",
    timeCapsuleCommentContentIsLocked: "Aeg-capsule kommentaar sisu on lukustatud until ava lukk aeg.",
    today: "Täna",
    toggleWatchlist: "Lülita Watchlist",
    tomorrow1200: "Homme 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Parimad Kommentaarid",
    topRated: "Parimad Rated",
    topic: "Topic",
    topicTag: "Topic Silt",
    totalEpisodes: "Total Episoodid",
    trackType: "Lugu Tüüp",
    translateComment: "Translate kommentaar",
    tryChangingYourSearchKeywordsOr: "Proovi changing sinu otsing keywords või selecting \"Kõik\" filter.",
    unableToOpenConversation: "Unable juurde ava conversation.",
    unableToOpenDmConversation: "Unable juurde ava DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Unfollow",
    unfollowedSeries: "Unfollowed sari.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported vorming. Choose.png,.jpg,.jpeg,.heic, või.gif",
    upTo9Images: "Üles juurde 9 pildid",
    uploadImage: "Laadi üles pilt",
    user: "Kasutaja",
    videoFeed: "Video Feed",
    videoLinkCopied: "Video link copied!",
    videoOptions: "Video options",
    videoRemovedFromWatchHistory: "Video eemaldatud -st vaata ajalugu.",
    videoSentToNewChat: "Video sent juurde uus vestlus!",
    videoSharedToConversation: "Video shared juurde conversation!",
    videoSharedToDynamicPostsFeed: "Video shared juurde Dynamic Postitused feed!",
    videosYouSavedToWatchLater: "Videod sina salvestatud juurde vaata hiljem.",
    videosYouWatchWillAutomaticallyAppear: "Videod sina vaata saab automatically appear siin.",
    viewChannel: "Vaade Kanal →",
    viewFullWeeklySchedule: "Vaade Full Iganädalane Ajakava",
    viewKurowrapped: "Vaade KuroWrapped",
    viewPlaylist: "Vaade esitusloend",
    viewPlaylistDetails: "Vaade esitusloend üksikasjad",
    viewSeries: "Vaade Sari",
    viewVideo: "Vaade Video",
    viewVideoFeed: "Vaade Video Feed",
    viewer: "vaataja",
    viewingFollowersList: "Viewing jälgijad loend",
    visual: "Visual:",
    vote: "Hääl",
    votes: "hääled",
    votes_2: "Hääled",
    watchHistory: "Vaata Ajalugu",
    watchHistoryIsEmpty: "Vaata ajalugu on tühi",
    watchHistoryRecordingPaused: "Vaata ajalugu salvestamine paused.",
    watchHistoryRecordingResumed: "Vaata ajalugu salvestamine resumed.",
    watchParty: "Vaata Party",
    watchPartyEventTitleIsRequired: "Vaata Party sündmus pealkiri on kohustuslik.",
    watchPartyScheduleCreated: "Vaata Party ajakava loodud!",
    watchSeries: "Vaata Sari",
    watching: "Vaatamine",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist status",
    watchlistStatus_2: "Watchlist Status",
    watchlistUpdated: "Watchlist uuendatud",
    whenYouWatchAnimeCreateHighlight: "Kui sina vaata anime, loo highlight klipid, või ava lukk märgid täna, need moments saab reappear -l see kuupäev järgmine aasta.",
    wordFilterCommaSeparated: "Word Filter (comma-separated)",
    words: "words",
    writeAConfidentialMessageForThe: "Kirjuta confidential sõnum jaoks future...",
    writeAMessageOrAttachMedia: "Kirjuta sõnum või attach media esimene.",
    writeAMessageAttachAnImage: "Kirjuta sõnum, attach pilt, või pick video juurde saada.",
    writeAMessage: "Kirjuta sõnum...",
    writeAReply: "Kirjuta reply...",
    writeYourPostContentFirst: "Kirjuta sinu postitus sisu esimene",
    yesterday: "Eile",
    you: "Sina",
    youAreBannedFromThisCircle: "Sina on keelatud -st see Ring.",
    youAreNotAMemberOf: "Sina on mitte liige see conversation.",
    youCannotBlockOrMuteYour: "Sina ei saa blokeeri või vaigista sinu own konto.",
    youCannotEditThisMessage: "Sina ei saa muuda see sõnum.",
    youCannotMessageYourOwnAccount: "Sina ei saa sõnum sinu own konto.",
    youDoNotHavePermissionTo: "Sina tee mitte on luba juurde muuda sari owned -lt teine looja.",
    youHaveNotSubmittedAnyContributions: "Sina on mitte submitted ükskõik milline contributions veel.",
    youLeftTheCircle: "Sina left Ring.",
    yourAccountIsCurrentlyRestricted: "Sinu konto on currently piiratud.",
    yourAccountIsSuspendedAndCannot: "Sinu konto on suspended ja ei saa perform social interactions.",
    yourCategory: "Sinu kategooria",
    yourCustomPlaylistsAndWatchLater: "Sinu kohandatud esitusloendid ja Vaata hiljem kogumik.",
    yourRating110: "Sinu Rating (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detected",
    speakerLabelsDetected: " • Speaker labels detected",
    areAutoDetected: " on auto-detected).",
    atOnce: " juures once.",
    selectChannelVideo: "-- Vali Kanal Video --",
    optional: "(Valikuline)",
    addEpisodeToSeason: "+ Lisa Episood juurde Season",
    addOption: "+ Lisa Option",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Pilv Jookse WebRTC SFU: low-latency otse broadcasting straight -st kaamera koos per-looja ruum tokens.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Otse või Livepeer Stuudio: ingests RTMP streams -st OBS/mobiil apps ja distributes HLS (.m3u8) URLs juurde KuroTube mängija.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, kasuta Premiere funktsioon kohal jaoks synchronized vaata parties koos waiting ruum ja real otse vestlus.",
    msg_30QuickTest: "30 (Quick Testi)",
    aRevokedApiKeyCannotBe: " revoked API võti ei saa olema rotated. Loo uus võti.",
    aRevokedWebhookCannotBeRe: " revoked webhook ei saa olema re-lubatud.",
    aBExperimentStarted: "A/B experiment started!",
    aBExperiments: "A/B Experiments",
    aBExperimentsTitleThumbnail: "A/B Experiments (Pealkiri & Pisipilt)",
    aVDurationDelta: "/V Kestus Delta",
    accountSuspensionBan: "Konto Peatamine (Ban)",
    activeEventsOnVideo: "Aktiivne Sündmused -l Video",
    activeThumbnailPreview: "Aktiivne pisipilt preview",
    addCard: "Lisa Kaart",
    addChapter: "Lisa Chapter",
    addCharacterVoiceActorMusicLocation: "Lisa character, hääl actor, muusika, asukoht & trivia üksikasjad -l timeline",
    addDescription: "Lisa kirjeldus",
    addDetails: "Lisa üksikasjad",
    addEndScreen: "Lisa Lõpp Ekraan",
    addEventToTimeline: "Lisa Sündmus juurde Timeline",
    addFromGallery: "Lisa -st gallery",
    addOption_2: "Lisa Option",
    addRecordingLocationAndChooseA: "Lisa salvestamine asukoht ja choose KuroTube kategooria zone",
    addShortsAudio: "Lisa Lühivideod Heli",
    addToPlaylist: "Lisa juurde esitusloend",
    addVideoInfoTrivia: "Lisa video teave & trivia",
    addVideoInteractions: "Lisa video interactions",
    addWebhookSubscription: "Lisa Webhook Subscription",
    additionalEvidenceNoteOptional: "Additional Evidence Note (Valikuline)",
    adminOnly: "Admin ainult.",
    ageRestriction18Only: "Vanus restriction (18+ ainult)",
    aiContentDisclosed: "AI sisu disclosed",
    allAlbums: "Kõik albums",
    allChannelVideos: "Kõik Kanal Videod",
    allInteractionsDisabled: "Kõik interactions keelatud",
    allTime: "Kõik Aeg",
    allVisibility: "Kõik Visibility",
    allowCamera: "Luba Kaamera",
    allowCameraAndMicrophoneAccessTo: "Luba kaamera ja mikrofon ligipääs juurde alusta salvestamine Lühivideod.",
    allowCameraAndMicrophoneSoLive: "Luba kaamera ja mikrofon so Otse preview stays aktiivne.",
    allowEmbeddingEmbedOembed: "Luba Embedding (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Luba muu loojad juurde kasuta heli või klipid jaoks Lühivideod remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Luba partner loojad juurde collaborate ja link see video.",
    allowReactionBarAndFloatingReactions: "Luba reaktsioon bar ja floating reaktsioonid along video timeline.",
    allowReactionDuets: "Luba Reaktsioon Duets",
    allowTheDislikeFeedbackButtonTo: "Luba dislike tagasiside nupp juurde appear allpool mängija.",
    allowThisVideoToBeEmbedded: "Luba see video juurde olema embedded -l external sites via chromeless embed, oEmbed, ja RSS.",
    allowViewersToCapturePngWebp: "Luba vaatajad juurde capture PNG/WebP frames või record lühike loops -st see video.",
    allowViewersToClip560s: "Luba vaatajad juurde klipp 5-60s segments juurde jaga -l Klipp page.",
    allowViewersToRecordSideBy: "Luba vaatajad juurde record side--lt-side või Pilt--s-Pilt reaktsioon videod koos original source credit.",
    allowViewersToSubmitCommunitySubtitles: "Luba vaatajad juurde saada kogukond subtiitrid või dubbing tracks jaoks see video.",
    allowViewersToWriteAndDiscuss: "Luba vaatajad juurde kirjuta ja discuss -s kommentaarid section.",
    alreadyLiveAiredNow: "Juba Otse / Aired Nüüd",
    alteredOrSyntheticAiContent: "Altered või synthetic AI sisu",
    alternativeVideoResolution: "Alternative video eraldusvõime",
    alternativeVideoTrackLabel: "Alternative video lugu silt",
    anAiUsageDisclosureLabelWill: " AI Usage disclosure silt saab olema attached juurde video üksikasjad.",
    anIssueOccurredWhileLoadingThe: " probleem occurred samal ajal kui laadimine KuroTube Stuudio panel.",
    analyticsTimeRange: "Analüütika aeg range",
    analyzingVideo: "Analyzing video...",
    anyoneCanDiscover: "Anyone saab discover",
    apiWebhookUsageMetricsLiveData: "API & Webhook Usage Metrics (Otse Andmed)",
    apiKeyCreatedSaveItNow: "API võti loodud. Salvesta see nüüd sest see on ainult shown once.",
    apiKeyName: "API Võti Nimi",
    apiKeyNameCannotBeEmpty: "API võti nimi ei saa olema tühi.",
    apiKeyNotFoundOrDoes: "API võti mitte leitud või teeb mitte belong juurde sina.",
    apiKeyPermanentlyRevoked: "API võti permanently revoked.",
    apiKeyRotatedThePreviousKey: "API võti rotated. eelmine võti oli deactivated immediately.",
    appealApproved: "Apellatsioon Heaks kiidetud",
    appealReason: "Apellatsioon Reason",
    appealReasonIsRequired: "Apellatsioon reason on kohustuslik.",
    appealRecordNotFound: "Apellatsioon record mitte leitud.",
    appealSentToAdminModerationTeam: "Apellatsioon sent juurde Admin modereerimine meeskond",
    appears: "Appears",
    applyVisibility: "Rakenda Visibility",
    applyWinner: "Rakenda Winner",
    approvePublishCard: "Approve & Publish Kaart",
    approveShow: "Approve & näita",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Attach Sinu Kanal Video (valikuline)",
    attributes: "Attributes",
    audience: "Publik",
    audienceRetentionCurvePerSecond: "Publik Retention Curve (Per Sekund)",
    audioDescriptionAd: "Heli Kirjeldus (AD)",
    audioDescriptionAdTracksMustBe: "Heli Kirjeldus (AD) tracks peab olema tüüp heli.",
    audioDubbingInstrumentalTrack: "Heli Dubbing / Instrumental Lugu",
    audioDubbingLanguage: "Heli dubbing keel",
    audioDubbingTracks: "Heli Dubbing Tracks",
    audioSyncOffsetMilliseconds: "Heli sünkrooni offset milliseconds",
    audioTrackLabel: "Heli lugu silt",
    audioTrackLabelEGEnglish: "Heli lugu silt (e.g., English Dub / Heli Kirjeldus)",
    audio: "Heli:",
    auditHistory: "Audit Ajalugu",
    authenticationScopes: "Authentication & Scopes",
    authenticationIsRequiredToManageThe: "Authentication on kohustuslik juurde halda Looja API.",
    autoSelectTimerSeconds: "Auto-Vali Timer (Sekundit)",
    avgLatency: "Avg Latency",
    avgViews: "avg vaatamised",
    avgWatch: "Avg Vaata:",
    back1Second: "Tagasi 1 sekund",
    backFromDescription: "Tagasi -st kirjeldus",
    backToStudioCameraGallery: "Tagasi juurde Stuudio Kaamera & Gallery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Võti jaoks endpoint testi",
    bestPublishingHours: "Parim Publishing Tundi",
    blockDanmakuSender: "Blokeeri danmaku sender",
    blockUser: "Blokeeri Kasutaja",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Partner Nimi (Valikuline)",
    broadcastPremiereDetails: "Broadcast & Premiere Üksikasjad",
    broadcastTitle: "Broadcast Pealkiri",
    broadcastTitleCannotBeEmpty: "Broadcast pealkiri ei saa olema tühi.",
    broadcastVisibility: "Broadcast Visibility",
    browserWebviewWebrtcSupport: "Brauser/WebView WebRTC Tugi:",
    bulkChangeVisibility: "Bulk muutus visibility",
    bulkChangeZone: "Bulk muutus zone",
    by: "-lt",
    calloutText: "Callout tekst",
    calls: "calls",
    cameraHidden: "Kaamera peidetud",
    cameraIsNotReadyEnableCamera: "Kaamera on mitte valmis. Luba kaamera luba juurde record.",
    camera: "Kaamera:",
    cancelCheck: "Tühista Kontrolli",
    cancelEdit: "Tühista Muuda",
    cancelTimer: "Tühista Timer",
    cannotRotateTheSecretOnA: "Ei saa pööra secret -l revoked webhook.",
    cardTargetVideo: "Kaart target video",
    cardsEndScreens: "Cards & Lõpp Screens",
    changeSchedule: "Muutus Ajakava",
    channelAnalytics: "Kanal Analüütika",
    chapter: "Chapter",
    chapterEditorTimeline: "Chapter Editor (Timeline)",
    chapterMarker: "Chapter marker",
    chapterName: "Chapter nimi",
    chapterTitle: "Chapter pealkiri",
    checkCancelledYouCanRetryAnytime: "Kontrolli tühistatud. Sina saab proovi uuesti anytime ilma losing draft changes.",
    checkVideoQualityBeforePublishing: "Kontrolli video kvaliteet enne publishing",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metadata, pisipilt, subtiiter overlap/kiirus, tume video frames, ja heli levels -l-seade enne publishing. Ainult critical probleemid blokeeri publishing; privaatne drafts saab alati olema salvestatud.",
    choiceOptions24Options: "Choice Options (2–4 options)",
    chooseARecordingLimitFrom15: "Choose salvestamine limit -st 15 juurde 180 sekundit",
    chooseAVideoFrameOrUpload: "Choose video kaader või laadi üles kohandatud pilt",
    chooseFileFromDevice: "Choose fail -st seade...",
    chooseMp3AudioFromDevice: "Choose MP3 / Heli -st Seade",
    chunkedUploadQueue: "Chunked Laadi üles Järjekord",
    cleanChannelStatus: "Puhas Kanal Status",
    clearLanguageSearch: "Tühjenda keel otsing",
    clearLocation: "Tühjenda Asukoht",
    clicks: "Clicks:",
    clipLinkCopied: "Klipp link copied!",
    clipPublished: "Klipp published!",
    clipTitle: "Klipp Pealkiri",
    closeAudioPicker: "Sulge heli picker",
    closeBroadcastDetails: "Sulge Broadcast Üksikasjad",
    closeDurationModal: "Sulge kestus modal",
    closeKurotubeStudio: "Sulge KuroTube Stuudio",
    closeLiveBroadcast: "Sulge Otse Broadcast",
    closeLiveModal: "Sulge otse modal",
    closePost: "Sulge Postitus",
    closeShortsCamera: "Sulge Lühivideod Kaamera",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Kommentaarid, Klipid, Reaktsioon Duet, Remiks & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated tags (Anime, Action...)",
    commentModerationUpdated: "Kommentaar modereerimine uuendatud",
    comments: "kommentaarid",
    comments_2: "Kommentaarid",
    community: "Kogukond",
    communityViewerPermissions: "Kogukond & Vaataja Load",
    communityContributionReviewQueue: "Kogukond Contribution Review Järjekord",
    communityContributionsSubDub: "Kogukond Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Kogukond juhised rikkumine",
    communityPostPublished: "Kogukond postitus published",
    communityPostPublished_2: "Kogukond postitus published!",
    confirmReject: "Kinnita Reject",
    connectingDeviceCamera: "Connecting seade kaamera...",
    connectingLiveCamera: "Connecting Otse kaamera...",
    contentIsIntendedForGeneralAudiences: "Sisu on intended jaoks üldine audiences, teens, või adults.",
    contributionRejectedWithReasonSentTo: "Contribution lükatud tagasi koos reason sent juurde submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Kontroll kes saab näe see video",
    copiedToClipboard: "Copied juurde clipboard",
    copy: "Kopeeri",
    copyClipLink: "Kopeeri Klipp Link",
    copyCurl: "Kopeeri cURL",
    copyTheLinkAboveManually: "Kopeeri link kohal manually.",
    correct: "Õige",
    couldNotDecodeInThisBrowser: "Could mitte decode -s see brauser",
    coverImageUrl: "Kaver pilt URL",
    createATitleTypeToMention: "Loo pealkiri (tüüp @ juurde mention kanal)",
    createAVertical916Upload: "Loo vertical 9:16 laadi üles",
    createClip: "Loo Klipp",
    createClip560s: "Loo Klipp (5–60s)",
    createCommunityPost: "Loo Kogukond Postitus",
    createNewApiKey: "Loo Uus API Võti",
    createNewPlaylist: "Loo Uus Esitusloend",
    createNewSeries: "Loo Uus Sari",
    createPost: "Loo Postitus",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Looja API REST Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Looja API, Webhooks & Integration Analüütika",
    creatorChannelNotFoundForThis: "Looja kanal mitte leitud jaoks see konto.",
    creatorOriginalWork: "Looja Original Töö",
    creatorStudioMenu: "Looja Stuudio Menüü",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical probleemid leitud ajal Pre-Flight QA kontrolli.",
    customThumbnailPngJpgWebp: "Kohandatud pisipilt (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku modereerimine uuendatud",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision Tüüp juurde Apellatsioon",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare makstud sponsorships või brand partnerships",
    defaultPublicationZone: "Vaikimisi Publication Zone",
    deleteCard: "Kustuta kaart",
    deleteChapter: "Kustuta chapter",
    deleteCommunityPost: "Kustuta kogukond postitus",
    deleteEndScreen: "Kustuta lõpp ekraan",
    deletePlaylist: "Kustuta esitusloend",
    deletePost: "Kustuta postitus",
    deleteSelected: "Kustuta Selected",
    deleteSeries: "Kustuta Sari",
    deleteVideo: "Kustuta video",
    delta: "Delta",
    devicePhoto: "Seade Foto",
    directViewersToOtherEpisodesOr: "Direct vaatajad juurde muu episoodid või videod -l sinu kanal",
    disableC: "Keela C",
    displayFloatingLiveCommentsDirectlyOver: "Kuva floating otse kommentaarid directly üle video mängija.",
    doNotAttachAVideo: "Tee mitte attach video",
    doesNotMeetTrackQualityStandards: "Teeb mitte meet lugu kvaliteet standards.",
    donTShowThisVideoTo: "Don't näita see video juurde vaatajad all 18.",
    draft: "DRAFT",
    draftHidden: "Draft (Peidetud)",
    draftSaved: "Draft salvestatud",
    dragClipEnd: "Lohistamine klipp lõpp",
    dragClipStart: "Lohistamine klipp alusta",
    dragTheScrubberToPreviewLyrics: "Lohistamine scrubber juurde preview sõnad timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Versioon",
    eGOriginalWorkLicensePermission: "e.g. original töö litsents luba või klipp context",
    edit: "Muuda",
    editApprove: "Muuda & Approve",
    editApproveXRaySuggestion: "Muuda & Approve X-Ray Suggestion",
    editTracks: "Muuda & Tracks",
    editStreamDetails: "Muuda voog üksikasjad",
    editThumbnail: "Muuda pisipilt",
    editVideoThumbnail: "Muuda video pisipilt",
    editXRayCard: "Muuda X-Ray Kaart",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Luba disclosure silt kui visuals, voices, või realistic scenes olid generated kasutades AI.",
    enableCameraMicrophone: "Luba Kaamera & Mikrofon",
    enableIfTheVideoCoversPlot: "Luba kui video covers plot endings; vaatajad koos Spoiler Guard lubatud saab saa hoiatus enne seeing previews/kommentaarid.",
    end: "Lõpp",
    endScreenTargetVideo: "Lõpp ekraan target video",
    endScreens: "Lõpp Screens",
    endpointsCopyExamples: "Endpoints & Kopeeri Examples",
    enterAtLeast2PollOptions: "Sisene juures vähemalt 2 poll options.",
    enterBroadcastOrPremiereTitle: "Sisene broadcast või Premiere pealkiri...",
    episodeAddedToSeason: "Episood added juurde season!",
    episodeTitle: "Episood Pealkiri",
    errorsRateLimit: "Vead / Rate Limit",
    eventType: "Sündmus Tüüp",
    events: "Sündmused:",
    exampleEpicClimaxBattleMoment: "Example: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Example: Uus Episood Q&, Casual Vestlus...",
    exampleStudioAnimediaId: "Example: Stuudio Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explain miks see modereerimine decision should olema reconsidered...",
    failedToAddEpisode: "Ebaõnnestus juurde lisa episood.",
    failedToAddSeason: "Ebaõnnestus juurde lisa season.",
    failedToApplyBulkAction: "Ebaõnnestus juurde rakenda bulk action.",
    failedToApplyWinner: "Ebaõnnestus juurde rakenda winner.",
    failedToApproveContribution: "Ebaõnnestus juurde approve contribution.",
    failedToCopyText: "Ebaõnnestus juurde kopeeri tekst.",
    failedToCreateApiKey: "Ebaõnnestus juurde loo API võti.",
    failedToCreateClip: "Ebaõnnestus juurde loo klipp.",
    failedToCreatePlaylist: "Ebaõnnestus juurde loo esitusloend.",
    failedToCreateSeries: "Ebaõnnestus juurde loo sari.",
    failedToCreateWebhook: "Ebaõnnestus juurde loo webhook.",
    failedToDeletePlaylist: "Ebaõnnestus juurde kustuta esitusloend.",
    failedToDeletePost: "Ebaõnnestus juurde kustuta postitus.",
    failedToDeleteSeries: "Ebaõnnestus juurde kustuta sari.",
    failedToDeleteTrack: "Ebaõnnestus juurde kustuta lugu.",
    failedToDeleteXRayCard: "Ebaõnnestus juurde kustuta X-Ray kaart.",
    failedToGenerateAiSubtitles: "Ebaõnnestus juurde generate AI subtiitrid.",
    failedToImportShortVideo: "Ebaõnnestus juurde impordi Lühike video.",
    failedToLoadStudioApiData: "Ebaõnnestus juurde laadi Stuudio API andmed.",
    failedToLoadStudioManagementData: "Ebaõnnestus juurde laadi stuudio management andmed.",
    failedToModerateComment: "Ebaõnnestus juurde moderate kommentaar.",
    failedToModerateDanmaku: "Ebaõnnestus juurde moderate danmaku.",
    failedToPrepareVideoDraft: "Ebaõnnestus juurde prepare video draft.",
    failedToProcessGalleryVideo: "Ebaõnnestus juurde process gallery video.",
    failedToProcessSuggestion: "Ebaõnnestus juurde process suggestion.",
    failedToProcessXRaySuggestion: "Ebaõnnestus juurde process X-Ray suggestion.",
    failedToPublishPost: "Ebaõnnestus juurde publish postitus.",
    failedToReachWebhookEndpointCheck: "Ebaõnnestus juurde reach webhook endpoint (kontrolli CORS / server connectivity).",
    failedToReadVideoFileMetadata: "Ebaõnnestus juurde loe video fail metadata.",
    failedToRejectContribution: "Ebaõnnestus juurde reject contribution.",
    failedToReorderCards: "Ebaõnnestus juurde reorder cards.",
    failedToRevokeApiKey: "Ebaõnnestus juurde revoke API võti.",
    failedToRevokeWebhook: "Ebaõnnestus juurde revoke webhook.",
    failedToRollbackToBaseline: "Ebaõnnestus juurde rollback juurde baseline.",
    failedToRotateApiKey: "Ebaõnnestus juurde pööra API võti.",
    failedToRotateWebhookSecret: "Ebaõnnestus juurde pööra webhook secret.",
    failedToRunPreFlightQa: "Ebaõnnestus juurde jookse Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Ebaõnnestus juurde salvesta A/B experiment.",
    failedToSaveInteractiveEvent: "Ebaõnnestus juurde salvesta interactive sündmus.",
    failedToSaveLyrics: "Ebaõnnestus juurde salvesta sõnad.",
    failedToSaveReleaseSchedule: "Ebaõnnestus juurde salvesta väljalase ajakava.",
    failedToSaveShortRecording: "Ebaõnnestus juurde salvesta Lühike salvestamine.",
    failedToSaveVideoChanges: "Ebaõnnestus juurde salvesta video changes.",
    failedToSaveXRayCard: "Ebaõnnestus juurde salvesta X-Ray kaart.",
    failedToSaveXRayEdit: "Ebaõnnestus juurde salvesta X-Ray muuda.",
    failedToSubmitAppeal: "Ebaõnnestus juurde saada apellatsioon.",
    failedToTriggerWebhookEvent: "Ebaõnnestus juurde trigger webhook sündmus.",
    failedToUpdateExperimentStatus: "Ebaõnnestus juurde uuendus experiment status.",
    failedToUpdateStatus: "Ebaõnnestus juurde uuendus status.",
    failedToUpdateWebhookStatus: "Ebaõnnestus juurde uuendus webhook status.",
    failedToUploadTrack: "Ebaõnnestus juurde laadi üles lugu.",
    failedToUploadVideoFile: "Ebaõnnestus juurde laadi üles video fail.",
    filterAnalyticsVideo: "Filter analüütika video",
    filterAttachedTracksList: "Filter attached tracks loend",
    filterLanguages: "Filter languages...",
    filterThumbnailTranslationsList: "Filter pisipilt translations loend",
    filterTracks: "Filter tracks...",
    filterVideoType: "Filter video tüüp",
    filterVisibility: "Filter visibility",
    filters: "Filtrid",
    fixSuggestion: "Fix suggestion:",
    flip: "Flip",
    forward1Second: "Forward 1 sekund",
    frameLoopCapture: "Kaader & Kordus Capture",
    frameSamplingUnsupportedCorsBlocked: "Kaader sampling unsupported / CORS blokeeritud",
    generatingThumbnailSprite: "Generating pisipilt & sprite...",
    goLive: "Mine Otse",
    h: "h",
    heart: "Süda",
    hidden: "Peidetud",
    hideDraft: "Peida draft",
    homeCardPreview: "Kodu Kaart Preview",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Mina on reviewed non-critical warnings allpool ja ikka tahan juurde luba publishing see video.",
    importLrcVttFileToPreview: "Impordi.LRC /.VTT Fail juurde Preview",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "-s client WebView/SPA mode, HTTP Postitus deliveries juurde external endpoints kasuta direct fetch ja on subject juurde destination endpoint CORS poliitika. -s Pilv Functions deployments, deliveries jookse server-juurde-server ilma CORS limits.",
    inVideoCards: "-s-Video Cards",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration nimi (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive sündmus salvestatud!",
    interactiveTimelineEditor: "Interactive Timeline Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Video (Branching, Quiz, Poll)",
    interactiveVideoAnalytics: "Interactive Video Analüütika",
    intro: "Intro",
    invalidFile: "Kehtetu fail.",
    invalidShortVideoFormat: "Kehtetu Lühike video vorming.",
    isThisVideoMadeForKids: "On see video made jaoks kids? (Kohustuslik)",
    issueApiKey: "Probleem API Võti",
    jumpSec: "Hüppa (sec)",
    kuroAnalytics: "Kuro Analüütika",
    kurotubeCreator: "KuroTube Looja",
    kurotubeCreatorChannel: "KuroTube looja kanal.",
    kurotubeGuest: "KuroTube Külaline",
    kurotubeStudioEncounteredAnError: "KuroTube Stuudio Encountered Viga",
    kurotubeStudioManagementTools: "KuroTube Stuudio Management Tools",
    kurotubeStudioModes: "KuroTube Stuudio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Stuudio ainult displays real metrics -st sinu vaatamised, vaata aeg, kommentaarid, ja tellimused. Laadi üles ja vaata sinu videod juurde alusta salvestamine telemetry.",
    kurotubeZoneCategory: "KuroTube Zone / Kategooria",
    last30Days: "Viimane 30 Päeva",
    last7Days: "Viimane 7 Päeva",
    last90Days: "Viimane 90 Päeva",
    lastUsed: "Viimane kasutatud:",
    licenseDistributionRights: "Litsents & Distribution Rights",
    lighting: "Lighting",
    likes: "meeldimised",
    limit: "Limit",
    liveAudio: "Otse Heli",
    liveInteractionModerationSyncedSettings: "Otse Interaction & Modereerimine (Synced Seaded)",
    liveReadinessPremiereSchedule: "Otse Readiness & Premiere Ajakava",
    liveStreamingStatus: "Otse Voogedastus Status",
    liveTelemetryStatisticalVerdict: "Otse Telemetry & Statistical Verdict",
    location: "Asukoht",
    locationContentZone: "Asukoht & Sisu Zone",
    locationZone: "Asukoht • Zone",
    lyricsJapanese: "Sõnad (Japanese)",
    lyricsContentOrFileIsEmpty: "Sõnad sisu või fail on tühi.",
    lyricsLabelEGRomajiEnglish: "Sõnad silt (e.g., Romaji + English Translation)",
    lyricsLanguage: "Sõnad keel",
    lyricsTrackLabel: "Sõnad lugu silt",
    madeForKids: "Made jaoks Kids",
    madeSpecificallyForKids: "Made specifically jaoks Kids",
    mainThumbnail: "Main Pisipilt",
    manageContentPlaylists: "Halda Sisu & Esitusloendid",
    manageInteractionsCollaboration: "Halda Interactions & Collaboration",
    manageSha256HashedApiKeys: "Halda SHA-256 hashed API keys, rate-limited REST endpoints, ja HMAC-SHA256 signed webhooks.",
    manageStudio: "Halda Stuudio",
    markAsInstrumentalTrackFor1: "Mark as Instrumental Lugu (jaoks 1-puudutus Karaoke mode)",
    markAsSpoilerFollowsSpoilerGuard: "Mark as Spoiler (follows Spoiler Guard rules)",
    markClipAsSpoiler: "Mark Klipp as Spoiler",
    markThisVideoAsGreatFor: "Mark see video as suurepärane jaoks keel practice koos Study Mode, subtiiter vocab capture & line looping.",
    markVideoAsSpoilerHeavy: "Mark Video as Spoiler Heavy",
    max3ThumbnailVariants2Title: "Max 3 pisipilt variants & 2 pealkiri variants • 95% Z-testi significance + retention guardrail",
    maxRetries: "Max retries:",
    mediaMetadataCheckBeforePublishing: "Media & metadata kontrolli enne publishing",
    mentionChannel: "Mention kanal",
    messageCannotBeEmpty: "Sõnum ei saa olema tühi.",
    mic: "Mic",
    microphoneMuted: "Mikrofon muted",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Modereerimine Hoiatus",
    more: "Rohkem",
    moveDown: "Liigu alla",
    moveUp: "Liigu üles",
    moveZone: "Liigu Zone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, või MKV • Automatically opens Lisa üksikasjad ekraan",
    multiPartSeries: "Multi-Part Sari",
    mute: "Vaigista",
    muted: "Muted",
    myVideoContainsPaidPromotion: "Minu video contains makstud promotion",
    newApiKeyShownOnceOnly: "Uus API Võti (Shown Once Ainult)",
    newEpisodeDraftViaApi: "Uus Episood Draft via API",
    newPlaylistName: "Uus esitusloend nimi",
    newPlaylistVisibility: "Uus esitusloend visibility",
    newSeries: "Uus Sari",
    newShort: "Uus Lühike",
    newUpdateFromKurotubeStudio: "Uus uuendus -st KuroTube Stuudio!",
    newUpload: "Uus Laadi üles",
    newUploadsAndInteractionsAreDisabled: "Uus uploads ja interactions on keelatud until Admin approves sinu apellatsioon.",
    newVideo: "Uus Video",
    noActiveABExperimentsYet: "Ei aktiivne A/B experiments veel. Ava video editor -s Minu Videod juurde alusta variant testing.",
    noApiKeysYetCreateYour: "Ei API keys veel. Loo sinu esimene võti kohal juurde ligipääs Looja REST endpoints.",
    noChaptersYetClickAddChapter: "Ei chapters veel. Klõps Lisa Chapter juurde split video segments.",
    noCommentsOnYourVideosYet: "Ei kommentaarid -l sinu videod veel.",
    noCommunityPostsForYourChannel: "Ei kogukond postitused jaoks sinu kanal veel.",
    noCommunityXRaySuggestionsAwaiting: "Ei kogukond X-Ray suggestions awaiting review.",
    noCompletePlaybackSessionsYetTo: "Ei valmis taasesitus sessions veel juurde build retention curve. Vaata üks sinu videod -l Vaata page jaoks few sekundit juurde record real samples.",
    noDanmakuOnYourVideosYet: "Ei danmaku -l sinu videod veel.",
    noEndScreenVideoRecommendationsYet: "Ei lõpp ekraan video recommendations veel.",
    noIncomingContributionsForYourVideos: "Ei incoming contributions jaoks sinu videod veel.",
    noInteractiveCardsScheduledAtAny: "Ei interactive cards ajakava järgi juures ükskõik milline timestamp veel.",
    noInteractiveEventsDecisionQuizPoll: "Ei interactive sündmused (Decision/Quiz/Poll) või vaataja responses recorded veel.",
    noInteractiveEventsYet: "Ei interactive sündmused veel.",
    noMatchingChannelsFound: "Ei matching kanalid leitud.",
    noPlaylistsYetCreateYourFirst: "Ei esitusloendid veel. Loo sinu esimene esitusloend allpool.",
    noPremiereSchedulesYet: "Ei Premiere Schedules Veel",
    noRealAnalyticsDataYet: "Ei Real Analüütika Andmed Veel",
    noSavedPlaylistsYet: "Ei salvestatud esitusloendid veel.",
    noSessionRecordsInThisCategory: "Ei sessioon records -s see kategooria veel.",
    noValidLyricsTimestampsFoundUse: "Ei kehtiv sõnad timestamps leitud (kasuta LRC [mm:ss.xx] või VTT vorming).",
    noValidSubtitleTimeCuesFound: "Ei kehtiv subtiiter aeg cues leitud (supports VTT, SRT, ASS).",
    noVideosInThisFilter: "Ei Videod -s See Filter",
    noVideosOnThisChannelYet: "Ei videod -l see kanal veel",
    noWebhookEventDeliveriesYet: "Ei webhook sündmus deliveries veel.",
    noXRayCardSuggestionsSubmitted: "Ei X-Ray Kaart suggestions submitted jaoks sinu videod veel.",
    noXRayCardsForThis: "Ei X-Ray cards jaoks see video veel.",
    noItIsNotMadeFor: "Ei, see on mitte made jaoks kids",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 kinnitamine",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical warnings acknowledged. Video on valmis juurde publish.",
    officialAnimatedSeries: "Official animated sari.",
    on: "-l",
    onlyAdminsOrModeratorsCanExecute: "Ainult Admins või Moderators saab execute modereerimine actions.",
    onlyAdminsOrModeratorsCanProcess: "Ainult Admins või Moderators saab process apellatsioonid.",
    onlyTheSha256HashIs: "Ainult SHA-256 hash on stored -s database. Pööra võti kui lost.",
    openAnyVideoInTheContent: "Ava ükskõik milline video -s Sisu või Muuda & Tracks tab, then määra Visibility juurde Ajakava järgi / Premiere.",
    openQa: "Ava QA",
    openWaitingRoom: "Ava Waiting Ruum",
    option: "Option",
    optionalImageUrlHttpsOr: "Valikuline pilt URL (https://... või./...)",
    optionalLinkHttpsOrWatch: "Valikuline link (https://... või /vaata/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Video Keel",
    paidPromotionBrand: "Makstud promotion & brand",
    pasteYourBearerApiKeyKrt: "Paste sinu Bearer API võti (krt_otse_...)",
    pathsCompleted: "paths lõpetatud",
    pause: "Paus",
    paused: "Paused",
    percentageOfViewersRetainedUpTo: "Percentage vaatajad retained üles juurde iga timestamp based -l real taasesitus samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain funktsioonid saab olema piiratud jaoks child ohutus.",
    pick: "Pick",
    pickAQuickPhotoOrUpload: "Pick quick foto või laadi üles -st gallery:",
    pickDeviceVideo: "Pick Seade Video",
    pickVideoFromGalleryDeviceStorage: "Pick video -st gallery / seade salvestusruum",
    playlistCreated: "Esitusloend loodud",
    playlistDeleted: "Esitusloend kustutatud",
    playlistNameEGEpisodes1: "Esitusloend nimi (e.g. Episoodid 1-12 Kogumik)",
    playlistNameEGFavoriteAnime: "Esitusloend nimi (e.g., Lemmik Anime 2026)",
    playlistTitleCannotBeEmpty: "Esitusloend pealkiri ei saa olema tühi.",
    playlistVisibility: "Esitusloend visibility",
    pleaseSignInFirstToAccess: "Palun logi sisse esimene juurde ligipääs KuroTube Stuudio.",
    pleaseWriteYourAppealReasonFirst: "Palun kirjuta sinu apellatsioon reason esimene.",
    poll: "Poll",
    pollOptions: "Poll Options",
    popularChoicePaths: "Populaarsed Choice Paths:",
    post: "Postitus",
    postAttachment: "Postitus attachment",
    postDeleted: "Postitus kustutatud",
    practice: "Practice",
    practiceMode: "PRACTICE MODE",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis tühistatud. Video draft stays turvaline.",
    preFlightQaCompletedWithSome: "Pre-Flight QA lõpetatud koos mõned non-critical warnings.",
    preFlightQaReady: "Pre-Flight QA Valmis",
    prePublishPreFlightQa: "Pre-Publish Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Premiere videod funktsioon countdown waiting ruum ja real-aeg otse vestlus enne taasesitus begins.",
    premieresScheduledReleases: "Premieres & Ajakava järgi Releases",
    preparingAddDetailsScreen: "Preparing Lisa üksikasjad ekraan...",
    preparingThumbnails: "Preparing thumbnails...",
    preview: "Preview",
    previewFrom: "Preview -st",
    primaryThumbnailDefault: "Primary Pisipilt (Vaikimisi)",
    private: "Privaatne",
    privateVideoDraftTitle: "Privaatne video draft pealkiri",
    privateDraft: "privaatne/draft",
    proposer: "Proposer:",
    public: "avalik",
    public_2: "Avalik",
    publicCommunityCircleFeed: "Avalik • Kogukond & Ring Feed",
    publishClip: "Publish Klipp",
    publishPost: "Publish Postitus",
    publishVideosToCompareReleaseHour: "Publish videod juurde compare väljalase tund performance.",
    published: "Published",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA teata on stale • Re-jookse enne publishing",
    questionOrInteractiveChoicePrompt: "Küsimus või interactive choice prompt...",
    queueHistory: "Järjekord & Ajalugu",
    quizAccuracy: "Quiz Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Quiz vastus explanation shown pärast vaataja vastused...",
    quotaOnDeviceProcessing: "Quota & -l-Seade Töötlemine",
    range: "range",
    range15180Seconds: "range 15–180 sekundit",
    rateLimitErrorSchemaWebhookHmac: "Rate Limit, Viga Schema & Webhook HMAC Kinnitamine",
    reRunQa: "Re-jookse QA",
    readyToEditDetails: "Valmis juurde muuda üksikasjad",
    readyToSaveOnUploadSave: "Valmis juurde salvesta -l Laadi üles/Salvesta",
    realMultiViewerLiveStreamingIs: "Real multi-vaataja otse voogedastus on mitte simulated või faked -s see kohalik WebView environment sest RTMP/HLS või WebRTC broadcasting requires external ingest server ja SFU/CDN.",
    realTimeAnalytics: "Real-Aeg Analüütika",
    realTimeDanmaku: "Real-Aeg Danmaku",
    realTimeTimelineReactions: "Real-Aeg Timeline Reaktsioonid",
    reason: "Reason:",
    recentContent: "Hiljutised Sisu",
    recommendedProductionIntegrationOptions: "Soovitatud Production Integration Options:",
    recordingOutputIsEmptyMakeSure: "Salvestamine output on tühi. Tee sure kaamera on aktiivne või impordi video -st gallery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Värskenda analüütika",
    regardlessOfYourLocationYouAre: "Regardless sinu asukoht, sina on legally kohustuslik juurde comply koos Children's Võrgus Privaatsus Protection Act (COPPA) & KuroTube Kogukond Juhised.",
    regardlessOfYourLocationYouRe: "Regardless sinu asukoht, you're legally kohustuslik juurde comply koos Children's Võrgus Privaatsus Protection Act (COPPA). Ütle us whether sinu sisu on made jaoks kids.",
    regularVideo: "Regular Video",
    releaseScheduleAddedToCalendar: "Väljalase ajakava added juurde Calendar!",
    reload: "Laadi uuesti",
    reloadStudio: "Laadi uuesti Stuudio",
    remixCreation: "Remiks creation",
    removeAudio: "Eemalda Heli",
    removeFromQueue: "Eemalda -st järjekord",
    removeImage: "Eemalda pilt",
    removePoll: "Eemalda Poll",
    replace: "Replace",
    reportNotFound: "Teata mitte leitud.",
    reselectFile: "Reselect fail",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restrict certain vestlus funktsioonid per COPPA poliitika",
    resume: "Resume",
    retouch: "Retouch",
    retry: "Proovi uuesti",
    retryFailed: "Proovi uuesti ebaõnnestus.",
    retryAfterWaitSecondsWhenHttp: "Proovi uuesti-Pärast: Wait sekundit kui HTTP 429 RATE_LIMITED on returned",
    reviewCommunitySubtitlesDubbingAndX: "Review kogukond subtiitrid, dubbing, ja X-Ray Teave Kaart suggestions enne publishing juurde vaata page.",
    reviewerNote: "Reviewer Note:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Pööra",
    rotateSecret: "Pööra Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Saadaval",
    runABTest: "Jookse A/B Testi",
    running: "Running...",
    s: "s",
    savePublishCard: "Salvesta & Publish Kaart",
    savePublishLyricsTrack: "Salvesta & Publish Sõnad Lugu",
    saveCardChanges: "Salvesta Kaart Changes",
    saveDraft: "Salvesta Draft",
    saveNewSeries: "Salvesta Uus Sari",
    savePlaylist: "Salvesta Esitusloend",
    savePrivateDraft: "Salvesta Privaatne Draft",
    saveSchedule: "Salvesta Ajakava",
    saveSettings: "Salvesta Seaded",
    saveThisVideoToYourChannel: "Salvesta see video juurde sinu kanal esitusloend kogumik või sari",
    saveWebhook: "Salvesta Webhook",
    sceneContextDescription: "Scene context kirjeldus...",
    schedulePremiere: "Ajakava & Premiere",
    scheduleEpisodeRelease: "Ajakava Episood Väljalase",
    scheduleLatestVideoAsPremiere: "Ajakava Viimased Video as Premiere",
    scheduleNotSet: "Ajakava mitte määra",
    scheduled: "Ajakava järgi",
    scheduledReleaseTime: "Ajakava järgi väljalase aeg",
    scheduledReleaseTime_2: "Ajakava järgi Väljalase Aeg",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH tracks peab olema tüüp subtiiter.",
    searchAiCaptionTargetLanguage: "Otsing AI caption target keel...",
    searchOrTypeCityCountryE: "Otsing või tüüp linn / riik (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Otsing video pealkiri või zone...",
    searchingChannels: "Searching kanalid...",
    seasonsFor: "Seasons jaoks",
    sec: "sec",
    second: "Sekund",
    secondsBeforeEnd: "Sekundit enne lõpp",
    select916ShortsVideo: "Vali 9:16 Lühivideod Video",
    selectASeasonAndVideoFirst: "Vali season ja video esimene.",
    selectAValidScheduledBroadcastTime: "Vali kehtiv ajakava järgi broadcast aeg.",
    selectAnImageFilePngJpg: "Vali pilt fail (PNG/JPG/WebP) jaoks pisipilt.",
    selectAnImageFilePngJpg_2: "Vali pilt fail (PNG/JPG/WebP) jaoks pisipilt translation.",
    selectAtLeastOneValidApi: "Vali juures vähemalt üks kehtiv API luba scope.",
    selectAtLeastOneWebhookEvent: "Vali juures vähemalt üks webhook sündmus tüüp.",
    selectAudience: "Vali publik",
    selectFiles: "Vali Failid",
    selectHd169VideoFile: "Vali HD / 16:9 video fail -st seade",
    selectLanguageForThumbnailTranslation: "Vali keel jaoks pisipilt translation",
    selectManually: "Vali Manually",
    selectMultiPartEpisodes: "Vali Multi-Part Episoodid",
    selectRemovedVideo: "Vali Eemaldatud Video",
    selectRestEndpoint: "Vali REST Endpoint",
    selectVideoFile: "Vali video fail",
    selectVideoFilesToUpload: "Vali video failid juurde laadi üles",
    selected: "selected",
    seriesDeleted: "Sari kustutatud.",
    seriesId: "Sari ID",
    seriesTitleEGAzureHorizon: "Sari pealkiri (e.g. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Määra as Premiere",
    setTitleVisibilityAndAudienceCompliance: "Määra pealkiri, visibility, ja publik compliance",
    setUpPremiereCountdown: "Määra üles premiere countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Jaga viimased episood announcements või greet sinu fans...",
    shareStreamLink: "Jaga Voog Link",
    shortSeriesSynopsis: "Lühike sari synopsis...",
    shortsVertical916: "Lühivideod (Vertical 9:16)",
    shortsVideoDuration: "Lühivideod Video Kestus",
    shortsVideoDurationSlider15To: "Lühivideod video kestus slider 15 juurde 180 sekundit",
    show: "Näita",
    showComment: "Näita kommentaar",
    showCountdownLiveChatRoomBefore: "Näita countdown & otse vestlus ruum enne video plays.",
    showDanmaku: "Näita danmaku",
    showDislikeCount: "Näita dislike count",
    showLess: "Näita vähem",
    shownWhenAViewerSLanguage: "Shown kui viewer's keel doesn't on localized pisipilt.",
    sign: "SIGN",
    signInNow: "Logi sisse Nüüd",
    signInToDeleteVideos: "Logi sisse juurde kustuta videod.",
    signInToKurotubeStudio: "Logi sisse juurde KuroTube Stuudio",
    signInToManageUploadQueues: "Logi sisse juurde halda laadi üles queues, video sisu, retention analüütika, ja kanal Premieres.",
    signInToSubmitAnAppeal: "Logi sisse juurde saada apellatsioon.",
    signLanguageInterpreterPip: "Sign Keel Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Sign Keel tracks peab olema tüüp video.",
    someTracksFailedToUpload: "Mõned tracks ebaõnnestus juurde laadi üles.",
    splitEpisodeSegmentsSoViewersCan: "Split episood segments so vaatajad saab hüppa juurde võti moments",
    standardDubbingAudio: "Standard Dubbing / Heli",
    standardKurotubeLicense: "Standard KuroTube Litsents",
    standardSubtitles: "Standard Subtiitrid",
    standardVideoVersion: "Standard Video Versioon",
    start: "Alusta",
    startSeconds: "Alusta (sekundit)",
    startPart: "Alusta Part",
    startTimeForChapter: "Alusta aeg jaoks chapter",
    stop: "Peata",
    stopPracticeMode: "Peata practice mode",
    stopShortsRecording: "Peata Lühivideod salvestamine",
    storageUsed: "Salvestusruum kasutatud:",
    studioComplianceQuality: "Stuudio Compliance & Kvaliteet",
    studyFriendly: "Study Friendly",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Saada Modereerimine Apellatsioon",
    subtitleFileIsEmpty: "Subtiiter fail on tühi.",
    subtitleLabel: "Subtiiter silt",
    subtitleLabelAutoFilledByLanguage: "Subtiiter silt (auto-filled -lt keel)",
    subtitleLanguage: "Subtiiter keel",
    subtitlesVttSrtAssAiCaptions: "Subtiitrid (VTT / SRT / ASS) & AI Subtiitrid",
    subtitlesAudio: "Subtiitrid & Heli",
    subtitlesLyricsAudioVideo: "Subtiitrid, Sõnad, Heli & Video",
    suchAsPaidProductPlacementSponsorships: "Such as makstud toode placement, sponsorships, või endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synced Sõnad & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Puudutus Laadi üles kohal juurde vali video ja valmis its publishing üksikasjad.",
    targetAiSubtitleLanguage: "Target AI subtiiter keel",
    tellViewersAboutYourVideoTimestamps: "Ütle vaatajad teave sinu video, timestamps, credits, või #tags",
    testNewUploadEvent: "Testi uus_laadi üles Sündmus",
    testThumbnailsTitlesWithStatisticalSignificance: "Testi thumbnails & titles koos statistical significance",
    testTitlesAndThumbnails: "Testi titles ja thumbnails",
    theVideoOwnerDisabledClipCreation: " video omanik keelatud klipp creation jaoks see video.",
    thereAreNoActiveWarningsOr: "Seal on ei aktiivne warnings või modereerimine sanctions -l sinu konto.",
    thumbnailSubtitles: "Pisipilt & Subtiitrid",
    thumbnailBUrlData: "Pisipilt B URL / andmed",
    thumbnailCUrlData: "Pisipilt C URL / andmed",
    thumbnailTranslations: "Pisipilt Translations",
    thumbnailVariantC: "Pisipilt Variant C",
    time: "Aeg:",
    timestampSeconds: "Timestamp (Sekundit)",
    titleEGFrierenSawanoHiroyuki: "Pealkiri (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Pealkiri & Pisipilt A/B Experiment",
    titleThumbnailABExperiments: "Pealkiri & Pisipilt A/B Experiments",
    titleThumbnailRolledBackToBaseline: "Pealkiri & pisipilt rolled tagasi juurde baseline.",
    titleThumbnailOrTrackListChanged: "Pealkiri, pisipilt, või lugu loend muudetud since viimane QA teata. Re-jookse QA enne publishing juurde hoia tulemused accurate.",
    to: "juurde",
    toHelpViewersDiscoverYourVideo: "juurde abi vaatajad discover sinu video.",
    topicBroadcastNote: "Topic / Broadcast Note",
    totalCalls: "Total Calls",
    totalDuration: "Total Kestus:",
    totalViews: "total vaatamised",
    trackRemoved: "Lugu eemaldatud",
    trackVersionHistory: "Lugu Versioon Ajalugu",
    unlisted: "unlisted",
    unlisted_2: "Unlisted",
    unpin: "Unpin",
    unsupportedVideoFormat: "Unsupported video vorming.",
    upcomingEpisodeTitle: "Upcoming Episood Pealkiri",
    upload: "Laadi üles",
    upload1OrMultipleAudioDubs: "Laadi üles 1 või Multiple Heli Dubs",
    upload1OrMultipleVideoDub: "Laadi üles 1 või Multiple Video Dub Tracks",
    upload1OrMultipleVttSrt: "Laadi üles 1 või Multiple VTT / SRT / ASS Failid",
    uploadFailed: "Laadi üles ebaõnnestus",
    uploadFormat: "Laadi üles Vorming",
    uploadFromGallery: "Laadi üles -st gallery",
    uploadNow: "Laadi üles Nüüd",
    uploadSequentialAnimeTutorialEpisodes: "Laadi üles sequential anime / õpetus episoodid",
    uploadVideosViaTheUploadTab: "Laadi üles videod via Laadi üles tab juurde halda üksikasjad, subtiitrid, ja väljalase schedules siin.",
    uploadingDetails: "Uploading üksikasjad...",
    uploadingVideo: "Uploading video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Uploads on automatically paused sest \"Laadi üles üle Wi-Fi ainult\" mode on aktiivne.",
    uploadsAreSplitInto256Kb: "Uploads on split sisse 256 KB chunks so nemad saab safely resume kui ühendus katkes. Pisipilt candidates ja seek sprites on extracted directly -l-seade enne opening Lisa üksikasjad ekraan.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Kasuta muuda nupp -l iga video juurde halda Visibility, Publik COPPA, pealkiri @kanal mentions, Makstud Promotions, Timeline Chapters, AI Subtiitrid, ja Lõpp Screens.",
    useTheSliderOrLeftRight: "Kasuta slider või left/right arrow keys -l marker juurde shift sekundit.",
    userIsNotAuthenticated: "Kasutaja on mitte authenticated.",
    userNotFound: "Kasutaja mitte leitud.",
    variantBThumbnail: "Variant B Pisipilt",
    variantBTitleMax2Title: "Variant B Pealkiri (Max 2 pealkiri variants total)",
    versionHistory: "Versioon Ajalugu",
    viaInviteLinkOnly: "Via kutsu link ainult",
    videoCards: "Video Cards",
    videoChapters: "Video Chapters",
    videoDeleted: "Video kustutatud",
    videoDescriptionUpTo10000Characters: "Video kirjeldus üles juurde 10000 characters",
    videoDetailsUploadedSaved: "Video üksikasjad uploaded & salvestatud",
    videoDubbingTrackLanguageVersion: "Video Dubbing Lugu / Keel Versioon",
    videoDubbingTrackLanguage: "Video dubbing lugu keel",
    videoDubbingTracks: "Video Dubbing Tracks",
    videoFrameOptions: "Video Kaader Options",
    videoFrameSampling: "Video Kaader Sampling",
    videoLocation: "Video Asukoht",
    videoMoodVibeMoodDiscovery: "Video Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Video Mood, Spoiler Protection, AI, Keel & Tags",
    videoNotFound: "Video mitte leitud.",
    videoPassedAllPreFlightQa: "Video passed kõik Pre-Flight QA checks!",
    videoPreview: "Video Preview",
    videoReadyCompleteDetailsBeforePublishing: "Video valmis! Valmis üksikasjad enne publishing.",
    videoRemoval: "Video Removal",
    videoSyncOffsetMilliseconds: "Video sünkrooni offset milliseconds",
    videoTagsCommaSeparatedMax20: "Video Tags (Comma-separated, max 20)",
    videoTitleIsRequired: "Video pealkiri on kohustuslik.",
    videoTitleMustBe100Characters: "Video pealkiri peab olema 100 characters või fewer.",
    videoTrackLabel: "Video lugu silt",
    videosCommentsCommunityPosts: "videod, kommentaarid & kogukond postitused",
    viewAll: "Vaata kõiki",
    viewerClipping: "Vaataja Clipping",
    viewerSuggestions: "Vaataja Suggestions",
    viewers: "vaatajad",
    views: "vaatamised",
    visibility: "Visibility",
    warningHistoryAppealStatus: "Hoiatus Ajalugu & Apellatsioon Status",
    warnings: "Warnings",
    webhookCreatedCopyYourHmacSigning: "Webhook loodud. Kopeeri sinu HMAC signing secret nüüd.",
    webhookDeliveryLogNotFound: "Webhook kohaletoimetamine log mitte leitud.",
    webhookDeliveryLogsMax5Retries: "Webhook Kohaletoimetamine Logs (Max 5 Retries + Dead Letter)",
    webhookEnabled: "Webhook lubatud.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL on kehtetu või blokeeritud.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Secret (Shown Once Ainult)",
    webhookName: "Webhook Nimi",
    webhookNameEGDiscordRelay: "Webhook nimi (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook nimi ei saa olema tühi.",
    webhookNotFound: "Webhook mitte leitud.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing secret rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT stored -s blob.",
    whatAreYouWorkingOnShare: "Mis on sina working -l? Jaga klipid, polls, või sinu viimased väljalase...",
    winningVariantAppliedToVideo: "Winning variant applied juurde video!",
    writeAClearRejectionReasonFor: "Kirjuta tühjenda rejection reason jaoks contributor...",
    writeAMessageOrAttachA: "Kirjuta sõnum või attach foto/video esimene.",
    writeFullEpisodeSynopsisKeyChapter: "Kirjuta full episood synopsis, võti chapter timestamps, muusika credits, reference lingid, või @mention collaborator kanalid...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Kohaletoimetamine: <sündmus_id> (kasuta as idempotency võti)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Maximum taotlused per minut jaoks API võti",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Remaining quota -s aktiivne aken",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Lähtesta: Epoch sekundit kui quota resets",
    xRayCardCategory: "X-Ray kaart kategooria",
    xRayCardEditedPublished: "X-Ray Kaart edited & published.",
    xRayCardUpdated: "X-Ray kaart uuendatud.",
    xRayInfoCards: "X-Ray Teave Cards",
    xRayInfoCardsCommunitySuggestions: "X-Ray Teave Cards & Kogukond Suggestions",
    xRayPublishStatus: "X-Ray publish status",
    xRaySuggestionEditedPublished: "X-Ray suggestion edited & published.",
    xRaySuggestions: "X-Ray Suggestions",
    yesItIsMadeForKids: "Jah, see on made jaoks kids",
    youCanChoose1ImageFor: "Sina saab choose 1 pilt jaoks selected keel, või vali multiple failid named ",
    youDoNotHaveAnySeries: "Sina tee mitte on ükskõik milline sari veel. Loo sinu esimene sari kohal!",
    youDoNotHavePermissionTo: "Sina tee mitte on luba juurde kustuta see video.",
    youDoNotHavePermissionTo_2: "Sina tee mitte on luba juurde muuda see video.",
    yourAccountIsSuspendedBanned: "Sinu Konto on Suspended (Keelatud)",
    zone: "Zone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " kontod juurde halda demo seeder, modereerimine, kasutaja tagasiside, ja turvalisus.",
    demoBadgeOnCards: "\"DEMO\" Märk -l Cards",
    demoBadgeShown: "\"DEMO\" märk shown.",
    demoFiles: "/demo/ Failid",
    accessDeniedAdminOnly: "Ligipääs Keelatud • Admin Ainult",
    accountAppeal: "Konto Apellatsioon",
    accountBanLifted: "Konto ban lifted.",
    actionReasonNoteForWarningBan: "Action reason note (jaoks hoiatus / ban)...",
    active: "Aktiivne",
    actor: "Actor:",
    addHomeBanner: "Lisa Kodu Banner",
    addShopItemVirtualCoins: "Lisa Pood Item (Virtual Mündid)",
    adminConsole: "Admin Console",
    adminPermissionRequired: "Admin Luba Kohustuslik",
    allDemoDocuments: "Kõik demo dokumendid",
    andThe: "ja ",
    appealApprovedAccountContentRestored: "Apellatsioon heaks kiidetud & konto/sisu restored.",
    appealRejected: "Apellatsioon lükati tagasi.",
    approve: "Approve",
    approvedByAdmin: "Heaks kiidetud -lt admin",
    auto: "Auto",
    avatarFrame: "Avatar Kaader",
    badgeEGNew: "Märk (e.g. Uus)",
    badgeLabel: "Märk Silt",
    banAccount: "Ban Konto",
    banned: "Keelatud",
    bannerDeleted: "Banner kustutatud.",
    banners: "Banners",
    bannersList: "Banners Loend",
    browser: "Brauser:",
    coinPrice: "Münt Hind",
    coinReward: "Münt Preemia",
    coinShopItemAdded: "Münt Pood item added!",
    coins: "Mündid",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item nimi...",
    create5FeaturedCreatorChannelsKagero: "Loo 5 esiletõstetud looja kanalid (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 original videod (360p–4K, 24–240 FPS), 12 Lühivideod, valikuline dubbing, VTT subtiitrid, chapters & danmaku.",
    createSeasonalEvent: "Loo Seasonal Sündmus",
    daily: "Igapäevane",
    dailyCheckIn: "Igapäevane Kontrolli--s",
    danmakuStyle: "Danmaku Style",
    deleteText: "Kustuta",
    deleteAll: "Kustuta Kõik",
    deleteAllDemo: "Kustuta kõik demo",
    deleteAllDemoData: "Kustuta Kõik Demo Andmed?",
    deleteDemo: "Kustuta DEMO",
    demoChannels: "Demo Kanalid",
    demoDataGenerationCancelled: "Demo andmed generation tühistatud.",
    demoDataStatus: "Demo Andmed Status",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, quick laadi üles, modereerimine, tagasiside & turvalisus.",
    demoVideos: "demo videod",
    description: "Kirjeldus",
    device: "Seade:",
    durationDays: "Kestus (päeva)",
    eventAccentColor: "Sündmus accent värv",
    eventDeleted: "Sündmus kustutatud.",
    event: "Sündmus:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Example: KuroTube Episood 1 Teaser",
    excluded: "excluded.",
    expReward: "EXP Preemia",
    failedToAddShopItem: "Ebaõnnestus juurde lisa pood item.",
    failedToApproveAppeal: "Ebaõnnestus juurde approve apellatsioon.",
    failedToApproveVideo: "Ebaõnnestus juurde approve video.",
    failedToBanTargetAccount: "Ebaõnnestus juurde ban target konto.",
    failedToDeleteBanner: "Ebaõnnestus juurde kustuta banner.",
    failedToDeleteDemoData: "Ebaõnnestus juurde kustuta demo andmed.",
    failedToDeleteEvent: "Ebaõnnestus juurde kustuta sündmus.",
    failedToDeleteMission: "Ebaõnnestus juurde kustuta missioon.",
    failedToDeleteReportTarget: "Ebaõnnestus juurde kustuta teata target.",
    failedToDeleteShopItem: "Ebaõnnestus juurde kustuta pood item.",
    failedToDeleteVideo: "Ebaõnnestus juurde kustuta video.",
    failedToDismissReport: "Ebaõnnestus juurde dismiss teata.",
    failedToHideVideo: "Ebaõnnestus juurde peida video.",
    failedToPopulateDemoData: "Ebaõnnestus juurde populate demo andmed.",
    failedToRejectAppeal: "Ebaõnnestus juurde reject apellatsioon.",
    failedToSaveBanner: "Ebaõnnestus juurde salvesta banner.",
    failedToSaveEvent: "Ebaõnnestus juurde salvesta sündmus.",
    failedToSaveMission: "Ebaõnnestus juurde salvesta missioon.",
    failedToSendWarning: "Ebaõnnestus juurde saada hoiatus.",
    failedToUpdateBadgeSetting: "Ebaõnnestus juurde uuendus märk setting.",
    failedToUpdateBannerStatus: "Ebaõnnestus juurde uuendus banner status.",
    failedToUpdateEventStatus: "Ebaõnnestus juurde uuendus sündmus status.",
    failedToUpdateFeedbackStatus: "Ebaõnnestus juurde uuendus tagasiside status.",
    failedToUpdateItemStatus: "Ebaõnnestus juurde uuendus item status.",
    failedToUpdateMissionStatus: "Ebaõnnestus juurde uuendus missioon status.",
    failedToUpdateUserBanStatus: "Ebaõnnestus juurde uuendus kasutaja ban status.",
    failedToUploadVideo: "Ebaõnnestus juurde laadi üles video.",
    featured: "Esiletõstetud",
    featuredContentCuratedByKurotubeAdmins: "Esiletõstetud sisu curated -lt KuroTube admins.",
    feedback: "Tagasiside",
    feedbackBugReportsInbox: "Tagasiside & Bug Reports Inbox",
    feedbackScreenshotAttachment: "Tagasiside screenshot attachment",
    fillDemoData: "Fill demo andmed",
    folderWillBeDeletedYourReal: "folder saab olema kustutatud. Sinu real videod remain turvaline.",
    followChannel: "Jälgi Kanal",
    hide: "Peida",
    highlightTitle: "Highlight pealkiri...",
    home: "Kodu",
    homeBannerAdded: "Kodu banner added.",
    ifEmptyAFrameIsAutomatically: "Kui tühi, kaader on automatically captured -st video.",
    imageUrlOptional: "Pilt URL (valikuline)",
    items: "Items",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "KuroTube Admin Panel",
    limitedSeasonalEvents: "Limited Seasonal Sündmused",
    loadingAnalyticsSummary: "Laadimine analüütika kokkuvõte...",
    manageMissions: "Halda Missioonid",
    markAsShort916: "Mark as Lühike (9:16)",
    markAsSpoilerHeavy: "Mark as Spoiler-Heavy",
    markDemoVideosOnTheFeed: "Mark demo videod -l feed.",
    markResolved: "Mark Resolved",
    markReviewed: "Mark Reviewed",
    mediaSize: "Media Suurus",
    minLevel: "Min Tase",
    missionDeleted: "Missioon kustutatud.",
    missionTitleEGWatch5: "Missioon pealkiri (e.g. Vaata 5 Anime Videod)...",
    moderation: "Modereerimine",
    newMissionAdded: "Uus missioon added!",
    noAppealsSubmittedYet: "Ei apellatsioonid submitted veel.",
    noBannersSavedYet: "Ei banners salvestatud veel.",
    noMatchingAuditLogEntriesYet: "Ei matching audit log entries veel.",
    noNonDemoAccountsRegisteredYet: "Ei non-demo kontod registered veel.",
    noReportsMatchThisFilter: "Ei reports match see filter.",
    noSeasonalEventLinkGeneral: "Ei seasonal sündmus link (Üldine)",
    noUserFeedbackMatchesTheFilter: "Ei kasutaja tagasiside matches filter.",
    noVideosInDatabaseYet: "Ei videod -s database veel.",
    oneTime: "Üks-Aeg",
    openOnly: "Ava Ainult",
    openReports: "Ava Reports",
    or: "või",
    originalVideoSourcesOfflineFallback: "Original Video Sources & Võrguühenduseta Fallback",
    password: "Parool:",
    pending: "ootel",
    phase: "Phase:",
    play: "Esita",
    postComment: "Postitus Kommentaar",
    previewToken: "Preview Token",
    profileTheme: "Profiil Teema",
    publishVideo: "Publish Video",
    quickInitial1VideoTitleUpload: "Quick initial 1 video + pealkiri laadi üles enne Stuudio Stage 7.",
    quickUploadAdmin: "Quick Laadi üles (Admin)",
    readOnlyChronologicalTrailForSign: "Loe-ainult chronological trail jaoks sign-ins, 2FA, sessioon revocations, ja rate limits.",
    realAnalyticsNonDemo: "Real Analüütika (Non-Demo)",
    realChannels: "Real Kanalid",
    realVideos: "Real Videod",
    reject: "Reject",
    rejectedByAdmin: "Lükatud tagasi -lt admin",
    reloadAnalytics: "Laadi uuesti Analüütika",
    reportDismissed: "Teata dismissed.",
    reportsQueue: "Reports Järjekord",
    reviewAppeals: "Review Apellatsioonid",
    reviewerNote: "Reviewer note...",
    role: "Role:",
    routeZonesAnime: "Route (/zones/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Tasuta Video Catalog",
    safeToReRunWithoutDuplicates: "Turvaline juurde re-jookse ilma duplicates. Kustuta demo andmed pärast real videod on uploaded -s Stuudio (Stage 7).",
    saveBanner: "Salvesta Banner",
    saveMission: "Salvesta Missioon",
    searchActionUidUsernameOrSummary: "Otsing action, UID, kasutajanimi, või kokkuvõte...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Sündmus Nimi (e.g. Talv Reef Gala)...",
    seasonalEventSaved: "Seasonal sündmus salvestatud!",
    security: "Turvalisus",
    securityAuditLogImmutable: "Turvalisus Audit Log (Immutable)",
    selectAVideoAndEnterA: "Vali video ja sisene pealkiri esimene.",
    sender: "Sender:",
    shareVideo: "Jaga Video",
    shopItemDeleted: "Pood item kustutatud.",
    shortEventDescription: "Lühike sündmus kirjeldus...",
    shortSubtitle: "Lühike subtiiter...",
    shortVideoSummary: "Lühike video kokkuvõte...",
    showingUserFeedbackSubmittedFromSettings: "Showing kasutaja tagasiside submitted -st Seaded (S12-04) ja Abikeskus.",
    stickerPack: "Kleebis Pack",
    subCategory: "Sub-Kategooria",
    switchAccount: "Lülitu Konto",
    tagsCommaSeparated: "Tags (comma separated)",
    target: "Target",
    targetAccountBanned: "Target konto keelatud.",
    targetDeletedTakenDown: "Target kustutatud/taken alla.",
    testAccount: "Testi konto:",
    thisPageIsOnlyAvailableFor: "See page on ainult saadaval jaoks ",
    thumbnailOptional: "Pisipilt (Valikuline)",
    toContinue: "juurde jätka:",
    toUpdateToTheLatestSeekable: "juurde uuendus juurde viimased seekable vorming.",
    total: "total",
    type: "Tüüp",
    typeDeleteDemoToConfirm: "Tüüp Kustuta DEMO juurde kinnita.",
    unban: "Unban",
    until: "until",
    uploadVideo: "Laadi üles Video",
    userModeration: "Kasutaja Modereerimine",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses official royalty-tasuta HTTPS voogedastus sources (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) koos automatic fallback juurde kohalik klipid kui võrguühenduseta.",
    videoApproved: "Video heaks kiidetud.",
    videoDeleted: "Video kustutatud.",
    videoFileMp4Webm: "Video Fail (MP4/WebM) *",
    videoHidden: "Video peidetud.",
    videoMoodOptional: "Video Mood (Valikuline)",
    videoTitle: "Video Pealkiri *",
    videosShorts: "Videod & Lühivideod",
    videosList: "Videod Loend",
    views: "Vaatamised",
    virtualCoinShop: "Virtual Münt Pood",
    warn: "Warn",
    warningSentToUser: "Hoiatus sent juurde kasutaja.",
    warnings: "Warnings:",
    watchMinutes: "Vaata Minutit",
    watchVideos: "Vaata Videod",
    weekly: "Iganädalane",
    zone: "Zone",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "A/B experiments require 2 juurde 3 variants.",
    buttonsButtonRippleEffect: "Nupud (Nupp & Ripple Effect):",
    closeDrawer: "Sulge drawer",
    closeDrawer_2: "Sulge Drawer",
    closeReactionDuet: "Sulge Reaktsioon Duet",
    closeVoting: "Sulge Voting",
    dangerButtonClicked: "Oht nupp clicked!",
    ghostButtonClicked: "Ghost nupp clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Kohalik konto kinnitamine e-post. Kasuta token või nupp allpool juurde jätka.",
    maximum2TitleVariants: "Maximum 2 pealkiri variants.",
    maximum3ThumbnailVariants: "Maximum 3 pisipilt variants.",
    openAdminPanel: "Ava Admin Panel",
    openAnyVideoAndTapThe: "Ava ükskõik milline video ja puudutus Study nupp allpool mängija juurde capture words -st subtiitrid.",
    openAnyVideoPlayerToCreate: "Ava ükskõik milline video mängija juurde loo Markdown timestamp notes või värv bookmarks -l seek bar.",
    openSlideDrawerDemo: "Ava Slide Drawer Demo",
    openVoting: "Ava Voting",
    outlineButtonClicked: "Outline nupp clicked!",
    primaryButtonClicked: "Primary nupp clicked!",
    secondaryButtonClicked: "Secondary nupp clicked!",
    toggle: "Lülita",
    toggleAllIcons: "Lülita Kõik Ikoonid",
    uploadedSintel1080pBlenderOpenMovie: "Uploaded: Sintel 1080p Blender Ava Film Review!",
  },
  routes: {
    applicationError: "Rakendus Viga",
    failedToLoadAdminPanel: "Ebaõnnestus juurde Laadi Admin Panel",
    failedToLoadChannel: "Ebaõnnestus juurde Laadi Kanal",
    failedToLoadCircleDetails: "Ebaõnnestus juurde Laadi Ring Üksikasjad",
    failedToLoadClipDetails: "Ebaõnnestus juurde Laadi Klipp Üksikasjad",
    failedToLoadClips: "Ebaõnnestus juurde Laadi Klipid",
    failedToLoadCommunityCircles: "Ebaõnnestus juurde Laadi Kogukond Circles",
    failedToLoadCommunityGuidelines: "Ebaõnnestus juurde Laadi Kogukond Juhised",
    failedToLoadContributionsHub: "Ebaõnnestus juurde Laadi Contributions Hub",
    failedToLoadConversation: "Ebaõnnestus juurde Laadi Conversation",
    failedToLoadDataInspector: "Ebaõnnestus juurde Laadi Andmed Inspector",
    failedToLoadDevMailbox: "Ebaõnnestus juurde Laadi Dev Mailbox",
    failedToLoadDigitalWellbeing: "Ebaõnnestus juurde Laadi Digital Wellbeing",
    failedToLoadDownloads: "Ebaõnnestus juurde Laadi Allalaadimised",
    failedToLoadEmbedPlayer: "Ebaõnnestus juurde Laadi Embed Mängija",
    failedToLoadFollowing: "Ebaõnnestus juurde Laadi Jälgitavad",
    failedToLoadHelpCenter: "Ebaõnnestus juurde Laadi Abikeskus",
    failedToLoadHelpTopic: "Ebaõnnestus juurde Laadi Abi Topic",
    failedToLoadHistory: "Ebaõnnestus juurde Laadi Ajalugu",
    failedToLoadHome: "Ebaõnnestus juurde Laadi Kodu",
    failedToLoadKuroReward: "Ebaõnnestus juurde Laadi Kuro Preemia",
    failedToLoadKuroShop: "Ebaõnnestus juurde Laadi Kuro Pood",
    failedToLoadKurotubeStudio: "Ebaõnnestus juurde Laadi KuroTube Stuudio",
    failedToLoadKurowrapped: "Ebaõnnestus juurde Laadi KuroWrapped",
    failedToLoadLikedVideos: "Ebaõnnestus juurde Laadi Meeldinud videod",
    failedToLoadMessages: "Ebaõnnestus juurde Laadi Sõnumid",
    failedToLoadMyNotes: "Ebaõnnestus juurde Laadi Minu Notes",
    failedToLoadNotifications: "Ebaõnnestus juurde Laadi Teavitused",
    failedToLoadOnThisDay: "Ebaõnnestus juurde Laadi -l See Päev Memories",
    failedToLoadPasswordRecovery: "Ebaõnnestus juurde Laadi Parool Recovery",
    failedToLoadPasswordReset: "Ebaõnnestus juurde Laadi Parool Lähtesta",
    failedToLoadPlaylists: "Ebaõnnestus juurde Laadi Esitusloendid",
    failedToLoadPrivacyPolicy: "Ebaõnnestus juurde Laadi Privaatsus Poliitika",
    failedToLoadPrivateVault: "Ebaõnnestus juurde Laadi Privaatne Vault",
    failedToLoadProfile: "Ebaõnnestus juurde Laadi Profiil",
    failedToLoadRegistrationPage: "Ebaõnnestus juurde Laadi Registration Page",
    failedToLoadReleaseSchedule: "Ebaõnnestus juurde Laadi Väljalase Ajakava",
    failedToLoadSearchResults: "Ebaõnnestus juurde Laadi Otsing Tulemused",
    failedToLoadSeriesDetails: "Ebaõnnestus juurde Laadi Sari Üksikasjad",
    failedToLoadSeriesHub: "Ebaõnnestus juurde Laadi Sari Hub",
    failedToLoadSettings: "Ebaõnnestus juurde Laadi Seaded",
    failedToLoadShorts: "Ebaõnnestus juurde Laadi Lühivideod",
    failedToLoadSignInPage: "Ebaõnnestus juurde Laadi Logi sisse Page",
    failedToLoadSplitView: "Ebaõnnestus juurde Laadi Split Vaade",
    failedToLoadStudyMode: "Ebaõnnestus juurde Laadi Study Mode",
    failedToLoadStyleGuide: "Ebaõnnestus juurde Laadi Style Juhend",
    failedToLoadTermsOfService: "Ebaõnnestus juurde Laadi Tingimused Teenus",
    failedToLoadTopic: "Ebaõnnestus juurde Laadi Topic",
    failedToLoadVideoPlayer: "Ebaõnnestus juurde Laadi Video Mängija",
    failedToLoadVirtualCoinAccount: "Ebaõnnestus juurde Laadi Virtual Münt Konto",
    failedToLoadWatchLater: "Ebaõnnestus juurde Laadi Vaata hiljem",
    failedToLoadZones: "Ebaõnnestus juurde Laadi Zones",
    pageNotFound: "Lehte ei leitud",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak Shield)",
    streakFreezeActive: " (Streak Freeze aktiivne!)",
    buy: "+ Osta",
    buyMore: "+ Osta Rohkem",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Avatar Kaader",
    msg_1DayMissed1StreakFreeze: "1 päev missed — 1 Streak Freeze saab auto-protect sinu streak täna.",
    accountIsInactiveOrRestricted: "Konto on inactive või piiratud.",
    activeBoostsNone: "Aktiivne boosts: Pole",
    activity: "Tegevus",
    allLevels: "Kõik Levels",
    alreadyCheckedInToday: "Juba checked -s täna.",
    angry: "Angry",
    autoArmed: "Auto-Armed",
    avatarPreview: "Avatar Preview",
    awesome: "Awesome!",
    badgeUnlocked: "Märk UNLOCKED!",
    best: "Parim",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Kaader",
    buy_2: "Osta",
    buyNow: "Osta Nüüd",
    cancelChangeMethod: "Tühista & Muutus Method",
    categorySpotlight: "Kategooria Spotlight",
    checkStatusSimulatePaymentSuccess: "Kontrolli Status / Simulate Makse Edu",
    checkInFailed: "Kontrolli--s ebaõnnestus",
    checkedInToday: "Checked -s Täna",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Sulge märk üksikasjad",
    closeCelebration: "Sulge celebration",
    closeDialog: "Sulge dialog",
    closePreview: "Sulge preview",
    coinsDayCap: "Mündid/Päev Cap",
    common: "Common",
    completeTargetToUnlock: "Valmis Target juurde Ava lukk",
    copied: "Copied!",
    current: "Praegune",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Igapäevane Kontrolli--s",
    dailyCoinCap: "Igapäevane Münt Cap",
    date: "Kuupäev",
    detail: "Detail",
    downloadQr: "Laadi alla QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Nüüd",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic uuendatud!",
    excited: "Excited",
    failedToClaimMission: "Ebaõnnestus juurde claim missioon",
    failedToEquipItem: "Ebaõnnestus juurde equip item",
    failedToUpdateProfileShowcase: "Ebaõnnestus juurde uuendus profiil showcase",
    failedToUseItem: "Ebaõnnestus juurde kasuta item",
    filterMonth: "Filter kuu",
    fireShot: "Fire Shot",
    frame: "Kaader",
    framePreview: "Kaader Preview",
    happy: "Õnnelik",
    instantQrisAllEWallets: "Instant QRIS (Kõik E-Wallets)",
    insufficientVirtualCoinsBalance: "Insufficient Virtual Mündid saldo.",
    itemIsNotAvailableInThe: "Item on mitte saadaval -s pood.",
    itemNotOwnedInInventory: "Item mitte owned -s inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro Maskott",
    kuroRewardNavigation: "Kuro Preemia Navigeerimine",
    kuroShop: "Kuro Pood",
    kuroShopCategories: "Kuro Pood Kategooriad",
    kuroShopCategoryCarousel: "Kuro Pood Kategooria Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Puudutus Kuro juurde vestlus!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Entry Üksikasjad",
    legendary: "Legendary",
    levelUp: "Tase Üles!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limited",
    limitedEvent: "LIMITED Sündmus",
    list: "Loend",
    locked: "Lukustatud",
    love: "Armastus",
    maxLevel: "Max Tase",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missed 2+ päeva — kontrolli--s restarts -st Päev 1.",
    missionNotFound: "Missioon mitte leitud.",
    missionProgressHasNotReachedThe: "Missioon progress on mitte reached target veel.",
    missionRewardHasAlreadyBeenClaimed: "Missioon preemia on juba been claimed jaoks see period.",
    mood: "Mood",
    needCoins: "Vaja Mündid",
    newPerksUnlocked: "Uus Perks Unlocked:",
    nextItem: "Järgmine item",
    noActiveMissions: "Ei Aktiivne Missioonid",
    noBadgesInThisCategory: "Ei Märgid -s See Kategooria",
    noMatchingOutfitsOrItemsFound: "Ei matching outfits või items leitud.",
    noPublicCatalogVideosFoundYet: "Ei avalik catalog videod leitud veel.",
    noUnlockedBadgesYet: "Ei Unlocked Märgid Veel",
    notOwned0x: "Mitte owned (0x)",
    on: "-l",
    onlyAdminsCanDeleteCatalogItems: "Ainult Admins saab kustuta catalog items.",
    onlyAdminsCanManageSeasonalEvents: "Ainult Admins saab halda seasonal sündmused.",
    onlyAdminsCanModifyMissions: "Ainult Admins saab modify missioonid.",
    onlyAdminsCanModifyShopItems: "Ainult Admins saab modify pood items.",
    openKuroBuddy: "Ava Kuro Buddy",
    outOfStockPurchaseOneFirst: "Välja stock. Purchase üks esimene -s Kuro Pood.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Vajuta \"Fire Shot\" juurde preview otse flying danmaku",
    previewOnProfileCardBackdrop: "Preview -l profiil kaart backdrop",
    previousItem: "Eelmine item",
    progress: "Progress",
    purchaseFailed: "Purchase ebaõnnestus",
    rare: "Rare",
    readyToday: "Valmis Täna",
    recommend: "Recommend",
    removeFromShowcase: "Eemalda -st Showcase",
    rest: "Rest",
    rewardsOutfits: "Preemiad & Outfits",
    sad: "Kurb",
    scared: "Scared",
    searchLedger: "Otsing ledger...",
    searchOutfitsFramesDanmakuStickers: "Otsing outfits, frames, danmaku, kleebised...",
    selectKuroMood: "Vali Kuro Mood:",
    serverVerified: "Server Kinnitatud",
    shopItemNotFound: "Pood item mitte leitud.",
    showAll: "Näita Kõik",
    showAllBadges: "Näita Kõik Märgid",
    signInIsRequired: "Logi sisse on kohustuslik.",
    signInToEarnLevel06: "Logi sisse juurde earn Tase 0–6 EXP, Igapäevane Kontrolli--s streaks, missioonid, ja 34 illustrated märgid.",
    signInToEquipItems: "Logi sisse juurde equip items.",
    signInToPreviewAndUnlock: "Logi sisse juurde preview ja ava lukk Kuro outfits, avatar frames, profiil themes, ja utility items koos Virtual Mündid.",
    signInToTrackYourVirtual: "Logi sisse juurde lugu sinu Virtual Münt & EXP saldo.",
    signInWithAnActiveAccount: "Logi sisse koos aktiivne konto juurde claim missioonid.",
    signInWithAnActiveAccount_2: "Logi sisse koos aktiivne konto juurde perform igapäevane kontrolli--s.",
    signInWithAnActiveAccount_3: "Logi sisse koos aktiivne konto juurde pood.",
    signInWithAnActiveAccount_4: "Logi sisse koos aktiivne konto juurde kasuta utility items.",
    sort: "Sort:",
    statusUnlocked: "Status: Unlocked!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal works automatically juurde protect sinu streak kui sina miss 1 päev.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Supported -lt Kõik E-Wallets & Mobiil Banking",
    table: "Laud",
    tapKuroToSeeReactions: "Puudutus Kuro juurde näe reaktsioonid!",
    tapKuro: "Puudutus Kuro!",
    tapLevel: "Puudutus tase",
    tapTakoOrPickAnExpression: "Puudutus Tako või pick expression allpool!",
    theme: "Teema",
    thisSeasonalEditionItemIsNo: "See seasonal edition item on ei longer aktiivne.",
    tickle: "Tickle",
    timestamp: "Timestamp",
    toggleKuroBuddyPanel: "Lülita Kuro Buddy panel",
    totalPayment: "Total Makse",
    tryText: "Proovi",
    trySelectingAnotherMissionFilter: "Proovi selecting teine missioon filter.",
    unlockThisBadgeFirstToShowcase: "Ava lukk see märk esimene juurde showcase see.",
    unlocked: "Unlocked",
    upcoming: "Upcoming",
    use: "Kasuta",
    utilityItemNotFound: "Utility item mitte leitud.",
    validFor: "Kehtiv jaoks:",
    verifiedLedgerEntries: "kinnitatud ledger entries",
    verifyingBankIndonesiaQris: "Verifying Pank Indonesia QRIS...",
    viewEventMissions: "Vaade Sündmus Missioonid",
    virtualCoins: "Virtual Mündid",
    watchVideosPostCommentsOrCheck: "Vaata videod, postitus kommentaarid, või kontrolli -s igapäevane juurde ava lukk sinu esimene märgid.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro on taking 5-minut nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Sina juba own see cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Kohalik)",
    accountCreatedPleasePersonalizeYourProfile: "Konto loodud! Palun personalize sinu profiil.",
    accountEmailAddress: "Konto E-post Aadress",
    accountNotFoundToComplete2fa: "Konto mitte leitud juurde valmis 2FA kinnitamine.",
    addAnotherAccount: "Lisa Teine Konto",
    alreadyHaveAnAccount: "Juba on konto?",
    anErrorOccurredWhileProcessingThe: " viga occurred samal ajal kui töötlemine taotlus.",
    and: "ja",
    animeFanContentCreatorOnKurotube: "Anime fan & sisu looja -l KuroTube!",
    appTheme: "Rakendus Teema",
    appearanceLanguage: "Välimus & Keel",
    available: "Saadaval",
    backToSignIn: "Tagasi juurde Logi sisse",
    becauseKurotubeRunsOnALocal: "Sest KuroTube runs -l kohalik Stage 2 backend, simulated e-post on been sent juurde ",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Choose Google konto",
    chooseAnActiveKurotubeAccount: "Choose aktiivne KuroTube konto",
    chooseYourProfileAvatar: "Choose Sinu Profiil Avatar",
    chooseYourVisualThemeAndApp: "Choose sinu visual teema ja rakendus keel",
    closeAccountSwitcher: "Sulge konto switcher",
    closeSignIn: "Sulge logi sisse",
    confirmNewPassword: "Kinnita Uus Parool",
    connecting: "Connecting...",
    continue: "Jätka",
    continueThisAction: "jätka see action",
    continueToKurotubeWithOneTap: "Jätka juurde KuroTube koos üks puudutus:",
    continueWatchingAsGuest: "Jätka Vaatamine as Külaline",
    continueWithThisEmail: "Jätka koos see e-post",
    createAStrongNewPasswordFor: "Loo strong uus parool jaoks sinu KuroTube konto",
    createKurotubeAccount: "Loo KuroTube Konto",
    createNewAccount: "Loo Uus Konto",
    creatingAccount: "Creating konto...",
    currentPasswordIsIncorrect: "Praegune parool on vale",
    darkTheme: "Tume Teema",
    dateOfBirthMin13Years: "Kuupäev Birth (Min. 13 years vana)",
    demoAccountsAreForInteractionSimulation: "Demo kontod on jaoks interaction simulation ainult ja ei saa olema kasutatud juurde logi sisse.",
    demoAccountsCannotBeUsedTo: "Demo kontod ei saa olema kasutatud juurde logi sisse.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Kuva Nimi",
    emailAddress: "E-post Aadress",
    emailOrUsername: "E-post või kasutajanimi",
    emailOrUsernameNotFound: "E-post või kasutajanimi mitte leitud",
    enterOneOfYourUnusedSingle: "Sisene üks sinu unused single-kasuta recovery codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Sisene 6-digit kood -st sinu authenticator rakendus.",
    enterYourEmailOrUsername: "Sisene sinu e-post või kasutajanimi...",
    enterYourPassword: "Sisene sinu parool...",
    enterYourRegisteredEmailToReceive: "Sisene sinu registered e-post juurde receive recovery link",
    exampleSakuraHaruka: "Example: Sakura Haruka",
    failedToResetPassword: "Ebaõnnestus juurde lähtesta parool",
    failedToSwitchAccount: "Ebaõnnestus juurde lülitu konto",
    failedToSwitchProfile: "Ebaõnnestus juurde lülitu profiil",
    fair: "Fair",
    finishEnterHome: "Lõpeta & Sisene Kodu",
    forgotPassword: "Forgot parool?",
    forgotPassword_2: "Forgot Parool?",
    googleSignInFailedPleaseTry: "Google sign--s ebaõnnestus. Palun proovi uuesti.",
    hidePassword: "Peida parool",
    iAgreeToKurotube: "Mina agree juurde KuroTube",
    invalidAuthenticatorCode: "Kehtetu authenticator kood.",
    invalidEmailAddressFormat: "Kehtetu e-post aadress vorming",
    invalidOrAlreadyUsedRecoveryCode: "Kehtetu või juba kasutatud recovery kood.",
    joinTheLargestCommunityOfAnime: "Join largest kogukond anime loojad ja vaatajad",
    kidsProfile: "Kids Profiil",
    kurotubeUsersMustBeAtLeast: "KuroTube kasutajad peab olema juures vähemalt 13 years vana.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube saab tailor video recommendations -l sinu kodu feed",
    lightTheme: "Hele Teema",
    minimum8Characters: "Minimum 8 characters...",
    mustBeSignedIn: "Peab olema signed -s",
    mustBeSignedInToChange: "Peab olema signed -s juurde muutus parool",
    mustBeSignedInToUpdate: "Peab olema signed -s juurde uuendus profiil",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Uus Parool",
    newPasswordMustBeAtLeast: "Uus parool peab olema juures vähemalt 8 characters",
    newToKurotubeCommunity: "Uus juurde KuroTube Kogukond?",
    noSavedAccountsYetSignIn: "Ei salvestatud kontod veel. Logi sisse juurde lisa konto.",
    openDevMailbox: "Ava Dev Mailbox",
    or: "Või",
    password: "Parool",
    passwordConfirmationDoesNotMatch: "Parool confirmation teeb mitte match",
    passwordMustBeAtLeast8: "Parool peab olema juures vähemalt 8 characters",
    passwordResetLinkSentToDev: "Parool lähtesta link sent juurde /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Parool lähtesta token on kehtetu või expired.",
    passwordStrength: "Parool strength:",
    passwordUpdatedPleaseSignIn: "Parool uuendatud! Palun logi sisse.",
    pickAFavoritePresetCharacterOr: "Pick lemmik preset character või laadi üles sinu own foto",
    pleaseEnterAValidEmailAddress: "Palun sisene kehtiv e-post aadress",
    pleaseEnterYourDateOfBirth: "Palun sisene sinu kuupäev birth (Vanus Poliitika)",
    pleaseEnterYourDisplayName: "Palun sisene sinu kuva nimi",
    pleaseEnterYourKurotubeAccountDetails: "Palun sisene sinu KuroTube konto üksikasjad.",
    pleaseEnterYourKurotubeEmailOr: "Palun sisene sinu KuroTube e-post või kasutajanimi",
    pleaseEnterYourPassword: "Palun sisene sinu parool",
    primaryLanguage: "Primary Keel",
    profileNotFound: "Profiil mitte leitud",
    quickSignInAsNakamaGoogle: "Quick Logi sisse as Nakama Google",
    recovery: "Recovery",
    recoveryLinkSent: "Recovery Link Sent!",
    registrationFailedPleaseTryAgain: "Registration ebaõnnestus. Palun proovi uuesti.",
    rememberMe: "Remember me",
    repeatNewPassword: "Repeat uus parool...",
    resetPassword: "Lähtesta Parool",
    resetTokenNotFoundPleaseCheck: "Lähtesta token mitte leitud. Palun kontrolli sinu link again.",
    savedAccounts: "Salvestatud Kontod",
    selectedAccountWasNotFound: "Selected konto oli mitte leitud",
    showPassword: "Näita parool",
    signIn: "Logi sisse",
    signInFailedPleaseVerifyYour: "Logi sisse ebaõnnestus. Palun kinnita sinu credentials.",
    signInHere: "Logi sisse siin",
    signInToKurotube: "Logi sisse juurde KuroTube",
    signInWithGoogle: "Logi sisse koos Google",
    signInWithYourKurotubeAccount: "Logi sisse koos sinu KuroTube konto juurde interact, salvesta vaata ajalugu, ja tugi sinu lemmik loojad!",
    signOutOfAllAccounts: "Logi välja Kõik Kontod",
    signUp: "Sign Üles",
    signUpNow: "Sign Üles Nüüd",
    signedOutOfAllAccounts: "Signed välja kõik kontod",
    signingIn: "Signing -s...",
    strong: "Strong",
    switchAccountProfile: "Lülitu Konto & Profiil",
    termsOfServiceV10: "Tingimused Teenus v1.0",
    twoStepVerification: "Kaks-Step Kinnitamine",
    twoStepVerification2faIsRequired: "Kaks-step kinnitamine (2FA) on kohustuslik jaoks see konto.",
    uniqueUsername: "Unique Kasutajanimi",
    updating: "Updating...",
    uploadCustomPhoto: "Laadi üles Kohandatud Foto",
    userNotFound: "Kasutaja mitte leitud",
    usernameIsInvalidOrAlreadyTaken: "Kasutajanimi on kehtetu või juba taken",
    verificationFailedPleaseCheckYourCode: "Kinnitamine ebaõnnestus. Palun kontrolli sinu kood.",
    verificationToken: "Kinnitamine Token",
    verificationTokenIsInvalidOrExpired: "Kinnitamine token on kehtetu või expired.",
    verifySignIn: "Kinnita & Logi sisse",
    verifyUsingYourRegisteredWebauthnPasskey: "Kinnita kasutades sinu registered WebAuthn passkey või seade biometrics.",
    verifyWithPasskey: "Kinnita koos Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Väga Strong (Secure)",
    veryWeak: "Väga Weak",
    welcomeToKurotube: "Tere tulemast juurde KuroTube!",
    whatAreYourInterests: "Mis On Sinu Interests?",
    youMustAgreeToTheKurotube: "Sina peab agree juurde KuroTube Tingimused Teenus.",
    yourEmailHasBeenVerifiedPlease: "Sinu e-post on been kinnitatud! Palun logi sisse.",
  },
  analytics: {
    activeDays: "aktiivne päeva",
    activityIndex0100: "Tegevus Index (0–100)",
    additionalCountriesBreakdown: "Additional Countries Breakdown",
    audienceAnalyticsCards: "Publik analüütika cards",
    backToYourAudience: "Tagasi juurde Sinu Publik",
    clipsCreated: "Klipid loodud",
    completeBreakdown: "Valmis Breakdown",
    downloadPngCard: "Laadi alla PNG Kaart",
    failedToRenderKurowrappedCard: "Ebaõnnestus juurde render KuroWrapped kaart.",
    favoriteChannels: "Lemmik Kanalid",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kaart on valmis juurde jaga!",
    latestCreation: "Viimased Creation",
    latestRelease: "Viimased Väljalase",
    nextAudienceCard: "Järgmine publik kaart",
    notesSaved: "Notes salvestatud",
    onThisDayMemories: "-l See Päev Memories",
    openFullBreakdown: "Ava full breakdown",
    peak: "Peak",
    previousAudienceCard: "Eelmine publik kaart",
    recentActivity: "Hiljutised Tegevus",
    selectKurowrappedYear: "Vali KuroWrapped aasta",
    selected: "Selected",
    sessionDurationDistribution: "Sessioon Kestus Distribution",
    shareCard: "Jaga Kaart",
    shares: "Shares",
    swipeTapAnyCardForFull: "Swipe & puudutus ükskõik milline kaart jaoks full üksikasjad",
    topVideosLiveStreams: "Parimad Videod & Otse Streams",
    topZones: "Parimad Zones",
    totalFollowers: "Total Jälgijad",
    videosDays: "Videod & Päeva",
    viewCategoryDetails: "Vaade kategooria üksikasjad",
    viewWatchesClipsAchievementsFromThis: "Vaade watches, klipid & achievements -st see päev -s past years",
    watchTime: "Vaata aeg",
    watchTime_2: "Vaata Aeg",
    weeklyActivityDistribution: "Iganädalane Tegevus Distribution",
    window: "Aken",
    yourAudience: "Sinu Publik",
  },
  search: {
    allDurations: "Kõik Durations",
    allQualities: "Kõik Qualities",
    allTypes: "Kõik Types",
    anytime: "Anytime",
    channels: "Kanalid",
    communityCircles: "Kogukond Circles",
    contentChannels: "Sisu & Kanalid",
    duration: "Kestus",
    episode: "Episood",
    exploreSearchContent: "Explore & Otsing Sisu",
    followers: "jälgijad",
    hasSubtitlesVtt: "On Subtiitrid (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Inside Video (Subtiitrid)",
    long10Min: "Long (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "liikmed",
    mostPopular: "Enim Populaarsed",
    mostRelevant: "Enim Relevant",
    multiAudioDubbed: "Multi-Heli / Dubbed",
    newest: "Newest",
    noMatchingResults: "Ei Matching Tulemused",
    quality: "Kvaliteet",
    resetFilters: "Lähtesta Filtrid",
    season: "Season",
    seasons: "Seasons",
    seriesSeasons: "Sari & Seasons",
    short1Min: "Lühike (< 1 min)",
    showAllContent: "Näita Kõik Sisu",
    sortResults: "Sort tulemused",
    thisMonth: "See Kuu",
    thisWeek: "See Nädal",
    thisYear: "See Aasta",
    tryDifferentKeywordsOrAdjustDuration: "Proovi erinev keywords või adjust kestus, kvaliteet, ja laadi üles kuupäev filtrid.",
    typeWordsOrDialogueSpokenInside: "Tüüp words või dialogue spoken inside videod -s otsinguriba kohal juurde hüppa straight juurde see moment.",
    uploadDate: "Laadi üles Kuupäev",
    videoMood: "Video Mood",
    videos: "Videod",
    visitChannel: "Visit Kanal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktiivne sessions, 2FA & privaatsus",
    allTopics: "Kõik Topics",
    backToHelpCenter: "Tagasi juurde Abikeskus",
    clickToUploadScreenshot: "Klõps juurde laadi üles screenshot",
    closeTopicExplorer: "Sulge Topic Explorer",
    configurePipCaptionsDanmaku: "Seadista PiP, subtiitrid & danmaku",
    contactUs: "Contact Us",
    describeYourIssueInDetailIncluding: "Describe sinu probleem -s detail, including kui see occurred või ükskõik milline viga sõnumid...",
    didThisOfficialGuideHelpResolve: "Tegi see official juhend abi resolve sinu probleem?",
    documentTableOfContents: "Dokument laud contents",
    expandAllSteps: "Expand Kõik Sammud",
    failedToSendSupportMessage: "Ebaõnnestus juurde saada tugi sõnum.",
    findGuidesFor60fpsPlaybackDanmaku: "Leia juhendid jaoks 60FPS taasesitus, danmaku, subtiitrid, konto seaded, ja võrguühenduseta salvestusruum.",
    guideCategories: "Juhend Kategooriad",
    guideStepsCopiedToClipboard: "Juhend sammud copied juurde clipboard.",
    guideSummary: "Juhend Kokkuvõte",
    guidelines: "Juhised",
    help: "Abi",
    helpPolicySettings: "Abi & Poliitika Seaded",
    helpCategories: "Abi Kategooriad",
    helpCenter: "Abikeskus",
    helpSettings: "Abi Seaded",
    helpTopicExplorer: "Abi Topic Explorer",
    helpTopicSearchResults: "Abi Topic Otsing Tulemused",
    howCanWeHelp: "Kuidas saab meie abi?",
    issueCategory: "Probleem Kategooria:",
    issueDescription: "Probleem Kirjeldus:",
    kurotubeHelpCenter: "KuroTube Abikeskus",
    kurotubeHelpTopicExplorer: "KuroTube Abi Topic Explorer",
    loadingMoreTopics: "Laadimine rohkem topics...",
    manageCacheResolution: "Halda vahemälu & eraldusvõime",
    maximumScreenshotSizeIs5mb: "Maximum screenshot suurus on 5MB",
    noMatchingTopicsFound: "Ei Matching Topics Leitud",
    notHelpful: "Mitte Helpful",
    of: "",
    officialGuide: "Official Juhend",
    officialNotesKuroteamTips: "Official Notes & KuroMeeskond Tips",
    officialPolicyLegalDocuments: "Official Poliitika & Juriidiline Dokumendid",
    offlineDownloads: "Võrguühenduseta Allalaadimised",
    openHelpTopicExplorer: "Ava Abi Topic Explorer",
    openTopicExplorer: "Ava Topic Explorer",
    playerAudio: "Mängija & Heli",
    pleaseDescribeYourIssueMin8: "Palun describe sinu probleem (min 8 characters)",
    pngJpgUpTo5mb: "PNG, JPG üles juurde 5MB",
    popular: "Populaarsed",
    popularSearches: "Populaarsed searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privaatsus",
    questionsAboutThisPolicyContactKurotube: "Küsimused teave see poliitika? Contact KuroTube Tugi.",
    quickJump: "Quick Hüppa",
    quickSelfService: "Quick Self-Teenus",
    readGuide: "Loe Juhend",
    removeScreenshot: "Eemalda screenshot",
    reportAnIssue: "Teata Probleem",
    screenshotAttachmentOptional: "Screenshot Attachment (Valikuline):",
    screenshotPreview: "Screenshot Preview",
    searchHelpTopics: "Otsing abi topics",
    searchTopicsDanmakuSubtitlesPip: "Otsing topics (danmaku, subtiitrid, PiP)...",
    selectACategoryOrSearchStep: "Vali kategooria või otsing step--lt-step juhendid",
    sendHelpMessage: "Saada Abi Sõnum",
    sendTicketScreenshots: "Saada ticket & screenshots",
    sendingReport: "Sending Teata...",
    show8PopularTopics: "Näita 8 Populaarsed Topics",
    showing: "Showing",
    stepByStepProcedure: "Step--lt-Step Procedure",
    stillNeedHelpSendAnIssue: "Ikka vaja abi? Saada probleem teata juurde official KuroTube tugi meeskond.",
    supportMessageSavedTheKurotubeSupport: "Tugi sõnum salvestatud! KuroTube tugi & Admin meeskond saab review see.",
    terms: "Tingimused",
    thankYouForYourFeedback: "Thank sina jaoks sinu tagasiside!",
    thankYouForYourFeedbackOur: "Thank sina jaoks sinu tagasiside! Meie meeskond continues improving meie juhendid.",
    theHelpTopicYouAreLooking: " abi topic sina on looking jaoks mai on been uuendatud või moved.",
    topicNotFound: "Topic Mitte Leitud",
    topics: "topics",
    topics_2: "Topics",
    unableToCopyGuideRightNow: "Unable juurde kopeeri juhend right nüüd.",
    viewGuide: "Vaade Juhend",
    yesHelpful: "Jah, Helpful",
  },
  misc: {
    more: "...rohkem",
    clickToTestActiveStateMicro: "(Klõps juurde testi aktiivne state & micro-animatsioon)",
    noManualMeaningAdded: "(Ei manual meaning added)",
    you: "(Sina)",
    importFontsCssActive: "@impordi fonts.css aktiivne",
    msg_1ColorPaletteDesignTokens: "1. Värv Palette & Disain Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Maskott (Chibi Sinine Octopus)",
    msg_4CustomSvgIconSet26: "4. Kohandatud SVG Ikoon Määra (26 Uniform Ikoonid)",
    msg_5ReusableBaseUiComponents: "5. Reusable Base UI Components",
    msg_6DigitCodeDoesNotMatch: "6-digit kood teeb mitte match. Ensure seade clock on accurate ja proovi uuesti.",
    accountIsRestrictedFromCreatingTime: "Konto on piiratud -st creating aeg capsules.",
    addedToPlaylist: "Added juurde esitusloend!",
    additionalDetailsOptional: "Additional Üksikasjad (Valikuline)",
    allAnimeModernColorTokensKurofont: "Kõik anime-modern värv tokens, KuroFont typography, Tako maskott (6 poses), 26 uniform SVG ikoonid koos micro-animations, ja reusable base components jaoks upcoming stages.",
    animation: "Animatsioon",
    animeVideoTitle: "Anime Video Pealkiri",
    appLockPinMustBe4: "Rakendus Lukk PIN peab olema 4 juurde 8 digits.",
    approveSuggestion: "Approve suggestion",
    approved: "Heaks kiidetud",
    approvedSkipSegments: "Heaks kiidetud Jäta vahele Segments",
    audioSyncCalibration: "Heli Sünkrooni Calibration",
    audioVolumeLevel: "Heli Helitugevus Tase",
    authenticationIsRequiredForThisAction: "Authentication on kohustuslik jaoks see action.",
    autoCommunity: "Auto Kogukond",
    autoSync: "Auto-sünkrooni",
    autoplayMustBeMutedMuted1: "Autoplay (peab olema muted / muted=1)",
    autoplayNextVideo: "Autoplay Järgmine Video",
    avatarsBadgesChipsVideoCard: "Avatars, Märgid, Chips & Video Kaart:",
    backToFullEpisode: "Tagasi juurde Full Episood",
    blockedUrl: "Blokeeritud URL",
    browserDoesNotSupportDuetRecording: "Brauser Teeb Mitte Tugi Duet Salvestamine",
    canvas2dContextIsUnavailable: "Canvas 2D context on pole saadaval",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream on mitte supported -s see WebView",
    cardRescheduledForTomorrow1Day: "Kaart rescheduled jaoks homme (1-päev interval).",
    changesSavedSuccessfully: "Changes salvestatud successfully!",
    chapterOrSkipMarkerLabelIs: "Chapter või jäta vahele marker silt on kohustuslik.",
    chapterTitleEGMainDiscussion: "Chapter pealkiri (e.g., Main Discussion)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Choose.opml /.xml Fail",
    clear: "Tühjenda",
    clearMailbox: "Tühjenda mailbox",
    clipTitleIsRequired: "Klipp pealkiri on kohustuslik.",
    clipsHighlightsAreDisabledByThe: "Klipid & Highlights on keelatud -lt looja -l see video.",
    commentsAreDisabledOnThisVideo: "Kommentaarid on keelatud -l see video.",
    communityChaptersSkipMarkers: "Kogukond Chapters & Jäta vahele Markers",
    communityCircle: "Kogukond Ring",
    communityContribution: "Kogukond Contribution",
    communityHighlights: "Kogukond Highlights",
    communityHighlightsAreTurnedOffBy: "Kogukond Highlights on turned off -lt looja jaoks see video.",
    communityTrack: "Kogukond Lugu",
    compareTwoVideosSideBySide: "Compare kaks videod side -lt side koos valikuline Master Clock synchronization",
    configureIceStunTurn: "Seadista ICE STUN Keera",
    contentCategory: "Sisu Kategooria",
    contentIsLoadedDirectlyFromThe: "Sisu on laaditud directly -st kohalik database. Logi sisse as Admin juurde laadi üles videod või seed demo andmed.",
    continueOpening: "Jätka Opening",
    continuePlayback: "Jätka Taasesitus",
    continueWatchingSeries: "Jätka Vaatamine Sari",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Subtiiter / Heli Dub",
    contributionsAreDisabledForThisVideo: "Contributions on keelatud jaoks see video.",
    controlOriginal: "Kontroll (Original)",
    copyHtmlTags: "Kopeeri HTML Tags",
    copyIframe: "Kopeeri Iframe",
    copyJson: "Kopeeri JSON",
    copyUrlManuallyFromTheField: "Kopeeri URL manually -st field.",
    createFirstClip: "Loo Esimene Klipp",
    createYourFavoriteMomentClipFirst: "Loo sinu lemmik moment klipp esimene so kogukond saab hääl ja build Highlights Reel.",
    creatorCurated: "Looja Curated",
    dataExportedToJson: "Andmed exported juurde JSON",
    databaseResetToDemoData: "Database lähtesta juurde demo andmed",
    decisionPoint: "Decision Point",
    defaultAudio: "Vaikimisi Heli",
    defaultEmbedAudioTrack: "Vaikimisi embed heli lugu",
    defaultEmbedSubtitle: "Vaikimisi embed subtiiter",
    defaultMicrophone: "Vaikimisi Mikrofon",
    describeTheContextOrTimestampOf: "Describe context või timestamp probleem...",
    describeThisEpisodeOrSongLyrics: "Describe see episood või laul sõnad...",
    destinationDomain: "Destination Domain",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Keela Highlights Tab",
    documentId: "Dokument ID",
    documents: "Dokumendid",
    downloadQrSvg: "Laadi alla QR SVG",
    dueDate: "Due Kuupäev",
    dueNow: "Due Nüüd",
    duplicate: "Duplicate",
    editPlaylist: "Muuda esitusloend",
    editVocabulary: "Muuda vocabulary",
    embedDisabledRestricted: "Embed Keelatud / Piiratud",
    embedUrl: "Embed URL",
    enableDefaultSubtitles: "Luba Vaikimisi Subtiitrid",
    endSec: "Lõpp (sec)",
    enterAValidPinToDisable: "Sisene kehtiv PIN juurde keela Rakendus Lukk.",
    exampleCyberSakuraEpisode01: "Example: Cyber Sakura Episood 01...",
    exampleEnglishFansub: "Example: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment seadistus salvestatud ja started.",
    exploreRecommended: "Explore Soovitatud",
    exported: "Exported:",
    feedIsUnavailable: "Feed on pole saadaval.",
    feedUrl: "Feed URL",
    followYourFavoriteCreatorsSoTheir: "Jälgi sinu lemmik loojad so nende viimased üleslaadimised appear -s Jälgitavad tab.",
    formInputsTextControls: "Form Inputs & Tekst Controls:",
    from: "-st:",
    gearClicked: "Gear clicked",
    goHome: "Mine Kodu",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover jaoks Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Server Seadistus (Avalik STUN & Valikuline Keera)",
    iframeHtmlCode: "Iframe HTML Kood",
    importOpml20SubscriptionsWith: "Impordi OPML 2.0 Tellimused (Koos Preview)",
    indexeddbIsNotSupportedInThis: "IndexedDB on mitte supported -s see environment",
    infoNotificationDisplayed: "Teave teavitus displayed!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive sündmused peab on vahel 2 ja 4 choices.",
    internetConnectionRestored: "Internet ühendus restored!",
    invalidChoice: "Kehtetu choice.",
    invalidClipTimeRange: "Kehtetu klipp aeg range.",
    invalidDateTimeFormatUseYyyy: "Kehtetu kuupäev/aeg vorming. Kasuta YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Kehtetu sündmus timestamp.",
    invalidIanaTimezone: "Kehtetu IANA ajavöönd.",
    invalidMoodSelection: "Kehtetu mood selection.",
    invalidOpmlFileOrBlockedBy: "Kehtetu OPML fail või blokeeritud -lt turvalisus kontrolli.",
    invalidSettingsValue: "Kehtetu seaded väärtus.",
    invalidUrlFormat: "Kehtetu URL vorming",
    jsonCopied: "JSON copied",
    kurotubeFeaturedHighlights: "KuroTube Esiletõstetud Highlights",
    kurotubeFeedRefreshed: "KuroTube feed refreshed!",
    kurotubeMyNotesBookmarks: "KuroTube Minu Notes & Bookmarks",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube needs kaamera ja mikrofon luba juurde record sinu reaktsioon alongside original video. kaamera saab mitte record automatically until sina vajuta Record.",
    kurotubeShareLink: "KuroTube jaga link",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Original 60FPS Anime Video Voogedastus",
    learning: "Learning",
    leave: "Lahku",
    leftPanel: "Left Panel",
    less: "vähem",
    lightMode: "Hele Mode",
    likedYourCommentHyperbubbleAnalogSynth: "Meeldinud sinu kommentaar: \"Hyperbubble analog synth sounds amazing\"",
    link: "Link:",
    localDbRoleSimulationJsonExport: "Kohalik DB, role simulation & JSON ekspordi",
    localVerificationOrPasswordResetEmails: "Kohalik kinnitamine või parool lähtesta emails saab appear siin.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker applied directly juurde video!",
    markerApprovedMergedIntoVideo: "Marker heaks kiidetud & merged sisse video!",
    masterClockSynced: "Master Clock: Synced",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder on pole saadaval -s see brauser",
    mentionedYouInACommentTakokuro: "Mentioned sina -s kommentaar: \"@takokuro kontrolli välja see uus 4K 50fps fractal!\"",
    micMuted: "Mic Muted",
    microphonePermissionDeniedEnableRecordAudio: "Mikrofon luba keelatud. Luba RECORD_Heli -s Android/brauser seaded.",
    millisecondSyncCalibration: "Millisecond sünkrooni calibration",
    moveHighlightDown: "Liigu highlight alla",
    moveHighlightUp: "Liigu highlight üles",
    myNotesBookmarks: "Minu Notes & Bookmarks",
    newPlaylistName: "Uus esitusloend nimi...",
    nextEp: "Järgmine Ep",
    nextSlide: "Järgmine slide",
    noDefaultSubtitle: "Ei Vaikimisi Subtiiter",
    noMatchingVocabularyFound: "Ei matching vocabulary leitud.",
    noVideoSegmentsToStitch: "Ei video segments juurde stitch",
    noVideosInThisCategory: "Ei Videod -s See Kategooria",
    notAuthorizedToApplyWinner: "Mitte authorized juurde rakenda winner.",
    notAuthorizedToModifyThisExperiment: "Mitte authorized juurde modify see experiment.",
    notAuthorizedToRollBackExperiment: "Mitte authorized juurde roll tagasi experiment.",
    notesExportedToJsonJson: "Notes exported juurde JSON (.json)",
    notesExportedToMarkdownMd: "Notes exported juurde Markdown (.md)",
    notesForCreatorOptional: "Notes jaoks Looja (Valikuline)",
    notification: "Teavitus",
    now: "Nüüd",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Official KuroTube kanal.",
    onlyAdminAccountsAreAllowedTo: "Ainult Admin kontod on allowed juurde kasuta see quick laadi üles funktsioon.",
    onlyScheduledTimeCapsulesCanBe: "Ainult ajakava järgi aeg capsules saab olema edited.",
    onlyTheVideoCreatorCanManage: "Ainult video looja saab halda Highlights.",
    onlyTheVideoOwnerCanCreate: "Ainult video omanik saab loo A/B experiments.",
    onlyTheVideoOwnerCanManage: "Ainult video omanik saab halda timeline reaktsioonid.",
    onlyTheVideoOwnerOrAdmin: "Ainult video omanik või admin saab approve suggestions.",
    onlyTheVideoOwnerOrAdmin_2: "Ainult video omanik või admin saab halda interactive sündmused.",
    oopsSomethingWentWrong: "Oops! Midagi läks valesti",
    opml20SubscriptionImport: "OPML 2.0 Subscription Impordi",
    opmlXmlContents: "OPML XML Contents",
    options: "Options",
    originalVideo: "Original video",
    pasteOpml20FileContents: "Paste OPML 2.0 fail contents siin (e.g. <opml versioon=\"2.0\"><keha><outline... /></keha></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Personal Markdown notes & timestamp markers salvestatud locally ja otsing-indexed",
    playAt: "Esita juures",
    playBoth: "Esita Both",
    playlistLinkCopied: "Esitusloend link copied!",
    playlistSavedToYourLibrary: "Esitusloend salvestatud juurde sinu teek",
    pleaseSelectATrackFileFirst: "Palun vali lugu fail esimene.",
    pleaseSignInFirstToReport: "Palun logi sisse esimene juurde teata sisu.",
    previewXml: "Preview XML",
    previousSlide: "Eelmine slide",
    privateFeed: "Privaatne Feed",
    privateOrScheduledVideosCannotBe: "Privaatne või ajakava järgi videod ei saa olema embedded või shared via embed.",
    proposeNewMarker: "Propose Uus Marker",
    publicFeedUrl: "Avalik Feed URL",
    publicModerationApprovedContentOnly: "Avalik modereerimine-heaks kiidetud sisu ainult",
    publishReactionDuet: "Publish Reaktsioon Duet",
    pullDownToRefreshFeed: "Pull alla juurde värskenda feed",
    questionOrPromptTextIsRequired: "Küsimus või prompt tekst on kohustuslik.",
    reEnableHighlights: "Re-luba Highlights",
    reaction: "Reaktsioon",
    reactionDuetNotAllowed: "Reaktsioon Duet Mitte Allowed",
    reactionDuetPublishedWithOriginalVideo: "Reaktsioon Duet published koos original video attribution!",
    reactionDuetStudio: "Reaktsioon Duet Stuudio",
    reactionDuetTitle: "Reaktsioon Duet Pealkiri",
    reactions: "reaktsioonid",
    readingRomaji: "Reading / Romaji",
    readyToAdd: "Valmis juurde lisa",
    readyToTalk: "Valmis juurde talk",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Kood",
    refreshingVideosFromDatabase: "Refreshing videod -st database...",
    rejectSuggestion: "Reject suggestion",
    releaseToRefreshFeed: "Väljalase juurde värskenda feed",
    reportContent: "Teata Sisu",
    requestingCameraPermission: "Requesting Kaamera Luba...",
    resetTheEntireLocalDatabaseAnd: "Lähtesta entire kohalik database ja laadi uuesti demo andmed?",
    restartHere: "Restart siin",
    restoreAutomaticSelection: "Taasta Automatic Selection",
    retake: "Retake",
    rightPanel: "Right Panel",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Feed",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds on ainult saadaval jaoks avalik collections",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection on pole saadaval -s see WebView environment.",
    saveConfiguration: "Salvesta Seadistus",
    savePlaylist: "Salvesta esitusloend",
    saveToPlaylist: "Salvesta juurde Esitusloend",
    saveVocabularyFromTheVideoPlayer: "Salvesta vocabulary -st video mängija, practice koos SM-2 Flashcards, ja ekspordi sinu Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Otsing keel (English, Indonesia, 日本語...)",
    searchMyNotes: "Otsing minu notes",
    searchNoteTextBookmarkLabelsOr: "Otsing note tekst, bookmark labels, või video titles...",
    searchWordReadingMeaning: "Otsing word, reading, meaning...",
    selectADocumentToViewJson: "Vali dokument juurde vaade JSON üksikasjad.",
    selectAVideoToPlay: "Vali video juurde esita",
    selectAnEmailToRead: "Vali e-post juurde loe",
    selectAnOpmlFileOrPaste: "Vali OPML fail või paste OPML XML contents esimene.",
    selectMicrophone: "Vali mikrofon",
    selectReportReason: "Vali Teata Reason",
    selectRole: "Vali role",
    shareEmbedVideo: "Jaga & Embed Video",
    shareLink: "Jaga link",
    sharePlaylist: "Jaga esitusloend",
    shareQrEmbed: "Jaga, QR & Embed",
    showAnswer: "Näita Vastus",
    showPlayerControls: "Näita mängija controls",
    sideBySide: "Side--lt-Side",
    signInAsOwnerOrAdmin: "Logi sisse as omanik või admin juurde review suggestions.",
    signInFirst: "Logi sisse esimene.",
    signInForStudyMode: "Logi sisse jaoks Study Mode",
    signInToApplyTheExperiment: "Logi sisse juurde rakenda experiment winner.",
    signInToChooseABranch: "Logi sisse juurde choose branch või interactive quiz.",
    signInToConfigure2faAuthenticator: "Logi sisse juurde seadista 2FA authenticator.",
    signInToConfigureVideoHighlights: "Logi sisse juurde seadista Video Highlights.",
    signInToCreateAPlaylist: "Logi sisse juurde loo esitusloend",
    signInToCreateAndPublish: "Logi sisse juurde loo ja publish klipid.",
    signInToEditATime: "Logi sisse juurde muuda aeg capsule.",
    signInToEnableAppLock: "Logi sisse juurde luba Rakendus Lukk.",
    signInToFollowChannels: "Logi sisse juurde jälgi kanalid.",
    signInToLikeThisVideo: "Logi sisse juurde meeldib see video.",
    signInToManageAB: "Logi sisse juurde halda A/B Experiments.",
    signInToPostAComment: "Logi sisse juurde postitus kommentaar.",
    signInToReactToComments: "Logi sisse juurde react juurde kommentaarid.",
    signInToRegisterAPasskey: "Logi sisse juurde register Passkey.",
    signInToRollBack: "Logi sisse juurde roll tagasi.",
    signInToSaveToWatch: "Logi sisse juurde salvesta juurde Vaata hiljem.",
    signInToScheduleATime: "Logi sisse juurde ajakava aeg capsule.",
    signInToSendDanmaku: "Logi sisse juurde saada danmaku.",
    signInToSendTimelineReactions: "Logi sisse juurde saada timeline reaktsioonid.",
    signInToSuggestChaptersOr: "Logi sisse juurde suggest chapters või jäta vahele markers.",
    signInToUpdateExperimentStatus: "Logi sisse juurde uuendus experiment status.",
    signInToVoteForThe: "Logi sisse juurde hääl jaoks parim moment.",
    signInToVoteOnThis: "Logi sisse juurde hääl -l see video mood.",
    signInWithAnActiveAccount: "Logi sisse koos aktiivne konto juurde publish Reaktsioon Duet.",
    signInWithAnActiveAccount_2: "Logi sisse koos aktiivne konto juurde salvesta Study Mode vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated kinnitamine & parool lähtesta emails",
    slider: "Slider",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Sort vocabulary",
    speaking: "Speaking",
    speakingReleaseToMute: "Speaking (Väljalase juurde vaigista)",
    splitComparisonView: "Split Comparison Vaade",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ahead sinu vaata progress (Puudutus juurde reveal)",
    startSec: "Alusta (sec)",
    startAtSpecificTimeT: "Alusta juures specific aeg (?t=)",
    startDuetRecording: "Alusta Duet Salvestamine",
    startRecommendedVideosAutomatically: "Alusta soovitatud videod automatically",
    startSeconds: "Alusta sekundit",
    started4k60fpsPremiereWorldWildlife: "Started 4K 60FPS Premiere: Maailm Wildlife Documentary",
    stopReviewDuet: "Peata & Review Duet",
    storageFullWhileAssemblingVideoFree: "Salvestusruum full samal ajal kui assembling video. Tasuta üles kohalik space ja proovi uuesti.",
    studyModeStudySm2: "Study Mode (Study & SM-2)",
    submitContribution: "Saada Contribution",
    submitReport: "Saada Teata",
    submitTrackContribution: "Saada Lugu Contribution",
    subscribeChannel: "SUBSCRIBE Kanal",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Subtiiter-captured vocabulary & spaced repetition flashcards",
    successToast: "Edu Toast",
    suggestChaptersSkipIntroOutroVote: "Suggest chapters, jäta vahele intro/outro, hääl, või approve as omanik",
    suggestionRejected: "Suggestion lükatud tagasi.",
    switchTestAccount: "Lülitu Testi Konto",
    switchToAdminDemoAccount: "Lülitu juurde Admin / Demo Konto",
    tabs: "Tabs",
    takoMascotKawaiiModernComponents: "Tako Maskott & Kawaii-Modern Components",
    tapCardToRevealMeaningReading: "Puudutus kaart juurde reveal meaning, reading & context sentence",
    targetLanguage: "Target Keel",
    technicalDetails: "Tehniline üksikasjad",
    theCreatorHasDisabledCommunityContributions: " looja on keelatud kogukond contributions jaoks see video.",
    theHighlightsTabIsDisabledFor: " Highlights tab on keelatud jaoks see video.",
    theOriginalCreatorDisabledReactionDuet: " original looja keelatud Reaktsioon Duet load jaoks see video.",
    theOriginalVideoCreatorDisabledReaction: " original video looja keelatud Reaktsioon Duet load jaoks see video.",
    theVideoOwnerHasDisabledEmbedding: " video omanik on keelatud embedding jaoks see sisu.",
    theVotingPeriodForBestMoments: " voting period jaoks parim moments -l see video on closed.",
    thisDeviceBrowserDoesNotSupport: "See seade/brauser teeb mitte tugi WebRTC mikrofon input.",
    thisIsAFriendlyAnimeTooltip: "See on friendly anime tooltip!",
    thisSideDrawerCanBeUsed: "See side drawer saab olema kasutatud jaoks esitusloendid, vaata-hiljem queues, või quick seaded.",
    thisTotpCodeHasAlreadyBeen: "See TOTP kood on juba been kasutatud. Wait jaoks järgmine 30-sekund kood.",
    thisVideoIsUnavailableForEmbedding: "See video on pole saadaval jaoks embedding due juurde modereerimine status.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Aeg capsule on ei longer -s ajakava järgi status.",
    timeCapsuleLengthMustBe1500: "Aeg capsule length peab olema 1500 characters või vähem.",
    timeCapsuleTextMustBe1: "Aeg capsule tekst peab olema 1 juurde 1500 characters.",
    timeCapsuleUnlockTimeMustBe: "Aeg capsule ava lukk aeg peab olema -s future.",
    timedOutReadingVideoMetadataOr: "Timed välja reading video metadata või fail on corrupted.",
    timelineReactionsAreDisabledByThe: "Timeline reaktsioonid on keelatud -lt video omanik.",
    timingSyncNotesTranslationGlossaryOr: "Timing sünkrooni notes, translation glossary, või credits...",
    to: "Juurde:",
    tokenCode: "Token Kood",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator on mitte aktiivne -l see konto.",
    totpCodeOrPasswordVerificationIs: "TOTP kood või parool kinnitamine on kohustuslik juurde keela 2FA.",
    trackLabel: "Lugu Silt",
    trendingTopics: "Trending Topics",
    trimClipBeforePublishing: "Trim Klipp Enne Publishing",
    tryPickingAnotherCategoryOrReset: "Proovi picking teine kategooria või lähtesta filter juurde Kõik.",
    turnTurnYourdomainCom3478Optional: "keera:keera.yourdomain.com:3478 (valikuline)",
    unknownLimitedContainerMetadataInBrowser: "Teadmata (limited container metadata -s brauser)",
    unlockTimeMustBeInThe: "Ava lukk aeg peab olema -s future.",
    unlockingNow: "Unlocking nüüd",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Unrecognized encrypted TOTP võti vorming.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported foto vorming. Kasuta.png,.jpg,.jpeg,.heic, või.gif.",
    unsupportedReactionEmoji: "Unsupported reaktsioon emoji.",
    uploadAudioDubFileMp3Wav: "Laadi üles Heli Dub Fail (.mp3,.wav,.ogg,.m4,.webm)",
    uploadSubtitleFileVttSrtAss: "Laadi üles Subtiiter Fail (.vtt,.srt,.ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Kasuta headphones/earphones samal ajal kui salvestamine so original video sound teeb mitte feed tagasi sisse sinu mikrofon.",
    userAvatar: "Kasutaja Avatar",
    usesPublicStunByDefaultFor: "Uses avalik STUN -lt vaikimisi jaoks P2P. Jaoks strict NAT üle networks, sisene sinu own Keera credentials (mitte kunagi hardcoded -s rakendus).",
    validationGoesHere: "Validation goes siin...",
    verification: "Kinnitamine",
    verifyAccount: "Kinnita Konto",
    video: "video",
    videoCardClicked: "Video Kaart clicked!",
    videoDescriptionSynopsis: "Video Kirjeldus & Synopsis",
    videoFileCouldNotBeDecoded: "Video fail could mitte olema decoded -lt brauser mängija.",
    videoIsUnavailableForHighlightVoting: "Video on pole saadaval jaoks highlight voting.",
    videoIsUnavailableForTimeCapsules: "Video on pole saadaval jaoks aeg capsules.",
    videoLinkQrCode: "Video link QR kood",
    viewAllCategories: "Vaata kõiki Kategooriad",
    viewerReactionDensityMapOnTimeline: "Vaataja reaktsioon density map -l timeline",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary uuendatud.",
    voiceRoomAccessDenied: "Hääl ruum ligipääs keelatud.",
    voteForTopMomentClipsFrom: "Hääl jaoks parimad moment klipid -st see episood juurde funktsioon -s Highlights Reel.",
    votingClosed: "Voting Closed",
    votingOpen: "Voting Ava",
    watchNow: "Vaata Nüüd",
    watchRoomVoiceChat: "Vaata Ruum Hääl Vestlus",
    widthPx: "Width (px)",
    word: "Word",
    youDoNotHavePermissionTo: "Sina tee mitte on luba juurde muuda see aeg capsule.",
    yourAccountIsRestrictedFromVoting: "Sinu konto on piiratud -st voting.",
    yourReportHasBeenSentTo: "Sinu teata on been sent juurde KuroTube modereerimine meeskond.",
    yourStoryPathMap: "Sinu Lugu Path Map",
    daySun: "Päike",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Maga mode aktiivne — autoplay paused.",
    loopRecordingEmptyCors: "Kordus salvestamine on tühi. Tee sure video on playing ja supports CORS.",
    noEffect: "Ei Effect",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura Kaader",
    studioVignette: "Stuudio Vignette",
    calculating: "Calculating...",
    fileWord: "fail",
    msg_28Days: "28 Päeva",
    welcomeYourCommunity: "Tere tulemast Sinu Kogukond",
    inviteFollowersToStartADiscussion: "Kutsu jälgijad juurde alusta discussion -lt posting valmis-juurde-kasuta stuudio tere tulemast sõnum.",
    useTemplate: "Kasuta Template",
    pinFeaturedPost: "Kinnita Esiletõstetud Postitus",
    highlightReleaseSchedulesOrYourLatest: "Highlight väljalase schedules või sinu viimased poll juures väga parimad kogukond feed.",
    managePin: "Halda Kinnita",
    growYourCommunity: "Grow Sinu Kogukond",
    inviteMoreFansToJoinBy: "Kutsu rohkem fans juurde join -lt sharing sinu kanal kogukond hub link.",
    publicCreatorOnly: "Avalik • Looja Ainult",
    creatorOnlyPostsModeActive: "Looja-ainult postitused mode aktiivne",
    creatorOnly: "Looja Ainult",
    myPosts: "Minu postitused",
    saveModerationSettings: "Salvesta Modereerimine Seaded",
    promoteToModerator: "Promote juurde Moderaator",
    memberMutedFor15Minutes: "Liige muted jaoks 15 minutit.",
    mute15Minutes: "Vaigista 15 minutit",
    notFound: "Mitte Leitud",
    noNotifications: "Ei teavitused",
    tapToExpand: "Puudutus juurde expand",
    mentionMessageCollapsedTapToShow: "Mention (@) sõnum collapsed — Puudutus juurde näita",
    kidsProfile: "+ Kids Profiil",
    darkDefault: "Tume (Vaikimisi)",
    light: "Hele",
    amoledPureBlack: "AMOLED Pure Must",
    highContrastWcagAaa: "High Contrast (WCAG AAA)",
    fullAnimations: "Full Animations",
    reducedMotion: "Reduced Motion",
    offNoTransitions: "Off (Ei Transitions)",
    msg_56pxLarge: "56px (Suur)",
    comfortableDefault: "Comfortable (Vaikimisi)",
    shortcutGuide: "Shortcut \"?\" Juhend",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Max Kvaliteet",
    quietHoursOff: "Quiet Tundi: OFF",
    viewer: "Vaataja",
    incognitoOff: "Incognito off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, Rakendus Lukk PIN & Sessions",
    preferNotToSay: "Prefer mitte juurde ütle",
    apply: "Rakenda",
    thatNicknameIsReservedOrDisallowed: "See nickname on reserved või disallowed.",
    saveAvatar: "Salvesta Avatar",
    month: "Kuu",
    standby: "Standby",
    deviceSettings: "Seade Seaded",
    disabledAll: "Keelatud Kõik",
    highBetterQualityClearerImages: "High (Parem kvaliteet, clearer pildid)",
    autoRecommended: "Auto (soovitatud)",
    adjustsToGiveYouTheBest: "Adjusts juurde anna sina parim kogemus jaoks sinu conditions",
    higherPictureQuality: "Higher pilt kvaliteet",
    usesMoreData: "Uses rohkem andmed",
    dataSaver: "Andmed saver",
    lowerPictureQuality: "Lower pilt kvaliteet",
    higherAudioQuality: "Higher heli kvaliteet",
    availableForSomeVideosWithKurotube: "Saadaval jaoks mõned videod koos KuroTube Premium. Uses rohkem andmed.",
    usesLessData: "Uses vähem andmed",
    enableAutoPlay: "Luba Auto-Esita",
    autoPlayOnWiFiData: "Auto-Esita -l Wi-Fi/Andmed-Tasuta/Mobiil",
    default: "Vaikimisi",
    browserPictureInPictureApiIs: "Brauser Pilt--s-Pilt API on pole saadaval -l see brauser; fallback mini-mängija stays aktiivne.",
    standardMode: "Standard Mode",
    autoBalanceVolumeBetweenDifferentVideos: "Auto-saldo helitugevus vahel erinev videod",
    highDynamicMode: "High Dynamic Mode",
    retainMoreSoundDetailsButVolume: "Retain rohkem sound üksikasjad, but helitugevus on smaller",
    downloadVideosToSdCardNo: "Laadi alla videod juurde SD kaart (ei removable SD kaart detected -l see seade)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Märgid",
    activeViewersBuildChannelLoyaltyPoints: "Aktiivne vaatajad build kanal loyalty points ajal KuroTube otse broadcasts juurde appear -l parimad supporter board ja kuva kanal tier märgid. Turning see off hides sinu rank -l board ja disables tier märgid.",
    liveWatchExpBonus: "Otse Vaata EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Sinu KuroTube konto steadily earns bonus EXP samal ajal kui actively vaatamine ongoing otse streams.",
    liveGiftStickerHighlights: "Otse Kingitus & Kleebis Highlights",
    animatedStickerMilestonesAndKurocoinSupport: "Animated kleebis milestones ja KuroCoin tugi gifts sent ajal broadcast appear as highlighted notices -s voog vestlus feed.",
    copyDiagnosticInfo: "Kopeeri Diagnostic Teave",
    submitFeedback: "Saada Tagasiside",
    notYetCertified: "Mitte Veel Certified",
    msg_15Minutes: "15 minutit",
    msg_30Minutes: "30 minutit",
    msg_60Minutes: "60 minutit",
    msg_120Minutes: "120 minutit",
    postUnpinned: "Postitus unpinned.",
    readMore: "...Loe rohkem",
    postPublishedSuccessfully: "Postitus published successfully!",
    showSceneStrip: "Näita Scene Strip",
    controlA: "Kontroll ()",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "A/B experiment draft salvestatud.",
    addVariantC: "+ Lisa Variant C",
    optionAExploreNorthCorridor: "Option — Explore Põhi Corridor",
    optionBReturnToMainDeck: "Option B — Naase juurde Main Deck",
    startingPreFlightQa: "Starting Pre-Flight QA...",
    startPreFlightQa: "Alusta Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Kõik checks passed koos ei warnings",
    requiresAudioDecodeVideoMetadata: "Requires heli decode + video metadata",
    totalViews: "Total Vaatamised",
    avgWatchTime: "Avg Vaata Aeg",
    interactionsReactions: "Interactions & Reaktsioonid",
    channelFollowers: "Kanal Jälgijad",
    trafficSources: "Traffic Sources",
    viewerDevices: "Vaataja Seadmed",
    estimatedRegionCountryLocale: "Estimated Piirkond / Riik (Locale)",
    submitAppealRequest: "Saada Apellatsioon Taotlus",
    showMore: "Näita rohkem",
    anyoneCanSearchForAndView: "Anyone saab otsing jaoks ja vaade",
    anyoneWithTheLinkCanView: "Anyone koos link saab vaade",
    onlyYouAndPeopleYouChoose: "Ainult sina ja inimesed sina choose saab vaade",
    pickADateAndTimeTo: "Pick kuupäev ja aeg juurde tee sinu video avalik või Premiere",
    private: "privaatne",
    createAdd: "Loo & Lisa",
    webhookPaused: "Webhook paused.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Kohaletoimetamine attempted ja logged (kontrolli endpoint CORS/server kui status on retrying).",
    usageTester: "Usage & Tester",
    documentation: "Documentation",
    neverUsed: "Mitte kunagi kasutatud",
    enable: "Luba",
    sendRequest: "Saada Taotlus",
    localAudioReady: "Kohalik heli valmis",
    cameraUnavailable: "Kaamera Pole saadaval",
    less_2: "Vähem",
    notMadeForKids: "Mitte Made jaoks Kids",
    practiceMode: "Practice mode",
    holdRiskyChatMessagesForReview: "Hoia risky vestlus sõnumid jaoks review",
    showTopFansLeaderboardDuringLive: "Näita Parimad Fans leaderboard ajal otse",
    grantWatchTimeExpToViewers: "Grant vaata-aeg EXP juurde vaatajad",
    showLiveMilestoneCelebrations: "Näita otse milestone celebrations",
    permissionRequired: "Luba kohustuslik",
    reviewContributions: "Review Contributions",
    commentsDanmaku: "Kommentaarid & Danmaku",
    communityPosts: "Kogukond Postitused",
    hideComment: "Peida kommentaar",
    hideDanmaku: "Peida danmaku",
    attachImageOptional: "Attach Pilt (Valikuline)",
    shortsVideo: "Lühivideod Video",
    manageContent: "Halda Sisu",
    retentionViewsPerformance: "Retention, vaatamised & performance",
    uploadQueue: "Laadi üles Järjekord",
    chunkedMultiPartUploads: "Chunked & multi-part uploads",
    premiereSchedule: "Premiere Ajakava",
    configureCountdownWaitingRoom: "Seadista countdown & waiting ruum",
    statusAppeals: "Status & Apellatsioonid",
    policyAccountReviews: "Poliitika & konto reviews",
    deviceAudio: "Seade Heli",
    addSound: "Lisa sound",
    startShortsRecording: "Alusta Lühivideod salvestamine",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-ainult laadi üles on lubatud -s Andmed Saving Seaded)",
    auto169HdRatioDetection: "Auto (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Vali videod juurde laadi üles",
    recommendedForRegularVideosAutoShorts: "Soovitatud jaoks regular videod & auto-Lühivideod",
    publishedDirectlyToTheKurotubeShorts: "Published directly juurde KuroTube Lühivideod feed",
    groupSequentialEpisodesP1P2Etc: "Rühm sequential episoodid (P1, P2, etc.)",
    watchRelatedEpisode: "Vaata related episood",
    aiDisclosure: "AI disclosure",
    tags: "Tags",
    includesPaidPromotion: "Includes makstud promotion",
    uploadSubtitlesOrAutoGenerate: "Laadi üles Subtiitrid või Auto-generate",
    manageMultiLanguageDubbing: "Halda multi-keel dubbing",
    manageVideoVersions: "Halda video versions",
    thumbnailsPerLanguage: "Thumbnails per keel",
    manageVideoChapters: "Halda video chapters",
    passedAllPreFlightQaChecks: "Passed kõik Pre-Flight QA checks",
    xRayCardAdded: "X-Ray kaart added.",
    addNewXRayCard: "Lisa Uus X-Ray Kaart",
    addXRayCard: "Lisa X-Ray Kaart",
    suggestionSubmittedForCommunityVotingOwner: "Suggestion submitted jaoks kogukond voting & omanik approval.",
    labelEGAnimeIntroEnd: "Silt (e.g., Anime Intro / Lõpp Credits)",
    pending: "Ootel",
    removedFromPlaylist: "Eemaldatud -st esitusloend",
    linkQr: "Link & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Logi sisse juurde salvesta study vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Kordus Line",
    saveVocabularyStudyMode: "Salvesta Vocabulary (Study Mode)",
    moment: "Moment",
    closeVocabularyForm: "Sulge vocabulary form",
    loopThisLine: "Kordus See Line",
    repeatSegment: "Repeat segment",
    loopActive: "Kordus Aktiivne",
    loopLine: "Kordus Line",
    tapAWordFromTheActive: "Puudutus word -st aktiivne subtiiter või muuda directly:",
    wordPhrase: "Word / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Reading (Valikuline)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Translation",
    eGThankYou: "e.g. Thank sina",
    additionalNotesOptional: "Additional Notes (Valikuline)",
    usageContextOrGrammarNotes: "Usage context või grammar notes...",
    openStudy: "Ava /study",
    saveToFlashcards: "Salvesta juurde Flashcards",
    signInToUseWatchLater: "Logi sisse juurde kasuta Vaata hiljem",
    videoLinkCopiedToClipboard: "Video link copied juurde clipboard!",
    unableToCopyLink: "Unable juurde kopeeri link",
    videoHiddenFromYourRecommendations: "Video peidetud -st sinu recommendations",
    reportVideo: "Teata Video",
    study: "Study",
    joinVoice: "Join Hääl",
    holdPttOrVKey: "Hoia PTT (või V võti)",
    micActive: "Mic Aktiivne",
    listen: "Kuula",
    copyOrderNo: "Kopeeri Tellimus Ei.",
    demoBadgeHidden: "\"DEMO\" märk peidetud.",
    startingDemoDataGeneration: "Starting demo andmed generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Kõik Statuses",
    video_2: "Video",
    removedVideo: "Eemaldatud Video",
    accountBanned: "Konto keelatud.",
    info: "Teave",
    warning: "Hoiatus",
    thankYouForSupportingThisWeek: "Thank sina jaoks supporting see week's special episood väljalase! Jää tuned jaoks behind--scenes klipid -s Videod & Lühivideod tab.",
    msg_2HoursAgo: "2 tundi ago",
    openAnimationCollection1BigBuck: "Ava Animatsioon Kogumik #1 — Suur Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Ava Animatsioon Kogumik #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Ava Animatsioon Kogumik #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Ava Animatsioon Kogumik #4 — Kevad Mägi Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Fast Motion Vertical Testi — High Kaader Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Action — Slow Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 päeva ago",
    verticalOceanWavesHdTropicalScenery: "Vertical Ookean Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 päeva ago",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Kirjuta postitus või discussion jaoks see kanal...",
    joinCircle: "Join Ring",
    sendAMessageToTheChat: "Saada sõnum juurde vestlus ruum...",
    joinCircleToSendMessages: "Join Ring juurde saada sõnumid",
    rsvpConfirmed: "RSVP confirmed!",
    watchPartyReminderEnabled: "Vaata Party reminder lubatud!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Populaarsed Topics",
    yourFeedbackHasBeenNotedTo: "Sinu tagasiside on been noted juurde improve see juhend.",
    copySteps: "Kopeeri Sammud",
    collapseAllSteps: "Collapse Kõik Sammud",
    kurowrappedCardDownloaded: "KuroWrapped kaart downloaded!",
    memoryCardDownloaded: "Mälu kaart downloaded.",
    clips: "Klipid",
    badges: "Märgid",
    tapArrowsToBrowseOtherDates: "Puudutus arrows juurde browse muu dates",
    allActive: "Kõik Aktiivne",
    archive: "Archive",
    personal: "Personal",
    directChat: "Direct Vestlus",
    unarchived: "Unarchived.",
    notes: "Notes",
    note: "Note",
    importantPriority: "Oluline & Priority",
    readyToPreview: "Valmis juurde Preview",
    buildDigest: "Build Digest",
    newVideoAlertsFromChannelsYou: "Uus video alerts -st kanalid sina jälgi, kommentaar replies, ja interactions saab appear siin -s real aeg.",
    setPriority: "Määra Priority",
    markAsRead: "Mark as loe",
    markChannelPriority: "Mark Kanal Priority",
    unlockPrivateVault: "Ava lukk Privaatne Vault",
    offItemsRemainInThisVault: "Off: Items remain -s see vault loend but jää nähtav -s main feeds.",
    vaultQuickHideDisabled: "Vault Quick-Peida keelatud",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Lukustatud -lt Rakendus Lukk PIN",
    playVideo: "Esita Video",
    pauseShort: "Paus Lühike",
    youGuest: "Sina (Külaline)",
    noShortsVideos916Yet: "Ei Lühivideod Videod (9:16) Veel",
    resetFiltersToGetBackTo: "Lähtesta filtrid juurde saa tagasi juurde enjoying kõik KuroTube Lühivideod.",
    sendFeedback: "Saada Tagasiside",
    masterClockFree: "Master Clock: Tasuta",
    content: "Sisu",
    premiere: "Premiere",
    appeals: "Apellatsioonid",
    allDueCardsCompleted: "Kõik Due Cards Lõpetatud!",
    theSm2AlgorithmHasScheduled: " SM-2 algorithm on ajakava järgi sinu järgmine review sessioon based -l sinu mastery.",
    again: "Again",
    msg_1Day: "1 päev",
    hard: "Raske",
    good: "Hea",
    easy: "Lihtne",
    msg_1TokensColors: "1. Tokens & Värvid",
    msg_2TypographyKurofont: "2. Typography (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Maskott (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Ikoon Määra",
    msg_5BaseUiComponents: "5. Base UI Components",
    darkMode: "Tume Mode",
    sensorReady: "Sensor Valmis",
    network: "Võrk",
    power: "Võim",
    bedtimeModeActiveNow: "Bedtime Mode aktiivne nüüd",
    enableBedtimeModeNowTestUi: "Luba Bedtime Mode Nüüd (Testi UI Dim)",
    kidsProfileAvailable: "Kids Profiil Saadaval",
    sendRecoveryLink: "Saada Recovery Link",
    saveNewPassword: "Salvesta Uus Parool",
    passwordReset: "Parool Lähtesta",
    localAccountPasswordResetRequestClick: "Kohalik konto parool lähtesta taotlus. Klõps nupp allpool juurde lähtesta sinu parool.",
    experimentConfigurationSaved: "Experiment seadistus salvestatud.",
    videoTitleAndThumbnailRestoredTo: "Video pealkiri ja pisipilt restored juurde pre-experiment baseline.",
    newTrackContributionPendingReview: "Uus Lugu Contribution Ootel Review",
    trackContributionRejected: "Lugu Contribution Lükatud tagasi",
    trackContributionApproved50Exp: "Lugu Contribution Heaks kiidetud! (+50 EXP)",
    channelNotFound: "Kanal mitte leitud.",
    privateOrUnlistedPlaylistsAreNot: "Privaatne või unlisted esitusloendid on mitte exposed via avalik feeds.",
    kurotubePlaylist: "KuroTube Esitusloend",
    channelNotFoundInLocalKurotube: "Kanal mitte leitud -s kohalik KuroTube directory.",
    alreadySubscribed: "Juba subscribed.",
    signInToImportOpmlSubscriptions: "Logi sisse juurde impordi OPML tellimused.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated temporary failure samal ajal kui writing subscription.",
    channelIsNoLongerAvailable: "Kanal on ei longer saadaval.",
    failedToSubscribeToThisChannel: "Ebaõnnestus juurde subscribe juurde see kanal.",
    dailyCheckIn: "igapäevane kontrolli--s",
    missionRewardClaim: "missioon preemia claim",
    highlightVote: "highlight hääl",
    msg_127001Local2fa: "127.0.0.1 (Kohalik + 2FA)",
    verifyYourKurotubeAccount: "Kinnita Sinu KuroTube Konto",
    ifTheEmailIsRegisteredA: "Kui e-post on registered, lähtesta link on been sent juurde sinu inbox (kontrolli /dev/mailbox).",
    resetYourKurotubePassword: "Lähtesta Sinu KuroTube Parool",
    passwordResetLinkHasBeenSent: "Parool lähtesta link on been sent juurde /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Auto-kokkuvõte: High-kvaliteet anime ja mängimine sisu presented -lt KuroTube.",
    usernameMustBe330Characters: "Kasutajanimi peab olema 3-30 characters (lowercase letters, numbers, _,., -)",
    invalidEmailFormat: "Kehtetu e-post vorming",
    videoTitleCannotBeEmpty: "Video pealkiri ei saa olema tühi",
    videoTitleMax100Characters: "Video pealkiri max 100 characters",
    commentCannotBeEmpty: "Kommentaar ei saa olema tühi",
    commentMax2000Characters: "Kommentaar max 2,000 characters",
    clipTitleIsRequired_2: "Klipp pealkiri on kohustuslik",
    clipDurationMustBeBetween5: "Klipp kestus peab olema vahel 5 ja 60 sekundit",
    seriesTitleIsRequired: "Sari pealkiri on kohustuslik",
    seasonTitleIsRequired: "Season pealkiri on kohustuslik",
    episodeTitleAndVideoReferenceAre: "Episood pealkiri ja video reference on kohustuslik",
    invalidWatchlistStatus: "Kehtetu watchlist status",
    seriesRatingMustBeBetween1: "Sari rating peab olema vahel 1 ja 10",
    releaseScheduleMustHaveATitle: "Väljalase ajakava peab on pealkiri ja kehtiv UTC ISO aeg",
    subtitleAudioContributionDataIsIncomplete: "Subtiiter/heli contribution andmed on incomplete",
    contributionRequestMustIncludeVideoType: "Contribution taotlus peab include video, tüüp, ja keel",
    interactiveEventMustHaveAPrompt: "Interactive sündmus peab on prompt ja 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Kehtetu timeline reaktsioon emoji või timestamp",
    securityAuditLogRequiresUidAction: "Turvalisus audit log requires uid, action, ja kokkuvõte.",
    sensitiveDataCannotBeStoredIn: "Sensitive andmed ei saa olema stored -s audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require omanik uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, või recovery codes peab mitte olema stored -s plaintext.",
    invalidSpoilerProgress: "Kehtetu spoiler progress.",
    xRayCardRequiresVideoidAnd: "X-Ray kaart requires videoId ja pealkiri.",
    xRayCardTimeRangeMust: "X-Ray kaart aeg range peab satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray suggestion requires pealkiri.",
    invalidXRaySuggestionCategory: "Kehtetu X-Ray suggestion kategooria.",
    invalidXRaySuggestionTimeRange: "Kehtetu X-Ray suggestion aeg range.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry requires word ja video reference.",
    invalidVocabularyTimestamp: "Kehtetu vocabulary timestamp.",
    sm2StudyCardMustLink: "SM-2 study kaart peab link juurde vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimum on 1.3.",
    invalidSm2Interval: "Kehtetu SM-2 interval.",
    invalidPrivateVaultStructure: "Kehtetu Privaatne Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Aeg capsule requires video, autor, ava lukk aeg, ja ajavöönd.",
    timeCapsuleContentMustBe1: "Aeg capsule sisu peab olema 1 juurde 1500 characters.",
    invalidTimeCapsuleUnlockTimeFormat: "Kehtetu aeg capsule ava lukk aeg vorming.",
    invalidWatchRoomVoiceParticipantData: "Kehtetu Vaata Ruum hääl participant andmed.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "A/B experiment requires juures vähemalt 2 variants ja video reference.",
    maximum3ThumbnailVariantsAnd2: "Maximum 3 pisipilt variants ja 2 pealkiri variants per A/B experiment.",
    invalidABExperimentTelemetry: "Kehtetu A/B experiment telemetry.",
    invalidABEventType: "Kehtetu A/B sündmus tüüp.",
    invalidCommunityHighlightVote: "Kehtetu kogukond highlight hääl.",
    invalidVideoHighlightConfiguration: "Kehtetu video highlight seadistus.",
    invalidHighlightMode: "Kehtetu highlight mode.",
    invalidPreFlightQaReport: "Kehtetu Pre-Flight QA teata.",
    settingsDocumentRequiresUidAndGroupid: "Seaded dokument requires uid ja groupId.",
    unsupportedSettingsSchemaVersion: "Unsupported seaded schema versioon.",
    feedbackCategoryIsRequired: "Tagasiside kategooria -l kohustuslik.",
    feedbackMessageMustBeBetween5: "Tagasiside sõnum peab olema vahel 5 ja 4000 characters.",
    kurotubeSecurity: "KuroTube Turvalisus",
    newDeviceLoginDetected: "Tuvastati sisselogimine uuest seadmest",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator lubatud -l konto.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator keelatud.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge kinnitatud successfully.",
    msg_10NewSingleUseRecoveryCodes: "10 uus single-kasuta recovery codes olid generated.",
    invalidOrAlreadyUsedRecoveryCode: "Kehtetu või juba kasutatud taastekood.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey kinnitamine succeeded.",
    passkeyRemovedFromAccount: "Pääsuvõti eemaldati kontolt.",
    appLockDisabled: "Rakenduse lukk -l keelatud.",
    appLockUnlockedWithPin: "Rakendus Lukk unlocked koos PIN.",
    appLockPinAttemptFailed: "Rakendus Lukk PIN attempt ebaõnnestus.",
    directMessage: "otsesõnum",
    image: "[Pilt]",
    messageDeleted: "Sõnum kustutati",
    dynamicsPost: "dynamics postitus",
    postComment: "postitus kommentaar",
    casualHangoutForCircleMembers: "Vaba ajaviide ringi liikmetele",
    episodeTheoriesLoreRecommendations: "Episoodi teooriad, taustalugu ja soovitused",
    yourCircleMembershipRequestHasBeen: "Sinu ringi liikmeks astumise taotlus -l vastu võetud.",
    circleRoomMessage: "ring ruum sõnum",
    messageDeletedByModerator: "Sõnumi kustutas moderaator",
    messageRemovedByModerator: "Sõnumi eemaldas moderaator",
    kurotubeModeration: "KuroTube Modereerimine",
    accountWarning: "Konto hoiatus",
    accountSuspended: "Konto peatatud",
    kurotubeAppealsTeam: "KuroTube Apellatsioonid Meeskond",
    appealRejected: "Apellatsioon lükati tagasi",
    timeCapsule: "aeg capsule",
    timeCapsuleUnlocked: "Ajakapsel avati",
    videoWasRemovedOrHiddenBy: "Video oli eemaldatud või peidetud -lt modereerimine enne capsule unlocked.",
    videoCommentsWereDisabledByThe: "Video kommentaars olid keelatud -lt looja kui ava lukk aeg arrived.",
    timelineReactions: "timeline reaktsioonid",
    directMessage_2: "Otsesõnum",
    videoReaction: "video reaktsioon",
    videoComment: "video kommentaar",
    commentReaction: "kommentaari reaktsioon",
    videosSavedToWatchLater: "Videod salvestati hilisemaks vaatamiseks.",
    signInToJoinWatchRoom: "Logi sisse juurde join Vaata Ruum Hääl Vestlus.",
    yourAccountIsRestrictedFromAccessing: "Sinu konto -l häälvestlusest piiratud.",
    thisPrivateCircleWatchPartyRoom: "Sellele privaatsele ringi ühisvaatamise ruumile pääsevad ligi ainult ringi liikmed.",
    approvedByOwner: "Omanik kiitis heaks.",
    xmlDocumentsWithExternalDoctypeEntity: "XML dokumendid koos external DOCTYPE/ENTITY on lükatud tagasi jaoks turvalisus (XXE guard).",
    unsafeXmlurl: "Unsafe xmlUrl.",
    unsafeHtmlurl: "Unsafe htmlUrl.",
    unrecognizedFileFormatUseAValid: "Unrecognized fail vorming. Kasuta kehtiv JSON või OPML fail.",
  },
};
