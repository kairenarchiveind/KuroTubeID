import type { en } from './en';

export const af: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Modern Video Stroom Platform',
    searchPlaceholder: 'Soek KuroTube',
    upload: 'Laai op',
    notifications: 'Kennisgewings',
    profile: 'Profiel',
    login: 'Teken In',
    logout: 'Teken Out',
    guest: 'Gas',
    settings: 'Instellings',
    language: 'Taal',
    theme: 'Tema',
    dark: 'Donker',
    light: 'Lig',
    close: 'Sluit',
    cancel: 'Kanselleer',
    confirm: 'Bevestig',
    retry: 'Probeer Weer',
    loading: 'Laai......',
    empty: 'Geen inhoud nog',
    errorTitle: 'Iets Het gegaan Verkeerd',
    errorDesc: 'Jammer, \'n stelsel fout het plaasgevind. Asseblief probeer weer later.',
    backToHome: 'Terug na Tuis',
    pageNotFound: 'Bladsy Nie Gevind',
    pageNotFoundDesc: 'Kuro het gesoek die hele oseaan dieptes but kon nie vind hierdie bladsy :(',
    viewAll: 'Aansig Alle',
  },
  nav: {
    home: 'Tuis',
    shorts: 'Kort video\'s',
    subscriptions: 'Volg',
    profile: 'Jy',
    history: 'Geskiedenis',
    playlists: 'Speellyste',
    watchLater: 'Kyk Later',
    likedVideos: 'Gehou van Videos',
    wallet: 'Virtueel Munt Beursie',
    rewards: 'KuroReward',
    shop: 'KuroShop',
    kurotubestudio: 'KuroTubeStudio',
    helpCenter: 'Hulp Middel',
    styleGuide: 'Style Guide (Ontwikkelaar)',
  },
  kuroCoin: {
    title: 'KuroTube Virtueel Munte',
    totalCoins: 'Virtueel Munt Balans',
    coinRate: 'Virtueel Slegs • Geen Real-Money Waarde',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Lifetime Verdien',
    balanceUnderReview: 'Lifetime Bestee',
    monthlyDetails: 'Maandeliks Munt & EXP Grootboek',
    income: 'Verdien',
    expenditure: 'Bestee',
    viewAllMonths: 'Aansig Alle Maande',
    noRecords: 'Geen munt of EXP aktiwiteit opgeneem vir hierdie tydperk nog.',
    buyCoins: 'Daagliks Kontroleer-In & Missies',
    topUp: 'Verdien Munte',
    exchangeRateNote: 'KuroCoins is 100% virtueel. Verdien them via kyk tyd, opmerkings, daagliks kontroleer-ins, missies, en skepper betrokkenheid — geen real-money betalings of cashouts.',
    withdrawalNotice: 'Bestee Virtueel Munte in die KuroShop op avatar rame, danmaku style, plakker pakkies, en KuroMascot uitrustings.',
  },
  header: {
    searchAria: 'Soek balk',
    uploadTooltip: 'Laai op nuwe video',
    notificationsTooltip: 'Aktiwiteit kennisgewings',
    mascotTooltip: 'Hallo! I am Kuro, Amptelik KuroTube maskot!',
    mascotAnimationToggle: 'Maskot Animasie',
    voiceListening: 'Luister...',
    voiceListeningPlaceholder: 'Luister... praat nou',
    voiceSearchStart: 'Begin stem soek',
    voiceSearchStop: 'Stop stem soek',
    voiceSearchNoMatch: 'Kon nie herken spraak. Asseblief probeer weer.',
    voiceSearchPermissionDenied: 'Mikrofoon toestemming is vereis vir stem soek.',
    voiceSearchUnavailable: 'Stem soek is nie beskikbaar op hierdie toestel.',
  },
  home: {
    heroTitle: 'Welkom na KuroTube!',
    heroSubtitle: '\'n Gratis Video Laai op Platform, Kyk oorspronklik videos in stunning gehalte op na 240 FPS met \'n modern visual tema.',
    exploreBtn: 'Verken Inhoud',
    featuredTitle: 'Uitgestalte Videos',
    latestUploads: 'Nuutste Oplaaie',
    categoryAll: 'Alle',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Speletjies & Walkthrough',
    categoryMusic: 'Voorblad & Remix',
    categoryTutorial: 'Animasie Tutoriaal',
    categoryVlog: 'Otaku Vlog',
  },
  stages: {
    stage1: 'Stage 1: Grondslag & Ontwerp Stelsel (Active)',
    stage2: 'Stage 2: Video Speler & Kyk Bladsy',
    stage3: 'Stage 3: Gevorderd Soek & Filtering',
    stage4: 'Stage 4: Vertikaal 60FPS KuroShorts',
    stage5: 'Stage 5: Geskiedenis, Speellyste & Versamelings',
    stage6: 'Stage 6: Volg & Kanale',
    stage7: 'Stage 7: Verifikasie & Gebruiker Rekeninge',
    stage8: 'Stage 8: Skepper Ateljee & Video Bestuur',
    stage9: 'Stage 9: Video Laai op & Verwerking Pyplyn',
    stage10: 'Stage 10: Opmerkings, Danmaku & Interaksies',
    stage11: 'Stage 11: Outomaties AI Slim Onderskrifte',
    stage12: 'Stage 12: Skepper Munte & Fooi',
    stage13: 'Stage 13: Vanlyn af Kas & Sinkroniseer Modus',
  },
  styleguide: {
    title: 'KuroTube Ontwerp Stelsel & Token Vertoning',
    subtitle: 'Omvattende vertoning van ontwerp tekens, tipografie, pasgemaak SVG ikoon stel, en basis UI komponente.',
    colorsSection: '1. Kleur Palet & Tema Tekens',
    typographySection: '2. Tipografie & KuroFont',
    mascotSection: '3. KuroMascot (Klein Blou Seekat) 6 Uitdrukkings',
    iconsSection: '4. Pasgemaak SVG Ikoon Stel (26 Ikone met Micro-animasies)',
    componentsSection: '5. Herbruikbaar Basis UI Komponente',
  },
};

export const afNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Het misluk na Laai Bladsy",
  errorLoadFallback: "KuroTube encountered 'n fout laai... die interface. Tik die knoppie onder na probeer weer.",
  actionRetry: "Herlaai",
  bootFailedTitle: "Het misluk na Begin KuroTube",
  bootReload: "Herlaai",
  shareTitle: "Deel",
  voicePermissionDenied: "Mikrofoon toestemming geweier",
  voiceNoMatch: "Geen spraak match",
  voiceTimeout: "Spraak timeout",
  voiceAudioError: "Oudio opname fout",
  voiceNetworkError: "Netwerk fout",
  voiceUnknownError: "Spraak fout {error}",
  voiceRecognizerUnavailable: "Spraak recognition nie beskikbaar nie",
  voiceStartFailed: "Het misluk na begin spraak recognizer",
  chooserAll: "Kies Lêer (Video, Photo, Oudio, Document)",
  chooserVideoOrImage: "Kies Video of Beeld",
  chooserVideo: "Kies Video",
  chooserAudio: "Kies Oudio Lêer",
  chooserSubtitle: "Kies Onderskrif Lêer",
  chooserImage: "Kies Beeld / GIF",
  chooserFile: "Kies Lêer",
  assetMissingError: "Bundled index.html nie gevind in assets.",
  appLoadErrorPrefix: "Het misluk na laai application: {detail}",
  appUnresponsiveError: "Application inhoud is nie responding.",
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

export const afVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]",
      "timestamp": "2 uur gelede"
    },
    "v2": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Clarity Test",
      "timestamp": "5 uur gelede"
    },
    "v3": {
      "title": "Sintel 4K Master — Open Fantasy Short Film [60FPS]",
      "timestamp": "1 dag gelede"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "2 dae gelede"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Ateljee Symphonic Concert",
      "timestamp": "3 dae gelede"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "4 dae gelede"
    },
    "v7": {
      "title": "Spring — Mountain Fantasy Animated Short Film [4K]",
      "timestamp": "5 dae gelede"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 week gelede"
    },
    "v9": {
      "title": "Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1 week gelede"
    },
    "h1": {
      "title": "Sintel 4K Master — Open Animation Feature & Key Scenes",
      "timestamp": "2 dae gelede",
      "description": "Official open-source fantasy animated film presented in 4K with multilingual subtitle support.",
      "likesFormatted": "28,4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "Gister",
      "description": "Open-source animated short film in 4K 60FPS for KuroTube playback benchmarking.",
      "likesFormatted": "42,1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4 dae gelede",
      "description": "Poetic animated short set in misty mountains with cinematic volumetric lighting.",
      "likesFormatted": "9,8K"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "2 uur gelede",
      "description": "Native 240 FPS technical motion test for checking frame smoothness and player responsiveness.",
      "likesFormatted": "31,2K"
    },
    "bv1": {
      "title": "KuroTubeStudio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "22 uur gelede",
      "description": "Open-source 4K 60FPS animated showcase.",
      "likesFormatted": "24,6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Ateljee Master Symphony Concert HD",
      "timestamp": "7 dae gelede",
      "description": "Orchestral music performance with crystal-clear ateljee audio.",
      "likesFormatted": "41,0K"
    },
    "bv3": {
      "title": "Behind The Scenes: Caminandes Rigging & Animation Workflow",
      "timestamp": "10-28",
      "description": "Open 3D character rigging, lighting, and compositing breakdown.",
      "likesFormatted": "8,2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Ateljee Chill Session",
      "timestamp": "10-20",
      "description": "Relaxing acoustic music for studying and working with crisp audio.",
      "likesFormatted": "53,9K"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Open sci-fi VFX film production showcase in 4K resolution.",
      "likesFormatted": "14,1K"
    },
    "bv6": {
      "title": "Open Film Archive: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Foundation open-source film project in HD resolution.",
      "likesFormatted": "4,7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official NASA 4K 50FPS documentary footage from Earth orbit.",
      "likesFormatted": "67,3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "Gister",
      "description": "Marine wildlife footage in crisp HD quality.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Documentary of glacial landscapes and polar climate dynamics.",
      "likesFormatted": "1,9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Ocean waves and serene coastal scenery in HD resolution.",
      "likesFormatted": "38,5K"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 jaar gelede",
      "description": "Archive of open-licensed 4K 60FPS animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 jaar gelede",
      "description": "Indonesian and Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 maande gelede",
      "description": "Lighthearted comedy animation suitable for all ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 maande gelede",
      "description": "Story of a shepherd and forest spirits in misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "1 dag gelede",
      "description": "High frame rate 240 FPS test in vertical Shorts format.",
      "likesFormatted": "5,4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3 dae gelede",
      "description": "Native 120 FPS fast-action clip for vertical clarity testing.",
      "likesFormatted": "3,9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 dae gelede",
      "description": "Open-licensed high-resolution vertical coastal footage.",
      "likesFormatted": "2,1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Presented in high gehalte op KuroTube. Jou laaste terugspeel position is gestoor outomaties so jy kan resume anytime.",
    "feedLikesFormatted": "24,8K",
    "latestReleaseTitle": "Nuutste KuroTube Video Release [Ateljee Vertoning]",
    "streamTitle": "KuroTube Stream — Video #{id}",
    "justNowTimestamp": "Net nou",
    "defaultDescription": "Amptelik KuroTube uitsending met automatic plaaslik-berging terugspeel position nasporing.",
    "defaultLikesFormatted": "12,4K"
  }
};

export const afLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Bepalings van Diens",
    "subtitle": "Governing rules vir met die KuroTube stroom platform, virtueel rewards, en skepper tools.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Deur accessing of met KuroTube, jy agree na comply met these Bepalings van Diens en alle applicable plaaslik laws.",
          "Jy moet wees by least 13 years old (or die minimum digital toestemming age in jou jurisdiction) of gebruik 'n supervised Kids Profiel managed deur 'n parent of guardian."
        ]
      },
      "user-content": {
        "heading": "2. Skepper Inhoud & Intellectual Property",
        "paragraphs": [
          "Creators retain ownership van oorspronklik anime animasies, covers, vlogs, onderskrifte, en opmerkings they laai op na KuroTube.",
          "Jy grant KuroTube 'n non-exclusive lisensie na host, transcode, onderskrif, watermark (when enabled deur jy), en distribute jou published videos oor feeds en embeds.",
          "Do nie laai op ongemagtig copyrighted episodes, malware, of misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtueel KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins en Kyk-Tyd EXP is 100% virtueel points verdien deur gemeenskap participation en kyk aktiwiteit. They carry nul real-money monetary waarde en cannot wees bought, sold, transferred externally, of redeemed vir cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Rekeninge violating our Gemeenskap Guidelines of bypassing recipient Anti-Harassment voorkeure mag face inhoud removal, opmerking restriction, temporary suspension, of permanent ban, subject na our in-toep Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Ondersteuning Kontak",
        "paragraphs": [
          "Vir bepalings inquiries of notices, kontak support@kurotube.app of dien in 'n in-toep rapporteer via Instellings -> Hulp en Beleid -> Stuur Terugvoer."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privaatheid Beleid",
    "subtitle": "Transparent disclosure van how KuroTube handles rekening profiles, voorkeure, plaaslik berging, en sekuriteit data.",
    "sections": {
      "data-collected": {
        "heading": "1. Inligting Jy Provide & Plaaslik-Eerste Berging",
        "paragraphs": [
          "KuroTube stores jou rekening profiel (bynaam, avatar, gender, datum van birth, bio, UID), instellings oor alle 12 core categories en Gevorderd tabs, kyk geskiedenis, speellyste, en vanlyn af aflaaie locally op jou toestel met IndexedDB en localStorage.",
          "Toestel-bound instellings (SD kaart selection en plaaslik kas cleanup timestamps) remain strictly op hierdie toestel en nooit overwrite ander toestelle."
        ]
      },
      "privacy-controls": {
        "heading": "2. Jou Privaatheid & Safety Controls",
        "paragraphs": [
          "Jy beheer sigbaarheid van subscriptions, gehou van videos, en speellyste, Incognito browsing modus, Geskiedenis Outo-Vee uit windows (7/30/90 dae), Privaat Vault Speld locking, DM slim filters, sleutelwoord blocklists, en Anti-Harassment restrictions.",
          "Rekening Sekuriteit Kennisgewings remain enabled deur verstek en kan steeds waarskuwing jy tydens Do Nie Disturb so ongemagtig aktiwiteit is nooit hidden."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Jy mag export 'n voltooi JSON rugsteun of OPML subscriptions lêer anytime in Instellings -> Gevorderd -> Data en berging, of maak skoon toep kas spasie sonder affecting vanlyn af videos.",
          "Privaatheid en Data Beskerming questions mag wees sent na privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Gemeenskap Guidelines",
    "subtitle": "Keeping KuroTube welcoming, spoiler-veilig, en respectful vir anime fans en creators.",
    "sections": {
      "respect": {
        "heading": "1. Wees Respectful & Nul Harassment",
        "paragraphs": [
          "Geen hate spraak, doxxing, targeted harassment, of unwanted explicit DMs. Creators kan restrict opmerkings, opinions, en privaat messages na Followed rekeninge of block abusive gebruikers."
        ]
      },
      "spoilers": {
        "heading": "2. Merker Anime & Manga Spoilers",
        "paragraphs": [
          "Altyd skakel die Spoiler merker op opmerkings, danmaku, of gemeenskap posts containing recent episode plot twists so Spoiler Guard kan protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Rapporteer violations directly van enige video, opmerking, of klets, of kontak safety@kurotube.app. Enforcement warnings en removals kan wees appealed cleanly binne Skepper Ateljee."
        ]
      }
    }
  }
};

export const afZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime reeks, AMVs, sakuga breakdowns, en nuutste episode reviews.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Reeks",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Aanbevelings"
      }
    },
    "animation": {
      "name": "Animasie",
      "description": "Oorspronklik 2D/3D animasie, CGI, character rigging, en independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animasie",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Kort video's"
      }
    },
    "music": {
      "name": "Musiek",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, en oorspronklik arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Voorblad & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Dance",
      "description": "Idol dance covers, traditional Nusantara dances, en modern street freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Dance Voorblad",
        "traditional-dance": "Traditional Dance",
        "freestyle": "Freestyle & Street"
      }
    },
    "games": {
      "name": "Speletjies",
      "description": "Exciting gameplay, boss fight guides, lore deep-dives, en esports highlights.",
      "tagline": "Esports, Lore & Speel",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "speletjie-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Popular science, astronomy, cultural geskiedenis, Japanese taal, en logic.",
      "tagline": "Science, Geskiedenis & Lang",
      "subCategories": {
        "science-space": "Science & Spasie",
        "history-culture": "Geskiedenis & Culture",
        "language": "Taal Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget reviews, en practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Ontwerp & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Daagliks vlogs, aesthetic desk setups, productivity routines, en travel.",
      "tagline": "Vlog, Setup & Travel",
      "subCategories": {
        "daily-vlog": "Daagliks Vlog",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen recipes, street food, Japanese desserts, en matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Tuis Recipes",
        "japanese-asian-food": "Japanese & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat moments, oseaan & seekat aquariums, en wildlife education.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Fitness workouts, badminton, oggend runs, en match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie kort films, cinematography breakdowns, en cinema kleur grading.",
      "tagline": "Cinema, Ateljee & Indie",
      "subCategories": {
        "short-film": "Kort Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Alle",
    "anime": "Anime",
    "animation": "Animasie",
    "music": "Musiek",
    "games": "Speletjies",
    "knowledge": "Science",
    "technology": "Tech",
    "food": "Food",
    "film": "Film",
    "new_creators": "Nuwe Creators"
  }
};

export const afSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Rekening Profiel",
    "time-management": "Tyd Bestuur",
    "notification": "Kennisgewing",
    "message-settings": "Boodskap Instellings",
    "other-settings": "Ander Instellings",
    "quality": "Gehalte",
    "playback": "Terugspeel",
    "data-saving": "Data Stoor",
    "downloads": "Aflaaie",
    "livestream": "Livestream",
    "accessibility": "Toeganklikheid",
    "help-and-policy": "Hulp en Beleid"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Laai op, square-crop, of verwyder profiel beeld (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Bynaam",
      "description": "2–24 characters, profanity-filtered, 7-dag cooldown tussen veranderinge."
    },
    "S01-03": {
      "label": "Gender",
      "description": "Kies Male, Female, Non-binary, of Prefer nie na say."
    },
    "S01-04": {
      "label": "Datum van Birth",
      "description": "Accessible datum picker; geen toekoms dates; asks confirmation op change."
    },
    "S01-05": {
      "label": "Persoonlik Signature",
      "description": "Multiline bio op na 120 characters met regstreeks counter."
    },
    "S01-06": {
      "label": "UID (Unique Identification)",
      "description": "Lees-slegs rekening identifier met een-tik kopieer knoppie."
    },
    "S01-07": {
      "label": "QR Kode Profiel",
      "description": "Vanlyn af-capable profiel QR kode met stoor, deel, en kopieer skakel."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Daagliks, weekliks, en maandeliks kyk-tyd chart met per-kategorie split en accessible data table."
    },
    "S02-02": {
      "label": "Remind my wanneer it's bedtime",
      "description": "Soft wind-af prompt tydens jou sleep venster met 10-min snooze en dismiss."
    },
    "S02-03": {
      "label": "Remind my na neem 'n break",
      "description": "Pauses aktief terugspeel by chosen interval (15–90 min) met Resume of Dismiss."
    },
    "S02-04": {
      "label": "Kort video's Voer Limiet",
      "description": "Shows Tako stop kaart wanneer daagliks Kort video's kyk tyd reaches limiet."
    },
    "S03-01": {
      "label": "Master Skakelaar",
      "description": "Opens toestel OS of browser kennisgewing toestemming instellings."
    },
    "S03-02": {
      "label": "Do Nie Disturb",
      "description": "Silences non-kritiek kennisgewings terwyl keeping Rekening Sekuriteit alerts aktief."
    },
    "S03-03": {
      "label": "Interaction Kennisgewing [like, opmerking, @]",
      "description": "Receive kennisgewings wanneer gebruikers soos, opmerking, of @mention jou inhoud."
    },
    "S03-04": {
      "label": "Geskeduleerde Digest",
      "description": "Bundle opdaterings in 'n geskeduleerde kennisgewing digest."
    },
    "S03-05": {
      "label": "Subscriptions",
      "description": "Notify wanneer subscribed creators laai op nuwe videos of premieres."
    },
    "S03-06": {
      "label": "Anime/Drama Opdatering Reminders",
      "description": "Notify wanneer tracked anime of drama releases los."
    },
    "S03-07": {
      "label": "Reeks Opdatering Reminders",
      "description": "Notify op nuwe episodes of seasons vir followed reeks."
    },
    "S03-08": {
      "label": "Soek Inhoud Opdatering Reminders",
      "description": "Alerts vir gestoor soek topics en nuwe matching oplaaie."
    },
    "S03-09": {
      "label": "Ander Inskrywing/Geskeduleerde Reminders",
      "description": "Additional reminders van followed kanale en premieres."
    },
    "S03-10": {
      "label": "Aanbevole Videos",
      "description": "Curated video aanbevelings matching jou interests."
    },
    "S03-11": {
      "label": "Aanbevole Ways na Skep",
      "description": "Skepper inspiration, trending templates, en remix challenges."
    },
    "S03-12": {
      "label": "Aktiwiteit op My Kanaal",
      "description": "Intekenaar milestones, gemeenskap betrokkenheid, en kanaal mentions."
    },
    "S03-13": {
      "label": "Aktiwiteit op My Opmerkings",
      "description": "Antwoorde, skepper hearts, en hou van op opmerkings jy posted."
    },
    "S03-14": {
      "label": "Promotional Inhoud en Offers",
      "description": "Opt-in slegs announcements vir seasonal events en uitgestalte campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify wanneer nog 'n skepper of gebruiker @mentions jou handle."
    },
    "S03-16": {
      "label": "Product Opdaterings",
      "description": "Feature releases, improvements, en platform announcements."
    },
    "S03-17": {
      "label": "Kyk op TV",
      "description": "Kennisgewings wanneer casting of pairing met Slim TV toestelle."
    },
    "S03-18": {
      "label": "Deaktiveer Sounds & Vibrations",
      "description": "Wys silent kennisgewings sonder kennisgewing chimes of haptic vibration."
    },
    "S03-19": {
      "label": "Nou Playing",
      "description": "Wys persistent media beheer kennisgewing tydens agtergrond terugspeel."
    },
    "S03-20": {
      "label": "Others Reusing My Inhoud",
      "description": "Notify wanneer kykers skep knipsels, reactions, of duets van jou videos."
    },
    "S03-21": {
      "label": "Laai op Diens Kennisgewings",
      "description": "Alerts vir laai op completion, encoding readiness, en preflight QA resultate."
    },
    "S03-22": {
      "label": "Waarde-Added Diens Kennisgewings",
      "description": "Skepper badges, seasonal mission rewards, en virtueel munt opdaterings."
    },
    "S03-23": {
      "label": "Rekening Sekuriteit Kennisgewing",
      "description": "Kritiek alerts vir nuwe toestel logins, password/PIN veranderinge, en MFA."
    },
    "S03-24": {
      "label": "In-Toep Bo Banier Reminder",
      "description": "Vertoon non-blocking bo kennisgewing banners terwyl browsing binne KuroTube."
    },
    "S04-01": {
      "label": "Kennisgewing",
      "description": "Aktiveer of demp incoming direct boodskap en klets room kennisgewings."
    },
    "S04-02": {
      "label": "Direct Messages Slim Filter",
      "description": "Outomaties filter spam, verdagte links, en onbekend sender bursts."
    },
    "S04-03": {
      "label": "Bestuur Verstek Boodskap Blocklist Sleutelwoorde",
      "description": "Voeg by, skakel, verwyder, of herstel sleutelwoorde that outomaties versteek matching messages."
    },
    "S04-04": {
      "label": "Antwoorde & @",
      "description": "Kies who kan notify of reach jy via antwoorde en @mentions."
    },
    "S04-05": {
      "label": "Hou van",
      "description": "Kies whose hou van trigger kennisgewings op jou videos en opmerkings."
    },
    "S04-06": {
      "label": "Nuwe Volgers",
      "description": "Recent Kennisgewing, Nooit, of Remind My summary vir nuwe volgers."
    },
    "S04-07": {
      "label": "Vou toe Mentioned Gebruiker Messages",
      "description": "Vou toe multi-mention thread messages in compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Bestuur",
      "description": "Aansig en unblock geblokkeer gebruikers; synced directly met Privaatheid geblokkeer gebruikers."
    },
    "S04-09": {
      "label": "Anti-Harassment Kennisgewing",
      "description": "Separately restrict who kan plasing opmerkings, opinions, of stuur privaat messages."
    },
    "S05-01": {
      "label": "Maak skoon Berging Spasie",
      "description": "Reclaim cached thumbnails en temp data sonder vee uit aflaaie of rekening."
    },
    "S05-02": {
      "label": "Beeld Watermark Instellings",
      "description": "Kies Disabled, Middel van Beeld, of Regs Onder vir exported/shared beelde."
    },
    "S05-03": {
      "label": "Outo-Prepare Installasie Packages op Wi-Fi",
      "description": "Pre-stage toep shell opdaterings slegs wanneer connected na unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Outo-Jump",
      "description": "Aanbod 'n explicit banier prompt wanneer jy paste/focus met 'n KuroTube skakel."
    },
    "S05-05": {
      "label": "Screenshot Quick Sharing",
      "description": "Quick deel knoppie na speler raam capture (respects Vault/Incognito rules)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Outo-pause terugspeel na Disabled, 15, 30, 60, 120 min, of Pasgemaak duur."
    },
    "S06-01": {
      "label": "Video Gehalte op Mobile Networks",
      "description": "Outo (Aanbevole), Hoër Prent Gehalte, of Data Saver op cellular data."
    },
    "S06-02": {
      "label": "Video Gehalte op Wi-Fi",
      "description": "Submenu radio: Outo (Aanbevole), Hoër Prent Gehalte, of Data Saver."
    },
    "S06-03": {
      "label": "Oudio Gehalte",
      "description": "Kies Hoër Oudio Gehalte of Normal oudio stream preference."
    },
    "S07-01": {
      "label": "Outospeel Volgende Video",
      "description": "Outomaties advance na die volgende video of episode wanneer terugspeel finishes."
    },
    "S07-02": {
      "label": "Dubbel-Tik na Seek",
      "description": "Seek interval van 5 na 60 sekondes (stap 5s), gebruik vir dubbel-tik en arrow keys."
    },
    "S07-03": {
      "label": "Zoem na Fit Skerm",
      "description": "Verstek video aspect modus fills die viewport sonder black letterbox bars."
    },
    "S07-04": {
      "label": "Prent-in-Prent",
      "description": "Allow floating Prent-in-Prent terugspeel where ondersteun deur jou browser/device."
    },
    "S08-01": {
      "label": "Data Stoor Modus",
      "description": "Master skakelaar applying data-conscious caps oor stroom en aflaaie."
    },
    "S08-02": {
      "label": "Reduce Slim Laai af Gehalte",
      "description": "Cap aanbevole agtergrond slim aflaaie na 360p."
    },
    "S08-03": {
      "label": "Reduce Laai af Gehalte",
      "description": "Outomaties cap vanlyn af aflaaie na 480p of laer."
    },
    "S08-04": {
      "label": "Slegs Laai af oor Wi-Fi of Unrestricted Data",
      "description": "Pause aflaaie op metered cellular networks unless explicitly overridden."
    },
    "S08-05": {
      "label": "Laai op oor Wi-Fi Slegs",
      "description": "Queue skepper video oplaaie op cellular networks tot Wi-Fi is beskikbaar."
    },
    "S08-06": {
      "label": "Muted Terugspeel as Feeds oor Wi-Fi Slegs",
      "description": "Deaktiveer mobile-data animated hover/inline previews; laai op Wi-Fi slegs."
    },
    "S08-07": {
      "label": "Kies Gehalte vir Elke Video",
      "description": "Prompt gehalte choice op cellular terugspeel instead van met verstek outo."
    },
    "S08-08": {
      "label": "Mobile Data Usage Reminder",
      "description": "Notify wanneer high-bitrate stroom uses significant cellular data."
    },
    "S08-09": {
      "label": "Reduce Video Gehalte",
      "description": "Cap terugspeel bitrate/resolution dynamically na conserve bandwidth."
    },
    "S09-01": {
      "label": "Laai af Gehalte",
      "description": "Verstek vanlyn af resolusie: 144p, 240p, 360p, 480p, 720p, 1080p, of 1440p."
    },
    "S09-02": {
      "label": "Laai af oor Wi-Fi Slegs",
      "description": "Require Wi-Fi verbinding voor begin nuwe video aflaaie."
    },
    "S09-03": {
      "label": "Aanbevole Aflaaie",
      "description": "Allow KuroTube na suggest of queue slim vanlyn af picks op Wi-Fi."
    },
    "S09-04": {
      "label": "Gebruik SD Kaart",
      "description": "Stoor vanlyn af videos na removable SD berging wanneer beskikbaar op Android."
    },
    "S09-05": {
      "label": "Vee uit Alle Aflaaie",
      "description": "Verwyder alle vanlyn af videos met confirmation prompt showing telling en freed grootte."
    },
    "S09-06": {
      "label": "Beskikbaar Berging",
      "description": "Visual balk van Internal Berging (and SD Kaart as present) met real berging quota."
    },
    "S10-01": {
      "label": "Hou vas vir Resensie",
      "description": "Outomaties hou vas flagged of potentially inappropriate regstreeks klets messages."
    },
    "S10-02": {
      "label": "Bo Fans (Leaderboard)",
      "description": "Vertoon Bo Fans leaderboard tydens regstreeks streams en kanaal premieres."
    },
    "S10-03": {
      "label": "Kyk Tyd XP",
      "description": "Verdien en award regstreeks kyk-tyd EXP toward seasonal badges."
    },
    "S10-04": {
      "label": "Superchat & Plakker Celebrations",
      "description": "Wys celebratory animasies vir virtueel superchat stickers in regstreeks klets."
    },
    "S11-01": {
      "label": "Toeganklikheid Speler",
      "description": "Keep speler controls visible longer met maak skoon focusable skip/caption controls."
    },
    "S12-01": {
      "label": "Hulp",
      "description": "Open Hulp Middel FAQ met instant soek en topic guides."
    },
    "S12-02": {
      "label": "KuroTube Privaatheid Beleid",
      "description": "Lees how KuroTube protects jou rekening, plaaslik data, en privaatheid controls.",
      "submenuGroupLabel": "Inligting Middel"
    },
    "S12-03": {
      "label": "KuroTube Bepalings van Diens",
      "description": "Resensie usage rules, skepper ownership, en virtueel munt guidelines.",
      "submenuGroupLabel": "Inligting Middel"
    },
    "S12-04": {
      "label": "Stuur Terugvoer",
      "description": "Stuur bug verslae of suggestions directly na die database vir Admin resensie.",
      "submenuGroupLabel": "Inligting Middel"
    },
    "S12-05": {
      "label": "Oor KuroTube",
      "description": "Toep weergawe, build hash, open-source licenses, PWA install, en Gemeenskap Guidelines.",
      "submenuGroupLabel": "Inligting Middel"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Rekening",
      "description": "Sub-profiles, connected identiteit, en deletion status"
    },
    "adv-appearance": {
      "title": "Voorkoms",
      "description": "Donker, Lig, AMOLED, High Kontras, Tema Ateljee & motion"
    },
    "adv-language-region": {
      "title": "Taal",
      "description": "Toep taal en AI plasing vertaling"
    },
    "adv-player": {
      "title": "Speler",
      "description": "Spoed, lus, remappable keyboard shortcuts, en gestures"
    },
    "adv-audio": {
      "title": "Oudio",
      "description": "SFX, equalizer presets, volume normalization, en oudio snellers"
    },
    "adv-subtitles": {
      "title": "Onderskrifte",
      "description": "Onderskrif sizing, agtergrond opacity, bilingual, SDH, AD & Teken Taal"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, spoed, en Spoiler Guard skakel"
    },
    "adv-background-playback": {
      "title": "Agtergrond terugspeel",
      "description": "Oudio-slegs modus en agtergrond speel controls"
    },
    "adv-data-storage": {
      "title": "Data en berging",
      "description": "Geskiedenis outo-vee uit, kas clearing, performance tier, export/import"
    },
    "adv-notifications": {
      "title": "Kennisgewings",
      "description": "Quiet hours, timezone, frequency caps, en Slim Digest"
    },
    "adv-privacy": {
      "title": "Privaatheid",
      "description": "Incognito, Privaat Vault, subscriptions, hou van, en blocklist"
    },
    "adv-security": {
      "title": "Sekuriteit",
      "description": "Wagwoord, 2FA/TOTP, Passkeys, Toep Sluit Speld, aktief sessies & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Kids Modus, weekliks kids rapporteer, en Shorts/time Speld sluit"
    },
    "adv-about": {
      "title": "Oor",
      "description": "Bepalings, Privaatheid Beleid, Gemeenskap Guidelines, Terugvoer, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Bynaam moet wees 2 na 24 characters",
    "nicknameProhibited": "Bynaam contains 'n reserved of prohibited word",
    "payloadObject": "Instellings payload moet wees 'n object",
    "invalidGender": "Ongeldig gender selection",
    "futureDob": "Datum van birth cannot wees in die toekoms",
    "signatureMax": "Persoonlik signature max lengte is 120 characters",
    "invalidCertification": "Ongeldig certification status",
    "breakIntervalRange": "Break interval moet wees tussen 5 en 240 minutes",
    "shortsLimitRange": "Kort video's limiet moet wees tussen 5 en 360 minutes",
    "invalidRepliesAudience": "Ongeldig Antwoorde & @ gehoor option",
    "invalidLikesAudience": "Ongeldig Hou van gehoor option",
    "invalidFollowersOption": "Ongeldig Nuwe Volgers option",
    "invalidFieldAudience": "Ongeldig {field} gehoor waarde",
    "invalidBlocklistArray": "Ongeldig blocklist sleutelwoorde array",
    "invalidWatermark": "Ongeldig watermark placement",
    "invalidDefaultImageQuality": "Ongeldig verstek beeld gehalte",
    "invalidTimerOption": "Ongeldig timer option",
    "customTimerRange": "Pasgemaak timer minutes moet wees tussen 1 en 600",
    "invalidSleepReminder": "Ongeldig sleep reminder option",
    "invalidMobileQuality": "Ongeldig mobile netwerk gehalte",
    "invalidWifiQuality": "Ongeldig Wi-Fi gehalte",
    "invalidAudioQuality": "Ongeldig oudio gehalte",
    "doubleTapRange": "Dubbel-tik seek moet wees 5 na 60 sekondes (stap 5)",
    "invalidSingleColAutoplay": "Ongeldig enkel-column outospeel option",
    "invalidHomepageAutoplay": "Ongeldig tuisblad outospeel option",
    "invalidPipSize": "Ongeldig PiP grootte option",
    "invalidAudioDynamic": "Ongeldig oudio dynamic modus",
    "invalidColorFilter": "Ongeldig kleur filter modus",
    "invalidDownloadRes": "Ongeldig laai af resolusie",
    "invalidHideControlsDelay": "Ongeldig versteek speler controls delay",
    "invalidThemeMode": "Ongeldig tema modus",
    "invalidMotionMode": "Ongeldig motion modus",
    "invalidLanguage": "Ongeldig taal selection",
    "invalidAiTranslation": "Ongeldig AI vertaling setting",
    "fontScaleRange": "Font skaal moet wees tussen 85% en 200%",
    "unknownGroup": "Onbekend instellings groep: {groupId}"
  }
};

export const afHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "How na Registreer 'n Nuwe Rekening en Authenticate op KuroTube",
    "summary": "KuroTube offers flexible onboarding vir nuwe kykers. Jy kan registreer 'n amptelik rekening met geverifieer Google teken-in integration of blaai inhoud onmiddellik via Gas Modus sonder registering op voor.",
    "prerequisites": "'n aktief internet verbinding en 'n aktief Google rekening as jy wil na sinkroniseer data oor toestelle.",
    "notes": "Vir Gas Modus gebruikers, alle data is stored locally op jou toestel. Jy kan skakel 'n amptelik Google rekening anytime in Rekening Instellings sonder losing plaaslik kyk geskiedenis.",
    "steps": [
      {
        "title": "Open die Gebruiker Navigasie Kieslys",
        "description": "Op die KuroTube tuis bladsy, tik die Gebruiker Profiel ikoon in die bo-regs corner of swiep van die links edge na open die navigasie laai.",
        "keywords": [
          "Gebruiker Profiel",
          "Laai Kieslys",
          "KuroTube"
        ]
      },
      {
        "title": "Kies Jou Verifikasie Metode",
        "description": "Tik Teken in met Google vir automatic sinkroniseer via Google Credential Manager, of tik Blaai soos Gas as jy wil na begin kyk videos onmiddellik sonder credentials.",
        "keywords": [
          "Teken in met Google",
          "Credential Manager",
          "Gas Modus"
        ]
      },
      {
        "title": "Bevestig Toestemming en Rekening Magtiging",
        "description": "Volg die Een-Tik Teken In magtiging prompt. Eenkeer verifikasie completes, jou profiel becomes aktief met toegang na geskiedenis en speellyste.",
        "keywords": [
          "Een-Tik Teken In",
          "Rekening Magtiging",
          "Gebruiker Profiel"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Guide na Werk by Vertoon Naam, Gebruiker Handle, en Kanaal Avatar Photo",
    "summary": "Elke skepper en anime fan op KuroTube kan pas aan their kanaal identiteit na build 'n distinct en recognizable presence in die gemeenskap.",
    "prerequisites": "Signed-in gebruiker rekening met 'n 1:1 JPG, PNG, of WebP beeld vir die avatar.",
    "notes": "Kanaal handle veranderinge is limited na twee keer elke 14 dae na keep jou kanaal links consistent.",
    "steps": [
      {
        "title": "Open Jou Kanaal Bladsy",
        "description": "Tik die Profiel oortjie in die onder navigasie balk, then kies Jou Kanaal.",
        "keywords": [
          "Profiel",
          "Jou Kanaal",
          "Identiteit"
        ]
      },
      {
        "title": "Open die Identiteit Editing Vorm",
        "description": "Tik Redigeer Profiel onder jou kanaal naam kaart na open die profiel editor.",
        "keywords": [
          "Redigeer Profiel",
          "Vorm"
        ]
      },
      {
        "title": "Opdatering Besonderhede en Laai op 'n Nuwe Avatar",
        "description": "Voer in 'n nuwe Vertoon Naam en unique Kanaal Handle (@username format). Tik die kamera ikoon op jou profiel prent na kies 'n nuwe avatar van jou toestel.",
        "keywords": [
          "Vertoon Naam",
          "Kanaal Handle",
          "Avatar"
        ]
      },
      {
        "title": "Stoor Jou Veranderinge",
        "description": "Resensie jou bio text en selected photo, then tik Stoor Veranderinge. Opdaterings apply onmiddellik oor KuroTube.",
        "keywords": [
          "Stoor Veranderinge",
          "KuroTube Netwerk"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Wagwoord Herstel Procedure en Handling Locked Rekeninge",
    "summary": "As jy forget jou wagwoord of jou rekening is tydelik locked vir safety, KuroTube provides encrypted e-pos-based self-diens herstel.",
    "prerequisites": "Toegang na die inbox van die e-pos adres registered op jou KuroTube rekening.",
    "notes": "As die herstel e-pos is nie in jou primary inbox, kontroleer jou Spam of Promotions folder.",
    "steps": [
      {
        "title": "Open Rekening Herstel",
        "description": "Op die teken-in dialoog, tik die Vergeet Wagwoord? skakel beneath die invoer veld.",
        "keywords": [
          "Vergeet Wagwoord?",
          "Rekening Herstel"
        ]
      },
      {
        "title": "Stuur 'n Herstel Skakel Versoek",
        "description": "Voer in jou registered e-pos adres en tik Stuur Herstel Skakel.",
        "keywords": [
          "Registered E-pos",
          "Stuur Herstel Skakel"
        ]
      },
      {
        "title": "Verify Met die Sekuriteit Skakel",
        "description": "Open jou e-pos toep, locate die amptelik boodskap van KuroTeam Sekuriteit, en klik die verifikasie skakel binne its 15-minute validity venster.",
        "keywords": [
          "KuroTeam Sekuriteit",
          "Verifikasie Skakel",
          "15-Minute Expiry"
        ]
      },
      {
        "title": "Skep 'n Strong Nuwe Wagwoord",
        "description": "Kies 'n nuwe wagwoord met by least 8 characters combining uppercase letters, numbers, en special symbols.",
        "keywords": [
          "Strong Wagwoord",
          "8 Characters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Veelvoudig Rekeninge en Switching Skepper Kanaal Profiles",
    "summary": "Gebruikers managing veelvoudig anime kanale (such soos musiek curation en speletjies kanale) kan skakelaar profiles seamlessly sonder repeatedly signing out en terug in.",
    "notes": "Kennisgewing voorkeure is managed independently vir elke kanaal profiel.",
    "steps": [
      {
        "title": "Open die Rekening Switcher",
        "description": "Open die navigasie laai, then tik die small arrow volgende na jou primary profiel naam.",
        "keywords": [
          "Laai",
          "Rekening Switcher",
          "Primary Profiel"
        ]
      },
      {
        "title": "Kies 'n Rekening of Voeg by 'n Nuwe Een",
        "description": "Tik nog 'n gestoor kanaal profiel van die list, of tik Voeg by Rekening na skakel 'n additional rekening.",
        "keywords": [
          "Voeg by Rekening",
          "Kanaal List"
        ]
      },
      {
        "title": "Bevestig Sessie Skakelaar",
        "description": "KuroTube onmiddellik loads die opstelling, geskiedenis, en toestemmings van die chosen kanaal.",
        "keywords": [
          "Sessie Skakelaar",
          "Toestemmings"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "How na Verify 'n Nuwe E-pos Adres Na Registrasie",
    "summary": "Verifying jou e-pos lets jy recover jou rekening, receive sekuriteit alerts, en ontsluit volle laai op en opmerking features op KuroTube.",
    "notes": "Verifikasie links remain geldig vir 24 hours en kan wees resent van Rekening Instellings.",
    "steps": [
      {
        "title": "Kontroleer Jou Registered E-pos Inbox",
        "description": "Open die inbox van jou registered e-pos en look vir die amptelik KuroTube E-pos Confirmation boodskap.",
        "keywords": [
          "E-pos Verifikasie",
          "Inbox"
        ]
      },
      {
        "title": "Klik Bevestig of Voer in die Kode",
        "description": "Tik Verify Nou binne die e-pos of voer in die 6-digit confirmation kode in die toep verifikasie dialoog.",
        "keywords": [
          "Confirmation Kode",
          "Verify Nou"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Rules vir Choosing 'n Unique @username Handle en Pasgemaak Kanaal Skakel",
    "summary": "Kanaal handles let kykers vind jou kanaal directly met 'n @ prefix en gee jy 'n clean pasgemaak kort URL.",
    "notes": "Previously gebruik handles is released na 'n 14-dag cooldown tydperk.",
    "steps": [
      {
        "title": "Open Handle Instellings in Redigeer Profiel",
        "description": "Gaan na Profiel > Redigeer Profiel en locate die Kanaal Handle veld.",
        "keywords": [
          "Kanaal Handle",
          "Kort URL"
        ]
      },
      {
        "title": "Gebruik Stelsel-Allowed Characters",
        "description": "Gebruik 3 na 30 characters met lowercase letters, numbers, dots, underscores, of hyphens sonder spaces.",
        "keywords": [
          "Allowed Characters",
          "Unique Gebruikersnaam"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Laai op en Customizing Jou Skepper Kanaal Kop Banier",
    "summary": "'n kanaal banier provides wide visual branding by die bo van jou kanaal bladsy oor phones en tablets.",
    "prerequisites": "Prepare 'n beeld by least 2048x1152 pixels met belangrik text centered in die veilig area.",
    "steps": [
      {
        "title": "Open Bestuur Kanaal",
        "description": "Gaan na Jou Kanaal en tik Redigeer Profiel of die pencil ikoon op die banier area.",
        "keywords": [
          "Kanaal Banier",
          "Redigeer Profiel"
        ]
      },
      {
        "title": "Kies en Crop die Banier Beeld",
        "description": "Pick 'n beeld van jou galery, adjust die crop so die core artwork fits mobile viewports, en tik Stoor.",
        "keywords": [
          "Crop Banier",
          "Veilig Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Descriptions, Release Schedules, en Social Media Links",
    "summary": "Filling out die Oor afdeling helps nuwe kykers understand jou anime inhoud focus en vind jou amptelik gemeenskap links.",
    "steps": [
      {
        "title": "Open die Oor Veld in Redigeer Profiel",
        "description": "Gaan na Profiel > Redigeer Profiel en rol na Kanaal Beskrywing.",
        "keywords": [
          "Kanaal Bio",
          "Oor Kanaal"
        ]
      },
      {
        "title": "Voeg by Amptelik Links en Stoor",
        "description": "Write jou kanaal summary en voeg by op na 5 geverifieer external links such soos X, Discord, of jou skepper site.",
        "keywords": [
          "Social Links",
          "Release Skedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility en Applying vir die Kanaal Geverifieer Badge",
    "summary": "Die geverifieer checkmark confirms die authenticity van amptelik studios, VTubers, anisong musicians, of popular creators op KuroTube.",
    "prerequisites": "By least 10,000 aktief subscribers, 'n voltooi profiel, en consistent oorspronklik oplaaie.",
    "steps": [
      {
        "title": "Kontroleer Eligibility in Skepper Ateljee",
        "description": "Open Profiel > Skepper Ateljee > Verifikasie Status na kontroleer automatic eligibility criteria.",
        "keywords": [
          "Geverifieer Badge",
          "Verifikasie Status"
        ]
      },
      {
        "title": "Dien in die Authenticity Resensie Vorm",
        "description": "Heg aan brand identiteit proof of amptelik portfolio links, en wag 5–7 business dae vir KuroTeam resensie.",
        "keywords": [
          "Authenticity Resensie",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Feature Differences Tussen Gas Modus en Registered Rekeninge",
    "summary": "Understand die differences tussen browsing soos 'n Gas en signing in met 'n amptelik rekening so jy kan kies what suits jou needs.",
    "steps": [
      {
        "title": "Kontroleer Gas Modus Capabilities",
        "description": "In Gas Modus, jy kan freely kyk 60FPS videos, soek inhoud, en keep plaaslik geskiedenis op een toestel.",
        "keywords": [
          "Gas Modus",
          "Plaaslik Geskiedenis"
        ]
      },
      {
        "title": "Ontsluit Volle Features deur Signing In",
        "description": "Teken in na teken in na kanale, plasing Danmaku, gebruik KuroCoin, en sinkroniseer speellyste na die cloud.",
        "keywords": [
          "Amptelik Rekening",
          "Cloud Sinkroniseer"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Gas Modus Geskiedenis en Gestoor Lists na 'n Nuwe Rekening",
    "summary": "Wanneer jy opgradeer van Gas Modus na 'n amptelik rekening, jou recent plaaslik kyk geskiedenis en gestoor lists merge cleanly.",
    "steps": [
      {
        "title": "Teken In van 'n Aktief Gas Sessie",
        "description": "Open die Laai of Profiel terwyl in 'n Gas sessie, then tik Teken In of Registreer.",
        "keywords": [
          "Data Migration",
          "Gas Sessie"
        ]
      },
      {
        "title": "Approve Merging Plaaslik Data",
        "description": "Wanneer prompted, kies Merge Plaaslik Geskiedenis na transfer Kyk Later en toestel geskiedenis na jou rekening.",
        "keywords": [
          "Merge Geskiedenis",
          "Kyk Later"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching Toep Interface Taal Tussen Indonesian en English",
    "summary": "KuroTube supports instant regstreeks taal switching oor die interface sonder herbegin die toep.",
    "steps": [
      {
        "title": "Open Vertoon Instellings",
        "description": "Open Instellings van die sybalk of profiel kieslys, then kies Vertoon & Toep.",
        "keywords": [
          "Taal Instellings",
          "Vertoon & Toep"
        ]
      },
      {
        "title": "Kies Jou Preferred Taal",
        "description": "Kies English of Bahasa Indonesia in die taal selector. Alle navigasie labels en menus opdatering onmiddellik.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "How na Versoek Permanent Rekening Deletion en die 14-Dag Grace Tydperk",
    "summary": "Gebruikers kan permanent vee uit their rekening en persoonlik data met 'n 14-dag grace tydperk protecting against accidental deletion.",
    "notes": "Tydens die 14-dag grace tydperk, jy kan kanselleer deletion anytime deur signing terug in.",
    "steps": [
      {
        "title": "Toegang Deletion Opsies in Instellings",
        "description": "Gaan na Instellings > Rekening & Sekuriteit en rol na die Danger Zone by die onder.",
        "keywords": [
          "Vee uit Rekening",
          "Danger Zone"
        ]
      },
      {
        "title": "Bevestig Deletion Skedule",
        "description": "Tik Versoek Rekening Deletion en voltooi verifikasie. Die rekening enters 'n 14-dag hou vas voor permanent removal.",
        "keywords": [
          "14-Dag Grace Tydperk",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling 'n Rekening Deletion Versoek Voor die Deadline",
    "summary": "As jy change jou mind na scheduling rekening closure, jy kan herstel jou rekening in een tik.",
    "steps": [
      {
        "title": "Teken Terug In die Geskeduleerde Rekening",
        "description": "Teken in met jou e-pos en wagwoord voor die geskeduleerde deletion datum.",
        "keywords": [
          "Kanselleer Rekening Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tik Kanselleer Deletion",
        "description": "Open Instellings > Rekening & Sekuriteit en tik Kanselleer Rekening Deletion na herstel volle services.",
        "keywords": [
          "Rekening Herstel",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Laai af 'n Kopieer van Jou Persoonlik Data en Aktiwiteit Archive",
    "summary": "Data export lets jy terug op kyk geskiedenis, opmerkings, en video metadata in JSON of CSV format.",
    "steps": [
      {
        "title": "Open Privaatheid & Data Instellings",
        "description": "Navigeer na Instellings > Privaatheid & Data en kies Export My Data.",
        "keywords": [
          "Export Data",
          "Persoonlik Archive"
        ]
      },
      {
        "title": "Kies Categories en Laai af Lêer",
        "description": "Kontroleer die data categories na include en tik Skep Archive. 'n laai af skakel is sent na jou geverifieer e-pos.",
        "keywords": [
          "JSON",
          "CSV",
          "Laai af Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking en Changing die Primary E-pos Adres op KuroTube",
    "summary": "Werk by jou primary e-pos ensures sekuriteit alerts en kennisgewings keep arriving as jou old inbox is retired.",
    "steps": [
      {
        "title": "Gaan na Rekening & Sekuriteit Instellings",
        "description": "Open Instellings en kies Registered E-pos by die bo van die Rekening & Sekuriteit oortjie.",
        "keywords": [
          "Change E-pos",
          "Primary E-pos"
        ]
      },
      {
        "title": "Verify Ownership van Old en Nuwe Emails",
        "description": "Bevestig via die OTP sent na jou old e-pos, then klik die activation skakel in jou nuwe inbox.",
        "keywords": [
          "Verify Nuwe E-pos",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profiel Online Status en Gemeenskap Availability",
    "summary": "Jy kan beheer whether die green online indicator dot op jou avatar is visible na creators en vriende.",
    "steps": [
      {
        "title": "Open Profiel Privaatheid Instellings",
        "description": "Gaan na Profiel > Instellings > Privaatheid & Data.",
        "keywords": [
          "Online Status",
          "Profiel Privaatheid"
        ]
      },
      {
        "title": "Skakel Presence Indicator Op of Off",
        "description": "Skakelaar Wys Online Status op of off based op jou privaatheid preference.",
        "keywords": [
          "Green Dot",
          "Privaatheid"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Profiel en Voorkeure Oor Phone en Tablet",
    "summary": "Speellyste, terugspeel vordering, en vertoon voorkeure outomaties sinkroniseer wanneer jy teken in op nog 'n toestel.",
    "steps": [
      {
        "title": "Gebruik die Selfde Google of E-pos Rekening",
        "description": "Verify both toestelle is signed in die identical KuroTube rekening ID.",
        "keywords": [
          "Sinkroniseer",
          "Multi-Toestel"
        ]
      },
      {
        "title": "Pull Af na Verfris Data",
        "description": "Pull af na verfris op Profiel of Tuis na onmiddellik laai jou nuutste kyk vordering.",
        "keywords": [
          "Pull na Verfris",
          "Kyk Vordering"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Jou Rekening Wagwoord Periodically in Sekuriteit Instellings",
    "summary": "Werk by jou wagwoord regularly helps protect skepper rekeninge against credential leaks op derde-party services.",
    "steps": [
      {
        "title": "Open die Change Wagwoord Vorm",
        "description": "Gaan na Instellings > Rekening & Sekuriteit en vind die Change Wagwoord paneel.",
        "keywords": [
          "Change Wagwoord",
          "Rekening Sekuriteit"
        ]
      },
      {
        "title": "Voer in Current en Nuwe Passwords",
        "description": "Voer in jou current wagwoord, type 'n nuwe wagwoord van by least 8 characters en bevestig it, then tik Stoor.",
        "keywords": [
          "Current Wagwoord",
          "Nuwe Wagwoord"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Publiek Profiel Cards op Jou Kanaal Bladsy",
    "summary": "Jou publiek profiel kaart displays intekenaar telling, totaal videos, en 'n kort summary visible na visitors.",
    "steps": [
      {
        "title": "Voorskou Jou Publiek Kanaal",
        "description": "Open Profiel en tik Aansig Kanaal na inspect how visitors sien jou kanaal.",
        "keywords": [
          "Aansig Kanaal",
          "Profiel Kaart"
        ]
      },
      {
        "title": "Adjust Uitleg en Sigbaarheid",
        "description": "Gebruik privaatheid toggles na decide whether jou subscriptions list en gehou van videos appear op publiek tabs.",
        "keywords": [
          "Publiek Tabs",
          "Sigbaarheid"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding 'n Rugsteun Phone Nommer vir Emergency Herstel",
    "summary": "'n aktief mobile phone nommer serves soos 'n fast fallback as jy lose toegang na jou primary e-pos inbox.",
    "steps": [
      {
        "title": "Open Rekening Sekuriteit Instellings",
        "description": "Navigeer na Instellings > Rekening & Sekuriteit en kies Herstel Phone.",
        "keywords": [
          "Phone Nommer",
          "Emergency Herstel"
        ]
      },
      {
        "title": "Verify die 6-Digit SMS Kode",
        "description": "Voer in jou phone nommer met country kode (e.g. +62) en dien in die 6-digit SMS kode.",
        "keywords": [
          "SMS Kode",
          "Country Kode"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Rekening Suspension Notices",
    "summary": "Understand temporary suspension reasons en how na dien in 'n amptelik appeal as 'n restriction was triggered mistakenly.",
    "steps": [
      {
        "title": "Lees die Kennisgewing Reason",
        "description": "Resensie die restriction besonderhede sent na jou registered e-pos of displayed in die teken-in banier.",
        "keywords": [
          "Rekening Suspended",
          "Beleid Violation"
        ]
      },
      {
        "title": "Dien in 'n Appeal via Ondersteuning Vorm",
        "description": "Tik Dien in Appeal en clearly explain die context so moderators kan resensie jou rekening status.",
        "keywords": [
          "Dien in Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Setting Tyd Zone Voorkeure en Premiere Datum Formats",
    "summary": "Tyd zone instellings ensure anime Premiere countdowns en nuwe episode release schedules reflect jou plaaslik tyd accurately.",
    "steps": [
      {
        "title": "Open Vertoon & Toep Instellings",
        "description": "Gaan na Instellings > Vertoon & Toep en locate Tyd Zone.",
        "keywords": [
          "Tyd Zone",
          "Plaaslik Tyd"
        ]
      },
      {
        "title": "Aktiveer Automatic Toestel Detection",
        "description": "Kies Volg Stelsel Tyd Zone of manually kies 'n zone such soos Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Skedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Business, VTuber Agency, en Musiek Etiket Brand Rekeninge",
    "summary": "Brand rekeninge allow veelvoudig managers na operate 'n amptelik kanaal sonder sharing die primary eienaar wagwoord.",
    "steps": [
      {
        "title": "Convert na 'n Brand Kanaal in Ateljee",
        "description": "Open Skepper Ateljee > Kanaal Instellings > Team Toestemmings.",
        "keywords": [
          "Brand Rekening",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Betroubaar Managers of Editors",
        "description": "Voer in team lid emails en assign them roles soos Manager, Editor, of Ontleding Viewer.",
        "keywords": [
          "Team Roles",
          "Kanaal Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google Een-Tik Teken-In Failures op Android",
    "summary": "As die Google teken-in prompt fails na appear of laai jou rekening, volg these Credential Manager troubleshooting steps.",
    "steps": [
      {
        "title": "Ensure Google Speel Services Is Installed en Aktief",
        "description": "Kontroleer vir Google Speel Services opdaterings op jou Android toestel en verify by least een Google rekening is signed in.",
        "keywords": [
          "Google Speel Services",
          "Een-Tik"
        ]
      },
      {
        "title": "Gebruik Alternative E-pos Teken-In",
        "description": "As issues persist op non-GMS toestelle, gebruik Teken in met E-pos & Wagwoord op die meld aan skerm.",
        "keywords": [
          "Alternative Meld aan",
          "E-pos Wagwoord"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Out Safely op Shared Toestelle",
    "summary": "Altyd teken out na met 'n borrowed phone of tablet so jou kyk geskiedenis en KuroCoin balans remain protected.",
    "steps": [
      {
        "title": "Open die Rekening Kieslys in die Bo-Regs Corner",
        "description": "Tik jou profiel avatar in die kop of open die Profiel oortjie in die onder navigasie balk.",
        "keywords": [
          "Teken Out",
          "Shared Toestel"
        ]
      },
      {
        "title": "Kies Teken Out en Maak skoon Sessie Kas",
        "description": "Tik Teken Out. Die toep clears jou aktief sessie token en safely returns na Gas Modus.",
        "keywords": [
          "Teken Out",
          "Sessie Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Guide na Kyk 60FPS Ultra HD Anime en Resolusie Instellings",
    "summary": "KuroTube is built na speel anime en action animasie by native 60FPS high raam rates, delivering noticeably smoother fight choreography en visual effects than standard players.",
    "prerequisites": "Minimum internet verbinding spoed van 10 Mbps vir 1080p 60FPS en 25 Mbps vir 4K UHD.",
    "notes": "As jou internet spoed fluctuates, KuroTube intelligently enables adaptive bitrate stroom na keep terugspeel smooth.",
    "steps": [
      {
        "title": "Open Video Speler Instellings",
        "description": "Terwyl 'n video is playing, tik die skerm na onthul die speler controls, then tik die Gear (Settings) ikoon in die bo-regs corner.",
        "keywords": [
          "Speler Controls",
          "Gear Ikoon",
          "Instellings"
        ]
      },
      {
        "title": "Kies Video Gehalte Kieslys",
        "description": "In die pop-op kieslys, kies Video Gehalte. Jy sal sien 'n list van beskikbaar resolutions labeled met 60FPS.",
        "keywords": [
          "Video Gehalte",
          "60FPS Resolusie",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Resolusie",
        "description": "Kies 1080p 60FPS of 4K 60FPS. Die speler transitions seamlessly sonder interrupting oudio terugspeel.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "How na Gebruik Prent-in-Prent (PiP) en Mini Speler",
    "summary": "Prent-in-Prent (PiP) lets jy kyk anime episodes in 'n floating mini venster terwyl met ander apps of browsing KuroTube.",
    "prerequisites": "Prent-in-Prent (PiP) toestemming is enabled in jou Android toestel stelsel instellings.",
    "notes": "Na sluit die PiP venster, simply sleep it op die dismiss X by die onder van jou skerm.",
    "steps": [
      {
        "title": "Speel Video in Standard of Volskerm Aansig",
        "description": "Begin playing jou chosen anime video, then tik die skerm na vertoon die speler beheer balk.",
        "keywords": [
          "Beheer Balk",
          "Anime Video"
        ]
      },
      {
        "title": "Tik die Prent-in-Prent Ikoon",
        "description": "Tik die PiP (dual-skerm) knoppie in die onder speler controls, of druk jou Android Tuis button/gesture terwyl terugspeel is aktief.",
        "keywords": [
          "PiP Ikoon",
          "Dual Skerm",
          "Tuis Knoppie"
        ]
      },
      {
        "title": "Move en Resize die Mini Venster",
        "description": "Sleep die floating venster na enige corner van jou skerm of resize it met 'n two-finger pinch-na-zoem gesture.",
        "keywords": [
          "Floating Venster",
          "Pinch-na-zoem"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Teater Modus en Skerm Outo-Rotation Instellings",
    "summary": "Teater Modus provides 'n cinematic viewing raam deur widening die speler oor die viewport sonder hiding opmerkings of descriptions.",
    "notes": "Jy kan sluit skerm orientation na prevent accidental rotation met die Rotation Sluit skakel in die quick speler kieslys.",
    "steps": [
      {
        "title": "Open Video Vertoon Controls",
        "description": "Tik die playing video skerm en locate die Teater Modus ikoon op die regs side van die beheer balk.",
        "keywords": [
          "Teater Modus",
          "Video Controls"
        ]
      },
      {
        "title": "Skakelaar na Cinematic Volskerm Orientation",
        "description": "Tik die Volskerm knoppie of rotate jou phone in landscape orientation as stelsel Outo-Rotate is enabled.",
        "keywords": [
          "Volskerm",
          "Outo-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Onderskrifte, Timing Sinkroniseer, en Text Styling",
    "summary": "KuroTube supports amptelik en gemeenskap multi-taal onderskrifte met crisp, customizable tipografie tailored vir smartphone screens.",
    "notes": "As onderskrifte lag agter character dialogue deur 'n min milliseconds, gebruik die Onderskrif Sinkroniseer skuifbalk in die gevorderd kieslys.",
    "steps": [
      {
        "title": "Turn Op Closed Onderskrifte",
        "description": "Tik die CC ikoon op die speler balk na aktiveer onderskrifte onmiddellik.",
        "keywords": [
          "CC Ikoon",
          "Closed Onderskrifte",
          "Onderskrifte"
        ]
      },
      {
        "title": "Kies Beskikbaar Taal",
        "description": "Kies jou preferred taal, such soos Bahasa Indonesia of English, van die onderskrif taal list.",
        "keywords": [
          "Indonesian",
          "English",
          "Amptelik Onderskrifte"
        ]
      },
      {
        "title": "Adjust Text Grootte en Agtergrond Kontras",
        "description": "Gaan na Speler Instellings > Onderskrif Style na adjust font grootte (Small, Medium, Large) en los-shadow kontras.",
        "keywords": [
          "Onderskrif Style",
          "Font Grootte",
          "Los Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Oudio Snellers (Oorspronklike Seiyuu vs. Indonesian Dub)",
    "summary": "Selected anime titles op KuroTube include multi-sneller oudio, allowing jy na skakelaar tussen oorspronklik Japanese stem acting en amptelik Indonesian dubbing.",
    "notes": "Dual oudio availability depends op die licensing bepalings van elke anime distributor op die platform.",
    "steps": [
      {
        "title": "Open Oudio Sneller Kieslys",
        "description": "Tik die Gear ikoon op die speler controls en kies Oudio Sneller.",
        "keywords": [
          "Gear Ikoon",
          "Oudio Sneller"
        ]
      },
      {
        "title": "Kies Character Stem Taal",
        "description": "Kies Japanese (Oorspronklike) of Indonesian (Dub). Oudio switches instantly sonder herbegin terugspeel van die beginning.",
        "keywords": [
          "Japanese Oudio",
          "Dubbing",
          "Oorspronklik Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Stoor Mobile Data en Optimizing Netwerk Usage",
    "summary": "Na reduce mobile data usage terwyl traveling of op metered networks, KuroTube offers 'n slim Data Saver modus.",
    "notes": "Eenkeer jou toestel reconnects na Wi-Fi, video gehalte outomaties returns na jou highest preference.",
    "steps": [
      {
        "title": "Open Toep Instellings",
        "description": "Open Instellings van die navigasie sybalk of jou profiel ikoon.",
        "keywords": [
          "Instellings",
          "Data Saver"
        ]
      },
      {
        "title": "Aktiveer Data Saver Modus",
        "description": "Turn op die Data Saver skakel. Hierdie outomaties caps stroom resolusie by 480p whenever 'n cellular netwerk is detected.",
        "keywords": [
          "Data Saver",
          "480p Cap",
          "Cellular Netwerk"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "How na Laai af Videos en Kyk Vanlyn af",
    "summary": "Jy kan stoor anime videos in plaaslik toep berging na kyk anytime op flights of in areas sonder mobile reception.",
    "prerequisites": "By least 500 MB van gratis internal berging spasie op jou toestel.",
    "notes": "Downloaded videos is stelsel-encrypted en stored securely binne KuroTube internal toep directory.",
    "steps": [
      {
        "title": "Kies 'n Video na Laai af",
        "description": "Open die kyk bladsy van die anime video jy wil na stoor locally.",
        "keywords": [
          "Plaaslik Berging",
          "Laai af Video"
        ]
      },
      {
        "title": "Tik die Laai af Knoppie",
        "description": "In die action balk beneath die video titel, tik Laai af (Offline). Kies jou preferred laai af gehalte (Standard 480p of HD 720p).",
        "keywords": [
          "Laai af",
          "Vanlyn af Stoor",
          "Laai af Gehalte"
        ]
      },
      {
        "title": "Toegang Gestoor Videos in Vanlyn af Biblioteek",
        "description": "Eenkeer gestoor, videos kan wees played anytime van Vanlyn af Aflaaie in die Profiel oortjie met nul mobile data vereis.",
        "keywords": [
          "Vanlyn af Aflaaie",
          "Nul Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Video Terugspeel Spoed van 0.25x na 2.0x",
    "summary": "Adjust terugspeel spoed na break af sakuga animasie rame in slow motion of spoed deur episode recaps.",
    "steps": [
      {
        "title": "Open Terugspeel Spoed Kieslys",
        "description": "Tik die Gear ikoon in die speler en kies Terugspeel Spoed.",
        "keywords": [
          "Terugspeel Spoed",
          "Slow Motion"
        ]
      },
      {
        "title": "Kies Desired Spoed Multiplier",
        "description": "Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, of 2.0x. Oudio pitch is outomaties preserved so voices stay natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Met Dubbel-Tik Gestures na Fast-Stuur aan en Rewind",
    "summary": "Skip scenes of herhaling key dialogue lines instantly sonder manually dragging die vordering balk.",
    "steps": [
      {
        "title": "Dubbel-Tik die Regs of Links Side",
        "description": "Dubbel-tik die regs side van die speler na skip stuur aan 10 sekondes, of die links side na rewind 10 sekondes.",
        "keywords": [
          "Dubbel Tik",
          "Seek 10s"
        ]
      },
      {
        "title": "Pas aan Seek Stap Duur",
        "description": "Jy kan pas aan die jump interval (5, 10, 15, of 30 sekondes) binne Speler Instellings.",
        "keywords": [
          "Seek Interval",
          "Speler Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Skerm Helderheid en Volume met Swiep Gestures",
    "summary": "In volskerm modus, vertikaal swipes op either side adjust helderheid en oudio volume sonder opening stelsel panels.",
    "steps": [
      {
        "title": "Swiep Links Side vir Helderheid",
        "description": "In volskerm modus, swiep op of af op die links half van die skerm na adjust vertoon helderheid.",
        "keywords": [
          "Skerm Helderheid",
          "Swiep Gesture"
        ]
      },
      {
        "title": "Swiep Regs Side vir Media Volume",
        "description": "Swiep op of af op die regs half van die skerm na raise of laer Android media volume smoothly.",
        "keywords": [
          "Media Volume",
          "Oudio Sinkroniseer"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Skip Intro en Skip Outro Knoppies",
    "summary": "Tydens multi-episode marathons, die automatic Skip Intro knoppie jumps jy straight in die main story.",
    "steps": [
      {
        "title": "Aktiveer Intro Markers in Speler Instellings",
        "description": "Gaan na Instellings > Terugspeel en aktiveer Wys Skip Intro & Outro Knoppies.",
        "keywords": [
          "Skip Intro",
          "Outro",
          "Binge Kyk"
        ]
      },
      {
        "title": "Tik Skip Wanneer die Opening Tema Starts",
        "description": "'n floating Skip Intro knoppie appears vir 8 sekondes by die beginning van die opening sequence.",
        "keywords": [
          "Skip Knoppie",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Chapters en Segment Timestamps",
    "summary": "Long-vorm videos such soos anime reviews of OST compilations feature chapter markers so jy kan jump straight na specific segments.",
    "steps": [
      {
        "title": "Aansig Segments op die Vordering Balk",
        "description": "Kennisgewing die divider ticks along die vordering balk beneath die speler marking boundaries tussen chapters.",
        "keywords": [
          "Video Chapters",
          "Vordering Segments"
        ]
      },
      {
        "title": "Open Volle Chapter List",
        "description": "Tik die chapter etiket volgende na die timer na aansig die voltooi chapter list met voorskou thumbnails.",
        "keywords": [
          "Chapter List",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Outo Lus Modus vir Musiek Videos",
    "summary": "Listen na jou gunsteling anime opening, OST, of remix op continuous herhaal deur enabling Lus modus.",
    "steps": [
      {
        "title": "Open Speler Additional Opsies",
        "description": "Tik die Gear ikoon terwyl playing 'n musiek video of enige knipsel.",
        "keywords": [
          "Lus Video",
          "Herhaal Terugspeel"
        ]
      },
      {
        "title": "Turn Op die Lus Skakel",
        "description": "Turn op Lus. Die video sal seamlessly restart van 0:00 soos gou soos it finishes.",
        "keywords": [
          "Anime Musiek",
          "Herhaal"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Volgende-Episode Outospeel",
    "summary": "Outospeel outomaties queues en plays die volgende episode of related video na 'n 5-tweede countdown by die end.",
    "steps": [
      {
        "title": "Locate die Outospeel Skakel Bo die Speler",
        "description": "In die bo speler overlay of bo die Op Volgende list, locate die Outospeel skakel skakelaar.",
        "keywords": [
          "Outospeel",
          "Volgende Episode"
        ]
      },
      {
        "title": "Skakel Op of Off soos Desired",
        "description": "Skakel it op vir continuous terugspeel, of turn it off as jy wil terugspeel na stop na 'n enkel video.",
        "keywords": [
          "Outospeel Skakelaar",
          "Outo Stop"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Met Skerm Sluit na Prevent Accidental Touches",
    "summary": "Touch sluit disables alle speler knoppies en gestures terwyl jy hou vas jou phone comfortably.",
    "steps": [
      {
        "title": "Tik die Sluit Ikoon in Volskerm",
        "description": "Voer in volskerm modus en tik die Padlock (Screen Sluit) ikoon op die onder beheer balk.",
        "keywords": [
          "Skerm Sluit",
          "Touch Sluit"
        ]
      },
      {
        "title": "Ontsluit met Tik en Hou vas",
        "description": "Na herstel speler controls, tik die skerm eenkeer en druk en hou vas die Ontsluit knoppie vir 1 tweede.",
        "keywords": [
          "Ontsluit",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Playing Video Oudio in die Agtergrond met Skerm Off",
    "summary": "Keep luister na otaku podcasts, anisong snellers, en anime discussions in die agtergrond even wanneer switching apps of locking jou skerm.",
    "steps": [
      {
        "title": "Aktiveer Agtergrond Speel",
        "description": "Gaan na Instellings > Terugspeel en aktiveer Speel Oudio in Agtergrond.",
        "keywords": [
          "Agtergrond Speel",
          "Skerm Off"
        ]
      },
      {
        "title": "Beheer via Android Media Kennisgewing",
        "description": "Wanneer die toep is minimized, pause of skip snellers directly van die Android media kennisgewing shade.",
        "keywords": [
          "Media Kennisgewing",
          "Anisong Oudio"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing die Op Volgende Queue Sonder Interrupting Terugspeel",
    "summary": "Build 'n sequential queue van videos vir jou viewing sessie terwyl die current video keeps playing smoothly.",
    "steps": [
      {
        "title": "Tik die Three-Dot Kieslys op 'n Aanbevole Video",
        "description": "Terwyl browsing suggested videos onder die speler, tik die three-dot kieslys op enige video kaart.",
        "keywords": [
          "Speel Queue",
          "Op Volgende"
        ]
      },
      {
        "title": "Kies Voeg by na Queue",
        "description": "Pick Voeg by na Queue na append na die end, of Speel Volgende na place it onmiddellik volgende in line.",
        "keywords": [
          "Speel Volgende",
          "Bestuur Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video na Fill die Hele Phone Skerm (Zoom-na-Fill)",
    "summary": "Eliminate black pillarbox bars op tall smartphone displays (20:9 of 21:9) met 'n outward pinch gesture.",
    "steps": [
      {
        "title": "Voer in Volle Landscape Modus",
        "description": "Voer in volskerm modus eerste so die volle vertoon canvas is aktief.",
        "keywords": [
          "Zoem na Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform 'n Two-Finger Pinch Out",
        "description": "Spread two fingers oor die video na brei uit na die bezel edges, en pinch inward na revert na native 16:9.",
        "keywords": [
          "Pinch Zoem",
          "Oorspronklik Verhouding"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Kyk HDR Videos en High Dynamic Range Instellings",
    "summary": "Op modern OLED screens, HDR-tagged videos deliver richer colors en luminous kontras tydens anime battle effects.",
    "prerequisites": "Toestel features 'n HDR10-capable of OLED vertoon paneel.",
    "steps": [
      {
        "title": "Kontroleer die HDR Badge in Gehalte Kieslys",
        "description": "Tik Gear Ikoon > Video Gehalte en pick 'n resolusie displaying die HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Vertoon"
        ]
      },
      {
        "title": "Allow Automatic Peak Helderheid",
        "description": "Die speler outomaties boosts temporary peak helderheid so donker-scene besonderhede remain maak skoon.",
        "keywords": [
          "Peak Helderheid",
          "Kontras"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videos na TV via Chromecast & Cast",
    "summary": "Geniet anime op jou Slim TV met family met wireless casting oor die selfde Wi-Fi netwerk.",
    "prerequisites": "Both jou phone en Slim TV is connected na die selfde Wi-Fi netwerk.",
    "steps": [
      {
        "title": "Tik die Cast Ikoon in die Speler Corner",
        "description": "Tik die video speler en druk die skerm-met-Wi-Fi (Cast) ikoon by die bo.",
        "keywords": [
          "Chromecast",
          "Slim TV"
        ]
      },
      {
        "title": "Kies Target Toestel",
        "description": "Kies jou Slim TV of Chromecast van die list. Jou phone then acts soos 'n terugspeel remote.",
        "keywords": [
          "Remote Beheer",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Speler Diagnostics (Stats vir Nerds)",
    "summary": "Monitor real-tyd telemetry such soos aktief resolusie, dropped rame, video codec, en netwerk buffer health.",
    "steps": [
      {
        "title": "Aktiveer Diagnostics in Instellings",
        "description": "Gaan na Instellings > Terugspeel > Stats vir Nerds en turn die skakel op.",
        "keywords": [
          "Stats vir Nerds",
          "Dropped Rame"
        ]
      },
      {
        "title": "Open Stats Overlay Tydens Terugspeel",
        "description": "Tik die three-dot kieslys op die speler en kies Wys Stats vir Nerds na monitor bitrate en netwerk health.",
        "keywords": [
          "AV1 Codec",
          "Netwerk Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Modus Rondom die Speler",
    "summary": "Ambient Modus casts 'n subtle glow beneath die video raam that dynamically matches die anime scene's kleur palet.",
    "steps": [
      {
        "title": "Open Speler Vertoon Instellings",
        "description": "Terwyl kyk in standard portrait aansig, tik die Gear ikoon op die speler controls.",
        "keywords": [
          "Ambient Modus",
          "Kleur Palet"
        ]
      },
      {
        "title": "Turn Op Ambient Modus",
        "description": "Aktiveer Ambient Modus na soften die transition tussen die video raam en die donker OLED agtergrond.",
        "keywords": [
          "Donker Agtergrond",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Met Kleinkiekie Previews Wanneer Scrubbing die Timeline",
    "summary": "Sien regstreeks raam thumbnails regs bo jou finger terwyl dragging die timeline na locate die exact scene jy wil.",
    "steps": [
      {
        "title": "Touch en Hou vas die Scrubber Thumb",
        "description": "Place jou finger op die terugspeel scrubber dot en slide gently links of regs.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Voorskou"
        ]
      },
      {
        "title": "Slide Upward vir Fine Precision Seeking",
        "description": "Sleep jou finger slightly upward terwyl scrubbing na zoem in enkel-tweede seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Playing High-Resolusie Oudio vir Concerts & Musiek Videos",
    "summary": "Videos tagged Musiek / MV deliver high-bitrate oudio streams na preserve instrument clarity en vocal nuance.",
    "steps": [
      {
        "title": "Kies HD Video Gehalte of Hoër",
        "description": "Maak seker Data Saver modus of low 240p resolusie is nie aktief.",
        "keywords": [
          "Hi-Res Oudio",
          "Anime MV"
        ]
      },
      {
        "title": "Aktiveer High-Gehalte Oudio Priority in Instellings",
        "description": "Onder Instellings > Terugspeel, aktiveer High-Gehalte Oudio Priority vir volle-bitrate Opus/AAC stroom.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Stable Volume na Prevent Sudden Loudness Jumps",
    "summary": "Balances volume levels tussen quiet dialogue scenes en explosive action sequences vir comfortable earphone luister.",
    "steps": [
      {
        "title": "Open Video Speler Instellings",
        "description": "Tik die Gear ikoon op die playing video en locate Additional Instellings.",
        "keywords": [
          "Stable Volume",
          "Oudio Normalization"
        ]
      },
      {
        "title": "Turn Op Stable Volume",
        "description": "Turn op Stable Volume so dynamic range differences is leveled outomaties in real tyd.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Setting 'n Sleep Timer vir Laat-Nag Viewing",
    "summary": "Skedule automatic terugspeel pause so videos don't keep running overnight as jy fall asleep.",
    "steps": [
      {
        "title": "Open Sleep Timer Kieslys",
        "description": "Tik die Gear ikoon in die speler en kies Sleep Timer.",
        "keywords": [
          "Sleep Timer",
          "Outo Pause"
        ]
      },
      {
        "title": "Kies Countdown Duur",
        "description": "Kies 15 minutes, 30 minutes, 60 minutes, of End van Video. Terugspeel pauses outomaties wanneer die timer expires.",
        "keywords": [
          "Countdown",
          "End van Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Tuis Voer Video Previews (Inline Voorskou)",
    "summary": "Soos jy rol deur die Tuis voer, cards kan silently speel 'n moving voorskou met onderskrifte so jy kan sample inhoud voor opening.",
    "steps": [
      {
        "title": "Open Tuis Voer Terugspeel Instellings",
        "description": "Gaan na Instellings > Voorkoms & Toep > Terugspeel in Feeds.",
        "keywords": [
          "Inline Voorskou",
          "Tuis Voer"
        ]
      },
      {
        "title": "Kies Voorskou Activation Modus",
        "description": "Kies Altyd Op, Wi-Fi Slegs na stoor mobile data, of Off.",
        "keywords": [
          "Wi-Fi Slegs",
          "Stoor Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Geskeduleerde Premieres in Real Tyd",
    "summary": "Premieres let fans kyk 'n brand-nuwe episode of musiek video saam by die exact selfde tweede alongside die skepper.",
    "steps": [
      {
        "title": "Tik Notify My op die Premiere Kaart",
        "description": "Op 'n countdown Premiere kaart, tik Notify My na receive 'n waarskuwing 5 minutes voor uitsending begins.",
        "keywords": [
          "Premiere",
          "Notify My"
        ]
      },
      {
        "title": "Join die Wag Room en Regstreeks Klets",
        "description": "Open die kyk bladsy voor die countdown ends na klets regstreeks met ander fans en die skepper.",
        "keywords": [
          "Wag Room",
          "Regstreeks Klets"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Outo-Translated Onderskrifte Wanneer Jou Taal Is Ontbreek",
    "summary": "Gebruik slim AI onderskrif vertaling na convert Japanese of English onderskrifte in jou preferred taal op die fly.",
    "steps": [
      {
        "title": "Turn Op Onderskrifte Eerste",
        "description": "Tik die CC ikoon en open Speler Instellings > Onderskrifte.",
        "keywords": [
          "Outo-Translate",
          "AI Onderskrifte"
        ]
      },
      {
        "title": "Kies Outo-Translate na Jou Taal",
        "description": "Tik Outo-Translate en kies jou desired target taal van die list.",
        "keywords": [
          "Target Taal",
          "AI Vertaling"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Setting Separate Verstek Video Gehalte vir Wi-Fi en Mobile Data",
    "summary": "Configure automatic gehalte profiles so die speler defaults na 1080p60 op Wi-Fi en data-stoor resolusie op cellular networks.",
    "steps": [
      {
        "title": "Open Video Gehalte Voorkeure",
        "description": "Navigeer na Instellings > Terugspeel > Gehalte Voorkeure.",
        "keywords": [
          "Gehalte Voorkeure",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles vir Elke Netwerk Type",
        "description": "Pick Hoër Prent Gehalte vir Wi-Fi en Data Saver vir Mobile Networks.",
        "keywords": [
          "Netwerk Profiel",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "How na Blaai die 60FPS Vertikaal Voer in KuroShorts",
    "summary": "KuroShorts delivers snappy 60FPS vertikaal knipsels jy kan swiep deur smoothly op of af.",
    "steps": [
      {
        "title": "Open die Kort video's Oortjie in Navigasie",
        "description": "Tik die KuroShorts ikoon op die onder navigasie balk op phones of die links sybalk op tablets.",
        "keywords": [
          "Kort video's Oortjie",
          "Vertikaal Navigasie"
        ]
      },
      {
        "title": "Swiep Vertically Tussen Knipsels",
        "description": "Swiep op na advance na die volgende knipsel of swiep af na return na die vorige een.",
        "keywords": [
          "Vertikaal Swiep",
          "60FPS Knipsels"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Trending Oudio en Musiek Van Nog 'n KuroShort",
    "summary": "Sample viral anisong snellers of klank knipsels van existing Kort video's directly in jou eie vertikaal creation.",
    "steps": [
      {
        "title": "Tik die Spinning Oudio Disc by Onder Regs",
        "description": "Terwyl kyk 'n Kort, tik die rotating musiek disc ikoon in die onder-regs corner.",
        "keywords": [
          "Oudio Disc",
          "Trending Klank"
        ]
      },
      {
        "title": "Kies Gebruik Hierdie Klank",
        "description": "Op die klank besonderhede bladsy, tik Gebruik Hierdie Klank na open die Kort video's kamera preloaded met die sneller.",
        "keywords": [
          "Gebruik Hierdie Klank",
          "Kort video's Kamera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays in die KuroShorts Editor",
    "summary": "Voeg by dialogue onderskrifte of punchline overlays that appear en disappear by exact moments in jou Kort.",
    "steps": [
      {
        "title": "Open die Kort video's Editing Skerm",
        "description": "Na selecting of opname jou vertikaal knipsel, tik die Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Kort video's Editor"
        ]
      },
      {
        "title": "Adjust Text Vertoon Duur",
        "description": "Type jou text, tik die text bubble, en kies Timing na sleep begin en end points along die timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking 'n Long-Vorm Related Video Binne 'n KuroShort",
    "summary": "Stuur Kort video's kykers straight na jou volle episode of long-vorm Anime MV met 'n clickable Related Video skakel.",
    "steps": [
      {
        "title": "Open Kort video's Laai op Besonderhede",
        "description": "Op die laai op besonderhede skerm voor publishing jou Kort, tik Related Video.",
        "keywords": [
          "Related Video",
          "Kort video's Skakel"
        ]
      },
      {
        "title": "Kies 'n Volle Video Van Jou Kanaal",
        "description": "Pick 'n relevant volle-lengte video. 'n clickable skakel chip appears regs bo die Kort titel.",
        "keywords": [
          "Kort video's Skakel",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Kleur Filters en Anime Effects in die Kort video's Recorder",
    "summary": "Enhance jou footage met kleur grading presets soos cyberpunk neon, sakura pastel, of cinematic anime kontras.",
    "steps": [
      {
        "title": "Open die Filter Paneel in Kort video's Kamera",
        "description": "Tik die Filters ikoon op die regs toolbar van die Kort video's kamera interface.",
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Voorskou en Kies Jou Preset",
        "description": "Swiep deur presets regstreeks en tik jou gunsteling look voor opname.",
        "keywords": [
          "Sakura Pastel",
          "Kleur Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Met Green Skerm Met Pasgemaak Anime Backgrounds",
    "summary": "Vervang jou physical agtergrond met photos of knipsels van jou galery terwyl filming anime reactions.",
    "steps": [
      {
        "title": "Kies Green Skerm in die Kort video's Kamera",
        "description": "Tik die Green Skerm ikoon op die side toolbar van die Kort video's kamera.",
        "keywords": [
          "Green Skerm",
          "Agtergrond"
        ]
      },
      {
        "title": "Pick Agtergrond Media en Adjust Position",
        "description": "Kies 'n backdrop van jou toestel, then pinch en sleep na resize of reposition yourself.",
        "keywords": [
          "Anime Reaction",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Oorspronklik Oudio en Agtergrond Musiek Volume in Kort video's",
    "summary": "Ensure jou commentary stem stays crisp en intelligible oor energetic anisong agtergrond snellers.",
    "steps": [
      {
        "title": "Open Volume Mixer in die Kort video's Editor",
        "description": "Terwyl editing jou knipsel, tik die Oudio Mixer skuifbalk ikoon.",
        "keywords": [
          "Oudio Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": "Balans Oorspronklik Klank en Musiek Sneller Sliders",
        "description": "Stel Oorspronklik Klank na 85–100% en laer Musiek Sneller Volume na rondom 20–35%.",
        "keywords": [
          "Musiek Sneller",
          "Oorspronklik Klank"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Long KuroTube Videos In Kort video's Knipsels",
    "summary": "Turn iconic long-vorm moments in KuroShorts knipsels met automatic attribution terug na die oorspronklik skepper.",
    "steps": [
      {
        "title": "Tik Remix Onder die Source Video",
        "description": "Wanneer kyk 'n remix-enabled video, tik Remix en kies Cut in 'n Kort.",
        "keywords": [
          "Remix Kort video's",
          "Outo Attribution"
        ]
      },
      {
        "title": "Kies Op na 'n 60-Tweede Segment",
        "description": "Sleep die selector box na capture op na 60 sekondes, then gaan voort na die editor.",
        "keywords": [
          "Trim Knipsel",
          "60 Sekondes"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting 'n Pasgemaak Voorblad Raam vir Jou KuroShort",
    "summary": "Pick die sharpest raam van jou vertikaal video na represent it op jou kanaal grid en soek.",
    "steps": [
      {
        "title": "Tik die Pencil Ikoon op Voorblad Voorskou",
        "description": "Op die Kort video's laai op besonderhede skerm, tik die pencil ikoon oor die voorblad kleinkiekie voorskou.",
        "keywords": [
          "Voorblad Raam",
          "Kort video's Kleinkiekie"
        ]
      },
      {
        "title": "Scrub na Jou Ideal Raam en Bevestig",
        "description": "Slide die scrubber na die clearest raam en tik Done.",
        "keywords": [
          "Raam Picker",
          "Kanaal Profiel"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, en Viewing Opmerkings in die Kort video's Speler",
    "summary": "Leer quick controls in die vertikaal Kort video's speler, including reading antwoorde en scrubbing na moments.",
    "steps": [
      {
        "title": "Tik Eenkeer na Pause en Resume",
        "description": "Tik die middel van die skerm na pause terugspeel en onthul die onder timeline scrubber.",
        "keywords": [
          "Pause Kort video's",
          "Seek Balk"
        ]
      },
      {
        "title": "Tik Opmerkings op die Regs Action Column",
        "description": "Tik die opmerking bubble op die regs side na open die opmerking sheet terwyl terugspeel continues.",
        "keywords": [
          "Kort video's Opmerkings",
          "Opmerking Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Stoor Gunsteling Sounds vir Opkomende Kort video's Projects",
    "summary": "Boekmerk popular musiek of dialogue knipsels na jou persoonlik collection so they is ready whenever jy film.",
    "steps": [
      {
        "title": "Open die Kort video's Oudio Detail Bladsy",
        "description": "Tik die liedjie titel of klank naam by die onder van die Kort video's speler.",
        "keywords": [
          "Stoor Klank",
          "Musiek Collection"
        ]
      },
      {
        "title": "Tik Voeg by na Favorites",
        "description": "Tik die Boekmerk ikoon na store die sneller onder die Gestoor oortjie in jou klank picker.",
        "keywords": [
          "Boekmerk Oudio",
          "Gestoor Oortjie"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Met Hands-Gratis Countdown Opname Timers",
    "summary": "Die 3s of 10s countdown timer lets cosplayers en dance voorblad creators kry in position hands-gratis.",
    "steps": [
      {
        "title": "Tik die Stopwatch Ikoon in die Kort video's Kamera",
        "description": "Op die regs kamera toolbar, tik Timer voor begin jou neem.",
        "keywords": [
          "Kamera Timer",
          "Cosplay Voorblad"
        ]
      },
      {
        "title": "Kies Countdown Delay en Stop Point",
        "description": "Pick 'n 3s of 10s delay en sleep die marker na stel where opname outomaties stops.",
        "keywords": [
          "Countdown",
          "Outo Stop"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Opname Multi-Segment Kort video's en Undoing die Laaste Knipsel",
    "summary": "Film veelvoudig takes in een Kort en ontdoen jou laaste neem sonder losing earlier knipsels.",
    "steps": [
      {
        "title": "Tik of Hou vas Record vir Elke Segment",
        "description": "Record die eerste segment, pause, change kamera angle, en record jou volgende segment.",
        "keywords": [
          "Multi-Segment",
          "Knipsel Transition"
        ]
      },
      {
        "title": "Gebruik Ontdoen As 'n Neem Goes Verkeerd",
        "description": "Tik die curved Ontdoen arrow volgende na die record knoppie na discard slegs die meeste recent segment.",
        "keywords": [
          "Ontdoen Knipsel",
          "Vorige Knipsel"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Met die Align Tool vir Seamless Cosplay Transitions",
    "summary": "Die Align overlay displays 'n faint ghost van jou vorige clip’s laaste raam so outfit swaps line op seamlessly.",
    "steps": [
      {
        "title": "Record Jou Opening Neem Eerste",
        "description": "Film jou initial neem in position, then pause opname.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Skakel Op die Align Ghost Overlay",
        "description": "Tik die Align ikoon op die kamera toolbar na match jou pose na die vorige raam.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding 'n Voiceover Na Editing Jou Kort video's Knipsels",
    "summary": "Record commentary of narration oor sakuga cuts eenkeer jou visual timeline is assembled.",
    "steps": [
      {
        "title": "Open die Plasing-Capture Redigeer Skerm",
        "description": "Bevestig capture op die kamera skerm en tik die Mikrofoon (Voiceover) ikoon by die onder.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Record Voiceover Along die Timeline",
        "description": "Move die playhead where jy wil na praat en hou vas die mikrofoon knoppie na record.",
        "keywords": [
          "Timeline",
          "Stem Opname"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Reading Performance & Retention Ontleding vir KuroShorts",
    "summary": "Sneller Viewed vs. Swiped Weg metrics in Ateljee na measure how effectively jou eerste 3 sekondes hook kykers.",
    "steps": [
      {
        "title": "Open die Kort video's Inhoud Oortjie in Skepper Ateljee",
        "description": "Gaan na Skepper Ateljee > Inhoud > Kort video's en kies 'n knipsel.",
        "keywords": [
          "Kort video's Ontleding",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention en Lus Koers",
        "description": "Kontroleer die persentasie van kykers finishing die Kort en gemiddeld lus replays.",
        "keywords": [
          "Gehoor Retention",
          "Lus Koers"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Terugvoer Wanneer Kort video's Aanbevelings Do Nie Fit Jou Interests",
    "summary": "Hulp die KuroShorts voer filter out off-topic knipsels so aanbevelings focus op jou gunsteling anime genres.",
    "steps": [
      {
        "title": "Open Three Dots op die Kort",
        "description": "Tik die three-dot kieslys ikoon terwyl viewing die Kort.",
        "keywords": [
          "Nie Interested",
          "Kort video's Personalization"
        ]
      },
      {
        "title": "Kies Nie Interested of Do Nie Recommend Kanaal",
        "description": "Die speler skips die knipsel en onmiddellik tunes jou Kort video's taste profiel.",
        "keywords": [
          "Do Nie Recommend",
          "Voer Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning Op Outo Onderskrifte vir KuroShorts Terugspeel",
    "summary": "Volg spoken Kort video's met automatic onderskrifte even terwyl kyk muted in publiek.",
    "steps": [
      {
        "title": "Tik Three Dots op die Kort video's Skerm",
        "description": "Binne die Kort video's speler, tik three dots en kies Onderskrifte.",
        "keywords": [
          "Kort video's Onderskrifte",
          "Muted Modus"
        ]
      },
      {
        "title": "Kies 'n Beskikbaar Onderskrif Taal",
        "description": "Kies English of Bahasa Indonesia na wys synchronized onderskrifte bo die titel area.",
        "keywords": [
          "Transcription",
          "Toeganklikheid"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Stickers Binne KuroShorts",
    "summary": "Ask kykers na vote op gunsteling characters of volgende episode ideas directly via interactive Kort video's poll stickers.",
    "steps": [
      {
        "title": "Kies Poll of Q&A Plakker in Editor",
        "description": "Tik die Stickers ikoon op die Kort video's redigeer skerm na opname.",
        "keywords": [
          "Poll Plakker",
          "Viewer Interaction"
        ]
      },
      {
        "title": "Fill in Jou Question en Answer Choices",
        "description": "Voer in 'n kort prompt met 2 na 4 choices en position it binne die veilig skerm area.",
        "keywords": [
          "Quick Poll",
          "Veilig Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroShorts Knipsels na Messaging Apps of Social Media",
    "summary": "Deel direct links of export vertikaal knipsels met jou kanaal watermark vir cross-platform promotion.",
    "steps": [
      {
        "title": "Tik die Deel Arrow op die Kort video's Skerm",
        "description": "Tik die Deel arrow op die regs-hand action column.",
        "keywords": [
          "Deel Kort video's",
          "Kopieer Skakel"
        ]
      },
      {
        "title": "Pick 'n Target Toep of Kopieer die Kort Skakel",
        "description": "Kies enige installed social toep of tik Kopieer Skakel.",
        "keywords": [
          "Kort URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Knipsel Cuts Outomaties na Musiek Beats",
    "summary": "Outo-Beat Sinkroniseer trims 'n sequence van photos of anime cuts outomaties na match die tempo van jou chosen sneller.",
    "steps": [
      {
        "title": "Kies Veelvoudig Galery Knipsels vir Kort video's",
        "description": "Tik Galery in die Kort video's kamera en pick 3 na 10 knipsels of photos.",
        "keywords": [
          "Outo-Beat Sinkroniseer",
          "AMV Kort video's"
        ]
      },
      {
        "title": "Aktiveer Outo Beat Sinkroniseer",
        "description": "Pick jou musiek sneller eerste, then skakel Sinkroniseer na Beat so cuts snap cleanly na die rhythm.",
        "keywords": [
          "Liedjie Beat",
          "Outo Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts Gehalte Na Laai op",
    "summary": "Avoid excessive recompression en wag vir bediener-side HD/60FPS encoding na finish cleanly.",
    "steps": [
      {
        "title": "Export by 1080x1920 Met Sufficient Bitrate",
        "description": "Export by 12–18 Mbps by 60FPS met MP4 H.264 voor laai op na Kort video's.",
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wag vir HD Verwerking Voor Publishing",
        "description": "Keep jou laai op Unlisted vir 5–10 minutes tot HD 60FPS transcoding finishes voor switching na Publiek.",
        "keywords": [
          "HD Verwerking",
          "Publiek Sigbaarheid"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Ondersteun Video Lêer Formats en Specification Standards in KuroTubeStudio",
    "summary": "KuroTubeStudio supports 'n variety van modern video lêer formats met high compression efficiency na deliver die beste visual gehalte vir die gemeenskap.",
    "notes": "Die maksimum lêer grootte per video uploaded via KuroCreator Ateljee is 10 GB per video.",
    "steps": [
      {
        "title": "Ensure Versoenbaar Container Format",
        "description": "Die stelsel supports MP4, WebM, en MKV lêer containers. We strongly recommend met H.264, H.265 (HEVC), of AV1 video codecs vir maksimum stroom efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Kontroleer Aspect Verhouding en Resolusie",
        "description": "Gebruik 'n 16:9 (horizontal) aspect verhouding vir standard videos met 'n minimum resolusie van 1280x720 (720p) op na 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Resolusie",
          "4K Resolusie"
        ]
      },
      {
        "title": "Adjust Raam Koers en Oudio Instellings",
        "description": "KuroTube supports constant raam rates op na 60 FPS. Vir oudio snellers, gebruik AAC Stereo of Opus codecs met 'n minimum bitrate van 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guide na Producing en Laai op Vertikaal KuroShorts Videos",
    "summary": "KuroShorts is 'n powerful way vir creators na deel anime sakuga knipsels, meme compilations, of musiek snippets op na 60 sekondes long in vertikaal format.",
    "notes": "KuroShorts outomaties supports seamless looping terugspeel met gapless musiek synchronization.",
    "steps": [
      {
        "title": "Prepare 'n Vertikaal Video",
        "description": "Maak seker jou video het 'n 9:16 vertikaal aspect verhouding (1080x1920 resolusie) en 'n duur nie exceeding 60 sekondes.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Tweede Limiet"
        ]
      },
      {
        "title": "Laai op via Skep Kort video's Kieslys",
        "description": "Tik die Voeg by (+) knoppie op die main navigasie balk, then kies Skep KuroShorts.",
        "keywords": [
          "Voeg by (+) Knoppie",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include die #KuroShorts hashtag en anime kategorie in die beskrywing so jou video is aanbevole op viewers' Kort video's feeds.",
        "keywords": [
          "#KuroShorts",
          "Kort video's Voer",
          "Anime Kategorie"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guide na Creating en Setting Eye-Catching Anime Thumbnails",
    "summary": "Die kleinkiekie is die eerste element prospective kykers sien op die tuis voer. High-gehalte thumbnails is proven na boost jou video klik-deur koers (CTR).",
    "notes": "Avoid low-resolusie beelde of overly small text so thumbnails remain crisp en legible op smartphone screens.",
    "steps": [
      {
        "title": "Prepare 'n High-Gehalte Beeld Lêer",
        "description": "Skep 'n 1280x720 pixel beeld (16:9 aspect verhouding) onder 5 MB in PNG of WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Laai op die Beeld in die Ateljee Vorm",
        "description": "In die video laai op besonderhede stap, tik die Laai op Pasgemaak Kleinkiekie area en pick die beeld van jou toestel berging.",
        "keywords": [
          "Pasgemaak Kleinkiekie",
          "Ateljee Vorm"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy vir Anime Video Titles, Kategorie Merkers, en Descriptions",
    "summary": "Met accurate anime sleutelwoorde in titles en merkers helps die KuroTube algorithm recommend jou work na die regs gehoor.",
    "notes": "Gebruik die beskrywing na list skepper social links, agtergrond musiek credits, en chapter timestamps.",
    "steps": [
      {
        "title": "Write 'n Informative Titel",
        "description": "Include die anime titel, episode nommer of video tema, en visual gehalte merkers such soos [60FPS] of [Anime MV].",
        "keywords": [
          "Informative Titel",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Kies 'n Relevant Kategorie",
        "description": "Kies die appropriate primary kategorie (Music, Anime MV, Speletjies, Tutoriaal, of Exploration) van die kategorie aftreklys kieslys.",
        "keywords": [
          "Primary Kategorie",
          "Anime MV",
          "Musiek"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Rules, Agtergrond Musiek Licensing, en die ContentID Stelsel",
    "summary": "KuroTube upholds intellectual property beskerming vir anime ateljee licensors en musiek composers worldwide.",
    "notes": "'n ContentID copyright claim sal nie restrict terugspeel van jou video unless die rights holder submits 'n specific takedown versoek.",
    "steps": [
      {
        "title": "Understand Fair Gebruik Beleid",
        "description": "AMVs (Anime Musiek Videos), reviews, en visual analyses is allowed soos long soos they contain creative transformation en do nie re-laai op volle anime episodes sonder toestemming.",
        "keywords": [
          "Fair Gebruik",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Outomaties ContentID Scan",
        "description": "Wanneer 'n video is uploaded, KuroTube ContentID scanner matches oudio against our licensing database. As officially licensed musiek is detected, 'n automatic copyright claim is shared met die rights holder.",
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Musiek Lisensie"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Outomaties Scheduling Video Publiseer Dates en Times",
    "summary": "Laai op veelvoudig videos oor die naweek en stel outomaties release schedules so jou kanaal stays consistent elke dag.",
    "steps": [
      {
        "title": "Open die Sigbaarheid Stap Terwyl Laai op",
        "description": "In die Ateljee Laai op Video vorm, gaan voort na die final Sigbaarheid stage.",
        "keywords": [
          "Publiseer Skedule",
          "Sigbaarheid"
        ]
      },
      {
        "title": "Stel Datum, Tyd, en Tyd Zone",
        "description": "Kies die Skedule option, stel die datum en optimal release hour vir jou gehoor, then tik Stoor Skedule.",
        "keywords": [
          "Outo Publiseer",
          "Ateljee Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Setting Op 'n Premiere vir Musiek Video Releases of Special Episodes",
    "summary": "Premiere pairs 'n nuwe video launch met regstreeks klets en 'n cinematic countdown, turning die release in 'n shared teater event met jou gemeenskap.",
    "steps": [
      {
        "title": "Skedule die Video en Kontroleer Stel soos Premiere",
        "description": "In die laai op Sigbaarheid kieslys, kies Skedule en kontroleer die Stel soos Premiere box.",
        "keywords": [
          "Stel Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Kies 'n Countdown Tema en Deel die Skakel",
        "description": "Pick 'n 2-minute visual countdown tema en deel die kyk bladsy skakel voor die event begins.",
        "keywords": [
          "Countdown Tema",
          "Kyk Bladsy"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Laai op Multi-Taal Onderskrif Files in SRT, VTT, of ASS Format",
    "summary": "Ondersteuning international audiences deur attaching veelvoudig onderskrif files translated in anders tale.",
    "steps": [
      {
        "title": "Open die Onderskrifte Kieslys in Ateljee Video Besonderhede",
        "description": "Gaan na Skepper Ateljee > Inhoud, kies die desired video, en tik die Onderskrifte oortjie.",
        "keywords": [
          "Laai op SRT",
          "ASS Onderskrif",
          "VTT"
        ]
      },
      {
        "title": "Voeg by Taal en Laai op Text Lêer",
        "description": "Tik Voeg by Taal, kies die target taal, en laai op die tyd-synced .srt of .vtt lêer.",
        "keywords": [
          "Multi-Taal",
          "Tyd Sinkroniseer"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Video Chapters (Timestamps) in Descriptions vir Easy Navigasie",
    "summary": "Adding sequential timestamps in die video beskrywing outomaties splits die speler scrubber in clean chapter segments.",
    "steps": [
      {
        "title": "Begin die Tydstempel List by 00:00",
        "description": "In die Ateljee video beskrywing box, begin die eerste list line met 00:00 followed deur die opening chapter titel.",
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "title": "Include by Least Three Sequential Timestamps",
        "description": "Ensure elke chapter is by least 10 sekondes long en listed in ascending chronological volgorde (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Volgorde",
          "Video Beskrywing"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring End Screens na Recommend Volgende Videos",
    "summary": "Gebruik die final 5 na 20 sekondes van 'n video na vertoon 'n Teken in knoppie along met links na jou ander speellyste of videos.",
    "steps": [
      {
        "title": "Open die End Skerm Editor in Ateljee",
        "description": "Kies 'n video by least 25 sekondes long in Skepper Ateljee, then open Editor > End Skerm.",
        "keywords": [
          "End Skerm",
          "Outro Cards"
        ]
      },
      {
        "title": "Voeg by Video, Speellys, of Teken in Elements",
        "description": "Pick 'n beskikbaar template uitleg, adjust die kaart positions, en tik Stoor.",
        "keywords": [
          "Teken in Element",
          "Kaart Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Setting 'n Kanaal Trailer vir Nuwe Visitors",
    "summary": "Outomaties vertoning 'n introduction video of jou beste work by die very bo van jou kanaal bladsy.",
    "steps": [
      {
        "title": "Open Kanaal Customization in Ateljee",
        "description": "Gaan na Skepper Ateljee > Customization > Uitleg.",
        "keywords": [
          "Kanaal Trailer",
          "Kanaal Uitleg"
        ]
      },
      {
        "title": "Kies Trailer en Uitgestalte Video vir Intekenare",
        "description": "Assign een video vir non-subscribed visitors en een recent highlight video vir returning subscribers.",
        "keywords": [
          "Nuwe Visitors",
          "Returning Intekenare"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Hangende of Incomplete Video Laai op Drafts",
    "summary": "Videos steeds laai op of ontbreek vereis metadata is outomaties gestoor soos Drafts tot jy is ready na publiseer them.",
    "steps": [
      {
        "title": "Toegang die Drafts Filter in Inhoud",
        "description": "Open Skepper Ateljee > Inhoud en filter die sigbaarheid status na Drafts.",
        "keywords": [
          "Laai op Drafts",
          "Inhoud Status"
        ]
      },
      {
        "title": "Resume Editing of Vee uit Drafts",
        "description": "Tik die draft titel na finish filling in die beskrywing, kleinkiekie, en publication skedule.",
        "keywords": [
          "Voltooi Metadata",
          "Vee uit Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Werk by Titles, Descriptions, en Thumbnails Na Publishing",
    "summary": "Optimize metadata of test updated thumbnails whenever 'n published video klik-deur koers het room na grow.",
    "steps": [
      {
        "title": "Kies die Video van Ateljee Inhoud List",
        "description": "Open Skepper Ateljee > Inhoud en tik die Redigeer (pencil) ikoon op die target video.",
        "keywords": [
          "Redigeer Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Opdatering Metadata en Tik Stoor",
        "description": "Swap die kleinkiekie beeld of refine die titel, then tik Stoor in die bo-regs corner. Veranderinge apply sonder resetting aansig counts.",
        "keywords": [
          "Change Kleinkiekie",
          "Stoor Veranderinge"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Begin, Middel, of End Video Segments via Ateljee Editor",
    "summary": "Verwyder overly long wag screens of plasing-livestream mistakes sonder having na vee uit en re-laai op jou video.",
    "steps": [
      {
        "title": "Open Trim & Cut Tool in Ateljee",
        "description": "Gaan na video besonderhede in Skepper Ateljee en kies Editor > Trim & Cut.",
        "keywords": [
          "Trim & Cut",
          "Video Editor"
        ]
      },
      {
        "title": "Merk Ranges na Verwyder en Process",
        "description": "Sleep die blou trim handles of skep middel splits, voorskou die result, en klik Stoor na reprocess op die bediener.",
        "keywords": [
          "Middel Cut",
          "Bediener Verwerking"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Age Restrictions (18+) en Gehoor Labeling",
    "summary": "Ensure mature-themed anime, intense horror, of graphic action scenes is labeled accurately vir gemeenskap compliance.",
    "steps": [
      {
        "title": "Open die Gehoor Afdeling in Laai op Besonderhede",
        "description": "In die Ateljee upload/edit vorm, rol af na die Gehoor & Age Restriction afdeling.",
        "keywords": [
          "Age Restriction",
          "18+ Inhoud"
        ]
      },
      {
        "title": "Kies Mature Gehoor Slegs",
        "description": "Aktiveer die option na restrict jou video na kykers aged 18 en oor wanneer appropriate.",
        "keywords": [
          "Gemeenskap Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Paid Promotion en Sponsorship Disclosure Labels",
    "summary": "Viewer transparency is vereis whenever jou video includes paid product reviews, speletjie sponsorships, of endorsements.",
    "steps": [
      {
        "title": "Open Gevorderd Opsies in Video Besonderhede",
        "description": "Open die Redigeer Video bladsy in Ateljee en tik Wys Meer.",
        "keywords": [
          "Paid Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Kontroleer My Video Contains Paid Promotion",
        "description": "Aktiveer die disclosure merkblokkie so 'n brief kennisgewing banier appears by die begin van terugspeel.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding die Kyke, Kyk Tyd, en Intekenaar Growth Ontleding Paneelbord",
    "summary": "Sneller jou kanaal growth in real tyd deur key metric charts in die Skepper Ateljee paneelbord.",
    "steps": [
      {
        "title": "Open die Ontleding Oortjie in Skepper Ateljee",
        "description": "Tik die Ontleding kieslys op jou kanaal na aansig 'n 28-dag performance overview.",
        "keywords": [
          "Kanaal Ontleding",
          "Kyk Hours"
        ]
      },
      {
        "title": "Compare 7, 28, of 90-Dag Ranges",
        "description": "Gebruik die datum-range picker in die bo-regs corner na evaluate how elke laai op drives intekenaar spikes.",
        "keywords": [
          "Key Metrics",
          "Intekenaar Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Gehoor Retention Graphs en Los-off Points",
    "summary": "Die retention curve highlights die exact sekondes where kykers skip ahead, herhaling, of leave jou video.",
    "steps": [
      {
        "title": "Kies 'n Specific Video in Ontleding",
        "description": "Open Ontleding > Inhoud en kies 'n volle-lengte video na inspect retention besonderhede.",
        "keywords": [
          "Retention Graph",
          "Los-off"
        ]
      },
      {
        "title": "Identify Peaks en Valleys op die Chart",
        "description": "Tik spike points na spot die meeste replayed scenes en improve sections where kykers commonly los off.",
        "keywords": [
          "Peak Moments",
          "Inhoud Resensie"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Gehoor Demographics en Aktief Viewer Hours",
    "summary": "Leer age brackets, geographic regions, en die peak hours wanneer jou subscribers is meeste aktief op KuroTube.",
    "steps": [
      {
        "title": "Open die Gehoor Sub-oortjie in Ontleding",
        "description": "Op die Skepper Ateljee Ontleding bladsy, skakelaar die bo oortjie na Gehoor.",
        "keywords": [
          "Gehoor Demographics",
          "Aktief Hours"
        ]
      },
      {
        "title": "Resensie die Viewer Aktief Times Heatmap",
        "description": "Look by die darkest purple bars op die \"When Jou Kykers Is op KuroTube\" chart na pick optimal laai op times.",
        "keywords": [
          "Heatmap",
          "Optimal Laai op Skedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Kanaal Ontleding Verslae soos CSV en Spreadsheets",
    "summary": "Laai af voltooi video performance tables vir sponsor decks of production team archives.",
    "steps": [
      {
        "title": "Voer in Ateljee Ontleding Gevorderd Modus",
        "description": "Open Ontleding in Skepper Ateljee en kies Aansig Meer / Gevorderd Modus.",
        "keywords": [
          "CSV Export",
          "Sponsor Rapporteer"
        ]
      },
      {
        "title": "Tik die Export Ikoon in die Bo Regs",
        "description": "Kies CSV (.csv) format na laai af per-video metric breakdowns vir jou selected datum range.",
        "keywords": [
          "Video Metrics",
          "Laai af Rapporteer"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Begin 'n Regstreeks Stream vir Gameplay of Drawing Sessies",
    "summary": "Interact regstreeks met die anime fan gemeenskap deur regstreeks streams op na 1080p 60FPS.",
    "prerequisites": "Geverifieer rekening met geen aktief guideline strikes in die verlede 90 dae.",
    "steps": [
      {
        "title": "Open Gaan Regstreeks van die Skep (+) Knoppie",
        "description": "Tik die Voeg by (+) knoppie en pick Gaan Regstreeks, of configure jou Stream Key van die Ateljee paneelbord.",
        "keywords": [
          "Regstreeks Stroom",
          "Stream Key"
        ]
      },
      {
        "title": "Configure Titel, Kategorie, en RTMP Software",
        "description": "Kopieer die Bediener URL en Stream Key in OBS Ateljee of kies jou mobile kamera na gaan regstreeks onmiddellik.",
        "keywords": [
          "OBS Ateljee",
          "RTMP",
          "60FPS Regstreeks"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Low Latency vir Regstreeks Stroom",
    "summary": "Minimaliseer die delay tussen jou mic oudio en viewer responses in Regstreeks Klets na onder 2 sekondes.",
    "steps": [
      {
        "title": "Open die Regstreeks Beheer Room in Ateljee",
        "description": "Voor pressing Gaan Regstreeks, rol na Stream Instellings in die Regstreeks Beheer Room.",
        "keywords": [
          "Ultra-Low Latency",
          "Regstreeks Beheer Room"
        ]
      },
      {
        "title": "Kies die Ultra-Low Latency Option",
        "description": "Kies Ultra-Low Latency vir snappy real-tyd klets interaction, of Normal Latency as prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Regstreeks Klets"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives Na 'n Regstreeks Stream Ends",
    "summary": "Stoor regstreeks stream opnames soos VOD videos so kykers who missed die uitsending kan kyk op demand.",
    "steps": [
      {
        "title": "Stel Plasing-Stream Archive na Publiek of Unlisted",
        "description": "In die Regstreeks Beheer Room, stel plasing-stream sigbaarheid na Unlisted as jy plan na trim die intro voor making it publiek.",
        "keywords": [
          "VOD Archive",
          "Plasing-Regstreeks"
        ]
      },
      {
        "title": "Wag vir Klets Herhaling Verwerking",
        "description": "Regstreeks klets logboeke outomaties sinkroniseer met die VOD herhaling binne 'n min minutes na die uitsending ends.",
        "keywords": [
          "Klets Herhaling",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing 'n Erroneous ContentID Copyright Claim",
    "summary": "As jou video uses royalty-gratis of properly licensed oudio nog receives 'n inaccurate claim, dien in 'n dispute directly in Ateljee.",
    "steps": [
      {
        "title": "Open Claim Besonderhede op die Affected Video",
        "description": "In Skepper Ateljee > Inhoud, tik die Copyright Claim badge in die Restrictions column en kies Aansig Besonderhede.",
        "keywords": [
          "ContentID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": "Kies Dispute Reason en Heg aan Lisensie",
        "description": "Kies \"I hou vas 'n amptelik license\" of \"Oorspronklike work\", heg aan jou lisensie proof kode, en dien in.",
        "keywords": [
          "Lisensie Proof",
          "Royalty-Gratis"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Copyright Strikes vs. Standard Claims",
    "summary": "Understand die legal implications en herstel steps as jou kanaal receives 'n formal copyright takedown strike.",
    "steps": [
      {
        "title": "Kontroleer die Strikes Paneel in Ateljee Paneelbord",
        "description": "Open die Skepper Ateljee Paneelbord na kontroleer vir enige aktief strikes en their vervaldatum dates.",
        "keywords": [
          "Copyright Strike",
          "Aktief Strike"
        ]
      },
      {
        "title": "Voltooi Copyright School of Versoek Retraction",
        "description": "Strikes laaste 90 dae of kan wees cleared sooner as die claimant retracts die kennisgewing of 'n appeal is upheld.",
        "keywords": [
          "90 Dae",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Met die KuroTube Royalty-Gratis Oudio Biblioteek (KuroAudio Biblioteek)",
    "summary": "Laai af hundreds van gratis lo-fi instrumentals, anime orchestral snellers, en klank effects met nul copyright claim worries.",
    "steps": [
      {
        "title": "Open Oudio Biblioteek in Skepper Ateljee",
        "description": "Open Skepper Ateljee en kies die musiek note ikoon (Audio Biblioteek) van die navigasie kieslys.",
        "keywords": [
          "KuroAudio Biblioteek",
          "Royalty-Gratis"
        ]
      },
      {
        "title": "Filter deur Mood en Laai af Snellers",
        "description": "Filter deur genre, tempo, of mood, voorskou die sneller, en laai af high-gehalte WAV of MP3 oudio files.",
        "keywords": [
          "Anime Lo-fi",
          "Klank Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Met Verstek Beskrywing Templates na Spoed Op Oplaaie",
    "summary": "Stel verstek text such soos donation links, gear credits, en standard hashtags na pre-fill op elke nuwe video laai op.",
    "steps": [
      {
        "title": "Gaan na Ateljee Instellings > Laai op Defaults",
        "description": "Open Skepper Ateljee > Instellings (gear ikoon) en kies die Laai op Defaults oortjie.",
        "keywords": [
          "Laai op Defaults",
          "Beskrywing Template"
        ]
      },
      {
        "title": "Stoor Verstek Beskrywing en Sigbaarheid",
        "description": "Fill in jou beskrywing boilerplate, kies jou verstek kategorie en taal, then tik Stoor.",
        "keywords": [
          "Verstek Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Info Cards Tydens Video Terugspeel",
    "summary": "Wys 'n subtle floating skakel in die bo-regs corner van die video whenever jy reference 'n vorige episode of related speellys.",
    "steps": [
      {
        "title": "Kies Cards in die Ateljee Video Editor",
        "description": "Open video besonderhede > Editor > Info Cards.",
        "keywords": [
          "Info Cards",
          "Floating Links"
        ]
      },
      {
        "title": "Stel Voorkoms Tydstempel en Linked Inhoud",
        "description": "Move die playhead na die exact moment jy mention die reference, pick 'n Video of Speellys, en stoor.",
        "keywords": [
          "Trigger Tydstempel",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Kanaal Sections na Organize Jou Kanaal Tuis",
    "summary": "Keep jou kanaal tuisblad neatly organized met dedicated shelves vir Anime MVs, KuroShorts, Popular Reeks, en Nuutste Oplaaie.",
    "steps": [
      {
        "title": "Open Uitleg Customization in Ateljee",
        "description": "Navigeer na Skepper Ateljee > Customization > Uitleg > Uitgestalte Sections.",
        "keywords": [
          "Sections",
          "Kanaal Tuis"
        ]
      },
      {
        "title": "Voeg by en Reorder Inhoud Shelves",
        "description": "Tik Voeg by Afdeling, pick 'n kategorie of speellys, then sleep die handle na rearrange row volgorde.",
        "keywords": [
          "Reorder Rows",
          "Uitgestalte Speellyste"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Sigbaarheid: Publiek, Unlisted, en Privaat",
    "summary": "Weet wanneer na gebruik Unlisted vir skakel-slegs previews versus Privaat vir internal kanaal archives.",
    "steps": [
      {
        "title": "Kies Sigbaarheid Status Wanneer Laai op of Editing",
        "description": "Open die Sigbaarheid aftreklys op die video besonderhede bladsy binne Skepper Ateljee.",
        "keywords": [
          "Publiek",
          "Unlisted",
          "Privaat"
        ]
      },
      {
        "title": "Apply die Sigbaarheid That Fits Jou Needs",
        "description": "Kies Publiek vir soek discovery, Unlisted vir skakel-shared client previews, of Privaat so slegs jou rekening kan aansig it.",
        "keywords": [
          "Unlisted",
          "Client Voorskou"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Guide na Met Danmaku (Real-Tyd Floating Skerm Opmerkings)",
    "summary": "Danmaku lets viewer opmerkings glide directly oor die video raam by exact timestamps, creating 'n exciting shared kyk-party atmosphere.",
    "notes": "Danmaku opmerkings is moderated outomaties na prevent profanity of spam van obstructing die video.",
    "steps": [
      {
        "title": "Turn Op Danmaku Skerm Overlay",
        "description": "Tik die Danmaku spraak-bubble ikoon op die onder speler balk na wys of versteek floating opmerkings.",
        "keywords": [
          "Danmaku Skakel",
          "Floating Opmerkings",
          "Speler Balk"
        ]
      },
      {
        "title": "Stuur Jou Danmaku Opmerking",
        "description": "Type jou boodskap of reaction in die Danmaku invoer veld onder die video en tik Stuur. Jou opmerking scrolls oor by that exact tydstempel.",
        "keywords": [
          "Danmaku Invoer",
          "Real-Tyd Reaction",
          "Video Tydstempel"
        ]
      },
      {
        "title": "Pas aan Danmaku Density en Spoed",
        "description": "Gaan na Instellings > Danmaku Instellings na configure text opacity, rol spoed, en maksimum visible rows.",
        "keywords": [
          "Text Opacity",
          "Rol Spoed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Opmerking Moderation, Spoiler Merkers, en Profanity Filtering",
    "summary": "Creators het volle beheer na keep opmerking sections clean, welcoming, en gratis van unwanted anime spoilers.",
    "notes": "Kykers kan also versteek [SPOILER]-tagged opmerkings deur enabling anti-spoiler beskerming in their profiel instellings.",
    "steps": [
      {
        "title": "Open Skepper Gemeenskap Instellings",
        "description": "Gaan na KuroCreator Ateljee > Instellings > Gemeenskap Filters.",
        "keywords": [
          "KuroCreator Ateljee",
          "Gemeenskap Filters"
        ]
      },
      {
        "title": "Voeg by Geblokkeer Words",
        "description": "Voeg by character spoiler sleutelwoorde of inappropriate bepalings na die automatic blocklist.",
        "keywords": [
          "Geblokkeer Words",
          "Spoiler Filter",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Opmerkings, Hate Spraak, en Spam",
    "summary": "KuroTube is built op mutual respect. Gebruikers kan rapporteer harassment, scams, of hate spraak vir prompt moderation.",
    "notes": "Reporter identities remain strictly confidential en is nooit disclosed na die reported rekening.",
    "steps": [
      {
        "title": "Open die Kieslys op die Target Opmerking",
        "description": "Tik die vertikaal three-dot ikoon langs die opmerking jy wil na rapporteer.",
        "keywords": [
          "Three Dots",
          "Opmerking Kieslys"
        ]
      },
      {
        "title": "Kies 'n Rapporteer Reason",
        "description": "Pick 'n infringement kategorie: Spam of Scam, Hate Spraak, Unmarked Spoiler, of Harassment.",
        "keywords": [
          "Rapporteer Reason",
          "Spam",
          "Hate Spraak"
        ]
      },
      {
        "title": "Dien in Rapporteer na Moderators",
        "description": "Tik Dien in Rapporteer. KuroTube moderators resensie en neem action binne 24 hours.",
        "keywords": [
          "Dien in Rapporteer",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning 'n Bo Opmerking op Jou Kanaal Video",
    "summary": "Creators kan speld 'n belangrik opmerking by die bo van die thread vir corrections, krediet links, of announcements.",
    "steps": [
      {
        "title": "Locate die Opmerking na Speld",
        "description": "Open die opmerking thread op jou kanaal video en tik die three-dot ikoon langs die opmerking.",
        "keywords": [
          "Speld Opmerking",
          "Bo Opmerking"
        ]
      },
      {
        "title": "Kies Speld",
        "description": "Bevestig pinning. Slegs een opmerking kan wees pinned per video by 'n tyd.",
        "keywords": [
          "Bo Opmerking",
          "Bevestig"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving 'n Skepper Heart en Replying na Kykers",
    "summary": "Highlight groot viewer opmerkings met die Skepper Heart badge featuring jou kanaal avatar.",
    "steps": [
      {
        "title": "Tik die Heart Ikoon Onder 'n Viewer Opmerking",
        "description": "Terwyl signed in soos die kanaal eienaar, tik die heart ikoon volgende na die thumbs-op knoppie.",
        "keywords": [
          "Skepper Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Kennisgewing na die Viewer",
        "description": "Die commenter receives 'n kennisgewing showing their opmerking was hearted deur die skepper.",
        "keywords": [
          "Heart Kennisgewing",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Text, Beeld, en GIF Posts in Jou Kanaal Gemeenskap Oortjie",
    "summary": "Deel agter-die-scenes opdaterings, artwork sketches, of memes met subscribers sonder laai op 'n volle video.",
    "steps": [
      {
        "title": "Open die Gemeenskap Oortjie op Jou Kanaal",
        "description": "Open Jou Kanaal, skakelaar na die Gemeenskap oortjie, en tik Skep Plasing.",
        "keywords": [
          "Gemeenskap Oortjie",
          "GIF Posts"
        ]
      },
      {
        "title": "Heg aan Beelde of GIFs en Publiseer",
        "description": "Write jou opdatering, heg aan op na 5 beelde of animated GIFs, en tik Plasing.",
        "keywords": [
          "Gemeenskap Beelde",
          "Kanaal Opdaterings"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Text en Beeld Polls in die Gemeenskap Oortjie",
    "summary": "Let jou gehoor vote op which anime titel jy moet resensie volgende met instant polls.",
    "steps": [
      {
        "title": "Kies Poll Modus in Gemeenskap Composer",
        "description": "Op jou kanaal Gemeenskap oortjie, tik die Poll ikoon in die onder toolbar.",
        "keywords": [
          "Gemeenskap Poll",
          "Voting"
        ]
      },
      {
        "title": "Voeg by 2 na 5 Opsies en Publiseer",
        "description": "Voer in jou question en op na 5 choices (with optional beelde), then tik Plasing.",
        "keywords": [
          "Beeld Poll",
          "Answer Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Slow Modus in Regstreeks Klets",
    "summary": "Prevent klets flooding wanneer thousands van kykers talk simultaneously deur adding 'n cooldown tussen messages.",
    "steps": [
      {
        "title": "Open Klets Instellings in Regstreeks Beheer Room",
        "description": "In Regstreeks Stroom of Premiere controls, tik die gear ikoon binne die Regstreeks Klets paneel.",
        "keywords": [
          "Slow Modus",
          "Regstreeks Klets"
        ]
      },
      {
        "title": "Kies die Cooldown Interval in Sekondes",
        "description": "Turn op Slow Modus en kies 5s, 15s, 30s, of 60s tussen messages.",
        "keywords": [
          "Boodskap Interval",
          "Regstreeks Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Intekenare-Slegs Regstreeks Klets",
    "summary": "Keep regstreeks conversations focused en protected van spam bots deur restricting klets na kanaal subscribers.",
    "steps": [
      {
        "title": "Open Regstreeks Klets Participant Instellings",
        "description": "Tik die three-dot kieslys by die bo van die regstreeks klets box tydens 'n stream.",
        "keywords": [
          "Intekenare Slegs",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn Op Intekenare-Slegs Modus & Minimum Duur",
        "description": "Kies Intekenare Slegs en stel die minimum intekening age (such soos 10 minutes of 1 dag).",
        "keywords": [
          "Intekening Requirement",
          "Managed Klets"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Gemeenskap Moderators na Supervise Regstreeks Klets",
    "summary": "Grant betroubaar gemeenskap members toestemming na verwyder rule-breaking messages of timeout spammers.",
    "steps": [
      {
        "title": "Voeg by 'n Gebruiker Handle na die Moderator List",
        "description": "Gaan na Skepper Ateljee > Instellings > Gemeenskap > Moderators.",
        "keywords": [
          "Klets Moderator",
          "Wrench Ikoon"
        ]
      },
      {
        "title": "Kies Standard of Managing Moderator",
        "description": "Paste their kanaal URL of @handle. Moderators vertoon 'n special blou badge langs their naam in regstreeks klets.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Met [SPOILER] Merkers en Episode Discussion Etiquette",
    "summary": "Protect kykers who het nie gekyk die nuutste episode nog deur marking plot besonderhede met spoiler merkers.",
    "steps": [
      {
        "title": "Begin Opmerkings met die [SPOILER] Merker",
        "description": "Type [SPOILER] by die beginning van jou opmerking voor writing recent anime of manga plot besonderhede.",
        "keywords": [
          "Spoiler Merker",
          "Gemeenskap Etiquette"
        ]
      },
      {
        "title": "Text Outomaties Blurs Tot Tapped",
        "description": "Jou opmerking renders agter 'n tik-na-onthul overlay so kykers is nie spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tik na Onthul"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Persoonlik Anti-Spoiler Beskerming in Opmerkings & Danmaku",
    "summary": "Outomaties versteek spoiler-tagged opmerkings en geblokkeer sleutelwoorde terwyl catching op op ongoing anime reeks.",
    "steps": [
      {
        "title": "Open Privaatheid & Gemeenskap Instellings",
        "description": "Gaan na Instellings > Privaatheid & Data > Anti-Spoiler Filter.",
        "keywords": [
          "Anti-Spoiler",
          "Viewer Beskerming"
        ]
      },
      {
        "title": "Turn Op Spoiler-Gratis Modus",
        "description": "Skakelaar op Versteek Spoiler Opmerkings so risky remarks stay collapsed unless jy kies na onthul them.",
        "keywords": [
          "Versteek Spoilers",
          "Collapsed Opmerkings"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Binne Opmerkings",
    "summary": "Skakel exact scene times in jou opmerkings so readers kan jump straight na that moment in een tik.",
    "steps": [
      {
        "title": "Type MM:SS Tyd Format in Jou Opmerking",
        "description": "Write timestamps soos 03:45 of 12:08 binne jou opmerking text.",
        "keywords": [
          "Opmerking Tydstempel",
          "Format 03:45"
        ]
      },
      {
        "title": "Plasing na Convert in Clickable Blou Links",
        "description": "KuroTube turns timestamps in clickable blou seek links vir die video speler.",
        "keywords": [
          "Blou Skakel",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, en Strikethrough Text in Opmerkings",
    "summary": "Highlight key points in anime reviews of dialogue quotes met simple text formatting syntax.",
    "steps": [
      {
        "title": "Wrap Words met Formatting Symbols",
        "description": "Wrap text met asterisks (*bold*), underscores (_italic_), of hyphens (-strikethrough-).",
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Plasing en Verify Rendered Style",
        "description": "Eenkeer posted, jou opmerking displays met die applied formatting.",
        "keywords": [
          "Opmerking Style",
          "Resensie"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out en Hiding Gebruikers Van Jou Kanaal",
    "summary": "Keep discussions peaceful deur hiding disruptive gebruikers so their opmerkings geen longer appear op jou videos.",
    "steps": [
      {
        "title": "Tik Three Dots op die Disruptive Opmerking",
        "description": "Open die opsies volgende na die gebruiker sending spam of insults.",
        "keywords": [
          "Block Gebruiker",
          "Versteek Gebruiker"
        ]
      },
      {
        "title": "Kies Versteek Gebruiker van Kanaal",
        "description": "Kies Versteek Gebruiker van Kanaal. Their toekoms opmerkings stay invisible na ander kykers op jou videos.",
        "keywords": [
          "Kanaal Versteek",
          "Gemeenskap Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sending Tako Maskot Expression Stickers in Regstreeks Klets & Opmerkings",
    "summary": "Wys jou enthusiasm met amptelik animated stickers van Tako, die cute blou maskot, met 12 uitdrukkings.",
    "steps": [
      {
        "title": "Tik die Plakker Ikoon in die Boodskap Invoer Box",
        "description": "Binne die opmerking of Regstreeks Klets balk, tik die plakker ikoon op die regs side.",
        "keywords": [
          "Tako Stickers",
          "Maskot Uitdrukkings"
        ]
      },
      {
        "title": "Pick 'n Tako Plakker en Stuur",
        "description": "Kies uitdrukkings such soos Love, Excited, Thumbs-Op, of Surprised na los them in klets.",
        "keywords": [
          "Tako Klein",
          "Regstreeks Klets"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Creators of Gebruikers met @handle Merkers",
    "summary": "Merker vriende of creators in discussions so they receive direct antwoord kennisgewings.",
    "steps": [
      {
        "title": "Type @ Followed deur die Handle Naam",
        "description": "Terwyl composing 'n opmerking of antwoord, type @ followed deur die eerste letters van die gebruikersnaam.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Kies die Rekening van Autocomplete",
        "description": "Tik die matching rekening in die opspring list na skakel die mention kennisgewing properly.",
        "keywords": [
          "Autocomplete",
          "Merker Kennisgewing"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Colors en Skerm Position (Top/Bottom)",
    "summary": "Style jou Danmaku boodskap soos pinned top/bottom onderskrifte vir vertaling notas of special reactions.",
    "steps": [
      {
        "title": "Tik die Palet Ikoon Langs Danmaku Invoer",
        "description": "Wanneer typing 'n Danmaku opmerking onder die speler, tik die kleur palet ikoon.",
        "keywords": [
          "Danmaku Colors",
          "Text Position"
        ]
      },
      {
        "title": "Kies Kleur en Vertoon Modus",
        "description": "Pick 'n text kleur (white, cyan, sakura, gold) en kies Rol, Fixed Bo, of Fixed Onder modus.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Vertoon Modus"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Opmerkings Held vir Resensie in Skepper Ateljee",
    "summary": "Opmerkings containing verdagte links of sensitief bepalings is held tot jy approve of verwyder them.",
    "steps": [
      {
        "title": "Open Opmerkings in Skepper Ateljee",
        "description": "Gaan na Skepper Ateljee > Gemeenskap > Held vir Resensie oortjie.",
        "keywords": [
          "Held vir Resensie",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Vee uit, of Merk soos Spam",
        "description": "Tik die checkmark na publiseer die opmerking of die trash ikoon na verwyder it permanent.",
        "keywords": [
          "Approve Opmerking",
          "Vee uit Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling of Disabling Opmerkings op Specific Videos",
    "summary": "Creators kan pause opmerkings op 'n individual video of require approval voor publishing.",
    "steps": [
      {
        "title": "Open Video Besonderhede in Ateljee",
        "description": "Kies die target video in Skepper Ateljee > Inhoud en open Opmerkings & Ratings.",
        "keywords": [
          "Deaktiveer Opmerkings",
          "Strict Moderation"
        ]
      },
      {
        "title": "Kies Opmerking Sigbaarheid Beleid",
        "description": "Kies Allow Alle, Hou vas Potentially Inappropriate Opmerkings, Hou vas Alle, of Deaktiveer Opmerkings.",
        "keywords": [
          "Hou vas Alle",
          "Video Instellings"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sortering Opmerkings deur Bo of Newest Eerste",
    "summary": "Skakelaar opmerking sortering na lees bo-voted discussions of monitor die freshest regstreeks reactions chronologically.",
    "steps": [
      {
        "title": "Tik Sorteer Deur in die Opmerking Kop",
        "description": "Onder die video speler, tik die Sorteer ikoon langs die Opmerkings heading.",
        "keywords": [
          "Sorteer Opmerkings",
          "Bo vs Newest"
        ]
      },
      {
        "title": "Kies Bo Opmerkings of Newest Eerste",
        "description": "Kies Newest Eerste na aansig incoming opmerkings in reverse chronological volgorde.",
        "keywords": [
          "Chronological",
          "Bo Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating en Sharing 5–60 Tweede Video Knipsels",
    "summary": "Turn funny moments of epic anime scenes in loopable 5–60 tweede shareable knipsels.",
    "steps": [
      {
        "title": "Tik die Scissors (Clip) Knoppie Onder die Speler",
        "description": "Terwyl kyk 'n video, rol die action row beneath die titel en tik Skep Knipsel.",
        "keywords": [
          "Skep Knipsel",
          "Epic Moment"
        ]
      },
      {
        "title": "Kies Tyd Range, Voeg by Titel, en Deel",
        "description": "Stel 'n duur tussen 5 en 60 sekondes, titel jou knipsel, en tik Deel Knipsel.",
        "keywords": [
          "Knipsel Skakel",
          "60-Tweede Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "How Soos en Dislike Affect Aanbevelings",
    "summary": "Soos en Dislike signals tune jou Tuis aanbevelings terwyl providing privaat skepper terugvoer.",
    "steps": [
      {
        "title": "Tik Thumbs Op na Stoor na Gehou van Videos",
        "description": "Videos jy soos is outomaties gestoor na jou Gehou van Videos speellys in Biblioteek.",
        "keywords": [
          "Gehou van Videos",
          "Soos Knoppie"
        ]
      },
      {
        "title": "Dislike Counts Remain Privaat",
        "description": "Dislike counts remain privaat vir skepper evaluation in Ateljee en is hidden publicly.",
        "keywords": [
          "Privaat Terugvoer",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Opmerking Antwoord en Gemeenskap Aktiwiteit Kennisgewings",
    "summary": "Kies whether na receive alerts vir antwoorde, mentions, of gemeenskap polls van subscribed kanale.",
    "steps": [
      {
        "title": "Open Toep Kennisgewing Instellings",
        "description": "Tik die bell ikoon, then tik die gear ikoon op die Kennisgewings bladsy.",
        "keywords": [
          "Antwoord Alerts",
          "Kennisgewing Bell"
        ]
      },
      {
        "title": "Skakel Kennisgewing Categories",
        "description": "Skakel Antwoorde na my opmerkings, Mentions, en Gemeenskap Posts soos desired.",
        "keywords": [
          "Mentions",
          "Gemeenskap Posts"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Pasgemaak Geblokkeer Words vir Regstreeks Klets Moderation",
    "summary": "Outomaties filter external links, gambling spam, en profanity met kanaal-wide blocklists.",
    "steps": [
      {
        "title": "Open Geblokkeer Words in Gemeenskap Instellings",
        "description": "Gaan na Skepper Ateljee > Instellings > Gemeenskap > Outomaties Filters.",
        "keywords": [
          "Geblokkeer Words",
          "Outomaties Filters"
        ]
      },
      {
        "title": "Separate Sleutelwoorde deur Commas en Aktiveer Block Links",
        "description": "Voer in comma-separated geblokkeer bepalings en aktiveer Block URLs in nuwe opmerkings.",
        "keywords": [
          "Block URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting 'n Resensie As Jou Opmerking Was Mistakenly Removed",
    "summary": "As 'n respectful anime opmerking was held due na false-positive sleutelwoord matching, jy kan dien in it vir resensie.",
    "steps": [
      {
        "title": "Kontroleer die Opmerking Removal Kennisgewing",
        "description": "Open die stelsel kennisgewing regarding die held of removed opmerking en resensie die flagged part.",
        "keywords": [
          "Opmerking Resensie",
          "AI Filter"
        ]
      },
      {
        "title": "Dien in 'n Text Appeal na Gemeenskap Ondersteuning",
        "description": "Gebruik die Hulp Middel kontak vorm onder Opmerkings & Danmaku met 'n snippet van jou boodskap.",
        "keywords": [
          "Opmerking Appeal",
          "Hulp Middel"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding My KuroCoin Digital Geldeenheid en Exchange Koers",
    "summary": "KuroCoin is KuroTube amptelik digital geldeenheid, fixed by 1 KuroCoin = Rp 1,000 (or $0.10) vir skepper ondersteuning transactions.",
    "steps": [
      {
        "title": "Open My KuroCoin Beursie",
        "description": "Open die navigasie Laai of Sybalk en kies My KuroCoin.",
        "keywords": [
          "My KuroCoin",
          "Exchange Koers"
        ]
      },
      {
        "title": "Monitor Aktief Balans en Maandeliks Geskiedenis",
        "description": "Op die beursie paneelbord, aansig Totaal KuroCoin, Withdrawable Balans, en Balans Onder Resensie.",
        "keywords": [
          "Totaal KuroCoin",
          "Withdrawable Balans"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "How na Bo Op KuroCoin Bundles van die Beursie Bladsy",
    "summary": "Bo op jou KuroCoin balans met tiered bundles that include bonus munte vir sending gifts en subscribing na VIP kanale.",
    "steps": [
      {
        "title": "Tik Koop Munte in die Beursie",
        "description": "Open die My KuroCoin bladsy en tik die Koop Munte knoppie.",
        "keywords": [
          "Bo Op",
          "Koop Munte"
        ]
      },
      {
        "title": "Kies Munt Bundle en Betaling Metode",
        "description": "Kies jou desired bundle, kies QRIS of 'n E-Beursie betaling metode, en bevestig.",
        "keywords": [
          "Munt Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guide na Bo-Op Betalings Met Dynamic QRIS Codes",
    "summary": "KuroTube Dynamic QRIS stelsel generates 'n unique QR kode per transaksie versoenbaar met Indonesian banking apps en e-wallets.",
    "steps": [
      {
        "title": "Kies QRIS by Checkout",
        "description": "In die Bo Op betaling modal, kies QRIS na generate 'n dynamic QR kode met die exact payable bedrag.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan of Stoor die QR Beeld Voor Vervaldatum",
        "description": "Scan die QR kode met jou mobile banking of e-beursie toep binne die displayed betaling countdown.",
        "keywords": [
          "Mobile Banking",
          "Betaling Venster"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "How na Bo Op Met GoPay Digital Beursie",
    "summary": "Voltooi KuroCoin bo-ups quickly met die GoPay rekening linked op jou Android phone.",
    "steps": [
      {
        "title": "Kies GoPay van Betaling Methods",
        "description": "Op die KuroCoin checkout skerm, kies GoPay en tik Gaan voort na Betaling.",
        "keywords": [
          "GoPay",
          "Instant Betaling"
        ]
      },
      {
        "title": "Authorize met Jou Gojek Speld",
        "description": "Bevestig die faktuur breakdown en voer in jou GoPay Speld tot die transaksie status opdaterings na Voltooi.",
        "keywords": [
          "GoPay Speld",
          "Bevestig Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "How na Bo Op Met DANA Digital Beursie",
    "summary": "Gebruik jou DANA balans of linked bank kaart binne DANA na koop KuroCoin bundles met nul hidden fees.",
    "steps": [
      {
        "title": "Kies DANA Betaling Metode",
        "description": "Tik DANA in die My KuroCoin betaling selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Verify Phone Nommer en DANA Speld",
        "description": "Volg die veilig redirect na DANA checkout en bevestig jou Speld na receive munte instantly.",
        "keywords": [
          "DANA Speld",
          "Instant Munte"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "How na Bo Op Met OVO Digital Beursie",
    "summary": "Pay vir KuroCoin bundles met jou OVO-registered phone nommer via OVO push kennisgewing approval.",
    "steps": [
      {
        "title": "Kies OVO en Voer in Registered Phone Nommer",
        "description": "Kies OVO op die betaling skerm en voer in die mobile nommer linked na jou OVO rekening.",
        "keywords": [
          "OVO",
          "Push Kennisgewing"
        ]
      },
      {
        "title": "Approve Betaling in die OVO Toep Binne 60 Sekondes",
        "description": "Open die incoming OVO push waarskuwing op jou phone en tik Pay voor die 60-tweede timer expires.",
        "keywords": [
          "Bevestig OVO",
          "60 Sekondes"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "How na Bo Op Met ShopeePay en LinkAja",
    "summary": "Ondersteuning jou gunsteling anime creators seamlessly met jou ShopeePay of LinkAja balans directly van die beursie.",
    "steps": [
      {
        "title": "Kies ShopeePay of LinkAja Logo",
        "description": "In die KuroCoin Bo Op vorm, tik ShopeePay of LinkAja en druk Pay Nou.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Voltooi Betaling in die Linked Beursie Toep",
        "description": "Voer in jou e-beursie sekuriteit Speld en return na KuroTube na sien jou updated balans.",
        "keywords": [
          "Sekuriteit Speld",
          "Balans Opdatering"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Sending Animated Gifts en Ondersteuning Stickers Tydens Regstreeks Streams",
    "summary": "Wys direct appreciation na streamers en anime creators tydens regstreeks broadcasts met animated KuroCoin gifts.",
    "steps": [
      {
        "title": "Tik die Gift Box Ikoon in Regstreeks Klets",
        "description": "Terwyl kyk 'n Regstreeks Stream of Premiere, tik die gift ikoon langs die regstreeks klets invoer.",
        "keywords": [
          "Animated Gift",
          "Regstreeks Klets"
        ]
      },
      {
        "title": "Pick 'n Gift en Bevestig Stuur",
        "description": "Kies 'n gift tier in KuroCoin en tik Stuur. 'n special animasie plays op skerm vir everyone kyk.",
        "keywords": [
          "Stuur Gift",
          "Skepper Ondersteuning"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sending Highlighted Super Danmaku Messages in Videos & Regstreeks",
    "summary": "Super Danmaku pins jou question of shout-out na die bo van klets met 'n vibrant highlighted agtergrond.",
    "steps": [
      {
        "title": "Kies Highlight Boodskap in Ondersteuning Kieslys",
        "description": "Tik die KuroCoin ikoon in die Regstreeks Klets balk en kies Super Danmaku / Highlight Boodskap.",
        "keywords": [
          "Super Danmaku",
          "Highlight Boodskap"
        ]
      },
      {
        "title": "Write Boodskap, Kies Kleur Tier, en Stuur",
        "description": "Hoër KuroCoin tiers keep jou highlighted boodskap pinned by die bo van klets vir longer.",
        "keywords": [
          "Kleur Tier",
          "Speld Boodskap"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing na VIP Kanaal Memberships",
    "summary": "Ontsluit members-slegs videos, loyalty badges langs jou naam, en exclusive skepper plakker pakkies deur maandeliks memberships.",
    "steps": [
      {
        "title": "Tik die Join Knoppie op 'n Kanaal Bladsy",
        "description": "Besoek jou gunsteling skepper kanaal en tik Join volgende na die Teken in knoppie.",
        "keywords": [
          "VIP Lidmaatskap",
          "Join Knoppie"
        ]
      },
      {
        "title": "Kies VIP Tier en Bevestig met KuroCoin",
        "description": "Resensie elke Tier's perks en bevestig maandeliks fakturering met jou KuroCoin balans.",
        "keywords": [
          "VIP Tier",
          "Members-Slegs Videos"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements vir KuroTube Creators",
    "summary": "Leer die intekenaar thresholds, kyk-hour targets, en beleid requirements needed na aktiveer KuroCoin monetization.",
    "steps": [
      {
        "title": "Meet die 1,000 Intekenaar en Kyk-Hour Threshold",
        "description": "Reach by least 1,000 subscribers along met 4,000 regular kyk hours of 3 miljoen KuroShorts kyke in 90 dae.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Kyk Hours"
        ]
      },
      {
        "title": "Apply vir Resensie in Ateljee Verdien Oortjie",
        "description": "Aktiveer 2FA, maintain nul aktief beleid strikes, en tik Apply Nou in die Ateljee Monetization oortjie.",
        "keywords": [
          "Monetization Resensie",
          "Skepper Ateljee"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Balans vs. Balans Onder Resensie Explained",
    "summary": "Understand why newly received gifts of royalties tydelik wys soos Onder Resensie voor moving na Withdrawable Balans.",
    "steps": [
      {
        "title": "Kontroleer Balans Breakdown in My KuroCoin",
        "description": "Kontroleer die two main balans cards: Withdrawable KuroCoin en KuroCoin Onder Resensie.",
        "keywords": [
          "Onder Resensie",
          "Sekuriteit Clearing"
        ]
      },
      {
        "title": "Wag vir die 72-Hour Sekuriteit Clearing Venster",
        "description": "Nuwe skepper earnings undergo anti-fraud verifikasie vir 1–3 business dae voor clearing in Withdrawable Balans.",
        "keywords": [
          "Royalty Verifikasie",
          "Ready na Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Balans na 'n Plaaslik Bank Rekening",
    "summary": "Cash out jou KuroCoin skepper earnings directly in jou bank rekening binne 1 business dag.",
    "prerequisites": "Withdrawable Balans meets die minimum payout threshold en KYC identiteit verifikasie is voltooi.",
    "steps": [
      {
        "title": "Tik Withdraw in My KuroCoin",
        "description": "Open My KuroCoin en tik die Withdraw knoppie.",
        "keywords": [
          "Withdrawal",
          "Cash Out"
        ]
      },
      {
        "title": "Voer in Munt Bedrag en Destination Bank Rekening",
        "description": "Kies jou bank (BCA, Mandiri, BRI, BNI, etc.), voer in 'n rekening registered onder jou eie naam, en bevestig.",
        "keywords": [
          "Bank Rekening",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Balans na 'n Geverifieer E-Beursie",
    "summary": "In addition na bank transfers, creators kan cash out earnings directly na GoPay, DANA, of OVO.",
    "steps": [
      {
        "title": "Kies E-Beursie in die Withdrawal Vorm",
        "description": "Op die My KuroCoin withdrawal skerm, skakelaar die payout metode na E-Beursie.",
        "keywords": [
          "E-Beursie Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Rekening Holder Phone Nommer",
        "description": "Ensure jou e-beursie rekening is fully verified/upgraded so payout limits is nie verwerp.",
        "keywords": [
          "Geverifieer Beursie",
          "Phone Nommer"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Skepper Identiteit Verifikasie (KYC) Voor Eerste Payout",
    "summary": "Identiteit verifikasie protects skepper earnings against ongemagtig withdrawals en complies met financial regulations.",
    "steps": [
      {
        "title": "Open die KYC Vorm in Beursie Instellings",
        "description": "Gaan na My KuroCoin > Skepper Identiteit Verifikasie.",
        "keywords": [
          "Skepper KYC",
          "Funds Sekuriteit"
        ]
      },
      {
        "title": "Laai op 'n Maak skoon Government-Issued ID",
        "description": "Capture jou ID kaart of passport in bright lighting along met 'n quick selfie kontroleer. Reviews voltooi binne 24 hours.",
        "keywords": [
          "ID Verifikasie",
          "Selfie Kontroleer"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Maandeliks Transaksie Geskiedenis en Amptelik Invoices",
    "summary": "Sneller alle incoming en outgoing KuroCoin aktiwiteit deur month en open digital invoices voltooi met volgorde numbers.",
    "steps": [
      {
        "title": "Kies 'n Month Onder Maandeliks KuroCoin Summary",
        "description": "Op die My KuroCoin bladsy, tik die month selector of Aansig Alle Maande na inspect jou voltooi grootboek.",
        "keywords": [
          "Maandeliks Geskiedenis",
          "Inkomste Filter"
        ]
      },
      {
        "title": "Tik Enige Transaksie Row na Aansig Faktuur",
        "description": "Tik enige transaksie row na open die Amptelik Transaksie Faktuur modal met volle volgorde ID en status.",
        "keywords": [
          "Amptelik Faktuur",
          "Volgorde Nommer"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Hangende KuroCoin Purchases of Ontbreek Balans",
    "summary": "As jou bank of e-beursie was debited but jou KuroCoin balans hasn't updated nog, volg these sinkroniseer checks.",
    "steps": [
      {
        "title": "Wag 5 Minutes en Verfris die Beursie Bladsy",
        "description": "Reopen My KuroCoin en kontroleer whether die volgorde nommer appears in jou transaksie geskiedenis.",
        "keywords": [
          "Ontbreek Balans",
          "Hangende Volgorde"
        ]
      },
      {
        "title": "Kontak Ondersteuning met Jou Betaling Kwitansie",
        "description": "As munte haven't arrived na 15 minutes, dien in die volgorde nommer en betaling screenshot via Hulp Middel.",
        "keywords": [
          "Betaling Kwitansie",
          "Fakturering Ondersteuning"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Terugbetaling Beleid en Ongemagtig Transaksie Disputes",
    "summary": "Leer which munt purchases qualify vir refunds en how na rapporteer ongemagtig rekening charges.",
    "steps": [
      {
        "title": "Bevestig Munte Remain Unused",
        "description": "Terugbetaling requests mag wees filed binne 48 hours van aankoop provided die munt balans remains untouched.",
        "keywords": [
          "KuroCoin Terugbetaling",
          "48 Hours"
        ]
      },
      {
        "title": "Dien in 'n Terugbetaling Ticket in Hulp Middel",
        "description": "Include die Transaksie ID en reason so our fakturering team kan resensie terugbetaling eligibility.",
        "keywords": [
          "Transaksie ID",
          "Fakturering Team"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimum Payouts, Clearing Fees, en Withdrawal Taxes",
    "summary": "Resensie minimum withdrawal amounts en transparent clearing of bank fooi breakdowns voor initiating 'n payout.",
    "steps": [
      {
        "title": "Inspect die Summary Voor Confirming Withdrawal",
        "description": "Die Withdraw vorm clearly breaks af gross bedrag, clearing fooi, en net payout voor confirmation.",
        "keywords": [
          "Minimum Payout",
          "Clearing Fooi"
        ]
      },
      {
        "title": "Meet die 50 KuroCoin Minimum Threshold",
        "description": "Ensure jou Withdrawable Balans is by least 50 KuroCoin (Rp 50,000 / $5.00) na aktiveer payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling 'n Dedicated Transaksie Sekuriteit Speld vir My KuroCoin",
    "summary": "Voeg by 'n 6-digit Speld requirement voor sending high-waarde gifts, buying munte, of withdrawing skepper payouts.",
    "steps": [
      {
        "title": "Open Beursie Sekuriteit Instellings",
        "description": "Tik die gear ikoon in My KuroCoin en kies Stel Beursie Speld.",
        "keywords": [
          "Beursie Speld",
          "Transaksie Sekuriteit"
        ]
      },
      {
        "title": "Stel 'n Unique 6-Digit Speld",
        "description": "Kies 'n non-obvious 6-digit combination en avoid birthdates na keep jou balans protected.",
        "keywords": [
          "6-Digit Speld",
          "Balans Beskerming"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Deel en Fan Ondersteuning Splits",
    "summary": "KuroTube offers creators 'n competitive revenue deel oor video ads, VIP memberships, en KuroCoin gifts.",
    "steps": [
      {
        "title": "Resensie Revenue Split Percentages in Ateljee",
        "description": "Open Skepper Ateljee > Verdien na inspect exact net revenue split ratios vir elke monetization stream.",
        "keywords": [
          "Revenue Deel",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daagliks Revenue Estimates",
        "description": "Estimated royalties opdatering elke 24 hours en finalize cleanly by die end van elke calendar month.",
        "keywords": [
          "Maandeliks Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying en Sending Exclusive Anime Plakker Pakkies van die Gemeenskap Store",
    "summary": "Bestee KuroCoin na ontsluit limited-edition anime plakker bundles usable oor opmerking threads en regstreeks chats op KuroTube.",
    "steps": [
      {
        "title": "Open Plakker Catalog van die Plakker Picker",
        "description": "Tik die plakker ikoon in opmerkings en druk die cart (+) knoppie na blaai premium pakkies.",
        "keywords": [
          "Exclusive Stickers",
          "Gemeenskap Store"
        ]
      },
      {
        "title": "Redeem met KuroCoin en Laai af Pack",
        "description": "Kies jou gunsteling plakker pack, bevestig die KuroCoin aankoop, en begin met them permanent.",
        "keywords": [
          "Plakker Bundle",
          "Redeem Munte"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Aktief VIP Memberships en Canceling Outo-Hernwing",
    "summary": "Resensie alle aktief kanaal memberships en turn off volgende-month outo-hernwing anytime sonder penalty.",
    "steps": [
      {
        "title": "Open VIP Memberships in Jou Beursie",
        "description": "Gaan na My KuroCoin > Aktief Memberships of open die Memberships oortjie op jou Profiel.",
        "keywords": [
          "Bestuur Memberships",
          "Outo-Hernwing"
        ]
      },
      {
        "title": "Kies Kanselleer Hernwing",
        "description": "Tik die kanaal en kies Deaktiveer Outo-Hernwing. Jou VIP perks remain aktief deur die end van die current fakturering cycle.",
        "keywords": [
          "Kanselleer VIP",
          "Fakturering Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Beursie Vertoon Geldeenheid Tussen IDR en USD",
    "summary": "Estimated KuroCoin fiat equivalents outomaties adapt na jou toep taal en geldeenheid preference.",
    "steps": [
      {
        "title": "Kontroleer Koers Info in My KuroCoin",
        "description": "Tik die info (i) ikoon in die My KuroCoin kop na aansig fixed equivalents van Rp 1,000 en $0.10 per munt.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Koers"
        ]
      },
      {
        "title": "Change Taal of Geldeenheid Preference in Instellings",
        "description": "Skakelaar tussen English en Indonesian in Instellings > Vertoon & Taal na opdatering die primary vertoon geldeenheid.",
        "keywords": [
          "Geldeenheid Format",
          "Region Instellings"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Event Rewards en KuroCoin Bonus Vouchers",
    "summary": "Redeem amptelik promo codes van KuroCon gemeenskap events of skepper giveaways na claim bonus KuroCoin.",
    "steps": [
      {
        "title": "Open Redeem Kode in My KuroCoin",
        "description": "Rol af My KuroCoin en tik Redeem Voucher Kode.",
        "keywords": [
          "Voucher Kode",
          "Event Bonus"
        ]
      },
      {
        "title": "Voer in Amptelik Promo Kode en Claim",
        "description": "Voer in die uppercase promo kode accurately voor die seasonal event venster closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Gratis KuroCoin Generator Scams en Phishing Links",
    "summary": "Protect jou rekening deur nooit entering passwords of OTP codes op derde-party sites promising gratis KuroCoin.",
    "steps": [
      {
        "title": "Beware van Generator Sites en Verdagte DMs",
        "description": "KuroTeam nooit distributes KuroCoin deur external websites asking vir jou meld aan credentials of verifikasie deposits.",
        "keywords": [
          "Anti-Phishing",
          "Munt Scam"
        ]
      },
      {
        "title": "Rapporteer Scam Rekeninge na Sekuriteit",
        "description": "Onmiddellik rapporteer spam opmerkings promoting munt generators en change jou wagwoord as jy opened enige verdagte skakel.",
        "keywords": [
          "Phishing Rapporteer",
          "Beursie Sekuriteit"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "How na Skep 'n Nuwe Anime Speellys en Voeg by Videos",
    "summary": "Organize opening themes, gunsteling episodes, of animasie tutorials in neat themed speellyste.",
    "steps": [
      {
        "title": "Tik Stoor op die Speler of Video Kaart",
        "description": "Kies die Stoor / Voeg by na Speellys ikoon onder die speler of binne 'n video kaart three-dot kieslys.",
        "keywords": [
          "Skep Speellys",
          "Stoor Video"
        ]
      },
      {
        "title": "Tik + Nuwe Speellys en Voer in 'n Titel",
        "description": "Voer in 'n speellys naam, pick 'n privaatheid vlak (Public, Unlisted, of Privaat), en tik Skep.",
        "keywords": [
          "Nuwe Speellys",
          "Speellys Privaatheid"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Speellys Videos en Setting 'n Pasgemaak Voorblad Kleinkiekie",
    "summary": "Volgorde episodes sequentially of stel jou beste video raam soos die speellys voorblad kleinkiekie.",
    "steps": [
      {
        "title": "Open Speellys Besonderhede in Biblioteek",
        "description": "Gaan na Speellyste van die sybalk en open die speellys jy wish na redigeer.",
        "keywords": [
          "Video Volgorde",
          "Speellys Besonderhede"
        ]
      },
      {
        "title": "Sleep Handles Langs Videos na Reorder",
        "description": "Druk en sleep die two-line handle langs enige item na reorder, of kies Stel soos Speellys Kleinkiekie van die three-dot kieslys.",
        "keywords": [
          "Sleep en Los",
          "Speellys Kleinkiekie"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Vriende na Co-Bestuur 'n Collaborative Speellys",
    "summary": "Collaborative speellyste allow veelvoudig gebruikers na voeg by musiek videos of anime aanbevelings na die selfde shared list.",
    "steps": [
      {
        "title": "Open Redigeer Speellys Instellings en Aktiveer Collaboration",
        "description": "Tik die pencil ikoon op jou speellys en open Collaborators.",
        "keywords": [
          "Collaborative Speellys",
          "Invite Vriende"
        ]
      },
      {
        "title": "Deel die Collaborator Invite Skakel",
        "description": "Skakel Collaborators Kan Voeg by Videos op en kopieer die invite skakel na stuur na vriende.",
        "keywords": [
          "Invite Skakel",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Met Kyk Later na Stoor Videos vir Jou Queue",
    "summary": "Quickly boekmerk interesting videos op Tuis na Kyk Later so jy do nie lose sneller van them wanneer busy.",
    "steps": [
      {
        "title": "Tik die Clock Ikoon of Three-Dot Kieslys",
        "description": "Open die three-dot kieslys op enige video kaart en kies Stoor na Kyk Later.",
        "keywords": [
          "Kyk Later",
          "Stoor Queue"
        ]
      },
      {
        "title": "Maak skoon Gekyk Videos",
        "description": "Open Kyk Later en kies Verwyder Gekyk Videos na keep jou queue tidy.",
        "keywords": [
          "Verwyder Gekyk",
          "Kyk Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Terugspeel Outomaties Van Where Jy Links Off",
    "summary": "KuroTube remembers jou laaste terugspeel tydstempel so videos resume regs where jy links off wanneer reopened.",
    "steps": [
      {
        "title": "Kontroleer die Vordering Balk op Video Thumbnails",
        "description": "Partially gekyk videos vertoon 'n cyan vordering balk along die onder edge van die kleinkiekie.",
        "keywords": [
          "Resume Terugspeel",
          "Laaste Position"
        ]
      },
      {
        "title": "Tik die Video na Resume Outomaties",
        "description": "Reopen die video van Tuis of Geskiedenis na pick op onmiddellik van die gestoor tydstempel.",
        "keywords": [
          "Vordering Balk",
          "Resume"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Jou Gehou van Videos List en Filtering deur Kategorie",
    "summary": "Revisit elke anime MV, OST, of resensie jy gehou van in een organized biblioteek bladsy.",
    "steps": [
      {
        "title": "Open Gehou van Videos in Biblioteek",
        "description": "Tik Gehou van Videos in die Sybalk of Navigasie Laai.",
        "keywords": [
          "Gehou van Videos",
          "Biblioteek"
        ]
      },
      {
        "title": "Speel Alle Sequentially of Skommel",
        "description": "Tik Speel Alle of Skommel na speel deur jou favorites continuously.",
        "keywords": [
          "Speel Alle",
          "Skommel"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Laai af 'n Hele Speellys Vanlyn af vir Long Trips",
    "summary": "Stoor tyd voor flights of train rides deur laai af 'n hele speellys van episodes in 'n enkel tik.",
    "steps": [
      {
        "title": "Open die Speellys na Laai af",
        "description": "Open enige speellys detail bladsy containing vanlyn af-eligible videos.",
        "keywords": [
          "Laai af Speellys",
          "Travel"
        ]
      },
      {
        "title": "Tik Laai af in die Speellys Kop",
        "description": "Tik die downward arrow ikoon by die bo van die speellys en pick jou preferred resolusie.",
        "keywords": [
          "Vanlyn af Resolusie",
          "Batch Laai af"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Vanlyn af Aflaaie na Wi-Fi Slegs",
    "summary": "Prevent large episode aflaaie van draining cellular data deur limiting aflaaie na Wi-Fi networks.",
    "steps": [
      {
        "title": "Open Toep Laai af Instellings",
        "description": "Gaan na Profiel > Aflaaie en tik die Gear ikoon in die bo regs.",
        "keywords": [
          "Wi-Fi Slegs",
          "Laai af Instellings"
        ]
      },
      {
        "title": "Aktiveer Laai af oor Wi-Fi Slegs",
        "description": "Skakelaar op Laai af oor Wi-Fi Slegs so queues pause outomaties op cellular data.",
        "keywords": [
          "Outo Pause",
          "Stoor Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Met Slim Aflaaie Tailored na Jou Interests",
    "summary": "Slim Aflaaie outomaties saves opkomende episodes of curated picks terwyl charging op Wi-Fi.",
    "steps": [
      {
        "title": "Aktiveer Slim Aflaaie in Aflaaie",
        "description": "Open Aflaaie > Instellings en turn op Slim Aflaaie.",
        "keywords": [
          "Slim Aflaaie",
          "Automatic"
        ]
      },
      {
        "title": "Stel 'n Maksimum Berging Cap",
        "description": "Stel 'n berging cap (such soos 2 GB of 5 GB) so jou toestel berging nooit fills op unexpectedly.",
        "keywords": [
          "Berging Cap",
          "Toestel Berging"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Vanlyn af Video Licenses Na 30 Dae",
    "summary": "Vanlyn af gestoor videos require 'n brief internet kontroleer elke 30 dae na verify lisensie validity.",
    "steps": [
      {
        "title": "Connect na 'n Aktief Internet Verbinding",
        "description": "Connect jou phone na Wi-Fi of mobile data vir 'n min sekondes en launch KuroTube.",
        "keywords": [
          "Vanlyn af Lisensie",
          "30 Dae"
        ]
      },
      {
        "title": "Open Aflaaie vir Automatic Hernwing",
        "description": "Jou aflaaie list outomaties refreshes vanlyn af terugspeel certificates vir nog 'n 30 dae.",
        "keywords": [
          "Hernu Certificate",
          "Aflaaie"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Vee uit Specific Downloaded Videos of Freeing Vanlyn af Berging",
    "summary": "Gratis op Android berging spasie deur removing downloaded videos jy het reeds klaar kyk.",
    "steps": [
      {
        "title": "Open die Aflaaie Bladsy",
        "description": "Gaan na Profiel > Aflaaie na aansig die lêer grootte van elke gestoor video.",
        "keywords": [
          "Vee uit Laai af",
          "Gratis Berging"
        ]
      },
      {
        "title": "Tik Three Dots en Kies Verwyder van Aflaaie",
        "description": "Jy kan also tik Vee uit Alle Aflaaie in Laai af Instellings na maak skoon alle gestoor files by eenkeer.",
        "keywords": [
          "Lêer Grootte",
          "Vee uit Alle"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Standard vs. HD Gehalte vir Vanlyn af Aflaaie",
    "summary": "Balans laai af lêer grootte against beskikbaar toestel berging voor stoor videos vanlyn af.",
    "steps": [
      {
        "title": "Open Laai af Gehalte Instellings",
        "description": "Gaan na Aflaaie > Instellings > Laai af Gehalte.",
        "keywords": [
          "Laai af Gehalte",
          "480p vs 720p"
        ]
      },
      {
        "title": "Kies Ask Elke Tyd of Stel 'n Verstek Gehalte",
        "description": "Kies 480p vir compact files (~120 MB per episode) of 720p/1080p vir crisp HD terugspeel.",
        "keywords": [
          "Compact Grootte",
          "Ask Elke Tyd"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Subscribed Kanale en Release Bell Kennisgewings",
    "summary": "Bestuur die anime kanale jy volg en pick which ones stuur instant bell alerts op nuwe oplaaie.",
    "steps": [
      {
        "title": "Open Subscriptions en Tik Alle",
        "description": "Open Subscriptions en tik Alle of Bestuur by die bo regs van jou kanaal row.",
        "keywords": [
          "Subscriptions",
          "Bell Kennisgewing"
        ]
      },
      {
        "title": "Pick Alle, Personalized, of Geen op die Bell Ikoon",
        "description": "Tik die bell ikoon langs elke kanaal na pas aan instant laai op kennisgewings.",
        "keywords": [
          "Alle Kennisgewings",
          "Bestuur Kanale"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering die Subscriptions Voer deur Long Videos, Kort video's, of Regstreeks",
    "summary": "Gebruik filter chips op Subscriptions na focus op volle episodes sonder mixing in kort knipsels.",
    "steps": [
      {
        "title": "Open die Subscriptions Bladsy",
        "description": "Tik Subscriptions in main navigasie.",
        "keywords": [
          "Subscriptions Filter",
          "Long Videos"
        ]
      },
      {
        "title": "Tik 'n Filter Chip Bo die Video Voer",
        "description": "Pick Vandag, Gaan voort Kyk, Unwatched, Regstreeks, of Posts.",
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing 'n Enkel Video van Kyk Geskiedenis Sonder Clearing Everything",
    "summary": "Verwyder accidentally clicked videos so they do nie influence jou Tuis anime aanbevelings.",
    "steps": [
      {
        "title": "Open Kyk Geskiedenis",
        "description": "Open Profiel of die sybalk en kies Geskiedenis.",
        "keywords": [
          "Verwyder Geskiedenis",
          "Enkel Item"
        ]
      },
      {
        "title": "Tik Three Dots en Kies Verwyder van Kyk Geskiedenis",
        "description": "Die video is onmiddellik removed van jou geskiedenis en excluded van toekoms aanbevelings.",
        "keywords": [
          "Clean Aanbevelings",
          "Three-Dot Kieslys"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Kyk Break Reminders",
    "summary": "Protect jou eyes tydens laat-nag anime marathons met automatic break prompts by chosen intervals.",
    "steps": [
      {
        "title": "Open Tyd Gekyk Instellings in Profiel",
        "description": "Gaan na Instellings > Vertoon & Toep > Remind My na Neem 'n Break.",
        "keywords": [
          "Kyk Break",
          "Eye Health"
        ]
      },
      {
        "title": "Stel die Break Reminder Frequency",
        "description": "Kies elke 30, 60, of 90 minutes. Terugspeel gently pauses na wys 'n break reminder.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling 'n Bedtime Reminder",
    "summary": "Stel bedtime begin en end times so KuroTube reminds jy na wrap op laat-nag viewing.",
    "steps": [
      {
        "title": "Open Bedtime Reminder Instellings",
        "description": "Gaan na Instellings > Vertoon & Toep > Remind My Wanneer It Is Bedtime.",
        "keywords": [
          "Bedtime Reminder",
          "Sleep Skedule"
        ]
      },
      {
        "title": "Stel Begin Tyd en Wag Tot Video Finishes",
        "description": "Voer in jou sleep hours en aktiveer Wag tot video finishes voor displaying die reminder.",
        "keywords": [
          "Wag Tot Finish",
          "Bedtime Hours"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding 'n Enkel Video na Veelvoudig Speellyste by Eenkeer",
    "summary": "Assign een video na Gunsteling Musiek en Animasie References simultaneously van 'n enkel dialoog.",
    "steps": [
      {
        "title": "Open Stoor na Speellys Dialoog",
        "description": "Tik Stoor onder die speler of in 'n video kaart kieslys.",
        "keywords": [
          "Multi-Speellys",
          "Checkboxes"
        ]
      },
      {
        "title": "Kontroleer Alle Target Speellyste",
        "description": "Kies die checkboxes langs elke speellys jy wil, then sluit die modal.",
        "keywords": [
          "Kies Speellyste",
          "Quick Stoor"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Soek vir 'n Specific Video Binne 'n Long Kyk Geskiedenis",
    "summary": "Vind videos jy gekyk weke gelede sonder manually scrolling deur hundreds van entries.",
    "steps": [
      {
        "title": "Open Geskiedenis en Tik die Soek Geskiedenis Balk",
        "description": "Gaan na Geskiedenis en tik Soek kyk geskiedenis by die bo.",
        "keywords": [
          "Soek Geskiedenis",
          "Datum Filter"
        ]
      },
      {
        "title": "Type Anime Titel of Skepper Sleutelwoorde",
        "description": "Die list filters dynamically na wys matching verlede videos.",
        "keywords": [
          "Geskiedenis Sleutelwoorde",
          "Vind Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Publiek Speellyste na Communities en Social Media",
    "summary": "Deel jou curated list van beste anime opening themes met vriende via 'n enkel clean speellys skakel.",
    "steps": [
      {
        "title": "Stel Speellys Privaatheid na Publiek of Unlisted",
        "description": "Open jou speellys en verify it is nie stel na Privaat so others kan aansig it.",
        "keywords": [
          "Deel Speellys",
          "Publiek"
        ]
      },
      {
        "title": "Tik Deel in die Speellys Kop",
        "description": "Tik die Deel ikoon en kopieer die skakel of stuur directly na messaging apps.",
        "keywords": [
          "Kopieer Skakel",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Stoor Nog 'n Creator’s Speellys na Jou Biblioteek",
    "summary": "Volg curated speellyste van ander kanale so nuwe episodes appear outomaties in jou Biblioteek.",
    "steps": [
      {
        "title": "Open die Speellys op die Creator’s Kanaal",
        "description": "Kies die Speellyste oortjie op enige kanaal bladsy en open die speellys jy wil.",
        "keywords": [
          "Stoor External Speellys",
          "Biblioteek"
        ]
      },
      {
        "title": "Tik Voeg by (+) Stoor na Biblioteek",
        "description": "Tik Stoor Speellys so it remains accessible in jou Biblioteek kieslys.",
        "keywords": [
          "Biblioteek",
          "Outo Opdatering"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Vanlyn af Aflaaie Stuck by 0% of Paused",
    "summary": "As laai af queues stall despite 'n aktief verbinding, verfris die queue en kontroleer toestel berging en Wi-Fi instellings.",
    "steps": [
      {
        "title": "Kontroleer Wi-Fi Slegs Instellings en Gratis Berging",
        "description": "Maak seker Wi-Fi Slegs is nie blocking cellular aflaaie en verify by least 500 MB gratis spasie.",
        "keywords": [
          "Stalled Queue",
          "Laai af 0%"
        ]
      },
      {
        "title": "Pause en Resume die Laai af Queue",
        "description": "Tik die stalled item in Aflaaie, kies Pause then Resume, of verwyder en re-laai af.",
        "keywords": [
          "Pause en Resume",
          "Re-laai af"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Met die Tyd Gekyk Kaart na Sneller Viewing Aktiwiteit",
    "summary": "Aansig daagliks en weekliks totaal kyk duur metrics directly van jou Profiel kieslys.",
    "steps": [
      {
        "title": "Open Tyd Gekyk in die Profiel Oortjie",
        "description": "Open die Profiel oortjie en kies Tyd Gekyk.",
        "keywords": [
          "Tyd Gekyk",
          "Daagliks Stats"
        ]
      },
      {
        "title": "Resensie die Laaste 7 Dae Chart",
        "description": "Kontroleer jou daagliks gemiddeld kyk minutes en adjust break reminders van die selfde skerm.",
        "keywords": [
          "Weekliks Chart",
          "Tyd Beheer"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Plaaslik Aflaaie Quickly Terwyl Completely Vanlyn af",
    "summary": "Gebruik quick shortcuts na reach jou Aflaaie bladsy even wanneer jou toestel het nul netwerk connectivity.",
    "steps": [
      {
        "title": "Open KuroTube Terwyl Vanlyn af",
        "description": "Wanneer disconnected, die toep shows 'n Vanlyn af banier met 'n direct shortcut knoppie na Aflaaie.",
        "keywords": [
          "Airplane Modus",
          "Vanlyn af Shortcut"
        ]
      },
      {
        "title": "Tik Open Aflaaie",
        "description": "Pick enige gestoor video na speel onmiddellik met HD gehalte en plaaslik onderskrifte.",
        "keywords": [
          "Speel Vanlyn af",
          "Plaaslik Onderskrifte"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "How na Aktiveer Two-Stap Verifikasie (2FA) met OTP",
    "summary": "Two-stap verifikasie protects jou KuroTube rekening van ongemagtig toegang deur requiring 'n OTP kode whenever signing in van 'n nuwe toestel.",
    "prerequisites": "'n authenticator toep (Google Authenticator / Microsoft Authenticator) of 'n aktief mobile phone nommer.",
    "notes": "Store jou emergency Rugsteun Codes in 'n veilig place in case jy ever lose toegang na jou toestel.",
    "steps": [
      {
        "title": "Open Privaatheid & Sekuriteit Kieslys",
        "description": "Gaan na Instellings > Rekening Sekuriteit > Two-Stap Verifikasie.",
        "keywords": [
          "Instellings",
          "Rekening Sekuriteit",
          "2-Stap Verifikasie"
        ]
      },
      {
        "title": "Skakel Jou Authenticator Toep",
        "description": "Scan die secret QR kode of voer in die setup key in jou authenticator toep.",
        "keywords": [
          "Secret QR Kode",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Jou Eerste 6-Digit Kode",
        "description": "Voer in die 6-digit kode displayed in jou authenticator toep na bevestig rekening beskerming activation.",
        "keywords": [
          "6-Digit OTP",
          "Bevestig Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Kyk Geskiedenis, Soek Geskiedenis, en Speellys Privaatheid",
    "summary": "KuroTube gives jy voltooi beheer oor jou browsing geskiedenis data na keep jou persoonlik anime kyk aktiwiteit privaat.",
    "notes": "Clearing jou kyk geskiedenis resets personalized video aanbevelings op jou Tuis voer.",
    "steps": [
      {
        "title": "Open Geskiedenis Instellings",
        "description": "Open Kyk Geskiedenis van jou profiel, then tik die Opsies knoppie in die bo-regs corner.",
        "keywords": [
          "Kyk Geskiedenis",
          "Opsies"
        ]
      },
      {
        "title": "Pause of Maak skoon Geskiedenis",
        "description": "Kies Pause Kyk Geskiedenis na kyk sonder opname entries, of Maak skoon Alle Geskiedenis na wipe jou viewing log.",
        "keywords": [
          "Pause Geskiedenis",
          "Maak skoon Alle Geskiedenis"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Toestel Toestemmings (Camera, Mikrofoon, en Berging)",
    "summary": "KuroTube adheres na die Least Privilege principle, requesting slegs toestemmings strictly vereis vir specific gebruiker features.",
    "notes": "Jy kan revoke optional toestemmings anytime sonder affecting core anime video terugspeel in KuroTube.",
    "steps": [
      {
        "title": "Open Toep Toestemmings Instellings",
        "description": "Gaan na Instellings > Toep Toestemmings binne KuroTube, of open Android Stelsel Instellings > Apps > KuroTube > Toestemmings.",
        "keywords": [
          "Toep Toestemmings",
          "Stelsel Instellings"
        ]
      },
      {
        "title": "Bestuur Kamera en Mikrofoon Toegang",
        "description": "Kamera en Mikrofoon toestemmings is slegs needed wanneer opname oplaaie in Skepper Ateljee, taking 'n profiel photo, of met Stem Soek.",
        "keywords": [
          "Kamera Toestemming",
          "Mikrofoon Toestemming",
          "Skepper Ateljee"
        ]
      },
      {
        "title": "Bestuur Media en Berging Toegang",
        "description": "Berging toegang is gebruik solely vir stoor vanlyn af aflaaie en exporting gebruiker-requested captures.",
        "keywords": [
          "Berging Toestemming",
          "Vanlyn af Aflaaie"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring en Ending Aktief Meld aan Sessies op Ander Toestelle",
    "summary": "Inspect elke phone, tablet, of browser tans signed in na jou rekening en revoke unfamiliar toestelle onmiddellik.",
    "steps": [
      {
        "title": "Open Aktief Sessies List in Instellings",
        "description": "Gaan na Instellings > Rekening & Sekuriteit en rol na die Toestelle & Aktief Sessies paneel.",
        "keywords": [
          "Aktief Sessies",
          "Unfamiliar Toestel"
        ]
      },
      {
        "title": "Tik Teken Out op Enige Unrecognized Toestel",
        "description": "Tik die Logout/Remove ikoon volgende na enige verdagte toestel, then opdatering jou rekening wagwoord regs weg.",
        "keywords": [
          "End Sessie",
          "Change Wagwoord"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Met 2FA Rugsteun Codes As Jy Lose Jou Phone",
    "summary": "Teken in na jou rekening even as jou authenticator toestel is lost of broken deur entering 'n enkel-gebruik 8-digit rugsteun herstel kode.",
    "steps": [
      {
        "title": "Kies Probeer Nog 'n Way op die OTP Skerm",
        "description": "Wanneer prompted vir 'n 6-digit 2FA kode, tik die Gebruik Emergency Rugsteun Kode skakel.",
        "keywords": [
          "Rugsteun Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Voer in Een van Jou Gestoor Rugsteun Codes",
        "description": "Voer in 'n unused rugsteun kode, then generate 'n fresh stel binne Sekuriteit Instellings onmiddellik.",
        "keywords": [
          "Emergency Kode",
          "Generate Nuwe Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning Op Incognito Modus Terwyl Kyk",
    "summary": "Blaai en kyk videos sonder leaving traces in jou kyk geskiedenis, soek geskiedenis, of aanbeveling profiel.",
    "steps": [
      {
        "title": "Open Rekening Kieslys of Profiel Oortjie",
        "description": "Tik jou profiel avatar en kies Turn Op Incognito Modus.",
        "keywords": [
          "Incognito Modus",
          "Privaat Browsing"
        ]
      },
      {
        "title": "Turn Off Incognito Modus Wanneer Done",
        "description": "Die incognito hat ikoon stays visible in die bo balk terwyl aktief. Tik it anytime na end die privaat sessie.",
        "keywords": [
          "Geen Geskiedenis Trace",
          "Privaat Sessie"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Setting Privaatheid vir Subscriptions, Gehou van Videos, en Gestoor Speellyste",
    "summary": "Versteek jou subscribed kanale en gunsteling speellyste so slegs jy kan aansig them.",
    "steps": [
      {
        "title": "Open Privaatheid & Data in Instellings",
        "description": "Gaan na Instellings > Privaatheid & Data en vind die Publiek Sigbaarheid toggles.",
        "keywords": [
          "Intekening Privaatheid",
          "Privaat Speellyste"
        ]
      },
      {
        "title": "Aktiveer Keep My Lists Privaat Toggles",
        "description": "Skakel op Keep alle my subscriptions privaat, Keep gehou van videos privaat, en Keep gestoor speellyste privaat.",
        "keywords": [
          "Privaatheid Toggles",
          "Versteek Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Beperk Modus vir Family Viewing",
    "summary": "Filter out mature themes, intense violence, en sensitief opmerkings wanneer sharing jou toestel met kids of family.",
    "steps": [
      {
        "title": "Gaan na Instellings > Privaatheid & Data",
        "description": "Open Instellings en look vir die Beperk Modus option.",
        "keywords": [
          "Beperk Modus",
          "Family Veilig"
        ]
      },
      {
        "title": "Turn Op Beperk Modus en Sluit met Speld",
        "description": "Turn op die Beperk Modus skakelaar. Jy kan also sluit hierdie setting op die toestel so it cannot wees casually disabled.",
        "keywords": [
          "Inhoud Filter",
          "Speld Sluit"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Mikrofoon Toestemming Exclusively vir Stem Soek",
    "summary": "KuroTube activates die mikrofoon slegs wanneer jy druk die Stem Soek mic knoppie en nooit rekords oudio in die agtergrond.",
    "steps": [
      {
        "title": "Grant Mikrofoon Toestemming Wanneer Prompted",
        "description": "Die eerste tyd jy tik die mic ikoon in die soek balk, kies \"While met die app\" op die Android toestemming prompt.",
        "keywords": [
          "Mikrofoon Toestemming",
          "Stem Soek"
        ]
      },
      {
        "title": "Resensie of Revoke Toestemming Anytime",
        "description": "As previously geweier, tik Open Toep Instellings in die prompt of gaan deur Instellings > Privaatheid.",
        "keywords": [
          "Revoke Toestemming",
          "Android Toestemming"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Met Android Photo Picker Sonder Broad Berging Toestemmings",
    "summary": "Wanneer picking profiel avatars of screenshot attachments, KuroTube uses Android's built-in Photo Picker so die toep slegs accesses die beeld jy kies.",
    "steps": [
      {
        "title": "Tik Beeld Laai op in Profiel of Hulp Middel",
        "description": "Tik jou profiel avatar terwyl editing of die screenshot laai op box in 'n ondersteuning ticket.",
        "keywords": [
          "Photo Picker",
          "Media Privaatheid"
        ]
      },
      {
        "title": "Kies 'n Beeld van Android Stelsel Picker",
        "description": "Slegs die chosen photo is shared met die toep sonder granting toegang na jou hele galery.",
        "keywords": [
          "Least Privilege",
          "Galery Sekuriteit"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Teken-In Alerts van Onbekend Locations of Toestelle",
    "summary": "Emergency steps na neem regs weg as jy receive 'n sekuriteit waarskuwing oor 'n teken-in van 'n toestel jy don't herken.",
    "steps": [
      {
        "title": "Klik Nie My in die Sekuriteit Waarskuwing E-pos",
        "description": "Open die KuroTeam Sekuriteit waarskuwing e-pos en tik Veilig My Rekening.",
        "keywords": [
          "Verdagte Meld aan",
          "Veilig Rekening"
        ]
      },
      {
        "title": "Revoke Alle Sessies, Change Wagwoord, en Verify 2FA",
        "description": "Stel 'n nuwe wagwoord, end alle aktief toestel sessies in Instellings, en resensie jou authenticator setup.",
        "keywords": [
          "Revoke Sessies",
          "Verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Kanaal Impersonation of Skepper Identiteit Theft",
    "summary": "Rapporteer fake rekeninge pretending na gebruik jou kanaal naam, avatar, en oplaaie na mislead kykers.",
    "steps": [
      {
        "title": "Open die Impersonator Kanaal en Tik Three Dots",
        "description": "Navigeer na die impersonator's kanaal profiel en kies Rapporteer Gebruiker.",
        "keywords": [
          "Impersonation",
          "Fake Rekening"
        ]
      },
      {
        "title": "Kies Impersonation en Include Oorspronklik Kanaal URL",
        "description": "Include jou amptelik kanaal URL so moderators kan verify ownership en act against die fake rekening.",
        "keywords": [
          "Verify Ownership",
          "Impersonation Rapporteer"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal vir Privaatheid Violations of Doxxing",
    "summary": "As someone's video exposes jou sensitief persoonlik besonderhede sonder toestemming (home adres, phone nommer, of face), lêer 'n privaatheid removal versoek.",
    "steps": [
      {
        "title": "Note Video URL en Violation Timestamps",
        "description": "Kopieer die video skakel en die exact tydstempel range where jou privaat inligting appears.",
        "keywords": [
          "Anti-Doxxing",
          "Privaatheid Violation"
        ]
      },
      {
        "title": "Dien in Privaatheid Complaint via Hulp Middel",
        "description": "Kies Sekuriteit & Privaatheid in die Kontak Us vorm en specify which segments moet wees blurred of removed.",
        "keywords": [
          "Verwyder Persoonlik Info",
          "Privaatheid Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Amptelik Emails van KuroTeam Sekuriteit",
    "summary": "Bevestig that wagwoord herstel messages of rekening notices truly originate van KuroTube amptelik domain voor clicking enige skakel.",
    "steps": [
      {
        "title": "Kontroleer Volle Sender Adres en SPF/DKIM Verifikasie",
        "description": "Amptelik KuroTube emails is altyd sent van geverifieer domains en sal nooit ask vir jou wagwoord.",
        "keywords": [
          "E-pos Authenticity",
          "Amptelik Domain"
        ]
      },
      {
        "title": "Kontroleer In-Toep Sekuriteit Middel Wanneer Unsure",
        "description": "Avoid clicking verdagte links; open Instellings directly binne die toep na verify rekening status.",
        "keywords": [
          "Anti-Phishing",
          "Rekening Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Optional Regional Location Voorkeure",
    "summary": "Location toestemming is strictly optional en slegs gebruik as jy aktiveer regional trend discovery en localized betaling methods.",
    "steps": [
      {
        "title": "Resensie Location Versoek in Toestemming Instellings",
        "description": "Gaan na Instellings > Privaatheid & Data > Toep Toestemmings en inspect Location status.",
        "keywords": [
          "Location Toestemming",
          "Regional Trends"
        ]
      },
      {
        "title": "Kies Inhoud Region Manually Sonder GPS",
        "description": "Jy kan altyd kies jou inhoud region manually in Instellings sonder granting toestel GPS toegang.",
        "keywords": [
          "Manual Region",
          "Geen GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Plaaslik Toestel Berging (LocalStorage & IndexedDB)",
    "summary": "Leer what data is stored locally op jou toestel en how na maak skoon it anytime vir voltooi privaatheid.",
    "steps": [
      {
        "title": "Understand What Data Is Stored Locally",
        "description": "Plaaslik berging holds tema voorkeure, terugspeel resume timestamps, en profiel caches so die toep opens fast vanlyn af.",
        "keywords": [
          "IndexedDB",
          "Plaaslik Data"
        ]
      },
      {
        "title": "Maak skoon Plaaslik Browsing Data in Instellings",
        "description": "Open Instellings > Berging & Data en kies Maak skoon Plaaslik Data na herstel WebView/browser sessie berging.",
        "keywords": [
          "Maak skoon Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Kids met Parental Controls",
    "summary": "Combine Beperk Modus, geskiedenis pause, en Speld locks na keep kid-friendly anime viewing veilig.",
    "steps": [
      {
        "title": "Aktiveer Beperk Modus en Toestel Sluit",
        "description": "Gaan na Instellings > Privaatheid & Data, aktiveer Beperk Modus, en sluit it met toestel verifikasie.",
        "keywords": [
          "Parental Beheer",
          "Kid Friendly"
        ]
      },
      {
        "title": "Deaktiveer Outospeel en Stel Daagliks Skerm Limits",
        "description": "Turn off Outospeel en stel 'n Break Reminder elke 30 minutes na bestuur daagliks skerm tyd.",
        "keywords": [
          "Skerm Tyd",
          "Daagliks Limiet"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Based op Kyk Geskiedenis",
    "summary": "Configure jou privaatheid instellings so promotional aanbevelings nooit rely op jou persoonlik soek of kyk geskiedenis.",
    "steps": [
      {
        "title": "Open Instellings > Privaatheid & Data",
        "description": "Rol na die Personalization & Ontleding afdeling op die Privaatheid & Data bladsy.",
        "keywords": [
          "Ad Personalization",
          "Data Privaatheid"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Skakel die skakelaar Off na receive slegs generic promotions met nul interest nasporing.",
        "keywords": [
          "Deaktiveer Nasporing",
          "Privaatheid"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Safety van External Links in Skepper Video Descriptions",
    "summary": "KuroTube shows 'n interstitial waarskuwing skerm whenever jy tik potentially risky external links in descriptions of opmerkings.",
    "steps": [
      {
        "title": "Inspect Target Domain op die Skakel Confirmation Skerm",
        "description": "Wanneer tapping 'n external URL, kontroleer die volle destination domain shown in KuroTube redirect prompt.",
        "keywords": [
          "External Skakel",
          "Waarskuwing Dialoog"
        ]
      },
      {
        "title": "Kanselleer As die Domain Looks Unfamiliar of Mimics Amptelik Sites",
        "description": "Tik Return na KuroTube as die destination uses lookalike spelling of 'n verdagte domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Rekening Sekuriteit Aktiwiteit Logboeke vir die Laaste 30 Dae",
    "summary": "Audit wagwoord veranderinge, e-pos skakel opdaterings, en sensitief teken-in events oor die verlede month.",
    "steps": [
      {
        "title": "Gaan na Instellings > Rekening & Sekuriteit",
        "description": "Open Recent Sekuriteit Aktiwiteit onder die Rekening & Sekuriteit oortjie.",
        "keywords": [
          "Sekuriteit Log",
          "Rekening Audit"
        ]
      },
      {
        "title": "Kontroleer Tydstempel, Toestel Type, en Action",
        "description": "Verify that elke logged sekuriteit event matches jou eie actions.",
        "keywords": [
          "Sekuriteit Events",
          "Meld aan Geskiedenis"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting 'n Amptelik Copyright Removal Kennisgewing (DMCA Takedown)",
    "summary": "Rights holders kan dien in 'n formal takedown kennisgewing as their oorspronklik video work was re-uploaded in volle sonder magtiging.",
    "steps": [
      {
        "title": "Prepare Proof van Oorspronklik Ownership",
        "description": "Record jou oorspronklik video URL, die infringing re-laai op URL, en supporting copyright dokumentasie.",
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": "Dien in die Copyright Infringement Vorm",
        "description": "Gebruik Rapporteer op die video > Infringes My Rights > Copyright Issue so our legal team kan resensie it.",
        "keywords": [
          "Legal Team",
          "Re-laai op"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Skepper Rekeninge Against Hijacking",
    "summary": "Volg hierdie gevorderd sekuriteit checklist vir kanale met large intekenaar bases en aktief KuroCoin balances.",
    "steps": [
      {
        "title": "Require Toep-Based 2FA Instead van SMS",
        "description": "Authenticator apps is ver meer resilient against SIM-swapping attacks than SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator Toep"
        ]
      },
      {
        "title": "Gebruik 'n Separate Dedicated E-pos vir Ateljee Bestuur",
        "description": "Nooit list jou primary teken-in e-pos soos jou publiek business inquiry e-pos op jou kanaal bladsy.",
        "keywords": [
          "Business E-pos",
          "Skepper Sekuriteit"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Soek Geskiedenis Outomaties en Manually",
    "summary": "Verwyder verlede sleutelwoord suggestions jy typed in die KuroTube soek balk.",
    "steps": [
      {
        "title": "Tik die Soek Balk na Aansig Recent Queries",
        "description": "Tik die Soek box by die bo van die skerm en long-druk enige recent sleutelwoord na verwyder it individually.",
        "keywords": [
          "Soek Geskiedenis",
          "Verwyder Sleutelwoord"
        ]
      },
      {
        "title": "Maak skoon Alle Soek Geskiedenis in Instellings",
        "description": "Gaan na Instellings > Privaatheid & Data en tik Maak skoon Soek Geskiedenis na wipe die hele log instantly.",
        "keywords": [
          "Maak skoon Soek",
          "Soek Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Data Enkripsie en Verbinding Sekuriteit in KuroTube",
    "summary": "Alle verifikasie traffic, KuroCoin transactions, en ondersteuning messages is encrypted met modern TLS protocols.",
    "steps": [
      {
        "title": "Encrypted Meld aan & Betaling Sessies",
        "description": "Wagwoord credentials is nooit stored in plain text en alle token exchanges occur oor encrypted kanale.",
        "keywords": [
          "TLS Enkripsie",
          "Wagwoord Hashing"
        ]
      },
      {
        "title": "Keep Jou Toep Weergawe Op na Datum",
        "description": "Keep KuroTube updated na receive die nuutste sekuriteit certificate renewals en stelsel patches.",
        "keywords": [
          "Sekuriteit Patch",
          "Nuutste Weergawe"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android Toep Kennisgewings en Stelsel Waarskuwing Kanale",
    "summary": "Configure POST_NOTIFICATIONS op Android 13+ so jy slegs receive die kennisgewing kanale that matter na jy.",
    "steps": [
      {
        "title": "Open Android Kennisgewing Instellings vir KuroTube",
        "description": "Open Toestel Instellings > Apps > KuroTube > Kennisgewings.",
        "keywords": [
          "Android Kennisgewings",
          "Kennisgewing Kanale"
        ]
      },
      {
        "title": "Turn Off Unneeded Kanale",
        "description": "Skakel kanale such soos Intekening Oplaaie, Opmerking Antwoorde, of Sekuriteit Alerts independently.",
        "keywords": [
          "Kennisgewing Categories",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Sekuriteit Vulnerabilities (Responsible Disclosure)",
    "summary": "Sekuriteit researchers of gebruikers who ontdek 'n privaatheid gap of sekuriteit bug kan rapporteer it responsibly na KuroTeam.",
    "steps": [
      {
        "title": "Document Reproduction Stappe Safely",
        "description": "Record technical findings sonder accessing of altering ander users' data of running aggressive laai tests.",
        "keywords": [
          "Bug Bounty",
          "Sekuriteit Vulnerability"
        ]
      },
      {
        "title": "Dien in Rapporteer Onder Sekuriteit & Privaatheid",
        "description": "Stuur volle besonderhede via Hulp Middel > Kontak Us so our sekuriteit team kan investigate promptly.",
        "keywords": [
          "Sekuriteit Team",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips vir Finding Anime Titles, OSTs, en Creators Met Specific Sleutelwoorde",
    "summary": "Gebruik KuroTube’s slim soek balk na locate videos deur liedjie titel, character naam, stem actor, of skepper kanaal.",
    "steps": [
      {
        "title": "Tik die Magnifying Glass in die Bo Kop",
        "description": "Voer in 'n anime titel of skepper naam in die KuroTube Soek balk en pick van instant suggestions.",
        "keywords": [
          "Soek KuroTube",
          "Sleutelwoorde"
        ]
      },
      {
        "title": "Gebruik Quotes vir Exact Phrase Matching",
        "description": "Wrap phrases in dubbel quotes (e.g., \"Opening 60FPS\") na vind exact word sequences.",
        "keywords": [
          "Exact Phrase",
          "Soek Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Met Stem Soek in English en Indonesian",
    "summary": "Vind gunsteling anime videos hands-gratis deur speaking titles deur built-in Android spraak recognition.",
    "prerequisites": "Mikrofoon toestemming granted en Google spraak recognition enabled.",
    "steps": [
      {
        "title": "Tik die Mikrofoon Ikoon Langs die Soek Balk",
        "description": "Tik die mikrofoon ikoon na launch Tako’s luister indicator.",
        "keywords": [
          "Stem Soek",
          "Mikrofoon Ikoon"
        ]
      },
      {
        "title": "Praat Jou Sleutelwoorde Clearly",
        "description": "Say die anime titel of skepper naam aloud. Regstreeks transcription populates soek resultate outomaties.",
        "keywords": [
          "Stem Transcription",
          "Real-Tyd"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Soek Resultate deur Kategorie, Duur, en 60FPS Gehalte",
    "summary": "Narrow soek resultate na volle-lengte videos, Kort video's knipsels, of geverifieer 60FPS en 4K oplaaie.",
    "steps": [
      {
        "title": "Open die Filter Paneel op Soek Resultate",
        "description": "Na running 'n soek, tik Filter onder die soek balk.",
        "keywords": [
          "Soek Filters",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Kies laai op datum (This Week/This Month), type (Video/Channel/Playlist), en HD/60FPS badges.",
        "keywords": [
          "Laai op Datum",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Kanale Directly Met @handle Soek",
    "summary": "Typing @ followed deur 'n skepper handle surfaces their amptelik kanaal kaart regs by die bo.",
    "steps": [
      {
        "title": "Begin Jou Soek Met @",
        "description": "Type vir example @kuroteam of @creator_name in die soek balk.",
        "keywords": [
          "@handle Soek",
          "Amptelik Kanaal"
        ]
      },
      {
        "title": "Tik die Kanaal Kaart by die Bo",
        "description": "Die matching kanaal kaart met intekenaar telling en Teken in knoppie appears eerste.",
        "keywords": [
          "Kanaal Kaart",
          "Bo Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Inhoud deur Gemeenskap Trending #Hashtags",
    "summary": "Tik blou hashtags bo titles of binne descriptions na blaai curated feeds van matching anime topics.",
    "steps": [
      {
        "title": "Tik 'n Hashtag op Kyk of Soek Bladsye",
        "description": "Tik merkers soos #AnimeMV, #Sakuga, of #KuroShorts beneath die video speler.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Verken die Curated Hashtag Bladsy",
        "description": "Die hashtag bladsy showcases die meeste popular en newest oplaaie met that merker.",
        "keywords": [
          "Merker Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako die Interactive Maskot in Toep Menus",
    "summary": "Tako die cute klein blou seekat is KuroTube’s amptelik maskot featuring 12 animated uitdrukkings en klank effects.",
    "steps": [
      {
        "title": "Tik Tako in die Kop of Navigasie Laai",
        "description": "Tik Tako by die bo balk of binne die maskot stage in die Navigasie Laai.",
        "keywords": [
          "Tako Maskot",
          "12 Uitdrukkings"
        ]
      },
      {
        "title": "Cycle Uitdrukkings en Playful Klank Effects",
        "description": "Elke tik cycles deur animated reactions soos Happy, Winking, Love, en Excited.",
        "keywords": [
          "Tako Animasie",
          "Maskot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Maskot Animasies na Stoor Battery",
    "summary": "As jy prefer 'n static interface sonder maskot motion in menus, turn Tako animasies off in een tik.",
    "steps": [
      {
        "title": "Open Instellings > Vertoon & Toep",
        "description": "Open Instellings en gaan na Vertoon & Toep.",
        "keywords": [
          "Maskot Animasie",
          "Stoor Battery"
        ]
      },
      {
        "title": "Skakel Maskot Animasies",
        "description": "Skakelaar Maskot Animasies op of off anytime according na jou visual preference.",
        "keywords": [
          "Animasie Skakel",
          "Vertoon Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Met Tuis Kategorie Chips na Skakelaar Topics Quickly",
    "summary": "Die kategorie balk by die bo van Tuis lets jy filter jou voer in Anime MV, Speletjies, Musiek Covers, of Vlogs instantly.",
    "steps": [
      {
        "title": "Rol die Kategorie Balk by die Bo van Tuis",
        "description": "Op Tuis, swiep horizontally oor chips soos Alle, Anime MV, Speletjies, Musiek Covers, en Tutorials.",
        "keywords": [
          "Kategorie Chips",
          "Tuis Voer"
        ]
      },
      {
        "title": "Tik Jou Desired Kategorie",
        "description": "Die video voer opdaterings regs weg; tik Alle na return na jou blended Tuis voer.",
        "keywords": [
          "Tuis Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Videos Met Nie Interested",
    "summary": "Tell Tuis aanbevelings wanneer jy dislike 'n suggested topic so toekoms suggestions become sharper.",
    "steps": [
      {
        "title": "Tik Three Dots op 'n Tuis Video Kaart",
        "description": "Open die three-dot kieslys op enige video kaart jy wil na verwyder van Tuis.",
        "keywords": [
          "Nie Interested",
          "Tuis Voer"
        ]
      },
      {
        "title": "Kies Nie Interested en Optional Reason",
        "description": "Die video disappears onmiddellik en jy kan provide terugvoer soos Reeds gekyk of Nie my interest.",
        "keywords": [
          "Aanbeveling Reason",
          "Tune Voer"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stop Aanbevelings Van 'n Specific Kanaal",
    "summary": "As 'n unfollowed kanaal keeps appearing in jou suggestions, demp its aanbevelings easily.",
    "steps": [
      {
        "title": "Open Three Dots op Enige Video Van That Kanaal",
        "description": "Tik die three-dot ikoon op die kaart in Tuis of Op Volgende.",
        "keywords": [
          "Do Nie Recommend",
          "Demp Kanaal"
        ]
      },
      {
        "title": "Kies Don’t Recommend Kanaal",
        "description": "Videos van that kanaal stop appearing in Tuis suggestions unless jy soek vir them.",
        "keywords": [
          "Clean Voer",
          "Voorkeure"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "How KuroTube Tuis Aanbevelings Work en How na Herstel Them",
    "summary": "Leer what signals shape jou Tuis voer en how na herstel jou aanbeveling profiel van scratch.",
    "steps": [
      {
        "title": "Understand Key Aanbeveling Signals",
        "description": "Suggestions reflect kyk geskiedenis, subscribed kanale, kyk completion koers, en gehou van videos.",
        "keywords": [
          "Tuis Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Herstel Aanbevelings deur Clearing Geskiedenis",
        "description": "Open Instellings > Privaatheid & Data en maak skoon Kyk & Soek Geskiedenis na begin fresh.",
        "keywords": [
          "Herstel Algorithm",
          "Verfris Voer"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling en Customizing die OLED Donker Tema (#00040C)",
    "summary": "KuroTube features 'n deep OLED donker tema met cyan accents (#2596be) vir comfortable nag viewing en AMOLED power savings.",
    "steps": [
      {
        "title": "Open Tema in Vertoon Instellings",
        "description": "Gaan na Instellings > Vertoon & Toep > Toep Tema.",
        "keywords": [
          "OLED Donker Tema",
          "AMOLED"
        ]
      },
      {
        "title": "Kies Donker, Lig, of Volg Stelsel",
        "description": "Kies Donker Modus vir ultra-deep #00040C OLED kontras op versoenbaar screens.",
        "keywords": [
          "Donker Modus",
          "Comfortable Kontras"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Met KuroTube Met Android TalkBack Skerm Reader",
    "summary": "Alle navigasie items, action ikone, en video cards include descriptive labels vir Android skerm-reader gebruikers.",
    "steps": [
      {
        "title": "Aktiveer TalkBack in Android Toeganklikheid Instellings",
        "description": "Turn op Android’s skerm reader in jou toestel stelsel toeganklikheid instellings.",
        "keywords": [
          "TalkBack",
          "Toeganklikheid"
        ]
      },
      {
        "title": "Swiep Links of Regs na Navigeer Interactive Controls",
        "description": "TalkBack announces video titles, durations, kanaal names, en speler beheer functions.",
        "keywords": [
          "Skerm Reader",
          "Spoken Navigasie"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Stelsel & In-Toep Font Skaal vir Easier Reading",
    "summary": "KuroTube respects stelsel font scaling en provides dedicated onderskrif sizing vir effortless readability.",
    "steps": [
      {
        "title": "Adjust Font Grootte in Toestel Vertoon Instellings",
        "description": "Open Android Instellings > Vertoon > Font Grootte & Style na skaal UI text.",
        "keywords": [
          "Font Skaal",
          "Readability"
        ]
      },
      {
        "title": "Skaal Speler Onderskrifte Independently",
        "description": "Binne die speler, tik Gear > Onderskrifte > Font Grootte na resize onderskrifte separately.",
        "keywords": [
          "Onderskrif Grootte",
          "Large Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Playing Voorblad Liedjies & Anime OSTs Met Musiek Modus",
    "summary": "Musiek & Voorblad videos carry 'n note badge en ondersteuning continuous speellys en agtergrond luister.",
    "steps": [
      {
        "title": "Kies Musiek / Voorblad & Remix op Tuis",
        "description": "Tik die Voorblad & Remix chip by die bo van Tuis of soek vir jou gunsteling anisong.",
        "keywords": [
          "Musiek Modus",
          "Voorblad & Remix"
        ]
      },
      {
        "title": "Aktiveer Agtergrond Speel of Lus",
        "description": "Queue musiek videos sequentially of turn op agtergrond oudio na listen terwyl met ander apps.",
        "keywords": [
          "Anisong",
          "Musiek Speellys"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Nuwe Anime Releases via Uitgestalte & Trending",
    "summary": "Keep op met fresh sakuga cuts, weekliks bo AMVs, en trending discussions oor die gemeenskap.",
    "steps": [
      {
        "title": "Kontroleer Uitgestalte Videos by die Bo van Tuis",
        "description": "Open Tuis na blaai Uitgestalte Videos curated deur visual gehalte en rising betrokkenheid.",
        "keywords": [
          "Uitgestalte Videos",
          "Trending Anime"
        ]
      },
      {
        "title": "Verken Kategorie Trends",
        "description": "Gebruik kategorie chips na kontroleer trending picks oor Musiek, Speletjies, en Anime MV.",
        "keywords": [
          "Trending Charts",
          "Verken"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Met Adaptive Navigasie Layouts op Tablets en Foldables",
    "summary": "Op wide screens, tablets, en foldables, KuroTube outomaties adapts onder navigasie in 'n side Navigasie Rail.",
    "steps": [
      {
        "title": "Rotate Tablet of Unfold Jou Foldable Toestel",
        "description": "Eenkeer skerm wydte crosses die tablet breakpoint, primary navigasie moves cleanly na die links edge.",
        "keywords": [
          "Tablet Uitleg",
          "Foldable"
        ]
      },
      {
        "title": "Vou toe of Brei uit die Sybalk na Fit",
        "description": "Tik die bo-links kieslys ikoon na brei uit sybalk labels of compact them na ikone.",
        "keywords": [
          "Compact Sybalk",
          "Large Skerm"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Inhoud Taal en Regional Aanbeveling Voorkeure",
    "summary": "Adjust jou inhoud region wanneer jy wil trending feeds tailored na Indonesia, Japan, of Global creators.",
    "steps": [
      {
        "title": "Open Instellings > Vertoon & Toep",
        "description": "Rol na Location & Inhoud Taal binne Vertoon & Toep instellings.",
        "keywords": [
          "Inhoud Region",
          "Japanese Creators"
        ]
      },
      {
        "title": "Kies Jou Preferred Trending Region",
        "description": "Pick Indonesia, Japan, of Global so jou Tuis voer reflects jou chosen region.",
        "keywords": [
          "Indonesië",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Met Fast Soek Suggestions en Popular Sleutelwoorde",
    "summary": "Soos jy type just 'n word of two, autocomplete suggests matching anime reeks en trending topics.",
    "steps": [
      {
        "title": "Begin Typing in die KuroTube Soek Balk",
        "description": "Type die eerste min letters van 'n anime titel voor hitting Soek.",
        "keywords": [
          "Soek Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Tik 'n Suggestion of Gebruik die Refine Arrow",
        "description": "Tik enige suggestion na soek regs weg, of tik die arrow ikoon na refine it further.",
        "keywords": [
          "Refine Query",
          "Fast Soek"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Soek Suggestions Based op Verlede Geskiedenis",
    "summary": "Keep jou soek balk clean op shared screens deur pausing verlede sleutelwoord geskiedenis berging.",
    "steps": [
      {
        "title": "Gaan na Instellings > Privaatheid & Data",
        "description": "Open Privaatheid & Data en rol na Soek Geskiedenis instellings.",
        "keywords": [
          "Pause Soek Geskiedenis",
          "Clean Soek Balk"
        ]
      },
      {
        "title": "Aktiveer Pause Soek Geskiedenis",
        "description": "Turn op Pause Soek Geskiedenis so toekoms queries is nie stored soos suggestions.",
        "keywords": [
          "Soek Privaatheid",
          "Pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Gratis Focus Modus op die Kyk Bladsy",
    "summary": "Versteek side aanbevelings en opmerkings tydelik terwyl immersing yourself in dramatic episodes.",
    "steps": [
      {
        "title": "Kies Teater Modus of Volskerm in die Speler",
        "description": "Tik Teater Modus na spotlight die wide video viewport.",
        "keywords": [
          "Focus Modus",
          "Distraction-Gratis"
        ]
      },
      {
        "title": "Skakel Off Danmaku Tydelik As Needed",
        "description": "Tik die Danmaku skakel na maak skoon floating text tydens key emotional scenes.",
        "keywords": [
          "Versteek Danmaku",
          "Cinematic Modus"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Geverifieer Badges en Musiek Labels op Video Cards",
    "summary": "Leer what geverifieer checkmarks, musiek-note badges, en 60FPS/LIVE merkers mean oor video cards.",
    "steps": [
      {
        "title": "Identify Blou Checkmarks en Musiek Note Badges",
        "description": "'n blou checkmark marks 'n amptelik geverifieer kanaal, terwyl 'n musiek note marks amptelik kunstenaar releases.",
        "keywords": [
          "Geverifieer Badge",
          "Musiek Etiket"
        ]
      },
      {
        "title": "Kontroleer Resolusie en Duur Badges op Thumbnails",
        "description": "Die onder-regs kleinkiekie corner shows totaal duur, of red Regstreeks wanneer stroom regstreeks.",
        "keywords": [
          "Regstreeks Badge",
          "Video Duur"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Met Long-Druk Quick Actions op Video Cards",
    "summary": "Stoor na Kyk Later of kopieer links faster deur pressing en holding enige video kaart op Tuis.",
    "steps": [
      {
        "title": "Druk en Hou vas Enige Video Kaart vir 1 Tweede",
        "description": "Op Tuis of soek feeds, druk en hou vas die titel of kleinkiekie.",
        "keywords": [
          "Long Druk",
          "Context Kieslys"
        ]
      },
      {
        "title": "Kies 'n Quick Action Van die Kieslys",
        "description": "Pick Stoor na Kyk Later, Voeg by na Queue, Stoor na Speellys, of Deel.",
        "keywords": [
          "Quick Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Soek Resultate of Autocomplete Predictions",
    "summary": "Hulp keep soek clean deur reporting misleading of beleid-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Long-Druk die Problematic Soek Suggestion",
        "description": "Binne autocomplete suggestions, druk en hou vas die inappropriate prediction row.",
        "keywords": [
          "Rapporteer Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Kies Rapporteer Soek Prediction",
        "description": "Pick 'n rapporteer reason en dien in so our soek gehalte team kan resensie en filter it.",
        "keywords": [
          "Soek Gehalte",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, of Slow Terugspeel",
    "summary": "Stuttering of buffering is gewoonlik caused deur fluctuating netwerk bandwidth, accumulated toep kas, of 'n video resolusie that exceeds jou verbinding spoed.",
    "notes": "As buffering persists oor alle videos, kontroleer whether jou toestel Battery Saver modus is throttling GPU performance.",
    "steps": [
      {
        "title": "Kontroleer Netwerk Signal Stability",
        "description": "Ensure jou Wi-Fi of 4G/5G signal is steady. Jy kan test deur opening nog 'n bladsy na bevestig aktief data availability.",
        "keywords": [
          "Netwerk Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Tydelik Laer Video Resolusie",
        "description": "Tik die Gear ikoon op die speler en stap af resolusie van 1080p 60FPS na 720p of 480p na lighten data laai....",
        "keywords": [
          "Gear Ikoon",
          "720p Resolusie",
          "480p Resolusie"
        ]
      },
      {
        "title": "Herlaai Speler Sessie",
        "description": "Pull af op die skerm na verfris die bladsy, of sluit die speler en reopen die video.",
        "keywords": [
          "Verfris Bladsy",
          "Herlaai"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Ontbreek Klank of Out-van-Sinkroniseer Oudio en Video",
    "summary": "Silent terugspeel of oudio lagging 'n min sekondes agter character lip-sinkroniseer kan wees resolved met 'n min quick oudio calibration steps.",
    "notes": "KuroTube opening sequence uses high-definition stereo oudio directly integrated met jou toestel oudio hardware.",
    "steps": [
      {
        "title": "Kontroleer Physical Media Volume Vlak",
        "description": "Druk jou phone's physical Volume Op knoppie. Ensure die media skuifbalk is bo 50% en nie muted of silenced deur Do Nie Disturb.",
        "keywords": [
          "Volume Op",
          "Media Skuifbalk",
          "Silent Modus"
        ]
      },
      {
        "title": "Kontroleer Bluetooth Oudio Toestel Verbinding",
        "description": "As met wireless earbuds of speakers, maak seker 'n low-latency codec (AAC/aptX) is enabled na minimaliseer Bluetooth oudio lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync die Video Speler",
        "description": "Rewind 5 sekondes deur dubbel-tapping die links side van die skerm na re-align die oudio en video decoders.",
        "keywords": [
          "Rewind 5 Sekondes",
          "Oudio Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "How na Maak skoon Toep Kas en Opdatering Jou KuroTube Weergawe",
    "summary": "Periodically clearing temporary kas files keeps KuroTube lightweight, snappy, en gratis van interface glitches.",
    "notes": "Clearing kas nooit deletes jou rekening of Kyk Later queue.",
    "steps": [
      {
        "title": "Open KuroTube Instellings",
        "description": "Open Instellings van die application navigasie sybalk.",
        "keywords": [
          "Instellings",
          "Toep Kas"
        ]
      },
      {
        "title": "Kies Maak skoon Kas Option",
        "description": "Rol na Berging & Data en tik Maak skoon Toep Kas. Temporary files en thumbnails is removed sonder vee uit jou vanlyn af aflaaie.",
        "keywords": [
          "Maak skoon Kas",
          "Berging & Data",
          "Temporary Files"
        ]
      },
      {
        "title": "Kontroleer vir Nuutste Weergawe Opdaterings",
        "description": "Onder Oor KuroTube, tik Kontroleer vir Opdaterings na verify jy is running die nuutste bug fixes en 60FPS stability improvements.",
        "keywords": [
          "Oor KuroTube",
          "Kontroleer Opdaterings",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Black Video Skerm Terwyl Oudio Keeps Playing",
    "summary": "'n black prent met working oudio is typically caused deur 'n hardware video decoder initialization hiccup of 'n PiP venster transition.",
    "steps": [
      {
        "title": "Skakelaar Resolusie Een Stap na Herstel Decoder",
        "description": "Tik Gear Ikoon > Video Gehalte, kies 'n anders resolusie (e.g., 1080p na 720p), then skakelaar terug.",
        "keywords": [
          "Black Skerm",
          "Decoder Herstel"
        ]
      },
      {
        "title": "Opdatering Android Stelsel WebView en Restart Toep",
        "description": "Ensure Android Stelsel WebView is op na datum, then swiep KuroTube closed van Recent Apps en relaunch.",
        "keywords": [
          "Stelsel WebView",
          "Restart Toep"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Onverwags Toep Crashes (Force Sluit)",
    "summary": "Prevent sudden crashes deur freeing op agtergrond RAM en clearing corrupted WebView kas files.",
    "steps": [
      {
        "title": "Sluit Heavy Agtergrond Apps",
        "description": "Leave adequate gratis RAM en by least 1 GB van gratis internal berging voor playing 4K 60FPS streams.",
        "keywords": [
          "Force Sluit",
          "Toestel RAM"
        ]
      },
      {
        "title": "Maak skoon Toep Kas in Android Instellings",
        "description": "Gaan na Toestel Instellings > Apps > KuroTube > Berging > Maak skoon Kas (avoid Maak skoon Data as jy het vanlyn af aflaaie).",
        "keywords": [
          "Android Maak skoon Kas",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Volskerm Nie Rotating Outomaties na Landscape",
    "summary": "As pressing volskerm of tilting jou phone fails na skakelaar orientation, kontroleer jou Android stelsel rotation sluit.",
    "steps": [
      {
        "title": "Kontroleer Outo-Rotate Skakel in Android Quick Instellings",
        "description": "Swiep af jou status balk en verify that Outo-Rotate is turned op.",
        "keywords": [
          "Outo-Rotate",
          "Volskerm"
        ]
      },
      {
        "title": "Tik die Volskerm Raam Ikoon Manually",
        "description": "Tik die corner-brackets volskerm ikoon in die onder-regs speler corner na force landscape sonder relying op die gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Physical Phone Volume Knoppies met KuroTube Speler Skuifbalk",
    "summary": "KuroTube integrates hardware AudioManager events so pressing jou phone's side volume keys stays in sinkroniseer met die in-speler volume balk.",
    "steps": [
      {
        "title": "Ensure Volume Keys Beheer Media Stream",
        "description": "Binne die KuroTube speler, Volume Up/Down keys outomaties beheer die Android media oudio stream.",
        "keywords": [
          "Physical Volume",
          "Media Stream"
        ]
      },
      {
        "title": "Kontroleer Do Nie Disturb of Veilig Volume Limits",
        "description": "As volume stops increasing verlede 70%, kontroleer vir Android's Veilig Headphone Volume Limiet waarskuwing prompt.",
        "keywords": [
          "Volume Limiet",
          "Sinkroniseer"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled of Slow Toep Opening Intro Animasie",
    "summary": "Die KuropeningH/KuropeningV launch intro adapts outomaties na skerm orientation met 'n 7.5-tweede safety timeout.",
    "steps": [
      {
        "title": "Wag vir Automatic Transition na Tuis",
        "description": "As CPU laai is high by startup, die toep outomaties skips verlede die intro na 'n min sekondes in Tuis.",
        "keywords": [
          "Toep Intro",
          "Tuis Transition"
        ]
      },
      {
        "title": "Keep Toestel Orientation Steady vir die Eerste 3 Sekondes",
        "description": "Avoid rotating jou toestel repeatedly tydens die opening animasie so die native speler does nie herlaai die asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Oplaaie Stuck by 'n Certain Persentasie",
    "summary": "Resume large video oplaaie interrupted deur netwerk switches of toestel sleep modus.",
    "steps": [
      {
        "title": "Tydelik Keep Skerm Op / Unrestrict Battery Terwyl Laai op",
        "description": "Keep die skerm aktief of exempt KuroTube van agtergrond battery throttling wanneer laai op files oor 1 GB.",
        "keywords": [
          "Laai op Stuck",
          "Battery"
        ]
      },
      {
        "title": "Resume van Skepper Ateljee Drafts",
        "description": "Re-kies die selfde video lêer in Ateljee; oplaaie outomaties resume van die laaste voltooi chunk wanneer ondersteun.",
        "keywords": [
          "Resume Laai op",
          "Ateljee Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails en Kanaal Avatars Failing na Laai op Tuis",
    "summary": "Fix gray plekhouer boxes of broken beeld ikone deur checking DNS filters en refreshing die beeld kas.",
    "steps": [
      {
        "title": "Kontroleer Whether Privaat DNS of Ad-Blockers Block Assets",
        "description": "Aggressive DNS rules kan block external beeld CDNs. Probeer tydelik switching off pasgemaak Privaat DNS.",
        "keywords": [
          "Ontbreek Thumbnails",
          "Privaat DNS"
        ]
      },
      {
        "title": "Pull Af Tuis Skerm na Herlaai",
        "description": "Pull na verfris of maak skoon beeld kas onder Instellings > Berging & Data.",
        "keywords": [
          "Pull na Verfris",
          "Beeld Kas"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain Terwyl Kyk 60FPS Anime",
    "summary": "60FPS en 4K decoding demand hoër GPU throughput; volg these tips na preserve battery tydens long viewing sessies.",
    "steps": [
      {
        "title": "Gebruik 720p of Standard 1080p Onder 25% Battery",
        "description": "Stepping af van 4K na 1080p of 720p cuts hardware video decoding power usage substantially.",
        "keywords": [
          "Stoor Battery",
          "60FPS"
        ]
      },
      {
        "title": "Gebruik OLED Donker Tema en Moderate Helderheid",
        "description": "Die #00040C donker tema turns off black OLED pixels en keeps jou phone running cooler.",
        "keywords": [
          "OLED Vertoon",
          "Toestel Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Phone Overheating Tydens Regstreeks Streams of 4K Terugspeel",
    "summary": "Prevent thermal throttling en raam drops caused deur toestel heat buildup tydens extended viewing sessies.",
    "steps": [
      {
        "title": "Verwyder Thick Cases en Avoid Fast Charging Terwyl Kyk",
        "description": "Fast charging simultaneously met 60FPS stroom dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Turn Off Ambient Modus en Stap Af na 720p60",
        "description": "Gee jou phone 'n 5-minute cooldown of reduce GPU workload deur disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Laai",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Oudio Delay op TWS Earbuds en Headphones",
    "summary": "As oudio lags 'n fraction van 'n tweede agter video op wireless headphones, aktiveer low-latency modus op jou oudio gear.",
    "steps": [
      {
        "title": "Turn Op Speletjie / Low Latency Modus in Jou Earbuds Toep",
        "description": "Meeste modern TWS earbuds include 'n Speletjie Modus that drops Bluetooth latency van ~250ms na onder 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Speletjie Modus"
        ]
      },
      {
        "title": "Skakelaar Oudio Codec in Android Instellings As Needed",
        "description": "Gebruik AAC of aptX Adaptive codecs where ondersteun en reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Vertoon Fit vir Notches, Punch-Holes & Edge-na-Edge Screens",
    "summary": "KuroTube fully supports Android Edge-na-Edge insets so status bars en navigasie gestures nooit obscure interactive controls.",
    "steps": [
      {
        "title": "Gebruik Native 16:9 Fit As 'n Kamera Cutout Covers Onderskrifte",
        "description": "Pinch inward tydens volskerm terugspeel na return die video binne veilig margins weg van die voor kamera cutout.",
        "keywords": [
          "Kamera Cutout",
          "Edge-na-Edge"
        ]
      },
      {
        "title": "Kontroleer Android Volskerm Toep Cutout Setting",
        "description": "Onder Android Instellings > Vertoon > Kamera Cutout / Volskerm Apps, ensure KuroTube is stel na Outo.",
        "keywords": [
          "Punch-Hole",
          "Status Balk"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Met KuroTube in Split-Skerm en Multi-Venster Modus",
    "summary": "Kyk anime in die bo half van jou skerm terwyl taking notas of replying na messages in die onder half op Android.",
    "steps": [
      {
        "title": "Open Recent Apps en Tik die KuroTube Toep Ikoon",
        "description": "Tik die KuroTube ikoon bo its voorskou kaart in die Android Recent Apps switcher.",
        "keywords": [
          "Split Skerm",
          "Multi-Venster"
        ]
      },
      {
        "title": "Kies Split Skerm en Pick 'n Tweede Toep",
        "description": "KuroTube responsive UI outomaties adapts na narrow container dimensions.",
        "keywords": [
          "Responsive Uitleg",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtueel Keyboard Covering Opmerking of Danmaku Invoer Velde",
    "summary": "As die op-skerm keyboard obscures die opmerking invoer box terwyl typing, adjust rol focus of skakelaar orientation tydelik.",
    "steps": [
      {
        "title": "Rol die Opmerking Laai Op Slightly Voor Typing",
        "description": "Tik die opmerking box so die viewport scrolls die invoer cleanly bo die soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Opmerking Box"
        ]
      },
      {
        "title": "Gebruik Portrait Modus vir Long Opmerkings",
        "description": "Hou vas die phone vertically wanneer composing longer antwoorde vir maksimum reading spasie bo die keyboard.",
        "keywords": [
          "Portrait Modus",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Speler Fout Messages of Nie ondersteun nie Format Warnings",
    "summary": "Resolve terugspeel errors caused deur verval media stream tekens of sudden verbinding drops.",
    "steps": [
      {
        "title": "Tik Probeer weer op die Speler Fout Overlay",
        "description": "Tik Herlaai in die middel van die speler na versoek 'n fresh, geldig stream URL.",
        "keywords": [
          "Speler Fout",
          "Herlaai"
        ]
      },
      {
        "title": "Kontroleer Jou Android Stelsel Datum & Tyd",
        "description": "'n out-van-sinkroniseer toestel clock kan cause HTTPS stroom certificate checks na fail.",
        "keywords": [
          "Automatic Tyd",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Kennisgewings vir Nuwe Oplaaie",
    "summary": "Ensure Android battery optimization is nie putting KuroTube agtergrond kennisgewing listener na sleep.",
    "steps": [
      {
        "title": "Stel KuroTube Battery Usage na Unrestricted",
        "description": "Open Toestel Instellings > Apps > KuroTube > Battery en kies Unrestricted.",
        "keywords": [
          "Delayed Kennisgewings",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Allow Agtergrond Data Usage",
        "description": "Verify stelsel Data Saver is nie blocking agtergrond netwerk data vir KuroTube.",
        "keywords": [
          "Agtergrond Data",
          "Push Kennisgewing"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, en Privaat DNS Compatibility Terwyl Stroom",
    "summary": "Distant VPN tunnels kan bottleneck 60FPS stroom throughput of trigger extra sekuriteit challenges.",
    "steps": [
      {
        "title": "Pause VPN Tydelik Tydens Heavy Buffering",
        "description": "Connect directly deur jou plaaslik ISP na reach die nearest low-latency CDN edge bediener.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Gebruik Split Tunneling As VPN Is Vereis",
        "description": "Bypass KuroTube in jou VPN toep Split Tunneling list so video streams run by volle spoed.",
        "keywords": [
          "Split Tunneling",
          "Volle Spoed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches of UI Stutter op Older GPUs",
    "summary": "Optimize scrolling en animasie smoothness op budget of older Android hardware.",
    "steps": [
      {
        "title": "Turn Off Maskot Animasies en Reduce Motion",
        "description": "Open Instellings > Voorkoms & Toep en deaktiveer Tako Maskot Animasies / Reduce Motion na ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Opdatering Android Stelsel WebView van Speel Store",
        "description": "Werk by WebView installs die nuutste Chromium hardware acceleration fixes.",
        "keywords": [
          "Opdatering WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering die Toep As 'n Blank Skerm Appears op Navigasie",
    "summary": "Gebruik die built-in Herlaai knoppie of Fout Boundary herstel whenever 'n bladsy module fails na laai.",
    "steps": [
      {
        "title": "Tik Herlaai op die Herstel Overlay",
        "description": "Elke aansig is protected deur 'n ErrorBoundary offering Probeer weer en Terug na Tuis herstel actions.",
        "keywords": [
          "Blank Skerm",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Sluit Toep van Recent Apps en Relaunch",
        "description": "Closing en reopening spawns 'n fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Recent Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimum Android OS Requirements en Toestel Specifications",
    "summary": "Kontroleer that jou phone of tablet meets baseline requirements vir smooth 60FPS terugspeel, Stem Soek, en KuroShorts.",
    "steps": [
      {
        "title": "Verify Minimum Android Weergawe (Android 7.0 / API 24)",
        "description": "KuroTube supports Android 7.0 Nougat en newer, met peak performance op Android 10 deur Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM en Gratis Berging",
        "description": "By least 3 GB van RAM en 500 MB van gratis berging is aanbevole vir caching en vanlyn af aflaaie.",
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Oplaaie in Hulp Middel",
    "summary": "As 'n screenshot fails na heg aan op die Kontak Us vorm, verify die beeld format en die 5 MB lêer grootte limiet.",
    "steps": [
      {
        "title": "Gebruik PNG, JPG, of WebP Beeld Formats",
        "description": "Avoid selecting RAW kamera files of PDFs in die Hulp Middel screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limiet"
        ]
      },
      {
        "title": "Resize of Crop Beelde Larger Than 5 MB",
        "description": "Standard phone screenshots is typically 300 KB–2 MB; crop na die relevant area as oversized.",
        "keywords": [
          "Compress Beeld",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Met die Android Terug Knoppie na Dismiss Modals en Drawers",
    "summary": "Pressing die Android Terug knoppie of edge gesture cleanly exits volskerm modus, closes open drawers, of navigates terug na Tuis.",
    "steps": [
      {
        "title": "Druk Terug Eenkeer na Verlaat Volskerm Video",
        "description": "Terwyl kyk in landscape volskerm, 'n terug gesture exits smoothly terug na die standard kyk bladsy.",
        "keywords": [
          "Terug Knoppie",
          "Gesture Navigasie"
        ]
      },
      {
        "title": "Druk Terug na Return na die Vorige Bladsy",
        "description": "In-toep HashRouter navigasie geskiedenis integrates seamlessly met Android's stelsel Terug handling.",
        "keywords": [
          "HashRouter",
          "Terug Navigasie"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Voltooi Diagnostic Info Wanneer Contacting Ondersteuning",
    "summary": "Hulp KuroTeam engineers resolve bugs faster deur including jou toep weergawe, toestel model, en reproduction steps.",
    "steps": [
      {
        "title": "Kontroleer Toep Weergawe in Instellings > Oor",
        "description": "Note die KuroTube build nommer (e.g., v1.1.8+Stable.202611292200) en jou Android phone model.",
        "keywords": [
          "Diagnostic Info",
          "Toep Weergawe"
        ]
      },
      {
        "title": "Dien in Besonderhede in die Kontak Us Vorm",
        "description": "Describe die steps leading op na die fout, die exact fout text shown, en heg aan 'n screenshot as beskikbaar.",
        "keywords": [
          "Kontak Us",
          "Bug Rapporteer"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Plaaslik Berging Database (IndexedDB)",
    "summary": "As plaaslik kyk geskiedenis of gas sessie data fails na stoor due na berging corruption, safely re-initialize die plaaslik database.",
    "steps": [
      {
        "title": "Sinkroniseer of Note Belangrik Items Eerste",
        "description": "As signed in na 'n rekening, jou synced data remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Plaaslik Herstel"
        ]
      },
      {
        "title": "Run Kas & Plaaslik Sessie Cleanup in Instellings",
        "description": "Gaan na Instellings > Berging & Data, kies Herstel Plaaslik Kas, en relaunch die toep.",
        "keywords": [
          "Herstel Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "How na Kry Begin en Navigeer die KuroTube Tuis Bladsy",
    "summary": "'n quick guide na met die navigasie balk, instant soek, en die Kort video's, Subscriptions, en Biblioteek tabs.",
    "steps": [
      {
        "title": "Kies 'n Inhoud Zone op Tuis",
        "description": "Gebruik kategorie tabs such soos Anime, Donghua, Musiek, of Speletjies by die bo van Tuis na filter die voer in real tyd.",
        "keywords": [
          "tuis",
          "navigasie",
          "getting begin",
          "zones"
        ]
      },
      {
        "title": "Gebruik die \"?\" Keyboard Shortcut",
        "description": "Druk die question merk (?) key by enige tyd na aansig alle speler en navigasie shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installeer KuroTube soos 'n Tuis Skerm Toep (PWA)",
    "summary": "Install KuroTube na jou Android of desktop tuis skerm vir 'n volskerm experience en vanlyn af aflaaie toegang.",
    "steps": [
      {
        "title": "Gaan na Instellings -> Hulp & Beleid -> Oor KuroTube",
        "description": "Tik die Install KuroTube Toep knoppie of gebruik die Install ikoon in jou browser adres balk.",
        "keywords": [
          "pwa",
          "install",
          "toep",
          "vanlyn af"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Kanaal Subscriptions en Nuutste Voer Filters",
    "summary": "Organize jou gunsteling kanale, sorteer die nuutste oplaaie, en import/export OPML intekening lists.",
    "steps": [
      {
        "title": "Open die Subscriptions Kieslys",
        "description": "Tik die Subscriptions ikoon in navigasie na aansig die newest releases exclusively van kanale jy volg.",
        "keywords": [
          "subscriptions",
          "teken in",
          "voer"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Gaan na Instellings -> Gevorderd -> Berging & Data na export of import OPML intekening lists.",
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
    "title": "Subscribing na Publiek Kanaal RSS 2.0 en Atom 1.0 Feeds",
    "summary": "Elke skepper kanaal provides 'n amptelik RSS/Atom voer skakel that outomaties excludes privaat en Vault videos.",
    "steps": [
      {
        "title": "Kopieer die RSS Skakel van die Kanaal Profiel",
        "description": "Open 'n skepper kanaal bladsy en kies die RSS / Atom Voer option na kopieer it in 'n external voer reader.",
        "keywords": [
          "rss",
          "atom",
          "voer"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Kyk Tyd Statistiek Charts (Daily, Weekliks, Maandeliks)",
    "summary": "Sneller totaal minutes gekyk, daagliks averages, en kategorie breakdowns via Instellings -> Tyd Bestuur.",
    "steps": [
      {
        "title": "Kies Dag, Week, of Month Range",
        "description": "Gaan na Instellings -> 2) Tyd Bestuur en tik Dag, Week, of Month op die Statistiek Chart kaart.",
        "keywords": [
          "kyk tyd",
          "statistiek",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Reminders, Break Alerts, en Daagliks Kort video's Limits",
    "summary": "Stel 'n bedtime reminder skedule (HH:MM), periodic break reminders, en 'n daagliks Kort video's voer limiet met ontsluit Speld.",
    "steps": [
      {
        "title": "Configure Bedtime Hours en Break Interval",
        "description": "Skakel op Bedtime Reminder en kies start/end times. As die Kort video's limiet is reached, ontsluit it met jou Parental Beheer Speld wanneer enabled.",
        "keywords": [
          "bedtime",
          "break",
          "kort video's limiet",
          "speld"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Tussen Toestel Master Skakel, Do Nie Disturb (DND), en Rekening Sekuriteit",
    "summary": "Die Master Skakel manages toestel OS kennisgewing toestemming, terwyl Rekening Sekuriteit Alerts remain aktief even wanneer DND is op.",
    "steps": [
      {
        "title": "Open Instellings -> 3) Kennisgewings",
        "description": "Tik die bo row na bestuur OS toestemmings. Gebruik DND na silence regular kennisgewings sonder blocking kritiek rekening sekuriteit alerts.",
        "keywords": [
          "kennisgewings",
          "dnd",
          "sekuriteit",
          "toestemmings"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Geskeduleerde Digests en Quiet Hours",
    "summary": "Bundle daagliks of weekliks kanaal alerts in een slim digest en aktiveer automatic Quiet Hours.",
    "steps": [
      {
        "title": "Aktiveer Geskeduleerde Digest & Kanaal Rules",
        "description": "Gaan na Instellings -> Kennisgewings -> Geskeduleerde Digest of configure Quiet Hours in Gevorderd Instellings -> Kennisgewings.",
        "keywords": [
          "digest",
          "summary",
          "quiet hours"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Who Kan Opmerking, Antwoord, en Stuur Direct Messages",
    "summary": "Restrict interaksies na Everyone of Followed Gebruikers Slegs independently deur Boodskap Instellings.",
    "steps": [
      {
        "title": "Open die Anti-Harassment Controls Submenu",
        "description": "Gaan na Instellings -> 4) Boodskap Instellings -> Anti-Harassment Alerts en configure elke interaction groep independently.",
        "keywords": [
          "anti-harassment",
          "opmerkings",
          "dm",
          "block"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Geblokkeer Sleutelwoorde en Rekening Blocklists",
    "summary": "Filter spam phrases outomaties, voeg by pasgemaak geblokkeer words, of soek en unblock rekeninge van jou blocklist.",
    "steps": [
      {
        "title": "Bestuur Sleutelwoorde & Blocklist",
        "description": "In Boodskap Instellings, open Bestuur Verstek Blocklist Sleutelwoorde na redigeer filters of Blocklist Bestuur na unblock rekeninge.",
        "keywords": [
          "sleutelwoorde",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Toeganklikheid Speler, AAA High Kontras, en AMOLED Modus",
    "summary": "Pas aan High Kontras themes, font scaling op na 150%, 56px touch targets, en reduced motion.",
    "steps": [
      {
        "title": "Aktiveer Toeganklikheid Speler & Tema Ateljee",
        "description": "Gaan na Instellings -> 11) Toeganklikheid of Gevorderd Instellings -> Vertoon & Tema na pas aan kontras, font skaal, en motion modus.",
        "keywords": [
          "toeganklikheid",
          "high kontras",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Met Oudio Beskrywing (AD), SDH Onderskrifte, en Teken Taal Overlays",
    "summary": "Die speler supports agtergrond oudio ducking wanneer AD is aktief, onderskrif scaling, en 'n teken taal overlay venster.",
    "steps": [
      {
        "title": "Configure Toeganklikheid Sneller Voorkeure",
        "description": "Gaan na Instellings -> Gevorderd -> Onderskrifte & Toeganklikheid Snellers na prioritize SDH, Oudio Beskrywing, en onderskrif font grootte.",
        "keywords": [
          "oudio beskrywing",
          "sdh",
          "teken taal",
          "onderskrifte"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Video Rame, Video Loops, en Beeld Watermarks",
    "summary": "Capture PNG/WebP rame of op na 5-tweede video loops met optional watermarks en quick deel ondersteuning.",
    "steps": [
      {
        "title": "Configure Watermarks & Quick Deel",
        "description": "In Instellings -> 5) Ander Instellings, kies jou Beeld Watermark position (Off, Middel, Onder Regs) voor capturing rame in die speler.",
        "keywords": [
          "watermark",
          "capture",
          "screenshot",
          "knipsel"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Tydstempel Notas, X-Ray Cards, en Tyd Capsules",
    "summary": "Boekmerk key video moments met persoonlik notas, blaai character trivia via X-Ray, of skedule 'n Tyd Capsule.",
    "steps": [
      {
        "title": "Open die Notas of X-Ray Oortjie op die Kyk Bladsy",
        "description": "Terwyl kyk 'n video, gebruik die X-Ray & Notas paneel na stoor timestamps of inspect episode trivia.",
        "keywords": [
          "xray",
          "notas",
          "tydstempel",
          "capsule"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Learning Japanese & Anime Bepalings met Study Modus",
    "summary": "Vertoon dual bilingual onderskrifte, herhaal segments met 'n-B looping, en stoor nuwe vocabulary na jou study deck.",
    "steps": [
      {
        "title": "Open die Study Modus Bladsy (/study)",
        "description": "Kies 'n subtitled video en aktiveer dual onderskrif vertoon en sentence looping.",
        "keywords": [
          "study",
          "learning",
          "dual onderskrifte",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Nasporing Reeks Release Schedules en Joining Circle Communities",
    "summary": "Aansig die weekliks episode release calendar en discuss die nuutste episode theories met fan Circles.",
    "steps": [
      {
        "title": "Open Release Calendar & Circles Bladsye",
        "description": "Gebruik die Release Calendar kieslys na aktiveer anime/series opdatering reminders en die Circles bladsy vir discussion rooms.",
        "keywords": [
          "calendar",
          "reeks",
          "circle",
          "gemeenskap"
        ]
      }
    ]
  }
};

export const afCatalogs = {
  "costumeThemeLabels": {
    "all": "Alle Themes",
    "classic": "Classic & Iconic",
    "sports": "Sports Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Musiek & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-white sailor cap met joyful sea-breeze expression en kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon met blushing idol gaze en blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor met pixel-optic stare en cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal festival mask met mischievous grin en lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted vir Oseaan Sovereigns met regal serene eyes."
    },
    "kuro_director": {
      "name": "KuroStudio Director",
      "description": "Ateljee beret, clapperboard prop, en sharp creative director focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, en bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret met glowing star glasses en magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing met fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, en soccer ball ready vir kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, en outstretched ball stoor."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes met whistle blown en yellow/red kaart ready."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin met court headband en spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath 'n crisp sun visor terwyl swinging 'n tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton focus met sweatdrop en feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Tuis Run Slugger",
      "description": "Cheeky slugger wink met batting cap en wooden tuis-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts focus, white-red hachimaki, en championship gold medal."
    },
    "swimmer_splash": {
      "name": "Oseaan Butterfly Swimmer",
      "description": "Cheerful splash eyes agter tinted swim goggles en swim cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, en energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet met tinted visor en checkered victory merk!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-terug shades, tropical lei collar, en bright surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, en street skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp enkel-eye aim met quiver collar en wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting 'n heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze met crisp fencing foil en victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Happy rosy smile onder 'n tall white chef toque terwyl whisking op soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, en magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Spasie Astronaut",
      "description": "Wide starry eyes binne 'n gleaming spasie helmet holding 'n laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring smile met head-mirror reflector, stethoscope, en care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare onder yellow rescue helmet met water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes agter cool aviators, peaked cap, en whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles op flight cap met golden wing badge en compass."
    },
    "scholar_grad": {
      "name": "Bo Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, en stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, en colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin met welding goggles, safety helmet, en wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kamera Reporter",
      "description": "Waarskuwing kamera-flash smile met druk cap en DSLR kamera ready."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin met thick mustache en trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical eyes onder 'n starry pointed hat holding 'n arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes agter steel helm crest met sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet en wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes beneath 'n floating golden halo met healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin met cute crimson horns en glowing potion flask."
    },
    "potion_witch": {
      "name": "Middernag Brew Witch",
      "description": "Sly cat-soos wink onder wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning 'n open ancient spellbook van glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed deur 'n golden circlet en floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, en twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes met fiery scarf en crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath 'n pearlescent unicorn horn en flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin met tricorne hat, gold trim, en shiny treasure munt!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer eyes met RGB neon headset en wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Raam Mecha Pilot",
      "description": "Nul-G combat gaze wearing 'n V-fin mecha crest en tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink met amazed open mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, en floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, en retro console controller ready vir high score."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious nag-vision optics cracking firewalls op holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, en plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Besoeker",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, en spasie orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching 'n gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber headphones met sparkling star idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze kyk tyd bend deur 'n golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze onder golden crescent kabuto en katana."
    },
    "shinobi_shadow": {
      "name": "Middernag Shadow Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector en spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes met white-red fox ears en lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded deur 'n wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype met twisted matsuri headband en twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, en painted folding fan."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-out sleepy smile met folded white towel op head en matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing 'n adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing goed fortune met festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit met red oni mask charm en sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, en fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Middel Star Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, en glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink met star shades en blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing ateljee DJ cans en holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise met conductor hat, bow tie, en baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful closed-eye expression playing 'n polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Middernag Jazz Brass",
      "description": "Smooth soulful groove met donker shades, beret, en golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly met glowing dual-kleur lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing heart out met heart-shaped glasses en wireless mikrofoon!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe onder cozy headphones met steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked knipsel, en drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tea beneath 'n adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, en crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café wink met green barista visor, apron, en latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries met cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed happy blep licking 'n towering dubbel-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Nag",
      "description": "Excited cheesy grin holding 'n hot melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm traditional hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Oggend Picnic Onigiri",
      "description": "Rushing oggend toast-style cute mouth chomping 'n seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling happy sparkle eyes holding 'n warm golden fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint met frying pan flipping hot seekat balls!"
    },
    "neko_black_cat": {
      "name": "Middernag Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bell collar, en yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, en strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes binne 'n round panda hoodie hugging 'n cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Dag Froggy",
      "description": "Cheerful round frog hoodie keeping dry met 'n giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy eyes binne 'n fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, en 'n dripping jar van honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood met winter scarf en squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce nog cute toothy dino rawr binne 'n spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, en sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Middernag Star Pajamas",
      "description": "Cozy half-asleep smile met cloud sleep mask pushed op & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene closed smile met 'n fresh little green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles op 'n fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes onder pith helmet peeking deur binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare met wide cowboy hat en golden star badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder met scuba mask en treasure munt!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin met straw sun hat en fishing rod cast na sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile met fluffy beard-mustache & gift box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying 'n trick-of-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile onder braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink in 'n knitted beanie clutching 'n steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin op high mountain summit met expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Nag Camper",
      "description": "Awestruck eyes kyk fireflies met warm beanie en glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding 'n radiant northern crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Op na 30 Virtueel Coins/day verdien cap",
        "2 Danmaku colors (White, Sky Blou)",
        "150-char opmerking limiet"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtueel Coins/day verdien cap",
        "3 Danmaku colors + 300-char opmerkings",
        "Unlocks Avatar Rame in KuroShop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtueel Coins/day verdien cap",
        "4 Danmaku colors + Neon Glow style",
        "500-char opmerking limiet"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtueel Coins/day verdien cap",
        "5 Danmaku colors + Pixel Retro style",
        "800-char opmerkings & extra Maskot uitrustings"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtueel Coins/day verdien cap",
        "6 Danmaku colors + Sakura Gradient style",
        "1,200-char opmerkings + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtueel Coins/day verdien cap",
        "Alle 7 Danmaku colors + Gold Aurora style",
        "1,600-char opmerkings + Alle KuroShop tiers unlocked"
      ]
    },
    "6": {
      "name": "Oseaan Sovereign",
      "perks": [
        "Maksimum 400 Virtueel Coins/day verdien cap",
        "Sovereign Lv6 Crown Badge & 2,000-char opmerkings",
        "Exclusive Crown Aurora maskot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Dag 1",
    "2": "Dag 2",
    "3": "Dag 3 + Freeze",
    "4": "Dag 4",
    "5": "Dag 5",
    "6": "Dag 6",
    "7": "Dag 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "KuroMatsuri: Sakura Wave",
      "description": "Celebrate die autumn anime premiere festival met seasonal missies en 'n limited Sakura Wave badge!",
      "badgeText": "LIMITED EVENT"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Daagliks Harbor Kontroleer-In",
      "description": "Voltooi jou daagliks kontroleer-in streak eenkeer vandag."
    },
    "mis_daily_watch3": {
      "title": "Kyk 3 Videos",
      "description": "Kyk 3 unique videos of Kort video's vandag."
    },
    "mis_daily_comment1": {
      "title": "Leave 'n Thoughtful Opmerking",
      "description": "Plasing by least 1 opmerking op enige video vandag."
    },
    "mis_daily_share1": {
      "title": "Deel 'n Video",
      "description": "Deel 1 video via klets of skakel vandag."
    },
    "mis_weekly_watch10": {
      "title": "Weekliks Binge Explorer",
      "description": "Kyk 10 videos tydens die current week."
    },
    "mis_weekly_comments5": {
      "title": "Weekliks Gemeenskap Stem",
      "description": "Leave 5 opmerkings oor KuroTube hierdie week."
    },
    "mis_weekly_follow2": {
      "title": "Ontdek Nuwe Creators",
      "description": "Volg 2 kanale hierdie week."
    },
    "mis_once_first_follow": {
      "title": "Eerste Crew Ally",
      "description": "Volg jou eerste KuroTube skepper kanaal."
    },
    "mis_once_first_upload": {
      "title": "Skepper Debut",
      "description": "Laai op jou eerste video of Kort in Ateljee."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Kyk 5 videos tydens die KuroMatsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Eerste Splash",
      "description": "Kyk jou eerste video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Kyk 10 videos totaal."
    },
    "ach_watch_25": {
      "title": "Reeks Marathoner",
      "description": "Kyk 25 videos totaal."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Kyk 50 videos totaal."
    },
    "ach_min_30": {
      "title": "Half-Hour Diver",
      "description": "Accumulate 30 minutes gekyk."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "Accumulate 120 minutes gekyk."
    },
    "ach_cmt_1": {
      "title": "Eerste Ripple",
      "description": "Plasing jou eerste opmerking."
    },
    "ach_cmt_10": {
      "title": "Aktief Commentator",
      "description": "Plasing 10 opmerkings."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Plasing 30 opmerkings."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Volg 1 kanaal."
    },
    "ach_follow_5": {
      "title": "Circle Supporter",
      "description": "Volg 5 kanale."
    },
    "ach_follow_12": {
      "title": "Patron van Creators",
      "description": "Volg 12 kanale."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Deel 1 video."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Deel 10 videos."
    },
    "ach_contrib_1": {
      "title": "Stem & Verse Ally",
      "description": "Het 1 gemeenskap onderskrif of dub goedgekeur."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Het 5 gemeenskap onderskrifte of dubs goedgekeur."
    },
    "ach_up_1": {
      "title": "Eerste Premiere",
      "description": "Laai op 1 video na Ateljee."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Laai op 5 videos."
    },
    "ach_up_15": {
      "title": "Ateljee Legend",
      "description": "Laai op 15 videos."
    },
    "ach_like_5": {
      "title": "Spark van Applause",
      "description": "Receive 5 hou van op jou videos."
    },
    "ach_like_25": {
      "title": "Crowd Gunsteling",
      "description": "Receive 25 hou van op jou videos."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Receive 100 hou van op jou videos."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach 'n 3-dag kontroleer-in streak."
    },
    "ach_str_7": {
      "title": "Weekliks Anchor",
      "description": "Reach 'n 7-dag kontroleer-in streak."
    },
    "ach_str_14": {
      "title": "Unbroken Current",
      "description": "Reach 'n 14-dag kontroleer-in streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach 'n 30-dag kontroleer-in streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Reach Vlak 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Reach Vlak 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Oseaan Sovereign",
      "description": "Reach Maksimum Vlak 6."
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
      "description": "Verdien 200 lifetime Virtueel Munte."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Verdien 1,000 lifetime Virtueel Munte."
    },
    "ach_cos_1": {
      "title": "Eerste Cosmetic",
      "description": "Eie 1 cosmetic item van KuroShop."
    },
    "ach_cos_5": {
      "title": "KuroFashionista",
      "description": "Eie 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited badge verdien tydens KuroMatsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Raam",
      "description": "Glowing deep-sea cyan border vir jou avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Raam",
      "description": "Soft sakura pink-indigo gradient avatar ring."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Raam",
      "description": "Prestige golden cyber halo raam."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Raam",
      "description": "Emerald en electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Tema",
      "description": "Crisp deep-blou accent backdrop op jou profiel."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Tema",
      "description": "Cherry-blossom twilight kaart accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow rondom jou flying danmaku."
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
      "name": "KuroParty Plakker Pack",
      "description": "Unlocks Party & Starlight opmerking stickers."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Klein Stickers",
      "description": "Unlocks Blossom & Encore opmerking stickers."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects jou daagliks kontroleer-in streak as jy miss 1 dag."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Pasgemaak Maskotte",
      "subtitle": "Dress Tako in 115 unique themed uitrustings & uitdrukkings.",
      "badge": "Maskot"
    },
    "sticker_pack": {
      "title": "Plakker Pakkies",
      "subtitle": "110 expressive plakker pakkies vir video opmerking threads.",
      "badge": "STICKERS"
    },
    "consumable": {
      "title": "Utility Items",
      "subtitle": "125 streak shields, EXP elixirs & daagliks utility items.",
      "badge": "ITEMS"
    },
    "danmaku_style": {
      "title": "Danmaku Style",
      "subtitle": "105 floating neon, retro & aurora danmaku style.",
      "badge": "Danmaku"
    },
    "profile_theme": {
      "title": "Profiel Themes",
      "subtitle": "120 atmospheric profiel kaart backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Rame",
      "subtitle": "105 radiant ring borders vir jou profiel & leaderboard.",
      "badge": "Rame"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates kyk en mission EXP gain"
    },
    "coin_magnet": {
      "name": "Munt Magnet",
      "effect": "Draws bonus Virtueel Munte van daagliks activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces kontroleer-in momentum met Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes regstreeks opmerking sigbaarheid along video streams"
    },
    "upload_turbo": {
      "name": "Skepper Turbo",
      "effect": "Supercharges Ateljee release rewards op premieres"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants voor-row premiere excitement in regstreeks rooms"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic regstreeks ondersteuning ripples na hosts"
    },
    "quest_scroll": {
      "name": "Quest Rol",
      "effect": "Unlocks crisp guidance notas vir daagliks tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster na showcased profiel badges"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor kontroleer-ins against delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes binne luister rooms"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Opens curated collector vaults vir seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune oor reward chests"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Dew",
      "duration": "30m sprint"
    },
    "ripple": {
      "name": "Ripple",
      "duration": "1h sessie"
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
      "duration": "1 volle dag"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 dae"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 dae"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 dae"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} deur +{powerPct}% oor 'n {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER Sinkroniseer"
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
      "phrase": "CRYSTAL Maak skoon"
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
      "phrase": "PERFECT Lus"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT Klets"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Stream",
      "desc": "Clean high-kontras pill glide vir"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned vir"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone oseaan sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic spoed-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant middel-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged regstreeks commentary banier in"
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
      "desc": "Atmospheric cinema marquee raam crafted in"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura uitsending nameplate in"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} aura tipografie.",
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
        "Sinkroniseer!",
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
      "name": "Expressive Stel",
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": "Unlocks animated opmerking chips vir die"
    },
    "moods": {
      "name": "Daagliks Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday viewer reactions inspired deur"
    },
    "trio": {
      "name": "Klein Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute three-badge collector plakker sheet in"
    },
    "party": {
      "name": "Kyk Party",
      "editionWords": [
        "Popcorn",
        "Kyk",
        "Join!"
      ],
      "desc": "Premiere & kyk-saam cheers featuring"
    },
    "emotes": {
      "name": "Regstreeks Emotes",
      "editionWords": [
        "Regstreeks!",
        "Klets",
        "Echo"
      ],
      "desc": "Crisp regstreeks-klets style reaction stamps vir"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized skepper approval badges crafted vir"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "High-energy fandom ondersteuning stickers van"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Los!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition opmerking stickers vir"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe plakker kit van"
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
      "hue": "crystalline ice blou"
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
      "hue": "middernag sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem ring crafted met"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-sneller orbital bezel layered in"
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
      "desc": "Swirling deep-current rim spinning met"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid met"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven van"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed in"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem raam forged met"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Raam",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Moonlit Harbor",
      "region": "coastal lantern piers"
    },
    "kagero": {
      "name": "Kagero Stage",
      "region": "ateljee synth spotlights"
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
      "region": "middernag rooftop constellations"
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
      "region": "faceted donker basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "warm sunset amber glow"
    },
    "midnight": {
      "name": "Middernag",
      "mood": "calm middernag azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald sky ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp wide-skerm dawn gradient"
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
      "mood": "spectrum-split lig refraction"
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
  "themeItemNameTemplate": "{biomeName} {moodName} Tema",
  "themeItemDescTemplate": "Profiel backdrop blending {region} met {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Eerste stap van jou weekliks streak",
    "2": "Open Sky Meadow • Daagliks munt & EXP boost",
    "3": "Arctic Glacier • Dag 3 munt & EXP reward",
    "4": "Prism Lens Lab • Escalating Virtueel Munt reward",
    "5": "Holo Symphony Stage • Skepper & viewer EXP boost",
    "6": "Aurora Nag Horizon • Een stap van Grand Dag",
    "7": "Oseaan Aurora • Grand Reward +90 Munte & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Open surf waters van die begin horizon",
    "1": "Exploring bright skies met jou crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep in crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical star chamber",
    "6": "Oseaan Sovereign beneath die Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-sea cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial blou kaart",
    "theme_sakura_night": "Violet nightfall horizon tema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-na-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant gold aura oor polar skies",
    "pack_kuro_party": "Cheerful party stickers vir opmerkings",
    "pack_sakura_chibi": "Festival klein stickers vir opmerkings",
    "outfit_sailor_cap": "Ready na sail oor open waters",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics van Vektor Lab",
    "outfit_oni_mask": "Limited KuroMatsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting jou daagliks streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Profiel kaart scene tema",
    "danmaku_style": "Regstreeks Danmaku text effect",
    "sticker_pack": "Gemeenskap opmerking plakker pack",
    "mascot_outfit": "Exclusive KuroMascot accessory",
    "verstek": "Daagliks progression utility item"
  }
};

export const afServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace na unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "High-energy action en momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep work en steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Warm, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt stories en moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted comedy en laughs"
    },
    "dark": {
      "label": "Donker",
      "tagline": "Mystery, thriller, en laat-nag intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, science, en deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Oggend",
    "midday": "Midday Discovery",
    "evening": "Aand Unwind",
    "night": "Laat Nag"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Stem Actor",
    "music_track": "Musiek Sneller",
    "location": "Location",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "High Kontras Donker",
    "high_contrast_yellow": "High Kontras Yellow",
    "light_box": "Lig Box",
    "verstek": "Verstek"
  },
  "duetSupport": {
    "noMediaDevices": "Hierdie browser does nie expose camera/microphone capture (getUserMedia).",
    "noMediaRecorder": "Hierdie browser does nie ondersteuning MediaRecorder vir duet opname.",
    "noCaptureStream": "Hierdie browser does nie ondersteuning canvas.captureStream vir duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Jy cannot interact met hierdie skepper because jou rekening is op their blocklist.",
    "mentionDisabled": "Hierdie gebruiker het enabled Een-klik Anti-Harassment en is nie receiving @ mentions.",
    "oneClickFollowedOnly": "Protected deur Een-klik Anti-Harassment (followed rekeninge slegs).",
    "disabledAll": "Hierdie gebruiker het disabled hierdie interaction in their Boodskap Instellings.",
    "followedOnly": "Beperk na rekeninge followed deur hierdie gebruiker (Anti-Harassment setting)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require 'n veilig HTTPS of localhost origin.",
      "unsupported": "WebAuthn is nie beskikbaar in hierdie WebView of browser.",
      "supported": "WebAuthn Passkeys is ondersteun op hierdie toestel."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Key Present (Local Client Runtime)",
      "localLabel": "Plaaslik-Slegs IndexedDB Modus; Geen Bediener Toep Kontroleer Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY is configured, terwyl aktief persistence runs in plaaslik IndexedDB sonder 'n remote Firebase bediener enforcement endpoint.",
      "localDetail": "KuroTube runs in plaaslik IndexedDB / WebView modus; Firebase Toep Kontroleer tekens is nie bediener-enforced hier."
    },
    "checkup": {
      "passwordTitle": "Wagwoord Credential",
      "passwordDescHasPwd": "Rekening wagwoord is protected met PBKDF2 SHA-256.",
      "passwordDescGoogle": "Rekening signs in via Google sonder 'n plaaslik wagwoord.",
      "passwordVerified": "Geverifieer",
      "passwordReview": "Resensie",
      "mfaTitle": "Two-Stap Verifikasie (TOTP / Passkey)",
      "mfaDesc": "Protects teken-in en sensitief actions met 6-digit codes of 'n toestel Passkey.",
      "statusEnabled": "Enabled",
      "statusDisabled": "Disabled",
      "recoveryTitle": "Rugsteun Herstel Codes",
      "recoveryDesc": "Keep enkel-gebruik rugsteun codes in case jou authenticator is lost.",
      "recoveryRemaining": "{count} Oorblywend",
      "sessionsTitle": "Aktief Sessie Hygiene",
      "sessionsDesc": "Revoke stale of unfamiliar toestelle nie gebruik in oor 30 dae.",
      "sessionsClean": "Clean",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Plaaslik Toep Sluit (PIN)",
      "appLockDesc": "Locks die toep skerm wanneer backgrounded of na inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Open 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessies, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Spasie Docs",
    "demo_ch_4": "4K UHD, 240 FPS Slow-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & World Docs"
  }
};

export const afAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Deel van kykers deur region",
      "expandLabel": "Aansig alle countries",
      "collapseLabel": "Wys fewer countries",
      "rows": {
        "af": {
      "label": "Afganistan"
   },
   "al": {
      "label": "Albanië"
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
      "label": "Antigua en Barbuda"
   },
   "ar": {
      "label": "Argentina"
   },
   "am": {
      "label": "Armenia"
   },
   "au": {
      "label": "Australië"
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
      "label": "Bosnia en Herzegovina"
   },
   "bw": {
      "label": "Botswana"
   },
   "br": {
      "label": "Brasilië"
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
      "label": "Kanada"
   },
   "cv": {
      "label": "Cape Verde"
   },
   "cf": {
      "label": "Central African Republic"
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
      "label": "Democratic Republic van die Congo"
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
      "label": "Ethiopië"
   },
   "fm": {
      "label": "Federated States van Micronesia"
   },
   "fj": {
      "label": "Fiji"
   },
   "fi": {
      "label": "Finland"
   },
   "fr": {
      "label": "Frankryk"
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
      "label": "Duitsland"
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
      "label": "Holy Sien"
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
      "label": "Indië"
   },
   "id": {
      "label": "Indonesië"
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
      "label": "Italië"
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
      "label": "Nuwe Zealand"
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
      "label": "North Korea"
   },
   "mk": {
      "label": "North Macedonia"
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
      "label": "Papua Nuwe Guinea"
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
      "label": "Republic van die Congo"
   },
   "ro": {
      "label": "Romania"
   },
   "ru": {
      "label": "Rusland"
   },
   "rw": {
      "label": "Rwanda"
   },
   "kn": {
      "label": "Saint Kitts en Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent en die Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome en Principe"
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
      "label": "Suid-Afrika"
   },
   "kr": {
      "label": "South Korea"
   },
   "ss": {
      "label": "South Sudan"
   },
   "es": {
      "label": "Spanje"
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
      "label": "Trinidad en Tobago"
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
      "label": "Verenigde Koninkryk"
   },
   "us": {
      "label": "Verenigde State"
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
          "label": "Ander countries"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Philippines",
        "gb": "Verenigde Koninkryk",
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
          "label": "Gebruiker-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "How Kykers Vind Hierdie Kanaal",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Soek"
        },
        "suggested": {
          "label": "Suggested Videos"
        },
        "browse": {
          "label": "Blaai Features"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Kanaal Bladsye"
        },
        "playlists": {
          "label": "Speellyste"
        },
        "notifications": {
          "label": "Kennisgewings"
        },
        "other_sources": {
          "label": "Ander Sources"
        }
      }
    },
    "device_type": {
      "title": "Toestel Type",
      "subtitle": "Toestelle gebruik na kyk jou kanaal",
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
      "subtitle": "Gehoor age groep breakdown",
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
      "title": "Bo Subtitle/CC Tale",
      "subtitle": "Meeste frequently enabled onderskrif snellers",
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
          "label": "Nuwe Zealand Teken Taal"
     },
     "cc_nde": {
          "label": "Northern Ndebele"
     },
     "cc_nso": {
          "label": "Northern Sotho"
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
          "label": "Southern Ndebele"
     },
     "cc_st": {
          "label": "Southern Sotho"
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
          "label": "Boonste Guinea Creole"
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
          "label": "Zimbabwean Teken Taal"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Ander Tale"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Volger Kyk Tyd",
      "subtitle": "Kyk tyd split deur volg status",
      "rows": {
        "subscribed": {
          "label": "Volg"
        },
        "not_subscribed": {
          "label": "Nie volg"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. Nuwe Kykers",
      "subtitle": "Loyal gehoor retention vs. nuwe reach",
      "rows": {
        "returning": {
          "label": "Returning Kykers"
        },
        "new": {
          "label": "Nuwe Kykers"
        }
      }
    },
    "viewer_activity": {
      "title": "Viewer Aktiwiteit",
      "subtitle": "Relative daagliks aktiwiteit index (0–100 skaal)",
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
      "title": "Meeste Aktief Viewing Hours",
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
      "subtitle": "Meeste popular inhoud categories onder kykers",
      "rows": {
        "gaming": {
          "label": "Speletjies"
        },
        "technology": {
          "label": "Technology"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animasie"
        },
        "music": {
          "label": "Musiek"
        },
        "education": {
          "label": "Education"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms gebruik oor viewer sessies",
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
          "label": "Ander"
        }
      }
    },
    "average_duration": {
      "title": "Gemiddeld Viewing Duur",
      "subtitle": "Distribution van gehoor sessie lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Onder 1 minute",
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
          "label": "Oor 20 minutes",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "How dikwels kykers return na kyk",
      "rows": {
        "daily": {
          "label": "Daagliks"
        },
        "several_week": {
          "label": "Verskeie times 'n week"
        },
        "weekly": {
          "label": "Weekliks"
        },
        "several_month": {
          "label": "Verskeie times 'n month"
        },
        "rarely": {
          "label": "Selde"
        }
      }
    },
    "content_discovery": {
      "title": "Inhoud Discovery",
      "subtitle": "How kykers ontdek individual videos",
      "rows": {
        "search_results": {
          "label": "Soek Resultate"
        },
        "recommendations": {
          "label": "Aanbevelings"
        },
        "home_feed": {
          "label": "Tuis Voer"
        },
        "shared_links": {
          "label": "Shared Links"
        },
        "disc_playlists": {
          "label": "Speellyste"
        },
        "channel_profile": {
          "label": "Kanaal Profiel"
        }
      }
    },
    "audience_engagement": {
      "title": "Gehoor Betrokkenheid",
      "subtitle": "Breakdown van viewer interaction actions",
      "rows": {
        "likes": {
          "label": "Hou van"
        },
        "comments": {
          "label": "Opmerkings"
        },
        "shares": {
          "label": "Dele"
        },
        "playlist_saves": {
          "label": "Speellys Saves"
        },
        "other_interactions": {
          "label": "Ander Interaksies"
        }
      }
    },
    "location_type": {
      "title": "Viewer Location Type",
      "subtitle": "Geographical environment van kykers",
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
      "title": "Gehoor Taal",
      "subtitle": "Primary spoken/selected taal (independent van onderskrifte)",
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
          "label": "Nuwe Zealand Teken Taal"
     },
     "lang_nde": {
          "label": "Northern Ndebele"
     },
     "lang_nso": {
          "label": "Northern Sotho"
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
          "label": "Southern Ndebele"
     },
     "lang_st": {
          "label": "Southern Sotho"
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
          "label": "Boonste Guinea Creole"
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
          "label": "Zimbabwean Teken Taal"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Ander"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const afUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Games: "Speletjies & Esports",
    Music: "Musiek & J-Pop",
    VTuber: "Virtueel YouTuber",
    Tech: "Tech & Coding",
    Art: "Illustration & Ontwerp",
    Cosplay: "Cosplay & Events",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Nuutste",
    popular: "Popular",
    oldest: "Oldest",
    public: "Publiek",
    private: "Privaat",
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
    music: "Musiek Tako",
    artist: "Kunstenaar Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Algemeen",
    playback: "Speler & Danmaku",
    accessibility: "Onderskrifte & UI",
    bug: "Bug & Crash",
    feature: "Feature Suggestion",
    safety: "Safety & Privaatheid",
  },
  postComposer: {
    vibes: {
      update: "Opdatering",
      sakuga: "Sakuga",
      music: "Musiek",
      discussion: "Discussion",
      bts: "Agter die Scenes",
    },
    templates: {
      release: {
        label: "Release Announcement",
        text: "Die nuutste episode is out nou! Which scene gave jy chills die meeste? #newrelease #anime",
      },
      tanya: {
        label: "Ask Fans",
        text: "Who gets jou vote vir beste moment of character hierdie week? Deel jou thoughts in die opmerkings! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Raam-deur-raam animasie breakdown van our gunsteling climax scene. Die motion detail is unreal! #sakuga",
      },
      bts: {
        label: "Agter die Scenes",
        text: "'n sneak peek van hierdie week’s production process voor heading in final render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmed",
      estimated: "Estimated",
      unsupported: "Nie ondersteun nie",
    },
    severity: {
      critical: "Kritiek (Blocks Publiseer)",
      warning: "Waarskuwing (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Regstreeks Ateljee Oudio Sessie",
    clip_elephants_reel: "Mecha Animasie & 3D Render Reel",
    clip_sakura_concert: "KuroMatsuri Nag Festival Highlight",
    clip_glacier_expedition: "Oseaan & Arctic Pole Documentary",
    clip_vertical_short: "KuroTube Vertikaal Kort video's Knipsel",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Oseaan Waves Slow Motion",
    clip_short_cosplay: "KuroTube Character Costume Teaser",
    clip_bbb_nest: "Classic Oggend Animasie Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Nature Knipsel",
  },
  studioPostingPicks: {
    pick_1: "KuroMatsuri Festival",
    pick_2: "Ateljee Animasie Knipsel",
    pick_3: "Sakura Kort Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Geen Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Terugspeel stuttering",
    page_hijacking: "Bladsy hijacking",
    progress_not_working: "Vordering balk nie working",
    black_screen: "Black skerm",
    av_out_of_sync: "Audio/video out van sinkroniseer",
    danmu_not_displayed: "Danmu nie displayed",
    poor_quality: "Poor video gehalte",
  },
  reportReasons: {
    spam: "Spam of misleading inhoud",
    copyright: "Copyright infringement / re-laai op",
    harassment: "Hate spraak of harassment",
    inappropriate: "Adult inhoud / explicit violence",
    other: "Ander",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Funny",
    amazed: "Amazed",
    moved: "Moved",
    love: "Love",
    awesome: "Awesome",
  },
  channelTabs: {
    home: "Tuis",
    video: "Videos",
    short: "Kort video's",
    live: "Regstreeks",
    playlist: "Speellyste",
    posts: "Posts",
  },
  downloadFilterTabs: {
    all: "Alle",
    anime: "Anime",
    oorspronklike: "Originals",
    mv: "MV & Musiek",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Onderskrif",
      "60FPS": "60FPS",
      Download: "Laai af",
      PiP: "PiP",
      Account: "Rekening",
    },
    categories: {
      "Account" : "Rekening & Profiel",
      "Watching videos": "Terugspeel & 60FPS",
      "Uploading videos": "Skepper Ateljee",
      "Comments" : "Opmerkings & Danmaku",
      "Security & privacy": "Sekuriteit & Privaatheid",
      "Technical issues": "Bugs & Technical",
      " Other" : "Ander",
    },
    topicSettingsMap: {
      "Video Playback": "Terugspeel Instellings",
      "Accessibility & Display": "Toeganklikheid Instellings",
      "Library & Offline": "Laai af Instellings",
      "Notifications & Digest": "Kennisgewing Instellings",
      "Security & Privacy": "Sekuriteit & Privaatheid",
      "Anti-Harassment & Safety": "Opmerking Safety",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Instellings",
      "Account & Profile": "Rekening Instellings",
      "Subscriptions & Feed": "Voer Instellings",
      "Creator Studio": "Open Skepper Ateljee",
      "KuroShorts" : "Open KuroShorts",
      "Technical Support": "Hulp & Diagnostics",
    },
  },
  homeFeedTabs: {
    aanbevole: "Aanbevole",
    popular: "Popular",
    latest: "Nuutste",
    following: "Volg",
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
     "America/North_Dakota/Center": "Middel (GMT: -6)",
     "America/North_Dakota/New_Salem": "Nuwe Salem (GMT: -6)",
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
     "America/New_York": "Nuwe York (GMT: -5)",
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
    all: "Alle",
    comments: "Opmerkings",
    mentions: "Mentions",
    subscriptions: "Volg",
  },
  rewardsTabs: {
    overview: "Kontroleer-In",
    missions: "Missies",
    badges: "Badges",
  },
  seriesWatchlistLabels: {
    watching: "Kyk",
    plan_to_watch: "Plan na Kyk",
    completed: "Voltooi",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Rekening & Wellbeing",
    alerts: "Kennisgewings & Messaging",
    preferences: "Voorkeure & Terugspeel",
    support: "Ondersteuning & Policies",
  },
  shopPage: {
    categories: {
      all: "Alle",
      mascot_outfit: "Uitrustings",
      avatar_frame: "Rame",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
      sticker_pack: "Stickers",
      consumable: "Utility Items",
    },
    sortOptions: {
      featured: "Uitgestalte",
      price_asc: "Low Prys",
      price_desc: "High Prys",
      rarity: "Bo Rarity",
    },
    mascotExpressions: {
      happy: "Happy",
      excited: "Excited",
      angry: "Angry",
      sad: "Sad",
      love: "Love",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Scared",
      sleeping: "Sleepy",
      "thumbs-up": "Nice",
      costume: "Verstek",
    },
    frameBackdrops: {
      void: "Donker",
      ocean: "Oseaan",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video stuttering / buffering",
    audioSync: "Oudio out van sinkroniseer",
    blurry: "Blurry video gehalte",
    subtitles: "Mismatched onderskrifte",
    buttons: "Knoppies nie responding",
    layout: "Skerm uitleg issue",
  },
} as const;

export const afSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: Big Buck Bunny 4K 60fps — Blender Open-Source Animated Film.",
      timeAgo: "16 uur gelede",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Fast Motion Test 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 uur gelede",
    },
    n3: {
      author: "For You",
      title: "For You",
      message: "Aurora Borealis Tyd-Lapse — Northern Lights Green Sky 1080p",
      timeAgo: "35 min gelede",
    },
    n4: {
      author: "For You",
      title: "For You",
      message: "Hyperbubble — 'n Synthesizer vir Christmas [Official MV HD]",
      timeAgo: "7 uur gelede",
    },
    n5: {
      author: "You received 6 likes",
      title: "You received 6 likes",
      message: "\"The 60 FPS animasie detail is super crisp!\" op Big Buck Bunny 4K",
      timeAgo: "2 uur gelede",
    },
    n6: {
      author: "KuroTube System",
      title: "KuroTube Update v1.1.7",
      message: "4K & 240 FPS video catalog en multi-venster ondersteuning is nou aktief!",
      timeAgo: "4 uur gelede",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied na jou opmerking: \"Totally agree, die Spring forest scene is stunning!\"",
      timeAgo: "1 dag gelede",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned jy in 'n opmerking: \"@takokuro kontroleer out hierdie 240 FPS demo\"",
      timeAgo: "2 dae gelede",
    },
    welcome: {
      senderName: "KuroTube Stelsel",
      title: "Welcome to KuroTube!",
      message: "Jou skepper rekening is ready. Verken profiel features, ontleding, en laai op jou beste work.",
    },
  },
  simulatedNotifications: {
    justNow: "Net nou",
    uploadSintel: "Uploaded: Sintel 1080p Blender Open Fliek Resensie!",
    mentionFractal: "Mentioned jy in 'n opmerking: \"@takokuro kontroleer out hierdie nuwe 4K 50fps fractal!\"",
    premiereWildlife: "Begin 4K 60FPS Premiere: World Wildlife Documentary",
    likedSynth: "Gehou van jou opmerking: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Net nou",
    yesterday: "Gister",
    lastWeek: "Laaste week",
    lastMonth: "Laaste month",
    today: "Vandag",
    secondsAgo: "{count}s gelede",
    minutesAgo: "{count} min gelede",
    hoursAgo: "{count} uur gelede",
    daysAgo: "{count} dae gelede",
    weeksAgo: "{count} weke gelede",
    monthsAgo: "{count} maande gelede",
    yearsAgo: "{count} jaar gelede",
  },
  notificationDigest: {
    forYou: "Vir Jy",
    receivedLikes: "Jy received {count} hou van",
    dailyDigest: "Daagliks Digest",
    weeklyDigest: "Weekliks Digest",
    digestSummary: "Digest Summary",
    digestSuffix: "Digest",
    digestCount: "{cadence} Digest: {count} opdaterings",
    updatesFromChannels: "{count} opdaterings van {channels} kanale ({cadence}).",
    noNewUpdates: "Geen nuwe opdaterings vir {cadence} digest ({period}).",
    uploadedPrefix: "Uploaded: ",
    mentionedPrefix: "Mentioned jy in 'n opmerking: ",
    repliedPrefix: "Replied na jou opmerking: ",
    likedPrefix: "Gehou van jou opmerking: ",
    premierePrefix: "Begin 4K 60FPS Premiere: ",
    summaryUpdates: "Jy het {count} opdaterings in hierdie summary.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Stem Boost",
    bass_boost: "Bass Boost",
    concert: "Concert",
    night: "Nag Modus",
  },
  shortcutActions: {
    play_pause: "Speel / Pause",
    seek_back: "Seek Agtertoe",
    seek_forward: "Seek Stuur aan",
    mute: "Demp Oudio",
    fullscreen: "Volskerm",
    theater: "Teater Modus",
    captions: "Onderskrifte / Onderskrifte",
    danmaku: "Skakel Danmaku",
    pip: "Prent-in-Prent",
    volume_up: "Volume Op",
    volume_down: "Volume Af",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Alle",
    "Accessibility & Display": "Toeganklikheid & Vertoon",
    "Account & Profile": "Rekening & Profiel",
    "Anti-Harassment & Safety": "Anti-Harassment & Safety",
    "Technical Support": "Technical Ondersteuning",
    "Interaction & Community": "Interaction & Gemeenskap",
    "Security & Privacy": "Sekuriteit & Privaatheid",
    "Clips" : "Knipsels",
    "Clips, Notes & X-Ray": "Knipsels, Notas & X-Ray",
    "Library & Offline": "Biblioteek & Vanlyn af",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Subscriptions & Voer",
    "Time Management & Wellbeing": "Tyd Bestuur & Wellbeing",
    "Getting Started & Navigation": "Getting Begin & Navigasie",
    "Study Mode": "Study Modus",
    "Study Mode, Series & Circles": "Study Modus, Reeks & Circles",
    "My KuroCoin & Monetization": "My KuroCoin & Monetization",
    "Notifications & Digest": "Kennisgewings & Digest",
    "Video Playback": "Video Terugspeel",
    "Search & Personalization": "Soek & Personalization",
    "Creator Studio": "Skepper Ateljee",
  },
  seedUsers: {
    adminBio: "Amptelik KuroTube Platform administrateur. Overseeing gemeenskap safety en stability.",
    creatorBio: "Amptelik KuroTube Skepper kanaal. Releasing gehalte inhoud elke Saturday!",
    modBio: "KuroTube gemeenskap moderator.",
    viewerBio: "Hardcore anime fan & loyal KuroTube viewer.",
  },
  demoSeed: {
    deletingProgress: "Removing demo documents in {collection}...",
    deletingMediaProgress: "Cleaning op media files in Berging /demo/...",
    deletingDone: "Done! Removed {deletedDocs} documents en {deletedFiles} /demo/ files.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Summary & Outro",
    danmakuSmooth: "Native {quality} • {fps} FPS stream is silky smooth!",
    danmakuSync: "Oudio en visuals is perfectly synced!",
    pinnedComment: "Amptelik open-licensed {quality} ({fps} FPS) stream — plays smoothly regs weg!",
    demoGenerationAborted: "Demo data generation was canceled.",
    preparingUsers: "Berei voor demo viewer rekening {index}/{total}: {name}",
    preparingChannels: "Berei voor demo kanaal {index}/{total}: {name}",
    preparingVideos: "Berei voor video {index}/{total}: {title}...",
    preparingShorts: "Berei voor Kort {index}/{total}: {title}...",
    preparingBanners: "Berei voor uitgestalte banners & demo speellys...",
    fillDone: "Done! {videos} 16:9 open-source videos & {shorts} Kort video's is ready na kyk.",
    playlistTitle: "Copyright-Gratis Video Collection: 4K 60fps, 240fps & Animasie",
    playlistDesc: "Curated speellys van open-source Blender 4K films, 240 FPS motion benchmarks, CC-Deur MVs, en nature explorations.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-Deur Open Fliek",
      b1Subtitle: "Kyk Blender Grondslag 3D animasie in Ultra HD 4K 60 FPS of data-stoor 360p.",
      b2Title: "Musiek Zone: Hyperbubble Synth MV & CC-Deur Performances",
      b2Subtitle: "Geniet amptelik Creative Commons analog synthesizer musiek videos met crisp oudio.",
      b3Title: "240 FPS Motion Lab & 4K World Scenery",
      b3Subtitle: "Benchmark die speler met native 240 FPS streams, 4K 50 FPS fractals, en Volle HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Welkom na KuroTube: {title}",
    opening: "Opening sequence featuring crisp visual framing en balanced oudio.",
    mainScene: "Presenting die main scene synchronized accurately met terugspeel.",
    motionClarity: "Kennisgewing die motion clarity, kleur grading, en smooth scene transitions.",
    adaptivePlayback: "Adaptive terugspeel keeps onderskrifte tightly aligned met elke tydstempel.",
    switchTracks: "Skakelaar tussen Demo snellers of AI translations anytime van die onderskrif kieslys.",
    closing: "Approaching die closing segment en summary highlights.",
    thanks: "Dankie jy vir kyk {title} op KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "'n cyberpunk oseaan explorer's expedition deur sunken tower ruins na recover lost fragments van world memory.",
    serSakuraSynopsis: "'n musical anime reeks oor 'n electronic synth producer duo blending traditional melodies met modern beats.",
    ssnAzure1Synopsis: "Die beginning van die descent in die eerste abyssal zone.",
    ssnAzure2Synopsis: "Confrontation by die tower core by 8,000 meters depth.",
    epAz101Title: "Gate van die Blou Oseaan",
    epAz101Synopsis: "Kuro ontsluit die eerste oseaan tower en discovers 'n mysterious vocal signal.",
    epAz102Title: "Echoes in die Glass Corridor",
    epAz102Synopsis: "Eerste encounter met die guardian van die underwater corridor.",
    epAz201Title: "Awakening van die Neon Reactor",
    epAz201Synopsis: "Entering die tweede seisoen met 'n nuwe navigasie stelsel en twin challenges.",
    epSk101Title: "Eerste Note in Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance by dusk.",
    relAzEp3Title: "Symphony van die Deep Current",
    relSkEp2Title: "Spring Nag Resonance",
    relAzEp4Title: "Lig by die Trench's End",
    reqJaNote: "Volle Japanese onderskrifte needed met opening dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing vir episode 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Kies die dive route vir die volgende scene:",
    ievChoiceCorridor: "Voer in Glass Corridor (0:14)",
    ievChoiceReactor: "Dive in Neon Reactor (0:02)",
    ievQuizTitle: "Oseaan Lore Quiz",
    ievQuizPrompt: "What is die main energy source binne Deep Azure Tower?",
    ievQuizExplanation: "Die Blou Resonance Core maintains deep-sea pressure stability.",
    ievQuizChoiceA: "Blou Resonance Core",
    ievQuizChoiceB: "Red Volcanic Crystal",
    ievQuizChoiceC: "South Cloud Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Agter die scenes van Episode 02 \"Starlight Journey\": sunset sky coloring en neon glow lighting het nou entered final compositing. Dankie jy alle vir jou patience!",
      createdAt: "2h gelede",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Die lighting gradients look so alive! Cannot wag vir die release.",
          time: "1h gelede",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Sal daar wees 'n agter-die-scenes breakdown van die compositing team too?",
          time: "42m gelede",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Hulp us pick die end-van-month special op KuroTube! Die winning option sal gaan straight in production met die ateljee team volgende week.",
      createdAt: "1d gelede",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Regstreeks Q&A Met die Animasie Team", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Voted vir Acoustic Remix MV! Het had die oorspronklik op herhaal.",
          time: "18h gelede",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Die agtergrond score en opening tema archive vir \"Neo Tokyo Dream\" is nou beskikbaar in master oudio gehalte directly binne die kanaal speellyste.",
      createdAt: "4d gelede",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Die bass mastering en ambient pads klank crystal maak skoon op headphones.",
          time: "3d gelede",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 volgers saam met die gemeenskap! Elke opmerking, piece van terugvoer, en wys van ondersteuning fuels our commitment na independent animasie gehalte.",
      createdAt: "1w gelede",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Congrats op die milestone! Keep creating vir die animasie gemeenskap.",
          time: "5d gelede",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "We is berei voor nuwe multi-taal onderskrif ondersteuning vir our classic episode archive. Los enige taal requests of glossary fixes jy wil added onder.",
      createdAt: "2w gelede",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesian en Japanese onderskrifte sou wees super helpful vir studying!",
          time: "1w gelede",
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
      "Mag",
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
      "Kuro het lief jy! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Dankie jy vir petting my! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Happy! (≧▽≦)♡",
      sad: "Sad... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Volle van love! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Geen Effect", "KuroHUD", "Sakura Raam", "Ateljee Vignette"],
  },
  videos: afVideos,
  legal: afLegal,
  zones: afZones,
  settingsSchema: afSettingsSchema,
  helpTopics: afHelpTopics,
  catalogs: afCatalogs,
  services: afServices,
  analytics: afAnalytics,
  ui: afUi,
} as const;

export const afDynamic: Record<string, string> = {
  welcomeUser: "Welkom, {username}",
  videosAvailable: "{count} videos beskikbaar",
  downloadedFile: "Downloaded {fileName}",
  externalLinkWarning: "Jy is leaving {brand} vir 'n derde-party site. Maak seker jy trust hierdie domain voor entering persoonlik inligting of passwords.",
  channelNoVideosInCategory: "Geen videos gevind in \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Gekyk {yearsAgo} jaar gelede",
  memoriesWatchedYearsAgoOther: "{channelName} • Gekyk {yearsAgo} jaar gelede",
  memoriesYearsAgoGroupOne: "{yearsAgo} Jaar Gelede ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Jaar Gelede ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Jaar Gelede • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Jaar Gelede • {year}",
  memoriesItemCountOne: "{count} memory",
  memoriesItemCountOther: "{count} memories",
  wantTo: "Wil na {resolvedAction}?",
  stepOf3AccountPersonalization: "Stap {step} van 3: Rekening Personalization",
  copiedToClipboard: "{label} copied na clipboard",
  views: "{formattedViews} kyke",
  followers: "{formattedSubs} volgers",
  posts: "{channelTitle} Posts",
  postsBy: "Posts deur {channelTitle}",
  voted: "Voted: {label}",
  inviteCodeCopied: "Invite kode {inviteCode} copied!",
  approved: "{displayName} goedgekeur.",
  roleChangedTo: "Rol changed na {nextRole}.",
  feedUrlCopied: "{format} voer URL copied",
  xmlFileDownloaded: "{format} XML lêer downloaded",
  subscribeRssOrAtomFor: "Teken in RSS of Atom vir {targetTitle}",
  rssAtomFeed: "RSS & Atom Voer {targetTitle}",
  totalPublicItems: "Totaal publiek items: {totalItems}",
  xmlPreview: "XML Voorskou ({format})",
  downloadXml: "Laai af .{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Import: +{subscribedCount} followed, {duplicateCount} duplicate, {failedCount} het misluk",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation aktief • Max {value1} outlines per import",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} extra outlines exceeded die {maxLimit} limiet en were skipped.",
  confirmImportChannels: "Bevestig Import ({readyCount} Kanale)",
  importResultSucceededDuplicateFailed: "Import Result: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} het misluk",
  retryFailedItems: "Probeer weer {retryableFailedItemsCount} Het misluk Items",
  guides: "{helpTopicsCount} Guides",
  searchFromHelpGuidesEG: "Soek van {helpTopicsCount} hulp guides (e.g. 4K, onderskrif, rekening, laai af)...",
  tryChangingYourSearchKeywordOr: "Probeer changing jou soek sleutelwoord of kies nog 'n kategorie van die {helpTopicsCount} beskikbaar topics.",
  showAll: "Wys Alle ({helpTopicsCount})",
  steps: "{stepsCount} steps",
  loadMoreRemaining: "Laai Meer ({visibleCount} oorblywend)",
  kidsProfileCreated: "Kids profiel \"{kidsName}\" created!",
  uploading: "Laai op {bannerProgress}%",
  links: "{linksCount} links",
  swappedWith: "Swapped \"{keyName}\" met \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut updated na \"{keyName}\"",
  lowContrast1451: "Low kontras ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Sekuriteit Score: {score}/100",
  activeSessions: "Aktief Sessies ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Jy kan change jou bynaam weer in {cooldownDaysLeft} day(s).",
  cooldownNoteD: "Cooldown note: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Stoor datum van birth soos \"{value1}\"?",
  avgMinDaily: "Avg {avgMinutes} min daagliks",
  everyMin: "Elke {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Kry alle jou kennisgewings soos 'n daagliks digest by {value1}. Tik na pas aan delivery tyd.",
  silenceNotificationsDuringTapToCustomize: "Silence kennisgewings tydens {value1} – {value2}. Tik na pas aan tyd.",
  currentBrowserPermission: "Current Browser Toestemming: {notifPerm}",
  browserNotificationPermission: "Browser kennisgewing toestemming: {res}",
  cleared: "Cleared {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Hierdie clears temporary thumbnails, soek kas, en runtime caches (~{value1}). Jou gestoor vanlyn af aflaaie en rekening meld aan stay intact.",
  effectiveCapP: "Effective cap: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Verwyder {count} downloaded video(s) ({value2}) van hierdie toestel? Online bookmarks en speellyste stay intact.",
  feedbackReceivedRefThankYouFor: "Terugvoer received (Ref: {feedbackSubmittedRef}). Dankie jy vir helping improve KuroTube!",
  updated: "Updated {name}",
  muted: "{authorName} muted.",
  blocked: "{authorName} geblokkeer.",
  postIn: "Plasing in {circleName}",
  imageAttachments9: "Beeld Attachments ({totalImages}/9)",
  pollOptions5: "Poll Opsies ({pollOptionsCount}/5)",
  option: "Option {value1}",
  attachScene: "Heg aan scene {value1}",
  scene: "Scene {value1}",
  startAt: "Begin by {formattedTs}",
  experimentStatusUpdated: "Experiment status updated ({action}).",
  passedWithNoCriticalIssuesWarning: "Passed met geen kritiek issues ({warning} warning(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/resolution/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limiet",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" goedgekeur & added soos 'n amptelik sneller! (+50 EXP vir {contributorName})",
  xRayCardApprovedPublished: "X-Ray Kaart \"{title}\" goedgekeur & published.",
  editDetails: "Redigeer besonderhede {title}",
  play: "Speel {title}",
  searchLanguagesEnglishIndonesian: "Soek {WORLD_LANGUAGESCount}+ tale (English, Indonesian, 日本語, العربية...)",
  close: "Sluit {title}",
  videos: "{value1} videos",
  originalVideoLanguageLanguages: "Oorspronklik Video Taal ({WORLD_LANGUAGESCount}+ Tale)",
  lyrics: "Lyrics ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Weergawe",
  supports1UpToGlobalLanguages: "Supports >1 op na {WORLD_LANGUAGESCount}+ global tale",
  lyrics_2: "Lyrics ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ tale",
  captionValidationCuesMaxChSec: "Onderskrif Validation: {cuesCount} cues • Max {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "Of outo-generate AI Onderskrifte in enige van {WORLD_LANGUAGESCount}+ tale:",
  generateAiSubtitles: "Generate AI Onderskrifte ({value1})",
  lines: "{linesCount} lines",
  previewS: "Voorskou @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Tip: Laai op repeatedly na voeg by op na {WORLD_LANGUAGESCount}+ tale, of kies veelvoudig files by eenkeer (suffixes soos ",
  tipAddVideoVersionsInUp: "Tip: Voeg by video versions in op na {WORLD_LANGUAGESCount}+ tale of laai op veelvoudig files by eenkeer.",
  attachedTracks: "Attached Snellers ({tracksCount})",
  deleteTrack: "Vee uit sneller {label}",
  uploadThumbnailsForUpToViewer: "Laai op thumbnails vir op na {WORLD_LANGUAGESCount}+ viewer tale (Optional)",
  uploadYourOwnCustomThumbnailImages: "Laai op jou eie pasgemaak kleinkiekie beelde per taal (up na {WORLD_LANGUAGESCount}+ global tale). Thumbnails in die voer & speler outomaties match die viewer's toep of toestel taal.",
  addLanguageThumbnailAttached: "Voeg by Taal Kleinkiekie ({entriesCount} attached)",
  replaceThumbnailImage: "Vervang Kleinkiekie Beeld ({selectedLang})",
  thumbnailTranslations: "Kleinkiekie Translations ({entriesCount})",
  replaceImage: "Vervang {langCode} beeld",
  deleteThumbnailTranslation: "Vee uit kleinkiekie vertaling {langCode}",
  noActiveWebhookIsSubscribedTo: "Geen aktief webhook is subscribed na {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) delivered.",
  uploading_2: "Laai op {value1}%...",
  isLiveNow: "{hostName} is regstreeks nou!",
  visibilityUpdatedForVideos: "Sigbaarheid updated vir {selectedIdsCount} videos",
  zoneUpdatedForVideos: "Zone updated vir {selectedIdsCount} videos",
  videosDeleted: "{selectedIdsCount} videos deleted",
  select: "Kies {title}",
  deleteText: "Vee uit {title}",
  commentsOnYourVideos: "Opmerkings op Jou Videos ({commentsCount})",
  danmakuOnYourVideos: "Danmaku op Jou Videos ({danmakuListCount})",
  yourPlaylists: "Jou Speellyste ({playlistsCount})",
  deletePlaylist: "Vee uit speellys {title}",
  communityPosts: "Gemeenskap Posts ({postsCount})",
  seriesCreated: "Reeks \"{title}\" created!",
  seasonAdded: "Seisoen {nextNum} added!",
  seasonTitle: "Seisoen {value1} titel",
  remixFrom: "Remix van {value1}{title}{value3}",
  audioSpeedX: "Oudio: {selectedAudioTitle} ({artist}) • Spoed {speedMultiplier}x",
  remixOf: "Remix van {title}",
  shortsDurationSeconds15To180: "Kort video's duur {durationLimitSec} sekondes (15 na 180 sekondes)",
  uploadIsReadyToEditDetails: "Laai op \"{title}\" is ready na redigeer besonderhede",
  uploadSPausedTapResumeTo: "{interruptedCount} upload(s) paused. Tik Resume na gaan voort gestoor chunks.",
  languageThumbnailReadyToSave: "Taal kleinkiekie ({langCode}) ready na stoor",
  languageThumbnailsReadyToSave: "{addedCount} taal thumbnails ready na stoor",
  thumbnailTranslationRemoved: "Kleinkiekie vertaling ({langCode}) removed",
  playlistCreated: "Speellys \"{title}\" created",
  trackAdded: "{type} sneller \"{label}\" added",
  lyricsTrackSaved: "Lyrics sneller \"{label}\" gestoor!",
  audioDescription: "Oudio Beskrywing {langDisplay}",
  signLanguage: "Teken Taal {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} multi-taal {type} snellers added",
  aiSubtitlesGenerated: "AI onderskrifte ({label}) generated",
  more: "{value1} (+{value2} meer)",
  tags: "Merkers ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored deur {paidPromotionBrand}",
  multiLanguage: "Multi-taal ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} onderskrifte ({value2})",
  tracks: "{audioTracksListCount} snellers ({value2})",
  videos_2: "{videoTracksListCount} videos ({value2})",
  languages_2: "{localizedLangCodesCount} tale ({value2})",
  chapters: "{chaptersCount} chapters • {title}",
  cardsEndScreens: "{videoCardsCount} cards • {endScreensCount} end screens",
  criticalIssuesBlockingPublish: "{criticalCount} kritiek issues blocking publiseer",
  warnings: "{warningCount} warnings {value2}",
  cardPublishedToXRay: "Kaart \"{title}\" published na X-Ray!",
  endSecondsMaxS: "End (seconds, max {value1}s)",
  activeChapters: "Aktief Chapters ({mergedChaptersCount})",
  communitySuggestions: "Gemeenskap Suggestions ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Speellys \"{title}\" created & video gestoor!",
  scanWithAPhoneCameraTo: "Scan met 'n phone kamera na open die video directly{value1}.",
  sendReaction: "Stuur {label} reaction",
  capacityParticipantsMinToTalk: "Kapasiteit {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} na talk)",
  microphone: "Mikrofoon {value1}",
  waitingForOtherParticipantsToJoin: "Wag vir ander participants na join (min {VOICE_ROOM_MIN_PEERS} participants vir aktief call).",
  doneDemoVideosShortsCreated: "Done! {createdVideos} demo videos & {createdShorts} Kort video's created.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} files deleted.",
  feedbackStatusUpdatedTo: "Terugvoer status updated na \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" published!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo videos detected. Druk ",
  filterShopItems: "Filter {gShopItemsCount} winkel items...",
  unfollowed: "Unfollowed {channelTitleText}",
  following: "Volg {channelTitleText}",
  playing: "Playing: {title}",
  playingShort: "Playing Kort: {title}",
  videoDownloadedPToOfflineLibrary: "Video downloaded ({effectivePx}p) na Vanlyn af biblioteek!",
  membersOwner: "{membersCount} members • #{topicTag} • Eienaar: {ownerName}",
  shareAPostIn: "Deel 'n plasing in {name}...",
  writeAMessageSlowModeS: "Write 'n boodskap (slow modus {slowModeSec}s)...",
  roomCreated: "Room #{name} created!",
  circleCreated: "Circle \"{name}\" created!",
  membersPosts: "{membersCount} members • {postsCount} posts • #{topicTag}",
  likeClip: "Soos knipsel {title}",
  shareClip: "Deel knipsel {title}",
  deleteClip: "Vee uit knipsel {title}",
  removedFromOfflineStorage: "\"{title}\" removed van vanlyn af berging",
  playingAllOfflineVideosVideos: "Playing alle vanlyn af videos ({filteredVideosCount} videos)",
  offlineSuggestionsMatchingYourQualityPreference: "Vanlyn af suggestions matching jou gehalte preference ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Alle {videosCount} vanlyn af videos ({totalUsedFormatted}) sal wees removed van plaaslik berging op hierdie toestel.",
  noTopicsMatchedTryAnotherKeyword: "Geen topics matched \"{searchQuery}\". Probeer nog 'n sleutelwoord, blaai alle guides, of gebruik die kontak vorm onder.",
  browseAllTopics: "Blaai Alle Topics ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Blaai Alle {helpTopicsCount} KuroTube Hulp Guides",
  exploreFullscreenDirectoryWithCategoryFilters: "Verken volskerm directory met {helpCategoriesCount} kategorie filters en instant soek",
  reportSavedRefThankYou: "Rapporteer gestoor (Ref: {submittedTicketRef}). Dankie jy!",
  guideSteps: "{stepsCount} guide steps",
  stap: "Stap {step}: {title}",
  relatedTopicsIn: "Related Topics in {value1}",
  noNonDemoActivityHistoryYet: "Geen non-demo aktiwiteit geskiedenis nog in {year}. Kyk oorspronklik uploaded videos, skep knipsels, of stoor notas na outomaties fill jou KuroWrapped.",
  versionUpdated: "Weergawe {value1} · Updated {value2}",
  memoriesFromPastYearS: "{totalItems} memories van {groupsCount} verlede year(s)",
  noMemoriesForYet: "Geen memories vir {monthDayLabel} nog",
  noMemoriesInThisCategoryFor: "Geen memories in hierdie kategorie vir {monthDayLabel}.",
  memoryCardPreview: "Memory Kaart Voorskou {year}",
  blocked_2: "{name} geblokkeer.",
  notificationsFromMuted: "Kennisgewings van \"{author}\" muted",
  channelRuleForUpdated: "Kanaal rule vir {author} updated.",
  noNotificationsFoundFor: "Geen kennisgewings gevind vir \"{searchKeyword}\".",
  muteNotifications: "Demp {author} kennisgewings",
  hiddafVideos: "Hidden Videos ({vaultVideoIdsCount})",
  hiddenPlaylists: "Hidden Speellyste ({vaultPlaylistIdsCount})",
  backTo: "Terug na {backLabel}",
  duetFrom: "Duet van {originalChannelName}",
  comments: "Opmerkings ({commentsCount})",
  maximumSourceResolution: "Maksimum source resolusie ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Kies video vir {label}",
  pause: "Pause {label}",
  unmute: "Ontdemp {label}",
  speed: "Spoed {label}",
  mascotAnimation: "Maskot Animasie {value1}",
  expressionSelected: "Expression selected: {expr}",
  postsDiscussingThisTopic: "{postsCount} posts discussing hierdie topic",
  noPostsYetFor: "Geen posts nog vir #{cleanTag}",
  beTheFirstToStartA: "Wees die eerste na begin 'n discussion met #{cleanTag}.",
  limitM: "Limiet {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Daagliks limiet van {dailyLimitMinutes} minutes reached vandag. Consider taking 'n kort break.",
  gentleReminderAfterExceedingDailyDuration: "Gentle reminder na exceeding daagliks duur ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "KuroBreak Reminder ({breakIntervalMinutes} min)",
  switchedTo: "Switched na @{username} ({role})",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "Vee uit document {path}?",
  collectionIsEmpty: "Collection \"{activeCollection}\" is leeg.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Ongeldig tydstempel op line \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} lines exceed die reading spoed threshold van {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).",
  aRequestForThisVideoAlready: "'n {type} versoek ({cleanLang}) vir hierdie video reeds exists op die board.",
  thisRequestIsCurrentlyBeingWorked: "Hierdie versoek is tans being worked op deur {value1}.",
  requestTimedOutAfterMs: "Versoek timed out na {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt limiet ({maxAttempts}/{maxAttempts2}) reached — delivery moved na Dead Letter status.",
  requiresAtLeastLevelToUnlock: "Requires by least Vlak {minLevel} na ontsluit hierdie item.",
  accountTemporarilyLockedDueToToo: "Rekening tydelik locked due na too baie het misluk attempts. Asseblief probeer weer in {remainingMinutes} minutes.",
  tooManyFailedAttemptsAccountLocked: "Too baie het misluk attempts. Rekening locked vir {LOCKOUT_MINUTES} minutes.",
  incorrectPasswordRemainingAttempts: "Verkeerd wagwoord. Oorblywend attempts: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Gebruikersnaam @{username} is reeds taken. Asseblief kies nog 'n gebruikersnaam.",
  emailIsAlreadyRegisteredPleaseSign: "E-pos {email} is reeds registered. Asseblief teken in of gebruik nog 'n e-pos.",
  usernameIsAlreadyTaken: "Gebruikersnaam @{cleanUsername} is reeds taken.",
  securityPolicyAccessDeniedOn: "[Security Beleid] Toegang geweier op {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Document grootte ({value1} KB) exceeds die {maxDocumentSizeKb} KB limiet",
  roleDoesNotHavePermissionFor: "Rol '{currentRole}' does nie het toestemming vir action '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP verifikasie tydelik locked ({mins} min). Gebruik 'n Passkey of Herstel Kode.",
  kurotubeReleaseScheduleForEpisode: "KuroTube release skedule vir {seriesTitle} Episode {episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s plasing",
  officialCommunityForFans: "Amptelik gemeenskap vir {cleanName} fans.",
  youAreMutedInThisCircle: "Jy is muted in hierdie Circle ({mins} min oorblywend).",
  messageContainsABlockedWordIn: "Boodskap contains 'n geblokkeer word in hierdie Circle ({value1}).",
  slowModeEnabledSWaitS: "Slow modus enabled ({slowModeSec}s). Wag {waitSec}s meer.",
  yourAppealWasApproved: "Jou appeal was goedgekeur ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Jou rekening is tans suspended ({value1}). Dien in 'n appeal in die Appeals oortjie.",
  pleaseSelectAValidFile: "Asseblief kies 'n geldig {value1} lêer.",
  invalidTimezone: "Ongeldig timezone: {timezone}",
  uploadedBy: "{cleanTitle} — Uploaded deur {title}.",
  commentExceedsTheLevelCharacterLimit: "Opmerking exceeds die Vlak {realLevel} character limiet ({cleanCount}/{maxChars} chars). Verhoog jou EXP Vlak vir longer opmerkings.",
  multiPartSeriesParts: "Multi-Part Reeks ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "End tyd ({value1}s) exceeds video duur ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Tyd range overlaps met {overlappingCount} ander card(s) ({value2}).",
  viewAllDetails: "Aansig alle {totalCount} besonderhede",
  playingAllVideos: "Playing alle ({displayedVideosCount} videos)",
  videoDownloadedPToOfflineCollection: "Video downloaded ({effectivePx}p) na Vanlyn af collection!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} hrs",
  mAgo: "{mins}m gelede",
  hAgo: "{hrs}h gelede",
  dAgo: "{days}d gelede",
  wAgo: "{weeks}w gelede",
  moAgo: "{months}mo gelede",
  helloEveryoneWelcomeToTheOfficial: "Hallo everyone! Welkom na die amptelik {channelTitle} gemeenskap spasie. Deel jou episode ideas of gunsteling topics hier!",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Unlocked",
  all: "Alle ({achievementsCount})",
  unlocked_2: "Unlocked ({unlockedCount})",
  unlockedOn: "Unlocked op {unlockedDateText}",
  pinToProfileShowcase3: "Speld na Profiel Vertoning ({showcasedIdsCount}/3)",
  day: "Dag {day}",
  d: "D{day}",
  claimDayReward: "Claim Dag {activeDayNumber} Reward",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Voorskou kleur {hex}",
  missions: "{filteredMissionsCount} Missies",
  switchedTo_2: "Switched na {displayName}!",
  switchedToProfile: "Switched na profiel: {value1}",
  profilesInThisAccount: "Profiles in Hierdie Rekening ({displayName})",
  kuroRecommends: "Kuro beveel aan: \"{title}\"!",
  kuroMood: "KuroMood: {next}",
  activeWatchSessionM: "Aktief kyk sessie: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Vlak {level} EXP",
  enterPinForToUnlock: "Voer in Speld vir {displayName} na ontsluit",
  sLoopReadyToSave: "{durationSec}s lus ({extension}) ready na stoor!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Opname Lus... {value1}%",
  recordSLoop: "Record {loopDuration}s Lus",
  save: "Stoor {extension}",
  sClipIsReadyToShare: "{spanSec}s knipsel ({value2} - {value3}) is ready na deel!",
  imageAttached: "{extBadge} Beeld Attached",
  revealAll: "Onthul Alle ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Geskeduleerde Tyd Capsules ({timeCapsulesCount})",
  totalReplies: "Totaal {totalReplyCount} Antwoorde",
  contributionSubmittedForCreatorReview: "{trackType} contribution ({language}) submitted vir skepper resensie!",
  votedFor: "Voted vir \"{title}\"",
  playReel: "Speel Reel ({playableClipsCount})",
  clipByLikes: "Knipsel deur {creatorName} • {value2} hou van",
  step_2: "Stap {value1}",
  switchedToInstrumentalTrack: "Switched na instrumental sneller: {label}",
  totalEpisodes: "Totaal {episodesCount} episodes",
  bookmarkLabelAt: "Boekmerk etiket by {value1}",
  selectColor: "Kies kleur {hex}",
  writeMarkdownNoteAtBoldCode: "Write Markdown note by {value1}... (**bold**, `code`, - list)",
  qrCodeFor: "QR Kode vir {title}",
  by: "deur {creatorName}",
  showingInfoAt: "Showing info by {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} info cards oor hierdie video",
  all_2: "Alle ({publishedCardsCount})",
  kFollowers: "{value1}K volgers",
  resume: "Resume {resumeLabel}",
  watched: "{progressPct}% gekyk",
  importCompletePlaylistsChannels: "Import voltooi: +{importedPlaylists} speellyste, +{res} kanale",
  playlistCreated_2: "Speellys \"{clean}\" created!",
  releases: "{dayItemsCount} Releases • {value2}",
  noScheduledEpisodesFor: "Geen geskeduleerde episodes vir {value1}.",
  frameOwnedBonusCoins: " (Frame owned: +{value1} bonus Munte)",
  dayCheckInCoinsExp: "Dag {streakDays} Kontroleer-In! +{rewardCoins} Munte, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Mission claimed! +{rewardCoins} Munte & +{rewardExp} EXP",
  showcaseUpdated3: "Vertoning updated ({nextCount}/3)",
  searchResults: "Soek resultate: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} resultate gevind (across titel, beskrywing, merkers, en kanaal naam)",
  rated10: "Rated {score}/10!",
  watchEp: "Kyk Ep {episodeNumber}",
  yourCurrentRating10: "Jou current rating: {score}/10",
  purchasedWithVirtualCoins: "Purchased \"{name}\" met Virtueel Munte!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Collection: {size} / {all} items",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Armed",
  activeX: "Aktief x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Koop Meer ({consumableQty}x)",
  loadMoreRemaining_2: "Laai Meer ({displayedItemsCount} oorblywend)",
  sentStickerX: "Sent \"{selectedLabel}\" plakker ({value2}x)",
  ownedX: "Owned: {itemQty}x",
  active: "Aktief ({badgeTag})",
  useX: "Gebruik ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've gekyk {value1} minutes van Kort video's vandag (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobile data aktief · Capped by {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M kyke",
  kViews: "{val}K kyke",
  views_2: "{n} kyke",
  following_2: "Volg {title}!",
  unfollowed_2: "Unfollowed {title}",
  manage: "Bestuur {title}",
  dailyLimitOfMinReachedMin: "Daagliks limiet van {dailyLimitMinutes} min reached ({todayMinutes} min vandag). Consider taking 'n kort break.",
  playbackPreferencesRememberedFor: "Terugspeel voorkeure remembered vir {channelName}",
  remotePlaybackReadyTapBelowTo: "Remote Terugspeel ready ({value1}). Tik onder na pick 'n target skerm.",
  savedOffline: "Gestoor vanlyn af ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku hidden • Wys",
  fastReadCps: "Fast lees • {cueCps} cps",
  skipped: "Skipped {label}",
  resumedFrom: "Resumed van {value1}",
  sleepTimerSetForMin: "Sleep timer stel vir {val} min",
  kuroAudioFxProfileSavedWeb: "KuroAudioFX: {preset} (profile gestoor; Web Oudio EQ aktief op plaaslik streams)",
  kuroAudioFx: "KuroAudioFX: {preset}",
  subtitles_2: "Onderskrifte: {value1}",
  aiSubtitles: "AI Onderskrifte: {code}",
  pathMap: "Path Map ({stepsCount})",
  sendDanmuAt: "Stuur danmu by {value1}...",
  blocked_3: "{authorName} geblokkeer",
  muted_2: "{authorName} muted",
  clippedByFromOriginalVideo: "clipped deur {creatorName} van oorspronklik video",
  following_3: "Volg {title}",
  streamingOverCellularPEnableData: "Stroom oor cellular ({maxResolutionPx}p). Aktiveer Data Stoor in Instellings na conserve mobile data.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} messages held vir moderator resensie (S10-01).",
  by_2: "deur {contributorName}",
  reportTrack: "Rapporteer sneller {label}",
  allZones: "Alle Zones ({ZONESCount})",
  topZone: "Bo {nameEn} Zone",
  zone: "{nameEn} Zone",
  seriesInZone: "Reeks in {nameEn} Zone",
  circlesInZone: "Circles in {nameEn} Zone",
  twoStepVerificationPassedWelcomeBack: "Two-stap verifikasie passed. Welkom terug, {displayName}!",
  signedInWithGoogleAs: "Signed in met Google soos {displayName}!",
  welcomeBackToKurotube: "Welkom terug na KuroTube, {displayName}!",
  clipYouMadeFrom: "Knipsel jy made van {videoTitle}",
  favoriteClipFrom: "Gunsteling knipsel van {videoTitle}",
  badgeExp: "Badge +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Totaal {itemsCount} memories gestoor op KuroTube",
  invalidIanaTimeZoneValidExample: "Ongeldig IANA tyd zone: \"{nextTz}\". Geldig example: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} van {author}",
  noNewUpdatesForDigest: "Geen nuwe opdaterings vir {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} opdaterings van {size} kanale ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} opdaterings",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m gelede",
  hAgo_2: "{diffHour}h gelede",
  dAgo_2: "{diffDay}d gelede",
  wAgo_2: "{diffWeek}w gelede",
  moAgo_2: "{diffMonth}mo gelede",
  yAgo: "{diffYear}y gelede",
  minsHrs: "{totalMinutes} mins ({totalHours} hrs)",
  daysVideos: "{activeDays} dae • {videosCount} videos",
  clipsNotes: "{clipsCreatedCount} knipsels • {notesSavedCount} notas",
  views_3: "{views} kyke",
  mSubscribers: "{val}M subscribers",
  kSubscribers: "{val}K subscribers",
  subscribers: "{count} subscribers",
  formatNotSupportedMedia: "Format \"{name}\" is nie ondersteun. Gebruik MP4, WebM, MOV, MKV, of M4V.",
  fileZeroBytesMedia: "Lêer \"{name}\" is 0 bytes of corrupted.",
  fileSizeExceedsLimitMedia: "Grootte van \"{name}\" ({size}) exceeds die {maxSize} laai op limiet.",
  fileAlreadyInQueueMedia: "Lêer \"{name}\" met die selfde grootte is reeds in die queue.",
  etaSecondsLeft: "{secs}s links",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" reeds exists — notas & context updated!",
  studyVocabSaved: "\"{word}\" gestoor na Vocabulary & Flashcards!",
};

export const afPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Zone Categories",
    adminDashboard: "Admin Paneelbord",
    adminPanel: "Admin Paneel",
    adminPanelUpload: "Admin Paneel & Laai op",
    allCircles: "Alle Circles →",
    allSeries: "Alle Reeks →",
    allZones: "Alle Zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat geverifieer & respects privaatheid opt-out instellings.",
    backFromSearch: "Terug van soek",
    bedtimeMode: "Bedtime Modus",
    bottomNavigationError: "Onder Navigasie Fout",
    channelProfile: "Kanaal & Profiel",
    closeIncognitoInfo: "Sluit incognito info",
    creatorStudio: "Skepper Ateljee",
    creatorsLikes: "Creators (Likes)",
    creatorsViews: "Creators (Views)",
    demoSeederModerationBanners: "Demo Seeder, Moderation & Banners",
    drawerMenuError: "Laai Kieslys Fout",
    exitIncognitoMode: "Verlaat Incognito Modus",
    exitedIncognitoMode: "Exited Incognito Modus",
    explore: "Verken",
    explore12CuratedContentCategoriesTop: "Verken 12 curated inhoud categories & bo leaderboards.",
    failedToLoadPage: "Het misluk na Laai Bladsy",
    gamificationOverlayError: "Gamification Overlay Fout",
    guest: "Gas",
    guestMode: "Gas Modus",
    headerError: "Kop Fout",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Modus Aktief",
    incognitoModeStatus: "Incognito Modus Status",
    introSplashError: "Intro Splash Fout",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musiek & Creative Video",
    kurotubeHome: "KuroTube Tuis",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Plaaslik data & e-pos inspector",
    mainNavigation: "Main Navigasie",
    manageVideosBranding: "Bestuur videos & branding",
    memories: "Memories",
    messages: "Messages",
    miniplayerError: "Miniplayer Fout",
    monthly: "Maandeliks",
    mostCommented: "Meeste Commented",
    multiAccountKidsProfile: "Multi-rekening & Kids Profiel",
    myNotes: "My Notas",
    navigationDrawer: "Navigasie Laai",
    noVerifiedLeaderboardEntriesForThis: "Geen geverifieer leaderboard entries vir hierdie filter nog.",
    noVideosAvailableToRankIn: "Geen videos beskikbaar na rank in hierdie kategorie nog.",
    noVideosFoundInThisSub: "Geen videos gevind in hierdie sub-kategorie nog.",
    openMessages: "Open Messages",
    openNavigationDrawer: "Open Navigasie Laai",
    openNotifications: "Open Kennisgewings",
    openZone: "Open Zone",
    privacySettings: "Privaatheid Instellings",
    profile: "Profiel",
    rankings: "Rankings",
    releaseSchedule: "Release Skedule",
    removeHistory: "Verwyder geskiedenis",
    searchHistory: "Soek Geskiedenis",
    searchSuggestions: "Soek Suggestions",
    skipToMainContent: "Skip na main inhoud",
    subCategories: "sub-categories",
    switchText: "Skakelaar",
    system: "Stelsel",
    timeManagement: "Tyd Bestuur",
    topVideos: "Bo Videos",
    topZoneSeries: "Bo Zone Reeks",
    trackContributions: "Sneller Contributions",
    trackTopScoringVideosAcrossAll: "Sneller bo scoring videos oor alle 12 zones",
    trendingSearches: "Trending Searches",
    uploadAiSubtitlesAnalytics: "Laai op, AI onderskrifte & ontleding",
    userProfileMenu: "Gebruiker Profiel Kieslys",
    videosFound: "videos gevind",
    viewHub: "Aansig Hub",
    viewWeeklyTopRankings: "Aansig Weekliks Bo Rankings",
    viewersExp: "Kykers (EXP)",
    youHaveSignedOutOfYour: "Jy het signed out van jou rekening.",
    yourCollection: "Jou Collection",
    zonesRankings: "Zones & Rankings",
  },
  settings: {
    current: "(Current)",
    msg_2faSessionsPin: "2FA, sessies, Speld",
    msg_48DigitPin: "4–8 digit Speld",
    msg_5BandCustomEqualizerDb: "5-Band Pasgemaak Equalizer (dB)",
    msg_6DigitCode: "6-digit kode",
    msg_7Days: "7 Dae",
    msg_7DayWatchActivity: "7-Dag Kyk Aktiwiteit",
    aboutAiDubbing: "Oor AI Dubbing",
    aboutAiTranslation: "Oor AI Vertaling",
    aboutKurotube: "Oor KuroTube",
    accentColor: "Accent Kleur",
    accessibility: "Toeganklikheid",
    accessibilityPlayer: "Toeganklikheid speler",
    accountSubProfiles: "Rekening & Sub-Profiles",
    accountWellbeing: "Rekening & Wellbeing",
    accountDataExported: "Rekening data exported",
    accountSecurity: "Rekening Sekuriteit",
    accountSecurityNotification: "Rekening sekuriteit kennisgewing",
    accountUnblocked: "Rekening unblocked",
    activeDaysVideos: "Aktief Dae & Videos",
    activeMode: "Aktief modus:",
    activityOnMyChannel: "Aktiwiteit op my kanaal",
    activityOnMyComments: "Aktiwiteit op my opmerkings",
    add: "Voeg by",
    addAShortBio: "Voeg by 'n kort bio...",
    addBlockedKeyword: "Voeg by geblokkeer sleutelwoord...",
    addPasskey: "Voeg by Passkey",
    addToVault: "Voeg by na Vault",
    admin: "Admin",
    advancedSettings: "Gevorderd Instellings",
    advancedSettingsHdrFps: "Gevorderd Instellings (HDR & FPS)",
    after10Seconds: "Na 10 sekondes",
    after30Seconds: "Na 30 sekondes",
    after5Seconds: "Na 5 sekondes",
    afterAddingMessagesContainingBlockedWords: "Na adding, messages containing geblokkeer words sal geen longer wees aanvaar",
    afterEnablingMessagesFromNonFollowers: "Na enabling, messages van non-volgers sal wees folded in die non-volger messages folder",
    afterEnablingOnlyReceivePrivateMessages: "Na enabling, slegs receive privaat messages, danmu, en opmerkings van followed gebruikers, en geen longer receive @ mentions.",
    afterTurningOffTheAppHomepage: "Na turning off, die Toep tuisblad sal geen longer vertoon numeric reminders.",
    aiTranslation: "AI Vertaling",
    all: "Alle",
    allBlockedAccountsUnblocked: "Alle geblokkeer rekeninge unblocked",
    allNotes: "Alle Notas",
    allOfflineDownloadsDeleted: "Alle vanlyn af aflaaie deleted.",
    allResolutions: "Alle Resolutions",
    allVideosAreAlreadyInThe: "Alle videos is reeds in die Vault.",
    allowTimelineReactionsAndStickerResponses: "Allow timeline reactions en plakker responses op jou opmerkings",
    alwaysAutoPlay: "Altyd Outo-Speel",
    alwaysShowCaptionsWhenAvailable: "Altyd wys onderskrifte wanneer beskikbaar",
    alwaysTranslatePosts: "Altyd translate posts",
    alwaysZoomSoThatVideosFill: "Altyd zoem so that videos fill die skerm in volle skerm",
    animeDramaUpdateReminders: "Anime/drama opdatering reminders",
    antiHarassmentInteraction: "Anti-Harassment & Interaction",
    appSharingPreferences: "Toep & Sharing Voorkeure",
    appLanguage: "Toep Taal",
    appLockPin: "Toep Sluit Speld",
    appLockPinSaved: "Toep Sluit Speld gestoor",
    appearanceThemeStudio: "Voorkoms & Tema Ateljee",
    appliesToDoubleTapLeftRight: "Applies na dubbel-tik left/right gestures en keyboard seek arrows (5–60 sekondes).",
    applyForCertification: "Apply vir Certification",
    asc: "Asc",
    aspectRatio: "Aspect Verhouding",
    attachDiagnosticLogSummary: "Heg aan diagnostic log summary",
    attachScreenshot: "Heg aan Screenshot",
    attachedScreenshotPreview: "Attached screenshot voorskou",
    audioSoundEffects: "Oudio & Klank Effects",
    audioDescription: "Oudio Beskrywing",
    audioMode: "Oudio Modus",
    audioQuality: "Oudio gehalte",
    audioOnlyBandwidthMode: "Oudio-Slegs Bandwidth Modus",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Outo (High gehalte op Wi-Fi, normal op mobile data)",
    autoFpsWatchdogGuard: "Outo FPS Watchdog Guard",
    autoFixContrast: "Outo-fix Kontras",
    autoFullscreenOnVideoPage: "Outo-volskerm op video bladsy",
    autoFullscreenPlaybackOnVideoPage: "Outo-volskerm terugspeel op video bladsy",
    autoPlayNext: "Outo-speel Volgende",
    autoPlayOnVideoPage: "Outo-speel op video bladsy",
    autoPlaySingleColumnVideosIn: "Outo-speel enkel-column videos in dynamic/activity bladsye",
    autoPlayUnderMobileData: "Outo-Speel onder mobile data",
    autoPrepareInstallationPackagesOnWi: "Outo-Prepare Installasie Packages op Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Outomaties adjusts instellings na stoor mobile data",
    automaticallyOpensAMiniWindowWhen: "Outomaties opens 'n mini venster wanneer switching out van die toep na gaan voort playing videos/live streams",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Outomaties translates video titles, descriptions, en posts in jou chosen Toep Taal wanneer ondersteun.",
    autoplayNextVideo: "Outospeel volgende video",
    autoplaySettings: "Outospeel Instellings",
    availableStorage: "Beskikbaar berging",
    availableStorageUsed: "Beskikbaar berging gebruik",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped en updated",
    avatarRemoved: "Avatar removed",
    back: "Terug",
    backToHelpPolicy: "Terug na Hulp & Beleid",
    backToResolution: "Terug na resolusie",
    backToSettings: "Terug na instellings",
    backToSettings_2: "Terug na Instellings",
    backgroundPlay: "Agtergrond Speel",
    backgroundPlayback: "Agtergrond Terugspeel",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Modus (Dim UI & Pause Outospeel)",
    bedtimeScheduleSaved: "Bedtime skedule gestoor",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed vir 10 minutes",
    bilingualSubtitles: "Bilingual Onderskrifte",
    bio: "Bio",
    bioSaved: "Bio gestoor",
    blocked: "Geblokkeer",
    blocklist: "Blocklist",
    blueYellowFilter: "Blue/Yellow filter",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur episode spoilers & danmaku plot leaks outomaties.",
    breakTimeLimits: "Break & tyd limits",
    breakReminderInterval: "Break reminder interval",
    breakReminderUpdated: "Break reminder updated",
    buildLoyaltyPointsDuringBroadcastsTo: "Build loyalty points tydens broadcasts na climb die kanaal supporter board en wys tier badges. Disabling hierdie hides jou rank en unlocked badges.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Kas & aflaaie",
    cancel: "Kanselleer",
    canvasIsUnavailable: "Canvas is nie beskikbaar nie.",
    captionFileContentIsEmpty: "Onderskrif lêer inhoud is leeg.",
    captionFontSize: "Onderskrif Font Grootte",
    capture: "Capture",
    castExternalPlayback: "Cast & External Terugspeel",
    castToTvExternalDisplay: "Cast na TV / External Vertoon",
    category: "Kategorie",
    centerOfImage: "Middel van beeld",
    certificationRequestSubmittedForReview: "Certification versoek submitted vir resensie.",
    changePassword: "Change Wagwoord",
    channel: "Kanaal",
    channelSettings: "Kanaal instellings",
    charging: "Charging",
    chartRange: "Chart range",
    chatMessages: "Klets messages",
    checkForUpdates: "Kontroleer vir Opdaterings",
    checkingAppLockStatus: "Checking Toep Sluit status...",
    chooseDemoDubbingEmbeddedAudioTrack: "Kies Demo dubbing (embedded oudio sneller) of AI Dubbing (live translated voiceover). Dubbing selections nooit alter onderskrif instellings.",
    choosePhoto: "Kies Photo",
    clearCache: "Maak skoon Kas",
    clearStorageSpace: "Maak skoon Berging Spasie",
    clip: "Knipsel",
    clipboardAutoJump: "Clipboard Outo-Jump",
    clipsNotes: "Knipsels & Notas",
    close: "Sluit",
    closeOpenModalOrMenu: "Sluit open modal of kieslys",
    collapseUnfollowedUserMessages: "Vou toe unfollowed gebruiker messages",
    collectSteadyAccountExpBonusesWhile: "Collect steady rekening EXP bonuses terwyl tuned in na aktief KuroTube streams.",
    colorBookmarks: "Kleur Bookmarks",
    colorFilters: "Kleur Filters",
    colorTheme: "Kleur Tema",
    comment: "Opmerking",
    communityChaptersSkip: "Gemeenskap Chapters & Skip",
    communityGuidelines: "Gemeenskap Guidelines",
    compact: "Compact",
    completedKurotubeProfileNickname: "Voltooi KuroTube profiel & bynaam",
    confirm: "Bevestig",
    confirmDateOfBirth: "Bevestig Datum van Birth",
    contactEmailOptional: "Kontak E-pos (optional)",
    contacts: "Contacts",
    contentRecommendation: "Inhoud Aanbeveling",
    continueAudioWhenSwitchingTabsMinimizing: "Gaan voort oudio wanneer switching tabs/minimizing",
    continuePlayingVideoAudioWhenThe: "Gaan voort playing video oudio wanneer die skerm is locked of die toep is in die agtergrond",
    continuousCare: "Continuous Care",
    copied: "Copied",
    copyLink: "Kopieer Skakel",
    copyLinkForExternalPlayer: "Kopieer Skakel vir External Speler",
    copyVideoLink: "Kopieer Video Skakel",
    cornerCompanionBuddy: "Corner Companion Buddy",
    couldNotAccessClipboard: "Kon nie toegang clipboard.",
    couldNotCheckUpdatesRightNow: "Kon nie kontroleer opdaterings regs nou.",
    creator: "Skepper",
    creatorAssistant: "Skepper Assistant",
    cropProfileAvatar: "Crop Profiel Avatar",
    currentPassword: "Current wagwoord",
    currentlyActive: "Tans Aktief",
    custom: "Pasgemaak",
    customMinutes: "pasgemaak minutes",
    customMinutes1600: "Pasgemaak minutes (1–600):",
    customSpeed: "Pasgemaak Spoed",
    custom_2: "Pasgemaak:",
    customizePlaybackKeysAnytimeUnderSettings: "Pas aan terugspeel keys anytime onder Instellings → Terugspeel → Speler.",
    customizeQuietSoundsWindow: "Pas aan Quiet Sounds Venster",
    customizeScheduledDigestTime: "Pas aan Geskeduleerde Digest Tyd",
    dailyDeliveryTime: "Daagliks Delivery Tyd",
    dailyLimit: "Daagliks limiet",
    dailyLimitDuration: "Daagliks limiet duur",
    dailyLimitSettingsSaved: "Daagliks limiet instellings gestoor",
    dailyWatchLimit: "Daagliks Kyk Limiet",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Quick Kies Feature",
    danmuSettings: "Danmu Instellings",
    danmuToggleStatusChangesWillSync: "Danmu skakel status veranderinge sal sinkroniseer na alle videos op hierdie toestel",
    dataMonitoringControl: "Data monitoring & beheer",
    dataSavingMode: "Data stoor modus",
    dateOfBirth: "Datum van Birth",
    dateOfBirthUpdated: "Datum van birth updated",
    day: "Dag",
    defaultImageQuality: "Verstek Beeld Gehalte",
    defaultKidsProfileRatingLimit: "Verstek Kids Profiel Rating Limiet",
    defaultPipSize: "Verstek PiP grootte",
    defaultPlaybackSpeed: "Verstek Terugspeel Spoed",
    defaultSettings: "Verstek instellings",
    deleteAllDownloads: "Vee uit alle aflaaie",
    deleteAllDownloads_2: "Vee uit Alle Aflaaie?",
    deleteNote: "Vee uit note",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe what happened of what jy suggest...",
    details: "Besonderhede",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Weak)",
    deviceLabel: "Toestel etiket",
    deviceNotificationSettings: "Toestel Kennisgewing Instellings",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copied na clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Direct Boodskap Lees Receipts",
    directMessageSmartFilter: "Direct Boodskap Slim Filter",
    disable: "Deaktiveer",
    disableSoundsVibrations: "Deaktiveer sounds & vibrations",
    disableTotp: "Deaktiveer TOTP",
    disabled: "Disabled",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss kennisgewing",
    display: "Vertoon",
    displayAccessibilityControlsInThePlayer: "Vertoon toeganklikheid controls in die speler",
    displayArea: "Vertoon Area",
    displayQuickMediaPlaybackStatusIn: "Vertoon quick media terugspeel status in die kennisgewing balk.",
    doNotDisturb: "Do Nie Disturb",
    doNotRemind: "Do Nie Remind",
    done: "Done",
    doubleClickThePipToAdjust: "Dubbel-klik die PiP na adjust its grootte",
    doubleTapToSeek: "Dubbel-tik na seek",
    download: "Laai af",
    downloadHelp: "Laai af hulp",
    downloadOverWiFiOnly: "Laai af oor Wi-Fi slegs",
    downloadQuality: "Laai af gehalte",
    downloadVideosToSdCard: "Laai af videos na SD kaart",
    dynamicRangeSdrHdr: "Dynamic Range (SDR / HDR)",
    editPlayer: "Redigeer Speler",
    editShortcuts: "Redigeer shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Aktiveer Toep Sluit Speld Eerste",
    enableBedtimeSchedule: "Aktiveer bedtime skedule",
    enableBreakReminder: "Aktiveer break reminder",
    enableClickableSubtitlesForFeedback: "Aktiveer clickable onderskrifte vir terugvoer",
    enableDailyLimit: "Aktiveer daagliks limiet",
    enableDanmu: "Aktiveer Danmu",
    enableEnhancedSecurity: "Aktiveer Enhanced Sekuriteit",
    enableGyroscopeRotation: "Aktiveer gyroscope rotation",
    enableHttpsPlayback: "Aktiveer HTTPS Terugspeel",
    enableKeywordFilter: "Aktiveer sleutelwoord filter",
    enableLiveDanmakuByDefault: "Aktiveer regstreeks Danmaku deur verstek",
    enableToMoveSubtitles: "Aktiveer na move onderskrifte",
    enableWebPush: "Aktiveer Web Push",
    enabled: "Enabled",
    endOfEpisode: "End van episode",
    endOfEps: "End van Eps",
    endTime: "End Tyd",
    endTimeHhMm: "End Tyd (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage wydte & clarity",
    enterAppLockPin: "Voer in Toep Sluit Speld",
    enterParentalAppLockPin: "Voer in Parental / Toep Sluit Speld",
    enterYourAppLockPin: "Voer in jou Toep Sluit Speld...",
    episodes: "Episodes",
    equalizerPreset: "Equalizer Preset",
    error: "Fout",
    everyone: "Everyone",
    exportJson: "Export JSON",
    exportOpml: "Export OPML",
    externalAutoPip: "External Outo PiP",
    eyeProtectionMode: "Eye Beskerming Modus",
    failedProcessingAvatarImage: "Het misluk verwerking avatar beeld.",
    failedSubmittingFeedback: "Het misluk submitting terugvoer.",
    failedToGenerateKurowrappedCard: "Het misluk na generate KuroWrapped kaart.",
    failedToVerifyPin: "Het misluk na verify Speld.",
    fast: "Fast",
    favoriteCreators: "Gunsteling CREATORS",
    feedbackCategory: "Terugvoer kategorie",
    feedbackSavedAdminsCanReviewIt: "Terugvoer gestoor! Admins kan resensie it in Admin Paneel.",
    female: "Female",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Filter & hou vas verdagte messages",
    filterBlockedUsers: "Filter geblokkeer gebruikers",
    filterBlockedUsers_2: "Filter geblokkeer gebruikers...",
    filterOpenSourceLicenses: "Filter open-source licenses",
    filterPackages: "Filter packages...",
    findAnswersToYourQuestionsAbout: "Vind answers na jou questions oor laai af videos",
    fineTuneSpeed01x80x: "Fine-tune Spoed (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Followed",
    followedUsers: "Followed Gebruikers",
    followingNotifications: "Volg kennisgewings",
    fontSize: "Font Grootte",
    forColorBlindness: "Vir kleur-blindness",
    forConsistentSecurityPrivateVaultShares: "Vir consistent sekuriteit, Privaat Vault dele jou Toep Sluit Speld — daar is geen separate Speld. Aktiveer Toep Sluit Speld in Rekening & Sekuriteit Instellings voor opening die Vault.",
    frameRateFps: "Raam Koers (FPS)",
    free: "gratis",
    full: "Volle",
    fullShareTimestampQrEmbed: "Volle Deel, Tydstempel QR & Embed",
    gender: "Gender",
    generateDigestNow: "Generate Digest Nou",
    gotIt: "Got it",
    grayscale: "Grayscale",
    greenRedFilter: "Green/Red filter",
    half: "Half",
    helpCenterFaq: "Hulp Middel (FAQ)",
    hideGuide: "Versteek \"?\" Guide",
    hideFineTune01x80x: "Versteek Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Versteek speler controls",
    high: "High",
    historyAutoDelete: "Geskiedenis Outo-Vee uit",
    homepageAutoPlay: "Tuisblad Outo-speel",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Beeld watermark instellings",
    importOpml: "Import OPML",
    inReview: "In Resensie",
    inAppMini: "In-Toep Mini",
    inAppNotificationBanner: "In-toep kennisgewing banier",
    inAppTopBannerReminders: "In-toep bo banier reminders",
    inPlayerShortcutCheatSheet: "In-Speler Shortcut Cheat Sheet",
    incognitoActive: "Incognito aktief",
    incognitoBrowsingMode: "Incognito Browsing Modus",
    incorrectAppLockPin: "Verkeerd Toep Sluit Speld.",
    incorrectPinOrDoesNotMatch: "Verkeerd Speld of does nie match Toep Sluit.",
    incorrectPin: "Verkeerd Speld.",
    informationCenter: "Inligting Middel",
    installKurotubeApp: "Install KuroTube Toep",
    interactionNotification: "Interaction Kennisgewing",
    interactionNotifications: "Interaction Kennisgewings",
    internalAutoPip: "Internal Outo PiP",
    invalidCode: "Ongeldig kode",
    invalidDate: "Ongeldig datum",
    ipLocationDisplay: "IP Location Vertoon",
    issueDescription: "Issue Beskrywing",
    keepEnabled: "Keep Enabled",
    keepLikedVideosPrivate: "Keep gehou van videos privaat",
    keepSavedPlaylistsPrivate: "Keep gestoor speellyste privaat",
    keepSubscriptionsPrivate: "Keep subscriptions privaat",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Kids Profiel Weekliks Rapporteer",
    kurotubeRealStatsNoDemoData: "KuroTube • Real Stats (No Demo Data)",
    kurotubeCertification: "KuroTube Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certification confirms authentic creators, oorspronklik kanale, en betroubaar partners.",
    kurotubeLinkDetected: "KuroTube skakel detected",
    kurotubeLocked: "KuroTube Locked",
    kurotubeViewer: "KuroTube Viewer",
    language: "Taal",
    large: "Large",
    largeSubtitles: "Large Onderskrifte",
    last7Days: "Laaste 7 dae",
    layoutDensity: "Uitleg Density",
    legalHelpAppInfo: "Legal, Hulp & Toep Info",
    like: "Soos",
    likes: "Hou van",
    listLoop: "List lus",
    liveChat: "Regstreeks klets",
    liveGiftStickerHighlights: "Regstreeks gift & plakker highlights",
    liveSensorActive: "Regstreeks Sensor Aktief",
    liveWatchExpBonus: "Regstreeks kyk EXP bonus",
    loadingYourSavedPreferences: "Laai... jou gestoor voorkeure...",
    lock: "Sluit",
    lockNow: "Sluit Nou",
    longPressToSpeedUp: "Long druk na spoed op",
    loopPlayback: "Lus terugspeel",
    low: "Low",
    male: "Male",
    manageNotificationDeliveryForEachSubscribed: "Bestuur kennisgewing delivery vir elke subscribed kanaal.",
    manageSubProfilesAccount: "Bestuur Sub-Profiles & Rekening",
    manualBedtimeModeTurnedOff: "Manual Bedtime Modus turned off",
    markerColor: "Marker kleur:",
    masterSwitchForReceivingNotifications: "Master skakelaar vir receiving kennisgewings",
    maxAvatarSizeIs5Mb: "Max avatar grootte is 5 MB.",
    medium: "Medium",
    mentions: "Mentions",
    messageBlocklistKeywords: "Boodskap Blocklist Sleutelwoorde",
    messageReceptionSettings: "Boodskap Reception Instellings",
    min: "min",
    minDay: "min/day",
    minutes: "minutes",
    minutes_2: "Minutes",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobile data usage reminder",
    morePlaybackSettings: "Meer terugspeel instellings",
    motionAnimations: "Motion & Animasies",
    motionActive: "Motion Aktief",
    mutedPlaybackInFeedsOverWi: "Muted terugspeel in feeds oor Wi-Fi slegs",
    never: "Nooit",
    neverMind: "Nooit Mind",
    newBadges: "Nuwe badges",
    newFollowers: "Nuwe Volgers",
    newPasswordMin8Chars: "Nuwe wagwoord (min 8 chars)",
    newVersionAvailable: "Nuwe weergawe beskikbaar",
    nickname: "Bynaam",
    nicknameMustBe224Characters: "Bynaam moet wees 2–24 characters.",
    nicknameSaved: "Bynaam gestoor",
    no: "Geen",
    noAdditionalPlaylistsAvailable: "Geen additional speellyste beskikbaar.",
    noBlockedAccountsYet: "Geen geblokkeer rekeninge nog.",
    noKidsProfileConfiguredYetCreate: "Geen Kids profiel configured nog. Skep 'n Kids sub-profiel in die Profiel bladsy na monitor child-specific weekliks verslae.",
    noLoop: "Geen lus",
    noMatchingSettingsFound: "Geen matching instellings gevind.",
    noNotesOrBookmarksSavedYet: "Geen notas of bookmarks gestoor nog.",
    noPlaylistsInsidePrivateVaultYet: "Geen speellyste binne Privaat Vault nog.",
    noRealActivityYet: "Geen real aktiwiteit nog",
    noValidWebvttSrtTimestampCues: "Geen geldig WebVTT/SRT tydstempel cues gevind (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Geen videos binne Privaat Vault nog.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Less data, faster laai...)",
    notInterested: "Nie Interested",
    notesMarkdown: "Notas (Markdown)",
    notesBookmarks: "Notas & Bookmarks",
    notifications: "Kennisgewings",
    notifyMeAboutActivityFromThe: "Notify my oor aktiwiteit van die kanale I'm subscribed na",
    notifyMeAboutCommentsAndOther: "Notify my oor opmerkings en ander aktiwiteit op my kanaal of videos",
    notifyMeAboutRepliesLikesAnd: "Notify my oor antwoorde, hou van, en ander aktiwiteit op my opmerkings, en aktiwiteit op my posts op ander kanale",
    notifyMeOfNewProductUpdates: "Notify my van nuwe product opdaterings en announcements",
    notifyMeOfPromotionalContentAnd: "Notify my van promotional inhoud en offerings, soos members-slegs perks",
    notifyMeOfSuggestedPostsFor: "Notify my van suggested posts vir my kanaal",
    notifyMeOfVideosIMight: "Notify my van videos I might soos based op what I kyk",
    notifyMeWhenIReceiveA: "Notify my wanneer I receive 'n nuwe badge",
    notifyMeWhenOthersMentionMy: "Notify my wanneer others mention my kanaal",
    notifyMeWhenOthersShareRemix: "Notify my wanneer others deel, remix, of respond na my inhoud op their kanale",
    notifyMeWithRecommendedTrendsAnd: "Notify my met aanbevole trends en ways na skep",
    nowPlaying: "Nou playing",
    off: "Off",
    offerAQuickPromptToOpen: "Aanbod 'n quick prompt na open KuroTube video links detected in jou clipboard.",
    offlineStorage: "Vanlyn af Berging",
    onAndroidThisActionLaunchesOs: "Op Android, hierdie action launches OS Toep Kennisgewing Instellings directly. In 'n web browser, versoek toestemming onder of gebruik site instellings.",
    onVaultItemsAreHiddenFrom: "Op: Vault items is hidden van Tuis, Soek, Geskiedenis, Speellyste, Onderskrif Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Eenkeer enabled, jou opmerkings en antwoorde in die opmerking afdeling sal vertoon jou IP location",
    oneClickAntiHarassment: "Een-klik Anti-Harassment",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Slegs laai af oor Wi-Fi en unrestricted mobile data",
    opacity: "Opacity",
    open: "Open",
    openCreatorStudio: "Open Skepper Ateljee",
    openKeyboardShortcuts: "Open Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Open Kids Weekliks Rapporteer & Wellbeing",
    openPrivateVault: "Open Privaat Vault",
    openStudyModeBilingualAudioSubs: "Open Study Modus (Bilingual Audio/Subs)",
    openSourceLicenses: "Open-Source Licenses",
    opensAMiniWindowWhenNavigating: "Opens 'n mini venster wanneer navigating na ander in-toep bladsye na gaan voort video terugspeel",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt out van publiek leaderboards",
    originalBalancedAudioOutput: "Oorspronklik balanced oudio uitvoer",
    other: "Ander",
    otherNotifications: "Ander Kennisgewings",
    otherSettings: "Ander Instellings",
    otherSubscriptionScheduledReminders: "Ander inskrywing/geskeduleerde reminders",
    othersReusingMyContent: "Others reusing my inhoud",
    parentalControlsKidsMode: "Parental Controls & Kids Modus",
    parentalPinProtectionIsEnabledEnter: "Parental Speld beskerming is enabled. Voer in jou Speld na reduce of deaktiveer tyd limits.",
    parentalPinRequirementDisabled: "Parental Speld requirement disabled.",
    passkeyAdded: "Passkey added",
    passkeyUnavailable: "Passkey nie beskikbaar nie.",
    passkeyVerificationCancelled: "Passkey verifikasie gekanselleer.",
    passkeys: "Passkeys",
    passwordChanged: "Wagwoord changed",
    pauseLocalWatchSearchHistoryWhile: "Pause plaaslik kyk & soek geskiedenis terwyl browsing",
    performanceEngineDataExportImport: "Performance Engine & Data Export/Import",
    pictureInPicture: "Prent-in-prent",
    pictureInPicture_2: "Prent-in-Prent",
    pinProtectionKidsWeeklySummaryAnd: "Speld beskerming, Kids weekliks summary, en bedtime enforcement",
    pinToDisable: "Speld na deaktiveer",
    pinchToRotateOrZoom: "Pinch na rotate of zoem",
    pipPlayback: "PiP Terugspeel",
    pipSubtitlesAudio: "PiP, onderskrifte, oudio",
    playPauseVideo: "Speel / Pause video",
    playbackFeedback: "Terugspeel Terugvoer",
    playbackSettings: "Terugspeel Instellings",
    playbackSpeed: "Terugspeel Spoed",
    playerDanmaku: "Speler & Danmaku",
    playerRemappableKeyboardShortcuts: "Speler & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Speellys added na Privaat Vault.",
    playlistRemovedFromVault: "Speellys removed van Vault.",
    playlists: "Speellyste",
    pleaseEnterADetailedMessageMin: "Asseblief voer in 'n detailed boodskap (min 8 characters).",
    pleaseEnterASubjectMin3: "Asseblief voer in 'n subject (min 3 characters).",
    pleaseModifyNotificationSettingsForKurotube: "Asseblief modify kennisgewing instellings vir KuroTube in jou toestel Instellings - Kennisgewings",
    pleaseSelectAJpegPngOr: "Asseblief kies 'n JPEG, PNG, of WebP beeld.",
    postSuggestions: "Plasing suggestions",
    postsWillBeTranslatedIntoYour: "Posts sal wees translated in jou selected taal wanneer possible.",
    preCacheAppUpdatesAndOffline: "Pre-kas toep opdaterings en vanlyn af worker bundles slegs op unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Voer Prefetch",
    preferAudioDescriptionTrack: "Prefer Oudio Beskrywing Sneller",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Onderskrifte (Deaf/Hard-van-Hearing)",
    pressAnytimeInTheVideoPlayer: "Druk \"?\" anytime in die video speler na open alle shortcuts. Klik enige row onder en druk 'n nuwe key na remap (conflicts outomaties swap).",
    pressKey: "Druk key...",
    privacyVault: "Privaatheid & Vault",
    privacyPolicy: "Privaatheid Beleid",
    privateMessageNotifications: "Privaat boodskap kennisgewings",
    privateVault: "Privaat Vault",
    privateVaultIsTiedToYour: "Privaat Vault is tied na jou rekening en protected deur jou Toep Sluit Speld.",
    privateVaultLocked: "Privaat Vault locked.",
    productUpdates: "Product opdaterings",
    profileAvatar: "Profiel avatar",
    profileLinkCopied: "Profiel skakel copied",
    profilePhoto: "Profiel Photo",
    profileQrCode: "Profiel QR Kode",
    promotionalContentAndOfferings: "Promotional inhoud en offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Prompt Remote Terugspeel Toestel",
    protanopiaRedWeak: "Protanopia (Red-Weak)",
    protectAndHideYourSelectedVideos: "Protect en versteek jou selected videos en speellyste",
    qrCodeProfile: "QR Kode Profiel",
    queueFlaggedOrSpammyLiveChat: "Queue flagged of spammy regstreeks klets messages vir host approval voor they appear op stream",
    quickHideFromAllFeeds: "Quick-Versteek van Alle Feeds",
    quietHoursOn: "Quiet Hours: Op",
    reactionManagement: "Reaction Bestuur",
    ready: "Ready",
    realTimeActivityPulse1sInterval: "Real-Tyd Aktiwiteit Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Real-Tyd Toestel & Skerm Sensors",
    receiveNotifications: "Receive Kennisgewings",
    receiveNotificationsForNewFollowers: "Receive kennisgewings vir nuwe volgers?",
    recommendPotentiallyInterestingContent: "Recommend potentially interesting inhoud",
    recommendationsForYou: "Aanbevelings vir jy",
    recommendedDownloads: "Aanbevole aflaaie",
    recommendedVideos: "Aanbevole videos",
    recommendedWaysToCreate: "Aanbevole ways na skep",
    redGreenFilter: "Red/Green filter",
    reduceDownloadQuality: "Reduce laai af gehalte",
    reduceSmartDownloadsQuality: "Reduce Slim aflaaie gehalte",
    reduceVideoQuality: "Reduce video gehalte",
    refresh: "Verfris",
    regenerateRecoveryCodes: "Regenerate Herstel Codes",
    remappablePlayerShortcuts: "Remappable Speler Shortcuts",
    rememberDanmuToggleStatus: "Onthou danmu skakel status",
    rememberPrefsForChannel: "Onthou Prefs vir Kanaal",
    remindMeToTakeABreak: "Remind my na neem 'n break",
    remindMeWhenItSTime: "Remind my wanneer it's tyd na sleep",
    reminders: "Reminders",
    remindersBedtimeMode: "Reminders & Bedtime Modus",
    remove: "Verwyder",
    replies: "Antwoorde & @",
    report: "Rapporteer",
    reportCommunityAudioTrack: "Rapporteer gemeenskap oudio sneller",
    reportCommunitySubtitleTrack: "Rapporteer gemeenskap onderskrif sneller",
    reportThisCommunitySubtitle: "Rapporteer hierdie gemeenskap onderskrif",
    reportThisCommunityTrack: "Rapporteer hierdie gemeenskap sneller",
    requestBrowserNotificationPermission: "Versoek Browser Kennisgewing Toestemming",
    requireAppPinForTimeContent: "Require Toep Speld vir time/content overrides",
    reset: "Herstel",
    resolution: "Resolusie",
    restoreDefaultKeywords: "Herstel Verstek Sleutelwoorde",
    revoke: "Revoke",
    revokeOthers: "Revoke Others",
    rightBottomOfImage: "Regs onder van beeld",
    role: "Rol",
    sample: "Sample",
    save: "Stoor",
    saveQr: "Stoor QR",
    saved: "Gestoor",
    saving: "Stoor...",
    skedule: "Skedule",
    scheduledDigest: "Geskeduleerde digest",
    screen: "Skerm",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot moet wees 5 MB of kleiner.",
    screenshotQuickSharing: "Screenshot Quick Sharing",
    scrollSpeed: "Rol Spoed",
    sdCard: "SD Kaart",
    sdCardStorageUsed: "SD kaart berging gebruik",
    sdhTracksShouldIncludeSoundEffect: "SDH snellers moet include klank effect merkers [like hierdie] of luidspreker names (NAME:).",
    searchContentUpdateReminder: "Soek inhoud opdatering reminder",
    searchSettings: "Soek instellings",
    searchSettings_2: "Soek instellings...",
    seconds: "sekondes",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Sekuriteit alerts warn jy oor unrecognized logins, wagwoord veranderinge, en 2FA veranderinge even wanneer Do Nie Disturb is aktief. Is jy seker?",
    securityCenter: "Sekuriteit Middel",
    seeOriginal: "Sien Oorspronklik",
    seekDuration: "Seek duur",
    selectFilter: "Kies filter",
    selectQualityForEveryVideo: "Kies gehalte vir elke video",
    selfServiceTools: "Self-Diens Tools",
    sendDanmu: "Stuur danmu",
    sending: "Sending...",
    sensorsWatch: "Sensors & Kyk",
    sent: "Sent",
    series: "Reeks",
    seriesUpdateReminders: "Reeks opdatering reminders",
    serviceNotifications: "Diens kennisgewings",
    session: "Sessie",
    set: "Stel",
    setAppLockPinInSettings: "Stel Toep Sluit Speld in Instellings",
    setHowLongYouCanScroll: "Stel how long jy kan rol die Kort video's video voer elke dag",
    setPin: "Stel Speld",
    setUpTotp2fa: "Stel Op TOTP 2FA",
    settings: "Instellings",
    settingsCategories: "Instellings categories",
    settingsCategoryNotFound: "Instellings Kategorie Nie Gevind",
    sfxMasterVolume: "SFX Master Volume",
    share: "Deel",
    shortBookmarkDescriptionOptional: "Kort boekmerk beskrywing (optional)...",
    shortSummaryOfYourFeedback: "Kort summary van jou terugvoer",
    shortTermProtection: "Kort-term Beskerming",
    shortsFeedLimit: "Kort video's voer limiet",
    showAQuickShareBarAfter: "Wys 'n quick deel balk na capturing 'n in-speler video raam.",
    showHighlightedChatNoticesWhenViewers: "Wys highlighted klets notices wanneer kykers reach KuroCoin gift of animated plakker milestones.",
    showSignLanguagePipOverlayWhen: "Wys Teken Taal PIP Overlay wanneer beskikbaar",
    signIn: "Teken In",
    signInRequired: "Teken In Vereis",
    signInToAccount: "Teken In na Rekening",
    signInToCustomizePerChannel: "Teken in na pas aan per-kanaal kennisgewing alerts.",
    signInToImportSubscriptionsOr: "Teken in na import subscriptions of speellyste.",
    signInToManage2faPasskeys: "Teken in na bestuur 2FA, passkeys, en aktief toestel sessies.",
    signInToManageLinkedIdentities: "Teken in na bestuur linked identities en sub-profiles.",
    signInToOpenPrivateVault: "Teken in na open Privaat Vault.",
    signLanguage: "Teken Taal",
    signOut: "Teken Out",
    signOutAccount: "Teken out rekening",
    signedInKurotubeAccountInGood: "Signed-in KuroTube rekening in goed standing",
    singleEpisode: "Enkel Episode",
    singleColumnVideoAutoplay: "Enkel-column Video Outospeel",
    singleTapDanmuToLikeOr: "Enkel-tik danmu na soos of rapporteer",
    sleepReminder: "Sleep Reminder",
    sleepTimer: "Sleep Timer",
    sleepTimerEndedPlaybackPaused: "Sleep timer ended — terugspeel paused.",
    slow: "Slow",
    small: "Small",
    smartDigestQuietHoursWebPush: "Slim Digest, Quiet Hours & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Sommige features mag nie vertoon op skerm due na anders video properties",
    source: "Source",
    speed: "Spoed",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Begin terugspeel wanneer entering video besonderhede",
    startTime: "Begin Tyd",
    startTimeHhMm: "Begin Tyd (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Dien in",
    submitEncounteredPlaybackIssuesWeLl: "Dien in encountered terugspeel issues, we'll fix them ASAP meow~",
    subscriptionReservationNotifications: "Inskrywing/reservation kennisgewings",
    subscriptions: "Subscriptions",
    subscriptionsExportedAsOpml: "Subscriptions exported soos OPML",
    subtitleAiDubbing: "Onderskrif & AI Dubbing",
    subtitleFeedbackMode: "Onderskrif Terugvoer Modus",
    subtitleRepositioning: "Onderskrif repositioning",
    subtitleSettings: "Onderskrif Instellings",
    subtitles: "Onderskrifte",
    subtitlesSdhAccessibilityTracks: "Onderskrifte, SDH & Toeganklikheid Snellers",
    suggestVideosIMightLikeTo: "Suggest videos I might soos na kyk op TV.",
    supporterRanksLevelBadges: "Supporter ranks & vlak badges",
    surfaceColor: "Surface Kleur",
    switchBetweenHalfFullScreenPlayer: "Skakelaar tussen half/full skerm speler via gyroscope",
    switchProfileVerifyIdentityOrManage: "Skakelaar profiel, verify identiteit, of bestuur rekening status",
    takoMascotAnimations: "Tako Maskot Animasies",
    tapDanmuToLikeCopyEtc: "Tik danmu na soos, kopieer, etc.",
    tapHereToManageNotificationSettings: "Tik hier na bestuur kennisgewing instellings vir elke subscribed kanaal",
    tappingHomeButtonWhileWatchingContinues: "Tapping Tuis knoppie terwyl kyk continues terugspeel in 'n miniature speler op bo van ander apps",
    termsOfService: "Bepalings van Diens",
    textSizeScaling: "Text Grootte Scaling",
    thatNicknameIsAlreadyTaken: "That bynaam is reeds taken.",
    themeStudioAa451: "Tema Ateljee (AA 4.5:1 Kontras Guard)",
    timer: "Timer",
    today: "Vandag",
    todaySScreenWatchTime24: "vandag Skerm & Kyk Tyd (24 Hours)",
    toggleCaptions: "Skakel Onderskrifte",
    toggleDanmaku: "Skakel Danmaku",
    toggleDanmu: "Skakel Danmu",
    toggleFullscreen: "Skakel Volskerm",
    toggleMute: "Skakel Demp",
    toggleTheaterMode: "Skakel Teater Modus",
    top: "Bo",
    topSafeZones: "Bo veilig zones",
    topZones: "Bo ZONES",
    totalWatchTimeReal: "Totaal Kyk Tyd (REAL)",
    totpCodeToDisable: "TOTP kode na deaktiveer",
    totpDisabled: "TOTP disabled.",
    totpEnabled: "TOTP enabled!",
    touchTargetSize: "Touch Target Grootte",
    translationSubtitles: "Vertaling & Onderskrifte",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers KuroMascot break suggestions tydens continuous kyk",
    tritanopiaBlueWeak: "Tritanopia (Blue-Weak)",
    turnOff: "Turn Off",
    turnOffAccountSecurityNotification: "Turn off Rekening Sekuriteit Kennisgewing?",
    turnOffBedtimeModeNow: "Turn Off Bedtime Modus Nou",
    twoFingerDoubleTapToToggle: "Two-finger dubbel-tik na skakel danmu",
    uiSoundEffectsKawaiiSfx: "UI Klank Effects (Kawaii SFX)",
    uidCopied: "UID copied",
    ultraHd: "Ultra HD",
    unblock: "Unblock",
    unblockAll: "Unblock Alle",
    unfollowedUserMessageAlerts: "Unfollowed Gebruiker Boodskap Alerts",
    unlockWithPasskey: "Ontsluit met Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Speellys",
    updatePassword: "Opdatering Wagwoord",
    updateReadyReloadToApply: "Opdatering ready — herlaai na apply!",
    updateRemindersForFollowedCreators: "Opdatering reminders vir followed creators",
    updates: "Opdaterings",
    uploadAJpegPngOrWebp: "Laai op 'n JPEG, PNG, of WebP photo (max 5 MB). Jy kan crop it voor stoor.",
    uploadOverWiFiOnly: "Laai op oor Wi-Fi slegs",
    uploadServiceNotification: "Laai op Diens Kennisgewing",
    useJpegPngOrWebpScreenshot: "Gebruik JPEG, PNG, of WebP screenshot.",
    useSdCard: "Gebruik SD kaart",
    used: "gebruik",
    usedForAgeRestrictedContentVerification: "Gebruik vir age-beperk inhoud verifikasie.",
    valueAddedServiceNotifications: "Waarde-added diens kennisgewings",
    vaultQuickHideEnabled: "Vault Quick-Versteek enabled",
    vaultWillAutomaticallyRelockWhenYou: "Vault sal outomaties relock wanneer jy leave hierdie bladsy of skakelaar apps.",
    verificationUnderReview: "Verifikasie Onder Resensie",
    verified: "Geverifieer",
    verifiedCreatorAccount: "Geverifieer Skepper Rekening",
    verify: "Verify",
    verifyParentalAppLockPin: "Verify Parental / Toep Sluit Speld",
    verifying: "Verifying...",
    vertical: "Vertikaal",
    videoAddedToPrivateVault: "Video added na Privaat Vault.",
    videoNotes: "Video Notas",
    videoQualityOnMobileNetworks: "Video gehalte op mobile networks",
    videoQualityOnWiFi: "Video gehalte op Wi-Fi",
    videoRemovedFromVault: "Video removed van Vault.",
    videoShareCode: "Video Deel Kode",
    videoSourceDisplaySupportCheck: "Video Source & Vertoon Ondersteuning Kontroleer",
    videos: "videos",
    videos_2: "Videos",
    volumeNormalization: "Volume Normalization",
    warmLowFrequencyPunch: "Warm low-frequency punch",
    watch: "Kyk",
    watchLater: "Kyk Later",
    watchOnTv: "Kyk op TV",
    watchOnTvAlerts: "Kyk op TV Alerts",
    watchTimeStatistics: "Kyk tyd statistiek",
    watched: "Gekyk",
    watchedThisWeek: "Gekyk hierdie week",
    watchedToday: "Gekyk vandag",
    watermarkLivePreview: "Watermark Regstreeks Voorskou",
    week: "Week",
    weeklyTotal: "Weekliks totaal",
    whenAutoplayIsEnabledASuggested: "Wanneer outospeel is enabled, 'n suggested video sal outomaties speel volgende.",
    whenEnabledNoPushNotificationsWill: "Wanneer enabled, geen push kennisgewings sal wees received tydens Do Nie Disturb hours",
    whenEnabledSuspectedHarassmentAndInappropriate: "Wanneer enabled, suspected harassment en inappropriate conversations sal wees outomaties geblokkeer",
    whenEnabledWatermarksWillBeAdded: "Wanneer enabled, watermarks sal wees added na beelde posted in dynamics en opmerkings",
    whenEnabledYouWillReceivePush: "Wanneer enabled, jy sal receive push kennisgewings terwyl met die toep",
    whetherToReceiveNotificationsForLikes: "Whether na receive kennisgewings vir hou van en similar actions",
    whoCanPostComments: "Who kan plasing opmerkings",
    whoCanPostDanmu: "Who kan plasing danmu",
    whoCanSendPrivateMessages: "Who kan stuur privaat messages",
    wiFiOnly: "Wi-Fi Slegs",
    writeAShortBioOrAnime: "Write 'n kort bio of anime quote...",
    yes: "Yes",
    youAppearOfflineChangesAreSaved: "Jy appear vanlyn af. Veranderinge is gestoor locally en queued vir sinkroniseer wanneer jy reconnect.",
    youAreOnTheLatestVersion: "Jy is op die nuutste weergawe (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Jy het nie subscribed na enige kanale nog.",
    youWillReceiveNotificationsForComments: "Jy sal receive kennisgewings vir opmerkings, danmu (bullet opmerking), etc. van these people",
    yourChannel: "Jou kanaal",
    yourScheduledDailyDigestIsReady: "Jou geskeduleerde daagliks digest is ready in Kennisgewings.",
    zoom: "Zoem",
    zoomToFillScreen: "Zoem na fill skerm",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Action confirmed!",
    audioEchoWarning: "Oudio Echo Waarskuwing",
    closeContributionModal: "Sluit contribution modal",
    closeFeedDialog: "Sluit voer dialoog",
    closeModal: "Sluit modal",
    closeOpmlImportModal: "Sluit OPML import modal",
    closeShareDialog: "Sluit deel dialoog",
    confirmKurotubeAction: "Bevestig KuroTube Action",
    deleteDocument: "Vee uit document",
    deleteEmail: "Vee uit e-pos",
    deleteVocabulary: "Vee uit vocabulary",
    deviceStorageQuotaIsFullDelete: "Toestel berging quota is volle. Vee uit plaaslik videos of old aflaaie en probeer weer.",
    dialog: "Dialoog",
    documentDeleted: "Document deleted",
    emailDeleted: "E-pos deleted",
    externalLinkWarning: "External Skakel Waarskuwing",
    failedToRemoveVideo: "Het misluk na verwyder video.",
    highlightVoteRemoved: "Highlight vote removed.",
    noteDeleted: "Note deleted",
    openDemoModal: "Open Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Laai & Toast Stelsel:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registrasie was gekanselleer of het misluk.",
    removeFromPlaylist: "Verwyder van speellys",
    removedFromSaved: "Removed van gestoor",
    signInToCancelATime: "Teken in na kanselleer 'n tyd capsule.",
    signInToDeleteClips: "Teken in na vee uit knipsels.",
    signInToDeleteComments: "Teken in na vee uit opmerkings.",
    signInToRemoveYourVote: "Teken in na verwyder jou vote.",
    takoAlwaysMakesSureDialogsLook: "Tako altyd makes seker dialogs look clean op mobile en tablet toestelle!",
    takoNoticedAnUnexpectedIssueLoading: "Tako noticed 'n onverwags issue laai... hierdie aansig. Gebruik die actions onder na recover.",
    thisIsAKurotubeModalDialog: "Hierdie is 'n KuroTube modal dialoog met smooth 60FPS spring animasie, rol locking, en consistent knoppie uitleg.",
    videoRemovedFromPlaylist: "Video removed van speellys.",
    vocabularyDeleted: "Vocabulary deleted.",
    warningQualityLoweredDueToNetwork: "Waarskuwing: Gehalte lowered due na netwerk!",
    youDoNotHavePermissionTo: "Jy do nie het toestemming na kanselleer hierdie tyd capsule.",
    youDoNotHavePermissionTo_2: "Jy do nie het toestemming na vee uit hierdie opmerking.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Alle kennisgewings cleared",
    allNotificationsMarkedAsRead: "Alle kennisgewings marked soos lees",
    allWatchActivityAndCreatorUpdates: "Alle kyk aktiwiteit en skepper opdaterings sal appear hier.",
    browserNotificationPermissionIsDeniedEnable: "Browser kennisgewing toestemming is geweier. Aktiveer it in jou browser site instellings.",
    building: "Building...",
    bundleIntoDigest: "Bundle in Digest",
    clearAll: "Maak skoon Alle",
    clearNotifications: "Maak skoon kennisgewings",
    clearSearch: "Maak skoon Soek",
    digestIsCurrentlyPausedOrSnoozed: "Digest is tans paused of snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed vir 2 hours.",
    hideThisNotification: "Versteek hierdie kennisgewing",
    items: "items",
    justNow: "Net nou",
    loadingMoreNotifications: "Laai... meer kennisgewings...",
    localNotificationPermissionIsAvailableBut: "Plaaslik kennisgewing toestemming is beskikbaar, but VAPID / FCM agtergrond push is nie configured in hierdie plaaslik runtime — remote agtergrond push wanneer closed requires bediener deployment.",
    markAllAsRead: "Merk alle soos lees",
    markAsUnread: "Merk soos ongelees",
    moveToDigest: "Move na Digest",
    muteChannel: "Demp Kanaal",
    newText: "nuwe",
    newEpisodes: "nuwe episodes",
    newNotificationReceived: "Nuwe kennisgewing received!",
    newVideos: "nuwe videos",
    noMatchingResults: "Geen matching resultate",
    noUnreadNotifications: "Geen ongelees kennisgewings",
    notificationHidden: "Kennisgewing hidden",
    notificationOptions: "Kennisgewing Opsies",
    notificationRemoved: "Kennisgewing removed",
    notificationSettings: "Kennisgewing instellings",
    notificationsCleared: "Kennisgewings cleared",
    openFull: "Open Volle →",
    optionsMenu: "Opsies Kieslys",
    priority: "Priority",
    priority_2: "Priority: ",
    quietHoursActive: "Quiet Hours Aktief",
    quietHoursFormatMustBeHh: "Quiet hours format moet wees HH:mm (00:00 - 23:59).",
    readAll: "Lees Alle",
    removeChannelPriority: "Verwyder Kanaal Priority",
    removePriority: "Verwyder Priority",
    searchNotifications: "Soek Kennisgewings",
    searchNotifications_2: "Soek kennisgewings...",
    signInToSaveChannelRules: "Teken in na stoor kanaal rules.",
    signInToYourAccountTo: "Teken in na jou rekening na stoor kennisgewing voorkeure.",
    simulateIncomingNotification: "Simulate incoming kennisgewing",
    smartDigest: "Slim Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Tik na vou toe",
    thisBrowserAndroidWebviewDoesNot: "Hierdie browser / Android WebView does nie ondersteuning die Web Kennisgewing API. Alerts sal steeds wees delivered na jou in-toep kennisgewings.",
    unread: "Ongelees",
    viewAllNotifications: "Aansig Alle Kennisgewings",
    watchNow: "Kyk Nou",
    webPushIsReadyToReceive: "Web Push is ready na receive kennisgewings wanneer permitted.",
  },
  states: {
    aBExperimentNotFound: "A/B experiment nie gevind.",
    aBVariantNotFound: "A/B variant nie gevind.",
    clipNotFoundOrHiddenBy: "Knipsel nie gevind of hidden deur moderation.",
    commentOrPhotoCannotBeEmpty: "Opmerking of photo cannot wees leeg.",
    componentFailedToLoad: "Component het misluk na laai",
    danmakuTextCannotBeEmpty: "Danmaku text cannot wees leeg.",
    deviceIsStillOfflineCheckWi: "Toestel is steeds vanlyn af. Kontroleer Wi-Fi of airplane modus.",
    duetRecordingFileIsEmptyOr: "Duet opname lêer is leeg of het nie been opgeneem nog.",
    emptyFile0BytesPleaseChoose: "Leeg lêer (0 bytes). Asseblief kies 'n geldig video lêer.",
    failedToChangeRole: "Het misluk na change rol",
    failedToCopyJson: "Het misluk na kopieer JSON",
    failedToDownloadFeed: "Het misluk na laai af voer.",
    failedToExportData: "Het misluk na export data: ",
    failedToJoinVoiceChat: "Het misluk na join stem klets.",
    failedToLoadBundledDemoVideo: "Het misluk na laai bundled demo video asset",
    failedToLoadImageForCompression: "Het misluk na laai beeld vir compression",
    failedToLoadVideoSegment: "Het misluk na laai video segment!",
    failedToLoadXmlFeed: "Het misluk na laai XML voer.",
    failedToOpenMicrophone: "Het misluk na open mikrofoon.",
    failedToPublishReactionDuet: "Het misluk na publiseer Reaction Duet.",
    failedToReadOpmlFile: "Het misluk na lees OPML lêer.",
    failedToRecordCardReview: "Het misluk na record kaart resensie.",
    failedToRunOpmlImport: "Het misluk na run OPML import.",
    failedToSubmitContribution: "Het misluk na dien in contribution.",
    failedToSubmitHighlightVote: "Het misluk na dien in highlight vote.",
    failedToSubmitReportPleaseSign: "Het misluk na dien in rapporteer. Asseblief teken in eerste.",
    failedToSubmitSuggestion: "Het misluk na dien in suggestion.",
    failedToUpdatePlaylist: "Het misluk na opdatering speellys",
    failedToVote: "Het misluk na vote.",
    inboxEmpty: "Inbox Leeg",
    inputWithError: "Invoer met Fout",
    interactiveEventNotFoundForThis: "Interactive event nie gevind vir hierdie video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube is engineered met 60FPS performance, Fout Boundary isolation, multi-taal ondersteuning, en responsive layouts oor phones, tablets, desktops, en ultrawide screens.",
    loadingOembed: "Laai... oEmbed...",
    loadingPlaylists: "Laai... speellyste...",
    loadingTopicPosts: "Laai... topic posts...",
    loadingXmlFeed: "Laai... XML voer...",
    loadingYourStudyDeck: "Laai... jou study deck...",
    loading: "Laai......",
    noCommunityMarkerSuggestionsForThis: "Geen gemeenskap marker suggestions vir hierdie video nog.",
    noMomentClipsForThisEpisode: "Geen moment knipsels vir hierdie episode nog",
    noNotesOrBookmarksYet: "Geen notas of bookmarks nog",
    noPasskeysRegisteredOnThisAccount: "Geen Passkeys registered op hierdie rekening nog.",
    noPublicItemsAvailableForThis: "Geen publiek items beskikbaar vir hierdie voer nog.",
    noSavedPlaylistsYetCreateYour: "Geen gestoor speellyste nog. Skep jou eerste speellys onder.",
    noSavedVocabularyYet: "Geen Gestoor Vocabulary Nog",
    noVideosFromFollowedChannelsYet: "Geen Videos van Followed Kanale Nog",
    noVideosInDatabaseYet: "Geen Videos in Database Nog",
    noteContentOrBookmarkLabelCannot: "Note inhoud of boekmerk etiket cannot wees leeg.",
    offlineModeNoInternetConnectionShowing: "Vanlyn af Modus — Geen internet verbinding. Showing gestoor plaaslik data.",
    originalSourceVideoNotFound: "Oorspronklik source video nie gevind.",
    playlistNameCannotBeEmpty: "Speellys naam cannot wees leeg.",
    playlistNotFound: "Speellys nie gevind.",
    schemaValidationFailed: "Schema validation het misluk",
    sourceVideoNotFound: "Source video nie gevind.",
    studyCardNotFound: "Study kaart nie gevind.",
    suggestionNotFound: "Suggestion nie gevind.",
    thisPlaylistHasNoVideosYet: "Hierdie speellys het geen videos nog.",
    timeCapsuleCommentCannotBeEmpty: "Tyd capsule opmerking cannot wees leeg.",
    timeCapsuleNotFound: "Tyd capsule nie gevind.",
    uploadingContribution: "Laai op contribution...",
    useVideoOptionsToDownloadOffline: "Gebruik video opsies na laai af vanlyn af.",
    userSessionNotFound: "Gebruiker sessie nie gevind.",
    vocabularyEntryNotFound: "Vocabulary entry nie gevind.",
    wordOrPhraseCannotBeEmpty: "Word of phrase cannot wees leeg.",
  },
  player: {
    follow: "+ Volg",
    msg_1DayAgo: "1 dag gelede",
    about: "Oor",
    active: "aktief",
    adaptsToVideoSourceResolutionScreen: "Adapts na video source resolusie & skerm",
    advanceLyrics025Seconds: "Advance lyrics 0.25 sekondes",
    audioDubbingTrack: "Oudio Dubbing Sneller",
    audioModeActive: "Oudio Modus Aktief",
    audioTrackChanged: "Oudio sneller changed.",
    authenticationRequired: "Verifikasie vereis.",
    backToHome: "Terug na Tuis",
    backToMenu: "Terug na kieslys",
    backgroundPlay: "Agtergrond speel",
    backgroundPlayDisabled: "Agtergrond speel disabled",
    backgroundPlayEnabled: "Agtergrond speel enabled",
    beTheFirstToComment: "Wees die eerste na opmerking!",
    beTheFirstToSuggest: "Wees die eerste na suggest",
    bedtimeModeActiveAutoplayPaused: "Bedtime modus aktief — outospeel paused.",
    best560SecondHighlightMomentsStraight: "Beste 5–60 tweede highlight moments straight van die native speler",
    bookmarkSaved: "Boekmerk gestoor!",
    brightness: "Helderheid",
    browserWirelessDisplayPickerAvailable: "Browser wireless vertoon picker beskikbaar.",
    bufferingVideo: "Buffering video",
    by: "deur",
    canvasStreamIsNotSupportedOn: "Canvas stream is nie ondersteun op hierdie toestel.",
    captionFileIsInvalidAndCould: "Onderskrif lêer is ongeldig en kon nie wees fully parsed.",
    cardTitleEGCharacterName: "Kaart titel (e.g. Character naam, OST titel...)",
    castTargetPromptCompleted: "Cast target prompt voltooi.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular netwerk detected — kies terugspeel gehalte.",
    character: "Character",
    checkingAudioDubbingTracks: "Checking oudio dubbing snellers...",
    clearScreen: "Maak skoon Skerm",
    clearSearch: "Maak skoon soek",
    clearXRaySearch: "Maak skoon X-Ray soek",
    clipContainsSpoilers: "Knipsel Contains Spoilers",
    clipDeleted: "Knipsel deleted.",
    clipLinkCopiedToClipboard: "Knipsel skakel copied na clipboard!",
    clip: "Knipsel:",
    clippedBy: "Clipped deur",
    closeCard: "Sluit kaart",
    closeComments: "Sluit opmerkings",
    closeDescription: "Sluit beskrywing",
    closeDetails: "Sluit besonderhede",
    closeEndScreen: "Sluit End Skerm",
    closeFeedback: "Sluit terugvoer",
    closeLyricsPanel: "Sluit lyrics paneel",
    closeMenu: "Sluit kieslys",
    closeMiniplayer: "Sluit miniplayer",
    closeSignLanguageWindow: "Sluit teken taal venster",
    closeXRay: "Sluit X-Ray",
    commentDeleted: "Opmerking deleted",
    commentPosted: "Opmerking posted!",
    commentReported: "Opmerking reported",
    communityClips: "Gemeenskap Knipsels",
    communityTrackContributors: "Gemeenskap Sneller Contributors",
    containsSpoiler: "Contains Spoiler",
    containsSpoilers: "Contains Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Kopieer het misluk",
    createShortNow: "Skep Kort Nou",
    creatorAuthenticationRequired: "Skepper verifikasie vereis.",
    creatorsCanUploadLrcEnhancedLrc: "Creators kan laai op .LRC, Enhanced LRC (<mm:ss.xx>), of .VTT files via Ateljee Sneller Manager.",
    dailyShortsLimitReached: "Daagliks Kort video's Limiet Reached",
    danmakuIsDisabledByTheCreator: "Danmaku is disabled deur die skepper.",
    danmuColor: "Danmu Kleur:",
    danmuCopied: "Danmu copied",
    danmuDisabled: "Danmu Disabled",
    danmuLiked: "Danmu gehou van",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu reported",
    danmuSent: "Danmu sent!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Verstek Aansig",
    delayLyrics025Seconds: "Delay lyrics 0.25 sekondes",
    describeTypoTranslationFixOrTiming: "Describe typo, vertaling fix, of timing offset...",
    describeYourFeedbackOrIssue: "Describe jou terugvoer of issue...",
    dislike: "Dislike",
    dismissReminder: "Dismiss reminder",
    donTRecommendThisChannel: "Don't recommend hierdie kanaal",
    downloadBlockedWiFiOnlyDownload: "Laai af geblokkeer: Wi-Fi-slegs laai af beleid is aktief op cellular.",
    editedApprovedByOwner: "Edited & goedgekeur deur eienaar.",
    embedUnavailable: "Embed Nie beskikbaar nie",
    embeddingIsNotAllowedForThis: "Embedding is nie allowed vir hierdie video.",
    endS: "End (s)",
    endSeconds: "End (seconds)",
    endScreenRecommendations: "End Skerm Aanbevelings",
    endTimeMustBeGreaterThan: "End tyd moet wees groter than begin tyd.",
    enterParentalPin: "Voer in Parental Speld",
    errorLoadingMedia: "Fout laai... media.",
    exitFullscreen: "Verlaat volskerm",
    exitFullscreenKaraokeView: "Verlaat volskerm karaoke aansig",
    expandPlayer: "Brei uit speler",
    factDescriptionOrContextForThis: "Fact beskrywing of context vir hierdie tydstempel...",
    failedSendingFeedback: "Het misluk sending terugvoer",
    failedToCancelTimeCapsule: "Het misluk na kanselleer tyd capsule.",
    failedToCaptureVideoFrame: "Het misluk na capture video raam.",
    failedToCreateScreenshotImageFile: "Het misluk na skep screenshot beeld lêer.",
    failedToDeleteClip: "Het misluk na vee uit knipsel.",
    failedToLoadEmbedPlayer: "Het misluk na laai embed speler.",
    failedToLoadLyricsFile: "Het misluk na laai lyrics lêer.",
    failedToLoadLyricsTrack: "Het misluk na laai lyrics sneller.",
    failedToLoadShortVideo: "Het misluk na laai Kort video",
    failedToPostComment: "Het misluk na plasing opmerking",
    failedToRecordVideoLoop: "Het misluk na record video lus.",
    failedToRestartInteractiveStoryPath: "Het misluk na restart interactive story path.",
    failedToSaveNote: "Het misluk na stoor note.",
    failedToSaveOffline: "Het misluk na stoor vanlyn af",
    failedToScheduleTimeCapsule: "Het misluk na skedule tyd capsule.",
    failedToSendXRaySuggestion: "Het misluk na stuur X-Ray suggestion.",
    failedToUpdateTimeCapsule: "Het misluk na opdatering tyd capsule.",
    featuredClip: "Uitgestalte Knipsel",
    follow_2: "Volg",
    followYourFavoriteCreatorsSoTheir: "Volg jou gunsteling creators so their kort videos appear in hierdie oortjie.",
    followers: "Volgers",
    following: "Volg",
    frameSavedToDevice: "Raam gestoor na toestel.",
    fullscreen: "Volskerm",
    fullscreenKaraokeMode: "Volskerm karaoke modus",
    fullscreenKaraokeMode_2: "Volskerm Karaoke Modus",
    hiddenFromRecommendations: "Hidden van aanbevelings",
    highlights: "Highlights",
    highlightsReelFinishedPlaying: "Highlights Reel klaar playing.",
    includeActiveSubtitleOverlay: "Include aktief onderskrif overlay",
    instrumentalMode: "Instrumental Modus",
    instrumentalUnavailable: "Instrumental Nie beskikbaar nie",
    invalidCaptionFile: "Ongeldig onderskrif lêer:",
    invalidVideoId: "Ongeldig video ID.",
    invalidXRayCardCategory: "Ongeldig X-Ray kaart kategorie.",
    invalidXRayCardImageUrl: "Ongeldig X-Ray kaart beeld URL.",
    jumpTo: "Jump na",
    kurotubeClip: "KuroTube Knipsel",
    likeClip: "Soos knipsel",
    likeShort: "Soos Kort",
    linkCopiedToClipboard: "Skakel copied na clipboard",
    linkMustBeAValidHttp: "Skakel moet wees 'n geldig http(s) URL of internal route (/watch/...).",
    loadingAndParsingLyrics: "Laai... en parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Laai... KuroTube embed speler...",
    loadingKurotubeShorts916: "Laai... KuroTube Kort video's 9:16...",
    loadingSubtitleLanguages: "Laai... onderskrif tale...",
    loadingVideo: "Laai... video...",
    locationSetting: "Location / Setting",
    lockScreen: "Sluit skerm",
    lockedTapLock: "Locked • Tik sluit",
    loopMax5s: "Lus (Max 5s)",
    loopDuration: "Lus Duur",
    loopThisLine: "Lus Hierdie Line:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics lêer inhoud is leeg of unreadable.",
    lyricsFormatWarnings: "Lyrics Format Warnings",
    manageTimeSettings: "Bestuur Tyd Instellings",
    markDanmuAsSpoiler: "Merk Danmu soos Spoiler",
    markdownNoteSaved: "Markdown note gestoor!",
    markedAsNotInterested: "Marked soos Nie Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder opname is nie ondersteun op hierdie browser.",
    minimizeToMiniplayer: "Minimaliseer na Miniplayer",
    musicOst: "Musiek / OST",
    newText: "Nuwe",
    nextEpisode: "Volgende episode",
    noCastDevicesFoundOnCurrent: "Geen Cast toestelle gevind op current netwerk.",
    noClipsPublishedYet: "Geen knipsels published nog",
    noInstrumentalAudioTrackProvidedBy: "Geen instrumental oudio sneller provided deur die skepper.",
    noLiveShortsRightNow: "Geen Regstreeks Kort video's Regs Nou",
    noLyricsTrackYet: "Geen lyrics sneller nog",
    noMessagesInTheWaitingRoom: "Geen messages in die wag room nog. Say hallo na die skepper en ander kykers!",
    noNativeCastReceiverAvailableIn: "Geen native Cast receiver beskikbaar in hierdie WebView.",
    noShortsFromFollowedChannelsYet: "Geen Kort video's van Followed Kanale Nog",
    noSyncedLyricsHaveBeenAdded: "Geen synced lyrics het been added na hierdie video nog.",
    noValidTimestampedLyricLinesFound: "Geen geldig timestamped lyric lines gevind in hierdie sneller.",
    noXRayCardsMatchYour: "Geen X-Ray cards match jou filter.",
    notInterested: "Nie interested",
    noteTheCreatorHasNotUploaded: "Note: Die skepper het nie uploaded 'n dedicated instrumental oudio sneller vir hierdie video nog.",
    nowShowing: "Nou SHOWING",
    onlyTheVideoOwnerCanEdit: "Slegs die video eienaar kan redigeer amptelik X-Ray cards.",
    onlyTheVideoOwnerCanModerate: "Slegs die video eienaar kan moderate X-Ray kaart suggestions.",
    openAnyVideoAndPressThe: "Open enige video en druk die Knipsel knoppie in die speler na trim 'n 5–60 tweede segment.",
    openSourceVideo: "Open Source Video",
    oorspronklike: "Oorspronklik",
    originalAudio: "Oorspronklik oudio",
    originalAudio_2: "Oorspronklik Oudio",
    originalBy: "Oorspronklik deur ",
    originalVideo: "Oorspronklik Video",
    originalVideoResolutionStream: "Oorspronklik video resolusie stream",
    ownerDisabledCapturesForThisVideo: "Eienaar disabled captures vir hierdie video.",
    pauseVideo: "Pause video",
    pictureInPictureIsDisabledIn: "Prent-in-Prent is disabled in Terugspeel Instellings.",
    pictureInPictureUnavailable: "Prent-in-Prent nie beskikbaar nie",
    playClipSegment: "Speel Knipsel Segment",
    playShort: "Speel Kort",
    playVideo: "Speel video",
    playbackEnded: "Terugspeel ended.",
    playbackFeedbackSubmitted: "Terugspeel terugvoer submitted!",
    playbackPosition: "Terugspeel position",
    playerSettings: "Speler instellings",
    playingVideo: "Playing video.",
    position: "Position",
    premiereLive: "Premiere Regstreeks",
    premiereWaitingRoom: "PREMIERE Wag ROOM",
    preparingMedia: "Berei voor media...",
    quickShare: "Quick Deel",
    readyToScanForRemotePlayback: "Ready na scan vir Remote Terugspeel / external vertoon.",
    recordedLoopOutputIsEmptyEnsure: "Opgeneem lus uitvoer is leeg. Ensure die video is playing en supports CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Verwerp deur video eienaar.",
    releaseToMinimize: "Release na Minimaliseer",
    resetLyricsOffset: "Herstel lyrics offset",
    resizeSignLanguageWindow: "Resize teken taal venster",
    restart: "Restart",
    retakeFrame: "Retake Raam",
    revealClip: "Onthul Knipsel",
    revealVideo: "Onthul Video",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Geskeduleerde premiere:",
    screenLockedTapLockToUnlock: "Skerm locked. Tik sluit na ontsluit.",
    screenshotFrame: "Screenshot raam",
    screenshotQuickSharingIsActive: "Screenshot Quick Sharing is aktief",
    searchCharactersVoiceActorsMusicOr: "Soek characters, stem actors, musiek, of trivia...",
    searchClipTitleSourceVideoOr: "Soek knipsel titel, source video, of skepper...",
    searchClips: "Soek knipsels",
    searchShorts: "Soek Kort video's",
    searchTitleCreatorOrTag: "Soek titel, skepper, of #tag...",
    segments: "Segments",
    selectAudioTrack: "Kies Oudio Sneller",
    selectLyricsTrack: "Kies lyrics sneller",
    selectSubtitles: "Kies Onderskrifte",
    send: "Stuur",
    sendComment: "Stuur opmerking",
    sendFeedback: "Stuur terugvoer",
    sendShortsFeedback: "Stuur Kort video's Terugvoer",
    sent: "Sent!",
    settingsMenu: "Instellings kieslys",
    shareClip: "Deel knipsel",
    shortDescription: "Kort Beskrywing",
    shortNotFound: "Kort Nie Gevind",
    shortSubtitleOptionalEGCv: "Kort onderskrif (optional, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Kort X-Ray kaart beskrywing is vereis.",
    shortsOptions: "Kort video's opsies",
    shortsVideoOptions: "Kort video's Video Opsies",
    showAllShorts: "Wys Alle Kort video's",
    showScreafUi: "Wys Skerm UI",
    showShort: "Wys Kort",
    showUi: "Wys UI",
    sign: "Teken",
    signInToBlock: "Teken in na block",
    signInToFollow: "Teken in na volg",
    signInToLikeClips: "Teken in na soos knipsels.",
    signInToReact: "Teken in na react",
    signInToReport: "Teken in na rapporteer",
    signInToSaveStoryChoices: "Teken in na stoor story choices.",
    signInToSendPremiereChat: "Teken in na stuur Premiere klets.",
    signInWithAnActiveAccount: "Teken in met 'n aktief rekening na bestuur X-Ray cards.",
    signInWithAnActiveAccount_2: "Teken in met 'n aktief rekening na dien in 'n X-Ray kaart suggestion.",
    signLanguageInterpreter: "Teken Taal Interpreter",
    signLanguageWindowUseArrowKeys: "Teken Taal venster (gebruik arrow keys na move)",
    skip: "Skip",
    sleepModeActiveAutoPlayPaused: "Sleep Modus aktief — outo-speel paused.",
    sleepTimerFinishedPlaybackPaused: "Sleep timer klaar, terugspeel paused.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard aktief — tik video na onthul",
    spoilerGuardIsHidingThisShort: "Spoiler Guard is hiding hierdie Kort na protect jou viewing experience.",
    spoilerHeavyVideo: "Spoiler-Heavy Video",
    startS: "Begin (s)",
    startAndEndTimesMustBe: "Begin en end times moet wees non-negative numbers.",
    stopLoop: "Stop Lus",
    style: "Style:",
    subOff: "Sub Off",
    submitToModerationQueue: "Dien in na Moderation Queue",
    submittingSuggestion: "Submitting Suggestion...",
    subtitleFeedback: "Onderskrif Terugvoer",
    subtitleFeedbackSent: "Onderskrif terugvoer sent!",
    subtitlesChanged: "Onderskrifte changed.",
    subtitlesOff: "Onderskrifte off",
    suggestCard: "Suggest Kaart",
    suggestXRayCardToCreator: "Suggest X-Ray Kaart na Skepper",
    switchToVideo: "Skakelaar na Video",
    switchedBackToOriginalVocals: "Switched terug na oorspronklik vocals",
    switchedToOriginalAudioText: "Switched na oorspronklik oudio & text",
    syncAdjustment: "Sinkroniseer Adjustment",
    syncedLyricsKaraoke: "Synced Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Synced Lyrics & Karaoke Modus",
    tapPlayToStartPlayback: "Tik Speel na begin terugspeel",
    tapToReveal: "Tik na onthul",
    tapToRevealClip: "Tik na Onthul Knipsel",
    tapToRevealThisXRay: "Tik na onthul hierdie X-Ray info",
    theVideoOwnerDisabledFrameLoop: "Die video eienaar disabled raam & lus capture vir hierdie video.",
    theaterMode: "Teater Modus",
    thisSdhSubtitleTrackHasA: "Hierdie SDH onderskrif sneller het 'n corrupted of ongeldig tydstempel format.",
    thisVideoDoesNotHaveAny: "Hierdie video does nie het enige onderskrif taal snellers nog.",
    thisVideoIsMarkedAsSpoiler: "Hierdie video is marked soos spoiler-heavy deur its skepper.",
    thisVideoOnlyProvidesOriginalAudio: "Hierdie video slegs provides oorspronklik oudio met geen extra dubbing oudio snellers.",
    thisWebviewDoesNotExposeNative: "Hierdie WebView does nie expose native Remote Terugspeel API. Kopieer die skakel onder na open op 'n TV of external speler.",
    timeCapsuleCancelled: "Tyd capsule gekanselleer.",
    timeCapsuleScheduled: "Tyd capsule geskeduleerde!",
    timeCapsuleUpdated: "Tyd capsule updated.",
    toChat: "Na Klets",
    toggleSignLanguagePip: "Skakel Teken Taal PiP",
    toggleSubtitles: "Skakel onderskrifte",
    translation: "Vertaling",
    trending: "Trending",
    tryAgain: "Probeer Weer",
    unavailable: "Nie beskikbaar nie",
    unlockScreen: "Ontsluit skerm",
    unlockViaLevelOrCoinShop: "Ontsluit via Vlak of Munt Winkel",
    unlockWithPin: "Ontsluit met Speld",
    unmute: "Ontdemp",
    upNext: "Op Volgende",
    uploaded: "Uploaded",
    verifiedCreator: "Geverifieer Skepper",
    verifyPinExtend: "Verify Speld & Extend",
    videoEnded: "Video ended",
    videoFailedToLoadCheckConnection: "Video het misluk na laai. Kontroleer verbinding of herlaai.",
    videoFramePreview: "Video raam voorskou",
    videoIsNotReadyToCapture: "Video is nie ready na capture.",
    videoLoopSaved: "Video lus gestoor.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video paused",
    videoPaused_2: "Video paused.",
    videoPlaying: "Video playing",
    videoQuality: "Video gehalte",
    videoSceneXRay: "Video Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Video source does nie allow canvas opname (CORS).",
    videoSourceIsRestrictedByCors: "Video source is beperk deur CORS so die raam cannot wees exported.",
    viewOriginal: "Aansig Oorspronklik",
    viewReset: "Aansig Herstel",
    vocalsOffInstrumental: "Vocals: Off (Instrumental)",
    voiceActor: "Stem Actor",
    volume: "Volume",
    waitingRoomActive: "Wag Room Aktief",
    watchFull: "Kyk Volle",
    watchLater: "Kyk later",
    watchOnKurotube: "Kyk op KuroTube",
    watchPartyRoom: "Kyk Party Room",
    watching: "kyk",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Sal pause by end van episode",
    writeAComment: "Write 'n opmerking...",
    writeALiveChatMessage: "Write 'n regstreeks klets boodskap...",
    xRayCardSuggestionNotFound: "X-Ray kaart suggestion nie gevind.",
    xRayCardSuggestionSentTo: "X-Ray kaart suggestion sent na skepper resensie queue.",
    xRayCardTitleIsRequired: "X-Ray kaart titel is vereis.",
    xRayCardTitleMustBe: "X-Ray kaart titel moet wees 80 characters of fewer.",
    xRayVideoInfo: "X-Ray Video Info",
  },
  downloads: {
    allOfflineVideosRemoved: "Alle vanlyn af videos removed",
    allOfflineVideosWereRemovedDownload: "Alle vanlyn af videos were removed. Laai af jou gunsteling videos na kyk sonder mobile data.",
    deleteAllDownloadedVideos: "Vee uit alle downloaded videos?",
    downloadPausedBecauseDownloadOverWi: "Laai af paused because \"Download oor Wi-Fi only\" is enabled op 'n cellular verbinding.",
    downloaded: "Downloaded",
    downloads: "Aflaaie",
    fileSize: "Lêer Grootte",
    formatCodec: "Format & Codec",
    free: "Gratis",
    internalAppStorage: "Internal Toep Berging",
    loadingMoreDownloadedVideos: "Laai... meer downloaded videos...",
    manage: "Bestuur",
    noDownloadedVideosYet: "Geen Downloaded Videos Nog",
    noOfflineVideosToPlay: "Geen vanlyn af videos na speel",
    offlineDemoDownloadsRestored: "Vanlyn af demo aflaaie restored",
    offlineFileDetails: "Vanlyn af Lêer Besonderhede",
    offlineVideoOptions: "Vanlyn af video opsies",
    playAll: "Speel Alle",
    playOfflineVideo: "Speel Vanlyn af Video",
    playingOffline: "Playing vanlyn af",
    removeFromOfflineStorage: "Verwyder van Vanlyn af Berging",
    restoreOfflineDemoCollection: "Herstel Vanlyn af Demo Collection",
    smartRecommendedDownloads: "Slim Aanbevole Aflaaie",
    storage: "Berging",
    targetQuality: "Target Gehalte",
    title: "Titel",
    videosBelowCanBePlayedAnytime: "Videos onder kan wees played anytime sonder internet verbinding of mobile data.",
    wiFiOnlyOn: "Wi-Fi Slegs Op",
    yesDeleteAll: "Yes, Vee uit Alle",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Voeg by",
    addWatchlist: "+ Voeg by Watchlist",
    msg_1Hour: "+1 Hour",
    msg_30Coins: "+30 Munte",
    msg_1TapFill: "1-Tik Fill",
    msg_100Completed: "100% voltooi",
    msg_15Seconds: "15 sekondes",
    msg_2DaysAgo: "2 dae gelede",
    msg_25VotingOptions: "2–5 voting opsies",
    msg_30Seconds: "30 sekondes",
    msg_5DaysAgo: "5 dae gelede",
    msg_5Seconds: "5 sekondes",
    msg_60Seconds: "60 sekondes",
    accept: "Accept",
    acceptRequest: "Accept versoek",
    accountIsRestricted: "Rekening is beperk.",
    activeTitles: "Aktief Titles",
    addAShortNoteOptional: "Voeg by 'n kort note (optional)...",
    addChannels: "Voeg by Kanale",
    addPoll: "Voeg by poll",
    addToCategory: "Voeg by na kategorie",
    addToPlaylist: "Voeg by na Speellys",
    addYourQuoteComment: "Voeg by jou quote opmerking...",
    addedToWatchLater: "Added na Kyk Later",
    airing: "AIRING",
    airingNow: "Airing Nou",
    allHours: "Alle Hours",
    allSubscriptions: "Alle subscriptions",
    allowFollowersToParticipateBySending: "Allow volgers na participate deur sending posts en antwoorde",
    allowFollowersToSubmitPostsIn: "Allow volgers na dien in posts in jou Posts oortjie",
    analytics: "Ontleding",
    animatedGifBannerUploaded: "Animated GIF banier uploaded!",
    animationAndSeriesCollectionsCuratedBy: "Animasie en reeks versamelings curated deur die skepper.",
    animeSeries: "Anime / Reeks",
    animeFanClubsCuratedTopicsChat: "Anime fan clubs, curated topics, klets rooms & kyk party events.",
    appearanceIdentityStudioLinks: "Voorkoms, identiteit & ateljee links",
    approved50Exp: "Goedgekeur (+50 EXP)",
    archiveChat: "Archive klets",
    attachImage: "Heg aan beeld",
    attachKurotubeVideo: "Heg aan KuroTube video",
    attachPhoto: "Heg aan photo",
    attachVideo: "Heg aan video",
    attachedVideo: "Attached video",
    attachment_2: "Attachment",
    audioDubbing: "Oudio Dubbing",
    autoPublish: "Outo-publiseer",
    autoPublishSchedule: "Outo-Publiseer Skedule",
    automaticallySyncedForEveryVideoAnd: "Outomaties synced vir elke video en Kort jy kyk.",
    avatarUpdated: "Avatar updated!",
    backToCircleDirectory: "Terug na Circle Directory",
    backToMessagesList: "Terug na messages list",
    backToProfileMenu: "Terug na Profiel Kieslys",
    backToSeriesHub: "Terug na Reeks Hub",
    backToToday: "Terug na Vandag",
    banFromCircle: "Ban van Circle",
    bannedMembers: "Banned Members",
    bannerSafeArea: "Banier Veilig Area",
    beFriendlyRespectFellowMembersNo: "Wees friendly & respect fellow members\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Wees friendly en respect fellow members.",
    blockUser: "Block gebruiker",
    bookmarkFavoriteTimestamp: "Boekmerk gunsteling tydstempel",
    bookmarkMomentStartSec: "Boekmerk Moment Begin (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Gaan forge those trending opmerkings!",
    broadcasts: "broadcasts",
    byPopularity: "Deur popularity",
    calendar: "Calendar",
    cannotSanctionTheCircleOwner: "Cannot sanction die Circle eienaar.",
    cannotSendMessageDueToAn: "Cannot stuur boodskap due na 'n aktief block.",
    cannotStartAConversationBecauseOne: "Cannot begin 'n conversation because een party geblokkeer die ander.",
    canvasIsUnavailableInNonBrowser: "Canvas is nie beskikbaar nie in non-browser environment.",
    capsuleTimezone: "Capsule timezone",
    categories: "Categories",
    categoriesMenu: "Categories kieslys",
    categoriesOfChannels: "Categories van kanale",
    categorizeThisChannelForEasierAccess: "Categorize hierdie kanaal vir easier toegang",
    categoryDeleted: "Kategorie deleted.",
    categoryFilter: "Kategorie filter:",
    categoryNameCannotBeEmpty: "Kategorie naam cannot wees leeg.",
    categoryOptions: "Kategorie opsies",
    categoryTitle: "Kategorie titel...",
    categoryUpdated: "Kategorie updated!",
    ch: "ch",
    changeBanner: "Change Banier",
    changeWatchlistStatus: "Change watchlist status",
    channelBannerUpdated: "Kanaal banier updated!",
    channelBio: "Kanaal Bio",
    channelBioMax3000Words: "Kanaal bio max 3000 words",
    channelCategoriesUpdated: "Kanaal categories updated!",
    channelClub: "Kanaal Club",
    channelCommunityLinkCopiedToClipboard: "Kanaal gemeenskap skakel copied na clipboard!",
    channelDisplayName: "Kanaal vertoon naam",
    channelIdentity: "Kanaal Identiteit",
    channelLinkCopiedToClipboard: "Kanaal skakel copied na clipboard!",
    channelName: "Kanaal Naam",
    channelNameCannotBeEmpty: "Kanaal naam cannot wees leeg",
    channelNotFound: "Kanaal Nie Gevind",
    channelSavedToCategory: "Kanaal gestoor na kategorie!",
    channelUrl: "Kanaal URL",
    channels: "kanale",
    channelsSelected: "kanale selected",
    channelsYouFollowAreHiddenFrom: "Kanale jy volg is hidden van visitors",
    chatAttachment: "Klets attachment",
    chatRoomIsQuietSayHello: "Klets room is quiet. Say hallo na members!",
    chatRoomModerationRules: "Klets Room Moderation & Rules",
    chatRooms: "Klets Rooms",
    choosePhotoFromDevice: "Kies photo van toestel",
    chooseVideoToSend: "Kies Video na Stuur",
    circleBanRemoved: "Circle ban removed.",
    circleCategory: "Circle Kategorie",
    circleInviteCode: "Circle Invite Kode",
    circleModerationSettingsSaved: "Circle moderation instellings gestoor!",
    circleName: "Circle Naam",
    circleNameIsRequired: "Circle naam is vereis.",
    circleNotFound: "Circle nie gevind.",
    circleOwnerCannotLeaveBeforeDeleting: "Circle eienaar cannot leave voor vee uit of transferring ownership.",
    circleRules: "Circle Rules",
    circleRules1PerLine: "Circle Rules (1 per line)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim episode vertaling of stem-dubbing quests, laai op jou sneller, en verdien guild bounties upon skepper approval.",
    claimedBy: "Claimed deur",
    classicBroadcastAlmanac: "Classic Uitsending Almanac",
    clipsMoments: "Knipsels & Moments",
    closeComposer: "Sluit composer",
    closeForm: "Sluit vorm",
    closeImage: "Sluit beeld",
    closeOptions: "Sluit opsies",
    closePreview: "Sluit Voorskou",
    collapseReplies: "Vou toe antwoorde",
    collectionOfVideosYouHaveLiked: "Collection van videos jy het gehou van.",
    commentCannotBeEmpty: "Opmerking cannot wees leeg.",
    commentOptions: "Opmerking opsies",
    commentsDanmaku: "Opmerkings / Danmaku",
    commentsAreTurnedOffByThe: "Opmerkings is turned off deur die skepper vir hierdie video.",
    communityRequested: "Gemeenskap requested",
    communityScoreDistribution: "Gemeenskap Score Distribution",
    communitySettings: "Gemeenskap instellings",
    completed: "Voltooi",
    connectedLinks: "Connected Links",
    contextNoteOrTranslationStyle: "Context note of vertaling style...",
    contributionNotFound: "Contribution nie gevind.",
    contributionsAreDisabledByTheVideo: "Contributions is disabled deur die video eienaar.",
    conversationArchived: "Conversation archived.",
    conversationNotFound: "Conversation nie gevind.",
    conversations: "Conversations",
    copyInviteCode: "Kopieer invite kode",
    create: "Skep",
    createCategory: "Skep kategorie",
    createCircle: "Skep Circle",
    createGroup: "Skep Groep",
    createGroupChat: "Skep groep klets",
    createGroupChatMax50: "Skep Groep Klets (Max 50)",
    createNewChatRoom: "Skep Nuwe Klets Room",
    createNewCommunityCircle: "Skep Nuwe Gemeenskap Circle",
    createNewPlaylist: "Skep nuwe speellys",
    createPoll: "Skep poll",
    createPoll_2: "Skep Poll",
    createPost: "Skep plasing",
    createTrackQuest: "Skep Sneller Quest",
    createYourFirstCircleForAnime: "Skep jou eerste Circle vir anime, discussion topics, of kanaal fan clubs!",
    creatorViewerOnKurotube: "Skepper & viewer op KuroTube.",
    creatorLiveStreamsWillAppearHere: "Skepper regstreeks streams sal appear hier outomaties.",
    creatorQuickTemplates: "Skepper Quick Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-seisoen episodes, outo-tracked vordering, en watchlist bestuur.",
    curatedVideoAndAnimationCreatorOn: "Curated video en animasie skepper op KuroTube.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline versoek",
    deleteCategory: "Vee uit kategorie",
    deleteComment: "Vee uit opmerking",
    deleteMessage: "Vee uit boodskap",
    deletePost: "Vee uit Plasing",
    demoteToMember: "Demote na lid",
    describeTheFocusOfThisCircle: "Describe die focus van hierdie circle...",
    directMessages: "Direct Messages",
    discoverSeries: "Ontdek Reeks",
    discussion: "Discussion",
    discussionPosted: "Discussion posted!",
    dislikeComment: "Dislike opmerking",
    dismissCard: "Dismiss kaart",
    doesNotMeetSyncOrAudio: "Does nie meet sinkroniseer of oudio gehalte standards nog.",
    downloadPausedBecauseDownloadOverWi: "Laai af paused because \"Download oor Wi-Fi only\" is enabled op cellular netwerk.",
    downloadPausedBecauseDownloadOverWi_2: "Laai af paused because \"Download oor Wi-Fi only\" modus is aktief op cellular netwerk.",
    downloadPngMemoryCard: "Laai af PNG memory kaart",
    downloadVideoSaveOffline: "Laai af Video (Save Vanlyn af)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing oudio format moet wees .mp3, .wav, .ogg, .webm, .m4a, of .mp4.",
    dynamicPost: "Dynamic Plasing",
    earlier: "Earlier",
    editCategory: "Redigeer kategorie",
    editCategory_2: "Redigeer Kategorie",
    editChannel: "Redigeer Kanaal",
    editMessage: "Redigeer boodskap",
    editPost: "Redigeer plasing",
    editPost_2: "Redigeer Plasing",
    editTimeCapsule: "Redigeer Tyd Capsule",
    edited: "edited",
    editingMessage: "Editing boodskap...",
    emojiReaction: "Emoji reaction",
    enterACircleInviteCode: "Voer in 'n Circle invite kode.",
    episodeTitleAndReferenceVideoAre: "Episode titel en reference video is vereis.",
    episodes: "episodes",
    episodesWatched: "episodes gekyk",
    eventNotFound: "Event nie gevind.",
    eventTitle: "Event Titel",
    exampleMangaSpoilers: "example: manga-spoilers",
    exampleMechaAnimeFanClub: "Example: Mecha Anime Fan Club",
    exampleSpecialEpisodeWatchParty: "Example: Special Episode Kyk Party",
    exploreCircles: "Verken Circles",
    exploreVideos: "Verken Videos",
    failedToCreateCircle: "Het misluk na skep Circle.",
    failedToCreateEvent: "Het misluk na skep event.",
    failedToCreateGroup: "Het misluk na skep groep.",
    failedToCreateQuestRequest: "Het misluk na skep quest versoek.",
    failedToCreateRoom: "Het misluk na skep room.",
    failedToExportMemoryCard: "Het misluk na export memory kaart.",
    failedToGenerateMemoryPng: "Het misluk na generate memory PNG.",
    failedToImportPlaylistsJson: "Het misluk na import speellyste JSON.",
    failedToInitialize2dCanvasContext: "Het misluk na initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Het misluk na plasing reeks discussion.",
    failedToProcessAvatar: "Het misluk na process avatar: ",
    failedToProcessBanner: "Het misluk na process banier: ",
    failedToProcessQuestClaim: "Het misluk na process quest claim.",
    failedToQuoteRepost: "Het misluk na quote repost.",
    failedToRenderMemoryCardPreview: "Het misluk na render memory kaart voorskou.",
    failedToRepost: "Het misluk na repost.",
    failedToSavePost: "Het misluk na stoor plasing.",
    failedToSaveProfile: "Het misluk na stoor profiel",
    failedToSaveSettings: "Het misluk na stoor instellings.",
    failedToSendChatRoomMessage: "Het misluk na stuur klets room boodskap.",
    failedToSendComment: "Het misluk na stuur opmerking.",
    failedToSendMessage: "Het misluk na stuur boodskap.",
    failedToSendToThisUser: "Het misluk na stuur na hierdie gebruiker.",
    failedToShareVideoToChat: "Het misluk na deel video na klets.",
    failedToUnfollow: "Het misluk na ontvolg",
    failedToUpdateFollowStatus: "Het misluk na opdatering volg status",
    failedToUpdateMembership: "Het misluk na opdatering lidmaatskap.",
    failedToUpdateWatchlist: "Het misluk na opdatering watchlist.",
    fanForum: "Fan Forum",
    fanForumOpenFollowersCanAlso: "Fan Forum Open — volgers kan also skep posts.",
    featuredAnimatedSeriesOnKurotube: "Uitgestalte animated reeks op KuroTube.",
    featuredPostPinnedToTop: "Uitgestalte plasing pinned na bo",
    flashbackOfWatchedVideosMomentClips: "Flashback van gekyk videos, moment knipsels & badges van vorige years",
    followAtLeast1SeriesFirst: "Volg by least 1 reeks eerste na export schedules na jou calendar (.ics).",
    followCreatorsFirstToAddThem: "Volg creators eerste na voeg by them na 'n kategorie.",
    followThisChannel: "volg hierdie kanaal",
    followYourFavoriteCreatorsBelowSo: "Volg jou gunsteling creators onder so they appear regs in jou subscriptions list en categories.",
    followedChannelsHaveNoVideoUploads: "Followed kanale het geen video oplaaie nog.",
    followerDiscussionForum: "Volger Discussion Forum",
    followerPostsEnabled: "Volger posts enabled",
    followersFollowingListIsPrivatePer: "Volgers & volg list is privaat per privaatheid instellings.",
    followingSeries: "Volg reeks!",
    fullSchedule: "Volle Skedule",
    gallery: "Galery",
    generalTopic: "Algemeen Topic",
    generateNewCode: "Generate nuwe kode",
    group: "Groep",
    groupChat: "Groep Klets",
    groupChatNameIsRequired: "Groep klets naam is vereis.",
    groupChatName: "Groep klets naam...",
    groupChatsSupportUpTo50: "Groep chats ondersteuning op na 50 members.",
    haveAnInviteCodeEnterCode: "Het 'n invite kode? Voer in kode...",
    hideFollowingList: "Versteek Volg List",
    hideSceneStrip: "Versteek Scene Strip",
    hideSpoilers: "Versteek Spoilers",
    highQualityAnimationMusicVideoAnd: "High-gehalte animasie, musiek video, en independent documentary kanaal.",
    history: "Geskiedenis",
    historyOptions: "Geskiedenis opsies",
    image: "Beeld",
    imagePreview: "Beeld voorskou",
    importJson: "Import JSON",
    inProgress: "In Vordering",
    incognitoModeIsActiveCurrentWatches: "Incognito Modus is aktief: current watches en Privaat Vault items is nooit added na Memories.",
    incomingMessageRequests: "Incoming Boodskap Requests",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative kanaal op KuroTube showcasing oorspronklik animasie, J-pop musiek videos, agter-die-scenes documentaries, en exclusive visual works.",
    interactionVisibility: "Interaction & Sigbaarheid",
    invalidChatRoomName: "Ongeldig klets room naam.",
    invalidReleaseTime: "Ongeldig release tyd.",
    invalidSeasonForThisSeries: "Ongeldig seisoen vir hierdie reeks.",
    inviteCodeIsInvalidOrExpired: "Invite kode is ongeldig of verval.",
    inviteCodeUpdated: "Invite kode updated.",
    isNotSomeoneYouFollowAccept: "is nie someone jy volg. Accept boodskap versoek?",
    isTyping: "is typing...",
    join: "Join",
    joinRequestSentToModerators: "Join versoek sent na moderators!",
    joinRequests: "Join Requests",
    joinRoom: "Join Room",
    joinThisCircleFirstToSend: "Join hierdie Circle eerste na stuur messages.",
    joinedOnOct142025: "Joined op Oct 14, 2025",
    k: "K",
    kickMember: "Kick lid",
    kidsProfileName: "Kids profiel naam...",
    kurotubeStickers: "KuroTube Stickers",
    kurotubeUser: "KuroTube Gebruiker",
    languageAndSubtitleSupportIsAvailable: "Taal en onderskrif ondersteuning is beskikbaar in Indonesian, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, en Russian.",
    languageAndTrackLabelAreRequired: "Taal en sneller etiket is vereis.",
    languageCodeIsRequired: "Taal kode is vereis.",
    latest: "Nuutste",
    latestAnimation: "Nuutste Animasie",
    levelTier: "Vlak Tier",
    library: "Biblioteek",
    liked: "Gehou van",
    likedClip: "Gehou van Knipsel",
    likedVideos: "Gehou van videos",
    likedVideos_2: "Gehou van Videos",
    linkCopied: "Skakel copied!",
    linkVideo: "Skakel video",
    links: "Links",
    loadingChannel: "Laai... Kanaal...",
    loadingCircle: "Laai... Circle...",
    loadingCircles: "Laai... Circles...",
    loadingComments: "Laai... opmerkings...",
    loadingMemoriesArchive: "Laai... memories archive...",
    loadingQuestBoard: "Laai... quest board...",
    loadingSchedule: "Laai... skedule...",
    loadingSeries: "Laai... reeks...",
    m: "M",
    managePlaylistsInStudio: "Bestuur Speellyste in Ateljee",
    markAsSpoiler: "Merk soos Spoiler",
    markCommentAsSpoiler: "Merk opmerking soos spoiler",
    markWatched: "Merk Gekyk",
    maximum9ImagesPerPost: "Maksimum 9 beelde per plasing.",
    maximumGifFileSizeIs15: "Maksimum GIF lêer grootte is 15 MB",
    member: "Lid",
    memberBannedFromCircle: "Lid banned van Circle.",
    memberKicked: "Lid kicked.",
    members: "Members",
    membersList: "Members List",
    memoriesCategoryFilter: "Memories kategorie filter",
    memoriesTimezone: "Memories timezone",
    memoryCardIsReadyToShare: "Memory kaart is ready na deel!",
    memoryCardSharingCancelled: "Memory kaart sharing gekanselleer.",
    message: "Boodskap",
    messageFilteredSmartFilterBlockedWords: "Boodskap filtered (Smart Filter / Geblokkeer Words) — Tik na wys",
    messageRequestAccepted: "Boodskap versoek aanvaar!",
    messageRequestDeclined: "Boodskap versoek van die hand gewys.",
    messageUpdated: "Boodskap updated.",
    more: "meer",
    moreInfo: "Meer Info",
    moreOptions: "Meer opsies",
    mostRelevant: "Meeste relevant",
    mostVideos: "Meeste videos",
    mostViewed: "Meeste viewed",
    music: "Musiek",
    muteChatNotifications: "Demp klets kennisgewings",
    muteRemoved: "Demp removed.",
    muteUser: "Demp Gebruiker",
    myCircles: "My Circles",
    myClip: "My Knipsel",
    mySubmissions: "My Submissions",
    new1On1Chat: "Nuwe 1-op-1 klets",
    newCategory: "Nuwe kategorie",
    newCategory_2: "Nuwe Kategorie",
    newCategoryCreated: "Nuwe kategorie created!",
    newPlaylist: "Nuwe Speellys",
    newPost: "Nuwe Plasing",
    newRoom: "Nuwe Room",
    newestReleases: "Newest releases",
    next: "Volgende",
    nextDate: "Volgende datum",
    nextDay: "Volgende dag",
    nextMonth: "Volgende month",
    next_2: "Volgende:",
    night: "Nag",
    noCategoriesYetTapNewCategory: "Geen categories nog. Tik \"+ Nuwe category\" na skep een.",
    noChannelCategoriesYet: "Geen kanaal categories nog.",
    noChannelsInThisCategoryYet: "Geen kanale in hierdie kategorie nog.",
    noCirclesFoundYet: "Geen Circles gevind nog",
    noCommentsYetBeTheFirst: "Geen opmerkings nog. Wees die eerste na opmerking!",
    noCommentsYetBeTheFirst_2: "Geen opmerkings nog. Wees die eerste!",
    noConversationsInThisTabYet: "Geen conversations in hierdie oortjie nog.",
    noDiscussionsYet: "Geen discussions nog.",
    noEpisodesAddedToThisSeason: "Geen episodes added na hierdie seisoen nog.",
    noFollowedChannelsYet: "Geen Followed Kanale Nog",
    noHistoryMatchesYourFilters: "Geen geskiedenis matches jou filters.",
    noLiveStreamsRightNow: "Geen Regstreeks Streams Regs Nou",
    noMatchingCategories: "Geen matching categories.",
    noMatchingSeriesFound: "Geen matching reeks gevind.",
    noMessagesYet: "Geen messages nog",
    noMessagesYetStartAConversation: "Geen messages nog. Begin 'n conversation of deel jou gunsteling video!",
    noPostsInThisCategoryYet: "Geen posts in hierdie kategorie nog.",
    noPostsInThisCircleYet: "Geen posts in hierdie Circle nog.",
    noRequestsMatchingThisFilter: "Geen requests matching hierdie filter.",
    noScheduledEpisodesMatchThisFilter: "Geen geskeduleerde episodes match hierdie filter.",
    noSpamHarmfulLinksOrUnmarked: "Geen spam, harmful links, of unmarked spoilers.",
    noVideos: "Geen Videos",
    noVideosInThisCollectionYet: "Geen videos in hierdie collection nog.",
    noVideosToPlay: "Geen videos na speel",
    noWatchActivityYet: "Geen kyk aktiwiteit nog.",
    noWatchPartyEventsScheduledYet: "Geen Kyk Party events geskeduleerde nog.",
    noWatchlistItemsInThisStatus: "Geen watchlist items in hierdie status.",
    none: "Geen",
    notAuthorizedToDeleteThisMessage: "Nie authorized na vee uit hierdie boodskap.",
    notAuthorizedToEditThisPost: "Nie authorized na redigeer hierdie plasing.",
    notificationPreferenceUpdated: "Kennisgewing preference updated.",
    off0s: "Off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Oldest releases",
    onKurotube: "op KuroTube",
    onAir: "Op-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Slegs creators of admins kan bestuur reeks.",
    onlyTheCircleOwnerCanChange: "Slegs die Circle eienaar kan change moderator roles.",
    onlyTheCircleOwnerOrModerators: "Slegs die Circle eienaar of moderators kan perform hierdie action.",
    onlyTheClaimerOrAnAdmin: "Slegs die claimer of 'n admin kan release hierdie claim.",
    onlyTheVideoOwnerCanChange: "Slegs die video eienaar kan change contribution toestemmings.",
    onlyTheVideoOwnerOrAn: "Slegs die video eienaar of 'n admin kan approve/reject hierdie contribution.",
    openHistory: "Open Geskiedenis",
    openVideoDetails: "Open Video Besonderhede",
    originalPostNotFound: "Oorspronklik plasing nie gevind.",
    pauseHistory: "Pause Geskiedenis",
    pendingApproval: "Hangende Approval",
    personalized: "Personalized",
    photo: "Photo",
    photoGallery: "Photo Galery",
    pin: "Speld",
    pinChat: "Speld klets",
    pinPost: "Speld plasing",
    planToWatch: "Plan na Kyk",
    playAll: "Speel alle",
    playInShorts: "Speel in Kort video's",
    playNow: "Speel nou",
    playlistMenu: "Speellys kieslys",
    playlistName: "Speellys naam...",
    playlistOptions: "Speellys opsies",
    playlistTitle: "Speellys Titel",
    playlistsExportedToJson: "Speellyste exported na JSON!",
    pleaseSignInFirstToSave: "Asseblief teken in eerste na stoor na watchlist.",
    pleaseSignInFirstToSubmit: "Asseblief teken in eerste na dien in 'n contribution.",
    pleaseSignInFirst: "Asseblief teken in eerste.",
    pleaseSignInToFollowThis: "Asseblief teken in na volg hierdie reeks.",
    pleaseSignInToMarkEpisodes: "Asseblief teken in na merk episodes.",
    pleaseSignInToSubmitA: "Asseblief teken in na dien in 'n rating.",
    pollNotFound: "Poll nie gevind.",
    postContainsSpoilers: "Plasing Contains Spoilers",
    postContentCannotBeEmpty: "Plasing inhoud cannot wees leeg.",
    postDeleted: "Plasing deleted.",
    postLinkCopiedToClipboard: "Plasing skakel copied na clipboard",
    postLinkCopied: "Plasing skakel copied!",
    postNewQuest: "Plasing Nuwe Quest",
    postNotFound: "Plasing nie gevind.",
    postOptions: "Plasing opsies",
    postPinnedToTopOfFeed: "Plasing pinned na bo van voer",
    postPinned: "Plasing pinned.",
    postScheduledForAutomaticPublishing: "Plasing geskeduleerde vir automatic publishing.",
    postUpdated: "Plasing updated.",
    posting: "Posting...",
    posts: "Posts",
    prev: "Prev",
    previousDate: "Vorige datum",
    previousDay: "Vorige dag",
    previousMonth: "Vorige month",
    privateApprovalCode: "Privaat (Approval / Kode)",
    privateFollowingList: "Privaat Volg List",
    privateVideos: "Privaat videos",
    profileAndChannelUpdated: "Profiel en kanaal updated!",
    publicInstantJoin: "Publiek (Instant Join)",
    publicOpenForum: "Publiek • Open Forum",
    publicVideos: "Publiek videos",
    publish: "Publiseer",
    publishEvent: "Publiseer Event",
    publishFailed: "Publiseer Het misluk",
    publishRequest: "Publiseer Versoek",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Dien in jou sneller.",
    questRequestPublished: "Quest versoek published!",
    quoteRepostPublished: "Quote repost published!",
    ratingScoreMustBeBetween1: "Rating score moet wees tussen 1 en 10.",
    ratings: "ratings",
    recentConversations: "Recent Conversations",
    recentlyAdded: "Onlangs added",
    recentlyFollowed: "Onlangs followed",
    recentlySubscribed: "Onlangs subscribed",
    referenceVideoNotFoundInDatabase: "Reference video nie gevind in database.",
    refreshMemories: "Verfris memories",
    rejectionNote: "Rejection note:",
    relatedZone: "Related Zone",
    releaseCalendar: "Release Calendar",
    releaseScheduleNotFound: "Release skedule nie gevind.",
    release: "Release:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind My",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Reminder enabled! Jy sal wees notified wanneer it releases.",
    reminderRemoved: "Reminder removed.",
    reminderTurnedOff: "Reminder turned off.",
    removeAttachedVideo: "Verwyder attached video",
    removeFromHistory: "Verwyder van geskiedenis",
    removeFromHistory_2: "Verwyder van Geskiedenis",
    removeLink: "Verwyder skakel",
    removeNewImage: "Verwyder nuwe beeld",
    removeOption: "Verwyder option",
    removedFromWatchHistory: "Removed van kyk geskiedenis",
    removedFromWatchLater: "Removed van Kyk Later",
    reply: "Antwoord",
    replyAdded: "Antwoord added",
    replyToMessage: "Antwoord na boodskap",
    replyingTo: "Replying na",
    reportCircle: "Rapporteer Circle",
    reportMessage: "Rapporteer boodskap",
    reportPost: "Rapporteer Plasing",
    repost: "Repost",
    repostPreview: "Repost voorskou",
    repostedToFeed: "Reposted na voer!",
    requestDeclined: "Versoek van die hand gewys.",
    requestNotFound: "Versoek nie gevind.",
    requestToJoin: "Versoek na Join",
    resetDraft: "Herstel draft",
    resetDraft_2: "Herstel Draft",
    resumeHistory: "Resume Geskiedenis",
    rsvpCancelled: "RSVP gekanselleer.",
    rules1PerLine: "Rules (1 per line)",
    saveChanges: "Stoor Veranderinge",
    saveChannelToCategory: "Stoor kanaal na kategorie",
    saveChannelTo: "Stoor kanaal na...",
    saveToWatchLater: "Stoor na Kyk Later",
    savedOffline: "Gestoor vanlyn af",
    savedPlaylistsArePrivate: "Gestoor Speellyste Is Privaat",
    savedTitles: "Gestoor Titles",
    savedToWatchLater: "Gestoor na Kyk Later",
    scheduleAsTimeCapsuleConfidentialUntil: "Skedule soos Tyd Capsule (Confidential tot ontsluit)",
    schedulePost: "Skedule plasing",
    scheduleRelease: "Skedule Release",
    scheduleWatchParty: "Skedule Kyk Party",
    searchCategories: "Soek categories",
    searchCategories_2: "Soek categories...",
    searchCategory: "Soek kategorie",
    searchCircleNameOrTopic: "Soek circle naam of #topic...",
    searchConversations: "Soek conversations",
    searchConversations_2: "Soek conversations...",
    searchInChat: "Soek in klets",
    searchKurotubeVideosToAttach: "Soek KuroTube videos na heg aan...",
    searchMessagesOrVideoTitles: "Soek messages of video titles...",
    searchNameOrUsername: "Soek naam of @username...",
    searchPosts: "Soek posts",
    searchPostsOrTopics: "Soek posts of topics...",
    searchSeriesOrTag: "Soek reeks of #tag...",
    searchUsersToDm: "Soek gebruikers na DM...",
    searchVideoOrLanguage: "Soek video of taal...",
    searchVideoTitle: "Soek video titel...",
    searchVideoTitlesOrCreatorsIn: "Soek video titles of creators in geskiedenis...",
    seasonNotFound: "Seisoen nie gevind.",
    seasonTitleIsRequired: "Seisoen titel is vereis.",
    seasonsArchiveWatchlist: "Seasons Archive & Watchlist",
    selectAVideoForWatchParty: "Kies 'n video vir Kyk Party.",
    selectAtLeast1OtherMember: "Kies by least 1 ander lid na skep 'n groep klets.",
    selectOrStartAChat: "Kies of Begin 'n Klets",
    selectVideo: "Kies Video",
    sendMessage: "Stuur boodskap",
    sendRealTime1On1: "Stuur real-tyd 1-op-1 messages of skep groepe van op na 50 members met KuroTube video sharing.",
    sendRoomMessage: "Stuur room boodskap",
    seriesCatalog: "Reeks Catalog",
    seriesNotFound: "Reeks nie gevind.",
    seriesSpotlight: "Reeks SPOTLIGHT",
    seriesTitleIsRequired: "Reeks titel is vereis.",
    seriesLevelDiscussionIsSeparateFrom: "Reeks-vlak discussion is separate van individual episode opmerkings en danmaku.",
    shareAClipAnimeTheoryOr: "Deel 'n knipsel, anime theory, of jou volgende opdatering...",
    shareAPreviewTheoryOrNext: "Deel 'n voorskou, theory, of volgende opdatering...",
    shareAnnouncementsProductionClipsOrQuestions: "Deel announcements, production knipsels, of questions...",
    shareLink: "Deel Skakel",
    shareMemoryCard: "Deel memory kaart",
    sharePost: "Deel plasing",
    shareTheoriesOrSeriesLevelReview: "Deel theories of reeks-vlak resensie...",
    shareToDynamicPostsFeed: "Deel na Dynamic Posts Voer",
    shareVideoLink: "Deel Video Skakel",
    shareVideoToChatPost: "Deel Video na Klets / Plasing",
    showAllCategories: "Wys Alle Categories",
    showOrHideSceneStrip: "Wys of versteek scene strip",
    shows: "Shows",
    signInToClaimRequests: "Teken in na claim requests.",
    signInToCreateAPlaylist: "Teken in na skep 'n speellys.",
    signInToCreateASubtitle: "Teken in na skep 'n subtitle/dubbing versoek.",
    signInToDiscussThisSeries: "Teken in na discuss hierdie reeks.",
    signInToEnableReleaseReminders: "Teken in na aktiveer release reminders.",
    signInToExportFollowedSeries: "Teken in na export followed reeks calendar.",
    signInToFollowThisSeries: "Teken in na volg hierdie reeks.",
    signInToLikePosts: "Teken in na soos posts.",
    signInToManageYourWatchlist: "Teken in na bestuur jou Watchlist",
    signInToMarkEpisodeProgress: "Teken in na merk episode vordering.",
    signInToRateThisSeries: "Teken in na koers hierdie reeks.",
    signInToReviewContributions: "Teken in na resensie contributions.",
    signInToSave: "Teken in na stoor",
    signInToSaveToWatch: "Teken in na stoor na Kyk Later",
    signInToSaveToYour: "Teken in na stoor na jou watchlist.",
    signInToSendVideosTo: "Teken in na stuur videos na direct of groep chats.",
    signInToSharePosts: "Teken in na deel posts.",
    signInToUpvoteRequests: "Teken in na upvote requests.",
    signInToUpvote: "Teken in na upvote.",
    signInToViewFollowedChannels: "Teken In na Aansig Followed Kanale",
    signInToVoteInPolls: "Teken in na vote in polls.",
    signInToYourKurotubeAccount: "Teken in na jou KuroTube rekening na stuur direct messages en join real-tyd groep chats.",
    simulcastReleaseCalendar: "Simulcast Release Calendar",
    slowModeSeconds: "Slow Modus (seconds)",
    sortBy: "Sorteer deur",
    start1On1Chat: "Begin 1-op-1 Klets",
    startWatchingAnyVideoOrShort: "Begin kyk enige video of Kort — jou aktiwiteit sal appear regs hier.",
    startsAt: "Starts by",
    subProfileWithKidFriendlyContent: "Sub-profiel met kid-friendly inhoud filter",
    submitTrack: "Dien in Sneller",
    subscriptionOptions: "Intekening opsies",
    subscriptionsExportedToOpml: "Subscriptions exported na OPML",
    subscriptionsFeed: "Subscriptions Voer",
    subtitleDubbingQuestBoard: "Onderskrif & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Onderskrif lêer het geen geldig dialogue cues.",
    subtitleFormatMustBeVttSrt: "Onderskrif format moet wees .vtt, .srt, of .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Tik enige highlighted datum na inspect releases",
    tapCardForProfileFullCatalog: "Tik kaart vir profiel & volle catalog",
    targetEpisode: "Target Episode",
    targetUserNotFound: "Target gebruiker nie gevind.",
    targetVideo: "Target Video",
    targetVideoNotFound: "Target video nie gevind.",
    tellViewersAboutYourChannelAnd: "Tell kykers oor jou kanaal en laai op skedule...",
    the15MinutePostEditWindow: "Die 15-minute plasing redigeer venster het verval.",
    theAccountOwnerHasHiddenSaved: "Die rekening eienaar het hidden gestoor speellyste per their privaatheid voorkeure.",
    theChannelOwnerHasTemporarilyDisabled: "Die kanaal eienaar het tydelik disabled posts van volgers.",
    theCreatorDisabledCommunityContributionsFor: "Die skepper disabled gemeenskap contributions vir hierdie video.",
    thisRequestHasAlreadyBeenFulfilled: "Hierdie versoek het reeds been fulfilled.",
    thisUserDoesNotAcceptIncoming: "Hierdie gebruiker does nie accept incoming messages.",
    timeCapsule: "Tyd Capsule",
    timeCapsuleMode: "Tyd Capsule Modus",
    timeCapsuleUnlockTime: "Tyd capsule ontsluit tyd",
    timeCapsuleCommentContentIsLocked: "Tyd-capsule opmerking inhoud is locked tot ontsluit tyd.",
    today: "Vandag",
    toggleWatchlist: "Skakel Watchlist",
    tomorrow1200: "Môre 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Bo Opmerkings",
    topRated: "Bo Rated",
    topic: "Topic",
    topicTag: "Topic Merker",
    totalEpisodes: "Totaal Episodes",
    trackType: "Sneller Type",
    translateComment: "Translate opmerking",
    tryChangingYourSearchKeywordsOr: "Probeer changing jou soek sleutelwoorde of selecting die \"All\" filter.",
    unableToOpenConversation: "Unable na open conversation.",
    unableToOpenDmConversation: "Unable na open DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Ontvolg",
    unfollowedSeries: "Unfollowed reeks.",
    unsupportedFormatChoosePngJpgJpeg: "Nie ondersteun nie format. Kies .png, .jpg, .jpeg, .heic, of .gif",
    upTo9Images: "Op na 9 beelde",
    uploadImage: "Laai op beeld",
    user: "Gebruiker",
    videoFeed: "Video Voer",
    videoLinkCopied: "Video skakel copied!",
    videoOptions: "Video opsies",
    videoRemovedFromWatchHistory: "Video removed van kyk geskiedenis.",
    videoSentToNewChat: "Video sent na nuwe klets!",
    videoSharedToConversation: "Video shared na conversation!",
    videoSharedToDynamicPostsFeed: "Video shared na Dynamic Posts voer!",
    videosYouSavedToWatchLater: "Videos jy gestoor na kyk later.",
    videosYouWatchWillAutomaticallyAppear: "Videos jy kyk sal outomaties appear hier.",
    viewChannel: "Aansig Kanaal →",
    viewFullWeeklySchedule: "Aansig Volle Weekliks Skedule",
    viewKurowrapped: "Aansig KuroWrapped",
    viewPlaylist: "Aansig speellys",
    viewPlaylistDetails: "Aansig speellys besonderhede",
    viewSeries: "Aansig Reeks",
    viewVideo: "Aansig Video",
    viewVideoFeed: "Aansig Video Voer",
    viewer: "viewer",
    viewingFollowersList: "Viewing volgers list",
    visual: "Visual:",
    vote: "Vote",
    votes: "votes",
    votes_2: "Votes",
    watchHistory: "Kyk Geskiedenis",
    watchHistoryIsEmpty: "Kyk geskiedenis is leeg",
    watchHistoryRecordingPaused: "Kyk geskiedenis opname paused.",
    watchHistoryRecordingResumed: "Kyk geskiedenis opname resumed.",
    watchParty: "Kyk Party",
    watchPartyEventTitleIsRequired: "Kyk Party event titel is vereis.",
    watchPartyScheduleCreated: "Kyk Party skedule created!",
    watchSeries: "Kyk Reeks",
    watching: "Kyk",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist status",
    watchlistStatus_2: "Watchlist Status",
    watchlistUpdated: "Watchlist updated",
    whenYouWatchAnimeCreateHighlight: "Wanneer jy kyk anime, skep highlight knipsels, of ontsluit badges vandag, those moments sal reappear op hierdie datum volgende year.",
    wordFilterCommaSeparated: "Word Filter (comma-separated)",
    words: "words",
    writeAConfidentialMessageForThe: "Write 'n confidential boodskap vir die toekoms...",
    writeAMessageOrAttachMedia: "Write 'n boodskap of heg aan media eerste.",
    writeAMessageAttachAnImage: "Write 'n boodskap, heg aan 'n beeld, of pick 'n video na stuur.",
    writeAMessage: "Write 'n boodskap...",
    writeAReply: "Write 'n antwoord...",
    writeYourPostContentFirst: "Write jou plasing inhoud eerste",
    yesterday: "Gister",
    you: "Jy",
    youAreBannedFromThisCircle: "Jy is banned van hierdie Circle.",
    youAreNotAMemberOf: "Jy is nie 'n lid van hierdie conversation.",
    youCannotBlockOrMuteYour: "Jy cannot block of demp jou eie rekening.",
    youCannotEditThisMessage: "Jy cannot redigeer hierdie boodskap.",
    youCannotMessageYourOwnAccount: "Jy cannot boodskap jou eie rekening.",
    youDoNotHavePermissionTo: "Jy do nie het toestemming na redigeer reeks owned deur nog 'n skepper.",
    youHaveNotSubmittedAnyContributions: "Jy het nie submitted enige contributions nog.",
    youLeftTheCircle: "Jy links die Circle.",
    yourAccountIsCurrentlyRestricted: "Jou rekening is tans beperk.",
    yourAccountIsSuspendedAndCannot: "Jou rekening is suspended en cannot perform social interaksies.",
    yourCategory: "Jou kategorie",
    yourCustomPlaylistsAndWatchLater: "Jou pasgemaak speellyste en Kyk Later collection.",
    yourRating110: "Jou Rating (1–10)",
  },
  ateljee: {
    sfxDetected: " • [SFX] detected",
    speakerLabelsDetected: " • Luidspreker labels detected",
    areAutoDetected: " is outo-detected).",
    atOnce: " by eenkeer.",
    selectChannelVideo: "-- Kies Kanaal Video --",
    optional: "(Optional)",
    addEpisodeToSeason: "+ Voeg by Episode na Seisoen",
    addOption: "+ Voeg by Option",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: low-latency regstreeks broadcasting straight van kamera met per-skepper room tekens.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Regstreeks of Livepeer Ateljee: ingests RTMP streams van OBS/mobile apps en distributes HLS (.m3u8) URLs na die KuroTube speler.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Intussen, gebruik die Premiere feature bo vir synchronized kyk parties met 'n wag room en real regstreeks klets.",
    msg_30QuickTest: "30 (Quick Test)",
    aRevokedApiKeyCannotBe: "'n revoked API key cannot wees rotated. Skep 'n nuwe key.",
    aRevokedWebhookCannotBeRe: "'n revoked webhook cannot wees re-enabled.",
    aBExperimentStarted: "A/B experiment begin!",
    aBExperiments: "A/B Experiments",
    aBExperimentsTitleThumbnail: "A/B Experiments (Title & Kleinkiekie)",
    aVDurationDelta: "A/V Duur Delta",
    accountSuspensionBan: "Rekening Suspension (Ban)",
    activeEventsOnVideo: "Aktief Events op Video",
    activeThumbnailPreview: "Aktief kleinkiekie voorskou",
    addCard: "Voeg by Kaart",
    addChapter: "Voeg by Chapter",
    addCharacterVoiceActorMusicLocation: "Voeg by character, stem actor, musiek, location & trivia besonderhede op die timeline",
    addDescription: "Voeg by beskrywing",
    addDetails: "Voeg by besonderhede",
    addEndScreen: "Voeg by End Skerm",
    addEventToTimeline: "Voeg by Event na Timeline",
    addFromGallery: "Voeg by van galery",
    addOption_2: "Voeg by Option",
    addRecordingLocationAndChooseA: "Voeg by opname location en kies 'n KuroTube kategorie zone",
    addShortsAudio: "Voeg by Kort video's Oudio",
    addToPlaylist: "Voeg by na speellys",
    addVideoInfoTrivia: "Voeg by video info & trivia",
    addVideoInteractions: "Voeg by video interaksies",
    addWebhookSubscription: "Voeg by Webhook Intekening",
    additionalEvidenceNoteOptional: "Additional Evidence Note (Optional)",
    adminOnly: "Admin slegs.",
    ageRestriction18Only: "Age restriction (18+ slegs)",
    aiContentDisclosed: "AI inhoud disclosed",
    allAlbums: "Alle albums",
    allChannelVideos: "Alle Kanaal Videos",
    allInteractionsDisabled: "Alle interaksies disabled",
    allTime: "Alle Tyd",
    allVisibility: "Alle Sigbaarheid",
    allowCamera: "Allow Kamera",
    allowCameraAndMicrophoneAccessTo: "Allow kamera en mikrofoon toegang na begin opname Kort video's.",
    allowCameraAndMicrophoneSoLive: "Allow kamera en mikrofoon so Regstreeks voorskou stays aktief.",
    allowEmbeddingEmbedOembed: "Allow Embedding (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Allow ander creators na gebruik oudio of knipsels vir Kort video's remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Allow partner creators na collaborate en skakel hierdie video.",
    allowReactionBarAndFloatingReactions: "Allow reaction balk en floating reactions along die video timeline.",
    allowReactionDuets: "Allow Reaction Duets",
    allowTheDislikeFeedbackButtonTo: "Allow die dislike terugvoer knoppie na appear onder die speler.",
    allowThisVideoToBeEmbedded: "Allow hierdie video na wees embedded op external sites via chromeless embed, oEmbed, en RSS.",
    allowViewersToCapturePngWebp: "Allow kykers na capture PNG/WebP rame of record kort loops van hierdie video.",
    allowViewersToClip560s: "Allow kykers na knipsel 5-60s segments na deel op 'n Knipsel bladsy.",
    allowViewersToRecordSideBy: "Allow kykers na record side-deur-side of Prent-in-Prent reaction videos met oorspronklik source krediet.",
    allowViewersToSubmitCommunitySubtitles: "Allow kykers na dien in gemeenskap onderskrifte of dubbing snellers vir hierdie video.",
    allowViewersToWriteAndDiscuss: "Allow kykers na write en discuss in die opmerkings afdeling.",
    alreadyLiveAiredNow: "Reeds Regstreeks / Aired Nou",
    alteredOrSyntheticAiContent: "Altered of synthetic AI inhoud",
    alternativeVideoResolution: "Alternative video resolusie",
    alternativeVideoTrackLabel: "Alternative video sneller etiket",
    anAiUsageDisclosureLabelWill: "'n AI Usage disclosure etiket sal wees attached na video besonderhede.",
    anIssueOccurredWhileLoadingThe: "'n issue het plaasgevind terwyl laai... die KuroTubeStudio paneel.",
    analyticsTimeRange: "Ontleding tyd range",
    analyzingVideo: "Analyzing video...",
    anyoneCanDiscover: "Anyone kan ontdek",
    apiWebhookUsageMetricsLiveData: "API & Webhook Usage Metrics (Live Data)",
    apiKeyCreatedSaveItNow: "API key created. Stoor it nou because it is slegs shown eenkeer.",
    apiKeyName: "API Key Naam",
    apiKeyNameCannotBeEmpty: "API key naam cannot wees leeg.",
    apiKeyNotFoundOrDoes: "API key nie gevind of does nie belong na jy.",
    apiKeyPermanentlyRevoked: "API key permanent revoked.",
    apiKeyRotatedThePreviousKey: "API key rotated. Die vorige key was deactivated onmiddellik.",
    appealApproved: "Appeal Goedgekeur",
    appealReason: "Appeal Reason",
    appealReasonIsRequired: "Appeal reason is vereis.",
    appealRecordNotFound: "Appeal record nie gevind.",
    appealSentToAdminModerationTeam: "Appeal sent na Admin moderation team",
    appears: "Appears",
    applyVisibility: "Apply Sigbaarheid",
    applyWinner: "Apply Winner",
    approvePublishCard: "Approve & Publiseer Kaart",
    approveShow: "Approve & wys",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Heg aan Jou Kanaal Video (optional)",
    attributes: "Attributes",
    audience: "Gehoor",
    audienceRetentionCurvePerSecond: "Gehoor Retention Curve (Per Tweede)",
    audioDescriptionAd: "Oudio Beskrywing (AD)",
    audioDescriptionAdTracksMustBe: "Oudio Beskrywing (AD) snellers moet wees van type oudio.",
    audioDubbingInstrumentalTrack: "Oudio Dubbing / Instrumental Sneller",
    audioDubbingLanguage: "Oudio dubbing taal",
    audioDubbingTracks: "Oudio Dubbing Snellers",
    audioSyncOffsetMilliseconds: "Oudio sinkroniseer offset milliseconds",
    audioTrackLabel: "Oudio sneller etiket",
    audioTrackLabelEGEnglish: "Oudio sneller etiket (e.g., English Dub / Oudio Beskrywing)",
    audio: "Oudio:",
    auditHistory: "Audit Geskiedenis",
    authenticationScopes: "Verifikasie & Scopes",
    authenticationIsRequiredToManageThe: "Verifikasie is vereis na bestuur die Skepper API.",
    autoSelectTimerSeconds: "Outo-Kies Timer (Seconds)",
    avgLatency: "Avg Latency",
    avgViews: "avg kyke",
    avgWatch: "Avg Kyk:",
    back1Second: "Terug 1 tweede",
    backFromDescription: "Terug van beskrywing",
    backToStudioCameraGallery: "Terug na Ateljee Kamera & Galery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Key vir endpoint test",
    bestPublishingHours: "Beste Publishing Hours",
    blockDanmakuSender: "Block danmaku sender",
    blockUser: "Block Gebruiker",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Partner Naam (Optional)",
    broadcastPremiereDetails: "Uitsending & Premiere Besonderhede",
    broadcastTitle: "Uitsending Titel",
    broadcastTitleCannotBeEmpty: "Uitsending titel cannot wees leeg.",
    broadcastVisibility: "Uitsending Sigbaarheid",
    browserWebviewWebrtcSupport: "Browser/WebView WebRTC Ondersteuning:",
    bulkChangeVisibility: "Bulk change sigbaarheid",
    bulkChangeZone: "Bulk change zone",
    by: "Deur",
    calloutText: "Callout text",
    calls: "calls",
    cameraHidden: "Kamera hidden",
    cameraIsNotReadyEnableCamera: "Kamera is nie ready. Aktiveer kamera toestemming na record.",
    camera: "Kamera:",
    cancelCheck: "Kanselleer Kontroleer",
    cancelEdit: "Kanselleer Redigeer",
    cancelTimer: "Kanselleer Timer",
    cannotRotateTheSecretOnA: "Cannot rotate die secret op 'n revoked webhook.",
    cardTargetVideo: "Kaart target video",
    cardsEndScreens: "Cards & End Screens",
    changeSchedule: "Change Skedule",
    channelAnalytics: "Kanaal Ontleding",
    chapter: "Chapter",
    chapterEditorTimeline: "Chapter Editor (Timeline)",
    chapterMarker: "Chapter marker",
    chapterName: "Chapter naam",
    chapterTitle: "Chapter titel",
    checkCancelledYouCanRetryAnytime: "Kontroleer gekanselleer. Jy kan probeer weer anytime sonder losing draft veranderinge.",
    checkVideoQualityBeforePublishing: "Kontroleer video gehalte voor publishing",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metadata, kleinkiekie, onderskrif overlap/speed, donker video rame, en oudio levels op-toestel voor publishing. Slegs kritiek issues block publishing; privaat drafts kan altyd wees gestoor.",
    choiceOptions24Options: "Choice Opsies (2–4 opsies)",
    chooseARecordingLimitFrom15: "Kies 'n opname limiet van 15 na 180 sekondes",
    chooseAVideoFrameOrUpload: "Kies 'n video raam of laai op 'n pasgemaak beeld",
    chooseFileFromDevice: "Kies lêer van toestel...",
    chooseMp3AudioFromDevice: "Kies MP3 / Oudio van Toestel",
    chunkedUploadQueue: "Chunked Laai op Queue",
    cleanChannelStatus: "Clean Kanaal Status",
    clearLanguageSearch: "Maak skoon taal soek",
    clearLocation: "Maak skoon Location",
    clicks: "Clicks:",
    clipLinkCopied: "Knipsel skakel copied!",
    clipPublished: "Knipsel published!",
    clipTitle: "Knipsel Titel",
    closeAudioPicker: "Sluit oudio picker",
    closeBroadcastDetails: "Sluit Uitsending Besonderhede",
    closeDurationModal: "Sluit duur modal",
    closeKurotubeStudio: "Sluit KuroTubeStudio",
    closeLiveBroadcast: "Sluit Regstreeks Uitsending",
    closeLiveModal: "Sluit regstreeks modal",
    closePost: "Sluit Plasing",
    closeShortsCamera: "Sluit Kort video's Kamera",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Opmerkings, Knipsels, Reaction Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated merkers (Anime, Action...)",
    commentModerationUpdated: "Opmerking moderation updated",
    comments: "opmerkings",
    comments_2: "Opmerkings",
    community: "Gemeenskap",
    communityViewerPermissions: "Gemeenskap & Viewer Toestemmings",
    communityContributionReviewQueue: "Gemeenskap Contribution Resensie Queue",
    communityContributionsSubDub: "Gemeenskap Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Gemeenskap guidelines violation",
    communityPostPublished: "Gemeenskap plasing published",
    communityPostPublished_2: "Gemeenskap plasing published!",
    confirmReject: "Bevestig Reject",
    connectingDeviceCamera: "Koppel toestel kamera...",
    connectingLiveCamera: "Koppel Regstreeks kamera...",
    contentIsIntendedForGeneralAudiences: "Inhoud is intended vir algemeen audiences, teens, of adults.",
    contributionRejectedWithReasonSentTo: "Contribution verwerp met reason sent na submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Beheer who kan sien hierdie video",
    copiedToClipboard: "Copied na clipboard",
    copy: "Kopieer",
    copyClipLink: "Kopieer Knipsel Skakel",
    copyCurl: "Kopieer cURL",
    copyTheLinkAboveManually: "Kopieer die skakel bo manually.",
    correct: "Korrek",
    couldNotDecodeInThisBrowser: "Kon nie decode in hierdie browser",
    coverImageUrl: "Voorblad beeld URL",
    createATitleTypeToMention: "Skep 'n titel (type @ na mention 'n kanaal)",
    createAVertical916Upload: "Skep 'n vertikaal 9:16 laai op",
    createClip: "Skep Knipsel",
    createClip560s: "Skep Knipsel (5–60s)",
    createCommunityPost: "Skep Gemeenskap Plasing",
    createNewApiKey: "Skep Nuwe API Key",
    createNewPlaylist: "Skep Nuwe Speellys",
    createNewSeries: "Skep Nuwe Reeks",
    createPost: "Skep Plasing",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Skepper API REST Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Skepper API, Webhooks & Integration Ontleding",
    creatorChannelNotFoundForThis: "Skepper kanaal nie gevind vir hierdie rekening.",
    creatorOriginalWork: "Skepper Oorspronklik Work",
    creatorStudioMenu: "Skepper Ateljee Kieslys",
    critical: "Kritiek",
    criticalIssuesFoundDuringPreFlight: "Kritiek issues gevind tydens Pre-Flight QA kontroleer.",
    customThumbnailPngJpgWebp: "Pasgemaak kleinkiekie (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderation updated",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision Type na Appeal",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare paid sponsorships of brand partnerships",
    defaultPublicationZone: "Verstek Publication Zone",
    deleteCard: "Vee uit kaart",
    deleteChapter: "Vee uit chapter",
    deleteCommunityPost: "Vee uit gemeenskap plasing",
    deleteEndScreen: "Vee uit end skerm",
    deletePlaylist: "Vee uit speellys",
    deletePost: "Vee uit plasing",
    deleteSelected: "Vee uit Selected",
    deleteSeries: "Vee uit Reeks",
    deleteVideo: "Vee uit video",
    delta: "Delta",
    devicePhoto: "Toestel Photo",
    directViewersToOtherEpisodesOr: "Direct kykers na ander episodes of videos op jou kanaal",
    disableC: "Deaktiveer C",
    displayFloatingLiveCommentsDirectlyOver: "Vertoon floating regstreeks opmerkings directly oor die video speler.",
    doNotAttachAVideo: "Do nie heg aan 'n video",
    doesNotMeetTrackQualityStandards: "Does nie meet sneller gehalte standards.",
    donTShowThisVideoTo: "Don't wys hierdie video na kykers onder 18.",
    draft: "DRAFT",
    draftHidden: "Draft (Hidden)",
    draftSaved: "Draft gestoor",
    dragClipEnd: "Sleep knipsel end",
    dragClipStart: "Sleep knipsel begin",
    dragTheScrubberToPreviewLyrics: "Sleep die scrubber na voorskou lyrics timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Weergawe",
    eGOriginalWorkLicensePermission: "e.g. oorspronklik work lisensie toestemming of knipsel context",
    edit: "Redigeer",
    editApprove: "Redigeer & Approve",
    editApproveXRaySuggestion: "Redigeer & Approve X-Ray Suggestion",
    editTracks: "Redigeer & Snellers",
    editStreamDetails: "Redigeer stream besonderhede",
    editThumbnail: "Redigeer kleinkiekie",
    editVideoThumbnail: "Redigeer video kleinkiekie",
    editXRayCard: "Redigeer X-Ray Kaart",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Aktiveer 'n disclosure etiket as visuals, voices, of realistic scenes were generated met AI.",
    enableCameraMicrophone: "Aktiveer Kamera & Mikrofoon",
    enableIfTheVideoCoversPlot: "Aktiveer as die video covers plot endings; kykers met Spoiler Guard enabled sal kry 'n waarskuwing voor seeing previews/comments.",
    end: "End",
    endScreenTargetVideo: "End skerm target video",
    endScreens: "End Screens",
    endpointsCopyExamples: "Endpoints & Kopieer Examples",
    enterAtLeast2PollOptions: "Voer in by least 2 poll opsies.",
    enterBroadcastOrPremiereTitle: "Voer in uitsending of Premiere titel...",
    episodeAddedToSeason: "Episode added na seisoen!",
    episodeTitle: "Episode Titel",
    errorsRateLimit: "Errors / Koers Limiet",
    eventType: "Event Type",
    events: "Events:",
    exampleEpicClimaxBattleMoment: "Example: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Example: Nuwe Episode Q&A, Casual Klets...",
    exampleStudioAnimediaId: "Example: Ateljee Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explain why hierdie moderation decision moet wees reconsidered...",
    failedToAddEpisode: "Het misluk na voeg by episode.",
    failedToAddSeason: "Het misluk na voeg by seisoen.",
    failedToApplyBulkAction: "Het misluk na apply bulk action.",
    failedToApplyWinner: "Het misluk na apply winner.",
    failedToApproveContribution: "Het misluk na approve contribution.",
    failedToCopyText: "Het misluk na kopieer text.",
    failedToCreateApiKey: "Het misluk na skep API key.",
    failedToCreateClip: "Het misluk na skep knipsel.",
    failedToCreatePlaylist: "Het misluk na skep speellys.",
    failedToCreateSeries: "Het misluk na skep reeks.",
    failedToCreateWebhook: "Het misluk na skep webhook.",
    failedToDeletePlaylist: "Het misluk na vee uit speellys.",
    failedToDeletePost: "Het misluk na vee uit plasing.",
    failedToDeleteSeries: "Het misluk na vee uit reeks.",
    failedToDeleteTrack: "Het misluk na vee uit sneller.",
    failedToDeleteXRayCard: "Het misluk na vee uit X-Ray kaart.",
    failedToGenerateAiSubtitles: "Het misluk na generate AI onderskrifte.",
    failedToImportShortVideo: "Het misluk na import Kort video.",
    failedToLoadStudioApiData: "Het misluk na laai Ateljee API data.",
    failedToLoadStudioManagementData: "Het misluk na laai ateljee bestuur data.",
    failedToModerateComment: "Het misluk na moderate opmerking.",
    failedToModerateDanmaku: "Het misluk na moderate danmaku.",
    failedToPrepareVideoDraft: "Het misluk na prepare video draft.",
    failedToProcessGalleryVideo: "Het misluk na process galery video.",
    failedToProcessSuggestion: "Het misluk na process suggestion.",
    failedToProcessXRaySuggestion: "Het misluk na process X-Ray suggestion.",
    failedToPublishPost: "Het misluk na publiseer plasing.",
    failedToReachWebhookEndpointCheck: "Het misluk na reach webhook endpoint (check CORS / bediener connectivity).",
    failedToReadVideoFileMetadata: "Het misluk na lees video lêer metadata.",
    failedToRejectContribution: "Het misluk na reject contribution.",
    failedToReorderCards: "Het misluk na reorder cards.",
    failedToRevokeApiKey: "Het misluk na revoke API key.",
    failedToRevokeWebhook: "Het misluk na revoke webhook.",
    failedToRollbackToBaseline: "Het misluk na rollback na baseline.",
    failedToRotateApiKey: "Het misluk na rotate API key.",
    failedToRotateWebhookSecret: "Het misluk na rotate webhook secret.",
    failedToRunPreFlightQa: "Het misluk na run Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Het misluk na stoor A/B experiment.",
    failedToSaveInteractiveEvent: "Het misluk na stoor interactive event.",
    failedToSaveLyrics: "Het misluk na stoor lyrics.",
    failedToSaveReleaseSchedule: "Het misluk na stoor release skedule.",
    failedToSaveShortRecording: "Het misluk na stoor Kort opname.",
    failedToSaveVideoChanges: "Het misluk na stoor video veranderinge.",
    failedToSaveXRayCard: "Het misluk na stoor X-Ray kaart.",
    failedToSaveXRayEdit: "Het misluk na stoor X-Ray redigeer.",
    failedToSubmitAppeal: "Het misluk na dien in appeal.",
    failedToTriggerWebhookEvent: "Het misluk na trigger webhook event.",
    failedToUpdateExperimentStatus: "Het misluk na opdatering experiment status.",
    failedToUpdateStatus: "Het misluk na opdatering status.",
    failedToUpdateWebhookStatus: "Het misluk na opdatering webhook status.",
    failedToUploadTrack: "Het misluk na laai op sneller.",
    failedToUploadVideoFile: "Het misluk na laai op video lêer.",
    filterAnalyticsVideo: "Filter ontleding video",
    filterAttachedTracksList: "Filter attached snellers list",
    filterLanguages: "Filter tale...",
    filterThumbnailTranslationsList: "Filter kleinkiekie translations list",
    filterTracks: "Filter snellers...",
    filterVideoType: "Filter video type",
    filterVisibility: "Filter sigbaarheid",
    filters: "Filters",
    fixSuggestion: "Fix suggestion:",
    flip: "Flip",
    forward1Second: "Stuur aan 1 tweede",
    frameLoopCapture: "Raam & Lus Capture",
    frameSamplingUnsupportedCorsBlocked: "Raam sampling nie ondersteun nie / CORS geblokkeer",
    generatingThumbnailSprite: "Generating kleinkiekie & sprite...",
    goLive: "Gaan Regstreeks",
    h: "h",
    heart: "Heart",
    hidden: "Hidden",
    hideDraft: "Versteek draft",
    homeCardPreview: "Tuis Kaart Voorskou",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "I het reviewed die non-kritiek warnings onder en steeds wil na allow publishing hierdie video.",
    importLrcVttFileToPreview: "Import .LRC / .VTT Lêer na Voorskou",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "In client WebView/SPA modus, HTTP Plasing deliveries na external endpoints gebruik direct fetch en is subject na die destination endpoint CORS beleid. In Cloud Functions deployments, deliveries run bediener-na-bediener sonder CORS limits.",
    inVideoCards: "In-Video Cards",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration naam (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive event gestoor!",
    interactiveTimelineEditor: "Interactive Timeline Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Video (Branching, Quiz, Poll)",
    interactiveVideoAnalytics: "Interactive Video Ontleding",
    intro: "Intro",
    invalidFile: "Ongeldig lêer.",
    invalidShortVideoFormat: "Ongeldig Kort video format.",
    isThisVideoMadeForKids: "Is hierdie video made vir kids? (Required)",
    issueApiKey: "Issue API Key",
    jumpSec: "Jump (sec)",
    kuroAnalytics: "KuroAnalytics",
    kurotubeCreator: "KuroTube Skepper",
    kurotubeCreatorChannel: "KuroTube skepper kanaal.",
    kurotubeGuest: "KuroTube Gas",
    kurotubeStudioEncounteredAnError: "KuroTubeStudio Encountered 'n Fout",
    kurotubeStudioManagementTools: "KuroTubeStudio Bestuur Tools",
    kurotubeStudioModes: "KuroTubeStudio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTubeStudio slegs displays real metrics van jou kyke, kyk tyd, opmerkings, en subscriptions. Laai op en kyk jou videos na begin opname telemetry.",
    kurotubeZoneCategory: "KuroTube Zone / Kategorie",
    last30Days: "Laaste 30 Dae",
    last7Days: "Laaste 7 Dae",
    last90Days: "Laaste 90 Dae",
    lastUsed: "Laaste gebruik:",
    licenseDistributionRights: "Lisensie & Distribution Rights",
    lighting: "Lighting",
    likes: "hou van",
    limit: "Limiet",
    liveAudio: "Regstreeks Oudio",
    liveInteractionModerationSyncedSettings: "Regstreeks Interaction & Moderation (Synced Instellings)",
    liveReadinessPremiereSchedule: "Regstreeks Readiness & Premiere Skedule",
    liveStreamingStatus: "Regstreeks Stroom Status",
    liveTelemetryStatisticalVerdict: "Regstreeks Telemetry & Statistical Verdict",
    location: "Location",
    locationContentZone: "Location & Inhoud Zone",
    locationZone: "Location • Zone",
    lyricsJapanese: "Lyrics (Japanese)",
    lyricsContentOrFileIsEmpty: "Lyrics inhoud of lêer is leeg.",
    lyricsLabelEGRomajiEnglish: "Lyrics etiket (e.g., Romaji + English Vertaling)",
    lyricsLanguage: "Lyrics taal",
    lyricsTrackLabel: "Lyrics sneller etiket",
    madeForKids: "Made vir Kids",
    madeSpecificallyForKids: "Made specifically vir Kids",
    mainThumbnail: "Main Kleinkiekie",
    manageContentPlaylists: "Bestuur Inhoud & Speellyste",
    manageInteractionsCollaboration: "Bestuur Interaksies & Collaboration",
    manageSha256HashedApiKeys: "Bestuur SHA-256 hashed API keys, koers-limited REST endpoints, en HMAC-SHA256 signed webhooks.",
    manageStudio: "Bestuur Ateljee",
    markAsInstrumentalTrackFor1: "Merk soos Instrumental Sneller (for 1-tik Karaoke modus)",
    markAsSpoilerFollowsSpoilerGuard: "Merk soos Spoiler (follows Spoiler Guard rules)",
    markClipAsSpoiler: "Merk Knipsel soos Spoiler",
    markThisVideoAsGreatFor: "Merk hierdie video soos groot vir taal practice met Study Modus, onderskrif vocab capture & line looping.",
    markVideoAsSpoilerHeavy: "Merk Video soos Spoiler Heavy",
    max3ThumbnailVariants2Title: "Max 3 kleinkiekie variants & 2 titel variants • 95% Z-test significance + retention guardrail",
    maxRetries: "Max retries:",
    mediaMetadataCheckBeforePublishing: "Media & metadata kontroleer voor publishing",
    mentionChannel: "Mention kanaal",
    messageCannotBeEmpty: "Boodskap cannot wees leeg.",
    mic: "Mic",
    microphoneMuted: "Mikrofoon muted",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Moderation Waarskuwing",
    more: "Meer",
    moveDown: "Move af",
    moveUp: "Move op",
    moveZone: "Move Zone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, of MKV • Outomaties opens Voeg by besonderhede skerm",
    multiPartSeries: "Multi-Part Reeks",
    mute: "Demp",
    muted: "Muted",
    myVideoContainsPaidPromotion: "My video contains paid promotion",
    newApiKeyShownOnceOnly: "Nuwe API Key (Shown Eenkeer Slegs)",
    newEpisodeDraftViaApi: "Nuwe Episode Draft via API",
    newPlaylistName: "Nuwe speellys naam",
    newPlaylistVisibility: "Nuwe speellys sigbaarheid",
    newSeries: "Nuwe Reeks",
    newShort: "Nuwe Kort",
    newUpdateFromKurotubeStudio: "Nuwe opdatering van KuroTubeStudio!",
    newUpload: "Nuwe Laai op",
    newUploadsAndInteractionsAreDisabled: "Nuwe oplaaie en interaksies is disabled tot 'n Admin approves jou appeal.",
    newVideo: "Nuwe Video",
    noActiveABExperimentsYet: "Geen aktief A/B experiments nog. Open die video editor in My Videos na begin variant testing.",
    noApiKeysYetCreateYour: "Geen API keys nog. Skep jou eerste key bo na toegang Skepper REST endpoints.",
    noChaptersYetClickAddChapter: "Geen chapters nog. Klik Voeg by Chapter na split video segments.",
    noCommentsOnYourVideosYet: "Geen opmerkings op jou videos nog.",
    noCommunityPostsForYourChannel: "Geen gemeenskap posts vir jou kanaal nog.",
    noCommunityXRaySuggestionsAwaiting: "Geen gemeenskap X-Ray suggestions awaiting resensie.",
    noCompletePlaybackSessionsYetTo: "Geen voltooi terugspeel sessies nog na build 'n retention curve. Kyk een van jou videos op die Kyk bladsy vir 'n min sekondes na record real samples.",
    noDanmakuOnYourVideosYet: "Geen danmaku op jou videos nog.",
    noEndScreenVideoRecommendationsYet: "Geen end skerm video aanbevelings nog.",
    noIncomingContributionsForYourVideos: "Geen incoming contributions vir jou videos nog.",
    noInteractiveCardsScheduledAtAny: "Geen interactive cards geskeduleerde by enige tydstempel nog.",
    noInteractiveEventsDecisionQuizPoll: "Geen interactive events (Decision/Quiz/Poll) of viewer responses opgeneem nog.",
    noInteractiveEventsYet: "Geen interactive events nog.",
    noMatchingChannelsFound: "Geen matching kanale gevind.",
    noPlaylistsYetCreateYourFirst: "Geen speellyste nog. Skep jou eerste speellys onder.",
    noPremiereSchedulesYet: "Geen Premiere Schedules Nog",
    noRealAnalyticsDataYet: "Geen Real Ontleding Data Nog",
    noSavedPlaylistsYet: "Geen gestoor speellyste nog.",
    noSessionRecordsInThisCategory: "Geen sessie rekords in hierdie kategorie nog.",
    noValidLyricsTimestampsFoundUse: "Geen geldig lyrics timestamps gevind (gebruik LRC [mm:ss.xx] of VTT format).",
    noValidSubtitleTimeCuesFound: "Geen geldig onderskrif tyd cues gevind (supports VTT, SRT, ASS).",
    noVideosInThisFilter: "Geen Videos in Hierdie Filter",
    noVideosOnThisChannelYet: "Geen videos op hierdie kanaal nog",
    noWebhookEventDeliveriesYet: "Geen webhook event deliveries nog.",
    noXRayCardSuggestionsSubmitted: "Geen X-Ray Kaart suggestions submitted vir jou videos nog.",
    noXRayCardsForThis: "Geen X-Ray cards vir hierdie video nog.",
    noItIsNotMadeFor: "Geen, it is nie made vir kids",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 verifikasie",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-kritiek warnings acknowledged. Video is ready na publiseer.",
    officialAnimatedSeries: "Amptelik animated reeks.",
    on: "Op",
    onlyAdminsOrModeratorsCanExecute: "Slegs Admins of Moderators kan execute moderation actions.",
    onlyAdminsOrModeratorsCanProcess: "Slegs Admins of Moderators kan process appeals.",
    onlyTheSha256HashIs: "Slegs die SHA-256 hash is stored in die database. Rotate die key as lost.",
    openAnyVideoInTheContent: "Open enige video in die Inhoud of Redigeer & Snellers oortjie, then stel Sigbaarheid na Geskeduleerde / Premiere.",
    openQa: "Open QA",
    openWaitingRoom: "Open Wag Room",
    option: "Option",
    optionalImageUrlHttpsOr: "Optional beeld URL (https://... of ./...)",
    optionalLinkHttpsOrWatch: "Optional skakel (https://... of /watch/...)",
    orient: "Orient",
    originalVideoLanguage: "Oorspronklik Video Taal",
    paidPromotionBrand: "Paid promotion & brand",
    pasteYourBearerApiKeyKrt: "Paste jou Bearer API key (krt_live_...)",
    pathsCompleted: "paths voltooi",
    pause: "Pause",
    paused: "Paused",
    percentageOfViewersRetainedUpTo: "Persentasie van kykers retained op na elke tydstempel based op real terugspeel samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain features sal wees beperk vir child safety.",
    pick: "Pick",
    pickAQuickPhotoOrUpload: "Pick 'n quick photo of laai op van galery:",
    pickDeviceVideo: "Pick Toestel Video",
    pickVideoFromGalleryDeviceStorage: "Pick video van galery / toestel berging",
    playlistCreated: "Speellys created",
    playlistDeleted: "Speellys deleted",
    playlistNameEGEpisodes1: "Speellys naam (e.g. Episodes 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Speellys naam (e.g., Gunsteling Anime 2026)",
    playlistTitleCannotBeEmpty: "Speellys titel cannot wees leeg.",
    playlistVisibility: "Speellys sigbaarheid",
    pleaseSignInFirstToAccess: "Asseblief teken in eerste na toegang KuroTubeStudio.",
    pleaseWriteYourAppealReasonFirst: "Asseblief write jou appeal reason eerste.",
    poll: "Poll",
    pollOptions: "Poll Opsies",
    popularChoicePaths: "Popular Choice Paths:",
    post: "Plasing",
    postAttachment: "Plasing attachment",
    postDeleted: "Plasing deleted",
    practice: "Practice",
    practiceMode: "PRACTICE Modus",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis gekanselleer. Video draft stays veilig.",
    preFlightQaCompletedWithSome: "Pre-Flight QA voltooi met sommige non-kritiek warnings.",
    preFlightQaReady: "Pre-Flight QA Ready",
    prePublishPreFlightQa: "Pre-Publiseer Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Premiere videos feature 'n countdown wag room en real-tyd regstreeks klets voor terugspeel begins.",
    premieresScheduledReleases: "Premieres & Geskeduleerde Releases",
    preparingAddDetailsScreen: "Berei voor Voeg by besonderhede skerm...",
    preparingThumbnails: "Berei voor thumbnails...",
    preview: "Voorskou",
    previewFrom: "Voorskou van",
    primaryThumbnailDefault: "Primary Kleinkiekie (Verstek)",
    private: "Privaat",
    privateVideoDraftTitle: "Privaat video draft titel",
    privateDraft: "private/draft",
    proposer: "Proposer:",
    public: "publiek",
    public_2: "Publiek",
    publicCommunityCircleFeed: "Publiek • Gemeenskap & Circle Voer",
    publishClip: "Publiseer Knipsel",
    publishPost: "Publiseer Plasing",
    publishVideosToCompareReleaseHour: "Publiseer videos na compare release hour performance.",
    published: "Published",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA rapporteer is stale • Re-run voor publishing",
    questionOrInteractiveChoicePrompt: "Question of interactive choice prompt...",
    queueHistory: "Queue & Geskiedenis",
    quizAccuracy: "Quiz Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Quiz answer explanation shown na viewer answers...",
    quotaOnDeviceProcessing: "Quota & Op-Toestel Verwerking",
    range: "range",
    range15180Seconds: "range 15–180 sekondes",
    rateLimitErrorSchemaWebhookHmac: "Koers Limiet, Fout Schema & Webhook HMAC Verifikasie",
    reRunQa: "Re-run QA",
    readyToEditDetails: "Ready na redigeer besonderhede",
    readyToSaveOnUploadSave: "Ready na stoor op Upload/Save",
    realMultiViewerLiveStreamingIs: "Real multi-viewer regstreeks stroom is nie simulated of faked in hierdie plaaslik WebView environment because RTMP/HLS of WebRTC broadcasting requires 'n external ingest bediener en SFU/CDN.",
    realTimeAnalytics: "Real-Tyd Ontleding",
    realTimeDanmaku: "Real-Tyd Danmaku",
    realTimeTimelineReactions: "Real-Tyd Timeline Reactions",
    reason: "Reason:",
    recentContent: "Recent Inhoud",
    recommendedProductionIntegrationOptions: "Aanbevole Production Integration Opsies:",
    recordingOutputIsEmptyMakeSure: "Opname uitvoer is leeg. Maak seker die kamera is aktief of import 'n video van galery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Verfris ontleding",
    regardlessOfYourLocationYouAre: "Regardless van jou location, jy is legally vereis na comply met die Children's Online Privaatheid Beskerming Act (COPPA) & KuroTube Gemeenskap Guidelines.",
    regardlessOfYourLocationYouRe: "Regardless van jou location, you're legally vereis na comply met die Children's Online Privaatheid Beskerming Act (COPPA). Tell us whether jou inhoud is made vir kids.",
    regularVideo: "Regular Video",
    releaseScheduleAddedToCalendar: "Release skedule added na Calendar!",
    reload: "Herlaai",
    reloadStudio: "Herlaai Ateljee",
    remixCreation: "Remix creation",
    removeAudio: "Verwyder Oudio",
    removeFromQueue: "Verwyder van queue",
    removeImage: "Verwyder beeld",
    removePoll: "Verwyder Poll",
    replace: "Vervang",
    reportNotFound: "Rapporteer nie gevind.",
    reselectFile: "Reselect lêer",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restrict certain klets features per COPPA beleid",
    resume: "Resume",
    retouch: "Retouch",
    retry: "Probeer weer",
    retryFailed: "Probeer weer het misluk.",
    retryAfterWaitSecondsWhenHttp: "Probeer weer-Na: Wag sekondes wanneer HTTP 429 RATE_LIMITED is returned",
    reviewCommunitySubtitlesDubbingAndX: "Resensie gemeenskap onderskrifte, dubbing, en X-Ray Info Kaart suggestions voor publishing na die kyk bladsy.",
    reviewerNote: "Reviewer Note:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Rotate",
    rotateSecret: "Rotate Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Beskikbaar",
    runABTest: "Run A/B Test",
    running: "Running...",
    s: "s",
    savePublishCard: "Stoor & Publiseer Kaart",
    savePublishLyricsTrack: "Stoor & Publiseer Lyrics Sneller",
    saveCardChanges: "Stoor Kaart Veranderinge",
    saveDraft: "Stoor Draft",
    saveNewSeries: "Stoor Nuwe Reeks",
    savePlaylist: "Stoor Speellys",
    savePrivateDraft: "Stoor Privaat Draft",
    saveSchedule: "Stoor Skedule",
    saveSettings: "Stoor Instellings",
    saveThisVideoToYourChannel: "Stoor hierdie video na jou kanaal speellys collection of reeks",
    saveWebhook: "Stoor Webhook",
    sceneContextDescription: "Scene context beskrywing...",
    schedulePremiere: "Skedule & Premiere",
    scheduleEpisodeRelease: "Skedule Episode Release",
    scheduleLatestVideoAsPremiere: "Skedule Nuutste Video soos Premiere",
    scheduleNotSet: "Skedule nie stel",
    geskeduleerde: "Geskeduleerde",
    scheduledReleaseTime: "Geskeduleerde release tyd",
    scheduledReleaseTime_2: "Geskeduleerde Release Tyd",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH snellers moet wees van type onderskrif.",
    searchAiCaptionTargetLanguage: "Soek AI onderskrif target taal...",
    searchOrTypeCityCountryE: "Soek of type city / country (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Soek video titel of zone...",
    searchingChannels: "Soek kanale...",
    seasonsFor: "Seasons vir",
    sec: "sec",
    second: "Tweede",
    secondsBeforeEnd: "Sekondes voor end",
    select916ShortsVideo: "Kies 9:16 Kort video's Video",
    selectASeasonAndVideoFirst: "Kies 'n seisoen en video eerste.",
    selectAValidScheduledBroadcastTime: "Kies 'n geldig geskeduleerde uitsending tyd.",
    selectAnImageFilePngJpg: "Kies 'n beeld lêer (PNG/JPG/WebP) vir die kleinkiekie.",
    selectAnImageFilePngJpg_2: "Kies 'n beeld lêer (PNG/JPG/WebP) vir kleinkiekie vertaling.",
    selectAtLeastOneValidApi: "Kies by least een geldig API toestemming scope.",
    selectAtLeastOneWebhookEvent: "Kies by least een webhook event type.",
    selectAudience: "Kies gehoor",
    selectFiles: "Kies Files",
    selectHd169VideoFile: "Kies HD / 16:9 video lêer van toestel",
    selectLanguageForThumbnailTranslation: "Kies taal vir kleinkiekie vertaling",
    selectManually: "Kies Manually",
    selectMultiPartEpisodes: "Kies Multi-Part Episodes",
    selectRemovedVideo: "Kies Removed Video",
    selectRestEndpoint: "Kies REST Endpoint",
    selectVideoFile: "Kies video lêer",
    selectVideoFilesToUpload: "Kies video files na laai op",
    selected: "selected",
    seriesDeleted: "Reeks deleted.",
    seriesId: "Reeks ID",
    seriesTitleEGAzureHorizon: "Reeks titel (e.g. Azure Horizon)",
    sessions: "sessies",
    setAsPremiere: "Stel soos Premiere",
    setTitleVisibilityAndAudienceCompliance: "Stel titel, sigbaarheid, en gehoor compliance",
    setUpPremiereCountdown: "Stel op premiere countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Deel nuutste episode announcements of greet jou fans...",
    shareStreamLink: "Deel Stream Skakel",
    shortSeriesSynopsis: "Kort reeks synopsis...",
    shortsVertical916: "Kort video's (Vertical 9:16)",
    shortsVideoDuration: "Kort video's Video Duur",
    shortsVideoDurationSlider15To: "Kort video's video duur skuifbalk 15 na 180 sekondes",
    show: "Wys",
    showComment: "Wys opmerking",
    showCountdownLiveChatRoomBefore: "Wys countdown & regstreeks klets room voor die video plays.",
    showDanmaku: "Wys danmaku",
    showDislikeCount: "Wys dislike telling",
    showLess: "Wys minder",
    shownWhenAViewerSLanguage: "Shown wanneer 'n viewer's taal doesn't het 'n localized kleinkiekie.",
    sign: "Teken",
    signInNow: "Teken In Nou",
    signInToDeleteVideos: "Teken in na vee uit videos.",
    signInToKurotubeStudio: "Teken in na KuroTubeStudio",
    signInToManageUploadQueues: "Teken in na bestuur laai op queues, video inhoud, retention ontleding, en kanaal Premieres.",
    signInToSubmitAnAppeal: "Teken in na dien in 'n appeal.",
    signLanguageInterpreterPip: "Teken Taal Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Teken Taal snellers moet wees van type video.",
    someTracksFailedToUpload: "Sommige snellers het misluk na laai op.",
    splitEpisodeSegmentsSoViewersCan: "Split episode segments so kykers kan jump na key moments",
    standardDubbingAudio: "Standard Dubbing / Oudio",
    standardKurotubeLicense: "Standard KuroTube Lisensie",
    standardSubtitles: "Standard Onderskrifte",
    standardVideoVersion: "Standard Video Weergawe",
    start: "Begin",
    startSeconds: "Begin (seconds)",
    startPart: "Begin Part",
    startTimeForChapter: "Begin tyd vir chapter",
    stop: "Stop",
    stopPracticeMode: "Stop practice modus",
    stopShortsRecording: "Stop Kort video's opname",
    storageUsed: "Berging gebruik:",
    studioComplianceQuality: "Ateljee Compliance & Gehalte",
    studyFriendly: "Study Friendly",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Dien in Moderation Appeal",
    subtitleFileIsEmpty: "Onderskrif lêer is leeg.",
    subtitleLabel: "Onderskrif etiket",
    subtitleLabelAutoFilledByLanguage: "Onderskrif etiket (auto-filled deur taal)",
    subtitleLanguage: "Onderskrif taal",
    subtitlesVttSrtAssAiCaptions: "Onderskrifte (VTT / SRT / ASS) & AI Onderskrifte",
    subtitlesAudio: "Onderskrifte & Oudio",
    subtitlesLyricsAudioVideo: "Onderskrifte, Lyrics, Oudio & Video",
    suchAsPaidProductPlacementSponsorships: "Such soos paid product placement, sponsorships, of endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Tik Laai op bo na kies 'n video en voltooi its publishing besonderhede.",
    targetAiSubtitleLanguage: "Target AI onderskrif taal",
    tellViewersAboutYourVideoTimestamps: "Tell kykers oor jou video, timestamps, credits, of #tags",
    testNewUploadEvent: "Test new_upload Event",
    testThumbnailsTitlesWithStatisticalSignificance: "Test thumbnails & titles met statistical significance",
    testTitlesAndThumbnails: "Test titles en thumbnails",
    theVideoOwnerDisabledClipCreation: "Die video eienaar disabled knipsel creation vir hierdie video.",
    thereAreNoActiveWarningsOr: "Daar is geen aktief warnings of moderation sanctions op jou rekening.",
    thumbnailSubtitles: "Kleinkiekie & Onderskrifte",
    thumbnailBUrlData: "Kleinkiekie B URL / data",
    thumbnailCUrlData: "Kleinkiekie C URL / data",
    thumbnailTranslations: "Kleinkiekie Translations",
    thumbnailVariantC: "Kleinkiekie Variant C",
    time: "Tyd:",
    timestampSeconds: "Tydstempel (Sekondes)",
    titleEGFrierenSawanoHiroyuki: "Titel (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Titel & Kleinkiekie A/B Experiment",
    titleThumbnailABExperiments: "Titel & Kleinkiekie A/B Experiments",
    titleThumbnailRolledBackToBaseline: "Titel & kleinkiekie rolled terug na baseline.",
    titleThumbnailOrTrackListChanged: "Titel, kleinkiekie, of sneller list changed sedert die laaste QA rapporteer. Re-run QA voor publishing na keep resultate accurate.",
    to: "na",
    toHelpViewersDiscoverYourVideo: "na hulp kykers ontdek jou video.",
    topicBroadcastNote: "Topic / Uitsending Note",
    totalCalls: "Totaal Calls",
    totalDuration: "Totaal Duur:",
    totalViews: "totaal kyke",
    trackRemoved: "Sneller removed",
    trackVersionHistory: "Sneller Weergawe Geskiedenis",
    unlisted: "unlisted",
    unlisted_2: "Unlisted",
    unpin: "Ontspeld",
    unsupportedVideoFormat: "Nie ondersteun nie video format.",
    upcomingEpisodeTitle: "Opkomende Episode Titel",
    upload: "Laai op",
    upload1OrMultipleAudioDubs: "Laai op 1 of Veelvoudig Oudio Dubs",
    upload1OrMultipleVideoDub: "Laai op 1 of Veelvoudig Video Dub Snellers",
    upload1OrMultipleVttSrt: "Laai op 1 of Veelvoudig VTT / SRT / ASS Files",
    uploadFailed: "Laai op het misluk",
    uploadFormat: "Laai op Format",
    uploadFromGallery: "Laai op van galery",
    uploadNow: "Laai op Nou",
    uploadSequentialAnimeTutorialEpisodes: "Laai op sequential anime / tutoriaal episodes",
    uploadVideosViaTheUploadTab: "Laai op videos via die Laai op oortjie na bestuur besonderhede, onderskrifte, en release schedules hier.",
    uploadingDetails: "Laai op besonderhede...",
    uploadingVideo: "Laai op video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Oplaaie is outomaties paused because \"Upload oor Wi-Fi only\" modus is aktief.",
    uploadsAreSplitInto256Kb: "Oplaaie is split in 256 KB chunks so they kan safely resume as disconnected. Kleinkiekie candidates en seek sprites is extracted directly op-toestel voor opening die Voeg by besonderhede skerm.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Gebruik die redigeer knoppie op elke video na bestuur Sigbaarheid, Gehoor COPPA, titel @channel mentions, Paid Promotions, Timeline Chapters, AI Onderskrifte, en End Screens.",
    useTheSliderOrLeftRight: "Gebruik die skuifbalk of left/right arrow keys op 'n marker na shift sekondes.",
    userIsNotAuthenticated: "Gebruiker is nie authenticated.",
    userNotFound: "Gebruiker nie gevind.",
    variantBThumbnail: "Variant B Kleinkiekie",
    variantBTitleMax2Title: "Variant B Titel (Max 2 titel variants totaal)",
    versionHistory: "Weergawe Geskiedenis",
    viaInviteLinkOnly: "Via invite skakel slegs",
    videoCards: "Video Cards",
    videoChapters: "Video Chapters",
    videoDeleted: "Video deleted",
    videoDescriptionUpTo10000Characters: "Video beskrywing op na 10000 characters",
    videoDetailsUploadedSaved: "Video besonderhede uploaded & gestoor",
    videoDubbingTrackLanguageVersion: "Video Dubbing Sneller / Taal Weergawe",
    videoDubbingTrackLanguage: "Video dubbing sneller taal",
    videoDubbingTracks: "Video Dubbing Snellers",
    videoFrameOptions: "Video Raam Opsies",
    videoFrameSampling: "Video Raam Sampling",
    videoLocation: "Video Location",
    videoMoodVibeMoodDiscovery: "Video Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Video Mood, Spoiler Beskerming, AI, Taal & Merkers",
    videoNotFound: "Video nie gevind.",
    videoPassedAllPreFlightQa: "Video passed alle Pre-Flight QA checks!",
    videoPreview: "Video Voorskou",
    videoReadyCompleteDetailsBeforePublishing: "Video ready! Voltooi besonderhede voor publishing.",
    videoRemoval: "Video Removal",
    videoSyncOffsetMilliseconds: "Video sinkroniseer offset milliseconds",
    videoTagsCommaSeparatedMax20: "Video Merkers (Comma-separated, max 20)",
    videoTitleIsRequired: "Video titel is vereis.",
    videoTitleMustBe100Characters: "Video titel moet wees 100 characters of fewer.",
    videoTrackLabel: "Video sneller etiket",
    videosCommentsCommunityPosts: "videos, opmerkings & gemeenskap posts",
    viewAll: "Aansig alle",
    viewerClipping: "Viewer Clipping",
    viewerSuggestions: "Viewer Suggestions",
    viewers: "kykers",
    views: "kyke",
    visibility: "Sigbaarheid",
    warningHistoryAppealStatus: "Waarskuwing Geskiedenis & Appeal Status",
    warnings: "Warnings",
    webhookCreatedCopyYourHmacSigning: "Webhook created. Kopieer jou HMAC signing secret nou.",
    webhookDeliveryLogNotFound: "Webhook delivery log nie gevind.",
    webhookDeliveryLogsMax5Retries: "Webhook Delivery Logboeke (Max 5 Retries + Dead Letter)",
    webhookEnabled: "Webhook enabled.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL is ongeldig of geblokkeer.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Secret (Shown Eenkeer Slegs)",
    webhookName: "Webhook Naam",
    webhookNameEGDiscordRelay: "Webhook naam (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook naam cannot wees leeg.",
    webhookNotFound: "Webhook nie gevind.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing secret rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT stored in blob.",
    whatAreYouWorkingOnShare: "What is jy working op? Deel knipsels, polls, of jou nuutste release...",
    winningVariantAppliedToVideo: "Winning variant applied na video!",
    writeAClearRejectionReasonFor: "Write 'n maak skoon rejection reason vir die contributor...",
    writeAMessageOrAttachA: "Write 'n boodskap of heg aan 'n photo/video eerste.",
    writeFullEpisodeSynopsisKeyChapter: "Write volle episode synopsis, key chapter timestamps, musiek credits, reference links, of @mention collaborator kanale...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (gebruik soos idempotency key)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limiet: Maksimum requests per minute vir die API key",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Oorblywend: Oorblywend quota in die aktief venster",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Herstel: Epoch sekondes wanneer die quota resets",
    xRayCardCategory: "X-Ray kaart kategorie",
    xRayCardEditedPublished: "X-Ray Kaart edited & published.",
    xRayCardUpdated: "X-Ray kaart updated.",
    xRayInfoCards: "X-Ray Info Cards",
    xRayInfoCardsCommunitySuggestions: "X-Ray Info Cards & Gemeenskap Suggestions",
    xRayPublishStatus: "X-Ray publiseer status",
    xRaySuggestionEditedPublished: "X-Ray suggestion edited & published.",
    xRaySuggestions: "X-Ray Suggestions",
    yesItIsMadeForKids: "Yes, it is made vir kids",
    youCanChoose1ImageFor: "Jy kan kies 1 beeld vir die selected taal, of kies veelvoudig files named ",
    youDoNotHaveAnySeries: "Jy do nie het enige reeks nog. Skep jou eerste reeks bo!",
    youDoNotHavePermissionTo: "Jy do nie het toestemming na vee uit hierdie video.",
    youDoNotHavePermissionTo_2: "Jy do nie het toestemming na redigeer hierdie video.",
    yourAccountIsSuspendedBanned: "Jou Rekening is Suspended (Banned)",
    zone: "Zone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " rekeninge na bestuur demo seeder, moderation, gebruiker terugvoer, en sekuriteit.",
    demoBadgeOnCards: "\"DEMO\" Badge op Cards",
    demoBadgeShown: "\"DEMO\" badge shown.",
    demoFiles: "/demo/ Files",
    accessDeniedAdminOnly: "Toegang Geweier • Admin Slegs",
    accountAppeal: "Rekening Appeal",
    accountBanLifted: "Rekening ban lifted.",
    actionReasonNoteForWarningBan: "Action reason note (for waarskuwing / ban)...",
    active: "Aktief",
    actor: "Actor:",
    addHomeBanner: "Voeg by Tuis Banier",
    addShopItemVirtualCoins: "Voeg by Winkel Item (Virtual Munte)",
    adminConsole: "Admin Console",
    adminPermissionRequired: "Admin Toestemming Vereis",
    allDemoDocuments: "Alle demo documents",
    andThe: "en die",
    appealApprovedAccountContentRestored: "Appeal goedgekeur & account/content restored.",
    appealRejected: "Appeal verwerp.",
    approve: "Approve",
    approvedByAdmin: "Goedgekeur deur admin",
    auto: "Outo",
    avatarFrame: "Avatar Raam",
    badgeEGNew: "Badge (e.g. Nuwe)",
    badgeLabel: "Badge Etiket",
    banAccount: "Ban Rekening",
    banned: "BANNED",
    bannerDeleted: "Banier deleted.",
    banners: "Banners",
    bannersList: "Banners List",
    browser: "Browser:",
    coinPrice: "Munt Prys",
    coinReward: "Munt Reward",
    coinShopItemAdded: "Munt Winkel item added!",
    coins: "Munte",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item naam...",
    create5FeaturedCreatorChannelsKagero: "Skep 5 uitgestalte skepper kanale (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 oorspronklik videos (360p–4K, 24–240 FPS), 12 Kort video's, optional dubbing, VTT onderskrifte, chapters & danmaku.",
    createSeasonalEvent: "Skep Seasonal Event",
    daily: "Daagliks",
    dailyCheckIn: "Daagliks Kontroleer-in",
    danmakuStyle: "Danmaku Style",
    deleteText: "Vee uit",
    deleteAll: "Vee uit Alle",
    deleteAllDemo: "Vee uit alle demo",
    deleteAllDemoData: "Vee uit Alle Demo Data?",
    deleteDemo: "Vee uit Demo",
    demoChannels: "Demo Kanale",
    demoDataGenerationCancelled: "Demo data generation gekanselleer.",
    demoDataStatus: "Demo Data Status",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, quick laai op, moderation, terugvoer & sekuriteit.",
    demoVideos: "demo videos",
    description: "Beskrywing",
    device: "Toestel:",
    durationDays: "Duur (days)",
    eventAccentColor: "Event accent kleur",
    eventDeleted: "Event deleted.",
    event: "Event:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Example: KuroTube Episode 1 Teaser",
    excluded: "excluded.",
    expReward: "EXP Reward",
    failedToAddShopItem: "Het misluk na voeg by winkel item.",
    failedToApproveAppeal: "Het misluk na approve appeal.",
    failedToApproveVideo: "Het misluk na approve video.",
    failedToBanTargetAccount: "Het misluk na ban target rekening.",
    failedToDeleteBanner: "Het misluk na vee uit banier.",
    failedToDeleteDemoData: "Het misluk na vee uit demo data.",
    failedToDeleteEvent: "Het misluk na vee uit event.",
    failedToDeleteMission: "Het misluk na vee uit mission.",
    failedToDeleteReportTarget: "Het misluk na vee uit rapporteer target.",
    failedToDeleteShopItem: "Het misluk na vee uit winkel item.",
    failedToDeleteVideo: "Het misluk na vee uit video.",
    failedToDismissReport: "Het misluk na dismiss rapporteer.",
    failedToHideVideo: "Het misluk na versteek video.",
    failedToPopulateDemoData: "Het misluk na populate demo data.",
    failedToRejectAppeal: "Het misluk na reject appeal.",
    failedToSaveBanner: "Het misluk na stoor banier.",
    failedToSaveEvent: "Het misluk na stoor event.",
    failedToSaveMission: "Het misluk na stoor mission.",
    failedToSendWarning: "Het misluk na stuur waarskuwing.",
    failedToUpdateBadgeSetting: "Het misluk na opdatering badge setting.",
    failedToUpdateBannerStatus: "Het misluk na opdatering banier status.",
    failedToUpdateEventStatus: "Het misluk na opdatering event status.",
    failedToUpdateFeedbackStatus: "Het misluk na opdatering terugvoer status.",
    failedToUpdateItemStatus: "Het misluk na opdatering item status.",
    failedToUpdateMissionStatus: "Het misluk na opdatering mission status.",
    failedToUpdateUserBanStatus: "Het misluk na opdatering gebruiker ban status.",
    failedToUploadVideo: "Het misluk na laai op video.",
    featured: "Uitgestalte",
    featuredContentCuratedByKurotubeAdmins: "Uitgestalte inhoud curated deur KuroTube admins.",
    feedback: "Terugvoer",
    feedbackBugReportsInbox: "Terugvoer & Bug Verslae Inbox",
    feedbackScreenshotAttachment: "Terugvoer screenshot attachment",
    fillDemoData: "Fill demo data",
    folderWillBeDeletedYourReal: "folder sal wees deleted. Jou real videos remain veilig.",
    followChannel: "Volg Kanaal",
    hide: "Versteek",
    highlightTitle: "Highlight titel...",
    home: "Tuis",
    homeBannerAdded: "Tuis banier added.",
    ifEmptyAFrameIsAutomatically: "As leeg, 'n raam is outomaties captured van die video.",
    imageUrlOptional: "Beeld URL (optional)",
    items: "Items",
    kuroOutfit: "KuroOutfit",
    kurotubeAdminPanel: "KuroTube Admin Paneel",
    limitedSeasonalEvents: "Limited Seasonal Events",
    loadingAnalyticsSummary: "Laai... ontleding summary...",
    manageMissions: "Bestuur Missies",
    markAsShort916: "Merk soos Kort (9:16)",
    markAsSpoilerHeavy: "Merk soos Spoiler-Heavy",
    markDemoVideosOnTheFeed: "Merk demo videos op die voer.",
    markResolved: "Merk Resolved",
    markReviewed: "Merk Reviewed",
    mediaSize: "Media Grootte",
    minLevel: "Min Vlak",
    missionDeleted: "Mission deleted.",
    missionTitleEGWatch5: "Mission titel (e.g. Kyk 5 Anime Videos)...",
    moderation: "Moderation",
    newMissionAdded: "Nuwe mission added!",
    noAppealsSubmittedYet: "Geen appeals submitted nog.",
    noBannersSavedYet: "Geen banners gestoor nog.",
    noMatchingAuditLogEntriesYet: "Geen matching audit log entries nog.",
    noNonDemoAccountsRegisteredYet: "Geen non-demo rekeninge registered nog.",
    noReportsMatchThisFilter: "Geen verslae match hierdie filter.",
    noSeasonalEventLinkGeneral: "Geen seasonal event skakel (General)",
    noUserFeedbackMatchesTheFilter: "Geen gebruiker terugvoer matches die filter.",
    noVideosInDatabaseYet: "Geen videos in database nog.",
    oneTime: "Een-Tyd",
    openOnly: "Open Slegs",
    openReports: "Open Verslae",
    or: "of",
    originalVideoSourcesOfflineFallback: "Oorspronklik Video Sources & Vanlyn af Fallback",
    password: "Wagwoord:",
    pending: "hangende",
    phase: "Phase:",
    play: "Speel",
    postComment: "Plasing Opmerking",
    previewToken: "Voorskou Token",
    profileTheme: "Profiel Tema",
    publishVideo: "Publiseer Video",
    quickInitial1VideoTitleUpload: "Quick initial 1 video + titel laai op voor Ateljee Stage 7.",
    quickUploadAdmin: "Quick Laai op (Admin)",
    readOnlyChronologicalTrailForSign: "Lees-slegs chronological trail vir teken-ins, 2FA, sessie revocations, en koers limits.",
    realAnalyticsNonDemo: "Real Ontleding (Non-Demo)",
    realChannels: "Real Kanale",
    realVideos: "Real Videos",
    reject: "Reject",
    rejectedByAdmin: "Verwerp deur admin",
    reloadAnalytics: "Herlaai Ontleding",
    reportDismissed: "Rapporteer dismissed.",
    reportsQueue: "Verslae Queue",
    reviewAppeals: "Resensie Appeals",
    reviewerNote: "Reviewer note...",
    role: "Rol:",
    routeZonesAnime: "Route (/zones/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Gratis Video Catalog",
    safeToReRunWithoutDuplicates: "Veilig na re-run sonder duplicates. Vee uit demo data na real videos is uploaded in Ateljee (Stage 7).",
    saveBanner: "Stoor Banier",
    saveMission: "Stoor Mission",
    searchActionUidUsernameOrSummary: "Soek action, UID, gebruikersnaam, of summary...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Event Naam (e.g. Winter Reef Gala)...",
    seasonalEventSaved: "Seasonal event gestoor!",
    security: "Sekuriteit",
    securityAuditLogImmutable: "Sekuriteit Audit Log (Immutable)",
    selectAVideoAndEnterA: "Kies 'n video en voer in 'n titel eerste.",
    sender: "Sender:",
    shareVideo: "Deel Video",
    shopItemDeleted: "Winkel item deleted.",
    shortEventDescription: "Kort event beskrywing...",
    shortSubtitle: "Kort onderskrif...",
    shortVideoSummary: "Kort video summary...",
    showingUserFeedbackSubmittedFromSettings: "Showing gebruiker terugvoer submitted van Instellings (S12-04) en Hulp Middel.",
    stickerPack: "Plakker Pack",
    subCategory: "Sub-Kategorie",
    switchAccount: "Skakelaar Rekening",
    tagsCommaSeparated: "Merkers (comma separated)",
    target: "Target",
    targetAccountBanned: "Target rekening banned.",
    targetDeletedTakenDown: "Target deleted/taken af.",
    testAccount: "Test rekening:",
    thisPageIsOnlyAvailableFor: "Hierdie bladsy is slegs beskikbaar vir ",
    thumbnailOptional: "Kleinkiekie (Optional)",
    toContinue: "na gaan voort:",
    toUpdateToTheLatestSeekable: "na opdatering na die nuutste seekable format.",
    total: "totaal",
    type: "Type",
    typeDeleteDemoToConfirm: "Type Vee uit Demo na bevestig.",
    unban: "Unban",
    until: "tot",
    uploadVideo: "Laai op Video",
    userModeration: "Gebruiker Moderation",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses amptelik royalty-gratis HTTPS stroom sources (Wikimedia Commons, Internet Archive, Blender Grondslag, Video.js) met automatic fallback na plaaslik knipsels wanneer vanlyn af.",
    videoApproved: "Video goedgekeur.",
    videoDeleted: "Video deleted.",
    videoFileMp4Webm: "Video Lêer (MP4/WebM) *",
    videoHidden: "Video hidden.",
    videoMoodOptional: "Video Mood (Optional)",
    videoTitle: "Video Titel *",
    videosShorts: "Videos & Kort video's",
    videosList: "Videos List",
    views: "Kyke",
    virtualCoinShop: "Virtueel Munt Winkel",
    warn: "Warn",
    warningSentToUser: "Waarskuwing sent na gebruiker.",
    warnings: "Warnings:",
    watchMinutes: "Kyk Minutes",
    watchVideos: "Kyk Videos",
    weekly: "Weekliks",
    zone: "Zone",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "A/B experiments require 2 na 3 variants.",
    buttonsButtonRippleEffect: "Knoppies (Button & Ripple Effect):",
    closeDrawer: "Sluit laai",
    closeDrawer_2: "Sluit Laai",
    closeReactionDuet: "Sluit Reaction Duet",
    closeVoting: "Sluit Voting",
    dangerButtonClicked: "Danger knoppie clicked!",
    ghostButtonClicked: "Ghost knoppie clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Plaaslik rekening verifikasie e-pos. Gebruik die token of knoppie onder na gaan voort.",
    maximum2TitleVariants: "Maksimum 2 titel variants.",
    maximum3ThumbnailVariants: "Maksimum 3 kleinkiekie variants.",
    openAdminPanel: "Open Admin Paneel",
    openAnyVideoAndTapThe: "Open enige video en tik die Study knoppie onder die speler na capture words van onderskrifte.",
    openAnyVideoPlayerToCreate: "Open enige video speler na skep Markdown tydstempel notas of kleur bookmarks op die seek balk.",
    openSlideDrawerDemo: "Open Slide Laai Demo",
    openVoting: "Open Voting",
    outlineButtonClicked: "Outline knoppie clicked!",
    primaryButtonClicked: "Primary knoppie clicked!",
    secondaryButtonClicked: "Secondary knoppie clicked!",
    toggle: "Skakel",
    toggleAllIcons: "Skakel Alle Ikone",
    uploadedSintel1080pBlenderOpenMovie: "Uploaded: Sintel 1080p Blender Open Fliek Resensie!",
  },
  routes: {
    applicationError: "Application Fout",
    failedToLoadAdminPanel: "Het misluk na Laai Admin Paneel",
    failedToLoadChannel: "Het misluk na Laai Kanaal",
    failedToLoadCircleDetails: "Het misluk na Laai Circle Besonderhede",
    failedToLoadClipDetails: "Het misluk na Laai Knipsel Besonderhede",
    failedToLoadClips: "Het misluk na Laai Knipsels",
    failedToLoadCommunityCircles: "Het misluk na Laai Gemeenskap Circles",
    failedToLoadCommunityGuidelines: "Het misluk na Laai Gemeenskap Guidelines",
    failedToLoadContributionsHub: "Het misluk na Laai Contributions Hub",
    failedToLoadConversation: "Het misluk na Laai Conversation",
    failedToLoadDataInspector: "Het misluk na Laai Data Inspector",
    failedToLoadDevMailbox: "Het misluk na Laai Ontwikkelaar Mailbox",
    failedToLoadDigitalWellbeing: "Het misluk na Laai Digital Wellbeing",
    failedToLoadDownloads: "Het misluk na Laai Aflaaie",
    failedToLoadEmbedPlayer: "Het misluk na Laai Embed Speler",
    failedToLoadFollowing: "Het misluk na Laai Volg",
    failedToLoadHelpCenter: "Het misluk na Laai Hulp Middel",
    failedToLoadHelpTopic: "Het misluk na Laai Hulp Topic",
    failedToLoadHistory: "Het misluk na Laai Geskiedenis",
    failedToLoadHome: "Het misluk na Laai Tuis",
    failedToLoadKuroReward: "Het misluk na Laai KuroReward",
    failedToLoadKuroShop: "Het misluk na Laai KuroShop",
    failedToLoadKurotubeStudio: "Het misluk na Laai KuroTubeStudio",
    failedToLoadKurowrapped: "Het misluk na Laai KuroWrapped",
    failedToLoadLikedVideos: "Het misluk na Laai Gehou van Videos",
    failedToLoadMessages: "Het misluk na Laai Messages",
    failedToLoadMyNotes: "Het misluk na Laai My Notas",
    failedToLoadNotifications: "Het misluk na Laai Kennisgewings",
    failedToLoadOnThisDay: "Het misluk na Laai Op Hierdie Dag Memories",
    failedToLoadPasswordRecovery: "Het misluk na Laai Wagwoord Herstel",
    failedToLoadPasswordReset: "Het misluk na Laai Wagwoord Herstel",
    failedToLoadPlaylists: "Het misluk na Laai Speellyste",
    failedToLoadPrivacyPolicy: "Het misluk na Laai Privaatheid Beleid",
    failedToLoadPrivateVault: "Het misluk na Laai Privaat Vault",
    failedToLoadProfile: "Het misluk na Laai Profiel",
    failedToLoadRegistrationPage: "Het misluk na Laai Registrasie Bladsy",
    failedToLoadReleaseSchedule: "Het misluk na Laai Release Skedule",
    failedToLoadSearchResults: "Het misluk na Laai Soek Resultate",
    failedToLoadSeriesDetails: "Het misluk na Laai Reeks Besonderhede",
    failedToLoadSeriesHub: "Het misluk na Laai Reeks Hub",
    failedToLoadSettings: "Het misluk na Laai Instellings",
    failedToLoadShorts: "Het misluk na Laai Kort video's",
    failedToLoadSignInPage: "Het misluk na Laai Teken In Bladsy",
    failedToLoadSplitView: "Het misluk na Laai Split Aansig",
    failedToLoadStudyMode: "Het misluk na Laai Study Modus",
    failedToLoadStyleGuide: "Het misluk na Laai Style Guide",
    failedToLoadTermsOfService: "Het misluk na Laai Bepalings van Diens",
    failedToLoadTopic: "Het misluk na Laai Topic",
    failedToLoadVideoPlayer: "Het misluk na Laai Video Speler",
    failedToLoadVirtualCoinAccount: "Het misluk na Laai Virtueel Munt Rekening",
    failedToLoadWatchLater: "Het misluk na Laai Kyk Later",
    failedToLoadZones: "Het misluk na Laai Zones",
    pageNotFound: "Bladsy Nie Gevind",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak Shield)",
    streakFreezeActive: " (Streak Freeze aktief!)",
    buy: "+ Koop",
    buyMore: "+ Koop Meer",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Avatar Raam",
    msg_1DayMissed1StreakFreeze: "1 dag missed — 1 Streak Freeze sal outo-protect jou streak vandag.",
    accountIsInactiveOrRestricted: "Rekening is inactive of beperk.",
    activeBoostsNone: "Aktief boosts: Geen",
    activity: "Aktiwiteit",
    allLevels: "Alle Levels",
    alreadyCheckedInToday: "Reeds checked in vandag.",
    angry: "Angry",
    autoArmed: "Outo-Armed",
    avatarPreview: "Avatar Voorskou",
    awesome: "Awesome!",
    badgeUnlocked: "BADGE UNLOCKED!",
    best: "Beste",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Raam",
    buy_2: "Koop",
    buyNow: "Koop Nou",
    cancelChangeMethod: "Kanselleer & Change Metode",
    categorySpotlight: "Kategorie Spotlight",
    checkStatusSimulatePaymentSuccess: "Kontroleer Status / Simulate Betaling Sukses",
    checkInFailed: "Kontroleer-in het misluk",
    checkedInToday: "Checked In Vandag",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Sluit badge besonderhede",
    closeCelebration: "Sluit celebration",
    closeDialog: "Sluit dialoog",
    closePreview: "Sluit voorskou",
    coinsDayCap: "Coins/Day Cap",
    common: "Common",
    completeTargetToUnlock: "Voltooi Target na Ontsluit",
    copied: "Copied!",
    current: "Current",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Daagliks Kontroleer-In",
    dailyCoinCap: "Daagliks Munt Cap",
    date: "Datum",
    detail: "Detail",
    downloadQr: "Laai af QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Nou",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic updated!",
    excited: "Excited",
    failedToClaimMission: "Het misluk na claim mission",
    failedToEquipItem: "Het misluk na equip item",
    failedToUpdateProfileShowcase: "Het misluk na opdatering profiel vertoning",
    failedToUseItem: "Het misluk na gebruik item",
    filterMonth: "Filter month",
    fireShot: "Fire Shot",
    frame: "Raam",
    framePreview: "Raam Voorskou",
    happy: "Happy",
    instantQrisAllEWallets: "Instant QRIS (All E-Wallets)",
    insufficientVirtualCoinsBalance: "Onvoldoende Virtueel Munte balans.",
    itemIsNotAvailableInThe: "Item is nie beskikbaar in die winkel.",
    itemNotOwnedInInventory: "Item nie owned in inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "KuroCostume",
    kuroMascot: "KuroMascot",
    kuroRewardNavigation: "KuroReward Navigasie",
    kuroShop: "KuroShop",
    kuroShopCategories: "KuroShop Categories",
    kuroShopCategoryCarousel: "KuroShop Kategorie Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Tik Kuro na klets!",
    ledger: "Grootboek",
    ledgerEntryDetails: "Grootboek Entry Besonderhede",
    legendary: "Legendary",
    levelUp: "Vlak Op!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limited",
    limitedEvent: "LIMITED EVENT",
    list: "List",
    locked: "Locked",
    love: "Love",
    maxLevel: "Max Vlak",
    minimize: "Minimaliseer",
    missed2DaysCheckInRestarts: "Missed 2+ dae — kontroleer-in restarts van Dag 1.",
    missionNotFound: "Mission nie gevind.",
    missionProgressHasNotReachedThe: "Mission vordering het nie reached die target nog.",
    missionRewardHasAlreadyBeenClaimed: "Mission reward het reeds been claimed vir hierdie tydperk.",
    mood: "Mood",
    needCoins: "Benodig Munte",
    newPerksUnlocked: "Nuwe Perks Unlocked:",
    nextItem: "Volgende item",
    noActiveMissions: "Geen Aktief Missies",
    noBadgesInThisCategory: "Geen Badges in Hierdie Kategorie",
    noMatchingOutfitsOrItemsFound: "Geen matching uitrustings of items gevind.",
    noPublicCatalogVideosFoundYet: "Geen publiek catalog videos gevind nog.",
    noUnlockedBadgesYet: "Geen Unlocked Badges Nog",
    notOwned0x: "Nie owned (0x)",
    on: "Op",
    onlyAdminsCanDeleteCatalogItems: "Slegs Admins kan vee uit catalog items.",
    onlyAdminsCanManageSeasonalEvents: "Slegs Admins kan bestuur seasonal events.",
    onlyAdminsCanModifyMissions: "Slegs Admins kan modify missies.",
    onlyAdminsCanModifyShopItems: "Slegs Admins kan modify winkel items.",
    openKuroBuddy: "Open KuroBuddy",
    outOfStockPurchaseOneFirst: "Out van stock. Aankoop een eerste in die KuroShop.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Druk \"Fire Shot\" na voorskou regstreeks flying danmaku",
    previewOnProfileCardBackdrop: "Voorskou op profiel kaart backdrop",
    previousItem: "Vorige item",
    progress: "Vordering",
    purchaseFailed: "Aankoop het misluk",
    rare: "Rare",
    readyToday: "Ready Vandag",
    recommend: "Recommend",
    removeFromShowcase: "Verwyder van Vertoning",
    rest: "Rest",
    rewardsOutfits: "Rewards & Uitrustings",
    sad: "Sad",
    scared: "Scared",
    searchLedger: "Soek grootboek...",
    searchOutfitsFramesDanmakuStickers: "Soek uitrustings, rame, danmaku, stickers...",
    selectKuroMood: "Kies KuroMood:",
    serverVerified: "Bediener Geverifieer",
    shopItemNotFound: "Winkel item nie gevind.",
    showAll: "Wys Alle",
    showAllBadges: "Wys Alle Badges",
    signInIsRequired: "Teken in is vereis.",
    signInToEarnLevel06: "Teken in na verdien Vlak 0–6 EXP, Daagliks Kontroleer-In streaks, missies, en 34 illustrated badges.",
    signInToEquipItems: "Teken in na equip items.",
    signInToPreviewAndUnlock: "Teken in na voorskou en ontsluit Kuro uitrustings, avatar rame, profiel themes, en utility items met Virtueel Munte.",
    signInToTrackYourVirtual: "Teken in na sneller jou Virtueel Munt & EXP balans.",
    signInWithAnActiveAccount: "Teken in met 'n aktief rekening na claim missies.",
    signInWithAnActiveAccount_2: "Teken in met 'n aktief rekening na perform daagliks kontroleer-in.",
    signInWithAnActiveAccount_3: "Teken in met 'n aktief rekening na winkel.",
    signInWithAnActiveAccount_4: "Teken in met 'n aktief rekening na gebruik utility items.",
    sort: "Sorteer:",
    statusUnlocked: "Status: Unlocked!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal works outomaties na protect jou streak as jy miss 1 dag.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Ondersteun deur Alle E-Wallets & Mobile Banking",
    table: "Table",
    tapKuroToSeeReactions: "Tik Kuro na sien reactions!",
    tapKuro: "Tik Kuro!",
    tapLevel: "Tik vlak",
    tapTakoOrPickAnExpression: "Tik Tako of pick 'n expression onder!",
    theme: "Tema",
    thisSeasonalEditionItemIsNo: "Hierdie seasonal edition item is geen longer aktief.",
    tickle: "Tickle",
    timestamp: "Tydstempel",
    toggleKuroBuddyPanel: "Skakel KuroBuddy paneel",
    totalPayment: "Totaal Betaling",
    tryText: "Probeer",
    trySelectingAnotherMissionFilter: "Probeer selecting nog 'n mission filter.",
    unlockThisBadgeFirstToShowcase: "Ontsluit hierdie badge eerste na vertoning it.",
    unlocked: "Unlocked",
    upcoming: "Opkomende",
    use: "Gebruik",
    utilityItemNotFound: "Utility item nie gevind.",
    validFor: "Geldig vir:",
    verifiedLedgerEntries: "geverifieer grootboek entries",
    verifyingBankIndonesiaQris: "Verifying Bank Indonesia QRIS...",
    viewEventMissions: "Aansig Event Missies",
    virtualCoins: "Virtueel Munte",
    watchVideosPostCommentsOrCheck: "Kyk videos, plasing opmerkings, of kontroleer in daagliks na ontsluit jou eerste badges.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro is taking 'n 5-minute nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Jy reeds eie hierdie cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Local)",
    accountCreatedPleasePersonalizeYourProfile: "Rekening created! Asseblief verpersoonlik jou profiel.",
    accountEmailAddress: "Rekening E-pos Adres",
    accountNotFoundToComplete2fa: "Rekening nie gevind na voltooi 2FA verifikasie.",
    addAnotherAccount: "Voeg by Nog 'n Rekening",
    alreadyHaveAnAccount: "Reeds het 'n rekening?",
    anErrorOccurredWhileProcessingThe: "'n fout het plaasgevind terwyl verwerking die versoek.",
    and: "en",
    animeFanContentCreatorOnKurotube: "Anime fan & inhoud skepper op KuroTube!",
    appTheme: "Toep Tema",
    appearanceLanguage: "Voorkoms & Taal",
    available: "Beskikbaar",
    backToSignIn: "Terug na Teken In",
    becauseKurotubeRunsOnALocal: "Because KuroTube runs op 'n plaaslik Stage 2 backend, 'n simulated e-pos het been sent na ",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Kies 'n Google rekening",
    chooseAnActiveKurotubeAccount: "Kies 'n aktief KuroTube rekening",
    chooseYourProfileAvatar: "Kies Jou Profiel Avatar",
    chooseYourVisualThemeAndApp: "Kies jou visual tema en toep taal",
    closeAccountSwitcher: "Sluit rekening switcher",
    closeSignIn: "Sluit teken in",
    confirmNewPassword: "Bevestig Nuwe Wagwoord",
    connecting: "Koppel...",
    continue: "Gaan voort",
    continueThisAction: "gaan voort hierdie action",
    continueToKurotubeWithOneTap: "Gaan voort na KuroTube met een tik:",
    continueWatchingAsGuest: "Gaan voort Kyk soos Gas",
    continueWithThisEmail: "Gaan voort met hierdie e-pos",
    createAStrongNewPasswordFor: "Skep 'n strong nuwe wagwoord vir jou KuroTube rekening",
    createKurotubeAccount: "Skep KuroTube Rekening",
    createNewAccount: "Skep Nuwe Rekening",
    creatingAccount: "Creating rekening...",
    currentPasswordIsIncorrect: "Current wagwoord is verkeerd",
    darkTheme: "Donker Tema",
    dateOfBirthMin13Years: "Datum van Birth (Min. 13 years old)",
    demoAccountsAreForInteractionSimulation: "Demo rekeninge is vir interaction simulation slegs en cannot wees gebruik na teken in.",
    demoAccountsCannotBeUsedTo: "Demo rekeninge cannot wees gebruik na teken in.",
    devMailboxDevMailbox: "Ontwikkelaar Mailbox (/dev/mailbox)",
    displayName: "Vertoon Naam",
    emailAddress: "E-pos Adres",
    emailOrUsername: "E-pos of gebruikersnaam",
    emailOrUsernameNotFound: "E-pos of gebruikersnaam nie gevind",
    enterOneOfYourUnusedSingle: "Voer in een van jou unused enkel-gebruik herstel codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Voer in die 6-digit kode van jou authenticator toep.",
    enterYourEmailOrUsername: "Voer in jou e-pos of gebruikersnaam...",
    enterYourPassword: "Voer in jou wagwoord...",
    enterYourRegisteredEmailToReceive: "Voer in jou registered e-pos na receive 'n herstel skakel",
    exampleSakuraHaruka: "Example: Sakura Haruka",
    failedToResetPassword: "Het misluk na herstel wagwoord",
    failedToSwitchAccount: "Het misluk na skakelaar rekening",
    failedToSwitchProfile: "Het misluk na skakelaar profiel",
    fair: "Fair",
    finishEnterHome: "Finish & Voer in Tuis",
    forgotPassword: "Vergeet wagwoord?",
    forgotPassword_2: "Vergeet Wagwoord?",
    googleSignInFailedPleaseTry: "Google teken-in het misluk. Asseblief probeer weer.",
    hidePassword: "Versteek wagwoord",
    iAgreeToKurotube: "I agree na KuroTube",
    invalidAuthenticatorCode: "Ongeldig authenticator kode.",
    invalidEmailAddressFormat: "Ongeldig e-pos adres format",
    invalidOrAlreadyUsedRecoveryCode: "Ongeldig of reeds gebruik herstel kode.",
    joinTheLargestCommunityOfAnime: "Join die largest gemeenskap van anime creators en kykers",
    kidsProfile: "Kids Profiel",
    kurotubeUsersMustBeAtLeast: "KuroTube gebruikers moet wees by least 13 years old.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube sal tailor video aanbevelings op jou tuis voer",
    lightTheme: "Lig Tema",
    minimum8Characters: "Minimum 8 characters...",
    mustBeSignedIn: "Moet wees signed in",
    mustBeSignedInToChange: "Moet wees signed in na change wagwoord",
    mustBeSignedInToUpdate: "Moet wees signed in na opdatering profiel",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Nuwe Wagwoord",
    newPasswordMustBeAtLeast: "Nuwe wagwoord moet wees by least 8 characters",
    newToKurotubeCommunity: "Nuwe na KuroTube Gemeenskap?",
    noSavedAccountsYetSignIn: "Geen gestoor rekeninge nog. Teken in na voeg by 'n rekening.",
    openDevMailbox: "Open Ontwikkelaar Mailbox",
    or: "Of",
    password: "Wagwoord",
    passwordConfirmationDoesNotMatch: "Wagwoord confirmation does nie match",
    passwordMustBeAtLeast8: "Wagwoord moet wees by least 8 characters",
    passwordResetLinkSentToDev: "Wagwoord herstel skakel sent na /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Wagwoord herstel token is ongeldig of verval.",
    passwordStrength: "Wagwoord strength:",
    passwordUpdatedPleaseSignIn: "Wagwoord updated! Asseblief teken in.",
    pickAFavoritePresetCharacterOr: "Pick 'n gunsteling preset character of laai op jou eie photo",
    pleaseEnterAValidEmailAddress: "Asseblief voer in 'n geldig e-pos adres",
    pleaseEnterYourDateOfBirth: "Asseblief voer in jou datum van birth (Age Beleid)",
    pleaseEnterYourDisplayName: "Asseblief voer in jou vertoon naam",
    pleaseEnterYourKurotubeAccountDetails: "Asseblief voer in jou KuroTube rekening besonderhede.",
    pleaseEnterYourKurotubeEmailOr: "Asseblief voer in jou KuroTube e-pos of gebruikersnaam",
    pleaseEnterYourPassword: "Asseblief voer in jou wagwoord",
    primaryLanguage: "Primary Taal",
    profileNotFound: "Profiel nie gevind",
    quickSignInAsNakamaGoogle: "Quick Teken in soos Nakama Google",
    recovery: "Herstel",
    recoveryLinkSent: "Herstel Skakel Sent!",
    registrationFailedPleaseTryAgain: "Registrasie het misluk. Asseblief probeer weer.",
    rememberMe: "Onthou my",
    repeatNewPassword: "Herhaal nuwe wagwoord...",
    resetPassword: "Herstel Wagwoord",
    resetTokenNotFoundPleaseCheck: "Herstel token nie gevind. Asseblief kontroleer jou skakel weer.",
    savedAccounts: "Gestoor Rekeninge",
    selectedAccountWasNotFound: "Selected rekening was nie gevind",
    showPassword: "Wys wagwoord",
    signIn: "Teken in",
    signInFailedPleaseVerifyYour: "Teken in het misluk. Asseblief verify jou credentials.",
    signInHere: "Teken in hier",
    signInToKurotube: "Teken in na KuroTube",
    signInWithGoogle: "Teken in met Google",
    signInWithYourKurotubeAccount: "Teken in met jou KuroTube rekening na interact, stoor kyk geskiedenis, en ondersteuning jou gunsteling creators!",
    signOutOfAllAccounts: "Teken Out van Alle Rekeninge",
    signUp: "Teken Op",
    signUpNow: "Teken Op Nou",
    signedOutOfAllAccounts: "Signed out van alle rekeninge",
    signingIn: "Signing in...",
    strong: "Strong",
    switchAccountProfile: "Skakelaar Rekening & Profiel",
    termsOfServiceV10: "Bepalings van Diens v1.0",
    twoStepVerification: "Two-Stap Verifikasie",
    twoStepVerification2faIsRequired: "Two-stap verifikasie (2FA) is vereis vir hierdie rekening.",
    uniqueUsername: "Unique Gebruikersnaam",
    updating: "Werk by...",
    uploadCustomPhoto: "Laai op Pasgemaak Photo",
    userNotFound: "Gebruiker nie gevind",
    usernameIsInvalidOrAlreadyTaken: "Gebruikersnaam is ongeldig of reeds taken",
    verificationFailedPleaseCheckYourCode: "Verifikasie het misluk. Asseblief kontroleer jou kode.",
    verificationToken: "Verifikasie Token",
    verificationTokenIsInvalidOrExpired: "Verifikasie token is ongeldig of verval.",
    verifySignIn: "Verify & Teken In",
    verifyUsingYourRegisteredWebauthnPasskey: "Verify met jou registered WebAuthn passkey of toestel biometrics.",
    verifyWithPasskey: "Verify met Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Very Strong (Secure)",
    veryWeak: "Very Weak",
    welcomeToKurotube: "Welkom na KuroTube!",
    whatAreYourInterests: "What Is Jou Interests?",
    youMustAgreeToTheKurotube: "Jy moet agree na die KuroTube Bepalings van Diens.",
    yourEmailHasBeenVerifiedPlease: "Jou e-pos het been geverifieer! Asseblief teken in.",
  },
  analytics: {
    activeDays: "aktief dae",
    activityIndex0100: "Aktiwiteit Index (0–100)",
    additionalCountriesBreakdown: "Additional Countries Breakdown",
    audienceAnalyticsCards: "Gehoor ontleding cards",
    backToYourAudience: "Terug na Jou Gehoor",
    clipsCreated: "Knipsels created",
    completeBreakdown: "Voltooi Breakdown",
    downloadPngCard: "Laai af PNG Kaart",
    failedToRenderKurowrappedCard: "Het misluk na render KuroWrapped kaart.",
    favoriteChannels: "Gunsteling Kanale",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kaart is ready na deel!",
    latestCreation: "Nuutste Creation",
    latestRelease: "Nuutste Release",
    nextAudienceCard: "Volgende gehoor kaart",
    notesSaved: "Notas gestoor",
    onThisDayMemories: "Op Hierdie Dag Memories",
    openFullBreakdown: "Open volle breakdown",
    peak: "Peak",
    previousAudienceCard: "Vorige gehoor kaart",
    recentActivity: "Recent Aktiwiteit",
    selectKurowrappedYear: "Kies KuroWrapped year",
    selected: "Selected",
    sessionDurationDistribution: "Sessie Duur Distribution",
    shareCard: "Deel Kaart",
    shares: "Dele",
    swipeTapAnyCardForFull: "Swiep & tik enige kaart vir volle besonderhede",
    topVideosLiveStreams: "Bo Videos & Regstreeks Streams",
    topZones: "Bo Zones",
    totalFollowers: "Totaal Volgers",
    videosDays: "Videos & Dae",
    viewCategoryDetails: "Aansig kategorie besonderhede",
    viewWatchesClipsAchievementsFromThis: "Aansig watches, knipsels & achievements van hierdie dag in verlede years",
    watchTime: "Kyk tyd",
    watchTime_2: "Kyk Tyd",
    weeklyActivityDistribution: "Weekliks Aktiwiteit Distribution",
    window: "Venster",
    yourAudience: "Jou Gehoor",
  },
  search: {
    allDurations: "Alle Durations",
    allQualities: "Alle Qualities",
    allTypes: "Alle Types",
    anytime: "Anytime",
    channels: "Kanale",
    communityCircles: "Gemeenskap Circles",
    contentChannels: "Inhoud & Kanale",
    duration: "Duur",
    episode: "Episode",
    exploreSearchContent: "Verken & Soek Inhoud",
    followers: "volgers",
    hasSubtitlesVtt: "Het Onderskrifte (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Binne Video (Subtitles)",
    long10Min: "Long (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "members",
    mostPopular: "Meeste Popular",
    mostRelevant: "Meeste Relevant",
    multiAudioDubbed: "Multi-Oudio / Dubbed",
    newest: "Newest",
    noMatchingResults: "Geen Matching Resultate",
    quality: "Gehalte",
    resetFilters: "Herstel Filters",
    season: "Seisoen",
    seasons: "Seasons",
    seriesSeasons: "Reeks & Seasons",
    short1Min: "Kort (< 1 min)",
    showAllContent: "Wys Alle Inhoud",
    sortResults: "Sorteer resultate",
    thisMonth: "Hierdie Month",
    thisWeek: "Hierdie Week",
    thisYear: "Hierdie Year",
    tryDifferentKeywordsOrAdjustDuration: "Probeer anders sleutelwoorde of adjust duur, gehalte, en laai op datum filters.",
    typeWordsOrDialogueSpokenInside: "Type words of dialogue spoken binne videos in die soek balk bo na jump straight na that moment.",
    uploadDate: "Laai op Datum",
    videoMood: "Video Mood",
    videos: "Videos",
    visitChannel: "Besoek Kanaal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktief sessies, 2FA & privaatheid",
    allTopics: "Alle Topics",
    backToHelpCenter: "Terug na Hulp Middel",
    clickToUploadScreenshot: "Klik na laai op screenshot",
    closeTopicExplorer: "Sluit Topic Explorer",
    configurePipCaptionsDanmaku: "Configure PiP, onderskrifte & danmaku",
    contactUs: "Kontak Us",
    describeYourIssueInDetailIncluding: "Describe jou issue in detail, including wanneer it het plaasgevind of enige fout messages...",
    didThisOfficialGuideHelpResolve: "Did hierdie amptelik guide hulp resolve jou issue?",
    documentTableOfContents: "Document table van inhoude",
    expandAllSteps: "Brei uit Alle Stappe",
    failedToSendSupportMessage: "Het misluk na stuur ondersteuning boodskap.",
    findGuidesFor60fpsPlaybackDanmaku: "Vind guides vir 60FPS terugspeel, danmaku, onderskrifte, rekening instellings, en vanlyn af berging.",
    guideCategories: "Guide Categories",
    guideStepsCopiedToClipboard: "Guide steps copied na clipboard.",
    guideSummary: "Guide Summary",
    guidelines: "Guidelines",
    help: "Hulp",
    helpPolicySettings: "Hulp & Beleid Instellings",
    helpCategories: "Hulp Categories",
    helpCenter: "Hulp Middel",
    helpSettings: "Hulp Instellings",
    helpTopicExplorer: "Hulp Topic Explorer",
    helpTopicSearchResults: "Hulp Topic Soek Resultate",
    howCanWeHelp: "How kan we hulp?",
    issueCategory: "Issue Kategorie:",
    issueDescription: "Issue Beskrywing:",
    kurotubeHelpCenter: "KuroTube Hulp Middel",
    kurotubeHelpTopicExplorer: "KuroTube Hulp Topic Explorer",
    loadingMoreTopics: "Laai... meer topics...",
    manageCacheResolution: "Bestuur kas & resolusie",
    maximumScreenshotSizeIs5mb: "Maksimum screenshot grootte is 5MB",
    noMatchingTopicsFound: "Geen Matching Topics Gevind",
    notHelpful: "Nie Helpful",
    of: "van",
    officialGuide: "Amptelik Guide",
    officialNotesKuroteamTips: "Amptelik Notas & KuroTeam Tips",
    officialPolicyLegalDocuments: "Amptelik Beleid & Legal Documents",
    offlineDownloads: "Vanlyn af Aflaaie",
    openHelpTopicExplorer: "Open Hulp Topic Explorer",
    openTopicExplorer: "Open Topic Explorer",
    playerAudio: "Speler & Oudio",
    pleaseDescribeYourIssueMin8: "Asseblief describe jou issue (min 8 characters)",
    pngJpgUpTo5mb: "PNG, JPG op na 5MB",
    popular: "Popular",
    popularSearches: "Popular searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privaatheid",
    questionsAboutThisPolicyContactKurotube: "Questions oor hierdie beleid? Kontak KuroTube Ondersteuning.",
    quickJump: "Quick Jump",
    quickSelfService: "Quick Self-Diens",
    readGuide: "Lees Guide",
    removeScreenshot: "Verwyder screenshot",
    reportAnIssue: "Rapporteer 'n Issue",
    screenshotAttachmentOptional: "Screenshot Attachment (Optional):",
    screenshotPreview: "Screenshot Voorskou",
    searchHelpTopics: "Soek hulp topics",
    searchTopicsDanmakuSubtitlesPip: "Soek topics (danmaku, onderskrifte, PiP)...",
    selectACategoryOrSearchStep: "Kies 'n kategorie of soek stap-vir-stap guides",
    sendHelpMessage: "Stuur Hulp Boodskap",
    sendTicketScreenshots: "Stuur ticket & screenshots",
    sendingReport: "Sending Rapporteer...",
    show8PopularTopics: "Wys 8 Popular Topics",
    showing: "Showing",
    stepByStepProcedure: "Stap-deur-Stap Procedure",
    stillNeedHelpSendAnIssue: "Steeds benodig hulp? Stuur 'n issue rapporteer na die amptelik KuroTube ondersteuning team.",
    supportMessageSavedTheKurotubeSupport: "Ondersteuning boodskap gestoor! Die KuroTube ondersteuning & Admin team kan resensie it.",
    terms: "Bepalings",
    thankYouForYourFeedback: "Dankie jy vir jou terugvoer!",
    thankYouForYourFeedbackOur: "Dankie jy vir jou terugvoer! Our team continues improving our guides.",
    theHelpTopicYouAreLooking: "Die hulp topic jy is looking vir mag het been updated of moved.",
    topicNotFound: "Topic Nie Gevind",
    topics: "topics",
    topics_2: "Topics",
    unableToCopyGuideRightNow: "Unable na kopieer guide regs nou.",
    viewGuide: "Aansig Guide",
    yesHelpful: "Yes, Helpful",
  },
  misc: {
    more: "...more",
    clickToTestActiveStateMicro: "(Click na test aktief state & micro-animasie)",
    noManualMeaningAdded: "(No manual meaning added)",
    you: "(You)",
    importFontsCssActive: "@import fonts.css aktief",
    msg_1ColorPaletteDesignTokens: "1. Kleur Palet & Ontwerp Tekens",
    msg_2TypographyKurofontShowcase: "2. Tipografie & KuroFont Vertoning",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Maskot (Klein Blou Seekat)",
    msg_4CustomSvgIconSet26: "4. Pasgemaak SVG Ikoon Stel (26 Uniform Ikone)",
    msg_5ReusableBaseUiComponents: "5. Herbruikbaar Basis UI Komponente",
    msg_6DigitCodeDoesNotMatch: "6-digit kode does nie match. Ensure toestel clock is accurate en probeer weer.",
    accountIsRestrictedFromCreatingTime: "Rekening is beperk van creating tyd capsules.",
    addedToPlaylist: "Added na speellys!",
    additionalDetailsOptional: "Additional Besonderhede (Optional)",
    allAnimeModernColorTokensKurofont: "Alle anime-modern kleur tekens, KuroFont tipografie, Tako maskot (6 poses), 26 uniform SVG ikone met micro-animasies, en herbruikbaar basis komponente vir opkomende stages.",
    animation: "Animasie",
    animeVideoTitle: "Anime Video Titel",
    appLockPinMustBe4: "Toep Sluit Speld moet wees 4 na 8 digits.",
    approveSuggestion: "Approve suggestion",
    approved: "Goedgekeur",
    approvedSkipSegments: "Goedgekeur Skip Segments",
    audioSyncCalibration: "Oudio Sinkroniseer Calibration",
    audioVolumeLevel: "Oudio Volume Vlak",
    authenticationIsRequiredForThisAction: "Verifikasie is vereis vir hierdie action.",
    autoCommunity: "Outo Gemeenskap",
    autoSync: "Outo-sinkroniseer",
    autoplayMustBeMutedMuted1: "Outospeel (must wees muted / muted=1)",
    autoplayNextVideo: "Outospeel Volgende Video",
    avatarsBadgesChipsVideoCard: "Avatars, Badges, Chips & Video Kaart:",
    backToFullEpisode: "Terug na Volle Episode",
    blockedUrl: "Geblokkeer URL",
    browserDoesNotSupportDuetRecording: "Browser Does Nie Ondersteuning Duet Opname",
    canvas2dContextIsUnavailable: "Canvas 2D context is nie beskikbaar nie",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream is nie ondersteun in hierdie WebView",
    cardRescheduledForTomorrow1Day: "Kaart rescheduled vir môre (1-dag interval).",
    changesSavedSuccessfully: "Veranderinge gestoor successfully!",
    chapterOrSkipMarkerLabelIs: "Chapter of skip marker etiket is vereis.",
    chapterTitleEGMainDiscussion: "Chapter titel (e.g., Main Discussion)",
    checkbox: "Merkblokkie",
    chooseOpmlXmlFile: "Kies .opml / .xml Lêer",
    clear: "Maak skoon",
    clearMailbox: "Maak skoon mailbox",
    clipTitleIsRequired: "Knipsel titel is vereis.",
    clipsHighlightsAreDisabledByThe: "Knipsels & Highlights is disabled deur die skepper op hierdie video.",
    commentsAreDisabledOnThisVideo: "Opmerkings is disabled op hierdie video.",
    communityChaptersSkipMarkers: "Gemeenskap Chapters & Skip Markers",
    communityCircle: "Gemeenskap Circle",
    communityContribution: "Gemeenskap Contribution",
    communityHighlights: "Gemeenskap Highlights",
    communityHighlightsAreTurnedOffBy: "Gemeenskap Highlights is turned off deur die skepper vir hierdie video.",
    communityTrack: "Gemeenskap Sneller",
    compareTwoVideosSideBySide: "Compare two videos side deur side met optional Master Clock synchronization",
    configureIceStunTurn: "Configure ICE STUN TURN",
    contentCategory: "Inhoud Kategorie",
    contentIsLoadedDirectlyFromThe: "Inhoud is loaded directly van die plaaslik database. Teken in soos Admin na laai op videos of seed demo data.",
    continueOpening: "Gaan voort Opening",
    continuePlayback: "Gaan voort Terugspeel",
    continueWatchingSeries: "Gaan voort Kyk Reeks",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Onderskrif / Oudio Dub",
    contributionsAreDisabledForThisVideo: "Contributions is disabled vir hierdie video.",
    controlOriginal: "Beheer (Oorspronklike)",
    copyHtmlTags: "Kopieer HTML Merkers",
    copyIframe: "Kopieer Iframe",
    copyJson: "Kopieer JSON",
    copyUrlManuallyFromTheField: "Kopieer URL manually van die veld.",
    createFirstClip: "Skep Eerste Knipsel",
    createYourFavoriteMomentClipFirst: "Skep jou gunsteling moment knipsel eerste so die gemeenskap kan vote en build 'n Highlights Reel.",
    creatorCurated: "Skepper Curated",
    dataExportedToJson: "Data exported na JSON",
    databaseResetToDemoData: "Database herstel na demo data",
    decisionPoint: "Decision Point",
    defaultAudio: "Verstek Oudio",
    defaultEmbedAudioTrack: "Verstek embed oudio sneller",
    defaultEmbedSubtitle: "Verstek embed onderskrif",
    defaultMicrophone: "Verstek Mikrofoon",
    describeTheContextOrTimestampOf: "Describe die context of tydstempel van die issue...",
    describeThisEpisodeOrSongLyrics: "Describe hierdie episode of liedjie lyrics...",
    destinationDomain: "Destination Domain",
    devMailbox: "Ontwikkelaar Mailbox",
    disableHighlightsTab: "Deaktiveer Highlights Oortjie",
    documentId: "Document ID",
    documents: "Documents",
    downloadQrSvg: "Laai af QR SVG",
    dueDate: "Due Datum",
    dueNow: "Due Nou",
    duplicate: "Duplicate",
    editPlaylist: "Redigeer speellys",
    editVocabulary: "Redigeer vocabulary",
    embedDisabledRestricted: "Embed Disabled / Beperk",
    embedUrl: "Embed URL",
    enableDefaultSubtitles: "Aktiveer Verstek Onderskrifte",
    endSec: "End (sec)",
    enterAValidPinToDisable: "Voer in 'n geldig Speld na deaktiveer Toep Sluit.",
    exampleCyberSakuraEpisode01: "Example: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Example: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment opstelling gestoor en begin.",
    exploreRecommended: "Verken Aanbevole",
    exported: "Exported:",
    feedIsUnavailable: "Voer is nie beskikbaar nie.",
    feedUrl: "Voer URL",
    followYourFavoriteCreatorsSoTheir: "Volg jou gunsteling creators so their nuutste oplaaie appear in die Volg oortjie.",
    formInputsTextControls: "Vorm Inputs & Text Controls:",
    from: "Van:",
    gearClicked: "Gear clicked",
    goHome: "Gaan Tuis",
    heightPx: "Hoogte (px)",
    hoverForTooltip: "Hover vir Nutswenk",
    iceServerConfigurationPublicStunOptional: "ICE Bediener Opstelling (Public STUN & Optional TURN)",
    iframeHtmlCode: "Iframe HTML Kode",
    importOpml20SubscriptionsWith: "Import OPML 2.0 Subscriptions (With Voorskou)",
    indexeddbIsNotSupportedInThis: "IndexedDB is nie ondersteun in hierdie environment",
    infoNotificationDisplayed: "Info kennisgewing displayed!",
    interactiveDrawer: "Interactive Laai",
    interactiveEventsMustHaveBetween2: "Interactive events moet het tussen 2 en 4 choices.",
    internetConnectionRestored: "Internet verbinding restored!",
    invalidChoice: "Ongeldig choice.",
    invalidClipTimeRange: "Ongeldig knipsel tyd range.",
    invalidDateTimeFormatUseYyyy: "Ongeldig date/time format. Gebruik YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Ongeldig event tydstempel.",
    invalidIanaTimezone: "Ongeldig IANA timezone.",
    invalidMoodSelection: "Ongeldig mood selection.",
    invalidOpmlFileOrBlockedBy: "Ongeldig OPML lêer of geblokkeer deur sekuriteit kontroleer.",
    invalidSettingsValue: "Ongeldig instellings waarde.",
    invalidUrlFormat: "Ongeldig URL format",
    jsonCopied: "JSON copied",
    kurotubeFeaturedHighlights: "KuroTube Uitgestalte Highlights",
    kurotubeFeedRefreshed: "KuroTube voer refreshed!",
    kurotubeMyNotesBookmarks: "KuroTube My Notas & Bookmarks",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube needs kamera en mikrofoon toestemming na record jou reaction alongside die oorspronklik video. Die kamera sal nie record outomaties tot jy druk Record.",
    kurotubeShareLink: "KuroTube deel skakel",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Oorspronklik 60FPS Anime Video Stroom",
    learning: "Learning",
    leave: "Leave",
    leftPanel: "Links Paneel",
    less: "minder",
    lightMode: "Lig Modus",
    likedYourCommentHyperbubbleAnalogSynth: "Gehou van jou opmerking: \"Hyperbubble analog synth sounds amazing\"",
    link: "Skakel:",
    localDbRoleSimulationJsonExport: "Plaaslik DB, rol simulation & JSON export",
    localVerificationOrPasswordResetEmails: "Plaaslik verifikasie of wagwoord herstel emails sal appear hier.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker applied directly na video!",
    markerApprovedMergedIntoVideo: "Marker goedgekeur & merged in video!",
    masterClockSynced: "Master Clock: Synced",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder is nie beskikbaar nie in hierdie browser",
    mentionedYouInACommentTakokuro: "Mentioned jy in 'n opmerking: \"@takokuro kontroleer out hierdie nuwe 4K 50fps fractal!\"",
    micMuted: "Mic Muted",
    microphonePermissionDeniedEnableRecordAudio: "Mikrofoon toestemming geweier. Aktiveer RECORD_AUDIO in Android/browser instellings.",
    millisecondSyncCalibration: "Millisecond sinkroniseer calibration",
    moveHighlightDown: "Move highlight af",
    moveHighlightUp: "Move highlight op",
    myNotesBookmarks: "My Notas & Bookmarks",
    newPlaylistName: "Nuwe speellys naam...",
    nextEp: "Volgende Ep",
    nextSlide: "Volgende slide",
    noDefaultSubtitle: "Geen Verstek Onderskrif",
    noMatchingVocabularyFound: "Geen matching vocabulary gevind.",
    noVideoSegmentsToStitch: "Geen video segments na stitch",
    noVideosInThisCategory: "Geen Videos in Hierdie Kategorie",
    notAuthorizedToApplyWinner: "Nie authorized na apply winner.",
    notAuthorizedToModifyThisExperiment: "Nie authorized na modify hierdie experiment.",
    notAuthorizedToRollBackExperiment: "Nie authorized na roll terug experiment.",
    notesExportedToJsonJson: "Notas exported na JSON (.json)",
    notesExportedToMarkdownMd: "Notas exported na Markdown (.md)",
    notesForCreatorOptional: "Notas vir Skepper (Optional)",
    notification: "Kennisgewing",
    now: "Nou",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Amptelik KuroTube kanaal.",
    onlyAdminAccountsAreAllowedTo: "Slegs Admin rekeninge is allowed na gebruik hierdie quick laai op feature.",
    onlyScheduledTimeCapsulesCanBe: "Slegs geskeduleerde tyd capsules kan wees edited.",
    onlyTheVideoCreatorCanManage: "Slegs die video skepper kan bestuur Highlights.",
    onlyTheVideoOwnerCanCreate: "Slegs die video eienaar kan skep A/B experiments.",
    onlyTheVideoOwnerCanManage: "Slegs die video eienaar kan bestuur timeline reactions.",
    onlyTheVideoOwnerOrAdmin: "Slegs die video eienaar of admin kan approve suggestions.",
    onlyTheVideoOwnerOrAdmin_2: "Slegs die video eienaar of admin kan bestuur interactive events.",
    oopsSomethingWentWrong: "Oops! Iets het gegaan verkeerd",
    opml20SubscriptionImport: "OPML 2.0 Intekening Import",
    opmlXmlContents: "OPML XML Inhoude",
    options: "Opsies",
    originalVideo: "Oorspronklik video",
    pasteOpml20FileContents: "Paste OPML 2.0 lêer inhoude hier (e.g. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Persoonlik Markdown notas & tydstempel markers gestoor locally en soek-indexed",
    playAt: "Speel by",
    playBoth: "Speel Both",
    playlistLinkCopied: "Speellys skakel copied!",
    playlistSavedToYourLibrary: "Speellys gestoor na jou biblioteek",
    pleaseSelectATrackFileFirst: "Asseblief kies 'n sneller lêer eerste.",
    pleaseSignInFirstToReport: "Asseblief teken in eerste na rapporteer inhoud.",
    previewXml: "Voorskou XML",
    previousSlide: "Vorige slide",
    privateFeed: "Privaat Voer",
    privateOrScheduledVideosCannotBe: "Privaat of geskeduleerde videos cannot wees embedded of shared via embed.",
    proposeNewMarker: "Propose Nuwe Marker",
    publicFeedUrl: "Publiek Voer URL",
    publicModerationApprovedContentOnly: "Publiek moderation-goedgekeur inhoud slegs",
    publishReactionDuet: "Publiseer Reaction Duet",
    pullDownToRefreshFeed: "Pull af na verfris voer",
    questionOrPromptTextIsRequired: "Question of prompt text is vereis.",
    reEnableHighlights: "Re-aktiveer Highlights",
    reaction: "Reaction",
    reactionDuetNotAllowed: "Reaction Duet Nie Allowed",
    reactionDuetPublishedWithOriginalVideo: "Reaction Duet published met oorspronklik video attribution!",
    reactionDuetStudio: "Reaction Duet Ateljee",
    reactionDuetTitle: "Reaction Duet Titel",
    reactions: "reactions",
    readingRomaji: "Reading / Romaji",
    readyToAdd: "Ready na voeg by",
    readyToTalk: "Ready na talk",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Kode",
    refreshingVideosFromDatabase: "Refreshing videos van database...",
    rejectSuggestion: "Reject suggestion",
    releaseToRefreshFeed: "Release na verfris voer",
    reportContent: "Rapporteer Inhoud",
    requestingCameraPermission: "Requesting Kamera Toestemming...",
    resetTheEntireLocalDatabaseAnd: "Herstel die hele plaaslik database en herlaai demo data?",
    restartHere: "Restart hier",
    restoreAutomaticSelection: "Herstel Automatic Selection",
    retake: "Retake",
    rightPanel: "Regs Paneel",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Voer",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds is slegs beskikbaar vir publiek versamelings",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection is nie beskikbaar nie in hierdie WebView environment.",
    saveConfiguration: "Stoor Opstelling",
    savePlaylist: "Stoor speellys",
    saveToPlaylist: "Stoor na Speellys",
    saveVocabularyFromTheVideoPlayer: "Stoor vocabulary van die video speler, practice met SM-2 Flashcards, en export jou Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Soek taal (English, Indonesia, 日本語...)",
    searchMyNotes: "Soek my notas",
    searchNoteTextBookmarkLabelsOr: "Soek note text, boekmerk labels, of video titles...",
    searchWordReadingMeaning: "Soek word, reading, meaning...",
    selectADocumentToViewJson: "Kies 'n document na aansig JSON besonderhede.",
    selectAVideoToPlay: "Kies 'n video na speel",
    selectAnEmailToRead: "Kies 'n e-pos na lees",
    selectAnOpmlFileOrPaste: "Kies 'n OPML lêer of paste OPML XML inhoude eerste.",
    selectMicrophone: "Kies mikrofoon",
    selectReportReason: "Kies Rapporteer Reason",
    selectRole: "Kies rol",
    shareEmbedVideo: "Deel & Embed Video",
    shareLink: "Deel skakel",
    sharePlaylist: "Deel speellys",
    shareQrEmbed: "Deel, QR & Embed",
    showAnswer: "Wys Answer",
    showPlayerControls: "Wys speler controls",
    sideBySide: "Side-deur-Side",
    signInAsOwnerOrAdmin: "Teken in soos eienaar of admin na resensie suggestions.",
    signInFirst: "Teken in eerste.",
    signInForStudyMode: "Teken In vir Study Modus",
    signInToApplyTheExperiment: "Teken in na apply die experiment winner.",
    signInToChooseABranch: "Teken in na kies 'n branch of interactive quiz.",
    signInToConfigure2faAuthenticator: "Teken in na configure 2FA authenticator.",
    signInToConfigureVideoHighlights: "Teken in na configure Video Highlights.",
    signInToCreateAPlaylist: "Teken in na skep 'n speellys",
    signInToCreateAndPublish: "Teken in na skep en publiseer knipsels.",
    signInToEditATime: "Teken in na redigeer 'n tyd capsule.",
    signInToEnableAppLock: "Teken in na aktiveer Toep Sluit.",
    signInToFollowChannels: "Teken in na volg kanale.",
    signInToLikeThisVideo: "Teken in na soos hierdie video.",
    signInToManageAB: "Teken in na bestuur A/B Experiments.",
    signInToPostAComment: "Teken in na plasing 'n opmerking.",
    signInToReactToComments: "Teken in na react na opmerkings.",
    signInToRegisterAPasskey: "Teken in na registreer 'n Passkey.",
    signInToRollBack: "Teken in na roll terug.",
    signInToSaveToWatch: "Teken in na stoor na Kyk Later.",
    signInToScheduleATime: "Teken in na skedule 'n tyd capsule.",
    signInToSendDanmaku: "Teken in na stuur danmaku.",
    signInToSendTimelineReactions: "Teken in na stuur timeline reactions.",
    signInToSuggestChaptersOr: "Teken in na suggest chapters of skip markers.",
    signInToUpdateExperimentStatus: "Teken in na opdatering experiment status.",
    signInToVoteForThe: "Teken in na vote vir die beste moment.",
    signInToVoteOnThis: "Teken in na vote op hierdie video mood.",
    signInWithAnActiveAccount: "Teken in met 'n aktief rekening na publiseer 'n Reaction Duet.",
    signInWithAnActiveAccount_2: "Teken in met 'n aktief rekening na stoor Study Modus vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated verifikasie & wagwoord herstel emails",
    slider: "Skuifbalk",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Sorteer vocabulary",
    speaking: "Speaking",
    speakingReleaseToMute: "Speaking (Release na demp)",
    splitComparisonView: "Split Comparison Aansig",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ahead van jou kyk vordering (Tap na onthul)",
    startSec: "Begin (sec)",
    startAtSpecificTimeT: "Begin by specific tyd (?t=)",
    startDuetRecording: "Begin Duet Opname",
    startRecommendedVideosAutomatically: "Begin aanbevole videos outomaties",
    startSeconds: "Begin sekondes",
    started4k60fpsPremiereWorldWildlife: "Begin 4K 60FPS Premiere: World Wildlife Documentary",
    stopReviewDuet: "Stop & Resensie Duet",
    storageFullWhileAssemblingVideoFree: "Berging volle terwyl assembling video. Gratis op plaaslik spasie en probeer weer.",
    studyModeStudySm2: "Study Modus (Study & SM-2)",
    submitContribution: "Dien in Contribution",
    submitReport: "Dien in Rapporteer",
    submitTrackContribution: "Dien in Sneller Contribution",
    subscribeChannel: "Teken in Kanaal",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Onderskrif-captured vocabulary & spaced repetition flashcards",
    successToast: "Sukses Toast",
    suggestChaptersSkipIntroOutroVote: "Suggest chapters, skip intro/outro, vote, of approve soos eienaar",
    suggestionRejected: "Suggestion verwerp.",
    switchTestAccount: "Skakelaar Test Rekening",
    switchToAdminDemoAccount: "Skakelaar na Admin / Demo Rekening",
    tabs: "Tabs",
    takoMascotKawaiiModernComponents: "Tako Maskot & Kawaii-Modern Komponente",
    tapCardToRevealMeaningReading: "Tik kaart na onthul meaning, reading & context sentence",
    targetLanguage: "Target Taal",
    technicalDetails: "Technical besonderhede",
    theCreatorHasDisabledCommunityContributions: "Die skepper het disabled gemeenskap contributions vir hierdie video.",
    theHighlightsTabIsDisabledFor: "Die Highlights oortjie is disabled vir hierdie video.",
    theOriginalCreatorDisabledReactionDuet: "Die oorspronklik skepper disabled Reaction Duet toestemmings vir hierdie video.",
    theOriginalVideoCreatorDisabledReaction: "Die oorspronklik video skepper disabled Reaction Duet toestemmings vir hierdie video.",
    theVideoOwnerHasDisabledEmbedding: "Die video eienaar het disabled embedding vir hierdie inhoud.",
    theVotingPeriodForBestMoments: "Die voting tydperk vir beste moments op hierdie video is closed.",
    thisDeviceBrowserDoesNotSupport: "Hierdie device/browser does nie ondersteuning WebRTC mikrofoon invoer.",
    thisIsAFriendlyAnimeTooltip: "Hierdie is 'n friendly anime nutswenk!",
    thisSideDrawerCanBeUsed: "Hierdie side laai kan wees gebruik vir speellyste, kyk-later queues, of quick instellings.",
    thisTotpCodeHasAlreadyBeen: "Hierdie TOTP kode het reeds been gebruik. Wag vir die volgende 30-tweede kode.",
    thisVideoIsUnavailableForEmbedding: "Hierdie video is nie beskikbaar nie vir embedding due na moderation status.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Tyd capsule is geen longer in geskeduleerde status.",
    timeCapsuleLengthMustBe1500: "Tyd capsule lengte moet wees 1500 characters of minder.",
    timeCapsuleTextMustBe1: "Tyd capsule text moet wees 1 na 1500 characters.",
    timeCapsuleUnlockTimeMustBe: "Tyd capsule ontsluit tyd moet wees in die toekoms.",
    timedOutReadingVideoMetadataOr: "Timed out reading video metadata of lêer is corrupted.",
    timelineReactionsAreDisabledByThe: "Timeline reactions is disabled deur die video eienaar.",
    timingSyncNotesTranslationGlossaryOr: "Timing sinkroniseer notas, vertaling glossary, of credits...",
    to: "Na:",
    tokenCode: "Token Kode",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator is nie aktief op hierdie rekening.",
    totpCodeOrPasswordVerificationIs: "TOTP kode of wagwoord verifikasie is vereis na deaktiveer 2FA.",
    trackLabel: "Sneller Etiket",
    trendingTopics: "Trending Topics",
    trimClipBeforePublishing: "Trim Knipsel Voor Publishing",
    tryPickingAnotherCategoryOrReset: "Probeer picking nog 'n kategorie of herstel die filter na Alle.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (optional)",
    unknownLimitedContainerMetadataInBrowser: "Onbekend (limited container metadata in browser)",
    unlockTimeMustBeInThe: "Ontsluit tyd moet wees in die toekoms.",
    unlockingNow: "Unlocking nou",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Unrecognized encrypted TOTP key format.",
    unsupportedPhotoFormatUsePngJpg: "Nie ondersteun nie photo format. Gebruik .png, .jpg, .jpeg, .heic, of .gif.",
    unsupportedReactionEmoji: "Nie ondersteun nie reaction emoji.",
    uploadAudioDubFileMp3Wav: "Laai op Oudio Dub Lêer (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Laai op Onderskrif Lêer (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Gebruik headphones/earphones terwyl opname so die oorspronklik video klank does nie voer terug in jou mikrofoon.",
    userAvatar: "Gebruiker Avatar",
    usesPublicStunByDefaultFor: "Uses publiek STUN deur verstek vir P2P. Vir strict NAT oor networks, voer in jou eie TURN credentials (never hardcoded in die toep).",
    validationGoesHere: "Validation goes hier...",
    verification: "Verifikasie",
    verifyAccount: "Verify Rekening",
    video: "video",
    videoCardClicked: "Video Kaart clicked!",
    videoDescriptionSynopsis: "Video Beskrywing & Synopsis",
    videoFileCouldNotBeDecoded: "Video lêer kon nie wees decoded deur die browser speler.",
    videoIsUnavailableForHighlightVoting: "Video is nie beskikbaar nie vir highlight voting.",
    videoIsUnavailableForTimeCapsules: "Video is nie beskikbaar nie vir tyd capsules.",
    videoLinkQrCode: "Video skakel QR kode",
    viewAllCategories: "Aansig Alle Categories",
    viewerReactionDensityMapOnTimeline: "Viewer reaction density map op timeline",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary updated.",
    voiceRoomAccessDenied: "Stem room toegang geweier.",
    voteForTopMomentClipsFrom: "Vote vir bo moment knipsels van hierdie episode na feature in die Highlights Reel.",
    votingClosed: "Voting Closed",
    votingOpen: "Voting Open",
    watchNow: "Kyk Nou",
    watchRoomVoiceChat: "Kyk Room Stem Klets",
    widthPx: "Wydte (px)",
    word: "Word",
    youDoNotHavePermissionTo: "Jy do nie het toestemming na redigeer hierdie tyd capsule.",
    yourAccountIsRestrictedFromVoting: "Jou rekening is beperk van voting.",
    yourReportHasBeenSentTo: "Jou rapporteer het been sent na die KuroTube moderation team.",
    yourStoryPathMap: "Jou Story Path Map",
    daySun: "Sun",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Sleep modus aktief — outospeel paused.",
    loopRecordingEmptyCors: "Lus opname is leeg. Maak seker die video is playing en supports CORS.",
    noEffect: "Geen Effect",
    kuroHud: "KuroHUD",
    sakuraFrame: "Sakura Raam",
    studioVignette: "Ateljee Vignette",
    calculating: "Calculating...",
    fileWord: "lêer",
    msg_28Days: "28 Dae",
    welcomeYourCommunity: "Welkom Jou Gemeenskap",
    inviteFollowersToStartADiscussion: "Invite volgers na begin 'n discussion deur posting 'n ready-na-gebruik ateljee welkom boodskap.",
    useTemplate: "Gebruik Template",
    pinFeaturedPost: "Speld Uitgestalte Plasing",
    highlightReleaseSchedulesOrYourLatest: "Highlight release schedules of jou nuutste poll by die very bo van die gemeenskap voer.",
    managePin: "Bestuur Speld",
    growYourCommunity: "Grow Jou Gemeenskap",
    inviteMoreFansToJoinBy: "Invite meer fans na join deur sharing jou kanaal gemeenskap hub skakel.",
    publicCreatorOnly: "Publiek • Skepper Slegs",
    creatorOnlyPostsModeActive: "Skepper-slegs posts modus aktief",
    creatorOnly: "Skepper Slegs",
    myPosts: "My posts",
    saveModerationSettings: "Stoor Moderation Instellings",
    promoteToModerator: "Promote na Moderator",
    memberMutedFor15Minutes: "Lid muted vir 15 minutes.",
    mute15Minutes: "Demp 15 minutes",
    notFound: "Nie Gevind",
    noNotifications: "Geen kennisgewings",
    tapToExpand: "Tik na brei uit",
    mentionMessageCollapsedTapToShow: "Mention (@) boodskap collapsed — Tik na wys",
    kidsProfile: "+ Kids Profiel",
    darkDefault: "Donker (Verstek)",
    light: "Lig",
    amoledPureBlack: "AMOLED Pure Black",
    highContrastWcagAaa: "High Kontras (WCAG AAA)",
    fullAnimations: "Volle Animasies",
    reducedMotion: "Reduced Motion",
    offNoTransitions: "Off (No Transitions)",
    msg_56pxLarge: "56px (Large)",
    comfortableDefault: "Comfortable (Verstek)",
    shortcutGuide: "Shortcut \"?\" Guide",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Max Gehalte",
    quietHoursOff: "Quiet Hours: OFF",
    viewer: "Viewer",
    incognitoOff: "Incognito off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, Toep Sluit Speld & Sessies",
    preferNotToSay: "Prefer nie na say",
    apply: "Apply",
    thatNicknameIsReservedOrDisallowed: "That bynaam is reserved of disallowed.",
    saveAvatar: "Stoor Avatar",
    month: "Month",
    standby: "Standby",
    deviceSettings: "Toestel Instellings",
    disabledAll: "Disabled Alle",
    highBetterQualityClearerImages: "High (Better gehalte, clearer beelde)",
    autoRecommended: "Outo (aanbevole)",
    adjustsToGiveYouTheBest: "Adjusts na gee jy die beste experience vir jou conditions",
    higherPictureQuality: "Hoër prent gehalte",
    usesMoreData: "Uses meer data",
    dataSaver: "Data saver",
    lowerPictureQuality: "Laer prent gehalte",
    higherAudioQuality: "Hoër oudio gehalte",
    availableForSomeVideosWithKurotube: "Beskikbaar vir sommige videos met KuroTube Premium. Uses meer data.",
    usesLessData: "Uses minder data",
    enableAutoPlay: "Aktiveer Outo-Speel",
    autoPlayOnWiFiData: "Outo-Speel op Wi-Fi/Data-Free/Mobile",
    verstek: "Verstek",
    browserPictureInPictureApiIs: "Browser Prent-in-Prent API is nie beskikbaar nie op hierdie browser; fallback mini-speler stays aktief.",
    standardMode: "Standard Modus",
    autoBalanceVolumeBetweenDifferentVideos: "Outo-balans volume tussen anders videos",
    highDynamicMode: "High Dynamic Modus",
    retainMoreSoundDetailsButVolume: "Retain meer klank besonderhede, but volume is kleiner",
    downloadVideosToSdCardNo: "Laai af videos na SD kaart (no removable SD kaart detected op hierdie toestel)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Badges",
    activeViewersBuildChannelLoyaltyPoints: "Aktief kykers build kanaal loyalty points tydens KuroTube regstreeks broadcasts na appear op die bo supporter board en vertoon kanaal tier badges. Turning hierdie off hides jou rank op die board en disables tier badges.",
    liveWatchExpBonus: "Regstreeks Kyk EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Jou KuroTube rekening steadily earns bonus EXP terwyl actively kyk ongoing regstreeks streams.",
    liveGiftStickerHighlights: "Regstreeks Gift & Plakker Highlights",
    animatedStickerMilestonesAndKurocoinSupport: "Animated plakker milestones en KuroCoin ondersteuning gifts sent tydens 'n uitsending appear soos highlighted notices in die stream klets voer.",
    copyDiagnosticInfo: "Kopieer Diagnostic Info",
    submitFeedback: "Dien in Terugvoer",
    notYetCertified: "Nie Nog Certified",
    msg_15Minutes: "15 minutes",
    msg_30Minutes: "30 minutes",
    msg_60Minutes: "60 minutes",
    msg_120Minutes: "120 minutes",
    postUnpinned: "Plasing unpinned.",
    readMore: "...Read meer",
    postPublishedSuccessfully: "Plasing published successfully!",
    showSceneStrip: "Wys Scene Strip",
    controlA: "Beheer (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "A/B experiment draft gestoor.",
    addVariantC: "+ Voeg by Variant C",
    optionAExploreNorthCorridor: "Option 'n — Verken North Corridor",
    optionBReturnToMainDeck: "Option B — Return na Main Deck",
    startingPreFlightQa: "Begin Pre-Flight QA...",
    startPreFlightQa: "Begin Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Alle checks passed met geen warnings",
    requiresAudioDecodeVideoMetadata: "Requires oudio decode + video metadata",
    totalViews: "Totaal Kyke",
    avgWatchTime: "Avg Kyk Tyd",
    interactionsReactions: "Interaksies & Reactions",
    channelFollowers: "Kanaal Volgers",
    trafficSources: "Traffic Sources",
    viewerDevices: "Viewer Toestelle",
    estimatedRegionCountryLocale: "Estimated Region / Country (Locale)",
    submitAppealRequest: "Dien in Appeal Versoek",
    showMore: "Wys meer",
    anyoneCanSearchForAndView: "Anyone kan soek vir en aansig",
    anyoneWithTheLinkCanView: "Anyone met die skakel kan aansig",
    onlyYouAndPeopleYouChoose: "Slegs jy en people jy kies kan aansig",
    pickADateAndTimeTo: "Pick 'n datum en tyd na maak jou video publiek of Premiere",
    private: "privaat",
    createAdd: "Skep & Voeg by",
    webhookPaused: "Webhook paused.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Delivery attempted en logged (check endpoint CORS/server as status is retrying).",
    usageTester: "Usage & Tester",
    documentation: "Dokumentasie",
    neverUsed: "Nooit gebruik",
    enable: "Aktiveer",
    sendRequest: "Stuur Versoek",
    localAudioReady: "Plaaslik oudio ready",
    cameraUnavailable: "Kamera Nie beskikbaar nie",
    less_2: "Minder",
    notMadeForKids: "Nie Made vir Kids",
    practiceMode: "Practice modus",
    holdRiskyChatMessagesForReview: "Hou vas risky klets messages vir resensie",
    showTopFansLeaderboardDuringLive: "Wys Bo Fans leaderboard tydens regstreeks",
    grantWatchTimeExpToViewers: "Grant kyk-tyd EXP na kykers",
    showLiveMilestoneCelebrations: "Wys regstreeks milestone celebrations",
    permissionRequired: "Toestemming vereis",
    reviewContributions: "Resensie Contributions",
    commentsDanmaku: "Opmerkings & Danmaku",
    communityPosts: "Gemeenskap Posts",
    hideComment: "Versteek opmerking",
    hideDanmaku: "Versteek danmaku",
    attachImageOptional: "Heg aan Beeld (Optional)",
    shortsVideo: "Kort video's Video",
    manageContent: "Bestuur Inhoud",
    retentionViewsPerformance: "Retention, kyke & performance",
    uploadQueue: "Laai op Queue",
    chunkedMultiPartUploads: "Chunked & multi-part oplaaie",
    premiereSchedule: "Premiere Skedule",
    configureCountdownWaitingRoom: "Configure countdown & wag room",
    statusAppeals: "Status & Appeals",
    policyAccountReviews: "Beleid & rekening reviews",
    deviceAudio: "Toestel Oudio",
    addSound: "Voeg by klank",
    startShortsRecording: "Begin Kort video's opname",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-slegs laai op is enabled in Data Stoor Instellings)",
    auto169HdRatioDetection: "Outo (16:9 HD / Verhouding Detection)",
    selectVideosToUpload: "Kies videos na laai op",
    recommendedForRegularVideosAutoShorts: "Aanbevole vir regular videos & outo-Kort video's",
    publishedDirectlyToTheKurotubeShorts: "Published directly na die KuroTube Kort video's voer",
    groupSequentialEpisodesP1P2Etc: "Groep sequential episodes (P1, P2, etc.)",
    watchRelatedEpisode: "Kyk related episode",
    aiDisclosure: "AI disclosure",
    tags: "Merkers",
    includesPaidPromotion: "Includes paid promotion",
    uploadSubtitlesOrAutoGenerate: "Laai op Onderskrifte of Outo-generate",
    manageMultiLanguageDubbing: "Bestuur multi-taal dubbing",
    manageVideoVersions: "Bestuur video versions",
    thumbnailsPerLanguage: "Thumbnails per taal",
    manageVideoChapters: "Bestuur video chapters",
    passedAllPreFlightQaChecks: "Passed alle Pre-Flight QA checks",
    xRayCardAdded: "X-Ray kaart added.",
    addNewXRayCard: "Voeg by Nuwe X-Ray Kaart",
    addXRayCard: "Voeg by X-Ray Kaart",
    suggestionSubmittedForCommunityVotingOwner: "Suggestion submitted vir gemeenskap voting & eienaar approval.",
    labelEGAnimeIntroEnd: "Etiket (e.g., Anime Intro / End Credits)",
    pending: "Hangende",
    removedFromPlaylist: "Removed van speellys",
    linkQr: "Skakel & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Teken in na stoor study vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Lus Line",
    saveVocabularyStudyMode: "Stoor Vocabulary (Study Modus)",
    moment: "Moment",
    closeVocabularyForm: "Sluit vocabulary vorm",
    loopThisLine: "Lus Hierdie Line",
    repeatSegment: "Herhaal segment",
    loopActive: "Lus Aktief",
    loopLine: "Lus Line",
    tapAWordFromTheActive: "Tik 'n word van die aktief onderskrif of redigeer directly:",
    wordPhrase: "Word / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Reading (Optional)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Vertaling",
    eGThankYou: "e.g. Dankie jy",
    additionalNotesOptional: "Additional Notas (Optional)",
    usageContextOrGrammarNotes: "Usage context of grammar notas...",
    openStudy: "Open /study",
    saveToFlashcards: "Stoor na Flashcards",
    signInToUseWatchLater: "Teken in na gebruik Kyk Later",
    videoLinkCopiedToClipboard: "Video skakel copied na clipboard!",
    unableToCopyLink: "Unable na kopieer skakel",
    videoHiddenFromYourRecommendations: "Video hidden van jou aanbevelings",
    reportVideo: "Rapporteer Video",
    study: "Study",
    joinVoice: "Join Stem",
    holdPttOrVKey: "Hou vas PTT (or V key)",
    micActive: "Mic Aktief",
    listen: "Listen",
    copyOrderNo: "Kopieer Volgorde Geen.",
    demoBadgeHidden: "\"DEMO\" badge hidden.",
    startingDemoDataGeneration: "Begin demo data generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Alle Statuses",
    video_2: "Video",
    removedVideo: "Removed Video",
    accountBanned: "Rekening banned.",
    info: "Info",
    warning: "Waarskuwing",
    thankYouForSupportingThisWeek: "Dankie jy vir supporting hierdie week's special episode release! Stay tuned vir agter-die-scenes knipsels in die Videos & Kort video's oortjie.",
    msg_2HoursAgo: "2 uur gelede",
    openAnimationCollection1BigBuck: "Open Animasie Collection #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Open Animasie Collection #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Open Animasie Collection #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Open Animasie Collection #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Fast Motion Vertikaal Test — High Raam Precision",
    msg_482k: "48,2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Action — Slow Motion Clarity",
    msg_317k: "31,7K",
    msg_3DaysAgo: "3 dae gelede",
    verticalOceanWavesHdTropicalScenery: "Vertikaal Oseaan Waves — HD Tropical Scenery",
    msg_194k: "19,4K",
    msg_6DaysAgo: "6 dae gelede",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Write 'n plasing of discussion vir hierdie kanaal...",
    joinCircle: "Join Circle",
    sendAMessageToTheChat: "Stuur 'n boodskap na die klets room...",
    joinCircleToSendMessages: "Join Circle na stuur messages",
    rsvpConfirmed: "RSVP confirmed!",
    watchPartyReminderEnabled: "Kyk Party reminder enabled!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Popular Topics",
    yourFeedbackHasBeenNotedTo: "Jou terugvoer het been noted na improve hierdie guide.",
    copySteps: "Kopieer Stappe",
    collapseAllSteps: "Vou toe Alle Stappe",
    kurowrappedCardDownloaded: "KuroWrapped kaart downloaded!",
    memoryCardDownloaded: "Memory kaart downloaded.",
    clips: "Knipsels",
    badges: "Badges",
    tapArrowsToBrowseOtherDates: "Tik arrows na blaai ander dates",
    allActive: "Alle Aktief",
    archive: "Archive",
    personal: "Persoonlik",
    directChat: "Direct Klets",
    unarchived: "Unarchived.",
    notes: "Notas",
    note: "Note",
    importantPriority: "Belangrik & Priority",
    readyToPreview: "Ready na Voorskou",
    buildDigest: "Build Digest",
    newVideoAlertsFromChannelsYou: "Nuwe video alerts van kanale jy volg, opmerking antwoorde, en interaksies sal appear hier in real tyd.",
    setPriority: "Stel Priority",
    markAsRead: "Merk soos lees",
    markChannelPriority: "Merk Kanaal Priority",
    unlockPrivateVault: "Ontsluit Privaat Vault",
    offItemsRemainInThisVault: "Off: Items remain in hierdie vault list but stay visible in main feeds.",
    vaultQuickHideDisabled: "Vault Quick-Versteek disabled",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Locked deur Toep Sluit Speld",
    playVideo: "Speel Video",
    pauseShort: "Pause Kort",
    youGuest: "Jy (Guest)",
    noShortsVideos916Yet: "Geen Kort video's Videos (9:16) Nog",
    resetFiltersToGetBackTo: "Herstel filters na kry terug na enjoying alle KuroTube Kort video's.",
    sendFeedback: "Stuur Terugvoer",
    masterClockFree: "Master Clock: Gratis",
    content: "Inhoud",
    premiere: "Premiere",
    appeals: "Appeals",
    allDueCardsCompleted: "Alle Due Cards Voltooi!",
    theSm2AlgorithmHasScheduled: "Die SM-2 algorithm het geskeduleerde jou volgende resensie sessie based op jou mastery.",
    again: "Weer",
    msg_1Day: "1 dag",
    hard: "Hard",
    good: "Goed",
    easy: "Easy",
    msg_1TokensColors: "1. Tekens & Colors",
    msg_2TypographyKurofont: "2. Tipografie (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Maskot (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Ikoon Stel",
    msg_5BaseUiComponents: "5. Basis UI Komponente",
    darkMode: "Donker Modus",
    sensorReady: "Sensor Ready",
    network: "Netwerk",
    power: "Power",
    bedtimeModeActiveNow: "Bedtime Modus aktief nou",
    enableBedtimeModeNowTestUi: "Aktiveer Bedtime Modus Nou (Test UI Dim)",
    kidsProfileAvailable: "Kids Profiel Beskikbaar",
    sendRecoveryLink: "Stuur Herstel Skakel",
    saveNewPassword: "Stoor Nuwe Wagwoord",
    passwordReset: "Wagwoord Herstel",
    localAccountPasswordResetRequestClick: "Plaaslik rekening wagwoord herstel versoek. Klik die knoppie onder na herstel jou wagwoord.",
    experimentConfigurationSaved: "Experiment opstelling gestoor.",
    videoTitleAndThumbnailRestoredTo: "Video titel en kleinkiekie restored na pre-experiment baseline.",
    newTrackContributionPendingReview: "Nuwe Sneller Contribution Hangende Resensie",
    trackContributionRejected: "Sneller Contribution Verwerp",
    trackContributionApproved50Exp: "Sneller Contribution Goedgekeur! (+50 EXP)",
    channelNotFound: "Kanaal nie gevind.",
    privateOrUnlistedPlaylistsAreNot: "Privaat of unlisted speellyste is nie exposed via publiek feeds.",
    kurotubePlaylist: "KuroTube Speellys",
    channelNotFoundInLocalKurotube: "Kanaal nie gevind in plaaslik KuroTube directory.",
    alreadySubscribed: "Reeds subscribed.",
    signInToImportOpmlSubscriptions: "Teken in na import OPML subscriptions.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated temporary mislukking terwyl writing intekening.",
    channelIsNoLongerAvailable: "Kanaal is geen longer beskikbaar.",
    failedToSubscribeToThisChannel: "Het misluk na teken in na hierdie kanaal.",
    dailyCheckIn: "daagliks kontroleer-in",
    missionRewardClaim: "mission reward claim",
    highlightVote: "highlight vote",
    msg_127001Local2fa: "127.0.0.1 (Local + 2FA)",
    verifyYourKurotubeAccount: "Verify Jou KuroTube Rekening",
    ifTheEmailIsRegisteredA: "As die e-pos is registered, 'n herstel skakel het been sent na jou inbox (check /dev/mailbox).",
    resetYourKurotubePassword: "Herstel Jou KuroTube Wagwoord",
    passwordResetLinkHasBeenSent: "Wagwoord herstel skakel het been sent na /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Outo-summary: High-gehalte anime en speletjies inhoud presented deur KuroTube.",
    usernameMustBe330Characters: "Gebruikersnaam moet wees 3-30 characters (lowercase letters, numbers, _, ., -)",
    invalidEmailFormat: "Ongeldig e-pos format",
    videoTitleCannotBeEmpty: "Video titel cannot wees leeg",
    videoTitleMax100Characters: "Video titel max 100 characters",
    commentCannotBeEmpty: "Opmerking cannot wees leeg",
    commentMax2000Characters: "Opmerking max 2,000 characters",
    clipTitleIsRequired_2: "Knipsel titel is vereis",
    clipDurationMustBeBetween5: "Knipsel duur moet wees tussen 5 en 60 sekondes",
    seriesTitleIsRequired: "Reeks titel is vereis",
    seasonTitleIsRequired: "Seisoen titel is vereis",
    episodeTitleAndVideoReferenceAre: "Episode titel en video reference is vereis",
    invalidWatchlistStatus: "Ongeldig watchlist status",
    seriesRatingMustBeBetween1: "Reeks rating moet wees tussen 1 en 10",
    releaseScheduleMustHaveATitle: "Release skedule moet het 'n titel en geldig UTC ISO tyd",
    subtitleAudioContributionDataIsIncomplete: "Subtitle/audio contribution data is incomplete",
    contributionRequestMustIncludeVideoType: "Contribution versoek moet include video, type, en taal",
    interactiveEventMustHaveAPrompt: "Interactive event moet het 'n prompt en 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Ongeldig timeline reaction emoji of tydstempel",
    securityAuditLogRequiresUidAction: "Sekuriteit audit log requires uid, action, en summary.",
    sensitiveDataCannotBeStoredIn: "Sensitief data cannot wees stored in audit logboeke.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require eienaar uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, of herstel codes moet nie wees stored in plaintext.",
    invalidSpoilerProgress: "Ongeldig spoiler vordering.",
    xRayCardRequiresVideoidAnd: "X-Ray kaart requires videoId en titel.",
    xRayCardTimeRangeMust: "X-Ray kaart tyd range moet satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray suggestion requires 'n titel.",
    invalidXRaySuggestionCategory: "Ongeldig X-Ray suggestion kategorie.",
    invalidXRaySuggestionTimeRange: "Ongeldig X-Ray suggestion tyd range.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry requires 'n word en video reference.",
    invalidVocabularyTimestamp: "Ongeldig vocabulary tydstempel.",
    sm2StudyCardMustLink: "SM-2 study kaart moet skakel na 'n vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimum is 1.3.",
    invalidSm2Interval: "Ongeldig SM-2 interval.",
    invalidPrivateVaultStructure: "Ongeldig Privaat Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Tyd capsule requires video, author, ontsluit tyd, en timezone.",
    timeCapsuleContentMustBe1: "Tyd capsule inhoud moet wees 1 na 1500 characters.",
    invalidTimeCapsuleUnlockTimeFormat: "Ongeldig tyd capsule ontsluit tyd format.",
    invalidWatchRoomVoiceParticipantData: "Ongeldig Kyk Room stem participant data.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "A/B experiment requires by least 2 variants en 'n video reference.",
    maximum3ThumbnailVariantsAnd2: "Maksimum 3 kleinkiekie variants en 2 titel variants per A/B experiment.",
    invalidABExperimentTelemetry: "Ongeldig A/B experiment telemetry.",
    invalidABEventType: "Ongeldig A/B event type.",
    invalidCommunityHighlightVote: "Ongeldig gemeenskap highlight vote.",
    invalidVideoHighlightConfiguration: "Ongeldig video highlight opstelling.",
    invalidHighlightMode: "Ongeldig highlight modus.",
    invalidPreFlightQaReport: "Ongeldig Pre-Flight QA rapporteer.",
    settingsDocumentRequiresUidAndGroupid: "Instellings document requires uid en groupId.",
    unsupportedSettingsSchemaVersion: "Nie ondersteun nie instellings schema weergawe.",
    feedbackCategoryIsRequired: "Terugvoer kategorie is vereis.",
    feedbackMessageMustBeBetween5: "Terugvoer boodskap moet wees tussen 5 en 4000 characters.",
    kurotubeSecurity: "KuroTube Sekuriteit",
    newDeviceLoginDetected: "Nuwe Toestel Meld aan Detected",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator enabled op rekening.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator disabled.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge geverifieer successfully.",
    msg_10NewSingleUseRecoveryCodes: "10 nuwe enkel-gebruik herstel codes were generated.",
    invalidOrAlreadyUsedRecoveryCode: "Ongeldig of reeds-gebruik herstel kode.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey verifikasie succeeded.",
    passkeyRemovedFromAccount: "Passkey removed van rekening.",
    appLockDisabled: "Toep Sluit disabled.",
    appLockUnlockedWithPin: "Toep Sluit unlocked met Speld.",
    appLockPinAttemptFailed: "Toep Sluit Speld attempt het misluk.",
    directMessage: "direct boodskap",
    image: "[Image]",
    messageDeleted: "Boodskap deleted",
    dynamicsPost: "dynamics plasing",
    postComment: "plasing opmerking",
    casualHangoutForCircleMembers: "Casual hangout vir circle members",
    episodeTheoriesLoreRecommendations: "Episode theories, lore & aanbevelings",
    yourCircleMembershipRequestHasBeen: "Jou Circle lidmaatskap versoek het been aanvaar.",
    circleRoomMessage: "circle room boodskap",
    messageDeletedByModerator: "Boodskap deleted deur moderator",
    messageRemovedByModerator: "Boodskap removed deur moderator",
    kurotubeModeration: "KuroTube Moderation",
    accountWarning: "Rekening Waarskuwing",
    accountSuspended: "Rekening Suspended",
    kurotubeAppealsTeam: "KuroTube Appeals Team",
    appealRejected: "Appeal Verwerp",
    timeCapsule: "tyd capsule",
    timeCapsuleUnlocked: "Tyd Capsule Unlocked",
    videoWasRemovedOrHiddenBy: "Video was removed of hidden deur moderation voor capsule unlocked.",
    videoCommentsWereDisabledByThe: "Video opmerkings were disabled deur die skepper wanneer die ontsluit tyd arrived.",
    timelineReactions: "timeline reactions",
    directMessage_2: "Direct Boodskap",
    videoReaction: "video reaction",
    videoComment: "video opmerking",
    commentReaction: "opmerking reaction",
    videosSavedToWatchLater: "Videos gestoor na kyk later.",
    signInToJoinWatchRoom: "Teken in na join Kyk Room Stem Klets.",
    yourAccountIsRestrictedFromAccessing: "Jou rekening is beperk van accessing stem klets.",
    thisPrivateCircleWatchPartyRoom: "Hierdie privaat Circle Kyk Party room kan slegs wees accessed deur Circle members.",
    approvedByOwner: "Goedgekeur deur eienaar.",
    xmlDocumentsWithExternalDoctypeEntity: "XML documents met external DOCTYPE/ENTITY is verwerp vir sekuriteit (XXE guard).",
    unsafeXmlurl: "Onveilig xmlUrl.",
    unsafeHtmlurl: "Onveilig htmlUrl.",
    unrecognizedFileFormatUseAValid: "Unrecognized lêer format. Gebruik 'n geldig JSON of OPML lêer.",
  },
};
