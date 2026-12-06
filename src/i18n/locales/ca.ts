import type { en } from './en';

export const ca: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Plataforma moderna de reproducció de vídeos',
    searchPlaceholder: 'Cerca al KuroTube',
    upload: 'Penja',
    notifications: 'Notificacions',
    profile: 'Perfil',
    login: 'Inicia la sessió',
    logout: 'Tanca la sessió',
    guest: 'Convidat',
    settings: 'Configuració',
    language: 'Idioma',
    theme: 'Tema',
    dark: 'Fosc',
    light: 'Clar',
    close: 'Tanca',
    cancel: 'Cancel·la',
    confirm: 'Confirma',
    retry: 'Torna-ho a provar',
    loading: 'Carregant...',
    empty: 'Encara no hi ha contingut',
    errorTitle: 'Alguna cosa ha anat malament',
    errorDesc: 'Ho sentim, s’ha produït un error del sistema. Torna-ho a provar més tard.',
    backToHome: 'Torna a l’inici',
    pageNotFound: 'Pàgina no trobada',
    pageNotFoundDesc: 'En Kuro ha buscat per tot el fons de l’oceà, però no ha pogut trobar aquesta pàgina :(',
    viewAll: 'Mostra-ho tot',
  },
  nav: {
    home: 'Inici',
    shorts: 'Curts',
    subscriptions: 'Segueix',
    profile: 'Tu',
    history: 'Historial',
    playlists: 'Llistes de reproducció',
    watchLater: 'Mira-ho més tard',
    likedVideos: 'Vídeos que m’agraden',
    wallet: 'Cartera de monedes virtuals',
    rewards: 'Recompensa Negra',
    shop: 'KuroShop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Centre d’ajuda',
    styleGuide: 'Guia d’estil (Desenvolupament)',
  },
  kuroCoin: {
    title: 'KuroCoins virtuals del KuroTube',
    totalCoins: 'Saldo de monedes virtuals',
    coinRate: 'Només virtual • Sense valor en diners reals',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Guanyat de per vida',
    balanceUnderReview: 'Gastat de per vida',
    monthlyDetails: 'Llibre mensual de monedes i EXP',
    income: 'Guanyat',
    expenditure: 'Gastat',
    viewAllMonths: 'Mostra tots els mesos',
    noRecords: 'Encara no s’ha registrat cap activitat de monedes ni EXP en aquest període.',
    buyCoins: 'Registre diari i missions',
    topUp: 'Guanya monedes',
    exchangeRateNote: 'KuroCoins són 100% virtual. Guanyar ells via mira temps, comentaris, diari comprova-ins, missions, i creador engagement — sense pagaments o cashouts.',
    withdrawalNotice: 'Gastar Virtual KuroCoins a la KuroShop amb avatar fotogrames, danmaku estils, sticker packs, i Kuro mascot outfits.',
  },
  header: {
    searchAria: 'Barra de cerca',
    uploadTooltip: 'Penja nou vídeo',
    notificationsTooltip: 'Notificacions d’activitat',
    mascotTooltip: 'Hola! Sóc en Kuro, la mascota oficial del KuroTube!',
    mascotAnimationToggle: 'Animació de la mascota',
    voiceListening: 'Escoltant...',
    voiceListeningPlaceholder: 'Escoltant... parlar ara',
    voiceSearchStart: 'Començun voice cerca',
    voiceSearchStop: 'Atura la cerca per veu cerca',
    voiceSearchNoMatch: 'No s’ha pogut reconèixer la veu. Si us plau, torna-ho a provar.',
    voiceSearchPermissionDenied: 'El permís de micròfon és obligatori per a la cerca per veu.',
    voiceSearchUnavailable: 'La cerca per veu no està disponible en aquest dispositiu.',
  },
  home: {
    heroTitle: 'Benvingut a KuroTube!',
    heroSubtitle: 'Un Gratuït Vídeo Penja Platform, Mira original vídeos a stunning qualitat fins a 240 FPS amb un modern visual tema.',
    exploreBtn: 'Explora Contingut',
    featuredTitle: 'Destacat Vídeos',
    latestUploads: 'Més recent Penjas',
    categoryAll: 'Tot',
    categoryAnime: 'Vídeo musical d’anime',
    categoryGaming: 'Videojocs & Walkthrough',
    categoryMusic: 'Portada & Remix',
    categoryTutorial: 'Animació Tutorial',
    categoryVlog: 'Otaku Videoblog',
  },
  stages: {
    stage1: 'Stage 1: Foundation & Disseny Sistema (Actiu)',
    stage2: 'Stage 2: Vídeo Reproductor & Mira Pàgina',
    stage3: 'Stage 3: Avança Cerca & Filtering',
    stage4: 'Stage 4: Vertical 60FPS KuroShorts',
    stage5: 'Stage 5: Historial, Llistes de reproducció & Col·leccions',
    stage6: 'Stage 6: Segueix & Canals',
    stage7: 'Stage 7: Autenticació & Usuari Comptes',
    stage8: 'Stage 8: Creador Estudi & Vídeo Management',
    stage9: 'Stage 9: Vídeo Penja & Processant Pipeline',
    stage10: 'Stage 10: Comentaris, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Smart Subtítols',
    stage12: 'Stage 12: Creador KuroCoins & Tipping',
    stage13: 'Stage 13: Fora de línia Memòria cau & Sincronitza Mode',
  },
  styleguide: {
    title: 'KuroTube Disseny Sistema & Testimoni Showcase',
    subtitle: 'Comprehensive showcase de disseny testimonis, typography, personalitzat SVG icon estableix, i base UI components.',
    colorsSection: '1. Color Palette & Tema Testimonis',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Mascot (Chibi Blue Octopus) 6 Expressions',
    iconsSection: '4. Personalitzat SVG Icon Estableix (26 Icons amb Micro-animations)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const enNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Ha fallat a Carregar Pàgina",
  errorLoadFallback: "KuroTube encountered un error carregant el interface. Toca el botó below a prova again.",
  actionRetry: "Torna un carregar",
  bootFailedTitle: "Ha fallat a Començun KuroTube",
  bootReload: "Torna un carregar",
  shareTitle: "Comparteix",
  voicePermissionDenied: "Microphone permission denied",
  voiceNoMatch: "Cap speech match",
  voiceTimeout: "Speech timeout",
  voiceAudioError: "Àudio gravació error",
  voiceNetworkError: "Xarxa error",
  voiceUnknownError: "Speech error {error}",
  voiceRecognizerUnavailable: "Speech recognition cap disponible",
  voiceStartFailed: "Ha fallat a començun speech recognizer",
  chooserAll: "Selecciona Fitxer (Vídeo, Foto, Àudio, Document)",
  chooserVideoOrImage: "Selecciona Vídeo o Imatge",
  chooserVideo: "Selecciona Vídeo",
  chooserAudio: "Selecciona Àudio Fitxer",
  chooserSubtitle: "Selecciona Subtítol Fitxer",
  chooserImage: "Selecciona Imatge / GIF",
  chooserFile: "Selecciona Fitxer",
  assetMissingError: "Bundled index.html no trobat a assets.",
  appLoadErrorPrefix: "Ha fallat a carregar application: {detail}",
  appUnresponsiveError: "Application contingut és no responding.",
  rendererStoppedError: "WebView renderer aturat unexpectedly.",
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
          "Per accessing o utilitzant KuroTube, tu agree a comply amb aquests Condicions de Servei i tot applicable local laws.",
          "Tu ha de ser a menys 13 anys antic (o el minimum digital consent age a el teu jurisdiction) o utilitzar un supervised Kids Perfil managed per un parent o guardian."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Creadors retain ownership de original anime animations, covers, videoblogs, subtítols, i comentaris ells penja a KuroTube.",
          "Tu grant KuroTube un non-exclusive license a amfitrió, transcode, subtítol, watermark (quan en per tu), i distribute el teu publicat vídeos across feeds i embeds.",
          "Fer no penja unauthorized copyrighted episodis, malware, o misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins i Mirar-Hora EXP són 100% virtual points guanyat a través de comunitat participation i mira activity. Ells carry zero real-money monetary value i cannot ser comprat, venut, transferred externally, o redeemed per a cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Comptes violating el nostre Comunitat Normes o bypassing recipient Anti-Harassment preferències pot face contingut removal, comentari restriction, temporary suspension, o permanent ban, subject a el nostre a-aplicació Recursos process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "Per a condicions inquiries o notices, contact support@kurotube.app o submit un a-aplicació denuncia via Configuració -> Ajuda i Policy -> Envia Comentaris."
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
          "KuroTube stores el teu compte perfil (nickname, avatar, gender, data de birth, biografia, UID), configuració across tot 12 core categories i Avança pestanyes, mira historial, llistes de reproducció, i fora de línia descàrregues locally en el teu dispositiu utilitzant IndexedDB i localStorage.",
          "Dispositiu-bound configuració (SD targeta selection i local memòria cau cleanup timestamps) remain strictly en aquest dispositiu i mai overwrite un altre dispositius."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "Tu control visibility de subscripcions, que m’agraden vídeos, i llistes de reproducció, Incognito browsing mode, Historial Automàtic-Suprimir Windows (7/30/90 dies), Privat Vault PIN locking, DM smart filtres, keyword blocklists, i Anti-Harassment restrictions.",
          "Seguretat del compte Notificacions remain en per per defecte i pot encara alerta tu durant Fer No Disturb so unauthorized activity és mai ocult."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Tu pot exporta un complet JSON còpia de seguretat o OPML subscripcions fitxer anytime a Configuració -> Avança -> Dades i emmagatzematge, o clear aplicació memòria cau espai sense affecting fora de línia vídeos.",
          "Privacitat i Dades Protecció questions pot ser enviats a privacy@kurotube.app."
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
          "Cap hate speech, doxxing, targeted harassment, o unwanted explicit DMs. Creadors pot restrict comentaris, opinions, i privat missatges a Segueixed comptes o bloca abusive usuaris."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Sempre toggle el Spoiler etiqueta en comentaris, danmaku, o comunitat publicacions containing recent episodi plot twists so Spoiler Guard pot protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Denuncia violations directly de qualsevol vídeo, comentari, o xat, o contact safety@kurotube.app. Enforcement avisos i removals pot ser appealed cleanly inside Creador Estudi."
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
          "Perfil d’usuari",
          "Drawer Menú",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Sign a amb Google",
          "Credencial Gestor",
          "Mode de convidat"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "Un-Tap Inicia la sessió",
          "Compte Authorization",
          "Perfil d’usuari"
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
          "Perfil",
          "Tur Canal",
          "Identity"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Edita el perfil",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Display Nom",
          "Identificador del canal",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Desa els canvis",
          "KuroTube Xarxa"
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
          "Té oblidat Contrasenya?",
          "Recuperació del compte"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered Correu electrònic",
          "Envia Recovery Enllaç"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam Seguretat",
          "Verificació Enllaç",
          "15-Minut Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Strong Contrasenya",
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
          "Compte Switcher",
          "Primary Perfil"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Afegeix un compte",
          "Canal Llista"
        ]
      },
      {
        "title": "Confirm Session Switch",
        "description": "KuroTube immediately loads the configuration, history, and permissions of the chosen channel.",
        "keywords": [
          "Sessió Switch",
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
          "Correu electrònic Verificació",
          "Safata d’entrada"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Confirmaation Codi",
          "Verifica Ara"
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
          "Identificador del canal",
          "URL curta"
        ]
      },
      {
        "title": "Use System-Allowed Characters",
        "description": "Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.",
        "keywords": [
          "Totowed Characters",
          "Unique Nom d’usuari"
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
          "Bàner del canal",
          "Edita el perfil"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop Bàner",
          "Zona segura"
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
          "Biografia del canal",
          "Quant al canal"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social Enllaços",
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
          "Verificat Badge",
          "Verificació Status"
        ]
      },
      {
        "title": "Submit the Authenticity Review Form",
        "description": "Attach brand identity proof or official portfolio links, and wait 5–7 business days for KuroTeam review.",
        "keywords": [
          "Authenticity Revisió",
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
          "Mode de convidat",
          "Local Historial"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Official Compte",
          "Cloud Sincronitza"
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
          "Dades Migration",
          "Convidat Sessió"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge Historial",
          "Mira-ho més tard"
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
          "Idioma Configuració",
          "Display & Aplicació"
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
          "Suprimeix Compte",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Dia Grace Period",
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
          "Cancel·la·la Compte Deletion",
          "Reenion"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Recuperació del compte",
          "Reenion"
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
          "Exporta Dades",
          "Personal Arxiu"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Descarrega Arxiu"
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
          "Canvia Correu electrònic",
          "Primary Correu electrònic"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verifica Nou Correu electrònic",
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
          "En línia Status",
          "Perfil Privacitat"
        ]
      },
      {
        "title": "Toggle Presence Indicator On or Off",
        "description": "Switch Show Online Status on or off based on your privacy preference.",
        "keywords": [
          "Green Dot",
          "Privacitat"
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
          "Sincronitza",
          "Multi-Dispositiu"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull a Actualitza",
          "Mira Progress"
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
          "Canvia Contrasenya",
          "Seguretat del compte"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Contrasenya",
          "Nou Contrasenya"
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
          "Visualització Canal",
          "Perfil Targeta"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "Públic Pestanyes",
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
          "Telèfon Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Verify the 6-Digit SMS Code",
        "description": "Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.",
        "keywords": [
          "SMS Codi",
          "Country Codi"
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
          "Compte Suspès",
          "Policy Violation"
        ]
      },
      {
        "title": "Submit an Appeal via Support Form",
        "description": "Tap Submit Appeal and clearly explain the context so moderators can review your account status.",
        "keywords": [
          "Submit Recurs",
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
          "Temps Zone",
          "Local Temps"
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
          "Brand Compte",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Equip Roles",
          "Canal Editor"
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
          "Google Reprodueix Services",
          "Un-Tap"
        ]
      },
      {
        "title": "Use Alternative Email Sign-In",
        "description": "If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.",
        "keywords": [
          "Alternative Inicia la sessió",
          "Correu electrònic Contrasenya"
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
          "Tanca la sessió",
          "Compartit Dispositiu"
        ]
      },
      {
        "title": "Select Sign Out and Clear Session Cache",
        "description": "Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.",
        "keywords": [
          "Tanca la sessió",
          "Sessió Testimoni"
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
          "Reproductor Controls",
          "Gear Icon",
          "Configuració"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Vídeo Qualitat",
          "60FPS Resolució",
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
          "Anime Vídeo"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP Icon",
          "Dual Pantalla",
          "Inici Botó"
        ]
      },
      {
        "title": "Move and Resize the Mini Window",
        "description": "Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.",
        "keywords": [
          "Floating Finestra",
          "Pinch-a-zoom"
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
          "Vídeo Controls"
        ]
      },
      {
        "title": "Switch to Cinematic Fullscreen Orientation",
        "description": "Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.",
        "keywords": [
          "Pantalla completa",
          "Automàtic-Rotate",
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
          "Tancad Subtítols",
          "Subtítols"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "English",
          "Official Subtítols"
        ]
      },
      {
        "title": "Adjust Text Size and Background Contrast",
        "description": "Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.",
        "keywords": [
          "Subtítol Estil",
          "Tipus de lletra Mida",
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
          "Àudio Pista"
        ]
      },
      {
        "title": "Select Character Voice Language",
        "description": "Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.",
        "keywords": [
          "Japanese Àudio",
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
          "Configuració",
          "Dades Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "Dades Saver",
          "480p Cap",
          "Mòbil Xarxa"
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
          "Local Emmagatzematge",
          "Descarrega Vídeo"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Descarrega",
          "Fora de línia Desa",
          "Qualitat de descàrrega"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Fora de línia Descàrregues",
          "Zero Dades"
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
          "Reproducció Velocitat",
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
          "Double Toca",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.",
        "keywords": [
          "Seek Interval",
          "Reproductor Gestures"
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
          "Pantalla Brilantor",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Volum",
          "Àudio Sincronitza"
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
          "Omet Intro",
          "Outro",
          "Binge Mira"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Omet Botó",
          "Obrint Sequence"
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
          "Vídeo Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Open Full Chapter List",
        "description": "Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.",
        "keywords": [
          "Chapter Llista",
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
          "Bucle Vídeo",
          "Repeteix Reproducció"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Música d’anime",
          "Repeteix"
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
          "Reproducció automàtica",
          "Següent Episodi"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Reproducció automàtica Switch",
          "Automàtic Atura"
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
          "Pantalla Lock",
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
          "Reproducció en segon pla",
          "Pantalla Desen"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Notificació",
          "Anisong Àudio"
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
          "Reprodueix Cua",
          "Up Següent"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Reprodueix Següent",
          "Manage Cua"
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
          "Zoom a Fill",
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
          "Peak Brilantor",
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
          "Wireless Emissió"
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
          "Stats per a Nerds",
          "Dropped Fotogrames"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "Xarxa Taxa de bits"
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
          "Fosc Background",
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
          "Scene Previsualització"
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
          "Hi-Res Àudio",
          "Vídeo musical d’anime"
        ]
      },
      {
        "title": "Enable High-Quality Audio Priority in Settings",
        "description": "Under Settings > Playback, enable High-Quality Audio Priority for full-bitrate Opus/AAC streaming.",
        "keywords": [
          "Opus Codec",
          "AAC Taxa de bits"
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
          "Stable Volum",
          "Àudio Normalization"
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
          "Automàtic Pausa"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Compte enrere",
          "Acabar de Vídeo"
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
          "Inline Previsualització",
          "Inici Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Només",
          "Desa Dades"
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
          "Notify Jo"
        ]
      },
      {
        "title": "Join the Waiting Room and Live Chat",
        "description": "Open the watch page before the countdown ends to chat live with other fans and the creator.",
        "keywords": [
          "Waiting Room",
          "Xat en directe"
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
          "Automàtic-Translate",
          "AI Subtítols"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target Idioma",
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
          "Qualitat Preferències",
          "Wi-Fi vs Mòbil"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Xarxa Perfil",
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
          "Curts Pestanya",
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
          "Àudio Disc",
          "Tendència So"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Utilitzar Aquest So",
          "Curts Camera"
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
          "Curts Editor"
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
          "Related Vídeo",
          "Curts Enllaç"
        ]
      },
      {
        "title": "Select a Full Video From Your Channel",
        "description": "Pick a relevant full-length video. A clickable link chip appears right above the Short title.",
        "keywords": [
          "Curts Enllaç",
          "Vídeo Promotion"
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
          "Anime Filtres",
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
          "Green Pantalla",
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
          "Àudio Mixer",
          "Narration Volum"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Música Pista",
          "Original So"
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
          "Remix Curts",
          "Automàtic Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Segons"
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
          "Portada Fotograma",
          "Curts Miniatura"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Fotograma Picker",
          "Canal Perfil"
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
          "Pausa Curts",
          "Seek Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Curts Comentaris",
          "Comentari Sheet"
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
          "Desa So",
          "Música Col·lecció"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Marcador Àudio",
          "Desat Pestanya"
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
          "Cosplay Portada"
        ]
      },
      {
        "title": "Choose Countdown Delay and Stop Point",
        "description": "Pick a 3s or 10s delay and drag the marker to set where recording automatically stops.",
        "keywords": [
          "Compte enrere",
          "Automàtic Atura"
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
          "Anterior Clip"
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
          "Align Eina",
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
          "Voice Gravació"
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
          "Curts Analytics",
          "Vist vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Audiència Retention",
          "Bucle Taxa"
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
          "No Interested",
          "Curts Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Fer No Recommend",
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
          "Curts Subtítols",
          "Muted Mode"
        ]
      },
      {
        "title": "Select an Available Caption Language",
        "description": "Select English or Bahasa Indonesia to show synchronized captions above the title area.",
        "keywords": [
          "Transcription",
          "Accessibilitat"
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
          "Espectador Interaction"
        ]
      },
      {
        "title": "Fill in Your Question and Answer Choices",
        "description": "Enter a short prompt with 2 to 4 choices and position it inside the safe screen area.",
        "keywords": [
          "Quick Poll",
          "Zona segura"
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
          "Comparteix Curts",
          "Copia Enllaç"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "URL curta",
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
          "Automàtic-Beat Sincronitza",
          "AMV Curts"
        ]
      },
      {
        "title": "Enable Auto Beat Sync",
        "description": "Pick your music track first, then toggle Sync to Beat so cuts snap cleanly to the rhythm.",
        "keywords": [
          "Cançó Beat",
          "Automàtic Transitions"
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
          "Blurry Vídeo",
          "18 Mbps Taxa de bits"
        ]
      },
      {
        "title": "Wait for HD Processing Before Publishing",
        "description": "Keep your upload Unlisted for 5–10 minutes until HD 60FPS transcoding finishes before switching to Public.",
        "keywords": [
          "HD Processant",
          "Públic Visibility"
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
          "1080p Resolució",
          "4K Resolució"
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
          "60 Segon Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Afegeix (+) Botó",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Curts Feed",
          "Categoria d’anime"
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
          "Personalitzat Miniatura",
          "Estudi Form"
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
          "Informative Títol",
          "[60FPS]",
          "[Vídeo musical d’anime]"
        ]
      },
      {
        "title": "Select a Relevant Category",
        "description": "Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.",
        "keywords": [
          "Primary Categoria",
          "Vídeo musical d’anime",
          "Música"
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
          "Fair Utilitzar",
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
          "Música License"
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
          "Automàtic Publish",
          "Estudi Calendar"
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
          "Estableix Premiere",
          "Compte enrere"
        ]
      },
      {
        "title": "Choose a Countdown Theme and Share the Link",
        "description": "Pick a 2-minute visual countdown theme and share the watch page link before the event begins.",
        "keywords": [
          "Compte enrere Tema",
          "Mira Pàgina"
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
          "Penja SRT",
          "ASS Subtítol",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Idioma",
          "Temps Sincronitza"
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
          "Vídeo Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Comanda",
          "Vídeo Descripció"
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
          "Acabar Pantalla",
          "Outro Targetes"
        ]
      },
      {
        "title": "Add Video, Playlist, or Subscribe Elements",
        "description": "Pick an available template layout, adjust the card positions, and tap Save.",
        "keywords": [
          "Subscriu-te Element",
          "Targeta Templates"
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
          "Tràiler del canal",
          "Canal Disseny"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "Nou Visitors",
          "Returning Subscriptors"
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
          "Penja Esborranys",
          "Contingut Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Complet Metadata",
          "Suprimeix Esborrany"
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
          "Edita Vídeo",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Canvia Miniatura",
          "Desa els canvis"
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
          "Trim & Retalla",
          "Vídeo Editor"
        ]
      },
      {
        "title": "Mark Ranges to Remove and Process",
        "description": "Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.",
        "keywords": [
          "Middle Retalla",
          "Servidor Processant"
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
          "18+ Contingut"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Comunitat Compliance",
          "Age Filtre"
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
          "De pagament Promotion",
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
          "Analítica del canal",
          "Mira Hores"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriptor Growth"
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
          "Contingut Revisió"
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
          "Audiència Demographics",
          "Hores actives"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Penja Schedule"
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
          "CSV Exporta",
          "Sponsor Denuncia"
        ]
      },
      {
        "title": "Tap the Export Icon in the Top Right",
        "description": "Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.",
        "keywords": [
          "Vídeo Metrics",
          "Descarrega Denuncia"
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
          "En directe Transmissió",
          "Transmissió Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Estudi",
          "RTMP",
          "60FPS En directe"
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
          "Ultra-Baix Latency",
          "En directe Control Room"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Resposta",
          "Xat en directe"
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
          "VOD Arxiu",
          "Post-En directe"
        ]
      },
      {
        "title": "Wait for Chat Replay Processing",
        "description": "Live chat logs automatically sync with the VOD replay within a few minutes after the broadcast ends.",
        "keywords": [
          "Xat Replay",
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
          "Claim Recurs"
        ]
      },
      {
        "title": "Choose Dispute Reason and Attach License",
        "description": "Select \"I hold an official license\" or \"Original work\", attach your license proof code, and submit.",
        "keywords": [
          "License Proof",
          "Royalty-Gratuït"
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
          "Actiu Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Dies",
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
          "KuroAudio Biblioteca",
          "Royalty-Gratuït"
        ]
      },
      {
        "title": "Filter by Mood and Download Tracks",
        "description": "Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.",
        "keywords": [
          "Anime Lo-fi",
          "So Effects"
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
          "Penja Defaults",
          "Descripció Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Per defecte Hashtags",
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
          "Informació Targetes",
          "Floating Enllaços"
        ]
      },
      {
        "title": "Set Appearance Timestamp and Linked Content",
        "description": "Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.",
        "keywords": [
          "Trigger Timestamp",
          "Vídeo Reference"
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
          "Canal Inici"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Destacat Llistes de reproducció"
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
          "Públic",
          "Cap llistat",
          "Privat"
        ]
      },
      {
        "title": "Apply the Visibility That Fits Your Needs",
        "description": "Choose Public for search discovery, Unlisted for link-shared client previews, or Private so only your account can view it.",
        "keywords": [
          "Cap llistat",
          "Client Previsualització"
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
          "Floating Comentaris",
          "Reproductor Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Hora Reaction",
          "Vídeo Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Velocitat",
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
          "KuroTube Studio",
          "Comunitat Filtres"
        ]
      },
      {
        "title": "Add Blocked Words",
        "description": "Add character spoiler keywords or inappropriate terms to the automatic blocklist.",
        "keywords": [
          "Paraules bloquejades",
          "Spoiler Filtre",
          "Llista de bloqueig"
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
          "Tres Dots",
          "Comentari Menú"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Denuncia Reason",
          "Correu brossa",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Denuncia",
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
          "PIN Comentari",
          "Principal Comentari"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Principal Comentari",
          "Confirma"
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
          "Creador Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Notificació",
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
          "Comunitat Pestanya",
          "GIF Publicacions"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "Comunitat Imatges",
          "Canal Actualitza"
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
          "Comunitat Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "Imatge Poll",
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
          "Xat en directe"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Missatge Interval",
          "En directe Moderation"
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
          "Subscriptors Només",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "Subscripció Requirement",
          "Managed Xat"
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
          "Xat Moderador",
          "Wrench Icon"
        ]
      },
      {
        "title": "Choose Standard or Managing Moderator",
        "description": "Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.",
        "keywords": [
          "Moderador Badge",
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
          "Spoiler Etiqueta",
          "Comunitat Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Toca a Reveal"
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
          "Espectador Protecció"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Amaga Spoilers",
          "Collapsed Comentaris"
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
          "Comentari Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Post to Convert into Clickable Blue Links",
        "description": "KuroTube turns timestamps into clickable blue seek links for the video player.",
        "keywords": [
          "Blue Enllaç",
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
          "Comentari Estil",
          "Revisió"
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
          "Bloca l’usuari",
          "Amaga Usuari"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Canal Amaga",
          "Comunitat Seguretat"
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
          "Xat en directe"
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
          "Menció",
          "@identificador"
        ]
      },
      {
        "title": "Select the Account from Autocomplete",
        "description": "Tap the matching account in the popup list to link the mention notification properly.",
        "keywords": [
          "Autocomplete",
          "Etiqueta Notificació"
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
          "Held per a Revisió",
          "Moderation Cua"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Comentari",
          "Suprimeix Correu brossa"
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
          "Desactiva Comentaris",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold Tot",
          "Vídeo Configuració"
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
          "Ordena Comentaris",
          "Principal vs Més nou"
        ]
      },
      {
        "title": "Choose Top Comments or Newest First",
        "description": "Select Newest First to view incoming comments in reverse chronological order.",
        "keywords": [
          "Chronological",
          "Principal Discussions"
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
          "Crea Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Enllaç",
          "60-Segon Range"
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
          "Vídeos que m’agraden",
          "M’agrada Botó"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "Privat Comentaris",
          "No m’agrada"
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
          "Resposta Alertes",
          "Notificació Bell"
        ]
      },
      {
        "title": "Toggle Notification Categories",
        "description": "Toggle Replies to my comments, Mentions, and Community Posts as desired.",
        "keywords": [
          "Mencions",
          "Comunitat Publicacions"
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
          "Paraules bloquejades",
          "Automated Filtres"
        ]
      },
      {
        "title": "Separate Keywords by Commas and Enable Block Links",
        "description": "Enter comma-separated blocked terms and enable Block URLs in new comments.",
        "keywords": [
          "Bloca URLs",
          "Anti-Correu brossa"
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
          "Comentari Revisió",
          "AI Filtre"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Comentari Recurs",
          "Centre d’ajuda"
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
          "El meu KuroCoin",
          "Exchange Taxa"
        ]
      },
      {
        "title": "Monitor Active Balance and Monthly History",
        "description": "On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.",
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Saldo"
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
          "Principal Up",
          "Comprar KuroCoins"
        ]
      },
      {
        "title": "Choose Coin Bundle and Payment Method",
        "description": "Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.",
        "keywords": [
          "KuroCoin Bundle",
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
          "Mòbil Banking",
          "Pagament Finestra"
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
          "Instant Pagament"
        ]
      },
      {
        "title": "Authorize with Your Gojek PIN",
        "description": "Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.",
        "keywords": [
          "GoPay PIN",
          "Confirma Charge"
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
          "Pagament"
        ]
      },
      {
        "title": "Verify Phone Number and DANA PIN",
        "description": "Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.",
        "keywords": [
          "DANA PIN",
          "Instant KuroCoins"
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
          "Push Notificació"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Confirma OVO",
          "60 Segons"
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
          "Seguretat PIN",
          "Saldo Actualitza"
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
          "Animat Regal",
          "Xat en directe"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Envia Regal",
          "Creador Assistència"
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
          "Highlight Missatge"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Color Tier",
          "PIN Missatge"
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
          "Uneix-te Botó"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Membres-Només Vídeos"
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
          "4,000 Mira Hores"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Revisió",
          "Creador Estudi"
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
          "Sota Revisió",
          "Seguretat Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verificació",
          "A punt a Withdraw"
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
          "Bank Compte",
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
          "Verificat Cartera",
          "Telèfon Number"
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
          "Creador KYC",
          "Funds Seguretat"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verificació",
          "Selfie Comprova"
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
          "Mensual Historial",
          "Income Filtre"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Official Factura",
          "Comanda Number"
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
          "Missing Saldo",
          "Pendent Comanda"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "Pagament Rebut",
          "Facturació Assistència"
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
          "KuroCoin Reembossament",
          "48 Hores"
        ]
      },
      {
        "title": "Submit a Refund Ticket in Help Center",
        "description": "Include the Transaction ID and reason so our billing team can review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Facturació Equip"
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
          "Cartera PIN",
          "Transaction Seguretat"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "Saldo Protecció"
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
          "Revenue Comparteix",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.",
        "keywords": [
          "Mensual Reconciliation",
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
          "Comunitat KuroShop"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem KuroCoins"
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
          "Automàtic-Renewal"
        ]
      },
      {
        "title": "Select Cancel Renewal",
        "description": "Tap the channel and choose Disable Auto-Renewal. Your VIP perks remain active through the end of the current billing cycle.",
        "keywords": [
          "Cancel·la el VIP",
          "Cicle de facturació"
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
          "Corregit Taxa"
        ]
      },
      {
        "title": "Change Language or Currency Preference in Settings",
        "description": "Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.",
        "keywords": [
          "Currency Format",
          "Region Configuració"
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
          "Voucher Codi",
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
          "KuroCoin Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Denuncia",
          "Cartera Seguretat"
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
          "Crea Llista de reproducció",
          "Desa Vídeo"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "Nou Llista de reproducció",
          "Llista de reproducció Privacitat"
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
          "Vídeo Comanda",
          "Llista de reproducció Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag i Drop",
          "Llista de reproducció Miniatura"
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
          "Collaborative Llista de reproducció",
          "Convida Amics"
        ]
      },
      {
        "title": "Share the Collaborator Invite Link",
        "description": "Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.",
        "keywords": [
          "Convida Enllaç",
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
          "Mira-ho més tard",
          "Desa Cua"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Elimina Mirat",
          "Mira Cua"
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
          "Reprèn Reproducció",
          "Últim Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress Bar",
          "Reprèn"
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
          "Vídeos que m’agraden",
          "Biblioteca"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Reprodueix Tot",
          "Aleatori"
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
          "Descarrega Llista de reproducció",
          "Viatges"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Fora de línia Resolució",
          "Batch Descarrega"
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
          "Wi-Fi Només",
          "Descarrega Configuració"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Automàtic Pausa",
          "Desa Dades"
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
          "Smart Descàrregues",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Emmagatzematge Cap",
          "Dispositiu Emmagatzematge"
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
          "Fora de línia License",
          "30 Dies"
        ]
      },
      {
        "title": "Open Downloads for Automatic Renewal",
        "description": "Your downloads list automatically refreshes offline playback certificates for another 30 days.",
        "keywords": [
          "Renew Certificate",
          "Descàrregues"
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
          "Suprimeix Descarrega",
          "Gratuït Emmagatzematge"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "Fitxer Mida",
          "Suprimeix Tot"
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
          "Qualitat de descàrrega",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Mida",
          "Preguntar Cada Temps"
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
          "Subscripcions",
          "Notificació de campana"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Totes les notificacions",
          "Gestiona els canals"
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
          "Filtre de subscripcions",
          "Vídeos llargs"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Sense veure",
          "Xips de filtre"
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
          "Elimina l’historial",
          "Un sol element"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Recomanacions netes",
          "Menú de tres punts"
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
          "Pausa per mirar",
          "Salut ocular"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Interval de pausa",
          "Marató saludable"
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
          "Recordatori d’anar a dormir",
          "Horari de son"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Espera fins que acabi",
          "Hores d’anar a dormir"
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
          "Diverses llistes",
          "Caselles de selecció"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Selecciona les llistes",
          "Desa ràpid"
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
          "Cerca a l’historial",
          "Filtre de data"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Paraules clau de l’historial",
          "Troba un vídeo"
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
          "Comparteix la llista",
          "Pública"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Copia l’enllaç",
          "Curació d’anime"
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
          "Desa una llista externa",
          "Biblioteca"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Biblioteca",
          "Actualització automàtica"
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
          "Cua encallada",
          "Baixada al 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Pausa i reprèn",
          "Torna a baixar"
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
          "Temps de visualització",
          "Estadístiques diàries"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Gràfic setmanal",
          "Control del temps"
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
          "Mode avió",
          "Drecera sense connexió"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Reprodueix sense connexió",
          "Subtítols locals"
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
          "Configuració",
          "Seguretat del compte",
          "Verificació en 2 passos"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Codi QR secret",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "OTP de 6 dígits",
          "Confirma l’activació"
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
          "Historial de visualització",
          "Opcions"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Posa en pausa l’historial",
          "Esborra tot l’historial"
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
          "Permisos de l’aplicació",
          "Configuració del sistema"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Permís de càmera",
          "Permís de micròfon",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Permís d’emmagatzematge",
          "Baixades sense connexió"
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
          "Sessions actives",
          "Dispositiu desconegut"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Tanca la sessió",
          "Canvia la contrasenya"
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
          "Codis de seguretat",
          "OTP perdut"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Codi d’emergència",
          "Genera codis nous"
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
          "Mode d’incògnit",
          "Navegació privada"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Sense rastre a l’historial",
          "Sessió privada"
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
          "Privadesa de subscripcions",
          "Llistes privades"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Interruptors de privadesa",
          "Amaga les llistes"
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
          "Mode restringit",
          "Segur per a la família"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Filtre de contingut",
          "Bloqueig amb PIN"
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
          "Permís de micròfon",
          "Cerca per veu"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Revoca el permís",
          "Permís d’Android"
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
          "Selector de fotos",
          "Privadesa dels mitjans"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Privilegi mínim",
          "Seguretat de la galeria"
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
          "Inici de sessió sospitós",
          "Protegeix el compte"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Revoca les sessions",
          "Verifica el 2FA"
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
          "Suplantació",
          "Compte fals"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Verifica la propietat",
          "Denúncia de suplantació"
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
          "Anti-doxxing",
          "Violació de privadesa"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Elimina informació personal",
          "Queixa de privadesa"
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
          "Autenticitat del correu",
          "Domini oficial"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-phishing",
          "Estat del compte"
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
          "Permís d’ubicació",
          "Tendències regionals"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Regió manual",
          "Sense GPS"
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
          "Dades locals"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Esborra les dades",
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
          "Control parental",
          "Apte per a nens"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Temps de pantalla",
          "Límit diari"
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
          "Personalització d’anuncis",
          "Privadesa de dades"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Desactiva el seguiment",
          "Privadesa"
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
          "Enllaç extern",
          "Diàleg d’avís"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Evita el programari maliciós",
          "URL falsificada"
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
          "Registre de seguretat",
          "Auditoria del compte"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Esdeveniments de seguretat",
          "Historial d’inici de sessió"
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
          "Eliminació DMCA",
          "Drets d’autor"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Equip legal",
          "Republicació"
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
          "Anti-segrest",
          "Aplicació d’autenticació"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Correu comercial",
          "Seguretat del creador"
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
          "Historial de cerca",
          "Elimina una paraula clau"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Esborra la cerca",
          "Registre de cerca"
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
          "Xifratge TLS",
          "Hash de contrasenya"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Pedaç de seguretat",
          "Última versió"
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
          "Notificacions d’Android",
          "Canals de notificació"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Categories de notificació",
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
          "Vulnerabilitat de seguretat"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Equip de seguretat",
          "Divulgació responsable"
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
          "Cerca a KuroTube",
          "Paraules clau"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Frase exacta",
          "Operadors de cerca"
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
          "Cerca per veu",
          "Icona del micròfon"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Transcripció de veu",
          "En temps real"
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
          "Filtres de cerca",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Data de pujada",
          "Criteris de filtre"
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
          "Cerca per @handle",
          "Canal oficial"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Targeta del canal",
          "Primer resultat"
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
          "Curació d’etiquetes",
          "Tendència"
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
          "Mascota Tako",
          "12 expressions"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Animació d’en Tako",
          "Efectes de so de la mascota"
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
          "Animació de la mascota",
          "Estalvia bateria"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Interruptor d’animació",
          "Preferència de pantalla"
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
          "Xips de categoria",
          "Canal d’Inici"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Filtre de l’Inici",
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
          "No m’interessa",
          "Canal d’Inici"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Motiu de recomanació",
          "Ajusta el canal"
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
          "No recomanis",
          "Silencia el canal"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Canal net",
          "Preferències"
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
          "Algorisme de l’Inici",
          "Senyals d’interès"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Restableix l’algorisme",
          "Actualitza el canal"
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
          "Tema fosc OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Mode fosc",
          "Contrast còmode"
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
          "Accessibilitat"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Lector de pantalla",
          "Navegació parlada"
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
          "Escala de lletra",
          "Llegibilitat"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Mida dels subtítols",
          "Text gran"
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
          "Mode música",
          "Versions i remescles"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Llista de música"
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
          "Vídeos destacats",
          "Anime de tendència"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Gràfics de tendència",
          "Explora"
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
          "Disseny de tauleta",
          "Plegable"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Barra lateral compacta",
          "Pantalla gran"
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
          "Regió de contingut",
          "Creadors japonesos"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonèsia",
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
          "Suggeriments de cerca",
          "Autocompletat"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Perfecciona la consulta",
          "Cerca ràpida"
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
          "Posa en pausa l’historial de cerca",
          "Barra de cerca neta"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Privadesa de cerca",
          "Pausa"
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
          "Mode de concentració",
          "Sense distraccions"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Amaga el Danmaku",
          "Mode cinematogràfic"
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
          "Insígnia verificada",
          "Etiqueta musical"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "Insígnia LIVE",
          "Durada del vídeo"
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
          "Pressió llarga",
          "Menú contextual"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Accions ràpides",
          "Cua"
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
          "Denuncia la predicció",
          "Autocompletat"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Qualitat de cerca",
          "Filtra els suggeriments"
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
          "Estabilitat de xarxa",
          "Wi-Fi",
          "Senyal 4G/5G"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Icona d’engranatge",
          "Resolució 720p",
          "Resolució 480p"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Actualitza la pàgina",
          "Torna a carregar"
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
          "Puja el volum",
          "Control de volum dels mitjans",
          "Mode silenciós"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Auriculars Bluetooth",
          "Baixa latència",
          "Còdec AAC"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Retrocedeix 5 segons",
          "Descodificador d’àudio"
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
          "Configuració",
          "Memòria cau de l’aplicació"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Esborra la memòria cau",
          "Emmagatzematge i dades",
          "Fitxers temporals"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "Quant a KuroTube",
          "Cerca actualitzacions",
          "Estabilitat de 60FPS"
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
          "Pantalla negra",
          "Restabliment del descodificador"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "WebView del sistema",
          "Reinicia l’aplicació"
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
          "Tancament forçat",
          "RAM del dispositiu"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Esborra la memòria cau d’Android",
          "Estabilitat"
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
          "Rotació automàtica",
          "Pantalla completa"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Orientació horitzontal",
          "Sensor de giroscopi"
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
          "Volum físic",
          "Flux de mitjans"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Límit de volum",
          "Sincronització"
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
          "Intro de l’aplicació",
          "Transició a l’Inici"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Orientació inicial",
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
          "Pujada encallada",
          "Bateria"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Reprèn la pujada",
          "Esborranys de Studio"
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
          "Miniatures que falten",
          "DNS privat"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Arrossega per actualitzar",
          "Memòria cau d’imatges"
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
          "Estalvia bateria",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "Pantalla OLED",
          "Temperatura del dispositiu"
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
          "Sobrecalfament",
          "Limitació tèrmica"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Redueix la càrrega de la GPU",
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
          "Mode joc"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "Còdec AAC",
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
          "Retall de càmera",
          "De vora a vora"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Forat de càmera",
          "Barra d’estat"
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
          "Pantalla dividida",
          "Multifinestres"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Disseny responsiu",
          "Multitasca"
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
          "Teclat tàctil",
          "Quadre de comentaris"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Mode vertical",
          "Escrivint"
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
          "Error del reproductor",
          "Torna a carregar"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Hora automàtica",
          "Certificat HTTPS"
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
          "Notificacions retardades",
          "Bateria sense restricció"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Dades en segon pla",
          "Notificació push"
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
          "CDN més proper"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Túnel dividit",
          "A tota velocitat"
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
          "Error visual",
          "GPU antiga"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Actualitza WebView",
          "Acceleració de maquinari"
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
          "Pantalla en blanc",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Representador nou",
          "Aplicacions recents"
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
          "3 GB de RAM",
          "Especificacions mínimes"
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
          "Adjunt de captura",
          "Límit de 5 MB"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Comprimeix la imatge",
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
          "Botó Enrere",
          "Navegació per gestos"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Navegació enrere"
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
          "Informació diagnòstica",
          "Versió de l’aplicació"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Contacta’ns",
          "Informe d’error"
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
          "IndexedDB corrupta",
          "Restabliment local"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Restableix la base de dades",
          "Torna a obrir"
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
          "inici",
          "navegació",
          "començar",
          "zones"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "drecera",
          "teclat",
          "tecles ràpides"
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
          "instal·la",
          "aplicació",
          "sense connexió"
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
          "subscripcions",
          "subscriu-te",
          "canal"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "exporta",
          "importa",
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
          "canal"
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
          "temps de visualització",
          "estadístiques",
          "gràfic",
          "benestar"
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
          "anar a dormir",
          "pausa",
          "límit de shorts",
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
          "notificacions",
          "dnd",
          "seguretat",
          "permisos"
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
          "resum",
          "resum",
          "hores de silenci"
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
          "antiassetjament",
          "comentaris",
          "dm",
          "bloqueja"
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
          "paraules clau",
          "correu brossa",
          "llista de bloqueig"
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
          "accessibilitat",
          "alt contrast",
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
          "audiodescripció",
          "sdh",
          "llengua de signes",
          "subtítols"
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
          "marca d’aigua",
          "captura",
          "captura de pantalla",
          "retall"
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
          "marca de temps",
          "càpsula"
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
          "estudi",
          "aprenentatge",
          "subtítols dobles",
          "vocabulari"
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
          "calendari",
          "sèries",
          "cercle",
          "comunitat"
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
        "Fins a 30 monedes virtuals al dia de límit de guany",
        "2 colors de Danmaku (Blanc, Blau Cel)",
        "Límit de comentaris de 150 caràcters"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Límit de guany de 50 monedes virtuals al dia",
        "3 colors de Danmaku + comentaris de 300 caràcters",
        "Desbloqueja marcs d'avatar a la KuroShop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "Límit de guany de 80 monedes virtuals al dia",
        "4 colors de Danmaku + estil Brillantor de Neó",
        "Límit de comentaris de 500 caràcters"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "Límit de guany de 120 monedes virtuals al dia",
        "5 colors de Danmaku + estil Retro de Píxels",
        "Comentaris de 800 caràcters i vestits de mascota addicionals"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "Límit de guany de 175 monedes virtuals al dia",
        "6 colors de Danmaku + estil Degradat Sakura",
        "Comentaris de 1.200 caràcters + aura d'insígnia de prestigi"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Límit de guany de 250 monedes virtuals al dia",
        "Els 7 colors de Danmaku + estil Aurora Daurada",
        "Comentaris de 1.600 caràcters + tots els nivells de la KuroShop desbloquejats"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Límit màxim de guany de 400 monedes virtuals al dia",
        "Insígnia de Corona de Sobirà Nv6 i comentaris de 2.000 caràcters",
        "Elegibilitat per al vestit de mascota exclusiu Aurora de Corona"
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
        "Navega!",
        "Sí!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Glop!",
        "Matxa!",
        "Mmm!"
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
        "Focus!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sincronitza!",
        "Ping!",
        "Impuls!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Acollidor!",
        "Arraulit!",
        "Càlid!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Don!",
        "Matsuri!",
        "Eufòria!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "Òrbita!",
        "Nova!",
        "Deformació!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Esbós!",
        "Musa!",
        "Dibuixa!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Ràpid!",
        "Cursa!",
        "Concentració!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Relax!",
        "Ambient!",
        "Ritme!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Esquitx!",
        "Busseja!",
        "Perla!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Alegria",
        "Ullada",
        "Hola!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Glop",
        "Relaxa't",
        "Nota"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Ona",
        "Bonico"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Crispetes",
        "Mira",
        "Uneix-te!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "En directe!",
        "Xat",
        "Eco"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Segell",
        "Lacre",
        "Tinta"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Ànims!",
        "Ona",
        "Aixeca"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Llança!",
        "Flaix",
        "Bis"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Corona",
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
    Anime: "Anime de Temporada",
    Gaming: "Videojocs i Esports",
    Music: "Música i J-Pop",
    VTuber: "YouTuber Virtual",
    Tech: "Tecnologia i Programació",
    Art: "Il·lustració i Disseny",
    Cosplay: "Cosplay i Esdeveniments",
    Tutorial: "Consells i Tutorials",
  },
  channelVideoFilters: {
    latest: "Més recents",
    popular: "Populars",
    oldest: "Més antics",
    public: "Públics",
    private: "Privats",
  },
  badgeRarityLabels: {
    common: "Comú",
    rare: "Rar",
    epic: "Èpic",
    legendary: "Llegendari",
    limited: "Limitat",
  },
  profileMascotAvatars: {
    cheerful: "Tako Alegre",
    gamer: "Tako Jugador",
    music: "Tako Músic",
    artist: "Tako Artista",
    idol: "Tako Ídol",
    mecha: "Tako Mecha",
  },
  settingsFeedbackCategories: {
    other: "General",
    playback: "Reproductor i Danmaku",
    accessibility: "Subtítols i IU",
    bug: "Error i Fallada",
    feature: "Suggeriment de Funció",
    safety: "Seguretat i Privacitat",
  },
  postComposer: {
    vibes: {
      update: "Actualització",
      sakuga: "Sakuga",
      music: "Música",
      discussion: "Debat",
      bts: "Entre Bastidors",
    },
    templates: {
      release: {
        label: "Anunci d'Estrena",
        text: "L'episodi més nou ja és aquí! Quina escena us ha posat més la pell de gallina? #newrelease #anime",
      },
      tanya: {
        label: "Pregunta als Fans",
        text: "A qui voteu com a millor moment o personatge d'aquesta setmana? Compartiu els vostres pensaments als comentaris! #anime",
      },
      sakuga: {
        label: "Focus Sakuga",
        text: "Desglossament d'animació fotograma a fotograma de la nostra escena culminant preferida. El detall de moviment és increïble! #sakuga",
      },
      bts: {
        label: "Entre Bastidors",
        text: "Un cop d'ull al procés de producció d'aquesta setmana abans de passar a la renderització final! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmat",
      estimated: "Estimat",
      unsupported: "No admès",
    },
    severity: {
      critical: "Crític (Bloqueja la Publicació)",
      warning: "Avís (Es pot ometre)",
      informational: "Informatiu",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Obertura Cinematogràfica Horitzontal de KuroTube",
    clip_synth_session: "Sessió d'Àudio d'Estudi de Sintetitzador i en Directe",
    clip_elephants_reel: "Rotlle d'Animació Mecha i Renderització 3D",
    clip_sakura_concert: "Moment Destacat del Festival Nocturn de Kuro Matsuri",
    clip_glacier_expedition: "Documental de l'Oceà i el Pol Àrtic",
    clip_vertical_short: "Clip de Curt Vertical de KuroTube",
    clip_moon_tycho: "Timelapse HD del Cràter Lunar Tycho",
    clip_fractal_cube: "Simulació de Shader de Cub Fractal a 60FPS",
    clip_ocean_splash: "Ones de l'Oceà a Càmera Lenta a 120FPS",
    clip_short_cosplay: "Avancament de Disfressa de Personatge de KuroTube",
    clip_bbb_nest: "Escena d'Animació Clàssica del Matí",
    clip_kangaroo_wild: "Clip de Vida Salvatge i Natura Australiana",
  },
  studioPostingPicks: {
    pick_1: "Festival de Kuro Matsuri",
    pick_2: "Clip d'Animació d'Estudi",
    pick_3: "Focus de Curt Sakura",
  },
  studioShortsMode: {
    audioSakuraBeat: "Lo-Fi d'Ona Sakura",
    backdrops: {
      none: "Sense Fons",
      stage_sakura: "Escenari de Festival",
      stage_glacier: "Glacera Nòrdica",
      stage_aurora: "Aurora Boreal",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Memòria intermèdia sense fi",
    playback_stuttering: "Reproducció entrecortada",
    page_hijacking: "Segrest de pàgina",
    progress_not_working: "La barra de progrés no funciona",
    black_screen: "Pantalla negra",
    av_out_of_sync: "Àudio/vídeo desincronitzat",
    danmu_not_displayed: "Danmu no mostrat",
    poor_quality: "Mala qualitat de vídeo",
  },
  reportReasons: {
    spam: "Correu brossa o contingut enganyós",
    copyright: "Infracció de drets d'autor / republicació",
    harassment: "Discurs d'odi o assetjament",
    inappropriate: "Contingut per a adults / violència explícita",
    other: "Altres",
  },
  timelineReactions: {
    hype: "Eufòria",
    funny: "Divertit",
    amazed: "Sorprès",
    moved: "Commogut",
    love: "Amor",
    awesome: "Impressionant",
  },
  channelTabs: {
    home: "Inici",
    video: "Vídeos",
    short: "Curts",
    live: "En directe",
    playlist: "Llistes de reproducció",
    posts: "Publicacions",
  },
  downloadFilterTabs: {
    all: "Tot",
    anime: "Anime",
    original: "Originals",
    mv: "MV i Música",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtítol",
      "60FPS": "60FPS",
      Download: "Descarrega",
      PiP: "PiP",
      Account: "Compte",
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
    recommended: "Recomanats",
    popular: "Populars",
    latest: "Més recents",
    following: "Seguint",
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
    all: "Tot",
    comments: "Comentaris",
    mentions: "Mencions",
    subscriptions: "Seguint",
  },
  rewardsTabs: {
    overview: "Registre",
    missions: "Missions",
    badges: "Insígnies",
  },
  seriesWatchlistLabels: {
    watching: "Mirant",
    plan_to_watch: "Pla per Mirar",
    completed: "Completada",
    dropped: "Abandonada",
  },
  settingsRootSections: {
    account: "Compte i Benestar",
    alerts: "Notificacions i Missatgeria",
    preferences: "Preferències i Reproducció",
    support: "Suport i Polítiques",
  },
  shopPage: {
    categories: {
      all: "Tot",
      mascot_outfit: "Vestits",
      avatar_frame: "Marcs",
      profile_theme: "Temes",
      danmaku_style: "Danmaku",
      sticker_pack: "Adhesius",
      consumable: "Articles d'Utilitat",
    },
    sortOptions: {
      featured: "Destacats",
      price_asc: "Preu Baix",
      price_desc: "Preu Alt",
      rarity: "Màxima Raresa",
    },
    mascotExpressions: {
      happy: "Feliç",
      excited: "Emocionat",
      angry: "Enfadat",
      sad: "Trist",
      love: "Amor",
      winking: "Ullada",
      surprised: "Sobtat",
      scared: "Espantat",
      sleeping: "Adormit",
      "thumbs-up": "Nice",
      costume: "Per defecte",
    },
    frameBackdrops: {
      void: "Fosc",
      ocean: "Oceà",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Vídeo entrecortat / memòria intermèdia",
    audioSync: "Àudio desincronitzat",
    blurry: "Qualitat de vídeo borrosa",
    subtitles: "Subtítols desajustats",
    buttons: "Botons que no responen",
    layout: "Problema de disseny de pantalla",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Penjat: Big Buck Bunny 4K 60fps — Pel·lícula d'Animació de Codi Obert de Blender.",
      timeAgo: "fa 16 hores",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Penjat: Prova de Moviment Ràpid a 240 FPS i Prova de Referència Nativa a 120 FPS.",
      timeAgo: "fa 5 hores",
    },
    n3: {
      author: "Per a Tu",
      title: "Per a Tu",
      message: "Timelapse d'Aurora Boreal — Cel Verd d'Llums del Nord a 1080p",
      timeAgo: "fa 35 min",
    },
    n4: {
      author: "Per a Tu",
      title: "Per a Tu",
      message: "Hyperbubble — Un Sintetitzador per Nadal [MV Oficial HD]",
      timeAgo: "fa 7 hores",
    },
    n5: {
      author: "Has rebut 6 m'agrada",
      title: "Has rebut 6 m'agrada",
      message: "\"El detall d'animació a 60 FPS és super nítid!\" a Big Buck Bunny 4K",
      timeAgo: "fa 2 hores",
    },
    n6: {
      author: "Sistema de KuroTube",
      title: "Actualització de KuroTube v1.1.7",
      message: "El catàleg de vídeo 4K i 240 FPS i el suport multijanela ja són actius!",
      timeAgo: "fa 4 hores",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Ha respost al teu comentari: \"Totalment d'acord, l'escena del bosc de primavera és impressionant!\"",
      timeAgo: "fa 1 dia",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "T'ha mencionat en un comentari: \"@takokuro mira aquesta demo a 240 FPS\"",
      timeAgo: "fa 2 dies",
    },
    welcome: {
      senderName: "Sistema de KuroTube",
      title: "Benvingut a KuroTube!",
      message: "El teu compte de creador ja està llest. Explora les funcions del perfil, les analítiques i penja la teva millor feina.",
    },
  },
  simulatedNotifications: {
    justNow: "Ara mateix",
    uploadSintel: "Penjat: Sintel 1080p Ressenya de Pel·lícula Oberta de Blender!",
    mentionFractal: "T'ha mencionat en un comentari: \"@takokuro mira aquest nou fractal 4K a 50fps!\"",
    premiereWildlife: "Ha començat l'Estrena 4K 60FPS: Documental de Vida Salvatge del Món",
    likedSynth: "Li ha agradat el teu comentari: \"Els sons de sintetitzador analògic d'Hyperbubble són increïbles\"",
  },
  relativeTime: {
    justNow: "Ara mateix",
    yesterday: "Ahir",
    lastWeek: "La setmana passada",
    lastMonth: "El mes passat",
    today: "Avui",
    secondsAgo: "fa {count}s",
    minutesAgo: "fa {count} min",
    hoursAgo: "fa {count} hores",
    daysAgo: "fa {count} dies",
    weeksAgo: "fa {count} setmanes",
    monthsAgo: "fa {count} mesos",
    yearsAgo: "fa {count} anys",
  },
  notificationDigest: {
    forYou: "Per a Tu",
    receivedLikes: "Has rebut {count} m'agrada",
    dailyDigest: "Resum Diari",
    weeklyDigest: "Resum Setmanal",
    digestSummary: "Resum del Digest",
    digestSuffix: "Digest",
    digestCount: "Digest {cadence}: {count} actualitzacions",
    updatesFromChannels: "{count} actualitzacions de {channels} canals ({cadence}).",
    noNewUpdates: "Sense actualitzacions noves per al digest {cadence} ({period}).",
    uploadedPrefix: "Penjat: ",
    mentionedPrefix: "T'ha mencionat en un comentari: ",
    repliedPrefix: "Ha respost al teu comentari: ",
    likedPrefix: "Li ha agradat el teu comentari: ",
    premierePrefix: "Ha començat l'Estrena 4K 60FPS: ",
    summaryUpdates: "Tens {count} actualitzacions en aquest resum.",
  },
  eqPresets: {
    flat: "Pla",
    anime_ost: "OST d'Anime",
    anime_vocals: "Veus d'Anime",
    voice: "Impuls de Veu",
    bass_boost: "Impuls de Greus",
    concert: "Concert",
    night: "Mode Nit",
  },
  shortcutActions: {
    play_pause: "Reprodueix / Pausa",
    seek_back: "Retrocedeix",
    seek_forward: "Avança",
    mute: "Silencia l'Àudio",
    fullscreen: "Pantalla Completa",
    theater: "Mode Teatre",
    captions: "Subtítols / Subtítols",
    danmaku: "Activa/Desactiva Danmaku",
    pip: "Imatge en Imatge",
    volume_up: "Puja el Volum",
    volume_down: "Baixa el Volum",
    help: "Dreceres de Teclat",
  },
  helpCategories: {
    All: "Tot",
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
    adminBio: "Administrador oficial de la plataforma KuroTube. Supervisant la seguretat i l'estabilitat de la comunitat.",
    creatorBio: "Canal oficial de creador de KuroTube. Publicant contingut de qualitat cada dissabte!",
    modBio: "Moderador de la comunitat de KuroTube.",
    viewerBio: "Fan incondicional de l'anime i espectador fidel de KuroTube.",
  },
  demoSeed: {
    deletingProgress: "Eliminant documents de demostració a {collection}...",
    deletingMediaProgress: "Netejant fitxers multimèdia a Storage /demo/...",
    deletingDone: "Fet! S'han eliminat {deletedDocs} documents i {deletedFiles} fitxers /demo/.",
    chapterIntro: "Obertura i Introducció",
    chapterMain: "Escena Principal",
    chapterOutro: "Resum i Tancament",
    danmakuSmooth: "La transmissió nativa {quality} • {fps} FPS és super fluida!",
    danmakuSync: "L'àudio i les imatges estan perfectament sincronitzats!",
    pinnedComment: "Transmissió oficial de llicència oberta {quality} ({fps} FPS) — es reprodueix sense problemes de seguida!",
    demoGenerationAborted: "La generació de dades de demostració s'ha cancel·lat.",
    preparingUsers: "Preparant compte d'espectador de demostració {index}/{total}: {name}",
    preparingChannels: "Preparant canal de demostració {index}/{total}: {name}",
    preparingVideos: "Preparant vídeo {index}/{total}: {title}...",
    preparingShorts: "Preparant curt {index}/{total}: {title}...",
    preparingBanners: "Preparant bàners destacats i llista de reproducció de demostració...",
    fillDone: "Fet! {videos} vídeos de codi obert 16:9 i {shorts} curts ja estan llestos per veure.",
    playlistTitle: "Col·lecció de Vídeos Lliures de Drets: 4K 60fps, 240fps i Animació",
    playlistDesc: "Llista de reproducció curada de pel·lícules 4K de codi obert de Blender, proves de moviment a 240 FPS, MV de CC-BY i exploracions de natura.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — Pel·lícula Oberta CC-BY",
      b1Subtitle: "Mira animació 3D de Blender Foundation en Ultra HD 4K 60 FPS o 360p per estalviar dades.",
      b2Title: "Zona de Música: MV de Sintetitzador Hyperbubble i Actuacions CC-BY",
      b2Subtitle: "Gaudeix de vídeos musicals oficials de sintetitzador analògic de Creative Commons amb àudio nítid.",
      b3Title: "Laboratori de Moviment a 240 FPS i Paisatges del Món 4K",
      b3Subtitle: "Prova el reproductor amb transmissions natives a 240 FPS, fractals 4K a 50 FPS i Aurora Boreal en Full HD.",
    },
  },
  demoVtt: {
    welcome: "Benvingut a KuroTube: {title}",
    opening: "Seqüència d'obertura amb enquadraments visuals nítids i àudio equilibrat.",
    mainScene: "Presentant l'escena principal sincronitzada amb precisió amb la reproducció.",
    motionClarity: "Fixeu-vos en la claredat del moviment, la gradació de color i les transicions d'escena fluides.",
    adaptivePlayback: "La reproducció adaptativa manté els subtítols ben alineats amb cada marca de temps.",
    switchTracks: "Canvia entre pistes de demostració o traduccions d'IA en qualsevol moment des del menú de subtítols.",
    closing: "Apropant-nos al segment de tancament i als moments destacats del resum.",
    thanks: "Gràcies per veure {title} a KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "L'expedició d'un explorador oceànic ciberpunk a través de ruïnes de torres enfonsades per recuperar fragments perduts de la memòria del món.",
    serSakuraSynopsis: "Una sèrie d'anime musical sobre un duet de productors de sintetitzador electrònic que combina melodies tradicionals amb ritmes moderns.",
    ssnAzure1Synopsis: "El començament del descens a la primera zona abissal.",
    ssnAzure2Synopsis: "Confrontació al nucli de la torre a 8.000 metres de profunditat.",
    epAz101Title: "Porta de l'Oceà Blau",
    epAz101Synopsis: "En Kuro des-segella la primera torre oceànica i descobreix un senyal vocal misteriós.",
    epAz102Title: "Ecos al Passadís de Vidre",
    epAz102Synopsis: "Primera trobada amb el guardià del passadís submarí.",
    epAz201Title: "Despertar del Reactor de Neó",
    epAz201Synopsis: "Entrant a la segona temporada amb un nou sistema de navegació i reptes bessons.",
    epSk101Title: "Primera Nota a Shibuya",
    epSk101Synopsis: "Actuació debut a l'escenari del terrat al capvespre.",
    relAzEp3Title: "Simfonia del Corrent Profund",
    relSkEp2Title: "Ressonància de Nit de Primavera",
    relAzEp4Title: "Llum al Final de la Fossa",
    reqJaNote: "Es necessiten subtítols complets en japonès amb temporització del diàleg inicial.",
    reqIdNote: "Doblatge de veu en indonesi per a la narració del lore de l'episodi 2.",
    ievDecisionTitle: "Cruïlla de la Torre Atzur",
    ievDecisionPrompt: "Tria la ruta de busseig per a la següent escena:",
    ievChoiceCorridor: "Entra al Passadís de Vidre (0:14)",
    ievChoiceReactor: "Busseja al Reactor de Neó (0:02)",
    ievQuizTitle: "Qüestionari de Lore Oceànic",
    ievQuizPrompt: "Quina és la font principal d'energia dins de la Torre Atzur Profunda?",
    ievQuizExplanation: "El Nucli de Ressonància Blava manté l'estabilitat de la pressió de mar profunda.",
    ievQuizChoiceA: "Nucli de Ressonància Blava",
    ievQuizChoiceB: "Cristall Volcànic Vermell",
    ievQuizChoiceC: "Turbina de Núvol del Sud",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Entre bastidors de l'episodi 02 \"Viatge de Llum d'Estrelles\": la coloració del cel de posta de sol i la il·luminació de brillantor de neó ja han entrat a la composició final. Gràcies a tots per la vostra paciència!",
      createdAt: "fa 2h",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Els degradats d'il·luminació semblen tan vius! No puc esperar a l'estrena.",
          time: "fa 1h",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Hi haurà també un desglossament entre bastidors de l'equip de composició?",
          time: "fa 42m",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Ajudeu-nos a triar l'especial de final de mes a KuroTube! L'opció guanyadora entrarà directament en producció amb l'equip de l'estudi la setmana vinent.",
      createdAt: "fa 1d",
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
          text: "He votat per l'MV de Remescla Acústica! Tinc l'original en bucle.",
          time: "fa 18h",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "L'arxiu de la banda sonora de fons i el tema d'obertura de \"Somni Neo Tòquio\" ja està disponible en qualitat d'àudio mestra directament dins de les llistes de reproducció del canal.",
      createdAt: "fa 4d",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "La masterització de greus i els coixins ambientals sonen cristal·lins amb auriculars.",
          time: "fa 3d",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Hem superat els 1.000 seguidors junts amb la comunitat! Cada comentari, opinió i mostra de suport alimenta el nostre compromís amb la qualitat d'animació independent.",
      createdAt: "fa 1s",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Felicitats per la fita! Seguiu creant per a la comunitat d'animació.",
          time: "fa 5d",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Estem preparant nou suport de subtítols multilingüe per al nostre arxiu d'episodis clàssics. Deixeu qualsevol petició d'idioma o correcció de glossari que vulgueu afegir a sota.",
      createdAt: "fa 2s",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Els subtítols de doble línia en indonesi i japonès serien super útils per estudiar!",
          time: "fa 1s",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Diumenge", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Dg", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Gener",
      "Febrer",
      "Març",
      "Abril",
      "Maig",
      "Juny",
      "Juliol",
      "Agost",
      "Setembre",
      "Octubre",
      "Novembre",
      "Desembre",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ que pessigolles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "En Kuro t'estima! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Gràcies per acaronar-me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Feliç! (≧▽≦)♡",
      sad: "Trist... (╥﹏╥)",
      scared: "Espantat! (⊙д⊙)",
      angry: "Enfurismat! (ง •̀_•́)ง",
      jealous: "Gelós! (¬_¬')",
      love: "Ple d'amor! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super emocionat! ヽ(>∀<☆)ノ",
      winking: "Ullada! (｡•̀ᴗ-)✧",
      thinking: "Pensant en anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Sense Efecte", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Benvingut, {username}",
  videosAvailable: "{count} vídeos disponibles",
  downloadedFile: "S'ha descarregat {fileName}",
  externalLinkWarning: "Estàs sortint de {brand} cap a un lloc de tercers. Assegura't que confies en aquest domini abans d'introduir informació personal o contrasenyes.",
  channelNoVideosInCategory: "No s'han trobat vídeos a \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Vist fa {yearsAgo} any",
  memoriesWatchedYearsAgoOther: "{channelName} • Vist fa {yearsAgo} anys",
  memoriesYearsAgoGroupOne: "Fa {yearsAgo} Any ({year})",
  memoriesYearsAgoGroupOther: "Fa {yearsAgo} Anys ({year})",
  memoriesYearsAgoHeaderOne: "Fa {yearsAgo} Any • {year}",
  memoriesYearsAgoHeaderOther: "Fa {yearsAgo} Anys • {year}",
  memoriesItemCountOne: "{count} record",
  memoriesItemCountOther: "{count} records",
  wantTo: "Vols {resolvedAction}?",
  stepOf3AccountPersonalization: "Pas {step} de 3: Personalització del Compte",
  copiedToClipboard: "S'ha copiat {label} al porta-retalls",
  views: "{formattedViews} visualitzacions",
  followers: "{formattedSubs} seguidors",
  posts: "Publicacions de {channelTitle}",
  postsBy: "Publicacions de {channelTitle}",
  voted: "Votat: {label}",
  inviteCodeCopied: "S'ha copiat el codi de convit {inviteCode}!",
  approved: "S'ha aprovat {displayName}.",
  roleChangedTo: "S'ha canviat el rol a {nextRole}.",
  feedUrlCopied: "S'ha copiat l'URL del canal {format}",
  xmlFileDownloaded: "S'ha descarregat el fitxer XML {format}",
  subscribeRssOrAtomFor: "Subscriu-te a RSS o Atom per a {targetTitle}",
  rssAtomFeed: "Canal RSS i Atom {targetTitle}",
  totalPublicItems: "Total d'elements públics: {totalItems}",
  xmlPreview: "Vista prèvia XML ({format})",
  downloadXml: "Descarrega .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Importació OPML: +{subscribedCount} seguits, {duplicateCount} duplicats, {failedCount} fallits",
  xxeAntiSsrfValidationActiveMax: "Validació XXE i anti-SSRF activa • Màx {value1} contorns per importació",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} contorns addicionals han superat el límit de {maxLimit} i s'han omès.",
  confirmImportChannels: "Confirma la Importació ({readyCount} Canals)",
  importResultSucceededDuplicateFailed: "Resultat de la Importació: {subscribedCount} correctes • {duplicateCount} duplicats • {failedCount} fallits",
  retryFailedItems: "Torna a provar {retryableFailedItemsCount} elements fallits",
  guides: "{helpTopicsCount} Guies",
  searchFromHelpGuidesEG: "Cerca a {helpTopicsCount} guies d'ajuda (p. ex. 4K, subtítols, compte, descàrrega)...",
  tryChangingYourSearchKeywordOr: "Prova de canviar la paraula clau de cerca o tria una altra categoria dels {helpTopicsCount} temes disponibles.",
  showAll: "Mostra-ho Tot ({helpTopicsCount})",
  steps: "{stepsCount} passos",
  loadMoreRemaining: "Carrega'n Més ({visibleCount} restants)",
  kidsProfileCreated: "S'ha creat el perfil infantil \"{kidsName}\"!",
  uploading: "Penjant {bannerProgress}%",
  links: "{linksCount} enllaços",
  swappedWith: "S'ha intercanviat \"{keyName}\" amb \"{conflictLabel}\".",
  shortcutUpdatedTo: "S'ha actualitzat la drecera a \"{keyName}\"",
  lowContrast1451: "Baix contrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Puntuació de Seguretat: {score}/100",
  activeSessions: "Sessions Actives ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Pots tornar a canviar el teu sobrenom d'aquí a {cooldownDaysLeft} dia(s).",
  cooldownNoteD: "Nota de refredament: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Vols desar la data de naixement com a \"{value1}\"?",
  avgMinDaily: "Mitjana de {avgMinutes} min diaris",
  everyMin: "Cada {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Rep totes les teves notificacions com a resum diari a les {value1}. Toca per personalitzar l'hora de lliurament.",
  silenceNotificationsDuringTapToCustomize: "Silencia les notificacions durant {value1} – {value2}. Toca per personalitzar l'hora.",
  currentBrowserPermission: "Permís Actual del Navegador: {notifPerm}",
  browserNotificationPermission: "Permís de notificació del navegador: {res}",
  cleared: "S'ha esborrat {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Això esborra miniatures temporals, memòria cau de cerca i memòries cau de temps d'execució (~{value1}). Les teves descàrregues fora de línia desades i l'inici de sessió del compte queden intactes.",
  effectiveCapP: "Límit efectiu: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Vols eliminar {count} vídeo(s) descarregat(s) ({value2}) d'aquest dispositiu? Els marcadors en línia i les llistes de reproducció queden intactes.",
  feedbackReceivedRefThankYouFor: "S'ha rebut la teva opinió (Ref: {feedbackSubmittedRef}). Gràcies per ajudar a millorar KuroTube!",
  updated: "S'ha actualitzat {name}",
  muted: "S'ha silenciat {authorName}.",
  blocked: "S'ha bloquejat {authorName}.",
  postIn: "Publica a {circleName}",
  imageAttachments9: "Fitxers Adjunt d'Imatge ({totalImages}/9)",
  pollOptions5: "Opcions d'Enquesta ({pollOptionsCount}/5)",
  option: "Opció {value1}",
  attachScene: "Adjunta l'escena {value1}",
  scene: "Escena {value1}",
  startAt: "Comença a {formattedTs}",
  experimentStatusUpdated: "S'ha actualitzat l'estat de l'experiment ({action}).",
  passedWithNoCriticalIssuesWarning: "S'ha superat sense problemes crítics ({warning} avís(os))",
  aspectResolutionContrastHeuristicsOverlapCps: "Heurístiques d'aspecte/resolució/contrast + superposició i límit de {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Contribució \"{label}\" aprovada i afegida com a pista oficial! (+50 EXP per a {contributorName})",
  xRayCardApprovedPublished: "Targeta Raigs X \"{title}\" aprovada i publicada.",
  editDetails: "Edita els detalls {title}",
  play: "Reprodueix {title}",
  searchLanguagesEnglishIndonesian: "Cerca {WORLD_LANGUAGESCount}+ idiomes (Anglès, Indonesi, 日本語, العربية...)",
  close: "Tanca {title}",
  videos: "{value1} vídeos",
  originalVideoLanguageLanguages: "Idioma Original del Vídeo ({WORLD_LANGUAGESCount}+ Idiomes)",
  lyrics: "Lletra ({value1})",
  dubbing: "Doblatge {value1}",
  version: "Versió {value1}",
  supports1UpToGlobalLanguages: "Admet >1 fins a {WORLD_LANGUAGESCount}+ idiomes globals",
  lyrics_2: "Lletra ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ idiomes",
  captionValidationCuesMaxChSec: "Validació de Subtítols: {cuesCount} senyals • Màx {maxCps} car./seg",
  orAutoGenerateAiSubtitlesIn: "O genera automàticament subtítols d'IA en qualsevol dels {WORLD_LANGUAGESCount}+ idiomes:",
  generateAiSubtitles: "Genera Subtítols d'IA ({value1})",
  lines: "{linesCount} línies",
  previewS: "Vista prèvia @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Consell: Penja repetidament per afegir fins a {WORLD_LANGUAGESCount}+ idiomes, o selecciona diversos fitxers alhora (sufixos com ",
  tipAddVideoVersionsInUp: "Consell: Afegeix versions de vídeo en fins a {WORLD_LANGUAGESCount}+ idiomes o penja diversos fitxers alhora.",
  attachedTracks: "Pistes Adjuntes ({tracksCount})",
  deleteTrack: "Suprimeix la pista {label}",
  uploadThumbnailsForUpToViewer: "Penja miniatures per a fins a {WORLD_LANGUAGESCount}+ idiomes d'espectadors (Opcional)",
  uploadYourOwnCustomThumbnailImages: "Penja les teves pròpies imatges de miniatura personalitzades per idioma (fins a {WORLD_LANGUAGESCount}+ idiomes globals). Les miniatures al canal i al reproductor s'ajusten automàticament a l'idioma de l'app o del dispositiu de l'espectador.",
  addLanguageThumbnailAttached: "Afegeix Miniatura d'Idioma ({entriesCount} adjuntes)",
  replaceThumbnailImage: "Substitueix la Imatge de Miniatura ({selectedLang})",
  thumbnailTranslations: "Traduccions de Miniatures ({entriesCount})",
  replaceImage: "Substitueix la imatge {langCode}",
  deleteThumbnailTranslation: "Suprimeix la traducció de miniatura {langCode}",
  noActiveWebhookIsSubscribedTo: "Cap webhook actiu està subscrit a {eventType}.",
  webhookSDelivered: "S'han lliurat {delivered} webhook(s).",
  uploading_2: "Penjant {value1}%...",
  isLiveNow: "{hostName} és en directe ara!",
  visibilityUpdatedForVideos: "S'ha actualitzat la visibilitat de {selectedIdsCount} vídeos",
  zoneUpdatedForVideos: "S'ha actualitzat la zona de {selectedIdsCount} vídeos",
  videosDeleted: "S'han eliminat {selectedIdsCount} vídeos",
  select: "Selecciona {title}",
  deleteText: "Suprimeix {title}",
  commentsOnYourVideos: "Comentaris als Teus Vídeos ({commentsCount})",
  danmakuOnYourVideos: "Danmaku als Teus Vídeos ({danmakuListCount})",
  yourPlaylists: "Les teves llistes de reproducció ({playlistsCount})",
  deletePlaylist: "Suprimeix la llista de reproducció {title}",
  communityPosts: "Publicacions de la comunitat ({postsCount})",
  seriesCreated: "Sèrie \"{title}\" creada!",
  seasonAdded: "Temporada {nextNum} afegida!",
  seasonTitle: "Títol de la temporada {value1}",
  remixFrom: "Remix de {value1}{title}{value3}",
  audioSpeedX: "Àudio: {selectedAudioTitle} ({artist}) • Velocitat {speedMultiplier}x",
  remixOf: "Remix de {title}",
  shortsDurationSeconds15To180: "Durada dels KuroShorts {durationLimitSec} segons (de 15 a 180 segons)",
  uploadIsReadyToEditDetails: "La pujada \"{title}\" ja està a punt per editar-ne els detalls",
  uploadSPausedTapResumeTo: "{interruptedCount} pujada(es) en pausa. Toca Reprèn per continuar els fragments desats.",
  languageThumbnailReadyToSave: "Miniatura d’idioma ({langCode}) a punt per desar",
  languageThumbnailsReadyToSave: "{addedCount} miniatures d’idioma a punt per desar",
  thumbnailTranslationRemoved: "Traducció de la miniatura ({langCode}) suprimida",
  playlistCreated: "Llista de reproducció \"{title}\" creada",
  trackAdded: "{type} track \"{label}\" afegida",
  lyricsTrackSaved: "Pista de lletra \"{label}\" desada!",
  audioDescription: "Audiodescripció {langDisplay}",
  signLanguage: "Llengua de signes {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} pistes {type} multilingües afegides",
  aiSubtitlesGenerated: "Subtítols amb IA ({label}) generats",
  more: "{value1} (+{value2} més)",
  tags: "Etiquetes ({parsedTagCount})",
  mentioning: "Mencionant {value1}",
  sponsoredBy: "Patrocinat per {paidPromotionBrand}",
  multiLanguage: "Multilingüe ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtítols ({value2})",
  tracks: "{audioTracksListCount} pistes ({value2})",
  videos_2: "{videoTracksListCount} vídeos ({value2})",
  languages_2: "{localizedLangCodesCount} idiomes ({value2})",
  chapters: "{chaptersCount} capítols • {title}",
  cardsEndScreens: "{videoCardsCount} targetes • {endScreensCount} pantalles finals",
  criticalIssuesBlockingPublish: "{criticalCount} problemes crítics que bloquegen la publicació",
  warnings: "{warningCount} avisos {value2}",
  cardPublishedToXRay: "Targeta \"{title}\" publicada a X-Ray!",
  endSecondsMaxS: "Final (segons, màx. {value1}s)",
  activeChapters: "Capítols actius ({mergedChaptersCount})",
  communitySuggestions: "Suggeriments de la comunitat ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Llista de reproducció \"{title}\" creada i vídeo desat!",
  scanWithAPhoneCameraTo: "Escaneja amb la càmera del mòbil per obrir el vídeo directament{value1}.",
  sendReaction: "Envia la reacció {label}",
  capacityParticipantsMinToTalk: "Capacitat {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (mín. {VOICE_ROOM_MIN_PEERS} per parlar)",
  microphone: "Micròfon {value1}",
  waitingForOtherParticipantsToJoin: "Esperant que s’uneixin altres participants (mín. {VOICE_ROOM_MIN_PEERS} participants per a una trucada activa).",
  doneDemoVideosShortsCreated: "Fet! {createdVideos} vídeos de demostració i {createdShorts} KuroShorts creats.",
  demoDocsFilesDeleted: "{deletedDocs} documents de demostració i {deletedFiles} fitxers suprimits.",
  feedbackStatusUpdatedTo: "L’estat dels comentaris s’ha actualitzat a \"{nextStatus}\".",
  videoPublished: "Vídeo \"{title}\" publicat!",
  olderDemoVideosDetectedPress: "{demoStatus} vídeos de demostració antics detectats. Prem ",
  filterShopItems: "Filtra {gShopItemsCount} articles de la botiga...",
  unfollowed: "Has deixat de seguir {channelTitleText}",
  following: "Seguint {channelTitleText}",
  playing: "Reproduint: {title}",
  playingShort: "Reproduint KuroShort: {title}",
  videoDownloadedPToOfflineLibrary: "Vídeo descarregat ({effectivePx}p) a la biblioteca fora de línia!",
  membersOwner: "{membersCount} membres • #{topicTag} • Propietari: {ownerName}",
  shareAPostIn: "Comparteix una publicació a {name}...",
  writeAMessageSlowModeS: "Escriu un missatge (mode lent {slowModeSec}s)...",
  roomCreated: "Sala #{name} creada!",
  circleCreated: "Cercle \"{name}\" creat!",
  membersPosts: "{membersCount} membres • {postsCount} publicacions • #{topicTag}",
  likeClip: "M’agrada el clip {title}",
  shareClip: "Comparteix el clip {title}",
  deleteClip: "Suprimeix el clip {title}",
  removedFromOfflineStorage: "\"{title}\" suprimit de l’emmagatzematge fora de línia",
  playingAllOfflineVideosVideos: "Reproduint tots els vídeos fora de línia ({filteredVideosCount} vídeos)",
  offlineSuggestionsMatchingYourQualityPreference: "Suggeriments fora de línia que coincideixen amb la teva preferència de qualitat ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Tots els {videosCount} vídeos fora de línia ({totalUsedFormatted}) se suprimiran de l’emmagatzematge local d’aquest dispositiu.",
  noTopicsMatchedTryAnotherKeyword: "Cap tema coincideix amb \"{searchQuery}\". Prova una altra paraula clau, explora totes les guies o fes servir el formulari de contacte de sota.",
  browseAllTopics: "Explora tots els temes ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Explora totes les {helpTopicsCount} guies d’ajuda de KuroTube",
  exploreFullscreenDirectoryWithCategoryFilters: "Explora el directori a pantalla completa amb {helpCategoriesCount} filtres per categoria i cerca instantània",
  reportSavedRefThankYou: "Informe desat (ref.: {submittedTicketRef}). Gràcies!",
  guideSteps: "{stepsCount} passos de la guia",
  step: "Pas {step}: {title}",
  relatedTopicsIn: "Temes relacionats a {value1}",
  noNonDemoActivityHistoryYet: "Encara no hi ha historial d’activitat que no sigui de demostració el {year}. Mira vídeos originals penjats, crea clips o desa notes per omplir automàticament el teu KuroWrapped.",
  versionUpdated: "Versió {value1} · Actualitzat {value2}",
  memoriesFromPastYearS: "{totalItems} records de {groupsCount} any(s) passat(s)",
  noMemoriesForYet: "Encara no hi ha records per a {monthDayLabel}",
  noMemoriesInThisCategoryFor: "No hi ha records en aquesta categoria per a {monthDayLabel}.",
  memoryCardPreview: "Vista prèvia de la targeta de record {year}",
  blocked_2: "{name} bloquejat.",
  notificationsFromMuted: "Notificacions de \"{author}\" silenciades",
  channelRuleForUpdated: "Regla del canal per a {author} actualitzada.",
  noNotificationsFoundFor: "No s’han trobat notificacions per a \"{searchKeyword}\".",
  muteNotifications: "Silencia les notificacions de {author}",
  hiddenVideos: "Vídeos ocults ({vaultVideoIdsCount})",
  hiddenPlaylists: "Llistes de reproducció ocultes ({vaultPlaylistIdsCount})",
  backTo: "Torna a {backLabel}",
  duetFrom: "Duet de {originalChannelName}",
  comments: "Comentaris ({commentsCount})",
  maximumSourceResolution: "Resolució màxima d’origen ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Selecciona un vídeo per a {label}",
  pause: "Pausa {label}",
  unmute: "Activa el so de {label}",
  speed: "Velocitat {label}",
  mascotAnimation: "Animació de la mascota {value1}",
  expressionSelected: "Expressió seleccionada: {expr}",
  postsDiscussingThisTopic: "{postsCount} publicacions que parlen d’aquest tema",
  noPostsYetFor: "Encara no hi ha publicacions per a #{cleanTag}",
  beTheFirstToStartA: "Sigues la primera persona a iniciar un debat amb #{cleanTag}.",
  limitM: "Límit {dailyLimitMinutes} min",
  dailyLimitOfMinutesReachedToday: "Avui has arribat al límit diari de {dailyLimitMinutes} minuts. Pensa a fer una pausa curta.",
  gentleReminderAfterExceedingDailyDuration: "Recordatori suau després de superar la durada diària ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Recordatori de pausa de Kuro ({breakIntervalMinutes} min)",
  switchedTo: "Has canviat a @{username} ({role})",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "Vols suprimir el document {path}?",
  collectionIsEmpty: "La col·lecció \"{activeCollection}\" és buida.",
  inbox: "Safata d’entrada ({emailsCount})",
  invalidTimestampOnLine: "Marca de temps no vàlida a la línia \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} línies superen el llindar de velocitat de lectura de {maxCpsThreshold} caràcters/s (màx. {maxCps} caràcters/s).",
  aRequestForThisVideoAlready: "Ja existeix una sol·licitud {type} ({cleanLang}) per a aquest vídeo al tauler.",
  thisRequestIsCurrentlyBeingWorked: "Aquesta sol·licitud l’està treballant {value1}.",
  requestTimedOutAfterMs: "La sol·licitud ha caducat després de {timeoutMs} ms",
  attemptLimitReachedDeliveryMovedTo: "Límit d’intents ({maxAttempts}/{maxAttempts2}) assolit: el lliurament s’ha mogut a l’estat de carta morta.",
  requiresAtLeastLevelToUnlock: "Cal tenir com a mínim el nivell {minLevel} per desbloquejar aquest element.",
  accountTemporarilyLockedDueToToo: "El compte s’ha bloquejat temporalment per massa intents fallits. Torna-ho a provar d’aquí a {remainingMinutes} minuts.",
  tooManyFailedAttemptsAccountLocked: "Massa intents fallits. Compte bloquejat durant {LOCKOUT_MINUTES} minuts.",
  incorrectPasswordRemainingAttempts: "Contrasenya incorrecta. Intents restants: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "El nom d’usuari @{username} ja està en ús. Tria’n un altre.",
  emailIsAlreadyRegisteredPleaseSign: "El correu {email} ja està registrat. Inicia la sessió o fes servir un altre correu.",
  usernameIsAlreadyTaken: "El nom d’usuari @{cleanUsername} ja està en ús.",
  securityPolicyAccessDeniedOn: "[Política de seguretat] Accés denegat a {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "La mida del document ({value1} KB) supera el límit de {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "El rol '{currentRole}' no té permís per a l’acció '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Verificació TOTP bloquejada temporalment ({mins} min). Fes servir una clau d’accés o un codi de recuperació.",
  kurotubeReleaseScheduleForEpisode: "Calendari de publicació de KuroTube per a {seriesTitle}, episodi {episodeNumber}",
  repostedSPost: "Ha republicat la publicació de @{authorName}",
  officialCommunityForFans: "Comunitat oficial per als fans de {cleanName}.",
  youAreMutedInThisCircle: "Estàs silenciat en aquest cercle ({mins} min restants).",
  messageContainsABlockedWordIn: "El missatge conté una paraula bloquejada en aquest cercle ({value1}).",
  slowModeEnabledSWaitS: "Mode lent activat ({slowModeSec}s). Espera {waitSec}s més.",
  yourAppealWasApproved: "La teva apel·lació s’ha aprovat ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "El teu compte està suspès actualment ({value1}). Presenta una apel·lació a la pestanya Apel·lacions.",
  pleaseSelectAValidFile: "Selecciona un fitxer {value1} vàlid.",
  invalidTimezone: "Zona horària no vàlida: {timezone}",
  uploadedBy: "{cleanTitle} — Penjat per {title}.",
  commentExceedsTheLevelCharacterLimit: "El comentari supera el límit de caràcters del nivell {realLevel} ({cleanCount}/{maxChars} caràcters). Puja el teu nivell d’EXP per a comentaris més llargs.",
  multiPartSeriesParts: "Sèrie en diverses parts ({partDocsCount} parts)",
  endTimeSExceedsVideoDuration: "L’hora de finalització ({value1}s) supera la durada del vídeo ({value2}s).",
  timeRangeOverlapsWithOtherCard: "L’interval de temps se solapa amb {overlappingCount} altra(es) targeta(es) ({value2}).",
  viewAllDetails: "Mostra tots els {totalCount} detalls",
  playingAllVideos: "Reproduint-ho tot ({displayedVideosCount} vídeos)",
  videoDownloadedPToOfflineCollection: "Vídeo descarregat ({effectivePx}p) a la col·lecció fora de línia!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} h",
  mAgo: "fa {mins} min",
  hAgo: "fa {hrs} h",
  dAgo: "fa {days} d",
  wAgo: "fa {weeks} setm.",
  moAgo: "fa {months} mesos",
  helloEveryoneWelcomeToTheOfficial: "Hola a tothom! Benvinguts a l’espai comunitari oficial de {channelTitle}. Compartiu les vostres idees d’episodis o els vostres temes preferits aquí!",
  seekS: "Cerca -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} desbloquejats",
  all: "Tots ({achievementsCount})",
  unlocked_2: "Desbloquejats ({unlockedCount})",
  unlockedOn: "Desbloquejat el {unlockedDateText}",
  pinToProfileShowcase3: "Fixa a l’aparador del perfil ({showcasedIdsCount}/3)",
  day: "DIA {day}",
  d: "D{day}",
  claimDayReward: "Reclama la recompensa del dia {activeDayNumber}",
  lvDanmaku: "Danmaku de nivell {level}!",
  previewColor: "Vista prèvia del color {hex}",
  missions: "{filteredMissionsCount} missions",
  switchedTo_2: "Has canviat a {displayName}!",
  switchedToProfile: "Has canviat al perfil: {value1}",
  profilesInThisAccount: "Perfils d’aquest compte ({displayName})",
  kuroRecommends: "Kuro recomana: \"{title}\"!",
  kuroMood: "Estat d’ànim de Kuro: {next}",
  activeWatchSessionM: "Sessió de visualització activa: {value1} min",
  pet: "Mascota ({petCount})",
  levelExp: "Nivell {level} EXP",
  enterPinForToUnlock: "Introdueix el PIN de {displayName} per desbloquejar",
  sLoopReadyToSave: "Bucle de {durationSec}s ({extension}) a punt per desar!",
  sMax5s: "{loopDuration}s (màx. 5s)",
  recordingLoop: "Gravant bucle... {value1}%",
  recordSLoop: "Grava un bucle de {loopDuration}s",
  save: "Desa {extension}",
  sClipIsReadyToShare: "El clip de {spanSec}s ({value2} - {value3}) ja està a punt per compartir!",
  imageAttached: "Imatge {extBadge} adjunta",
  revealAll: "Mostra-ho tot ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Càpsules del temps programades ({timeCapsulesCount})",
  totalReplies: "Total de {totalReplyCount} respostes",
  contributionSubmittedForCreatorReview: "Contribució {trackType} ({language}) enviada per a la revisió del creador!",
  votedFor: "Has votat per \"{title}\"",
  playReel: "Reprodueix el reel ({playableClipsCount})",
  clipByLikes: "Clip de {creatorName} • {value2} m’agrada",
  step_2: "Pas {value1}",
  switchedToInstrumentalTrack: "Has canviat a la pista instrumental: {label}",
  totalEpisodes: "Total de {episodesCount} episodis",
  bookmarkLabelAt: "Etiqueta de l’adreça d’interès a {value1}",
  selectColor: "Selecciona el color {hex}",
  writeMarkdownNoteAtBoldCode: "Escriu una nota Markdown a {value1}... (**negreta**, `codi`, - llista)",
  qrCodeFor: "Codi QR per a {title}",
  by: "de {creatorName}",
  showingInfoAt: "Mostrant informació a {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} targetes d’informació en aquest vídeo",
  all_2: "Totes ({publishedCardsCount})",
  kFollowers: "{value1}K seguidors",
  resume: "Reprèn {resumeLabel}",
  watched: "{progressPct}% vist",
  importCompletePlaylistsChannels: "Importació completa: +{importedPlaylists} llistes de reproducció, +{res} canals",
  playlistCreated_2: "Llista de reproducció \"{clean}\" creada!",
  releases: "{dayItemsCount} publicacions • {value2}",
  noScheduledEpisodesFor: "No hi ha episodis programats per a {value1}.",
  frameOwnedBonusCoins: " (Marc propi: +{value1} monedes extra)",
  dayCheckInCoinsExp: "Registre del dia {streakDays}! +{rewardCoins} monedes, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Missió reclamada! +{rewardCoins} monedes i +{rewardExp} EXP",
  showcaseUpdated3: "Aparador actualitzat ({nextCount}/3)",
  searchResults: "Resultats de la cerca: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} resultats trobats (al títol, la descripció, les etiquetes i el nom del canal)",
  rated10: "Valorat {score}/10!",
  watchEp: "Mira l’episodi {episodeNumber}",
  yourCurrentRating10: "La teva valoració actual: {score}/10",
  purchasedWithVirtualCoins: "Has comprat \"{name}\" amb monedes virtuals!",
  activated: "S’ha activat \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Col·lecció: {size} / {all} elements",
  streakShieldXArmed: "Escut de ratxa: {freezeReserveCount}x armat",
  activeX: "Actiu x{consumableQty}",
  armedX: "Armat x{consumableQty}",
  buyMoreX: "Compra’n més ({consumableQty}x)",
  loadMoreRemaining_2: "Carrega’n més ({displayedItemsCount} restants)",
  sentStickerX: "S’ha enviat l’adhesiu \"{selectedLabel}\" ({value2}x)",
  ownedX: "En propietat: {itemQty}x",
  active: "Actiu ({badgeTag})",
  useX: "Fes servir ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Avui has vist {value1} minuts de KuroShorts (límit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Dades mòbils actives · Limitat a {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M visualitzacions",
  kViews: "{val}K visualitzacions",
  views_2: "{n} visualitzacions",
  following_2: "Seguint {title}!",
  unfollowed_2: "Has deixat de seguir {title}",
  manage: "Gestiona {title}",
  dailyLimitOfMinReachedMin: "S’ha arribat al límit diari de {dailyLimitMinutes} min ({todayMinutes} min avui). Pensa a fer una pausa curta.",
  playbackPreferencesRememberedFor: "Preferències de reproducció recordades per a {channelName}",
  remotePlaybackReadyTapBelowTo: "Reproducció remota a punt ({value1}). Toca a sota per triar una pantalla de destinació.",
  savedOffline: "Desat fora de línia ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} danmaku amb espòilers ocults • Mostra",
  fastReadCps: "Lectura ràpida • {cueCps} cps",
  skipped: "S’ha omès {label}",
  resumedFrom: "S’ha reprès des de {value1}",
  sleepTimerSetForMin: "Temporitzador de son establert per a {val} min",
  kuroAudioFxProfileSavedWeb: "Efectes d’àudio de Kuro: {preset} (perfil desat; equalitzador d’àudio web actiu a les transmissions locals)",
  kuroAudioFx: "Efectes d’àudio de Kuro: {preset}",
  subtitles_2: "Subtítols: {value1}",
  aiSubtitles: "Subtítols amb IA: {code}",
  pathMap: "Mapa del camí ({stepsCount})",
  sendDanmuAt: "Envia un danmu a {value1}...",
  blocked_3: "{authorName} bloquejat",
  muted_2: "{authorName} silenciat",
  clippedByFromOriginalVideo: "retallat per {creatorName} del vídeo original",
  following_3: "Seguint {title}",
  streamingOverCellularPEnableData: "Transmetent per dades mòbils ({maxResolutionPx}p). Activa l’estalvi de dades a Configuració per conservar les dades mòbils.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} missatges retinguts per a la revisió del moderador (S10-01).",
  by_2: "de {contributorName}",
  reportTrack: "Denuncia la pista {label}",
  allZones: "Totes les zones ({ZONESCount})",
  topZone: "Zona principal de {nameEn}",
  zone: "Zona de {nameEn}",
  seriesInZone: "Sèries a la zona de {nameEn}",
  circlesInZone: "Cercles a la zona de {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Verificació en dos passos superada. Benvingut de nou, {displayName}!",
  signedInWithGoogleAs: "Has iniciat la sessió amb Google com a {displayName}!",
  welcomeBackToKurotube: "Benvingut de nou a KuroTube, {displayName}!",
  clipYouMadeFrom: "Clip que has fet de {videoTitle}",
  favoriteClipFrom: "Clip preferit de {videoTitle}",
  badgeExp: "Insígnia +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total de {itemsCount} records desats a KuroTube",
  invalidIanaTimeZoneValidExample: "Zona horària IANA no vàlida: \"{nextTz}\". Exemple vàlid: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} de {author}",
  noNewUpdatesForDigest: "No hi ha novetats per al resum de {value1} ({periodKey}).",
  updatesFromChannels: "{entriesCount} novetats de {size} canals ({value3}).",
  digestUpdates: "Resum de {value1}: {entriesCount} novetats",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "fa {diffMin} min",
  hAgo_2: "fa {diffHour} h",
  dAgo_2: "fa {diffDay} d",
  wAgo_2: "fa {diffWeek} setm.",
  moAgo_2: "fa {diffMonth} mesos",
  yAgo: "fa {diffYear} anys",
  minsHrs: "{totalMinutes} min ({totalHours} h)",
  daysVideos: "{activeDays} dies • {videosCount} vídeos",
  clipsNotes: "{clipsCreatedCount} clips • {notesSavedCount} notes",
  views_3: "{views} visualitzacions",
  mSubscribers: "{val}M subscriptors",
  kSubscribers: "{val}K subscriptors",
  subscribers: "{count} subscriptors",
  formatNotSupportedMedia: "El format \"{name}\" no és compatible. Fes servir MP4, WebM, MOV, MKV o M4V.",
  fileZeroBytesMedia: "El fitxer \"{name}\" té 0 bytes o està malmès.",
  fileSizeExceedsLimitMedia: "La mida de \"{name}\" ({size}) supera el límit de pujada de {maxSize}.",
  fileAlreadyInQueueMedia: "El fitxer \"{name}\" amb la mateixa mida ja és a la cua.",
  etaSecondsLeft: "Queden {secs}s",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" ja existeix: notes i context actualitzats!",
  studyVocabSaved: "\"{word}\" desat a Vocabulari i targetes!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "Campió núm. 1",
    msg_12ZoneCategories: "12 categories de zones",
    adminDashboard: "Tauler d’administració",
    adminPanel: "Panell d’administració",
    adminPanelUpload: "Panell d’administració i pujada",
    allCircles: "Tots els cercles →",
    allSeries: "Totes les sèries →",
    allZones: "Totes les zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Verificació anti-trampes i respecte de la configuració de privacitat.",
    backFromSearch: "Torna de la cerca",
    bedtimeMode: "Mode d’anar a dormir",
    bottomNavigationError: "Error de la navegació inferior",
    channelProfile: "Canal i perfil",
    closeIncognitoInfo: "Tanca la informació d’incògnit",
    creatorStudio: "Estudi del creador",
    creatorsLikes: "Creadors (M’agrada)",
    creatorsViews: "Creadors (Visualitzacions)",
    demoSeederModerationBanners: "Sembra de demostració, moderació i bàners",
    drawerMenuError: "Error del menú lateral",
    exitIncognitoMode: "Surt del mode d’incògnit",
    exitedIncognitoMode: "Has sortit del mode d’incògnit",
    explore: "Explora",
    explore12CuratedContentCategoriesTop: "Explora 12 categories de contingut seleccionades i els principals classificats.",
    failedToLoadPage: "No s’ha pogut carregar la pàgina",
    gamificationOverlayError: "Error de la capa de gamificació",
    guest: "Convidat",
    guestMode: "Mode convidat",
    headerError: "Error de la capçalera",
    incognito: "Incògnit",
    incognitoModeActive: "Mode d’incògnit actiu",
    incognitoModeStatus: "Estat del mode d’incògnit",
    introSplashError: "Error de la pantalla d’inici",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, música i vídeo creatiu",
    kurotubeHome: "Inici de KuroTube",
    leaderboard: "Classificació",
    localDataEmailInspector: "Inspector de dades locals i correu",
    mainNavigation: "Navegació principal",
    manageVideosBranding: "Gestiona vídeos i marca",
    memories: "Records",
    messages: "Missatges",
    miniplayerError: "Error del minireproductor",
    monthly: "Mensual",
    mostCommented: "Més comentats",
    multiAccountKidsProfile: "Diversos comptes i perfil infantil",
    myNotes: "Les meves notes",
    navigationDrawer: "Calaiix de navegació",
    noVerifiedLeaderboardEntriesForThis: "Encara no hi ha entrades verificades a la classificació per a aquest filtre.",
    noVideosAvailableToRankIn: "Encara no hi ha vídeos per classificar en aquesta categoria.",
    noVideosFoundInThisSub: "Encara no s’han trobat vídeos en aquesta subcategoria.",
    openMessages: "Obre els missatges",
    openNavigationDrawer: "Obre el calaix de navegació",
    openNotifications: "Obre les notificacions",
    openZone: "Obre la zona",
    privacySettings: "Configuració de privacitat",
    profile: "Perfil",
    rankings: "Classificacions",
    releaseSchedule: "Calendari de publicació",
    removeHistory: "Suprimeix l’historial",
    searchHistory: "Historial de cerca",
    searchSuggestions: "Suggeriments de cerca",
    skipToMainContent: "Salta al contingut principal",
    subCategories: "subcategories",
    switchText: "Canvia",
    system: "Sistema",
    timeManagement: "Gestió del temps",
    topVideos: "Vídeos principals",
    topZoneSeries: "Sèries principals per zona",
    trackContributions: "Fes un seguiment de les contribucions",
    trackTopScoringVideosAcrossAll: "Fes un seguiment dels vídeos amb més puntuació a les 12 zones",
    trendingSearches: "Cerques en tendència",
    uploadAiSubtitlesAnalytics: "Pujada, subtítols amb IA i analítiques",
    userProfileMenu: "Menú del perfil d’usuari",
    videosFound: "vídeos trobats",
    viewHub: "Mostra el centre",
    viewWeeklyTopRankings: "Mostra les classificacions setmanals principals",
    viewersExp: "Espectadors (EXP)",
    youHaveSignedOutOfYour: "Has tancat la sessió del teu compte.",
    yourCollection: "La teva col·lecció",
    zonesRankings: "Zones i classificacions",
  },
  settings: {
    current: "(Actual)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "PIN de 4 a 8 dígits",
    msg_5BandCustomEqualizerDb: "Equalitzador personalitzat de 5 bandes (dB)",
    msg_6DigitCode: "Codi de 6 dígits",
    msg_7Days: "7 dies",
    msg_7DayWatchActivity: "Activitat de visualització de 7 dies",
    aboutAiDubbing: "Sobre el doblatge amb IA",
    aboutAiTranslation: "Sobre la traducció amb IA",
    aboutKurotube: "Sobre KuroTube",
    accentColor: "Color d’accent",
    accessibility: "Accessibilitat",
    accessibilityPlayer: "Reproductor accessible",
    accountSubProfiles: "Compte i subperfils",
    accountWellbeing: "Compte i benestar",
    accountDataExported: "Dades del compte exportades",
    accountSecurity: "Seguretat del compte",
    accountSecurityNotification: "Notificació de seguretat del compte",
    accountUnblocked: "Compte desbloquejat",
    activeDaysVideos: "DIES ACTIUS I VÍDEOS",
    activeMode: "Mode actiu:",
    activityOnMyChannel: "Activitat al meu canal",
    activityOnMyComments: "Activitat als meus comentaris",
    add: "Afegeix",
    addAShortBio: "Afegeix una biografia curta...",
    addBlockedKeyword: "Afegeix una paraula clau bloquejada...",
    addPasskey: "Afegeix una clau d’accés",
    addToVault: "Afegeix a la caixa forta",
    admin: "Administració",
    advancedSettings: "Configuració avançada",
    advancedSettingsHdrFps: "Configuració avançada (HDR i FPS)",
    after10Seconds: "Després de 10 segons",
    after30Seconds: "Després de 30 segons",
    after5Seconds: "Després de 5 segons",
    afterAddingMessagesContainingBlockedWords: "Després d’afegir-ne, els missatges que continguin paraules bloquejades ja no s’acceptaran",
    afterEnablingMessagesFromNonFollowers: "Després d’activar-ho, els missatges de no seguidors es desaran a la carpeta de missatges de no seguidors",
    afterEnablingOnlyReceivePrivateMessages: "Després d’activar-ho, només rebràs missatges privats, danmu i comentaris d’usuaris seguits, i ja no rebràs mencions amb @.",
    afterTurningOffTheAppHomepage: "Després de desactivar-ho, la pàgina d’inici de l’aplicació ja no mostrarà recordatoris numèrics.",
    aiTranslation: "Traducció amb IA",
    all: "Tots",
    allBlockedAccountsUnblocked: "Tots els comptes bloquejats s’han desbloquejat",
    allNotes: "Totes les notes",
    allOfflineDownloadsDeleted: "S’han suprimit totes les baixades fora de línia.",
    allResolutions: "Totes les resolucions",
    allVideosAreAlreadyInThe: "Tots els vídeos ja són a la caixa forta.",
    allowTimelineReactionsAndStickerResponses: "Permet reaccions a la línia de temps i respostes amb adhesius als teus comentaris",
    alwaysAutoPlay: "Reprodueix sempre automàticament",
    alwaysShowCaptionsWhenAvailable: "Mostra sempre els subtítols quan n’hi hagi",
    alwaysTranslatePosts: "Tradueix sempre les publicacions",
    alwaysZoomSoThatVideosFill: "Amplia sempre perquè els vídeos omplin la pantalla en pantalla completa",
    animeDramaUpdateReminders: "Recordatoris d’actualitzacions d’anime/drama",
    antiHarassmentInteraction: "Antiassetjament i interacció",
    appSharingPreferences: "Preferències de l’aplicació i de compartir",
    appLanguage: "Idioma de l’aplicació",
    appLockPin: "PIN de bloqueig de l’aplicació",
    appLockPinSaved: "PIN de bloqueig de l’aplicació desat",
    appearanceThemeStudio: "Aparença i estudi de temes",
    appliesToDoubleTapLeftRight: "S’aplica als gestos de doble toc esquerra/dreta i a les fletxes de cerca del teclat (de 5 a 60 segons).",
    applyForCertification: "Sol·licita la certificació",
    asc: "Asc",
    aspectRatio: "Relació d’aspecte",
    attachDiagnosticLogSummary: "Adjunta el resum del registre de diagnòstic",
    attachScreenshot: "Adjunta una captura de pantalla",
    attachedScreenshotPreview: "Vista prèvia de la captura adjunta",
    audioSoundEffects: "Àudio i efectes de so",
    audioDescription: "Audiodescripció",
    audioMode: "Mode d’àudio",
    audioQuality: "Qualitat d’àudio",
    audioOnlyBandwidthMode: "Mode d’amplada de banda només d’àudio",
    auditEntries: "Entrades d’auditoria",
    autoHighQualityOnWiFi: "Automàtic (alta qualitat amb Wi-Fi, normal amb dades mòbils)",
    autoFpsWatchdogGuard: "Guàrdia automàtica de FPS",
    autoFixContrast: "Correcció automàtica del contrast",
    autoFullscreenOnVideoPage: "Pantalla completa automàtica a la pàgina del vídeo",
    autoFullscreenPlaybackOnVideoPage: "Reproducció en pantalla completa automàtica a la pàgina del vídeo",
    autoPlayNext: "Reprodueix automàticament el següent",
    autoPlayOnVideoPage: "Reproducció automàtica a la pàgina del vídeo",
    autoPlaySingleColumnVideosIn: "Reprodueix automàticament vídeos d’una sola columna a les pàgines dinàmiques/d’activitat",
    autoPlayUnderMobileData: "Reproducció automàtica amb dades mòbils",
    autoPrepareInstallationPackagesOnWi: "Prepara automàticament els paquets d’instal·lació amb Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Ajusta automàticament la configuració per estalviar dades mòbils",
    automaticallyOpensAMiniWindowWhen: "Obre automàticament una minifinestra quan surts de l’aplicació per continuar reproduint vídeos/emissions en directe",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Tradueix automàticament els títols, les descripcions i les publicacions dels vídeos a l’idioma de l’aplicació que hagis triat, quan sigui compatible.",
    autoplayNextVideo: "Reprodueix automàticament el vídeo següent",
    autoplaySettings: "Configuració de la reproducció automàtica",
    availableStorage: "Emmagatzematge disponible",
    availableStorageUsed: "Emmagatzematge disponible utilitzat",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar retallat i actualitzat",
    avatarRemoved: "Avatar suprimit",
    back: "Enrere",
    backToHelpPolicy: "Torna a Ajuda i política",
    backToResolution: "Torna a la resolució",
    backToSettings: "Torna a la configuració",
    backToSettings_2: "Torna a Configuració",
    backgroundPlay: "Reproducció en segon pla",
    backgroundPlayback: "Reproducció en segon pla",
    backspace: "Retrocés",
    bedtimeModeDimUiPauseAutoplay: "Mode d’anar a dormir (interfície atenuada i pausa de la reproducció automàtica)",
    bedtimeScheduleSaved: "Horari d’anar a dormir desat",
    bedtimeSnoozedFor10Minutes: "Hora d’anar a dormir posposada 10 minuts",
    bilingualSubtitles: "Subtítols bilingües",
    bio: "Biografia",
    bioSaved: "Biografia desada",
    blocked: "Bloquejat",
    blocklist: "Llista de bloqueig",
    blueYellowFilter: "Filtre blau/groc",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Difumina automàticament els espòilers d’episodis i les filtracions d’argument als danmaku.",
    breakTimeLimits: "Pauses i límits de temps",
    breakReminderInterval: "Interval del recordatori de pausa",
    breakReminderUpdated: "Recordatori de pausa actualitzat",
    buildLoyaltyPointsDuringBroadcastsTo: "Acumula punts de fidelitat durant les emissions per pujar a la classificació de seguidors del canal i mostrar insígnies de nivell. Si ho desactives, s’amagaran la teva classificació i les insígnies desbloquejades.",
    bypassesDnd: "Omet el mode No molesteu",
    cacheDownloads: "Memòria cau i baixades",
    cancel: "Cancel·la",
    canvasIsUnavailable: "El llenç no està disponible.",
    captionFileContentIsEmpty: "El contingut del fitxer de subtítols és buit.",
    captionFontSize: "Mida de la lletra dels subtítols",
    capture: "Captura",
    castExternalPlayback: "Emissió i reproducció externa",
    castToTvExternalDisplay: "Emet a la TV / pantalla externa",
    category: "Categoria",
    centerOfImage: "Centre de la imatge",
    certificationRequestSubmittedForReview: "Sol·licitud de certificació enviada per a revisió.",
    changePassword: "Canvia la contrasenya",
    channel: "Canal",
    channelSettings: "Configuració del canal",
    charging: "Carregant",
    chartRange: "Interval del gràfic",
    chatMessages: "Missatges de xat",
    checkForUpdates: "Cerca actualitzacions",
    checkingAppLockStatus: "Comprovant l’estat del bloqueig de l’aplicació...",
    chooseDemoDubbingEmbeddedAudioTrack: "Tria el doblatge de demostració (pista d’àudio incrustada) o el doblatge amb IA (veu traduïda en directe). Les seleccions de doblatge mai canvien la configuració dels subtítols.",
    choosePhoto: "Tria una foto",
    clearCache: "Esborra la memòria cau",
    clearStorageSpace: "Allibera espai d’emmagatzematge",
    clip: "Clip",
    clipboardAutoJump: "Salt automàtic del porta-retalls",
    clipsNotes: "CLIPS I NOTES",
    close: "Tanca",
    closeOpenModalOrMenu: "Tanca el modal o el menú obert",
    collapseUnfollowedUserMessages: "Redueix els missatges d’usuaris no seguits",
    collectSteadyAccountExpBonusesWhile: "Recull bonificacions constants d’EXP del compte mentre segueixes emissions actives de KuroTube.",
    colorBookmarks: "Adreces d’interès de colors",
    colorFilters: "Filtres de color",
    colorTheme: "Tema de color",
    comment: "Comentari",
    communityChaptersSkip: "Capítols comunitaris i salt",
    communityGuidelines: "Normes de la comunitat",
    compact: "Compacte",
    completedKurotubeProfileNickname: "Perfil i àlies de KuroTube completats",
    confirm: "Confirma",
    confirmDateOfBirth: "Confirma la data de naixement",
    contactEmailOptional: "Correu de contacte (opcional)",
    contacts: "Contactes",
    contentRecommendation: "Recomanació de contingut",
    continueAudioWhenSwitchingTabsMinimizing: "Continua l’àudio en canviar de pestanya o minimitzar",
    continuePlayingVideoAudioWhenThe: "Continua reproduint l’àudio del vídeo quan la pantalla està bloquejada o l’aplicació és en segon pla",
    continuousCare: "Atenció contínua",
    copied: "Copiat",
    copyLink: "Copia l’enllaç",
    copyLinkForExternalPlayer: "Copia l’enllaç per al reproductor extern",
    copyVideoLink: "Copia l’enllaç del vídeo",
    cornerCompanionBuddy: "Company de cantonada",
    couldNotAccessClipboard: "No s’ha pogut accedir al porta-retalls.",
    couldNotCheckUpdatesRightNow: "Ara mateix no s’han pogut comprovar les actualitzacions.",
    creator: "Creador",
    creatorAssistant: "Assistent del creador",
    cropProfileAvatar: "Retalla l’avatar del perfil",
    currentPassword: "Contrasenya actual",
    currentlyActive: "Actualment actiu",
    custom: "Personalitzat",
    customMinutes: "minuts personalitzats",
    customMinutes1600: "Minuts personalitzats (1–600):",
    customSpeed: "Velocitat personalitzada",
    custom_2: "Personalitzat:",
    customizePlaybackKeysAnytimeUnderSettings: "Personalitza les tecles de reproducció en qualsevol moment a Configuració → Reproducció → Reproductor.",
    customizeQuietSoundsWindow: "Personalitza la finestra de sons tranquils",
    customizeScheduledDigestTime: "Personalitza l’hora del resum programat",
    dailyDeliveryTime: "Hora de lliurament diari",
    dailyLimit: "Límit diari",
    dailyLimitDuration: "Durada del límit diari",
    dailyLimitSettingsSaved: "Configuració del límit diari desada",
    dailyWatchLimit: "Límit diari de visualització",
    danmakuOpacity: "Opacitat dels danmaku",
    danmuQuickSelectFeature: "Funció de selecció ràpida de danmu",
    danmuSettings: "Configuració dels danmu",
    danmuToggleStatusChangesWillSync: "Els canvis d’estat del commutador de danmu se sincronitzaran amb tots els vídeos d’aquest dispositiu",
    dataMonitoringControl: "Supervisió i control de dades",
    dataSavingMode: "Mode d’estalvi de dades",
    dateOfBirth: "Data de naixement",
    dateOfBirthUpdated: "Data de naixement actualitzada",
    day: "Dia",
    defaultImageQuality: "Qualitat d’imatge per defecte",
    defaultKidsProfileRatingLimit: "Límit de classificació per defecte del perfil infantil",
    defaultPipSize: "Mida PiP per defecte",
    defaultPlaybackSpeed: "Velocitat de reproducció per defecte",
    defaultSettings: "Configuració per defecte",
    deleteAllDownloads: "Suprimeix totes les baixades",
    deleteAllDownloads_2: "Vols suprimir totes les baixades?",
    deleteNote: "Suprimeix la nota",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Descriu què ha passat o què suggereixes...",
    details: "Detalls",
    deuteranopiaGreenWeak: "Deuteranopia (debilitat per al verd)",
    deviceLabel: "Etiqueta del dispositiu",
    deviceNotificationSettings: "Configuració de notificacions del dispositiu",
    diagnosticSnapshotCopiedToClipboard: "Instantània de diagnòstic copiada al porta-retalls.",
    digest: "Resum",
    digestGenerated: "Resum generat",
    digitalWellbeing: "Benestar digital",
    directMessageReadReceipts: "Confirmacions de lectura de missatges directes",
    directMessageSmartFilter: "Filtre intel·ligent de missatges directes",
    disable: "Desactiva",
    disableSoundsVibrations: "Desactiva els sons i les vibracions",
    disableTotp: "Desactiva el TOTP",
    disabled: "Desactivat",
    dismiss: "Descarta",
    dismissNotification: "Descarta la notificació",
    display: "Pantalla",
    displayAccessibilityControlsInThePlayer: "Mostra els controls d’accessibilitat al reproductor",
    displayArea: "Àrea de visualització",
    displayQuickMediaPlaybackStatusIn: "Mostra l’estat ràpid de reproducció multimèdia a la barra de notificacions.",
    doNotDisturb: "No molesteu",
    doNotRemind: "No m’ho recordis",
    done: "Fet",
    doubleClickThePipToAdjust: "Fes doble clic al PiP per ajustar-ne la mida",
    doubleTapToSeek: "Doble toc per cercar",
    download: "Baixa",
    downloadHelp: "Ajuda per a la baixada",
    downloadOverWiFiOnly: "Baixa només amb Wi-Fi",
    downloadQuality: "Qualitat de baixada",
    downloadVideosToSdCard: "Baixa vídeos a la targeta SD",
    dynamicRangeSdrHdr: "Rang dinàmic (SDR / HDR)",
    editPlayer: "Edita el reproductor",
    editShortcuts: "Edita les dreceres",
    eligibilityChecklist: "Llista de comprovació d’elegibilitat",
    enableAppLockPinFirst: "Activa primer el PIN de bloqueig de l’aplicació",
    enableBedtimeSchedule: "Activa l’horari d’anar a dormir",
    enableBreakReminder: "Activa el recordatori de pausa",
    enableClickableSubtitlesForFeedback: "Activa els subtítols clicables per a comentaris",
    enableDailyLimit: "Activa el límit diari",
    enableDanmu: "Activa els danmu",
    enableEnhancedSecurity: "Activa la seguretat millorada",
    enableGyroscopeRotation: "Activa la rotació amb giroscopi",
    enableHttpsPlayback: "Activa la reproducció HTTPS",
    enableKeywordFilter: "Activa el filtre de paraules clau",
    enableLiveDanmakuByDefault: "Activa els danmaku en directe per defecte",
    enableToMoveSubtitles: "Activa per moure els subtítols",
    enableWebPush: "Activa les notificacions web push",
    enabled: "Activat",
    endOfEpisode: "Fi de l’episodi",
    endOfEps: "Fi dels episodis",
    endTime: "Hora de finalització",
    endTimeHhMm: "Hora de finalització (HH:MM)",
    enhancedStageWidthClarity: "Amplada i claredat d’escenari millorades",
    enterAppLockPin: "Introdueix el PIN de bloqueig de l’aplicació",
    enterParentalAppLockPin: "Introdueix el PIN parental / de bloqueig de l’aplicació",
    enterYourAppLockPin: "Introdueix el teu PIN de bloqueig de l’aplicació...",
    episodes: "Episodis",
    equalizerPreset: "Predefinició de l’equalitzador",
    error: "Error",
    everyone: "Tothom",
    exportJson: "Exporta JSON",
    exportOpml: "Exporta OPML",
    externalAutoPip: "PiP automàtic extern",
    eyeProtectionMode: "Mode de protecció dels ulls",
    failedProcessingAvatarImage: "No s’ha pogut processar la imatge de l’avatar.",
    failedSubmittingFeedback: "No s’han pogut enviar els comentaris.",
    failedToGenerateKurowrappedCard: "No s’ha pogut generar la targeta KuroWrapped.",
    failedToVerifyPin: "No s’ha pogut verificar el PIN.",
    fast: "Ràpid",
    favoriteCreators: "CREADORS PREFERITS",
    feedbackCategory: "Categoria de comentaris",
    feedbackSavedAdminsCanReviewIt: "Comentaris desats! Els administradors els poden revisar al panell d’administració.",
    female: "Femení",
    fill: "Omple",
    filterHoldSuspiciousMessages: "Filtra i retén els missatges sospitosos",
    filterBlockedUsers: "Filtra els usuaris bloquejats",
    filterBlockedUsers_2: "Filtra els usuaris bloquejats...",
    filterOpenSourceLicenses: "Filtra les llicències de codi obert",
    filterPackages: "Filtra els paquets...",
    findAnswersToYourQuestionsAbout: "Troba respostes a les teves preguntes sobre la baixada de vídeos",
    fineTuneSpeed01x80x: "Ajust fi de la velocitat (0,1x–8,0x)",
    fit: "Ajusta",
    focusedMidRangeDialogueClarity: "Claredat de diàleg de gamma mitjana enfocada",
    followed: "Seguit",
    followedUsers: "Usuaris seguits",
    followingNotifications: "Notificacions de seguiment",
    fontSize: "Mida de la lletra",
    forColorBlindness: "Per a daltonisme",
    forConsistentSecurityPrivateVaultShares: "Per a una seguretat coherent, la caixa forta privada comparteix el PIN de bloqueig de l’aplicació: no hi ha un PIN separat. Activa el PIN de bloqueig de l’aplicació a Configuració del compte i seguretat abans d’obrir la caixa forta.",
    frameRateFps: "Freqüència de fotogrames (FPS)",
    free: "gratuït",
    full: "Complet",
    fullShareTimestampQrEmbed: "Compartició completa, codi QR de marca de temps i incrustació",
    gender: "Gènere",
    generateDigestNow: "Genera el resum ara",
    gotIt: "Entesos",
    grayscale: "Escala de grisos",
    greenRedFilter: "Filtre verd/vermell",
    half: "Meitat",
    helpCenterFaq: "Centre d’ajuda (PMF)",
    hideGuide: "Amaga la guia \"?\"",
    hideFineTune01x80x: "Amaga l’ajust fi (0,1x–8,0x)",
    hidePlayerControls: "Amaga els controls del reproductor",
    high: "Alta",
    historyAutoDelete: "Supressió automàtica de l’historial",
    homepageAutoPlay: "Reproducció automàtica a la pàgina d’inici",
    horizontal: "Horitzontal",
    ignore: "Ignora",
    imageWatermarkSettings: "Configuració de la marca d’aigua de la imatge",
    importOpml: "Importa OPML",
    inReview: "En revisió",
    inAppMini: "Mini dins l’aplicació",
    inAppNotificationBanner: "Bàner de notificacions dins l’aplicació",
    inAppTopBannerReminders: "Recordatoris del bàner superior dins l’aplicació",
    inPlayerShortcutCheatSheet: "Full de dreceres al reproductor",
    incognitoActive: "Incògnit actiu",
    incognitoBrowsingMode: "Mode de navegació d’incògnit",
    incorrectAppLockPin: "PIN de bloqueig de l’aplicació incorrecte.",
    incorrectPinOrDoesNotMatch: "PIN incorrecte o no coincideix amb el bloqueig de l’aplicació.",
    incorrectPin: "PIN incorrecte.",
    informationCenter: "Centre d’informació",
    installKurotubeApp: "Instal·la l’aplicació de KuroTube",
    interactionNotification: "Notificació d’interacció",
    interactionNotifications: "Notificacions d’interacció",
    internalAutoPip: "PiP automàtic intern",
    invalidCode: "Codi no vàlid",
    invalidDate: "Data no vàlida",
    ipLocationDisplay: "Visualització de la ubicació IP",
    issueDescription: "Descripció del problema",
    keepEnabled: "Mantén activat",
    keepLikedVideosPrivate: "Mantén privats els vídeos que t’agraden",
    keepSavedPlaylistsPrivate: "Mantén privades les llistes de reproducció desades",
    keepSubscriptionsPrivate: "Mantén privades les subscripcions",
    keyboardShortcuts: "Dreceres de teclat",
    kidsProfileWeeklyReport: "Informe setmanal del perfil infantil",
    kurotubeRealStatsNoDemoData: "KuroTube • Estadístiques reals (sense dades de demostració)",
    kurotubeCertification: "Certificació de KuroTube",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "La certificació de KuroTube confirma creadors autèntics, canals originals i socis de confiança.",
    kurotubeLinkDetected: "S’ha detectat un enllaç de KuroTube",
    kurotubeLocked: "KuroTube bloquejat",
    kurotubeViewer: "Visor de KuroTube",
    language: "Idioma",
    large: "Gran",
    largeSubtitles: "Subtítols grans",
    last7Days: "Últims 7 dies",
    layoutDensity: "Densitat del disseny",
    legalHelpAppInfo: "Legal, ajuda i informació de l’aplicació",
    like: "M’agrada",
    likes: "M’agrada",
    listLoop: "Bucle de llista",
    liveChat: "Xat en directe",
    liveGiftStickerHighlights: "Regals en directe i adhesius destacats",
    liveSensorActive: "Sensor en directe actiu",
    liveWatchExpBonus: "Bonificació d’EXP per veure en directe",
    loadingYourSavedPreferences: "Carregant les teves preferències desades...",
    lock: "Bloqueja",
    lockNow: "Bloqueja ara",
    longPressToSpeedUp: "Mantén premut per accelerar",
    loopPlayback: "Reproducció en bucle",
    low: "Baixa",
    male: "Masculí",
    manageNotificationDeliveryForEachSubscribed: "Gestiona el lliurament de notificacions per a cada canal subscrit.",
    manageSubProfilesAccount: "Gestiona els subperfils i el compte",
    manualBedtimeModeTurnedOff: "Mode manual d’anar a dormir desactivat",
    markerColor: "Color del marcador:",
    masterSwitchForReceivingNotifications: "Interruptor principal per rebre notificacions",
    maxAvatarSizeIs5Mb: "La mida màxima de l’avatar és de 5 MB.",
    medium: "Mitjana",
    mentions: "Mencions",
    messageBlocklistKeywords: "Paraules clau de la llista de bloqueig de missatges",
    messageReceptionSettings: "Configuració de recepció de missatges",
    min: "min",
    minDay: "min/dia",
    minutes: "minuts",
    minutes_2: "Minuts",
    mirrorFlip: "Inversió de mirall",
    mobileDataUsageReminder: "Recordatori d’ús de dades mòbils",
    morePlaybackSettings: "Més configuració de reproducció",
    motionAnimations: "Moviment i animacions",
    motionActive: "Moviment actiu",
    mutedPlaybackInFeedsOverWi: "Reproducció silenciada als canals només amb Wi-Fi",
    never: "Mai",
    neverMind: "No importa",
    newBadges: "Insígnies noves",
    newFollowers: "Seguidors nous",
    newPasswordMin8Chars: "Contrasenya nova (mín. 8 caràcters)",
    newVersionAvailable: "Hi ha una versió nova disponible",
    nickname: "Àlies",
    nicknameMustBe224Characters: "L’àlies ha de tenir entre 2 i 24 caràcters.",
    nicknameSaved: "Àlies desat",
    no: "No",
    noAdditionalPlaylistsAvailable: "No hi ha llistes de reproducció addicionals disponibles.",
    noBlockedAccountsYet: "Encara no hi ha comptes bloquejats.",
    noKidsProfileConfiguredYetCreate: "Encara no hi ha cap perfil infantil configurat. Crea un subperfil infantil a la pàgina de perfil per supervisar informes setmanals específics per a infants.",
    noLoop: "Sense bucle",
    noMatchingSettingsFound: "No s’ha trobat cap configuració coincident.",
    noNotesOrBookmarksSavedYet: "Encara no hi ha notes ni adreces d’interès desades.",
    noPlaylistsInsidePrivateVaultYet: "Encara no hi ha llistes de reproducció dins la caixa forta privada.",
    noRealActivityYet: "Encara no hi ha activitat real",
    noValidWebvttSrtTimestampCues: "No s’han trobat indicacions de marca de temps WebVTT/SRT vàlides (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Encara no hi ha vídeos dins la caixa forta privada.",
    nonBinary: "No binari",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (menys dades, càrrega més ràpida)",
    notInterested: "No m’interessa",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes i adreces d’interès",
    notifications: "Notificacions",
    notifyMeAboutActivityFromThe: "Notifica’m l’activitat dels canals als quals estic subscrit",
    notifyMeAboutCommentsAndOther: "Notifica’m els comentaris i altra activitat al meu canal o als meus vídeos",
    notifyMeAboutRepliesLikesAnd: "Notifica’m les respostes, els m’agrada i altra activitat als meus comentaris, i l’activitat a les meves publicacions en altres canals",
    notifyMeOfNewProductUpdates: "Notifica’m les novetats i els anuncis de producte",
    notifyMeOfPromotionalContentAnd: "Notifica’m el contingut promocional i les ofertes, com ara avantatges només per a membres",
    notifyMeOfSuggestedPostsFor: "Notifica’m les publicacions suggerides per al meu canal",
    notifyMeOfVideosIMight: "Notifica’m els vídeos que em podrien agradar segons el que miro",
    notifyMeWhenIReceiveA: "Notifica’m quan rebi una insígnia nova",
    notifyMeWhenOthersMentionMy: "Notifica’m quan altres mencionin el meu canal",
    notifyMeWhenOthersShareRemix: "Notifica’m quan altres comparteixin, remesclin o responguin al meu contingut als seus canals",
    notifyMeWithRecommendedTrendsAnd: "Notifica’m les tendències recomanades i maneres de crear",
    nowPlaying: "Ara sona",
    off: "Desactivat",
    offerAQuickPromptToOpen: "Ofereix un avís ràpid per obrir els enllaços de vídeo de KuroTube detectats al porta-retalls.",
    offlineStorage: "Emmagatzematge fora de línia",
    onAndroidThisActionLaunchesOs: "A Android, aquesta acció obre directament la configuració de notificacions del sistema operatiu. En un navegador web, sol·licita el permís a sota o fes servir la configuració del lloc.",
    onVaultItemsAreHiddenFrom: "Activat: els elements de la caixa forta s’amaguen a Inici, Cerca, Historial, Llistes de reproducció, Índex de subtítols i Minireproductor.",
    onceEnabledYourCommentsAndReplies: "Un cop activat, els teus comentaris i respostes a la secció de comentaris mostraran la teva ubicació IP",
    oneClickAntiHarassment: "Antiassetjament amb un clic",
    ongoingSafeguarding: "Protecció continuada",
    onlyDownloadOverWiFiAnd: "Baixa només amb Wi-Fi i dades mòbils sense restriccions",
    opacity: "Opacitat",
    open: "Obre",
    openCreatorStudio: "Obre l’Estudi del creador",
    openKeyboardShortcuts: "Obre les dreceres de teclat",
    openKidsWeeklyReportWellbeing: "Obre l’informe setmanal infantil i el benestar",
    openPrivateVault: "Obre la caixa forta privada",
    openStudyModeBilingualAudioSubs: "Obre el mode d’estudi (àudio/subtítols bilingües)",
    openSourceLicenses: "Llicències de codi obert",
    opensAMiniWindowWhenNavigating: "Obre una minifinestra en navegar a altres pàgines dins l’aplicació per continuar la reproducció del vídeo",
    opmlImported: "OPML importat",
    optOutOfPublicLeaderboards: "Exclou-te de les classificacions públiques",
    originalBalancedAudioOutput: "Sortida d’àudio original equilibrada",
    other: "Altres",
    otherNotifications: "Altres notificacions",
    otherSettings: "Altres configuracions",
    otherSubscriptionScheduledReminders: "Altres recordatoris de subscripció/programats",
    othersReusingMyContent: "Altres que reutilitzen el meu contingut",
    parentalControlsKidsMode: "Controls parentals i mode infantil",
    parentalPinProtectionIsEnabledEnter: "La protecció amb PIN parental està activada. Introdueix el teu PIN per reduir o desactivar els límits de temps.",
    parentalPinRequirementDisabled: "Requisit de PIN parental desactivat.",
    passkeyAdded: "Clau d’accés afegida",
    passkeyUnavailable: "Clau d’accés no disponible.",
    passkeyVerificationCancelled: "Verificació amb clau d’accés cancel·lada.",
    passkeys: "Claus d’accés",
    passwordChanged: "Contrasenya canviada",
    pauseLocalWatchSearchHistoryWhile: "Pausa l’historial local de visualització i cerca mentre navegues",
    performanceEngineDataExportImport: "Motor de rendiment i exportació/importació de dades",
    pictureInPicture: "Imatge dins la imatge",
    pictureInPicture_2: "Imatge dins la imatge",
    pinProtectionKidsWeeklySummaryAnd: "Protecció amb PIN, resum setmanal infantil i aplicació de l’hora d’anar a dormir",
    pinToDisable: "PIN per desactivar",
    pinchToRotateOrZoom: "Pessiga per girar o ampliar",
    pipPlayback: "Reproducció PiP",
    pipSubtitlesAudio: "PiP, subtítols, àudio",
    playPauseVideo: "Reprodueix / Pausa el vídeo",
    playbackFeedback: "Comentaris de reproducció",
    playbackSettings: "Configuració de reproducció",
    playbackSpeed: "Velocitat de reproducció",
    playerDanmaku: "Reproductor i danmaku",
    playerRemappableKeyboardShortcuts: "Dreceres de teclat reassignables del reproductor",
    playlistAddedToPrivateVault: "Llista de reproducció afegida a la caixa forta privada.",
    playlistRemovedFromVault: "Llista de reproducció suprimida de la caixa forta.",
    playlists: "Llistes de reproducció",
    pleaseEnterADetailedMessageMin: "Introdueix un missatge detallat (mín. 8 caràcters).",
    pleaseEnterASubjectMin3: "Introdueix un assumpte (mín. 3 caràcters).",
    pleaseModifyNotificationSettingsForKurotube: "Modifica la configuració de notificacions de KuroTube a Configuració del dispositiu - Notificacions",
    pleaseSelectAJpegPngOr: "Selecciona una imatge JPEG, PNG o WebP.",
    postSuggestions: "Suggeriments de publicacions",
    postsWillBeTranslatedIntoYour: "Les publicacions es tradueixen a l’idioma que hagis seleccionat quan sigui possible.",
    preCacheAppUpdatesAndOffline: "Precarrega les actualitzacions de l’aplicació i els paquets de treball fora de línia només amb Wi-Fi sense mesurament.",
    predictiveFeedPrefetch: "Precàrrega predictiva del canal",
    preferAudioDescriptionTrack: "Prefereix la pista d’audiodescripció",
    preferSdhCaptionsDeafHardOf: "Prefereix els subtítols SDH (per a persones sordes o amb dificultats auditives)",
    pressAnytimeInTheVideoPlayer: "Prem \"?\" en qualsevol moment al reproductor de vídeo per obrir totes les dreceres. Fes clic a qualsevol fila de sota i prem una tecla nova per reassignar (els conflictes s’intercanvien automàticament).",
    pressKey: "Prem una tecla...",
    privacyVault: "Privacitat i caixa forta",
    privacyPolicy: "Política de privacitat",
    privateMessageNotifications: "Notificacions de missatges privats",
    privateVault: "Caixa forta privada",
    privateVaultIsTiedToYour: "La caixa forta privada està vinculada al teu compte i protegida pel PIN de bloqueig de l’aplicació.",
    privateVaultLocked: "Caixa forta privada bloquejada.",
    productUpdates: "Actualitzacions de producte",
    profileAvatar: "Avatar del perfil",
    profileLinkCopied: "Enllaç del perfil copiat",
    profilePhoto: "Foto de perfil",
    profileQrCode: "Codi QR del perfil",
    promotionalContentAndOfferings: "Contingut promocional i ofertes",
    promotions: "Promocions",
    promptRemotePlaybackDevice: "Demana el dispositiu de reproducció remota",
    protanopiaRedWeak: "Protanopia (debilitat per al vermell)",
    protectAndHideYourSelectedVideos: "Protegeix i amaga els vídeos i les llistes de reproducció seleccionats",
    qrCodeProfile: "Perfil de codi QR",
    queueFlaggedOrSpammyLiveChat: "Posa en cua els missatges de xat en directe marcats o brossa per a l’aprovació de l’amfitrió abans que apareguin a l’emissió",
    quickHideFromAllFeeds: "Amaga ràpid de tots els canals",
    quietHoursOn: "Hores tranquil·les: ACTIVADES",
    reactionManagement: "Gestió de reaccions",
    ready: "A punt",
    realTimeActivityPulse1sInterval: "Pols d’activitat en temps real (interval d’1 s)",
    realTimeDeviceScreenSensors: "Sensors de dispositiu i pantalla en temps real",
    receiveNotifications: "Rep notificacions",
    receiveNotificationsForNewFollowers: "Vols rebre notificacions de seguidors nous?",
    recommendPotentiallyInterestingContent: "Recomana contingut potencialment interessant",
    recommendationsForYou: "Recomanacions per a tu",
    recommendedDownloads: "Baixades recomanades",
    recommendedVideos: "Vídeos recomanats",
    recommendedWaysToCreate: "Maneres recomanades de crear",
    redGreenFilter: "Filtre vermell/verd",
    reduceDownloadQuality: "Redueix la qualitat de baixada",
    reduceSmartDownloadsQuality: "Redueix la qualitat de les baixades intel·ligents",
    reduceVideoQuality: "Redueix la qualitat del vídeo",
    refresh: "Actualitza",
    regenerateRecoveryCodes: "Regenera els codis de recuperació",
    remappablePlayerShortcuts: "Dreceres de reproductor reassignables",
    rememberDanmuToggleStatus: "Recorda l’estat del commutador de danmu",
    rememberPrefsForChannel: "Recorda les preferències del canal",
    remindMeToTakeABreak: "Recorda’m que faci una pausa",
    remindMeWhenItSTime: "Recorda’m quan sigui hora d’anar a dormir",
    reminders: "Recordatoris",
    remindersBedtimeMode: "Recordatoris i mode d’anar a dormir",
    remove: "Suprimeix",
    replies: "Respostes i @",
    report: "Denuncia",
    reportCommunityAudioTrack: "Denuncia la pista d’àudio comunitària",
    reportCommunitySubtitleTrack: "Denuncia la pista de subtítols comunitària",
    reportThisCommunitySubtitle: "Denuncia aquest subtítol comunitari",
    reportThisCommunityTrack: "Denuncia aquesta pista comunitària",
    requestBrowserNotificationPermission: "Sol·licita el permís de notificacions del navegador",
    requireAppPinForTimeContent: "Demana el PIN de l’aplicació per a anul·lacions de temps/contingut",
    reset: "Restableix",
    resolution: "Resolució",
    restoreDefaultKeywords: "Restaura les paraules clau per defecte",
    revoke: "Revoca",
    revokeOthers: "Revoca els altres",
    rightBottomOfImage: "Part inferior dreta de la imatge",
    role: "Rol",
    sample: "Mostra",
    save: "Desa",
    saveQr: "Desa el QR",
    saved: "Desat",
    saving: "Desant...",
    schedule: "Programa",
    scheduledDigest: "Resum programat",
    screen: "Pantalla",
    screenshotAttached: "Captura de pantalla adjunta",
    screenshotMustBe5MbOr: "La captura ha de ser de 5 MB o menys.",
    screenshotQuickSharing: "Compartició ràpida de captures",
    scrollSpeed: "Velocitat de desplaçament",
    sdCard: "Targeta SD",
    sdCardStorageUsed: "Emmagatzematge de la targeta SD utilitzat",
    sdhTracksShouldIncludeSoundEffect: "Les pistes SDH han d’incloure etiquetes d’efectes de so [com aquesta] o noms de parlants (NOM:).",
    searchContentUpdateReminder: "Recordatori d’actualització de contingut de cerca",
    searchSettings: "Cerca la configuració",
    searchSettings_2: "Cerca la configuració...",
    seconds: "segons",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Les alertes de seguretat t’avisen d’inicis de sessió no reconeguts, canvis de contrasenya i canvis de 2FA fins i tot quan el mode No molesteu està actiu. N’estàs segur?",
    securityCenter: "Centre de seguretat",
    seeOriginal: "Mostra l’original",
    seekDuration: "Durada de la cerca",
    selectFilter: "Selecciona un filtre",
    selectQualityForEveryVideo: "Selecciona la qualitat per a cada vídeo",
    selfServiceTools: "Eines d’autoservei",
    sendDanmu: "Envia un danmu",
    sending: "Enviant...",
    sensorsWatch: "Sensors i rellotge",
    sent: "Enviat",
    series: "Sèries",
    seriesUpdateReminders: "Recordatoris d’actualitzacions de sèries",
    serviceNotifications: "Notificacions de servei",
    session: "Sessió",
    set: "Estableix",
    setAppLockPinInSettings: "Estableix el PIN de bloqueig de l’aplicació a Configuració",
    setHowLongYouCanScroll: "Estableix quant de temps pots desplaçar-te pel canal de vídeos KuroShorts cada dia",
    setPin: "Estableix el PIN",
    setUpTotp2fa: "Configura el 2FA TOTP",
    settings: "Configuració",
    settingsCategories: "Categories de configuració",
    settingsCategoryNotFound: "Categoria de configuració no trobada",
    sfxMasterVolume: "Volum principal dels efectes de so",
    share: "Comparteix",
    shortBookmarkDescriptionOptional: "Descripció curta de l’adreça d’interès (opcional)...",
    shortSummaryOfYourFeedback: "Resum curt dels teus comentaris",
    shortTermProtection: "Protecció a curt termini",
    shortsFeedLimit: "Límit del canal de KuroShorts",
    showAQuickShareBarAfter: "Mostra una barra ràpida de compartir després de capturar un fotograma de vídeo al reproductor.",
    showHighlightedChatNoticesWhenViewers: "Mostra avisos de xat destacats quan els espectadors arribin a fites de regals de KuroCoin o adhesius animats.",
    showSignLanguagePipOverlayWhen: "Mostra la superposició PiP de llengua de signes quan estigui disponible",
    signIn: "Inicia la sessió",
    signInRequired: "Cal iniciar la sessió",
    signInToAccount: "Inicia la sessió al compte",
    signInToCustomizePerChannel: "Inicia la sessió per personalitzar les alertes de notificació per canal.",
    signInToImportSubscriptionsOr: "Inicia la sessió per importar subscripcions o llistes de reproducció.",
    signInToManage2faPasskeys: "Inicia la sessió per gestionar el 2FA, les claus d’accés i les sessions actives de dispositius.",
    signInToManageLinkedIdentities: "Inicia la sessió per gestionar identitats vinculades i subperfils.",
    signInToOpenPrivateVault: "Inicia la sessió per obrir la caixa forta privada.",
    signLanguage: "Llengua de signes",
    signOut: "Tanca la sessió",
    signOutAccount: "Tanca la sessió del compte",
    signedInKurotubeAccountInGood: "Compte de KuroTube amb la sessió iniciada en bon estat",
    singleEpisode: "Episodi únic",
    singleColumnVideoAutoplay: "Reproducció automàtica de vídeos d’una sola columna",
    singleTapDanmuToLikeOr: "Un sol toc al danmu per donar m’agrada o denunciar",
    sleepReminder: "Recordatori de dormir",
    sleepTimer: "Temporitzador de son",
    sleepTimerEndedPlaybackPaused: "Temporitzador de son finalitzat: reproducció en pausa.",
    slow: "Lent",
    small: "Petit",
    smartDigestQuietHoursWebPush: "Resum intel·ligent, hores tranquil·les i notificacions web push",
    snooze10m: "Posposa 10 min",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Algunes funcions poden no mostrar-se a la pantalla a causa de les diferents propietats del vídeo",
    source: "Font",
    speed: "Velocitat",
    spoilerGuard: "Guàrdia contra espòilers",
    startPlaybackWhenEnteringVideoDetails: "Inicia la reproducció en entrar als detalls del vídeo",
    startTime: "Hora d’inici",
    startTimeHhMm: "Hora d’inici (HH:MM)",
    stretch: "Estira",
    subject: "Assumpte",
    submit: "Envia",
    submitEncounteredPlaybackIssuesWeLl: "Envia els problemes de reproducció que hagis trobat, els arreglarem el més aviat possible miau~",
    subscriptionReservationNotifications: "Notificacions de subscripció/reserva",
    subscriptions: "Subscripcions",
    subscriptionsExportedAsOpml: "Subscripcions exportades com a OPML",
    subtitleAiDubbing: "Subtítols i doblatge amb IA",
    subtitleFeedbackMode: "Mode de comentaris de subtítols",
    subtitleRepositioning: "Reposicionament de subtítols",
    subtitleSettings: "Configuració de subtítols",
    subtitles: "Subtítols",
    subtitlesSdhAccessibilityTracks: "Subtítols, SDH i pistes d’accessibilitat",
    suggestVideosIMightLikeTo: "Suggereix vídeos que em podrien agradar veure a la TV.",
    supporterRanksLevelBadges: "Rangs de seguidors i insígnies de nivell",
    surfaceColor: "Color de superfície",
    switchBetweenHalfFullScreenPlayer: "Canvia entre el reproductor de mitja pantalla i pantalla completa amb el giroscopi",
    switchProfileVerifyIdentityOrManage: "Canvia de perfil, verifica la identitat o gestiona l’estat del compte",
    takoMascotAnimations: "Animacions de la mascota Tako",
    tapDanmuToLikeCopyEtc: "Toca el danmu per donar m’agrada, copiar, etc.",
    tapHereToManageNotificationSettings: "Toca aquí per gestionar la configuració de notificacions per a cada canal subscrit",
    tappingHomeButtonWhileWatchingContinues: "En tocar el botó Inici mentre mires, la reproducció continua en un reproductor en miniatura per sobre d’altres aplicacions",
    termsOfService: "Condicions del servei",
    textSizeScaling: "Escala de la mida del text",
    thatNicknameIsAlreadyTaken: "Aquest àlies ja està en ús.",
    themeStudioAa451: "Estudi de temes (guàrdia de contrast AA 4,5:1)",
    timer: "Temporitzador",
    today: "Avui",
    todaySScreenWatchTime24: "Temps de pantalla i visualització d’avui (24 hores)",
    toggleCaptions: "Activa/desactiva els subtítols",
    toggleDanmaku: "Activa/desactiva els danmaku",
    toggleDanmu: "Activa/desactiva els danmu",
    toggleFullscreen: "Activa/desactiva la pantalla completa",
    toggleMute: "Activa/desactiva el silenci",
    toggleTheaterMode: "Activa/desactiva el mode teatre",
    top: "Superior",
    topSafeZones: "Zones segures superiors",
    topZones: "ZONES PRINCIPALS",
    totalWatchTimeReal: "TEMPS TOTAL DE VISUALITZACIÓ (REAL)",
    totpCodeToDisable: "Codi TOTP per desactivar",
    totpDisabled: "TOTP desactivat.",
    totpEnabled: "TOTP activat!",
    touchTargetSize: "Mida de l’objectiu tàctil",
    translationSubtitles: "Traducció i subtítols",
    triggersKuroMascotBreakSuggestionsDuring: "Activa suggeriments de pausa de la mascota Kuro durant la visualització contínua",
    tritanopiaBlueWeak: "Tritanopia (debilitat per al blau)",
    turnOff: "Desactiva",
    turnOffAccountSecurityNotification: "Vols desactivar la notificació de seguretat del compte?",
    turnOffBedtimeModeNow: "Desactiva ara el mode d’anar a dormir",
    twoFingerDoubleTapToToggle: "Doble toc amb dos dits per activar/desactivar els danmu",
    uiSoundEffectsKawaiiSfx: "Efectes de so de la interfície (efectes kawaii)",
    uidCopied: "UID copiat",
    ultraHd: "Ultra HD",
    unblock: "Desbloqueja",
    unblockAll: "Desbloqueja-ho tot",
    unfollowedUserMessageAlerts: "Alertes de missatges d’usuaris no seguits",
    unlockWithPasskey: "Desbloqueja amb una clau d’accés",
    unset: "Sense establir",
    untitledPlaylist: "Llista de reproducció sense títol",
    updatePassword: "Actualitza la contrasenya",
    updateReadyReloadToApply: "Actualització a punt: actualitza per aplicar-la!",
    updateRemindersForFollowedCreators: "Recordatoris d’actualitzacions de creadors seguits",
    updates: "Actualitzacions",
    uploadAJpegPngOrWebp: "Puja una foto JPEG, PNG o WebP (màx. 5 MB). Pots retallar-la abans de desar-la.",
    uploadOverWiFiOnly: "Puja només amb Wi-Fi",
    uploadServiceNotification: "Notificació del servei de pujada",
    useJpegPngOrWebpScreenshot: "Fes servir una captura JPEG, PNG o WebP.",
    useSdCard: "Fes servir la targeta SD",
    used: "utilitzat",
    usedForAgeRestrictedContentVerification: "S’utilitza per a la verificació de contingut amb restricció d’edat.",
    valueAddedServiceNotifications: "Notificacions de serveis de valor afegit",
    vaultQuickHideEnabled: "Amagat ràpid de la caixa forta activat",
    vaultWillAutomaticallyRelockWhenYou: "La caixa forta es tornarà a bloquejar automàticament quan surtis d’aquesta pàgina o canviïs d’aplicació.",
    verificationUnderReview: "Verificació en revisió",
    verified: "Verificat",
    verifiedCreatorAccount: "Compte de creador verificat",
    verify: "Verifica",
    verifyParentalAppLockPin: "Verifica el PIN parental / de bloqueig de l’aplicació",
    verifying: "Verificant...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Vídeo afegit a la caixa forta privada.",
    videoNotes: "Notes del vídeo",
    videoQualityOnMobileNetworks: "Qualitat de vídeo a les xarxes mòbils",
    videoQualityOnWiFi: "Qualitat de vídeo amb Wi-Fi",
    videoRemovedFromVault: "Vídeo suprimit de la caixa forta.",
    videoShareCode: "Codi per compartir el vídeo",
    videoSourceDisplaySupportCheck: "Comprovació de la font de vídeo i del suport de pantalla",
    videos: "vídeos",
    videos_2: "Vídeos",
    volumeNormalization: "Normalització del volum",
    warmLowFrequencyPunch: "Cop càlid de baixa freqüència",
    watch: "Mira",
    watchLater: "Mira-ho més tard",
    watchOnTv: "Mira-ho a la TV",
    watchOnTvAlerts: "Alertes de Mira-ho a la TV",
    watchTimeStatistics: "Estadístiques del temps de visualització",
    watched: "Vist",
    watchedThisWeek: "Vist aquesta setmana",
    watchedToday: "Vist avui",
    watermarkLivePreview: "Vista prèvia en directe de la marca d’aigua",
    week: "Setmana",
    weeklyTotal: "Total setmanal",
    whenAutoplayIsEnabledASuggested: "Quan la reproducció automàtica està activada, un vídeo suggerit es reproduirà automàticament després.",
    whenEnabledNoPushNotificationsWill: "Quan estigui activat, no es rebran notificacions push durant les hores de No molesteu",
    whenEnabledSuspectedHarassmentAndInappropriate: "Quan estigui activat, l’assetjament sospitós i les converses inadequades es bloquejaran automàticament",
    whenEnabledWatermarksWillBeAdded: "Quan estigui activat, s’afegiran marques d’aigua a les imatges publicades a dinàmiques i comentaris",
    whenEnabledYouWillReceivePush: "Quan estigui activat, rebràs notificacions push mentre fas servir l’aplicació",
    whetherToReceiveNotificationsForLikes: "Si vols rebre notificacions de m’agrada i accions similars",
    whoCanPostComments: "Qui pot publicar comentaris",
    whoCanPostDanmu: "Qui pot publicar danmu",
    whoCanSendPrivateMessages: "Qui pot enviar missatges privats",
    wiFiOnly: "Només Wi-Fi",
    writeAShortBioOrAnime: "Escriu una biografia curta o una cita d’anime...",
    yes: "Sí",
    youAppearOfflineChangesAreSaved: "Sembles fora de línia. Els canvis es desen localment i queden en cua per sincronitzar-se quan et tornis a connectar.",
    youAreOnTheLatestVersion: "Tens l’última versió (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Encara no t’has subscrit a cap canal.",
    youWillReceiveNotificationsForComments: "Rebràs notificacions de comentaris, danmu (comentaris en pantalla), etc. d’aquestes persones",
    yourChannel: "El teu canal",
    yourScheduledDailyDigestIsReady: "El teu resum diari programat ja està a punt a Notificacions.",
    zoom: "Zoom",
    zoomToFillScreen: "Amplia per omplir la pantalla",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Acció confirmada!",
    audioEchoWarning: "Avís d’eco d’àudio",
    closeContributionModal: "Tanca el modal de contribució",
    closeFeedDialog: "Tanca el diàleg del canal",
    closeModal: "Tanca el modal",
    closeOpmlImportModal: "Tanca el modal d’importació OPML",
    closeShareDialog: "Tanca el diàleg de compartir",
    confirmKurotubeAction: "Confirma l’acció de KuroTube",
    deleteDocument: "Suprimeix el document",
    deleteEmail: "Suprimeix el correu",
    deleteVocabulary: "Suprimeix el vocabulari",
    deviceStorageQuotaIsFullDelete: "La quota d’emmagatzematge del dispositiu és plena. Suprimeix vídeos locals o baixades antigues i torna-ho a provar.",
    dialog: "Diàleg",
    documentDeleted: "Document suprimit",
    emailDeleted: "Correu suprimit",
    externalLinkWarning: "Avís d’enllaç extern",
    failedToRemoveVideo: "No s’ha pogut suprimir el vídeo.",
    highlightVoteRemoved: "Vot destacat suprimit.",
    noteDeleted: "Nota suprimida",
    openDemoModal: "Obre el modal de demostració",
    overlaysModalDrawerToastSystem: "Sistema de superposicions, modal, calaix i avisos:",
    passkeyRegistrationWasCancelledOrFailed: "El registre de la clau d’accés s’ha cancel·lat o ha fallat.",
    removeFromPlaylist: "Suprimeix de la llista de reproducció",
    removedFromSaved: "Suprimit dels desats",
    signInToCancelATime: "Inicia la sessió per cancel·lar una càpsula del temps.",
    signInToDeleteClips: "Inicia la sessió per suprimir clips.",
    signInToDeleteComments: "Inicia la sessió per suprimir comentaris.",
    signInToRemoveYourVote: "Inicia la sessió per suprimir el teu vot.",
    takoAlwaysMakesSureDialogsLook: "En Tako sempre s’assegura que els diàlegs es vegin nets als mòbils i les tauletes!",
    takoNoticedAnUnexpectedIssueLoading: "En Tako ha detectat un problema inesperat en carregar aquesta vista. Fes servir les accions de sota per recuperar-te.",
    thisIsAKurotubeModalDialog: "Aquest és un diàleg modal de KuroTube amb animació de molla suau a 60 FPS, bloqueig de desplaçament i disseny de botons coherent.",
    videoRemovedFromPlaylist: "Vídeo suprimit de la llista de reproducció.",
    vocabularyDeleted: "Vocabulari suprimit.",
    warningQualityLoweredDueToNetwork: "Avís: qualitat reduïda a causa de la xarxa!",
    youDoNotHavePermissionTo: "No tens permís per cancel·lar aquesta càpsula del temps.",
    youDoNotHavePermissionTo_2: "No tens permís per suprimir aquest comentari.",
  },
  notifications: {
    simulate: "+ Simula",
    allNotificationsCleared: "Totes les notificacions esborrades",
    allNotificationsMarkedAsRead: "Totes les notificacions marcades com a llegides",
    allWatchActivityAndCreatorUpdates: "Tota l’activitat de visualització i les actualitzacions de creadors apareixeran aquí.",
    browserNotificationPermissionIsDeniedEnable: "El permís de notificacions del navegador està denegat. Activa’l a la configuració del lloc del navegador.",
    building: "Creant...",
    bundleIntoDigest: "Agrupa al resum",
    clearAll: "Esborra-ho tot",
    clearNotifications: "Esborra les notificacions",
    clearSearch: "Esborra la cerca",
    digestIsCurrentlyPausedOrSnoozed: "El resum està en pausa o posposat actualment.",
    digestSnoozedFor2Hours: "Resum posposat durant 2 hores.",
    hideThisNotification: "Amaga aquesta notificació",
    items: "elements",
    justNow: "Ara mateix",
    loadingMoreNotifications: "Carregant més notificacions...",
    localNotificationPermissionIsAvailableBut: "El permís de notificacions locals està disponible, però el push en segon pla VAPID / FCM no està configurat en aquest temps d’execució local: el push remot en segon pla quan està tancat requereix desplegament del servidor.",
    markAllAsRead: "Marca-ho tot com a llegit",
    markAsUnread: "Marca com a no llegit",
    moveToDigest: "Mou al resum",
    muteChannel: "Silencia el canal",
    newText: "nou",
    newEpisodes: "episodis nous",
    newNotificationReceived: "S’ha rebut una notificació nova!",
    newVideos: "vídeos nous",
    noMatchingResults: "Cap resultat coincident",
    noUnreadNotifications: "No hi ha notificacions no llegides",
    notificationHidden: "Notificació amagada",
    notificationOptions: "Opcions de notificació",
    notificationRemoved: "Notificació suprimida",
    notificationSettings: "Configuració de notificacions",
    notificationsCleared: "Notificacions esborrades",
    openFull: "Obre-ho tot →",
    optionsMenu: "Menú d’opcions",
    priority: "Prioritat",
    priority_2: "Prioritat: ",
    quietHoursActive: "Hores tranquil·les actives",
    quietHoursFormatMustBeHh: "El format de les hores tranquil·les ha de ser HH:mm (00:00 - 23:59).",
    readAll: "Llegeix-ho tot",
    removeChannelPriority: "Suprimeix la prioritat del canal",
    removePriority: "Suprimeix la prioritat",
    searchNotifications: "Cerca notificacions",
    searchNotifications_2: "Cerca notificacions...",
    signInToSaveChannelRules: "Inicia la sessió per desar les regles del canal.",
    signInToYourAccountTo: "Inicia la sessió al teu compte per desar les preferències de notificació.",
    simulateIncomingNotification: "Simula una notificació entrant",
    smartDigest: "Resum intel·ligent",
    snooze2h: "Posposa 2 h",
    tapToCollapse: "Toca per reduir",
    thisBrowserAndroidWebviewDoesNot: "Aquest navegador / WebView d’Android no admet l’API de notificacions web. Les alertes seguiran arribant a les notificacions dins l’aplicació.",
    unread: "No llegit",
    viewAllNotifications: "Mostra totes les notificacions",
    watchNow: "Mira-ho ara",
    webPushIsReadyToReceive: "El Web Push està a punt per rebre notificacions quan estigui permès.",
  },
  states: {
    aBExperimentNotFound: "No s’ha trobat l’experiment A/B.",
    aBVariantNotFound: "No s’ha trobat la variant A/B.",
    clipNotFoundOrHiddenBy: "Clip no trobat o amagat per moderació.",
    commentOrPhotoCannotBeEmpty: "El comentari o la foto no poden estar buits.",
    componentFailedToLoad: "No s’ha pogut carregar el component",
    danmakuTextCannotBeEmpty: "El text del danmaku no pot estar buit.",
    deviceIsStillOfflineCheckWi: "El dispositiu encara és fora de línia. Comprova el Wi-Fi o el mode avió.",
    duetRecordingFileIsEmptyOr: "El fitxer de gravació del duet és buit o encara no s’ha gravat.",
    emptyFile0BytesPleaseChoose: "Fitxer buit (0 bytes). Tria un fitxer de vídeo vàlid.",
    failedToChangeRole: "No s’ha pogut canviar el rol",
    failedToCopyJson: "No s’ha pogut copiar el JSON",
    failedToDownloadFeed: "No s’ha pogut baixar el canal.",
    failedToExportData: "No s’han pogut exportar les dades: ",
    failedToJoinVoiceChat: "No s’ha pogut unir al xat de veu.",
    failedToLoadBundledDemoVideo: "No s’ha pogut carregar el recurs de vídeo de demostració inclòs",
    failedToLoadImageForCompression: "No s’ha pogut carregar la imatge per comprimir-la",
    failedToLoadVideoSegment: "No s’ha pogut carregar el segment de vídeo!",
    failedToLoadXmlFeed: "No s’ha pogut carregar el canal XML.",
    failedToOpenMicrophone: "No s’ha pogut obrir el micròfon.",
    failedToPublishReactionDuet: "No s’ha pogut publicar el duet de reacció.",
    failedToReadOpmlFile: "No s’ha pogut llegir el fitxer OPML.",
    failedToRecordCardReview: "No s’ha pogut enregistrar la revisió de la targeta.",
    failedToRunOpmlImport: "No s’ha pogut executar la importació OPML.",
    failedToSubmitContribution: "No s’ha pogut enviar la contribució.",
    failedToSubmitHighlightVote: "No s’ha pogut enviar el vot destacat.",
    failedToSubmitReportPleaseSign: "No s’ha pogut enviar l’informe. Inicia primer la sessió.",
    failedToSubmitSuggestion: "No s’ha pogut enviar el suggeriment.",
    failedToUpdatePlaylist: "No s’ha pogut actualitzar la llista de reproducció",
    failedToVote: "No s’ha pogut votar.",
    inboxEmpty: "Safata d’entrada buida",
    inputWithError: "Entrada amb error",
    interactiveEventNotFoundForThis: "No s’ha trobat cap esdeveniment interactiu per a aquest vídeo.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube està dissenyat amb rendiment a 60 FPS, aïllament ErrorBoundary, suport multilingüe i dissenys adaptatius per a telèfons, tauletes, escriptoris i pantalles ultrapanoràmiques.",
    loadingOembed: "Carregant oEmbed...",
    loadingPlaylists: "Carregant llistes de reproducció...",
    loadingTopicPosts: "Carregant publicacions del tema...",
    loadingXmlFeed: "Carregant el canal XML...",
    loadingYourStudyDeck: "Carregant el teu lot d’estudi...",
    loading: "Carregant...",
    noCommunityMarkerSuggestionsForThis: "Encara no hi ha suggeriments de marcadors comunitaris per a aquest vídeo.",
    noMomentClipsForThisEpisode: "Encara no hi ha clips de moments per a aquest episodi",
    noNotesOrBookmarksYet: "Encara no hi ha notes ni adreces d’interès",
    noPasskeysRegisteredOnThisAccount: "Encara no hi ha claus d’accés registrades en aquest compte.",
    noPublicItemsAvailableForThis: "Encara no hi ha elements públics disponibles per a aquest canal.",
    noSavedPlaylistsYetCreateYour: "Encara no hi ha llistes de reproducció desades. Crea la teva primera llista a sota.",
    noSavedVocabularyYet: "Encara no hi ha vocabulari desat",
    noVideosFromFollowedChannelsYet: "Encara no hi ha vídeos de canals seguits",
    noVideosInDatabaseYet: "Encara no hi ha vídeos a la base de dades",
    noteContentOrBookmarkLabelCannot: "El contingut de la nota o l’etiqueta de l’adreça d’interès no poden estar buits.",
    offlineModeNoInternetConnectionShowing: "Mode fora de línia: sense connexió a internet. Mostrant dades locals desades.",
    originalSourceVideoNotFound: "No s’ha trobat el vídeo font original.",
    playlistNameCannotBeEmpty: "El nom de la llista de reproducció no pot estar buit.",
    playlistNotFound: "Llista de reproducció no trobada.",
    schemaValidationFailed: "Ha fallat la validació de l’esquema",
    sourceVideoNotFound: "No s’ha trobat el vídeo font.",
    studyCardNotFound: "No s’ha trobat la targeta d’estudi.",
    suggestionNotFound: "No s’ha trobat el suggeriment.",
    thisPlaylistHasNoVideosYet: "Aquesta llista de reproducció encara no té vídeos.",
    timeCapsuleCommentCannotBeEmpty: "El comentari de la càpsula del temps no pot estar buit.",
    timeCapsuleNotFound: "No s’ha trobat la càpsula del temps.",
    uploadingContribution: "Pujant la contribució...",
    useVideoOptionsToDownloadOffline: "Fes servir les opcions del vídeo per baixar-lo fora de línia.",
    userSessionNotFound: "No s’ha trobat la sessió d’usuari.",
    vocabularyEntryNotFound: "No s’ha trobat l’entrada de vocabulari.",
    wordOrPhraseCannotBeEmpty: "La paraula o frase no pot estar buida.",
  },
  player: {
    follow: "+ Segueix",
    msg_1DayAgo: "fa 1 dia",
    about: "Quant a",
    active: "actiu",
    adaptsToVideoSourceResolutionScreen: "S’adapta a la resolució de la font del vídeo i a la pantalla",
    advanceLyrics025Seconds: "Avança la lletra 0,25 segons",
    audioDubbingTrack: "Pista de doblatge d’àudio",
    audioModeActive: "Mode d’àudio actiu",
    audioTrackChanged: "Pista d’àudio canviada.",
    authenticationRequired: "Cal autenticació.",
    backToHome: "Torna a l’inici",
    backToMenu: "Torna al menú",
    backgroundPlay: "Reproducció en segon pla",
    backgroundPlayDisabled: "Reproducció en segon pla desactivada",
    backgroundPlayEnabled: "Reproducció en segon pla activada",
    beTheFirstToComment: "Sigues la primera persona a comentar!",
    beTheFirstToSuggest: "Sigues la primera persona a suggerir",
    bedtimeModeActiveAutoplayPaused: "Mode d’anar a dormir actiu: reproducció automàtica en pausa.",
    best560SecondHighlightMomentsStraight: "Els millors moments destacats de 5 a 60 segons directament des del reproductor natiu",
    bookmarkSaved: "Adreça d’interès desada!",
    brightness: "Brillantor",
    browserWirelessDisplayPickerAvailable: "Selector de pantalla sense fil del navegador disponible.",
    bufferingVideo: "Emmagatzemant el vídeo en memòria intermèdia",
    by: "de",
    canvasStreamIsNotSupportedOn: "La transmissió de llenç no és compatible amb aquest dispositiu.",
    captionFileIsInvalidAndCould: "El fitxer de subtítols no és vàlid i no s’ha pogut analitzar completament.",
    cardTitleEGCharacterName: "Títol de la targeta (p. ex., nom del personatge, títol de l’OST...)",
    castTargetPromptCompleted: "Avís de destinació d’emissió completat.",
    cellularNetworkDetectedChoosePlaybackQuality: "S’ha detectat una xarxa mòbil: tria la qualitat de reproducció.",
    character: "Personatge",
    checkingAudioDubbingTracks: "Comprovant les pistes de doblatge d’àudio...",
    clearScreen: "Neteja la pantalla",
    clearSearch: "Esborra la cerca",
    clearXRaySearch: "Esborra la cerca X-Ray",
    clipContainsSpoilers: "El clip conté espòilers",
    clipDeleted: "Clip suprimit.",
    clipLinkCopiedToClipboard: "Enllaç del clip copiat al porta-retalls!",
    clip: "Clip:",
    clippedBy: "Retallat per",
    closeCard: "Tanca la targeta",
    closeComments: "Tanca els comentaris",
    closeDescription: "Tanca la descripció",
    closeDetails: "Tanca els detalls",
    closeEndScreen: "Tanca la pantalla final",
    closeFeedback: "Tanca els comentaris",
    closeLyricsPanel: "Tanca el panell de lletra",
    closeMenu: "Tanca el menú",
    closeMiniplayer: "Tanca el minireproductor",
    closeSignLanguageWindow: "Tanca la finestra de llengua de signes",
    closeXRay: "Tanca X-Ray",
    commentDeleted: "Comentari suprimit",
    commentPosted: "Comentari publicat!",
    commentReported: "Comentari denunciat",
    communityClips: "Clips de la comunitat",
    communityTrackContributors: "Col·laboradors de pistes comunitàries",
    containsSpoiler: "Conté espòiler",
    containsSpoilers: "Conté espòilers",
    contributionsHub: "Centre de contribucions →",
    copyFailed: "No s’ha pogut copiar",
    createShortNow: "Crea un KuroShort ara",
    creatorAuthenticationRequired: "Cal autenticació del creador.",
    creatorsCanUploadLrcEnhancedLrc: "Els creadors poden pujar fitxers .LRC, LRC millorat (<mm:ss.xx>) o .VTT mitjançant el gestor de pistes de l’Estudi.",
    dailyShortsLimitReached: "S’ha arribat al límit diari de KuroShorts",
    danmakuIsDisabledByTheCreator: "El creador ha desactivat els danmaku.",
    danmuColor: "Color del danmu:",
    danmuCopied: "Danmu copiat",
    danmuDisabled: "Danmu desactivats",
    danmuLiked: "T’agrada el danmu",
    danmuPosted: "Danmu publicat!",
    danmuReported: "Danmu denunciat",
    danmuSent: "Danmu enviat!",
    danmuUnliked: "Ja no t’agrada el danmu",
    defaultView: "Vista per defecte",
    delayLyrics025Seconds: "Retarda la lletra 0,25 segons",
    describeTypoTranslationFixOrTiming: "Descriu l’errada, la correcció de traducció o el desplaçament de temps...",
    describeYourFeedbackOrIssue: "Descriu els teus comentaris o el teu problema...",
    dislike: "No m’agrada",
    dismissReminder: "Descarta el recordatori",
    donTRecommendThisChannel: "No recomanis aquest canal",
    downloadBlockedWiFiOnlyDownload: "Baixada bloquejada: la política de baixada només amb Wi-Fi està activa amb dades mòbils.",
    editedApprovedByOwner: "Editat i aprovat pel propietari.",
    embedUnavailable: "Incrustació no disponible",
    embeddingIsNotAllowedForThis: "La incrustació no està permesa per a aquest vídeo.",
    endS: "Final (s)",
    endSeconds: "Final (segons)",
    endScreenRecommendations: "Recomanacions de pantalla final",
    endTimeMustBeGreaterThan: "L’hora de finalització ha de ser posterior a l’hora d’inici.",
    enterParentalPin: "Introdueix el PIN parental",
    errorLoadingMedia: "Error en carregar el contingut multimèdia.",
    exitFullscreen: "Surt de la pantalla completa",
    exitFullscreenKaraokeView: "Surt de la vista de karaoke a pantalla completa",
    expandPlayer: "Amplia el reproductor",
    factDescriptionOrContextForThis: "Descripció o context del fet per a aquesta marca de temps...",
    failedSendingFeedback: "No s’han pogut enviar els comentaris",
    failedToCancelTimeCapsule: "No s’ha pogut cancel·lar la càpsula del temps.",
    failedToCaptureVideoFrame: "No s’ha pogut capturar el fotograma del vídeo.",
    failedToCreateScreenshotImageFile: "No s’ha pogut crear el fitxer d’imatge de la captura.",
    failedToDeleteClip: "No s’ha pogut suprimir el clip.",
    failedToLoadEmbedPlayer: "No s’ha pogut carregar el reproductor incrustat.",
    failedToLoadLyricsFile: "No s’ha pogut carregar el fitxer de lletra.",
    failedToLoadLyricsTrack: "No s’ha pogut carregar la pista de lletra.",
    failedToLoadShortVideo: "No s’ha pogut carregar el vídeo curt",
    failedToPostComment: "No s’ha pogut publicar el comentari",
    failedToRecordVideoLoop: "No s’ha pogut gravar el bucle de vídeo.",
    failedToRestartInteractiveStoryPath: "No s’ha pogut reiniciar el camí de la història interactiva.",
    failedToSaveNote: "No s’ha pogut desar la nota.",
    failedToSaveOffline: "No s’ha pogut desar fora de línia",
    failedToScheduleTimeCapsule: "No s’ha pogut programar la càpsula del temps.",
    failedToSendXRaySuggestion: "No s’ha pogut enviar el suggeriment X-Ray.",
    failedToUpdateTimeCapsule: "No s’ha pogut actualitzar la càpsula del temps.",
    featuredClip: "Clip destacat",
    follow_2: "Segueix",
    followYourFavoriteCreatorsSoTheir: "Segueix els teus creadors preferits perquè els seus vídeos curts apareguin en aquesta pestanya.",
    followers: "Seguidors",
    following: "Seguint",
    frameSavedToDevice: "Fotograma desat al dispositiu.",
    fullscreen: "Pantalla completa",
    fullscreenKaraokeMode: "Mode karaoke a pantalla completa",
    fullscreenKaraokeMode_2: "Mode karaoke a pantalla completa",
    hiddenFromRecommendations: "Amagat de les recomanacions",
    highlights: "Moments destacats",
    highlightsReelFinishedPlaying: "La compilació de moments destacats ha acabat de reproduir-se.",
    includeActiveSubtitleOverlay: "Inclou la superposició de subtítols activa",
    instrumentalMode: "Mode instrumental",
    instrumentalUnavailable: "Instrumental no disponible",
    invalidCaptionFile: "Fitxer de subtítols no vàlid:",
    invalidVideoId: "ID de vídeo no vàlid.",
    invalidXRayCardCategory: "Categoria de targeta X-Ray no vàlida.",
    invalidXRayCardImageUrl: "URL d’imatge de targeta X-Ray no vàlida.",
    jumpTo: "Salta a",
    kurotubeClip: "Clip de KuroTube",
    likeClip: "M’agrada el clip",
    likeShort: "M’agrada el KuroShort",
    linkCopiedToClipboard: "Enllaç copiat al porta-retalls",
    linkMustBeAValidHttp: "L’enllaç ha de ser una URL http(s) vàlida o una ruta interna (/watch/...).",
    loadingAndParsingLyrics: "Carregant i analitzant la lletra...",
    loadingKurotubeEmbedPlayer: "Carregant el reproductor incrustat de KuroTube...",
    loadingKurotubeShorts916: "Carregant KuroShorts 9:16 de KuroTube...",
    loadingSubtitleLanguages: "Carregant idiomes de subtítols...",
    loadingVideo: "Carregant el vídeo...",
    locationSetting: "Ubicació / Escenari",
    lockScreen: "Bloqueja la pantalla",
    lockedTapLock: "Bloquejat • Toca el cadenat",
    loopMax5s: "Bucle (màx. 5s)",
    loopDuration: "Durada del bucle",
    loopThisLine: "Repeteix aquesta línia:",
    lyrics: "Lletra",
    lyricsFileContentIsEmptyOr: "El contingut del fitxer de lletra és buit o il·legible.",
    lyricsFormatWarnings: "Avisos de format de lletra",
    manageTimeSettings: "Gestiona la configuració de temps",
    markDanmuAsSpoiler: "Marca el danmu com a espòiler",
    markdownNoteSaved: "Nota Markdown desada!",
    markedAsNotInterested: "Marcat com a No m’interessa",
    mediarecorderRecordingIsNotSupportedOn: "La gravació amb MediaRecorder no és compatible amb aquest navegador.",
    minimizeToMiniplayer: "Minimitza al minireproductor",
    musicOst: "Música / OST",
    newText: "Nou",
    nextEpisode: "Episodi següent",
    noCastDevicesFoundOnCurrent: "No s’ha trobat cap dispositiu Cast a la xarxa actual.",
    noClipsPublishedYet: "Encara no s’ha publicat cap clip",
    noInstrumentalAudioTrackProvidedBy: "El creador no ha proporcionat cap pista d’àudio instrumental.",
    noLiveShortsRightNow: "No hi ha KuroShorts en directe ara mateix",
    noLyricsTrackYet: "Encara no hi ha cap pista de lletra",
    noMessagesInTheWaitingRoom: "Encara no hi ha missatges a la sala d’espera. Saluda el creador i altres espectadors!",
    noNativeCastReceiverAvailableIn: "No hi ha cap receptor Cast natiu disponible en aquest WebView.",
    noShortsFromFollowedChannelsYet: "Encara no hi ha KuroShorts de canals seguits",
    noSyncedLyricsHaveBeenAdded: "Encara no s’ha afegit cap lletra sincronitzada a aquest vídeo.",
    noValidTimestampedLyricLinesFound: "No s’ha trobat cap línia de lletra amb marca de temps vàlida en aquesta pista.",
    noXRayCardsMatchYour: "Cap targeta X-Ray coincideix amb el teu filtre.",
    notInterested: "No m’interessa",
    noteTheCreatorHasNotUploaded: "Nota: el creador encara no ha penjat una pista d’àudio instrumental dedicada per a aquest vídeo.",
    nowShowing: "ARA ES MOSTRA",
    onlyTheVideoOwnerCanEdit: "Només el propietari del vídeo pot editar les targetes X-Ray oficials.",
    onlyTheVideoOwnerCanModerate: "Només el propietari del vídeo pot moderar els suggeriments de targetes X-Ray.",
    openAnyVideoAndPressThe: "Obre qualsevol vídeo i prem el botó Clip al reproductor per retallar un segment de 5 a 60 segons.",
    openSourceVideo: "Obre el vídeo font",
    original: "Original",
    originalAudio: "Àudio original",
    originalAudio_2: "Àudio original",
    originalBy: "Original de ",
    originalVideo: "Vídeo original",
    originalVideoResolutionStream: "Transmissió amb la resolució original del vídeo",
    ownerDisabledCapturesForThisVideo: "El propietari ha desactivat les captures per a aquest vídeo.",
    pauseVideo: "Pausa el vídeo",
    pictureInPictureIsDisabledIn: "La imatge dins la imatge està desactivada a Configuració de reproducció.",
    pictureInPictureUnavailable: "Imatge dins la imatge no disponible",
    playClipSegment: "Reprodueix el segment del clip",
    playShort: "Reprodueix el KuroShort",
    playVideo: "Reprodueix el vídeo",
    playbackEnded: "Reproducció finalitzada.",
    playbackFeedbackSubmitted: "Comentaris de reproducció enviats!",
    playbackPosition: "Posició de reproducció",
    playerSettings: "Configuració del reproductor",
    playingVideo: "Reproduint el vídeo.",
    position: "Posició",
    premiereLive: "Estrena en directe",
    premiereWaitingRoom: "SALA D’ESPERA DE L’ESTRENA",
    preparingMedia: "Preparant el contingut...",
    quickShare: "Compartició ràpida",
    readyToScanForRemotePlayback: "A punt per cercar reproducció remota / pantalla externa.",
    recordedLoopOutputIsEmptyEnsure: "La sortida del bucle gravat és buida. Assegura’t que el vídeo s’està reproduint i admet CORS.",
    reference: "Referència",
    rejectedByVideoOwner: "Rebutjat pel propietari del vídeo.",
    releaseToMinimize: "Deixa anar per minimitzar",
    resetLyricsOffset: "Restableix el desplaçament de la lletra",
    resizeSignLanguageWindow: "Canvia la mida de la finestra de llengua de signes",
    restart: "Reinicia",
    retakeFrame: "Torna a fer el fotograma",
    revealClip: "Mostra el clip",
    revealVideo: "Mostra el vídeo",
    sceneXRay: "X-Ray de l’escena",
    scheduledPremiere: "Estrena programada:",
    screenLockedTapLockToUnlock: "Pantalla bloquejada. Toca el cadenat per desbloquejar.",
    screenshotFrame: "Fotograma de captura",
    screenshotQuickSharingIsActive: "La compartició ràpida de captures està activa",
    searchCharactersVoiceActorsMusicOr: "Cerca personatges, actors de veu, música o curiositats...",
    searchClipTitleSourceVideoOr: "Cerca el títol del clip, el vídeo font o el creador...",
    searchClips: "Cerca clips",
    searchShorts: "Cerca KuroShorts",
    searchTitleCreatorOrTag: "Cerca títol, creador o #etiqueta...",
    segments: "Segments",
    selectAudioTrack: "Selecciona la pista d’àudio",
    selectLyricsTrack: "Selecciona la pista de lletra",
    selectSubtitles: "Selecciona els subtítols",
    send: "Envia",
    sendComment: "Envia el comentari",
    sendFeedback: "Envia els comentaris",
    sendShortsFeedback: "Envia comentaris de KuroShorts",
    sent: "Enviat!",
    settingsMenu: "Menú de configuració",
    shareClip: "Comparteix el clip",
    shortDescription: "Descripció curta",
    shortNotFound: "KuroShort no trobat",
    shortSubtitleOptionalEGCv: "Subtítol curt (opcional, p. ex., CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Cal una descripció curta de la targeta X-Ray.",
    shortsOptions: "Opcions de KuroShorts",
    shortsVideoOptions: "Opcions de vídeo de KuroShorts",
    showAllShorts: "Mostra tots els KuroShorts",
    showScreenUi: "Mostra la interfície de pantalla",
    showShort: "Mostra el KuroShort",
    showUi: "Mostra la interfície",
    sign: "Signa",
    signInToBlock: "Inicia la sessió per bloquejar",
    signInToFollow: "Inicia la sessió per seguir",
    signInToLikeClips: "Inicia la sessió per donar m’agrada als clips.",
    signInToReact: "Inicia la sessió per reaccionar",
    signInToReport: "Inicia la sessió per denunciar",
    signInToSaveStoryChoices: "Inicia la sessió per desar les eleccions de la història.",
    signInToSendPremiereChat: "Inicia la sessió per enviar xat d’estrena.",
    signInWithAnActiveAccount: "Inicia la sessió amb un compte actiu per gestionar les targetes X-Ray.",
    signInWithAnActiveAccount_2: "Inicia la sessió amb un compte actiu per enviar un suggeriment de targeta X-Ray.",
    signLanguageInterpreter: "Intèrpret de llengua de signes",
    signLanguageWindowUseArrowKeys: "Finestra de llengua de signes (fes servir les fletxes per moure’t)",
    skip: "Omet",
    sleepModeActiveAutoPlayPaused: "Mode de son actiu: reproducció automàtica en pausa.",
    sleepTimerFinishedPlaybackPaused: "Temporitzador de son finalitzat, reproducció en pausa.",
    spoilerGuardActiveTapToReveal: "Guàrdia contra espòilers activa: toca el vídeo per mostrar-lo",
    spoilerGuardIsHidingThisShort: "La guàrdia contra espòilers amaga aquest KuroShort per protegir la teva experiència de visualització.",
    spoilerHeavyVideo: "Vídeo amb molts espòilers",
    startS: "Inici (s)",
    startAndEndTimesMustBe: "Les hores d’inici i de finalització han de ser nombres no negatius.",
    stopLoop: "Atura el bucle",
    style: "Estil:",
    subOff: "Subtítols desactivats",
    submitToModerationQueue: "Envia a la cua de moderació",
    submittingSuggestion: "Enviant el suggeriment...",
    subtitleFeedback: "Comentaris de subtítols",
    subtitleFeedbackSent: "Comentaris de subtítols enviats!",
    subtitlesChanged: "Subtítols canviats.",
    subtitlesOff: "Subtítols desactivats",
    suggestCard: "Suggereix una targeta",
    suggestXRayCardToCreator: "Suggereix una targeta X-Ray al creador",
    switchToVideo: "Canvia a vídeo",
    switchedBackToOriginalVocals: "Has tornat a les veus originals",
    switchedToOriginalAudioText: "Has canviat a l’àudio i el text originals",
    syncAdjustment: "Ajust de sincronització",
    syncedLyricsKaraoke: "Lletra sincronitzada i karaoke",
    syncedLyricsKaraokeMode: "Mode de lletra sincronitzada i karaoke",
    tapPlayToStartPlayback: "Toca Reproduir per iniciar la reproducció",
    tapToReveal: "Toca per mostrar",
    tapToRevealClip: "Toca per mostrar el clip",
    tapToRevealThisXRay: "Toca per mostrar aquesta informació X-Ray",
    theVideoOwnerDisabledFrameLoop: "El propietari del vídeo ha desactivat la captura de fotogrames i bucles per a aquest vídeo.",
    theaterMode: "Mode teatre",
    thisSdhSubtitleTrackHasA: "Aquesta pista de subtítols SDH té un format de marca de temps malmès o no vàlid.",
    thisVideoDoesNotHaveAny: "Aquest vídeo encara no té cap pista d’idioma de subtítols.",
    thisVideoIsMarkedAsSpoiler: "Aquest vídeo està marcat com a molt carregat d’espòilers pel seu creador.",
    thisVideoOnlyProvidesOriginalAudio: "Aquest vídeo només proporciona l’àudio original sense pistes addicionals de doblatge.",
    thisWebviewDoesNotExposeNative: "Aquest WebView no exposa l’API nativa de reproducció remota. Copia l’enllaç de sota per obrir-lo a una TV o a un reproductor extern.",
    timeCapsuleCancelled: "Càpsula del temps cancel·lada.",
    timeCapsuleScheduled: "Càpsula del temps programada!",
    timeCapsuleUpdated: "Càpsula del temps actualitzada.",
    toChat: "Al xat",
    toggleSignLanguagePip: "Activa/desactiva el PiP de llengua de signes",
    toggleSubtitles: "Activa/desactiva els subtítols",
    translation: "Traducció",
    trending: "En tendència",
    tryAgain: "Torna-ho a provar",
    unavailable: "No disponible",
    unlockScreen: "Desbloqueja la pantalla",
    unlockViaLevelOrCoinShop: "Desbloqueja mitjançant el nivell o la botiga de monedes",
    unlockWithPin: "Desbloqueja amb el PIN",
    unmute: "Activa el so",
    upNext: "A continuació",
    uploaded: "Penjat",
    verifiedCreator: "Creador verificat",
    verifyPinExtend: "Verifica el PIN i amplia",
    videoEnded: "Vídeo finalitzat",
    videoFailedToLoadCheckConnection: "No s’ha pogut carregar el vídeo. Comprova la connexió o torna a carregar.",
    videoFramePreview: "Vista prèvia del fotograma del vídeo",
    videoIsNotReadyToCapture: "El vídeo no està a punt per capturar.",
    videoLoopSaved: "Bucle de vídeo desat.",
    videoMiniplayer: "Minireproductor de vídeo",
    videoPaused: "Vídeo en pausa",
    videoPaused_2: "Vídeo en pausa.",
    videoPlaying: "Vídeo en reproducció",
    videoQuality: "Qualitat del vídeo",
    videoSceneXRay: "X-Ray de l’escena del vídeo",
    videoSourceDoesNotAllowCanvas: "La font del vídeo no permet la gravació de llenç (CORS).",
    videoSourceIsRestrictedByCors: "La font del vídeo està restringida per CORS, per tant el fotograma no es pot exportar.",
    viewOriginal: "Mostra l’original",
    viewReset: "Restableix la vista",
    vocalsOffInstrumental: "Veus: desactivades (instrumental)",
    voiceActor: "Actor de veu",
    volume: "Volum",
    waitingRoomActive: "Sala d’espera activa",
    watchFull: "Mira-ho sencer",
    watchLater: "Mira-ho més tard",
    watchOnKurotube: "Mira-ho a KuroTube",
    watchPartyRoom: "Sala de festa de visualització",
    watching: "mirant",
    webpCompact: "WebP (compacte)",
    willPauseAtEndOfEpisode: "Es posarà en pausa al final de l’episodi",
    writeAComment: "Escriu un comentari...",
    writeALiveChatMessage: "Escriu un missatge de xat en directe...",
    xRayCardSuggestionNotFound: "No s’ha trobat el suggeriment de targeta X-Ray.",
    xRayCardSuggestionSentTo: "Suggeriment de targeta X-Ray enviat a la cua de revisió del creador.",
    xRayCardTitleIsRequired: "Cal el títol de la targeta X-Ray.",
    xRayCardTitleMustBe: "El títol de la targeta X-Ray ha de tenir 80 caràcters o menys.",
    xRayVideoInfo: "Informació X-Ray del vídeo",
  },
  downloads: {
    allOfflineVideosRemoved: "Tots els vídeos fora de línia suprimits",
    allOfflineVideosWereRemovedDownload: "S’han suprimit tots els vídeos fora de línia. Baixa els teus vídeos preferits per mirar-los sense dades mòbils.",
    deleteAllDownloadedVideos: "Vols suprimir tots els vídeos baixats?",
    downloadPausedBecauseDownloadOverWi: "Baixada en pausa perquè la \"Baixada només amb Wi-Fi\" està activada amb connexió mòbil.",
    downloaded: "Baixat",
    downloads: "Baixades",
    fileSize: "Mida del fitxer",
    formatCodec: "Format i còdec",
    free: "Gratuït",
    internalAppStorage: "Emmagatzematge intern de l’aplicació",
    loadingMoreDownloadedVideos: "Carregant més vídeos baixats...",
    manage: "Gestiona",
    noDownloadedVideosYet: "Encara no hi ha vídeos baixats",
    noOfflineVideosToPlay: "No hi ha vídeos fora de línia per reproduir",
    offlineDemoDownloadsRestored: "Baixades de demostració fora de línia restaurades",
    offlineFileDetails: "Detalls del fitxer fora de línia",
    offlineVideoOptions: "Opcions de vídeo fora de línia",
    playAll: "Reprodueix-ho tot",
    playOfflineVideo: "Reprodueix el vídeo fora de línia",
    playingOffline: "Reproduint fora de línia",
    removeFromOfflineStorage: "Suprimeix de l’emmagatzematge fora de línia",
    restoreOfflineDemoCollection: "Restaura la col·lecció de demostració fora de línia",
    smartRecommendedDownloads: "Baixades intel·ligents recomanades",
    storage: "Emmagatzematge",
    targetQuality: "Qualitat objectiu",
    title: "Títol",
    videosBelowCanBePlayedAnytime: "Els vídeos de sota es poden reproduir en qualsevol moment sense connexió a internet ni dades mòbils.",
    wiFiOnlyOn: "Només Wi-Fi activat",
    yesDeleteAll: "Sí, suprimeix-ho tot",
  },
  community: {
    attachment: "[Adjunt]",
    add: "+ Afegeix",
    addWatchlist: "+ Afegeix a la llista de seguiment",
    msg_1Hour: "+1 hora",
    msg_30Coins: "+30 monedes",
    msg_1TapFill: "Ompliment amb 1 toc",
    msg_100Completed: "100% completat",
    msg_15Seconds: "15 segons",
    msg_2DaysAgo: "fa 2 dies",
    msg_25VotingOptions: "2–5 opcions de votació",
    msg_30Seconds: "30 segons",
    msg_5DaysAgo: "fa 5 dies",
    msg_5Seconds: "5 segons",
    msg_60Seconds: "60 segons",
    accept: "Accepta",
    acceptRequest: "Accepta la sol·licitud",
    accountIsRestricted: "El compte està restringit.",
    activeTitles: "Títols actius",
    addAShortNoteOptional: "Afegeix una nota curta (opcional)...",
    addChannels: "Afegeix canals",
    addPoll: "Afegeix una enquesta",
    addToCategory: "Afegeix a la categoria",
    addToPlaylist: "Afegeix a la llista de reproducció",
    addYourQuoteComment: "Afegeix el teu comentari de cita...",
    addedToWatchLater: "Afegit a Mira-ho més tard",
    airing: "EN EMISSIÓ",
    airingNow: "En emissió ara",
    allHours: "Totes les hores",
    allSubscriptions: "Totes les subscripcions",
    allowFollowersToParticipateBySending: "Permet que els seguidors participin enviant publicacions i respostes",
    allowFollowersToSubmitPostsIn: "Permet que els seguidors enviïn publicacions a la teva pestanya de Publicacions",
    analytics: "Analítiques",
    animatedGifBannerUploaded: "Bàner GIF animat penjat!",
    animationAndSeriesCollectionsCuratedBy: "Col·leccions d’animació i sèries seleccionades pel creador.",
    animeSeries: "Anime / Sèries",
    animeFanClubsCuratedTopicsChat: "Clubs de fans d’anime, temes seleccionats, sales de xat i esdeveniments de festa de visualització.",
    appearanceIdentityStudioLinks: "Aparença, identitat i enllaços de l’estudi",
    approved50Exp: "Aprovat (+50 EXP)",
    archiveChat: "Arxiva el xat",
    attachImage: "Adjunta una imatge",
    attachKurotubeVideo: "Adjunta un vídeo de KuroTube",
    attachPhoto: "Adjunta una foto",
    attachVideo: "Adjunta un vídeo",
    attachedVideo: "Vídeo adjunt",
    attachment_2: "Adjunt",
    audioDubbing: "Doblatge d’àudio",
    autoPublish: "Publicació automàtica",
    autoPublishSchedule: "Programa de publicació automàtica",
    automaticallySyncedForEveryVideoAnd: "Sincronitzat automàticament per a cada vídeo i KuroShort que miris.",
    avatarUpdated: "Avatar actualitzat!",
    backToCircleDirectory: "Torna al directori de cercles",
    backToMessagesList: "Torna a la llista de missatges",
    backToProfileMenu: "Torna al menú de perfil",
    backToSeriesHub: "Torna al centre de sèries",
    backToToday: "Torna a avui",
    banFromCircle: "Prohibeix al cercle",
    bannedMembers: "Membres prohibits",
    bannerSafeArea: "Àrea segura del bàner",
    beFriendlyRespectFellowMembersNo: "Sigues amable i respecta els altres membres\nSense espòilers sense etiquetar",
    beFriendlyAndRespectFellowMembers: "Sigues amable i respecta els altres membres.",
    blockUser: "Bloqueja l’usuari",
    bookmarkFavoriteTimestamp: "Marca el teu moment preferit",
    bookmarkMomentStartSec: "Inici del moment marcat (seg)",
    braveSoulGoForgeThoseTrending: "Ànima valenta! Vés a forjar aquests comentaris en tendència!",
    broadcasts: "emissions",
    byPopularity: "Per popularitat",
    calendar: "Calendari",
    cannotSanctionTheCircleOwner: "No es pot sancionar el propietari del cercle.",
    cannotSendMessageDueToAn: "No es pot enviar el missatge a causa d’un bloqueig actiu.",
    cannotStartAConversationBecauseOne: "No es pot iniciar una conversa perquè una part ha bloquejat l’altra.",
    canvasIsUnavailableInNonBrowser: "El llenç no està disponible en un entorn que no és navegador.",
    capsuleTimezone: "Zona horària de la càpsula",
    categories: "Categories",
    categoriesMenu: "Menú de categories",
    categoriesOfChannels: "Categories de canals",
    categorizeThisChannelForEasierAccess: "Categoritza aquest canal per accedir-hi més fàcilment",
    categoryDeleted: "Categoria suprimida.",
    categoryFilter: "Filtre de categoria:",
    categoryNameCannotBeEmpty: "El nom de la categoria no pot estar buit.",
    categoryOptions: "Opcions de categoria",
    categoryTitle: "Títol de la categoria...",
    categoryUpdated: "Categoria actualitzada!",
    ch: "cap.",
    changeBanner: "Canvia el bàner",
    changeWatchlistStatus: "Canvia l’estat de la llista de seguiment",
    channelBannerUpdated: "Bàner del canal actualitzat!",
    channelBio: "Biografia del canal",
    channelBioMax3000Words: "Biografia del canal màx. 3000 paraules",
    channelCategoriesUpdated: "Categories del canal actualitzades!",
    channelClub: "Club del canal",
    channelCommunityLinkCopiedToClipboard: "Enllaç de la comunitat del canal copiat al porta-retalls!",
    channelDisplayName: "Nom visible del canal",
    channelIdentity: "Identitat del canal",
    channelLinkCopiedToClipboard: "Enllaç del canal copiat al porta-retalls!",
    channelName: "Nom del canal",
    channelNameCannotBeEmpty: "El nom del canal no pot estar buit",
    channelNotFound: "Canal no trobat",
    channelSavedToCategory: "Canal desat a la categoria!",
    channelUrl: "URL del canal",
    channels: "canals",
    channelsSelected: "canals seleccionats",
    channelsYouFollowAreHiddenFrom: "Els canals que segueixes estan amagats per als visitants",
    chatAttachment: "Adjunt de xat",
    chatRoomIsQuietSayHello: "La sala de xat està tranquil·la. Saluda els membres!",
    chatRoomModerationRules: "Moderació i normes de la sala de xat",
    chatRooms: "Sales de xat",
    choosePhotoFromDevice: "Tria una foto del dispositiu",
    chooseVideoToSend: "Tria el vídeo per enviar",
    circleBanRemoved: "Prohibició del cercle suprimida.",
    circleCategory: "Categoria del cercle",
    circleInviteCode: "Codi d’invitació al cercle",
    circleModerationSettingsSaved: "Configuració de moderació del cercle desada!",
    circleName: "Nom del cercle",
    circleNameIsRequired: "Cal el nom del cercle.",
    circleNotFound: "Cercle no trobat.",
    circleOwnerCannotLeaveBeforeDeleting: "El propietari del cercle no pot marxar abans de suprimir o transferir la propietat.",
    circleRules: "Normes del cercle",
    circleRules1PerLine: "Normes del cercle (1 per línia)",
    circlesCommunities: "Cercles i comunitats",
    claimEpisodeTranslationOrVoiceDubbing: "Reclama missions de traducció d’episodis o doblatge de veu, puja la teva pista i guanya recompenses del gremi quan el creador l’aprovi.",
    claimedBy: "Reclamat per",
    classicBroadcastAlmanac: "Almanac clàssic d’emissions",
    clipsMoments: "Clips i moments",
    closeComposer: "Tanca el redactor",
    closeForm: "Tanca el formulari",
    closeImage: "Tanca la imatge",
    closeOptions: "Tanca les opcions",
    closePreview: "Tanca la vista prèvia",
    collapseReplies: "Redueix les respostes",
    collectionOfVideosYouHaveLiked: "Col·lecció de vídeos que t’han agradat.",
    commentCannotBeEmpty: "El comentari no pot estar buit.",
    commentOptions: "Opcions del comentari",
    commentsDanmaku: "Comentaris / Danmaku",
    commentsAreTurnedOffByThe: "El creador ha desactivat els comentaris per a aquest vídeo.",
    communityRequested: "Sol·licitat per la comunitat",
    communityScoreDistribution: "Distribució de la puntuació de la comunitat",
    communitySettings: "Configuració de la comunitat",
    completed: "Completat",
    connectedLinks: "Enllaços connectats",
    contextNoteOrTranslationStyle: "Nota de context o estil de traducció...",
    contributionNotFound: "No s’ha trobat la contribució.",
    contributionsAreDisabledByTheVideo: "El propietari del vídeo ha desactivat les contribucions.",
    conversationArchived: "Conversa arxivada.",
    conversationNotFound: "No s’ha trobat la conversa.",
    conversations: "Converses",
    copyInviteCode: "Copia el codi d’invitació",
    create: "Crea",
    createCategory: "Crea una categoria",
    createCircle: "Crea un cercle",
    createGroup: "Crea un grup",
    createGroupChat: "Crea un xat de grup",
    createGroupChatMax50: "Crea un xat de grup (màx. 50)",
    createNewChatRoom: "Crea una sala de xat nova",
    createNewCommunityCircle: "Crea un cercle comunitari nou",
    createNewPlaylist: "Crea una llista de reproducció nova",
    createPoll: "Crea una enquesta",
    createPoll_2: "Crea una enquesta",
    createPost: "Crea una publicació",
    createTrackQuest: "Crea una missió de pista",
    createYourFirstCircleForAnime: "Crea el teu primer cercle per a anime, temes de debat o clubs de fans de canals!",
    creatorViewerOnKurotube: "Creador i espectador a KuroTube.",
    creatorLiveStreamsWillAppearHere: "Les emissions en directe del creador apareixeran aquí automàticament.",
    creatorQuickTemplates: "Plantilles ràpides del creador",
    curatedMultiSeasonEpisodesAutoTracked: "Episodis seleccionats de diverses temporades, progrés seguit automàticament i gestió de la llista de seguiment.",
    curatedVideoAndAnimationCreatorOn: "Creador seleccionat de vídeo i animació a KuroTube.",
    daytime: "De dia",
    decline: "Rebutja",
    declineRequest: "Rebutja la sol·licitud",
    deleteCategory: "Suprimeix la categoria",
    deleteComment: "Suprimeix el comentari",
    deleteMessage: "Suprimeix el missatge",
    deletePost: "Suprimeix la publicació",
    demoteToMember: "Rebaixa a membre",
    describeTheFocusOfThisCircle: "Descriu l’enfocament d’aquest cercle...",
    directMessages: "Missatges directes",
    discoverSeries: "Descobreix sèries",
    discussion: "Debat",
    discussionPosted: "Debat publicat!",
    dislikeComment: "No m’agrada el comentari",
    dismissCard: "Descarta la targeta",
    doesNotMeetSyncOrAudio: "Encara no compleix els estàndards de sincronització o qualitat d’àudio.",
    downloadPausedBecauseDownloadOverWi: "Baixada en pausa perquè la \"Baixada només amb Wi-Fi\" està activada a la xarxa mòbil.",
    downloadPausedBecauseDownloadOverWi_2: "Baixada en pausa perquè el mode \"Baixada només amb Wi-Fi\" està actiu a la xarxa mòbil.",
    downloadPngMemoryCard: "Baixa la targeta de record PNG",
    downloadVideoSaveOffline: "Baixa el vídeo (desa fora de línia)",
    dropped: "Abandonat",
    dubbingAudioFormatMustBeMp3: "El format d’àudio de doblatge ha de ser .mp3, .wav, .ogg, .webm, .m4a o .mp4.",
    dynamicPost: "Publicació dinàmica",
    earlier: "Abans",
    editCategory: "Edita la categoria",
    editCategory_2: "Edita la categoria",
    editChannel: "Edita el canal",
    editMessage: "Edita el missatge",
    editPost: "Edita la publicació",
    editPost_2: "Edita la publicació",
    editTimeCapsule: "Edita la càpsula del temps",
    edited: "editat",
    editingMessage: "Editant el missatge...",
    emojiReaction: "Reacció amb emoji",
    enterACircleInviteCode: "Introdueix un codi d’invitació a un cercle.",
    episodeTitleAndReferenceVideoAre: "Calen el títol de l’episodi i el vídeo de referència.",
    episodes: "episodis",
    episodesWatched: "episodis vistos",
    eventNotFound: "No s’ha trobat l’esdeveniment.",
    eventTitle: "Títol de l’esdeveniment",
    exampleMangaSpoilers: "exemple: manga-spoilers",
    exampleMechaAnimeFanClub: "Exemple: Club de fans d’anime mecha",
    exampleSpecialEpisodeWatchParty: "Exemple: Festa de visualització d’episodi especial",
    exploreCircles: "Explora cercles",
    exploreVideos: "Explora vídeos",
    failedToCreateCircle: "No s’ha pogut crear el cercle.",
    failedToCreateEvent: "No s’ha pogut crear l’esdeveniment.",
    failedToCreateGroup: "No s’ha pogut crear el grup.",
    failedToCreateQuestRequest: "No s’ha pogut crear la sol·licitud de missió.",
    failedToCreateRoom: "No s’ha pogut crear la sala.",
    failedToExportMemoryCard: "No s’ha pogut exportar la targeta de record.",
    failedToGenerateMemoryPng: "No s’ha pogut generar el PNG de record.",
    failedToImportPlaylistsJson: "No s’ha pogut importar el JSON de llistes de reproducció.",
    failedToInitialize2dCanvasContext: "No s’ha pogut inicialitzar el context de llenç 2D.",
    failedToPostSeriesDiscussion: "No s’ha pogut publicar el debat de la sèrie.",
    failedToProcessAvatar: "No s’ha pogut processar l’avatar: ",
    failedToProcessBanner: "No s’ha pogut processar el bàner: ",
    failedToProcessQuestClaim: "No s’ha pogut processar la reclamació de la missió.",
    failedToQuoteRepost: "No s’ha pogut citar la republicació.",
    failedToRenderMemoryCardPreview: "No s’ha pogut representar la vista prèvia de la targeta de record.",
    failedToRepost: "No s’ha pogut republicar.",
    failedToSavePost: "No s’ha pogut desar la publicació.",
    failedToSaveProfile: "No s’ha pogut desar el perfil",
    failedToSaveSettings: "No s’ha pogut desar la configuració.",
    failedToSendChatRoomMessage: "No s’ha pogut enviar el missatge de la sala de xat.",
    failedToSendComment: "No s’ha pogut enviar el comentari.",
    failedToSendMessage: "No s’ha pogut enviar el missatge.",
    failedToSendToThisUser: "No s’ha pogut enviar a aquest usuari.",
    failedToShareVideoToChat: "No s’ha pogut compartir el vídeo al xat.",
    failedToUnfollow: "No s’ha pogut deixar de seguir",
    failedToUpdateFollowStatus: "No s’ha pogut actualitzar l’estat de seguiment",
    failedToUpdateMembership: "No s’ha pogut actualitzar la pertinença.",
    failedToUpdateWatchlist: "No s’ha pogut actualitzar la llista de seguiment.",
    fanForum: "Fòrum de fans",
    fanForumOpenFollowersCanAlso: "Fòrum de fans obert: els seguidors també poden crear publicacions.",
    featuredAnimatedSeriesOnKurotube: "Sèrie animada destacada a KuroTube.",
    featuredPostPinnedToTop: "Publicació destacada fixada a dalt",
    flashbackOfWatchedVideosMomentClips: "Retrospectiva de vídeos vistos, clips de moments i insígnies d’anys anteriors",
    followAtLeast1SeriesFirst: "Segueix primer almenys 1 sèrie per exportar els horaris al teu calendari (.ics).",
    followCreatorsFirstToAddThem: "Segueix primer els creadors per afegir-los a una categoria.",
    followThisChannel: "segueix aquest canal",
    followYourFavoriteCreatorsBelowSo: "Segueix els teus creadors preferits de sota perquè apareguin directament a la teva llista de subscripcions i categories.",
    followedChannelsHaveNoVideoUploads: "Els canals seguits encara no tenen pujades de vídeos.",
    followerDiscussionForum: "Fòrum de debat de seguidors",
    followerPostsEnabled: "Publicacions de seguidors activades",
    followersFollowingListIsPrivatePer: "La llista de seguidors i seguits és privada segons la configuració de privacitat.",
    followingSeries: "Seguint la sèrie!",
    fullSchedule: "Horari complet",
    gallery: "Galeria",
    generalTopic: "Tema general",
    generateNewCode: "Genera un codi nou",
    group: "Grup",
    groupChat: "Xat de grup",
    groupChatNameIsRequired: "Cal el nom del xat de grup.",
    groupChatName: "Nom del xat de grup...",
    groupChatsSupportUpTo50: "Els xats de grup admeten fins a 50 membres.",
    haveAnInviteCodeEnterCode: "Tens un codi d’invitació? Introdueix el codi...",
    hideFollowingList: "Amaga la llista de seguits",
    hideSceneStrip: "Amaga la tira d’escenes",
    hideSpoilers: "Amaga els espòilers",
    highQualityAnimationMusicVideoAnd: "Canal d’animació, videoclips i documentals independents d’alta qualitat.",
    history: "Historial",
    historyOptions: "Opcions de l’historial",
    image: "Imatge",
    imagePreview: "Vista prèvia de la imatge",
    importJson: "Importa JSON",
    inProgress: "En curs",
    incognitoModeIsActiveCurrentWatches: "El mode d’incògnit està actiu: les visualitzacions actuals i els elements de la caixa forta privada mai s’afegeixen als Records.",
    incomingMessageRequests: "Sol·licituds de missatges entrants",
    independentCreativeChannelOnKurotubeShowcasing: "Canal creatiu independent a KuroTube que mostra animació original, videoclips de J-pop, documentals entre bastidors i obres visuals exclusives.",
    interactionVisibility: "Interacció i visibilitat",
    invalidChatRoomName: "Nom de sala de xat no vàlid.",
    invalidReleaseTime: "Hora de publicació no vàlida.",
    invalidSeasonForThisSeries: "Temporada no vàlida per a aquesta sèrie.",
    inviteCodeIsInvalidOrExpired: "El codi d’invitació no és vàlid o ha caducat.",
    inviteCodeUpdated: "Codi d’invitació actualitzat.",
    isNotSomeoneYouFollowAccept: "no és algú que segueixis. Vols acceptar la sol·licitud de missatge?",
    isTyping: "està escrivint...",
    join: "Uneix-te",
    joinRequestSentToModerators: "Sol·licitud d’unió enviada als moderadors!",
    joinRequests: "Sol·licituds d’unió",
    joinRoom: "Uneix-te a la sala",
    joinThisCircleFirstToSend: "Uneix-te primer a aquest cercle per enviar missatges.",
    joinedOnOct142025: "S’ha unit el 14 d’octubre de 2025",
    k: "K",
    kickMember: "Expulsa el membre",
    kidsProfileName: "Nom del perfil infantil...",
    kurotubeStickers: "Adhesius de KuroTube",
    kurotubeUser: "Usuari de KuroTube",
    languageAndSubtitleSupportIsAvailable: "El suport d’idioma i subtítols està disponible en indonesi, anglès (EUA), anglès (Regne Unit), japonès, coreà, mandarí, espanyol, francès, alemany, portuguès, àrab, tailandès, vietnamita i rus.",
    languageAndTrackLabelAreRequired: "Calen l’idioma i l’etiqueta de la pista.",
    languageCodeIsRequired: "Cal el codi d’idioma.",
    latest: "Més recent",
    latestAnimation: "Animació més recent",
    levelTier: "Nivell",
    library: "Biblioteca",
    liked: "M’agrada",
    likedClip: "Clip que m’agrada",
    likedVideos: "Vídeos que m’agraden",
    likedVideos_2: "Vídeos que m’agraden",
    linkCopied: "Enllaç copiat!",
    linkVideo: "Enllaça el vídeo",
    links: "Enllaços",
    loadingChannel: "Carregant el canal...",
    loadingCircle: "Carregant el cercle...",
    loadingCircles: "Carregant cercles...",
    loadingComments: "Carregant comentaris...",
    loadingMemoriesArchive: "Carregant l’arxiu de records...",
    loadingQuestBoard: "Carregant el tauler de missions...",
    loadingSchedule: "Carregant l’horari...",
    loadingSeries: "Carregant la sèrie...",
    m: "M",
    managePlaylistsInStudio: "Gestiona les llistes de reproducció a l’Estudi",
    markAsSpoiler: "Marca com a espòiler",
    markCommentAsSpoiler: "Marca el comentari com a espòiler",
    markWatched: "Marca com a vist",
    maximum9ImagesPerPost: "Màxim 9 imatges per publicació.",
    maximumGifFileSizeIs15: "La mida màxima del fitxer GIF és de 15 MB",
    member: "Membre",
    memberBannedFromCircle: "Membre prohibit al cercle.",
    memberKicked: "Membre expulsat.",
    members: "Membres",
    membersList: "Llista de membres",
    memoriesCategoryFilter: "Filtre de categoria de records",
    memoriesTimezone: "Zona horària dels records",
    memoryCardIsReadyToShare: "La targeta de record ja està a punt per compartir!",
    memoryCardSharingCancelled: "S’ha cancel·lat compartir la targeta de record.",
    message: "Missatge",
    messageFilteredSmartFilterBlockedWords: "Missatge filtrat (filtre intel·ligent / paraules bloquejades) — Toca per mostrar",
    messageRequestAccepted: "Sol·licitud de missatge acceptada!",
    messageRequestDeclined: "Sol·licitud de missatge rebutjada.",
    messageUpdated: "Missatge actualitzat.",
    more: "més",
    moreInfo: "Més informació",
    moreOptions: "Més opcions",
    mostRelevant: "Més rellevants",
    mostVideos: "Més vídeos",
    mostViewed: "Més vistos",
    music: "Música",
    muteChatNotifications: "Silencia les notificacions del xat",
    muteRemoved: "Silenci suprimit.",
    muteUser: "Silencia l’usuari",
    myCircles: "Els meus cercles",
    myClip: "El meu clip",
    mySubmissions: "Els meus enviaments",
    new1On1Chat: "Xat nou 1 a 1",
    newCategory: "Categoria nova",
    newCategory_2: "Categoria nova",
    newCategoryCreated: "Categoria nova creada!",
    newPlaylist: "Llista de reproducció nova",
    newPost: "Publicació nova",
    newRoom: "Sala nova",
    newestReleases: "Publicacions més recents",
    next: "Següent",
    nextDate: "Data següent",
    nextDay: "Dia següent",
    nextMonth: "Mes següent",
    next_2: "Següent:",
    night: "Nit",
    noCategoriesYetTapNewCategory: "Encara no hi ha categories. Toca \"+ Categoria nova\" per crear-ne una.",
    noChannelCategoriesYet: "Encara no hi ha categories de canals.",
    noChannelsInThisCategoryYet: "Encara no hi ha canals en aquesta categoria.",
    noCirclesFoundYet: "Encara no s’ha trobat cap cercle",
    noCommentsYetBeTheFirst: "Encara no hi ha comentaris. Sigues la primera persona a comentar!",
    noCommentsYetBeTheFirst_2: "Encara no hi ha comentaris. Sigues la primera persona!",
    noConversationsInThisTabYet: "Encara no hi ha converses en aquesta pestanya.",
    noDiscussionsYet: "Encara no hi ha debats.",
    noEpisodesAddedToThisSeason: "Encara no s’ha afegit cap episodi a aquesta temporada.",
    noFollowedChannelsYet: "Encara no hi ha canals seguits",
    noHistoryMatchesYourFilters: "Cap historial coincideix amb els teus filtres.",
    noLiveStreamsRightNow: "No hi ha emissions en directe ara mateix",
    noMatchingCategories: "Cap categoria coincident.",
    noMatchingSeriesFound: "No s’ha trobat cap sèrie coincident.",
    noMessagesYet: "Encara no hi ha missatges",
    noMessagesYetStartAConversation: "Encara no hi ha missatges. Inicia una conversa o comparteix el teu vídeo preferit!",
    noPostsInThisCategoryYet: "Encara no hi ha publicacions en aquesta categoria.",
    noPostsInThisCircleYet: "Encara no hi ha publicacions en aquest cercle.",
    noRequestsMatchingThisFilter: "Cap sol·licitud coincideix amb aquest filtre.",
    noScheduledEpisodesMatchThisFilter: "Cap episodi programat coincideix amb aquest filtre.",
    noSpamHarmfulLinksOrUnmarked: "Sense brossa, enllaços perjudicials o espòilers sense marcar.",
    noVideos: "Sense vídeos",
    noVideosInThisCollectionYet: "Encara no hi ha vídeos en aquesta col·lecció.",
    noVideosToPlay: "No hi ha vídeos per reproduir",
    noWatchActivityYet: "Encara no hi ha activitat de visualització.",
    noWatchPartyEventsScheduledYet: "Encara no hi ha esdeveniments de festa de visualització programats.",
    noWatchlistItemsInThisStatus: "No hi ha elements de la llista de seguiment en aquest estat.",
    none: "Cap",
    notAuthorizedToDeleteThisMessage: "No tens autorització per suprimir aquest missatge.",
    notAuthorizedToEditThisPost: "No tens autorització per editar aquesta publicació.",
    notificationPreferenceUpdated: "Preferència de notificació actualitzada.",
    off0s: "Desactivat (0s)",
    offAir: "Fora d’antena",
    oldestReleases: "Publicacions més antigues",
    onKurotube: "a KuroTube",
    onAir: "EN ANTENA",
    ongoing: "En curs",
    onlyCreatorsOrAdminsCanManage: "Només els creadors o els administradors poden gestionar sèries.",
    onlyTheCircleOwnerCanChange: "Només el propietari del cercle pot canviar els rols de moderador.",
    onlyTheCircleOwnerOrModerators: "Només el propietari del cercle o els moderadors poden fer aquesta acció.",
    onlyTheClaimerOrAnAdmin: "Només el reclamant o un administrador poden alliberar aquesta reclamació.",
    onlyTheVideoOwnerCanChange: "Només el propietari del vídeo pot canviar els permisos de contribució.",
    onlyTheVideoOwnerOrAn: "Només el propietari del vídeo o un administrador poden aprovar/rebutjar aquesta contribució.",
    openHistory: "Obre l’historial",
    openVideoDetails: "Obre els detalls del vídeo",
    originalPostNotFound: "No s’ha trobat la publicació original.",
    pauseHistory: "Pausa l’historial",
    pendingApproval: "Pendent d’aprovació",
    personalized: "Personalitzat",
    photo: "Foto",
    photoGallery: "Galeria de fotos",
    pin: "Fixa",
    pinChat: "Fixa el xat",
    pinPost: "Fixa la publicació",
    planToWatch: "Pla per mirar",
    playAll: "Reprodueix-ho tot",
    playInShorts: "Reprodueix als KuroShorts",
    playNow: "Reprodueix ara",
    playlistMenu: "Menú de la llista de reproducció",
    playlistName: "Nom de la llista de reproducció...",
    playlistOptions: "Opcions de la llista de reproducció",
    playlistTitle: "Títol de la llista de reproducció",
    playlistsExportedToJson: "Llistes de reproducció exportades a JSON!",
    pleaseSignInFirstToSave: "Inicia la sessió primer per desar a la llista de seguiment.",
    pleaseSignInFirstToSubmit: "Inicia la sessió primer per enviar una contribució.",
    pleaseSignInFirst: "Inicia la sessió primer.",
    pleaseSignInToFollowThis: "Inicia la sessió per seguir aquesta sèrie.",
    pleaseSignInToMarkEpisodes: "Inicia la sessió per marcar episodis.",
    pleaseSignInToSubmitA: "Inicia la sessió per enviar una valoració.",
    pollNotFound: "Enquesta no trobada.",
    postContainsSpoilers: "La publicació conté spoilers",
    postContentCannotBeEmpty: "El contingut de la publicació no pot estar buit.",
    postDeleted: "Publicació suprimida.",
    postLinkCopiedToClipboard: "Enllaç de la publicació copiat al porta-retalls",
    postLinkCopied: "Enllaç de la publicació copiat!",
    postNewQuest: "Publica una missió nova",
    postNotFound: "Publicació no trobada.",
    postOptions: "Opcions de la publicació",
    postPinnedToTopOfFeed: "Publicació fixada a la part superior del canal",
    postPinned: "Publicació fixada.",
    postScheduledForAutomaticPublishing: "Publicació programada per a la publicació automàtica.",
    postUpdated: "Publicació actualitzada.",
    posting: "Publicant...",
    posts: "Publicacions",
    prev: "Anterior",
    previousDate: "Data anterior",
    previousDay: "Dia anterior",
    previousMonth: "Mes anterior",
    privateApprovalCode: "Privat (Aprovació / Codi)",
    privateFollowingList: "Llista de seguiment privada",
    privateVideos: "Vídeos privats",
    profileAndChannelUpdated: "Perfil i canal actualitzats!",
    publicInstantJoin: "Públic (Unió instantània)",
    publicOpenForum: "Públic • Fòrum obert",
    publicVideos: "Vídeos públics",
    publish: "Publica",
    publishEvent: "Publica l’esdeveniment",
    publishFailed: "La publicació ha fallat",
    publishRequest: "Sol·licitud de publicació",
    questBoard: "Tauler de missions",
    questClaimReleased: "Reclamació de la missió alliberada.",
    questClaimedSubmitYourTrack: "Missió reclamada! Envia la teva pista.",
    questRequestPublished: "Sol·licitud de missió publicada!",
    quoteRepostPublished: "Republicació amb cita publicada!",
    ratingScoreMustBeBetween1: "La puntuació ha d’estar entre 1 i 10.",
    ratings: "valoracions",
    recentConversations: "Converses recents",
    recentlyAdded: "Afegits recentment",
    recentlyFollowed: "Seguits recentment",
    recentlySubscribed: "Subscrits recentment",
    referenceVideoNotFoundInDatabase: "Vídeo de referència no trobat a la base de dades.",
    refreshMemories: "Actualitza els records",
    rejectionNote: "Nota de rebuig:",
    relatedZone: "Zona relacionada",
    releaseCalendar: "Calendari d’estrenes",
    releaseScheduleNotFound: "Calendari d’estrenes no trobat.",
    release: "Estrena:",
    released: "Estrenat",
    remind: "Recorda",
    remindMe: "Recorda-m’ho",
    reminded: "Recordatori activat",
    reminderEnabledYouWillBeNotified: "Recordatori activat! T’avisarem quan s’estreni.",
    reminderRemoved: "Recordatori eliminat.",
    reminderTurnedOff: "Recordatori desactivat.",
    removeAttachedVideo: "Suprimeix el vídeo adjunt",
    removeFromHistory: "Suprimeix de l’historial",
    removeFromHistory_2: "Suprimeix de l’historial",
    removeLink: "Suprimeix l’enllaç",
    removeNewImage: "Suprimeix la imatge nova",
    removeOption: "Suprimeix l’opció",
    removedFromWatchHistory: "Suprimit de l’historial de visualització",
    removedFromWatchLater: "Suprimit de Mira-ho més tard",
    reply: "Respon",
    replyAdded: "Resposta afegida",
    replyToMessage: "Respon al missatge",
    replyingTo: "Responent a",
    reportCircle: "Denuncia el cercle",
    reportMessage: "Denuncia el missatge",
    reportPost: "Denuncia la publicació",
    repost: "Republica",
    repostPreview: "Previsualització de la republicació",
    repostedToFeed: "Republicat al canal!",
    requestDeclined: "Sol·licitud rebutjada.",
    requestNotFound: "Sol·licitud no trobada.",
    requestToJoin: "Sol·licita unir-t’hi",
    resetDraft: "Restableix l’esborrany",
    resetDraft_2: "Restableix l’esborrany",
    resumeHistory: "Reprèn l’historial",
    rsvpCancelled: "Confirmació d’assistència cancel·lada.",
    rules1PerLine: "Normes (1 per línia)",
    saveChanges: "Desa els canvis",
    saveChannelToCategory: "Desa el canal a la categoria",
    saveChannelTo: "Desa el canal a...",
    saveToWatchLater: "Desa a Mira-ho més tard",
    savedOffline: "Desat sense connexió",
    savedPlaylistsArePrivate: "Les llistes de reproducció desades són privades",
    savedTitles: "Títols desats",
    savedToWatchLater: "Desat a Mira-ho més tard",
    scheduleAsTimeCapsuleConfidentialUntil: "Programa com a càpsula del temps (Confidencial fins al desbloqueig)",
    schedulePost: "Programa la publicació",
    scheduleRelease: "Programa l’estrena",
    scheduleWatchParty: "Programa una Watch Party",
    searchCategories: "Cerca categories",
    searchCategories_2: "Cerca categories...",
    searchCategory: "Cerca una categoria",
    searchCircleNameOrTopic: "Cerca el nom del cercle o #tema...",
    searchConversations: "Cerca converses",
    searchConversations_2: "Cerca converses...",
    searchInChat: "Cerca al xat",
    searchKurotubeVideosToAttach: "Cerca vídeos de KuroTube per adjuntar...",
    searchMessagesOrVideoTitles: "Cerca missatges o títols de vídeos...",
    searchNameOrUsername: "Cerca un nom o @nom d’usuari...",
    searchPosts: "Cerca publicacions",
    searchPostsOrTopics: "Cerca publicacions o temes...",
    searchSeriesOrTag: "Cerca sèries o #etiquetes...",
    searchUsersToDm: "Cerca usuaris per enviar un MD...",
    searchVideoOrLanguage: "Cerca un vídeo o un idioma...",
    searchVideoTitle: "Cerca el títol del vídeo...",
    searchVideoTitlesOrCreatorsIn: "Cerca títols de vídeos o creadors a l’historial...",
    seasonNotFound: "Temporada no trobada.",
    seasonTitleIsRequired: "El títol de la temporada és obligatori.",
    seasonsArchiveWatchlist: "Arxiu de temporades i llista de seguiment",
    selectAVideoForWatchParty: "Selecciona un vídeo per a la Watch Party.",
    selectAtLeast1OtherMember: "Selecciona com a mínim 1 altre membre per crear un xat de grup.",
    selectOrStartAChat: "Selecciona o inicia un xat",
    selectVideo: "Selecciona un vídeo",
    sendMessage: "Envia un missatge",
    sendRealTime1On1: "Envia missatges en temps real 1 a 1 o crea grups de fins a 50 membres amb compartició de vídeos de KuroTube.",
    sendRoomMessage: "Envia un missatge a la sala",
    seriesCatalog: "Catàleg de sèries",
    seriesNotFound: "Sèrie no trobada.",
    seriesSpotlight: "SÈRIE DESTACADA",
    seriesTitleIsRequired: "El títol de la sèrie és obligatori.",
    seriesLevelDiscussionIsSeparateFrom: "El debat de nivell de sèrie és independent dels comentaris d’episodis individuals i del danmaku.",
    shareAClipAnimeTheoryOr: "Comparteix un clip, una teoria d’anime o la teva propera actualització...",
    shareAPreviewTheoryOrNext: "Comparteix una vista prèvia, una teoria o la propera actualització...",
    shareAnnouncementsProductionClipsOrQuestions: "Comparteix anuncis, clips de producció o preguntes...",
    shareLink: "Comparteix l’enllaç",
    shareMemoryCard: "Comparteix la targeta de record",
    sharePost: "Comparteix la publicació",
    shareTheoriesOrSeriesLevelReview: "Comparteix teories o una ressenya de nivell de sèrie...",
    shareToDynamicPostsFeed: "Comparteix al canal dinàmic de publicacions",
    shareVideoLink: "Comparteix l’enllaç del vídeo",
    shareVideoToChatPost: "Comparteix el vídeo al xat / publicació",
    showAllCategories: "Mostra totes les categories",
    showOrHideSceneStrip: "Mostra o amaga la tira d’escenes",
    shows: "Programes",
    signInToClaimRequests: "Inicia la sessió per reclamar sol·licituds.",
    signInToCreateAPlaylist: "Inicia la sessió per crear una llista de reproducció.",
    signInToCreateASubtitle: "Inicia la sessió per crear una sol·licitud de subtítols / doblatge.",
    signInToDiscussThisSeries: "Inicia la sessió per debatre aquesta sèrie.",
    signInToEnableReleaseReminders: "Inicia la sessió per activar els recordatoris d’estrena.",
    signInToExportFollowedSeries: "Inicia la sessió per exportar el calendari de sèries seguides.",
    signInToFollowThisSeries: "Inicia la sessió per seguir aquesta sèrie.",
    signInToLikePosts: "Inicia la sessió per agradar publicacions.",
    signInToManageYourWatchlist: "Inicia la sessió per gestionar la teva llista de seguiment",
    signInToMarkEpisodeProgress: "Inicia la sessió per marcar el progrés dels episodis.",
    signInToRateThisSeries: "Inicia la sessió per valorar aquesta sèrie.",
    signInToReviewContributions: "Inicia la sessió per revisar contribucions.",
    signInToSave: "Inicia la sessió per desar",
    signInToSaveToWatch: "Inicia la sessió per desar a Mira-ho més tard",
    signInToSaveToYour: "Inicia la sessió per desar a la teva llista de seguiment.",
    signInToSendVideosTo: "Inicia la sessió per enviar vídeos a xats directes o de grup.",
    signInToSharePosts: "Inicia la sessió per compartir publicacions.",
    signInToUpvoteRequests: "Inicia la sessió per votar a favor de sol·licituds.",
    signInToUpvote: "Inicia la sessió per votar a favor.",
    signInToViewFollowedChannels: "Inicia la sessió per veure els canals seguits",
    signInToVoteInPolls: "Inicia la sessió per votar a les enquestes.",
    signInToYourKurotubeAccount: "Inicia la sessió al teu compte de KuroTube per enviar missatges directes i unir-te a xats de grup en temps real.",
    simulcastReleaseCalendar: "Calendari d’estrenes en simulcast",
    slowModeSeconds: "Mode lent (segons)",
    sortBy: "Ordena per",
    start1On1Chat: "Inicia un xat 1 a 1",
    startWatchingAnyVideoOrShort: "Comença a mirar qualsevol vídeo o Short: la teva activitat apareixerà aquí mateix.",
    startsAt: "Comença a les",
    subProfileWithKidFriendlyContent: "Subperfil amb filtre de contingut apte per a infants",
    submitTrack: "Envia la pista",
    subscriptionOptions: "Opcions de subscripció",
    subscriptionsExportedToOpml: "Subscripcions exportades a OPML",
    subscriptionsFeed: "Canal de subscripcions",
    subtitleDubbingQuestBoard: "Tauler de missions de subtítols i doblatge",
    subtitleFileHasNoValidDialogue: "El fitxer de subtítols no conté indicacions de diàleg vàlides.",
    subtitleFormatMustBeVttSrt: "El format dels subtítols ha de ser .vtt, .srt o .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Toca qualsevol data destacada per consultar les estrenes",
    tapCardForProfileFullCatalog: "Toca la targeta per veure el perfil i el catàleg complet",
    targetEpisode: "Episodi de destinació",
    targetUserNotFound: "Usuari de destinació no trobat.",
    targetVideo: "Vídeo de destinació",
    targetVideoNotFound: "Vídeo de destinació no trobat.",
    tellViewersAboutYourChannelAnd: "Explica als espectadors el teu canal i el calendari de pujades...",
    the15MinutePostEditWindow: "La finestra de 15 minuts per editar la publicació ha caducat.",
    theAccountOwnerHasHiddenSaved: "El propietari del compte ha amagat les llistes de reproducció desades segons les seves preferències de privadesa.",
    theChannelOwnerHasTemporarilyDisabled: "El propietari del canal ha desactivat temporalment les publicacions dels seguidors.",
    theCreatorDisabledCommunityContributionsFor: "El creador ha desactivat les contribucions de la comunitat per a aquest vídeo.",
    thisRequestHasAlreadyBeenFulfilled: "Aquesta sol·licitud ja s’ha satisfet.",
    thisUserDoesNotAcceptIncoming: "Aquest usuari no accepta missatges entrants.",
    timeCapsule: "Càpsula del temps",
    timeCapsuleMode: "Mode càpsula del temps",
    timeCapsuleUnlockTime: "Hora de desbloqueig de la càpsula del temps",
    timeCapsuleCommentContentIsLocked: "El contingut del comentari de la càpsula del temps està bloquejat fins a l’hora de desbloqueig.",
    today: "AVUI",
    toggleWatchlist: "Activa o desactiva la llista de seguiment",
    tomorrow1200: "Demà 12:00",
    tonight1900: "Aquesta nit 19:00",
    topComments: "Comentaris destacats",
    topRated: "Millor valorats",
    topic: "Tema",
    topicTag: "Etiqueta de tema",
    totalEpisodes: "Episodis totals",
    trackType: "Tipus de pista",
    translateComment: "Tradueix el comentari",
    tryChangingYourSearchKeywordsOr: "Prova de canviar les paraules clau de cerca o de seleccionar el filtre \"Tots\".",
    unableToOpenConversation: "No s’ha pogut obrir la conversa.",
    unableToOpenDmConversation: "No s’ha pogut obrir la conversa de MD.",
    unclaim: "Allibera",
    unfollow: "Deixa de seguir",
    unfollowedSeries: "Sèrie deixada de seguir.",
    unsupportedFormatChoosePngJpgJpeg: "Format no compatible. Tria .png, .jpg, .jpeg, .heic o .gif",
    upTo9Images: "Fins a 9 imatges",
    uploadImage: "Puja una imatge",
    user: "Usuari",
    videoFeed: "Canal de vídeos",
    videoLinkCopied: "Enllaç del vídeo copiat!",
    videoOptions: "Opcions del vídeo",
    videoRemovedFromWatchHistory: "Vídeo suprimit de l’historial de visualització.",
    videoSentToNewChat: "Vídeo enviat a un xat nou!",
    videoSharedToConversation: "Vídeo compartit a la conversa!",
    videoSharedToDynamicPostsFeed: "Vídeo compartit al canal dinàmic de publicacions!",
    videosYouSavedToWatchLater: "Vídeos que has desat per mirar més tard.",
    videosYouWatchWillAutomaticallyAppear: "Els vídeos que miris apareixeran automàticament aquí.",
    viewChannel: "Mostra el canal →",
    viewFullWeeklySchedule: "Mostra el calendari setmanal complet",
    viewKurowrapped: "Mostra KuroWrapped",
    viewPlaylist: "Mostra la llista de reproducció",
    viewPlaylistDetails: "Mostra els detalls de la llista de reproducció",
    viewSeries: "Mostra la sèrie",
    viewVideo: "Mostra el vídeo",
    viewVideoFeed: "Mostra el canal de vídeos",
    viewer: "espectador",
    viewingFollowersList: "S’està veient la llista de seguidors",
    visual: "Visual:",
    vote: "Vota",
    votes: "vots",
    votes_2: "Vots",
    watchHistory: "Historial de visualització",
    watchHistoryIsEmpty: "L’historial de visualització és buit",
    watchHistoryRecordingPaused: "La gravació de l’historial de visualització s’ha posat en pausa.",
    watchHistoryRecordingResumed: "La gravació de l’historial de visualització s’ha reprès.",
    watchParty: "Watch Party",
    watchPartyEventTitleIsRequired: "El títol de l’esdeveniment Watch Party és obligatori.",
    watchPartyScheduleCreated: "Programació de la Watch Party creada!",
    watchSeries: "Mira la sèrie",
    watching: "Mirant",
    watchlist: "Llista de seguiment",
    watchlistCompletion: "Completitud de la llista de seguiment",
    watchlistStatus: "Estat de la llista de seguiment",
    watchlistStatus_2: "Estat de la llista de seguiment",
    watchlistUpdated: "Llista de seguiment actualitzada",
    whenYouWatchAnimeCreateHighlight: "Quan miris anime, creïs clips destacats o desbloquegis insígnies avui, aquests moments reapareixeran en aquesta data l’any vinent.",
    wordFilterCommaSeparated: "Filtre de paraules (separades per comes)",
    words: "paraules",
    writeAConfidentialMessageForThe: "Escriu un missatge confidencial per al futur...",
    writeAMessageOrAttachMedia: "Escriu un missatge o adjunta contingut multimèdia primer.",
    writeAMessageAttachAnImage: "Escriu un missatge, adjunta una imatge o tria un vídeo per enviar.",
    writeAMessage: "Escriu un missatge...",
    writeAReply: "Escriu una resposta...",
    writeYourPostContentFirst: "Escriu primer el contingut de la teva publicació",
    yesterday: "Ahir",
    you: "Tu",
    youAreBannedFromThisCircle: "Estàs expulsat d’aquest cercle.",
    youAreNotAMemberOf: "No ets membre d’aquesta conversa.",
    youCannotBlockOrMuteYour: "No pots bloquejar ni silenciar el teu propi compte.",
    youCannotEditThisMessage: "No pots editar aquest missatge.",
    youCannotMessageYourOwnAccount: "No pots enviar missatges al teu propi compte.",
    youDoNotHavePermissionTo: "No tens permís per editar sèries d’un altre creador.",
    youHaveNotSubmittedAnyContributions: "Encara no has enviat cap contribució.",
    youLeftTheCircle: "Has sortit del cercle.",
    yourAccountIsCurrentlyRestricted: "El teu compte està actualment restringit.",
    yourAccountIsSuspendedAndCannot: "El teu compte està suspès i no pot fer interaccions socials.",
    yourCategory: "La teva categoria",
    yourCustomPlaylistsAndWatchLater: "Les teves llistes de reproducció personalitzades i la col·lecció Mira-ho més tard.",
    yourRating110: "La teva valoració (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detectat",
    speakerLabelsDetected: " • Etiquetes de parlant detectades",
    areAutoDetected: " es detecten automàticament).",
    atOnce: " alhora.",
    selectChannelVideo: "-- Selecciona un vídeo del canal --",
    optional: "(Opcional)",
    addEpisodeToSeason: "+ Afegeix un episodi a la temporada",
    addOption: "+ Afegeix una opció",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: emissió en directe de baixa latència directament des de la càmera amb fitxes de sala per creador.",
    msg_100Standard: "100 (Estàndard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live o Livepeer Studio: ingereix fluxos RTMP des d’aplicacions OBS / mòbils i distribueix URL HLS (.m3u8) al reproductor de KuroTube.",
    msg_250Strict: "250 (Estricte)",
    msg_3MeanwhileUseThePremiereFeature: "3. Mentrestant, utilitza la funció Premiere de dalt per a watch parties sincronitzades amb sala d’espera i xat en directe real.",
    msg_30QuickTest: "30 (Prova ràpida)",
    aRevokedApiKeyCannotBe: "No es pot girar una clau API revocada. Crea una clau nova.",
    aRevokedWebhookCannotBeRe: "No es pot tornar a activar un webhook revocat.",
    aBExperimentStarted: "Experiment A/B iniciat!",
    aBExperiments: "Experiments A/B",
    aBExperimentsTitleThumbnail: "Experiments A/B (Títol i miniatura)",
    aVDurationDelta: "Delta de durada A/V",
    accountSuspensionBan: "Suspensió del compte (Expulsió)",
    activeEventsOnVideo: "Esdeveniments actius al vídeo",
    activeThumbnailPreview: "Previsualització de la miniatura activa",
    addCard: "Afegeix una targeta",
    addChapter: "Afegeix un capítol",
    addCharacterVoiceActorMusicLocation: "Afegeix personatges, actors de veu, música, ubicació i detalls curiosos a la línia de temps",
    addDescription: "Afegeix una descripció",
    addDetails: "Afegeix detalls",
    addEndScreen: "Afegeix una pantalla final",
    addEventToTimeline: "Afegeix un esdeveniment a la línia de temps",
    addFromGallery: "Afegeix des de la galeria",
    addOption_2: "Afegeix una opció",
    addRecordingLocationAndChooseA: "Afegeix la ubicació de gravació i tria una zona de categoria de KuroTube",
    addShortsAudio: "Afegeix àudio de Shorts",
    addToPlaylist: "Afegeix a la llista de reproducció",
    addVideoInfoTrivia: "Afegeix informació i curiositats del vídeo",
    addVideoInteractions: "Afegeix interaccions al vídeo",
    addWebhookSubscription: "Afegeix una subscripció de webhook",
    additionalEvidenceNoteOptional: "Nota d’evidència addicional (Opcional)",
    adminOnly: "Només per a administradors.",
    ageRestriction18Only: "Restricció d’edat (només majors de 18 anys)",
    aiContentDisclosed: "Contingut d’IA divulgat",
    allAlbums: "Tots els àlbums",
    allChannelVideos: "Tots els vídeos del canal",
    allInteractionsDisabled: "Totes les interaccions desactivades",
    allTime: "Tot el temps",
    allVisibility: "Tota la visibilitat",
    allowCamera: "Permet la càmera",
    allowCameraAndMicrophoneAccessTo: "Permet l’accés a la càmera i al micròfon per començar a gravar Shorts.",
    allowCameraAndMicrophoneSoLive: "Permet la càmera i el micròfon perquè la vista prèvia en directe es mantingui activa.",
    allowEmbeddingEmbedOembed: "Permet la incrustació (Incrustació i oEmbed)",
    allowOtherCreatorsToUseAudio: "Permet que altres creadors utilitzin l’àudio o els clips per a remescles de Shorts.",
    allowPartnerCreatorsToCollaborateAnd: "Permet que els creadors associats col·laborin i enllacin aquest vídeo.",
    allowReactionBarAndFloatingReactions: "Permet la barra de reaccions i les reaccions flotants al llarg de la línia de temps del vídeo.",
    allowReactionDuets: "Permet duets de reacció",
    allowTheDislikeFeedbackButtonTo: "Permet que el botó de comentaris negatius aparegui a sota del reproductor.",
    allowThisVideoToBeEmbedded: "Permet que aquest vídeo s’incrusti en llocs externs mitjançant incrustació sense chrome, oEmbed i RSS.",
    allowViewersToCapturePngWebp: "Permet que els espectadors capturin fotogrames PNG/WebP o gravin bucles curts d’aquest vídeo.",
    allowViewersToClip560s: "Permet que els espectadors retallin segments de 5 a 60 s per compartir-los en una pàgina de clips.",
    allowViewersToRecordSideBy: "Permet que els espectadors gravin vídeos de reacció en paral·lel o en imatge sobre imatge amb crèdit a la font original.",
    allowViewersToSubmitCommunitySubtitles: "Permet que els espectadors enviïn subtítols comunitaris o pistes de doblatge per a aquest vídeo.",
    allowViewersToWriteAndDiscuss: "Permet que els espectadors escriguin i debatin a la secció de comentaris.",
    alreadyLiveAiredNow: "Ja en directe / Emès ara",
    alteredOrSyntheticAiContent: "Contingut d’IA alterat o sintètic",
    alternativeVideoResolution: "Resolució de vídeo alternativa",
    alternativeVideoTrackLabel: "Etiqueta de pista de vídeo alternativa",
    anAiUsageDisclosureLabelWill: "S’afegirà una etiqueta de divulgació d’ús d’IA als detalls del vídeo.",
    anIssueOccurredWhileLoadingThe: "S’ha produït un problema en carregar el tauler de KuroTube Studio.",
    analyticsTimeRange: "Interval de temps d’analítica",
    analyzingVideo: "S’està analitzant el vídeo...",
    anyoneCanDiscover: "Qualsevol el pot descobrir",
    apiWebhookUsageMetricsLiveData: "Mètriques d’ús d’API i webhooks (dades en directe)",
    apiKeyCreatedSaveItNow: "Clau API creada. Desa-la ara perquè només es mostra una vegada.",
    apiKeyName: "Nom de la clau API",
    apiKeyNameCannotBeEmpty: "El nom de la clau API no pot estar buit.",
    apiKeyNotFoundOrDoes: "Clau API no trobada o no et pertany.",
    apiKeyPermanentlyRevoked: "Clau API revocada permanentment.",
    apiKeyRotatedThePreviousKey: "Clau API girada. La clau anterior s’ha desactivat immediatament.",
    appealApproved: "Apel·lació aprovada",
    appealReason: "Motiu de l’apel·lació",
    appealReasonIsRequired: "El motiu de l’apel·lació és obligatori.",
    appealRecordNotFound: "Registre d’apel·lació no trobat.",
    appealSentToAdminModerationTeam: "Apel·lació enviada a l’equip de moderació d’administradors",
    appears: "Apareix",
    applyVisibility: "Aplica la visibilitat",
    applyWinner: "Aplica el guanyador",
    approvePublishCard: "Aprova i publica la targeta",
    approveShow: "Aprova i mostra",
    asset: "Recurs:",
    attachYourChannelVideoOptional: "Adjunta un vídeo del teu canal (opcional)",
    attributes: "Atributs",
    audience: "Públic",
    audienceRetentionCurvePerSecond: "Corba de retenció del públic (per segon)",
    audioDescriptionAd: "Audiodescripció (AD)",
    audioDescriptionAdTracksMustBe: "Les pistes d’audiodescripció (AD) han de ser de tipus àudio.",
    audioDubbingInstrumentalTrack: "Pista de doblatge / instrumental",
    audioDubbingLanguage: "Idioma del doblatge",
    audioDubbingTracks: "Pistes de doblatge",
    audioSyncOffsetMilliseconds: "Desplaçament de sincronització d’àudio en mil·lisegons",
    audioTrackLabel: "Etiqueta de pista d’àudio",
    audioTrackLabelEGEnglish: "Etiqueta de pista d’àudio (p. ex., doblatge en anglès / audiodescripció)",
    audio: "Àudio:",
    auditHistory: "Historial d’auditoria",
    authenticationScopes: "Autenticació i àmbits",
    authenticationIsRequiredToManageThe: "Cal autenticació per gestionar la Creator API.",
    autoSelectTimerSeconds: "Temporitzador de selecció automàtica (segons)",
    avgLatency: "Latència mitjana",
    avgViews: "visualitzacions mitjanes",
    avgWatch: "Visualització mitjana:",
    back1Second: "Torna 1 segon",
    backFromDescription: "Torna des de la descripció",
    backToStudioCameraGallery: "Torna a la càmera i galeria de l’estudi",
    backdrop: "Fons",
    bearerApiKeyForEndpointTest: "Clau API Bearer per a la prova de l’endpoint",
    bestPublishingHours: "Millors hores de publicació",
    blockDanmakuSender: "Bloca el remitent de danmaku",
    blockUser: "Bloca l'usuari",
    brandSponsorPartnerNameOptional: "Nom de la marca / soci patrocinador (opcional)",
    broadcastPremiereDetails: "Detalls de l'emissió i l'estrena",
    broadcastTitle: "Títol de l'emissió",
    broadcastTitleCannotBeEmpty: "El títol de l'emissió no pot estar buit.",
    broadcastVisibility: "Visibilitat de l'emissió",
    browserWebviewWebrtcSupport: "Compatibilitat del navegador/WebView amb WebRTC:",
    bulkChangeVisibility: "Canvia la visibilitat en bloc",
    bulkChangeZone: "Canvia la zona en bloc",
    by: "Per",
    calloutText: "Text destacat",
    calls: "trucades",
    cameraHidden: "Càmera oculta",
    cameraIsNotReadyEnableCamera: "La càmera no està a punt. Activa el permís de la càmera per gravar.",
    camera: "Càmera:",
    cancelCheck: "Cancel·la la comprovació",
    cancelEdit: "Cancel·la l'edició",
    cancelTimer: "Cancel·la el temporitzador",
    cannotRotateTheSecretOnA: "No es pot rotar el secret d'un webhook revocat.",
    cardTargetVideo: "Vídeo de destinació de la targeta",
    cardsEndScreens: "Targetes i pantalles finals",
    changeSchedule: "Canvia la programació",
    channelAnalytics: "Analítica del canal",
    chapter: "Capítol",
    chapterEditorTimeline: "Editor de capítols (línia de temps)",
    chapterMarker: "Marcador de capítol",
    chapterName: "Nom del capítol",
    chapterTitle: "Títol del capítol",
    checkCancelledYouCanRetryAnytime: "Comprovació cancel·lada. Pots tornar-ho a provar en qualsevol moment sense perdre els canvis de l'esborrany.",
    checkVideoQualityBeforePublishing: "Comprova la qualitat del vídeo abans de publicar",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Comprova les metadades, la miniatura, la superposició/velocitat dels subtítols, els fotogrames foscos del vídeo i els nivells d'àudio al dispositiu abans de publicar. Només els problemes crítics bloquegen la publicació; els esborranys privats sempre es poden desar.",
    choiceOptions24Options: "Opcions d'elecció (2–4 opcions)",
    chooseARecordingLimitFrom15: "Tria un límit de gravació d'entre 15 i 180 segons",
    chooseAVideoFrameOrUpload: "Tria un fotograma del vídeo o puja una imatge personalitzada",
    chooseFileFromDevice: "Tria un fitxer del dispositiu...",
    chooseMp3AudioFromDevice: "Tria MP3 / àudio del dispositiu",
    chunkedUploadQueue: "Cua de pujada per fragments",
    cleanChannelStatus: "Estat net del canal",
    clearLanguageSearch: "Esborra la cerca d'idioma",
    clearLocation: "Esborra la ubicació",
    clicks: "Clics:",
    clipLinkCopied: "Enllaç del clip copiat!",
    clipPublished: "Clip publicat!",
    clipTitle: "Títol del clip",
    closeAudioPicker: "Tanca el selector d'àudio",
    closeBroadcastDetails: "Tanca els detalls de l'emissió",
    closeDurationModal: "Tanca el quadre de durada",
    closeKurotubeStudio: "Tanca KuroTube Studio",
    closeLiveBroadcast: "Tanca l'emissió en directe",
    closeLiveModal: "Tanca el quadre en directe",
    closePost: "Tanca la publicació",
    closeShortsCamera: "Tanca la càmera de Shorts",
    collaboration: "Col·laboració",
    collaborationCommentsClipsReactionDuetRemix: "Col·laboració, comentaris, clips, duet de reacció, remescla i danmaku",
    commaSeparatedTagsAnimeAction: "Etiquetes separades per comes (Anime, Acció...)",
    commentModerationUpdated: "Moderació de comentaris actualitzada",
    comments: "comentaris",
    comments_2: "Comentaris",
    community: "Comunitat",
    communityViewerPermissions: "Permisos de la comunitat i dels espectadors",
    communityContributionReviewQueue: "Cua de revisió de contribucions de la comunitat",
    communityContributionsSubDub: "Contribucions de la comunitat (sub i doblatge)",
    communityGuidelinesViolation: "Infracció de les normes de la comunitat",
    communityPostPublished: "Publicació de la comunitat publicada",
    communityPostPublished_2: "Publicació de la comunitat publicada!",
    confirmReject: "Confirma el rebuig",
    connectingDeviceCamera: "Connectant la càmera del dispositiu...",
    connectingLiveCamera: "Connectant la càmera en directe...",
    contentIsIntendedForGeneralAudiences: "El contingut està destinat a un públic general, adolescents o adults.",
    contributionRejectedWithReasonSentTo: "Contribució rebutjada amb el motiu enviat a qui l'ha enviada.",
    contributor: "Col·laborador:",
    controlWhoCanSeeThisVideo: "Controla qui pot veure aquest vídeo",
    copiedToClipboard: "Copiat al porta-retalls",
    copy: "Copia",
    copyClipLink: "Copia l'enllaç del clip",
    copyCurl: "Copia cURL",
    copyTheLinkAboveManually: "Copia l'enllaç de dalt manualment.",
    correct: "Correcte",
    couldNotDecodeInThisBrowser: "No s'ha pogut descodificar en aquest navegador",
    coverImageUrl: "URL de la imatge de portada",
    createATitleTypeToMention: "Crea un títol (escriu @ per mencionar un canal)",
    createAVertical916Upload: "Crea una pujada vertical 9:16",
    createClip: "Crea un clip",
    createClip560s: "Crea un clip (5–60 s)",
    createCommunityPost: "Crea una publicació de la comunitat",
    createNewApiKey: "Crea una clau d'API nova",
    createNewPlaylist: "Crea una llista de reproducció nova",
    createNewSeries: "Crea una sèrie nova",
    createPost: "Crea una publicació",
    creating: "S'està creant...",
    creatorApiRestEndpointTester: "Provador d'endpoints REST de l'API de creador",
    creatorApiWebhooksIntegrationAnalytics: "API de creador, webhooks i analítica d'integració",
    creatorChannelNotFoundForThis: "No s'ha trobat cap canal de creador per a aquest compte.",
    creatorOriginalWork: "Obra original del creador",
    creatorStudioMenu: "Menú de Creator Studio",
    critical: "Crític",
    criticalIssuesFoundDuringPreFlight: "S'han trobat problemes crítics durant la comprovació prèvia al vol.",
    customThumbnailPngJpgWebp: "Miniatura personalitzada (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Moderació de danmaku actualitzada",
    decisionPointBranch: "Punt de decisió (branca)",
    decisionTypeToAppeal: "Tipus de decisió que es vol recórrer",
    declarePaidSponsorshipsOrBrandPartnerships: "Declara patrocinis pagats o col·laboracions amb marques",
    defaultPublicationZone: "Zona de publicació per defecte",
    deleteCard: "Suprimeix la targeta",
    deleteChapter: "Suprimeix el capítol",
    deleteCommunityPost: "Suprimeix la publicació de la comunitat",
    deleteEndScreen: "Suprimeix la pantalla final",
    deletePlaylist: "Suprimeix la llista de reproducció",
    deletePost: "Suprimeix la publicació",
    deleteSelected: "Suprimeix els seleccionats",
    deleteSeries: "Suprimeix la sèrie",
    deleteVideo: "Suprimeix el vídeo",
    delta: "Delta",
    devicePhoto: "Foto del dispositiu",
    directViewersToOtherEpisodesOr: "Adreça els espectadors a altres episodis o vídeos del teu canal",
    disableC: "Desactiva C",
    displayFloatingLiveCommentsDirectlyOver: "Mostra els comentaris en directe flotants directament sobre el reproductor de vídeo.",
    doNotAttachAVideo: "No adjuntis cap vídeo",
    doesNotMeetTrackQualityStandards: "No compleix els estàndards de qualitat de la pista.",
    donTShowThisVideoTo: "No mostris aquest vídeo als espectadors menors de 18 anys.",
    draft: "ESBORRANY",
    draftHidden: "Esborrany (ocult)",
    draftSaved: "Esborrany desat",
    dragClipEnd: "Arrossega el final del clip",
    dragClipStart: "Arrossega l'inici del clip",
    dragTheScrubberToPreviewLyrics: "Arrossega el cursor per previsualitzar el temps de la lletra...",
    dubbedAlternativeVersion: "Versió doblada / alternativa",
    eGOriginalWorkLicensePermission: "p. ex., permís de llicència de l'obra original o context del clip",
    edit: "Edita",
    editApprove: "Edita i aprova",
    editApproveXRaySuggestion: "Edita i aprova el suggeriment de X-Ray",
    editTracks: "Edita i pistes",
    editStreamDetails: "Edita els detalls de l'emissió",
    editThumbnail: "Edita la miniatura",
    editVideoThumbnail: "Edita la miniatura del vídeo",
    editXRayCard: "Edita la targeta de X-Ray",
    effects: "Efectes",
    enableADisclosureLabelIfVisuals: "Activa una etiqueta de divulgació si els visuals, les veus o les escenes realistes s'han generat amb IA.",
    enableCameraMicrophone: "Activa la càmera i el micròfon",
    enableIfTheVideoCoversPlot: "Activa-ho si el vídeo tracta finals argumentals; els espectadors amb la protecció contra espòilers activada rebran un avís abans de veure vista prèvia o comentaris.",
    end: "Final",
    endScreenTargetVideo: "Vídeo de destinació de la pantalla final",
    endScreens: "Pantalles finals",
    endpointsCopyExamples: "Endpoints i exemples per copiar",
    enterAtLeast2PollOptions: "Introdueix almenys 2 opcions d'enquesta.",
    enterBroadcastOrPremiereTitle: "Introdueix el títol de l'emissió o l'estrena...",
    episodeAddedToSeason: "Episodi afegit a la temporada!",
    episodeTitle: "Títol de l'episodi",
    errorsRateLimit: "Errors / límit de freqüència",
    eventType: "Tipus d'esdeveniment",
    events: "Esdeveniments:",
    exampleEpicClimaxBattleMoment: "Exemple: Moment de batalla clímax èpic!",
    exampleNewEpisodeQACasual: "Exemple: Preguntes i respostes del nou episodi, xat informal...",
    exampleStudioAnimediaId: "Exemple: ID de Studio Animedia",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explica per què s'hauria de reconsiderar aquesta decisió de moderació...",
    failedToAddEpisode: "No s'ha pogut afegir l'episodi.",
    failedToAddSeason: "No s'ha pogut afegir la temporada.",
    failedToApplyBulkAction: "No s'ha pogut aplicar l'acció en bloc.",
    failedToApplyWinner: "No s'ha pogut aplicar el guanyador.",
    failedToApproveContribution: "No s'ha pogut aprovar la contribució.",
    failedToCopyText: "No s'ha pogut copiar el text.",
    failedToCreateApiKey: "No s'ha pogut crear la clau d'API.",
    failedToCreateClip: "No s'ha pogut crear el clip.",
    failedToCreatePlaylist: "No s'ha pogut crear la llista de reproducció.",
    failedToCreateSeries: "No s'ha pogut crear la sèrie.",
    failedToCreateWebhook: "No s'ha pogut crear el webhook.",
    failedToDeletePlaylist: "No s'ha pogut suprimir la llista de reproducció.",
    failedToDeletePost: "No s'ha pogut suprimir la publicació.",
    failedToDeleteSeries: "No s'ha pogut suprimir la sèrie.",
    failedToDeleteTrack: "No s'ha pogut suprimir la pista.",
    failedToDeleteXRayCard: "No s'ha pogut suprimir la targeta de X-Ray.",
    failedToGenerateAiSubtitles: "No s'han pogut generar els subtítols amb IA.",
    failedToImportShortVideo: "No s'ha pogut importar el vídeo curt.",
    failedToLoadStudioApiData: "No s'han pogut carregar les dades de l'API de Studio.",
    failedToLoadStudioManagementData: "No s'han pogut carregar les dades de gestió de Studio.",
    failedToModerateComment: "No s'ha pogut moderar el comentari.",
    failedToModerateDanmaku: "No s'ha pogut moderar el danmaku.",
    failedToPrepareVideoDraft: "No s'ha pogut preparar l'esborrany del vídeo.",
    failedToProcessGalleryVideo: "No s'ha pogut processar el vídeo de la galeria.",
    failedToProcessSuggestion: "No s'ha pogut processar el suggeriment.",
    failedToProcessXRaySuggestion: "No s'ha pogut processar el suggeriment de X-Ray.",
    failedToPublishPost: "No s'ha pogut publicar la publicació.",
    failedToReachWebhookEndpointCheck: "No s'ha pogut arribar a l'endpoint del webhook (comprova CORS / la connectivitat del servidor).",
    failedToReadVideoFileMetadata: "No s'han pogut llegir les metadades del fitxer de vídeo.",
    failedToRejectContribution: "No s'ha pogut rebutjar la contribució.",
    failedToReorderCards: "No s'han pogut reordenar les targetes.",
    failedToRevokeApiKey: "No s'ha pogut revocar la clau d'API.",
    failedToRevokeWebhook: "No s'ha pogut revocar el webhook.",
    failedToRollbackToBaseline: "No s'ha pogut tornar a la línia base.",
    failedToRotateApiKey: "No s'ha pogut rotar la clau d'API.",
    failedToRotateWebhookSecret: "No s'ha pogut rotar el secret del webhook.",
    failedToRunPreFlightQa: "No s'ha pogut executar l'anàlisi multimèdia de control de qualitat previ al vol.",
    failedToSaveABExperiment: "No s'ha pogut desar l'experiment A/B.",
    failedToSaveInteractiveEvent: "No s'ha pogut desar l'esdeveniment interactiu.",
    failedToSaveLyrics: "No s'ha pogut desar la lletra.",
    failedToSaveReleaseSchedule: "No s'ha pogut desar la programació de llançament.",
    failedToSaveShortRecording: "No s'ha pogut desar la gravació de Short.",
    failedToSaveVideoChanges: "No s'han pogut desar els canvis del vídeo.",
    failedToSaveXRayCard: "No s'ha pogut desar la targeta de X-Ray.",
    failedToSaveXRayEdit: "No s'ha pogut desar l'edició de X-Ray.",
    failedToSubmitAppeal: "No s'ha pogut enviar el recurs.",
    failedToTriggerWebhookEvent: "No s'ha pogut activar l'esdeveniment del webhook.",
    failedToUpdateExperimentStatus: "No s'ha pogut actualitzar l'estat de l'experiment.",
    failedToUpdateStatus: "No s'ha pogut actualitzar l'estat.",
    failedToUpdateWebhookStatus: "No s'ha pogut actualitzar l'estat del webhook.",
    failedToUploadTrack: "No s'ha pogut pujar la pista.",
    failedToUploadVideoFile: "No s'ha pogut pujar el fitxer de vídeo.",
    filterAnalyticsVideo: "Filtra el vídeo d'analítica",
    filterAttachedTracksList: "Filtra la llista de pistes adjuntes",
    filterLanguages: "Filtra els idiomes...",
    filterThumbnailTranslationsList: "Filtra la llista de traduccions de miniatures",
    filterTracks: "Filtra les pistes...",
    filterVideoType: "Filtra el tipus de vídeo",
    filterVisibility: "Filtra la visibilitat",
    filters: "Filtres",
    fixSuggestion: "Suggeriment de correcció:",
    flip: "Gira",
    forward1Second: "Avança 1 segon",
    frameLoopCapture: "Captura de fotograma i bucle",
    frameSamplingUnsupportedCorsBlocked: "Mostreig de fotogrames no compatible / CORS bloquejat",
    generatingThumbnailSprite: "S'està generant la miniatura i l'sprite...",
    goLive: "Emets en directe",
    h: "h",
    heart: "Cor",
    hidden: "Ocult",
    hideDraft: "Amaga l'esborrany",
    homeCardPreview: "Vista prèvia de la targeta d'inici",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "He revisat els avisos no crítics següents i tot i així vull permetre la publicació d'aquest vídeo.",
    importLrcVttFileToPreview: "Importa un fitxer .LRC / .VTT per previsualitzar",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "En mode client WebView/SPA, els lliuraments HTTP POST a endpoints externs usen fetch directe i estan subjectes a la política CORS de l'endpoint de destinació. En desplegaments de Cloud Functions, els lliuraments s'executen de servidor a servidor sense límits CORS.",
    inVideoCards: "Targetes dins del vídeo",
    indonesianDubbing: "Doblatge en indonesi",
    integrationNameEGObsAutomation: "Nom de la integració (p. ex., automatització OBS)",
    interactiveEventSaved: "Esdeveniment interactiu desat!",
    interactiveTimelineEditor: "Editor interactiu de línia de temps",
    interactiveVideoBranchingQuizPoll: "Vídeo interactiu (ramificació, qüestionari, enquesta)",
    interactiveVideoAnalytics: "Analítica de vídeo interactiu",
    intro: "Introducció",
    invalidFile: "Fitxer no vàlid.",
    invalidShortVideoFormat: "Format de vídeo curt no vàlid.",
    isThisVideoMadeForKids: "Aquest vídeo està fet per a nens? (Obligatori)",
    issueApiKey: "Emets una clau d'API",
    jumpSec: "Salta (s)",
    kuroAnalytics: "Kuro Analytics",
    kurotubeCreator: "Creador de KuroTube",
    kurotubeCreatorChannel: "Canal de creador de KuroTube.",
    kurotubeGuest: "Convidat de KuroTube",
    kurotubeStudioEncounteredAnError: "KuroTube Studio ha trobat un error",
    kurotubeStudioManagementTools: "Eines de gestió de KuroTube Studio",
    kurotubeStudioModes: "Modes de KuroTube Studio",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio només mostra mètriques reals de les teves visualitzacions, temps de visualització, comentaris i subscripcions. Puja i mira els teus vídeos per començar a registrar telemetria.",
    kurotubeZoneCategory: "Zona / categoria de KuroTube",
    last30Days: "Últims 30 dies",
    last7Days: "Últims 7 dies",
    last90Days: "Últims 90 dies",
    lastUsed: "Últim ús:",
    licenseDistributionRights: "Drets de llicència i distribució",
    lighting: "Il·luminació",
    likes: "m'agrada",
    limit: "Límit",
    liveAudio: "Àudio en directe",
    liveInteractionModerationSyncedSettings: "Interacció en directe i moderació (paràmetres sincronitzats)",
    liveReadinessPremiereSchedule: "Preparació en directe i programació d'estrena",
    liveStreamingStatus: "Estat de l'emissió en directe",
    liveTelemetryStatisticalVerdict: "Telemetria en directe i veredicte estadístic",
    location: "Ubicació",
    locationContentZone: "Ubicació i zona de contingut",
    locationZone: "Ubicació • Zona",
    lyricsJapanese: "Lletra (japonès)",
    lyricsContentOrFileIsEmpty: "El contingut o el fitxer de la lletra està buit.",
    lyricsLabelEGRomajiEnglish: "Etiqueta de la lletra (p. ex., romaji + traducció a l'anglès)",
    lyricsLanguage: "Idioma de la lletra",
    lyricsTrackLabel: "Etiqueta de la pista de lletra",
    madeForKids: "Fet per a nens",
    madeSpecificallyForKids: "Fet específicament per a nens",
    mainThumbnail: "Miniatura principal",
    manageContentPlaylists: "Gestiona el contingut i les llistes de reproducció",
    manageInteractionsCollaboration: "Gestiona les interaccions i la col·laboració",
    manageSha256HashedApiKeys: "Gestiona claus d'API amb hash SHA-256, endpoints REST amb límit de freqüència i webhooks signats amb HMAC-SHA256.",
    manageStudio: "Gestiona Studio",
    markAsInstrumentalTrackFor1: "Marca com a pista instrumental (per al mode karaoke d'1 toc)",
    markAsSpoilerFollowsSpoilerGuard: "Marca com a espòiler (segueix les regles de la protecció contra espòilers)",
    markClipAsSpoiler: "Marca el clip com a espòiler",
    markThisVideoAsGreatFor: "Marca aquest vídeo com a ideal per practicar idiomes amb el mode d'estudi, la captura de vocabulari dels subtítols i el bucle de línies.",
    markVideoAsSpoilerHeavy: "Marca el vídeo com a ple d'espòilers",
    max3ThumbnailVariants2Title: "Màx. 3 variants de miniatura i 2 variants de títol • significació del 95% amb prova Z + protecció de retenció",
    maxRetries: "Màx. de reintents:",
    mediaMetadataCheckBeforePublishing: "Comprovació de multimèdia i metadades abans de publicar",
    mentionChannel: "Menciona el canal",
    messageCannotBeEmpty: "El missatge no pot estar buit.",
    mic: "Micròfon",
    microphoneMuted: "Micròfon silenciat",
    minSamplesVariant: "Mostres mín./variant:",
    moderationWarning: "Avís de moderació",
    more: "Més",
    moveDown: "Mou avall",
    moveUp: "Mou amunt",
    moveZone: "Mou la zona",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV o MKV • Obre automàticament la pantalla Afegeix detalls",
    multiPartSeries: "Sèrie de diverses parts",
    mute: "Silencia",
    muted: "Silenciat",
    myVideoContainsPaidPromotion: "El meu vídeo conté promoció pagada",
    newApiKeyShownOnceOnly: "Clau d'API nova (es mostra només una vegada)",
    newEpisodeDraftViaApi: "Esborrany d'episodi nou via API",
    newPlaylistName: "Nom de la llista nova",
    newPlaylistVisibility: "Visibilitat de la llista nova",
    newSeries: "Sèrie nova",
    newShort: "Short nou",
    newUpdateFromKurotubeStudio: "Actualització nova de KuroTube Studio!",
    newUpload: "Pujada nova",
    newUploadsAndInteractionsAreDisabled: "Les pujades i interaccions noves estan desactivades fins que un administrador aprovi el teu recurs.",
    newVideo: "Vídeo nou",
    noActiveABExperimentsYet: "Encara no hi ha experiments A/B actius. Obre l'editor de vídeo a Els meus vídeos per començar les proves de variants.",
    noApiKeysYetCreateYour: "Encara no tens claus d'API. Crea la primera clau a dalt per accedir als endpoints REST de creador.",
    noChaptersYetClickAddChapter: "Encara no hi ha capítols. Fes clic a Afegeix capítol per dividir els segments del vídeo.",
    noCommentsOnYourVideosYet: "Encara no hi ha comentaris als teus vídeos.",
    noCommunityPostsForYourChannel: "Encara no hi ha publicacions de la comunitat per al teu canal.",
    noCommunityXRaySuggestionsAwaiting: "No hi ha suggeriments de X-Ray de la comunitat pendents de revisió.",
    noCompletePlaybackSessionsYetTo: "Encara no hi ha sessions de reproducció completes per construir una corba de retenció. Mira un dels teus vídeos a la pàgina de visualització durant uns segons per registrar mostres reals.",
    noDanmakuOnYourVideosYet: "Encara no hi ha danmaku als teus vídeos.",
    noEndScreenVideoRecommendationsYet: "Encara no hi ha recomanacions de vídeo de pantalla final.",
    noIncomingContributionsForYourVideos: "Encara no hi ha contribucions entrants per als teus vídeos.",
    noInteractiveCardsScheduledAtAny: "Encara no hi ha targetes interactives programades a cap marca de temps.",
    noInteractiveEventsDecisionQuizPoll: "Encara no s'han registrat esdeveniments interactius (decisió/qüestionari/enquesta) ni respostes dels espectadors.",
    noInteractiveEventsYet: "Encara no hi ha esdeveniments interactius.",
    noMatchingChannelsFound: "No s'ha trobat cap canal coincident.",
    noPlaylistsYetCreateYourFirst: "Encara no hi ha llistes de reproducció. Crea la primera a sota.",
    noPremiereSchedulesYet: "Encara no hi ha estrenes programades",
    noRealAnalyticsDataYet: "Encara no hi ha dades d'analítica reals",
    noSavedPlaylistsYet: "Encara no hi ha llistes de reproducció desades.",
    noSessionRecordsInThisCategory: "Encara no hi ha registres de sessió en aquesta categoria.",
    noValidLyricsTimestampsFoundUse: "No s'han trobat marques de temps de lletra vàlides (fes servir el format LRC [mm:ss.xx] o VTT).",
    noValidSubtitleTimeCuesFound: "No s'han trobat senyals de temps de subtítols vàlids (admet VTT, SRT, ASS).",
    noVideosInThisFilter: "Cap vídeo amb aquest filtre",
    noVideosOnThisChannelYet: "Encara no hi ha vídeos en aquest canal",
    noWebhookEventDeliveriesYet: "Encara no hi ha lliuraments d'esdeveniments de webhook.",
    noXRayCardSuggestionsSubmitted: "Encara no s'ha enviat cap suggeriment de targeta de X-Ray per als teus vídeos.",
    noXRayCardsForThis: "Encara no hi ha targetes de X-Ray per a aquest vídeo.",
    noItIsNotMadeFor: "No, no està fet per a nens",
    nodeJsExpressWebhookHmacSha256: "Verificació HMAC-SHA256 de webhook amb Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Avisos no crítics reconeguts. El vídeo està a punt per publicar.",
    officialAnimatedSeries: "Sèrie animada oficial.",
    on: "ACTIVAT",
    onlyAdminsOrModeratorsCanExecute: "Només els administradors o moderadors poden executar accions de moderació.",
    onlyAdminsOrModeratorsCanProcess: "Només els administradors o moderadors poden processar recursos.",
    onlyTheSha256HashIs: "Només el hash SHA-256 es desa a la base de dades. Rota la clau si la perds.",
    openAnyVideoInTheContent: "Obre qualsevol vídeo a la pestanya de contingut o Edita i pistes i, després, defineix la visibilitat com a Programat / Estrena.",
    openQa: "Obre el control de qualitat",
    openWaitingRoom: "Obre la sala d'espera",
    option: "Opció",
    optionalImageUrlHttpsOr: "URL d'imatge opcional (https://... o ./...)",
    optionalLinkHttpsOrWatch: "Enllaç opcional (https://... o /watch/...)",
    orient: "Orienta",
    originalVideoLanguage: "Idioma original del vídeo",
    paidPromotionBrand: "Promoció pagada i marca",
    pasteYourBearerApiKeyKrt: "Enganxa la teva clau d'API Bearer (krt_live_...)",
    pathsCompleted: "camins completats",
    pause: "Pausa",
    paused: "En pausa",
    percentageOfViewersRetainedUpTo: "Percentatge d'espectadors retinguts fins a cada marca de temps segons mostres reals de reproducció.",
    personalizedAdsCertainFeaturesWillBe: "Els anuncis personalitzats i certes funcions estaran restringides per a la seguretat infantil.",
    pick: "Tria",
    pickAQuickPhotoOrUpload: "Tria una foto ràpida o puja des de la galeria:",
    pickDeviceVideo: "Tria un vídeo del dispositiu",
    pickVideoFromGalleryDeviceStorage: "Tria un vídeo de la galeria / l'emmagatzematge del dispositiu",
    playlistCreated: "Llista de reproducció creada",
    playlistDeleted: "Llista de reproducció suprimida",
    playlistNameEGEpisodes1: "Nom de la llista (p. ex., Col·lecció d'episodis 1-12)",
    playlistNameEGFavoriteAnime: "Nom de la llista (p. ex., Anime preferit 2026)",
    playlistTitleCannotBeEmpty: "El títol de la llista no pot estar buit.",
    playlistVisibility: "Visibilitat de la llista",
    pleaseSignInFirstToAccess: "Primer inicia la sessió per accedir a KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Primer escriu el motiu del teu recurs.",
    poll: "Enquesta",
    pollOptions: "Opcions de l'enquesta",
    popularChoicePaths: "Camins d'elecció populars:",
    post: "Publicació",
    postAttachment: "Adjunt de la publicació",
    postDeleted: "Publicació suprimida",
    practice: "Pràctica",
    practiceMode: "MODE PRÀCTICA",
    preFlightQaAnalysisCancelledVideo: "Anàlisi de control de qualitat previ al vol cancel·lada. L'esborrany del vídeo es manté segur.",
    preFlightQaCompletedWithSome: "Control de qualitat previ al vol completat amb alguns avisos no crítics.",
    preFlightQaReady: "Control de qualitat previ al vol a punt",
    prePublishPreFlightQa: "Control de qualitat previ al vol abans de publicar",
    premiereVideosFeatureACountdownWaiting: "Els vídeos d'estrena inclouen un compte enrere a la sala d'espera i xat en directe en temps real abans que comenci la reproducció.",
    premieresScheduledReleases: "Estrenes i llançaments programats",
    preparingAddDetailsScreen: "S'està preparant la pantalla Afegeix detalls...",
    preparingThumbnails: "S'estan preparant les miniatures...",
    preview: "Vista prèvia",
    previewFrom: "Vista prèvia des de",
    primaryThumbnailDefault: "Miniatura principal (per defecte)",
    private: "Privada",
    privateVideoDraftTitle: "Títol de l'esborrany de vídeo privat",
    privateDraft: "privat/esborrany",
    proposer: "Proponent:",
    public: "pública",
    public_2: "Pública",
    publicCommunityCircleFeed: "Públic • Canal de comunitat i cercle",
    publishClip: "Publica el clip",
    publishPost: "Publica la publicació",
    publishVideosToCompareReleaseHour: "Publica vídeos per comparar el rendiment de l'hora de llançament.",
    published: "Publicat",
    publishing: "S'està publicant...",
    qaReportIsStaleReRun: "L'informe de control de qualitat està desactualitzat • Torna a executar-lo abans de publicar",
    questionOrInteractiveChoicePrompt: "Pregunta o indicació d'elecció interactiva...",
    queueHistory: "Cua i historial",
    quizAccuracy: "Precisió del qüestionari:",
    quizAnswerExplanationShownAfterViewer: "Explicació de la resposta del qüestionari que es mostra després que l'espectador respongui...",
    quotaOnDeviceProcessing: "Quota i processament al dispositiu",
    range: "interval",
    range15180Seconds: "interval de 15–180 segons",
    rateLimitErrorSchemaWebhookHmac: "Límit de freqüència, esquema d'errors i verificació HMAC de webhook",
    reRunQa: "Torna a executar el control de qualitat",
    readyToEditDetails: "A punt per editar els detalls",
    readyToSaveOnUploadSave: "A punt per desar en pujar/desant",
    realMultiViewerLiveStreamingIs: "L'emissió en directe real amb diversos espectadors no se simula ni es falsifica en aquest entorn local de WebView perquè l'emissió RTMP/HLS o WebRTC requereix un servidor d'ingesta extern i un SFU/CDN.",
    realTimeAnalytics: "Analítica en temps real",
    realTimeDanmaku: "Danmaku en temps real",
    realTimeTimelineReactions: "Reaccions de la línia de temps en temps real",
    reason: "Motiu:",
    recentContent: "Contingut recent",
    recommendedProductionIntegrationOptions: "Opcions recomanades d'integració de producció:",
    recordingOutputIsEmptyMakeSure: "La sortida de la gravació està buida. Assegura't que la càmera estigui activa o importa un vídeo de la galeria.",
    redeliverySucceeded: "Rellançament correcte!",
    refreshAnalytics: "Actualitza l'analítica",
    regardlessOfYourLocationYouAre: "Independentment de la teva ubicació, estàs legalment obligat a complir la Llei de protecció de la privacitat en línia dels infants (COPPA) i les normes de la comunitat de KuroTube.",
    regardlessOfYourLocationYouRe: "Independentment de la teva ubicació, estàs legalment obligat a complir la Llei de protecció de la privacitat en línia dels infants (COPPA). Digues-nos si el teu contingut està fet per a nens.",
    regularVideo: "Vídeo normal",
    releaseScheduleAddedToCalendar: "Programació de llançament afegida al calendari!",
    reload: "Torna a carregar",
    reloadStudio: "Torna a carregar Studio",
    remixCreation: "Creació de remescla",
    removeAudio: "Suprimeix l'àudio",
    removeFromQueue: "Suprimeix de la cua",
    removeImage: "Suprimeix la imatge",
    removePoll: "Suprimeix l'enquesta",
    replace: "Substitueix",
    reportNotFound: "No s'ha trobat l'informe.",
    reselectFile: "Torna a seleccionar el fitxer",
    responses: "respostes",
    restrictCertainChatFeaturesPerCoppa: "Restringeix certes funcions de xat segons la política COPPA",
    resume: "Reprèn",
    retouch: "Retoca",
    retry: "Torna a provar",
    retryFailed: "El reintent ha fallat.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: espera segons quan es retorni HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Revisa els subtítols, els doblatges i els suggeriments de targetes d'informació de X-Ray de la comunitat abans de publicar-los a la pàgina de visualització.",
    reviewerNote: "Nota del revisor:",
    revoked: "Revocada",
    rollbackBaseline: "Torna a la línia base",
    rotate: "Gira",
    rotateSecret: "Rota el secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection disponible",
    runABTest: "Executa una prova A/B",
    running: "S'està executant...",
    s: "s",
    savePublishCard: "Desa i publica la targeta",
    savePublishLyricsTrack: "Desa i publica la pista de lletra",
    saveCardChanges: "Desa els canvis de la targeta",
    saveDraft: "Desa l'esborrany",
    saveNewSeries: "Desa la sèrie nova",
    savePlaylist: "Desa la llista",
    savePrivateDraft: "Desa l'esborrany privat",
    saveSchedule: "Desa la programació",
    saveSettings: "Desa els paràmetres",
    saveThisVideoToYourChannel: "Desa aquest vídeo a la col·lecció de llistes o sèries del teu canal",
    saveWebhook: "Desa el webhook",
    sceneContextDescription: "Descripció del context de l'escena...",
    schedulePremiere: "Programa i estrena",
    scheduleEpisodeRelease: "Programa el llançament de l'episodi",
    scheduleLatestVideoAsPremiere: "Programa l'últim vídeo com a estrena",
    scheduleNotSet: "Programació no definida",
    scheduled: "Programat",
    scheduledReleaseTime: "Hora de llançament programada",
    scheduledReleaseTime_2: "Hora de llançament programada",
    sdhDeafHohSfxSpeakers: "SDH (sords / amb pèrdua auditiva: [SFX] i parlants)",
    sdhTracksMustBeOfType: "Les pistes SDH han de ser de tipus subtítol.",
    searchAiCaptionTargetLanguage: "Cerca l'idioma de destinació dels subtítols d'IA...",
    searchOrTypeCityCountryE: "Cerca o escriu ciutat / país (p. ex., Tòquio, Japó)",
    searchVideoTitleOrZone: "Cerca el títol del vídeo o la zona...",
    searchingChannels: "S'estan cercant canals...",
    seasonsFor: "Temporades de",
    sec: "s",
    second: "Segon",
    secondsBeforeEnd: "Segons abans del final",
    select916ShortsVideo: "Selecciona un vídeo de Shorts 9:16",
    selectASeasonAndVideoFirst: "Primer selecciona una temporada i un vídeo.",
    selectAValidScheduledBroadcastTime: "Selecciona una hora d'emissió programada vàlida.",
    selectAnImageFilePngJpg: "Selecciona un fitxer d'imatge (PNG/JPG/WebP) per a la miniatura.",
    selectAnImageFilePngJpg_2: "Selecciona un fitxer d'imatge (PNG/JPG/WebP) per a la traducció de la miniatura.",
    selectAtLeastOneValidApi: "Selecciona almenys un àmbit de permís d'API vàlid.",
    selectAtLeastOneWebhookEvent: "Selecciona almenys un tipus d'esdeveniment de webhook.",
    selectAudience: "Selecciona l'audiència",
    selectFiles: "Selecciona fitxers",
    selectHd169VideoFile: "Selecciona un fitxer de vídeo HD / 16:9 del dispositiu",
    selectLanguageForThumbnailTranslation: "Selecciona l'idioma per a la traducció de la miniatura",
    selectManually: "Selecciona manualment",
    selectMultiPartEpisodes: "Selecciona episodis de diverses parts",
    selectRemovedVideo: "Selecciona un vídeo suprimit",
    selectRestEndpoint: "Selecciona un endpoint REST",
    selectVideoFile: "Selecciona un fitxer de vídeo",
    selectVideoFilesToUpload: "Selecciona els fitxers de vídeo que vols pujar",
    selected: "seleccionats",
    seriesDeleted: "Sèrie suprimida.",
    seriesId: "ID de la sèrie",
    seriesTitleEGAzureHorizon: "Títol de la sèrie (p. ex., Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Defineix com a estrena",
    setTitleVisibilityAndAudienceCompliance: "Defineix el títol, la visibilitat i el compliment d'audiència",
    setUpPremiereCountdown: "Configura el compte enrere de l'estrena",
    shareLatestEpisodeAnnouncementsOrGreet: "Comparteix anuncis de l'últim episodi o saluda els teus fans...",
    shareStreamLink: "Comparteix l'enllaç de l'emissió",
    shortSeriesSynopsis: "Sinopsi curta de la sèrie...",
    shortsVertical916: "Shorts (vertical 9:16)",
    shortsVideoDuration: "Durada del vídeo de Shorts",
    shortsVideoDurationSlider15To: "Control de durada del vídeo de Shorts de 15 a 180 segons",
    show: "Mostra",
    showComment: "Mostra el comentari",
    showCountdownLiveChatRoomBefore: "Mostra el compte enrere i la sala de xat en directe abans que es reprodueixi el vídeo.",
    showDanmaku: "Mostra el danmaku",
    showDislikeCount: "Mostra el recompte de «no m'agrada»",
    showLess: "Mostra menys",
    shownWhenAViewerSLanguage: "Es mostra quan l'idioma d'un espectador no té una miniatura localitzada.",
    sign: "SIGN",
    signInNow: "Inicia la sessió ara",
    signInToDeleteVideos: "Inicia la sessió per suprimir vídeos.",
    signInToKurotubeStudio: "Inicia la sessió a KuroTube Studio",
    signInToManageUploadQueues: "Inicia la sessió per gestionar les cues de pujada, el contingut de vídeo, l'analítica de retenció i les estrenes del canal.",
    signInToSubmitAnAppeal: "Inicia la sessió per enviar un recurs.",
    signLanguageInterpreterPip: "Intèrpret de llengua de signes (PiP)",
    signLanguageTracksMustBeOf: "Les pistes de llengua de signes han de ser de tipus vídeo.",
    someTracksFailedToUpload: "Algunes pistes no s'han pogut pujar.",
    splitEpisodeSegmentsSoViewersCan: "Divideix els segments de l'episodi perquè els espectadors puguin saltar als moments clau",
    standardDubbingAudio: "Doblatge / àudio estàndard",
    standardKurotubeLicense: "Llicència estàndard de KuroTube",
    standardSubtitles: "Subtítols estàndard",
    standardVideoVersion: "Versió de vídeo estàndard",
    start: "Inici",
    startSeconds: "Inici (segons)",
    startPart: "Part inicial",
    startTimeForChapter: "Hora d'inici del capítol",
    stop: "Atura",
    stopPracticeMode: "Atura el mode pràctica",
    stopShortsRecording: "Atura la gravació de Shorts",
    storageUsed: "Emmagatzematge utilitzat:",
    studioComplianceQuality: "Compliment i qualitat de Studio",
    studyFriendly: "Adequat per estudiar",
    studyFriendly_2: "Adequat per estudiar",
    submitModerationAppeal: "Envia un recurs de moderació",
    subtitleFileIsEmpty: "El fitxer de subtítols està buit.",
    subtitleLabel: "Etiqueta del subtítol",
    subtitleLabelAutoFilledByLanguage: "Etiqueta del subtítol (s'omple automàticament segons l'idioma)",
    subtitleLanguage: "Idioma dels subtítols",
    subtitlesVttSrtAssAiCaptions: "Subtítols (VTT / SRT / ASS) i subtítols d'IA",
    subtitlesAudio: "Subtítols i àudio",
    subtitlesLyricsAudioVideo: "Subtítols, lletra, àudio i vídeo",
    suchAsPaidProductPlacementSponsorships: "Com ara col·locació pagada de productes, patrocinis o avals.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Lletra sincronitzada i karaoke (LRC / LRC millorat / VTT)",
    tapUploadAboveToSelectA: "Toca Puja a dalt per seleccionar un vídeo i completar-ne els detalls de publicació.",
    targetAiSubtitleLanguage: "Idioma de destinació dels subtítols d'IA",
    tellViewersAboutYourVideoTimestamps: "Explica als espectadors sobre el teu vídeo, les marques de temps, els crèdits o les #etiquetes",
    testNewUploadEvent: "Prova l'esdeveniment new_upload",
    testThumbnailsTitlesWithStatisticalSignificance: "Prova miniatures i títols amb significació estadística",
    testTitlesAndThumbnails: "Prova títols i miniatures",
    theVideoOwnerDisabledClipCreation: "El propietari del vídeo ha desactivat la creació de clips per a aquest vídeo.",
    thereAreNoActiveWarningsOr: "No hi ha avisos actius ni sancions de moderació al teu compte.",
    thumbnailSubtitles: "Miniatura i subtítols",
    thumbnailBUrlData: "URL / dades de la miniatura B",
    thumbnailCUrlData: "URL / dades de la miniatura C",
    thumbnailTranslations: "Traduccions de miniatures",
    thumbnailVariantC: "Variant de miniatura C",
    time: "Hora:",
    timestampSeconds: "Marca de temps (segons)",
    titleEGFrierenSawanoHiroyuki: "Títol (p. ex., Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Experiment A/B de títol i miniatura",
    titleThumbnailABExperiments: "Experiments A/B de títol i miniatura",
    titleThumbnailRolledBackToBaseline: "Títol i miniatura tornats a la línia base.",
    titleThumbnailOrTrackListChanged: "El títol, la miniatura o la llista de pistes han canviat des de l'últim informe de control de qualitat. Torna a executar el control de qualitat abans de publicar per mantenir els resultats precisos.",
    to: "a",
    toHelpViewersDiscoverYourVideo: "per ajudar els espectadors a descobrir el teu vídeo.",
    topicBroadcastNote: "Tema / nota de l'emissió",
    totalCalls: "Total de trucades",
    totalDuration: "Durada total:",
    totalViews: "visualitzacions totals",
    trackRemoved: "Pista suprimida",
    trackVersionHistory: "Historial de versions de la pista",
    unlisted: "no llistat",
    unlisted_2: "No llistat",
    unpin: "Desfixa",
    unsupportedVideoFormat: "Format de vídeo no compatible.",
    upcomingEpisodeTitle: "Títol del pròxim episodi",
    upload: "Puja",
    upload1OrMultipleAudioDubs: "Puja 1 o diversos doblatges d'àudio",
    upload1OrMultipleVideoDub: "Puja 1 o diverses pistes de vídeo doblades",
    upload1OrMultipleVttSrt: "Puja 1 o diversos fitxers VTT / SRT / ASS",
    uploadFailed: "La pujada ha fallat",
    uploadFormat: "Format de pujada",
    uploadFromGallery: "Puja des de la galeria",
    uploadNow: "Puja ara",
    uploadSequentialAnimeTutorialEpisodes: "Puja episodis seqüencials d'anime / tutorials",
    uploadVideosViaTheUploadTab: "Puja vídeos mitjançant la pestanya Puja per gestionar-ne els detalls, els subtítols i les programacions de llançament aquí.",
    uploadingDetails: "S'estan pujant els detalls...",
    uploadingVideo: "S'està pujant el vídeo...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Les pujades es posen en pausa automàticament perquè el mode \"Puja només amb Wi-Fi\" està actiu.",
    uploadsAreSplitInto256Kb: "Les pujades es divideixen en fragments de 256 KB perquè puguin reprendre's amb seguretat si es perd la connexió. Les miniatures candidates i els sprites de cerca s'extreuen directament al dispositiu abans d'obrir la pantalla Afegeix detalls.",
    usage: "Ús:",
    useTheEditButtonOnEach: "Fes servir el botó d'edició de cada vídeo per gestionar la visibilitat, l'audiència COPPA, les mencions @canal al títol, les promocions pagades, els capítols de la línia de temps, els subtítols d'IA i les pantalles finals.",
    useTheSliderOrLeftRight: "Fes servir el control lliscant o les fletxes esquerra/dreta d'un marcador per desplaçar segons.",
    userIsNotAuthenticated: "L'usuari no està autenticat.",
    userNotFound: "Usuari no trobat.",
    variantBThumbnail: "Miniatura de la variant B",
    variantBTitleMax2Title: "Títol de la variant B (màx. 2 variants de títol en total)",
    versionHistory: "Historial de versions",
    viaInviteLinkOnly: "Només mitjançant enllaç d'invitació",
    videoCards: "Targetes de vídeo",
    videoChapters: "Capítols del vídeo",
    videoDeleted: "Vídeo suprimit",
    videoDescriptionUpTo10000Characters: "Descripció del vídeo de fins a 10000 caràcters",
    videoDetailsUploadedSaved: "Detalls del vídeo pujats i desats",
    videoDubbingTrackLanguageVersion: "Pista de doblatge de vídeo / versió d'idioma",
    videoDubbingTrackLanguage: "Idioma de la pista de doblatge de vídeo",
    videoDubbingTracks: "Pistes de doblatge de vídeo",
    videoFrameOptions: "Opcions de fotograma de vídeo",
    videoFrameSampling: "Mostreig de fotogrames de vídeo",
    videoLocation: "Ubicació del vídeo",
    videoMoodVibeMoodDiscovery: "Estat d'ànim / ambient del vídeo (descoberta per ambient)",
    videoMoodSpoilerProtectionAiLanguage: "Estat d'ànim del vídeo, protecció contra espòilers, IA, idioma i etiquetes",
    videoNotFound: "Vídeo no trobat.",
    videoPassedAllPreFlightQa: "El vídeo ha superat totes les comprovacions de control de qualitat previ al vol!",
    videoPreview: "Vista prèvia del vídeo",
    videoReadyCompleteDetailsBeforePublishing: "Vídeo a punt! Completa els detalls abans de publicar.",
    videoRemoval: "Supressió del vídeo",
    videoSyncOffsetMilliseconds: "Desplaçament de sincronització del vídeo en mil·lisegons",
    videoTagsCommaSeparatedMax20: "Etiquetes del vídeo (separades per comes, màx. 20)",
    videoTitleIsRequired: "El títol del vídeo és obligatori.",
    videoTitleMustBe100Characters: "El títol del vídeo ha de tenir 100 caràcters o menys.",
    videoTrackLabel: "Etiqueta de la pista de vídeo",
    videosCommentsCommunityPosts: "vídeos, comentaris i publicacions de la comunitat",
    viewAll: "Mostra-ho tot",
    viewerClipping: "Retall d'espectador",
    viewerSuggestions: "Suggeriments dels espectadors",
    viewers: "espectadors",
    views: "visualitzacions",
    visibility: "Visibilitat",
    warningHistoryAppealStatus: "Historial d'avisos i estat dels recursos",
    warnings: "Avisos",
    webhookCreatedCopyYourHmacSigning: "Webhook creat. Copia ara el teu secret de signatura HMAC.",
    webhookDeliveryLogNotFound: "No s'ha trobat el registre de lliurament del webhook.",
    webhookDeliveryLogsMax5Retries: "Registres de lliurament de webhooks (màx. 5 reintents + carta morta)",
    webhookEnabled: "Webhook activat.",
    webhookEndpointUrl: "URL de l'endpoint del webhook",
    webhookEndpointUrlIsInvalidOr: "La URL de l'endpoint del webhook no és vàlida o està bloquejada.",
    webhookHmacSigningSecretShownOnce: "Secret de signatura HMAC del webhook (es mostra només una vegada)",
    webhookName: "Nom del webhook",
    webhookNameEGDiscordRelay: "Nom del webhook (p. ex., relé de Discord)",
    webhookNameCannotBeEmpty: "El nom del webhook no pot estar buit.",
    webhookNotFound: "Webhook no trobat.",
    webhookRevoked: "Webhook revocat.",
    webhookSigningSecretRotated: "Secret de signatura del webhook rotat.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT desat en blob.",
    whatAreYouWorkingOnShare: "En què estàs treballant? Comparteix clips, enquestes o el teu últim llançament...",
    winningVariantAppliedToVideo: "Variant guanyadora aplicada al vídeo!",
    writeAClearRejectionReasonFor: "Escriu un motiu clar de rebuig per al col·laborador...",
    writeAMessageOrAttachA: "Primer escriu un missatge o adjunta una foto/vídeo.",
    writeFullEpisodeSynopsisKeyChapter: "Escriu la sinopsi completa de l'episodi, les marques de temps dels capítols clau, els crèdits musicals, els enllaços de referència o menciona canals col·laboradors amb @...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (fes servir com a clau d'idempotència)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: màxim de sol·licituds per minut per a la clau d'API",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: quota restant a la finestra activa",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: segons d'època quan es restableix la quota",
    xRayCardCategory: "Categoria de la targeta de X-Ray",
    xRayCardEditedPublished: "Targeta de X-Ray editada i publicada.",
    xRayCardUpdated: "Targeta de X-Ray actualitzada.",
    xRayInfoCards: "Targetes d'informació de X-Ray",
    xRayInfoCardsCommunitySuggestions: "Targetes d'informació de X-Ray i suggeriments de la comunitat",
    xRayPublishStatus: "Estat de publicació de X-Ray",
    xRaySuggestionEditedPublished: "Suggeriment de X-Ray editat i publicat.",
    xRaySuggestions: "Suggeriments de X-Ray",
    yesItIsMadeForKids: "Sí, està fet per a nens",
    youCanChoose1ImageFor: "Pots triar 1 imatge per a l'idioma seleccionat o seleccionar diversos fitxers anomenats ",
    youDoNotHaveAnySeries: "Encara no tens cap sèrie. Crea la primera a dalt!",
    youDoNotHavePermissionTo: "No tens permís per suprimir aquest vídeo.",
    youDoNotHavePermissionTo_2: "No tens permís per editar aquest vídeo.",
    yourAccountIsSuspendedBanned: "El teu compte està suspès (bandejat)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " comptes per gestionar l'alimentador de demostració, la moderació, els comentaris dels usuaris i la seguretat.",
    demoBadgeOnCards: "Insígnia \"DEMO\" a les targetes",
    demoBadgeShown: "Insígnia \"DEMO\" mostrada.",
    demoFiles: "Fitxers /demo/",
    accessDeniedAdminOnly: "Accés denegat • Només administradors",
    accountAppeal: "Recurs del compte",
    accountBanLifted: "S'ha aixecat el bandeig del compte.",
    actionReasonNoteForWarningBan: "Nota del motiu de l'acció (per a avís / bandeig)...",
    active: "Actiu",
    actor: "Actor:",
    addHomeBanner: "Afegeix un bàner d'inici",
    addShopItemVirtualCoins: "Afegeix un article de botiga (monedes virtuals)",
    adminConsole: "Consola d'administració",
    adminPermissionRequired: "Cal permís d'administrador",
    allDemoDocuments: "Tots els documents de demostració",
    andThe: "i el",
    appealApprovedAccountContentRestored: "Recurs aprovat i compte/contingut restaurat.",
    appealRejected: "Recurs rebutjat.",
    approve: "Aprova",
    approvedByAdmin: "Aprovat per l'administrador",
    auto: "Automàtic",
    avatarFrame: "Marc d'avatar",
    badgeEGNew: "Insígnia (p. ex., NOU)",
    badgeLabel: "Etiqueta de la insígnia",
    banAccount: "Bandeja el compte",
    banned: "BANDEJAT",
    bannerDeleted: "Bàner suprimit.",
    banners: "Bàners",
    bannersList: "Llista de bàners",
    browser: "Navegador:",
    coinPrice: "Preu en monedes",
    coinReward: "Recompensa en monedes",
    coinShopItemAdded: "Article de la botiga de monedes afegit!",
    coins: "Monedes",
    consumableItem: "Article consumible",
    cosmeticItemName: "Nom de l'article cosmètic...",
    create5FeaturedCreatorChannelsKagero: "Crea 5 canals de creadors destacats (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 vídeos originals (360p–4K, 24–240 FPS), 12 Shorts, doblatge opcional, subtítols VTT, capítols i danmaku.",
    createSeasonalEvent: "Crea un esdeveniment de temporada",
    daily: "Diari",
    dailyCheckIn: "Registre diari",
    danmakuStyle: "Estil de danmaku",
    deleteText: "Suprimeix",
    deleteAll: "Suprimeix-ho tot",
    deleteAllDemo: "Suprimeix tota la demo",
    deleteAllDemoData: "Vols suprimir totes les dades de demostració?",
    deleteDemo: "SUPRIMEIX LA DEMO",
    demoChannels: "Canals de demostració",
    demoDataGenerationCancelled: "Generació de dades de demostració cancel·lada.",
    demoDataStatus: "Estat de les dades de demostració",
    demoSeederQuickUploadModerationFeedback: "Alimentador de demostració, pujada ràpida, moderació, comentaris i seguretat.",
    demoVideos: "vídeos de demostració",
    description: "Descripció",
    device: "Dispositiu:",
    durationDays: "Durada (dies)",
    eventAccentColor: "Color d'accent de l'esdeveniment",
    eventDeleted: "Esdeveniment suprimit.",
    event: "Esdeveniment:",
    evidence: "Proves:",
    exampleKurotubeEpisode1Teaser: "Exemple: tràiler de l'episodi 1 de KuroTube",
    excluded: "exclòs.",
    expReward: "Recompensa d'EXP",
    failedToAddShopItem: "No s'ha pogut afegir l'article de la botiga.",
    failedToApproveAppeal: "No s'ha pogut aprovar el recurs.",
    failedToApproveVideo: "No s'ha pogut aprovar el vídeo.",
    failedToBanTargetAccount: "No s'ha pogut bandejar el compte de destinació.",
    failedToDeleteBanner: "No s'ha pogut suprimir el bàner.",
    failedToDeleteDemoData: "No s'han pogut suprimir les dades de demostració.",
    failedToDeleteEvent: "No s'ha pogut suprimir l'esdeveniment.",
    failedToDeleteMission: "No s'ha pogut suprimir la missió.",
    failedToDeleteReportTarget: "No s'ha pogut suprimir l'objectiu de l'informe.",
    failedToDeleteShopItem: "No s'ha pogut suprimir l'article de la botiga.",
    failedToDeleteVideo: "No s'ha pogut suprimir el vídeo.",
    failedToDismissReport: "No s'ha pogut desestimar l'informe.",
    failedToHideVideo: "No s'ha pogut amagar el vídeo.",
    failedToPopulateDemoData: "No s'han pogut omplir les dades de demostració.",
    failedToRejectAppeal: "No s'ha pogut rebutjar el recurs.",
    failedToSaveBanner: "No s'ha pogut desar el bàner.",
    failedToSaveEvent: "No s'ha pogut desar l'esdeveniment.",
    failedToSaveMission: "No s'ha pogut desar la missió.",
    failedToSendWarning: "No s'ha pogut enviar l'avís.",
    failedToUpdateBadgeSetting: "No s'ha pogut actualitzar la configuració de la insígnia.",
    failedToUpdateBannerStatus: "No s'ha pogut actualitzar l'estat del bàner.",
    failedToUpdateEventStatus: "No s'ha pogut actualitzar l'estat de l'esdeveniment.",
    failedToUpdateFeedbackStatus: "No s'ha pogut actualitzar l'estat dels comentaris.",
    failedToUpdateItemStatus: "No s'ha pogut actualitzar l'estat de l'article.",
    failedToUpdateMissionStatus: "No s'ha pogut actualitzar l'estat de la missió.",
    failedToUpdateUserBanStatus: "No s'ha pogut actualitzar l'estat de bandeig de l'usuari.",
    failedToUploadVideo: "No s'ha pogut pujar el vídeo.",
    featured: "DESTACAT",
    featuredContentCuratedByKurotubeAdmins: "Contingut destacat seleccionat pels administradors de KuroTube.",
    feedback: "Comentaris",
    feedbackBugReportsInbox: "Bústia de comentaris i informes d'errors",
    feedbackScreenshotAttachment: "Captura de pantalla adjunta als comentaris",
    fillDemoData: "Omple les dades de demostració",
    folderWillBeDeletedYourReal: "la carpeta se suprimirà. Els teus vídeos reals es mantindran segurs.",
    followChannel: "Segueix el canal",
    hide: "Amaga",
    highlightTitle: "Títol destacat...",
    home: "Inici",
    homeBannerAdded: "Bàner d'inici afegit.",
    ifEmptyAFrameIsAutomatically: "Si està buit, es captura automàticament un fotograma del vídeo.",
    imageUrlOptional: "URL de la imatge (opcional)",
    items: "Articles",
    kuroOutfit: "Vestit de Kuro",
    kurotubeAdminPanel: "Tauler d'administració de KuroTube",
    limitedSeasonalEvents: "Esdeveniments de temporada limitats",
    loadingAnalyticsSummary: "S'està carregant el resum d'analítica...",
    manageMissions: "Gestiona les missions",
    markAsShort916: "Marca com a Short (9:16)",
    markAsSpoilerHeavy: "Marca com a ple d'espòilers",
    markDemoVideosOnTheFeed: "Marca els vídeos de demostració al canal.",
    markResolved: "Marca com a resolt",
    markReviewed: "Marca com a revisat",
    mediaSize: "Mida del fitxer multimèdia",
    minLevel: "Nivell mín.",
    missionDeleted: "Missió suprimida.",
    missionTitleEGWatch5: "Títol de la missió (p. ex., Mira 5 vídeos d'anime)...",
    moderation: "Moderació",
    newMissionAdded: "Missió nova afegida!",
    noAppealsSubmittedYet: "Encara no s'ha enviat cap recurs.",
    noBannersSavedYet: "Encara no hi ha bàners desats.",
    noMatchingAuditLogEntriesYet: "Encara no hi ha entrades coincidents al registre d'auditoria.",
    noNonDemoAccountsRegisteredYet: "Encara no hi ha cap compte no de demostració registrat.",
    noReportsMatchThisFilter: "Cap informe coincideix amb aquest filtre.",
    noSeasonalEventLinkGeneral: "Cap enllaç d'esdeveniment de temporada (general)",
    noUserFeedbackMatchesTheFilter: "Cap comentari d'usuari coincideix amb el filtre.",
    noVideosInDatabaseYet: "Encara no hi ha vídeos a la base de dades.",
    oneTime: "Una vegada",
    openOnly: "Només oberts",
    openReports: "Informes oberts",
    or: "o",
    originalVideoSourcesOfflineFallback: "Fonts de vídeo originals i alternativa sense connexió",
    password: "Contrasenya:",
    pending: "pendent",
    phase: "Fase:",
    play: "Reprodueix",
    postComment: "Publica un comentari",
    previewToken: "Testimoni de vista prèvia",
    profileTheme: "Tema del perfil",
    publishVideo: "Publica el vídeo",
    quickInitial1VideoTitleUpload: "Pujada ràpida inicial d'1 vídeo + títol abans de l'etapa 7 de Studio.",
    quickUploadAdmin: "Pujada ràpida (administrador)",
    readOnlyChronologicalTrailForSign: "Registre cronològic de només lectura per a inicis de sessió, 2FA, revocacions de sessió i límits de freqüència.",
    realAnalyticsNonDemo: "Analítica real (no de demostració)",
    realChannels: "Canals reals",
    realVideos: "Vídeos reals",
    reject: "Rebutja",
    rejectedByAdmin: "Rebutjat per l'administrador",
    reloadAnalytics: "Torna a carregar l'analítica",
    reportDismissed: "Informe desestimat.",
    reportsQueue: "Cua d'informes",
    reviewAppeals: "Revisa els recursos",
    reviewerNote: "Nota del revisor...",
    role: "Rol:",
    routeZonesAnime: "Ruta (/zones/anime)",
    route: "Ruta:",
    royaltyFreeVideoCatalog: "Catàleg de vídeos lliures de drets",
    safeToReRunWithoutDuplicates: "Es pot tornar a executar sense duplicats. Suprimeix les dades de demostració després de pujar vídeos reals a Studio (etapa 7).",
    saveBanner: "Desa el bàner",
    saveMission: "Desa la missió",
    searchActionUidUsernameOrSummary: "Cerca acció, UID, nom d'usuari o resum...",
    seasonal: "De temporada",
    seasonalEventNameEGWinter: "Nom de l'esdeveniment de temporada (p. ex., Gala d'hivern de l'escull)...",
    seasonalEventSaved: "Esdeveniment de temporada desat!",
    security: "Seguretat",
    securityAuditLogImmutable: "Registre d'auditoria de seguretat (immutable)",
    selectAVideoAndEnterA: "Primer selecciona un vídeo i introdueix un títol.",
    sender: "Remitent:",
    shareVideo: "Comparteix el vídeo",
    shopItemDeleted: "Article de la botiga suprimit.",
    shortEventDescription: "Descripció curta de l'esdeveniment...",
    shortSubtitle: "Subtítol curt...",
    shortVideoSummary: "Resum curt del vídeo...",
    showingUserFeedbackSubmittedFromSettings: "Es mostren els comentaris d'usuari enviats des de Paràmetres (S12-04) i el Centre d'ajuda.",
    stickerPack: "Paquet d'adhesius",
    subCategory: "Subcategoria",
    switchAccount: "Canvia de compte",
    tagsCommaSeparated: "Etiquetes (separades per comes)",
    target: "Objectiu",
    targetAccountBanned: "Compte de destinació bandejat.",
    targetDeletedTakenDown: "Objectiu suprimit / retirat.",
    testAccount: "Compte de prova:",
    thisPageIsOnlyAvailableFor: "Aquesta pàgina només està disponible per a ",
    thumbnailOptional: "Miniatura (opcional)",
    toContinue: "per continuar:",
    toUpdateToTheLatestSeekable: "per actualitzar al format de cerca més recent.",
    total: "total",
    type: "Tipus",
    typeDeleteDemoToConfirm: "Escriu DELETE DEMO per confirmar.",
    unban: "Desbandeja",
    until: "fins a",
    uploadVideo: "Puja un vídeo",
    userModeration: "Moderació d'usuaris",
    usesOfficialRoyaltyFreeHttpsStreaming: "Utilitza fonts oficials de streaming HTTPS lliures de drets (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) amb alternativa automàtica a clips locals sense connexió.",
    videoApproved: "Vídeo aprovat.",
    videoDeleted: "Vídeo suprimit.",
    videoFileMp4Webm: "Fitxer de vídeo (MP4/WebM) *",
    videoHidden: "Vídeo amagat.",
    videoMoodOptional: "Estat d'ànim del vídeo (opcional)",
    videoTitle: "Títol del vídeo *",
    videosShorts: "Vídeos i Shorts",
    videosList: "Llista de vídeos",
    views: "Visualitzacions",
    virtualCoinShop: "Botiga de monedes virtuals",
    warn: "Avisa",
    warningSentToUser: "Avís enviat a l'usuari.",
    warnings: "Avisos:",
    watchMinutes: "Minuts de visualització",
    watchVideos: "Mira vídeos",
    weekly: "Setmanal",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Variants de postura/expressió)",
    aBExperimentsRequire2To: "Els experiments A/B requereixen de 2 a 3 variants.",
    buttonsButtonRippleEffect: "Botons (botó i efecte d'ona):",
    closeDrawer: "Tanca el calaix",
    closeDrawer_2: "Tanca el calaix",
    closeReactionDuet: "Tanca el duet de reacció",
    closeVoting: "Tanca la votació",
    dangerButtonClicked: "S'ha fet clic al botó de perill!",
    ghostButtonClicked: "S'ha fet clic al botó fantasma!",
    iconbuttonClicked: "S'ha fet clic al botó d'icona",
    localAccountVerificationEmailUseThe: "Correu de verificació del compte local. Fes servir el testimoni o el botó següent per continuar.",
    maximum2TitleVariants: "Màxim 2 variants de títol.",
    maximum3ThumbnailVariants: "Màxim 3 variants de miniatura.",
    openAdminPanel: "Obre el tauler d'administració",
    openAnyVideoAndTapThe: "Obre qualsevol vídeo i toca el botó Estudi sota el reproductor per capturar paraules dels subtítols.",
    openAnyVideoPlayerToCreate: "Obre qualsevol reproductor de vídeo per crear notes d'marca de temps Markdown o marcadors de colors a la barra de cerca.",
    openSlideDrawerDemo: "Obre la demostració del calaix lliscant",
    openVoting: "Obre la votació",
    outlineButtonClicked: "S'ha fet clic al botó de contorn!",
    primaryButtonClicked: "S'ha fet clic al botó principal!",
    secondaryButtonClicked: "S'ha fet clic al botó secundari!",
    toggle: "Commuta",
    toggleAllIcons: "Commuta totes les icones",
    uploadedSintel1080pBlenderOpenMovie: "Pujat: ressenya de Sintel 1080p de Blender Open Movie!",
  },
  routes: {
    applicationError: "Error de l'aplicació",
    failedToLoadAdminPanel: "No s'ha pogut carregar el tauler d'administració",
    failedToLoadChannel: "No s'ha pogut carregar el canal",
    failedToLoadCircleDetails: "No s'han pogut carregar els detalls del cercle",
    failedToLoadClipDetails: "No s'han pogut carregar els detalls del clip",
    failedToLoadClips: "No s'han pogut carregar els clips",
    failedToLoadCommunityCircles: "No s'han pogut carregar els cercles de la comunitat",
    failedToLoadCommunityGuidelines: "No s'han pogut carregar les normes de la comunitat",
    failedToLoadContributionsHub: "No s'ha pogut carregar el centre de contribucions",
    failedToLoadConversation: "No s'ha pogut carregar la conversa",
    failedToLoadDataInspector: "No s'ha pogut carregar l'inspector de dades",
    failedToLoadDevMailbox: "No s'ha pogut carregar la bústia de desenvolupador",
    failedToLoadDigitalWellbeing: "No s'ha pogut carregar el benestar digital",
    failedToLoadDownloads: "No s'han pogut carregar les baixades",
    failedToLoadEmbedPlayer: "No s'ha pogut carregar el reproductor incrustat",
    failedToLoadFollowing: "No s'han pogut carregar els seguits",
    failedToLoadHelpCenter: "No s'ha pogut carregar el centre d'ajuda",
    failedToLoadHelpTopic: "No s'ha pogut carregar el tema d'ajuda",
    failedToLoadHistory: "No s'ha pogut carregar l'historial",
    failedToLoadHome: "No s'ha pogut carregar l'inici",
    failedToLoadKuroReward: "No s'ha pogut carregar la recompensa de Kuro",
    failedToLoadKuroShop: "No s'ha pogut carregar KuroShop",
    failedToLoadKurotubeStudio: "No s'ha pogut carregar KuroTube Studio",
    failedToLoadKurowrapped: "No s'ha pogut carregar KuroWrapped",
    failedToLoadLikedVideos: "No s'han pogut carregar els vídeos que t'agraden",
    failedToLoadMessages: "No s'han pogut carregar els missatges",
    failedToLoadMyNotes: "No s'han pogut carregar les meves notes",
    failedToLoadNotifications: "No s'han pogut carregar les notificacions",
    failedToLoadOnThisDay: "No s'han pogut carregar els records de tal dia com avui",
    failedToLoadPasswordRecovery: "No s'ha pogut carregar la recuperació de contrasenya",
    failedToLoadPasswordReset: "No s'ha pogut carregar el restabliment de contrasenya",
    failedToLoadPlaylists: "No s'han pogut carregar les llistes de reproducció",
    failedToLoadPrivacyPolicy: "No s'ha pogut carregar la política de privacitat",
    failedToLoadPrivateVault: "No s'ha pogut carregar la caixa forta privada",
    failedToLoadProfile: "No s'ha pogut carregar el perfil",
    failedToLoadRegistrationPage: "No s'ha pogut carregar la pàgina de registre",
    failedToLoadReleaseSchedule: "No s'ha pogut carregar la programació de llançament",
    failedToLoadSearchResults: "No s'han pogut carregar els resultats de la cerca",
    failedToLoadSeriesDetails: "No s'han pogut carregar els detalls de la sèrie",
    failedToLoadSeriesHub: "No s'ha pogut carregar el centre de sèries",
    failedToLoadSettings: "No s'han pogut carregar els paràmetres",
    failedToLoadShorts: "No s'han pogut carregar els Shorts",
    failedToLoadSignInPage: "No s'ha pogut carregar la pàgina d'inici de sessió",
    failedToLoadSplitView: "No s'ha pogut carregar la vista dividida",
    failedToLoadStudyMode: "No s'ha pogut carregar el mode d'estudi",
    failedToLoadStyleGuide: "No s'ha pogut carregar la guia d'estil",
    failedToLoadTermsOfService: "No s'han pogut carregar les condicions del servei",
    failedToLoadTopic: "No s'ha pogut carregar el tema",
    failedToLoadVideoPlayer: "No s'ha pogut carregar el reproductor de vídeo",
    failedToLoadVirtualCoinAccount: "No s'ha pogut carregar el compte de monedes virtuals",
    failedToLoadWatchLater: "No s'ha pogut carregar Mira més tard",
    failedToLoadZones: "No s'han pogut carregar les zones",
    pageNotFound: "Pàgina no trobada",
  },
  gamification: {
    msg_1StreakShield: " (+1 escut de ratxa)",
    streakFreezeActive: " (Congelació de ratxa activa!)",
    buy: "+ Compra",
    buyMore: "+ Compra'n més",
    msg_1StreakFreezeCrystal: "+1 cristall de congelació de ratxa",
    avatarFrame: "+Marc d'avatar",
    msg_1DayMissed1StreakFreeze: "1 dia perdut: 1 congelació de ratxa protegirà la teva ratxa automàticament avui.",
    accountIsInactiveOrRestricted: "El compte està inactiu o restringit.",
    activeBoostsNone: "Potenciadors actius: cap",
    activity: "Activitat",
    allLevels: "Tots els nivells",
    alreadyCheckedInToday: "Ja t'has registrat avui.",
    angry: "Enfadat",
    autoArmed: "Armat automàticament",
    avatarPreview: "Vista prèvia de l'avatar",
    awesome: "Genial!",
    badgeUnlocked: "INSÍGNIA DESBLOQUEJADA!",
    best: "Millor",
    bonusTidalCyanFrame: "Extra: marc cian mareal",
    buy_2: "Compra",
    buyNow: "Compra ara",
    cancelChangeMethod: "Cancel·la i canvia el mètode",
    categorySpotlight: "Categoria destacada",
    checkStatusSimulatePaymentSuccess: "Comprova l'estat / simula un pagament correcte",
    checkInFailed: "El registre ha fallat",
    checkedInToday: "Registrat avui",
    claim: "Reclama",
    claimed: "Reclamat",
    claiming: "S'està reclamant...",
    closeBadgeDetails: "Tanca els detalls de la insígnia",
    closeCelebration: "Tanca la celebració",
    closeDialog: "Tanca el diàleg",
    closePreview: "Tanca la vista prèvia",
    coinsDayCap: "Límit de monedes/dia",
    common: "Comuna",
    completeTargetToUnlock: "Completa l'objectiu per desbloquejar",
    copied: "Copiat!",
    current: "Actual",
    d7Grand: "D7 • Gran",
    dailyCheckIn: "Registre diari",
    dailyCoinCap: "Límit diari de monedes",
    date: "Data",
    detail: "Detall",
    downloadQr: "Baixa el QR",
    epic: "Èpica",
    equip: "Equipa",
    equipNow: "Equipa ara",
    equipped: "Equipat",
    equippedCosmeticUpdated: "Cosmètic equipat actualitzat!",
    excited: "Emocionat",
    failedToClaimMission: "No s'ha pogut reclamar la missió",
    failedToEquipItem: "No s'ha pogut equipar l'article",
    failedToUpdateProfileShowcase: "No s'ha pogut actualitzar l'aparador del perfil",
    failedToUseItem: "No s'ha pogut utilitzar l'article",
    filterMonth: "Filtra el mes",
    fireShot: "Tret de foc",
    frame: "Marc",
    framePreview: "Vista prèvia del marc",
    happy: "Content",
    instantQrisAllEWallets: "QRIS instantani (totes les carteres electròniques)",
    insufficientVirtualCoinsBalance: "Saldo de monedes virtuals insuficient.",
    itemIsNotAvailableInThe: "L'article no està disponible a la botiga.",
    itemNotOwnedInInventory: "Article no posseït a l'inventari.",
    jealous: "Gelós",
    kuroInteractive: "Kuro (interactiu)",
    kuroCostume: "Disfressa de Kuro",
    kuroMascot: "Mascota de Kuro",
    kuroRewardNavigation: "Navegació de recompenses de Kuro",
    kuroShop: "KuroShop",
    kuroShopCategories: "Categories de KuroShop",
    kuroShopCategoryCarousel: "Carrusel de categories de KuroShop",
    kyuuuTapKuroToChat: "Kyuuu~! Toca Kuro per xatejar!",
    ledger: "Llibre de comptes",
    ledgerEntryDetails: "Detalls de l'entrada del llibre",
    legendary: "Llegendària",
    levelUp: "PUJA DE NIVELL!",
    levels06Roadmap: "Full de ruta dels nivells 0–6",
    limited: "Limitada",
    limitedEvent: "ESDEVENIMENT LIMITAT",
    list: "Llista",
    locked: "Bloquejat",
    love: "Amor",
    maxLevel: "Nivell màxim",
    minimize: "Minimitza",
    missed2DaysCheckInRestarts: "Has perdut 2 dies o més: el registre torna a començar des del dia 1.",
    missionNotFound: "Missió no trobada.",
    missionProgressHasNotReachedThe: "El progrés de la missió encara no ha arribat a l'objectiu.",
    missionRewardHasAlreadyBeenClaimed: "La recompensa de la missió ja s'ha reclamat per a aquest període.",
    mood: "Estat d'ànim",
    needCoins: "Necessites monedes",
    newPerksUnlocked: "Avantatges nous desbloquejats:",
    nextItem: "Article següent",
    noActiveMissions: "Cap missió activa",
    noBadgesInThisCategory: "Cap insígnia en aquesta categoria",
    noMatchingOutfitsOrItemsFound: "No s'ha trobat cap vestit ni article coincident.",
    noPublicCatalogVideosFoundYet: "Encara no s'ha trobat cap vídeo de catàleg públic.",
    noUnlockedBadgesYet: "Encara cap insígnia desbloquejada",
    notOwned0x: "No posseït (0x)",
    on: "Activat",
    onlyAdminsCanDeleteCatalogItems: "Només els administradors poden suprimir articles del catàleg.",
    onlyAdminsCanManageSeasonalEvents: "Només els administradors poden gestionar esdeveniments de temporada.",
    onlyAdminsCanModifyMissions: "Només els administradors poden modificar missions.",
    onlyAdminsCanModifyShopItems: "Només els administradors poden modificar articles de la botiga.",
    openKuroBuddy: "Obre Kuro Buddy",
    outOfStockPurchaseOneFirst: "Sense estoc. Primer compra'n un a KuroShop.",
    owned: "Posseït",
    pet: "Acaricia",
    pinned: "Fixat",
    pressFireShotToPreviewLive: "Prem \"Tret de foc\" per previsualitzar el danmaku volador en directe",
    previewOnProfileCardBackdrop: "Vista prèvia al fons de la targeta de perfil",
    previousItem: "Article anterior",
    progress: "Progrés",
    purchaseFailed: "La compra ha fallat",
    rare: "Rara",
    readyToday: "A punt avui",
    recommend: "Recomana",
    removeFromShowcase: "Suprimeix de l'aparador",
    rest: "Descans",
    rewardsOutfits: "Recompenses i vestits",
    sad: "Trist",
    scared: "Espantat",
    searchLedger: "Cerca al llibre...",
    searchOutfitsFramesDanmakuStickers: "Cerca vestits, marcs, danmaku, adhesius...",
    selectKuroMood: "Selecciona l'estat d'ànim de Kuro:",
    serverVerified: "Verificat pel servidor",
    shopItemNotFound: "Article de botiga no trobat.",
    showAll: "Mostra-ho tot",
    showAllBadges: "Mostra totes les insígnies",
    signInIsRequired: "Cal iniciar la sessió.",
    signInToEarnLevel06: "Inicia la sessió per guanyar EXP de nivell 0–6, ratxes de registre diari, missions i 34 insígnies il·lustrades.",
    signInToEquipItems: "Inicia la sessió per equipar articles.",
    signInToPreviewAndUnlock: "Inicia la sessió per previsualitzar i desbloquejar vestits de Kuro, marcs d'avatar, temes de perfil i articles d'utilitat amb monedes virtuals.",
    signInToTrackYourVirtual: "Inicia la sessió per fer el seguiment del saldo de monedes virtuals i EXP.",
    signInWithAnActiveAccount: "Inicia la sessió amb un compte actiu per reclamar missions.",
    signInWithAnActiveAccount_2: "Inicia la sessió amb un compte actiu per fer el registre diari.",
    signInWithAnActiveAccount_3: "Inicia la sessió amb un compte actiu per comprar.",
    signInWithAnActiveAccount_4: "Inicia la sessió amb un compte actiu per utilitzar articles d'utilitat.",
    sort: "Ordena:",
    statusUnlocked: "Estat: desbloquejat!",
    streakFreezeCrystalWorksAutomaticallyTo: "El cristall de congelació de ratxa funciona automàticament per protegir la teva ratxa si et perds 1 dia.",
    streakFreezeCrystals: "Cristalls de congelació de ratxa",
    supportedByAllEWalletsMobile: "Compatible amb totes les carteres electròniques i la banca mòbil",
    table: "Taula",
    tapKuroToSeeReactions: "Toca Kuro per veure reaccions!",
    tapKuro: "Toca Kuro!",
    tapLevel: "Toca el nivell",
    tapTakoOrPickAnExpression: "Toca Tako o tria una expressió a sota!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Aquest article d'edició de temporada ja no està actiu.",
    tickle: "Pessigolleig",
    timestamp: "Marca de temps",
    toggleKuroBuddyPanel: "Commuta el panell de Kuro Buddy",
    totalPayment: "Pagament total",
    tryText: "Prova",
    trySelectingAnotherMissionFilter: "Prova de seleccionar un altre filtre de missions.",
    unlockThisBadgeFirstToShowcase: "Primer desbloqueja aquesta insígnia per mostrar-la.",
    unlocked: "Desbloquejat",
    upcoming: "Pròxims",
    use: "Utilitza",
    utilityItemNotFound: "Article d'utilitat no trobat.",
    validFor: "Vàlid per a:",
    verifiedLedgerEntries: "entrades del llibre verificades",
    verifyingBankIndonesiaQris: "S'està verificant el QRIS de Bank Indonesia...",
    viewEventMissions: "Mostra les missions de l'esdeveniment",
    virtualCoins: "Monedes virtuals",
    watchVideosPostCommentsOrCheck: "Mira vídeos, publica comentaris o registra't diàriament per desbloquejar les primeres insígnies.",
    yaaawnKuroIsTakingA5: "Baaaadall... Kuro està fent una migdiada de 5 minuts... Zzz",
    youAlreadyOwnThisCosmeticItem: "Ja tens aquest article cosmètic.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (local)",
    accountCreatedPleasePersonalizeYourProfile: "Compte creat! Personalitza el teu perfil.",
    accountEmailAddress: "Adreça de correu del compte",
    accountNotFoundToComplete2fa: "No s'ha trobat el compte per completar la verificació 2FA.",
    addAnotherAccount: "Afegeix un altre compte",
    alreadyHaveAnAccount: "Ja tens un compte?",
    anErrorOccurredWhileProcessingThe: "S'ha produït un error en processar la sol·licitud.",
    and: "i",
    animeFanContentCreatorOnKurotube: "Fan d'anime i creador de contingut a KuroTube!",
    appTheme: "Tema de l'aplicació",
    appearanceLanguage: "Aspecte i idioma",
    available: "Disponible",
    backToSignIn: "Torna a l'inici de sessió",
    becauseKurotubeRunsOnALocal: "Com que KuroTube funciona amb un backend local d'etapa 2, s'ha enviat un correu simulat a ",
    checkingAvailability: "S'està comprovant la disponibilitat...",
    chooseAGoogleAccount: "Tria un compte de Google",
    chooseAnActiveKurotubeAccount: "Tria un compte actiu de KuroTube",
    chooseYourProfileAvatar: "Tria l'avatar del teu perfil",
    chooseYourVisualThemeAndApp: "Tria el tema visual i l'idioma de l'aplicació",
    closeAccountSwitcher: "Tanca el canviador de compte",
    closeSignIn: "Tanca l'inici de sessió",
    confirmNewPassword: "Confirma la contrasenya nova",
    connecting: "S'està connectant...",
    continue: "Continua",
    continueThisAction: "continua aquesta acció",
    continueToKurotubeWithOneTap: "Continua a KuroTube amb un toc:",
    continueWatchingAsGuest: "Continua mirant com a convidat",
    continueWithThisEmail: "Continua amb aquest correu",
    createAStrongNewPasswordFor: "Crea una contrasenya nova i forta per al teu compte de KuroTube",
    createKurotubeAccount: "Crea un compte de KuroTube",
    createNewAccount: "Crea un compte nou",
    creatingAccount: "S'està creant el compte...",
    currentPasswordIsIncorrect: "La contrasenya actual és incorrecta",
    darkTheme: "Tema fosc",
    dateOfBirthMin13Years: "Data de naixement (mín. 13 anys)",
    demoAccountsAreForInteractionSimulation: "Els comptes de demostració només serveixen per simular interaccions i no es poden utilitzar per iniciar sessió.",
    demoAccountsCannotBeUsedTo: "Els comptes de demostració no es poden utilitzar per iniciar sessió.",
    devMailboxDevMailbox: "Bústia de desenvolupador (/dev/mailbox)",
    displayName: "Nom visible",
    emailAddress: "Adreça de correu",
    emailOrUsername: "Correu o nom d'usuari",
    emailOrUsernameNotFound: "Correu o nom d'usuari no trobat",
    enterOneOfYourUnusedSingle: "Introdueix un dels teus codis de recuperació d'un sol ús sense utilitzar (p. ex., ABCD-1234).",
    enterThe6DigitCodeFrom: "Introdueix el codi de 6 dígits de l'aplicació d'autenticació.",
    enterYourEmailOrUsername: "Introdueix el teu correu o nom d'usuari...",
    enterYourPassword: "Introdueix la contrasenya...",
    enterYourRegisteredEmailToReceive: "Introdueix el correu registrat per rebre un enllaç de recuperació",
    exampleSakuraHaruka: "Exemple: Sakura Haruka",
    failedToResetPassword: "No s'ha pogut restablir la contrasenya",
    failedToSwitchAccount: "No s'ha pogut canviar de compte",
    failedToSwitchProfile: "No s'ha pogut canviar de perfil",
    fair: "Acceptable",
    finishEnterHome: "Finalitza i entra a l'inici",
    forgotPassword: "Has oblidat la contrasenya?",
    forgotPassword_2: "Has oblidat la contrasenya?",
    googleSignInFailedPleaseTry: "L'inici de sessió amb Google ha fallat. Torna-ho a provar.",
    hidePassword: "Amaga la contrasenya",
    iAgreeToKurotube: "Accepto KuroTube",
    invalidAuthenticatorCode: "Codi d'autenticador no vàlid.",
    invalidEmailAddressFormat: "Format d'adreça de correu no vàlid",
    invalidOrAlreadyUsedRecoveryCode: "Codi de recuperació no vàlid o ja utilitzat.",
    joinTheLargestCommunityOfAnime: "Uneix-te a la comunitat més gran de creadors i espectadors d'anime",
    kidsProfile: "Perfil infantil",
    kurotubeUsersMustBeAtLeast: "Els usuaris de KuroTube han de tenir almenys 13 anys.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube adaptarà les recomanacions de vídeo al teu canal d'inici",
    lightTheme: "Tema clar",
    minimum8Characters: "Mínim 8 caràcters...",
    mustBeSignedIn: "Cal haver iniciat la sessió",
    mustBeSignedInToChange: "Cal haver iniciat la sessió per canviar la contrasenya",
    mustBeSignedInToUpdate: "Cal haver iniciat la sessió per actualitzar el perfil",
    nameEmailCom: "nom@correu.com",
    nameGmailCom: "nom@gmail.com",
    newPassword: "Contrasenya nova",
    newPasswordMustBeAtLeast: "La contrasenya nova ha de tenir almenys 8 caràcters",
    newToKurotubeCommunity: "Ets nou a la comunitat de KuroTube?",
    noSavedAccountsYetSignIn: "Encara no hi ha comptes desats. Inicia la sessió per afegir un compte.",
    openDevMailbox: "Obre la bústia de desenvolupador",
    or: "O",
    password: "Contrasenya",
    passwordConfirmationDoesNotMatch: "La confirmació de la contrasenya no coincideix",
    passwordMustBeAtLeast8: "La contrasenya ha de tenir almenys 8 caràcters",
    passwordResetLinkSentToDev: "Enllaç de restabliment de contrasenya enviat a /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "El testimoni de restabliment de contrasenya no és vàlid o ha caducat.",
    passwordStrength: "Fortalesa de la contrasenya:",
    passwordUpdatedPleaseSignIn: "Contrasenya actualitzada! Inicia la sessió.",
    pickAFavoritePresetCharacterOr: "Tria un personatge predefinit preferit o puja la teva pròpia foto",
    pleaseEnterAValidEmailAddress: "Introdueix una adreça de correu vàlida",
    pleaseEnterYourDateOfBirth: "Introdueix la data de naixement (política d'edat)",
    pleaseEnterYourDisplayName: "Introdueix el nom visible",
    pleaseEnterYourKurotubeAccountDetails: "Introdueix les dades del teu compte de KuroTube.",
    pleaseEnterYourKurotubeEmailOr: "Introdueix el correu o nom d'usuari de KuroTube",
    pleaseEnterYourPassword: "Introdueix la contrasenya",
    primaryLanguage: "Idioma principal",
    profileNotFound: "Perfil no trobat",
    quickSignInAsNakamaGoogle: "Inici de sessió ràpid com a Nakama Google",
    recovery: "Recuperació",
    recoveryLinkSent: "Enllaç de recuperació enviat!",
    registrationFailedPleaseTryAgain: "El registre ha fallat. Torna-ho a provar.",
    rememberMe: "Recorda'm",
    repeatNewPassword: "Repeteix la contrasenya nova...",
    resetPassword: "Restableix la contrasenya",
    resetTokenNotFoundPleaseCheck: "No s'ha trobat el testimoni de restabliment. Comprova l'enllaç de nou.",
    savedAccounts: "Comptes desats",
    selectedAccountWasNotFound: "No s'ha trobat el compte seleccionat",
    showPassword: "Mostra la contrasenya",
    signIn: "Inicia la sessió",
    signInFailedPleaseVerifyYour: "L'inici de sessió ha fallat. Verifica les credencials.",
    signInHere: "Inicia la sessió aquí",
    signInToKurotube: "Inicia la sessió a KuroTube",
    signInWithGoogle: "Inicia la sessió amb Google",
    signInWithYourKurotubeAccount: "Inicia la sessió amb el teu compte de KuroTube per interactuar, desar l'historial de visualització i donar suport als teus creadors preferits!",
    signOutOfAllAccounts: "Tanca la sessió de tots els comptes",
    signUp: "Registra't",
    signUpNow: "Registra't ara",
    signedOutOfAllAccounts: "S'ha tancat la sessió de tots els comptes",
    signingIn: "S'està iniciant la sessió...",
    strong: "Forta",
    switchAccountProfile: "Canvia de compte i perfil",
    termsOfServiceV10: "Condicions del servei v1.0",
    twoStepVerification: "Verificació en dos passos",
    twoStepVerification2faIsRequired: "La verificació en dos passos (2FA) és obligatòria per a aquest compte.",
    uniqueUsername: "Nom d'usuari únic",
    updating: "S'està actualitzant...",
    uploadCustomPhoto: "Puja una foto personalitzada",
    userNotFound: "Usuari no trobat",
    usernameIsInvalidOrAlreadyTaken: "El nom d'usuari no és vàlid o ja està en ús",
    verificationFailedPleaseCheckYourCode: "La verificació ha fallat. Comprova el codi.",
    verificationToken: "Testimoni de verificació",
    verificationTokenIsInvalidOrExpired: "El testimoni de verificació no és vàlid o ha caducat.",
    verifySignIn: "Verifica i inicia la sessió",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifica amb la clau d'accés WebAuthn registrada o la biometria del dispositiu.",
    verifyWithPasskey: "Verifica amb la clau d'accés",
    verifyingPasskey: "S'està verificant la clau d'accés...",
    veryStrongSecure: "Molt forta (segura)",
    veryWeak: "Molt feble",
    welcomeToKurotube: "Benvingut a KuroTube!",
    whatAreYourInterests: "Quins són els teus interessos?",
    youMustAgreeToTheKurotube: "Has d'acceptar les condicions del servei de KuroTube.",
    yourEmailHasBeenVerifiedPlease: "El correu s'ha verificat! Inicia la sessió.",
  },
  analytics: {
    activeDays: "dies actius",
    activityIndex0100: "Índex d'activitat (0–100)",
    additionalCountriesBreakdown: "Desglossament d'altres països",
    audienceAnalyticsCards: "Targetes d'analítica d'audiència",
    backToYourAudience: "Torna a la teva audiència",
    clipsCreated: "Clips creats",
    completeBreakdown: "Desglossament complet",
    downloadPngCard: "Baixa la targeta PNG",
    failedToRenderKurowrappedCard: "No s'ha pogut representar la targeta de KuroWrapped.",
    favoriteChannels: "Canals preferits",
    hourlyViewingDensity: "Densitat de visualització per hora",
    hrs: "h",
    index0100: "Índex 0–100",
    kurowrappedCardIsReadyToShare: "La targeta de KuroWrapped està a punt per compartir!",
    latestCreation: "Creació més recent",
    latestRelease: "Llançament més recent",
    nextAudienceCard: "Targeta d'audiència següent",
    notesSaved: "Notes desades",
    onThisDayMemories: "Records de tal dia com avui",
    openFullBreakdown: "Obre el desglossament complet",
    peak: "Pic",
    previousAudienceCard: "Targeta d'audiència anterior",
    recentActivity: "Activitat recent",
    selectKurowrappedYear: "Selecciona l'any de KuroWrapped",
    selected: "Seleccionat",
    sessionDurationDistribution: "Distribució de la durada de la sessió",
    shareCard: "Comparteix la targeta",
    shares: "Comparticions",
    swipeTapAnyCardForFull: "Llisca i toca qualsevol targeta per veure els detalls complets",
    topVideosLiveStreams: "Vídeos i emissions en directe principals",
    topZones: "Zones principals",
    totalFollowers: "Total de seguidors",
    videosDays: "Vídeos i dies",
    viewCategoryDetails: "Mostra els detalls de la categoria",
    viewWatchesClipsAchievementsFromThis: "Mostra les visualitzacions, els clips i els èxits d'aquest dia en anys anteriors",
    watchTime: "Temps de visualització",
    watchTime_2: "Temps de visualització",
    weeklyActivityDistribution: "Distribució de l'activitat setmanal",
    window: "Finestra",
    yourAudience: "La teva audiència",
  },
  search: {
    allDurations: "Totes les durades",
    allQualities: "Totes les qualitats",
    allTypes: "Tots els tipus",
    anytime: "En qualsevol moment",
    channels: "Canals",
    communityCircles: "Cercles de la comunitat",
    contentChannels: "Contingut i canals",
    duration: "Durada",
    episode: "Episodi",
    exploreSearchContent: "Explora i cerca contingut",
    followers: "seguidors",
    hasSubtitlesVtt: "Té subtítols (VTT)",
    highestRated: "Millor valorats",
    insideVideoSubtitles: "Dins del vídeo (subtítols)",
    long10Min: "Llarg (> 10 min)",
    medium110Min: "Mitjà (1 - 10 min)",
    members: "membres",
    mostPopular: "Més populars",
    mostRelevant: "Més rellevants",
    multiAudioDubbed: "Multiàudio / doblat",
    newest: "Més recents",
    noMatchingResults: "Cap resultat coincident",
    quality: "Qualitat",
    resetFilters: "Restableix els filtres",
    season: "Temporada",
    seasons: "Temporades",
    seriesSeasons: "Sèries i temporades",
    short1Min: "Curt (< 1 min)",
    showAllContent: "Mostra tot el contingut",
    sortResults: "Ordena els resultats",
    thisMonth: "Aquest mes",
    thisWeek: "Aquesta setmana",
    thisYear: "Aquest any",
    tryDifferentKeywordsOrAdjustDuration: "Prova paraules clau diferents o ajusta els filtres de durada, qualitat i data de pujada.",
    typeWordsOrDialogueSpokenInside: "Escriu paraules o diàlegs parlats dins dels vídeos a la barra de cerca de dalt per saltar directament a aquell moment.",
    uploadDate: "Data de pujada",
    videoMood: "Estat d'ànim del vídeo",
    videos: "VÍDEOS",
    visitChannel: "Visita el canal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Sessions actives, 2FA i privacitat",
    allTopics: "Tots els temes",
    backToHelpCenter: "Torna al centre d'ajuda",
    clickToUploadScreenshot: "Fes clic per pujar una captura de pantalla",
    closeTopicExplorer: "Tanca l'explorador de temes",
    configurePipCaptionsDanmaku: "Configura PiP, subtítols i danmaku",
    contactUs: "Contacta amb nosaltres",
    describeYourIssueInDetailIncluding: "Descriu el problema en detall, incloent-hi quan va passar o qualsevol missatge d'error...",
    didThisOfficialGuideHelpResolve: "Aquesta guia oficial t'ha ajudat a resoldre el problema?",
    documentTableOfContents: "Taula de continguts del document",
    expandAllSteps: "Expandeix tots els passos",
    failedToSendSupportMessage: "No s'ha pogut enviar el missatge d'assistència.",
    findGuidesFor60fpsPlaybackDanmaku: "Troba guies per a la reproducció a 60FPS, danmaku, subtítols, paràmetres del compte i emmagatzematge sense connexió.",
    guideCategories: "Categories de guies",
    guideStepsCopiedToClipboard: "Passos de la guia copiats al porta-retalls.",
    guideSummary: "Resum de la guia",
    guidelines: "Normes",
    help: "Ajuda",
    helpPolicySettings: "Paràmetres d'ajuda i política",
    helpCategories: "Categories d'ajuda",
    helpCenter: "Centre d'ajuda",
    helpSettings: "Paràmetres d'ajuda",
    helpTopicExplorer: "Explorador de temes d'ajuda",
    helpTopicSearchResults: "Resultats de cerca de temes d'ajuda",
    howCanWeHelp: "Com podem ajudar-te?",
    issueCategory: "Categoria del problema:",
    issueDescription: "Descripció del problema:",
    kurotubeHelpCenter: "Centre d'ajuda de KuroTube",
    kurotubeHelpTopicExplorer: "Explorador de temes d'ajuda de KuroTube",
    loadingMoreTopics: "S'estan carregant més temes...",
    manageCacheResolution: "Gestiona la memòria cau i la resolució",
    maximumScreenshotSizeIs5mb: "La mida màxima de la captura de pantalla és de 5 MB",
    noMatchingTopicsFound: "No s'ha trobat cap tema coincident",
    notHelpful: "No és útil",
    of: "de",
    officialGuide: "Guia oficial",
    officialNotesKuroteamTips: "Notes oficials i consells de KuroTeam",
    officialPolicyLegalDocuments: "Documents oficials de política i legals",
    offlineDownloads: "Baixades sense connexió",
    openHelpTopicExplorer: "Obre l'explorador de temes d'ajuda",
    openTopicExplorer: "Obre l'explorador de temes",
    playerAudio: "Reproductor i àudio",
    pleaseDescribeYourIssueMin8: "Descriu el problema (mín. 8 caràcters)",
    pngJpgUpTo5mb: "PNG, JPG fins a 5 MB",
    popular: "Populars",
    popularSearches: "Cerques populars:",
    prerequisitesRequirements: "Requisits previs",
    print: "Imprimeix",
    privacy: "Privacitat",
    questionsAboutThisPolicyContactKurotube: "Preguntes sobre aquesta política? Contacta amb l'assistència de KuroTube.",
    quickJump: "Salt ràpid",
    quickSelfService: "Autoservei ràpid",
    readGuide: "Llegeix la guia",
    removeScreenshot: "Suprimeix la captura de pantalla",
    reportAnIssue: "Informa d'un problema",
    screenshotAttachmentOptional: "Captura de pantalla adjunta (opcional):",
    screenshotPreview: "Vista prèvia de la captura de pantalla",
    searchHelpTopics: "Cerca temes d'ajuda",
    searchTopicsDanmakuSubtitlesPip: "Cerca temes (danmaku, subtítols, PiP)...",
    selectACategoryOrSearchStep: "Selecciona una categoria o cerca guies pas a pas",
    sendHelpMessage: "Envia un missatge d'ajuda",
    sendTicketScreenshots: "Envia el tiquet i les captures de pantalla",
    sendingReport: "S'està enviant l'informe...",
    show8PopularTopics: "Mostra 8 temes populars",
    showing: "S'està mostrant",
    stepByStepProcedure: "Procediment pas a pas",
    stillNeedHelpSendAnIssue: "Encara necessites ajuda? Envia un informe de problema a l'equip oficial d'assistència de KuroTube.",
    supportMessageSavedTheKurotubeSupport: "Missatge d'assistència desat! L'equip d'assistència i administració de KuroTube el pot revisar.",
    terms: "Condicions",
    thankYouForYourFeedback: "Gràcies pels teus comentaris!",
    thankYouForYourFeedbackOur: "Gràcies pels teus comentaris! El nostre equip continua millorant les guies.",
    theHelpTopicYouAreLooking: "És possible que el tema d'ajuda que cerques s'hagi actualitzat o mogut.",
    topicNotFound: "Tema no trobat",
    topics: "temes",
    topics_2: "Temes",
    unableToCopyGuideRightNow: "No es pot copiar la guia ara mateix.",
    viewGuide: "Mostra la guia",
    yesHelpful: "Sí, és útil",
  },
  misc: {
    more: "...més",
    clickToTestActiveStateMicro: "(Fes clic per provar l'estat actiu i la microanimació)",
    noManualMeaningAdded: "(No s'ha afegit cap significat manual)",
    you: "(Tu)",
    importFontsCssActive: "@import fonts.css actiu",
    msg_1ColorPaletteDesignTokens: "1. Paleta de colors i tokens de disseny",
    msg_2TypographyKurofontShowcase: "2. Tipografia i mostra de KuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Mascota Tako (pop blau chibi)",
    msg_4CustomSvgIconSet26: "4. Conjunt d'icones SVG personalitzades (26 icones uniformes)",
    msg_5ReusableBaseUiComponents: "5. Components d'interfície base reutilitzables",
    msg_6DigitCodeDoesNotMatch: "El codi de 6 dígits no coincideix. Assegura't que el rellotge del dispositiu sigui precís i torna-ho a provar.",
    accountIsRestrictedFromCreatingTime: "El compte està restringit per crear càpsules del temps.",
    addedToPlaylist: "Afegit a la llista de reproducció!",
    additionalDetailsOptional: "Detalls addicionals (opcionals)",
    allAnimeModernColorTokensKurofont: "Tots els tokens de color moderns d'anime, la tipografia KuroFont, la mascota Tako (6 poses), 26 icones SVG uniformes amb microanimacions i components base reutilitzables per a les pròximes etapes.",
    animation: "Animació",
    animeVideoTitle: "Títol del vídeo d'anime",
    appLockPinMustBe4: "El PIN de bloqueig de l'aplicació ha de tenir de 4 a 8 dígits.",
    approveSuggestion: "Aprova el suggeriment",
    approved: "Aprovat",
    approvedSkipSegments: "Segments d'omissió aprovats",
    audioSyncCalibration: "Calibratge de sincronització d'àudio",
    audioVolumeLevel: "Nivell de volum d'àudio",
    authenticationIsRequiredForThisAction: "L'autenticació és obligatòria per a aquesta acció.",
    autoCommunity: "Comunitat automàtica",
    autoSync: "Sincronització automàtica",
    autoplayMustBeMutedMuted1: "Reproducció automàtica (ha d'estar silenciada / muted=1)",
    autoplayNextVideo: "Reprodueix automàticament el vídeo següent",
    avatarsBadgesChipsVideoCard: "Avatars, insígnies, xips i targeta de vídeo:",
    backToFullEpisode: "Torna a l'episodi complet",
    blockedUrl: "URL bloquejada",
    browserDoesNotSupportDuetRecording: "El navegador no admet la gravació de duets",
    canvas2dContextIsUnavailable: "El context 2D de Canvas no està disponible",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream no és compatible amb aquest WebView",
    cardRescheduledForTomorrow1Day: "Targeta reprogramada per a demà (interval d'1 dia).",
    changesSavedSuccessfully: "Canvis desats correctament!",
    chapterOrSkipMarkerLabelIs: "L'etiqueta del capítol o del marcador d'omissió és obligatòria.",
    chapterTitleEGMainDiscussion: "Títol del capítol (p. ex., discussió principal)",
    checkbox: "Casella de selecció",
    chooseOpmlXmlFile: "Tria un fitxer .opml / .xml",
    clear: "Esborra",
    clearMailbox: "Esborra la bústia",
    clipTitleIsRequired: "El títol del clip és obligatori.",
    clipsHighlightsAreDisabledByThe: "El creador ha desactivat els clips i els moments destacats en aquest vídeo.",
    commentsAreDisabledOnThisVideo: "Els comentaris estan desactivats en aquest vídeo.",
    communityChaptersSkipMarkers: "Capítols i marcadors d'omissió de la comunitat",
    communityCircle: "Cercle de la comunitat",
    communityContribution: "Contribució de la comunitat",
    communityHighlights: "Moments destacats de la comunitat",
    communityHighlightsAreTurnedOffBy: "El creador ha desactivat els moments destacats de la comunitat per a aquest vídeo.",
    communityTrack: "Pista de la comunitat",
    compareTwoVideosSideBySide: "Compara dos vídeos costat per costat amb sincronització opcional de rellotge mestre",
    configureIceStunTurn: "Configura ICE STUN TURN",
    contentCategory: "Categoria de contingut",
    contentIsLoadedDirectlyFromThe: "El contingut es carrega directament des de la base de dades local. Inicia la sessió com a administrador per pujar vídeos o omplir dades de demostració.",
    continueOpening: "Continua obrint",
    continuePlayback: "Continua la reproducció",
    continueWatchingSeries: "Continua mirant la sèrie",
    contribute: "Contribueix",
    contributeSubtitleAudioDub: "Contribueix amb subtítols / doblatge d'àudio",
    contributionsAreDisabledForThisVideo: "Les contribucions estan desactivades per a aquest vídeo.",
    controlOriginal: "Control (original)",
    copyHtmlTags: "Copia les etiquetes HTML",
    copyIframe: "Copia l'iframe",
    copyJson: "Copia el JSON",
    copyUrlManuallyFromTheField: "Copia la URL manualment des del camp.",
    createFirstClip: "Crea el primer clip",
    createYourFavoriteMomentClipFirst: "Primer crea el clip del teu moment preferit perquè la comunitat pugui votar i construir un rodet de moments destacats.",
    creatorCurated: "Seleccionat pel creador",
    dataExportedToJson: "Dades exportades a JSON",
    databaseResetToDemoData: "Base de dades restablerta a les dades de demostració",
    decisionPoint: "Punt de decisió",
    defaultAudio: "Àudio per defecte",
    defaultEmbedAudioTrack: "Pista d'àudio incrustada per defecte",
    defaultEmbedSubtitle: "Subtítol incrustat per defecte",
    defaultMicrophone: "Micròfon per defecte",
    describeTheContextOrTimestampOf: "Descriu el context o la marca de temps del problema...",
    describeThisEpisodeOrSongLyrics: "Descriu aquest episodi o la lletra de la cançó...",
    destinationDomain: "Domini de destinació",
    devMailbox: "Bústia de desenvolupador",
    disableHighlightsTab: "Desactiva la pestanya de moments destacats",
    documentId: "ID del document",
    documents: "Documents",
    downloadQrSvg: "Baixa el QR SVG",
    dueDate: "Data de venciment",
    dueNow: "Venç ara",
    duplicate: "Duplicat",
    editPlaylist: "Edita la llista de reproducció",
    editVocabulary: "Edita el vocabulari",
    embedDisabledRestricted: "Incrustació desactivada / restringida",
    embedUrl: "URL d'incrustació",
    enableDefaultSubtitles: "Activa els subtítols per defecte",
    endSec: "Final (s)",
    enterAValidPinToDisable: "Introdueix un PIN vàlid per desactivar el bloqueig de l'aplicació.",
    exampleCyberSakuraEpisode01: "Exemple: episodi 01 de Cyber Sakura...",
    exampleEnglishFansub: "Exemple: anglès (fansub)",
    experimentConfigurationSavedAndStarted: "Configuració de l'experiment desada i iniciada.",
    exploreRecommended: "Explora els recomanats",
    exported: "Exportat:",
    feedIsUnavailable: "El canal no està disponible.",
    feedUrl: "URL del canal",
    followYourFavoriteCreatorsSoTheir: "Segueix els teus creadors preferits perquè les seves últimes pujades apareguin a la pestanya Seguiments.",
    formInputsTextControls: "Entrades de formulari i controls de text:",
    from: "Des de:",
    gearClicked: "S'ha fet clic a l'engranatge",
    goHome: "Ves a l'inici",
    heightPx: "Alçada (px)",
    hoverForTooltip: "Passa el cursor per veure la informació",
    iceServerConfigurationPublicStunOptional: "Configuració del servidor ICE (STUN públic i TURN opcional)",
    iframeHtmlCode: "Codi HTML de l'iframe",
    importOpml20SubscriptionsWith: "Importa subscripcions OPML 2.0 (amb vista prèvia)",
    indexeddbIsNotSupportedInThis: "IndexedDB no és compatible en aquest entorn",
    infoNotificationDisplayed: "Notificació d'informació mostrada!",
    interactiveDrawer: "Calaix interactiu",
    interactiveEventsMustHaveBetween2: "Els esdeveniments interactius han de tenir entre 2 i 4 opcions.",
    internetConnectionRestored: "Connexió a Internet restablerta!",
    invalidChoice: "Opció no vàlida.",
    invalidClipTimeRange: "Interval de temps del clip no vàlid.",
    invalidDateTimeFormatUseYyyy: "Format de data/hora no vàlid. Fes servir AAAA-MM-DDTHH:mm",
    invalidEventTimestamp: "Marca de temps de l'esdeveniment no vàlida.",
    invalidIanaTimezone: "Zona horària IANA no vàlida.",
    invalidMoodSelection: "Selecció d'estat d'ànim no vàlida.",
    invalidOpmlFileOrBlockedBy: "Fitxer OPML no vàlid o bloquejat per la comprovació de seguretat.",
    invalidSettingsValue: "Valor de paràmetres no vàlid.",
    invalidUrlFormat: "Format d'URL no vàlid",
    jsonCopied: "JSON copiat",
    kurotubeFeaturedHighlights: "Moments destacats de KuroTube",
    kurotubeFeedRefreshed: "Canal de KuroTube actualitzat!",
    kurotubeMyNotesBookmarks: "Les meves notes i adreces d'interès de KuroTube",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube necessita permís de càmera i micròfon per gravar la teva reacció juntament amb el vídeo original. La càmera no gravarà automàticament fins que premis Grava.",
    kurotubeShareLink: "Enllaç per compartir de KuroTube",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: streaming original de vídeo d'anime a 60FPS",
    learning: "Aprenentatge",
    leave: "Surt",
    leftPanel: "Tauler esquerre",
    less: "menys",
    lightMode: "Mode clar",
    likedYourCommentHyperbubbleAnalogSynth: "Li ha agradat el teu comentari: \"El sintetitzador analògic Hyperbubble sona increïble\"",
    link: "Enllaç:",
    localDbRoleSimulationJsonExport: "Base de dades local, simulació de rols i exportació JSON",
    localVerificationOrPasswordResetEmails: "Els correus locals de verificació o restabliment de contrasenya apareixeran aquí.",
    m: "m",
    mailboxCleared: "Bústia esborrada",
    markerAppliedDirectlyToVideo: "Marcador aplicat directament al vídeo!",
    markerApprovedMergedIntoVideo: "Marcador aprovat i fusionat al vídeo!",
    masterClockSynced: "Rellotge mestre: sincronitzat",
    mastered: "Dominat",
    meaning: "Significat",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder no està disponible en aquest navegador",
    mentionedYouInACommentTakokuro: "T'ha mencionat en un comentari: \"@takokuro mira aquest fractal nou en 4K a 50fps!\"",
    micMuted: "Micròfon silenciat",
    microphonePermissionDeniedEnableRecordAudio: "Permís de micròfon denegat. Activa RECORD_AUDIO als paràmetres d'Android/navegador.",
    millisecondSyncCalibration: "Calibratge de sincronització en mil·lisegons",
    moveHighlightDown: "Mou el moment destacat avall",
    moveHighlightUp: "Mou el moment destacat amunt",
    myNotesBookmarks: "Les meves notes i adreces d'interès",
    newPlaylistName: "Nom de la llista nova...",
    nextEp: "Ep. següent",
    nextSlide: "Diapositiva següent",
    noDefaultSubtitle: "Cap subtítol per defecte",
    noMatchingVocabularyFound: "No s'ha trobat cap vocabulari coincident.",
    noVideoSegmentsToStitch: "Cap segment de vídeo per cosir",
    noVideosInThisCategory: "Cap vídeo en aquesta categoria",
    notAuthorizedToApplyWinner: "No estàs autoritzat a aplicar el guanyador.",
    notAuthorizedToModifyThisExperiment: "No estàs autoritzat a modificar aquest experiment.",
    notAuthorizedToRollBackExperiment: "No estàs autoritzat a revertir l'experiment.",
    notesExportedToJsonJson: "Notes exportades a JSON (.json)",
    notesExportedToMarkdownMd: "Notes exportades a Markdown (.md)",
    notesForCreatorOptional: "Notes per al creador (opcional)",
    notification: "Notificació",
    now: "Ara",
    oembed10EndpointResponse: "Resposta de l'endpoint oEmbed 1.0",
    officialKurotubeChannel: "Canal oficial de KuroTube.",
    onlyAdminAccountsAreAllowedTo: "Només els comptes d'administrador poden utilitzar aquesta funció de pujada ràpida.",
    onlyScheduledTimeCapsulesCanBe: "Només es poden editar les càpsules del temps programades.",
    onlyTheVideoCreatorCanManage: "Només el creador del vídeo pot gestionar els moments destacats.",
    onlyTheVideoOwnerCanCreate: "Només el propietari del vídeo pot crear experiments A/B.",
    onlyTheVideoOwnerCanManage: "Només el propietari del vídeo pot gestionar les reaccions de la línia de temps.",
    onlyTheVideoOwnerOrAdmin: "Només el propietari del vídeo o l'administrador poden aprovar suggeriments.",
    onlyTheVideoOwnerOrAdmin_2: "Només el propietari del vídeo o l'administrador poden gestionar esdeveniments interactius.",
    oopsSomethingWentWrong: "Vaja! Alguna cosa ha fallat",
    opml20SubscriptionImport: "Importació de subscripcions OPML 2.0",
    opmlXmlContents: "Continguts XML OPML",
    options: "Opcions",
    originalVideo: "Vídeo original",
    pasteOpml20FileContents: "Enganxa el contingut del fitxer OPML 2.0 aquí (p. ex., <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Notes personals de Markdown i marcadors de marca de temps desats localment i indexats per a la cerca",
    playAt: "Reprodueix a",
    playBoth: "Reprodueix els dos",
    playlistLinkCopied: "Enllaç de la llista copiat!",
    playlistSavedToYourLibrary: "Llista desada a la biblioteca",
    pleaseSelectATrackFileFirst: "Primer selecciona un fitxer de pista.",
    pleaseSignInFirstToReport: "Primer inicia la sessió per informar del contingut.",
    previewXml: "Previsualitza l'XML",
    previousSlide: "Diapositiva anterior",
    privateFeed: "Canal privat",
    privateOrScheduledVideosCannotBe: "Els vídeos privats o programats no es poden incrustar ni compartir mitjançant incrustació.",
    proposeNewMarker: "Proposa un marcador nou",
    publicFeedUrl: "URL del canal públic",
    publicModerationApprovedContentOnly: "Només contingut públic aprovat per moderació",
    publishReactionDuet: "Publica el duet de reacció",
    pullDownToRefreshFeed: "Estira cap avall per actualitzar el canal",
    questionOrPromptTextIsRequired: "El text de la pregunta o indicació és obligatori.",
    reEnableHighlights: "Torna a activar els moments destacats",
    reaction: "Reacció",
    reactionDuetNotAllowed: "Duet de reacció no permès",
    reactionDuetPublishedWithOriginalVideo: "Duet de reacció publicat amb l'atribució del vídeo original!",
    reactionDuetStudio: "Estudi de duet de reacció",
    reactionDuetTitle: "Títol del duet de reacció",
    reactions: "reaccions",
    readingRomaji: "Lectura / romaji",
    readyToAdd: "A punt per afegir",
    readyToTalk: "A punt per parlar",
    reconnect: "Torna a connectar",
    reedSolomonQrCode: "Codi QR Reed-Solomon",
    refreshingVideosFromDatabase: "S'estan actualitzant els vídeos des de la base de dades...",
    rejectSuggestion: "Rebutja el suggeriment",
    releaseToRefreshFeed: "Deixa anar per actualitzar el canal",
    reportContent: "Informa del contingut",
    requestingCameraPermission: "S'està sol·licitant el permís de càmera...",
    resetTheEntireLocalDatabaseAnd: "Vols restablir tota la base de dades local i tornar a carregar les dades de demostració?",
    restartHere: "Torna a començar aquí",
    restoreAutomaticSelection: "Restaura la selecció automàtica",
    retake: "Torna a fer",
    rightPanel: "Tauler dret",
    rss20Atom10: "Canal RSS 2.0 i Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Els canals RSS/Atom només estan disponibles per a col·leccions públiques",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection no està disponible en aquest entorn WebView.",
    saveConfiguration: "Desa la configuració",
    savePlaylist: "Desa la llista",
    saveToPlaylist: "Desa a la llista",
    saveVocabularyFromTheVideoPlayer: "Desa vocabulari des del reproductor de vídeo, practica amb targetes SM-2 i exporta la teva baralla Anki CSV.",
    searchLanguageEnglishIndonesia: "Cerca l'idioma (anglès, indonesi, 日本語...)",
    searchMyNotes: "Cerca a les meves notes",
    searchNoteTextBookmarkLabelsOr: "Cerca text de notes, etiquetes d'adreces d'interès o títols de vídeos...",
    searchWordReadingMeaning: "Cerca paraula, lectura, significat...",
    selectADocumentToViewJson: "Selecciona un document per veure els detalls JSON.",
    selectAVideoToPlay: "Selecciona un vídeo per reproduir",
    selectAnEmailToRead: "Selecciona un correu per llegir",
    selectAnOpmlFileOrPaste: "Primer selecciona un fitxer OPML o enganxa continguts XML OPML.",
    selectMicrophone: "Selecciona el micròfon",
    selectReportReason: "Selecciona el motiu de l'informe",
    selectRole: "Selecciona el rol",
    shareEmbedVideo: "Comparteix i incrusta el vídeo",
    shareLink: "Comparteix l'enllaç",
    sharePlaylist: "Comparteix la llista",
    shareQrEmbed: "Comparteix, QR i incrusta",
    showAnswer: "Mostra la resposta",
    showPlayerControls: "Mostra els controls del reproductor",
    sideBySide: "Costat per costat",
    signInAsOwnerOrAdmin: "Inicia la sessió com a propietari o administrador per revisar els suggeriments.",
    signInFirst: "Primer inicia la sessió.",
    signInForStudyMode: "Inicia la sessió per al mode d'estudi",
    signInToApplyTheExperiment: "Inicia la sessió per aplicar el guanyador de l'experiment.",
    signInToChooseABranch: "Inicia la sessió per triar una branca o un qüestionari interactiu.",
    signInToConfigure2faAuthenticator: "Inicia la sessió per configurar l'autenticador 2FA.",
    signInToConfigureVideoHighlights: "Inicia la sessió per configurar els moments destacats del vídeo.",
    signInToCreateAPlaylist: "Inicia la sessió per crear una llista de reproducció",
    signInToCreateAndPublish: "Inicia la sessió per crear i publicar clips.",
    signInToEditATime: "Inicia la sessió per editar una càpsula del temps.",
    signInToEnableAppLock: "Inicia la sessió per activar el bloqueig de l'aplicació.",
    signInToFollowChannels: "Inicia la sessió per seguir canals.",
    signInToLikeThisVideo: "Inicia la sessió per agradar aquest vídeo.",
    signInToManageAB: "Inicia la sessió per gestionar els experiments A/B.",
    signInToPostAComment: "Inicia la sessió per publicar un comentari.",
    signInToReactToComments: "Inicia la sessió per reaccionar als comentaris.",
    signInToRegisterAPasskey: "Inicia la sessió per registrar una clau d'accés.",
    signInToRollBack: "Inicia la sessió per revertir.",
    signInToSaveToWatch: "Inicia la sessió per desar a Mira més tard.",
    signInToScheduleATime: "Inicia la sessió per programar una càpsula del temps.",
    signInToSendDanmaku: "Inicia la sessió per enviar danmaku.",
    signInToSendTimelineReactions: "Inicia la sessió per enviar reaccions de la línia de temps.",
    signInToSuggestChaptersOr: "Inicia la sessió per suggerir capítols o marcadors d'omissió.",
    signInToUpdateExperimentStatus: "Inicia la sessió per actualitzar l'estat de l'experiment.",
    signInToVoteForThe: "Inicia la sessió per votar pel millor moment.",
    signInToVoteOnThis: "Inicia la sessió per votar sobre l'estat d'ànim d'aquest vídeo.",
    signInWithAnActiveAccount: "Inicia la sessió amb un compte actiu per publicar un duet de reacció.",
    signInWithAnActiveAccount_2: "Inicia la sessió amb un compte actiu per desar vocabulari del mode d'estudi.",
    simulatedVerificationPasswordResetEmails: "Correus simulats de verificació i restabliment de contrasenya",
    slider: "Control lliscant",
    sm2Flashcards: "Targetes SM-2",
    sortVocabulary: "Ordena el vocabulari",
    speaking: "Parlant",
    speakingReleaseToMute: "Parlant (deixa anar per silenciar)",
    splitComparisonView: "Vista de comparació dividida",
    spoilerGuardAheadOfYourWatch: "Protecció contra espòilers: per davant del teu progrés de visualització (toca per revelar)",
    startSec: "Inici (s)",
    startAtSpecificTimeT: "Comença en un moment concret (?t=)",
    startDuetRecording: "Comença la gravació del duet",
    startRecommendedVideosAutomatically: "Inicia els vídeos recomanats automàticament",
    startSeconds: "Segons inicials",
    started4k60fpsPremiereWorldWildlife: "S'ha iniciat l'estrena en 4K a 60FPS: documental de fauna mundial",
    stopReviewDuet: "Atura i revisa el duet",
    storageFullWhileAssemblingVideoFree: "Emmagatzematge ple en muntar el vídeo. Allibera espai local i torna-ho a provar.",
    studyModeStudySm2: "Mode d'estudi (estudi i SM-2)",
    submitContribution: "Envia la contribució",
    submitReport: "Envia l'informe",
    submitTrackContribution: "Envia la contribució de pista",
    subscribeChannel: "SUBSCRIU-TE AL CANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Vocabulari capturat dels subtítols i targetes de repetició espaiada",
    successToast: "Notificació d'èxit",
    suggestChaptersSkipIntroOutroVote: "Suggereix capítols, omet la intro/final, vota o aprova com a propietari",
    suggestionRejected: "Suggeriment rebutjat.",
    switchTestAccount: "Canvia el compte de prova",
    switchToAdminDemoAccount: "Canvia al compte d'administrador / demostració",
    tabs: "Pestanyes",
    takoMascotKawaiiModernComponents: "Mascota Tako i components moderns kawaii",
    tapCardToRevealMeaningReading: "Toca la targeta per revelar el significat, la lectura i la frase de context",
    targetLanguage: "Idioma de destinació",
    technicalDetails: "Detalls tècnics",
    theCreatorHasDisabledCommunityContributions: "El creador ha desactivat les contribucions de la comunitat per a aquest vídeo.",
    theHighlightsTabIsDisabledFor: "La pestanya de moments destacats està desactivada per a aquest vídeo.",
    theOriginalCreatorDisabledReactionDuet: "El creador original ha desactivat els permisos de duet de reacció per a aquest vídeo.",
    theOriginalVideoCreatorDisabledReaction: "El creador del vídeo original ha desactivat els permisos de duet de reacció per a aquest vídeo.",
    theVideoOwnerHasDisabledEmbedding: "El propietari del vídeo ha desactivat la incrustació per a aquest contingut.",
    theVotingPeriodForBestMoments: "El període de votació dels millors moments d'aquest vídeo està tancat.",
    thisDeviceBrowserDoesNotSupport: "Aquest dispositiu/navegador no admet l'entrada de micròfon WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Aquest és un consell amable d'anime!",
    thisSideDrawerCanBeUsed: "Aquest calaix lateral es pot utilitzar per a llistes, cues de Mira més tard o paràmetres ràpids.",
    thisTotpCodeHasAlreadyBeen: "Aquest codi TOTP ja s'ha utilitzat. Espera el següent codi de 30 segons.",
    thisVideoIsUnavailableForEmbedding: "Aquest vídeo no està disponible per incrustar a causa de l'estat de moderació.",
    tied: "Empat",
    timeCapsuleIsNoLongerIn: "La càpsula del temps ja no està en estat programat.",
    timeCapsuleLengthMustBe1500: "La càpsula del temps ha de tenir 1500 caràcters o menys.",
    timeCapsuleTextMustBe1: "El text de la càpsula del temps ha de tenir d'1 a 1500 caràcters.",
    timeCapsuleUnlockTimeMustBe: "L'hora de desbloqueig de la càpsula del temps ha de ser en el futur.",
    timedOutReadingVideoMetadataOr: "S'ha esgotat el temps de lectura de les metadades del vídeo o el fitxer està malmès.",
    timelineReactionsAreDisabledByThe: "El propietari del vídeo ha desactivat les reaccions de la línia de temps.",
    timingSyncNotesTranslationGlossaryOr: "Notes de sincronització de temps, glossari de traducció o crèdits...",
    to: "A:",
    tokenCode: "Codi de testimoni",
    totpAuthenticatorIsNotActiveOn: "L'autenticador TOTP no està actiu en aquest compte.",
    totpCodeOrPasswordVerificationIs: "La verificació amb codi TOTP o contrasenya és obligatòria per desactivar la 2FA.",
    trackLabel: "Etiqueta de la pista",
    trendingTopics: "Temes de tendència",
    trimClipBeforePublishing: "Retalla el clip abans de publicar",
    tryPickingAnotherCategoryOrReset: "Prova de triar una altra categoria o restableix el filtre a Totes.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (opcional)",
    unknownLimitedContainerMetadataInBrowser: "Desconegut (metadades limitades del contenidor al navegador)",
    unlockTimeMustBeInThe: "L'hora de desbloqueig ha de ser en el futur.",
    unlockingNow: "S'està desbloquejant ara",
    unmatched: "Sense coincidència",
    unrecognizedEncryptedTotpKeyFormat: "Format de clau TOTP xifrada no reconegut.",
    unsupportedPhotoFormatUsePngJpg: "Format de foto no compatible. Fes servir .png, .jpg, .jpeg, .heic o .gif.",
    unsupportedReactionEmoji: "Emoji de reacció no compatible.",
    uploadAudioDubFileMp3Wav: "Puja un fitxer de doblatge d'àudio (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Puja un fitxer de subtítols (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Utilitza auriculars mentre graves perquè el so del vídeo original no es retroalimenti al micròfon.",
    userAvatar: "Avatar de l'usuari",
    usesPublicStunByDefaultFor: "Utilitza STUN públic per defecte per a P2P. Per a NAT estricta entre xarxes, introdueix les teves pròpies credencials TURN (mai codificades a l'aplicació).",
    validationGoesHere: "La validació va aquí...",
    verification: "Verificació",
    verifyAccount: "Verifica el compte",
    video: "vídeo",
    videoCardClicked: "S'ha fet clic a la targeta de vídeo!",
    videoDescriptionSynopsis: "Descripció i sinopsi del vídeo",
    videoFileCouldNotBeDecoded: "El fitxer de vídeo no s'ha pogut descodificar amb el reproductor del navegador.",
    videoIsUnavailableForHighlightVoting: "El vídeo no està disponible per votar moments destacats.",
    videoIsUnavailableForTimeCapsules: "El vídeo no està disponible per a càpsules del temps.",
    videoLinkQrCode: "Codi QR de l'enllaç del vídeo",
    viewAllCategories: "Mostra totes les categories",
    viewerReactionDensityMapOnTimeline: "Mapa de densitat de reaccions dels espectadors a la línia de temps",
    vocabulary: "Vocabulari",
    vocabularyUpdated: "Vocabulari actualitzat.",
    voiceRoomAccessDenied: "Accés a la sala de veu denegat.",
    voteForTopMomentClipsFrom: "Vota pels clips dels moments més destacats d'aquest episodi per incloure'ls al rodet de moments destacats.",
    votingClosed: "Votació tancada",
    votingOpen: "Votació oberta",
    watchNow: "MIRA ARA",
    watchRoomVoiceChat: "Xat de veu de la sala de visualització",
    widthPx: "Amplada (px)",
    word: "Paraula",
    youDoNotHavePermissionTo: "No tens permís per editar aquesta càpsula del temps.",
    yourAccountIsRestrictedFromVoting: "El teu compte està restringit per votar.",
    yourReportHasBeenSentTo: "L'informe s'ha enviat a l'equip de moderació de KuroTube.",
    yourStoryPathMap: "El teu mapa de camins de la història",
    daySun: "Dg.",
    dayMon: "Dl.",
    dayTue: "Dt.",
    dayWed: "Dc.",
    dayThu: "Dj.",
    dayFri: "Dv.",
    daySat: "Ds.",
    sleepModeActiveAutoplayPaused: "Mode de repòs actiu: reproducció automàtica en pausa.",
    loopRecordingEmptyCors: "La gravació en bucle està buida. Assegura't que el vídeo s'està reproduint i admet CORS.",
    noEffect: "Cap efecte",
    kuroHud: "HUD de Kuro",
    sakuraFrame: "Marc Sakura",
    studioVignette: "Vinyeta d'estudi",
    calculating: "S'està calculant...",
    fileWord: "fitxer",
    msg_28Days: "28 dies",
    welcomeYourCommunity: "Dona la benvinguda a la teva comunitat",
    inviteFollowersToStartADiscussion: "Convida els seguidors a iniciar un debat publicant un missatge de benvinguda d'estudi a punt per utilitzar.",
    useTemplate: "Utilitza la plantilla",
    pinFeaturedPost: "Fixa la publicació destacada",
    highlightReleaseSchedulesOrYourLatest: "Destaca les programacions de llançament o l'última enquesta a la part superior del canal de la comunitat.",
    managePin: "Gestiona la fixació",
    growYourCommunity: "Fes créixer la teva comunitat",
    inviteMoreFansToJoinBy: "Convida més fans a unir-se compartint l'enllaç del centre de comunitat del teu canal.",
    publicCreatorOnly: "Públic • Només creador",
    creatorOnlyPostsModeActive: "Mode de publicacions només de creador actiu",
    creatorOnly: "Només creador",
    myPosts: "Les meves publicacions",
    saveModerationSettings: "Desa els paràmetres de moderació",
    promoteToModerator: "Promou a moderador",
    memberMutedFor15Minutes: "Membre silenciat durant 15 minuts.",
    mute15Minutes: "Silencia 15 minuts",
    notFound: "No trobat",
    noNotifications: "Cap notificació",
    tapToExpand: "Toca per expandir",
    mentionMessageCollapsedTapToShow: "Missatge de menció (@) reduït: toca per mostrar",
    kidsProfile: "+ Perfil infantil",
    darkDefault: "Fosc (per defecte)",
    light: "Clar",
    amoledPureBlack: "Negre pur AMOLED",
    highContrastWcagAaa: "Alt contrast (WCAG AAA)",
    fullAnimations: "Animacions completes",
    reducedMotion: "Moviment reduït",
    offNoTransitions: "Desactivat (sense transicions)",
    msg_56pxLarge: "56px (gran)",
    comfortableDefault: "Còmode (per defecte)",
    shortcutGuide: "Guia de dreceres \"?\"",
    smooth60fps: "Suau a 60fps",
    batterySaver: "Estalvi de bateria",
    maxQuality: "Qualitat màxima",
    quietHoursOff: "Hores de silenci: DESACTIVADES",
    viewer: "Espectador",
    incognitoOff: "Incògnit desactivat",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, claus d'accés, PIN de bloqueig de l'aplicació i sessions",
    preferNotToSay: "Prefereixo no dir-ho",
    apply: "Aplica",
    thatNicknameIsReservedOrDisallowed: "Aquest sobrenom està reservat o no està permès.",
    saveAvatar: "Desa l'avatar",
    month: "Mes",
    standby: "En espera",
    deviceSettings: "Paràmetres del dispositiu",
    disabledAll: "Tot desactivat",
    highBetterQualityClearerImages: "Alta (millor qualitat, imatges més nítides)",
    autoRecommended: "Automàtic (recomanat)",
    adjustsToGiveYouTheBest: "S'ajusta per donar-te la millor experiència segons les teves condicions",
    higherPictureQuality: "Qualitat d'imatge superior",
    usesMoreData: "Utilitza més dades",
    dataSaver: "Estalvi de dades",
    lowerPictureQuality: "Qualitat d'imatge inferior",
    higherAudioQuality: "Qualitat d'àudio superior",
    availableForSomeVideosWithKurotube: "Disponible per a alguns vídeos amb KuroTube Premium. Utilitza més dades.",
    usesLessData: "Utilitza menys dades",
    enableAutoPlay: "Activa la reproducció automàtica",
    autoPlayOnWiFiData: "Reproducció automàtica amb Wi-Fi/dades gratuïtes/mòbil",
    default: "Per defecte",
    browserPictureInPictureApiIs: "L'API de Picture-in-Picture del navegador no està disponible en aquest navegador; el minireproductor alternatiu es manté actiu.",
    standardMode: "Mode estàndard",
    autoBalanceVolumeBetweenDifferentVideos: "Equilibra automàticament el volum entre vídeos diferents",
    highDynamicMode: "Mode dinàmic alt",
    retainMoreSoundDetailsButVolume: "Conserva més detalls de so, però el volum és menor",
    downloadVideosToSdCardNo: "Baixa vídeos a la targeta SD (no s'ha detectat cap targeta SD extraïble en aquest dispositiu)",
    supporterRanksTierBadges: "Rangs de seguidors i insígnies de nivell",
    activeViewersBuildChannelLoyaltyPoints: "Els espectadors actius acumulen punts de fidelitat del canal durant les emissions en directe de KuroTube per aparèixer al tauler dels principals seguidors i mostrar insígnies de nivell del canal. Si ho desactives, s'amaga el teu rang al tauler i es desactiven les insígnies de nivell.",
    liveWatchExpBonus: "Bonificació d'EXP per mirar en directe",
    yourKurotubeAccountSteadilyEarnsBonus: "El teu compte de KuroTube guanya constantment EXP addicional mentre mira activament emissions en directe en curs.",
    liveGiftStickerHighlights: "Moments destacats de regals i adhesius en directe",
    animatedStickerMilestonesAndKurocoinSupport: "Les fites d'adhesius animats i els regals de suport de KuroCoin enviats durant una emissió apareixen com a avisos destacats al canal de xat de l'emissió.",
    copyDiagnosticInfo: "Copia la informació de diagnòstic",
    submitFeedback: "Envia comentaris",
    notYetCertified: "Encara no certificat",
    msg_15Minutes: "15 minuts",
    msg_30Minutes: "30 minuts",
    msg_60Minutes: "60 minuts",
    msg_120Minutes: "120 minuts",
    postUnpinned: "Publicació desfixada.",
    readMore: "...Llegeix més",
    postPublishedSuccessfully: "Publicació publicada correctament!",
    showSceneStrip: "Mostra la tira d'escenes",
    controlA: "Control (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "Esborrany d'experiment A/B desat.",
    addVariantC: "+ Afegeix la variant C",
    optionAExploreNorthCorridor: "Opció A — Explora el passadís nord",
    optionBReturnToMainDeck: "Opció B — Torna a la coberta principal",
    startingPreFlightQa: "S'està iniciant el control de qualitat previ al vol...",
    startPreFlightQa: "Inicia el control de qualitat previ al vol",
    allChecksPassedWithNoWarnings: "Totes les comprovacions superades sense avisos",
    requiresAudioDecodeVideoMetadata: "Requereix descodificació d'àudio + metadades de vídeo",
    totalViews: "Visualitzacions totals",
    avgWatchTime: "Temps mitjà de visualització",
    interactionsReactions: "Interaccions i reaccions",
    channelFollowers: "Seguidors del canal",
    trafficSources: "Fonts de trànsit",
    viewerDevices: "Dispositius dels espectadors",
    estimatedRegionCountryLocale: "Regió / país estimat (configuració regional)",
    submitAppealRequest: "Envia la sol·licitud de recurs",
    showMore: "Mostra més",
    anyoneCanSearchForAndView: "Qualsevol pot cercar i veure",
    anyoneWithTheLinkCanView: "Qualsevol amb l'enllaç pot veure",
    onlyYouAndPeopleYouChoose: "Només tu i les persones que triïs podeu veure",
    pickADateAndTimeTo: "Tria una data i hora per fer el vídeo públic o estrena",
    private: "privat",
    createAdd: "Crea i afegeix",
    webhookPaused: "Webhook en pausa.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Lliurament intentat i registrat (comprova CORS/servidor de l'endpoint si l'estat és reintentant).",
    usageTester: "Ús i provador",
    documentation: "Documentació",
    neverUsed: "Mai utilitzat",
    enable: "Activa",
    sendRequest: "Envia la sol·licitud",
    localAudioReady: "Àudio local a punt",
    cameraUnavailable: "Càmera no disponible",
    less_2: "Menys",
    notMadeForKids: "No fet per a nens",
    practiceMode: "Mode pràctica",
    holdRiskyChatMessagesForReview: "Retén els missatges de xat arriscats per revisar-los",
    showTopFansLeaderboardDuringLive: "Mostra la classificació dels principals fans durant el directe",
    grantWatchTimeExpToViewers: "Concedeix EXP de temps de visualització als espectadors",
    showLiveMilestoneCelebrations: "Mostra les celebracions de fites en directe",
    permissionRequired: "Cal permís",
    reviewContributions: "Revisa les contribucions",
    commentsDanmaku: "Comentaris i danmaku",
    communityPosts: "Publicacions de la comunitat",
    hideComment: "Amaga el comentari",
    hideDanmaku: "Amaga el danmaku",
    attachImageOptional: "Adjunta una imatge (opcional)",
    shortsVideo: "Vídeo de Shorts",
    manageContent: "Gestiona el contingut",
    retentionViewsPerformance: "Retenció, visualitzacions i rendiment",
    uploadQueue: "Cua de pujada",
    chunkedMultiPartUploads: "Pujades fragmentades i en diverses parts",
    premiereSchedule: "Programació d'estrena",
    configureCountdownWaitingRoom: "Configura el compte enrere i la sala d'espera",
    statusAppeals: "Estat i recursos",
    policyAccountReviews: "Revisions de política i compte",
    deviceAudio: "Àudio del dispositiu",
    addSound: "Afegeix so",
    startShortsRecording: "Comença la gravació de Shorts",
    heldWiFiOnlyUploadIs: "En espera (la pujada només amb Wi-Fi està activada als paràmetres d'estalvi de dades)",
    auto169HdRatioDetection: "Automàtic (HD 16:9 / detecció de proporció)",
    selectVideosToUpload: "Selecciona els vídeos que vols pujar",
    recommendedForRegularVideosAutoShorts: "Recomanat per a vídeos normals i Shorts automàtics",
    publishedDirectlyToTheKurotubeShorts: "Publicat directament al canal de Shorts de KuroTube",
    groupSequentialEpisodesP1P2Etc: "Agrupa episodis seqüencials (P1, P2, etc.)",
    watchRelatedEpisode: "Mira l'episodi relacionat",
    aiDisclosure: "Divulgació d'IA",
    tags: "Etiquetes",
    includesPaidPromotion: "Inclou promoció pagada",
    uploadSubtitlesOrAutoGenerate: "Puja subtítols o genera'ls automàticament",
    manageMultiLanguageDubbing: "Gestiona el doblatge multilingüe",
    manageVideoVersions: "Gestiona les versions del vídeo",
    thumbnailsPerLanguage: "Miniatures per idioma",
    manageVideoChapters: "Gestiona els capítols del vídeo",
    passedAllPreFlightQaChecks: "S'han superat totes les comprovacions de control de qualitat previ al vol",
    xRayCardAdded: "Targeta de X-Ray afegida.",
    addNewXRayCard: "Afegeix una targeta de X-Ray nova",
    addXRayCard: "Afegeix una targeta de X-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Suggeriment enviat per a votació de la comunitat i aprovació del propietari.",
    labelEGAnimeIntroEnd: "Etiqueta (p. ex., intro d'anime / crèdits finals)",
    pending: "Pendent",
    removedFromPlaylist: "Suprimit de la llista",
    linkQr: "Enllaç i QR",
    embed: "Incrusta",
    signInToSaveStudyVocabulary: "Inicia la sessió per desar vocabulari d'estudi.",
    captureVocabularyLoopLine: "Captura vocabulari i repeteix la línia",
    saveVocabularyStudyMode: "Desa el vocabulari (mode d'estudi)",
    moment: "Moment",
    closeVocabularyForm: "Tanca el formulari de vocabulari",
    loopThisLine: "Repeteix aquesta línia",
    repeatSegment: "Repeteix el segment",
    loopActive: "Bucle actiu",
    loopLine: "Repeteix la línia",
    tapAWordFromTheActive: "Toca una paraula del subtítol actiu o edita directament:",
    wordPhrase: "Paraula / frase",
    eGNakama: "p. ex., ありがとう / nakama...",
    readingOptional: "Lectura (opcional)",
    eGArigatou: "p. ex., arigatou",
    meaningTranslation: "Significat / traducció",
    eGThankYou: "p. ex., gràcies",
    additionalNotesOptional: "Notes addicionals (opcional)",
    usageContextOrGrammarNotes: "Context d'ús o notes de gramàtica...",
    openStudy: "Obre /study",
    saveToFlashcards: "Desa a les targetes",
    signInToUseWatchLater: "Inicia la sessió per utilitzar Mira més tard",
    videoLinkCopiedToClipboard: "Enllaç del vídeo copiat al porta-retalls!",
    unableToCopyLink: "No es pot copiar l'enllaç",
    videoHiddenFromYourRecommendations: "Vídeo amagat de les teves recomanacions",
    reportVideo: "Informa del vídeo",
    study: "Estudia",
    joinVoice: "Uneix-te a la veu",
    holdPttOrVKey: "Mantén premut PTT (o la tecla V)",
    micActive: "Micròfon actiu",
    listen: "Escolta",
    copyOrderNo: "Copia el núm. de comanda",
    demoBadgeHidden: "Insígnia \"DEMO\" amagada.",
    startingDemoDataGeneration: "S'està iniciant la generació de dades de demostració...",
    seeder: "Alimentador",
    gamification: "Gamificació",
    allStatuses: "Tots els estats",
    video_2: "Vídeo",
    removedVideo: "Vídeo suprimit",
    accountBanned: "Compte bandejat.",
    info: "Informació",
    warning: "Avís",
    thankYouForSupportingThisWeek: "Gràcies per donar suport al llançament de l'episodi especial d'aquesta setmana! Estigues atent als clips entre bastidors a la pestanya Vídeos i Shorts.",
    msg_2HoursAgo: "fa 2 hores",
    openAnimationCollection1BigBuck: "Obre la col·lecció d'animació núm. 1: Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Obre la col·lecció d'animació núm. 2: Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Obre la col·lecció d'animació núm. 3: Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Obre la col·lecció d'animació núm. 4: preludi de Spring Mountain",
    msg_240FpsFastMotionVerticalTest: "Prova vertical de moviment ràpid a 240 FPS: precisió alta de fotogrames",
    msg_482k: "48,2K",
    msg_120FpsExtremeActionSlowMotion: "Acció extrema a 120 FPS: claredat a càmera lenta",
    msg_317k: "31,7K",
    msg_3DaysAgo: "fa 3 dies",
    verticalOceanWavesHdTropicalScenery: "Onades oceàniques verticals: paisatge tropical HD",
    msg_194k: "19,4K",
    msg_6DaysAgo: "fa 6 dies",
    polls: "Enquestes",
    writeAPostOrDiscussionFor: "Escriu una publicació o debat per a aquest canal...",
    joinCircle: "Uneix-te al cercle",
    sendAMessageToTheChat: "Envia un missatge a la sala de xat...",
    joinCircleToSendMessages: "Uneix-te al cercle per enviar missatges",
    rsvpConfirmed: "RSVP confirmat!",
    watchPartyReminderEnabled: "Recordatori de festa de visualització activat!",
    wiFiCellular: "Wi-Fi i mòbil",
    popularTopics: "Temes populars",
    yourFeedbackHasBeenNotedTo: "Els teus comentaris s'han anotat per millorar aquesta guia.",
    copySteps: "Copia els passos",
    collapseAllSteps: "Redueix tots els passos",
    kurowrappedCardDownloaded: "Targeta de KuroWrapped baixada!",
    memoryCardDownloaded: "Targeta de record baixada.",
    clips: "Clips",
    badges: "Insígnies",
    tapArrowsToBrowseOtherDates: "Toca les fletxes per explorar altres dates",
    allActive: "Tot actiu",
    archive: "Arxiu",
    personal: "Personal",
    directChat: "Xat directe",
    unarchived: "Desarxivat.",
    notes: "Notes",
    note: "Nota",
    importantPriority: "Important i prioritari",
    readyToPreview: "A punt per previsualitzar",
    buildDigest: "Crea el resum",
    newVideoAlertsFromChannelsYou: "Les alertes de vídeos nous dels canals que segueixes, les respostes als comentaris i les interaccions apareixeran aquí en temps real.",
    setPriority: "Defineix la prioritat",
    markAsRead: "Marca com a llegit",
    markChannelPriority: "Marca el canal com a prioritari",
    unlockPrivateVault: "Desbloqueja la caixa forta privada",
    offItemsRemainInThisVault: "Desactivat: els articles romanen en aquesta llista de caixa forta però es mantenen visibles als canals principals.",
    vaultQuickHideDisabled: "Ocultació ràpida de la caixa forta desactivada",
    wellbeing: "Benestar",
    lockedByAppLockPin: "Bloquejat amb el PIN de bloqueig de l'aplicació",
    playVideo: "Reprodueix el vídeo",
    pauseShort: "Pausa el Short",
    youGuest: "Tu (convidat)",
    noShortsVideos916Yet: "Encara cap vídeo de Shorts (9:16)",
    resetFiltersToGetBackTo: "Restableix els filtres per tornar a gaudir de tots els Shorts de KuroTube.",
    sendFeedback: "Envia comentaris",
    masterClockFree: "Rellotge mestre: lliure",
    content: "Contingut",
    premiere: "Estrena",
    appeals: "Recursos",
    allDueCardsCompleted: "Totes les targetes pendents completades!",
    theSm2AlgorithmHasScheduled: "L'algoritme SM-2 ha programat la teva propera sessió de repàs segons el teu domini.",
    again: "De nou",
    msg_1Day: "1 dia",
    hard: "Difícil",
    good: "Bé",
    easy: "Fàcil",
    msg_1TokensColors: "1. Tokens i colors",
    msg_2TypographyKurofont: "2. Tipografia (KuroFont)",
    msg_3TakoMascot6Poses: "3. Mascota Tako (6 poses)",
    msg_426SvgIconSet: "4. Conjunt de 26 icones SVG",
    msg_5BaseUiComponents: "5. Components d'interfície base",
    darkMode: "Mode fosc",
    sensorReady: "Sensor a punt",
    network: "Xarxa",
    power: "Energia",
    bedtimeModeActiveNow: "Mode d'hora d'anar a dormir actiu ara",
    enableBedtimeModeNowTestUi: "Activa el mode d'hora d'anar a dormir ara (prova d'atenuació de la interfície)",
    kidsProfileAvailable: "Perfil infantil disponible",
    sendRecoveryLink: "Envia l'enllaç de recuperació",
    saveNewPassword: "Desa la contrasenya nova",
    passwordReset: "Restabliment de contrasenya",
    localAccountPasswordResetRequestClick: "Sol·licitud de restabliment de contrasenya del compte local. Fes clic al botó següent per restablir la contrasenya.",
    experimentConfigurationSaved: "Configuració de l'experiment desada.",
    videoTitleAndThumbnailRestoredTo: "Títol i miniatura del vídeo restaurats a la línia base prèvia a l'experiment.",
    newTrackContributionPendingReview: "Contribució de pista nova pendent de revisió",
    trackContributionRejected: "Contribució de pista rebutjada",
    trackContributionApproved50Exp: "Contribució de pista aprovada! (+50 EXP)",
    channelNotFound: "Canal no trobat.",
    privateOrUnlistedPlaylistsAreNot: "Les llistes privades o no llistades no s'exposen mitjançant canals públics.",
    kurotubePlaylist: "Llista de reproducció de KuroTube",
    channelNotFoundInLocalKurotube: "Canal no trobat al directori local de KuroTube.",
    alreadySubscribed: "Ja estàs subscrit.",
    signInToImportOpmlSubscriptions: "Inicia la sessió per importar subscripcions OPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Error temporal simulat en escriure la subscripció.",
    channelIsNoLongerAvailable: "El canal ja no està disponible.",
    failedToSubscribeToThisChannel: "No s'ha pogut subscriure a aquest canal.",
    dailyCheckIn: "registre diari",
    missionRewardClaim: "reclamació de recompensa de missió",
    highlightVote: "vot de moment destacat",
    msg_127001Local2fa: "127.0.0.1 (local + 2FA)",
    verifyYourKurotubeAccount: "Verifica el teu compte de KuroTube",
    ifTheEmailIsRegisteredA: "Si el correu està registrat, s'ha enviat un enllaç de restabliment a la bústia (comprova /dev/mailbox).",
    resetYourKurotubePassword: "Restableix la contrasenya de KuroTube",
    passwordResetLinkHasBeenSent: "L'enllaç de restabliment de contrasenya s'ha enviat a /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Resum automàtic: contingut d'anime i videojocs d'alta qualitat presentat per KuroTube.",
    usernameMustBe330Characters: "El nom d'usuari ha de tenir 3-30 caràcters (lletres minúscules, números, _, ., -)",
    invalidEmailFormat: "Format de correu no vàlid",
    videoTitleCannotBeEmpty: "El títol del vídeo no pot estar buit",
    videoTitleMax100Characters: "El títol del vídeo té un màxim de 100 caràcters",
    commentCannotBeEmpty: "El comentari no pot estar buit",
    commentMax2000Characters: "El comentari té un màxim de 2.000 caràcters",
    clipTitleIsRequired_2: "El títol del clip és obligatori",
    clipDurationMustBeBetween5: "La durada del clip ha d'estar entre 5 i 60 segons",
    seriesTitleIsRequired: "El títol de la sèrie és obligatori",
    seasonTitleIsRequired: "El títol de la temporada és obligatori",
    episodeTitleAndVideoReferenceAre: "El títol de l'episodi i la referència del vídeo són obligatoris",
    invalidWatchlistStatus: "Estat de la llista de seguiment no vàlid",
    seriesRatingMustBeBetween1: "La valoració de la sèrie ha d'estar entre 1 i 10",
    releaseScheduleMustHaveATitle: "La programació de llançament ha de tenir un títol i una hora UTC ISO vàlida",
    subtitleAudioContributionDataIsIncomplete: "Les dades de contribució de subtítols/àudio estan incompletes",
    contributionRequestMustIncludeVideoType: "La sol·licitud de contribució ha d'incloure vídeo, tipus i idioma",
    interactiveEventMustHaveAPrompt: "L'esdeveniment interactiu ha de tenir una indicació i 2-4 opcions",
    invalidTimelineReactionEmojiOrTimestamp: "Emoji o marca de temps de reacció de la línia de temps no vàlid",
    securityAuditLogRequiresUidAction: "El registre d'auditoria de seguretat requereix uid, acció i resum.",
    sensitiveDataCannotBeStoredIn: "Les dades sensibles no es poden desar als registres d'auditoria.",
    mfaCredentialsRequireOwnerUid: "Les credencials MFA requereixen l'uid del propietari.",
    mfaSecretsPinsOrRecoveryCodes: "Els secrets MFA, els PIN o els codis de recuperació no s'han de desar en text sense format.",
    invalidSpoilerProgress: "Progrés d'espòiler no vàlid.",
    xRayCardRequiresVideoidAnd: "La targeta de X-Ray requereix videoId i títol.",
    xRayCardTimeRangeMust: "L'interval de temps de la targeta de X-Ray ha de complir 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "El suggeriment de X-Ray requereix un títol.",
    invalidXRaySuggestionCategory: "Categoria de suggeriment de X-Ray no vàlida.",
    invalidXRaySuggestionTimeRange: "Interval de temps del suggeriment de X-Ray no vàlid.",
    vocabularyEntryRequiresAWordAnd: "L'entrada de vocabulari requereix una paraula i una referència de vídeo.",
    invalidVocabularyTimestamp: "Marca de temps de vocabulari no vàlida.",
    sm2StudyCardMustLink: "La targeta d'estudi SM-2 ha d'enllaçar amb una entrada de vocabulari.",
    sm2EaseFactorMinimumIs: "El factor de facilitat mínim de SM-2 és 1.3.",
    invalidSm2Interval: "Interval SM-2 no vàlid.",
    invalidPrivateVaultStructure: "Estructura de caixa forta privada no vàlida.",
    timeCapsuleRequiresVideoAuthorUnlock: "La càpsula del temps requereix vídeo, autor, hora de desbloqueig i zona horària.",
    timeCapsuleContentMustBe1: "El contingut de la càpsula del temps ha de tenir d'1 a 1500 caràcters.",
    invalidTimeCapsuleUnlockTimeFormat: "Format d'hora de desbloqueig de la càpsula del temps no vàlid.",
    invalidWatchRoomVoiceParticipantData: "Dades de participant de veu de la sala de visualització no vàlides.",
    incompleteWebrtcSignal: "Senyal WebRTC incomplet.",
    aBExperimentRequiresAtLeast: "L'experiment A/B requereix almenys 2 variants i una referència de vídeo.",
    maximum3ThumbnailVariantsAnd2: "Màxim 3 variants de miniatura i 2 variants de títol per experiment A/B.",
    invalidABExperimentTelemetry: "Telemetria d'experiment A/B no vàlida.",
    invalidABEventType: "Tipus d'esdeveniment A/B no vàlid.",
    invalidCommunityHighlightVote: "Vot de moment destacat de la comunitat no vàlid.",
    invalidVideoHighlightConfiguration: "Configuració de moments destacats del vídeo no vàlida.",
    invalidHighlightMode: "Mode de moment destacat no vàlid.",
    invalidPreFlightQaReport: "Informe de control de qualitat previ al vol no vàlid.",
    settingsDocumentRequiresUidAndGroupid: "El document de paràmetres requereix uid i groupId.",
    unsupportedSettingsSchemaVersion: "Versió d'esquema de paràmetres no compatible.",
    feedbackCategoryIsRequired: "La categoria dels comentaris és obligatòria.",
    feedbackMessageMustBeBetween5: "El missatge de comentaris ha d'estar entre 5 i 4000 caràcters.",
    kurotubeSecurity: "Seguretat de KuroTube",
    newDeviceLoginDetected: "S'ha detectat un inici de sessió en un dispositiu nou",
    totp2faAuthenticatorEnabledOnAccount: "Autenticador TOTP 2FA activat al compte.",
    totp2faAuthenticatorDisabled: "Autenticador TOTP 2FA desactivat.",
    totpChallengeVerifiedSuccessfully: "Repte TOTP verificat correctament.",
    msg_10NewSingleUseRecoveryCodes: "S'han generat 10 codis de recuperació nous d'un sol ús.",
    invalidOrAlreadyUsedRecoveryCode: "Codi de recuperació no vàlid o ja utilitzat.",
    webauthnPasskeyVerificationSucceeded: "Verificació de la clau d'accés WebAuthn correcta.",
    passkeyRemovedFromAccount: "Clau d'accés suprimida del compte.",
    appLockDisabled: "Bloqueig de l'aplicació desactivat.",
    appLockUnlockedWithPin: "Bloqueig de l'aplicació desbloquejat amb PIN.",
    appLockPinAttemptFailed: "L'intent del PIN de bloqueig de l'aplicació ha fallat.",
    directMessage: "missatge directe",
    image: "[Imatge]",
    messageDeleted: "Missatge suprimit",
    dynamicsPost: "publicació de dinàmica",
    postComment: "comentari de publicació",
    casualHangoutForCircleMembers: "Trobada informal per a membres del cercle",
    episodeTheoriesLoreRecommendations: "Teories d'episodis, lore i recomanacions",
    yourCircleMembershipRequestHasBeen: "La teva sol·licitud d'adhesió al cercle s'ha acceptat.",
    circleRoomMessage: "missatge de sala de cercle",
    messageDeletedByModerator: "Missatge suprimit per un moderador",
    messageRemovedByModerator: "Missatge eliminat per un moderador",
    kurotubeModeration: "Moderació de KuroTube",
    accountWarning: "Avís de compte",
    accountSuspended: "Compte suspès",
    kurotubeAppealsTeam: "Equip de recursos de KuroTube",
    appealRejected: "Recurs rebutjat",
    timeCapsule: "càpsula del temps",
    timeCapsuleUnlocked: "Càpsula del temps desbloquejada",
    videoWasRemovedOrHiddenBy: "El vídeo va ser suprimit o amagat per moderació abans que la càpsula es desbloquegés.",
    videoCommentsWereDisabledByThe: "Els comentaris del vídeo van ser desactivats pel creador quan va arribar l'hora de desbloqueig.",
    timelineReactions: "reaccions de la línia de temps",
    directMessage_2: "Missatge directe",
    videoReaction: "reacció al vídeo",
    videoComment: "comentari de vídeo",
    commentReaction: "reacció al comentari",
    videosSavedToWatchLater: "Vídeos desats a Mira més tard.",
    signInToJoinWatchRoom: "Inicia la sessió per unir-te al xat de veu de la sala de visualització.",
    yourAccountIsRestrictedFromAccessing: "El teu compte està restringit per accedir al xat de veu.",
    thisPrivateCircleWatchPartyRoom: "Només els membres del cercle poden accedir a aquesta sala privada de festa de visualització del cercle.",
    approvedByOwner: "Aprovat pel propietari.",
    xmlDocumentsWithExternalDoctypeEntity: "Els documents XML amb DOCTYPE/ENTITY externs es rebutgen per seguretat (protecció XXE).",
    unsafeXmlurl: "xmlUrl no segura.",
    unsafeHtmlurl: "htmlUrl no segura.",
    unrecognizedFileFormatUseAValid: "Format de fitxer no reconegut. Fes servir un fitxer JSON o OPML vàlid.",
  },
};