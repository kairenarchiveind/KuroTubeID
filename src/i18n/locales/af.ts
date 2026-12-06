import type { en } from './en';

export const af: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Moderne videostroomplatform',
    searchPlaceholder: 'Soek KuroTube',
    upload: 'Laai Op',
    notifications: 'Kennisgewings',
    profile: 'Profiel',
    login: 'Meld Aan',
    logout: 'Meld Af',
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
    loading: 'Laai...',
    empty: 'Nog geen inhoud nie',
    errorTitle: 'Iets Het Verkeerd Geloop',
    errorDesc: 'Jammer, \'n stelselfout het voorgekom. Probeer asseblief later weer.',
    backToHome: 'Terug Huis Toe',
    pageNotFound: 'Bladsy Nie Gevind Nie',
    pageNotFoundDesc: 'Kuro het die hele oseaan deursoek maar kon nie hierdie bladsy vind nie :(',
    viewAll: 'Bekyk Alles',
  },
  nav: {
    home: 'Tuis',
    shorts: 'Kortvideo\'s',
    subscriptions: 'Volg',
    profile: 'Jy',
    history: 'Geskiedenis',
    playlists: 'Speellyste',
    watchLater: 'Kyk Later',
    likedVideos: 'Video\'s waarvan jy hou',
    wallet: 'Virtuele Muntbeursie',
    rewards: 'Kuro Beloning',
    shop: 'KuroShop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Hulpsentrum',
    styleGuide: 'Stylgids (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Virtuele Munte',
    totalCoins: 'Virtuele Muntbalans',
    coinRate: 'Slegs Virtueel • Geen Regte-geldwaarde Nie',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Lewenslank Verdien',
    balanceUnderReview: 'Lewenslank Bestee',
    monthlyDetails: 'Maandelikse Munt- & EXP-grootboek',
    income: 'Verdien',
    expenditure: 'Bestee',
    viewAllMonths: 'Bekyk Alles Maande',
    noRecords: 'Nog geen munt- van EXP-aktiwiteit vir hierdie tydperk aangeteken nie.',
    buyCoins: 'Daaglikse Inklok & Missies',
    topUp: 'Verdien Munte',
    exchangeRateNote: 'KuroCoins is 100% virtueel. Verdien dit deur kytyd, opmerkings, daaglikse inklokke, missies en skepperbetrokkenheid — geen regte-geldbetalings van uitbetalings nie.',
    withdrawalNotice: 'Bested Virtuele Munte in die KuroShop aan avatar-rame, danmaku-styl, plakkerpakkies en Kuro gelukbringer-uitrustings.',
  },
  header: {
    searchAria: 'Soekbalk',
    uploadTooltip: 'Laai nuwe video op',
    notificationsTooltip: 'Aktiwiteitskennisgewings',
    mascotTooltip: 'Hallo! Ek is Kuro, amptelike KuroTube-gelukbringer!',
    mascotAnimationToggle: 'Gelukbringer-animasie',
    voiceListening: 'Luister...',
    voiceListeningPlaceholder: 'Luister... praat nou',
    voiceSearchStart: 'Begin stemsoektog',
    voiceSearchStop: 'Stop stemsoektog',
    voiceSearchNoMatch: 'Kon nie spraak herken nie. Probeer asseblief weer.',
    voiceSearchPermissionDenied: 'Mikrofoontoestemming is nodig vir stemsoektog.',
    voiceSearchUnavailable: 'Stemsoektog is nie op hierdie toestel beskikbaar nie.',
  },
  home: {
    heroTitle: 'Welkom by KuroTube!',
    heroSubtitle: '\'n Gratis video-oplaaiplek — kyk oorspronklike video\'s in pragtige gehalte tot 240 FPS met \'n moderne visuele tema.',
    exploreBtn: 'Verken Inhoud',
    featuredTitle: 'Uitgesoekte video\'s',
    latestUploads: 'Nuutste Oplaaie',
    categoryAll: 'Alles',
    categoryAnime: 'Anime-MV',
    categoryGaming: 'Speletjies & Deurspeel',
    categoryMusic: 'Voorblad & Hermeng',
    categoryTutorial: 'Animasie-tutoriaal',
    categoryVlog: 'Otaku-vlog',
  },
  stages: {
    stage1: 'Fase 1: Grondslag & Ontwerpstelsel (Aktief)',
    stage2: 'Fase 2: Videospeler en kykbladsy',
    stage3: 'Fase 3: Gevorderde Soektog & Filtrering',
    stage4: 'Fase 4: Vertikale 60FPS KuroShorts',
    stage5: 'Fase 5: Geskiedenis, Speellyste & Versamelings',
    stage6: 'Fase 6: Volg & Kanale',
    stage7: 'Fase 7: Verifikasie & Gebruikersrekeninge',
    stage8: 'Fase 8: Skepperateljee & Videobestuur',
    stage9: 'Fase 9: Video-oplaai & Verwerkingspyplyn',
    stage10: 'Fase 10: Opmerkings, Danmaku en interaksies',
    stage11: 'Fase 11: Outomatiese AI-slimonderskrifte',
    stage12: 'Fase 12: Skeppermuntjies & Fooitjies',
    stage13: 'Fase 13: Vanlyn-kas & Sinkroniseringsmodus',
  },
  styleguide: {
    title: 'KuroTube Design System & Token-vertoon',
    subtitle: 'Omvattende vertoon van ontwerptokens, tipografie, pasgemaakte SVG-ikoonstel en basis-UI-komponente.',
    colorsSection: '1. Kleurpalet & Tema-tokens',
    typographySection: '2. Tipografie & Kuro-lettertipe',
    mascotSection: '3. Kuro Gelukbringer (Chibi Blou Tako) 6 Uitdrukkings',
    iconsSection: '4. Pasgemaakte SVG-ikoonstel (26 Ikone met Mikro-animasies)',
    componentsSection: '5. Herbruikbare Basis-UI-komponente',
  },
};

export const enNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube-logo",
  errorLoadTitle: "Kon Nie Bladsy Laai Nie",
  errorLoadFallback: "KuroTube het 'n fout ondervind terwyl die koppelvlak gelaai is. Tik op die knoppie hieronder om weer te probeer.",
  actionRetry: "Herlaai",
  bootFailedTitle: "Het misluk om Begin KuroTube",
  bootReload: "Herlaai",
  shareTitle: "Deel",
  voicePermissionDenied: "Microphone permission denied",
  voiceNoMatch: "Geen speech match",
  voiceTimeout: "Speech timeout",
  voiceAudioError: "Klank recording fout",
  voiceNetworkError: "Network fout",
  voiceUnknownError: "Speech fout {error}",
  voiceRecognizerUnavailable: "Speech recognition nie beskikbaar nie",
  voiceStartFailed: "Het misluk om begin speech recognizer",
  chooserAll: "Kies lêer (video, foto, klank, dokument)",
  chooserVideoOrImage: "Kies video of beeld",
  chooserVideo: "Kies video",
  chooserAudio: "Select Klank Lêer",
  chooserSubtitle: "Select Subtitle Lêer",
  chooserImage: "Select Beeld / GIF",
  chooserFile: "Select Lêer",
  assetMissingError: "Bundled index.html nie gevind in assets.",
  appLoadErrorPrefix: "Het misluk om load toepassing: {detail}",
  appUnresponsiveError: "Toepassing inhoud is nie responding.",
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
          "By accessing of using KuroTube, jy agree om comply met these Bepalings van Diens en alles applicable local wette.",
          "Jy moet wees at least 13 years oud (of die minimum digital consent age in jou jurisdiction) of use 'n supervised Kinders Profiel managed by 'n parent of guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Skeppers retain ownership van original anime animations, covers, vlogs, subtitles, en opmerkings they laai op om KuroTube.",
          "Jy grant KuroTube 'n non-exclusive lisensie om gasheer, transcode, caption, watermark (wanneer geaktiveer by jy), en distribute jou gepubliseer videos across feeds en embeds.",
          "Doen nie laai op unauthorized copyrighted episodes, malware, of misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins en Kyk-Tyd EXP is 100% virtual punte earned through gemeenskap participation en kyk activity. They carry zero real-money monetary waarde en kan nie wees bought, sold, transferred externally, of redeemed vir kontant."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Rekeninge violating ons Gemeenskap Guidelines of bypassing recipient Anti-Harassment preferences mei face inhoud removal, opmerking restriction, temporary suspension, of permanent ban, subject om ons in-toep Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "Vir bepalings inquiries of kennisgewings, contact support@kurotube.app of submit 'n in-toep rapporteer via Instellings -> Hulp en Beleid -> Stuur Terugvoer."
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
          "KuroTube winkels jou rekening profiel (nickname, avatar, gender, datum van birth, bio, UID), instellings across alles 12 core kategorieë en Gevorderd oortjies, kyk geskiedenis, speellyste, en vanlyn aflaaie locally op jou toestel using IndexedDB en localBerging.",
          "Toestel-bound instellings (SD kaart keuse en local cache cleanup timestamps) remain strictly op hierdie toestel en never overwrite ander toestelle."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "Jy control visibility van intekeninge, waarvan gehou videos, en speellyste, Incognito browsing mode, Geskiedenis Auto-Vee uit windows (7/30/90 dae), Privaat Vault PIN locking, DM smart filters, keyword blocklists, en Anti-Harassment restrictions.",
          "Rekening Sekuriteit Kennisgewings remain geaktiveer by verstek en kan still waarskuwing jy during Doen Nie Disturb so unauthorized activity is never versteek."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Jy mei voer uit 'n voltooi JSON rugsteun of OPML intekeninge lêer anytime in Instellings -> Gevorderd -> Data en storage, of vee uit toep cache ruimte without affecting vanlyn videos.",
          "Privaatheid en Data Protection vrae mei wees gestuur om privacy@kurotube.app."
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
          "Geen hate speech, doxxing, targeted harassment, of unwanted explicit DMs. Skeppers kan restrict opmerkings, opinions, en privaat boodskappe om Volged rekeninge of blokkeer abusive gebruikers."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Always toggle die Spoiler etiket op opmerkings, danmaku, of gemeenskap plasings containing onlangs episode plot twists so Spoiler Guard kan protect fellow aanhangers."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Rapporteer violations directly from any video, opmerking, of gesels, of contact safety@kurotube.app. Enforcement waarskuwings en removals kan wees appealed cleanly inside Skepper Ateljee."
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
          "Gebruiker Profiel",
          "Drawer Spyskaart",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Sign in met Google",
          "Bewys Bestuurder",
          "Gas Mode"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "Een-Tap Meld Aan",
          "Rekening Authorization",
          "Gebruiker Profiel"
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
          "Profiel",
          "Jyr Kanaal",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Wysig Profiel",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Vertoon Name",
          "Kanaal Handle",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Stoor Changes",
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
          "Forgot Wagwoord?",
          "Rekening Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered E-pos",
          "Stuur Recovery Skakel"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam Sekuriteit",
          "Verification Skakel",
          "15-Minuut Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Strong Wagwoord",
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
          "Rekening Switcher",
          "Primary Profiel"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Voeg by Rekening",
          "Kanaal Lys"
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
          "E-pos Verification",
          "Inkassie"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Bevestigation Code",
          "Verify Nou"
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
          "Kanaal Handle",
          "Kort URL"
        ]
      },
      {
        "title": "Use System-Allowed Characters",
        "description": "Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.",
        "keywords": [
          "Allesowed Characters",
          "Unique Gebruikersnaam"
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
          "Kanaal Banier",
          "Wysig Profiel"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop Banier",
          "Veilig Area"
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
          "Kanaal Bio",
          "Oor Kanaal"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social Skakels",
          "Release Skedule"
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
          "Verified Kenteken",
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
          "Gas Mode",
          "Plaaslik Geskiedenis"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official Rekening",
          "Wolk Sinkroniseer"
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
          "Gas Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge Geskiedenis",
          "Kyk Later"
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
          "Taal Instellings",
          "Vertoon & Toep"
        ]
      },
      {
        "title": "Select Your Preferred Language",
        "description": "Choose English or Bahasa Indonesia in the language selector. All navigation labels and menus update immediately.",
        "keywords": [
          "Bahasa Indonesia",
          "Engels"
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
          "Vee uit Rekening",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Dag Grace Period",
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
          "Kanselleer Rekening Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Rekening Recovery",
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
          "Voer uit Data",
          "Personal Argiveer"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Laai af Argiveer"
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
          "Change E-pos",
          "Primary E-pos"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verify Nuut E-pos",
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
          "Aanlyn Status",
          "Profiel Privaatheid"
        ]
      },
      {
        "title": "Toggle Presence Indicator On or Off",
        "description": "Switch Show Online Status on or off based on your privacy preference.",
        "keywords": [
          "Groen Dot",
          "Privaatheid"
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
          "Sinkroniseer",
          "Multi-Toestel"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull om Verfris",
          "Kyk Progress"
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
          "Change Wagwoord",
          "Rekening Sekuriteit"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Wagwoord",
          "Nuut Wagwoord"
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
          "Bekyk Kanaal",
          "Profiel Kaart"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "Publiek Oortjies",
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
          "Phone Nommer",
          "Noodgeval Recovery"
        ]
      },
      {
        "title": "Verify the 6-Digit SMS Code",
        "description": "Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.",
        "keywords": [
          "SMS Code",
          "Land Code"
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
          "Rekening Suspended",
          "Beleid Violation"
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
          "Tyd Zone",
          "Plaaslik Tyd"
        ]
      },
      {
        "title": "Enable Automatic Device Detection",
        "description": "Choose Follow System Time Zone or manually select a zone such as Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Skedule"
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
          "Handelsmerk Rekening",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Kanaal Redakteur"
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
          "Google Speel Dienste",
          "Een-Tap"
        ]
      },
      {
        "title": "Use Alternative Email Sign-In",
        "description": "If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.",
        "keywords": [
          "Alternative Meld aan",
          "E-pos Wagwoord"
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
          "Meld Af",
          "Deeld Toestel"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Meld Af",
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
          "Speeler Controls",
          "Gear Icon",
          "Instellings"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Video Gehalte",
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
          "Dual Skerm",
          "Tuis Knoppie"
        ]
      },
      {
        "title": "Move and Resize the Mini Window",
        "description": "Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.",
        "keywords": [
          "Floating Window",
          "Pinch-om-zoom"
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
          "Sluitd Captions",
          "Subtitles"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "Engels",
          "Official Subtitles"
        ]
      },
      {
        "title": "Adjust Text Size and Background Contrast",
        "description": "Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.",
        "keywords": [
          "Subtitle Styl",
          "Lettertipe Grootte",
          "Drop Skaduwee"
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
          "Klank Sneller"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese Klank",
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
          "Instellings",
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
          "Plaaslik Berging",
          "Laai af Video"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Laai af",
          "Vanlyn Stoor",
          "Laai af Gehalte"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Vanlyn Aflaaie",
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
          "Speelback Speed",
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
          "Speeler Gestures"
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
          "Skerm Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Volume",
          "Klank Sinkroniseer"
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
          "Binge Kyk"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Skip Knoppie",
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
          "Video Hoofstukke",
          "Progress Segments"
        ]
      },
      {
        "title": "Open Full Chapter List",
        "description": "Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.",
        "keywords": [
          "Hoofstuk Lys",
          "Tydstamps"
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
          "Repeat Speelback"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Anime Musiek",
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
          "Volgende Episode"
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
          "Skerm Lock",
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
          "Agtergrond Speel",
          "Skerm Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Kennisgewing",
          "Anisong Klank"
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
          "Speel Queue",
          "Op Volgende"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Speel Volgende",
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
          "Zoom om Fill",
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
          "OLED Vertoon"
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
          "Wireless Uitsaai"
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
          "Stats vir Nerds",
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
          "Kleur Palette"
        ]
      },
      {
        "title": "Turn On Ambient Mode",
        "description": "Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.",
        "keywords": [
          "Donker Agtergrond",
          "Bioskooptic Glow"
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
          "Tydline Scrubbing",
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
          "Hi-Res Klank",
          "Anime-MV"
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
          "Klank Normalization"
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
          "Sleep Tydr",
          "Auto Pouse"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End van Video"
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
          "Tuis Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Only",
          "Stoor Data"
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
          "Wag Kamer",
          "Regstreeks Gesels"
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
          "Target Taal",
          "AI Vertaling"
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
          "Gehalte Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Network Profiel",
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
          "Kortvideo's Oortjie",
          "Vertical Navigasie"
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
          "Klank Disc",
          "Neigings Klank"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Use Hierdie Klank",
          "Kortvideo's Camera"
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
          "Tydd Teks",
          "Kortvideo's Redakteur"
        ]
      },
      {
        "title": "Adjust Text Display Duration",
        "description": "Type your text, tap the text bubble, and choose Timing to drag start and end points along the timeline.",
        "keywords": [
          "Tydline",
          "Teks Timing"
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
          "Verwant Video",
          "Kortvideo's Skakel"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Kortvideo's Skakel",
          "Video Promosie"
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
          "Kleur Grading"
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
          "Groen Skerm",
          "Agtergrond"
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
          "Klank Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Musiek Sneller",
          "Original Klank"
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
          "Remix Kortvideo's",
          "Auto Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Sekondes"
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
          "Kortvideo's Duimnael"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Frame Picker",
          "Kanaal Profiel"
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
          "Pouse Kortvideo's",
          "Seek Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Kortvideo's Opmerkings",
          "Opmerking Sheet"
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
          "Stoor Klank",
          "Musiek Collection"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark Klank",
          "Gestoor Oortjie"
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
          "Camera Tydr",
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
          "Maak ongedaan Clip",
          "Vorige Clip"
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
          "Belyn Tool",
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
          "Tydline",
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
          "Kortvideo's Analise",
          "Bekyk vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Gehoor Retention",
          "Loop Koers"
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
          "Nie Interested",
          "Kortvideo's Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Doen Nie Recommend",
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
          "Kortvideo's Captions",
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
          "Kyker Interaction"
        ]
      },
      {
        "title": "Fill in Your Question and Answer Choices",
        "description": "Enter a short prompt with 2 to 4 choices and position it inside the safe screen area.",
        "keywords": [
          "Quick Poll",
          "Veilig Area"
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
          "Deel Kortvideo's",
          "Kopieer Skakel"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "Kort URL",
          "Cross-Promosie"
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
          "Auto-Beat Sinkroniseer",
          "AMV Kortvideo's"
        ]
      },
      {
        "title": "Enable Auto Beat Sync",
        "description": "Pick your music track first, then toggle Sync to Beat so cuts snap cleanly to the rhythm.",
        "keywords": [
          "Lied Beat",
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
          "HD Verwerk",
          "Publiek Visibility"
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
          "60 Sekonde Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Voeg by (+) Knoppie",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#Swart Kortvideo's",
          "Kortvideo's Feed",
          "Anime Kategorie"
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
          "Pasgemaak Duimnael",
          "Ateljee Form"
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
          "Informative Titel",
          "[60FPS]",
          "[Anime-MV]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary Kategorie",
          "Anime-MV",
          "Musiek"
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
          "Kopiereg"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "When a video is uploaded, KuroTube's ContentID scanner matches audio against our licensing database. If officially licensed music is detected, an automatic copyright claim is shared with the rights holder.",
        "keywords": [
          "InhoudID",
          "Kopiereg Claim",
          "Musiek Lisensie"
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
          "Publish Skedule",
          "Visibility"
        ]
      },
      {
        "title": "Set Date, Time, and Time Zone",
        "description": "Choose the Schedule option, set the date and optimal release hour for your audience, then tap Save Schedule.",
        "keywords": [
          "Auto Publish",
          "Ateljee Calendar"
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
          "Countdown Tema",
          "Kyk Bladsy"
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
          "Laai Op SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Taal",
          "Tyd Sinkroniseer"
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
          "Video Hoofstukke"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Hoofstuk Bestelling",
          "Video Beskrywing"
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
          "End Skerm",
          "Outro Kaarte"
        ]
      },
      {
        "title": "Add Video, Playlist, or Subscribe Elements",
        "description": "Pick an available template layout, adjust the card positions, and tap Save.",
        "keywords": [
          "Teken in Element",
          "Kaart Templates"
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
          "Kanaal Trailer",
          "Kanaal Layout"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "Nuut Besoekers",
          "Returning Intekenare"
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
          "Laai Op Konsepte",
          "Inhoud Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Voltooi Metadata",
          "Vee uit Konsep"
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
          "Wysig Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Change Duimnael",
          "Stoor Changes"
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
          "Trim & Knip",
          "Video Redakteur"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "Middle Knip",
          "Server Verwerk"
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
          "18+ Inhoud"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Gemeenskap Compliance",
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
          "Betaal Promosie",
          "Sponsorship"
        ]
      },
      {
        "title": "Check My Video Contains Paid Promotion",
        "description": "Enable the disclosure checkbox so a brief notice banner appears at the start of playback.",
        "keywords": [
          "Borg Disclosure",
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
          "Kanaal Analise",
          "Kyk Ure"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "Intekenaar Growth"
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
          "Inhoud Review"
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
          "Gehoor Demographics",
          "Aktief Ure"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Laai Op Skedule"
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
          "CSV Voer uit",
          "Borg Rapporteer"
        ]
      },
      {
        "title": "Tap the Export Icon in the Top Right",
        "description": "Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.",
        "keywords": [
          "Video Metrics",
          "Laai af Rapporteer"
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
          "Regstreeks Stroom",
          "Stroom Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Ateljee",
          "RTMP",
          "60FPS Regstreeks"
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
          "Ultra-Laag Latency",
          "Regstreeks Control Kamer"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Regstreeks Gesels"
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
          "VOD Argiveer",
          "Plasing-Regstreeks"
        ]
      },
      {
        "title": "Wait for Chat Replay Processing",
        "description": "Live chat logs automatically sync with the VOD replay within a few minutes after the broadcast ends.",
        "keywords": [
          "Gesels Replay",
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
          "InhoudID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": "Choose Dispute Reason and Attach License",
        "description": "Select \"I hold an official license\" or \"Original work\", attach your license proof code, and submit.",
        "keywords": [
          "Lisensie Bewys",
          "Royalty-Gratis"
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
          "Kopiereg Strike",
          "Aktief Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Dae",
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
          "KuroAudio Biblioteek",
          "Royalty-Gratis"
        ]
      },
      {
        "title": "Filter by Mood and Download Tracks",
        "description": "Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.",
        "keywords": [
          "Anime Lo-fi",
          "Klank Effects"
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
          "Laai Op Defaults",
          "Beskrywing Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Verstek Hasjtags",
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
          "Inligting Kaarte",
          "Floating Skakels"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Tydstamp",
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
          "Afdelings",
          "Kanaal Tuis"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rye",
          "Uitgesoekte Speellyste"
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
          "Publiek",
          "Ongelys",
          "Privaat"
        ]
      },
      {
        "title": "Apply the Visibility That Fits Your Needs",
        "description": "Choose Public for search discovery, Unlisted for link-shared client previews, or Private so only your account can view it.",
        "keywords": [
          "Ongelys",
          "Kliënt Preview"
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
          "Floating Opmerkings",
          "Speeler Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Tyd Reaction",
          "Video Tydstamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Teks Deursigtigheid",
          "Scroll Speed",
          "Max Rye"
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
          "KuroSkepper Ateljee",
          "Gemeenskap Filters"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "Blocked Woorde",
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
          "Drie Dots",
          "Opmerking Spyskaart"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Rapporteer Reason",
          "Strooipos",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Rapporteer",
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
          "Pin Opmerking",
          "Bo Opmerking"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Bo Opmerking",
          "Bevestig"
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
          "Skepper Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Kennisgewing",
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
          "Gemeenskap Oortjie",
          "GIF Plasings"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "Gemeenskap Beelde",
          "Kanaal Opdaterings"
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
          "Gemeenskap Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "Beeld Poll",
          "Antwoord Keuses"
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
          "Regstreeks Gesels"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Boodskap Interval",
          "Regstreeks Moderation"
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
          "Intekenare Only",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "Intekening Requirement",
          "Managed Gesels"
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
          "Gesels Moderator",
          "Wrench Icon"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderator Kenteken",
          "Tydout"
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
          "Spoiler Etiket",
          "Gemeenskap Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tap om Reveal"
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
          "Kyker Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Steek weg Spoilers",
          "Collapsed Opmerkings"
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
          "Opmerking Tydstamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Post to Convert into Clickable Blue Links",
        "description": "KuroTube turns timestamps into clickable blue seek links for the video player.",
        "keywords": [
          "Blou Skakel",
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
          "Teks Formatting",
          "Vet Skuins"
        ]
      },
      {
        "title": "Post and Verify Rendered Style",
        "description": "Once posted, your comment displays with the applied formatting.",
        "keywords": [
          "Opmerking Styl",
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
          "Blokkeer Gebruiker",
          "Steek weg Gebruiker"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Kanaal Steek weg",
          "Gemeenskap Safety"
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
          "Regstreeks Gesels"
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
          "Etiket Kennisgewing"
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
          "Danmaku Kleure",
          "Teks Position"
        ]
      },
      {
        "title": "Choose Color and Display Mode",
        "description": "Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Vertoon Mode"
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
          "Held vir Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Opmerking",
          "Vee uit Strooipos"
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
          "Disable Opmerkings",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold Alles",
          "Video Instellings"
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
          "Sorteer Opmerkings",
          "Bo vs Nuutest"
        ]
      },
      {
        "title": "Choose Top Comments or Newest First",
        "description": "Select Newest First to view incoming comments in reverse chronological order.",
        "keywords": [
          "Chronological",
          "Bo Discussions"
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
          "Skep Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Skakel",
          "60-Sekonde Range"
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
          "Video's Waarvan Jy Hou",
          "Like Knoppie"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "Privaat Terugvoer",
          "Hou nie van nie"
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
          "Antwoord Waarskuwings",
          "Kennisgewing Bell"
        ]
      },
      {
        "title": "Toggle Notification Categories",
        "description": "Toggle Replies to my comments, Mentions, and Community Posts as desired.",
        "keywords": [
          "Mentions",
          "Gemeenskap Plasings"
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
          "Blocked Woorde",
          "Automated Filters"
        ]
      },
      {
        "title": "Separate Keywords by Commas and Enable Block Links",
        "description": "Enter comma-separated blocked terms and enable Block URLs in new comments.",
        "keywords": [
          "Blokkeer URLs",
          "Anti-Strooipos"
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
          "Opmerking Review",
          "AI Filter"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Opmerking Appeal",
          "Hulpsentrum"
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
          "Ruil Koers"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "Totaal KuroCoin",
          "Withdrawable Balans"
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
          "Bo Op",
          "Buy Munte"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "Munt Bundle",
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
          "Mobiel Banking",
          "Betaling Window"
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
          "Instant Betaling"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "GoPay PIN",
          "Bevestig Heffing"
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
          "Betaal"
        ]
      },
      {
        "title": "Verify Phone Number and DANA PIN",
        "description": "Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Munte"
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
          "Push Kennisgewing"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Bevestig OVO",
          "60 Sekondes"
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
          "Sekuriteit PIN",
          "Balans Opdatering"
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
          "Regstreeks Gesels"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Stuur Gift",
          "Skepper Ondersteuning"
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
          "Highlight Boodskap"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Kleur Tier",
          "Pin Boodskap"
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
          "Join Knoppie"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Lede-Only Video's"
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
          "4,000 Kyk Ure"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Skepper Ateljee"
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
          "Sekuriteit Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verification",
          "Gereed om Withdraw"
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
          "Kontant Out"
        ]
      },
      {
        "title": "Enter Coin Amount and Destination Bank Account",
        "description": "Select your bank (BCA, Mandiri, BRI, BNI, etc.), enter an account registered under your own name, and confirm.",
        "keywords": [
          "Bank Rekening",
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
          "E-Beursie Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Account Holder Phone Number",
        "description": "Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.",
        "keywords": [
          "Verified Beursie",
          "Phone Nommer"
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
          "Skepper KYC",
          "Fondse Sekuriteit"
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
          "Maandeliks Geskiedenis",
          "Inkomste Filter"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Official Faktuur",
          "Bestelling Nommer"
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
          "Ontbreek Balans",
          "Hangende Bestelling"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "Betaling Kwitansie",
          "Fakturering Ondersteuning"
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
          "KuroCoin Terugbetaling",
          "48 Ure"
        ]
      },
      {
        "title": "Submit a Refund Ticket in Help Center",
        "description": "Include the Transaction ID and reason so our billing team can review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Fakturering Team"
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
          "Clearing Fooi"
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
          "Beursie PIN",
          "Transaction Sekuriteit"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "Balans Protection"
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
          "Inkomste Deel",
          "Advertensie Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.",
        "keywords": [
          "Maandeliks Reconciliation",
          "Net Verdienste"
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
          "Gemeenskap Winkel"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem Munte"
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
          "Kanselleer VIP",
          "Fakturering Cycle"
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
          "Fixed Koers"
        ]
      },
      {
        "title": "Change Language or Currency Preference in Settings",
        "description": "Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.",
        "keywords": [
          "Geldeenheid Format",
          "Region Instellings"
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
          "Gebeurtenis Bonus"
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
          "Munt Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Rapporteer",
          "Beursie Sekuriteit"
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
          "Skep Speellys",
          "Stoor Video"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "Nuut Speellys",
          "Speellys Privaatheid"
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
          "Video Bestelling",
          "Speellys Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag en Drop",
          "Speellys Duimnael"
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
          "Collaborative Speellys",
          "Invite Vriende"
        ]
      },
      {
        "title": "Share the Collaborator Invite Link",
        "description": "Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.",
        "keywords": [
          "Invite Skakel",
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
          "Kyk Later",
          "Stoor Queue"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Verwyder Watched",
          "Kyk Queue"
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
          "Resume Speelback",
          "Laaste Position"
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
          "Video's Waarvan Jy Hou",
          "Biblioteek"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Speel Alles",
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
          "Laai af Speellys",
          "Reis"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Vanlyn Resolution",
          "Batch Laai af"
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
          "Laai af Instellings"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Auto Pouse",
          "Stoor Data"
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
          "Smart Aflaaie",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Berging Cap",
          "Toestel Berging"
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
          "Vanlyn Lisensie",
          "30 Dae"
        ]
      },
      {
        "title": "Open Downloads for Automatic Renewal",
        "description": "Your downloads list automatically refreshes offline playback certificates for another 30 days.",
        "keywords": [
          "Renew Sertifikaat",
          "Aflaaie"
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
          "Vee uit Laai af",
          "Gratis Berging"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "Lêer Grootte",
          "Vee uit Alles"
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
          "Laai af Gehalte",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Grootte",
          "Ask Each Tyd"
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
          "Intekeninge",
          "Klokkennisgewing"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Alle Kennisgewings",
          "Bestuur Kanale"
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
          "Intekeningfilter",
          "Lang Video's"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Ongekyk",
          "Filterblokkies"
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
          "Verwyder Geskiedenis",
          "Enkele Item"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Skoon Aanbevelings",
          "Driekolletjie-kieslys"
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
          "Kykpouse",
          "Ooggesondheid"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Pouse-interval",
          "Gesonde Marathon"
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
          "Slaaptydherinnering",
          "Slaapskedule"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Wag Tot Klaar",
          "Slaaptydure"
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
          "Multi-snitlys",
          "Merkblokkies"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Kies Snitlyste",
          "Vinnige Stoor"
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
          "Soek Geskiedenis",
          "Datumfilter"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Geskiedenis-sleutelwoorde",
          "Vind Video"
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
          "Deel Snitlys",
          "Openbaar"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Kopieer Skakel",
          "Anime-samestelling"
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
          "Stoor Eksterne Snitlys",
          "Biblioteek"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Biblioteek",
          "Outomatiese Opdatering"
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
          "Vasgehakte Touery",
          "Aflaai 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Pouseer en Hervat",
          "Laai Weer Af"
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
          "Tyd Gekyk",
          "Daaglikse Statistieke"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Weeklikse Grafiek",
          "Tydbeheer"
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
          "Vliegtuigmodus",
          "Vanlyn-kortpad"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Speel Vanlyn",
          "Plaaslike Onderskrifte"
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
          "Instellings",
          "Rekeningsekuriteit",
          "2-stap-verifikasie"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Geheime QR-kode",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-syfer-OTP",
          "Bevestig Aktivering"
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
          "Kykgeskiedenis",
          "Opsies"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Pouseer Geskiedenis",
          "Maak Alle Geskiedenis Skoon"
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
          "Toepassingstoestemmings",
          "Stelselinstellings"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Kameratoestemming",
          "Mikrofoontoestemming",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Bergingtoestemming",
          "Vanlyn-aflaaiings"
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
          "Aktiewe Sessies",
          "Onbekende Toestel"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Beëindig Sessie",
          "Verander Wagwoord"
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
          "Rugsteunkodes",
          "Verlore OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Noodkode",
          "Genereer Nuwe Kodes"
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
          "Incognitomodus",
          "Privaat Blaai"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Geen Geskiedenisspoor",
          "Privaat Sessie"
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
          "Intekeningprivaatheid",
          "Privaat Snitlyste"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Privaatheidskakelaars",
          "Versteek Lyste"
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
          "Beperkte Modus",
          "Gesinsveilig"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Inhoudfilter",
          "PIN-sluit"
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
          "Mikrofoontoestemming",
          "Stemsoektog"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Herroep Toestemming",
          "Android-toestemming"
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
          "Fotokieser",
          "Mediaprivaatheid"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Minste Voorreg",
          "Galerysekuriteit"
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
          "Verdagte Aanmelding",
          "Beveilig Rekening"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Herroep Sessies",
          "Verifieer 2FA"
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
          "Nabootsing",
          "Vals Rekening"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Verifieer Eienaarskap",
          "Nabootsingverslag"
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
          "Privaatheidskending"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Verwyder Persoonlike Inligting",
          "Privaatheidsklagte"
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
          "E-pos-egtheid",
          "Amptelike Domein"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-Phishing",
          "Rekeningstatus"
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
          "Liggingtoestemming",
          "Streekstendense"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Handmatige Streek",
          "Geen GPS Nodig"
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
          "Plaaslike Data"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Maak Data Skoon",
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
          "Ouerbeheer",
          "Kindervriendelik"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Skermtyd",
          "Daaglikse Limiet"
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
          "Advertensiepersonalisering",
          "Dataprivaatheid"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Deaktiveer Nasporing",
          "Privaatheid"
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
          "Eksterne Skakel",
          "Waarskuwingsdialoog"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Voorkom Wanware",
          "Nagemaakte URL"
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
          "Sekuriteitslogboek",
          "Rekeningoudit"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Sekuriteitsgebeurtenisse",
          "Aanmeldgeskiedenis"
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
          "DMCA-verwydering",
          "Kopiereg"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Regspan",
          "Her-oplaai"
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
          "Anti-kaping",
          "Verifikasie-toepassing"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Besigheidse-pos",
          "Skeppersekuriteit"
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
          "Soekgeskiedenis",
          "Verwyder Sleutelwoord"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Maak Soektog Skoon",
          "Soeklogboek"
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
          "TLS-enkripsie",
          "Wagwoord-hash"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Sekuriteitsregstelling",
          "Nuutste Weergawe"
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
          "Android-kennisgewings",
          "Kennisgewingskanale"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Kennisgewingskategorieë",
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
          "Sekuriteitskwesbaarheid"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Sekuriteitspan",
          "Verantwoordelike Openbaarmaking"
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
          "Soek KuroTube",
          "Sleutelwoorde"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Presiese Frase",
          "Soekoperateurs"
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
          "Stemsoektog",
          "Mikrofoonikoon"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Stemtranskripsie",
          "Intyds"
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
          "Soekfilters",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Oplaaidatum",
          "Filterkriteria"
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
          "@handle-soektog",
          "Amptelike Kanaal"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Kanaalkaart",
          "Boonste Resultaat"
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
          "Etiketsaamestelling",
          "Neigend"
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
          "Tako-geldebringertjie",
          "12 Uitdrukkings"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Tako-animasie",
          "Geldebringertjie-Klankeffekte"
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
          "Geldebringertjie-animasie",
          "Bespaar Battery"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Animasie-skakelaar",
          "Vertoonvoorkeur"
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
          "Kategorieblokkies",
          "Tuisvoer"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Tuisfilter",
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
          "Nie Geïnteresseerd Nie",
          "Tuisvoer"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Aanbevelingsrede",
          "Stem Voer Af"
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
          "Moenie Aanbeveel Nie",
          "Demp Kanaal"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Skoon Voer",
          "Voorkeure"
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
          "Tuis-algoritme",
          "Belangstellingseine"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Stel Algoritme Terug",
          "Verfris Voer"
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
          "OLED-donker-tema",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Donker Modus",
          "Gemaklike Kontras"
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
          "Toeganklikheid"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Skermleser",
          "Gesproke Navigasie"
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
          "Lettertipeskaal",
          "Leesbaarheid"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Onderskrifgrootte",
          "Groot Teks"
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
          "Musiekmodus",
          "Omslag & Remix"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Musieksnitlys"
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
          "Uitgeligte Video's",
          "Neigende Anime"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Neigende Ranglyste",
          "Verken"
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
          "Tablet-uitleg",
          "Voubaar"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Kompakte Sybalk",
          "Groot Skerm"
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
          "Inhoudstreek",
          "Japannese Skeppers"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonesië",
          "Globaal"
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
          "Soekvoorstelle",
          "Outovoltooing"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Verfyn Navraag",
          "Vinnige Soektog"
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
          "Pouseer Soekgeskiedenis",
          "Skoon Soekbalk"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Soekprivaatheid",
          "Pouseer"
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
          "Fokusmodus",
          "Afleidingsvry"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Versteek Danmaku",
          "Sinematiese Modus"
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
          "Geverifieerde Kenteken",
          "Musieketiket"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "REGSTREEKS-kenteken",
          "Videoduur"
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
          "Lang Druk",
          "Konteks-kieslys"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Vinnige Aksies",
          "Tou"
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
          "Rapporteer Voorspelling",
          "Outovoltooing"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Soekkwaliteit",
          "Filtreer Voorstelle"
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
          "Netwerkstabiliteit",
          "Wi-Fi",
          "4G/5G-sein"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Rat-ikoon",
          "720p-resolusie",
          "480p-resolusie"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Verfris Bladsy",
          "Herlaai"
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
          "Volume Op",
          "Mediaskuifbalk",
          "Stil Modus"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth-oorfone",
          "Lae Latensie",
          "AAC-kodek"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Spoel 5 Sekondes Terug",
          "Klankdekodeerder"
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
          "Instellings",
          "App-kas"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Maak Kas Skoon",
          "Berging & Data",
          "Tydelike Lêers"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "Oor KuroTube",
          "Kontroleer Opdaterings",
          "60FPS-stabiliteit"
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
          "Swart Skerm",
          "Dekodeerder-terugstel"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "Stelsel WebView",
          "Herbegin Toep"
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
          "Geforseerde Sluiting",
          "Toestel-RAM"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Android Maak Kas Skoon",
          "Stabiliteit"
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
          "Outomatiese Rotasie",
          "Volskerm"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Landskap-oriëntasie",
          "Giroskoopsensor"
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
          "Fisiese Volume",
          "Mediastroom"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Volume-limiet",
          "Sinkronisasie"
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
          "Toep-intro",
          "Tuis-oorgang"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Aanvanklike Oriëntasie",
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
          "Oplaai Vas",
          "Battery"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Hervat Oplaai",
          "Studio-konsepte"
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
          "Ontbrekende Duimnaels",
          "Privaat DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Trek om te Verfris",
          "Beeldkas"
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
          "Bespaar Battery",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "OLED-skerm",
          "Toesteltemperatuur"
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
          "Oorverhitting",
          "Termiese Versmooring"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Verminder GPU-lading",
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
          "Speletjie-modus"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC-kodek",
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
          "Kamera-uitsny",
          "Rand-tot-rand"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Ponsgaat",
          "Statusbalk"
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
          "Gesplete Skerm",
          "Multivenster"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Responsiewe Uitleg",
          "Multitaak"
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
          "Sagte Sleutelbord",
          "Opmerkingboks"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Portretmodus",
          "Tik"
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
          "Spelerfout",
          "Herlaai"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Outomatiese Tyd",
          "HTTPS-sertifikaat"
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
          "Vertraagde Kennisgewings",
          "Onbeperkte Battery"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Agtergrondata",
          "Stootkennisgewing"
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
          "Naaste CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Gesplete Tonnelvorming",
          "Volle Spoed"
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
          "Visuele Fout",
          "Ou GPU"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Werk WebView Op",
          "Hardewareversnelling"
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
          "Leë Skerm",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Vars Renderer",
          "Onlangse Toepassings"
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
          "Minimum Spesifikasies"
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
          "Skermkiekie-aanhegsel",
          "5MB-limiet"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Druk Beeld Saam",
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
          "Terug-knoppie",
          "Gebaar-navigasie"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Terug-navigasie"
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
          "Diagnostiese Inligting",
          "Toepweergawe"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Kontak Ons",
          "Foutverslag"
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
          "Beskadigde IndexedDB",
          "Plaaslike Herstel"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Herstel Databasis",
          "Herbegin"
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
          "tuis",
          "navigasie",
          "om te begin",
          "sones"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "kortpad",
          "sleutelbord",
          "sneltoetse"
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
          "installeer",
          "toep",
          "vanlyn"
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
          "intekeninge",
          "teken in",
          "voer"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "uitvoer",
          "invoer",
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
          "voer"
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
          "kytyd",
          "statistieke",
          "grafiek",
          "welstand"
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
          "slaaptyd",
          "pouse",
          "shorts-limiet",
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
          "kennisgewings",
          "dnd",
          "sekuriteit",
          "toestemmings"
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
          "opsomming",
          "oorsig",
          "stil ure"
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
          "anti-teistering",
          "opmerkings",
          "dm",
          "blokkeer"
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
          "sleutelwoorde",
          "gemorspos",
          "bloklys"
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
          "toeganklikheid",
          "hoë kontras",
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
          "klankbeskrywing",
          "sdh",
          "gebaretaal",
          "ondertitels"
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
          "watermerk",
          "vaslê",
          "skermkiekie",
          "knipsel"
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
          "notas",
          "tydstempel",
          "kapsule"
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
          "studie",
          "leer",
          "dubbele ondertitels",
          "woordeskat"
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
          "kalender",
          "reeks",
          "sirkel",
          "gemeenskap"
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
        "Tot 30 Virtuele Munte/dag verdienlimiet",
        "2 Danmaku-kleure (Wit, Lugblou)",
        "150-karakter opmerkinglimiet"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtuele Munte/dag verdienlimiet",
        "3 Danmaku-kleure + 300-karakter opmerkings",
        "Ontsluit Avatar-rame in KuroShop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtuele Munte/dag verdienlimiet",
        "4 Danmaku-kleure + Neon Gloei-styl",
        "500-karakter opmerkinglimiet"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtuele Munte/dag verdienlimiet",
        "5 Danmaku-kleure + Pixel Retro-styl",
        "800-karakter opmerkings en ekstra Maskot-uitrustings"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtuele Munte/dag verdienlimiet",
        "6 Danmaku-kleure + Sakura Gradiënt-styl",
        "1 200-karakter opmerkings + Prestige-kenteken-aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtuele Munte/dag verdienlimiet",
        "Al 7 Danmaku-kleure + Goue Aurora-styl",
        "1 600-karakter opmerkings + Alle KuroShop-vlakke ontsluit"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Maksimum 400 Virtuele Munte/dag verdienlimiet",
        "Soewerein Lv6 Kroon-kenteken en 2 000-karakter opmerkings",
        "Eksklusiewe Kroon Aurora-maskot-uitrusting geskiktheid"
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
        "Ahoi!",
        "Seil!",
        "Ja!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Slurp!",
        "Matcha!",
        "Lekker!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1UP!",
        "Kombinasie!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Stage",
      "chips": [
        "Encore!",
        "Kollig!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sinchroniseer!",
        "Ping!",
        "Versterk!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Gesellig!",
        "Knus!",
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
        "Wentelbaan!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Skets!",
        "Muse!",
        "Teken!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Vinnig!",
        "Nael!",
        "Fokus!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Chill!",
        "Stemming!",
        "Ritme!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Plons!",
        "Duik!",
        "Pêrel!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Vreugde",
        "Knipoog",
        "Hi!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Slurp",
        "Ontspan",
        "Nota"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Golf",
        "Oulike"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Springmielies",
        "Kyk",
        "Sluit Aan!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Lewendig!",
        "Klets",
        "Eggo"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stempel",
        "Seël",
        "Ink"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Juig!",
        "Golf",
        "Lig Op"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Druppel!",
        "Flits",
        "Encore"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Kroon",
        "Foelie",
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
    Anime: "Seisoenale Anime",
    Gaming: "Speletjies en E-sport",
    Music: "Musiek en J-Pop",
    VTuber: "Virtuele YouTuber",
    Tech: "Tegnologie en Kodering",
    Art: "Illustrasie en Ontwerp",
    Cosplay: "Cosplay en Geleenthede",
    Tutorial: "Wenke en Tutoriale",
  },
  channelVideoFilters: {
    latest: "Nuutste",
    popular: "Gewildste",
    oldest: "Oudste",
    public: "Openbaar",
    private: "Privaat",
  },
  badgeRarityLabels: {
    common: "Algemeen",
    rare: "Skaars",
    epic: "Epies",
    legendary: "Legendaries",
    limited: "Beperk",
  },
  profileMascotAvatars: {
    cheerful: "Vrolike Tako",
    gamer: "Speletjie Tako",
    music: "Musiek Tako",
    artist: "Kunstenaar Tako",
    idol: "Afgod Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Algemeen",
    playback: "Speler en Danmaku",
    accessibility: "Onderskrifte en Koppelvlak",
    bug: "Fout en Vasval",
    feature: "Funksie Voorstel",
    safety: "Veiligheid en Privaatheid",
  },
  postComposer: {
    vibes: {
      update: "Opdatering",
      sakuga: "Sakuga",
      music: "Musiek",
      discussion: "Bespreking",
      bts: "Agter die Skerms",
    },
    templates: {
      release: {
        label: "Vrystelling Aankondiging",
        text: "Die nuutste episode is nou uit! Watter toneel het jou die meeste koue rillings gegee? #newrelease #anime",
      },
      tanya: {
        label: "Vra Aanhangers",
        text: "Wie kry jou stem vir beste oomblik of karakter hierdie week? Deel jou gedagtes in die opmerkings! #anime",
      },
      sakuga: {
        label: "Sakuga Kollig",
        text: "Raam-vir-raam animasie-uiteensetting van ons gunsteling klimaks-toneel. Die bewegingsdetail is ongelooflik! #sakuga",
      },
      bts: {
        label: "Agter die Skerms",
        text: "’N Kykie agter die skerms van hierdie week se produksieproses voordat ons na finale lewering gaan! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Bevestig",
      estimated: "Beraam",
      unsupported: "Nie ondersteun nie",
    },
    severity: {
      critical: "Krities (Blokkeer Publikasie)",
      warning: "Waarskuwing (Afmaakbaar)",
      informational: "Inligting",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horisontale Kinematiese Opener",
    clip_synth_session: "Synth en Lewendige Ateljee Klank Sessie",
    clip_elephants_reel: "Mecha Animasie en 3D Lewering Rol",
    clip_sakura_concert: "Kuro Matsuri Nag Fees Hoogtepunt",
    clip_glacier_expedition: "Oseaan en Arktiese Pool Dokumentêr",
    clip_vertical_short: "KuroTube Vertikale Kortvideo Knip",
    clip_moon_tycho: "Tycho Maan Krater HD Tydsverloop",
    clip_fractal_cube: "60FPS Fraktale Kubus Shader Simulasie",
    clip_ocean_splash: "120FPS Oseaan Golwe Slow Motion",
    clip_short_cosplay: "KuroTube Karakter Kostuum Voorskou",
    clip_bbb_nest: "Klassieke Oggend Animasie Toneel",
    clip_kangaroo_wild: "Australiese Wildlewe en Natuur Knip",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Fees",
    pick_2: "Ateljee Animasie Knip",
    pick_3: "Sakura Kort Kollig",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Golf Lo-Fi",
    backdrops: {
      none: "Geen Agtergrond",
      stage_sakura: "Fees Verhoog",
      stage_glacier: "Noordelike Gletser",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Eindelose buffering",
    playback_stuttering: "Terugspeel hakkel",
    page_hijacking: "Bladsy kaping",
    progress_not_working: "Vorderingsbalk werk nie",
    black_screen: "Swart skerm",
    av_out_of_sync: "Klank/video uit sinchronisasie",
    danmu_not_displayed: "Danmu word nie vertoon nie",
    poor_quality: "Swak video-kwaliteit",
  },
  reportReasons: {
    spam: "Spam of misleidende inhoud",
    copyright: "Kopiereg skending / her-oplaai",
    harassment: "Haatspraak of teistering",
    inappropriate: "Volwasse inhoud / eksplisiete geweld",
    other: "Ander",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Grappig",
    amazed: "Verstom",
    moved: "Geroer",
    love: "Liefde",
    awesome: "Fantasties",
  },
  channelTabs: {
    home: "Tuis",
    video: "Video's",
    short: "Kortvideo's",
    live: "Lewendig",
    playlist: "Speellyste",
    posts: "Plasings",
  },
  downloadFilterTabs: {
    all: "Alles",
    anime: "Anime",
    original: "Oorspronklikes",
    mv: "MV en Musiek",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Ondertitel",
      "60FPS": "60FPS",
      Download: "Aflaai",
      PiP: "PiP",
      Account: "Rekening",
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
    recommended: "Aanbeveel",
    popular: "Gewild",
    latest: "Nuutste",
    following: "Volg",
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
    all: "Alles",
    comments: "Opmerkings",
    mentions: "Vermeldings",
    subscriptions: "Volg",
  },
  rewardsTabs: {
    overview: "Inklok",
    missions: "Missies",
    badges: "Kentekens",
  },
  seriesWatchlistLabels: {
    watching: "Kyk",
    plan_to_watch: "Beplan om te Kyk",
    completed: "Voltooi",
    dropped: "Laat Vaar",
  },
  settingsRootSections: {
    account: "Rekening en Welstand",
    alerts: "Kennisgewings en Boodskappe",
    preferences: "Voorkeure en Terugspeel",
    support: "Ondersteuning en Beleide",
  },
  shopPage: {
    categories: {
      all: "Alles",
      mascot_outfit: "Uitrustings",
      avatar_frame: "Rame",
      profile_theme: "Temas",
      danmaku_style: "Danmaku",
      sticker_pack: "Plakkers",
      consumable: "Nutsitems",
    },
    sortOptions: {
      featured: "Uitgelig",
      price_asc: "Lae Prys",
      price_desc: "Hoë Prys",
      rarity: "Top Skaarsheid",
    },
    mascotExpressions: {
      happy: "Bly",
      excited: "Opgewonde",
      angry: "Kwaad",
      sad: "Hartseer",
      love: "Liefde",
      winking: "Knipoog",
      surprised: "Gesok",
      scared: "Bang",
      sleeping: "Slaperig",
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
    stutter: "Video hakkel / buffering",
    audioSync: "Klank uit sinchronisasie",
    blurry: "Wasige video-kwaliteit",
    subtitles: "Onderskrifte wat nie ooreenstem nie",
    buttons: "Knoppies reageer nie",
    layout: "Skerm-uitleg probleem",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Opgelaai: Big Buck Bunny 4K 60fps — Blender Oopbron Geanimeerde Film.",
      timeAgo: "16 ure gelede",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Opgelaai: Vinnige Beweging Toets 240 FPS en Inheemse 120 FPS Maatstaf.",
      timeAgo: "5 ure gelede",
    },
    n3: {
      author: "For You",
      title: "For You",
      message: "Aurora Borealis Tydsverloop — Noordelike Ligte Groen Lug 1080p",
      timeAgo: "35 min gelede",
    },
    n4: {
      author: "For You",
      title: "For You",
      message: "Hyperbubble — ’n Sintetiseerder vir Kersfees [Amptelike MV HD]",
      timeAgo: "7 ure gelede",
    },
    n5: {
      author: "Jy het 6 laaiks ontvang",
      title: "Jy het 6 laaiks ontvang",
      message: "\"Die 60 FPS animasie-detail is super skerp!\" op Big Buck Bunny 4K",
      timeAgo: "2 ure gelede",
    },
    n6: {
      author: "KuroTube Stelsel",
      title: "KuroTube Opdatering v1.1.7",
      message: "4K en 240 FPS videokatalogus en multi-venster ondersteuning is nou aktief!",
      timeAgo: "4 ure gelede",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Het op jou opmerking geantwoord: \"Heeltemal saam, die Lente woud-toneel is pragtig!\"",
      timeAgo: "1 dag gelede",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Het jou in ’n opmerking vermeld: \"@takokuro kyk hierdie 240 FPS demo\"",
      timeAgo: "2 dae gelede",
    },
    welcome: {
      senderName: "KuroTube Stelsel",
      title: "Welkom by KuroTube!",
      message: "Jou skepper-rekening is gereed. Verken profiel-funksies, analise, en laai jou beste werk op.",
    },
  },
  simulatedNotifications: {
    justNow: "Net nou",
    uploadSintel: "Opgelaai: Sintel 1080p Blender Oop Film Resensie!",
    mentionFractal: "Het jou in ’n opmerking vermeld: \"@takokuro kyk hierdie nuwe 4K 50fps fraktaal!\"",
    premiereWildlife: "Het 4K 60FPS Première begin: Wêreld Wildlewe Dokumentêr",
    likedSynth: "Het van jou opmerking gehou: \"Hyperbubble analoge synth-klanke klink fantasties\"",
  },
  relativeTime: {
    justNow: "Net nou",
    yesterday: "Gister",
    lastWeek: "Verlede week",
    lastMonth: "Verlede maand",
    today: "Vandag",
    secondsAgo: "{count}s gelede",
    minutesAgo: "{count} min gelede",
    hoursAgo: "{count} ure gelede",
    daysAgo: "{count} dae gelede",
    weeksAgo: "{count} weke gelede",
    monthsAgo: "{count} maande gelede",
    yearsAgo: "{count} jare gelede",
  },
  notificationDigest: {
    forYou: "For You",
    receivedLikes: "Jy het {count} laaiks ontvang",
    dailyDigest: "Daaglikse Opsomming",
    weeklyDigest: "Weeklikse Opsomming",
    digestSummary: "Opsomming Opsomming",
    digestSuffix: "Opsomming",
    digestCount: "{cadence} Opsomming: {count} opdaterings",
    updatesFromChannels: "{count} opdaterings van {channels} kanale ({cadence}).",
    noNewUpdates: "Geen nuwe opdaterings vir {cadence} opsomming ({period}).",
    uploadedPrefix: "Opgelaai: ",
    mentionedPrefix: "Het jou in ’n opmerking vermeld: ",
    repliedPrefix: "Het op jou opmerking geantwoord: ",
    likedPrefix: "Het van jou opmerking gehou: ",
    premierePrefix: "Het 4K 60FPS Première begin: ",
    summaryUpdates: "Jy het {count} opdaterings in hierdie opsomming.",
  },
  eqPresets: {
    flat: "Plat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Sang",
    voice: "Stem Versterking",
    bass_boost: "Bas Versterking",
    concert: "Konsert",
    night: "Nagmodus",
  },
  shortcutActions: {
    play_pause: "Speel / Pouse",
    seek_back: "Soek Terug",
    seek_forward: "Soek Vorentoe",
    mute: "Demp Klank",
    fullscreen: "Volskerm",
    theater: "Teatermodus",
    captions: "Onderskrifte / Subtitels",
    danmaku: "Wissel Danmaku",
    pip: "Prent-in-Prent",
    volume_up: "Volume Op",
    volume_down: "Volume Af",
    help: "Sleutelbord Kortpaaie",
  },
  helpCategories: {
    All: "Alles",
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
    adminBio: "Amptelike KuroTube Platform administrateur. Hou toesig oor gemeenskap-veiligheid en stabiliteit.",
    creatorBio: "Amptelike KuroTube Skepper-kanaal. Stel elke Saterdag kwaliteit-inhoud vry!",
    modBio: "KuroTube gemeenskap-moderator.",
    viewerBio: "Hardekern anime-aanhanger en lojale KuroTube-kyker.",
  },
  demoSeed: {
    deletingProgress: "Verwyder demo-dokumente in {collection}...",
    deletingMediaProgress: "Maak medialêers skoon in Storage /demo/...",
    deletingDone: "Klaar! {deletedDocs} dokumente en {deletedFiles} /demo/ lêers verwyder.",
    chapterIntro: "Opening en Inleiding",
    chapterMain: "Hoof Toneel",
    chapterOutro: "Opsomming en Outro",
    danmakuSmooth: "Inheemse {quality} • {fps} FPS stroom is syagtig glad!",
    danmakuSync: "Klank en beeld is perfek gesinchroniseer!",
    pinnedComment: "Amptelike oop-gelisensieerde {quality} ({fps} FPS) stroom — speel dadelik glad!",
    demoGenerationAborted: "Demo-data generering is gekanselleer.",
    preparingUsers: "Bereei demo-kyker-rekening {index}/{total}: {name} voor",
    preparingChannels: "Bereei demo-kanaal {index}/{total}: {name} voor",
    preparingVideos: "Bereei video {index}/{total}: {title}... voor",
    preparingShorts: "Bereei Kortvideo {index}/{total}: {title}... voor",
    preparingBanners: "Bereei uitgeligte baniere en demo-speellys voor...",
    fillDone: "Klaar! {videos} 16:9 oopbron-video's en {shorts} Kortvideo's is gereed om te kyk.",
    playlistTitle: "Kopiereg-vrye Video Versameling: 4K 60fps, 240fps en Animasie",
    playlistDesc: "Saamgestelde speellys van oopbron Blender 4K films, 240 FPS beweging-maatstawwe, CC-BY MV's, en natuur-verkennings.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY Oop Film",
      b1Subtitle: "Kyk Blender Foundation 3D-animasie in Ultra HD 4K 60 FPS of data-besparende 360p.",
      b2Title: "Musieksone: Hyperbubble Synth MV en CC-BY Optredes",
      b2Subtitle: "Geniet amptelike Creative Commons analoge sintetiseerder-musiekvideo's met skerp klank.",
      b3Title: "240 FPS Beweging Lab en 4K Wêreld Tonele",
      b3Subtitle: "Toets die speler met inheemse 240 FPS strome, 4K 50 FPS fraktale, en Vol HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Welkom by KuroTube: {title}",
    opening: "Opening-reeks met skerp visuele raamwerk en gebalanseerde klank.",
    mainScene: "Bied die hoof-toneel aan wat akkuraat met terugspeel gesinchroniseer is.",
    motionClarity: "Let op die bewegingshelderheid, kleurgradering, en gladde toneel-oorgange.",
    adaptivePlayback: "Aanpasbare terugspeel hou onderskrifte styf belyn met elke tydstempel.",
    switchTracks: "Wissel enige tyd tussen Demo-spore of AI-vertalings vanaf die onderskrif-kieslys.",
    closing: "Nader die afsluitingssegment en opsomming-hoogtepunte.",
    thanks: "Dankie dat jy {title} op KuroTube gekyk het.",
  },
  stage11Seed: {
    serAzureSynopsis: "’N Kuberpunk oseaan-ontdekkingsreisiger se ekspedisie deur gesonke toring-ruïnes om verlore fragmente van wêreldgeheue te herwin.",
    serSakuraSynopsis: "’N Musikale anime-reeks oor ’n elektroniese synth-vervaardiger-duo wat tradisionele melodieë met moderne ritmes meng.",
    ssnAzure1Synopsis: "Die begin van die afdaling in die eerste afgrond-sone.",
    ssnAzure2Synopsis: "Konfrontasie by die toring-kern op 8 000 meter diepte.",
    epAz101Title: "Poort van die Blou Oseaan",
    epAz101Synopsis: "Kuro ontseël die eerste oseaan-toring en ontdek ’n geheimsinnige vokale sein.",
    epAz102Title: "Eggo's in die Glas Gang",
    epAz102Synopsis: "Eerste ontmoeting met die bewaker van die onderwater-gang.",
    epAz201Title: "Ontwaking van die Neon Reaktor",
    epAz201Synopsis: "Betree die tweede seisoen met ’n nuwe navigasie-stelsel en tweeling-uitdagings.",
    epSk101Title: "Eerste Noot in Shibuya",
    epSk101Synopsis: "Debuut dak-verhoog-optrede teen skemer.",
    relAzEp3Title: "Simfonie van die Diep Stroom",
    relSkEp2Title: "Lente Nag Resonansie",
    relAzEp4Title: "Lig aan die Einde van die Trog",
    reqJaNote: "Volledige Japannese onderskrifte nodig met opening-dialoog-tydsberekening.",
    reqIdNote: "Indonesiese stem-oorklanking vir episode 2 lore-vertelling.",
    ievDecisionTitle: "Azure Toring Kruispad",
    ievDecisionPrompt: "Kies die duik-roete vir die volgende toneel:",
    ievChoiceCorridor: "Betree Glas Gang (0:14)",
    ievChoiceReactor: "Duik in Neon Reaktor (0:02)",
    ievQuizTitle: "Oseaan Lore Vasvra",
    ievQuizPrompt: "Wat is die hoof-energiebron binne Diep Azure Toring?",
    ievQuizExplanation: "Die Blou Resonansie Kern handhaaf diepsee-druk-stabiliteit.",
    ievQuizChoiceA: "Blou Resonansie Kern",
    ievQuizChoiceB: "Rooi Vulkaniese Kristal",
    ievQuizChoiceC: "Suid Wolk Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Agter die skerms van Episode 02 \"Starlight Journey\": sonsondergang-lug-kleuring en neon-gloei-beligting het nou finale samestelling binnegegaan. Dankie almal vir julle geduld!",
      createdAt: "2u gelede",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Die beligting-gradiënte lyk so lewendig! Kan nie wag vir die vrystelling nie.",
          time: "1u gelede",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Sal daar ook ’n agter-die-skerms-uiteensetting van die samestelling-span wees?",
          time: "42m gelede",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Help ons die einde-van-die-maand spesiaal op KuroTube kies! Die wengroep sal reguit na produksie gaan met die ateljee-span volgende week.",
      createdAt: "1d gelede",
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
          text: "Het vir Akoestiese Remix MV gestem! Het die oorspronklike op herhaal gehad.",
          time: "18u gelede",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Die agtergrond-telling en opening-tema-argief vir \"Neo Tokyo Dream\" is nou beskikbaar in meester-klank-kwaliteit direk binne die kanaal-speellyste.",
      createdAt: "4d gelede",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Die bas-bemeestering en omringende pads klink kristalhelder op koptelefoon.",
          time: "3d gelede",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "1 000 volgers saam met die gemeenskap gehaal! Elke opmerking, stuk terugvoer, en teken van ondersteuning voed ons verbintenis tot onafhanklike animasie-kwaliteit.",
      createdAt: "1w gelede",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Geluk met die mylpaal! Hou aan skep vir die animasie-gemeenskap.",
          time: "5d gelede",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Ons berei nuwe multi-taal onderskrif-ondersteuning vir ons klassieke episode-argief voor. Los enige taal-versoeke of woordelys-regstellings wat jy bygevoeg wil hê hieronder.",
      createdAt: "2w gelede",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Tweelyn Indonesiese en Japannese onderskrifte sou super nuttig wees vir studie!",
          time: "1w gelede",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sondag", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["So", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Januarie",
      "Februarie",
      "Maart",
      "April",
      "Mei",
      "Junie",
      "Julie",
      "Augustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ dit kielie! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro is lief vir jou! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Dankie dat jy my geaai het! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Bly! (≧▽≦)♡",
      sad: "Hartseer... (╥﹏╥)",
      scared: "Gespoek! (⊙д⊙)",
      angry: "Veglustig! (ง •̀_•́)ง",
      jealous: "Jaloers! (¬_¬')",
      love: "Vol liefde! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super opgewonde! ヽ(>∀<☆)ノ",
      winking: "Knipoog! (｡•̀ᴗ-)✧",
      thinking: "Dink oor anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Geen Effek", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Welkom, {username}",
  videosAvailable: "{count} video's beskikbaar",
  downloadedFile: "Afgelaai {fileName}",
  externalLinkWarning: "Jy verlaat {brand} vir ’n derdeparty-werf. Maak seker jy vertrou hierdie domein voordat jy persoonlike inligting of wagwoorde invoer.",
  channelNoVideosInCategory: "Geen video's gevind in \"{category}\" nie.",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo} jaar gelede gekyk",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo} jare gelede gekyk",
  memoriesYearsAgoGroupOne: "{yearsAgo} Jaar Gelede ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Jare Gelede ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Jaar Gelede • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Jare Gelede • {year}",
  memoriesItemCountOne: "{count} herinnering",
  memoriesItemCountOther: "{count} herinnerings",
  wantTo: "Wil jy {resolvedAction}?",
  stepOf3AccountPersonalization: "Stap {step} van 3: Rekening Personalisering",
  copiedToClipboard: "{label} na knipbord gekopieer",
  views: "{formattedViews} kyke",
  followers: "{formattedSubs} volgers",
  posts: "{channelTitle} Plasings",
  postsBy: "Plasings deur {channelTitle}",
  voted: "Gestem: {label}",
  inviteCodeCopied: "Uitnodigingskode {inviteCode} gekopieer!",
  approved: "{displayName} goedgekeur.",
  roleChangedTo: "Rol verander na {nextRole}.",
  feedUrlCopied: "{format} voer URL gekopieer",
  xmlFileDownloaded: "{format} XML-lêer afgelaai",
  subscribeRssOrAtomFor: "Teken in op RSS of Atom vir {targetTitle}",
  rssAtomFeed: "RSS en Atom Voer {targetTitle}",
  totalPublicItems: "Totale openbare items: {totalItems}",
  xmlPreview: "XML Voorskou ({format})",
  downloadXml: "Laai .{format}.xml af",
  opmlImportFollowedDuplicateFailed: "OPML Invoer: +{subscribedCount} gevolg, {duplicateCount} duplikaat, {failedCount} misluk",
  xxeAntiSsrfValidationActiveMax: "XXE en anti-SSRF validering aktief • Maks {value1} buitelyne per invoer",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} ekstra buitelyne het die {maxLimit} limiet oorskry en is oorgeslaan.",
  confirmImportChannels: "Bevestig Invoer ({readyCount} Kanale)",
  importResultSucceededDuplicateFailed: "Invoer Resultaat: {subscribedCount} geslaag • {duplicateCount} duplikaat • {failedCount} misluk",
  retryFailedItems: "Probeer {retryableFailedItemsCount} Mislukte Items Weer",
  guides: "{helpTopicsCount} Gidse",
  searchFromHelpGuidesEG: "Soek uit {helpTopicsCount} hulpgidse (bv. 4K, onderskrif, rekening, aflaai)...",
  tryChangingYourSearchKeywordOr: "Probeer jou soek-sleutelwoord verander of kies ’n ander kategorie uit die {helpTopicsCount} beskikbare onderwerpe.",
  showAll: "Wys Alles ({helpTopicsCount})",
  steps: "{stepsCount} stappe",
  loadMoreRemaining: "Laai Meer ({visibleCount} oor)",
  kidsProfileCreated: "Kinderprofiel \"{kidsName}\" geskep!",
  uploading: "Laai {bannerProgress}% op",
  links: "{linksCount} skakels",
  swappedWith: "\"{keyName}\" geruil met \"{conflictLabel}\".",
  shortcutUpdatedTo: "Kortpad opgedateer na \"{keyName}\"",
  lowContrast1451: "Lae kontras ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Sekuriteit Telling: {score}/100",
  activeSessions: "Aktiewe Sessies ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Jy kan jou bynaam weer verander oor {cooldownDaysLeft} dag(e).",
  cooldownNoteD: "Afkoel-nota: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Stoor geboortedatum as \"{value1}\"?",
  avgMinDaily: "Gem {avgMinutes} min daagliks",
  everyMin: "Elke {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Kry al jou kennisgewings as ’n daaglikse opsomming om {value1}. Tik om afleweringstyd aan te pas.",
  silenceNotificationsDuringTapToCustomize: "Stil kennisgewings gedurende {value1} – {value2}. Tik om tyd aan te pas.",
  currentBrowserPermission: "Huidige Blaaier Toestemming: {notifPerm}",
  browserNotificationPermission: "Blaaier kennisgewing-toestemming: {res}",
  cleared: "{value1} skoongemaak",
  thisClearsTemporaryThumbnailsSearchCache: "Dit maak tydelike duimnaels, soek-kas, en looptyd-kas skoon (~{value1}). Jou gestoorde van-lyn aflaaie en rekening-aanmelding bly ongeskonde.",
  effectiveCapP: "Effektiewe limiet: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Verwyder {count} afgelaaide video('s) ({value2}) van hierdie toestel? Aanlyn boekmerke en speellyste bly ongeskonde.",
  feedbackReceivedRefThankYouFor: "Terugvoer ontvang (Verw: {feedbackSubmittedRef}). Dankie dat jy help om KuroTube te verbeter!",
  updated: "{name} opgedateer",
  muted: "{authorName} gedemp.",
  blocked: "{authorName} geblokkeer.",
  postIn: "Plasing in {circleName}",
  imageAttachments9: "Beeld Aanhangsels ({totalImages}/9)",
  pollOptions5: "Peiling Opsies ({pollOptionsCount}/5)",
  option: "Opsie {value1}",
  attachScene: "Heg toneel {value1} aan",
  scene: "Toneel {value1}",
  startAt: "Begin by {formattedTs}",
  experimentStatusUpdated: "Eksperiment-status opgedateer ({action}).",
  passedWithNoCriticalIssuesWarning: "Geslaag met geen kritieke probleme nie ({warning} waarskuwing(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspek/resolusie/kontras heuristiek + oorvleuling en {subtitleMaxCpsWarn} CPS limiet",
  contributionApprovedAddedAsAnOfficial: "Bydrae \"{label}\" goedgekeur en as ’n amptelike baan bygevoeg! (+50 EXP vir {contributorName})",
  xRayCardApprovedPublished: "X-Ray Kaart \"{title}\" goedgekeur en gepubliseer.",
  editDetails: "Wysig besonderhede {title}",
  play: "Speel {title}",
  searchLanguagesEnglishIndonesian: "Soek {WORLD_LANGUAGESCount}+ tale (Engels, Indonesies, 日本語, العربية...)",
  close: "Sluit {title}",
  videos: "{value1} video's",
  originalVideoLanguageLanguages: "Oorspronklike Video Taal ({WORLD_LANGUAGESCount}+ Tale)",
  lyrics: "Lirieke ({value1})",
  dubbing: "{value1} Oorklanking",
  version: "{value1} Weergawe",
  supports1UpToGlobalLanguages: "Ondersteun >1 tot {WORLD_LANGUAGESCount}+ globale tale",
  lyrics_2: "Lirieke ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ tale",
  captionValidationCuesMaxChSec: "Onderskrif Validering: {cuesCount} leidrade • Maks {maxCps} kar/sek",
  orAutoGenerateAiSubtitlesIn: "Of genereer outomaties AI Onderskrifte in enige van {WORLD_LANGUAGESCount}+ tale:",
  generateAiSubtitles: "Genereer AI Onderskrifte ({value1})",
  lines: "{linesCount} lyne",
  previewS: "Voorskou @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Wenk: Laai herhaaldelik op om tot {WORLD_LANGUAGESCount}+ tale by te voeg, of kies verskeie lêers gelyktydig (agtervoegsels soos ",
  tipAddVideoVersionsInUp: "Wenk: Voeg video-weergawes in tot {WORLD_LANGUAGESCount}+ tale by of laai verskeie lêers gelyktydig op.",
  attachedTracks: "Aangehegte Bane ({tracksCount})",
  deleteTrack: "Vee baan {label} uit",
  uploadThumbnailsForUpToViewer: "Laai duimnaels op vir tot {WORLD_LANGUAGESCount}+ kyker-tale (Opsioneel)",
  uploadYourOwnCustomThumbnailImages: "Laai jou eie pasgemaakte duimnael-beelde per taal op (tot {WORLD_LANGUAGESCount}+ globale tale). Duimnaels in die voer en speler pas outomaties by die kyker se app- of toestel-taal aan.",
  addLanguageThumbnailAttached: "Voeg Taal-duimnael by ({entriesCount} aangeheg)",
  replaceThumbnailImage: "Vervang Duimnael-beeld ({selectedLang})",
  thumbnailTranslations: "Duimnael Vertalings ({entriesCount})",
  replaceImage: "Vervang {langCode} beeld",
  deleteThumbnailTranslation: "Vee duimnael-vertaling {langCode} uit",
  noActiveWebhookIsSubscribedTo: "Geen aktiewe webhook is op {eventType} ingeteken nie.",
  webhookSDelivered: "{delivered} webhook(s) afgelewer.",
  uploading_2: "Laai {value1}% op...",
  isLiveNow: "{hostName} is nou lewendig!",
  visibilityUpdatedForVideos: "Sigbaarheid opgedateer vir {selectedIdsCount} video's",
  zoneUpdatedForVideos: "Sone opgedateer vir {selectedIdsCount} video's",
  videosDeleted: "{selectedIdsCount} video's uitgevee",
  select: "Kies {title}",
  deleteText: "Vee {title} uit",
  commentsOnYourVideos: "Opmerkings op Jou Video's ({commentsCount})",
  danmakuOnYourVideos: "Danmaku op Jou Video's ({danmakuListCount})",
  yourPlaylists: "Jou Speellyste ({playlistsCount})",
  deletePlaylist: "Vee speellyst {title} uit",
  communityPosts: "Gemeenskapsplasings ({postsCount})",
  seriesCreated: "Reeks \"{title}\" geskep!",
  seasonAdded: "Seisoen {nextNum} bygevoeg!",
  seasonTitle: "Seisoen {value1} titel",
  remixFrom: "Remix van {value1}{title}{value3}",
  audioSpeedX: "Oudio: {selectedAudioTitle} ({artist}) • Spoed {speedMultiplier}x",
  remixOf: "Remix van {title}",
  shortsDurationSeconds15To180: "Shorts-duur {durationLimitSec} sekondes (15 tot 180 sekondes)",
  uploadIsReadyToEditDetails: "Oplaai \"{title}\" is gereed om besonderhede te wysig",
  uploadSPausedTapResumeTo: "{interruptedCount} oplaai(s) gepouseer. Tik Hervat om voort te gaan met gestoorde brokke.",
  languageThumbnailReadyToSave: "Taal-duimnael ({langCode}) gereed om te stoor",
  languageThumbnailsReadyToSave: "{addedCount} taal-duimnaels gereed om te stoor",
  thumbnailTranslationRemoved: "Duimnaelvertaling ({langCode}) verwyder",
  playlistCreated: "Speellyst \"{title}\" geskep",
  trackAdded: "{type}-snitsnit \"{label}\" bygevoeg",
  lyricsTrackSaved: "Liriek-snitsnit \"{label}\" gestoor!",
  audioDescription: "Oudiobeskrywing {langDisplay}",
  signLanguage: "Gebaretaal {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} meertalige {type}-snitsnitte bygevoeg",
  aiSubtitlesGenerated: "AI-onderskrifte ({label}) gegenereer",
  more: "{value1} (+{value2} meer)",
  tags: "Etikette ({parsedTagCount})",
  mentioning: "Noem {value1}",
  sponsoredBy: "Geborg deur {paidPromotionBrand}",
  multiLanguage: "Meertalig ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} onderskrifte ({value2})",
  tracks: "{audioTracksListCount} snitsnitte ({value2})",
  videos_2: "{videoTracksListCount} videos ({value2})",
  languages_2: "{localizedLangCodesCount} tale ({value2})",
  chapters: "{chaptersCount} hoofstukke • {title}",
  cardsEndScreens: "{videoCardsCount} kaarte • {endScreensCount} eindskerms",
  criticalIssuesBlockingPublish: "{criticalCount} kritieke probleme blokkeer publikasie",
  warnings: "{warningCount} waarskuwings {value2}",
  cardPublishedToXRay: "Kaart \"{title}\" na X-Ray gepubliseer!",
  endSecondsMaxS: "Einde (sekondes, maks {value1}s)",
  activeChapters: "Aktiewe Hoofstukke ({mergedChaptersCount})",
  communitySuggestions: "Gemeenskapsvoorstelle ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Speellyst \"{title}\" geskep & video gestoor!",
  scanWithAPhoneCameraTo: "Skandeer met ’n foonkamera om die video direk te open{value1}.",
  sendReaction: "Stuur {label}-reaksie",
  capacityParticipantsMinToTalk: "Kapasiteit {previewCount}/{VOICE_ROOM_MAX_PEERS} deelnemers (min {VOICE_ROOM_MIN_PEERS} om te praat)",
  microphone: "Mikrofoon {value1}",
  waitingForOtherParticipantsToJoin: "Wag vir ander deelnemers om aan te sluit (min {VOICE_ROOM_MIN_PEERS} deelnemers vir aktiewe oproep).",
  doneDemoVideosShortsCreated: "Klaar! {createdVideos} demo-videos & {createdShorts} Shorts geskep.",
  demoDocsFilesDeleted: "{deletedDocs} demo-dokumente & {deletedFiles} lêers uitgevee.",
  feedbackStatusUpdatedTo: "Terugvoerstatus opgedateer na \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" gepubliseer!",
  olderDemoVideosDetectedPress: "{demoStatus} ouer demo-videos opgespoor. Druk ",
  filterShopItems: "Filtreer {gShopItemsCount} winkelitems...",
  unfollowed: "Ontvold {channelTitleText}",
  following: "Volg {channelTitleText}",
  playing: "Speel: {title}",
  playingShort: "Speel Short: {title}",
  videoDownloadedPToOfflineLibrary: "Video afgelaai ({effectivePx}p) na Vanlyn-biblioteek!",
  membersOwner: "{membersCount} lede • #{topicTag} • Eienaar: {ownerName}",
  shareAPostIn: "Deel ’n plasing in {name}...",
  writeAMessageSlowModeS: "Skryf ’n boodskap (stadige modus {slowModeSec}s)...",
  roomCreated: "Kamer #{name} geskep!",
  circleCreated: "Sirkel \"{name}\" geskep!",
  membersPosts: "{membersCount} lede • {postsCount} plasings • #{topicTag}",
  likeClip: "Hou van knipsel {title}",
  shareClip: "Deel knipsel {title}",
  deleteClip: "Vee knipsel {title} uit",
  removedFromOfflineStorage: "\"{title}\" uit vanlynberging verwyder",
  playingAllOfflineVideosVideos: "Speel alle vanlyn-videos ({filteredVideosCount} videos)",
  offlineSuggestionsMatchingYourQualityPreference: "Vanlyn-voorstelle wat by jou kwaliteitsvoorkeur pas ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Alle {videosCount} vanlyn-videos ({totalUsedFormatted}) sal van plaaslike berging op hierdie toestel verwyder word.",
  noTopicsMatchedTryAnotherKeyword: "Geen onderwerpe het met \"{searchQuery}\" ooreengestem nie. Probeer ’n ander sleutelwoord, blaai deur alle gidse, of gebruik die kontakvorm hieronder.",
  browseAllTopics: "Blaai Deur Alle Onderwerpe ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Blaai Deur Alle {helpTopicsCount} KuroTube-hulpgidse",
  exploreFullscreenDirectoryWithCategoryFilters: "Verken volskermgids met {helpCategoriesCount} kategoriefilters en kitssoektog",
  reportSavedRefThankYou: "Verslag gestoor (Verw: {submittedTicketRef}). Dankie!",
  guideSteps: "{stepsCount} gidsstappe",
  step: "Stap {step}: {title}",
  relatedTopicsIn: "Verwante Onderwerpe in {value1}",
  noNonDemoActivityHistoryYet: "Nog geen nie-demo-aktiwiteitsgeskiedenis in {year} nie. Kyk oorspronklike opgelaaide videos, skep knipsels, of stoor notas om jou KuroWrapped outomaties te vul.",
  versionUpdated: "Weergawe {value1} · Opgedateer {value2}",
  memoriesFromPastYearS: "{totalItems} herinneringe van {groupsCount} afgelope jaar/jare",
  noMemoriesForYet: "Nog geen herinneringe vir {monthDayLabel} nie",
  noMemoriesInThisCategoryFor: "Geen herinneringe in hierdie kategorie vir {monthDayLabel} nie.",
  memoryCardPreview: "Herinneringkaart-voorskou {year}",
  blocked_2: "{name} geblokkeer.",
  notificationsFromMuted: "Kennisgewings van \"{author}\" gedemp",
  channelRuleForUpdated: "Kanaalreël vir {author} opgedateer.",
  noNotificationsFoundFor: "Geen kennisgewings vir \"{searchKeyword}\" gevind nie.",
  muteNotifications: "Demp {author}-kennisgewings",
  hiddenVideos: "Versteekte Videos ({vaultVideoIdsCount})",
  hiddenPlaylists: "Versteekte Speellyste ({vaultPlaylistIdsCount})",
  backTo: "Terug na {backLabel}",
  duetFrom: "Duet van {originalChannelName}",
  comments: "Opmerkings ({commentsCount})",
  maximumSourceResolution: "Maksimum bronresolusie ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Kies video vir {label}",
  pause: "Pouseer {label}",
  unmute: "Ontdemp {label}",
  speed: "Spoed {label}",
  mascotAnimation: "Maskot-animasie {value1}",
  expressionSelected: "Uitdrukking gekies: {expr}",
  postsDiscussingThisTopic: "{postsCount} plasings bespreek hierdie onderwerp",
  noPostsYetFor: "Nog geen plasings vir #{cleanTag} nie",
  beTheFirstToStartA: "Wees die eerste om ’n bespreking met #{cleanTag} te begin.",
  limitM: "Limiet {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Daaglikse limiet van {dailyLimitMinutes} minute vandag bereik. Oorweeg om ’n kort pouse te neem.",
  gentleReminderAfterExceedingDailyDuration: "Sagte herinnering na oorskryding van daaglikse duur ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro-pouseherinnering ({breakIntervalMinutes} min)",
  switchedTo: "Oorgeskakel na @{username} ({role})",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "Vee dokument {path} uit?",
  collectionIsEmpty: "Versameling \"{activeCollection}\" is leeg.",
  inbox: "Inboks ({emailsCount})",
  invalidTimestampOnLine: "Ongeldige tydstempel op reël \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} reëls oorskry die leesspoeddrempel van {maxCpsThreshold} karakters/sek (maks {maxCps} karakters/sek).",
  aRequestForThisVideoAlready: "’n {type}-versoek ({cleanLang}) vir hierdie video bestaan reeds op die bord.",
  thisRequestIsCurrentlyBeingWorked: "Hierdie versoek word tans deur {value1} hanteer.",
  requestTimedOutAfterMs: "Versoek het na {timeoutMs}ms uitgetel",
  attemptLimitReachedDeliveryMovedTo: "Poginglimiet ({maxAttempts}/{maxAttempts2}) bereik — aflewering na Dooie Brief-status geskuif.",
  requiresAtLeastLevelToUnlock: "Vereis minstens Vlak {minLevel} om hierdie item te ontsluit.",
  accountTemporarilyLockedDueToToo: "Rekening tydelik gesluit weens te veel mislukte pogings. Probeer asseblief oor {remainingMinutes} minute weer.",
  tooManyFailedAttemptsAccountLocked: "Te veel mislukte pogings. Rekening vir {LOCKOUT_MINUTES} minute gesluit.",
  incorrectPasswordRemainingAttempts: "Verkeerde wagwoord. Oorblywende pogings: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Gebruikersnaam @{username} is reeds geneem. Kies asseblief ’n ander gebruikersnaam.",
  emailIsAlreadyRegisteredPleaseSign: "E-pos {email} is reeds geregistreer. Meld asseblief aan of gebruik ’n ander e-pos.",
  usernameIsAlreadyTaken: "Gebruikersnaam @{cleanUsername} is reeds geneem.",
  securityPolicyAccessDeniedOn: "[Sekuriteitsbeleid] Toegang geweier op {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Dokumentgrootte ({value1} KB) oorskry die {maxDocumentSizeKb} KB-limiet",
  roleDoesNotHavePermissionFor: "Rol ’{currentRole}’ het nie toestemming vir aksie ’{action}’ nie",
  totpVerificationTemporarilyLockedMinUse: "TOTP-verifikasie tydelik gesluit ({mins} min). Gebruik ’n Wagwoordlose Sleutel of Herstelkode.",
  kurotubeReleaseScheduleForEpisode: "KuroTube-vrystellingskedule vir {seriesTitle} Episode {episodeNumber}",
  repostedSPost: "Het @{authorName} se plasing herplaas",
  officialCommunityForFans: "Amptelike gemeenskap vir {cleanName}-aanhangers.",
  youAreMutedInThisCircle: "Jy is gedemp in hierdie Sirkel ({mins} min oor).",
  messageContainsABlockedWordIn: "Boodskap bevat ’n geblokkeerde woord in hierdie Sirkel ({value1}).",
  slowModeEnabledSWaitS: "Stadige modus geaktiveer ({slowModeSec}s). Wag nog {waitSec}s.",
  yourAppealWasApproved: "Jou appèl is goedgekeur ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Jou rekening is tans opgeskort ({value1}). Dien ’n appèl in die Appèlle-oortjie in.",
  pleaseSelectAValidFile: "Kies asseblief ’n geldige {value1}-lêer.",
  invalidTimezone: "Ongeldige tydsone: {timezone}",
  uploadedBy: "{cleanTitle} — Opgelaai deur {title}.",
  commentExceedsTheLevelCharacterLimit: "Opmerking oorskry die Vlak {realLevel}-karakterlimiet ({cleanCount}/{maxChars} karakters). Verhoog jou EXP-vlak vir langer opmerkings.",
  multiPartSeriesParts: "Meerdelige Reeks ({partDocsCount} Dele)",
  endTimeSExceedsVideoDuration: "Eindtyd ({value1}s) oorskry videoduur ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Tydreeks oorvleuel met {overlappingCount} ander kaart(e) ({value2}).",
  viewAllDetails: "Bekyk alle {totalCount} besonderhede",
  playingAllVideos: "Speel alles ({displayedVideosCount} videos)",
  videoDownloadedPToOfflineCollection: "Video afgelaai ({effectivePx}p) na Vanlyn-versameling!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} uur",
  mAgo: "{mins}m gelede",
  hAgo: "{hrs}u gelede",
  dAgo: "{days}d gelede",
  wAgo: "{weeks}w gelede",
  moAgo: "{months}mo gelede",
  helloEveryoneWelcomeToTheOfficial: "Hallo almal! Welkom by die amptelike {channelTitle}-gemeenskapsruimte. Deel jou episode-idees of gunsteling-onderwerpe hier!",
  seekS: "Soek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Ontsluit",
  all: "Alles ({achievementsCount})",
  unlocked_2: "Ontsluit ({unlockedCount})",
  unlockedOn: "Ontsluit op {unlockedDateText}",
  pinToProfileShowcase3: "Speld aan Profielvertoon ({showcasedIdsCount}/3)",
  day: "DAG {day}",
  d: "D{day}",
  claimDayReward: "Eis Dag {activeDayNumber}-beloning",
  lvDanmaku: "Vlak {level} Danmaku!",
  previewColor: "Voorskou kleur {hex}",
  missions: "{filteredMissionsCount} Missies",
  switchedTo_2: "Oorgeskakel na {displayName}!",
  switchedToProfile: "Oorgeskakel na profiel: {value1}",
  profilesInThisAccount: "Profiele in Hierdie Rekening ({displayName})",
  kuroRecommends: "Kuro beveel aan: \"{title}\"!",
  kuroMood: "Kuro-buie: {next}",
  activeWatchSessionM: "Aktiewe kyksessie: {value1}m",
  pet: "Troeteldier ({petCount})",
  levelExp: "Vlak {level} EXP",
  enterPinForToUnlock: "Voer PIN vir {displayName} in om te ontsluit",
  sLoopReadyToSave: "{durationSec}s-lus ({extension}) gereed om te stoor!",
  sMax5s: "{loopDuration}s (maks 5s)",
  recordingLoop: "Neem Lus Op... {value1}%",
  recordSLoop: "Neem {loopDuration}s-lus op",
  save: "Stoor {extension}",
  sClipIsReadyToShare: "{spanSec}s-knipsel ({value2} - {value3}) is gereed om te deel!",
  imageAttached: "{extBadge} Beeld Aangeheg",
  revealAll: "Onthul Alles ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Geskeduleerde Tydkapsules ({timeCapsulesCount})",
  totalReplies: "Totaal {totalReplyCount} Antwoorde",
  contributionSubmittedForCreatorReview: "{trackType}-bydrae ({language}) ingedien vir skepperhersiening!",
  votedFor: "Het vir \"{title}\" gestem",
  playReel: "Speel Rolle ({playableClipsCount})",
  clipByLikes: "Knipsel deur {creatorName} • {value2} laaiks",
  step_2: "Stap {value1}",
  switchedToInstrumentalTrack: "Oorgeskakel na instrumentale snitsnit: {label}",
  totalEpisodes: "Totaal {episodesCount} episodes",
  bookmarkLabelAt: "Boekmerk-etiket by {value1}",
  selectColor: "Kies kleur {hex}",
  writeMarkdownNoteAtBoldCode: "Skryf Markdown-nota by {value1}... (**vet**, `kode`, - lys)",
  qrCodeFor: "QR-kode vir {title}",
  by: "deur {creatorName}",
  showingInfoAt: "Wys inligting by {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} inligtingskaarte dwarsdeur hierdie video",
  all_2: "Alles ({publishedCardsCount})",
  kFollowers: "{value1}K volgers",
  resume: "Hervat {resumeLabel}",
  watched: "{progressPct}% gekyk",
  importCompletePlaylistsChannels: "Invoer voltooi: +{importedPlaylists} speellyste, +{res} kanale",
  playlistCreated_2: "Speellyst \"{clean}\" geskep!",
  releases: "{dayItemsCount} Vrystellings • {value2}",
  noScheduledEpisodesFor: "Geen geskeduleerde episodes vir {value1} nie.",
  frameOwnedBonusCoins: " (Raam besit: +{value1} bonus-munte)",
  dayCheckInCoinsExp: "Dag {streakDays} Inklok! +{rewardCoins} Munte, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Missie geëis! +{rewardCoins} Munte & +{rewardExp} EXP",
  showcaseUpdated3: "Vertoon opgedateer ({nextCount}/3)",
  searchResults: "Soekresultate: \"{query}\" ",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} resultate gevind (oor titel, beskrywing, etikette en kanaalnaam)",
  rated10: "Gegradeer {score}/10!",
  watchEp: "Kyk Ep {episodeNumber}",
  yourCurrentRating10: "Jou huidige gradering: {score}/10",
  purchasedWithVirtualCoins: "\"{name}\" met Virtuele Munte gekoop!",
  activated: "\"{itemTitle}\" geaktiveer!{bonusSuffix}",
  collectionItems: "Versameling: {size} / {all} items",
  streakShieldXArmed: "Streep-skild: {freezeReserveCount}x Gewapen",
  activeX: "Aktief x{consumableQty}",
  armedX: "Gewapen x{consumableQty}",
  buyMoreX: "Koop Meer ({consumableQty}x)",
  loadMoreRemaining_2: "Laai Meer ({displayedItemsCount} oor)",
  sentStickerX: "\"{selectedLabel}\"-plakker gestuur ({value2}x)",
  ownedX: "Besit: {itemQty}x",
  active: "Aktief ({badgeTag})",
  useX: "Gebruik ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Jy het vandag {value1} minute Shorts gekyk (limiet: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobiele data aktief · Beperk tot {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M kyke",
  kViews: "{val}K kyke",
  views_2: "{n} kyke",
  following_2: "Volg {title}!",
  unfollowed_2: "Ontvold {title}",
  manage: "Bestuur {title}",
  dailyLimitOfMinReachedMin: "Daaglikse limiet van {dailyLimitMinutes} min bereik ({todayMinutes} min vandag). Oorweeg om ’n kort pouse te neem.",
  playbackPreferencesRememberedFor: "Terugspeelvoorkeure vir {channelName} onthou",
  remotePlaybackReadyTapBelowTo: "Afstandterugspeel gereed ({value1}). Tik hieronder om ’n teikenskerm te kies.",
  savedOffline: "Vanlyn gestoor ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Bederf-Danmaku versteek • Wys",
  fastReadCps: "Vinnig lees • {cueCps} kps",
  skipped: "{label} oorgeslaan",
  resumedFrom: "Hervat vanaf {value1}",
  sleepTimerSetForMin: "Slaaptydhouer gestel vir {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profiel gestoor; Web Audio EQ aktief op plaaslike strome)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Onderskrifte: {value1}",
  aiSubtitles: "AI-onderskrifte: {code}",
  pathMap: "Padkaart ({stepsCount})",
  sendDanmuAt: "Stuur danmu by {value1}...",
  blocked_3: "{authorName} geblokkeer",
  muted_2: "{authorName} gedemp",
  clippedByFromOriginalVideo: "geknip deur {creatorName} uit oorspronklike video",
  following_3: "Volg {title}",
  streamingOverCellularPEnableData: "Stroom oor sellulêr ({maxResolutionPx}p). Skakel Databesparing in Instellings aan om mobiele data te bespaar.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} boodskappe gehou vir moderatorhersiening (S10-01).",
  by_2: "deur {contributorName}",
  reportTrack: "Rapporteer snitsnit {label}",
  allZones: "Alle Sones ({ZONESCount})",
  topZone: "Top {nameEn}-sone",
  zone: "{nameEn}-sone",
  seriesInZone: "Reekse in {nameEn}-sone",
  circlesInZone: "Sirkels in {nameEn}-sone",
  twoStepVerificationPassedWelcomeBack: "Tweestap-verifikasie geslaag. Welkom terug, {displayName}!",
  signedInWithGoogleAs: "Met Google aangemeld as {displayName}!",
  welcomeBackToKurotube: "Welkom terug by KuroTube, {displayName}!",
  clipYouMadeFrom: "Knipsel wat jy van {videoTitle} gemaak het",
  favoriteClipFrom: "Gunsteling-knipsel van {videoTitle}",
  badgeExp: "Kenteken +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Totaal {itemsCount} herinneringe op KuroTube gestoor",
  invalidIanaTimeZoneValidExample: "Ongeldige IANA-tydsone: \"{nextTz}\". Geldige voorbeeld: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} van {author}",
  noNewUpdatesForDigest: "Geen nuwe opdaterings vir {value1}-opsomming ({periodKey}) nie.",
  updatesFromChannels: "{entriesCount} opdaterings van {size} kanale ({value3}).",
  digestUpdates: "{value1}-opsomming: {entriesCount} opdaterings",
  dHM: "{days}d {hours}u {mins}m",
  hMS: "{hours}u {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m gelede",
  hAgo_2: "{diffHour}u gelede",
  dAgo_2: "{diffDay}d gelede",
  wAgo_2: "{diffWeek}w gelede",
  moAgo_2: "{diffMonth}mo gelede",
  yAgo: "{diffYear}j gelede",
  minsHrs: "{totalMinutes} min ({totalHours} uur)",
  daysVideos: "{activeDays} dae • {videosCount} videos",
  clipsNotes: "{clipsCreatedCount} knipsels • {notesSavedCount} notas",
  views_3: "{views} kyke",
  mSubscribers: "{val}M intekenare",
  kSubscribers: "{val}K intekenare",
  subscribers: "{count} intekenare",
  formatNotSupportedMedia: "Formaat \"{name}\" word nie ondersteun nie. Gebruik MP4, WebM, MOV, MKV of M4V.",
  fileZeroBytesMedia: "Lêer \"{name}\" is 0 grepe of beskadig.",
  fileSizeExceedsLimitMedia: "Grootte van \"{name}\" ({size}) oorskry die {maxSize}-oplaaillimiet.",
  fileAlreadyInQueueMedia: "Lêer \"{name}\" met dieselfde grootte is reeds in die tou.",
  etaSecondsLeft: "{secs}s oor",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}u {mins}m",
  studyVocabAlreadyExists: "\"{word}\" bestaan reeds — notas & konteks opgedateer!",
  studyVocabSaved: "\"{word}\" gestoor in Woordeskat & Flitskaarte!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1 Kampioen",
    msg_12ZoneCategories: "12 Sone-kategorieë",
    adminDashboard: "Admin-dashboard",
    adminPanel: "Adminpaneel",
    adminPanelUpload: "Adminpaneel & Oplaai",
    allCircles: "Alle Sirkels →",
    allSeries: "Alle Reekse →",
    allZones: "Alle Sones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat geverifieer & respekteer privaatheid-afmeldinstellings.",
    backFromSearch: "Terug van soektog",
    bedtimeMode: "Slaaptydmodus",
    bottomNavigationError: "Onderste Navigasiefout",
    channelProfile: "Kanaal & Profiel",
    closeIncognitoInfo: "Sluit incognito-inligting",
    creatorStudio: "Skepperstudio",
    creatorsLikes: "Skeppers (Laaiks)",
    creatorsViews: "Skeppers (Kyke)",
    demoSeederModerationBanners: "Demo-saaimasjien, Moderering & Banne",
    drawerMenuError: "Laai-kieslysfout",
    exitIncognitoMode: "Verlaat Incognitomodus",
    exitedIncognitoMode: "Incognitomodus verlaat",
    explore: "Verken",
    explore12CuratedContentCategoriesTop: "Verken 12 saamgestelde inhoudkategorieë & top-ranglyste.",
    failedToLoadPage: "Kon Bladsy Nie Laai Nie",
    gamificationOverlayError: "Gamifikasie-oorlegfout",
    guest: "Gas",
    guestMode: "Gasmodus",
    headerError: "Kopfout",
    incognito: "Incognito",
    incognitoModeActive: "Incognitomodus Aktief",
    incognitoModeStatus: "Incognitomodus-status",
    introSplashError: "Intro-plonsfout",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musiek & Kreatiewe Video",
    kurotubeHome: "KuroTube-tuis",
    leaderboard: "Ranglys",
    localDataEmailInspector: "Plaaslike data- & e-posinspekteur",
    mainNavigation: "Hoofnavigasie",
    manageVideosBranding: "Bestuur videos & handelsmerk",
    memories: "Herinneringe",
    messages: "Boodskappe",
    miniplayerError: "Minispeler-fout",
    monthly: "Maandeliks",
    mostCommented: "Mees Gekommenteer",
    multiAccountKidsProfile: "Multi-rekening & Kinderprofiel",
    myNotes: "My Notas",
    navigationDrawer: "Navigasielaai",
    noVerifiedLeaderboardEntriesForThis: "Nog geen geverifieerde ranglysinskrywings vir hierdie filter nie.",
    noVideosAvailableToRankIn: "Nog geen videos beskikbaar om in hierdie kategorie te rangskik nie.",
    noVideosFoundInThisSub: "Nog geen videos in hierdie subkategorie gevind nie.",
    openMessages: "Open Boodskappe",
    openNavigationDrawer: "Open Navigasielaai",
    openNotifications: "Open Kennisgewings",
    openZone: "Open Sone",
    privacySettings: "Privaatheidsinstellings",
    profile: "Profiel",
    rankings: "Ranglyste",
    releaseSchedule: "Vrystellingskedule",
    removeHistory: "Verwyder geskiedenis",
    searchHistory: "Soekgeskiedenis",
    searchSuggestions: "Soekvoorstelle",
    skipToMainContent: "Slaan oor na hoofinhoud",
    subCategories: "subkategorieë",
    switchText: "Skakel",
    system: "Stelsel",
    timeManagement: "Tydbestuur",
    topVideos: "Top-videos",
    topZoneSeries: "Top-sone-reekse",
    trackContributions: "Volg Bydraes",
    trackTopScoringVideosAcrossAll: "Volg top-telling videos oor alle 12 sones",
    trendingSearches: "Gewilde Soektogte",
    uploadAiSubtitlesAnalytics: "Oplaai, AI-onderskrifte & ontleding",
    userProfileMenu: "Gebruikersprofiel-kieslys",
    videosFound: "videos gevind",
    viewHub: "Bekyk Spil",
    viewWeeklyTopRankings: "Bekyk Weeklikse Top-ranglyste",
    viewersExp: "Kykers (EXP)",
    youHaveSignedOutOfYour: "Jy het by jou rekening afgemeld.",
    yourCollection: "Jou Versameling",
    zonesRankings: "Sones & Ranglyste",
  },
  settings: {
    current: "(Huidig)",
    msg_2faSessionsPin: "2FA, sessies, PIN",
    msg_48DigitPin: "4–8-syfer PIN",
    msg_5BandCustomEqualizerDb: "5-band Pasgemaakte Gelykmaker (dB)",
    msg_6DigitCode: "6-syfer kode",
    msg_7Days: "7 Dae",
    msg_7DayWatchActivity: "7-dag Kykaktiwiteit",
    aboutAiDubbing: "Oor AI-inspraak",
    aboutAiTranslation: "Oor AI-vertaling",
    aboutKurotube: "Oor KuroTube",
    accentColor: "Aksentkleur",
    accessibility: "Toeganklikheid",
    accessibilityPlayer: "Toeganklikheidspeler",
    accountSubProfiles: "Rekening & Subprofiele",
    accountWellbeing: "Rekening & Welstand",
    accountDataExported: "Rekeningdata uitgevoer",
    accountSecurity: "Rekeningsekuriteit",
    accountSecurityNotification: "Rekeningsekuriteit-kennisgewing",
    accountUnblocked: "Rekening gedeblokkeer",
    activeDaysVideos: "AKTIEWE DAE & VIDEOS",
    activeMode: "Aktiewe modus:",
    activityOnMyChannel: "Aktiwiteit op my kanaal",
    activityOnMyComments: "Aktiwiteit op my opmerkings",
    add: "Voeg By",
    addAShortBio: "Voeg ’n kort bio by...",
    addBlockedKeyword: "Voeg geblokkeerde sleutelwoord by...",
    addPasskey: "Voeg Wagwoordlose Sleutel By",
    addToVault: "Voeg by Kluis",
    admin: "Admin",
    advancedSettings: "Gevorderde Instellings",
    advancedSettingsHdrFps: "Gevorderde Instellings (HDR & FPS)",
    after10Seconds: "Na 10 sekondes",
    after30Seconds: "Na 30 sekondes",
    after5Seconds: "Na 5 sekondes",
    afterAddingMessagesContainingBlockedWords: "Na byvoeging sal boodskappe met geblokkeerde woorde nie meer aanvaar word nie",
    afterEnablingMessagesFromNonFollowers: "Na aktivering sal boodskappe van nie-volgers in die nie-volger-boodskapgids gevou word",
    afterEnablingOnlyReceivePrivateMessages: "Na aktivering ontvang jy slegs privaatboodskappe, danmu en opmerkings van gevolgde gebruikers, en geen @-meldings meer nie.",
    afterTurningOffTheAppHomepage: "Na afskakeling sal die APP-tuisblad nie meer numeriese herinneringe vertoon nie.",
    aiTranslation: "AI-vertaling",
    all: "Alles",
    allBlockedAccountsUnblocked: "Alle geblokkeerde rekeninge gedeblokkeer",
    allNotes: "Alle Notas",
    allOfflineDownloadsDeleted: "Alle vanlyn-aflaaie uitgevee.",
    allResolutions: "Alle Resolusies",
    allVideosAreAlreadyInThe: "Alle videos is reeds in die Kluis.",
    allowTimelineReactionsAndStickerResponses: "Laat tydlynreaksies en plakkerantwoorde op jou opmerkings toe",
    alwaysAutoPlay: "Altyd Outospeel",
    alwaysShowCaptionsWhenAvailable: "Wys altyd byskrifte wanneer beskikbaar",
    alwaysTranslatePosts: "Vertaal plasings altyd",
    alwaysZoomSoThatVideosFill: "Zoem altyd sodat videos die skerm in volskerm vul",
    animeDramaUpdateReminders: "Anime-/drama-opdateringsherinneringe",
    antiHarassmentInteraction: "Anti-teistering & Interaksie",
    appSharingPreferences: "App- & Deelvoorkeure",
    appLanguage: "App-taal",
    appLockPin: "App-slot-PIN",
    appLockPinSaved: "App-slot-PIN gestoor",
    appearanceThemeStudio: "Voorkoms- & Tema-ateljee",
    appliesToDoubleTapLeftRight: "Geld vir dubbeltik links/regs-gebare en sleutelbord-soekpyltjies (5–60 sekondes).",
    applyForCertification: "Doen Aansoek vir Sertifisering",
    asc: "Stygend",
    aspectRatio: "Aspekverhouding",
    attachDiagnosticLogSummary: "Heg diagnostiese logopsomming aan",
    attachScreenshot: "Heg Skermskoot Aan",
    attachedScreenshotPreview: "Aangehegte skermskoot-voorskou",
    audioSoundEffects: "Oudio- & Klankeffekte",
    audioDescription: "Oudiobeskrywing",
    audioMode: "Oudiomodus",
    audioQuality: "Oudiokwaliteit",
    audioOnlyBandwidthMode: "Oudio-slegs Bandwydtemodus",
    auditEntries: "Ouditinskrywings",
    autoHighQualityOnWiFi: "Outo (Hoë kwaliteit op Wi-Fi, normaal op mobiele data)",
    autoFpsWatchdogGuard: "Outo-FPS-waghondwag",
    autoFixContrast: "Herkontras Outo",
    autoFullscreenOnVideoPage: "Outo-volskerm op videobladsy",
    autoFullscreenPlaybackOnVideoPage: "Outo-volskermterugspeel op videobladsy",
    autoPlayNext: "Speel Volgende Outo",
    autoPlayOnVideoPage: "Outospeel op videobladsy",
    autoPlaySingleColumnVideosIn: "Speel enkelkolom-videos outo in dinamiese/aktiwiteitsbladsye",
    autoPlayUnderMobileData: "Outospeel onder mobiele data",
    autoPrepareInstallationPackagesOnWi: "Berei Installasiepakkette Outo op Wi-Fi Voor",
    automaticallyAdjustsSettingsToSaveMobile: "Pas instellings outomaties aan om mobiele data te bespaar",
    automaticallyOpensAMiniWindowWhen: "Open outomaties ’n mini-venster wanneer jy uit die app skakel om videos/regstreekse strome voort te speel",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Vertaal videotitels, beskrywings en plasings outomaties na jou gekose App-taal wanneer ondersteun.",
    autoplayNextVideo: "Speel volgende video outo",
    autoplaySettings: "Outospeel-instellings",
    availableStorage: "Beskikbare berging",
    availableStorageUsed: "Beskikbare berging gebruik",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar gesny en opgedateer",
    avatarRemoved: "Avatar verwyder",
    back: "Terug",
    backToHelpPolicy: "Terug na Hulp & Beleid",
    backToResolution: "Terug na resolusie",
    backToSettings: "Terug na instellings",
    backToSettings_2: "Terug na Instellings",
    backgroundPlay: "Agtergrondspeel",
    backgroundPlayback: "Agtergrondterugspeel",
    backspace: "Terugspasie",
    bedtimeModeDimUiPauseAutoplay: "Slaaptydmodus (Dim Koppelvlak & Pouseer Outospeel)",
    bedtimeScheduleSaved: "Slaaptydskedule gestoor",
    bedtimeSnoozedFor10Minutes: "Slaaptyd vir 10 minute gesnoes",
    bilingualSubtitles: "Tweetalige Onderskrifte",
    bio: "Bio",
    bioSaved: "Bio gestoor",
    blocked: "Geblokkeer",
    blocklist: "Bloklys",
    blueYellowFilter: "Blou/geel-filter",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Vervaag episode-bedervers & danmaku-storielokke outomaties.",
    breakTimeLimits: "Pouse- & tydlimiete",
    breakReminderInterval: "Pouseherinnering-interval",
    breakReminderUpdated: "Pouseherinnering opgedateer",
    buildLoyaltyPointsDuringBroadcastsTo: "Bou lojaliteitspunte tydens uitsendings om die kanaal-ondersteunerbord te klim en vlak-kentekens te wys. Deaktivering versteek jou rang en ontsluite kentekens.",
    bypassesDnd: "Omseil Moenie Steur Nie",
    cacheDownloads: "Kas & aflaaie",
    cancel: "Kanselleer",
    canvasIsUnavailable: "Doek is nie beskikbaar nie.",
    captionFileContentIsEmpty: "Byskriflêer-inhoud is leeg.",
    captionFontSize: "Byskrif-lettertipegrootte",
    capture: "Vasvang",
    castExternalPlayback: "Gooi & Eksterne Terugspeel",
    castToTvExternalDisplay: "Gooi na TV / Eksterne Skerm",
    category: "Kategorie",
    centerOfImage: "Middel van beeld",
    certificationRequestSubmittedForReview: "Sertifiseringsversoek ingedien vir hersiening.",
    changePassword: "Verander Wagwoord",
    channel: "Kanaal",
    channelSettings: "Kanaalinstellings",
    charging: "Laai",
    chartRange: "Grafiekreeks",
    chatMessages: "Kletsboodskappe",
    checkForUpdates: "Kyk vir Opdaterings",
    checkingAppLockStatus: "Kyk App-slot-status...",
    chooseDemoDubbingEmbeddedAudioTrack: "Kies Demo-inspraak (ingebedde oudiosnitsnit) of AI-inspraak (regstreeks vertaalde stem). Inspraakkeuses verander nooit onderskrifinstellings nie.",
    choosePhoto: "Kies Foto",
    clearCache: "Maak Kas Skoon",
    clearStorageSpace: "Maak Bergingspasie Skoon",
    clip: "Knipsel",
    clipboardAutoJump: "Knipbord Outosprong",
    clipsNotes: "KNIPSELS & NOTAS",
    close: "Sluit",
    closeOpenModalOrMenu: "Sluit oop modaal of kieslys",
    collapseUnfollowedUserMessages: "Vou nie-gevolgde gebruikersboodskappe toe",
    collectSteadyAccountExpBonusesWhile: "Versamel bestendige rekening-EXP-bonusse terwyl jy na aktiewe KuroTube-strome luister.",
    colorBookmarks: "Kleurboekmerke",
    colorFilters: "Kleurfilters",
    colorTheme: "Kleurtema",
    comment: "Opmerking",
    communityChaptersSkip: "Gemeenskapshoofstukke & Oorslaan",
    communityGuidelines: "Gemeenskapsriglyne",
    compact: "Kompak",
    completedKurotubeProfileNickname: "Voltooide KuroTube-profiel & bynaam",
    confirm: "Bevestig",
    confirmDateOfBirth: "Bevestig Geboortedatum",
    contactEmailOptional: "Kontak-e-pos (opsioneel)",
    contacts: "Kontakte",
    contentRecommendation: "Inhoud-aanbeveling",
    continueAudioWhenSwitchingTabsMinimizing: "Gaan voort met oudio wanneer jy tussen oortjies skakel/minimaliseer",
    continuePlayingVideoAudioWhenThe: "Gaan voort om video-oudio te speel wanneer die skerm gesluit is of die app in die agtergrond is",
    continuousCare: "Deurlopende Sorg",
    copied: "Gekopieer",
    copyLink: "Kopieer Skakel",
    copyLinkForExternalPlayer: "Kopieer Skakel vir Eksterne Speler",
    copyVideoLink: "Kopieer Video-skakel",
    cornerCompanionBuddy: "Hoek-metgesel-maatjie",
    couldNotAccessClipboard: "Kon nie knipbord bereik nie.",
    couldNotCheckUpdatesRightNow: "Kon nie nou vir opdaterings kyk nie.",
    creator: "Skepper",
    creatorAssistant: "Skepper-assistent",
    cropProfileAvatar: "Sny Profiel-avatar",
    currentPassword: "Huidige wagwoord",
    currentlyActive: "Tans Aktief",
    custom: "Pasgemaak",
    customMinutes: "pasgemaakte minute",
    customMinutes1600: "Pasgemaakte minute (1–600):",
    customSpeed: "Pasgemaakte Spoed",
    custom_2: "Pasgemaak:",
    customizePlaybackKeysAnytimeUnderSettings: "Pas terugspeelsleutels enige tyd aan onder Instellings → Terugspeel → Speler.",
    customizeQuietSoundsWindow: "Pas Stil Klanke-venster Aan",
    customizeScheduledDigestTime: "Pas Geskeduleerde Opsommingstyd Aan",
    dailyDeliveryTime: "Daaglikse Afleweringstyd",
    dailyLimit: "Daaglikse limiet",
    dailyLimitDuration: "Daaglikse limietduur",
    dailyLimitSettingsSaved: "Daaglikse limietinstellings gestoor",
    dailyWatchLimit: "Daaglikse Kyk-limiet",
    danmakuOpacity: "Danmaku-deursigtigheid",
    danmuQuickSelectFeature: "Danmu-kitskiesfunksie",
    danmuSettings: "Danmu-instellings",
    danmuToggleStatusChangesWillSync: "Danmu-skakelstatusveranderinge sal met alle videos op hierdie toestel sinkroniseer",
    dataMonitoringControl: "Datamonitering & -beheer",
    dataSavingMode: "Databesparingsmodus",
    dateOfBirth: "Geboortedatum",
    dateOfBirthUpdated: "Geboortedatum opgedateer",
    day: "Dag",
    defaultImageQuality: "Verstekbeeldkwaliteit",
    defaultKidsProfileRatingLimit: "Verstek Kinderprofiel-graderingslimiet",
    defaultPipSize: "Verstek PiP-grootte",
    defaultPlaybackSpeed: "Verstek Terugspeelspoed",
    defaultSettings: "Verstekinstellings",
    deleteAllDownloads: "Vee alle aflaaie uit",
    deleteAllDownloads_2: "Vee Alle Aflaaie Uit?",
    deleteNote: "Vee nota uit",
    desc: "Besk",
    describeWhatHappenedOrWhatYou: "Beskryf wat gebeur het of wat jy voorstel...",
    details: "Besonderhede",
    deuteranopiaGreenWeak: "Deuteranopie (Groen-swak)",
    deviceLabel: "Toestel-etiket",
    deviceNotificationSettings: "Toestelkennisgewinginstellings",
    diagnosticSnapshotCopiedToClipboard: "Diagnostiese momentopname na knipbord gekopieer.",
    digest: "Opsomming",
    digestGenerated: "Opsomming gegenereer",
    digitalWellbeing: "Digitale Welstand",
    directMessageReadReceipts: "Direkte Boodskap Leesbewyse",
    directMessageSmartFilter: "Direkte Boodskap Slim Filter",
    disable: "Deaktiveer",
    disableSoundsVibrations: "Deaktiveer klanke & vibrasies",
    disableTotp: "Deaktiveer TOTP",
    disabled: "Gedeaktiveer",
    dismiss: "Verwerp",
    dismissNotification: "Verwerp kennisgewing",
    display: "Vertoon",
    displayAccessibilityControlsInThePlayer: "Wys toeganklikheidsbeheer in die speler",
    displayArea: "Vertoonarea",
    displayQuickMediaPlaybackStatusIn: "Wys vinnige mediaterugspeelstatus in die kennisgewingbalk.",
    doNotDisturb: "Moenie Steur Nie",
    doNotRemind: "Moenie Herinner Nie",
    done: "Klaar",
    doubleClickThePipToAdjust: "Dubbeltik die PiP om sy grootte aan te pas",
    doubleTapToSeek: "Dubbeltik om te soek",
    download: "Laai Af",
    downloadHelp: "Aflaaihulp",
    downloadOverWiFiOnly: "Laai slegs oor Wi-Fi af",
    downloadQuality: "Aflaaikwaliteit",
    downloadVideosToSdCard: "Laai videos na SD-kaart af",
    dynamicRangeSdrHdr: "Dinamiese Reeks (SDR / HDR)",
    editPlayer: "Wysig Speler",
    editShortcuts: "Wysig kortpaaie",
    eligibilityChecklist: "Geskiktheids-kontrolelys",
    enableAppLockPinFirst: "Aktiveer App-slot-PIN Eers",
    enableBedtimeSchedule: "Aktiveer slaaptydskedule",
    enableBreakReminder: "Aktiveer pouseherinnering",
    enableClickableSubtitlesForFeedback: "Aktiveer klikbare onderskrifte vir terugvoer",
    enableDailyLimit: "Aktiveer daaglikse limiet",
    enableDanmu: "Aktiveer Danmu",
    enableEnhancedSecurity: "Aktiveer Verbeterde Sekuriteit",
    enableGyroscopeRotation: "Aktiveer giroskoop-rotasie",
    enableHttpsPlayback: "Aktiveer HTTPS-terugspeel",
    enableKeywordFilter: "Aktiveer sleutelwoordfilter",
    enableLiveDanmakuByDefault: "Aktiveer regstreekse Danmaku by verstek",
    enableToMoveSubtitles: "Aktiveer om onderskrifte te skuif",
    enableWebPush: "Aktiveer Web-stoot",
    enabled: "Geaktiveer",
    endOfEpisode: "Einde van episode",
    endOfEps: "Einde van Eps",
    endTime: "Eindtyd",
    endTimeHhMm: "Eindtyd (HH:MM)",
    enhancedStageWidthClarity: "Verbeterde verhoogwydte & helderheid",
    enterAppLockPin: "Voer App-slot-PIN in",
    enterParentalAppLockPin: "Voer Ouer- / App-slot-PIN in",
    enterYourAppLockPin: "Voer jou App-slot-PIN in...",
    episodes: "Episodes",
    equalizerPreset: "Gelykmaker-voorstelling",
    error: "Fout",
    everyone: "Almal",
    exportJson: "Voer JSON uit",
    exportOpml: "Voer OPML uit",
    externalAutoPip: "Eksterne Outo PiP",
    eyeProtectionMode: "Oogbeskermingsmodus",
    failedProcessingAvatarImage: "Kon nie avatarbeeld verwerk nie.",
    failedSubmittingFeedback: "Kon nie terugvoer indien nie.",
    failedToGenerateKurowrappedCard: "Kon nie KuroWrapped-kaart genereer nie.",
    failedToVerifyPin: "Kon nie PIN verifieer nie.",
    fast: "Vinnig",
    favoriteCreators: "GUNSTELING-SKEPPERS",
    feedbackCategory: "Terugvoerkategorie",
    feedbackSavedAdminsCanReviewIt: "Terugvoer gestoor! Admins kan dit in Adminpaneel hersien.",
    female: "Vroulik",
    fill: "Vul",
    filterHoldSuspiciousMessages: "Filtreer & hou verdagte boodskappe",
    filterBlockedUsers: "Filtreer geblokkeerde gebruikers",
    filterBlockedUsers_2: "Filtreer geblokkeerde gebruikers...",
    filterOpenSourceLicenses: "Filtreer oopbron-lisensies",
    filterPackages: "Filtreer pakkette...",
    findAnswersToYourQuestionsAbout: "Vind antwoorde op jou vrae oor die aflaai van videos",
    fineTuneSpeed01x80x: "Fynstel Spoed (0.1x–8.0x)",
    fit: "Pas",
    focusedMidRangeDialogueClarity: "Gefokusde middelreeks-dialooghelderheid",
    followed: "Gevolg",
    followedUsers: "Gevolgde Gebruikers",
    followingNotifications: "Volg-kennisgewings",
    fontSize: "Lettertipegrootte",
    forColorBlindness: "Vir kleurblindheid",
    forConsistentSecurityPrivateVaultShares: "Vir konsekwente sekuriteit deel Privaat Kluis jou App-slot-PIN — daar is geen aparte PIN nie. Aktiveer App-slot-PIN in Rekening- & Sekuriteitinstellings voordat jy die Kluis open.",
    frameRateFps: "Raamtempo (FPS)",
    free: "gratis",
    full: "Vol",
    fullShareTimestampQrEmbed: "Volledige Deel, Tydstempel QR & Inbed",
    gender: "Geslag",
    generateDigestNow: "Genereer Opsomming Nou",
    gotIt: "Is reg",
    grayscale: "Gryskala",
    greenRedFilter: "Groen/rooi-filter",
    half: "Half",
    helpCenterFaq: "Hulpsentrum (GVV)",
    hideGuide: "Versteek \"?\" Gids",
    hideFineTune01x80x: "Versteek Fynstel (0.1x–8.0x)",
    hidePlayerControls: "Versteek spelerbeheer",
    high: "Hoog",
    historyAutoDelete: "Geskiedenis Outo-vee",
    homepageAutoPlay: "Tuisblad Outospeel",
    horizontal: "Horisontaal",
    ignore: "Ignoreer",
    imageWatermarkSettings: "Beeldwatermerk-instellings",
    importOpml: "Voer OPML in",
    inReview: "In Hersiening",
    inAppMini: "In-app Mini",
    inAppNotificationBanner: "In-app kennisgewingbanier",
    inAppTopBannerReminders: "In-app bo-banierherinneringe",
    inPlayerShortcutCheatSheet: "In-speler Kortpad-spiekbrief",
    incognitoActive: "Incognito aktief",
    incognitoBrowsingMode: "Incognito-blaaiermodus",
    incorrectAppLockPin: "Verkeerde App-slot-PIN.",
    incorrectPinOrDoesNotMatch: "Verkeerde PIN of stem nie met App-slot ooreen nie.",
    incorrectPin: "Verkeerde PIN.",
    informationCenter: "Inligtingsentrum",
    installKurotubeApp: "Installeer KuroTube-app",
    interactionNotification: "Interaksie-kennisgewing",
    interactionNotifications: "Interaksie-kennisgewings",
    internalAutoPip: "Interne Outo PiP",
    invalidCode: "Ongeldige kode",
    invalidDate: "Ongeldige datum",
    ipLocationDisplay: "IP-liggingvertoon",
    issueDescription: "Probleembeskrywing",
    keepEnabled: "Hou Geaktiveer",
    keepLikedVideosPrivate: "Hou geliefde videos privaat",
    keepSavedPlaylistsPrivate: "Hou gestoorde speellyste privaat",
    keepSubscriptionsPrivate: "Hou intekeninge privaat",
    keyboardShortcuts: "Sleutelbordkortpaaie",
    kidsProfileWeeklyReport: "Kinderprofiel Weeklikse Verslag",
    kurotubeRealStatsNoDemoData: "KuroTube • Regte Statistiek (Geen Demo-data)",
    kurotubeCertification: "KuroTube-sertifisering",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube-sertifisering bevestig egte skeppers, oorspronklike kanale en vertroude vennote.",
    kurotubeLinkDetected: "KuroTube-skakel opgespoor",
    kurotubeLocked: "KuroTube Gesluit",
    kurotubeViewer: "KuroTube-kyker",
    language: "Taal",
    large: "Groot",
    largeSubtitles: "Groot Onderskrifte",
    last7Days: "Laaste 7 dae",
    layoutDensity: "Uitleg-digtheid",
    legalHelpAppInfo: "Regs-, Hulp- & App-inligting",
    like: "Hou van",
    likes: "Laaiks",
    listLoop: "Lyslus",
    liveChat: "Regstreekse klets",
    liveGiftStickerHighlights: "Regstreekse geskenk- & plakkerhoogtepunte",
    liveSensorActive: "Regstreekse Sensor Aktief",
    liveWatchExpBonus: "Regstreekse kyk-EXP-bonus",
    loadingYourSavedPreferences: "Laai jou gestoorde voorkeure...",
    lock: "Sluit",
    lockNow: "Sluit Nou",
    longPressToSpeedUp: "Druk lank om te versnel",
    loopPlayback: "Lus-terugspeel",
    low: "Laag",
    male: "Manlik",
    manageNotificationDeliveryForEachSubscribed: "Bestuur kennisgewingaflewering vir elke ingetekende kanaal.",
    manageSubProfilesAccount: "Bestuur Subprofiele & Rekening",
    manualBedtimeModeTurnedOff: "Handmatige Slaaptydmodus afgeskakel",
    markerColor: "Merkkleur:",
    masterSwitchForReceivingNotifications: "Hoofskakelaar vir ontvangs van kennisgewings",
    maxAvatarSizeIs5Mb: "Maks avatar-grootte is 5 MB.",
    medium: "Medium",
    mentions: "Meldings",
    messageBlocklistKeywords: "Boodskap-bloklys Sleutelwoorde",
    messageReceptionSettings: "Boodskap-ontvangsinstellings",
    min: "min",
    minDay: "min/dag",
    minutes: "minute",
    minutes_2: "Minute",
    mirrorFlip: "Spieël-omdraai",
    mobileDataUsageReminder: "Mobiele data-gebruikherinnering",
    morePlaybackSettings: "Meer terugspeelinstellings",
    motionAnimations: "Beweging & Animasies",
    motionActive: "Beweging Aktief",
    mutedPlaybackInFeedsOverWi: "Gedempte terugspeel in voere slegs oor Wi-Fi",
    never: "Nooit",
    neverMind: "Maak Nie Saak Nie",
    newBadges: "Nuwe kentekens",
    newFollowers: "Nuwe Volgers",
    newPasswordMin8Chars: "Nuwe wagwoord (min 8 karakters)",
    newVersionAvailable: "Nuwe weergawe beskikbaar",
    nickname: "Bynaam",
    nicknameMustBe224Characters: "Bynaam moet 2–24 karakters wees.",
    nicknameSaved: "Bynaam gestoor",
    no: "Nee",
    noAdditionalPlaylistsAvailable: "Geen bykomende speellyste beskikbaar nie.",
    noBlockedAccountsYet: "Nog geen geblokkeerde rekeninge nie.",
    noKidsProfileConfiguredYetCreate: "Nog geen Kinderprofiel opgestel nie. Skep ’n Kinder-subprofiel op die Profielbladsy om kindspesifieke weeklikse verslae te monitor.",
    noLoop: "Geen lus",
    noMatchingSettingsFound: "Geen ooreenstemmende instellings gevind nie.",
    noNotesOrBookmarksSavedYet: "Nog geen notas of boekmerke gestoor nie.",
    noPlaylistsInsidePrivateVaultYet: "Nog geen speellyste in Privaat Kluis nie.",
    noRealActivityYet: "Nog geen regte aktiwiteit nie",
    noValidWebvttSrtTimestampCues: "Geen geldige WebVTT/SRT-tydstempel-leidrade gevind nie (formaat: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Nog geen videos in Privaat Kluis nie.",
    nonBinary: "Nie-binêr",
    normal: "Normaal",
    normalLessDataFasterLoading: "Normaal (Minder data, vinniger laai)",
    notInterested: "Nie Geïnteresseerd Nie",
    notesMarkdown: "Notas (Markdown)",
    notesBookmarks: "Notas & Boekmerke",
    notifications: "Kennisgewings",
    notifyMeAboutActivityFromThe: "Stel my in kennis oor aktiwiteit van die kanale waarop ek ingeteken is",
    notifyMeAboutCommentsAndOther: "Stel my in kennis oor opmerkings en ander aktiwiteit op my kanaal of videos",
    notifyMeAboutRepliesLikesAnd: "Stel my in kennis oor antwoorde, laaiks en ander aktiwiteit op my opmerkings, en aktiwiteit op my plasings op ander kanale",
    notifyMeOfNewProductUpdates: "Stel my in kennis oor nuwe produkopdaterings en aankondigings",
    notifyMeOfPromotionalContentAnd: "Stel my in kennis oor promosie-inhoud en aanbiedinge, soos lede-slegs voordele",
    notifyMeOfSuggestedPostsFor: "Stel my in kennis oor voorgestelde plasings vir my kanaal",
    notifyMeOfVideosIMight: "Stel my in kennis oor videos waarvan ek dalk sal hou op grond van wat ek kyk",
    notifyMeWhenIReceiveA: "Stel my in kennis wanneer ek ’n nuwe kenteken ontvang",
    notifyMeWhenOthersMentionMy: "Stel my in kennis wanneer ander my kanaal noem",
    notifyMeWhenOthersShareRemix: "Stel my in kennis wanneer ander my inhoud op hul kanale deel, remix of daarop reageer",
    notifyMeWithRecommendedTrendsAnd: "Stel my in kennis met aanbevole neigings en maniere om te skep",
    nowPlaying: "Speel nou",
    off: "Af",
    offerAQuickPromptToOpen: "Bied ’n vinnige opdrag om KuroTube-videoskakels wat in jou knipbord opgespoor word, te open.",
    offlineStorage: "Vanlynberging",
    onAndroidThisActionLaunchesOs: "Op Android loods hierdie aksie OS App-kennisgewinginstellings direk. In ’n webblaaier, versoek toestemming hieronder of gebruik werf-instellings.",
    onVaultItemsAreHiddenFrom: "Aan: Kluis-items is versteek van Tuis, Soek, Geskiedenis, Speellyste, Onderskrif-indeks & Minispeler.",
    onceEnabledYourCommentsAndReplies: "Sodra geaktiveer, sal jou opmerkings en antwoorde in die opmerkingafdeling jou IP-ligging wys",
    oneClickAntiHarassment: "Eenklik Anti-teistering",
    ongoingSafeguarding: "Deurlopende Beskerming",
    onlyDownloadOverWiFiAnd: "Laai slegs oor Wi-Fi en onbeperkte mobiele data af",
    opacity: "Ondeursigtigheid",
    open: "Open",
    openCreatorStudio: "Open Skepperstudio",
    openKeyboardShortcuts: "Open Sleutelbordkortpaaie",
    openKidsWeeklyReportWellbeing: "Open Kinder Weeklikse Verslag & Welstand",
    openPrivateVault: "Open Privaat Kluis",
    openStudyModeBilingualAudioSubs: "Open Studiemodus (Tweetalige Oudio/Onderskrifte)",
    openSourceLicenses: "Oopbron-lisensies",
    opensAMiniWindowWhenNavigating: "Open ’n mini-venster wanneer jy na ander in-app-bladsye navigeer om videoterugspeel voort te sit",
    opmlImported: "OPML ingevoer",
    optOutOfPublicLeaderboards: "Meld af van openbare ranglyste",
    originalBalancedAudioOutput: "Oorspronklike gebalanseerde oudio-uitset",
    other: "Ander",
    otherNotifications: "Ander Kennisgewings",
    otherSettings: "Ander Instellings",
    otherSubscriptionScheduledReminders: "Ander intekening-/geskeduleerde herinneringe",
    othersReusingMyContent: "Ander hergebruik my inhoud",
    parentalControlsKidsMode: "Ouerbeheer & Kindermodus",
    parentalPinProtectionIsEnabledEnter: "Ouer-PIN-beskerming is geaktiveer. Voer jou PIN in om tydlimiete te verminder of te deaktiveer.",
    parentalPinRequirementDisabled: "Ouer-PIN-vereiste gedeaktiveer.",
    passkeyAdded: "Wagwoordlose Sleutel bygevoeg",
    passkeyUnavailable: "Wagwoordlose Sleutel nie beskikbaar nie.",
    passkeyVerificationCancelled: "Wagwoordlose Sleutel-verifikasie gekanselleer.",
    passkeys: "Wagwoordlose Sleutels",
    passwordChanged: "Wagwoord verander",
    pauseLocalWatchSearchHistoryWhile: "Pouseer plaaslike kyk- & soekgeskiedenis terwyl jy blaai",
    performanceEngineDataExportImport: "Prestasie-enjin & Data-uitvoer/invoer",
    pictureInPicture: "Beeld-in-beeld",
    pictureInPicture_2: "Beeld-in-Beeld",
    pinProtectionKidsWeeklySummaryAnd: "PIN-beskerming, Kinder weeklikse opsomming en slaaptyd-afdwinging",
    pinToDisable: "PIN om te deaktiveer",
    pinchToRotateOrZoom: "Knyp om te draai of te zoem",
    pipPlayback: "PiP-terugspeel",
    pipSubtitlesAudio: "PiP, onderskrifte, oudio",
    playPauseVideo: "Speel / Pouseer video",
    playbackFeedback: "Terugspeel-terugvoer",
    playbackSettings: "Terugspeelinstellings",
    playbackSpeed: "Terugspeelspoed",
    playerDanmaku: "Speler & Danmaku",
    playerRemappableKeyboardShortcuts: "Speler & Herkoppelbare Sleutelbordkortpaaie",
    playlistAddedToPrivateVault: "Speellyst by Privaat Kluis gevoeg.",
    playlistRemovedFromVault: "Speellyst uit Kluis verwyder.",
    playlists: "Speellyste",
    pleaseEnterADetailedMessageMin: "Voer asseblief ’n gedetailleerde boodskap in (min 8 karakters).",
    pleaseEnterASubjectMin3: "Voer asseblief ’n onderwerp in (min 3 karakters).",
    pleaseModifyNotificationSettingsForKurotube: "Wysig asseblief kennisgewinginstellings vir KuroTube in jou toestel se Instellings - Kennisgewings",
    pleaseSelectAJpegPngOr: "Kies asseblief ’n JPEG-, PNG- of WebP-beeld.",
    postSuggestions: "Plasingvoorstelle",
    postsWillBeTranslatedIntoYour: "Plasings sal in jou gekose taal vertaal word wanneer moontlik.",
    preCacheAppUpdatesAndOffline: "Voor-kas app-opdaterings en vanlyn-werkerbundels slegs op ongemete Wi-Fi.",
    predictiveFeedPrefetch: "Voorspellende Voer-voorafhaal",
    preferAudioDescriptionTrack: "Verkies Oudiobeskrywing-snitsnit",
    preferSdhCaptionsDeafHardOf: "Verkies SDH-byskrifte (Doof/Swaarhorend)",
    pressAnytimeInTheVideoPlayer: "Druk \"?\" enige tyd in die videospeler om alle kortpaaie te open. Klik op enige ry hieronder en druk ’n nuwe sleutel om te herkoppel (konflikte ruil outomaties).",
    pressKey: "Druk sleutel...",
    privacyVault: "Privaatheid & Kluis",
    privacyPolicy: "Privaatheidsbeleid",
    privateMessageNotifications: "Privaatboodskap-kennisgewings",
    privateVault: "Privaat Kluis",
    privateVaultIsTiedToYour: "Privaat Kluis is aan jou rekening gekoppel en beskerm deur jou App-slot-PIN.",
    privateVaultLocked: "Privaat Kluis gesluit.",
    productUpdates: "Produk-opdaterings",
    profileAvatar: "Profiel-avatar",
    profileLinkCopied: "Profielskakel gekopieer",
    profilePhoto: "Profielfoto",
    profileQrCode: "Profiel-QR-kode",
    promotionalContentAndOfferings: "Promosie-inhoud en aanbiedinge",
    promotions: "Promosies",
    promptRemotePlaybackDevice: "Vra Afstandterugspeel-toestel",
    protanopiaRedWeak: "Protanopie (Rooi-swak)",
    protectAndHideYourSelectedVideos: "Beskerm en versteek jou gekose videos en speellyste",
    qrCodeProfile: "QR-kode Profiel",
    queueFlaggedOrSpammyLiveChat: "Plaas gemerkte of strooipos-regstreekse kletsboodskappe in tou vir gasheergoedkeuring voordat hulle op stroom verskyn",
    quickHideFromAllFeeds: "Vinnig Versteek van Alle Voere",
    quietHoursOn: "Stil Ure: AAN",
    reactionManagement: "Reaksiebestuur",
    ready: "Gereed",
    realTimeActivityPulse1sInterval: "Intydse Aktiwiteitspuls (1s-interval)",
    realTimeDeviceScreenSensors: "Intydse Toestel- & Skermsensors",
    receiveNotifications: "Ontvang Kennisgewings",
    receiveNotificationsForNewFollowers: "Ontvang kennisgewings vir nuwe volgers?",
    recommendPotentiallyInterestingContent: "Beveel potensieel interessante inhoud aan",
    recommendationsForYou: "Aanbevelings vir jou",
    recommendedDownloads: "Aanbevole aflaaie",
    recommendedVideos: "Aanbevole videos",
    recommendedWaysToCreate: "Aanbevole maniere om te skep",
    redGreenFilter: "Rooi/groen-filter",
    reduceDownloadQuality: "Verminder aflaaikwaliteit",
    reduceSmartDownloadsQuality: "Verminder Slim-aflaaikwaliteit",
    reduceVideoQuality: "Verminder videokwaliteit",
    refresh: "Verfris",
    regenerateRecoveryCodes: "Hergenereer Herstelkodes",
    remappablePlayerShortcuts: "Herkoppelbare Speler-kortpaaie",
    rememberDanmuToggleStatus: "Onthou danmu-skakelstatus",
    rememberPrefsForChannel: "Onthou Voorkeure vir Kanaal",
    remindMeToTakeABreak: "Herinner my om ’n pouse te neem",
    remindMeWhenItSTime: "Herinner my wanneer dit tyd is om te slaap",
    reminders: "Herinneringe",
    remindersBedtimeMode: "Herinneringe & Slaaptydmodus",
    remove: "Verwyder",
    replies: "Antwoorde & @",
    report: "Rapporteer",
    reportCommunityAudioTrack: "Rapporteer gemeenskap-oudiosnitsnit",
    reportCommunitySubtitleTrack: "Rapporteer gemeenskap-onderskrifsnitsnit",
    reportThisCommunitySubtitle: "Rapporteer hierdie gemeenskap-onderskrif",
    reportThisCommunityTrack: "Rapporteer hierdie gemeenskap-snitsnit",
    requestBrowserNotificationPermission: "Versoek Blaaier-kennisgewingtoestemming",
    requireAppPinForTimeContent: "Vereis App-PIN vir tyd-/inhoud-oorheersings",
    reset: "Herstel",
    resolution: "Resolusie",
    restoreDefaultKeywords: "Herstel Verstek-sleutelwoorde",
    revoke: "Herroep",
    revokeOthers: "Herroep Ander",
    rightBottomOfImage: "Regs onderkant van beeld",
    role: "Rol",
    sample: "Voorbeeld",
    save: "Stoor",
    saveQr: "Stoor QR",
    saved: "Gestoor",
    saving: "Stoor...",
    schedule: "Skedule",
    scheduledDigest: "Geskeduleerde opsomming",
    screen: "Skerm",
    screenshotAttached: "Skermskoot aangeheg",
    screenshotMustBe5MbOr: "Skermskoot moet 5 MB of kleiner wees.",
    screenshotQuickSharing: "Skermskoot Vinnig Deel",
    scrollSpeed: "Rolspoed",
    sdCard: "SD-kaart",
    sdCardStorageUsed: "SD-kaartberging gebruik",
    sdhTracksShouldIncludeSoundEffect: "SDH-snitsnitte moet klankeffek-etikette [soos hierdie] of sprekername (NAAM:) insluit.",
    searchContentUpdateReminder: "Soek inhoud-opdateringsherinnering",
    searchSettings: "Soek instellings",
    searchSettings_2: "Soek instellings...",
    seconds: "sekondes",
    secret: "Geheim",
    securityAlertsWarnYouAboutUnrecognized: "Sekuriteitswaarskuwings waarsku jou oor onherkende aanmeldings, wagwoordveranderings en 2FA-veranderings selfs wanneer Moenie Steur Nie aktief is. Is jy seker?",
    securityCenter: "Sekuriteitsentrum",
    seeOriginal: "Sien Oorspronklik",
    seekDuration: "Soekduur",
    selectFilter: "Kies filter",
    selectQualityForEveryVideo: "Kies kwaliteit vir elke video",
    selfServiceTools: "Selfdiens-instrumente",
    sendDanmu: "Stuur danmu",
    sending: "Stuur...",
    sensorsWatch: "Sensors & Kyk",
    sent: "Gestuur",
    series: "Reeks",
    seriesUpdateReminders: "Reeks-opdateringsherinneringe",
    serviceNotifications: "Dienskennisgewings",
    session: "Sessie",
    set: "Stel",
    setAppLockPinInSettings: "Stel App-slot-PIN in Instellings",
    setHowLongYouCanScroll: "Stel hoe lank jy elke dag deur die Shorts-video-voer kan rol",
    setPin: "Stel PIN",
    setUpTotp2fa: "Stel TOTP 2FA Op",
    settings: "Instellings",
    settingsCategories: "Instellingskategorieë",
    settingsCategoryNotFound: "Instellingskategorie Nie Gevind Nie",
    sfxMasterVolume: "SFX-hoofvolume",
    share: "Deel",
    shortBookmarkDescriptionOptional: "Kort boekmerkbskrywing (opsioneel)...",
    shortSummaryOfYourFeedback: "Kort opsomming van jou terugvoer",
    shortTermProtection: "Korttermynbeskerming",
    shortsFeedLimit: "Shorts-voerlimiet",
    showAQuickShareBarAfter: "Wys ’n vinnige deelbalk na vasvang van ’n in-speler videoraam.",
    showHighlightedChatNoticesWhenViewers: "Wys uitgeligte kletskennisgewings wanneer kykers KuroCoin-geskenk- of geanimeerde plakker-mylpale bereik.",
    showSignLanguagePipOverlayWhen: "Wys Gebaretaal-PiP-oorleg wanneer beskikbaar",
    signIn: "Meld Aan",
    signInRequired: "Aanmelding Vereis",
    signInToAccount: "Meld Aan by Rekening",
    signInToCustomizePerChannel: "Meld aan om kennisgewingwaarskuwings per kanaal aan te pas.",
    signInToImportSubscriptionsOr: "Meld aan om intekeninge of speellyste in te voer.",
    signInToManage2faPasskeys: "Meld aan om 2FA, wagwoordlose sleutels en aktiewe toestelsessies te bestuur.",
    signInToManageLinkedIdentities: "Meld aan om gekoppelde identiteite en subprofiele te bestuur.",
    signInToOpenPrivateVault: "Meld aan om Privaat Kluis te open.",
    signLanguage: "Gebaretaal",
    signOut: "Meld Af",
    signOutAccount: "Meld rekening af",
    signedInKurotubeAccountInGood: "Aangemelde KuroTube-rekening in goeie stand",
    singleEpisode: "Enkele Episode",
    singleColumnVideoAutoplay: "Enkelkolom-video Outospeel",
    singleTapDanmuToLikeOr: "Enkeltik danmu om te hou van of te rapporteer",
    sleepReminder: "Slaapherinnering",
    sleepTimer: "Slaaptydhouer",
    sleepTimerEndedPlaybackPaused: "Slaaptydhouer geëindig — terugspeel gepouseer.",
    slow: "Stadig",
    small: "Klein",
    smartDigestQuietHoursWebPush: "Slim Opsomming, Stil Ure & Web-stoot",
    snooze10m: "Snoes 10m",
    social: "Sosiaal",
    someFeaturesMayNotDisplayOn: "Sommige funksies mag nie op skerm vertoon nie weens verskillende video-eienskappe",
    source: "Bron",
    speed: "Spoed",
    spoilerGuard: "Bederf-wag",
    startPlaybackWhenEnteringVideoDetails: "Begin terugspeel wanneer jy video-besonderhede betree",
    startTime: "Begintyd",
    startTimeHhMm: "Begintyd (HH:MM)",
    stretch: "Rek",
    subject: "Onderwerp",
    submit: "Dien In",
    submitEncounteredPlaybackIssuesWeLl: "Dien terugspeelprobleme in wat jy teëkom, ons sal dit ASAP regmaak, miaau~",
    subscriptionReservationNotifications: "Intekening-/besprekingskennisgewings",
    subscriptions: "Intekeninge",
    subscriptionsExportedAsOpml: "Intekeninge as OPML uitgevoer",
    subtitleAiDubbing: "Onderskrif & AI-inspraak",
    subtitleFeedbackMode: "Onderskrif-terugvoermodus",
    subtitleRepositioning: "Onderskrif-herposisionering",
    subtitleSettings: "Onderskrifinstellings",
    subtitles: "Onderskrifte",
    subtitlesSdhAccessibilityTracks: "Onderskrifte, SDH & Toeganklikheid-snitsnitte",
    suggestVideosIMightLikeTo: "Stel videos voor waarvan ek dalk op TV sal hou.",
    supporterRanksLevelBadges: "Ondersteuner-rang & vlak-kentekens",
    surfaceColor: "Oppervlakkleur",
    switchBetweenHalfFullScreenPlayer: "Skakel tussen half-/volskerm-speler via giroskoop",
    switchProfileVerifyIdentityOrManage: "Skakel profiel, verifieer identiteit, of bestuur rekeningstatus",
    takoMascotAnimations: "Tako-maskot-animasies",
    tapDanmuToLikeCopyEtc: "Tik danmu om te hou van, te kopieer, ens.",
    tapHereToManageNotificationSettings: "Tik hier om kennisgewinginstellings vir elke ingetekende kanaal te bestuur",
    tappingHomeButtonWhileWatchingContinues: "Tik op Tuis-knoppie terwyl jy kyk, gaan voort met terugspeel in ’n miniatuurspeler bo-op ander apps",
    termsOfService: "Diensvoorwaardes",
    textSizeScaling: "Teksgrootte-skalering",
    thatNicknameIsAlreadyTaken: "Daardie bynaam is reeds geneem.",
    themeStudioAa451: "Tema-ateljee (AA 4.5:1 Kontraswag)",
    timer: "Tydhouer",
    today: "Vandag",
    todaySScreenWatchTime24: "Vandag se Skerm- & Kyktyd (24 Uur)",
    toggleCaptions: "Skakel Byskrifte",
    toggleDanmaku: "Skakel Danmaku",
    toggleDanmu: "Skakel Danmu",
    toggleFullscreen: "Skakel Volskerm",
    toggleMute: "Skakel Demp",
    toggleTheaterMode: "Skakel Teatermodus",
    top: "Bo",
    topSafeZones: "Top veilige sones",
    topZones: "TOP-SONES",
    totalWatchTimeReal: "TOTALE KYKTYD (REG)",
    totpCodeToDisable: "TOTP-kode om te deaktiveer",
    totpDisabled: "TOTP gedeaktiveer.",
    totpEnabled: "TOTP geaktiveer!",
    touchTargetSize: "Raakteiken-grootte",
    translationSubtitles: "Vertaling & Onderskrifte",
    triggersKuroMascotBreakSuggestionsDuring: "Aktiveer Kuro-maskot-pousevoorstelle tydens deurlopende kyk",
    tritanopiaBlueWeak: "Tritanopie (Blou-swak)",
    turnOff: "Skakel Af",
    turnOffAccountSecurityNotification: "Skakel Rekeningsekuriteit-kennisgewing Af?",
    turnOffBedtimeModeNow: "Skakel Slaaptydmodus Nou Af",
    twoFingerDoubleTapToToggle: "Twee-vinger dubbeltik om danmu te skakel",
    uiSoundEffectsKawaiiSfx: "Koppelvlak-klankeffekte (Kawaii SFX)",
    uidCopied: "UID gekopieer",
    ultraHd: "Ultra HD",
    unblock: "Deblokkeer",
    unblockAll: "Deblokkeer Alles",
    unfollowedUserMessageAlerts: "Nie-gevolgde Gebruiker-boodskapwaarskuwings",
    unlockWithPasskey: "Ontsluit met Wagwoordlose Sleutel",
    unset: "Nie gestel nie",
    untitledPlaylist: "Naamlose Speellyst",
    updatePassword: "Dateer Wagwoord Op",
    updateReadyReloadToApply: "Opdatering gereed — herlaai om toe te pas!",
    updateRemindersForFollowedCreators: "Opdateringsherinneringe vir gevolgde skeppers",
    updates: "Opdaterings",
    uploadAJpegPngOrWebp: "Laai ’n JPEG-, PNG- of WebP-foto op (maks 5 MB). Jy kan dit voor stoor sny.",
    uploadOverWiFiOnly: "Laai slegs oor Wi-Fi op",
    uploadServiceNotification: "Oplaai-dienskennisgewing",
    useJpegPngOrWebpScreenshot: "Gebruik JPEG-, PNG- of WebP-skermskoot.",
    useSdCard: "Gebruik SD-kaart",
    used: "gebruik",
    usedForAgeRestrictedContentVerification: "Gebruik vir ouderdomsbeperkte inhoudverifikasie.",
    valueAddedServiceNotifications: "Waarde-toegevoegde-dienskennisgewings",
    vaultQuickHideEnabled: "Kluis Vinnig-versteek geaktiveer",
    vaultWillAutomaticallyRelockWhenYou: "Kluis sal outomaties hersluit wanneer jy hierdie bladsy verlaat of van apps skakel.",
    verificationUnderReview: "Verifikasie Onder Hersiening",
    verified: "Geverifieer",
    verifiedCreatorAccount: "Geverifieerde Skepper-rekening",
    verify: "Verifieer",
    verifyParentalAppLockPin: "Verifieer Ouer- / App-slot-PIN",
    verifying: "Verifieer...",
    vertical: "Vertikaal",
    videoAddedToPrivateVault: "Video by Privaat Kluis gevoeg.",
    videoNotes: "Video-notas",
    videoQualityOnMobileNetworks: "Videokwaliteit op mobiele netwerke",
    videoQualityOnWiFi: "Videokwaliteit op Wi-Fi",
    videoRemovedFromVault: "Video uit Kluis verwyder.",
    videoShareCode: "Video-deelkode",
    videoSourceDisplaySupportCheck: "Video-bron- & Vertoon-ondersteuningskontrole",
    videos: "videos",
    videos_2: "Videos",
    volumeNormalization: "Volume-normalisering",
    warmLowFrequencyPunch: "Warm lae-frekwensie krag",
    watch: "Kyk",
    watchLater: "Kyk Later",
    watchOnTv: "Kyk op TV",
    watchOnTvAlerts: "Kyk op TV-waarskuwings",
    watchTimeStatistics: "Kyktydstatistiek",
    watched: "Gekyk",
    watchedThisWeek: "Hierdie week gekyk",
    watchedToday: "Vandag gekyk",
    watermarkLivePreview: "Watermerk Regstreekse Voorskou",
    week: "Week",
    weeklyTotal: "Weeklikse totaal",
    whenAutoplayIsEnabledASuggested: "Wanneer outospeel geaktiveer is, sal ’n voorgestelde video outomaties volgende speel.",
    whenEnabledNoPushNotificationsWill: "Wanneer geaktiveer, sal geen stootkennisgewings tydens Moenie Steur Nie-ure ontvang word nie",
    whenEnabledSuspectedHarassmentAndInappropriate: "Wanneer geaktiveer, sal verdagte teistering en onvanpaste gesprekke outomaties geblokkeer word",
    whenEnabledWatermarksWillBeAdded: "Wanneer geaktiveer, sal watermerke by beelde in dinamiek en opmerkings gevoeg word",
    whenEnabledYouWillReceivePush: "Wanneer geaktiveer, sal jy stootkennisgewings ontvang terwyl jy die app gebruik",
    whetherToReceiveNotificationsForLikes: "Of jy kennisgewings vir laaiks en soortgelyke aksies wil ontvang",
    whoCanPostComments: "Wie kan opmerkings plaas",
    whoCanPostDanmu: "Wie kan danmu plaas",
    whoCanSendPrivateMessages: "Wie kan privaatboodskappe stuur",
    wiFiOnly: "Slegs Wi-Fi",
    writeAShortBioOrAnime: "Skryf ’n kort bio of anime-aanhaling...",
    yes: "Ja",
    youAppearOfflineChangesAreSaved: "Jy lyk vanlyn. Veranderinge word plaaslik gestoor en in tou geplaas vir sinkronisering wanneer jy weer koppel.",
    youAreOnTheLatestVersion: "Jy is op die nuutste weergawe (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Jy het nog op geen kanale ingeteken nie.",
    youWillReceiveNotificationsForComments: "Jy sal kennisgewings vir opmerkings, danmu (koeëlopmerking) ens. van hierdie mense ontvang",
    yourChannel: "Jou kanaal",
    yourScheduledDailyDigestIsReady: "Jou geskeduleerde daaglikse opsomming is gereed in Kennisgewings.",
    zoom: "Zoem",
    zoomToFillScreen: "Zoem om skerm te vul",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Aksie bevestig!",
    audioEchoWarning: "Oudio-eggo-waarskuwing",
    closeContributionModal: "Sluit bydrae-modaal",
    closeFeedDialog: "Sluit voer-dialoog",
    closeModal: "Sluit modaal",
    closeOpmlImportModal: "Sluit OPML-invoermodaal",
    closeShareDialog: "Sluit deel-dialoog",
    confirmKurotubeAction: "Bevestig KuroTube-aksie",
    deleteDocument: "Vee dokument uit",
    deleteEmail: "Vee e-pos uit",
    deleteVocabulary: "Vee woordeskat uit",
    deviceStorageQuotaIsFullDelete: "Toestelbergingkwota is vol. Vee plaaslike videos of ou aflaaie uit en probeer weer.",
    dialog: "Dialoog",
    documentDeleted: "Dokument uitgevee",
    emailDeleted: "E-pos uitgevee",
    externalLinkWarning: "Eksterne Skakel-waarskuwing",
    failedToRemoveVideo: "Kon nie video verwyder nie.",
    highlightVoteRemoved: "Hoogtepunt-stem verwyder.",
    noteDeleted: "Nota uitgevee",
    openDemoModal: "Open Demo-modaal",
    overlaysModalDrawerToastSystem: "Oorlegte, Modaal, Laai- & Broodjie-stelsel:",
    passkeyRegistrationWasCancelledOrFailed: "Wagwoordlose Sleutel-registrasie is gekanselleer of het misluk.",
    removeFromPlaylist: "Verwyder uit speellyst",
    removedFromSaved: "Uit gestoor verwyder",
    signInToCancelATime: "Meld aan om ’n tydkapsule te kanselleer.",
    signInToDeleteClips: "Meld aan om knipsels uit te vee.",
    signInToDeleteComments: "Meld aan om opmerkings uit te vee.",
    signInToRemoveYourVote: "Meld aan om jou stem te verwyder.",
    takoAlwaysMakesSureDialogsLook: "Tako maak altyd seker dialoë lyk netjies op mobiele en tablet-toestelle!",
    takoNoticedAnUnexpectedIssueLoading: "Tako het ’n onverwagte probleem opgemerk terwyl hierdie aansig gelaai is. Gebruik die aksies hieronder om te herstel.",
    thisIsAKurotubeModalDialog: "Hierdie is ’n KuroTube-modaaldialoog met gladde 60FPS-veeranimasie, rolsltuiting en konsekwente knoppie-uitleg.",
    videoRemovedFromPlaylist: "Video uit speellyst verwyder.",
    vocabularyDeleted: "Woordeskat uitgevee.",
    warningQualityLoweredDueToNetwork: "Waarskuwing: Kwaliteit verlaag weens netwerk!",
    youDoNotHavePermissionTo: "Jy het nie toestemming om hierdie tydkapsule te kanselleer nie.",
    youDoNotHavePermissionTo_2: "Jy het nie toestemming om hierdie opmerking uit te vee nie.",
  },
  notifications: {
    simulate: "+ Simuleer",
    allNotificationsCleared: "Alle kennisgewings skoongemaak",
    allNotificationsMarkedAsRead: "Alle kennisgewings as gelees gemerk",
    allWatchActivityAndCreatorUpdates: "Alle kykaktiwiteit en skepperopdaterings sal hier verskyn.",
    browserNotificationPermissionIsDeniedEnable: "Blaaier-kennisgewingtoestemming is geweier. Aktiveer dit in jou blaaier-werfinstellings.",
    building: "Bou...",
    bundleIntoDigest: "Bundel in Opsomming",
    clearAll: "Maak Alles Skoon",
    clearNotifications: "Maak kennisgewings skoon",
    clearSearch: "Maak Soektog Skoon",
    digestIsCurrentlyPausedOrSnoozed: "Opsomming is tans gepouseer of gesnoes.",
    digestSnoozedFor2Hours: "Opsomming vir 2 uur gesnoes.",
    hideThisNotification: "Versteek hierdie kennisgewing",
    items: "items",
    justNow: "Netnou",
    loadingMoreNotifications: "Laai meer kennisgewings...",
    localNotificationPermissionIsAvailableBut: "Plaaslike kennisgewingtoestemming is beskikbaar, maar VAPID / FCM-agtergrond-stoot is nie in hierdie plaaslike looptyd opgestel nie — afstand-agtergrond-stoot wanneer gesluit vereis bediener-ontplooiing.",
    markAllAsRead: "Merk alles as gelees",
    markAsUnread: "Merk as ongelees",
    moveToDigest: "Skuif na Opsomming",
    muteChannel: "Demp Kanaal",
    newText: "nuut",
    newEpisodes: "nuwe episodes",
    newNotificationReceived: "Nuwe kennisgewing ontvang!",
    newVideos: "nuwe videos",
    noMatchingResults: "Geen ooreenstemmende resultate",
    noUnreadNotifications: "Geen ongeleesde kennisgewings",
    notificationHidden: "Kennisgewing versteek",
    notificationOptions: "Kennisgewing-opsies",
    notificationRemoved: "Kennisgewing verwyder",
    notificationSettings: "Kennisgewinginstellings",
    notificationsCleared: "Kennisgewings skoongemaak",
    openFull: "Open Vol →",
    optionsMenu: "Opsie-kieslys",
    priority: "Prioriteit",
    priority_2: "Prioriteit: ",
    quietHoursActive: "Stil Ure Aktief",
    quietHoursFormatMustBeHh: "Stil ure-formaat moet HH:mm wees (00:00 - 23:59).",
    readAll: "Lees Alles",
    removeChannelPriority: "Verwyder Kanaalprioriteit",
    removePriority: "Verwyder Prioriteit",
    searchNotifications: "Soek Kennisgewings",
    searchNotifications_2: "Soek kennisgewings...",
    signInToSaveChannelRules: "Meld aan om kanaalreëls te stoor.",
    signInToYourAccountTo: "Meld aan by jou rekening om kennisgewingvoorkeure te stoor.",
    simulateIncomingNotification: "Simuleer inkomende kennisgewing",
    smartDigest: "Slim Opsomming",
    snooze2h: "Snoes 2u",
    tapToCollapse: "Tik om toe te vou",
    thisBrowserAndroidWebviewDoesNot: "Hierdie blaaier / Android WebView ondersteun nie die Web-kennisgewing-API nie. Waarskuwings sal steeds na jou in-app-kennisgewings gestuur word.",
    unread: "Ongelees",
    viewAllNotifications: "Bekyk Alle Kennisgewings",
    watchNow: "Kyk Nou",
    webPushIsReadyToReceive: "Web-stoot is gereed om kennisgewings te ontvang wanneer toegelaat.",
  },
  states: {
    aBExperimentNotFound: "A/B-eksperiment nie gevind nie.",
    aBVariantNotFound: "A/B-variant nie gevind nie.",
    clipNotFoundOrHiddenBy: "Knipsel nie gevind nie of deur moderering versteek.",
    commentOrPhotoCannotBeEmpty: "Opmerking of foto kan nie leeg wees nie.",
    componentFailedToLoad: "Komponent kon nie laai nie",
    danmakuTextCannotBeEmpty: "Danmaku-teks kan nie leeg wees nie.",
    deviceIsStillOfflineCheckWi: "Toestel is steeds vanlyn. Kyk Wi-Fi of vliegtuigmodus.",
    duetRecordingFileIsEmptyOr: "Duet-opnamelêer is leeg of is nog nie opgeneem nie.",
    emptyFile0BytesPleaseChoose: "Leë lêer (0 grepe). Kies asseblief ’n geldige videolêer.",
    failedToChangeRole: "Kon nie rol verander nie",
    failedToCopyJson: "Kon nie JSON kopieer nie",
    failedToDownloadFeed: "Kon nie voer aflaai nie.",
    failedToExportData: "Kon nie data uitvoer nie: ",
    failedToJoinVoiceChat: "Kon nie by stemklets aansluit nie.",
    failedToLoadBundledDemoVideo: "Kon nie gebundelde demo-videobate laai nie",
    failedToLoadImageForCompression: "Kon nie beeld vir kompressie laai nie",
    failedToLoadVideoSegment: "Kon nie videosegment laai nie!",
    failedToLoadXmlFeed: "Kon nie XML-voer laai nie.",
    failedToOpenMicrophone: "Kon nie mikrofoon open nie.",
    failedToPublishReactionDuet: "Kon nie Reaksie-duet publiseer nie.",
    failedToReadOpmlFile: "Kon nie OPML-lêer lees nie.",
    failedToRecordCardReview: "Kon nie kaart-hersiening opneem nie.",
    failedToRunOpmlImport: "Kon nie OPML-invoer uitvoer nie.",
    failedToSubmitContribution: "Kon nie bydrae indien nie.",
    failedToSubmitHighlightVote: "Kon nie hoogtepunt-stem indien nie.",
    failedToSubmitReportPleaseSign: "Kon nie verslag indien nie. Meld eers aan.",
    failedToSubmitSuggestion: "Kon nie voorstel indien nie.",
    failedToUpdatePlaylist: "Kon nie speellyst opdateer nie",
    failedToVote: "Kon nie stem nie.",
    inboxEmpty: "Inboks Leeg",
    inputWithError: "Invoer met Fout",
    interactiveEventNotFoundForThis: "Interaktiewe gebeurtenis nie vir hierdie video gevind nie.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube is gebou met 60FPS-prestasie, Foutgrens-isolasie, meertalige ondersteuning en responsiewe uitlegte oor fone, tablette, rekenaars en ultrawye skerms.",
    loadingOembed: "Laai oEmbed...",
    loadingPlaylists: "Laai speellyste...",
    loadingTopicPosts: "Laai onderwerpplasings...",
    loadingXmlFeed: "Laai XML-voer...",
    loadingYourStudyDeck: "Laai jou studiedek...",
    loading: "Laai...",
    noCommunityMarkerSuggestionsForThis: "Nog geen gemeenskapsmerkervoorstelle vir hierdie video nie.",
    noMomentClipsForThisEpisode: "Nog geen oomblik-knipsels vir hierdie episode nie",
    noNotesOrBookmarksYet: "Nog geen notas of boekmerke nie",
    noPasskeysRegisteredOnThisAccount: "Nog geen Wagwoordlose Sleutels op hierdie rekening geregistreer nie.",
    noPublicItemsAvailableForThis: "Nog geen openbare items vir hierdie voer beskikbaar nie.",
    noSavedPlaylistsYetCreateYour: "Nog geen gestoorde speellyste nie. Skep jou eerste speellyst hieronder.",
    noSavedVocabularyYet: "Nog Geen Gestoorde Woordeskat Nie",
    noVideosFromFollowedChannelsYet: "Nog Geen Videos van Gevolgde Kanale Nie",
    noVideosInDatabaseYet: "Nog Geen Videos in Databasis Nie",
    noteContentOrBookmarkLabelCannot: "Nota-inhoud of boekmerk-etiket kan nie leeg wees nie.",
    offlineModeNoInternetConnectionShowing: "Vanlynmodus — Geen internetverbinding nie. Wys gestoorde plaaslike data.",
    originalSourceVideoNotFound: "Oorspronklike bronvideo nie gevind nie.",
    playlistNameCannotBeEmpty: "Speellystnaam kan nie leeg wees nie.",
    playlistNotFound: "Speellyst nie gevind nie.",
    schemaValidationFailed: "Skema-validering het misluk",
    sourceVideoNotFound: "Bronvideo nie gevind nie.",
    studyCardNotFound: "Studiekaart nie gevind nie.",
    suggestionNotFound: "Voorstel nie gevind nie.",
    thisPlaylistHasNoVideosYet: "Hierdie speellyst het nog geen videos nie.",
    timeCapsuleCommentCannotBeEmpty: "Tydkapsule-opmerking kan nie leeg wees nie.",
    timeCapsuleNotFound: "Tydkapsule nie gevind nie.",
    uploadingContribution: "Laai bydrae op...",
    useVideoOptionsToDownloadOffline: "Gebruik video-opsies om vanlyn af te laai.",
    userSessionNotFound: "Gebruikersessie nie gevind nie.",
    vocabularyEntryNotFound: "Woordeskat-inskrywing nie gevind nie.",
    wordOrPhraseCannotBeEmpty: "Woord of frase kan nie leeg wees nie.",
  },
  player: {
    follow: "+ Volg",
    msg_1DayAgo: "1 dag gelede",
    about: "Oor",
    active: "aktief",
    adaptsToVideoSourceResolutionScreen: "Pas aan by videobronresolusie & skerm",
    advanceLyrics025Seconds: "Skuif lirieke 0.25 sekondes vorentoe",
    audioDubbingTrack: "Oudio-inspraak-snitsnit",
    audioModeActive: "Oudiomodus Aktief",
    audioTrackChanged: "Oudiosnitsnit verander.",
    authenticationRequired: "Verifikasie vereis.",
    backToHome: "Terug Huis Toe",
    backToMenu: "Terug na kieslys",
    backgroundPlay: "Agtergrondspeel",
    backgroundPlayDisabled: "Agtergrondspeel gedeaktiveer",
    backgroundPlayEnabled: "Agtergrondspeel geaktiveer",
    beTheFirstToComment: "Wees die eerste om opmerking te lewer!",
    beTheFirstToSuggest: "Wees die eerste om voor te stel",
    bedtimeModeActiveAutoplayPaused: "Slaaptydmodus aktief — outospeel gepouseer.",
    best560SecondHighlightMomentsStraight: "Beste 5–60 sekonde hoogtepunt-oomblikke direk uit die inheemse speler",
    bookmarkSaved: "Boekmerk gestoor!",
    brightness: "Helderheid",
    browserWirelessDisplayPickerAvailable: "Blaaier draadlose vertoonkieser beskikbaar.",
    bufferingVideo: "Buffer video",
    by: "deur",
    canvasStreamIsNotSupportedOn: "Doekstroom word nie op hierdie toestel ondersteun nie.",
    captionFileIsInvalidAndCould: "Byskriflêer is ongeldig en kon nie volledig ontleed word nie.",
    cardTitleEGCharacterName: "Kaarttitel (bv. Karakter-naam, OST-titel...)",
    castTargetPromptCompleted: "Gooi-teiken-opdrag voltooi.",
    cellularNetworkDetectedChoosePlaybackQuality: "Sellulêre netwerk opgespoor — kies terugspeelkwaliteit.",
    character: "Karakter",
    checkingAudioDubbingTracks: "Kyk oudio-inspraak-snitsnitte...",
    clearScreen: "Maak Skerm Skoon",
    clearSearch: "Maak soektog skoon",
    clearXRaySearch: "Maak X-Ray-soektog skoon",
    clipContainsSpoilers: "Knipsel Bevat Bedervers",
    clipDeleted: "Knipsel uitgevee.",
    clipLinkCopiedToClipboard: "Knipselskakel na knipbord gekopieer!",
    clip: "Knipsel:",
    clippedBy: "Geknip deur",
    closeCard: "Sluit kaart",
    closeComments: "Sluit opmerkings",
    closeDescription: "Sluit beskrywing",
    closeDetails: "Sluit besonderhede",
    closeEndScreen: "Sluit Eindskerm",
    closeFeedback: "Sluit terugvoer",
    closeLyricsPanel: "Sluit liriekpaneel",
    closeMenu: "Sluit kieslys",
    closeMiniplayer: "Sluit minispeler",
    closeSignLanguageWindow: "Sluit gebaretaal-venster",
    closeXRay: "Sluit X-Ray",
    commentDeleted: "Opmerking uitgevee",
    commentPosted: "Opmerking geplaas!",
    commentReported: "Opmerking gerapporteer",
    communityClips: "Gemeenskapsknipsels",
    communityTrackContributors: "Gemeenskap-snitsnit-by draers",
    containsSpoiler: "Bevat Bederf",
    containsSpoilers: "Bevat Bedervers",
    contributionsHub: "Bydrae-spil →",
    copyFailed: "Kopieer het misluk",
    createShortNow: "Skep Short Nou",
    creatorAuthenticationRequired: "Skepper-verifikasie vereis.",
    creatorsCanUploadLrcEnhancedLrc: "Skeppers kan .LRC-, Verbeterde LRC- (<mm:ss.xx>) of .VTT-lêers via Ateljee-snitsnitbestuurder oplaai.",
    dailyShortsLimitReached: "Daaglikse Shorts-limiet Bereik",
    danmakuIsDisabledByTheCreator: "Danmaku is deur die skepper gedeaktiveer.",
    danmuColor: "Danmu-kleur:",
    danmuCopied: "Danmu gekopieer",
    danmuDisabled: "Danmu Gedeaktiveer",
    danmuLiked: "Danmu gelief",
    danmuPosted: "Danmu geplaas!",
    danmuReported: "Danmu gerapporteer",
    danmuSent: "Danmu gestuur!",
    danmuUnliked: "Danmu nie meer gelief nie",
    defaultView: "Verstekaansig",
    delayLyrics025Seconds: "Vertraag lirieke 0.25 sekondes",
    describeTypoTranslationFixOrTiming: "Beskryf tikfout, vertaling-regstelling of tydsberekening-verstelling...",
    describeYourFeedbackOrIssue: "Beskryf jou terugvoer of probleem...",
    dislike: "Hou nie van",
    dismissReminder: "Verwerp herinnering",
    donTRecommendThisChannel: "Beveel nie hierdie kanaal aan nie",
    downloadBlockedWiFiOnlyDownload: "Aflaai geblokkeer: Slegs-Wi-Fi-aflaaibeleid is aktief op sellulêr.",
    editedApprovedByOwner: "Geredigeer & deur eienaar goedgekeur.",
    embedUnavailable: "Inbed Nie Beskikbaar Nie",
    embeddingIsNotAllowedForThis: "Inbedding word nie vir hierdie video toegelaat nie.",
    endS: "Einde (s)",
    endSeconds: "Einde (sekondes)",
    endScreenRecommendations: "Eindskerm-aanbevelings",
    endTimeMustBeGreaterThan: "Eindtyd moet groter as begintyd wees.",
    enterParentalPin: "Voer Ouer-PIN in",
    errorLoadingMedia: "Fout met laai van media.",
    exitFullscreen: "Verlaat volskerm",
    exitFullscreenKaraokeView: "Verlaat volskerm-karaoke-aansig",
    expandPlayer: "Brei speler uit",
    factDescriptionOrContextForThis: "Feitbeskrywing of konteks vir hierdie tydstempel...",
    failedSendingFeedback: "Kon nie terugvoer stuur nie",
    failedToCancelTimeCapsule: "Kon nie tydkapsule kanselleer nie.",
    failedToCaptureVideoFrame: "Kon nie videoraam vasvang nie.",
    failedToCreateScreenshotImageFile: "Kon nie skermskoot-beeldlêer skep nie.",
    failedToDeleteClip: "Kon nie knipsel uitvee nie.",
    failedToLoadEmbedPlayer: "Kon nie inbed-speler laai nie.",
    failedToLoadLyricsFile: "Kon nie liriek-lêer laai nie.",
    failedToLoadLyricsTrack: "Kon nie liriek-snitsnit laai nie.",
    failedToLoadShortVideo: "Kon nie Short-video laai nie",
    failedToPostComment: "Kon nie opmerking plaas nie",
    failedToRecordVideoLoop: "Kon nie videolus opneem nie.",
    failedToRestartInteractiveStoryPath: "Kon nie interaktiewe storiepad herbegin nie.",
    failedToSaveNote: "Kon nie nota stoor nie.",
    failedToSaveOffline: "Kon nie vanlyn stoor nie",
    failedToScheduleTimeCapsule: "Kon nie tydkapsule skeduleer nie.",
    failedToSendXRaySuggestion: "Kon nie X-Ray-voorstel stuur nie.",
    failedToUpdateTimeCapsule: "Kon nie tydkapsule opdateer nie.",
    featuredClip: "Uitgeligte Knipsel",
    follow_2: "Volg",
    followYourFavoriteCreatorsSoTheir: "Volg jou gunsteling-skeppers sodat hul kort videos in hierdie oortjie verskyn.",
    followers: "Volgers",
    following: "Volg",
    frameSavedToDevice: "Raam na toestel gestoor.",
    fullscreen: "Volskerm",
    fullscreenKaraokeMode: "Volskerm-karaoke-modus",
    fullscreenKaraokeMode_2: "Volskerm-karaoke-modus",
    hiddenFromRecommendations: "Versteek van aanbevelings",
    highlights: "Hoogtepunte",
    highlightsReelFinishedPlaying: "Hoogtepunt-rolle het klaar gespeel.",
    includeActiveSubtitleOverlay: "Sluit aktiewe onderskrif-oorleg in",
    instrumentalMode: "Instrumentale Modus",
    instrumentalUnavailable: "Instrumentaal Nie Beskikbaar Nie",
    invalidCaptionFile: "Ongeldige byskriflêer:",
    invalidVideoId: "Ongeldige video-ID.",
    invalidXRayCardCategory: "Ongeldige X-Ray-kaartkategorie.",
    invalidXRayCardImageUrl: "Ongeldige X-Ray-kaartbeeld-URL.",
    jumpTo: "Spring na",
    kurotubeClip: "KuroTube-knipsel",
    likeClip: "Hou van knipsel",
    likeShort: "Hou van Short",
    linkCopiedToClipboard: "Skakel na knipbord gekopieer",
    linkMustBeAValidHttp: "Skakel moet ’n geldige http(s)-URL of interne roete (/watch/...) wees.",
    loadingAndParsingLyrics: "Laai en ontleed lirieke...",
    loadingKurotubeEmbedPlayer: "Laai KuroTube-inbed-speler...",
    loadingKurotubeShorts916: "Laai KuroTube Shorts 9:16...",
    loadingSubtitleLanguages: "Laai onderskriftale...",
    loadingVideo: "Laai video...",
    locationSetting: "Ligging / Omgewing",
    lockScreen: "Sluit skerm",
    lockedTapLock: "Gesluit • Tik slot",
    loopMax5s: "Lus (Maks 5s)",
    loopDuration: "Lusduur",
    loopThisLine: "Herhaal Hierdie Reël:",
    lyrics: "Lirieke",
    lyricsFileContentIsEmptyOr: "Liriek-lêerinhoud is leeg of onleesbaar.",
    lyricsFormatWarnings: "Liriek-formaatwaarskuwings",
    manageTimeSettings: "Bestuur Tydinstellings",
    markDanmuAsSpoiler: "Merk Danmu as Bederf",
    markdownNoteSaved: "Markdown-nota gestoor!",
    markedAsNotInterested: "Gemerk as Nie Geïnteresseerd Nie",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder-opname word nie op hierdie blaaier ondersteun nie.",
    minimizeToMiniplayer: "Minimaliseer na Minispeler",
    musicOst: "Musiek / OST",
    newText: "Nuut",
    nextEpisode: "Volgende episode",
    noCastDevicesFoundOnCurrent: "Geen Gooi-toestelle op huidige netwerk gevind nie.",
    noClipsPublishedYet: "Nog geen knipsels gepubliseer nie",
    noInstrumentalAudioTrackProvidedBy: "Geen instrumentale oudiosnitsnit deur die skepper verskaf nie.",
    noLiveShortsRightNow: "Geen Regstreekse Shorts Nou Nie",
    noLyricsTrackYet: "Nog geen liriek-snitsnit nie",
    noMessagesInTheWaitingRoom: "Nog geen boodskappe in die wagkamer nie. Sê hallo vir die skepper en ander kykers!",
    noNativeCastReceiverAvailableIn: "Geen inheemse Gooi-ontvanger beskikbaar in hierdie WebView nie.",
    noShortsFromFollowedChannelsYet: "Nog Geen Shorts van Gevolgde Kanale Nie",
    noSyncedLyricsHaveBeenAdded: "Nog geen gesinchroniseerde lirieke by hierdie video gevoeg nie.",
    noValidTimestampedLyricLinesFound: "Geen geldige tydgestempelde liriekreëls in hierdie snitsnit gevind nie.",
    noXRayCardsMatchYour: "Geen X-Ray-kaarte stem met jou filter ooreen nie.",
    notInterested: "Nie geïnteresseerd nie",
    noteTheCreatorHasNotUploaded: "Let wel: Die skepper het nog nie ’n toegewyde instrumentale oudiosnitsnit vir hierdie video opgelaai nie.",
    nowShowing: "WYS NOU",
    onlyTheVideoOwnerCanEdit: "Slegs die video-eienaar kan amptelike X-Ray-kaarte wysig.",
    onlyTheVideoOwnerCanModerate: "Slegs die video-eienaar kan X-Ray-kaartvoorstelle modereer.",
    openAnyVideoAndPressThe: "Open enige video en druk die Knipsel-knoppie in die speler om ’n 5–60 sekonde-segment te sny.",
    openSourceVideo: "Open Bronvideo",
    original: "Oorspronklik",
    originalAudio: "Oorspronklike oudio",
    originalAudio_2: "Oorspronklike Oudio",
    originalBy: "Oorspronklik deur ",
    originalVideo: "Oorspronklike Video",
    originalVideoResolutionStream: "Oorspronklike video-resolusiestroom",
    ownerDisabledCapturesForThisVideo: "Eienaar het vasvang vir hierdie video gedeaktiveer.",
    pauseVideo: "Pouseer video",
    pictureInPictureIsDisabledIn: "Beeld-in-Beeld is in Terugspeelinstellings gedeaktiveer.",
    pictureInPictureUnavailable: "Beeld-in-Beeld nie beskikbaar nie",
    playClipSegment: "Speel Knipsel-segment",
    playShort: "Speel Short",
    playVideo: "Speel video",
    playbackEnded: "Terugspeel geëindig.",
    playbackFeedbackSubmitted: "Terugspeel-terugvoer ingedien!",
    playbackPosition: "Terugspeelposisie",
    playerSettings: "Spelerinstellings",
    playingVideo: "Speel video.",
    position: "Posisie",
    premiereLive: "Première Regstreeks",
    premiereWaitingRoom: "PREMIÈRE WAGKAMER",
    preparingMedia: "Berei media voor...",
    quickShare: "Vinnig Deel",
    readyToScanForRemotePlayback: "Gereed om te skandeer vir Afstandterugspeel / eksterne skerm.",
    recordedLoopOutputIsEmptyEnsure: "Opgeneemde lus-uitset is leeg. Maak seker die video speel en ondersteun CORS.",
    reference: "Verwysing",
    rejectedByVideoOwner: "Deur video-eienaar verwerp.",
    releaseToMinimize: "Laat los om te Minimaliseer",
    resetLyricsOffset: "Herstel liriek-verstelling",
    resizeSignLanguageWindow: "Verander gebaretaal-venster grootte",
    restart: "Herbegin",
    retakeFrame: "Neem Raam Weer",
    revealClip: "Onthul Knipsel",
    revealVideo: "Onthul Video",
    sceneXRay: "Toneel X-Ray",
    scheduledPremiere: "Geskeduleerde première:",
    screenLockedTapLockToUnlock: "Skerm gesluit. Tik slot om te ontsluit.",
    screenshotFrame: "Skermskoot-raam",
    screenshotQuickSharingIsActive: "Skermskoot Vinnig Deel is aktief",
    searchCharactersVoiceActorsMusicOr: "Soek karakters, stemakteurs, musiek of trivia...",
    searchClipTitleSourceVideoOr: "Soek knipseltitel, bronvideo of skepper...",
    searchClips: "Soek knipsels",
    searchShorts: "Soek Shorts",
    searchTitleCreatorOrTag: "Soek titel, skepper of #etiket...",
    segments: "Segmente",
    selectAudioTrack: "Kies Oudiosnitsnit",
    selectLyricsTrack: "Kies liriek-snitsnit",
    selectSubtitles: "Kies Onderskrifte",
    send: "Stuur",
    sendComment: "Stuur opmerking",
    sendFeedback: "Stuur terugvoer",
    sendShortsFeedback: "Stuur Shorts-terugvoer",
    sent: "Gestuur!",
    settingsMenu: "Instellingskieslys",
    shareClip: "Deel knipsel",
    shortDescription: "Kort Beskrywing",
    shortNotFound: "Short Nie Gevind Nie",
    shortSubtitleOptionalEGCv: "Kort onderskrif (opsioneel, bv. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Kort X-Ray-kaartbeskrywing is vereis.",
    shortsOptions: "Shorts-opsies",
    shortsVideoOptions: "Shorts Video-opsies",
    showAllShorts: "Wys Alle Shorts",
    showScreenUi: "Wys Skerm-koppelvlak",
    showShort: "Wys Short",
    showUi: "Wys Koppelvlak",
    sign: "Teken",
    signInToBlock: "Meld aan om te blokkeer",
    signInToFollow: "Meld aan om te volg",
    signInToLikeClips: "Meld aan om van knipsels te hou.",
    signInToReact: "Meld aan om te reageer",
    signInToReport: "Meld aan om te rapporteer",
    signInToSaveStoryChoices: "Meld aan om storiekeuses te stoor.",
    signInToSendPremiereChat: "Meld aan om Première-klets te stuur.",
    signInWithAnActiveAccount: "Meld aan met ’n aktiewe rekening om X-Ray-kaarte te bestuur.",
    signInWithAnActiveAccount_2: "Meld aan met ’n aktiewe rekening om ’n X-Ray-kaartvoorstel in te dien.",
    signLanguageInterpreter: "Gebaretaal-tolk",
    signLanguageWindowUseArrowKeys: "Gebaretaal-venster (gebruik pyltjiesleutels om te beweeg)",
    skip: "Slaan Oor",
    sleepModeActiveAutoPlayPaused: "Slaapmodus aktief — outospeel gepouseer.",
    sleepTimerFinishedPlaybackPaused: "Slaaptydhouer klaar, terugspeel gepouseer.",
    spoilerGuardActiveTapToReveal: "Bederf-wag aktief — tik video om te onthul",
    spoilerGuardIsHidingThisShort: "Bederf-wag versteek hierdie Short om jou kykervaring te beskerm.",
    spoilerHeavyVideo: "Bederf-swaar Video",
    startS: "Begin (s)",
    startAndEndTimesMustBe: "Begin- en eindtye moet nie-negatiewe getalle wees.",
    stopLoop: "Stop Lus",
    style: "Styl:",
    subOff: "Onderskrif Af",
    submitToModerationQueue: "Dien in by Modereringstou",
    submittingSuggestion: "Dien Voorstel In...",
    subtitleFeedback: "Onderskrif-terugvoer",
    subtitleFeedbackSent: "Onderskrif-terugvoer gestuur!",
    subtitlesChanged: "Onderskrifte verander.",
    subtitlesOff: "Onderskrifte af",
    suggestCard: "Stel Kaart Voor",
    suggestXRayCardToCreator: "Stel X-Ray-kaart aan Skepper Voor",
    switchToVideo: "Skakel na Video",
    switchedBackToOriginalVocals: "Terug na oorspronklike sang oorgeskakel",
    switchedToOriginalAudioText: "Na oorspronklike oudio & teks oorgeskakel",
    syncAdjustment: "Sinkronisasie-aanpassing",
    syncedLyricsKaraoke: "Gesinchroniseerde Lirieke & Karaoke",
    syncedLyricsKaraokeMode: "Gesinchroniseerde Lirieke & Karaoke-modus",
    tapPlayToStartPlayback: "Tik Speel om terugspeel te begin",
    tapToReveal: "Tik om te onthul",
    tapToRevealClip: "Tik om Knipsel te Onthul",
    tapToRevealThisXRay: "Tik om hierdie X-Ray-inligting te onthul",
    theVideoOwnerDisabledFrameLoop: "Die video-eienaar het raam- & lus-vasvang vir hierdie video gedeaktiveer.",
    theaterMode: "Teatermodus",
    thisSdhSubtitleTrackHasA: "Hierdie SDH-onderskrifsnitsnit het ’n beskadigde of ongeldige tydstempel-formaat.",
    thisVideoDoesNotHaveAny: "Hierdie video het nog geen onderskriftaal-snitsnitte nie.",
    thisVideoIsMarkedAsSpoiler: "Hierdie video is deur sy skepper as bederf-swaar gemerk.",
    thisVideoOnlyProvidesOriginalAudio: "Hierdie video verskaf slegs oorspronklike oudio sonder ekstra dubbing-oudiosnitsnitte.",
    thisWebviewDoesNotExposeNative: "Hierdie WebView stel nie inheemse Afstandterugspeel-API bloot nie. Kopieer die skakel hieronder om op ’n TV of eksterne speler te open.",
    timeCapsuleCancelled: "Tydkapsule gekanselleer.",
    timeCapsuleScheduled: "Tydkapsule geskeduleer!",
    timeCapsuleUpdated: "Tydkapsule opgedateer.",
    toChat: "Na Klets",
    toggleSignLanguagePip: "Skakel Gebaretaal-PiP",
    toggleSubtitles: "Skakel onderskrifte",
    translation: "Vertaling",
    trending: "Gewild",
    tryAgain: "Probeer Weer",
    unavailable: "Nie beskikbaar nie",
    unlockScreen: "Ontsluit skerm",
    unlockViaLevelOrCoinShop: "Ontsluit via Vlak- of Muntwinkel",
    unlockWithPin: "Ontsluit met PIN",
    unmute: "Ontdemp",
    upNext: "Volgende",
    uploaded: "Opgelaai",
    verifiedCreator: "Geverifieerde Skepper",
    verifyPinExtend: "Verifieer PIN & Verleng",
    videoEnded: "Video geëindig",
    videoFailedToLoadCheckConnection: "Video kon nie laai nie. Kyk verbinding of herlaai.",
    videoFramePreview: "Video-raamvoorskou",
    videoIsNotReadyToCapture: "Video is nie gereed om vas te vang nie.",
    videoLoopSaved: "Videolus gestoor.",
    videoMiniplayer: "Video-minispeler",
    videoPaused: "Video gepouseer",
    videoPaused_2: "Video gepouseer.",
    videoPlaying: "Video speel",
    videoQuality: "Videokwaliteit",
    videoSceneXRay: "Video-toneel X-Ray",
    videoSourceDoesNotAllowCanvas: "Videobron laat nie doek-opname toe nie (CORS).",
    videoSourceIsRestrictedByCors: "Videobron is deur CORS beperk, dus kan die raam nie uitgevoer word nie.",
    viewOriginal: "Bekyk Oorspronklik",
    viewReset: "Bekyk Herstel",
    vocalsOffInstrumental: "Sang: Af (Instrumentaal)",
    voiceActor: "Stemakteur",
    volume: "Volume",
    waitingRoomActive: "Wagkamer Aktief",
    watchFull: "Kyk Vol",
    watchLater: "Kyk later",
    watchOnKurotube: "Kyk op KuroTube",
    watchPartyRoom: "Kykpartytjie-kamer",
    watching: "kyk",
    webpCompact: "WebP (Kompak)",
    willPauseAtEndOfEpisode: "Sal aan einde van episode pouseer",
    writeAComment: "Skryf ’n opmerking...",
    writeALiveChatMessage: "Skryf ’n regstreekse kletsboodskap...",
    xRayCardSuggestionNotFound: "X-Ray-kaartvoorstel nie gevind nie.",
    xRayCardSuggestionSentTo: "X-Ray-kaartvoorstel na skepper-hersieningstou gestuur.",
    xRayCardTitleIsRequired: "X-Ray-kaarttitel is vereis.",
    xRayCardTitleMustBe: "X-Ray-kaarttitel moet 80 karakters of minder wees.",
    xRayVideoInfo: "X-Ray Video-inligting",
  },
  downloads: {
    allOfflineVideosRemoved: "Alle vanlyn-videos verwyder",
    allOfflineVideosWereRemovedDownload: "Alle vanlyn-videos is verwyder. Laai jou gunsteling-videos af om sonder mobiele data te kyk.",
    deleteAllDownloadedVideos: "Vee alle afgelaaide videos uit?",
    downloadPausedBecauseDownloadOverWi: "Aflaai gepouseer omdat \"Laai slegs oor Wi-Fi af\" op ’n sellulêre verbinding geaktiveer is.",
    downloaded: "Afgelaai",
    downloads: "Aflaaie",
    fileSize: "Lêergrootte",
    formatCodec: "Formaat & Kodek",
    free: "Gratis",
    internalAppStorage: "Interne App-berging",
    loadingMoreDownloadedVideos: "Laai meer afgelaaide videos...",
    manage: "Bestuur",
    noDownloadedVideosYet: "Nog Geen Afgelaaide Videos Nie",
    noOfflineVideosToPlay: "Geen vanlyn-videos om te speel nie",
    offlineDemoDownloadsRestored: "Vanlyn-demo-aflaaie herstel",
    offlineFileDetails: "Vanlyn-lêerbesonderhede",
    offlineVideoOptions: "Vanlyn-video-opsies",
    playAll: "Speel Alles",
    playOfflineVideo: "Speel Vanlyn-video",
    playingOffline: "Speel vanlyn",
    removeFromOfflineStorage: "Verwyder uit Vanlynberging",
    restoreOfflineDemoCollection: "Herstel Vanlyn-demo-versameling",
    smartRecommendedDownloads: "Slim Aanbevole Aflaaie",
    storage: "Berging",
    targetQuality: "Teikenkwaliteit",
    title: "Titel",
    videosBelowCanBePlayedAnytime: "Videos hieronder kan enige tyd sonder internetverbinding of mobiele data gespeel word.",
    wiFiOnlyOn: "Slegs Wi-Fi Aan",
    yesDeleteAll: "Ja, Vee Alles Uit",
  },
  community: {
    attachment: "[Aanhangsel]",
    add: "+ Voeg By",
    addWatchlist: "+ Voeg Kyklys By",
    msg_1Hour: "+1 Uur",
    msg_30Coins: "+30 Munte",
    msg_1TapFill: "1-tik Vul",
    msg_100Completed: "100% voltooi",
    msg_15Seconds: "15 sekondes",
    msg_2DaysAgo: "2 dae gelede",
    msg_25VotingOptions: "2–5 stemopsies",
    msg_30Seconds: "30 sekondes",
    msg_5DaysAgo: "5 dae gelede",
    msg_5Seconds: "5 sekondes",
    msg_60Seconds: "60 sekondes",
    accept: "Aanvaar",
    acceptRequest: "Aanvaar versoek",
    accountIsRestricted: "Rekening is beperk.",
    activeTitles: "Aktiewe Titels",
    addAShortNoteOptional: "Voeg ’n kort nota by (opsioneel)...",
    addChannels: "Voeg Kanale By",
    addPoll: "Voeg peiling by",
    addToCategory: "Voeg by kategorie",
    addToPlaylist: "Voeg by Speellyst",
    addYourQuoteComment: "Voeg jou aanhaling-opmerking by...",
    addedToWatchLater: "By Kyk Later gevoeg",
    airing: "LUG",
    airingNow: "Lug Nou",
    allHours: "Alle Ure",
    allSubscriptions: "Alle intekeninge",
    allowFollowersToParticipateBySending: "Laat volgers toe om deel te neem deur plasings en antwoorde te stuur",
    allowFollowersToSubmitPostsIn: "Laat volgers toe om plasings in jou Plasings-oortjie in te dien",
    analytics: "Ontleding",
    animatedGifBannerUploaded: "Geanimeerde GIF-banier opgelaai!",
    animationAndSeriesCollectionsCuratedBy: "Animasie- en reeksversamelings saamgestel deur die skepper.",
    animeSeries: "Anime / Reeks",
    animeFanClubsCuratedTopicsChat: "Anime-aanhangerklubs, saamgestelde onderwerpe, kletskamers & kykpartytjie-geleenthede.",
    appearanceIdentityStudioLinks: "Voorkoms, identiteit & ateljee-skakels",
    approved50Exp: "Goedgekeur (+50 EXP)",
    archiveChat: "Argiveer klets",
    attachImage: "Heg beeld aan",
    attachKurotubeVideo: "Heg KuroTube-video aan",
    attachPhoto: "Heg foto aan",
    attachVideo: "Heg video aan",
    attachedVideo: "Aangehegte video",
    attachment_2: "Aanhangsel",
    audioDubbing: "Oudio-inspraak",
    autoPublish: "Outo-publiseer",
    autoPublishSchedule: "Outo-publiseer-skedule",
    automaticallySyncedForEveryVideoAnd: "Outomaties gesinchroniseer vir elke video en Short wat jy kyk.",
    avatarUpdated: "Avatar opgedateer!",
    backToCircleDirectory: "Terug na Sirkelgids",
    backToMessagesList: "Terug na boodskaplys",
    backToProfileMenu: "Terug na Profielkieslys",
    backToSeriesHub: "Terug na Reeks-spil",
    backToToday: "Terug na Vandag",
    banFromCircle: "Ban uit Sirkel",
    bannedMembers: "Ge-bande Lede",
    bannerSafeArea: "Banier Veilige Area",
    beFriendlyRespectFellowMembersNo: "Wees vriendelik & respekteer medelede\nGeen ongemerkte bedervers nie",
    beFriendlyAndRespectFellowMembers: "Wees vriendelik en respekteer medelede.",
    blockUser: "Blokkeer gebruiker",
    bookmarkFavoriteTimestamp: "Boekmerk gunsteling-tydstempel",
    bookmarkMomentStartSec: "Boekmerk-oomblik Begin (sek)",
    braveSoulGoForgeThoseTrending: "Dapper siel! Gaan smee daardie gewilde opmerkings!",
    broadcasts: "uitsendings",
    byPopularity: "Volgens gewildheid",
    calendar: "Kalender",
    cannotSanctionTheCircleOwner: "Kan nie die Sirkel-eienaar sanksioneer nie.",
    cannotSendMessageDueToAn: "Kan nie boodskap stuur nie weens ’n aktiewe blok.",
    cannotStartAConversationBecauseOne: "Kan nie ’n gesprek begin nie omdat een party die ander geblokkeer het.",
    canvasIsUnavailableInNonBrowser: "Doek is nie beskikbaar in nie-blaaier-omgewing nie.",
    capsuleTimezone: "Kapsule-tydsone",
    categories: "Kategorieë",
    categoriesMenu: "Kategorieë-kieslys",
    categoriesOfChannels: "Kategorieë van kanale",
    categorizeThisChannelForEasierAccess: "Kategoriseer hierdie kanaal vir makliker toegang",
    categoryDeleted: "Kategorie uitgevee.",
    categoryFilter: "Kategorie-filter:",
    categoryNameCannotBeEmpty: "Kategorie-naam kan nie leeg wees nie.",
    categoryOptions: "Kategorie-opsies",
    categoryTitle: "Kategorie-titel...",
    categoryUpdated: "Kategorie opgedateer!",
    ch: "kanaal",
    changeBanner: "Verander Banier",
    changeWatchlistStatus: "Verander kyklys-status",
    channelBannerUpdated: "Kanaal-banier opgedateer!",
    channelBio: "Kanaal-bio",
    channelBioMax3000Words: "Kanaal-bio maks 3000 woorde",
    channelCategoriesUpdated: "Kanaal-kategorieë opgedateer!",
    channelClub: "Kanaal-klub",
    channelCommunityLinkCopiedToClipboard: "Kanaal-gemeenskapskakel na knipbord gekopieer!",
    channelDisplayName: "Kanaal-vertoonnam",
    channelIdentity: "Kanaal-identiteit",
    channelLinkCopiedToClipboard: "Kanaal-skakel na knipbord gekopieer!",
    channelName: "Kanaalnaam",
    channelNameCannotBeEmpty: "Kanaalnaam kan nie leeg wees nie",
    channelNotFound: "Kanaal Nie Gevind Nie",
    channelSavedToCategory: "Kanaal na kategorie gestoor!",
    channelUrl: "Kanaal-URL",
    channels: "kanale",
    channelsSelected: "kanale gekies",
    channelsYouFollowAreHiddenFrom: "Kanale wat jy volg is vir besoekers versteek",
    chatAttachment: "Klets-aanhangsel",
    chatRoomIsQuietSayHello: "Kletskamer is stil. Sê hallo vir lede!",
    chatRoomModerationRules: "Kletskamer-moderering & Reëls",
    chatRooms: "Kletskamers",
    choosePhotoFromDevice: "Kies foto van toestel",
    chooseVideoToSend: "Kies Video om te Stuur",
    circleBanRemoved: "Sirkel-ban verwyder.",
    circleCategory: "Sirkel-kategorie",
    circleInviteCode: "Sirkel-uitnodigingskode",
    circleModerationSettingsSaved: "Sirkel-modereringinstellings gestoor!",
    circleName: "Sirkelnaam",
    circleNameIsRequired: "Sirkelnaam is vereis.",
    circleNotFound: "Sirkel nie gevind nie.",
    circleOwnerCannotLeaveBeforeDeleting: "Sirkel-eienaar kan nie vertrek voordat hy eienaarskap uitvee of oordra nie.",
    circleRules: "Sirkelreëls",
    circleRules1PerLine: "Sirkelreëls (1 per reël)",
    circlesCommunities: "Sirkels & Gemeenskappe",
    claimEpisodeTranslationOrVoiceDubbing: "Eis episode-vertaling- of stem-inspraak-opdragte, laai jou snitsnit op, en verdien gilde-beloning by skeppergoedkeuring.",
    claimedBy: "Geëis deur",
    classicBroadcastAlmanac: "Klassieke Uitsending-almanak",
    clipsMoments: "Knipsels & Oomblikke",
    closeComposer: "Sluit samesteller",
    closeForm: "Sluit vorm",
    closeImage: "Sluit beeld",
    closeOptions: "Sluit opsies",
    closePreview: "Sluit Voorskou",
    collapseReplies: "Vou antwoorde toe",
    collectionOfVideosYouHaveLiked: "Versameling van videos waarvan jy gehou het.",
    commentCannotBeEmpty: "Opmerking kan nie leeg wees nie.",
    commentOptions: "Opmerking-opsies",
    commentsDanmaku: "Opmerkings / Danmaku",
    commentsAreTurnedOffByThe: "Opmerkings is deur die skepper vir hierdie video afgeskakel.",
    communityRequested: "Gemeenskap versoek",
    communityScoreDistribution: "Gemeenskap-tellingverspreiding",
    communitySettings: "Gemeenskapinstellings",
    completed: "Voltooi",
    connectedLinks: "Gekoppelde Skakels",
    contextNoteOrTranslationStyle: "Kontekstnota of vertalingstyl...",
    contributionNotFound: "Bydrae nie gevind nie.",
    contributionsAreDisabledByTheVideo: "Bydraes is deur die video-eienaar gedeaktiveer.",
    conversationArchived: "Gesprek geargiveer.",
    conversationNotFound: "Gesprek nie gevind nie.",
    conversations: "Gesprekke",
    copyInviteCode: "Kopieer uitnodigingskode",
    create: "Skep",
    createCategory: "Skep kategorie",
    createCircle: "Skep Sirkel",
    createGroup: "Skep Groep",
    createGroupChat: "Skep groepklets",
    createGroupChatMax50: "Skep Groepklets (Maks 50)",
    createNewChatRoom: "Skep Nuwe Kletskamer",
    createNewCommunityCircle: "Skep Nuwe Gemeenskapsirkel",
    createNewPlaylist: "Skep nuwe speellyst",
    createPoll: "Skep peiling",
    createPoll_2: "Skep Peiling",
    createPost: "Skep plasing",
    createTrackQuest: "Skep Snitsnit-opdrag",
    createYourFirstCircleForAnime: "Skep jou eerste Sirkel vir anime, besprekingsonderwerpe of kanaal-aanhangerklubs!",
    creatorViewerOnKurotube: "Skepper & kyker op KuroTube.",
    creatorLiveStreamsWillAppearHere: "Skepper-regstreekse strome sal hier outomaties verskyn.",
    creatorQuickTemplates: "Skepper-kitsjablone",
    curatedMultiSeasonEpisodesAutoTracked: "Saamgestelde multi-seisoen episodes, outomaties gevolgde vordering en kyklys-bestuur.",
    curatedVideoAndAnimationCreatorOn: "Saamgestelde video- en animasie-skepper op KuroTube.",
    daytime: "Dagtyd",
    decline: "Wys Af",
    declineRequest: "Wys versoek af",
    deleteCategory: "Vee kategorie uit",
    deleteComment: "Vee opmerking uit",
    deleteMessage: "Vee boodskap uit",
    deletePost: "Vee Plasing Uit",
    demoteToMember: "Degradeer na lid",
    describeTheFocusOfThisCircle: "Beskryf die fokus van hierdie sirkel...",
    directMessages: "Direkte Boodskappe",
    discoverSeries: "Ontdek Reekse",
    discussion: "Bespreking",
    discussionPosted: "Bespreking geplaas!",
    dislikeComment: "Hou nie van opmerking nie",
    dismissCard: "Verwerp kaart",
    doesNotMeetSyncOrAudio: "Voldoen nog nie aan sinkronisasie- of oudio-kwaliteitstandaarde nie.",
    downloadPausedBecauseDownloadOverWi: "Aflaai gepouseer omdat \"Laai slegs oor Wi-Fi af\" op sellulêre netwerk geaktiveer is.",
    downloadPausedBecauseDownloadOverWi_2: "Aflaai gepouseer omdat \"Laai slegs oor Wi-Fi af\"-modus op sellulêre netwerk aktief is.",
    downloadPngMemoryCard: "Laai PNG-herinneringkaart af",
    downloadVideoSaveOffline: "Laai Video Af (Stoor Vanlyn)",
    dropped: "Laat Vaar",
    dubbingAudioFormatMustBeMp3: "Inspraak-oudioformaat moet .mp3, .wav, .ogg, .webm, .m4a of .mp4 wees.",
    dynamicPost: "Dinamiese Plasing",
    earlier: "Vroeër",
    editCategory: "Wysig kategorie",
    editCategory_2: "Wysig Kategorie",
    editChannel: "Wysig Kanaal",
    editMessage: "Wysig boodskap",
    editPost: "Wysig plasing",
    editPost_2: "Wysig Plasing",
    editTimeCapsule: "Wysig Tydkapsule",
    edited: "gewysig",
    editingMessage: "Wysig boodskap...",
    emojiReaction: "Emoji-reaksie",
    enterACircleInviteCode: "Voer ’n Sirkel-uitnodigingskode in.",
    episodeTitleAndReferenceVideoAre: "Episode-titel en verwysingsvideo is vereis.",
    episodes: "episodes",
    episodesWatched: "episodes gekyk",
    eventNotFound: "Gebeurtenis nie gevind nie.",
    eventTitle: "Gebeurtenis-titel",
    exampleMangaSpoilers: "voorbeeld: manga-bedervers",
    exampleMechaAnimeFanClub: "Voorbeeld: Mecha Anime-aanhangerklub",
    exampleSpecialEpisodeWatchParty: "Voorbeeld: Spesiale Episode-kykpartytjie",
    exploreCircles: "Verken Sirkels",
    exploreVideos: "Verken Videos",
    failedToCreateCircle: "Kon nie Sirkel skep nie.",
    failedToCreateEvent: "Kon nie gebeurtenis skep nie.",
    failedToCreateGroup: "Kon nie groep skep nie.",
    failedToCreateQuestRequest: "Kon nie opdragversoek skep nie.",
    failedToCreateRoom: "Kon nie kamer skep nie.",
    failedToExportMemoryCard: "Kon nie herinneringkaart uitvoer nie.",
    failedToGenerateMemoryPng: "Kon nie herinnering-PNG genereer nie.",
    failedToImportPlaylistsJson: "Kon nie speellyste-JSON invoer nie.",
    failedToInitialize2dCanvasContext: "Kon nie 2D-doekkonteks inisialiseer nie.",
    failedToPostSeriesDiscussion: "Kon nie reeksbespreking plaas nie.",
    failedToProcessAvatar: "Kon nie avatar verwerk nie: ",
    failedToProcessBanner: "Kon nie banier verwerk nie: ",
    failedToProcessQuestClaim: "Kon nie opdrag-eis verwerk nie.",
    failedToQuoteRepost: "Kon nie aanhaling-herplasing doen nie.",
    failedToRenderMemoryCardPreview: "Kon nie herinneringkaart-voorskou weergee nie.",
    failedToRepost: "Kon nie herplaas nie.",
    failedToSavePost: "Kon nie plasing stoor nie.",
    failedToSaveProfile: "Kon nie profiel stoor nie",
    failedToSaveSettings: "Kon nie instellings stoor nie.",
    failedToSendChatRoomMessage: "Kon nie kletskamer-boodskap stuur nie.",
    failedToSendComment: "Kon nie opmerking stuur nie.",
    failedToSendMessage: "Kon nie boodskap stuur nie.",
    failedToSendToThisUser: "Kon nie na hierdie gebruiker stuur nie.",
    failedToShareVideoToChat: "Kon nie video na klets deel nie.",
    failedToUnfollow: "Kon nie ontvolg nie",
    failedToUpdateFollowStatus: "Kon nie volgstatus opdateer nie",
    failedToUpdateMembership: "Kon nie lidmaatskap opdateer nie.",
    failedToUpdateWatchlist: "Kon nie kyklys opdateer nie.",
    fanForum: "Aanhanger-forum",
    fanForumOpenFollowersCanAlso: "Aanhanger-forum Oop — volgers kan ook plasings skep.",
    featuredAnimatedSeriesOnKurotube: "Uitgeligte geanimeerde reeks op KuroTube.",
    featuredPostPinnedToTop: "Uitgeligte plasing bo-aan vasgespeld",
    flashbackOfWatchedVideosMomentClips: "Terugflits van gekykte videos, oomblik-knipsels & kentekens van vorige jare",
    followAtLeast1SeriesFirst: "Volg eers minstens 1 reeks om skedules na jou kalender (.ics) uit te voer.",
    followCreatorsFirstToAddThem: "Volg eers skeppers om hulle by ’n kategorie te voeg.",
    followThisChannel: "volg hierdie kanaal",
    followYourFavoriteCreatorsBelowSo: "Volg jou gunsteling-skeppers hieronder sodat hulle direk in jou intekeninglys en kategorieë verskyn.",
    followedChannelsHaveNoVideoUploads: "Gevolgde kanale het nog geen video-oplaaie nie.",
    followerDiscussionForum: "Volger-besprekingsforum",
    followerPostsEnabled: "Volger-plasings geaktiveer",
    followersFollowingListIsPrivatePer: "Volgers- & volg-lys is privaat volgens privaatheidsinstellings.",
    followingSeries: "Volg reeks!",
    fullSchedule: "Volledige Skedule",
    gallery: "Galery",
    generalTopic: "Algemene Onderwerp",
    generateNewCode: "Genereer nuwe kode",
    group: "Groep",
    groupChat: "Groepklets",
    groupChatNameIsRequired: "Groepklets-naam is vereis.",
    groupChatName: "Groepklets-naam...",
    groupChatsSupportUpTo50: "Groepkletse ondersteun tot 50 lede.",
    haveAnInviteCodeEnterCode: "Het jy ’n uitnodigingskode? Voer kode in...",
    hideFollowingList: "Versteek Volg-lys",
    hideSceneStrip: "Versteek Toneelstrook",
    hideSpoilers: "Versteek Bedervers",
    highQualityAnimationMusicVideoAnd: "Hoë-kwaliteit animasie-, musiekvideo- en onafhanklike dokumentêre kanaal.",
    history: "Geskiedenis",
    historyOptions: "Geskiedenis-opsies",
    image: "Beeld",
    imagePreview: "Beeldvoorskou",
    importJson: "Voer JSON in",
    inProgress: "In Vordering",
    incognitoModeIsActiveCurrentWatches: "Incognitomodus is aktief: huidige kykbeurte en Privaat Kluis-items word nooit by Herinneringe gevoeg nie.",
    incomingMessageRequests: "Inkomende Boodskapversoeke",
    independentCreativeChannelOnKurotubeShowcasing: "Onafhanklike kreatiewe kanaal op KuroTube wat oorspronklike animasie, J-pop-musiekvideos, agter-die-skerms-dokumentêre en eksklusiewe visuele werke vertoon.",
    interactionVisibility: "Interaksie & Sigbaarheid",
    invalidChatRoomName: "Ongeldige kletskamer-naam.",
    invalidReleaseTime: "Ongeldige vrystellingstyd.",
    invalidSeasonForThisSeries: "Ongeldige seisoen vir hierdie reeks.",
    inviteCodeIsInvalidOrExpired: "Uitnodigingskode is ongeldig of verval.",
    inviteCodeUpdated: "Uitnodigingskode opgedateer.",
    isNotSomeoneYouFollowAccept: "is nie iemand wat jy volg nie. Aanvaar boodskapversoek?",
    isTyping: "tik...",
    join: "Sluit Aan",
    joinRequestSentToModerators: "Aansluitversoek na moderators gestuur!",
    joinRequests: "Aansluitversoeke",
    joinRoom: "Sluit by Kamer Aan",
    joinThisCircleFirstToSend: "Sluit eers by hierdie Sirkel aan om boodskappe te stuur.",
    joinedOnOct142025: "Aangesluit op 14 Okt 2025",
    k: "K",
    kickMember: "Skop lid",
    kidsProfileName: "Kinderprofiel-naam...",
    kurotubeStickers: "KuroTube-plakkers",
    kurotubeUser: "KuroTube-gebruiker",
    languageAndSubtitleSupportIsAvailable: "Taal- en onderskrifondersteuning is beskikbaar in Indonesies, Engels (VSA), Engels (VK), Japannees, Koreaans, Mandaryns, Español, Français, Deutsch, Português, Arabies, Thai, Tiếng Việt en Russies.",
    languageAndTrackLabelAreRequired: "Taal- en snitsnit-etiket is vereis.",
    languageCodeIsRequired: "Taalkode is vereis.",
    latest: "Nuutste",
    latestAnimation: "Nuutste Animasie",
    levelTier: "Vlak-vlak",
    library: "Biblioteek",
    liked: "Gelief",
    likedClip: "Geliefde Knipsel",
    likedVideos: "Geliefde videos",
    likedVideos_2: "Geliefde Videos",
    linkCopied: "Skakel gekopieer!",
    linkVideo: "Skakel video",
    links: "Skakels",
    loadingChannel: "Laai Kanaal...",
    loadingCircle: "Laai Sirkel...",
    loadingCircles: "Laai Sirkels...",
    loadingComments: "Laai opmerkings...",
    loadingMemoriesArchive: "Laai herinnering-argief...",
    loadingQuestBoard: "Laai opdragbord...",
    loadingSchedule: "Laai skedule...",
    loadingSeries: "Laai reeks...",
    m: "M",
    managePlaylistsInStudio: "Bestuur Speellyste in Ateljee",
    markAsSpoiler: "Merk as Bederf",
    markCommentAsSpoiler: "Merk opmerking as bederf",
    markWatched: "Merk Gekyk",
    maximum9ImagesPerPost: "Maksimum 9 beelde per plasing.",
    maximumGifFileSizeIs15: "Maksimum GIF-lêergrootte is 15 MB",
    member: "Lid",
    memberBannedFromCircle: "Lid uit Circle verban.",
    memberKicked: "Lid geskop.",
    members: "Lede",
    membersList: "Lede-lys",
    memoriesCategoryFilter: "Herinneringe-kategorie-filter",
    memoriesTimezone: "Herinneringe-tydsone",
    memoryCardIsReadyToShare: "Geheuekaart is gereed om te deel!",
    memoryCardSharingCancelled: "Geheuekaart-deling gekanselleer.",
    message: "Boodskap",
    messageFilteredSmartFilterBlockedWords: "Boodskap gefiltreer (Slim Filter / Geblokkeerde Woorde) — Tik om te wys",
    messageRequestAccepted: "Boodskapversoek aanvaar!",
    messageRequestDeclined: "Boodskapversoek afgekeur.",
    messageUpdated: "Boodskap opgedateer.",
    more: "meer",
    moreInfo: "Meer Inligting",
    moreOptions: "Meer opsies",
    mostRelevant: "Mees relevant",
    mostVideos: "Meeste video's",
    mostViewed: "Mees gekyk",
    music: "Musiek",
    muteChatNotifications: "Demp kletskennisgewings",
    muteRemoved: "Demp verwyder.",
    muteUser: "Demp Gebruiker",
    myCircles: "My Circles",
    myClip: "My Knipsel",
    mySubmissions: "My Indienings",
    new1On1Chat: "Nuwe 1-op-1-klets",
    newCategory: "Nuwe kategorie",
    newCategory_2: "Nuwe Kategorie",
    newCategoryCreated: "Nuwe kategorie geskep!",
    newPlaylist: "Nuwe Snitlys",
    newPost: "Nuwe Plasing",
    newRoom: "Nuwe Kamer",
    newestReleases: "Nuutste vrystellings",
    next: "Volgende",
    nextDate: "Volgende datum",
    nextDay: "Volgende dag",
    nextMonth: "Volgende maand",
    next_2: "Volgende:",
    night: "Nag",
    noCategoriesYetTapNewCategory: "Nog geen kategorieë nie. Tik \"+ Nuwe kategorie\" om een te skep.",
    noChannelCategoriesYet: "Nog geen kanaalkategorieë nie.",
    noChannelsInThisCategoryYet: "Nog geen kanale in hierdie kategorie nie.",
    noCirclesFoundYet: "Nog geen Circles gevind nie",
    noCommentsYetBeTheFirst: "Nog geen opmerkings nie. Wees die eerste om opmerking te lewer!",
    noCommentsYetBeTheFirst_2: "Nog geen opmerkings nie. Wees die eerste!",
    noConversationsInThisTabYet: "Nog geen gesprekke in hierdie oortjie nie.",
    noDiscussionsYet: "Nog geen besprekings nie.",
    noEpisodesAddedToThisSeason: "Nog geen episodes by hierdie seisoen gevoeg nie.",
    noFollowedChannelsYet: "Nog Geen Gevolgde Kanale Nie",
    noHistoryMatchesYourFilters: "Geen geskiedenis stem ooreen met jou filters nie.",
    noLiveStreamsRightNow: "Geen Regstreekse Stroming Nou Nie",
    noMatchingCategories: "Geen ooreenstemmende kategorieë nie.",
    noMatchingSeriesFound: "Geen ooreenstemmende reeks gevind nie.",
    noMessagesYet: "Nog geen boodskappe nie",
    noMessagesYetStartAConversation: "Nog geen boodskappe nie. Begin 'n gesprek of deel jou gunsteling-video!",
    noPostsInThisCategoryYet: "Nog geen plasings in hierdie kategorie nie.",
    noPostsInThisCircleYet: "Nog geen plasings in hierdie Circle nie.",
    noRequestsMatchingThisFilter: "Geen versoeke wat by hierdie filter pas nie.",
    noScheduledEpisodesMatchThisFilter: "Geen geskeduleerde episodes pas by hierdie filter nie.",
    noSpamHarmfulLinksOrUnmarked: "Geen strooipos, skadelike skakels of ongemerkte bederwers nie.",
    noVideos: "Geen Video's Nie",
    noVideosInThisCollectionYet: "Nog geen video's in hierdie versameling nie.",
    noVideosToPlay: "Geen video's om te speel nie",
    noWatchActivityYet: "Nog geen kykaktiwiteit nie.",
    noWatchPartyEventsScheduledYet: "Nog geen Watch Party-geleenthede geskeduleer nie.",
    noWatchlistItemsInThisStatus: "Geen kyklys-items in hierdie status nie.",
    none: "Geen",
    notAuthorizedToDeleteThisMessage: "Nie gemagtig om hierdie boodskap te verwyder nie.",
    notAuthorizedToEditThisPost: "Nie gemagtig om hierdie plasing te wysig nie.",
    notificationPreferenceUpdated: "Kennisgewingvoorkeur opgedateer.",
    off0s: "Af (0s)",
    offAir: "Nie Op Lug Nie",
    oldestReleases: "Oudste vrystellings",
    onKurotube: "op KuroTube",
    onAir: "OP LUG",
    ongoing: "Aan die gang",
    onlyCreatorsOrAdminsCanManage: "Slegs skeppers of administrateurs kan reekse bestuur.",
    onlyTheCircleOwnerCanChange: "Slegs die Circle-eienaar kan moderatorrolle verander.",
    onlyTheCircleOwnerOrModerators: "Slegs die Circle-eienaar of moderators kan hierdie aksie uitvoer.",
    onlyTheClaimerOrAnAdmin: "Slegs die eiser of 'n admin kan hierdie eis vrystel.",
    onlyTheVideoOwnerCanChange: "Slegs die video-eienaar kan bydra-toestemmings verander.",
    onlyTheVideoOwnerOrAn: "Slegs die video-eienaar of 'n admin kan hierdie bydra goedkeur/afkeur.",
    openHistory: "Maak Geskiedenis Oop",
    openVideoDetails: "Maak Videobesonderhede Oop",
    originalPostNotFound: "Oorspronklike plasing nie gevind nie.",
    pauseHistory: "Pouseer Geskiedenis",
    pendingApproval: "Wag op Goedkeuring",
    personalized: "Gepersonaliseer",
    photo: "Foto",
    photoGallery: "Fotogalery",
    pin: "Speld vas",
    pinChat: "Speld klets vas",
    pinPost: "Speld plasing vas",
    planToWatch: "Beplan om te Kyk",
    playAll: "Speel alles",
    playInShorts: "Speel in Shorts",
    playNow: "Speel nou",
    playlistMenu: "Snitlys-kieslys",
    playlistName: "Snitlysnaam...",
    playlistOptions: "Snitlys-opsies",
    playlistTitle: "Snitlystitel",
    playlistsExportedToJson: "Snitlyste na JSON uitgevoer!",
    pleaseSignInFirstToSave: "Meld asseblief eers aan om by kyklys te stoor.",
    pleaseSignInFirstToSubmit: "Meld asseblief eers aan om 'n bydra in te dien.",
    pleaseSignInFirst: "Meld asseblief eers aan.",
    pleaseSignInToFollowThis: "Meld asseblief aan om hierdie reeks te volg.",
    pleaseSignInToMarkEpisodes: "Meld asseblief aan om episodes te merk.",
    pleaseSignInToSubmitA: "Meld asseblief aan om 'n gradering in te dien.",
    pollNotFound: "Peiling nie gevind nie.",
    postContainsSpoilers: "Plasing Bevat Bederwers",
    postContentCannotBeEmpty: "Plasinginhoud kan nie leeg wees nie.",
    postDeleted: "Plasing verwyder.",
    postLinkCopiedToClipboard: "Plasingskakel na knipbord gekopieer",
    postLinkCopied: "Plasingskakel gekopieer!",
    postNewQuest: "Plaas Nuwe Quest",
    postNotFound: "Plasing nie gevind nie.",
    postOptions: "Plasing-opsies",
    postPinnedToTopOfFeed: "Plasing bo-aan voer vasgespeld",
    postPinned: "Plasing vasgespeld.",
    postScheduledForAutomaticPublishing: "Plasing geskeduleer vir outomatiese publisering.",
    postUpdated: "Plasing opgedateer.",
    posting: "Plaas...",
    posts: "Plasings",
    prev: "Vorige",
    previousDate: "Vorige datum",
    previousDay: "Vorige dag",
    previousMonth: "Vorige maand",
    privateApprovalCode: "Privaat (Goedkeuring / Kode)",
    privateFollowingList: "Privaat Volg-lys",
    privateVideos: "Privaat video's",
    profileAndChannelUpdated: "Profiel en kanaal opgedateer!",
    publicInstantJoin: "Openbaar (Onmiddellike Aansluiting)",
    publicOpenForum: "Openbaar • Oop Forum",
    publicVideos: "Openbare video's",
    publish: "Publiseer",
    publishEvent: "Publiseer Geleentheid",
    publishFailed: "Publisering Het Misluk",
    publishRequest: "Publiseer Versoek",
    questBoard: "Quest-bord",
    questClaimReleased: "Quest-eis vrygestel.",
    questClaimedSubmitYourTrack: "Quest geëis! Dien jou snit in.",
    questRequestPublished: "Quest-versoek gepubliseer!",
    quoteRepostPublished: "Aanhaling-herplasing gepubliseer!",
    ratingScoreMustBeBetween1: "Graderingtelling moet tussen 1 en 10 wees.",
    ratings: "graderings",
    recentConversations: "Onlangse Gesprekke",
    recentlyAdded: "Onlangs bygevoeg",
    recentlyFollowed: "Onlangs gevolg",
    recentlySubscribed: "Onlangs ingeteken",
    referenceVideoNotFoundInDatabase: "Verwysingsvideo nie in databasis gevind nie.",
    refreshMemories: "Verfris herinneringe",
    rejectionNote: "Verwerpingsnota:",
    relatedZone: "Verwante Sone",
    releaseCalendar: "Vrystellingskalender",
    releaseScheduleNotFound: "Vrystelling-skedule nie gevind nie.",
    release: "Vrystelling:",
    released: "Vrygestel",
    remind: "Herinner",
    remindMe: "Herinner My",
    reminded: "Herinner",
    reminderEnabledYouWillBeNotified: "Herinnering geaktiveer! Jy sal in kennis gestel word wanneer dit vrygestel word.",
    reminderRemoved: "Herinnering verwyder.",
    reminderTurnedOff: "Herinnering afgeskakel.",
    removeAttachedVideo: "Verwyder aangehegte video",
    removeFromHistory: "Verwyder uit geskiedenis",
    removeFromHistory_2: "Verwyder uit Geskiedenis",
    removeLink: "Verwyder skakel",
    removeNewImage: "Verwyder nuwe beeld",
    removeOption: "Verwyder opsie",
    removedFromWatchHistory: "Uit kykgeskiedenis verwyder",
    removedFromWatchLater: "Uit Kyk Later verwyder",
    reply: "Antwoord",
    replyAdded: "Antwoord bygevoeg",
    replyToMessage: "Antwoord op boodskap",
    replyingTo: "Antwoord op",
    reportCircle: "Rapporteer Circle",
    reportMessage: "Rapporteer boodskap",
    reportPost: "Rapporteer Plasing",
    repost: "Herplaas",
    repostPreview: "Herplasing-voorskou",
    repostedToFeed: "Na voer herplaas!",
    requestDeclined: "Versoek afgekeur.",
    requestNotFound: "Versoek nie gevind nie.",
    requestToJoin: "Versoek om Aan te Sluit",
    resetDraft: "Stel konsep terug",
    resetDraft_2: "Stel Konsep Terug",
    resumeHistory: "Hervat Geskiedenis",
    rsvpCancelled: "RSVP gekanselleer.",
    rules1PerLine: "Reëls (1 per reël)",
    saveChanges: "Stoor Veranderinge",
    saveChannelToCategory: "Stoor kanaal by kategorie",
    saveChannelTo: "Stoor kanaal na...",
    saveToWatchLater: "Stoor na Kyk Later",
    savedOffline: "Vanlyn gestoor",
    savedPlaylistsArePrivate: "Gestoorde Snitlyste Is Privaat",
    savedTitles: "Gestoorde Titels",
    savedToWatchLater: "Na Kyk Later gestoor",
    scheduleAsTimeCapsuleConfidentialUntil: "Schedulering as Tydkapsule (Vertroulik tot ontsluiting)",
    schedulePost: "Schedulering plasing",
    scheduleRelease: "Schedulering Vrystelling",
    scheduleWatchParty: "Schedulering Watch Party",
    searchCategories: "Soek kategorieë",
    searchCategories_2: "Soek kategorieë...",
    searchCategory: "Soek kategorie",
    searchCircleNameOrTopic: "Soek Circle-naam of #onderwerp...",
    searchConversations: "Soek gesprekke",
    searchConversations_2: "Soek gesprekke...",
    searchInChat: "Soek in klets",
    searchKurotubeVideosToAttach: "Soek KuroTube-video's om aan te heg...",
    searchMessagesOrVideoTitles: "Soek boodskappe of videotitels...",
    searchNameOrUsername: "Soek naam of @gebruikersnaam...",
    searchPosts: "Soek plasings",
    searchPostsOrTopics: "Soek plasings of onderwerpe...",
    searchSeriesOrTag: "Soek reeks of #etiket...",
    searchUsersToDm: "Soek gebruikers om DM te stuur...",
    searchVideoOrLanguage: "Soek video of taal...",
    searchVideoTitle: "Soek videotitel...",
    searchVideoTitlesOrCreatorsIn: "Soek videotitels of skeppers in geskiedenis...",
    seasonNotFound: "Seisoen nie gevind nie.",
    seasonTitleIsRequired: "Seisoentitel is vereis.",
    seasonsArchiveWatchlist: "Seisoene-argief & Kyklys",
    selectAVideoForWatchParty: "Kies 'n video vir Watch Party.",
    selectAtLeast1OtherMember: "Kies ten minste 1 ander lid om 'n groepklets te skep.",
    selectOrStartAChat: "Kies of Begin 'n Klets",
    selectVideo: "Kies Video",
    sendMessage: "Stuur boodskap",
    sendRealTime1On1: "Stuur intydse 1-op-1-boodskappe of skep groepe van tot 50 lede met KuroTube-videodeling.",
    sendRoomMessage: "Stuur kamerboodskap",
    seriesCatalog: "Reeks-katalogus",
    seriesNotFound: "Reeks nie gevind nie.",
    seriesSpotlight: "REEKS-KOLLIG",
    seriesTitleIsRequired: "Reekstitel is vereis.",
    seriesLevelDiscussionIsSeparateFrom: "Bespreking op reeksvlak is apart van individuele episode-opmerkings en danmaku.",
    shareAClipAnimeTheoryOr: "Deel 'n knipsel, anime-teorie, of jou volgende opdatering...",
    shareAPreviewTheoryOrNext: "Deel 'n voorskou, teorie, of volgende opdatering...",
    shareAnnouncementsProductionClipsOrQuestions: "Deel aankondigings, produksieknipsels, of vrae...",
    shareLink: "Deel Skakel",
    shareMemoryCard: "Deel geheuekaart",
    sharePost: "Deel plasing",
    shareTheoriesOrSeriesLevelReview: "Deel teorieë of resensie op reeksvlak...",
    shareToDynamicPostsFeed: "Deel na Dinamiese Plasingsvoer",
    shareVideoLink: "Deel Videoskakel",
    shareVideoToChatPost: "Deel Video na Klets / Plasing",
    showAllCategories: "Wys Alle Kategorieë",
    showOrHideSceneStrip: "Wys of versteek toneelstrook",
    shows: "Programme",
    signInToClaimRequests: "Meld aan om versoeke te eis.",
    signInToCreateAPlaylist: "Meld aan om 'n snitlys te skep.",
    signInToCreateASubtitle: "Meld aan om 'n onderskrif-/oorklankversoek te skep.",
    signInToDiscussThisSeries: "Meld aan om hierdie reeks te bespreek.",
    signInToEnableReleaseReminders: "Meld aan om vrystellingsherinneringe te aktiveer.",
    signInToExportFollowedSeries: "Meld aan om gevolgde reeks-kalender uit te voer.",
    signInToFollowThisSeries: "Meld aan om hierdie reeks te volg.",
    signInToLikePosts: "Meld aan om plasings te laaik.",
    signInToManageYourWatchlist: "Meld aan om jou Kyklys te bestuur",
    signInToMarkEpisodeProgress: "Meld aan om episodevordering te merk.",
    signInToRateThisSeries: "Meld aan om hierdie reeks te gradeer.",
    signInToReviewContributions: "Meld aan om bydraes te hersien.",
    signInToSave: "Meld aan om te stoor",
    signInToSaveToWatch: "Meld aan om na Kyk Later te stoor",
    signInToSaveToYour: "Meld aan om na jou kyklys te stoor.",
    signInToSendVideosTo: "Meld aan om video's na direkte of groepkletse te stuur.",
    signInToSharePosts: "Meld aan om plasings te deel.",
    signInToUpvoteRequests: "Meld aan om versoeke op te stem.",
    signInToUpvote: "Meld aan om op te stem.",
    signInToViewFollowedChannels: "Meld Aan om Gevolgde Kanale te Sien",
    signInToVoteInPolls: "Meld aan om in peilings te stem.",
    signInToYourKurotubeAccount: "Meld aan by jou KuroTube-rekening om direkte boodskappe te stuur en by intydse groepkletse aan te sluit.",
    simulcastReleaseCalendar: "Simulcast-vrystellingskalender",
    slowModeSeconds: "Stadige Modus (sekondes)",
    sortBy: "Sorteer volgens",
    start1On1Chat: "Begin 1-op-1-klets",
    startWatchingAnyVideoOrShort: "Begin om enige video of Short te kyk — jou aktiwiteit sal net hier verskyn.",
    startsAt: "Begin om",
    subProfileWithKidFriendlyContent: "Subprofiel met kindvriendelike inhoudsfilter",
    submitTrack: "Dien Snit In",
    subscriptionOptions: "Intekene-opsies",
    subscriptionsExportedToOpml: "Intekene na OPML uitgevoer",
    subscriptionsFeed: "Intekenevoer",
    subtitleDubbingQuestBoard: "Onderskrif- & Oorklank-Quest-bord",
    subtitleFileHasNoValidDialogue: "Onderskriflêer het geen geldige dialoog-aanduidings nie.",
    subtitleFormatMustBeVttSrt: "Onderskrifformaat moet .vtt, .srt, of .ass/.ssa wees.",
    tapAnyHighlightedDateToInspect: "Tik enige uitgeligte datum om vrystellings te bekyk",
    tapCardForProfileFullCatalog: "Tik kaart vir profiel & volle katalogus",
    targetEpisode: "Teiken-episode",
    targetUserNotFound: "Teikengebruiker nie gevind nie.",
    targetVideo: "Teikenvideo",
    targetVideoNotFound: "Teikenvideo nie gevind nie.",
    tellViewersAboutYourChannelAnd: "Vertel kykers van jou kanaal en oplaaiskedule...",
    the15MinutePostEditWindow: "Die 15-minuut-plasingwysigingsvenster het verstryk.",
    theAccountOwnerHasHiddenSaved: "Die rekening-eienaar het gestoorde snitlyste versteek volgens hul privaatheidsvoorkeure.",
    theChannelOwnerHasTemporarilyDisabled: "Die kanaal-eienaar het plasings van volgers tydelik gedeaktiveer.",
    theCreatorDisabledCommunityContributionsFor: "Die skepper het gemeenskapsbydraes vir hierdie video gedeaktiveer.",
    thisRequestHasAlreadyBeenFulfilled: "Hierdie versoek is reeds nagekom.",
    thisUserDoesNotAcceptIncoming: "Hierdie gebruiker aanvaar geen inkomende boodskappe nie.",
    timeCapsule: "Tydkapsule",
    timeCapsuleMode: "Tydkapsule-modus",
    timeCapsuleUnlockTime: "Tydkapsule-ontsluittyd",
    timeCapsuleCommentContentIsLocked: "Tydkapsule-opmerkinginhoud is gesluit tot ontsluittyd.",
    today: "VANDAG",
    toggleWatchlist: "Wissel Kyklys",
    tomorrow1200: "Môre 12:00",
    tonight1900: "Vanaand 19:00",
    topComments: "Top-opmerkings",
    topRated: "Top-gegradeer",
    topic: "Onderwerp",
    topicTag: "Onderwerpetiket",
    totalEpisodes: "Totale Episodes",
    trackType: "Snit-tipe",
    translateComment: "Vertaal opmerking",
    tryChangingYourSearchKeywordsOr: "Probeer jou soek-sleutelwoorde verander of kies die \"Alles\"-filter.",
    unableToOpenConversation: "Kan gesprek nie oopmaak nie.",
    unableToOpenDmConversation: "Kan DM-gesprek nie oopmaak nie.",
    unclaim: "Onteis",
    unfollow: "Ontvold",
    unfollowedSeries: "Reeks ontvolg.",
    unsupportedFormatChoosePngJpgJpeg: "Nie-ondersteunde formaat. Kies .png, .jpg, .jpeg, .heic, of .gif",
    upTo9Images: "Tot 9 beelde",
    uploadImage: "Laai beeld op",
    user: "Gebruiker",
    videoFeed: "Videovoer",
    videoLinkCopied: "Videoskakel gekopieer!",
    videoOptions: "Video-opsies",
    videoRemovedFromWatchHistory: "Video uit kykgeskiedenis verwyder.",
    videoSentToNewChat: "Video na nuwe klets gestuur!",
    videoSharedToConversation: "Video na gesprek gedeel!",
    videoSharedToDynamicPostsFeed: "Video na Dinamiese Plasingsvoer gedeel!",
    videosYouSavedToWatchLater: "Video's wat jy na Kyk Later gestoor het.",
    videosYouWatchWillAutomaticallyAppear: "Video's wat jy kyk, sal outomaties hier verskyn.",
    viewChannel: "Sien Kanaal →",
    viewFullWeeklySchedule: "Sien Volle Weeklikse Skedule",
    viewKurowrapped: "Sien KuroWrapped",
    viewPlaylist: "Sien snitlys",
    viewPlaylistDetails: "Sien snitlysbesonderhede",
    viewSeries: "Sien Reeks",
    viewVideo: "Sien Video",
    viewVideoFeed: "Sien Videovoer",
    viewer: "kyker",
    viewingFollowersList: "Sien volgerslys",
    visual: "Visueel:",
    vote: "Stem",
    votes: "stemme",
    votes_2: "Stemme",
    watchHistory: "Kykgeskiedenis",
    watchHistoryIsEmpty: "Kykgeskiedenis is leeg",
    watchHistoryRecordingPaused: "Kykgeskiedenis-opname gepouseer.",
    watchHistoryRecordingResumed: "Kykgeskiedenis-opname hervat.",
    watchParty: "Watch Party",
    watchPartyEventTitleIsRequired: "Watch Party-geleentheidstitel is vereis.",
    watchPartyScheduleCreated: "Watch Party-skedule geskep!",
    watchSeries: "Kyk Reeks",
    watching: "Kyk",
    watchlist: "Kyklys",
    watchlistCompletion: "Kyklys-voltooiing",
    watchlistStatus: "Kyklys-status",
    watchlistStatus_2: "Kyklys-status",
    watchlistUpdated: "Kyklys opgedateer",
    whenYouWatchAnimeCreateHighlight: "Wanneer jy anime kyk, hoogtepuntknipsels skep, of kentekens vandag ontsluit, sal daardie oomblikke op hierdie datum volgende jaar weer verskyn.",
    wordFilterCommaSeparated: "Woordfilter (komma-geskei)",
    words: "woorde",
    writeAConfidentialMessageForThe: "Skryf 'n vertroulike boodskap vir die toekoms...",
    writeAMessageOrAttachMedia: "Skryf eers 'n boodskap of heg media aan.",
    writeAMessageAttachAnImage: "Skryf 'n boodskap, heg 'n beeld aan, of kies 'n video om te stuur.",
    writeAMessage: "Skryf 'n boodskap...",
    writeAReply: "Skryf 'n antwoord...",
    writeYourPostContentFirst: "Skryf eers jou plasinginhoud",
    yesterday: "Gister",
    you: "Jy",
    youAreBannedFromThisCircle: "Jy is uit hierdie Circle verban.",
    youAreNotAMemberOf: "Jy is nie 'n lid van hierdie gesprek nie.",
    youCannotBlockOrMuteYour: "Jy kan nie jou eie rekening blokkeer of demp nie.",
    youCannotEditThisMessage: "Jy kan nie hierdie boodskap wysig nie.",
    youCannotMessageYourOwnAccount: "Jy kan nie jou eie rekening boodskap stuur nie.",
    youDoNotHavePermissionTo: "Jy het nie toestemming om reekse van 'n ander skepper te wysig nie.",
    youHaveNotSubmittedAnyContributions: "Jy het nog geen bydraes ingedien nie.",
    youLeftTheCircle: "Jy het die Circle verlaat.",
    yourAccountIsCurrentlyRestricted: "Jou rekening is tans beperk.",
    yourAccountIsSuspendedAndCannot: "Jou rekening is opgeskort en kan nie sosiale interaksies uitvoer nie.",
    yourCategory: "Jou kategorie",
    yourCustomPlaylistsAndWatchLater: "Jou persoonlike snitlyste en Kyk Later-versameling.",
    yourRating110: "Jou Gradering (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] bespeur",
    speakerLabelsDetected: " • Sprekeretikette bespeur",
    areAutoDetected: " word outomaties bespeur).",
    atOnce: " op een slag.",
    selectChannelVideo: "-- Kies Kanaalvideo --",
    optional: "(Opsioneel)",
    addEpisodeToSeason: "+ Voeg Episode by Seisoen",
    addOption: "+ Voeg Opsie By",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: lae-latensie regstreekse uitsending direk vanaf kamera met skepper-kamertokens per skepper.",
    msg_100Standard: "100 (Standaard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live of Livepeer Studio: neem RTMP-strome van OBS/mobiele toepassings in en versprei HLS (.m3u8)-URL's na die KuroTube-speler.",
    msg_250Strict: "250 (Streng)",
    msg_3MeanwhileUseThePremiereFeature: "3. Gebruik intussen die Premiere-funksie hierbo vir gesinchroniseerde kykpartytjies met 'n wagkamer en regte regstreekse klets.",
    msg_30QuickTest: "30 (Vinnige Toets)",
    aRevokedApiKeyCannotBe: "'n Herroepe API-sleutel kan nie geroteer word nie. Skep 'n nuwe sleutel.",
    aRevokedWebhookCannotBeRe: "'n Herroepe webhook kan nie weer geaktiveer word nie.",
    aBExperimentStarted: "A/B-eksperiment begin!",
    aBExperiments: "A/B-eksperimente",
    aBExperimentsTitleThumbnail: "A/B-eksperimente (Titel & Duimnael)",
    aVDurationDelta: "A/V-duurdelta",
    accountSuspensionBan: "Rekening-opskorting (Verban)",
    activeEventsOnVideo: "Aktiewe Geleenthede op Video",
    activeThumbnailPreview: "Aktiewe duimnaelvoorskou",
    addCard: "Voeg Kaart By",
    addChapter: "Voeg Hoofstuk By",
    addCharacterVoiceActorMusicLocation: "Voeg karakter-, stemakteur-, musiek-, ligging- & trivia-besonderhede op die tydlyn by",
    addDescription: "Voeg beskrywing by",
    addDetails: "Voeg besonderhede by",
    addEndScreen: "Voeg Eindskerm By",
    addEventToTimeline: "Voeg Geleentheid by Tydlyn",
    addFromGallery: "Voeg uit galery by",
    addOption_2: "Voeg Opsie By",
    addRecordingLocationAndChooseA: "Voeg opnameligging by en kies 'n KuroTube-kategorie-sone",
    addShortsAudio: "Voeg Shorts-klank By",
    addToPlaylist: "Voeg by snitlys",
    addVideoInfoTrivia: "Voeg video-inligting & trivia by",
    addVideoInteractions: "Voeg video-interaksies by",
    addWebhookSubscription: "Voeg Webhook-intekening By",
    additionalEvidenceNoteOptional: "Bykomende Bewysnota (Opsioneel)",
    adminOnly: "Slegs admin.",
    ageRestriction18Only: "Ouderdomsbeperking (slegs 18+)",
    aiContentDisclosed: "AI-inhoud openbaar gemaak",
    allAlbums: "Alle albums",
    allChannelVideos: "Alle Kanaalvideo's",
    allInteractionsDisabled: "Alle interaksies gedeaktiveer",
    allTime: "Alle Tye",
    allVisibility: "Alle Sigbaarheid",
    allowCamera: "Laat Kamera Toe",
    allowCameraAndMicrophoneAccessTo: "Laat kamera- en mikrofoontoegang toe om Shorts-opname te begin.",
    allowCameraAndMicrophoneSoLive: "Laat kamera en mikrofoon toe sodat Regstreekse voorskou aktief bly.",
    allowEmbeddingEmbedOembed: "Laat Inbedding Toe (Inbed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Laat ander skeppers toe om klank of knipsels vir Shorts-remixes te gebruik.",
    allowPartnerCreatorsToCollaborateAnd: "Laat vennootskeppers toe om saam te werk en hierdie video te koppel.",
    allowReactionBarAndFloatingReactions: "Laat reaksiebalk en drywende reaksies langs die videotydlyn toe.",
    allowReactionDuets: "Laat Reaksie-duette Toe",
    allowTheDislikeFeedbackButtonTo: "Laat die hou-nie-van-terugvoerknoppie onder die speler verskyn.",
    allowThisVideoToBeEmbedded: "Laat hierdie video toe om op eksterne werwe ingebed te word via chromeless-inbedding, oEmbed, en RSS.",
    allowViewersToCapturePngWebp: "Laat kykers toe om PNG/WebP-rame vas te lê of kort lusse van hierdie video op te neem.",
    allowViewersToClip560s: "Laat kykers toe om 5-60s-segmente te knip om op 'n Knipsel-bladsy te deel.",
    allowViewersToRecordSideBy: "Laat kykers toe om langs-mekaar- of Beeld-in-Beeld-reaksievideo's op te neem met oorspronklike bronkrediet.",
    allowViewersToSubmitCommunitySubtitles: "Laat kykers toe om gemeenskapsonderskrifte of oorklankbane vir hierdie video in te dien.",
    allowViewersToWriteAndDiscuss: "Laat kykers toe om in die opmerkingsafdeling te skryf en te bespreek.",
    alreadyLiveAiredNow: "Reeds Regstreeks / Nou Uitgesaai",
    alteredOrSyntheticAiContent: "Gewysigde of sintetiese AI-inhoud",
    alternativeVideoResolution: "Alternatiewe videoresolusie",
    alternativeVideoTrackLabel: "Alternatiewe videobaan-etiket",
    anAiUsageDisclosureLabelWill: "'n AI-gebruik-openbaarmakingsetiket sal aan videobesonderhede geheg word.",
    anIssueOccurredWhileLoadingThe: "'n Probleem het voorgekom terwyl die KuroTube Studio-paneel gelaai is.",
    analyticsTimeRange: "Analise-tydreeks",
    analyzingVideo: "Ontleding van video...",
    anyoneCanDiscover: "Enigiemand kan ontdek",
    apiWebhookUsageMetricsLiveData: "API- & Webhook-gebruikstatistieke (Regstreekse Data)",
    apiKeyCreatedSaveItNow: "API-sleutel geskep. Stoor dit nou, want dit word slegs een keer gewys.",
    apiKeyName: "API-sleutelnaam",
    apiKeyNameCannotBeEmpty: "API-sleutelnaam kan nie leeg wees nie.",
    apiKeyNotFoundOrDoes: "API-sleutel nie gevind nie of behoort nie aan jou nie.",
    apiKeyPermanentlyRevoked: "API-sleutel permanent herroep.",
    apiKeyRotatedThePreviousKey: "API-sleutel geroteer. Die vorige sleutel is onmiddellik gedeaktiveer.",
    appealApproved: "Appèl Goedgekeur",
    appealReason: "Appèlrede",
    appealReasonIsRequired: "Appèlrede is vereis.",
    appealRecordNotFound: "Appèlrekord nie gevind nie.",
    appealSentToAdminModerationTeam: "Appèl na Admin-moderasiespan gestuur",
    appears: "Verskyn",
    applyVisibility: "Pas Sigbaarheid Toe",
    applyWinner: "Pas Wenner Toe",
    approvePublishCard: "Keur Goed & Publiseer Kaart",
    approveShow: "Keur Goed & wys",
    asset: "Bate:",
    attachYourChannelVideoOptional: "Heg Jou Kanaalvideo Aan (opsioneel)",
    attributes: "Kenmerke",
    audience: "Gehoor",
    audienceRetentionCurvePerSecond: "Gehoor-behoudkurwe (Per Sekonde)",
    audioDescriptionAd: "Klankbeskrywing (AD)",
    audioDescriptionAdTracksMustBe: "Klankbeskrywing (AD)-bane moet van tipe klank wees.",
    audioDubbingInstrumentalTrack: "Klankoorklank / Instrumentale Baan",
    audioDubbingLanguage: "Klankoorklanktaal",
    audioDubbingTracks: "Klankoorklankbane",
    audioSyncOffsetMilliseconds: "Klanksinkronisasie-afwyking millisekondes",
    audioTrackLabel: "Klankbaan-etiket",
    audioTrackLabelEGEnglish: "Klankbaan-etiket (bv. Engelse Oorklank / Klankbeskrywing)",
    audio: "Klank:",
    auditHistory: "Ouditgeskiedenis",
    authenticationScopes: "Verifikasie & Omvang",
    authenticationIsRequiredToManageThe: "Verifikasie is vereis om die Creator API te bestuur.",
    autoSelectTimerSeconds: "Outo-kies- afteller (Sekondes)",
    avgLatency: "Gem. Latensie",
    avgViews: "gem. kyke",
    avgWatch: "Gem. Kyk:",
    back1Second: "Terug 1 sekonde",
    backFromDescription: "Terug vanaf beskrywing",
    backToStudioCameraGallery: "Terug na Studio-kamera & Galery",
    backdrop: "Agtergrond",
    bearerApiKeyForEndpointTest: "Bearer API-sleutel vir eindpunttoets",
    bestPublishingHours: "Beste Publiseringsure",
    blockDanmakuSender: "Blokkeer danmaku-sender",
    blockUser: "Blokkeer Gebruiker",
    brandSponsorPartnerNameOptional: "Handelsmerk- / Borgvennootnaam (Opsioneel)",
    broadcastPremiereDetails: "Uitsending- & Premièrebesonderhede",
    broadcastTitle: "Uitsendingtitel",
    broadcastTitleCannotBeEmpty: "Uitsendingtitel kan nie leeg wees nie.",
    broadcastVisibility: "Uitsendingsigbaarheid",
    browserWebviewWebrtcSupport: "Blaaier/WebView WebRTC-ondersteuning:",
    bulkChangeVisibility: "Verander sigbaarheid in grootmaat",
    bulkChangeZone: "Verander sone in grootmaat",
    by: "Deur",
    calloutText: "Uitroepteks",
    calls: "oproepe",
    cameraHidden: "Kamera versteek",
    cameraIsNotReadyEnableCamera: "Kamera is nie gereed nie. Aktiveer kameratoestemming om op te neem.",
    camera: "Kamera:",
    cancelCheck: "Kanselleer Kontrole",
    cancelEdit: "Kanselleer Wysiging",
    cancelTimer: "Kanselleer Tydhouer",
    cannotRotateTheSecretOnA: "Kan nie die geheim op \u0027n herroepe webhook roteer nie.",
    cardTargetVideo: "Kaartteiken-video",
    cardsEndScreens: "Kaarte & Eindskerms",
    changeSchedule: "Verander Skedule",
    channelAnalytics: "Kanaalontleding",
    chapter: "Hoofstuk",
    chapterEditorTimeline: "Hoofstukredigeerder (Tydlyn)",
    chapterMarker: "Hoofstukmerker",
    chapterName: "Hoofstuknaam",
    chapterTitle: "Hoofstuktitel",
    checkCancelledYouCanRetryAnytime: "Kontrole gekanselleer. Jy kan enige tyd weer probeer sonder om konsepveranderinge te verloor.",
    checkVideoQualityBeforePublishing: "Kontroleer videokwaliteit voor publikasie",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Kontroleer metadata, duimnael, onderskrif-oorvleueling/spoed, donker videorame en klankvlakke op die toestel voor publikasie. Slegs kritieke probleme blokkeer publikasie; private konsepte kan altyd gestoor word.",
    choiceOptions24Options: "Keuse-opsies (2–4 opsies)",
    chooseARecordingLimitFrom15: "Kies \u0027n opnamelimiet van 15 tot 180 sekondes",
    chooseAVideoFrameOrUpload: "Kies \u0027n videoraam of laai \u0027n pasgemaakte beeld op",
    chooseFileFromDevice: "Kies lêer van toestel...",
    chooseMp3AudioFromDevice: "Kies MP3 / Klank van Toestel",
    chunkedUploadQueue: "Gedeeltelike Oplaai-wagry",
    cleanChannelStatus: "Skoon Kanaalstatus",
    clearLanguageSearch: "Maak taal-soektog skoon",
    clearLocation: "Maak Ligging Skoon",
    clicks: "Klikke:",
    clipLinkCopied: "Knipskakel gekopieer!",
    clipPublished: "Knipsel gepubliseer!",
    clipTitle: "Knipseltitel",
    closeAudioPicker: "Sluit klankkieser",
    closeBroadcastDetails: "Sluit Uitsendingbesonderhede",
    closeDurationModal: "Sluit duur-venster",
    closeKurotubeStudio: "Sluit KuroTube Studio",
    closeLiveBroadcast: "Sluit Regstreekse Uitsending",
    closeLiveModal: "Sluit regstreekse venster",
    closePost: "Sluit Plasing",
    closeShortsCamera: "Sluit Shorts-kamera",
    collaboration: "Samewerking",
    collaborationCommentsClipsReactionDuetRemix: "Samewerking, Opmerkings, Knipsels, Reaksie-duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Kommageskeide merkers (Anime, Aksie...)",
    commentModerationUpdated: "Opmerkingmoderering opgedateer",
    comments: "opmerkings",
    comments_2: "Opmerkings",
    community: "Gemeenskap",
    communityViewerPermissions: "Gemeenskaps- & Kykerstoestemmings",
    communityContributionReviewQueue: "Gemeenskapsbydrae Hersieningswagry",
    communityContributionsSubDub: "Gemeenskapsbydraes (Sub & Dub)",
    communityGuidelinesViolation: "Gemeenskapsriglyne-oortreding",
    communityPostPublished: "Gemeenskapsplasing gepubliseer",
    communityPostPublished_2: "Gemeenskapsplasing gepubliseer!",
    confirmReject: "Bevestig Verwerping",
    connectingDeviceCamera: "Koppel toestelkamera...",
    connectingLiveCamera: "Koppel regstreekse kamera...",
    contentIsIntendedForGeneralAudiences: "Inhoud is bedoel vir algemene gehore, tieners of volwassenes.",
    contributionRejectedWithReasonSentTo: "Bydrae verwerp met rede aan indiener gestuur.",
    contributor: "Bydraer:",
    controlWhoCanSeeThisVideo: "Beheer wie hierdie video kan sien",
    copiedToClipboard: "Na knipbord gekopieer",
    copy: "Kopieer",
    copyClipLink: "Kopieer Knipskakel",
    copyCurl: "Kopieer cURL",
    copyTheLinkAboveManually: "Kopieer die skakel hierbo handmatig.",
    correct: "Korrek",
    couldNotDecodeInThisBrowser: "Kon nie in hierdie blaaier dekodeer nie",
    coverImageUrl: "Omslagbeeld-URL",
    createATitleTypeToMention: "Skep \u0027n titel (tik @ om \u0027n kanaal te noem)",
    createAVertical916Upload: "Skep \u0027n vertikale 9:16-oplaai",
    createClip: "Skep Knipsel",
    createClip560s: "Skep Knipsel (5–60s)",
    createCommunityPost: "Skep Gemeenskapsplasing",
    createNewApiKey: "Skep Nuwe API-sleutel",
    createNewPlaylist: "Skep Nuwe Speellys",
    createNewSeries: "Skep Nuwe Reeks",
    createPost: "Skep Plasing",
    creating: "Skep...",
    creatorApiRestEndpointTester: "Skepper-API REST-eindpunttoetser",
    creatorApiWebhooksIntegrationAnalytics: "Skepper-API, Webhooks & Integrasie-ontleding",
    creatorChannelNotFoundForThis: "Skepperkanaal nie vir hierdie rekening gevind nie.",
    creatorOriginalWork: "Skepper se Oorspronklike Werk",
    creatorStudioMenu: "Skepperstudio-kieslys",
    critical: "Kritiek",
    criticalIssuesFoundDuringPreFlight: "Kritieke probleme gevind tydens Pre-Flight QA-kontrole.",
    customThumbnailPngJpgWebp: "Pasgemaakte duimnael (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku-moderering opgedateer",
    decisionPointBranch: "Beslissingspunt (Tak)",
    decisionTypeToAppeal: "Beslissingstipe om te appelleer",
    declarePaidSponsorshipsOrBrandPartnerships: "Verklaar betaalde borgskappe of handelsmerkvennootskappe",
    defaultPublicationZone: "Standaard Publikasiesone",
    deleteCard: "Vee kaart uit",
    deleteChapter: "Vee hoofstuk uit",
    deleteCommunityPost: "Vee gemeenskapsplasing uit",
    deleteEndScreen: "Vee eindskerm uit",
    deletePlaylist: "Vee speellys uit",
    deletePost: "Vee plasing uit",
    deleteSelected: "Vee Geselekteerdes Uit",
    deleteSeries: "Vee Reeks Uit",
    deleteVideo: "Vee video uit",
    delta: "Delta",
    devicePhoto: "Toestelfoto",
    directViewersToOtherEpisodesOr: "Lei kykers na ander episodes of video\u0027s op jou kanaal",
    disableC: "Deaktiveer C",
    displayFloatingLiveCommentsDirectlyOver: "Vertoon drywende regstreekse opmerkings direk oor die videospeler.",
    doNotAttachAVideo: "Moenie \u0027n video aanheg nie",
    doesNotMeetTrackQualityStandards: "Voldoen nie aan snitkwaliteitstandaarde nie.",
    donTShowThisVideoTo: "Moenie hierdie video aan kykers onder 18 wys nie.",
    draft: "KONSEP",
    draftHidden: "Konsep (Versteek)",
    draftSaved: "Konsep gestoor",
    dragClipEnd: "Sleep knipsel-einde",
    dragClipStart: "Sleep knipsel-begin",
    dragTheScrubberToPreviewLyrics: "Sleep die skropper om liriektydsberekening te voorskou...",
    dubbedAlternativeVersion: "Gedoopte / Alternatiewe Weergawe",
    eGOriginalWorkLicensePermission: "bv. oorspronklike werk lisensie-toestemming of knipselkonteks",
    edit: "Wysig",
    editApprove: "Wysig & Keur Goed",
    editApproveXRaySuggestion: "Wysig & Keur X-Ray-voorstel Goed",
    editTracks: "Wysig & Snitte",
    editStreamDetails: "Wysig stroombesonderhede",
    editThumbnail: "Wysig duimnael",
    editVideoThumbnail: "Wysig video-duimnael",
    editXRayCard: "Wysig X-Ray-kaart",
    effects: "Effekte",
    enableADisclosureLabelIfVisuals: "Aktiveer \u0027n openbaarmakingsetiket as beeldmateriaal, stemme of realistiese tonele met AI gegenereer is.",
    enableCameraMicrophone: "Aktiveer Kamera & Mikrofoon",
    enableIfTheVideoCoversPlot: "Aktiveer as die video storielyn-eindes dek; kykers met Spoiler Guard geaktiveer sal \u0027n waarskuwing kry voor hulle voorskoue/opmerkings sien.",
    end: "Einde",
    endScreenTargetVideo: "Eindskerm-teikenvideo",
    endScreens: "Eindskerms",
    endpointsCopyExamples: "Eindpunte & Kopieervoorbeelde",
    enterAtLeast2PollOptions: "Voer ten minste 2 peilingopsies in.",
    enterBroadcastOrPremiereTitle: "Voer uitsending- of première-titel in...",
    episodeAddedToSeason: "Episode by seisoen gevoeg!",
    episodeTitle: "Episode-titel",
    errorsRateLimit: "Foute / Tempolimiet",
    eventType: "Gebeurtenistipe",
    events: "Gebeurtenisse:",
    exampleEpicClimaxBattleMoment: "Voorbeeld: Epiese klimaks-gevegsmoment!",
    exampleNewEpisodeQACasual: "Voorbeeld: Nuwe Episode V&A, Gemaklike Gesels...",
    exampleStudioAnimediaId: "Voorbeeld: Studio Animedia ID",
    experiments: "eksperimente",
    explainWhyThisModerationDecisionShould: "Verduidelik waarom hierdie modereringsbesluit heroorweeg moet word...",
    failedToAddEpisode: "Kon nie episode byvoeg nie.",
    failedToAddSeason: "Kon nie seisoen byvoeg nie.",
    failedToApplyBulkAction: "Kon nie grootmaataksie toepas nie.",
    failedToApplyWinner: "Kon nie wenner toepas nie.",
    failedToApproveContribution: "Kon nie bydrae goedkeur nie.",
    failedToCopyText: "Kon nie teks kopieer nie.",
    failedToCreateApiKey: "Kon nie API-sleutel skep nie.",
    failedToCreateClip: "Kon nie knipsel skep nie.",
    failedToCreatePlaylist: "Kon nie speellys skep nie.",
    failedToCreateSeries: "Kon nie reeks skep nie.",
    failedToCreateWebhook: "Kon nie webhook skep nie.",
    failedToDeletePlaylist: "Kon nie speellys uitvee nie.",
    failedToDeletePost: "Kon nie plasing uitvee nie.",
    failedToDeleteSeries: "Kon nie reeks uitvee nie.",
    failedToDeleteTrack: "Kon nie snit uitvee nie.",
    failedToDeleteXRayCard: "Kon nie X-Ray-kaart uitvee nie.",
    failedToGenerateAiSubtitles: "Kon nie AI-onderskrifte genereer nie.",
    failedToImportShortVideo: "Kon nie Short-video invoer nie.",
    failedToLoadStudioApiData: "Kon nie Studio-API-data laai nie.",
    failedToLoadStudioManagementData: "Kon nie studiobestuursdata laai nie.",
    failedToModerateComment: "Kon nie opmerking modereer nie.",
    failedToModerateDanmaku: "Kon nie danmaku modereer nie.",
    failedToPrepareVideoDraft: "Kon nie videokonsep voorberei nie.",
    failedToProcessGalleryVideo: "Kon nie galeryvideo verwerk nie.",
    failedToProcessSuggestion: "Kon nie voorstel verwerk nie.",
    failedToProcessXRaySuggestion: "Kon nie X-Ray-voorstel verwerk nie.",
    failedToPublishPost: "Kon nie plasing publiseer nie.",
    failedToReachWebhookEndpointCheck: "Kon nie webhook-eindpunt bereik nie (kontroleer CORS / bedienerverbinding).",
    failedToReadVideoFileMetadata: "Kon nie videolêer-metadata lees nie.",
    failedToRejectContribution: "Kon nie bydrae verwerp nie.",
    failedToReorderCards: "Kon nie kaarte herrangskik nie.",
    failedToRevokeApiKey: "Kon nie API-sleutel herroep nie.",
    failedToRevokeWebhook: "Kon nie webhook herroep nie.",
    failedToRollbackToBaseline: "Kon nie na basislyn terugrol nie.",
    failedToRotateApiKey: "Kon nie API-sleutel roteer nie.",
    failedToRotateWebhookSecret: "Kon nie webhook-geheim roteer nie.",
    failedToRunPreFlightQa: "Kon nie Pre-Flight QA-media-analise uitvoer nie.",
    failedToSaveABExperiment: "Kon nie A/B-eksperiment stoor nie.",
    failedToSaveInteractiveEvent: "Kon nie interaktiewe gebeurtenis stoor nie.",
    failedToSaveLyrics: "Kon nie lirieke stoor nie.",
    failedToSaveReleaseSchedule: "Kon nie vrystellingskedule stoor nie.",
    failedToSaveShortRecording: "Kon nie Short-opname stoor nie.",
    failedToSaveVideoChanges: "Kon nie videoveranderinge stoor nie.",
    failedToSaveXRayCard: "Kon nie X-Ray-kaart stoor nie.",
    failedToSaveXRayEdit: "Kon nie X-Ray-wysiging stoor nie.",
    failedToSubmitAppeal: "Kon nie appèl indien nie.",
    failedToTriggerWebhookEvent: "Kon nie webhook-gebeurtenis aktiveer nie.",
    failedToUpdateExperimentStatus: "Kon nie eksperimentstatus opdateer nie.",
    failedToUpdateStatus: "Kon nie status opdateer nie.",
    failedToUpdateWebhookStatus: "Kon nie webhook-status opdateer nie.",
    failedToUploadTrack: "Kon nie snit oplaai nie.",
    failedToUploadVideoFile: "Kon nie videolêer oplaai nie.",
    filterAnalyticsVideo: "Filter ontledingsvideo",
    filterAttachedTracksList: "Filter aangehegte snitte-lys",
    filterLanguages: "Filter tale...",
    filterThumbnailTranslationsList: "Filter duimnaelvertalings-lys",
    filterTracks: "Filter snitte...",
    filterVideoType: "Filter videotipe",
    filterVisibility: "Filter sigbaarheid",
    filters: "Filters",
    fixSuggestion: "Herstelvoorstel:",
    flip: "Omkeer",
    forward1Second: "Spoel 1 sekonde vorentoe",
    frameLoopCapture: "Raam- & Lusvaslegging",
    frameSamplingUnsupportedCorsBlocked: "Raamsteekproefneming nie ondersteun nie / CORS geblokkeer",
    generatingThumbnailSprite: "Genereer duimnael & sprite...",
    goLive: "Gaan Regstreeks",
    h: "h",
    heart: "Hart",
    hidden: "Versteek",
    hideDraft: "Versteek konsep",
    homeCardPreview: "Tuisbladkaart-voorskou",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Ek het die nie-kritieke waarskuwings hieronder nagegaan en wil steeds toelaat dat hierdie video gepubliseer word.",
    importLrcVttFileToPreview: "Voer .LRC / .VTT-lêer in om te voorskou",
    impressions: "Vertonings:",
    inClientWebviewSpaModeHttp: "In kliënt-WebView/SPA-modus gebruik HTTP POST-aflewerings na eksterne eindpunte direkte fetch en is onderhewig aan die bestemmingseindpunt se CORS-beleid. In Cloud Functions-ontplooiings loop aflewerings bediener-tot-bediener sonder CORS-limiete.",
    inVideoCards: "In-video-kaarte",
    indonesianDubbing: "Indonesiese Nasinkronisering",
    integrationNameEGObsAutomation: "Integrasienaam (bv. OBS-outomatisering)",
    interactiveEventSaved: "Interaktiewe gebeurtenis gestoor!",
    interactiveTimelineEditor: "Interaktiewe Tydlynredigeerder",
    interactiveVideoBranchingQuizPoll: "Interaktiewe Video (Vertakking, Vasvra, Peiling)",
    interactiveVideoAnalytics: "Interaktiewe Video-ontleding",
    intro: "Inleiding",
    invalidFile: "Ongeldige lêer.",
    invalidShortVideoFormat: "Ongeldige Short-videoformaat.",
    isThisVideoMadeForKids: "Is hierdie video vir kinders gemaak? (Vereis)",
    issueApiKey: "Reik API-sleutel Uit",
    jumpSec: "Spring (sek)",
    kuroAnalytics: "Kuro-ontleding",
    kurotubeCreator: "KuroTube-skepper",
    kurotubeCreatorChannel: "KuroTube-skepperkanaal.",
    kurotubeGuest: "KuroTube-gas",
    kurotubeStudioEncounteredAnError: "KuroTube Studio het \u0027n Fout Teëgekom",
    kurotubeStudioManagementTools: "KuroTube Studio-bestuursgereedskap",
    kurotubeStudioModes: "KuroTube Studio-modusse",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio vertoon slegs regte statistieke van jou kyke, kyktyd, opmerkings en intekeninge. Laai jou video\u0027s op en kyk daarna om telemetrie te begin opneem.",
    kurotubeZoneCategory: "KuroTube-sone / Kategorie",
    last30Days: "Laaste 30 Dae",
    last7Days: "Laaste 7 Dae",
    last90Days: "Laaste 90 Dae",
    lastUsed: "Laas gebruik:",
    licenseDistributionRights: "Lisensie- & Verspreidingsregte",
    lighting: "Beligting",
    likes: "laaiks",
    limit: "Limiet",
    liveAudio: "Regstreekse Klank",
    liveInteractionModerationSyncedSettings: "Regstreekse Interaksie & Moderering (Gesinchroniseerde Instellings)",
    liveReadinessPremiereSchedule: "Regstreekse Gereedheid & Première-skedule",
    liveStreamingStatus: "Regstreekse Stroomstatus",
    liveTelemetryStatisticalVerdict: "Regstreekse Telemetrie & Statistiese Uitspraak",
    location: "Ligging",
    locationContentZone: "Ligging & Inhoudsone",
    locationZone: "Ligging • Sone",
    lyricsJapanese: "Lirieke (Japannees)",
    lyricsContentOrFileIsEmpty: "Liriekinhoud of -lêer is leeg.",
    lyricsLabelEGRomajiEnglish: "Liriek-etiket (bv. Romaji + Engelse Vertaling)",
    lyricsLanguage: "Liriektaal",
    lyricsTrackLabel: "Lirieksnit-etiket",
    madeForKids: "Gemaak vir Kinders",
    madeSpecificallyForKids: "Spesifiek vir Kinders Gemaak",
    mainThumbnail: "Hoofduimnael",
    manageContentPlaylists: "Bestuur Inhoud & Speellyste",
    manageInteractionsCollaboration: "Bestuur Interaksies & Samewerking",
    manageSha256HashedApiKeys: "Bestuur SHA-256-gehashde API-sleutels, tempobeperkte REST-eindpunte en HMAC-SHA256-ondertekende webhooks.",
    manageStudio: "Bestuur Studio",
    markAsInstrumentalTrackFor1: "Merk as Instrumentele Snit (vir 1-tik Karaoke-modus)",
    markAsSpoilerFollowsSpoilerGuard: "Merk as Bederf (volg Spoiler Guard-reëls)",
    markClipAsSpoiler: "Merk Knipsel as Bederf",
    markThisVideoAsGreatFor: "Merk hierdie video as uitstekend vir taal-oefening met Studiemodus, onderskrif-woordeskatvaslegging & lynlus.",
    markVideoAsSpoilerHeavy: "Merk Video as Bederf-swaar",
    max3ThumbnailVariants2Title: "Maks 3 duimnaelvariante & 2 titelvariante • 95% Z-toets-betekenisvolheid + behoud-reling",
    maxRetries: "Maks herprobeer:",
    mediaMetadataCheckBeforePublishing: "Media- & metadata-kontrole voor publikasie",
    mentionChannel: "Noem kanaal",
    messageCannotBeEmpty: "Boodskap kan nie leeg wees nie.",
    mic: "Mik",
    microphoneMuted: "Mikrofoon gedemp",
    minSamplesVariant: "Min monsters/variant:",
    moderationWarning: "Modereringswaarskuwing",
    more: "Meer",
    moveDown: "Skuif af",
    moveUp: "Skuif op",
    moveZone: "Skuif Sone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV of MKV • Open outomaties Voeg besonderhede-skerm",
    multiPartSeries: "Meerdelige Reeks",
    mute: "Demp",
    muted: "Gedemp",
    myVideoContainsPaidPromotion: "My video bevat betaalde promosie",
    newApiKeyShownOnceOnly: "Nuwe API-sleutel (Word Slegs Een Keer Gewys)",
    newEpisodeDraftViaApi: "Nuwe Episode-konsep via API",
    newPlaylistName: "Nuwe speellysnaam",
    newPlaylistVisibility: "Nuwe speellys-sigbaarheid",
    newSeries: "Nuwe Reeks",
    newShort: "Nuwe Short",
    newUpdateFromKurotubeStudio: "Nuwe opdatering van KuroTube Studio!",
    newUpload: "Nuwe Oplaai",
    newUploadsAndInteractionsAreDisabled: "Nuwe oplaaiings en interaksies is gedeaktiveer totdat \u0027n Admin jou appèl goedkeur.",
    newVideo: "Nuwe Video",
    noActiveABExperimentsYet: "Nog geen aktiewe A/B-eksperimente nie. Open die videoredigeerder in My Video\u0027s om varianttoetsing te begin.",
    noApiKeysYetCreateYour: "Nog geen API-sleutels nie. Skep jou eerste sleutel hierbo om toegang tot Skepper-REST-eindpunte te kry.",
    noChaptersYetClickAddChapter: "Nog geen hoofstukke nie. Klik Voeg Hoofstuk By om videosegmente te verdeel.",
    noCommentsOnYourVideosYet: "Nog geen opmerkings op jou video\u0027s nie.",
    noCommunityPostsForYourChannel: "Nog geen gemeenskapsplasings vir jou kanaal nie.",
    noCommunityXRaySuggestionsAwaiting: "Geen gemeenskaps-X-Ray-voorstelle wat op hersiening wag nie.",
    noCompletePlaybackSessionsYetTo: "Nog geen volledige terugspeelsessies om \u0027n behoudkurwe te bou nie. Kyk een van jou video\u0027s op die Kyk-bladsy vir \u0027n paar sekondes om regte monsters op te neem.",
    noDanmakuOnYourVideosYet: "Nog geen danmaku op jou video\u0027s nie.",
    noEndScreenVideoRecommendationsYet: "Nog geen eindskerm-video-aanbevelings nie.",
    noIncomingContributionsForYourVideos: "Nog geen inkomende bydraes vir jou video\u0027s nie.",
    noInteractiveCardsScheduledAtAny: "Nog geen interaktiewe kaarte op enige tydstempel geskeduleer nie.",
    noInteractiveEventsDecisionQuizPoll: "Nog geen interaktiewe gebeurtenisse (Besluit/Vasvra/Peiling) of kykerreaksies aangeteken nie.",
    noInteractiveEventsYet: "Nog geen interaktiewe gebeurtenisse nie.",
    noMatchingChannelsFound: "Geen ooreenstemmende kanale gevind nie.",
    noPlaylistsYetCreateYourFirst: "Nog geen speellyste nie. Skep jou eerste speellys hieronder.",
    noPremiereSchedulesYet: "Nog Geen Première-skedules Nie",
    noRealAnalyticsDataYet: "Nog Geen Regte Ontledingsdata Nie",
    noSavedPlaylistsYet: "Nog geen gestoorde speellyste nie.",
    noSessionRecordsInThisCategory: "Nog geen sessie-rekords in hierdie kategorie nie.",
    noValidLyricsTimestampsFoundUse: "Geen geldige liriek-tydstempels gevind nie (gebruik LRC [mm:ss.xx] of VTT-formaat).",
    noValidSubtitleTimeCuesFound: "Geen geldige onderskrif-tydseine gevind nie (ondersteun VTT, SRT, ASS).",
    noVideosInThisFilter: "Geen Video\u0027s in Hierdie Filter Nie",
    noVideosOnThisChannelYet: "Nog geen video\u0027s op hierdie kanaal nie",
    noWebhookEventDeliveriesYet: "Nog geen webhook-gebeurtenisaflewerings nie.",
    noXRayCardSuggestionsSubmitted: "Nog geen X-Ray-kaartvoorstelle vir jou video\u0027s ingedien nie.",
    noXRayCardsForThis: "Nog geen X-Ray-kaarte vir hierdie video nie.",
    noItIsNotMadeFor: "Nee, dit is nie vir kinders gemaak nie",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express-webhook HMAC-SHA256-verifikasie",
    nonCriticalWarningsAcknowledgedVideoIs: "Nie-kritieke waarskuwings erken. Video is gereed om te publiseer.",
    officialAnimatedSeries: "Amptelike geanimeerde reeks.",
    on: "AAN",
    onlyAdminsOrModeratorsCanExecute: "Slegs Admins of Moderators kan modereringsaksies uitvoer.",
    onlyAdminsOrModeratorsCanProcess: "Slegs Admins of Moderators kan appèlle verwerk.",
    onlyTheSha256HashIs: "Slegs die SHA-256-hash word in die databasis gestoor. Roteer die sleutel as dit verlore raak.",
    openAnyVideoInTheContent: "Open enige video in die Inhoud- of Wysig & Snitte-oortjie, stel dan Sigbaarheid op Geskeduleer / Première.",
    openQa: "Open QA",
    openWaitingRoom: "Open Wagkamer",
    option: "Opsie",
    optionalImageUrlHttpsOr: "Opsionele beeld-URL (https://... of ./...)",
    optionalLinkHttpsOrWatch: "Opsionele skakel (https://... of /watch/...)",
    orient: "Oriënteer",
    originalVideoLanguage: "Oorspronklike Videotaal",
    paidPromotionBrand: "Betaalde promosie & handelsmerk",
    pasteYourBearerApiKeyKrt: "Plak jou Bearer API-sleutel (krt_live_...)",
    pathsCompleted: "paaie voltooi",
    pause: "Pouse",
    paused: "Gepouseer",
    percentageOfViewersRetainedUpTo: "Persentasie kykers wat tot elke tydstempel behou is, gebaseer op regte terugspeelmonsters.",
    personalizedAdsCertainFeaturesWillBe: "Gepersonaliseerde advertensies & sekere kenmerke sal vir kinderveiligheid beperk word.",
    pick: "Kies",
    pickAQuickPhotoOrUpload: "Kies \u0027n vinnige foto of laai uit galery op:",
    pickDeviceVideo: "Kies Toestelvideo",
    pickVideoFromGalleryDeviceStorage: "Kies video uit galery / toestelberging",
    playlistCreated: "Speellys geskep",
    playlistDeleted: "Speellys uitgevee",
    playlistNameEGEpisodes1: "Speellysnaam (bv. Episodes 1-12-versameling)",
    playlistNameEGFavoriteAnime: "Speellysnaam (bv. Gunsteling Anime 2026)",
    playlistTitleCannotBeEmpty: "Speellystitel kan nie leeg wees nie.",
    playlistVisibility: "Speellys-sigbaarheid",
    pleaseSignInFirstToAccess: "Meld asseblief eers aan om toegang tot KuroTube Studio te kry.",
    pleaseWriteYourAppealReasonFirst: "Skryf asseblief eers jou appèlrede.",
    poll: "Peiling",
    pollOptions: "Peilingopsies",
    popularChoicePaths: "Gewilde Keusepaaie:",
    post: "Plasing",
    postAttachment: "Plasing-aanhangsel",
    postDeleted: "Plasing uitgevee",
    practice: "Oefen",
    practiceMode: "OEFENMODUS",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA-analise gekanselleer. Videokonsep bly veilig.",
    preFlightQaCompletedWithSome: "Pre-Flight QA voltooi met \u0027n paar nie-kritieke waarskuwings.",
    preFlightQaReady: "Pre-Flight QA Gereed",
    prePublishPreFlightQa: "Pre-publiseer Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Première-video\u0027s het \u0027n aftel-wagkamer en intydse regstreekse gesels voor terugspeel begin.",
    premieresScheduledReleases: "Premières & Geskeduleerde Vrystellings",
    preparingAddDetailsScreen: "Berei Voeg besonderhede-skerm voor...",
    preparingThumbnails: "Berei duimnaels voor...",
    preview: "Voorskou",
    previewFrom: "Voorskou van",
    primaryThumbnailDefault: "Primêre Duimnael (Standaard)",
    private: "Privaat",
    privateVideoDraftTitle: "Privaat videokonsep-titel",
    privateDraft: "privaat/konsep",
    proposer: "Voorsteller:",
    public: "publiek",
    public_2: "Publiek",
    publicCommunityCircleFeed: "Publiek • Gemeenskaps- & Kringvoer",
    publishClip: "Publiseer Knipsel",
    publishPost: "Publiseer Plasing",
    publishVideosToCompareReleaseHour: "Publiseer video\u0027s om vrystellingsuur-prestasie te vergelyk.",
    published: "Gepubliseer",
    publishing: "Publiseer...",
    qaReportIsStaleReRun: "QA-verslag is verouderd • Voer weer uit voor publikasie",
    questionOrInteractiveChoicePrompt: "Vraag of interaktiewe keuse-aanvraag...",
    queueHistory: "Wagry & Geskiedenis",
    quizAccuracy: "Vasvra-akkuraatheid:",
    quizAnswerExplanationShownAfterViewer: "Vasvra-antwoordverduideliking gewys nadat kyker geantwoord het...",
    quotaOnDeviceProcessing: "Kwota & Op-toestel-verwerking",
    range: "reeks",
    range15180Seconds: "reeks 15–180 sekondes",
    rateLimitErrorSchemaWebhookHmac: "Tempolimiet, Foutskema & Webhook HMAC-verifikasie",
    reRunQa: "Voer QA Weer Uit",
    readyToEditDetails: "Gereed om besonderhede te wysig",
    readyToSaveOnUploadSave: "Gereed om te stoor by Oplaai/Stoor",
    realMultiViewerLiveStreamingIs: "Regte multi-kyker regstreekse stroming word nie in hierdie plaaslike WebView-omgewing gesimuleer of vervals nie, want RTMP/HLS- of WebRTC-uitsending vereis \u0027n eksterne inneem-bediener en SFU/CDN.",
    realTimeAnalytics: "Intydse Ontleding",
    realTimeDanmaku: "Intydse Danmaku",
    realTimeTimelineReactions: "Intydse Tydlynreaksies",
    reason: "Rede:",
    recentContent: "Onlangse Inhoud",
    recommendedProductionIntegrationOptions: "Aanbevole Produksie-integrasie-opsies:",
    recordingOutputIsEmptyMakeSure: "Opname-uitset is leeg. Maak seker die kamera is aktief of voer \u0027n video uit galery in.",
    redeliverySucceeded: "Heraflewering het geslaag!",
    refreshAnalytics: "Herlaai ontleding",
    regardlessOfYourLocationYouAre: "Ongeag jou ligging, is jy wetlik verplig om aan die Children\u0027s Online Privacy Protection Act (COPPA) & KuroTube-gemeenskapsriglyne te voldoen.",
    regardlessOfYourLocationYouRe: "Ongeag jou ligging, is jy wetlik verplig om aan die Children\u0027s Online Privacy Protection Act (COPPA) te voldoen. Sê vir ons of jou inhoud vir kinders gemaak is.",
    regularVideo: "Gewone Video",
    releaseScheduleAddedToCalendar: "Vrystellingskedule by Kalender gevoeg!",
    reload: "Herlaai",
    reloadStudio: "Herlaai Studio",
    remixCreation: "Remix-skepping",
    removeAudio: "Verwyder Klank",
    removeFromQueue: "Verwyder uit wagry",
    removeImage: "Verwyder beeld",
    removePoll: "Verwyder Peiling",
    replace: "Vervang",
    reportNotFound: "Verslag nie gevind nie.",
    reselectFile: "Kies lêer weer",
    responses: "reaksies",
    restrictCertainChatFeaturesPerCoppa: "Beperk sekere geselsfunksies volgens COPPA-beleid",
    resume: "Hervat",
    retouch: "Retoucheer",
    retry: "Probeer Weer",
    retryFailed: "Herprobeer het misluk.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Wag sekondes wanneer HTTP 429 RATE_LIMITED teruggestuur word",
    reviewCommunitySubtitlesDubbingAndX: "Hersien gemeenskaps-onderskrifte, nasinkronisering en X-Ray-inligtingskaartvoorstelle voor publikasie na die kykbladsy.",
    reviewerNote: "Hersienersnota:",
    revoked: "Herroep",
    rollbackBaseline: "Rol Terug na Basislyn",
    rotate: "Roteer",
    rotateSecret: "Roteer Geheim",
    rtcpeerconnectionAvailable: "RTCPeerConnection Beskikbaar",
    runABTest: "Voer A/B-toets Uit",
    running: "Loop...",
    s: "s",
    savePublishCard: "Stoor & Publiseer Kaart",
    savePublishLyricsTrack: "Stoor & Publiseer Lirieksnit",
    saveCardChanges: "Stoor Kaartveranderinge",
    saveDraft: "Stoor Konsep",
    saveNewSeries: "Stoor Nuwe Reeks",
    savePlaylist: "Stoor Speellys",
    savePrivateDraft: "Stoor Privaat Konsep",
    saveSchedule: "Stoor Skedule",
    saveSettings: "Stoor Instellings",
    saveThisVideoToYourChannel: "Stoor hierdie video in jou kanaal se speellysversameling of reeks",
    saveWebhook: "Stoor Webhook",
    sceneContextDescription: "Toneelkonteks-beskrywing...",
    schedulePremiere: "Skeduleer & Première",
    scheduleEpisodeRelease: "Skeduleer Episode-vrystelling",
    scheduleLatestVideoAsPremiere: "Skeduleer Nuutste Video as Première",
    scheduleNotSet: "Skedule nie gestel nie",
    scheduled: "Geskeduleer",
    scheduledReleaseTime: "Geskeduleerde vrystellingstyd",
    scheduledReleaseTime_2: "Geskeduleerde Vrystellingstyd",
    sdhDeafHohSfxSpeakers: "SDH (Doof/HoH: [SFX] & Sprekers)",
    sdhTracksMustBeOfType: "SDH-snitte moet van tipe onderskrif wees.",
    searchAiCaptionTargetLanguage: "Soek AI-onderskrif-teikentaal...",
    searchOrTypeCityCountryE: "Soek of tik stad / land (bv. Tokio, Japan)",
    searchVideoTitleOrZone: "Soek videotitel of sone...",
    searchingChannels: "Soek kanale...",
    seasonsFor: "Seisoene vir",
    sec: "sek",
    second: "Tweede",
    secondsBeforeEnd: "Sekondes voor einde",
    select916ShortsVideo: "Kies 9:16 Shorts-video",
    selectASeasonAndVideoFirst: "Kies eers \u0027n seisoen en video.",
    selectAValidScheduledBroadcastTime: "Kies \u0027n geldige geskeduleerde uitsendingstyd.",
    selectAnImageFilePngJpg: "Kies \u0027n beeldlêer (PNG/JPG/WebP) vir die duimnael.",
    selectAnImageFilePngJpg_2: "Kies \u0027n beeldlêer (PNG/JPG/WebP) vir duimnaelvertaling.",
    selectAtLeastOneValidApi: "Kies ten minste een geldige API-toestemmingsomvang.",
    selectAtLeastOneWebhookEvent: "Kies ten minste een webhook-gebeurtenistipe.",
    selectAudience: "Kies gehoor",
    selectFiles: "Kies Lêers",
    selectHd169VideoFile: "Kies HD / 16:9-videolêer van toestel",
    selectLanguageForThumbnailTranslation: "Kies taal vir duimnaelvertaling",
    selectManually: "Kies Handmatig",
    selectMultiPartEpisodes: "Kies Meerdelige Episodes",
    selectRemovedVideo: "Kies Verwyderde Video",
    selectRestEndpoint: "Kies REST-eindpunt",
    selectVideoFile: "Kies videolêer",
    selectVideoFilesToUpload: "Kies videolêers om op te laai",
    selected: "gekies",
    seriesDeleted: "Reeks uitgevee.",
    seriesId: "Reeks-ID",
    seriesTitleEGAzureHorizon: "Reekstitel (bv. Azure Horizon)",
    sessions: "sessies",
    setAsPremiere: "Stel as Première",
    setTitleVisibilityAndAudienceCompliance: "Stel titel, sigbaarheid en gehoornakoming",
    setUpPremiereCountdown: "Stel première-aftelling op",
    shareLatestEpisodeAnnouncementsOrGreet: "Deel nuutste episode-aankondigings of groet jou aanhangers...",
    shareStreamLink: "Deel Stroomskakel",
    shortSeriesSynopsis: "Kort reekssinopsis...",
    shortsVertical916: "Shorts (Vertikaal 9:16)",
    shortsVideoDuration: "Shorts-videoduur",
    shortsVideoDurationSlider15To: "Shorts-videoduur-skuifbalk 15 tot 180 sekondes",
    show: "Wys",
    showComment: "Wys opmerking",
    showCountdownLiveChatRoomBefore: "Wys aftelling & regstreekse geselskamer voor die video speel.",
    showDanmaku: "Wys danmaku",
    showDislikeCount: "Wys afkeur-telling",
    showLess: "Wys minder",
    shownWhenAViewerSLanguage: "Gewys wanneer \u0027n kyker se taal nie \u0027n gelokaliseerde duimnael het nie.",
    sign: "TEKEN",
    signInNow: "Meld Nou Aan",
    signInToDeleteVideos: "Meld aan om video\u0027s uit te vee.",
    signInToKurotubeStudio: "Meld aan by KuroTube Studio",
    signInToManageUploadQueues: "Meld aan om oplaai-wagrye, video-inhoud, behoudontleding en kanaal-premières te bestuur.",
    signInToSubmitAnAppeal: "Meld aan om \u0027n appèl in te dien.",
    signLanguageInterpreterPip: "Gebaretaal-tolk (PiP)",
    signLanguageTracksMustBeOf: "Gebaretaal-snitte moet van tipe video wees.",
    someTracksFailedToUpload: "Sommige snitte kon nie oplaai nie.",
    splitEpisodeSegmentsSoViewersCan: "Verdeel episode-segmente sodat kykers na sleutelmomente kan spring",
    standardDubbingAudio: "Standaard Nasinkronisering / Klank",
    standardKurotubeLicense: "Standaard KuroTube-lisensie",
    standardSubtitles: "Standaard Onderskrifte",
    standardVideoVersion: "Standaard Videoweergawe",
    start: "Begin",
    startSeconds: "Begin (sekondes)",
    startPart: "Begin Deel",
    startTimeForChapter: "Begintyd vir hoofstuk",
    stop: "Stop",
    stopPracticeMode: "Stop oefenmodus",
    stopShortsRecording: "Stop Shorts-opname",
    storageUsed: "Berging gebruik:",
    studioComplianceQuality: "Studio-nakoming & Kwaliteit",
    studyFriendly: "Studievriendelik",
    studyFriendly_2: "Studievriendelik",
    submitModerationAppeal: "Dien Modereringsappèl In",
    subtitleFileIsEmpty: "Onderskriflêer is leeg.",
    subtitleLabel: "Onderskrif-etiket",
    subtitleLabelAutoFilledByLanguage: "Onderskrif-etiket (outomaties ingevul volgens taal)",
    subtitleLanguage: "Onderskriftaal",
    subtitlesVttSrtAssAiCaptions: "Onderskrifte (VTT / SRT / ASS) & AI-onderskrifte",
    subtitlesAudio: "Onderskrifte & Klank",
    subtitlesLyricsAudioVideo: "Onderskrifte, Lirieke, Klank & Video",
    suchAsPaidProductPlacementSponsorships: "Soos betaalde produkplasing, borgskappe of onderskrywings.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Gesinchroniseerde Lirieke & Karaoke (LRC / Verbeterde LRC / VTT)",
    tapUploadAboveToSelectA: "Tik Oplaai hierbo om \u0027n video te kies en sy publiseringsbesonderhede te voltooi.",
    targetAiSubtitleLanguage: "Teiken-AI-onderskriftaal",
    tellViewersAboutYourVideoTimestamps: "Vertel kykers oor jou video, tydstempels, krediete of #merkers",
    testNewUploadEvent: "Toets new_upload-gebeurtenis",
    testThumbnailsTitlesWithStatisticalSignificance: "Toets duimnaels & titels met statistiese betekenisvolheid",
    testTitlesAndThumbnails: "Toets titels en duimnaels",
    theVideoOwnerDisabledClipCreation: "Die video-eienaar het knipselskepping vir hierdie video gedeaktiveer.",
    thereAreNoActiveWarningsOr: "Daar is geen aktiewe waarskuwings of modereringssanksies op jou rekening nie.",
    thumbnailSubtitles: "Duimnael & Onderskrifte",
    thumbnailBUrlData: "Duimnael B-URL / data",
    thumbnailCUrlData: "Duimnael C-URL / data",
    thumbnailTranslations: "Duimnaelvertalings",
    thumbnailVariantC: "Duimnaelvariant C",
    time: "Tyd:",
    timestampSeconds: "Tydstempel (Sekondes)",
    titleEGFrierenSawanoHiroyuki: "Titel (bv. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Titel- & Duimnael-A/B-eksperiment",
    titleThumbnailABExperiments: "Titel- & Duimnael-A/B-eksperimente",
    titleThumbnailRolledBackToBaseline: "Titel & duimnael teruggerol na basislyn.",
    titleThumbnailOrTrackListChanged: "Titel, duimnael of snitlys het verander sedert die laaste QA-verslag. Voer QA weer uit voor publikasie om resultate akkuraat te hou.",
    to: "na",
    toHelpViewersDiscoverYourVideo: "om kykers te help om jou video te ontdek.",
    topicBroadcastNote: "Onderwerp- / Uitsendingnota",
    totalCalls: "Totale Oproepe",
    totalDuration: "Totale Duur:",
    totalViews: "totale kyke",
    trackRemoved: "Snit verwyder",
    trackVersionHistory: "Snitweergawe-geskiedenis",
    unlisted: "ongelys",
    unlisted_2: "Ongelys",
    unpin: "Onspeld",
    unsupportedVideoFormat: "Nie-ondersteunde videoformaat.",
    upcomingEpisodeTitle: "Opkomende Episode-titel",
    upload: "Laai Op",
    upload1OrMultipleAudioDubs: "Laai 1 of Meer Klank-nasinkroniserings Op",
    upload1OrMultipleVideoDub: "Laai 1 of Meer Video-nasinkroniseringsnitte Op",
    upload1OrMultipleVttSrt: "Laai 1 of Meer VTT / SRT / ASS-lêers Op",
    uploadFailed: "Oplaai het misluk",
    uploadFormat: "Oplaai-formaat",
    uploadFromGallery: "Laai uit galery op",
    uploadNow: "Laai Nou Op",
    uploadSequentialAnimeTutorialEpisodes: "Laai opeenvolgende anime- / tutoriaal-episodes op",
    uploadVideosViaTheUploadTab: "Laai video\u0027s via die Oplaai-oortjie op om besonderhede, onderskrifte en vrystellingskedules hier te bestuur.",
    uploadingDetails: "Laai besonderhede op...",
    uploadingVideo: "Laai video op...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Oplaaiings word outomaties gepouseer omdat \u0027Oplaai slegs oor Wi-Fi\u0027-modus aktief is.",
    uploadsAreSplitInto256Kb: "Oplaaiings word in 256 KB-gedeeltes verdeel sodat hulle veilig kan hervat as hulle ontkoppel. Duimnaelkandidate en soek-sprites word direk op die toestel onttrek voor die Voeg besonderhede-skerm oopmaak.",
    usage: "Gebruik:",
    useTheEditButtonOnEach: "Gebruik die wysig-knoppie op elke video om Sigbaarheid, Gehoor COPPA, titel @kanaal-vermeldings, Betaalde Promosies, Tydlyn-hoofstukke, AI-onderskrifte en Eindskerms te bestuur.",
    useTheSliderOrLeftRight: "Gebruik die skuifbalk of links/regs-pyltjie-sleutels op \u0027n merker om sekondes te verskuif.",
    userIsNotAuthenticated: "Gebruiker is nie geverifieer nie.",
    userNotFound: "Gebruiker nie gevind nie.",
    variantBThumbnail: "Variant B-duimnael",
    variantBTitleMax2Title: "Variant B-titel (Maks 2 titelvariante in totaal)",
    versionHistory: "Weergawe-geskiedenis",
    viaInviteLinkOnly: "Slegs via uitnodigingskakel",
    videoCards: "Videokaarte",
    videoChapters: "Videohoofstukke",
    videoDeleted: "Video uitgevee",
    videoDescriptionUpTo10000Characters: "Videobeskrywing tot 10000 karakters",
    videoDetailsUploadedSaved: "Videobesonderhede opgelaai & gestoor",
    videoDubbingTrackLanguageVersion: "Video-nasinkroniseringsnit / Taalweergawe",
    videoDubbingTrackLanguage: "Video-nasinkroniseringsnit-taal",
    videoDubbingTracks: "Video-nasinkroniseringsnitte",
    videoFrameOptions: "Videoraam-opsies",
    videoFrameSampling: "Videoraam-steekproefneming",
    videoLocation: "Videoligging",
    videoMoodVibeMoodDiscovery: "Videostemming / Vibe (Stemmingsontdekking)",
    videoMoodSpoilerProtectionAiLanguage: "Videostemming, Bederfbeskerming, AI, Taal & Merkers",
    videoNotFound: "Video nie gevind nie.",
    videoPassedAllPreFlightQa: "Video het alle Pre-Flight QA-kontroles geslaag!",
    videoPreview: "Video-voorskou",
    videoReadyCompleteDetailsBeforePublishing: "Video gereed! Voltooi besonderhede voor publikasie.",
    videoRemoval: "Videoverwydering",
    videoSyncOffsetMilliseconds: "Video-sinchronisasie-afwyking millisekondes",
    videoTagsCommaSeparatedMax20: "Video-merkers (Kommageskeide, maks 20)",
    videoTitleIsRequired: "Videotitel is vereis.",
    videoTitleMustBe100Characters: "Videotitel moet 100 karakters of minder wees.",
    videoTrackLabel: "Videosnit-etiket",
    videosCommentsCommunityPosts: "video\u0027s, opmerkings & gemeenskapsplasings",
    viewAll: "Bekyk alles",
    viewerClipping: "Kyker-knipsel",
    viewerSuggestions: "Kyker-voorstelle",
    viewers: "kykers",
    views: "kyke",
    visibility: "Sigbaarheid",
    warningHistoryAppealStatus: "Waarskuwingsgeskiedenis & Appèlstatus",
    warnings: "Waarskuwings",
    webhookCreatedCopyYourHmacSigning: "Webhook geskep. Kopieer nou jou HMAC-ondertekengeheim.",
    webhookDeliveryLogNotFound: "Webhook-afleweringslog nie gevind nie.",
    webhookDeliveryLogsMax5Retries: "Webhook-afleweringslogboeke (Maks 5 Herprobeer + Dooie Brief)",
    webhookEnabled: "Webhook geaktiveer.",
    webhookEndpointUrl: "Webhook-eindpunt-URL",
    webhookEndpointUrlIsInvalidOr: "Webhook-eindpunt-URL is ongeldig of geblokkeer.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC-ondertekengeheim (Word Slegs Een Keer Gewys)",
    webhookName: "Webhook-naam",
    webhookNameEGDiscordRelay: "Webhook-naam (bv. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook-naam kan nie leeg wees nie.",
    webhookNotFound: "Webhook nie gevind nie.",
    webhookRevoked: "Webhook herroep.",
    webhookSigningSecretRotated: "Webhook-ondertekengeheim geroteer.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT in blob gestoor.",
    whatAreYouWorkingOnShare: "Waaraan werk jy? Deel knipsels, peilings of jou nuutste vrystelling...",
    winningVariantAppliedToVideo: "Wen-variant op video toegepas!",
    writeAClearRejectionReasonFor: "Skryf \u0027n duidelike verwerpingsrede vir die bydraer...",
    writeAMessageOrAttachA: "Skryf eers \u0027n boodskap of heg \u0027n foto/video aan.",
    writeFullEpisodeSynopsisKeyChapter: "Skryf volledige episode-sinopsis, sleutelhoofstuk-tydstempels, musiekkrediete, verwysingskakels of @noem medewerkerkanale...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (gebruik as idempotensie-sleutel)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Maksimum versoeke per minuut vir die API-sleutel",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Oorblywende kwota in die aktiewe venster",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Epoch-sekondes wanneer die kwota herstel",
    xRayCardCategory: "X-Ray-kaartkategorie",
    xRayCardEditedPublished: "X-Ray-kaart gewysig & gepubliseer.",
    xRayCardUpdated: "X-Ray-kaart opgedateer.",
    xRayInfoCards: "X-Ray-inligtingskaarte",
    xRayInfoCardsCommunitySuggestions: "X-Ray-inligtingskaarte & Gemeenskapsvoorstelle",
    xRayPublishStatus: "X-Ray-publikasiestatus",
    xRaySuggestionEditedPublished: "X-Ray-voorstel gewysig & gepubliseer.",
    xRaySuggestions: "X-Ray-voorstelle",
    yesItIsMadeForKids: "Ja, dit is vir kinders gemaak",
    youCanChoose1ImageFor: "Jy kan 1 beeld vir die gekose taal kies, of kies verskeie lêers met die naam ",
    youDoNotHaveAnySeries: "Jy het nog geen reekse nie. Skep jou eerste reeks hierbo!",
    youDoNotHavePermissionTo: "Jy het nie toestemming om hierdie video uit te vee nie.",
    youDoNotHavePermissionTo_2: "Jy het nie toestemming om hierdie video te wysig nie.",
    yourAccountIsSuspendedBanned: "Jou Rekening is Opgeskort (Verban)",
    zone: "Sone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " rekeninge om demo-saaimasjien, moderering, gebruikerterugvoer en sekuriteit te bestuur.",
    demoBadgeOnCards: "\"DEMO\" Kenteken op Kaarte",
    demoBadgeShown: "\"DEMO\" kenteken gewys.",
    demoFiles: "/demo/ Lêers",
    accessDeniedAdminOnly: "Toegang Geweier • Slegs Admin",
    accountAppeal: "Rekening-appèl",
    accountBanLifted: "Rekeningverbod opgehef.",
    actionReasonNoteForWarningBan: "Aksierede-nota (vir waarskuwing / verbod)...",
    active: "Aktief",
    actor: "Akteur:",
    addHomeBanner: "Voeg Tuisbanier By",
    addShopItemVirtualCoins: "Voeg Winkelitem By (Virtuele KuroCoins)",
    adminConsole: "Admin-konsole",
    adminPermissionRequired: "Admin-toestemming Vereis",
    allDemoDocuments: "Alle demo-dokumente",
    andThe: "en die",
    appealApprovedAccountContentRestored: "Appèl goedgekeur & rekening/inhoud herstel.",
    appealRejected: "Appèl verwerp.",
    approve: "Keur Goed",
    approvedByAdmin: "Deur admin goedgekeur",
    auto: "Outo",
    avatarFrame: "Avatar-raam",
    badgeEGNew: "Kenteken (bv. NUUT)",
    badgeLabel: "Kenteken-etiket",
    banAccount: "Verban Rekening",
    banned: "VERBAN",
    bannerDeleted: "Banier uitgevee.",
    banners: "Baniere",
    bannersList: "Banierlys",
    browser: "Blaaier:",
    coinPrice: "KuroCoin-prys",
    coinReward: "KuroCoin-beloning",
    coinShopItemAdded: "KuroCoin-winkelitem bygevoeg!",
    coins: "KuroCoins",
    consumableItem: "Verbruikbare Item",
    cosmeticItemName: "Kosmetiese itemnaam...",
    create5FeaturedCreatorChannelsKagero: "Skep 5 uitgeligte skepperkanale (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 oorspronklike video\u0027s (360p–4K, 24–240 FPS), 12 Shorts, opsionele nasinkronisering, VTT-onderskrifte, hoofstukke & danmaku.",
    createSeasonalEvent: "Skep Seisoenale Gebeurtenis",
    daily: "Daagliks",
    dailyCheckIn: "Daaglikse Inklok",
    danmakuStyle: "Danmaku-styl",
    deleteText: "Vee Uit",
    deleteAll: "Vee Alles Uit",
    deleteAllDemo: "Vee alle demo uit",
    deleteAllDemoData: "Vee Alle Demo-data Uit?",
    deleteDemo: "VEE DEMO UIT",
    demoChannels: "Demo-kanale",
    demoDataGenerationCancelled: "Demo-data-generering gekanselleer.",
    demoDataStatus: "Demo-data-status",
    demoSeederQuickUploadModerationFeedback: "Demo-saaimasjien, vinnige oplaai, moderering, terugvoer & sekuriteit.",
    demoVideos: "demo-video\u0027s",
    description: "Beskrywing",
    device: "Toestel:",
    durationDays: "Duur (dae)",
    eventAccentColor: "Gebeurtenis-aksentkleur",
    eventDeleted: "Gebeurtenis uitgevee.",
    event: "Gebeurtenis:",
    evidence: "Bewyse:",
    exampleKurotubeEpisode1Teaser: "Voorbeeld: KuroTube Episode 1 Teaser",
    excluded: "uitgesluit.",
    expReward: "EXP-beloning",
    failedToAddShopItem: "Kon nie winkelitem byvoeg nie.",
    failedToApproveAppeal: "Kon nie appèl goedkeur nie.",
    failedToApproveVideo: "Kon nie video goedkeur nie.",
    failedToBanTargetAccount: "Kon nie teikenrekening verban nie.",
    failedToDeleteBanner: "Kon nie banier uitvee nie.",
    failedToDeleteDemoData: "Kon nie demo-data uitvee nie.",
    failedToDeleteEvent: "Kon nie gebeurtenis uitvee nie.",
    failedToDeleteMission: "Kon nie missie uitvee nie.",
    failedToDeleteReportTarget: "Kon nie verslagteiken uitvee nie.",
    failedToDeleteShopItem: "Kon nie winkelitem uitvee nie.",
    failedToDeleteVideo: "Kon nie video uitvee nie.",
    failedToDismissReport: "Kon nie verslag van die hand wys nie.",
    failedToHideVideo: "Kon nie video versteek nie.",
    failedToPopulateDemoData: "Kon nie demo-data invul nie.",
    failedToRejectAppeal: "Kon nie appèl verwerp nie.",
    failedToSaveBanner: "Kon nie banier stoor nie.",
    failedToSaveEvent: "Kon nie gebeurtenis stoor nie.",
    failedToSaveMission: "Kon nie missie stoor nie.",
    failedToSendWarning: "Kon nie waarskuwing stuur nie.",
    failedToUpdateBadgeSetting: "Kon nie kentekeninstelling opdateer nie.",
    failedToUpdateBannerStatus: "Kon nie banierstatus opdateer nie.",
    failedToUpdateEventStatus: "Kon nie gebeurtenisstatus opdateer nie.",
    failedToUpdateFeedbackStatus: "Kon nie terugvoerstatus opdateer nie.",
    failedToUpdateItemStatus: "Kon nie itemstatus opdateer nie.",
    failedToUpdateMissionStatus: "Kon nie missiestatus opdateer nie.",
    failedToUpdateUserBanStatus: "Kon nie gebruiker-verbodstatus opdateer nie.",
    failedToUploadVideo: "Kon nie video oplaai nie.",
    featured: "UITGELIG",
    featuredContentCuratedByKurotubeAdmins: "Uitgeligte inhoud wat deur KuroTube-admins saamgestel is.",
    feedback: "Terugvoer",
    feedbackBugReportsInbox: "Terugvoer & Foutverslag-inboks",
    feedbackScreenshotAttachment: "Terugvoer-skermkiekie-aanhangsel",
    fillDemoData: "Vul demo-data in",
    folderWillBeDeletedYourReal: "lêergids sal uitgevee word. Jou regte video\u0027s bly veilig.",
    followChannel: "Volg Kanaal",
    hide: "Versteek",
    highlightTitle: "Hoogtepunt-titel...",
    home: "Tuis",
    homeBannerAdded: "Tuisbanier bygevoeg.",
    ifEmptyAFrameIsAutomatically: "As dit leeg is, word \u0027n raam outomaties uit die video vasgelê.",
    imageUrlOptional: "Beeld-URL (opsioneel)",
    items: "Items",
    kuroOutfit: "Kuro-uitrusting",
    kurotubeAdminPanel: "KuroTube-adminpaneel",
    limitedSeasonalEvents: "Beperkte Seisoenale Gebeurtenisse",
    loadingAnalyticsSummary: "Laai ontledingopsomming...",
    manageMissions: "Bestuur Missies",
    markAsShort916: "Merk as Short (9:16)",
    markAsSpoilerHeavy: "Merk as Bederf-swaar",
    markDemoVideosOnTheFeed: "Merk demo-video\u0027s op die voer.",
    markResolved: "Merk as Opgelos",
    markReviewed: "Merk as Hersien",
    mediaSize: "Mediagrootte",
    minLevel: "Min Vlak",
    missionDeleted: "Missie uitgevee.",
    missionTitleEGWatch5: "Missietitel (bv. Kyk 5 Anime-video\u0027s)...",
    moderation: "Moderering",
    newMissionAdded: "Nuwe missie bygevoeg!",
    noAppealsSubmittedYet: "Nog geen appèlle ingedien nie.",
    noBannersSavedYet: "Nog geen baniere gestoor nie.",
    noMatchingAuditLogEntriesYet: "Nog geen ooreenstemmende ouditlog-inskrywings nie.",
    noNonDemoAccountsRegisteredYet: "Nog geen nie-demo-rekeninge geregistreer nie.",
    noReportsMatchThisFilter: "Geen verslae stem met hierdie filter ooreen nie.",
    noSeasonalEventLinkGeneral: "Geen seisoenale gebeurtenisskakel (Algemeen)",
    noUserFeedbackMatchesTheFilter: "Geen gebruikerterugvoer stem met die filter ooreen nie.",
    noVideosInDatabaseYet: "Nog geen video\u0027s in databasis nie.",
    oneTime: "Eenmalig",
    openOnly: "Slegs Oop",
    openReports: "Oop Verslae",
    or: "of",
    originalVideoSourcesOfflineFallback: "Oorspronklike Videobronne & Vanlyn-terugval",
    password: "Wagwoord:",
    pending: "hangende",
    phase: "Fase:",
    play: "Speel",
    postComment: "Plaas Opmerking",
    previewToken: "Voorskou-token",
    profileTheme: "Profieltema",
    publishVideo: "Publiseer Video",
    quickInitial1VideoTitleUpload: "Vinnige aanvanklike 1 video- + titel-oplaai voor Studio-fase 7.",
    quickUploadAdmin: "Vinnige Oplaai (Admin)",
    readOnlyChronologicalTrailForSign: "Leesalleen chronologiese spoor vir aanmeldings, 2FA, sessie-herroepings en tempolimiete.",
    realAnalyticsNonDemo: "Regte Ontleding (Nie-demo)",
    realChannels: "Regte Kanale",
    realVideos: "Regte Video\u0027s",
    reject: "Verwerp",
    rejectedByAdmin: "Deur admin verwerp",
    reloadAnalytics: "Herlaai Ontleding",
    reportDismissed: "Verslag van die hand gewys.",
    reportsQueue: "Verslagwagry",
    reviewAppeals: "Hersien Appèlle",
    reviewerNote: "Hersienersnota...",
    role: "Rol:",
    routeZonesAnime: "Roete (/zones/anime)",
    route: "Roete:",
    royaltyFreeVideoCatalog: "Tantieme-vrye Videokatalogus",
    safeToReRunWithoutDuplicates: "Veilig om weer uit te voer sonder duplikate. Vee demo-data uit nadat regte video\u0027s in Studio (Fase 7) opgelaai is.",
    saveBanner: "Stoor Banier",
    saveMission: "Stoor Missie",
    searchActionUidUsernameOrSummary: "Soek aksie, UID, gebruikersnaam of opsomming...",
    seasonal: "Seisoenaal",
    seasonalEventNameEGWinter: "Seisoenale Gebeurtenisnaam (bv. Winterrif-gala)...",
    seasonalEventSaved: "Seisoenale gebeurtenis gestoor!",
    security: "Sekuriteit",
    securityAuditLogImmutable: "Sekuriteitsouditlog (Onveranderlik)",
    selectAVideoAndEnterA: "Kies \u0027n video en voer eers \u0027n titel in.",
    sender: "Sender:",
    shareVideo: "Deel Video",
    shopItemDeleted: "Winkelitem uitgevee.",
    shortEventDescription: "Kort gebeurtenisbeskrywing...",
    shortSubtitle: "Kort onderskrif...",
    shortVideoSummary: "Kort video-opsomming...",
    showingUserFeedbackSubmittedFromSettings: "Wys gebruikerterugvoer wat uit Instellings (S12-04) en Hulpsentrum ingedien is.",
    stickerPack: "Plakkerpakket",
    subCategory: "Subkategorie",
    switchAccount: "Wissel Rekening",
    tagsCommaSeparated: "Merkers (kommageskeide)",
    target: "Teiken",
    targetAccountBanned: "Teikenrekening verban.",
    targetDeletedTakenDown: "Teiken uitgevee/afgehaal.",
    testAccount: "Toetsrekening:",
    thisPageIsOnlyAvailableFor: "Hierdie bladsy is slegs beskikbaar vir ",
    thumbnailOptional: "Duimnael (Opsioneel)",
    toContinue: "om voort te gaan:",
    toUpdateToTheLatestSeekable: "om op te dateer na die nuutste soekbare formaat.",
    total: "totaal",
    type: "Tipe",
    typeDeleteDemoToConfirm: "Tik DELETE DEMO om te bevestig.",
    unban: "Ontban",
    until: "tot",
    uploadVideo: "Laai Video Op",
    userModeration: "Gebruikermoderering",
    usesOfficialRoyaltyFreeHttpsStreaming: "Gebruik amptelike tantieme-vrye HTTPS-stroombronne (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) met outomatiese terugval na plaaslike knipsels wanneer vanlyn.",
    videoApproved: "Video goedgekeur.",
    videoDeleted: "Video uitgevee.",
    videoFileMp4Webm: "Videolêer (MP4/WebM) *",
    videoHidden: "Video versteek.",
    videoMoodOptional: "Videostemming (Opsioneel)",
    videoTitle: "Videotitel *",
    videosShorts: "Video\u0027s & Shorts",
    videosList: "Videolys",
    views: "Kyke",
    virtualCoinShop: "Virtuele KuroCoin-winkel",
    warn: "Waarsku",
    warningSentToUser: "Waarskuwing aan gebruiker gestuur.",
    warnings: "Waarskuwings:",
    watchMinutes: "Kykminute",
    watchVideos: "Kyk Video\u0027s",
    weekly: "Weekliks",
    zone: "Sone",
  },
  accessibility: {
    poseExpressionVariants: "(Houding/Uitdrukkingsvariante)",
    aBExperimentsRequire2To: "A/B-eksperimente vereis 2 tot 3 variante.",
    buttonsButtonRippleEffect: "Knoppies (Knoppie & Rimpel-effek):",
    closeDrawer: "Sluit laai",
    closeDrawer_2: "Sluit Laai",
    closeReactionDuet: "Sluit Reaksie-duet",
    closeVoting: "Sluit Stemming",
    dangerButtonClicked: "Gevaarknoppie geklik!",
    ghostButtonClicked: "Spookknoppie geklik!",
    iconbuttonClicked: "Ikoonknoppie geklik",
    localAccountVerificationEmailUseThe: "Plaaslike rekening-verifikasie-e-pos. Gebruik die token of knoppie hieronder om voort te gaan.",
    maximum2TitleVariants: "Maksimum 2 titelvariante.",
    maximum3ThumbnailVariants: "Maksimum 3 duimnaelvariante.",
    openAdminPanel: "Open Adminpaneel",
    openAnyVideoAndTapThe: "Open enige video en tik die Studie-knoppie onder die speler om woorde uit onderskrifte vas te lê.",
    openAnyVideoPlayerToCreate: "Open enige videospeler om Markdown-tydstempelnotas of kleurboekmerke op die soekbalk te skep.",
    openSlideDrawerDemo: "Open Skuiflaai-demo",
    openVoting: "Open Stemming",
    outlineButtonClicked: "Omlynknoppie geklik!",
    primaryButtonClicked: "Primêre knoppie geklik!",
    secondaryButtonClicked: "Sekondêre knoppie geklik!",
    toggle: "Skakel",
    toggleAllIcons: "Skakel Alle Ikone",
    uploadedSintel1080pBlenderOpenMovie: "Opgelaai: Sintel 1080p Blender Oop Fliek-resensie!",
  },
  routes: {
    applicationError: "Toepassingsfout",
    failedToLoadAdminPanel: "Kon Nie Adminpaneel Laai Nie",
    failedToLoadChannel: "Kon Nie Kanaal Laai Nie",
    failedToLoadCircleDetails: "Kon Nie Kringbesonderhede Laai Nie",
    failedToLoadClipDetails: "Kon Nie Knipselbesonderhede Laai Nie",
    failedToLoadClips: "Kon Nie Knipsels Laai Nie",
    failedToLoadCommunityCircles: "Kon Nie Gemeenskapskringe Laai Nie",
    failedToLoadCommunityGuidelines: "Kon Nie Gemeenskapsriglyne Laai Nie",
    failedToLoadContributionsHub: "Kon Nie Bydraespilpunt Laai Nie",
    failedToLoadConversation: "Kon Nie Gesprek Laai Nie",
    failedToLoadDataInspector: "Kon Nie Data-inspekteur Laai Nie",
    failedToLoadDevMailbox: "Kon Nie Ontwikkelaarposbus Laai Nie",
    failedToLoadDigitalWellbeing: "Kon Nie Digitale Welstand Laai Nie",
    failedToLoadDownloads: "Kon Nie Aflaaie Laai Nie",
    failedToLoadEmbedPlayer: "Kon Nie Ingebedde Speler Laai Nie",
    failedToLoadFollowing: "Kon Nie Volgendes Laai Nie",
    failedToLoadHelpCenter: "Kon Nie Hulpsentrum Laai Nie",
    failedToLoadHelpTopic: "Kon Nie Hulponderwerp Laai Nie",
    failedToLoadHistory: "Kon Nie Geskiedenis Laai Nie",
    failedToLoadHome: "Kon Nie Tuis Laai Nie",
    failedToLoadKuroReward: "Kon Nie Kuro-beloning Laai Nie",
    failedToLoadKuroShop: "Kon Nie KuroShop Laai Nie",
    failedToLoadKurotubeStudio: "Kon Nie KuroTube Studio Laai Nie",
    failedToLoadKurowrapped: "Kon Nie KuroWrapped Laai Nie",
    failedToLoadLikedVideos: "Kon Nie Gelaaikte Video\u0027s Laai Nie",
    failedToLoadMessages: "Kon Nie Boodskappe Laai Nie",
    failedToLoadMyNotes: "Kon Nie My Notas Laai Nie",
    failedToLoadNotifications: "Kon Nie Kennisgewings Laai Nie",
    failedToLoadOnThisDay: "Kon Nie Op Hierdie Dag-herinneringe Laai Nie",
    failedToLoadPasswordRecovery: "Kon Nie Wagwoordherstel Laai Nie",
    failedToLoadPasswordReset: "Kon Nie Wagwoordherstel Laai Nie",
    failedToLoadPlaylists: "Kon Nie Speellyste Laai Nie",
    failedToLoadPrivacyPolicy: "Kon Nie Privaatheidsbeleid Laai Nie",
    failedToLoadPrivateVault: "Kon Nie Privaatkluis Laai Nie",
    failedToLoadProfile: "Kon Nie Profiel Laai Nie",
    failedToLoadRegistrationPage: "Kon Nie Registrasiebladsy Laai Nie",
    failedToLoadReleaseSchedule: "Kon Nie Vrystellingskedule Laai Nie",
    failedToLoadSearchResults: "Kon Nie Soekresultate Laai Nie",
    failedToLoadSeriesDetails: "Kon Nie Reeksbesonderhede Laai Nie",
    failedToLoadSeriesHub: "Kon Nie Reekspilpunt Laai Nie",
    failedToLoadSettings: "Kon Nie Instellings Laai Nie",
    failedToLoadShorts: "Kon Nie Shorts Laai Nie",
    failedToLoadSignInPage: "Kon Nie Aanmeldbladsy Laai Nie",
    failedToLoadSplitView: "Kon Nie Gesplete Aansig Laai Nie",
    failedToLoadStudyMode: "Kon Nie Studiemodus Laai Nie",
    failedToLoadStyleGuide: "Kon Nie Stylgids Laai Nie",
    failedToLoadTermsOfService: "Kon Nie Diensvoorwaardes Laai Nie",
    failedToLoadTopic: "Kon Nie Onderwerp Laai Nie",
    failedToLoadVideoPlayer: "Kon Nie Videospeler Laai Nie",
    failedToLoadVirtualCoinAccount: "Kon Nie Virtuele KuroCoin-rekening Laai Nie",
    failedToLoadWatchLater: "Kon Nie Kyk Later Laai Nie",
    failedToLoadZones: "Kon Nie Sones Laai Nie",
    pageNotFound: "Bladsy Nie Gevind Nie",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak-skild)",
    streakFreezeActive: " (Streak-vries aktief!)",
    buy: "+ Koop",
    buyMore: "+ Koop Meer",
    msg_1StreakFreezeCrystal: "+1 Streak-vries-kristal",
    avatarFrame: "+Avatar-raam",
    msg_1DayMissed1StreakFreeze: "1 dag gemis — 1 Streak-vries sal jou streak vandag outomaties beskerm.",
    accountIsInactiveOrRestricted: "Rekening is onaktief of beperk.",
    activeBoostsNone: "Aktiewe hupstote: Geeneen",
    activity: "Aktiwiteit",
    allLevels: "Alle Vlakke",
    alreadyCheckedInToday: "Reeds vandag ingeklok.",
    angry: "Kwaad",
    autoArmed: "Outo-gewapen",
    avatarPreview: "Avatar-voorskou",
    awesome: "Fantasties!",
    badgeUnlocked: "KENTEKEN ONTSLUIT!",
    best: "Beste",
    bonusTidalCyanFrame: "Bonus: Gety-siaan-raam",
    buy_2: "Koop",
    buyNow: "Koop Nou",
    cancelChangeMethod: "Kanselleer & Verander Metode",
    categorySpotlight: "Kategorie-kollig",
    checkStatusSimulatePaymentSuccess: "Kontroleer Status / Simuleer Betalingssukses",
    checkInFailed: "Inklok het misluk",
    checkedInToday: "Vandag Ingeklok",
    claim: "Eis",
    claimed: "Geëis",
    claiming: "Eis...",
    closeBadgeDetails: "Sluit kentekenbesonderhede",
    closeCelebration: "Sluit viering",
    closeDialog: "Sluit dialoog",
    closePreview: "Sluit voorskou",
    coinsDayCap: "KuroCoins/Dag-limiet",
    common: "Algemeen",
    completeTargetToUnlock: "Voltooi Teiken om te Ontsluit",
    copied: "Gekopieer!",
    current: "Huidig",
    d7Grand: "D7 • Groots",
    dailyCheckIn: "Daaglikse Inklok",
    dailyCoinCap: "Daaglikse KuroCoin-limiet",
    date: "Datum",
    detail: "Besonderheid",
    downloadQr: "Laai QR Af",
    epic: "Epies",
    equip: "Rus Toe",
    equipNow: "Rus Nou Toe",
    equipped: "Toegerus",
    equippedCosmeticUpdated: "Toegeruste kosmetiek opgedateer!",
    excited: "Opgewonde",
    failedToClaimMission: "Kon nie missie eis nie",
    failedToEquipItem: "Kon nie item toerus nie",
    failedToUpdateProfileShowcase: "Kon nie profielvertoonkas opdateer nie",
    failedToUseItem: "Kon nie item gebruik nie",
    filterMonth: "Filter maand",
    fireShot: "Vuurskoot",
    frame: "Raam",
    framePreview: "Raamvoorskou",
    happy: "Gelukkig",
    instantQrisAllEWallets: "Onmiddellike QRIS (Alle E-beursies)",
    insufficientVirtualCoinsBalance: "Onvoldoende Virtuele KuroCoin-balans.",
    itemIsNotAvailableInThe: "Item is nie in die winkel beskikbaar nie.",
    itemNotOwnedInInventory: "Item nie in voorraad besit nie.",
    jealous: "Jaloers",
    kuroInteractive: "Kuro (Interaktief)",
    kuroCostume: "Kuro-kostuum",
    kuroMascot: "Kuro-gelukbringer",
    kuroRewardNavigation: "Kuro-beloning-navigasie",
    kuroShop: "KuroShop",
    kuroShopCategories: "KuroShop-kategorieë",
    kuroShopCategoryCarousel: "KuroShop-kategorie-karrousel",
    kyuuuTapKuroToChat: "Kyuuu~! Tik Kuro om te gesels!",
    ledger: "Grootboek",
    ledgerEntryDetails: "Grootboekinskrywing-besonderhede",
    legendary: "Legendaries",
    levelUp: "VLAK OP!",
    levels06Roadmap: "Vlakke 0–6-padkaart",
    limited: "Beperk",
    limitedEvent: "BEPERKTE GELEENTHEID",
    list: "Lys",
    locked: "Gesluit",
    love: "Liefde",
    maxLevel: "Maks Vlak",
    minimize: "Minimeer",
    missed2DaysCheckInRestarts: "2+ dae gemis — inklok herbegin vanaf Dag 1.",
    missionNotFound: "Missie nie gevind nie.",
    missionProgressHasNotReachedThe: "Missievordering het nog nie die teiken bereik nie.",
    missionRewardHasAlreadyBeenClaimed: "Missiebeloning is reeds vir hierdie tydperk geëis.",
    mood: "Stemming",
    needCoins: "Het KuroCoins Nodig",
    newPerksUnlocked: "Nuwe Voordele Ontsluit:",
    nextItem: "Volgende item",
    noActiveMissions: "Geen Aktiewe Missies Nie",
    noBadgesInThisCategory: "Geen Kentekens in Hierdie Kategorie Nie",
    noMatchingOutfitsOrItemsFound: "Geen ooreenstemmende uitrustings of items gevind nie.",
    noPublicCatalogVideosFoundYet: "Nog geen openbare katalogusvideo\u0027s gevind nie.",
    noUnlockedBadgesYet: "Nog Geen Ontsluite Kentekens Nie",
    notOwned0x: "Nie besit nie (0x)",
    on: "Aan",
    onlyAdminsCanDeleteCatalogItems: "Slegs Admins kan katalogusitems uitvee.",
    onlyAdminsCanManageSeasonalEvents: "Slegs Admins kan seisoenale gebeurtenisse bestuur.",
    onlyAdminsCanModifyMissions: "Slegs Admins kan missies wysig.",
    onlyAdminsCanModifyShopItems: "Slegs Admins kan winkelitems wysig.",
    openKuroBuddy: "Open Kuro Buddy",
    outOfStockPurchaseOneFirst: "Uit voorraad. Koop eers een in die KuroShop.",
    owned: "Besit",
    pet: "Troetel",
    pinned: "Vasgespeld",
    pressFireShotToPreviewLive: "Druk \"Vuurskoot\" om regstreekse vlieënde danmaku te voorskou",
    previewOnProfileCardBackdrop: "Voorskou op profielkaart-agtergrond",
    previousItem: "Vorige item",
    progress: "Vordering",
    purchaseFailed: "Aankoop het misluk",
    rare: "Skaars",
    readyToday: "Vandag Gereed",
    recommend: "Beveel Aan",
    removeFromShowcase: "Verwyder uit Vertoonkas",
    rest: "Rus",
    rewardsOutfits: "Belonings & Uitrustings",
    sad: "Hartseer",
    scared: "Bang",
    searchLedger: "Soek grootboek...",
    searchOutfitsFramesDanmakuStickers: "Soek uitrustings, rame, danmaku, plakkers...",
    selectKuroMood: "Kies Kuro-stemming:",
    serverVerified: "Bediener-geverifieer",
    shopItemNotFound: "Winkelitem nie gevind nie.",
    showAll: "Wys Alles",
    showAllBadges: "Wys Alle Kentekens",
    signInIsRequired: "Aanmelding is vereis.",
    signInToEarnLevel06: "Meld aan om Vlak 0–6 EXP, Daaglikse Inklok-streaks, missies en 34 geïllustreerde kentekens te verdien.",
    signInToEquipItems: "Meld aan om items toe te rus.",
    signInToPreviewAndUnlock: "Meld aan om Kuro-uitrustings, avatar-rame, profieltemas en nutitems met Virtuele KuroCoins te voorskou en ontsluit.",
    signInToTrackYourVirtual: "Meld aan om jou Virtuele KuroCoin- & EXP-balans na te spoor.",
    signInWithAnActiveAccount: "Meld aan met \u0027n aktiewe rekening om missies te eis.",
    signInWithAnActiveAccount_2: "Meld aan met \u0027n aktiewe rekening om daagliks in te klok.",
    signInWithAnActiveAccount_3: "Meld aan met \u0027n aktiewe rekening om te koop.",
    signInWithAnActiveAccount_4: "Meld aan met \u0027n aktiewe rekening om nutitems te gebruik.",
    sort: "Sorteer:",
    statusUnlocked: "Status: Ontsluit!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak-vries-kristal werk outomaties om jou streak te beskerm as jy 1 dag mis.",
    streakFreezeCrystals: "Streak-vries-kristalle",
    supportedByAllEWalletsMobile: "Ondersteun deur Alle E-beursies & Mobiele Bankwese",
    table: "Tabel",
    tapKuroToSeeReactions: "Tik Kuro om reaksies te sien!",
    tapKuro: "Tik Kuro!",
    tapLevel: "Tik vlak",
    tapTakoOrPickAnExpression: "Tik Tako of kies \u0027n uitdrukking hieronder!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Hierdie seisoenale uitgawe-item is nie meer aktief nie.",
    tickle: "Kielie",
    timestamp: "Tydstempel",
    toggleKuroBuddyPanel: "Skakel Kuro Buddy-paneel",
    totalPayment: "Totale Betaling",
    tryText: "Probeer",
    trySelectingAnotherMissionFilter: "Probeer \u0027n ander missiefilter kies.",
    unlockThisBadgeFirstToShowcase: "Ontsluit eers hierdie kenteken om dit te vertoon.",
    unlocked: "Ontsluit",
    upcoming: "Opkomend",
    use: "Gebruik",
    utilityItemNotFound: "Nutitem nie gevind nie.",
    validFor: "Geldig vir:",
    verifiedLedgerEntries: "geverifieerde grootboekinskrywings",
    verifyingBankIndonesiaQris: "Verifieer Bank Indonesia QRIS...",
    viewEventMissions: "Bekyk Gebeurtenismissies",
    virtualCoins: "Virtuele KuroCoins",
    watchVideosPostCommentsOrCheck: "Kyk video\u0027s, plaas opmerkings of klok daagliks in om jou eerste kentekens te ontsluit.",
    yaaawnKuroIsTakingA5: "Gaaaap... Kuro neem \u0027n 5-minuut-slapie... Zzz",
    youAlreadyOwnThisCosmeticItem: "Jy besit reeds hierdie kosmetiese item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Plaaslik)",
    accountCreatedPleasePersonalizeYourProfile: "Rekening geskep! Personaliseer asseblief jou profiel.",
    accountEmailAddress: "Rekening-e-posadres",
    accountNotFoundToComplete2fa: "Rekening nie gevind om 2FA-verifikasie te voltooi nie.",
    addAnotherAccount: "Voeg Nog \u0027n Rekening By",
    alreadyHaveAnAccount: "Het jy reeds \u0027n rekening?",
    anErrorOccurredWhileProcessingThe: "\u0027n Fout het voorgekom tydens verwerking van die versoek.",
    and: "en",
    animeFanContentCreatorOnKurotube: "Anime-aanhanger & inhoudskepper op KuroTube!",
    appTheme: "Toepassingstema",
    appearanceLanguage: "Voorkoms & Taal",
    available: "Beskikbaar",
    backToSignIn: "Terug na Aanmelding",
    becauseKurotubeRunsOnALocal: "Omdat KuroTube op \u0027n plaaslike Fase 2-agterkant loop, is \u0027n gesimuleerde e-pos gestuur na ",
    checkingAvailability: "Kontroleer beskikbaarheid...",
    chooseAGoogleAccount: "Kies \u0027n Google-rekening",
    chooseAnActiveKurotubeAccount: "Kies \u0027n aktiewe KuroTube-rekening",
    chooseYourProfileAvatar: "Kies Jou Profiel-avatar",
    chooseYourVisualThemeAndApp: "Kies jou visuele tema en toepassingstaal",
    closeAccountSwitcher: "Sluit rekeningwisselaar",
    closeSignIn: "Sluit aanmelding",
    confirmNewPassword: "Bevestig Nuwe Wagwoord",
    connecting: "Koppel...",
    continue: "Gaan Voort",
    continueThisAction: "gaan voort met hierdie aksie",
    continueToKurotubeWithOneTap: "Gaan voort na KuroTube met een tik:",
    continueWatchingAsGuest: "Gaan Voort om as Gas te Kyk",
    continueWithThisEmail: "Gaan voort met hierdie e-pos",
    createAStrongNewPasswordFor: "Skep \u0027n sterk nuwe wagwoord vir jou KuroTube-rekening",
    createKurotubeAccount: "Skep KuroTube-rekening",
    createNewAccount: "Skep Nuwe Rekening",
    creatingAccount: "Skep rekening...",
    currentPasswordIsIncorrect: "Huidige wagwoord is verkeerd",
    darkTheme: "Donker Tema",
    dateOfBirthMin13Years: "Geboortedatum (Min. 13 jaar oud)",
    demoAccountsAreForInteractionSimulation: "Demo-rekeninge is slegs vir interaksie-simulasie en kan nie gebruik word om aan te meld nie.",
    demoAccountsCannotBeUsedTo: "Demo-rekeninge kan nie gebruik word om aan te meld nie.",
    devMailboxDevMailbox: "Ontwikkelaarposbus (/dev/mailbox)",
    displayName: "Vertoonnaam",
    emailAddress: "E-posadres",
    emailOrUsername: "E-pos of gebruikersnaam",
    emailOrUsernameNotFound: "E-pos of gebruikersnaam nie gevind nie",
    enterOneOfYourUnusedSingle: "Voer een van jou ongebruikte eenmalige herstelkodes in (bv. ABCD-1234).",
    enterThe6DigitCodeFrom: "Voer die 6-syfer-kode uit jou verifikasie-toepassing in.",
    enterYourEmailOrUsername: "Voer jou e-pos of gebruikersnaam in...",
    enterYourPassword: "Voer jou wagwoord in...",
    enterYourRegisteredEmailToReceive: "Voer jou geregistreerde e-pos in om \u0027n herstellingskakel te ontvang",
    exampleSakuraHaruka: "Voorbeeld: Sakura Haruka",
    failedToResetPassword: "Kon nie wagwoord herstel nie",
    failedToSwitchAccount: "Kon nie rekening wissel nie",
    failedToSwitchProfile: "Kon nie profiel wissel nie",
    fair: "Regverdig",
    finishEnterHome: "Voltooi & Gaan Tuis In",
    forgotPassword: "Wagwoord vergeet?",
    forgotPassword_2: "Wagwoord Vergeet?",
    googleSignInFailedPleaseTry: "Google-aanmelding het misluk. Probeer asseblief weer.",
    hidePassword: "Versteek wagwoord",
    iAgreeToKurotube: "Ek stem in tot KuroTube se",
    invalidAuthenticatorCode: "Ongeldige verifikasiekode.",
    invalidEmailAddressFormat: "Ongeldige e-posadresformaat",
    invalidOrAlreadyUsedRecoveryCode: "Ongeldige of reeds gebruikte herstelkode.",
    joinTheLargestCommunityOfAnime: "Sluit aan by die grootste gemeenskap van anime-skeppers en -kykers",
    kidsProfile: "Kinderprofiel",
    kurotubeUsersMustBeAtLeast: "KuroTube-gebruikers moet minstens 13 jaar oud wees.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube sal video-aanbevelings op jou tuisvoer aanpas",
    lightTheme: "Lig Tema",
    minimum8Characters: "Minimum 8 karakters...",
    mustBeSignedIn: "Moet aangemeld wees",
    mustBeSignedInToChange: "Moet aangemeld wees om wagwoord te verander",
    mustBeSignedInToUpdate: "Moet aangemeld wees om profiel op te dateer",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Nuwe Wagwoord",
    newPasswordMustBeAtLeast: "Nuwe wagwoord moet minstens 8 karakters wees",
    newToKurotubeCommunity: "Nuut by KuroTube-gemeenskap?",
    noSavedAccountsYetSignIn: "Nog geen gestoorde rekeninge nie. Meld aan om \u0027n rekening by te voeg.",
    openDevMailbox: "Open Ontwikkelaarposbus",
    or: "OF",
    password: "Wagwoord",
    passwordConfirmationDoesNotMatch: "Wagwoordbevestiging stem nie ooreen nie",
    passwordMustBeAtLeast8: "Wagwoord moet minstens 8 karakters wees",
    passwordResetLinkSentToDev: "Wagwoordherstellingskakel gestuur na /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Wagwoordherstel-token is ongeldig of verval.",
    passwordStrength: "Wagwoordsterkte:",
    passwordUpdatedPleaseSignIn: "Wagwoord opgedateer! Meld asseblief aan.",
    pickAFavoritePresetCharacterOr: "Kies \u0027n gunsteling voorafgestelde karakter of laai jou eie foto op",
    pleaseEnterAValidEmailAddress: "Voer asseblief \u0027n geldige e-posadres in",
    pleaseEnterYourDateOfBirth: "Voer asseblief jou geboortedatum in (Ouderdomsbeleid)",
    pleaseEnterYourDisplayName: "Voer asseblief jou vertoonnaam in",
    pleaseEnterYourKurotubeAccountDetails: "Voer asseblief jou KuroTube-rekeningbesonderhede in.",
    pleaseEnterYourKurotubeEmailOr: "Voer asseblief jou KuroTube-e-pos of gebruikersnaam in",
    pleaseEnterYourPassword: "Voer asseblief jou wagwoord in",
    primaryLanguage: "Primêre Taal",
    profileNotFound: "Profiel nie gevind nie",
    quickSignInAsNakamaGoogle: "Vinnige Aanmelding as Nakama Google",
    recovery: "Herstel",
    recoveryLinkSent: "Herstel-skakel Gestuur!",
    registrationFailedPleaseTryAgain: "Registrasie het misluk. Probeer asseblief weer.",
    rememberMe: "Onthou my",
    repeatNewPassword: "Herhaal nuwe wagwoord...",
    resetPassword: "Herstel Wagwoord",
    resetTokenNotFoundPleaseCheck: "Herstel-token nie gevind nie. Kontroleer asseblief jou skakel weer.",
    savedAccounts: "Gestoorde Rekeninge",
    selectedAccountWasNotFound: "Gekose rekening is nie gevind nie",
    showPassword: "Wys wagwoord",
    signIn: "Meld aan",
    signInFailedPleaseVerifyYour: "Aanmelding het misluk. Verifieer asseblief jou geloofsbriewe.",
    signInHere: "Meld hier aan",
    signInToKurotube: "Meld aan by KuroTube",
    signInWithGoogle: "Meld aan met Google",
    signInWithYourKurotubeAccount: "Meld aan met jou KuroTube-rekening om te interaksie te hê, kykgeskiedenis te stoor en jou gunsteling skeppers te ondersteun!",
    signOutOfAllAccounts: "Meld Uit Alle Rekeninge Af",
    signUp: "Registreer",
    signUpNow: "Registreer Nou",
    signedOutOfAllAccounts: "Afgemeld uit alle rekeninge",
    signingIn: "Meld aan...",
    strong: "Sterk",
    switchAccountProfile: "Wissel Rekening & Profiel",
    termsOfServiceV10: "Diensvoorwaardes v1.0",
    twoStepVerification: "Tweestap-verifikasie",
    twoStepVerification2faIsRequired: "Tweestap-verifikasie (2FA) is vir hierdie rekening vereis.",
    uniqueUsername: "Unieke Gebruikersnaam",
    updating: "Dateer op...",
    uploadCustomPhoto: "Laai Pasgemaakte Foto Op",
    userNotFound: "Gebruiker nie gevind nie",
    usernameIsInvalidOrAlreadyTaken: "Gebruikersnaam is ongeldig of reeds geneem",
    verificationFailedPleaseCheckYourCode: "Verifikasie het misluk. Kontroleer asseblief jou kode.",
    verificationToken: "Verifikasie-token",
    verificationTokenIsInvalidOrExpired: "Verifikasie-token is ongeldig of verval.",
    verifySignIn: "Verifieer & Meld Aan",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifieer met jou geregistreerde WebAuthn-sleutel of toestel-biometrie.",
    verifyWithPasskey: "Verifieer met Sleutel",
    verifyingPasskey: "Verifieer Sleutel...",
    veryStrongSecure: "Baie Sterk (Veilig)",
    veryWeak: "Baie Swak",
    welcomeToKurotube: "Welkom by KuroTube!",
    whatAreYourInterests: "Wat Is Jou Belangstellings?",
    youMustAgreeToTheKurotube: "Jy moet instem tot die KuroTube-diensvoorwaardes.",
    yourEmailHasBeenVerifiedPlease: "Jou e-pos is geverifieer! Meld asseblief aan.",
  },
  analytics: {
    activeDays: "aktiewe dae",
    activityIndex0100: "Aktiwiteitsindeks (0–100)",
    additionalCountriesBreakdown: "Bykomende Lande-uiteensetting",
    audienceAnalyticsCards: "Gehoor-ontledingskaarte",
    backToYourAudience: "Terug na Jou Gehoor",
    clipsCreated: "Knipsels geskep",
    completeBreakdown: "Volledige Uiteensetting",
    downloadPngCard: "Laai PNG-kaart Af",
    failedToRenderKurowrappedCard: "Kon nie KuroWrapped-kaart lewer nie.",
    favoriteChannels: "Gunsteling Kanale",
    hourlyViewingDensity: "Uurlikse Kykdigtheid",
    hrs: "ure",
    index0100: "Indeks 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped-kaart is gereed om te deel!",
    latestCreation: "Nuutste Skepping",
    latestRelease: "Nuutste Vrystelling",
    nextAudienceCard: "Volgende gehoorkaart",
    notesSaved: "Notas gestoor",
    onThisDayMemories: "Op Hierdie Dag-herinneringe",
    openFullBreakdown: "Open volledige uiteensetting",
    peak: "Piek",
    previousAudienceCard: "Vorige gehoorkaart",
    recentActivity: "Onlangse Aktiwiteit",
    selectKurowrappedYear: "Kies KuroWrapped-jaar",
    selected: "Gekies",
    sessionDurationDistribution: "Sessieduur-verspreiding",
    shareCard: "Deel Kaart",
    shares: "Delings",
    swipeTapAnyCardForFull: "Swiep & tik enige kaart vir volledige besonderhede",
    topVideosLiveStreams: "Top Video\u0027s & Regstreekse Strome",
    topZones: "Top Sones",
    totalFollowers: "Totale Volgers",
    videosDays: "Video\u0027s & Dae",
    viewCategoryDetails: "Bekyk kategorie-besonderhede",
    viewWatchesClipsAchievementsFromThis: "Bekyk kyke, knipsels & prestasies van hierdie dag in vorige jare",
    watchTime: "Kyktyd",
    watchTime_2: "Kyktyd",
    weeklyActivityDistribution: "Weeklikse Aktiwiteitsverspreiding",
    window: "Venster",
    yourAudience: "Jou Gehoor",
  },
  search: {
    allDurations: "Alle Duurtes",
    allQualities: "Alle Kwaliteite",
    allTypes: "Alle Tipes",
    anytime: "Enige Tyd",
    channels: "Kanale",
    communityCircles: "Gemeenskapskringe",
    contentChannels: "Inhoud & Kanale",
    duration: "Duur",
    episode: "Episode",
    exploreSearchContent: "Verken & Soek Inhoud",
    followers: "volgers",
    hasSubtitlesVtt: "Het Onderskrifte (VTT)",
    highestRated: "Hoogsste Gegradeer",
    insideVideoSubtitles: "Binne Video (Onderskrifte)",
    long10Min: "Lank (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "lede",
    mostPopular: "Gewildste",
    mostRelevant: "Mees Relevante",
    multiAudioDubbed: "Multi-klank / Gedoop",
    newest: "Nuutste",
    noMatchingResults: "Geen Ooreenstemmende Resultate Nie",
    quality: "Kwaliteit",
    resetFilters: "Herstel Filters",
    season: "Seisoen",
    seasons: "Seisoene",
    seriesSeasons: "Reekse & Seisoene",
    short1Min: "Kort (< 1 min)",
    showAllContent: "Wys Alle Inhoud",
    sortResults: "Sorteer resultate",
    thisMonth: "Hierdie Maand",
    thisWeek: "Hierdie Week",
    thisYear: "Hierdie Jaar",
    tryDifferentKeywordsOrAdjustDuration: "Probeer ander sleutelwoorde of pas duur-, kwaliteit- en oplaai-datumfilters aan.",
    typeWordsOrDialogueSpokenInside: "Tik woorde of dialoog wat binne video\u0027s in die soekbalk hierbo gepraat word om reguit na daardie oomblik te spring.",
    uploadDate: "Oplaai-datum",
    videoMood: "Videostemming",
    videos: "VIDEO\u0027S",
    visitChannel: "Besoek Kanaal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktiewe sessies, 2FA & privaatheid",
    allTopics: "Alle Onderwerpe",
    backToHelpCenter: "Terug na Hulpsentrum",
    clickToUploadScreenshot: "Klik om skermkiekie op te laai",
    closeTopicExplorer: "Sluit Onderwerpverkenner",
    configurePipCaptionsDanmaku: "Stel PiP, onderskrifte & danmaku op",
    contactUs: "Kontak Ons",
    describeYourIssueInDetailIncluding: "Beskryf jou probleem in detail, insluitend wanneer dit plaasgevind het of enige foutboodskappe...",
    didThisOfficialGuideHelpResolve: "Het hierdie amptelike gids gehelp om jou probleem op te los?",
    documentTableOfContents: "Dokument-inhoudsopgawe",
    expandAllSteps: "Brei Alle Stappe Uit",
    failedToSendSupportMessage: "Kon nie ondersteuningsboodskap stuur nie.",
    findGuidesFor60fpsPlaybackDanmaku: "Vind gidse vir 60FPS-terugspeel, danmaku, onderskrifte, rekeninginstellings en vanlyn-berging.",
    guideCategories: "Gidskategorieë",
    guideStepsCopiedToClipboard: "Gidsstappe na knipbord gekopieer.",
    guideSummary: "Gidsopsomming",
    guidelines: "Riglyne",
    help: "Hulp",
    helpPolicySettings: "Hulp- & Beleidsinstellings",
    helpCategories: "Hulpkategorieë",
    helpCenter: "Hulpsentrum",
    helpSettings: "Hulp-instellings",
    helpTopicExplorer: "Hulponderwerp-verkenner",
    helpTopicSearchResults: "Hulponderwerp-soekresultate",
    howCanWeHelp: "Hoe kan ons help?",
    issueCategory: "Probleemkategorie:",
    issueDescription: "Probleembeskrywing:",
    kurotubeHelpCenter: "KuroTube-hulpsentrum",
    kurotubeHelpTopicExplorer: "KuroTube-hulponderwerp-verkenner",
    loadingMoreTopics: "Laai meer onderwerpe...",
    manageCacheResolution: "Bestuur kas & resolusie",
    maximumScreenshotSizeIs5mb: "Maksimum skermkiekiegrootte is 5MB",
    noMatchingTopicsFound: "Geen Ooreenstemmende Onderwerpe Gevind Nie",
    notHelpful: "Nie Behulpzaam Nie",
    of: "van",
    officialGuide: "Amptelike Gids",
    officialNotesKuroteamTips: "Amptelike Notas & KuroTeam-wenke",
    officialPolicyLegalDocuments: "Amptelike Beleid & Regsdokumente",
    offlineDownloads: "Vanlyn-aflaaie",
    openHelpTopicExplorer: "Open Hulponderwerp-verkenner",
    openTopicExplorer: "Open Onderwerpverkenner",
    playerAudio: "Speler & Klank",
    pleaseDescribeYourIssueMin8: "Beskryf asseblief jou probleem (min 8 karakters)",
    pngJpgUpTo5mb: "PNG, JPG tot 5MB",
    popular: "Gewild",
    popularSearches: "Gewilde soektogte:",
    prerequisitesRequirements: "Voorvereistes & Vereistes",
    print: "Druk",
    privacy: "Privaatheid",
    questionsAboutThisPolicyContactKurotube: "Vrae oor hierdie beleid? Kontak KuroTube-ondersteuning.",
    quickJump: "Vinnige Sprong",
    quickSelfService: "Vinnige Selfdiens",
    readGuide: "Lees Gids",
    removeScreenshot: "Verwyder skermkiekie",
    reportAnIssue: "Rapporteer \u0027n Probleem",
    screenshotAttachmentOptional: "Skermkiekie-aanhangsel (Opsioneel):",
    screenshotPreview: "Skermkiekie-voorskou",
    searchHelpTopics: "Soek hulponderwerpe",
    searchTopicsDanmakuSubtitlesPip: "Soek onderwerpe (danmaku, onderskrifte, PiP)...",
    selectACategoryOrSearchStep: "Kies \u0027n kategorie of soek stap-vir-stap gidse",
    sendHelpMessage: "Stuur Hulpboodskap",
    sendTicketScreenshots: "Stuur kaartjie & skermkiekies",
    sendingReport: "Stuur Verslag...",
    show8PopularTopics: "Wys 8 Gewilde Onderwerpe",
    showing: "Wys",
    stepByStepProcedure: "Stap-vir-stap-prosedure",
    stillNeedHelpSendAnIssue: "Het jy nog hulp nodig? Stuur \u0027n probleemverslag aan die amptelike KuroTube-ondersteuningspan.",
    supportMessageSavedTheKurotubeSupport: "Ondersteuningsboodskap gestoor! Die KuroTube-ondersteunings- & Admin-span kan dit hersien.",
    terms: "Voorwaardes",
    thankYouForYourFeedback: "Dankie vir jou terugvoer!",
    thankYouForYourFeedbackOur: "Dankie vir jou terugvoer! Ons span verbeter steeds ons gidse.",
    theHelpTopicYouAreLooking: "Die hulponderwerp waarna jy soek, is dalk opgedateer of geskuif.",
    topicNotFound: "Onderwerp Nie Gevind Nie",
    topics: "onderwerpe",
    topics_2: "Onderwerpe",
    unableToCopyGuideRightNow: "Kan nie gids nou kopieer nie.",
    viewGuide: "Bekyk Gids",
    yesHelpful: "Ja, Behulpzaam",
  },
  misc: {
    more: "...meer",
    clickToTestActiveStateMicro: "(Klik om aktiewe toestand & mikro-animasie te toets)",
    noManualMeaningAdded: "(Geen handmatige betekenis bygevoeg nie)",
    you: "(Jy)",
    importFontsCssActive: "@import fonts.css aktief",
    msg_1ColorPaletteDesignTokens: "1. Kleurpalet & Ontwerp-tokens",
    msg_2TypographyKurofontShowcase: "2. Tipografie & KuroFont-vertoonkas",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako-gelukbringer (Chibi Blou Seekat)",
    msg_4CustomSvgIconSet26: "4. Pasgemaakte SVG-ikoonstel (26 Uniforme Ikone)",
    msg_5ReusableBaseUiComponents: "5. Herbruikbare Basis-UI-komponente",
    msg_6DigitCodeDoesNotMatch: "6-syfer-kode stem nie ooreen nie. Maak seker toestelklok is akkuraat en probeer weer.",
    accountIsRestrictedFromCreatingTime: "Rekening is beperk om tydkapsules te skep.",
    addedToPlaylist: "By speellys gevoeg!",
    additionalDetailsOptional: "Bykomende Besonderhede (Opsioneel)",
    allAnimeModernColorTokensKurofont: "Alle anime-moderne kleurtokens, KuroFont-tipografie, Tako-gelukbringer (6 houdings), 26 uniforme SVG-ikone met mikro-animasies en herbruikbare basiskomponente vir komende fases.",
    animation: "Animasie",
    animeVideoTitle: "Anime-videotitel",
    appLockPinMustBe4: "Toepassingslot-PIN moet 4 tot 8 syfers wees.",
    approveSuggestion: "Keur voorstel goed",
    approved: "Goedgekeur",
    approvedSkipSegments: "Goedgekeurde Oorslaan-segmente",
    audioSyncCalibration: "Klanksinchronisasie-kalibrasie",
    audioVolumeLevel: "Klankvolume-vlak",
    authenticationIsRequiredForThisAction: "Verifikasie is vir hierdie aksie vereis.",
    autoCommunity: "Outo-gemeenskap",
    autoSync: "Outo-sinchronisasie",
    autoplayMustBeMutedMuted1: "Outospeel (moet gedemp wees / muted=1)",
    autoplayNextVideo: "Speel Volgende Video Outomaties",
    avatarsBadgesChipsVideoCard: "Avatars, Kentekens, Skyfies & Videokaart:",
    backToFullEpisode: "Terug na Volledige Episode",
    blockedUrl: "Geblokkeerde URL",
    browserDoesNotSupportDuetRecording: "Blaaier Ondersteun Nie Duet-opname Nie",
    canvas2dContextIsUnavailable: "Canvas 2D-konteks is nie beskikbaar nie",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream word nie in hierdie WebView ondersteun nie",
    cardRescheduledForTomorrow1Day: "Kaart herskeduleer vir môre (1-dag-interval).",
    changesSavedSuccessfully: "Veranderinge suksesvol gestoor!",
    chapterOrSkipMarkerLabelIs: "Hoofstuk- of oorslaanmerker-etiket is vereis.",
    chapterTitleEGMainDiscussion: "Hoofstuktitel (bv. Hoofbespreking)",
    checkbox: "Merkblokkie",
    chooseOpmlXmlFile: "Kies .opml / .xml-lêer",
    clear: "Maak Skoon",
    clearMailbox: "Maak posbus skoon",
    clipTitleIsRequired: "Knipseltitel is vereis.",
    clipsHighlightsAreDisabledByThe: "Knipsels & Hoogtepunte is deur die skepper op hierdie video gedeaktiveer.",
    commentsAreDisabledOnThisVideo: "Opmerkings is op hierdie video gedeaktiveer.",
    communityChaptersSkipMarkers: "Gemeenskapshoofstukke & Oorslaanmerkers",
    communityCircle: "Gemeenskapskring",
    communityContribution: "Gemeenskapsbydrae",
    communityHighlights: "Gemeenskapshoogtepunte",
    communityHighlightsAreTurnedOffBy: "Gemeenskapshoogtepunte is deur die skepper vir hierdie video afgeskakel.",
    communityTrack: "Gemeenskapsnit",
    compareTwoVideosSideBySide: "Vergelyk twee video\u0027s langs mekaar met opsionele Meesterklok-sinchronisasie",
    configureIceStunTurn: "Stel ICE STUN TURN op",
    contentCategory: "Inhoudkategorie",
    contentIsLoadedDirectlyFromThe: "Inhoud word direk uit die plaaslike databasis gelaai. Meld aan as Admin om video\u0027s op te laai of demo-data te saai.",
    continueOpening: "Gaan Voort met Opening",
    continuePlayback: "Gaan Voort met Terugspeel",
    continueWatchingSeries: "Gaan Voort om Reeks te Kyk",
    contribute: "Dra By",
    contributeSubtitleAudioDub: "Dra Onderskrif / Klank-nasinkronisering By",
    contributionsAreDisabledForThisVideo: "Bydraes is vir hierdie video gedeaktiveer.",
    controlOriginal: "Beheer (Oorspronklik)",
    copyHtmlTags: "Kopieer HTML-merkers",
    copyIframe: "Kopieer Iframe",
    copyJson: "Kopieer JSON",
    copyUrlManuallyFromTheField: "Kopieer URL handmatig uit die veld.",
    createFirstClip: "Skep Eerste Knipsel",
    createYourFavoriteMomentClipFirst: "Skep eers jou gunsteling-oomblik-knipsel sodat die gemeenskap kan stem en \u0027n Hoogtepuntrol kan bou.",
    creatorCurated: "Deur Skepper Saamgestel",
    dataExportedToJson: "Data na JSON uitgevoer",
    databaseResetToDemoData: "Databasis herstel na demo-data",
    decisionPoint: "Beslissingspunt",
    defaultAudio: "Standaard Klank",
    defaultEmbedAudioTrack: "Standaard ingebedde klanksnit",
    defaultEmbedSubtitle: "Standaard ingebedde onderskrif",
    defaultMicrophone: "Standaard Mikrofoon",
    describeTheContextOrTimestampOf: "Beskryf die konteks of tydstempel van die probleem...",
    describeThisEpisodeOrSongLyrics: "Beskryf hierdie episode of liedjie-lirieke...",
    destinationDomain: "Bestemmingsdomein",
    devMailbox: "Ontwikkelaarposbus",
    disableHighlightsTab: "Deaktiveer Hoogtepunte-oortjie",
    documentId: "Dokument-ID",
    documents: "Dokumente",
    downloadQrSvg: "Laai QR SVG Af",
    dueDate: "Vervaldatum",
    dueNow: "Nou Verskuldig",
    duplicate: "Duplikaat",
    editPlaylist: "Wysig speellys",
    editVocabulary: "Wysig woordeskat",
    embedDisabledRestricted: "Inbedding Gedeaktiveer / Beperk",
    embedUrl: "Inbed-URL",
    enableDefaultSubtitles: "Aktiveer Standaard Onderskrifte",
    endSec: "Einde (sek)",
    enterAValidPinToDisable: "Voer \u0027n geldige PIN in om Toepassingslot te deaktiveer.",
    exampleCyberSakuraEpisode01: "Voorbeeld: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Voorbeeld: Engels (Fansub)",
    experimentConfigurationSavedAndStarted: "Eksperimentopstelling gestoor en begin.",
    exploreRecommended: "Verken Aanbevole",
    exported: "Uitgevoer:",
    feedIsUnavailable: "Voer is nie beskikbaar nie.",
    feedUrl: "Voer-URL",
    followYourFavoriteCreatorsSoTheir: "Volg jou gunsteling skeppers sodat hulle nuutste oplaaiings in die Volgendes-oortjie verskyn.",
    formInputsTextControls: "Vorminsette & Tekskontroles:",
    from: "Van:",
    gearClicked: "Rat geklik",
    goHome: "Gaan Tuis",
    heightPx: "Hoogte (px)",
    hoverForTooltip: "Beweeg oor vir Nutswenk",
    iceServerConfigurationPublicStunOptional: "ICE-bedieneropstelling (Openbare STUN & Opsionele TURN)",
    iframeHtmlCode: "Iframe HTML-kode",
    importOpml20SubscriptionsWith: "Voer OPML 2.0-intekeninge In (Met Voorskou)",
    indexeddbIsNotSupportedInThis: "IndexedDB word nie in hierdie omgewing ondersteun nie",
    infoNotificationDisplayed: "Inligtingskennisgewing gewys!",
    interactiveDrawer: "Interaktiewe Laai",
    interactiveEventsMustHaveBetween2: "Interaktiewe gebeurtenisse moet tussen 2 en 4 keuses hê.",
    internetConnectionRestored: "Internetverbinding herstel!",
    invalidChoice: "Ongeldige keuse.",
    invalidClipTimeRange: "Ongeldige knipsel-tydreeks.",
    invalidDateTimeFormatUseYyyy: "Ongeldige datum/tyd-formaat. Gebruik YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Ongeldige gebeurtenis-tydstempel.",
    invalidIanaTimezone: "Ongeldige IANA-tydsone.",
    invalidMoodSelection: "Ongeldige stemmingskeuse.",
    invalidOpmlFileOrBlockedBy: "Ongeldige OPML-lêer of deur sekuriteitskontrole geblokkeer.",
    invalidSettingsValue: "Ongeldige instellingswaarde.",
    invalidUrlFormat: "Ongeldige URL-formaat",
    jsonCopied: "JSON gekopieer",
    kurotubeFeaturedHighlights: "KuroTube Uitgeligte Hoogtepunte",
    kurotubeFeedRefreshed: "KuroTube-voer verfris!",
    kurotubeMyNotesBookmarks: "KuroTube My Notas & Boekmerke",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube benodig kamera- en mikrofoontoestemming om jou reaksie saam met die oorspronklike video op te neem. Die kamera sal nie outomaties opneem totdat jy Opneem druk nie.",
    kurotubeShareLink: "KuroTube-deelskakel",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Oorspronklike 60FPS Anime-videostroming",
    learning: "Leer",
    leave: "Verlaat",
    leftPanel: "Linker Paneel",
    less: "minder",
    lightMode: "Lig Modus",
    likedYourCommentHyperbubbleAnalogSynth: "Het van jou opmerking gehou: \"Hyperbubble analog synth klink ongelooflik\"",
    link: "Skakel:",
    localDbRoleSimulationJsonExport: "Plaaslike DB, rolsimulasie & JSON-uitvoer",
    localVerificationOrPasswordResetEmails: "Plaaslike verifikasie- of wagwoordherstel-e-posse sal hier verskyn.",
    m: "m",
    mailboxCleared: "Posbus skoongemaak",
    markerAppliedDirectlyToVideo: "Merker direk op video toegepas!",
    markerApprovedMergedIntoVideo: "Merker goedgekeur & in video saamgevoeg!",
    masterClockSynced: "Meesterklok: Gesinchroniseer",
    mastered: "Bemeester",
    meaning: "Betekenis",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder is nie in hierdie blaaier beskikbaar nie",
    mentionedYouInACommentTakokuro: "Het jou in \u0027n opmerking genoem: \"@takokuro kyk hierdie nuwe 4K 50fps fraktaal!\"",
    micMuted: "Mik Gedemp",
    microphonePermissionDeniedEnableRecordAudio: "Mikrofoontoestemming geweier. Aktiveer RECORD_AUDIO in Android/blaaier-instellings.",
    millisecondSyncCalibration: "Millisekonde-sinchronisasie-kalibrasie",
    moveHighlightDown: "Skuif hoogtepunt af",
    moveHighlightUp: "Skuif hoogtepunt op",
    myNotesBookmarks: "My Notas & Boekmerke",
    newPlaylistName: "Nuwe speellysnaam...",
    nextEp: "Volgende Ep",
    nextSlide: "Volgende skyfie",
    noDefaultSubtitle: "Geen Standaard Onderskrif Nie",
    noMatchingVocabularyFound: "Geen ooreenstemmende woordeskat gevind nie.",
    noVideoSegmentsToStitch: "Geen videosegmente om aanmekaar te stik nie",
    noVideosInThisCategory: "Geen Video\u0027s in Hierdie Kategorie Nie",
    notAuthorizedToApplyWinner: "Nie gemagtig om wenner toe te pas nie.",
    notAuthorizedToModifyThisExperiment: "Nie gemagtig om hierdie eksperiment te wysig nie.",
    notAuthorizedToRollBackExperiment: "Nie gemagtig om eksperiment terug te rol nie.",
    notesExportedToJsonJson: "Notas na JSON (.json) uitgevoer",
    notesExportedToMarkdownMd: "Notas na Markdown (.md) uitgevoer",
    notesForCreatorOptional: "Notas vir Skepper (Opsioneel)",
    notification: "Kennisgewing",
    now: "Nou",
    oembed10EndpointResponse: "oEmbed 1.0-eindpuntreaksie",
    officialKurotubeChannel: "Amptelike KuroTube-kanaal.",
    onlyAdminAccountsAreAllowedTo: "Slegs Admin-rekeninge mag hierdie vinnige oplaai-funksie gebruik.",
    onlyScheduledTimeCapsulesCanBe: "Slegs geskeduleerde tydkapsules kan gewysig word.",
    onlyTheVideoCreatorCanManage: "Slegs die videoskepper kan Hoogtepunte bestuur.",
    onlyTheVideoOwnerCanCreate: "Slegs die video-eienaar kan A/B-eksperimente skep.",
    onlyTheVideoOwnerCanManage: "Slegs die video-eienaar kan tydlynreaksies bestuur.",
    onlyTheVideoOwnerOrAdmin: "Slegs die video-eienaar of admin kan voorstelle goedkeur.",
    onlyTheVideoOwnerOrAdmin_2: "Slegs die video-eienaar of admin kan interaktiewe gebeurtenisse bestuur.",
    oopsSomethingWentWrong: "Oeps! Iets het verkeerd gegaan",
    opml20SubscriptionImport: "OPML 2.0-intekening-invoer",
    opmlXmlContents: "OPML XML-inhoud",
    options: "Opsies",
    originalVideo: "Oorspronklike video",
    pasteOpml20FileContents: "Plak OPML 2.0-lêerinhoud hier (bv. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Persoonlike Markdown-notas & tydstempelmerkers plaaslik gestoor en soek-geïndekseer",
    playAt: "Speel by",
    playBoth: "Speel Albei",
    playlistLinkCopied: "Speellys-skakel gekopieer!",
    playlistSavedToYourLibrary: "Speellys in jou biblioteek gestoor",
    pleaseSelectATrackFileFirst: "Kies asseblief eers \u0027n snitlêer.",
    pleaseSignInFirstToReport: "Meld asseblief eers aan om inhoud te rapporteer.",
    previewXml: "Voorskou XML",
    previousSlide: "Vorige skyfie",
    privateFeed: "Privaat Voer",
    privateOrScheduledVideosCannotBe: "Privaat of geskeduleerde video\u0027s kan nie via inbedding ingebed of gedeel word nie.",
    proposeNewMarker: "Stel Nuwe Merker Voor",
    publicFeedUrl: "Openbare Voer-URL",
    publicModerationApprovedContentOnly: "Slegs openbare moderering-goedgekeurde inhoud",
    publishReactionDuet: "Publiseer Reaksie-duet",
    pullDownToRefreshFeed: "Trek af om voer te verfris",
    questionOrPromptTextIsRequired: "Vraag- of aanwysteks is vereis.",
    reEnableHighlights: "Aktiveer Hoogtepunte Weer",
    reaction: "Reaksie",
    reactionDuetNotAllowed: "Reaksie-duet Nie Toegelaat Nie",
    reactionDuetPublishedWithOriginalVideo: "Reaksie-duet gepubliseer met oorspronklike video-toeskrywing!",
    reactionDuetStudio: "Reaksie-duet-studio",
    reactionDuetTitle: "Reaksie-duet-titel",
    reactions: "reaksies",
    readingRomaji: "Lees / Romaji",
    readyToAdd: "Gereed om by te voeg",
    readyToTalk: "Gereed om te praat",
    reconnect: "Herkoppel",
    reedSolomonQrCode: "Reed-Solomon QR-kode",
    refreshingVideosFromDatabase: "Verfris video\u0027s uit databasis...",
    rejectSuggestion: "Verwerp voorstel",
    releaseToRefreshFeed: "Laat los om voer te verfris",
    reportContent: "Rapporteer Inhoud",
    requestingCameraPermission: "Versoek Kameratoestemming...",
    resetTheEntireLocalDatabaseAnd: "Herstel die hele plaaslike databasis en herlaai demo-data?",
    restartHere: "Herbegin hier",
    restoreAutomaticSelection: "Herstel Outomatiese Keuse",
    retake: "Neem Weer",
    rightPanel: "Regter Paneel",
    rss20Atom10: "RSS 2.0 & Atom 1.0-voer",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom-voere is slegs beskikbaar vir openbare versamelings",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection is nie in hierdie WebView-omgewing beskikbaar nie.",
    saveConfiguration: "Stoor Opstelling",
    savePlaylist: "Stoor speellys",
    saveToPlaylist: "Stoor in Speellys",
    saveVocabularyFromTheVideoPlayer: "Stoor woordeskat uit die videospeler, oefen met SM-2-flitskaarte en voer jou Anki CSV-dek uit.",
    searchLanguageEnglishIndonesia: "Soek taal (English, Indonesia, 日本語...)",
    searchMyNotes: "Soek my notas",
    searchNoteTextBookmarkLabelsOr: "Soek notateks, boekmerketikette of videotitels...",
    searchWordReadingMeaning: "Soek woord, lees, betekenis...",
    selectADocumentToViewJson: "Kies \u0027n dokument om JSON-besonderhede te sien.",
    selectAVideoToPlay: "Kies \u0027n video om te speel",
    selectAnEmailToRead: "Kies \u0027n e-pos om te lees",
    selectAnOpmlFileOrPaste: "Kies eers \u0027n OPML-lêer of plak OPML XML-inhoud.",
    selectMicrophone: "Kies mikrofoon",
    selectReportReason: "Kies Verslagrede",
    selectRole: "Kies rol",
    shareEmbedVideo: "Deel & Bed Video In",
    shareLink: "Deel skakel",
    sharePlaylist: "Deel speellys",
    shareQrEmbed: "Deel, QR & Inbed",
    showAnswer: "Wys Antwoord",
    showPlayerControls: "Wys spelerkontroles",
    sideBySide: "Langs mekaar",
    signInAsOwnerOrAdmin: "Meld aan as eienaar of admin om voorstelle te hersien.",
    signInFirst: "Meld eers aan.",
    signInForStudyMode: "Meld Aan vir Studiemodus",
    signInToApplyTheExperiment: "Meld aan om die eksperimentwenner toe te pas.",
    signInToChooseABranch: "Meld aan om \u0027n tak of interaktiewe vasvra te kies.",
    signInToConfigure2faAuthenticator: "Meld aan om 2FA-verifikasie op te stel.",
    signInToConfigureVideoHighlights: "Meld aan om Video-hoogtepunte op te stel.",
    signInToCreateAPlaylist: "Meld aan om \u0027n speellys te skep",
    signInToCreateAndPublish: "Meld aan om knipsels te skep en te publiseer.",
    signInToEditATime: "Meld aan om \u0027n tydkapsule te wysig.",
    signInToEnableAppLock: "Meld aan om Toepassingslot te aktiveer.",
    signInToFollowChannels: "Meld aan om kanale te volg.",
    signInToLikeThisVideo: "Meld aan om van hierdie video te hou.",
    signInToManageAB: "Meld aan om A/B-eksperimente te bestuur.",
    signInToPostAComment: "Meld aan om \u0027n opmerking te plaas.",
    signInToReactToComments: "Meld aan om op opmerkings te reageer.",
    signInToRegisterAPasskey: "Meld aan om \u0027n Sleutel te registreer.",
    signInToRollBack: "Meld aan om terug te rol.",
    signInToSaveToWatch: "Meld aan om in Kyk Later te stoor.",
    signInToScheduleATime: "Meld aan om \u0027n tydkapsule te skeduleer.",
    signInToSendDanmaku: "Meld aan om danmaku te stuur.",
    signInToSendTimelineReactions: "Meld aan om tydlynreaksies te stuur.",
    signInToSuggestChaptersOr: "Meld aan om hoofstukke of oorslaanmerkers voor te stel.",
    signInToUpdateExperimentStatus: "Meld aan om eksperimentstatus op te dateer.",
    signInToVoteForThe: "Meld aan om vir die beste oomblik te stem.",
    signInToVoteOnThis: "Meld aan om oor hierdie videostemming te stem.",
    signInWithAnActiveAccount: "Meld aan met \u0027n aktiewe rekening om \u0027n Reaksie-duet te publiseer.",
    signInWithAnActiveAccount_2: "Meld aan met \u0027n aktiewe rekening om Studiemodus-woordeskat te stoor.",
    simulatedVerificationPasswordResetEmails: "Gesimuleerde verifikasie- & wagwoordherstel-e-posse",
    slider: "Skuifbalk",
    sm2Flashcards: "SM-2-flitskaarte",
    sortVocabulary: "Sorteer woordeskat",
    speaking: "Praat",
    speakingReleaseToMute: "Praat (Laat los om te demp)",
    splitComparisonView: "Gesplete Vergelykingsaansig",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: voor jou kykvordering (Tik om te onthul)",
    startSec: "Begin (sek)",
    startAtSpecificTimeT: "Begin by spesifieke tyd (?t=)",
    startDuetRecording: "Begin Duet-opname",
    startRecommendedVideosAutomatically: "Begin aanbevole video\u0027s outomaties",
    startSeconds: "Begin sekondes",
    started4k60fpsPremiereWorldWildlife: "4K 60FPS-première begin: World Wildlife Documentary",
    stopReviewDuet: "Stop & Hersien Duet",
    storageFullWhileAssemblingVideoFree: "Berging vol terwyl video saamgestel word. Maak plaaslike spasie vry en probeer weer.",
    studyModeStudySm2: "Studiemodus (Studie & SM-2)",
    submitContribution: "Dien Bydrae In",
    submitReport: "Dien Verslag In",
    submitTrackContribution: "Dien Snitbydrae In",
    subscribeChannel: "TEKEN IN OP KANAAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Onderskrif-vasgelegde woordeskat & gespasieerde herhaling-flitskaarte",
    successToast: "Sukses-roosterbrood",
    suggestChaptersSkipIntroOutroVote: "Stel hoofstukke, oorslaan inleiding/outro voor, stem of keur as eienaar goed",
    suggestionRejected: "Voorstel verwerp.",
    switchTestAccount: "Wissel Toetsrekening",
    switchToAdminDemoAccount: "Wissel na Admin / Demo-rekening",
    tabs: "Oortjies",
    takoMascotKawaiiModernComponents: "Tako-gelukbringer & Kawaii-moderne Komponente",
    tapCardToRevealMeaningReading: "Tik kaart om betekenis, lees & kontekssin te onthul",
    targetLanguage: "Teikentaal",
    technicalDetails: "Tegniese besonderhede",
    theCreatorHasDisabledCommunityContributions: "Die skepper het gemeenskapsbydraes vir hierdie video gedeaktiveer.",
    theHighlightsTabIsDisabledFor: "Die Hoogtepunte-oortjie is vir hierdie video gedeaktiveer.",
    theOriginalCreatorDisabledReactionDuet: "Die oorspronklike skepper het Reaksie-duet-toestemmings vir hierdie video gedeaktiveer.",
    theOriginalVideoCreatorDisabledReaction: "Die oorspronklike videoskepper het Reaksie-duet-toestemmings vir hierdie video gedeaktiveer.",
    theVideoOwnerHasDisabledEmbedding: "Die video-eienaar het inbedding vir hierdie inhoud gedeaktiveer.",
    theVotingPeriodForBestMoments: "Die stemtydperk vir beste oomblikke op hierdie video is gesluit.",
    thisDeviceBrowserDoesNotSupport: "Hierdie toestel/blaaier ondersteun nie WebRTC-mikrofooninvoer nie.",
    thisIsAFriendlyAnimeTooltip: "Hierdie is \u0027n vriendelike anime-nutswenk!",
    thisSideDrawerCanBeUsed: "Hierdie sylaai kan vir speellyste, kyk-later-wagrye of vinnige instellings gebruik word.",
    thisTotpCodeHasAlreadyBeen: "Hierdie TOTP-kode is reeds gebruik. Wag vir die volgende 30-sekonde-kode.",
    thisVideoIsUnavailableForEmbedding: "Hierdie video is nie beskikbaar vir inbedding weens modereringstatus nie.",
    tied: "Gelykop",
    timeCapsuleIsNoLongerIn: "Tydkapsule is nie meer in geskeduleerde status nie.",
    timeCapsuleLengthMustBe1500: "Tydkapsule-lengte moet 1500 karakters of minder wees.",
    timeCapsuleTextMustBe1: "Tydkapsule-teks moet 1 tot 1500 karakters wees.",
    timeCapsuleUnlockTimeMustBe: "Tydkapsule-ontsluittyd moet in die toekoms wees.",
    timedOutReadingVideoMetadataOr: "Uitgetel tydens lees van videometadata of lêer is beskadig.",
    timelineReactionsAreDisabledByThe: "Tydlynreaksies is deur die video-eienaar gedeaktiveer.",
    timingSyncNotesTranslationGlossaryOr: "Tydsberekening-sinchronisasienotas, vertaalwoordelys of krediete...",
    to: "Aan:",
    tokenCode: "Token-kode",
    totpAuthenticatorIsNotActiveOn: "TOTP-verifikasie is nie op hierdie rekening aktief nie.",
    totpCodeOrPasswordVerificationIs: "TOTP-kode of wagwoordverifikasie is nodig om 2FA te deaktiveer.",
    trackLabel: "Snit-etiket",
    trendingTopics: "Tendens-onderwerpe",
    trimClipBeforePublishing: "Sny Knipsel Voor Publikasie",
    tryPickingAnotherCategoryOrReset: "Probeer \u0027n ander kategorie kies of herstel die filter na Alles.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (opsioneel)",
    unknownLimitedContainerMetadataInBrowser: "Onbekend (beperkte houer-metadata in blaaier)",
    unlockTimeMustBeInThe: "Ontsluittyd moet in die toekoms wees.",
    unlockingNow: "Ontsluit nou",
    unmatched: "Ongeëwenaard",
    unrecognizedEncryptedTotpKeyFormat: "Onherkende geënkripteerde TOTP-sleutelformaat.",
    unsupportedPhotoFormatUsePngJpg: "Nie-ondersteunde fotoformaat. Gebruik .png, .jpg, .jpeg, .heic of .gif.",
    unsupportedReactionEmoji: "Nie-ondersteunde reaksie-emoji.",
    uploadAudioDubFileMp3Wav: "Laai Klank-nasinkroniseringslêer Op (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Laai Onderskriflêer Op (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Gebruik koptelefoon/oorfone tydens opname sodat die oorspronklike video-klank nie na jou mikrofoon terugvoer nie.",
    userAvatar: "Gebruiker-avatar",
    usesPublicStunByDefaultFor: "Gebruik openbare STUN by verstek vir P2P. Vir streng NAT oor netwerke, voer jou eie TURN-geloofsbriewe in (nooit hardgekodeer in die toepassing nie).",
    validationGoesHere: "Validering gaan hier...",
    verification: "Verifikasie",
    verifyAccount: "Verifieer Rekening",
    video: "video",
    videoCardClicked: "Videokaart geklik!",
    videoDescriptionSynopsis: "Videobeskrywing & Sinopsis",
    videoFileCouldNotBeDecoded: "Videolêer kon nie deur die blaaier-speler gedekodeer word nie.",
    videoIsUnavailableForHighlightVoting: "Video is nie beskikbaar vir hoogtepuntstemming nie.",
    videoIsUnavailableForTimeCapsules: "Video is nie beskikbaar vir tydkapsules nie.",
    videoLinkQrCode: "Video-skakel QR-kode",
    viewAllCategories: "Bekyk Alle Kategorieë",
    viewerReactionDensityMapOnTimeline: "Kykerreaksie-digtheidskaart op tydlyn",
    vocabulary: "Woordeskat",
    vocabularyUpdated: "Woordeskat opgedateer.",
    voiceRoomAccessDenied: "Stemkamer-toegang geweier.",
    voteForTopMomentClipsFrom: "Stem vir top-oomblik-knipsels uit hierdie episode om in die Hoogtepuntrol te verskyn.",
    votingClosed: "Stemming Gesluit",
    votingOpen: "Stemming Oop",
    watchNow: "KYK NOU",
    watchRoomVoiceChat: "Kykkamer-stemgesels",
    widthPx: "Breedte (px)",
    word: "Woord",
    youDoNotHavePermissionTo: "Jy het nie toestemming om hierdie tydkapsule te wysig nie.",
    yourAccountIsRestrictedFromVoting: "Jou rekening is beperk om te stem.",
    yourReportHasBeenSentTo: "Jou verslag is aan die KuroTube-moderingspan gestuur.",
    yourStoryPathMap: "Jou Storiepad-kaart",
    daySun: "So",
    dayMon: "Ma",
    dayTue: "Di",
    dayWed: "Wo",
    dayThu: "Do",
    dayFri: "Vr",
    daySat: "Sa",
    sleepModeActiveAutoplayPaused: "Slaapmodus aktief — outospeel gepouseer.",
    loopRecordingEmptyCors: "Lusopname is leeg. Maak seker die video speel en ondersteun CORS.",
    noEffect: "Geen Effek Nie",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura-raam",
    studioVignette: "Studio-vignet",
    calculating: "Bereken...",
    fileWord: "lêer",
    msg_28Days: "28 Dae",
    welcomeYourCommunity: "Verwelkom Jou Gemeenskap",
    inviteFollowersToStartADiscussion: "Nooi volgers om \u0027n bespreking te begin deur \u0027n gereed-vir-gebruik studio-verwelkomingsboodskap te plaas.",
    useTemplate: "Gebruik Sjabloon",
    pinFeaturedPost: "Speld Uitgeligte Plasing Vas",
    highlightReleaseSchedulesOrYourLatest: "Lig vrystellingskedules of jou nuutste peiling heel bo aan die gemeenskapsvoer uit.",
    managePin: "Bestuur Speld",
    growYourCommunity: "Laat Jou Gemeenskap Groei",
    inviteMoreFansToJoinBy: "Nooi meer aanhangers om aan te sluit deur jou kanaal-gemeenskapspilpunt-skakel te deel.",
    publicCreatorOnly: "Publiek • Slegs Skepper",
    creatorOnlyPostsModeActive: "Slegs-skepper-plasingsmodus aktief",
    creatorOnly: "Slegs Skepper",
    myPosts: "My plasings",
    saveModerationSettings: "Stoor Modereringsinstellings",
    promoteToModerator: "Bevorder tot Moderator",
    memberMutedFor15Minutes: "Lid vir 15 minute gedemp.",
    mute15Minutes: "Demp 15 minute",
    notFound: "Nie Gevind Nie",
    noNotifications: "Geen kennisgewings nie",
    tapToExpand: "Tik om uit te brei",
    mentionMessageCollapsedTapToShow: "Vermelding (@)-boodskap ingevou — Tik om te wys",
    kidsProfile: "+ Kinderprofiel",
    darkDefault: "Donker (Standaard)",
    light: "Lig",
    amoledPureBlack: "AMOLED Suiwer Swart",
    highContrastWcagAaa: "Hoë Kontras (WCAG AAA)",
    fullAnimations: "Volledige Animasies",
    reducedMotion: "Verminderde Beweging",
    offNoTransitions: "Af (Geen Oorgange Nie)",
    msg_56pxLarge: "56px (Groot)",
    comfortableDefault: "Gemaklik (Standaard)",
    shortcutGuide: "Kortpad \"?\" Gids",
    smooth60fps: "Gladde 60fps",
    batterySaver: "Batterybespaarder",
    maxQuality: "Maks Kwaliteit",
    quietHoursOff: "Stil Ure: AF",
    viewer: "Kyker",
    incognitoOff: "Incognito af",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Sleutels, Toepassingslot-PIN & Sessies",
    preferNotToSay: "Verkies om nie te sê nie",
    apply: "Pas Toe",
    thatNicknameIsReservedOrDisallowed: "Daardie bynaam is gereserveer of nie toegelaat nie.",
    saveAvatar: "Stoor Avatar",
    month: "Maand",
    standby: "Bystand",
    deviceSettings: "Toestelinstellings",
    disabledAll: "Alles Gedeaktiveer",
    highBetterQualityClearerImages: "Hoog (Beter kwaliteit, duideliker beelde)",
    autoRecommended: "Outo (aanbeveel)",
    adjustsToGiveYouTheBest: "Pas aan om jou die beste ervaring vir jou omstandighede te gee",
    higherPictureQuality: "Hoër beeldkwaliteit",
    usesMoreData: "Gebruik meer data",
    dataSaver: "Databespaarder",
    lowerPictureQuality: "Laer beeldkwaliteit",
    higherAudioQuality: "Hoër klankkwaliteit",
    availableForSomeVideosWithKurotube: "Beskikbaar vir sommige video\u0027s met KuroTube Premium. Gebruik meer data.",
    usesLessData: "Gebruik minder data",
    enableAutoPlay: "Aktiveer Outo-speel",
    autoPlayOnWiFiData: "Outo-speel op Wi-Fi/Data-vry/Mobiel",
    default: "Standaard",
    browserPictureInPictureApiIs: "Blaaier se Prent-in-Prent-API is nie op hierdie blaaier beskikbaar nie; terugval-mini-speler bly aktief.",
    standardMode: "Standaard Modus",
    autoBalanceVolumeBetweenDifferentVideos: "Balanser volume outomaties tussen verskillende video\u0027s",
    highDynamicMode: "Hoë Dinamiese Modus",
    retainMoreSoundDetailsButVolume: "Behou meer klankbesonderhede, maar volume is kleiner",
    downloadVideosToSdCardNo: "Laai video\u0027s na SD-kaart af (geen verwyderbare SD-kaart op hierdie toestel opgespoor nie)",
    supporterRanksTierBadges: "Ondersteuner-range & Vlak-kentekens",
    activeViewersBuildChannelLoyaltyPoints: "Aktiewe kykers bou kanaal-lojaliteitspunte tydens KuroTube-regstreekse uitsendings om op die top-ondersteuner-bord te verskyn en kanaal-vlak-kentekens te vertoon. As dit afgeskakel word, verberg dit jou rang op die bord en deaktiveer dit vlak-kentekens.",
    liveWatchExpBonus: "Regstreekse Kyk-EXP-bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Jou KuroTube-rekening verdien bestendig bonus-EXP terwyl jy aktief na lopende regstreekse strome kyk.",
    liveGiftStickerHighlights: "Regstreekse Geskenk- & Plakker-hoogtepunte",
    animatedStickerMilestonesAndKurocoinSupport: "Geanimeerde plakker-mylpale en KuroCoin-ondersteuningsgeskenke wat tydens \u0027n uitsending gestuur word, verskyn as uitgeligte kennisgewings in die stroom-geselsvoer.",
    copyDiagnosticInfo: "Kopieer Diagnostiese Inligting",
    submitFeedback: "Dien Terugvoer In",
    notYetCertified: "Nog Nie Gesertifiseer Nie",
    msg_15Minutes: "15 minute",
    msg_30Minutes: "30 minute",
    msg_60Minutes: "60 minute",
    msg_120Minutes: "120 minute",
    postUnpinned: "Plasing ontspeld.",
    readMore: "...Lees meer",
    postPublishedSuccessfully: "Plasing suksesvol gepubliseer!",
    showSceneStrip: "Wys Toneelstrook",
    controlA: "Beheer (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "A/B-eksperiment-konsep gestoor.",
    addVariantC: "+ Voeg Variant C By",
    optionAExploreNorthCorridor: "Opsie A — Verken Noord-korridor",
    optionBReturnToMainDeck: "Opsie B — Keer Terug na Hoofdek",
    startingPreFlightQa: "Begin Pre-Flight QA...",
    startPreFlightQa: "Begin Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Alle kontroles geslaag sonder waarskuwings",
    requiresAudioDecodeVideoMetadata: "Vereis klankdekodering + videometadata",
    totalViews: "Totale Kyke",
    avgWatchTime: "Gem. Kyktyd",
    interactionsReactions: "Interaksies & Reaksies",
    channelFollowers: "Kanaalvolgers",
    trafficSources: "Verkeerbronne",
    viewerDevices: "Kykertoestelle",
    estimatedRegionCountryLocale: "Geskatte Streek / Land (Lokaal)",
    submitAppealRequest: "Dien Appèlversoek In",
    showMore: "Wys meer",
    anyoneCanSearchForAndView: "Enigiemand kan soek vir en sien",
    anyoneWithTheLinkCanView: "Enigiemand met die skakel kan sien",
    onlyYouAndPeopleYouChoose: "Slegs jy en mense wat jy kies kan sien",
    pickADateAndTimeTo: "Kies \u0027n datum en tyd om jou video publiek of Première te maak",
    private: "privaat",
    createAdd: "Skep & Voeg By",
    webhookPaused: "Webhook gepouseer.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Aflewering gepoog en aangeteken (kontroleer eindpunt CORS/bediener as status herprobeer).",
    usageTester: "Gebruik & Toetser",
    documentation: "Dokumentasie",
    neverUsed: "Nooit gebruik nie",
    enable: "Aktiveer",
    sendRequest: "Stuur Versoek",
    localAudioReady: "Plaaslike klank gereed",
    cameraUnavailable: "Kamera Nie Beskikbaar Nie",
    less_2: "Minder",
    notMadeForKids: "Nie Vir Kinders Gemaak Nie",
    practiceMode: "Oefenmodus",
    holdRiskyChatMessagesForReview: "Hou riskante geselsboodskappe vir hersiening",
    showTopFansLeaderboardDuringLive: "Wys Top-aanhangers-leierbord tydens regstreeks",
    grantWatchTimeExpToViewers: "Ken kyktyd-EXP aan kykers toe",
    showLiveMilestoneCelebrations: "Wys regstreekse mylpaalvierings",
    permissionRequired: "Toestemming vereis",
    reviewContributions: "Hersien Bydraes",
    commentsDanmaku: "Opmerkings & Danmaku",
    communityPosts: "Gemeenskapsplasings",
    hideComment: "Versteek opmerking",
    hideDanmaku: "Versteek danmaku",
    attachImageOptional: "Heg Beeld Aan (Opsioneel)",
    shortsVideo: "Shorts-video",
    manageContent: "Bestuur Inhoud",
    retentionViewsPerformance: "Behoud, kyke & prestasie",
    uploadQueue: "Oplaai-wagry",
    chunkedMultiPartUploads: "Gedeeltelike & meerdelige oplaaiings",
    premiereSchedule: "Première-skedule",
    configureCountdownWaitingRoom: "Stel aftelling & wagkamer op",
    statusAppeals: "Status & Appèlle",
    policyAccountReviews: "Beleid- & rekeninghersienings",
    deviceAudio: "Toestelklank",
    addSound: "Voeg klank by",
    startShortsRecording: "Begin Shorts-opname",
    heldWiFiOnlyUploadIs: "Ge-hou (Slegs-Wi-Fi-oplaai is in Databesparingsinstellings geaktiveer)",
    auto169HdRatioDetection: "Outo (16:9 HD / Verhouding-opsporing)",
    selectVideosToUpload: "Kies video\u0027s om op te laai",
    recommendedForRegularVideosAutoShorts: "Aanbeveel vir gewone video\u0027s & outo-Shorts",
    publishedDirectlyToTheKurotubeShorts: "Direk na die KuroTube Shorts-voer gepubliseer",
    groupSequentialEpisodesP1P2Etc: "Groepeer opeenvolgende episodes (P1, P2, ens.)",
    watchRelatedEpisode: "Kyk verwante episode",
    aiDisclosure: "AI-openbaarmaking",
    tags: "Merkers",
    includesPaidPromotion: "Sluit betaalde promosie in",
    uploadSubtitlesOrAutoGenerate: "Laai Onderskrifte Op of Genereer Outomaties",
    manageMultiLanguageDubbing: "Bestuur veeltalige nasinkronisering",
    manageVideoVersions: "Bestuur videoweergawes",
    thumbnailsPerLanguage: "Duimnaels per taal",
    manageVideoChapters: "Bestuur videohoofstukke",
    passedAllPreFlightQaChecks: "Alle Pre-Flight QA-kontroles geslaag",
    xRayCardAdded: "X-Ray-kaart bygevoeg.",
    addNewXRayCard: "Voeg Nuwe X-Ray-kaart By",
    addXRayCard: "Voeg X-Ray-kaart By",
    suggestionSubmittedForCommunityVotingOwner: "Voorstel ingedien vir gemeenskapsstemming & eienaar-goedkeuring.",
    labelEGAnimeIntroEnd: "Etiket (bv. Anime-intro / Eindkrediete)",
    pending: "Hangende",
    removedFromPlaylist: "Uit speellys verwyder",
    linkQr: "Skakel & QR",
    embed: "Bed In",
    signInToSaveStudyVocabulary: "Meld aan om studie-woordeskat te stoor.",
    captureVocabularyLoopLine: "Vang Woordeskat & Lus Lyn",
    saveVocabularyStudyMode: "Stoor Woordeskat (Studiemodus)",
    moment: "Oomblik",
    closeVocabularyForm: "Sluit woordeskatvorm",
    loopThisLine: "Lus Hierdie Lyn",
    repeatSegment: "Herhaal segment",
    loopActive: "Lus Aktief",
    loopLine: "Lus Lyn",
    tapAWordFromTheActive: "Tik \u0027n woord uit die aktiewe onderskrif of wysig direk:",
    wordPhrase: "Woord / Frase",
    eGNakama: "bv. ありがとう / nakama...",
    readingOptional: "Lees (Opsioneel)",
    eGArigatou: "bv. arigatou",
    meaningTranslation: "Betekenis / Vertaling",
    eGThankYou: "bv. Dankie",
    additionalNotesOptional: "Bykomende Notas (Opsioneel)",
    usageContextOrGrammarNotes: "Gebruikskonteks of grammatikanotas...",
    openStudy: "Open /study",
    saveToFlashcards: "Stoor in Flitskaarte",
    signInToUseWatchLater: "Meld aan om Kyk Later te gebruik",
    videoLinkCopiedToClipboard: "Videoskakel na knipbord gekopieer!",
    unableToCopyLink: "Kan nie skakel kopieer nie",
    videoHiddenFromYourRecommendations: "Video uit jou aanbevelings versteek",
    reportVideo: "Rapporteer Video",
    study: "Studie",
    joinVoice: "Sluit Aan by Stem",
    holdPttOrVKey: "Hou PTT (of V-sleutel) in",
    micActive: "Mik Aktief",
    listen: "Luister",
    copyOrderNo: "Kopieer Bestelnr.",
    demoBadgeHidden: "\"DEMO\" kenteken versteek.",
    startingDemoDataGeneration: "Begin demo-data-generering...",
    seeder: "Saaier",
    gamification: "Gamifikasie",
    allStatuses: "Alle Statusse",
    video_2: "Video",
    removedVideo: "Verwyderde Video",
    accountBanned: "Rekening verban.",
    info: "Inligting",
    warning: "Waarskuwing",
    thankYouForSupportingThisWeek: "Dankie dat jy hierdie week se spesiale episode-vrystelling ondersteun! Bly ingeskakel vir agter-die-skerms-knipsels in die Video\u0027s & Shorts-oortjie.",
    msg_2HoursAgo: "2 ure gelede",
    openAnimationCollection1BigBuck: "Open Animasieversameling #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Open Animasieversameling #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Open Animasieversameling #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Open Animasieversameling #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Vinnige Beweging Vertikale Toets — Hoë Raampresisie",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Ekstreme Aksie — Stadige Beweging-duidelikheid",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 dae gelede",
    verticalOceanWavesHdTropicalScenery: "Vertikale Oseaangolwe — HD Tropiese Toneel",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 dae gelede",
    polls: "Peilings",
    writeAPostOrDiscussionFor: "Skryf \u0027n plasing of bespreking vir hierdie kanaal...",
    joinCircle: "Sluit Aan by Kring",
    sendAMessageToTheChat: "Stuur \u0027n boodskap aan die geselskamer...",
    joinCircleToSendMessages: "Sluit aan by Kring om boodskappe te stuur",
    rsvpConfirmed: "RSVP bevestig!",
    watchPartyReminderEnabled: "Kykpartytjie-herinnering geaktiveer!",
    wiFiCellular: "Wi-Fi & Sellulêr",
    popularTopics: "Gewilde Onderwerpe",
    yourFeedbackHasBeenNotedTo: "Jou terugvoer is aangeteken om hierdie gids te verbeter.",
    copySteps: "Kopieer Stappe",
    collapseAllSteps: "Vou Alle Stappe Toe",
    kurowrappedCardDownloaded: "KuroWrapped-kaart afgelaai!",
    memoryCardDownloaded: "Geheuekaart afgelaai.",
    clips: "Knipsels",
    badges: "Kentekens",
    tapArrowsToBrowseOtherDates: "Tik pyltjies om ander datums te blaai",
    allActive: "Alle Aktiewe",
    archive: "Argief",
    personal: "Persoonlik",
    directChat: "Direkte Gesels",
    unarchived: "Gedeargiveer.",
    notes: "Notas",
    note: "Nota",
    importantPriority: "Belangrik & Prioriteit",
    readyToPreview: "Gereed om te Voorskou",
    buildDigest: "Bou Opsomming",
    newVideoAlertsFromChannelsYou: "Nuwe video-waarskuwings van kanale wat jy volg, opmerkingantwoorde en interaksies sal hier intyds verskyn.",
    setPriority: "Stel Prioriteit",
    markAsRead: "Merk as gelees",
    markChannelPriority: "Merk Kanaalprioriteit",
    unlockPrivateVault: "Ontsluit Privaatkluis",
    offItemsRemainInThisVault: "Af: Items bly in hierdie kluislys maar bly sigbaar in hoofvoere.",
    vaultQuickHideDisabled: "Kluis-vinnig-versteek gedeaktiveer",
    wellbeing: "Welstand",
    lockedByAppLockPin: "Gesluit deur Toepassingslot-PIN",
    playVideo: "Speel Video",
    pauseShort: "Pouseer Short",
    youGuest: "Jy (Gas)",
    noShortsVideos916Yet: "Nog Geen Shorts-video\u0027s (9:16) Nie",
    resetFiltersToGetBackTo: "Herstel filters om weer al KuroTube Shorts te geniet.",
    sendFeedback: "Stuur Terugvoer",
    masterClockFree: "Meesterklok: Vry",
    content: "Inhoud",
    premiere: "Première",
    appeals: "Appèlle",
    allDueCardsCompleted: "Alle Verskuldigde Kaarte Voltooi!",
    theSm2AlgorithmHasScheduled: "Die SM-2-algoritme het jou volgende hersieningsessie volgens jou bemeestering geskeduleer.",
    again: "Weer",
    msg_1Day: "1 dag",
    hard: "Moeilik",
    good: "Goed",
    easy: "Maklik",
    msg_1TokensColors: "1. Tokens & Kleure",
    msg_2TypographyKurofont: "2. Tipografie (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako-gelukbringer (6 Houdings)",
    msg_426SvgIconSet: "4. 26 SVG-ikoonstel",
    msg_5BaseUiComponents: "5. Basis-UI-komponente",
    darkMode: "Donker Modus",
    sensorReady: "Sensor Gereed",
    network: "Netwerk",
    power: "Krag",
    bedtimeModeActiveNow: "Slaaptydmodus nou aktief",
    enableBedtimeModeNowTestUi: "Aktiveer Slaaptydmodus Nou (Toets UI-verduistering)",
    kidsProfileAvailable: "Kinderprofiel Beskikbaar",
    sendRecoveryLink: "Stuur Herstel-skakel",
    saveNewPassword: "Stoor Nuwe Wagwoord",
    passwordReset: "Wagwoordherstel",
    localAccountPasswordResetRequestClick: "Plaaslike rekening-wagwoordherstelversoek. Klik die knoppie hieronder om jou wagwoord te herstel.",
    experimentConfigurationSaved: "Eksperimentopstelling gestoor.",
    videoTitleAndThumbnailRestoredTo: "Videotitel en duimnael herstel na voor-eksperiment-basislyn.",
    newTrackContributionPendingReview: "Nuwe Snitbydrae Wag op Hersiening",
    trackContributionRejected: "Snitbydrae Verwerp",
    trackContributionApproved50Exp: "Snitbydrae Goedgekeur! (+50 EXP)",
    channelNotFound: "Kanaal nie gevind nie.",
    privateOrUnlistedPlaylistsAreNot: "Privaat of ongelyste speellyste word nie via openbare voere blootgestel nie.",
    kurotubePlaylist: "KuroTube-speellys",
    channelNotFoundInLocalKurotube: "Kanaal nie in plaaslike KuroTube-gids gevind nie.",
    alreadySubscribed: "Reeds ingeteken.",
    signInToImportOpmlSubscriptions: "Meld aan om OPML-intekeninge in te voer.",
    simulatedTemporaryFailureWhileWritingSubscription: "Gesimuleerde tydelike mislukking tydens skryf van intekening.",
    channelIsNoLongerAvailable: "Kanaal is nie meer beskikbaar nie.",
    failedToSubscribeToThisChannel: "Kon nie op hierdie kanaal inteken nie.",
    dailyCheckIn: "daaglikse inklok",
    missionRewardClaim: "missiebeloning-eis",
    highlightVote: "hoogtepuntstem",
    msg_127001Local2fa: "127.0.0.1 (Plaaslik + 2FA)",
    verifyYourKurotubeAccount: "Verifieer Jou KuroTube-rekening",
    ifTheEmailIsRegisteredA: "As die e-pos geregistreer is, is \u0027n herstel-skakel na jou inboks gestuur (kontroleer /dev/mailbox).",
    resetYourKurotubePassword: "Herstel Jou KuroTube-wagwoord",
    passwordResetLinkHasBeenSent: "Wagwoordherstel-skakel is gestuur na /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Outo-opsomming: Hoë-kwaliteit anime- en speletjie-inhoud aangebied deur KuroTube.",
    usernameMustBe330Characters: "Gebruikersnaam moet 3-30 karakters wees (kleinletters, syfers, _, ., -)",
    invalidEmailFormat: "Ongeldige e-posformaat",
    videoTitleCannotBeEmpty: "Videotitel kan nie leeg wees nie",
    videoTitleMax100Characters: "Videotitel maks 100 karakters",
    commentCannotBeEmpty: "Opmerking kan nie leeg wees nie",
    commentMax2000Characters: "Opmerking maks 2 000 karakters",
    clipTitleIsRequired_2: "Knipseltitel is vereis",
    clipDurationMustBeBetween5: "Knipselduur moet tussen 5 en 60 sekondes wees",
    seriesTitleIsRequired: "Reekstitel is vereis",
    seasonTitleIsRequired: "Seisoentitel is vereis",
    episodeTitleAndVideoReferenceAre: "Episode-titel en videoverwysing is vereis",
    invalidWatchlistStatus: "Ongeldige kyklysstatus",
    seriesRatingMustBeBetween1: "Reeksgradering moet tussen 1 en 10 wees",
    releaseScheduleMustHaveATitle: "Vrystellingskedule moet \u0027n titel en geldige UTC ISO-tyd hê",
    subtitleAudioContributionDataIsIncomplete: "Onderskrif/klank-bydraedata is onvolledig",
    contributionRequestMustIncludeVideoType: "Bydraeversoek moet video, tipe en taal insluit",
    interactiveEventMustHaveAPrompt: "Interaktiewe gebeurtenis moet \u0027n aanwysing en 2-4 keuses hê",
    invalidTimelineReactionEmojiOrTimestamp: "Ongeldige tydlynreaksie-emoji of tydstempel",
    securityAuditLogRequiresUidAction: "Sekuriteitsouditlog vereis uid, aksie en opsomming.",
    sensitiveDataCannotBeStoredIn: "Sensitiewe data kan nie in ouditlogboeke gestoor word nie.",
    mfaCredentialsRequireOwnerUid: "MFA-geloofsbriewe vereis eienaar-uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA-geheime, PINs of herstelkodes moet nie in gewone teks gestoor word nie.",
    invalidSpoilerProgress: "Ongeldige bederfvordering.",
    xRayCardRequiresVideoidAnd: "X-Ray-kaart vereis videoId en titel.",
    xRayCardTimeRangeMust: "X-Ray-kaart tydreeks moet voldoen aan 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray-voorstel vereis \u0027n titel.",
    invalidXRaySuggestionCategory: "Ongeldige X-Ray-voorstelkategorie.",
    invalidXRaySuggestionTimeRange: "Ongeldige X-Ray-voorstel-tydreeks.",
    vocabularyEntryRequiresAWordAnd: "Woordeskatinskrywing vereis \u0027n woord en videoverwysing.",
    invalidVocabularyTimestamp: "Ongeldige woordeskat-tydstempel.",
    sm2StudyCardMustLink: "SM-2-studiekaart moet na \u0027n woordeskatinskrywing skakel.",
    sm2EaseFactorMinimumIs: "SM-2-gemakfaktor-minimum is 1.3.",
    invalidSm2Interval: "Ongeldige SM-2-interval.",
    invalidPrivateVaultStructure: "Ongeldige Privaatkluis-struktuur.",
    timeCapsuleRequiresVideoAuthorUnlock: "Tydkapsule vereis video, outeur, ontsluittyd en tydsone.",
    timeCapsuleContentMustBe1: "Tydkapsule-inhoud moet 1 tot 1500 karakters wees.",
    invalidTimeCapsuleUnlockTimeFormat: "Ongeldige tydkapsule-ontsluittyd-formaat.",
    invalidWatchRoomVoiceParticipantData: "Ongeldige Kykkamer-stemdeelnemer-data.",
    incompleteWebrtcSignal: "Onvolledige WebRTC-sein.",
    aBExperimentRequiresAtLeast: "A/B-eksperiment vereis minstens 2 variante en \u0027n videoverwysing.",
    maximum3ThumbnailVariantsAnd2: "Maksimum 3 duimnaelvariante en 2 titelvariante per A/B-eksperiment.",
    invalidABExperimentTelemetry: "Ongeldige A/B-eksperiment-telemetrie.",
    invalidABEventType: "Ongeldige A/B-gebeurtenistipe.",
    invalidCommunityHighlightVote: "Ongeldige gemeenskapshoogtepunt-stem.",
    invalidVideoHighlightConfiguration: "Ongeldige video-hoogtepunt-opstelling.",
    invalidHighlightMode: "Ongeldige hoogtepuntmodus.",
    invalidPreFlightQaReport: "Ongeldige Pre-Flight QA-verslag.",
    settingsDocumentRequiresUidAndGroupid: "Instellingsdokument vereis uid en groupId.",
    unsupportedSettingsSchemaVersion: "Nie-ondersteunde instellings-skemaweergawe.",
    feedbackCategoryIsRequired: "Terugvoerkategorie is vereis.",
    feedbackMessageMustBeBetween5: "Terugvoerboodskap moet tussen 5 en 4000 karakters wees.",
    kurotubeSecurity: "KuroTube-sekuriteit",
    newDeviceLoginDetected: "Nuwe Toestel-aanmelding Opgespoor",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA-verifikasie op rekening geaktiveer.",
    totp2faAuthenticatorDisabled: "TOTP 2FA-verifikasie gedeaktiveer.",
    totpChallengeVerifiedSuccessfully: "TOTP-uitdaging suksesvol geverifieer.",
    msg_10NewSingleUseRecoveryCodes: "10 nuwe eenmalige herstelkodes is gegenereer.",
    invalidOrAlreadyUsedRecoveryCode: "Ongeldige of reeds gebruikte herstelkode.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn-sleutelverifikasie het geslaag.",
    passkeyRemovedFromAccount: "Sleutel van rekening verwyder.",
    appLockDisabled: "Toepassingslot gedeaktiveer.",
    appLockUnlockedWithPin: "Toepassingslot met PIN ontsluit.",
    appLockPinAttemptFailed: "Toepassingslot-PIN-poging het misluk.",
    directMessage: "direkte boodskap",
    image: "[Beeld]",
    messageDeleted: "Boodskap uitgevee",
    dynamicsPost: "dinamika-plasing",
    postComment: "plasing-opmerking",
    casualHangoutForCircleMembers: "Gemaklike kuier vir kringlede",
    episodeTheoriesLoreRecommendations: "Episode-teorieë, lore & aanbevelings",
    yourCircleMembershipRequestHasBeen: "Jou Kring-lidmaatskapversoek is aanvaar.",
    circleRoomMessage: "kring-kamer-boodskap",
    messageDeletedByModerator: "Boodskap deur moderator uitgevee",
    messageRemovedByModerator: "Boodskap deur moderator verwyder",
    kurotubeModeration: "KuroTube-modering",
    accountWarning: "Rekeningwaarskuwing",
    accountSuspended: "Rekening Opgeskort",
    kurotubeAppealsTeam: "KuroTube-appèlspan",
    appealRejected: "Appèl Verwerp",
    timeCapsule: "tydkapsule",
    timeCapsuleUnlocked: "Tydkapsule Ontsluit",
    videoWasRemovedOrHiddenBy: "Video is deur moderering verwyder of versteek voor kapsule ontsluit is.",
    videoCommentsWereDisabledByThe: "Video-opmerkings is deur die skepper gedeaktiveer toe die ontsluittyd aangebreek het.",
    timelineReactions: "tydlynreaksies",
    directMessage_2: "Direkte Boodskap",
    videoReaction: "video-reaksie",
    videoComment: "video-opmerking",
    commentReaction: "opmerking-reaksie",
    videosSavedToWatchLater: "Video\u0027s in Kyk Later gestoor.",
    signInToJoinWatchRoom: "Meld aan om by Kykkamer-stemgesels aan te sluit.",
    yourAccountIsRestrictedFromAccessing: "Jou rekening is beperk om toegang tot stemgesels te kry.",
    thisPrivateCircleWatchPartyRoom: "Hierdie private Kring-kykpartytjie-kamer kan slegs deur Kringlede verkry word.",
    approvedByOwner: "Deur eienaar goedgekeur.",
    xmlDocumentsWithExternalDoctypeEntity: "XML-dokumente met eksterne DOCTYPE/ENTITY word vir sekuriteit verwerp (XXE-wag).",
    unsafeXmlurl: "Onveilige xmlUrl.",
    unsafeHtmlurl: "Onveilige htmlUrl.",
    unrecognizedFileFormatUseAValid: "Onherkende lêerformaat. Gebruik \u0027n geldige JSON- of OPML-lêer.",
  },
};